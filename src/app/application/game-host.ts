import { DestroyRef, inject, Injectable } from '@angular/core';
import { Subscription } from 'rxjs';
import { DAILY_TEXTS } from '../domain/content/daily-texts';
import { DEFAULT_DIFFICULTY } from '../domain/content/difficulties';
import { boardSizeFor, suggestedBoardSize } from '../domain/content/squares';
import { loadQuestions } from '../domain/content/questions/load-questions';
import { BotPlayer } from '../domain/engine/bot-player';
import { GameEngine } from '../domain/engine/game-engine';
import { privateViewOf, publicViewOf } from '../domain/engine/projector';
import { QuestionBank } from '../domain/engine/question-bank';
import { secondsFor } from '../domain/engine/steps/step-registry';
import { GameState, RoomSetup } from '../domain/model/game-state';
import { DEFAULT_VALUES } from '../domain/model/game-values';
import { Player, PlayerIdentity } from '../domain/model/player';
import { StepKind } from '../domain/model/step';
import { ReceivedCommand, RoomRepository } from '../infrastructure/room-repository';
import { readStored, removeStored, writeStored } from './stored-signal';

/** Time for the pawn to walk and for the network, on top of the time to decide. */
const GRACE_SECONDS = 6;
const SECONDS_UNTIL_SKIPPED = 60;

const ASKED_KEY = 'asked-questions';
/** Those of many games; older ones may come back. */
const MOST_REMEMBERED = 800;

/** Bots wait, so that people can see the pawn walk and read the question. */
const BOT_SECONDS = 3;
const BOT_SECONDS_FOR_STEP: Partial<Record<StepKind, number>> = {
  notice: 1,
  question: 7,
  groupQuestion: 5,
};

export const DEFAULT_SETUP: RoomSetup = {
  length: 'short',
  difficulty: DEFAULT_DIFFICULTY,
  boardSize: null,
  values: { ...DEFAULT_VALUES },
};

/**
 * Runs the game on the host's phone: receives commands, lets the engine decide and
 * tells each phone what it may see. The secret state never leaves this device.
 */
@Injectable()
export class GameHost {
  private readonly rooms = inject(RoomRepository);
  /** Everything that runs only while a game goes on. */
  private running = new Subscription();
  private readonly offlineSince = new Map<string, number>();

