import { MapId } from '../content/places';

export type QuestionCategory = 'bible' | 'creation' | 'song' | 'history' | 'meeting' | 'preaching';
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
  /** About what to do in the ministry or in daily life. */
  isPractical?: boolean;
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

/** Written from memory; each of the three is worth a part of the points. */
export interface NameThreeQuestion extends QuestionBase {
  format: 'nameThree';
  /** Everything that is right, each with its other names; the first one is shown. */
  accepted: string[][];
}

/** A short verse to be put together from its own words. */
export interface VerseQuestion extends QuestionBase {
  format: 'verse';
  text: string;
}

/** A number on a line; whoever is close gets a part of the points. */
export interface EstimateQuestion extends QuestionBase {
  format: 'estimate';
  answer: number;
  range: NumberRange;
}

export interface NumberRange {
  min: number;
  max: number;
}

export type Question =
  | ChoiceQuestion
  | OrderQuestion
  | MatchQuestion
  | TextQuestion
  | OddOneOutQuestion
  | TrueFalseQuestion
  | WhoAmIQuestion
  | MapQuestion
  | NameThreeQuestion
  | VerseQuestion
  | EstimateQuestion;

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
  /** Choices, items to order, letters, words, places, or the right-hand side of the pairs, shuffled. */
  options: string[];
  /** The left-hand side of the pairs, for matching. */
  left: string[];
  /** Only for "Who am I?". */
  clues?: ShownClues;
  /** Only for places on a map. */
  map?: MapId;
  /** Only for estimates. */
  range?: NumberRange;
}

/** A choice or a typed text, or a list: what was typed, ordered or matched with the left side. */
export type Answer = string | string[];

export interface Lesson {
  questionId: string;
  prompt: string;
  answer: string;
  text: string;
  sources: Source[];
}
