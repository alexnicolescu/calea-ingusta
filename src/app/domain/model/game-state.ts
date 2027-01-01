import { Landscape } from './landscape';
import { GameValues } from './game-values';
import { Player, PlayerIdentity } from './player';
import { Question } from './question';
import { Reward, Step } from './step';
import { Season } from './season';
import { BoardSize, Place, SquareType } from './square';

export type GameLength = 'short' | 'medium' | 'long';

/** How hard the questions are in the whole game. */
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameSetup {
  length: GameLength;
  difficulty: Difficulty;
  boardSize: BoardSize;
  values: GameValues;
}

/** What the host chooses in the lobby. */
export interface RoomSetup extends Omit<GameSetup, 'boardSize'> {
  /** Null for the size that suits the number of players. */
  boardSize: BoardSize | null;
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
  partnerId?: string;
}

/** A question whose time has passed, so that everybody may know its answer. */
export interface ClosedQuestion {
  /** The step in which it was asked. */
  stepId: number;
  question: Question;
}

/** The whole game, known only to the host's phone. */
export interface GameState {
  hostId: string;
  setup: GameSetup;
  board: SquareType[];
  /** The place of each square; the last one leads back to the first. */
  road: Place[];
  /** The others follow it, so that no season betrays that the end is near. */
  firstSeason: Season;
  /** The country around the road; it stays the same through all the seasons. */
  landscape: Landscape;
  players: Player[];
  phase: 'playing' | 'finished';
  /** The host stopped the clock for everybody. */
  isPaused: boolean;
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
  /** From earlier games; they come back only when nothing else is left. */
  askedBeforeIds?: string[];
  /** The text that will be asked about. */
  dailyTextId?: string;
  /** Questions that somebody finds wrong. */
  reportedQuestionIds: string[];
  /** Missed questions, which come back later for somebody else. */
  retries: { questionId: string; missedBy: string }[];
  closedQuestion: ClosedQuestion | null;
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
  askedBeforeIds?: string[];
}
