import { BOARD_SIZES } from '../../domain/content/squares';
import { CELL, layoutFor } from './board-layout';

describe('layoutFor', () => {
  it.each(BOARD_SIZES)('makes a closed road of %i neighbouring squares', (size) => {
    const { points } = layoutFor(size);
    expect(new Set(points.map(({ x, y }) => `${x},${y}`)).size).toBe(size);
    points.forEach((point, index) => {
      const next = points[(index + 1) % size];
      expect(Math.abs(point.x - next.x) + Math.abs(point.y - next.y)).toBe(CELL);
    });
  });
});
