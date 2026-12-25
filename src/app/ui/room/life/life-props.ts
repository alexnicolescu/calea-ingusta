/** One drawn path: filled, or only a line when it has a stroke. */
export interface Shape {
  d: string;
  fill?: string;
  stroke?: string;
  width?: number;
}

const fill = (color: string, d: string): Shape => ({ d, fill: color });
const line = (color: string, width: number, d: string): Shape => ({ d, stroke: color, width });
const circle = (color: string, x: number, y: number, r: number): Shape =>
  fill(color, `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`);

const WOOD = '#8a5a3c';
const PAPER = '#fffdf6';
const INK = '#4a3a30';

export interface Look {
  shirt: string;
  skin?: string;
  hair?: string;
  hasLongHair?: boolean;
  isSad?: boolean;
}

/** Stands with the feet on its own origin, 60 units high. */
export function person({
  shirt,
  skin = '#f3c9a5',
  hair = '#6b4630',
  hasLongHair = false,
  isSad = false,
}: Look): Shape[] {
  return [
    ...(hasLongHair ? [fill(hair, 'M-15 -46C-18 -66 18 -66 15 -46V-27H-15Z')] : []),
    fill(shirt, 'M-18 0C-18 -26 -10 -32 0 -32C10 -32 18 -26 18 0Z'),
    circle(skin, 0, -44, 14),
    fill(hair, 'M-14 -45C-17 -66 17 -66 14 -45C7 -54 -7 -54 -14 -45Z'),
    circle(INK, -5, -44, 1.7),
    circle(INK, 5, -44, 1.7),
    line(INK, 1.8, isSad ? 'M-4 -35q4 -4 8 0' : 'M-5 -39q5 5 10 0'),
  ];
}

/* The other things stand on the ground too, unless they are meant to hang above it. */

export const heart: Shape[] = [
  fill('#e4573f', 'M0 12C-16 1 -13 -12 -5 -12C-2 -12 0 -9 0 -7C0 -9 2 -12 5 -12C13 -12 16 1 0 12Z'),
];

export const bubble: Shape[] = [
  fill(PAPER, 'M-24 -16H24V10H4L-6 20V10H-24Z'),
  line('#178580', 3, 'M-15 -7H15M-15 2H7'),
];

export const angryBubble: Shape[] = [
  fill(PAPER, 'M-24 -16H24V10H4L-6 20V10H-24Z'),
  line('#c93f23', 3.5, 'M-14 -8l6 5l6 -5l6 5l6 -5M-8 4h12'),
];

export const cart: Shape[] = [
  line(INK, 3, 'M16 -62C24 -66 28 -62 28 -56'),
  fill('#2f79c4', 'M-20 -62H18V-8H-20Z'),
  fill(PAPER, 'M-15 -56H-3V-38H-15ZM1 -56H13V-38H1ZM-15 -32H-3V-14H-15ZM1 -32H13V-14H1Z'),
  fill('#f0b429', 'M-13 -54H-5V-47H-13ZM3 -30H11V-23H3Z'),
  fill('#cf4a78', 'M3 -54H11V-47H3Z'),
  fill('#178580', 'M-13 -30H-5V-23H-13Z'),
  circle(INK, -14, -4, 4),
  circle(INK, 12, -4, 4),
];

export const calendar: Shape[] = [
  fill(PAPER, 'M-26 -56H26V0H-26Z'),
  fill('#e4573f', 'M-26 -60H26V-44H-26Z'),
  line(INK, 3, 'M-14 -65V-55M14 -65V-55'),
  fill('#cfe3ee', 'M-19 -38H-9V-29H-19ZM-5 -38H5V-29H-5ZM9 -38H19V-29H9ZM-19 -13H-9V-4H-19Z'),
  fill('#8bcb8f', 'M-19 -25H-9V-16H-19ZM-5 -25H5V-16H-5ZM9 -25H19V-16H9ZM-5 -13H5V-4H-5Z'),
];

export const pool: Shape[] = [
  fill('#6fbfe0', 'M-70 -30H70V0H-70Z'),
  line(
    '#d9f0f8',
    3,
    'M-62 -24q8 -5 16 0t16 0t16 0t16 0t16 0t16 0t16 0M-50 -11q8 -5 16 0t16 0t16 0',
  ),
];

