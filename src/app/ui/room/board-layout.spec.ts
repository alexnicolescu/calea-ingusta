import { BOARD_SIZES } from '../../domain/content/squares';
import { createRoad } from '../../domain/engine/board';
import { seededRandom } from '../../domain/testing/game-fixtures';
import { layoutFor } from './board-layout';

describe('layoutFor', () => {
  it.each(BOARD_SIZES)('puts a bridge wherever the road of %i squares meets the river', (size) => {
    for (let seed = 1; seed <= 50; seed++) {
      const { points, bridges } = layoutFor(createRoad(size, seededRandom(seed)), ['tree']);
      const river = bridges[0].y;
      const crossed = points.filter(
        ({ y }, index) => (y - river) * (points[(index + 1) % size].y - river) < 0,
      );
      expect(bridges.length).toBe(crossed.length);
      expect(bridges.length).toBeGreaterThanOrEqual(2);
    }
  });

  it.each(BOARD_SIZES)('keeps the free spots off the road of %i squares', (size) => {
    const { points, spots } = layoutFor(createRoad(size, seededRandom(3)), ['tree']);
    expect(spots.length).toBeGreaterThan(0);
    for (const spot of spots) {
      for (const [index, from] of points.entries()) {
        const to = points[(index + 1) % size];
        if (from.x !== to.x) continue;
        const isBeside = spot.y > Math.min(from.y, to.y) && spot.y < Math.max(from.y, to.y);
        if (isBeside) expect(Math.abs(spot.x - from.x)).toBeGreaterThan(32);
      }
    }
  });
});
