import { Difficulty } from '../model/game-state';
import { QuestionLevel } from '../model/question';

export const DEFAULT_DIFFICULTY: Difficulty = 'medium';

interface DifficultyRule {
  name: string;
  /** What to expect, in a few words. */
  hint: string;
  /** Harder from one stage of the game to the next. One level is picked for every question. */
  stages: QuestionLevel[][];
}

export const DIFFICULTIES: Record<Difficulty, DifficultyRule> = {
  easy: {
    name: 'Ușor',
    hint: 'jumătate ușoare',
    stages: [
      ['easy', 'easy', 'easy', 'easy', 'medium', 'medium'],
      ['easy', 'easy', 'easy', 'medium', 'medium', 'hard'],
      ['easy', 'easy', 'medium', 'medium', 'hard', 'hard'],
    ],
  },
  medium: {
    name: 'Mediu',
    hint: 'mai ales medii',
    stages: [
      ['easy', 'easy', 'medium', 'medium', 'medium', 'hard'],
      ['easy', 'medium', 'medium', 'medium', 'hard', 'hard'],
      ['medium', 'medium', 'medium', 'hard', 'hard', 'hard'],
    ],
  },
  hard: {
    name: 'Greu',
    hint: 'mai ales grele',
    stages: [
      ['medium', 'medium', 'medium', 'hard', 'hard', 'hard'],
      ['medium', 'medium', 'hard', 'hard', 'hard', 'hard'],
      ['medium', 'hard', 'hard', 'hard', 'hard', 'hard'],
    ],
  },
};
