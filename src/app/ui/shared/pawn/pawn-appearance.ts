import { Face, PawnLook } from '../../../domain/model/pawn';
import { EYES, FABRIC, HAIR, SKIN } from './pawn-palette';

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

const USUAL_BROW = POSES.calm.brow;

/** Only a calm pawn wears its own face. */
const FACES: Record<Face, { brow: string; mouth: string; mouthFill: string }> = {
  smile: { brow: USUAL_BROW, mouth: POSES.calm.mouth, mouthFill: 'none' },
  joyful: { brow: USUAL_BROW, mouth: POSES.happy.mouth, mouthFill: POSES.happy.mouthFill },
  grin: { brow: USUAL_BROW, mouth: POSES.happy.mouth, mouthFill: POSES.happy.mouthFill },
  wink: {
    brow: 'M74 94 C82 88 92 88 100 92 M140 99 C148 95 158 95 166 100',
    mouth: 'M106 151 C113 165 128 165 135 149',
    mouthFill: 'none',
  },
  serene: { brow: USUAL_BROW, mouth: 'M109 153 C115 160 125 160 131 153', mouthFill: 'none' },
  curious: {
    brow: 'M74 98 C82 93 92 93 100 97 M140 89 C148 82 158 83 166 91',
    mouth: 'M112 156 C118 160 125 159 130 153',
    mouthFill: 'none',
  },
  shy: {
    brow: 'M75 95 C82 91 91 92 99 97 M141 97 C149 92 158 91 165 95',
    mouth: 'M112 156 C116 160 124 160 128 156',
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
    ...(mood === 'calm' ? FACES[look.face] : {}),
    eye: EYES[look.eyeColor].color,
    blush: mood === 'calm' && look.face === 'shy' ? 0.85 : 0.5,
    piece: FABRIC[look.hairPieceColor].color,
    pieceD: FABRIC[look.hairPieceColor].dark,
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
    tieD: FABRIC[look.tieColor].dark,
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
  const face = mood === 'calm' ? look.face : null;
  const laughs = mood === 'happy' || face === 'joyful';
  const wearsTie = look.neckwear === 'tie';
  const wearsTrousers = !isSister || look.outfit === 'trousers';
  const parts: Record<string, boolean> = {
    short: look.hair === 'short',
    part: look.hair === 'parted',
    wavy: look.hair === 'wavy',
    curly: look.hair === 'curly',
    bald: look.hair === 'balding',
    long: look.hair === 'long' || (look.hair === 'fringed' && isSister),
    waves: look.hair === 'waves',
    pigtails: look.hair === 'pigtails',
    cropped: look.hair === 'cropped',
    swept: look.hair === 'swept',
    bangs: look.hair === 'fringed',
    bob: look.hair === 'bob',
    braid: look.hair === 'braid',
    bun: look.hair === 'bun',
    tail: look.hair === 'ponytail',
    fringe: ['long', 'bob', 'bun', 'ponytail', 'braid', 'waves', 'pigtails'].includes(look.hair),
    beard: look.beard && !isSister,
    moustache: look.moustache && !isSister,
    glasses: look.glasses,
    freckles: look.freckles,
    earrings: look.earrings && isSister,
    band: look.hairPiece === 'band',
    bow: look.hairPiece === 'bow',
    flower: look.hairPiece === 'flower',
    suitTie: look.outfit === 'suit' && wearsTie,
    shirtTie: look.outfit === 'shirt' && wearsTie,
    bowtie: look.neckwear === 'bowtie',
    beads: look.neckwear === 'beads',
    scarf: look.neckwear === 'scarf',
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
    holding: ['flowers', 'umbrella'].includes(look.item),
    tablet: look.item === 'tablet',
    flowers: look.item === 'flowers',
    umbrella: look.item === 'umbrella',
    tea: look.item === 'tea',
    leftEye: !laughs && face !== 'serene',
    rightEye: !laughs && face !== 'serene' && face !== 'wink',
    wink: face === 'wink',
    serene: face === 'serene',
    happy: laughs,
    sad: mood === 'sad',
  };
  return new Set(Object.keys(parts).filter((name) => parts[name]));
}
