import { Player } from '../model/player';
import { SquareType } from '../model/square';
import { GameContext } from './game-context';

/** Everybody walks the same way round the board. Free squares are passed without counting them. */
export function movePlayer(game: GameContext, player: Player, steps: number, die?: number): void {
  const { board } = game.state;
  const path = [player.position];
  for (let left = steps; left > 0;) {
    player.position = (player.position + 1) % board.length;
    path.push(player.position);
    if (board[player.position] !== 'free') left--;
  }
  game.state.lastMove = { id: game.nextId(), playerId: player.id, path, die };
}

/** @returns how many steps ahead the next square of this type is */
export function stepsToNearest(game: GameContext, player: Player, type: SquareType): number {
  const { board } = game.state;
  const ahead = [...board.slice(player.position + 1), ...board.slice(0, player.position)];
  return ahead.filter((square) => square !== 'free').findIndex((square) => square === type) + 1;
}
