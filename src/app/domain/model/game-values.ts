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
  pointsAfterRestoration: number;
  firstEncouragementCost: number;
  secondEncouragementCost: number;
  laterEncouragementCost: number;
  maxCards: number;
}

export const DEFAULT_VALUES: Readonly<GameValues> = {
  startPoints: 6,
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
  minorThreshold: 10,
  graveThreshold: 13,
  pointsAfterRestoration: 2,
  firstEncouragementCost: 1,
  secondEncouragementCost: 2,
  laterEncouragementCost: 3,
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
