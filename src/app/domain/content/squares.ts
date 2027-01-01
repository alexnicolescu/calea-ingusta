import { BoardSize, SquareType } from '../model/square';

export const BOARD_SIZES: BoardSize[] = [40, 56, 72];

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
  free: 'Loc de trecere',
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
  preaching:
    'O întrebare legată de predicare. Câștigi puncte și o carte, iar cineva face un pas spre botez.',
  encouragement: 'Încurajezi pe cineva, fără să te coste nimic.',
  surprise: 'Ceva din viața ta: o bucurie, o greutate sau o alegere de făcut.',
  free: 'Un popas mic. Pionul nu se oprește aici, iar zarul nu îl numără.',
};

/** How far the road may spread, in blocks of two by two squares; some of the blocks stay empty. */
export const ROAD_BLOCKS: Record<BoardSize, { columns: number; rows: number }> = {
  40: { columns: 3, rows: 4 },
  56: { columns: 4, rows: 4 },
  72: { columns: 5, rows: 5 },
};

/** Half of the squares of a board; every other square is free. */
export const BOARD_MIX: Record<BoardSize, Record<Exclude<SquareType, 'free'>, number>> = {
  40: {
    start: 1,
    trial: 5,
    bible: 3,
    creation: 1,
    song: 1,
    history: 1,
    meeting: 2,
    preaching: 2,
    encouragement: 1,
    surprise: 3,
  },
  56: {
    start: 1,
    trial: 7,
    bible: 3,
    creation: 2,
    song: 2,
    history: 2,
    meeting: 3,
    preaching: 3,
    encouragement: 2,
    surprise: 3,
  },
  72: {
    start: 1,
    trial: 9,
    bible: 4,
    creation: 2,
    song: 2,
    history: 2,
    meeting: 4,
    preaching: 4,
    encouragement: 3,
    surprise: 5,
  },
};

export function suggestedBoardSize(playerCount: number): BoardSize {
  if (playerCount <= 4) return 40;
  return playerCount <= 8 ? 56 : 72;
}

/** @returns the size that was chosen, unless nobody chose one or it no longer exists */
export function boardSizeFor(chosen: BoardSize | null, playerCount: number): BoardSize {
  return chosen && BOARD_SIZES.includes(chosen) ? chosen : suggestedBoardSize(playerCount);
}
