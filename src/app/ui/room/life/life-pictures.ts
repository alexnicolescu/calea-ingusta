import {
  angryBubble,
  bed,
  bills,
  board,
  book,
  boxes,
  bubble,
  calendar,
  cart,
  clock,
  cloud,
  desk,
  door,
  flowers,
  globe,
  hall,
  heart,
  helmet,
  lectern,
  meal,
  moon,
  person,
  phone,
  pool,
  scaffolding,
  scarf,
  Shape,
  signpost,
  sofa,
  suitcase,
  table,
  teaCup,
  van,
} from './life-props';

/** A thing and where it stands, on a picture of 200 by 120 with the ground at 112. */
export interface PlacedThing {
  shapes: Shape[];
  x: number;
  y: number;
  scale: number;
}

const GROUND = 112;

const at = (x: number, shapes: Shape[], scale = 1, y = GROUND): PlacedThing => ({
  shapes,
  x,
  y,
  scale,
});

const ann = { shirt: '#cf4a78', hasLongHair: true };
const paul = { shirt: '#2f79c4' };
const mary = { shirt: '#178580', skin: '#b87a52', hair: '#2e211b', hasLongHair: true };
const john = { shirt: '#f0b429', skin: '#b87a52', hair: '#2e211b' };
const elder = { shirt: '#26476b', hair: '#c9c9c9' };

/** The drawing of every life event, by the id of the event. */
export const LIFE_PICTURES: Record<string, PlacedThing[]> = {
  'informal-witnessing': [at(62, person(paul)), at(140, person(mary)), at(98, bubble, 1, 32)],
  'public-witnessing': [at(98, cart, 1.2), at(42, person(ann)), at(156, person(john))],
  'auxiliary-pioneer': [at(138, calendar, 1.2), at(56, person(ann), 1.2), at(84, suitcase, 0.8)],
  'student-baptized': [
    at(76, person(paul), 1.1, 100),
    at(122, person(mary), 1.1, 100),
    at(100, pool, 1.3),
    at(100, heart, 0.9, 22),
  ],
  'family-worship': [
    at(100, sofa, 1.3),
    at(62, person(paul)),
    at(138, person(ann)),
    at(100, book, 1.1, 106),
  ],
  'well-prepared': [at(100, person(ann), 1.2, 96), at(100, table, 1.4), at(100, book, 1, 72)],
  hospitality: [
    at(52, person(paul), 1.1, 100),
    at(148, person(mary), 1.1, 100),
    at(100, table, 1.4),
    at(100, meal, 1.1, 72),
  ],
  'shepherding-visit': [
    at(48, person(elder)),
    at(88, person({ ...elder, hair: '#6b4630' })),
    at(156, person(mary)),
    at(122, heart, 0.9, 40),
  ],
  'kingdom-hall-construction': [
    at(100, hall, 1.5),
    at(100, scaffolding, 1.5),
    at(38, person(john), 0.9),
    at(38, helmet, 0.9, 68),
    at(164, person(paul), 0.9),
    at(164, helmet, 0.9, 68),
  ],
  'greater-need': [at(146, signpost, 1.4), at(60, person(paul), 1.2), at(94, suitcase)],
  'first-talk': [at(100, person(paul), 1.4, 90), at(100, lectern, 1.5)],
  'visiting-the-sick': [at(112, bed, 1.4), at(34, person(ann)), at(58, flowers, 1.1, 90)],
  'return-visit': [
    at(156, door, 1.2),
    at(126, person(john)),
    at(50, person(ann)),
    at(88, bubble, 0.9, 36),
  ],
  'pioneer-school': [
    at(110, board, 1.6, 104),
    at(40, person(elder)),
    at(114, person(ann), 0.8),
    at(158, person(john), 0.8),
  ],
  'new-language': [at(100, globe, 1.4), at(46, person(paul)), at(154, person(mary))],
  'evening-with-friends': [
    at(172, moon, 0.9, 26),
    at(40, person(paul), 1, 100),
    at(80, person(ann), 1, 100),
    at(120, person(john), 1, 100),
    at(160, person(mary), 1, 100),
    at(100, table, 1.5),
    at(100, teaCup, 0.9, 68),
  ],
  'hurt-and-forgiving': [
    at(64, person(paul), 1.3),
    at(136, person(john), 1.3),
    at(100, heart, 1.2, 40),
  ],
  'hurt-and-upset': [
    at(52, person({ ...paul, isSad: true }), 1.2),
    at(150, person({ ...john, isSad: true }), 1.2),
    at(102, angryBubble, 1, 36),
  ],
  overtime: [
    at(110, person({ ...paul, isSad: true }), 1.2, 90),
    at(100, desk, 1.3),
    at(166, clock, 0.9, 58),
  ],
  'social-media': [at(134, phone, 1.4), at(60, person({ ...ann, isSad: true }), 1.2)],
  'money-worries': [at(138, bills, 1.4), at(62, person({ ...john, isSad: true }), 1.2)],
  discouragement: [at(100, person({ ...mary, isSad: true }), 1.2), at(100, cloud, 1.1, 18)],
  cold: [at(84, person({ ...paul, isSad: true }), 1.5), at(84, scarf, 1.5), at(146, teaCup, 1.7)],
  'political-talk': [
    at(40, person(elder)),
    at(100, person({ ...paul, isSad: true })),
    at(160, person(john)),
    at(56, angryBubble, 0.7, 30),
    at(144, angryBubble, 0.7, 30),
  ],
  lost: [at(130, signpost, 1.5), at(64, person({ ...ann, isSad: true }), 1.2)],
  'free-evening': [
    at(48, moon, 1.2, 34),
    at(110, sofa, 1.3),
    at(110, person(ann), 1.2, 104),
    at(110, book, 0.8, 92),
  ],
  'moving-neighbour': [at(76, van, 1.4), at(164, person(paul), 1.1), at(136, boxes, 0.7)],
  'job-offer': [at(52, person(elder), 1.1), at(150, person(ann), 1.1), at(100, bills, 0.9, 84)],
};
