import { MapId } from '../content/places';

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

/** Three belong together; the answer is the one that does not. */
export interface OddOneOutQuestion extends QuestionBase {
  format: 'oddOneOut';
  answer: string;
  wrong: string[];
}

/** The prompt is a statement. */
export interface TrueFalseQuestion extends QuestionBase {
  format: 'trueFalse';
  isTrue: boolean;
}

export interface WhoAmIQuestion extends QuestionBase {
  format: 'whoAmI';
  /** From the vaguest to the clearest. */
  clues: string[];
  /** The first one is the answer that is shown. */
  accepted: string[];
}

export interface MapQuestion extends QuestionBase {
  format: 'map';
  map: MapId;
  /** The name of a place on that map. */
  answer: string;
}

export type Question =
  | ChoiceQuestion
  | OrderQuestion
  | MatchQuestion
  | TextQuestion
  | OddOneOutQuestion
  | TrueFalseQuestion
  | WhoAmIQuestion
  | MapQuestion;

/** Some written answers are put together from their own letters instead of being typed. */
export type ViewFormat = Question['format'] | 'letters';

export interface ShownClues {
  texts: string[];
  /** How many more may be asked for. */
  left: number;
}

/** What a player sees: never contains which answer is right. */
export interface QuestionView {
  category: QuestionCategory;
  level: QuestionLevel;
  format: ViewFormat;
  prompt: string;
  /** Choices, items to order, letters, places, or the right-hand side of the pairs, shuffled. */
  options: string[];
  /** The left-hand side of the pairs, for matching. */
  left: string[];
  hint?: string;
  /** Only for "Who am I?". */
  clues?: ShownClues;
  /** Only for places on a map. */
  map?: MapId;
}

/** A choice or a typed text, or the ordered items / the right-hand side for each left item. */
export type Answer = string | string[];

export interface Lesson {
  prompt: string;
  answer: string;
  text: string;
  sources: Source[];
}
