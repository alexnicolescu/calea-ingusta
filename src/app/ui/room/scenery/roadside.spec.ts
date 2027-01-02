import { SEASONS } from '../../../domain/model/season';
import { FULL_GROWTH } from './atmosphere';
import { grown, RoadsideTime, roadsideFor } from './roadside';

const SPOTS = 30;
const LAND: Omit<RoadsideTime, 'growth'> = { season: 'summer', climate: 'mild', isOnWater: false };

describe('the roadside', () => {
  it('fills with life as the journey goes on', () => {
    const lively = [0, 1, 2, 3].map(
      (growth) => roadsideFor(SPOTS, { ...LAND, growth }).filter(Boolean).length,
    );
    expect(lively[0]).toBe(0);
    expect(lively).toEqual([...lively].sort((one, other) => one - other));
    expect(new Set(lively).size).toBe(4);
  });

  it('leaves footprints only where it snows', () => {
    const winter: RoadsideTime = { ...LAND, season: 'winter', growth: 0 };
    expect(roadsideFor(SPOTS, { ...winter, climate: 'mild' })).toContain('prints');
    expect(roadsideFor(SPOTS, { ...winter, climate: 'warm' })).not.toContain('prints');
  });

  it('has the lion and the lamb only near the end, once', () => {
    for (const season of SEASONS) {
      const at = (growth: number) =>
        roadsideFor(SPOTS, { ...LAND, season, growth }).filter((type) => type === 'lionAndLamb')
          .length;
      expect(at(FULL_GROWTH - 1)).toBe(0);
      expect(at(FULL_GROWTH)).toBe(1);
    }
  });

  it('puts nothing from the land on the water', () => {
    const things = SEASONS.flatMap((season) =>
      roadsideFor(SPOTS, { season, climate: 'warm', growth: FULL_GROWTH, isOnWater: true }),
    );
    expect(new Set(things.filter(Boolean))).toEqual(
      new Set(['lotus', 'pelican', 'buffalo', 'peacefulIsle']),
    );
  });

  it('gives fruit to the trees and leaves the rest as it is', () => {
    expect(grown('tree', 1, 0)).toBe('tree');
    expect(grown('tree', 1, FULL_GROWTH)).toBe('fruitTree');
    expect(grown('house', 0, FULL_GROWTH)).toBe('house');
  });
});
