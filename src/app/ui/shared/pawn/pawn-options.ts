import {
  Face,
  HairPiece,
  HairStyle,
  HandItem,
  Neckwear,
  Outfit,
  PawnLook,
  Sex,
} from '../../../domain/model/pawn';
import { EYES, FABRIC, HAIR, Shade, SKIN } from './pawn-palette';

export type PawnTab = 'hair' | 'face' | 'clothes' | 'items';

export const PAWN_TABS: { id: PawnTab; label: string }[] = [
  { id: 'face', label: 'Față' },
  { id: 'hair', label: 'Păr' },
  { id: 'clothes', label: 'Haine' },
  { id: 'items', label: 'Obiecte' },
];

export interface PawnOption {
  label: string;
  isSelected: boolean;
  change: Partial<PawnLook>;
  /** Colours are shown as a round swatch, everything else as text. */
  color?: string;
}

export interface OptionRow {
  label: string;
  options: PawnOption[];
}

type Choice<T> = [value: T, label: string];

const HAIR_STYLES: Record<Sex, Choice<HairStyle>[]> = {
  brother: [
    ['short', 'Scurt'],
    ['cropped', 'Foarte scurt'],
    ['swept', 'Pe spate'],
    ['fringed', 'Breton'],
    ['parted', 'Cărare'],
    ['wavy', 'Ondulat'],
    ['curly', 'Creț'],
    ['balding', 'Rar'],
  ],
  sister: [
    ['long', 'Lung'],
    ['waves', 'Lung, ondulat'],
    ['fringed', 'Breton'],
    ['bob', 'Scurt'],
    ['bun', 'Coc'],
    ['ponytail', 'Coadă'],
    ['pigtails', 'Codițe'],
    ['braid', 'Împletit'],
    ['curly', 'Creț'],
  ],
};

const OUTFITS: Record<Sex, Choice<Outfit>[]> = {
  brother: [
    ['suit', 'Costum'],
    ['shirt', 'Cămașă'],
  ],
  sister: [
    ['dress', 'Rochie'],
    ['skirt', 'Fustă'],
    ['trousers', 'Pantaloni'],
  ],
};

const ITEMS: Choice<HandItem>[] = [
  ['bible', 'Biblie'],
  ['magazine', 'Revistă'],
  ['tablet', 'Tabletă'],
  ['flowers', 'Flori'],
  ['umbrella', 'Umbrelă'],
  ['tea', 'Ceai'],
  ['none', 'Nimic'],
];

const FACES: Choice<Face>[] = [
  ['smile', 'Zâmbet'],
  ['joyful', 'Bucuros'],
  ['grin', 'Voios'],
  ['wink', 'Jucăuș'],
  ['serene', 'Senin'],
  ['curious', 'Curios'],
  ['shy', 'Timid'],
];

const HAIR_PIECES: Record<Sex, Choice<HairPiece>[]> = {
  brother: [['none', 'Nimic']],
  sister: [
    ['none', 'Nimic'],
    ['band', 'Bentiță'],
    ['bow', 'Fundă'],
    ['flower', 'Floare'],
  ],
};

const NECKWEAR: Record<Sex, Choice<Neckwear>[]> = {
  brother: [
    ['tie', 'Cravată'],
    ['bowtie', 'Papion'],
  ],
  sister: [
    ['none', 'Nimic'],
    ['beads', 'Mărgele'],
    ['scarf', 'Eșarfă'],
  ],
};

/** The items whose colour can be chosen. */
const ITEM_COLOR_LABELS: Partial<Record<HandItem, string>> = {
  bible: 'Copertă',
  flowers: 'Flori',
  umbrella: 'Umbrelă',
  tea: 'Cană',
};

const TOP_LABELS: Record<Outfit, string> = {
  suit: 'Sacou',
  shirt: 'Cămașă',
  dress: 'Rochie',
  skirt: 'Bluză',
  trousers: 'Bluză',
};

export const DEFAULT_CLOTHES: Record<Sex, Partial<PawnLook>> = {
  brother: {
    hair: 'short',
    outfit: 'suit',
    neckwear: 'tie',
    hairPiece: 'none',
    earrings: false,
  },
  sister: { hair: 'long', outfit: 'skirt', neckwear: 'none', beard: false, moustache: false },
};

