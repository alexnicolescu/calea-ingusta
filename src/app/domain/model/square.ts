export type SquareType =
  | 'start'
  | 'trial'
  | 'bible'
  | 'creation'
  | 'song'
  | 'history'
  | 'meeting'
  | 'preaching'
  | 'encouragement'
  | 'surprise'
  | 'free';

export type BoardSize = 40 | 56 | 72;

/** Where a square lies on the board, counted from its top left corner. */
export interface Place {
  column: number;
  row: number;
}
