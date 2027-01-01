/** What a player went through, told only to them, after the game. */
export interface Journey {
  /** At the start, then after each of the player's own turns. */
  points: number[];
  trialsEndured: number;
  trialsYielded: number;
  rightAnswers: number;
  /** Ids of the players, once for each time. */
  encouraged: string[];
  encouragedBy: string[];
  cardsGiven: number;
  helpFromElders: number;
  timesReconciled: number;
  lifeEventIds: string[];
  /** Ids of the Bible students who got baptized. */
  baptized?: string[];
}

export function newJourney(startPoints: number): Journey {
  return {
    points: [startPoints],
    trialsEndured: 0,
    trialsYielded: 0,
    rightAnswers: 0,
    encouraged: [],
    encouragedBy: [],
    cardsGiven: 0,
    helpFromElders: 0,
    timesReconciled: 0,
    lifeEventIds: [],
  };
}
