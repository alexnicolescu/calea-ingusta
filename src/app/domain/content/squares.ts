import { BoardSize, SquareType } from '../model/square';

export const BOARD_SIZES: BoardSize[] = [24, 36, 48];

export const SQUARE_NAMES: Record<SquareType, string> = {
  start: 'Start',
  trial: 'Încercare',
  bible: 'Biblia',
  creation: 'Creația',
  song: 'Cântări',
  history: 'Istoria organizației',
  meeting: 'Întrunire',
  preaching: 'Predicare',
  encouragement: 'Încurajare',
  surprise: 'Din viața ta',
  free: 'Căsuță liberă',
};

export const SQUARE_DESCRIPTIONS: Record<SquareType, string> = {
  start: 'De aici pornim cu toții. Când treci iar pe aici, mergi mai departe.',
  trial: 'Dai cu zarul. Cu cât ești mai puternic spiritual, cu atât reziști mai ușor.',
  bible: 'O întrebare din Biblie. Un răspuns corect te întărește.',
  creation:
    'O întrebare despre creație și ce ne spune ea despre Creator. Un răspuns corect te întărește.',
  song: 'O întrebare despre cântările noastre și versetele din spatele lor. Un răspuns corect te întărește.',
  history: 'O întrebare despre istoria organizației. Un răspuns corect te întărește.',
  meeting: 'O întrebare legată de întruniri. Câștigi puncte și o carte.',
  preaching: 'O întrebare legată de predicare. Câștigi puncte și o carte.',
  encouragement: 'Încurajezi pe cineva, fără să te coste nimic.',
  surprise: 'Ceva din viața ta: o bucurie, o greutate sau o alegere de făcut.',
  free: 'Nu se întâmplă nimic. Îți tragi sufletul.',
};

/** How far the road may spread, in blocks of two by two squares; some of the blocks stay empty. */
export const ROAD_BLOCKS: Record<BoardSize, { columns: number; rows: number }> = {
  24: { columns: 3, rows: 3 },
  36: { columns: 3, rows: 4 },
  48: { columns: 4, rows: 4 },
};

/** How many squares of each type a board has. */
export const BOARD_MIX: Record<BoardSize, Record<SquareType, number>> = {
  24: {
    start: 1,
    trial: 5,
    bible: 2,
    creation: 1,
    song: 1,
    history: 1,
    meeting: 2,
    preaching: 2,
    encouragement: 1,
    surprise: 3,
    free: 5,
  },
  36: {
    start: 1,
    trial: 7,
    bible: 3,
    creation: 2,
    song: 2,
    history: 2,
    meeting: 3,
    preaching: 3,
    encouragement: 2,
    surprise: 4,
    free: 7,
  },
  48: {
    start: 1,
    trial: 10,
    bible: 4,
    creation: 2,
    song: 2,
    history: 2,
    meeting: 4,
    preaching: 4,
    encouragement: 2,
    surprise: 6,
    free: 11,
  },
};

export function suggestedBoardSize(playerCount: number): BoardSize {
  if (playerCount <= 4) return 24;
  return playerCount <= 8 ? 36 : 48;
}
