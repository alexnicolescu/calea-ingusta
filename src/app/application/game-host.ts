import { DestroyRef, inject, Injectable } from '@angular/core';
import { Subscription } from 'rxjs';
import { DEFAULT_DIFFICULTY } from '../domain/content/difficulties';
import { suggestedBoardSize } from '../domain/content/squares';
import { loadQuestions } from '../domain/content/questions/load-questions';
import { GameEngine } from '../domain/engine/game-engine';
import { privateViewOf, publicViewOf } from '../domain/engine/projector';
import { QuestionBank } from '../domain/engine/question-bank';
import { secondsFor } from '../domain/engine/steps/step-registry';
import { GameSetup, GameState } from '../domain/model/game-state';
import { DEFAULT_VALUES } from '../domain/model/game-values';
import { PlayerIdentity } from '../domain/model/player';
import { ReceivedCommand, RoomRepository } from '../infrastructure/room-repository';
import { readStored, writeStored } from './stored-signal';

/** Time for the pawn to walk and for the network, on top of the time to decide. */
const GRACE_SECONDS = 4;
const SECONDS_UNTIL_SKIPPED = 60;

export const DEFAULT_SETUP: GameSetup = {
  length: 'short',
  difficulty: DEFAULT_DIFFICULTY,
  boardSize: suggestedBoardSize(1),
  values: { ...DEFAULT_VALUES },
};

/**
 * Runs the game on the host's phone: receives commands, lets the engine decide and
 * tells each phone what it may see. The secret state never leaves this device.
 */
@Injectable()
export class GameHost {
  private readonly rooms = inject(RoomRepository);
  private readonly subscriptions = new Subscription();
  private readonly offlineSince = new Map<string, number>();

  private code = '';
  private hostId = '';
  private questions!: QuestionBank;
  private engine!: GameEngine;
  private state: GameState | null = null;
  private deadline = 0;
  private readonly handledCommands = new Set<string>();
  private readonly lastPublished = new Map<string, string>();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.subscriptions.unsubscribe());
  }

  /** Opens the lobby, or takes the game up again after the page was closed. */
  async open(code: string, hostId: string): Promise<void> {
    this.code = code;
    this.hostId = hostId;
    const saved = readStored<GameState>(this.storageKey);
    if (saved) await this.run(saved);
    else await this.changeSetup(DEFAULT_SETUP);
  }

  changeSetup(setup: GameSetup): Promise<void> {
    return this.rooms.publish(this.code, { phase: 'lobby', hostId: this.hostId, setup });
  }

  async start(setup: GameSetup, players: PlayerIdentity[]): Promise<void> {
    await this.loadEngine();
    await this.run(this.engine.create({ hostId: this.hostId, setup, players }));
  }

  private async run(state: GameState): Promise<void> {
    await this.loadEngine();
    this.accept(state);
    const playerIds = state.players.map(({ id }) => id);
    this.subscriptions.add(
      this.rooms
        .watchCommands(this.code, playerIds)
        .subscribe((commands) => this.handleCommands(commands)),
    );
    this.subscriptions.add(
      this.rooms.watchOnline(this.code).subscribe((online) => this.handleOnline(online)),
    );
    const clock = setInterval(() => this.checkTime(), 1000);
    this.subscriptions.add(() => clearInterval(clock));
  }

  private async loadEngine(): Promise<void> {
    if (this.engine) return;
    this.questions = new QuestionBank(await loadQuestions());
    this.engine = new GameEngine(this.questions);
  }

  private handleCommands(commands: ReceivedCommand[]): void {
    for (const command of commands) {
      // The store repeats a command until its removal is confirmed.
      const id = `${command.playerId}/${command.key}`;
      if (this.handledCommands.has(id)) continue;
      this.handledCommands.add(id);
      this.accept(this.engine.execute(this.current, command));
      void this.rooms.removeCommand(this.code, command);
    }
  }

  private handleOnline(online: Set<string>): void {
    for (const { id } of this.current.players) {
      if (online.has(id)) this.offlineSince.delete(id);
      else if (!this.offlineSince.has(id)) this.offlineSince.set(id, Date.now());
    }
    this.accept(this.engine.setOnline(this.current, online));
  }

  private checkTime(): void {
    if (this.current.phase === 'finished') return;
    if (Date.now() > this.deadline || this.isActivePlayerGone()) {
      this.accept(this.engine.timeOut(this.current));
    }
  }

  private isActivePlayerGone(): boolean {
    const { players, activeIndex } = this.current;
    const since = this.offlineSince.get(players[activeIndex].id);
    return since !== undefined && Date.now() - since > SECONDS_UNTIL_SKIPPED * 1000;
  }

  private accept(state: GameState): void {
    if (state.stepId !== this.state?.stepId) {
      this.deadline = Date.now() + (secondsFor(state.step) + GRACE_SECONDS) * 1000;
    }
    this.state = state;
    writeStored(this.storageKey, state);
    this.publish(state);
  }

  private publish(state: GameState): void {
    const view = publicViewOf(state);
    this.publishChange('view', view, () => this.rooms.publish(this.code, view));
    for (const { id } of state.players) {
      const own = privateViewOf(state, id, this.questions);
      this.publishChange(id, own, () => this.rooms.publishTo(this.code, id, own));
    }
  }

  private publishChange(key: string, view: unknown, publish: () => Promise<void>): void {
    const text = JSON.stringify(view);
    if (this.lastPublished.get(key) === text) return;
    this.lastPublished.set(key, text);
    publish().catch((error) => {
      this.lastPublished.delete(key);
      console.error(error);
    });
  }

  private get current(): GameState {
    if (!this.state) throw new Error('The game has not started');
    return this.state;
  }

  private get storageKey(): string {
    return `host/${this.code}`;
  }
}
