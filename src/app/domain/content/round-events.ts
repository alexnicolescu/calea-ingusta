import { Effect } from '../model/effect';

export type Scenery = 'day' | 'feast' | 'evening' | 'storm' | 'dusk';

export interface RoundEvent {
  id: string;
  name: string;
  description: string;
  /** The higher, the more often it comes. */
  weight: number;
  scenery: Scenery;
  /** Applied to every player when the round starts. */
  effects: Effect[];
  /** Hold for the whole round. */
  rules: {
    freeEncouragement?: boolean;
    preachingPoints?: number;
    meetingPoints?: number;
    trialThreshold?: number;
    giftPoints?: number;
  };
}

/** As much as all the other events together, so that about every second round is quiet. */
const HALF_THE_TIME = 28;
const SOMETIMES = 3;
const RARELY = 1;

export const QUIET_ROUND = 'quiet';

export const ROUND_EVENTS: RoundEvent[] = [
  {
    id: QUIET_ROUND,
    name: 'Tură liniștită',
    description: 'Nimic deosebit. Mergem înainte.',
    weight: HALF_THE_TIME,
    scenery: 'day',
    effects: [],
    rules: {},
  },
  {
    id: 'circuit-assembly',
    name: 'Congres de circumscripție',
    description: 'Toți primesc +1.',
    weight: SOMETIMES,
    scenery: 'feast',
    effects: [{ type: 'points', amount: 1 }],
    rules: {},
  },
  {
    id: 'regional-convention',
    name: 'Congres regional',
    description: 'Trei zile de hrană spirituală: toți primesc +2.',
    weight: SOMETIMES,
    scenery: 'feast',
    effects: [{ type: 'points', amount: 2 }],
    rules: {},
  },
  {
    id: 'international-convention',
    name: 'Congres internațional',
    description: 'Frați din toată lumea: toți primesc +2 și cartea Prieten.',
    weight: RARELY,
    scenery: 'feast',
    effects: [
      { type: 'points', amount: 2 },
      { type: 'card', card: 'friend' },
    ],
    rules: {},
  },
  {
    id: 'memorial',
    name: 'Comemorarea',
    description: 'Toți primesc +1, iar încurajarea nu costă nimic.',
    weight: RARELY,
    scenery: 'evening',
    effects: [{ type: 'points', amount: 1 }],
    rules: { freeEncouragement: true },
  },
  {
    id: 'preaching-campaign',
    name: 'Campanie de predicare',
    description: 'Predicarea aduce +2.',
    weight: SOMETIMES,
    scenery: 'day',
    effects: [],
    rules: { preachingPoints: 2 },
  },
  {
    id: 'circuit-overseer',
    name: 'Vizita supraveghetorului de circumscripție',
    description: 'O săptămână întăritoare: încurajarea nu costă nimic.',
    weight: SOMETIMES,
    scenery: 'day',
    effects: [],
    rules: { freeEncouragement: true },
  },
  {
    id: 'special-meeting',
    name: 'Întrunire specială',
    description: 'Întrunirea aduce +2.',
    weight: SOMETIMES,
    scenery: 'evening',
    effects: [],
    rules: { meetingPoints: 2 },
  },
  {
    id: 'bethel-visit',
    name: 'Vizită la Betel',
    description: 'Toți primesc cartea Studiu personal.',
    weight: RARELY,
    scenery: 'feast',
    effects: [{ type: 'card', card: 'study' }],
    rules: {},
  },
  {
    id: 'hall-cleaning',
    name: 'Curățenie la Sala Regatului',
    description: 'Lucrați cu toții umăr la umăr: toți primesc +1.',
    weight: SOMETIMES,
    scenery: 'day',
    effects: [{ type: 'points', amount: 1 }],
    rules: {},
  },
  {
    id: 'new-publication',
    name: 'O nouă publicație',
    description: 'Toți primesc cartea Studiu personal.',
    weight: SOMETIMES,
    scenery: 'feast',
    effects: [{ type: 'card', card: 'study' }],
    rules: {},
  },
  {
    id: 'disaster',
    name: 'Dezastru natural',
    description: 'Frații au nevoie de ajutor: cine dăruiește o carte primește +1.',
    weight: RARELY,
    scenery: 'storm',
    effects: [],
    rules: { giftPoints: 1 },
  },
  {
    id: 'persecution',
    name: 'Persecuție',
    description: 'Încercările sunt mai grele: pragul crește cu 1.',
    weight: SOMETIMES,
    scenery: 'dusk',
    effects: [],
    rules: { trialThreshold: 1 },
  },
];

export function roundEvent(id: string): RoundEvent {
  const event = ROUND_EVENTS.find((candidate) => candidate.id === id);
  if (!event) throw new Error(`Unknown round event: ${id}`);
  return event;
}
