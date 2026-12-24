import { GameValues } from './game-values';
import { Player, PlayerIdentity } from './player';
import { Reward, Step } from './step';
import { BoardSize, SquareType } from './square';

export type GameLength = 'short' | 'medium' | 'long';

/** How hard the questions are in the whole game. */
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameSetup {
  length: GameLength;
  difficulty: Difficulty;
  boardSize: BoardSize;
  values: GameValues;
}

export interface Move {
  id: number;
  playerId: string;
  /** Every square on the way, the starting one included. */
  path: number[];
  die?: number;
}

/** A rejected written answer, which the host may still accept. */
export interface Dispute {
  playerId: string;
  questionId: string;
  answer: string;
  reward: Reward;
}

/** The whole game, known only to the host's phone. */
export interface GameState {
  hostId: string;
  setup: GameSetup;
  board: SquareType[];
  players: Player[];
  phase: 'playing' | 'finished';
  round: number;
  /** Secret: Armageddon comes after this round. */
  totalRounds: number;
  roundEventId: string;
  activeIndex: number;
  step: Step;
  stepId: number;
  /** Steps that still follow in the current turn. */
  queue: Step[];
  usedQuestionIds: string[];
  /** Missed questions, which come back later for somebody else. */
  retries: { questionId: string; missedBy: string }[];
  dispute: Dispute | null;
  lastMove: Move | null;
  /** A right answer, for the happy pawn everybody sees. */
  cheer: { id: number; playerId: string } | null;
  lastId: number;
}

export interface NewGame {
  hostId: string;
  setup: GameSetup;
  players: PlayerIdentity[];
}
