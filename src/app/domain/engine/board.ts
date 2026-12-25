import { BOARD_MIX, ROAD_BLOCKS } from '../content/squares';
import { BoardSize, Place, SquareType } from '../model/square';
import { pick, Random, shuffle } from './random';

/** A block has two places on each side. */
const BLOCK = 2;
const PLACES_IN_BLOCK = BLOCK * BLOCK;
/** Few orders cannot be put right by swapping; then another one is dealt. */
const TRIES = 50;
const DIRECTIONS = {
  up: { column: 0, row: -1 },
  right: { column: 1, row: 0 },
  down: { column: 0, row: 1 },
  left: { column: -1, row: 0 },
};

/**
 * A closed road of another shape every time, which never crosses itself. Blocks grow into a
 * tree without loops, and the road goes all the way round it.
 */
export function createRoad(size: BoardSize, random: Random): Place[] {
  const passages = growBlocks(size, random);
  const start: Place = { column: 0, row: 0 };
  const road = [start];
  for (let place = nextPlace(start, passages); keyOf(place) !== keyOf(start);) {
    road.push(place);
    place = nextPlace(place, passages);
  }
  const left = Math.min(...road.map(({ column }) => column));
  const top = Math.min(...road.map(({ row }) => row));
  return road.map(({ column, row }) => ({ column: column - left, row: row - top }));
}

/** @returns the ways between neighbouring blocks, in both directions */
function growBlocks(size: BoardSize, random: Random): Set<string> {
  const blocks: Place[] = [{ column: 0, row: 0 }];
  const passages = new Set<string>();
  while (blocks.length < size / PLACES_IN_BLOCK) {
    const [from, to] = pick(
      random,
      blocks.flatMap((block) =>
        neighboursOf(block)
          .filter((next) => !has(blocks, next) && fits([...blocks, next], ROAD_BLOCKS[size]))
          .map((next) => [block, next]),
      ),
    );
    blocks.push(to);
    passages.add(passage(from, to)).add(passage(to, from));
  }
  return passages;
}

function fits(blocks: Place[], limit: { columns: number; rows: number }): boolean {
  const span = (values: number[]) => Math.max(...values) - Math.min(...values) + 1;
  return (
    span(blocks.map(({ column }) => column)) <= limit.columns &&
    span(blocks.map(({ row }) => row)) <= limit.rows
  );
}

/** Goes clockwise round the block, unless there is a way into the block on the left hand. */
function nextPlace(place: Place, passages: Set<string>): Place {
  const block = { column: Math.floor(place.column / 2), row: Math.floor(place.row / 2) };
  const isLeft = place.column === block.column * BLOCK;
  const isTop = place.row === block.row * BLOCK;
  const { up, right, down, left } = DIRECTIONS;
  const [out, on] = isTop
    ? isLeft
      ? [up, right]
      : [right, down]
    : isLeft
      ? [left, up]
      : [down, left];
  return moved(place, passages.has(passage(block, moved(block, out))) ? out : on);
}

/**
 * Puts the squares along the road in any order, but never two of the same type side by side,
 * not even when the road only passes by.
 */
export function createBoard(road: Place[], random: Random): SquareType[] {
  const size = road.length as BoardSize;
  const mix = Object.entries(BOARD_MIX[size]) as [SquareType, number][];
  const squares = mix.flatMap(([type, count]) => Array<SquareType>(count).fill(type));
  const indexes = new Map(road.map((place, index) => [keyOf(place), index]));
  const neighbours = road.map((place) =>
    neighboursOf(place).flatMap((next) => indexes.get(keyOf(next)) ?? []),
  );
  let board: SquareType[];
  let triesLeft = TRIES;
  do board = separate(shuffle(random, squares), neighbours);
  while (hasTwins(board, neighbours) && --triesLeft > 0);
  return board;
}

/** Swaps squares as long as that leaves fewer neighbours of the same type. */
function separate(board: SquareType[], neighbours: number[][]): SquareType[] {
  const twinsOf = (index: number) =>
    neighbours[index].filter((next) => board[next] === board[index]).length;
  const swap = (a: number, b: number) => ([board[a], board[b]] = [board[b], board[a]]);
  for (let index = 0; index < board.length; index++) {
    if (twinsOf(index) === 0) continue;
    const better = board.findIndex((_, other) => {
      const before = twinsOf(index) + twinsOf(other);
      swap(index, other);
      const after = twinsOf(index) + twinsOf(other);
      swap(index, other);
      return after < before;
    });
    if (better < 0) continue;
    swap(index, better);
    index = -1;
  }
  return board;
}

function hasTwins(board: SquareType[], neighbours: number[][]): boolean {
  return board.some((type, index) => neighbours[index].some((next) => board[next] === type));
}

function neighboursOf(place: Place): Place[] {
  return Object.values(DIRECTIONS).map((direction) => moved(place, direction));
}

function moved({ column, row }: Place, by: Place): Place {
  return { column: column + by.column, row: row + by.row };
}

function has(places: Place[], place: Place): boolean {
  return places.some((other) => keyOf(other) === keyOf(place));
}

function passage(from: Place, to: Place): string {
  return `${keyOf(from)}>${keyOf(to)}`;
}

function keyOf({ column, row }: Place): string {
  return `${column},${row}`;
}
