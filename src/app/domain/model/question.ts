export type QuestionCategory = 'bible' | 'history' | 'meeting' | 'preaching';
export type QuestionLevel = 'easy' | 'medium' | 'hard';

export interface Source {
  label: string;
  url: string;
}

interface QuestionBase {
  id: string;
  category: QuestionCategory;
  level: QuestionLevel;
  prompt: string;
  learn: string;
  sources: Source[];
}

export interface ChoiceQuestion extends QuestionBase {
  format: 'choice';
  answer: string;
  wrong: string[];
}

export interface OrderQuestion extends QuestionBase {
  format: 'order';
  /** In the right order. */
  items: string[];
  /** The answer with its years, which would give the order away while playing. */
  answerNote?: string;
}

export interface MatchQuestion extends QuestionBase {
  format: 'match';
  pairs: [left: string, right: string][];
}

export interface TextQuestion extends QuestionBase {
  format: 'text';
  /** The first one is the answer that is shown. */
  accepted: string[];
}

export type Question = ChoiceQuestion | OrderQuestion | MatchQuestion | TextQuestion;

/** What a player sees: never contains which answer is right. */
export interface QuestionView {
  category: QuestionCategory;
  level: QuestionLevel;
  format: Question['format'];
  prompt: string;
  /** Choices, items to order, or the right-hand side of the pairs, shuffled. */
  options: string[];
  /** The left-hand side of the pairs, for matching. */
  left: string[];
  hint?: string;
}

/** A choice or a typed text, or the ordered items / the right-hand side for each left item. */
export type Answer = string | string[];

export interface Lesson {
  prompt: string;
  answer: string;
  text: string;
  sources: Source[];
}
