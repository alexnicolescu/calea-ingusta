import { BOARD_MIX, BOARD_SIZES } from '../content/squares';
import { Place } from '../model/square';
import { seededRandom } from '../testing/game-fixtures';
import { createBoard, createRoad } from './board';

const SEEDS = Array.from({ length: 1000 }, (_, index) => index + 1);

function distance(a: Place, b: Place): number {
  return Math.abs(a.column - b.column) + Math.abs(a.row - b.row);
}

describe.each(BOARD_SIZES)('a board of %i squares', (size) => {
  const roads = SEEDS.map((seed) => createRoad(size, seededRandom(seed)));

  it('has a closed road that never crosses itself', () => {
    for (const road of roads) {
      expect(new Set(road.map(({ column, row }) => `${column},${row}`)).size).toBe(size);
      expect(road.every((place, at) => distance(place, road[(at + 1) % size]) === 1)).toBe(true);
    }
  });

  it('has a road of another shape almost every time', () => {
    const shapes = new Set(roads.map((road) => JSON.stringify(road)));
    expect(shapes.size).toBeGreaterThan(SEEDS.length / 4);
  });

  it('keeps the same mix, with a free square between any two others', () => {
    roads.forEach((road, index) => {
      const board = createBoard(road, seededRandom(index));
      for (const [type, count] of Object.entries(BOARD_MIX[size])) {
        expect(board.filter((square) => square === type)).toHaveLength(count);
      }
      const isFree = board.map((type) => type === 'free');
      const together = road.filter((place, at) =>
        road.some((other, next) => isFree[at] === isFree[next] && distance(place, other) === 1),
      );
      expect(together).toEqual([]);
    });
  });

  it('never has the same type twice in a row', () => {
    roads.forEach((road, index) => {
      const others = createBoard(road, seededRandom(index)).filter((type) => type !== 'free');
      expect(others.filter((type, at) => type === others[(at + 1) % others.length])).toEqual([]);
    });
  });
});
