import { roundEvent, RoundEvent } from '../content/round-events';
import { GameState } from '../model/game-state';
import { NoticeContent } from '../model/notice';
import { Player } from '../model/player';
import { Step, StepKind, StepOf } from '../model/step';
import { QuestionBank } from './question-bank';
import { Random } from './random';

const INBOX_SIZE = 5;

/**
 * The game while one command is being handled: the state, which may be changed freely
 * because the engine works on a copy, and the few operations all rules need.
 */
export class GameContext {
  constructor(
    readonly state: GameState,
    readonly random: Random,
    readonly questions: QuestionBank,
  ) {}

  get active(): Player {
    return this.state.players[this.state.activeIndex];
  }

  get values() {
    return this.state.setup.values;
  }

  get roundEvent(): RoundEvent {
    return roundEvent(this.state.roundEventId);
  }

  player(id: string): Player | undefined {
    return this.state.players.find((player) => player.id === id);
  }

  /** Another player than the active one, or nothing when the id is not valid. */
  otherPlayer(id: string): Player | undefined {
    return id === this.active.id ? undefined : this.player(id);
  }

  step<K extends StepKind>(kind: K): StepOf<K> {
    const { step } = this.state;
    if (step.kind !== kind) throw new Error(`Expected step ${kind}, but it is ${step.kind}`);
    return step as StepOf<K>;
  }

  goTo(step: Step): void {
    this.state.step = step;
    this.state.stepId = this.nextId();
    this.state.dispute = null;
  }

  /** Puts steps before the ones that already wait in this turn. */
  doFirst(...steps: Step[]): void {
    this.state.queue.unshift(...steps);
  }

  notify(player: Player, notice: NoticeContent): void {
    player.inbox = [...player.inbox, { id: this.nextId(), ...notice }].slice(-INBOX_SIZE);
  }

  nextId(): number {
    return ++this.state.lastId;
  }
}