export const book: Shape[] = [
  fill(
    PAPER,
    'M0 -22C-10 -29 -22 -29 -30 -26V0C-22 -3 -10 -3 0 3C10 -3 22 -3 30 0V-26C22 -29 10 -29 0 -22Z',
  ),
  line(WOOD, 2.5, 'M0 -22V3M-24 -19q9 -2 18 3M-24 -11q9 -2 18 3M6 -16q9 -5 18 -3M6 -8q9 -5 18 -3'),
];

export const table: Shape[] = [
  fill(WOOD, 'M-56 -28H56V-21H-56ZM-48 -21H-42V0H-48ZM42 -21H48V0H42Z'),
];

export const meal: Shape[] = [
  fill(PAPER, 'M-20 -6H20C18 2 -18 2 -20 -6Z'),
  fill('#e39a3b', 'M-14 -6C-14 -18 14 -18 14 -6Z'),
  line('#ffffff', 2.5, 'M-6 -21q-4 -5 0 -10M6 -21q-4 -5 0 -10'),
];

export const hall: Shape[] = [
  fill('#fff3d9', 'M-44 0V-40L0 -62L44 -40V0Z'),
  fill('#c9674a', 'M-52 -36L0 -66L52 -36L46 -30L0 -56L-46 -30Z'),
  fill('#9ed3e6', 'M-36 -28H-16V-12H-36ZM16 -28H36V-12H16Z'),
  fill(WOOD, 'M-9 0V-28H9V0Z'),
];

export const scaffolding: Shape[] = [
  line('#b98a55', 4, 'M-50 0V-62M50 0V-62M-50 -20H50M-50 -44H50M-50 -20L-24 -44M50 -20L24 -44'),
];

export const helmet: Shape[] = [
  fill('#f0b429', 'M-16 0C-16 -20 16 -20 16 0Z'),
  fill('#d99a1e', 'M-20 -2H20V3H-20ZM-3 -17H3V-2H-3Z'),
];

export const suitcase: Shape[] = [
  line(INK, 3, 'M-7 -28V-34H7V-28'),
  fill('#b0563c', 'M-20 -28H20V0H-20Z'),
  fill('#d9a05b', 'M-13 -28H-9V0H-13ZM9 -28H13V0H9Z'),
];

export const signpost: Shape[] = [
  fill(WOOD, 'M-3 -66H3V0H-3Z'),
  fill('#f0b429', 'M-6 -62H26L34 -54L26 -46H-6Z'),
  fill('#8bcb8f', 'M6 -42H-26L-34 -34L-26 -26H6Z'),
];

export const lectern: Shape[] = [
  fill(WOOD, 'M-20 -34H20L15 0H-15Z'),
  fill('#a87a44', 'M-24 -38H24V-31H-24Z'),
  fill(PAPER, 'M-12 -42L0 -39L12 -42V-38H-12Z'),
];

export const bed: Shape[] = [
  fill(WOOD, 'M-50 -46H-43V0H-50ZM46 -26H53V0H46Z'),
  fill(PAPER, 'M-43 -30H46V-10H-43Z'),
  fill('#7fb9d6', 'M-12 -34C8 -40 30 -38 46 -30V-8H-12Z'),
  circle('#f3c9a5', -26, -35, 11),
  fill('#6b4630', 'M-37 -36C-38 -52 -14 -52 -15 -36C-21 -42 -31 -42 -37 -36Z'),
  line(INK, 1.8, 'M-32 -34q2 2 4 0M-24 -34q2 2 4 0M-29 -29q3 2 6 0'),
];

export const flowers: Shape[] = [
  line('#3a915b', 2.5, 'M0 0L-7 -16M0 0V-20M0 0L7 -16'),
  circle('#f48fb1', -8, -18, 5),
  circle('#f0b429', 0, -23, 5),
  circle('#cf4a78', 8, -18, 5),
];

export const door: Shape[] = [
  fill('#fff3d9', 'M-22 -74H22V0H-22Z'),
  fill('#b0563c', 'M-16 -68H16V0H-16Z'),
  fill('#9ed3e6', 'M-10 -61H10V-42H-10Z'),
  circle('#ffd866', 10, -30, 2.5),
];

