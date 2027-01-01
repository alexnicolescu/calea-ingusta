import { QuestionLevel } from './question';

/** Every number the host may change before the game starts. */
export interface GameValues {
  startPoints: number;
  maxPoints: number;
  pointsToEndure: number;
  easyPoints: number;
  mediumPoints: number;
  hardPoints: number;
  easySeconds: number;
  mediumSeconds: number;
  hardSeconds: number;
  activityPoints: number;
  trialPoints: number;
  minorSinPoints: number;
  minorThreshold: number;
  graveThreshold: number;
  /** How much both thresholds grow until the longest possible end; zero for never. */
  trialRise: number;
  /** With fewer points than this, the elders help even without a grave sin. */
  weakBelow: number;
  eldersPoints: number;
  firstEncouragementCost: number;
  secondEncouragementCost: number;
  laterEncouragementCost: number;
  /** After so many turns without caring for oneself a point is lost; zero for never. */
  turnsWithoutCare: number;
  /** After so many turns of caring only for oneself a point is lost; zero for never. */
  turnsWithoutHelping: number;
  /** After so many turns without it, a Bible study stops; zero for never. */
  turnsWithoutStudying: number;
  /** Lost at the end by whoever has not made peace; zero for nothing. */
  upsetPoints: number;
  maxCards: number;
}

export const DEFAULT_VALUES: Readonly<GameValues> = {
  startPoints: 5,
  maxPoints: 10,
  pointsToEndure: 5,
  easyPoints: 1,
  mediumPoints: 2,
  hardPoints: 3,
  easySeconds: 20,
  mediumSeconds: 40,
  hardSeconds: 60,
  activityPoints: 1,
  trialPoints: 1,
  minorSinPoints: 2,
  minorThreshold: 11,
  graveThreshold: 14,
  trialRise: 2,
  weakBelow: 5,
  eldersPoints: 2,
  firstEncouragementCost: 1,
  secondEncouragementCost: 2,
  laterEncouragementCost: 3,
  turnsWithoutCare: 3,
  turnsWithoutHelping: 4,
  turnsWithoutStudying: 4,
  upsetPoints: 2,
  maxCards: 3,
};

export function pointsForLevel(values: GameValues, level: QuestionLevel): number {
  return { easy: values.easyPoints, medium: values.mediumPoints, hard: values.hardPoints }[level];
}

export function secondsForLevel(values: GameValues, level: QuestionLevel): number {
  return { easy: values.easySeconds, medium: values.mediumSeconds, hard: values.hardSeconds }[
    level
  ];
}

/** @param streak how many turns in a row the player already encouraged somebody */
export function encouragementCost(values: GameValues, streak: number): number {
  const costs = [
    values.firstEncouragementCost,
    values.secondEncouragementCost,
    values.laterEncouragementCost,
  ];
  return costs[Math.min(streak, costs.length - 1)];
}
