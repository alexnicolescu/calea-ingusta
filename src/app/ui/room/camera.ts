import { BoardLayout, CELL, Point } from './board-layout';

/** The place where the board is shown, in pixels. */
export interface BoardWindow {
  width: number;
  height: number;
  /** How much of the height is not covered by a sheet. */
  open: number;
}

/** How the board is moved and enlarged, from its top left corner. */
export interface Camera {
  x: number;
  y: number;
  scale: number;
}

/** A square looks this large when the camera comes near. */
const NEAR_SQUARE = 96;
const MOST_ZOOM = 2.2;
/** Seen beyond the edge of the board, so that a pawn there is whole. */
const MARGIN = 36;

/** The width of the whole board when it fits into the window. */
export function fittedWidth({ width, height }: BoardLayout, window: BoardWindow): number {
  return Math.min(window.width, (window.height * width) / height);
}

/** How near the camera may come; 1 when the squares are large enough as they are. */
export function nearestScale(layout: BoardLayout, window: BoardWindow): number {
  const square = (fittedWidth(layout, window) / layout.width) * CELL;
  return Math.max(1, Math.min(NEAR_SQUARE / square, MOST_ZOOM));
}

/** Keeps a point of the board in the middle of the open part, without going past the edges. */
export function lookAt(
  point: Point,
  layout: BoardLayout,
  window: BoardWindow,
  scale: number,
): Camera {
  const zoom = (fittedWidth(layout, window) / layout.width) * scale;
  return {
    x: shift(point.x * zoom, layout.width * zoom, window.width),
    y: shift(point.y * zoom, layout.height * zoom, window.open),
    scale,
  };
}

function shift(at: number, length: number, room: number): number {
  if (length <= room) return (room - length) / 2;
  return Math.min(MARGIN, Math.max(room - length - MARGIN, room / 2 - at));
}
