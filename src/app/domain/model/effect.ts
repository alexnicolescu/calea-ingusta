import { CardType } from './card';
import { StatusKind } from './player';
import { SquareType } from './square';
import { TrialLevel } from './step';

/**
 * What an event does to a player. Round events, life events and squares share these,
 * so a new event is only a new entry in the content files.
 */
export type Effect =
  | { type: 'points'; amount: number }
  | { type: 'card'; card: CardType | 'random' }
  /** The active player encourages this one. */
  | { type: 'encourage' }
  | { type: 'spendCard'; card: CardType }
  | { type: 'status'; status: StatusKind; turns: number }
  /** Stays so until the player makes peace. */
  | { type: 'upset' }
  | { type: 'questionForAll' }
  | { type: 'trial'; level?: TrialLevel }
  | { type: 'move'; steps: number }
  | { type: 'moveToNearest'; square: SquareType }
  | { type: 'pickPlayer'; prompt: string; onTarget: Effect[]; onSelf: Effect[] };
