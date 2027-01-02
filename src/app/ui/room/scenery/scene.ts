import { DecorType } from './decor';

export interface PlacedDecor {
  type: DecorType;
  x: number;
  y: number;
  scale: number;
}

export interface Scene {
  /** Takes turns on the grass between the squares. */
  decor: DecorType[];
  /** Under the sky; the ground is at a height of about 210. */
  horizon: PlacedDecor[];
  /** Below the board; the ground is at a height of about 76. */
  foreground: PlacedDecor[];
}

export function at(type: DecorType, x: number, y: number, scale: number): PlacedDecor {
  return { type, x, y, scale };
}
