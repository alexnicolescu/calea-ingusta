import { Player } from '../model/player';
import { SquareType } from '../model/square';
import { GameContext } from './game-context';

/** Everybody walks the same way round the board. */
export function movePlayer(game: GameContext, player: Player, steps: number, die?: number): void {
  const size = game.state.board.length;
  const path = Array.from({ length: steps + 1 }, (_, index) => (player.position + index) % size);
  player.position = path[path.length - 1];
  game.state.lastMove = { id: game.nextId(), playerId: player.id, path, die };
}

/** @returns how many steps ahead the next square of this type is */
export function stepsToNearest(game: GameContext, player: Player, type: SquareType): number {
  const { board } = game.state;
  const size = board.length;
  for (let steps = 1; steps < size; steps++) {
    if (board[(player.position + steps) % size] === type) return steps;
  }
  return 0;
}
