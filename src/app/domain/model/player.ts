import { CardType } from './card';
import { Journey } from './journey';
import { Notice } from './notice';
import { PawnLook } from './pawn';

export type StatusKind =
  /** Preaching brings more. */
  | 'auxiliaryPioneer'
  /** Preaching in the new language brings a point more. */
  | 'newLanguage'
  /** No points can be gained, unless somebody encourages the player first. */
  | 'discouraged'
  /** Moves at most three squares. */
  | 'cold'
  /** Loses the turn. */
  | 'missTurn'
  /** Meetings bring nothing. */
  | 'missesMeetings';

export interface Status {
  kind: StatusKind;
  /** How many of the player's own turns it still lasts. */
  turns: number;
  /** Received during the current turn, so it only starts with the next one. */
  fresh: boolean;
}

/** Somebody who studies the Bible with a player. */
export interface BibleStudy {
  studentId: string;
  /** How many steps of their story the student has made. */
  stage: number;
  /** The player's own turns that ended since they last studied. */
  turnsAway: number;
}

export interface PlayerIdentity {
  id: string;
  name: string;
  pawn: PawnLook;
  /** Played by the host's phone, not by a person. */
  isBot?: boolean;
}

export interface Player extends PlayerIdentity {
  online: boolean;
  /** For the later expansion (appointments, special service); unused for now. */
  role: null;
  position: number;
  points: number;
  /** An unresolved grave sin: no points can be gained until the elders help. */
  graveSin: boolean;
  /** Has not made peace yet with somebody who hurt them. */
  isUpset: boolean;
  cards: CardType[];
  statuses: Status[];
  /** Turns in a row that ended with encouraging somebody at the player's own cost. */
  encouragementStreak: number;
  /** Turns in a row that ended with anything else than caring for oneself. */
  turnsWithoutCare: number;
  /** Turns that ended with caring for oneself since the player last helped somebody. */
  turnsWithoutHelping: number;
  /** A right answer beyond the most points: encouraging at the end of this turn is free. */
  hasPlenty: boolean;
  /** Right answers in a row on Bible and history squares. */
  studyStreak: number;
  study?: BibleStudy;
  /** Remembered the daily text, which helps once, in the next trial. */
  keepsDailyText?: boolean;
  asksForHelp: boolean;
  missedQuestionIds: string[];
  journey: Journey;
  inbox: Notice[];
  pointsRevealed: boolean;
}
