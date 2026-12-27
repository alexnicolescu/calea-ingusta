import { createRoad } from '../../domain/engine/board';
import { seededRandom } from '../../domain/testing/game-fixtures';
import { layoutFor } from './board-layout';
import { fittedWidth, lookAt, nearestScale } from './camera';

const PHONE = { width: 374, height: 460, open: 300 };
const TV = { width: 1100, height: 1000, open: 1000 };

describe('the camera', () => {
  const layout = layoutFor(createRoad(72, seededRandom(1)), []);

  it('comes near on a phone, but not where the squares are already large', () => {
    expect(nearestScale(layout, PHONE)).toBeGreaterThan(1.5);
    expect(nearestScale(layoutFor(createRoad(40, seededRandom(1)), []), TV)).toBe(1);
  });

  it('keeps every square in the open part of the window', () => {
    const scale = nearestScale(layout, PHONE);
    const zoom = (fittedWidth(layout, PHONE) / layout.width) * scale;
    for (const point of layout.points) {
      const { x, y } = lookAt(point, layout, PHONE, scale);
      expect(x + point.x * zoom).toBeGreaterThan(0);
      expect(x + point.x * zoom).toBeLessThan(PHONE.width);
      expect(y + point.y * zoom).toBeGreaterThan(0);
      expect(y + point.y * zoom).toBeLessThan(PHONE.open);
    }
  });

  it('puts a whole board that fits in the middle', () => {
    const { x } = lookAt(layout.points[0], layout, TV, 1);
    expect(x).toBeCloseTo((TV.width - fittedWidth(layout, TV)) / 2);
  });
});
