import { BoardSize, SquareType } from '../model/square';

export const BOARD_SIZES: BoardSize[] = [24, 36, 48];

export const SQUARE_NAMES: Record<SquareType, string> = {
  trial: 'Încercare',
  bible: 'Biblia',
  history: 'Istoria organizației',
  meeting: 'Întrunire',
  preaching: 'Predicare',
  encouragement: 'Încurajare',
  surprise: 'Căsuța „?”',
  free: 'Căsuță liberă',
};

export const SQUARE_DESCRIPTIONS: Record<SquareType, string> = {
  trial: 'Dai cu zarul. Cu cât ești mai puternic spiritual, cu atât reziști mai ușor.',
  bible: 'O întrebare din Biblie. Un răspuns corect te întărește.',
  history: 'O întrebare despre istoria organizației. Un răspuns corect te întărește.',
  meeting: 'O întrebare legată de întruniri. Câștigi puncte și o carte.',
  preaching: 'O întrebare legată de predicare. Câștigi puncte și o carte.',
  encouragement: 'Încurajezi pe cineva, fără să te coste nimic.',
  surprise: 'Se poate întâmpla orice: un eveniment, o întrebare sau o încercare.',
  free: 'Nu se întâmplă nimic. Îți tragi sufletul.',
};

/** On the board, a free square follows after every so many squares with an event. */
export const EVENTS_BEFORE_FREE = 2;

/** How many squares of each type a board has. */
export const BOARD_MIX: Record<BoardSize, Record<SquareType, number>> = {
  24: {
    trial: 5,
    bible: 3,
    history: 2,
    meeting: 2,
    preaching: 2,
    encouragement: 1,
    surprise: 1,
    free: 8,
  },
  36: {
    trial: 7,
    bible: 4,
    history: 3,
    meeting: 3,
    preaching: 3,
    encouragement: 2,
    surprise: 2,
    free: 12,
  },
  48: {
    trial: 10,
    bible: 6,
    history: 4,
    meeting: 4,
    preaching: 4,
    encouragement: 2,
    surprise: 2,
    free: 16,
  },
};

export function suggestedBoardSize(playerCount: number): BoardSize {
  if (playerCount <= 4) return 24;
  return playerCount <= 8 ? 36 : 48;
}
