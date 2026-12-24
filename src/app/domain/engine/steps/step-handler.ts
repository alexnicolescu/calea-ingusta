import { Command } from '../../model/command';
import { Player } from '../../model/player';
import { StepKind, StepOf } from '../../model/step';
import { GameContext } from '../game-context';

export type CommandOf<T extends Command['type']> = Extract<Command, { type: T }>;

/** The rules of one kind of step. Adding a step means adding a handler to the registry. */
export interface StepHandler<K extends StepKind> {
  /** Who may answer the step; by default, the active player. */
  isFor?(game: GameContext, step: StepOf<K>, player: Player): boolean;
  /** The time to decide; by default, DECISION_SECONDS. */
  seconds?(step: StepOf<K>): number;
  /** Commands that make no sense for the step are ignored. */
  handle(game: GameContext, step: StepOf<K>, player: Player, command: Command): void;
  /** What happens when nobody answers in time. */
  onTimeout(game: GameContext, step: StepOf<K>): void;
}

export const DECISION_SECONDS = 60;
