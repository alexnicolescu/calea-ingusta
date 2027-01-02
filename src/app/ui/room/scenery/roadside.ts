import { Season } from '../../../domain/model/season';
import { Climate, FULL_GROWTH } from './atmosphere';
import { DecorType } from './decor';

/** They come near only as the road comes to life. */
const LIFE: DecorType[] = ['blossom', 'lamb', 'blossom', 'rabbit', 'blossom', 'fawn'];
const SIGNS: Partial<Record<Season, DecorType[]>> = {
  autumn: ['sheaf', 'basket'],
  winter: ['prints', 'drift', 'prints'],
};
/** In every ten free spots, how many each stage of the journey fills with life. */
const LIFE_PER_STAGE = 2;
/** And how many show the season. */
const SIGNS_IN_TEN = 3;

export interface RoadsideTime {
  season: Season;
  climate: Climate;
  growth: number;
}

/** @returns what stands on each of the free spots beside the road, null where nothing does */
export function roadsideFor(
  spots: number,
  { season, climate, growth }: RoadsideTime,
): (DecorType | null)[] {
  const signs = season === 'winter' && climate === 'warm' ? undefined : SIGNS[season];
  const middle = Math.floor(spots / 2);
  return Array.from({ length: spots }, (_, index) => {
    if (growth === FULL_GROWTH && index === middle) return 'lionAndLamb';
    const turn = (index * 7) % 10;
    if (turn < growth * LIFE_PER_STAGE) return LIFE[index % LIFE.length];
    if (signs && turn >= 10 - SIGNS_IN_TEN) return signs[index % signs.length];
    return null;
  });
}

/** Towards the end of the road the trees bear fruit. */
export function grown(type: DecorType, index: number, growth: number): DecorType {
  const bearsFruit = growth === FULL_GROWTH || (growth === FULL_GROWTH - 1 && index % 2 === 0);
  return type === 'tree' && bearsFruit ? 'fruitTree' : type;
}
