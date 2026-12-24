import { HairStyle, HandItem, Outfit, PawnLook, Sex } from '../../domain/model/pawn';
import { FABRIC, HAIR, Shade, SKIN } from '../shared/pawn/pawn-palette';

export type PawnTab = 'person' | 'clothes' | 'items';

export const PAWN_TABS: { id: PawnTab; label: string }[] = [
  { id: 'person', label: 'Chip' },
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
    ['parted', 'Cărare'],
    ['curly', 'Creț'],
    ['balding', 'Rar'],
  ],
  sister: [
    ['long', 'Lung'],
    ['bun', 'Coc'],
    ['ponytail', 'Coadă'],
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
  ['none', 'Nimic'],
];

const TOP_LABELS: Record<Outfit, string> = {
  suit: 'Sacou',
  shirt: 'Cămașă',
  dress: 'Rochie',
  skirt: 'Bluză',
  trousers: 'Bluză',
};

export const DEFAULT_CLOTHES: Record<Sex, Partial<PawnLook>> = {
  brother: { hair: 'short', outfit: 'suit' },
  sister: { hair: 'long', outfit: 'skirt', beard: false },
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
  const toggle = (label: string, key: 'glasses' | 'beard' | 'bag' | 'badge') => ({
    label,
    isSelected: look[key],
    change: { [key]: !look[key] },
  });

  switch (tab) {
    case 'person':
      return [
        choices('Păr', 'hair', HAIR_STYLES[look.sex]),
        colors('Nuanță', 'hairColor', HAIR),
        colors('Piele', 'skin', SKIN),
        {
          label: 'Detalii',
          options: [
            toggle('Ochelari', 'glasses'),
            ...(isBrother ? [toggle('Barbă', 'beard')] : []),
          ],
        },
      ];
    case 'clothes':
      return [
        choices('Ținută', 'outfit', OUTFITS[look.sex]),
        colors(TOP_LABELS[look.outfit], 'topColor', FABRIC),
        ...(look.outfit === 'dress'
          ? []
          : [colors(look.outfit === 'skirt' ? 'Fustă' : 'Pantaloni', 'bottomColor', FABRIC)]),
        ...(isBrother ? [colors('Cravată', 'tieColor', FABRIC)] : []),
        colors('Soclu', 'baseColor', FABRIC),
      ];
    case 'items':
      return [
        choices('În mână', 'item', ITEMS),
        ...(look.item === 'bible' ? [colors('Copertă', 'itemColor', FABRIC)] : []),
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
    glasses: chance(2),
    beard: sex === 'brother' && chance(3),
    outfit: oneOf(OUTFITS[sex]),
    topColor: fabric(),
    bottomColor: fabric(),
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
    isOneOf(OUTFITS[look.sex], look.outfit) &&
    isOneOf(ITEMS, look.item) &&
    isShadeOf(SKIN, look.skin) &&
    isShadeOf(HAIR, look.hairColor) &&
    [
      look.topColor,
      look.bottomColor,
      look.tieColor,
      look.baseColor,
      look.itemColor,
      look.bagColor,
    ].every((index) => isShadeOf(FABRIC, index)) &&
    [look.glasses, look.beard, look.bag, look.badge].every((flag) => typeof flag === 'boolean')
  );
}
