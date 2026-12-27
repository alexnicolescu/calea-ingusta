import { stageOf } from '../../../domain/content/game-lengths';
import { Season, SEASONS } from '../../../domain/model/season';
import { GameView } from '../../../domain/model/views';

export function seasonOf(view: GameView): Season {
  const first = SEASONS.indexOf(view.firstSeason);
  return SEASONS[(first + stageOf(view, SEASONS.length)) % SEASONS.length];
}
