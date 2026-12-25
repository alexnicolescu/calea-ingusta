export type Sex = 'brother' | 'sister';
export type HairStyle =
  | 'short'
  | 'parted'
  | 'wavy'
  | 'curly'
  | 'balding'
  | 'long'
  | 'bob'
  | 'bun'
  | 'ponytail'
  | 'braid'
  | 'cropped'
  | 'swept'
  | 'fringed'
  | 'waves'
  | 'pigtails';
/** The usual face; joy and sadness come from the game. */
export type Face = 'smile' | 'joyful' | 'grin' | 'wink' | 'serene' | 'curious' | 'shy';
export type HairPiece = 'none' | 'band' | 'bow' | 'flower';
export type Neckwear = 'none' | 'tie' | 'bowtie' | 'beads' | 'scarf';
export type Outfit = 'suit' | 'shirt' | 'dress' | 'skirt' | 'trousers';
export type HandItem = 'bible' | 'magazine' | 'tablet' | 'flowers' | 'umbrella' | 'tea' | 'none';

/** Colours are indexes into the palettes of the pawn drawing. */
export interface PawnLook {
  sex: Sex;
  skin: number;
  hair: HairStyle;
  hairColor: number;
  hairPiece: HairPiece;
  hairPieceColor: number;
  face: Face;
  eyeColor: number;
  glasses: boolean;
  freckles: boolean;
  beard: boolean;
  moustache: boolean;
  earrings: boolean;
  outfit: Outfit;
  topColor: number;
  bottomColor: number;
  neckwear: Neckwear;
  /** Of anything worn around the neck. */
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
  hairPiece: 'none',
  hairPieceColor: 3,
  face: 'smile',
  eyeColor: 0,
  glasses: false,
  freckles: false,
  beard: false,
  moustache: false,
  earrings: false,
  outfit: 'suit',
  topColor: 0,
  bottomColor: 5,
  neckwear: 'tie',
  tieColor: 3,
  baseColor: 1,
  item: 'bible',
  itemColor: 6,
  bag: true,
  bagColor: 6,
  badge: false,
};

/** Pawns made before some choices existed get the usual ones. */
export function completeLook(look: Partial<PawnLook>): PawnLook {
  const neckwear = look.sex === 'sister' ? 'none' : 'tie';
  return { ...DEFAULT_PAWN, neckwear, ...look };
}

/** A text that is the same for everybody, or differs between brothers and sisters. */
export type GenderedText = string | Record<Sex, string>;

export function textFor(text: GenderedText, sex: Sex): string {
  return typeof text === 'string' ? text : text[sex];
}
