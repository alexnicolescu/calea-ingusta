import { roundRange } from '../../../domain/content/game-lengths';
import { GameView } from '../../../domain/model/views';

const SEASONS = ['spring', 'summer', 'autumn', 'winter'] as const;
export type Season = (typeof SEASONS)[number];

/** Follows the longest possible game, so that the season does not betray the real end. */
export function seasonOf({ round, setup, players }: GameView): Season {
  const [, longest] = roundRange(setup.length, players.length);
  const index = Math.floor(((round - 1) / longest) * SEASONS.length);
  return SEASONS[Math.min(index, SEASONS.length - 1)];
}
