export type Sex = 'brother' | 'sister';
export type HairStyle = 'short' | 'parted' | 'curly' | 'balding' | 'long' | 'bun' | 'ponytail';
export type Outfit = 'suit' | 'shirt' | 'dress' | 'skirt' | 'trousers';
export type HandItem = 'bible' | 'magazine' | 'none';

/** Colours are indexes into the palettes of the pawn drawing. */
export interface PawnLook {
  sex: Sex;
  skin: number;
  hair: HairStyle;
  hairColor: number;
  glasses: boolean;
  beard: boolean;
  outfit: Outfit;
  topColor: number;
  bottomColor: number;
  tieColor: number;
  baseColor: number;
  item: HandItem;
  itemColor: number;
  bag: boolean;
  bagColor: number;
  badge: boolean;
}

export const DEFAULT_PAWN: PawnLook = {
  sex: 'brother',
  skin: 1,
  hair: 'short',
  hairColor: 1,
  glasses: false,
  beard: false,
  outfit: 'suit',
  topColor: 0,
  bottomColor: 5,
  tieColor: 3,
  baseColor: 1,
  item: 'bible',
  itemColor: 6,
  bag: true,
  bagColor: 6,
  badge: false,
};

/** A text that is the same for everybody, or differs between brothers and sisters. */
export type GenderedText = string | Record<Sex, string>;

export function textFor(text: GenderedText, sex: Sex): string {
  return typeof text === 'string' ? text : text[sex];
}