  private code = '';
  private hostId = '';
  private questions!: QuestionBank;
  private engine!: GameEngine;
  private botPlayer!: BotPlayer;
  private state: GameState | null = null;
  private stepStart = 0;
  private pausedSince = 0;
  private readonly handledCommands = new Set<string>();
  private readonly lastPublished = new Map<string, string>();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.running.unsubscribe());
  }

  /** Opens the lobby, or takes the game up again after the page was closed. */
  async open(code: string, hostId: string): Promise<void> {
    this.code = code;
    this.hostId = hostId;
    const saved = readStored<GameState>(this.storageKey);
    if (saved) await this.run(saved);
    else await this.changeSetup(DEFAULT_SETUP);
  }

  changeSetup(setup: RoomSetup): Promise<void> {
    return this.rooms.publish(this.code, { phase: 'lobby', hostId: this.hostId, setup });
  }

  addBot(bot: PlayerIdentity): Promise<void> {
    return this.rooms.saveMember(this.code, bot);
  }

  removeMember(memberId: string): Promise<void> {
    return this.rooms.removeMember(this.code, memberId);
  }

  async start(roomSetup: RoomSetup, players: PlayerIdentity[]): Promise<void> {
    await this.loadEngine();
    const boardSize = boardSizeFor(roomSetup.boardSize, players.length);
    const setup = { ...roomSetup, boardSize };
    await this.clearGameOf(players);
    const askedBeforeIds = readStored<string[]>(ASKED_KEY) ?? [];
    await this.run(this.engine.create({ hostId: this.hostId, setup, players, askedBeforeIds }));
  }

  pause(): void {
    this.pausedSince = Date.now();
    this.accept(this.engine.setPaused(this.current, true));
  }

  /** The step goes on with the time that it had left. */
  resume(): void {
    const now = Date.now();
    this.stepStart += now - this.pausedSince;
    // Phones that went to sleep in the meantime have time to come back.
    for (const id of this.offlineSince.keys()) this.offlineSince.set(id, now);
    this.accept(this.engine.setPaused(this.current, false));
  }

  finish(): void {
    this.accept(this.engine.finish(this.current));
  }

  /** Goes back to the lobby of the same room, with the same settings. */
  async playAgain(): Promise<void> {
    const { setup, players } = this.current;
    this.running.unsubscribe();
    this.running = new Subscription();
    this.state = null;
    this.lastPublished.clear();
    this.offlineSince.clear();
    removeStored(this.storageKey);
    const isSuggestedSize = setup.boardSize === suggestedBoardSize(players.length);
    await this.changeSetup({ ...setup, boardSize: isSuggestedSize ? null : setup.boardSize });
    await this.clearGameOf(players);
  }

  private async clearGameOf(players: PlayerIdentity[]): Promise<void> {
    const people = players.filter(({ isBot }) => !isBot);
    await Promise.all(people.map(({ id }) => this.rooms.clearGameOf(this.code, id)));
  }

  private async run(state: GameState): Promise<void> {
    await this.loadEngine();
    this.pausedSince = Date.now();
    this.accept(state);
    const playerIds = peopleOf(state).map(({ id }) => id);
    this.running.add(
      this.rooms
        .watchCommands(this.code, playerIds)
        .subscribe((commands) => this.handleCommands(commands)),
    );
    this.running.add(
      this.rooms.watchOnline(this.code).subscribe((online) => this.handleOnline(online)),
    );
    const clock = setInterval(() => this.checkTime(), 1000);
    this.running.add(() => clearInterval(clock));
  }

  private async loadEngine(): Promise<void> {
    if (this.engine) return;
    this.questions = new QuestionBank(await loadQuestions(), DAILY_TEXTS);
    this.engine = new GameEngine(this.questions);
    this.botPlayer = new BotPlayer(this.questions);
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
    const present = new Set(online);
    for (const { id, isBot } of this.current.players) {
      if (isBot) present.add(id);
      if (present.has(id)) this.offlineSince.delete(id);
      else if (!this.offlineSince.has(id)) this.offlineSince.set(id, Date.now());
    }
    this.accept(this.engine.setOnline(this.current, present));
  }

  private checkTime(): void {
    if (this.current.isPaused) return;
    this.playBots();
    const { phase, step } = this.current;
    if (phase === 'finished') return;
    const isTimeUp = this.secondsInStep() > secondsFor(step) + GRACE_SECONDS;
    if (isTimeUp || this.isActivePlayerGone()) {
      this.accept(this.engine.timeOut(this.current));
    }
  }

  private playBots(): void {
    for (const { id, isBot } of this.current.players) {
      const { stepId, step } = this.current;
      if (this.secondsInStep() < (BOT_SECONDS_FOR_STEP[step.kind] ?? BOT_SECONDS)) return;
      const command = isBot && this.botPlayer.decide(this.current, id);
      if (command)
        this.accept(this.engine.execute(this.current, { playerId: id, stepId, command }));
    }
  }

  private secondsInStep(): number {
    return (Date.now() - this.stepStart) / 1000;
  }

  private isActivePlayerGone(): boolean {
    const { players, activeIndex } = this.current;
    const since = this.offlineSince.get(players[activeIndex].id);
    return since !== undefined && Date.now() - since > SECONDS_UNTIL_SKIPPED * 1000;
  }

  private accept(state: GameState): void {
    if (state.stepId !== this.state?.stepId) this.stepStart = Date.now();
    if (state.usedQuestionIds.length !== this.state?.usedQuestionIds.length) rememberAsked(state);
    this.state = state;
    writeStored(this.storageKey, state);
    this.publish(state);
  }

  private publish(state: GameState): void {
    const view = publicViewOf(state);
    this.publishChange('view', view, () => this.rooms.publish(this.code, view));
    for (const { id } of peopleOf(state)) {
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

/** On this device, so that the next games bring other questions. */
function rememberAsked({ askedBeforeIds = [], usedQuestionIds }: GameState): void {
  const used = new Set(usedQuestionIds);
  const earlier = askedBeforeIds.filter((id) => !used.has(id));
  writeStored(ASKED_KEY, [...earlier, ...used].slice(-MOST_REMEMBERED));
}

function peopleOf(state: GameState): Player[] {
  return state.players.filter(({ isBot }) => !isBot);
}
