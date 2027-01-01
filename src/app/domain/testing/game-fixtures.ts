import { BIBLE_STUDENTS } from '../content/bible-students';
import { Question } from '../model/question';
import { Command } from '../model/command';
import { DEFAULT_VALUES } from '../model/game-values';
import { DEFAULT_DIFFICULTY } from '../content/difficulties';
import { GameState } from '../model/game-state';
import { DEFAULT_PAWN } from '../model/pawn';
import { Player, PlayerIdentity } from '../model/player';
import { GameEngine } from '../engine/game-engine';
import { QuestionBank } from '../engine/question-bank';
import { Random } from '../engine/random';

/** A repeatable source of chance (mulberry32). */
export function seededRandom(seed: number): Random {
  let state = seed;
  return {
    next: () => {
      state = (state + 0x6d2b79f5) | 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
  };
}

/** Chance that always rolls the given die side. */
export function alwaysRolling(side: number): Random {
  return { next: () => (side - 0.5) / 6 };
}

export const SAMPLE_QUESTIONS: Question[] = (
  ['bible', 'creation', 'song', 'history', 'meeting', 'preaching'] as const
).flatMap((category) => [
  {
    id: `${category}-choice`,
    category,
    level: 'easy' as const,
    prompt: 'Cine a construit arca?',
    learn: '',
    sources: [],
    format: 'choice' as const,
    answer: 'Noe',
    wrong: ['Moise', 'David', 'Pavel'],
  },
  {
    id: `${category}-order`,
    category,
    level: 'medium' as const,
    prompt: 'Pune în ordine',
    learn: '',
    sources: [],
    format: 'order' as const,
    items: ['Noe', 'Moise', 'David'],
  },
  {
    id: `${category}-text`,
    category,
    level: 'hard' as const,
    prompt: 'Unde a fost trimis Ilie?',
    learn: '',
    sources: [],
    format: 'text' as const,
    accepted: ['Sarepta'],
  },
]);

/** Everything that the Bible students ask, with one and the same answer. */
const QUESTIONS_OF_STUDENTS = [
  ...new Set(BIBLE_STUDENTS.flatMap(({ steps }) => steps.map(({ questionId }) => questionId))),
].map((id): Question => ({
  id,
  category: 'preaching',
  level: 'easy',
  prompt: 'Are Dumnezeu un nume?',
  learn: '',
  sources: [],
  format: 'choice',
  answer: 'Psalmul 83:18',
  wrong: ['Matei 5:5', 'Iacov 1:5', 'Romani 5:12'],
}));

export const SAMPLE_BANK = new QuestionBank([...SAMPLE_QUESTIONS, ...QUESTIONS_OF_STUDENTS]);

export function identities(count: number): PlayerIdentity[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `p${index + 1}`,
    name: `Jucător ${index + 1}`,
    pawn: DEFAULT_PAWN,
  }));
}

/** Starts with a point more than needed at the end, whatever the default is. */
export function newGame(
  engine: GameEngine,
  players = 3,
  difficulty = DEFAULT_DIFFICULTY,
): GameState {
  return engine.create({
    hostId: 'p1',
    setup: {
      length: 'short',
      difficulty,
      boardSize: 40,
      values: { ...DEFAULT_VALUES, startPoints: 6 },
    },
    players: identities(players),
  });
}

export function activePlayer(state: GameState): Player {
  return state.players[state.activeIndex];
}

/** Lets a player (by default the active one) send a command for the current step. */
export function play(
  engine: GameEngine,
  state: GameState,
  command: Command,
  playerId = activePlayer(state).id,
): GameState {
  return engine.execute(state, { playerId, stepId: state.stepId, command });
}