export function optionRowsFor(tab: PawnTab, look: PawnLook): OptionRow[] {
  const isBrother = look.sex === 'brother';
  const choices = <K extends keyof PawnLook>(
    label: string,
    key: K,
    values: Choice<PawnLook[K]>[],
  ) => ({
    label,
    options: values.map(([value, name]) => ({
      label: name,
      isSelected: look[key] === value,
      change: { [key]: value } as Partial<PawnLook>,
    })),
  });
  const colors = (label: string, key: keyof PawnLook, shades: Shade[]) => ({
    label,
    options: shades.map(({ name, color }, index) => ({
      label: name,
      color,
      isSelected: look[key] === index,
      change: { [key]: index } as Partial<PawnLook>,
    })),
  });
  const toggle = (
    label: string,
    key: 'glasses' | 'freckles' | 'beard' | 'moustache' | 'earrings' | 'bag' | 'badge',
  ) => ({
    label,
    isSelected: look[key],
    change: { [key]: !look[key] },
  });

  const itemColorLabel = ITEM_COLOR_LABELS[look.item];

  switch (tab) {
    case 'face':
      return [
        choices('Expresie', 'face', FACES),
        colors('Ochi', 'eyeColor', EYES),
        colors('Piele', 'skin', SKIN),
        {
          label: 'Detalii',
          options: [
            toggle('Ochelari', 'glasses'),
            toggle('Pistrui', 'freckles'),
            ...(isBrother
              ? [toggle('Barbă', 'beard'), toggle('Mustață', 'moustache')]
              : [toggle('Cercei', 'earrings')]),
          ],
        },
      ];
    case 'hair':
      return [
        choices('Păr', 'hair', HAIR_STYLES[look.sex]),
        colors('Nuanță', 'hairColor', HAIR),
        ...(isBrother ? [] : [choices('În păr', 'hairPiece', HAIR_PIECES.sister)]),
        ...(look.hairPiece === 'none' ? [] : [colors('Culoare', 'hairPieceColor', FABRIC)]),
      ];
    case 'clothes':
      return [
        choices('Ținută', 'outfit', OUTFITS[look.sex]),
        colors(TOP_LABELS[look.outfit], 'topColor', FABRIC),
        ...(look.outfit === 'dress'
          ? []
          : [colors(look.outfit === 'skirt' ? 'Fustă' : 'Pantaloni', 'bottomColor', FABRIC)]),
        choices('La gât', 'neckwear', NECKWEAR[look.sex]),
        ...(look.neckwear === 'none' ? [] : [colors('Culoare', 'tieColor', FABRIC)]),
        colors('Soclu', 'baseColor', FABRIC),
      ];
    case 'items':
      return [
        choices('În mână', 'item', ITEMS),
        ...(itemColorLabel ? [colors(itemColorLabel, 'itemColor', FABRIC)] : []),
        { label: 'Detalii', options: [toggle('Geantă', 'bag'), toggle('Ecuson', 'badge')] },
        ...(look.bag ? [colors('Geantă', 'bagColor', FABRIC)] : []),
      ];
  }
}

export function randomLook(sex: Sex): PawnLook {
  const index = (count: number) => Math.floor(Math.random() * count);
  const oneOf = <T>(values: Choice<T>[]): T => values[index(values.length)][0];
  const chance = (oneIn: number) => index(oneIn) === 0;
  const fabric = () => index(FABRIC.length);
  return {
    sex,
    skin: index(SKIN.length),
    hair: oneOf(HAIR_STYLES[sex]),
    hairColor: index(HAIR.length),
    hairPiece: chance(2) ? oneOf(HAIR_PIECES[sex]) : 'none',
    hairPieceColor: fabric(),
    face: oneOf(FACES),
    eyeColor: index(EYES.length),
    glasses: chance(3),
    freckles: chance(5),
    beard: sex === 'brother' && chance(3),
    moustache: sex === 'brother' && chance(5),
    earrings: sex === 'sister' && chance(2),
    outfit: oneOf(OUTFITS[sex]),
    topColor: fabric(),
    bottomColor: fabric(),
    neckwear: oneOf(NECKWEAR[sex]),
    tieColor: fabric(),
    baseColor: fabric(),
    item: oneOf(ITEMS),
    itemColor: fabric(),
    bag: !chance(4),
    bagColor: fabric(),
    badge: chance(3),
  };
}

/** Checks a look that comes from outside the game, such as from a file. */
export function isValidLook(value: unknown): value is PawnLook {
  const look = value as PawnLook | null;
  if (look?.sex !== 'brother' && look?.sex !== 'sister') return false;
  const isOneOf = <T>(values: Choice<T>[], chosen: T) => values.some(([value]) => value === chosen);
  const isShadeOf = (shades: Shade[], index: number) =>
    Number.isInteger(index) && index >= 0 && index < shades.length;
  return (
    isOneOf(HAIR_STYLES[look.sex], look.hair) &&
    isOneOf(HAIR_PIECES[look.sex], look.hairPiece) &&
    isOneOf(FACES, look.face) &&
    isOneOf(OUTFITS[look.sex], look.outfit) &&
    isOneOf(NECKWEAR[look.sex], look.neckwear) &&
    isOneOf(ITEMS, look.item) &&
    isShadeOf(SKIN, look.skin) &&
    isShadeOf(HAIR, look.hairColor) &&
    isShadeOf(EYES, look.eyeColor) &&
    [
      look.hairPieceColor,
      look.topColor,
      look.bottomColor,
      look.tieColor,
      look.baseColor,
      look.itemColor,
      look.bagColor,
    ].every((index) => isShadeOf(FABRIC, index)) &&
    [
      look.glasses,
      look.freckles,
      look.beard,
      look.moustache,
      look.earrings,
      look.bag,
      look.badge,
    ].every((flag) => typeof flag === 'boolean')
  );
}
