import { Landscape } from '../../../domain/model/landscape';
import { GameView } from '../../../domain/model/views';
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

/** Every country has homes, of its own kind: there are people to talk to everywhere. */
export const SCENES: Record<Landscape, Scene> = {
  village: {
    decor: ['tree', 'flowers', 'house', 'bush', 'pine', 'cottage', 'stones', 'tree', 'pond'],
    horizon: [
      at('lamb', 96, 214, 0.9),
      at('tree', 26, 214, 1.1),
      at('house', 58, 210, 1.1),
      at('cottage', 298, 211, 1.1),
      at('pine', 352, 208, 1.2),
      at('pine', 372, 212, 1),
    ],
    foreground: [
      at('lamb', 112, 88, 1.2),
      at('tree', 24, 66, 1.7),
      at('flowers', 66, 78, 1.3),
      at('bush', 142, 78, 1.3),
      at('house', 192, 74, 1.5),
      at('flowers', 246, 84, 1.2),
      at('cottage', 304, 76, 1.5),
      at('pine', 366, 76, 1.6),
    ],
  },
  forest: {
    decor: ['pine', 'tree', 'mushrooms', 'cabin', 'pine', 'stump', 'tree', 'pine', 'bush'],
    horizon: [
      at('fawn', 124, 214, 1),
      at('pine', 18, 212, 1.5),
      at('pine', 42, 216, 1.2),
      at('cabin', 84, 210, 1.1),
      at('tree', 288, 212, 1.4),
      at('pine', 322, 210, 1.6),
      at('pine', 350, 214, 1.3),
      at('tree', 378, 214, 1.5),
    ],
    foreground: [
      at('fawn', 262, 88, 1.2),
      at('pine', 20, 70, 1.9),
      at('tree', 62, 76, 1.6),
      at('mushrooms', 112, 82, 1.2),
      at('cabin', 176, 76, 1.6),
      at('stump', 238, 82, 1.2),
      at('pine', 288, 72, 1.8),
      at('tree', 332, 78, 1.6),
      at('pine', 372, 74, 1.9),
    ],
  },
  seaside: {
    decor: ['palm', 'shells', 'beachHouse', 'parasol', 'bush', 'palm', 'stones', 'flowers'],
    horizon: [
      at('boat', 128, 188, 0.7),
      at('boat', 236, 196, 1),
      at('palm', 22, 218, 1.3),
      at('beachHouse', 64, 216, 1.1),
      at('lighthouse', 350, 208, 1.4),
    ],
    foreground: [
      at('palm', 28, 66, 1.7),
      at('beachHouse', 92, 72, 1.5),
      at('shells', 148, 82, 1),
      at('parasol', 204, 80, 1.3),
      at('boat', 284, 128, 1.3),
      at('palm', 362, 72, 1.7),
    ],
  },
  mountains: {
    decor: ['pine', 'peak', 'chalet', 'stones', 'pine', 'flowers', 'peak', 'pine', 'cabin'],
    horizon: [
      at('ibex', 140, 208, 0.9),
      at('pine', 22, 212, 1.2),
      at('chalet', 62, 212, 1.1),
      at('pine', 98, 212, 1),
      at('pine', 296, 210, 1.1),
      at('chalet', 330, 212, 1),
      at('pine', 368, 212, 1.3),
    ],
    foreground: [
      at('ibex', 282, 92, 1.2),
      at('pine', 22, 70, 1.8),
      at('stones', 66, 82, 1.4),
      at('chalet', 128, 78, 1.6),
      at('flowers', 188, 84, 1.2),
      at('peak', 246, 78, 1.8),
      at('pine', 306, 76, 1.6),
      at('chalet', 358, 80, 1.4),
    ],
  },
  lake: {
    decor: ['pond', 'tree', 'cottage', 'reeds', 'bush', 'flowers', 'pond', 'pine', 'tree'],
    horizon: [
      at('duck', 222, 224, 0.8),
      at('boat', 176, 218, 0.8),
      at('cottage', 48, 212, 1.1),
      at('tree', 16, 214, 1.3),
      at('reeds', 96, 224, 0.9),
      at('reeds', 268, 226, 1),
      at('cabin', 326, 212, 1.1),
      at('tree', 366, 212, 1.4),
    ],
    foreground: [
      at('duck', 206, 84, 1),
      at('tree', 24, 68, 1.7),
      at('cottage', 84, 78, 1.5),
      at('reeds', 140, 84, 1.3),
      at('pond', 200, 88, 1.7),
      at('flowers', 262, 80, 1.2),
      at('cabin', 316, 78, 1.5),
      at('tree', 368, 74, 1.6),
    ],
  },
  town: {
    decor: ['townhouse', 'tree', 'shop', 'lamp', 'flats', 'bush', 'stand', 'house', 'flowers'],
    horizon: [
      at('flats', 24, 212, 1.4),
      at('townhouse', 66, 212, 1.3),
      at('tree', 100, 214, 1),
      at('shop', 284, 212, 1.1),
      at('flats', 322, 212, 1.5),
      at('townhouse', 364, 214, 1.3),
    ],
    foreground: [
      at('cat', 228, 88, 1.2),
      at('flats', 24, 74, 1.7),
      at('tree', 66, 80, 1.3),
      at('shop', 114, 78, 1.5),
      at('stand', 168, 84, 1.2),
      at('lamp', 204, 82, 1.5),
      at('townhouse', 256, 78, 1.6),
      at('bush', 306, 82, 1.2),
      at('flats', 354, 78, 1.6),
    ],
  },
  desert: {
    decor: ['palm', 'duneGrass', 'clayHouse', 'stones', 'palm', 'tent', 'duneGrass', 'pond'],
    horizon: [
      at('palm', 20, 214, 1.2),
      at('clayHouse', 58, 212, 1.2),
      at('camel', 104, 214, 0.9),
      at('palm', 152, 218, 1.1),
      at('palm', 226, 218, 1.2),
      at('tent', 300, 212, 1.1),
      at('camel', 342, 214, 1),
      at('palm', 374, 212, 1.3),
    ],
    foreground: [
      at('palm', 24, 68, 1.8),
      at('clayHouse', 78, 78, 1.6),
      at('camel', 142, 82, 1.4),
      at('duneGrass', 196, 84, 1.4),
      at('tent', 256, 80, 1.5),
      at('stones', 308, 84, 1.3),
      at('palm', 360, 74, 1.8),
    ],
  },
  savanna: {
    decor: ['baobab', 'duneGrass', 'hut', 'acacia', 'stones', 'bush', 'hut', 'acacia', 'flowers'],
    horizon: [
      at('acacia', 26, 212, 1.3),
      at('hut', 66, 212, 1.1),
      at('hut', 92, 214, 0.9),
      at('giraffe', 276, 212, 1),
      at('elephant', 318, 214, 0.9),
      at('baobab', 362, 212, 1.4),
    ],
    foreground: [
      at('baobab', 30, 74, 1.8),
      at('hut', 86, 80, 1.6),
      at('giraffe', 140, 80, 1.4),
      at('bush', 184, 84, 1.2),
      at('elephant', 244, 82, 1.3),
      at('hut', 300, 80, 1.5),
      at('acacia', 356, 74, 1.7),
    ],
  },
  terraces: {
    decor: ['paddy', 'bamboo', 'stiltHouse', 'paddy', 'bush', 'palm', 'bamboo', 'stones'],
    horizon: [
      at('bamboo', 18, 214, 1.3),
      at('stiltHouse', 58, 212, 1.2),
      at('heron', 112, 214, 0.8),
      at('stiltHouse', 312, 212, 1),
      at('palm', 346, 212, 1.2),
      at('bamboo', 376, 214, 1.4),
    ],
    foreground: [
      at('bamboo', 20, 70, 1.8),
      at('stiltHouse', 74, 80, 1.6),
      at('paddy', 140, 86, 1.7),
      at('heron', 192, 84, 1.3),
      at('paddy', 246, 86, 1.6),
      at('stiltHouse', 308, 80, 1.5),
      at('bamboo', 366, 74, 1.8),
    ],
  },
  island: {
    decor: ['palm', 'shells', 'beachHouse', 'flowers', 'palm', 'hut', 'stones', 'bush'],
    horizon: [
      at('boat', 96, 190, 0.8),
      at('palm', 20, 218, 1.4),
      at('beachHouse', 60, 216, 1.1),
      at('hut', 322, 214, 1.1),
      at('palm', 352, 214, 1.3),
      at('palm', 376, 218, 1.5),
    ],
    foreground: [
      at('palm', 26, 66, 1.8),
      at('hut', 84, 76, 1.5),
      at('turtle', 140, 84, 1.4),
      at('shells', 184, 84, 1),
      at('beachHouse', 244, 78, 1.5),
      at('flowers', 302, 82, 1.2),
      at('palm', 362, 72, 1.8),
    ],
  },
};

/** A game that began before there were other countries goes on in the village. */
export function landscapeOf({ landscape }: GameView): Landscape {
  return landscape in SCENES ? landscape : 'village';
}

/** Whether the land ends in the sea. */
export function isBeach(landscape: Landscape): boolean {
  return landscape === 'seaside' || landscape === 'island';
}

function at(type: DecorType, x: number, y: number, scale: number): PlacedDecor {
  return { type, x, y, scale };
}
