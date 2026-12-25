import { BoardSize } from '../../domain/model/square';
import { DecorType } from './scenery/decor';

export interface Point {
  x: number;
  y: number;
}

export interface BoardLayout {
  width: number;
  height: number;
  points: Point[];
  road: string;
  /** Flows between two stretches of the road, under its bridges. */
  river: string;
  bridges: Point[];
  decor: (Point & { type: DecorType })[];
}

export const CELL = 64;
const DECOR: DecorType[] = ['tree', 'flowers', 'house', 'bush', 'pine', 'stones', 'tree', 'bush'];
/** The river comes from beyond the board and leaves it on the other side. */
const BEYOND = 1200;
const COLUMNS: Record<BoardSize, number> = { 24: 4, 36: 6, 48: 6 };

/**
 * A closed road that winds through a grid and visits every place once: along the top,
 * down in turns, and back up through the first column.
 */
export function layoutFor(size: BoardSize): BoardLayout {
  const columns = COLUMNS[size];
  const rows = size / columns;
  const riverAfter = Math.floor(rows / 2) - 1;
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
    ...riverBetween(riverAfter, columns),
    decor: Array.from({ length: rows - 1 }, (_, row) => row)
      .filter((row) => row !== riverAfter)
      .flatMap((row) => decorAfter(row, columns)),
    road: `M${points.map(({ x, y }) => `${x} ${y}`).join('L')}Z`,
  };
}

/** After an even row the road turns down in the last column, after an odd one in the second. */
function turnAfter(row: number, columns: number): number {
  return row % 2 === 0 ? columns - 1 : 1;
}

function riverBetween(row: number, columns: number): Pick<BoardLayout, 'river' | 'bridges'> {
  const y = (row + 1) * CELL;
  const bends = Math.ceil((columns * CELL + 2 * BEYOND) / CELL);
  return {
    river: `M${-BEYOND} ${y}q${CELL / 4} -8 ${CELL / 2} 0${`t${CELL / 2} 0`.repeat(bends * 2)}`,
    bridges: [0, turnAfter(row, columns)].map((column) => ({ x: (column + 0.5) * CELL, y })),
  };
}

function decorAfter(row: number, columns: number): BoardLayout['decor'] {
  const first = turnAfter(row, columns) === 1 ? 2 : 1;
  return Array.from({ length: columns - 2 }, (_, index) => ({
    type: DECOR[(row * 3 + index) % DECOR.length],
    x: (first + index + 0.5 + (index % 2 === 0 ? 0.12 : -0.15)) * CELL,
    y: (row + 1) * CELL + 9,
  }));
}
