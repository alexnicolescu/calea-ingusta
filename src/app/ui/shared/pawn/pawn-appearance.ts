import { PawnLook } from '../../../domain/model/pawn';
import { FABRIC, HAIR, SKIN } from './pawn-palette';

export type Mood = 'calm' | 'happy' | 'sad';

/** Poses are the only thing that depends on the mood. */
const POSES = {
  calm: {
    move: 'bob',
    armClass: 'arm',
    armPath: 'M150 200 C170 200 188 194 198 180',
    hx: 201,
    hy: 174,
    brow: 'M74 96 C82 90 92 90 100 94 M140 94 C148 90 158 90 166 96',
    mouth: 'M108 152 C114 162 126 162 132 152',
    mouthFill: 'none',
  },
  happy: {
    move: 'jump',
    armClass: 'arm',
    armPath: 'M150 200 C170 200 188 194 198 180',
    hx: 201,
    hy: 174,
    brow: 'M74 96 C82 90 92 90 100 94 M140 94 C148 90 158 90 166 96',
    mouth: 'M106 150 H134 C134 170 106 170 106 150Z',
    mouthFill: '#e8606a',
  },
  sad: {
    move: 'sag',
    armClass: '',
    armPath: 'M148 196 C164 204 168 216 168 228',
    hx: 168,
    hy: 234,
    brow: 'M74 100 L98 92 M166 100 L142 92',
    mouth: 'M110 160 C115 152 125 152 130 160',
    mouthFill: 'none',
  },
};

const HAND_WITH_ITEM = { arm2: 'M92 197 C76 206 72 218 80 226', ax: 83, ay: 229 };
const EMPTY_HAND = { arm2: 'M92 196 C76 204 72 216 72 228', ax: 72, ay: 233 };

/** The colours and shapes the drawing uses, under the names it uses. */
export function appearanceOf(look: PawnLook, mood: Mood) {
  const skin = SKIN[look.skin];
  const hair = HAIR[look.hairColor];
  const top = FABRIC[look.topColor];
  const bottom = FABRIC[look.bottomColor];
  const base = FABRIC[look.baseColor];
  const bag = FABRIC[look.bagColor];
  const cover = FABRIC[look.itemColor];
  return {
    ...POSES[mood],
    ...(look.item === 'none' ? EMPTY_HAND : HAND_WITH_ITEM),
    skin: skin.color,
    skinD: skin.dark,
    hair: hair.color,
    hairD: hair.dark,
    top: top.color,
    topD: top.dark,
    low: bottom.color,
    lowD: bottom.dark,
    tie: FABRIC[look.tieColor].color,
    base: base.color,
    baseD: base.dark,
    bagC: bag.color,
    bagD: bag.dark,
    bib: cover.color,
    bibD: cover.dark,
  };
}

/** Which parts of the drawing are visible. */
export function visibleParts(look: PawnLook, mood: Mood): ReadonlySet<string> {
  const isSister = look.sex === 'sister';
  const wearsTrousers = !isSister || look.outfit === 'trousers';
  const parts: Record<string, boolean> = {
    short: look.hair === 'short',
    part: look.hair === 'parted',
    curly: look.hair === 'curly',
    bald: look.hair === 'balding',
    long: look.hair === 'long',
    bun: look.hair === 'bun',
    tail: look.hair === 'ponytail',
    fringe: ['long', 'bun', 'ponytail'].includes(look.hair),
    beard: look.beard && !isSister,
    glasses: look.glasses,
    suit: look.outfit === 'suit',
    shirt: look.outfit === 'shirt',
    dress: look.outfit === 'dress',
    skirt: look.outfit === 'skirt',
    blouse: look.outfit === 'skirt' || look.outfit === 'trousers',
    trou: wearsTrousers,
    legs: !wearsTrousers,
    badge: look.badge,
    bagM: look.bag && !isSister,
    bagF: look.bag && isSister,
    bible: look.item === 'bible',
    mag: look.item === 'magazine',
    open: mood !== 'happy',
    happy: mood === 'happy',
    sad: mood === 'sad',
  };
  return new Set(Object.keys(parts).filter((name) => parts[name]));
}
