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

/** How many squares of each type a board has. */
export const BOARD_MIX: Record<BoardSize, Record<SquareType, number>> = {
  24: {
    trial: 5,
    bible: 3,
    history: 3,
    meeting: 2,
    preaching: 3,
    encouragement: 2,
    surprise: 2,
    free: 4,
  },
  36: {
    trial: 8,
    bible: 4,
    history: 4,
    meeting: 4,
    preaching: 4,
    encouragement: 3,
    surprise: 3,
    free: 6,
  },
  48: {
    trial: 10,
    bible: 6,
    history: 6,
    meeting: 5,
    preaching: 5,
    encouragement: 4,
    surprise: 4,
    free: 8,
  },
};

export function suggestedBoardSize(playerCount: number): BoardSize {
  if (playerCount <= 4) return 24;
  return playerCount <= 8 ? 36 : 48;
}
