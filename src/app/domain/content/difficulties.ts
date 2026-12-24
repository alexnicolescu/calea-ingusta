import { Difficulty } from '../model/game-state';
import { QuestionLevel } from '../model/question';

export const DEFAULT_DIFFICULTY: Difficulty = 'medium';

interface DifficultyRule {
  name: string;
  /** What to expect, in a few words. */
  hint: string;
  /** One of these is picked for every question that has levels. */
  levels: QuestionLevel[];
}

export const DIFFICULTIES: Record<Difficulty, DifficultyRule> = {
  easy: {
    name: 'Ușor',
    hint: 'jumătate ușoare',
    levels: ['easy', 'easy', 'easy', 'medium', 'medium', 'hard'],
  },
  medium: {
    name: 'Mediu',
    hint: 'mai ales medii',
    levels: ['easy', 'medium', 'medium', 'medium', 'hard', 'hard'],
  },
  hard: {
    name: 'Greu',
    hint: 'mai ales grele',
    levels: ['medium', 'medium', 'hard', 'hard', 'hard', 'hard'],
  },
};
