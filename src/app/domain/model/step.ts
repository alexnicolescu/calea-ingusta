import { CardType } from './card';
import { Effect } from './effect';
import { NoticeContent } from './notice';
import { Answer, QuestionView } from './question';

export type TrialLevel = 'minor' | 'grave';

export interface Reward {
  points: number;
  card?: CardType;
}

export interface TrialAttempt {
  die: number;
  points: number;
  friendBonus: number;
  textBonus: number;
  total: number;
  passed: boolean;
}

export interface StepOption {
  label: string;
  enabled: boolean;
}

/** What the game is waiting for. Each kind has its own handler in engine/steps. */
export type Step =
  | { kind: 'roll' }
  | {
      kind: 'question';
      questionId: string;
      view: QuestionView;
      reward: Reward;
      seconds: number;
      /** Who thinks along and wins along, chosen with the family worship card. */
      partnerId?: string;
      /** Who asks it, in the ministry at the end of a turn. */
      studentId?: string;
    }
  | {
      kind: 'groupQuestion';
      questionId: string;
      view: QuestionView;
      seconds: number;
      answers: Record<string, Answer>;
    }
  | {
      kind: 'trial';
      level: TrialLevel;
      text: string;
      threshold: number;
      failedAttempt?: TrialAttempt;
    }
  | { kind: 'choice'; eventId: string; text: string; options: StepOption[] }
  | { kind: 'pickPlayer'; prompt: string; onTarget: Effect[]; onSelf: Effect[] }
  | { kind: 'notice'; notice: NoticeContent }
  | { kind: 'endAction' }
  | { kind: 'trade'; partnerId: string; offered: CardType };

export type StepKind = Step['kind'];
export type StepOf<K extends StepKind> = Extract<Step, { kind: K }>;