export const board: Shape[] = [
  fill(WOOD, 'M-44 -58H44V-8H-44Z'),
  fill('#2f6b52', 'M-39 -53H39V-13H-39Z'),
  line('#e8f3ec', 3, 'M-30 -43H8M-30 -33H20M-30 -23H-4'),
];

export const globe: Shape[] = [
  circle('#6fbfe0', 0, -30, 24),
  fill(
    '#5fae6c',
    'M-15 -44C-8 -52 0 -49 -1 -43C-2 -36 -11 -37 -12 -30C-17 -31 -20 -39 -15 -44ZM4 -35C11 -41 20 -36 20 -29C17 -18 12 -12 7 -15C4 -20 0 -28 4 -35Z',
  ),
];

export const clock: Shape[] = [
  circle(INK, 0, -24, 22),
  circle(PAPER, 0, -24, 18),
  line(INK, 3, 'M0 -36V-24L9 -19'),
];

export const desk: Shape[] = [
  ...table,
  fill('#3d5563', 'M-20 -58H20V-33H-20ZM-4 -33H4V-28H-4Z'),
  fill('#bfe6f2', 'M-16 -54H16V-37H-16Z'),
];

export const phone: Shape[] = [
  fill('#26343f', 'M-19 -68H19V0H-19Z'),
  fill('#d9eef6', 'M-15 -62H15V-8H-15Z'),
  fill('#cf4a78', 'M-11 -57H11V-42H-11Z'),
  fill('#f0b429', 'M-11 -38H11V-24H-11Z'),
  line('#7a8b96', 2.5, 'M-11 -18H11M-11 -13H3'),
];

export const bills: Shape[] = [
  fill(PAPER, 'M-22 -54H14V-6H-22Z'),
  fill('#ffeeb5', 'M-10 -48H26V0H-10Z'),
  line(INK, 2.5, 'M-3 -38H18M-3 -29H18M-3 -20H9'),
  line('#c93f23', 3.5, 'M8 -9H19'),
];

export const cloud: Shape[] = [
  circle('#8ea3b0', -15, 0, 12),
  circle('#8ea3b0', 1, -7, 15),
  circle('#8ea3b0', 17, 0, 12),
  fill('#8ea3b0', 'M-20 0H22V12H-20Z'),
  line('#7fb9d6', 3, 'M-14 18l-3 8M1 18l-3 8M16 18l-3 8'),
];

export const scarf: Shape[] = [
  fill('#e4573f', 'M-14 -34C-8 -28 8 -28 14 -34V-26C8 -21 -8 -21 -14 -26Z'),
  fill('#c93f23', 'M5 -27H12V-8H5Z'),
];

export const teaCup: Shape[] = [
  fill(PAPER, 'M-12 -16H10V-6C10 2 -12 2 -12 -6Z'),
  line(PAPER, 3, 'M10 -13C18 -14 18 -4 10 -5'),
  line('#ffffff', 2.5, 'M-5 -20q-4 -5 0 -9M4 -20q-4 -5 0 -9'),
];

export const sofa: Shape[] = [
  fill('#7a52b3', 'M-52 -40H52V-6H-52Z'),
  fill('#6641a0', 'M-60 -30H-46V0H-60ZM46 -30H60V0H46ZM-46 -16H46V-2H-46Z'),
];

export const boxes: Shape[] = [
  fill('#c99a5e', 'M-24 -26H20V0H-24ZM-14 -48H16V-26H-14Z'),
  line('#a87a44', 3, 'M-2 -26V-15M1 -48V-39'),
];

export const van: Shape[] = [
  fill('#178580', 'M-44 -52H16V-8H-44Z'),
  fill('#f0b429', 'M16 -38H34L46 -22V-8H16Z'),
  fill('#d9eef6', 'M21 -33H32L40 -22H21Z'),
  circle(INK, -26, -7, 8),
  circle(INK, 28, -7, 8),
  circle('#c6d2d8', -26, -7, 3),
  circle('#c6d2d8', 28, -7, 3),
];

export const moon: Shape[] = [fill('#fff1b8', 'M6 -14A15 15 0 1 0 14 10A13 13 0 0 1 6 -14Z')];
