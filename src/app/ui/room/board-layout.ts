import { Place } from '../../domain/model/square';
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
  /** Which way the road goes on from each square, in degrees. */
  headings: number[];
  /** Flows between two stretches of the road, under its bridges. */
  river: string;
  bridges: Point[];
  decor: (Point & { type: DecorType })[];
  /** Small free places between the decor, beside the road. */
  spots: Point[];
}

export const CELL = 64;
/** The river comes from beyond the board and leaves it on the other side. */
const BEYOND = 1200;

/** Draws the road, with a river across it and some of the decor wherever it leaves room. */
export function layoutFor(road: Place[], decor: DecorType[]): BoardLayout {
  const columns = Math.max(...road.map(({ column }) => column)) + 1;
  const rows = Math.max(...road.map(({ row }) => row)) + 1;
  const points = road.map(({ column, row }) => ({
    x: (column + 0.5) * CELL,
    y: (row + 0.5) * CELL,
  }));
  /** For each row, the columns where the road goes down from it. */
  const crossings = Array.from({ length: rows - 1 }, (_, row) => crossingsAfter(row, road));
  const riverAfter = quietestRow(crossings);
  const river = riverAcross(riverAfter, crossings[riverAfter], columns);
  return {
    width: columns * CELL,
    height: rows * CELL,
    points,
    ...river,
    headings: headingsAlong(points),
    decor: crossings.flatMap((crossed, row) =>
      row === riverAfter ? [] : decorAfter(row, crossed, columns, decor),
    ),
    spots: crossings.flatMap((crossed, row) =>
      row === riverAfter ? [] : spotsAfter(row, crossed, columns),
    ),
    road: `M${points.map(({ x, y }) => `${x} ${y}`).join('L')}Z`,
  };
}

function headingsAlong(points: Point[]): number[] {
  return points.map((from, index) => {
    const to = points[(index + 1) % points.length];
    return (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI;
  });
}

function crossingsAfter(row: number, road: Place[]): number[] {
  return road
    .filter((place, index) => {
      const next = road[(index + 1) % road.length];
      return place.column === next.column && Math.min(place.row, next.row) === row;
    })
    .map(({ column }) => column);
}

/** Near the middle, where the river needs the fewest bridges. */
function quietestRow(crossings: number[][]): number {
  const middle = Math.floor((crossings.length - 1) / 2);
  return [middle, middle - 1, middle + 1].reduce((best, row) =>
    crossings[row] && crossings[row].length < crossings[best].length ? row : best,
  );
}

function riverAcross(
  row: number,
  crossed: number[],
  columns: number,
): Pick<BoardLayout, 'river' | 'bridges'> {
  const y = (row + 1) * CELL;
  const bends = Math.ceil((columns * CELL + 2 * BEYOND) / CELL);
  return {
    river: `M${-BEYOND} ${y}q${CELL / 4} -8 ${CELL / 2} 0${`t${CELL / 2} 0`.repeat(bends * 2)}`,
    bridges: crossed.map((column) => ({ x: (column + 0.5) * CELL, y })),
  };
}

function decorAfter(
  row: number,
  crossed: number[],
  columns: number,
  decor: DecorType[],
): BoardLayout['decor'] {
  return Array.from({ length: columns }, (_, column) => column)
    .filter((column) => !crossed.includes(column))
    .map((column, index) => ({
      type: decor[(row * 4 + index) % decor.length],
      x: (column + 0.5 + (index % 2 === 0 ? 0.12 : -0.15)) * CELL,
      y: (row + 1) * CELL + 9,
    }));
}

function spotsAfter(row: number, crossed: number[], columns: number): Point[] {
  return Array.from({ length: columns - 1 }, (_, column) => column + 1)
    .filter((column) => !crossed.includes(column) && !crossed.includes(column - 1))
    .map((column) => ({ x: column * CELL, y: (row + 1) * CELL + 11 }));
}
