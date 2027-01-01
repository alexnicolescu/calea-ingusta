import { CardType, GatheringCard } from './card';
import { Answer } from './question';

/** Everything a player can ask the game to do. */
export type Command =
  | { type: 'roll' }
  | { type: 'answer'; answer: Answer }
  | { type: 'useCard'; card: CardType }
  /** One more clue, for fewer points. */
  | { type: 'nextClue' }
  | { type: 'continue' }
  | { type: 'choose'; option: number }
  | { type: 'pickPlayer'; playerId: string }
  | { type: 'care' }
  /** With the Bible student, or with somebody who may become one. */
  | { type: 'teachBible' }
  /** With somebody who hurt the player. */
  | { type: 'makePeace' }
  | { type: 'encourage'; playerId: string }
  /** To be strengthened together with them. */
  | { type: 'gather'; card: GatheringCard; playerIds: string[] }
  /** With the family worship card. */
  | { type: 'answerTogether'; playerId: string }
  | { type: 'gift'; playerId: string; card: CardType }
  | { type: 'offerTrade'; playerId: string; card: CardType }
  | { type: 'respondTrade'; card: CardType | null }
  | { type: 'discard'; card: CardType }
  | { type: 'askForHelp'; asks: boolean }
  | { type: 'acceptAnswer' }
  /** Something about the question seems wrong. */
  | { type: 'reportQuestion'; questionId: string }
  | { type: 'revealPoints' };

export interface PlayerCommand {
  playerId: string;
  /** The step the player was looking at, so a late tap cannot affect the next one. */
  stepId: number;
  command: Command;
}
