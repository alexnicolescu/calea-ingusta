import { Landscape } from '../../../domain/model/landscape';
import { Season } from '../../../domain/model/season';
import { Light } from './atmosphere';

export type Flyer = 'stork' | 'gull' | 'eagle' | 'geese' | 'robin' | 'parrot';

const AT_HOME: Partial<Record<Landscape, Flyer>> = {
  seaside: 'gull',
  island: 'gull',
  mountains: 'eagle',
  desert: 'eagle',
  steppe: 'eagle',
  highlands: 'eagle',
  north: 'geese',
  jungle: 'parrot',
  outback: 'parrot',
  vineyards: 'gull',
  lagoon: 'gull',
};
const OF_SEASON: Record<Season, Flyer> = {
  spring: 'stork',
  summer: 'eagle',
  autumn: 'geese',
  winter: 'robin',
};

/** @returns which birds cross the sky; at night and in a storm there are none */
export function flyerOf(landscape: Landscape, season: Season, light: Light): Flyer | null {
  if (light === 'night' || light === 'storm') return null;
  return AT_HOME[landscape] ?? OF_SEASON[season];
}
