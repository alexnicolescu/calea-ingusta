import { stageOf } from '../../../domain/content/game-lengths';
import { GameView } from '../../../domain/model/views';

const SEASONS = ['spring', 'summer', 'autumn', 'winter'] as const;
export type Season = (typeof SEASONS)[number];

export function seasonOf(view: GameView): Season {
  return SEASONS[stageOf(view, SEASONS.length)];
}
