import { BoardSize } from '../../domain/model/square';

export interface Point {
  x: number;
  y: number;
}

export interface BoardLayout {
  width: number;
  height: number;
  points: Point[];
  road: string;
  /** Places between the turns of the road, for decoration. */
  bushes: Point[];
}

export const CELL = 64;
const COLUMNS: Record<BoardSize, number> = { 24: 4, 36: 6, 48: 6 };

/**
 * A closed road that winds through a grid and visits every place once: along the top,
 * down in turns, and back up through the first column.
 */
export function layoutFor(size: BoardSize): BoardLayout {
  const columns = COLUMNS[size];
  const rows = size / columns;
  const cells: [column: number, row: number][] = [];
  for (let row = 0; row < rows; row++) {
    const inRow = Array.from({ length: columns - 1 }, (_, index) => index + 1);
    if (row % 2 === 1) inRow.reverse();
    cells.push(...inRow.map((column): [number, number] => [column, row]));
  }
  for (let row = rows - 1; row >= 0; row--) cells.push([0, row]);
  const points = cells.map(([column, row]) => ({
    x: (column + 0.5) * CELL,
    y: (row + 0.5) * CELL,
  }));
  return {
    width: columns * CELL,
    height: rows * CELL,
    points,
    bushes: Array.from({ length: rows - 1 }, (_, row) => bushAfter(row, columns)),
    road: `M${points.map(({ x, y }) => `${x} ${y}`).join('L')}Z`,
  };
}

function bushAfter(row: number, columns: number): Point {
  const widthBetweenTurns = columns - 3;
  const column = 2 + ((row * 0.7) % widthBetweenTurns);
  return { x: (column + 0.5) * CELL, y: (row + 1) * CELL };
}
