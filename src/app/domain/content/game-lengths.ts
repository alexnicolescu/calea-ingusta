import { GameLength, GameSetup } from '../model/game-state';

export type RoundRange = [min: number, max: number];

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 12;
/** On average: every other square is free, and a move that ends there is short. */
export const SECONDS_PER_MOVE = 32;

export const LENGTH_NAMES: Record<GameLength, string> = {
  short: 'Scurtă',
  medium: 'Medie',
  long: 'Lungă',
};

const RANGES: { upTo: number; rounds: Record<GameLength, RoundRange> }[] = [
  { upTo: 4, rounds: { short: [12, 17], medium: [17, 23], long: [23, 31] } },
  { upTo: 8, rounds: { short: [12, 18], medium: [18, 27], long: [27, 37] } },
  { upTo: MAX_PLAYERS, rounds: { short: [15, 22], medium: [22, 31], long: [31, 43] } },
];

export function roundRange(length: GameLength, playerCount: number): RoundRange {
  const range = RANGES.find(({ upTo }) => playerCount <= upTo) ?? RANGES[RANGES.length - 1];
  return range.rounds[length];
}

interface GameTime {
  round: number;
  setup: Pick<GameSetup, 'length'>;
  players: unknown[];
}

/**
 * Splits the longest possible game in equal stages, so that they do not betray the real end.
 * @returns the index of the current stage
 */
export function stageOf({ round, setup, players }: GameTime, stages: number): number {
  const [, longest] = roundRange(setup.length, players.length);
  return Math.min(Math.floor((stages * (round - 1)) / longest), stages - 1);
}
