import { Journey } from './journey';
import { CardType } from './card';
import { ClosedQuestion, Dispute, GameSetup, GameState, RoomSetup } from './game-state';
import { Notice, StudyProgress } from './notice';
import { PlayerIdentity, Status } from './player';
import { Lesson, QuestionView } from './question';
import { Step, StepKind } from './step';
import { Place, SquareType } from './square';

export interface PublicPlayer extends PlayerIdentity {
  online: boolean;
  position: number;
  asksForHelp: boolean;
}

export interface PublicStep {
  id: number;
  kind: StepKind;
  seconds: number;
  /** Everybody may follow the question, but not whether a trial was endured. */
  question?: QuestionView;
  partnerId?: string;
  /** The name of the Bible student who asks. */
  student?: string;
}

export interface Outcome {
  playerId: string;
  endured: boolean;
  /** Only when the player chose to show them. */
  points: number | null;
}

export interface LobbyView {
  phase: 'lobby';
  hostId: string;
  setup: RoomSetup;
}

/** What everybody sees, the shared screen included. */
export interface GameView {
  phase: GameState['phase'];
  isPaused: boolean;
  hostId: string;
  setup: GameSetup;
  board: SquareType[];
  road: Place[];
  firstSeason: GameState['firstSeason'];
  landscape: GameState['landscape'];
  players: PublicPlayer[];
  round: number;
  roundEventId: string;
  activeId: string;
  step: PublicStep;
  /** For those who answered for themselves while somebody else was asked. */
  closedQuestion: ClosedQuestion | null;
  lastMove: GameState['lastMove'];
  cheer: GameState['cheer'];
  outcomes: Outcome[];
}

export type PublicView = LobbyView | GameView;

/** What the player knows about their Bible student. */
export interface StudyView extends StudyProgress {
  name: string;
  /** The study stops unless the player studies at the end of this turn. */
  isFading: boolean;
}

/** Care for oneself, or help for somebody else. */
export type Duty = 'care' | 'help';

/** What only one player sees. */
export interface PrivateView {
  points: number;
  graveSin: boolean;
  isUpset: boolean;
  canAskElders: boolean;
  cards: CardType[];
  statuses: Status[];
  encouragementCost: number;
  /** What the player has to do at the end of this turn in order not to grow weaker. */
  duty: Duty | null;
  study?: StudyView;
  keepsDailyText: boolean;
  mustDiscard: boolean;
  /** Cards that may be used at once instead of being thrown away. */
  usableNow: CardType[];
  inbox: Notice[];
  /** The current step, when it is this player's to handle. */
  step: Step | null;
  hasAnswered: boolean;
  /** Only at the end: the questions to learn from. */
  missed: Lesson[];
  /** Only at the end. */
  journey: Journey | null;
  /** Only for the host, at the end. */
  reported: Lesson[];
  /** Only for the host. */
  dispute: (Dispute & { playerName: string; rightAnswer: string }) | null;
}
