import { BOARD_MIX } from '../content/squares';
import { Player } from '../model/player';
import { BoardSize, SquareType } from '../model/square';
import { GameContext } from './game-context';
import { Random, rollDie, shuffle } from './random';

const MIN_MOVES_IN_DIRECTION = 3;
const DIE_SIDE_THAT_TURNS = 1;

export function createBoard(size: BoardSize, random: Random): SquareType[] {
  const mix = Object.entries(BOARD_MIX[size]) as [SquareType, number][];
  return shuffle(
    random,
    mix.flatMap(([type, count]) => Array<SquareType>(count).fill(type)),
  );
}

/** Sometimes the pawn turns round, but never so often that it circles on the same squares. */
export function maybeTurnRound(player: Player, random: Random): void {
  const mayTurn = player.movesInDirection >= MIN_MOVES_IN_DIRECTION;
  if (mayTurn && rollDie(random) === DIE_SIDE_THAT_TURNS) {
    player.direction = player.direction === 1 ? -1 : 1;
    player.movesInDirection = 0;
  }
  player.movesInDirection++;
}

/** @param steps along the player's direction; negative means backwards */
export function movePlayer(game: GameContext, player: Player, steps: number, die?: number): void {
  const size = game.state.board.length;
  const stride = player.direction * Math.sign(steps);
  const path = Array.from(
    { length: Math.abs(steps) + 1 },
    (_, index) => (player.position + stride * index + size * Math.abs(steps)) % size,
  );
  player.position = path[path.length - 1];
  game.state.lastMove = { id: game.nextId(), playerId: player.id, path, die };
}

/** @returns how many steps ahead the next square of this type is */
export function stepsToNearest(game: GameContext, player: Player, type: SquareType): number {
  const { board } = game.state;
  const size = board.length;
  for (let steps = 1; steps < size; steps++) {
    const position = (player.position + player.direction * steps + size) % size;
    if (board[position] === type) return steps;
  }
  return 0;
}
