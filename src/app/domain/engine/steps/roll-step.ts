import { maybeTurnRound, movePlayer } from '../movement';
import { hasStatus, mustDiscard, takeCard } from '../player-rules';
import { rollDie } from '../random';
import { resolveSquare } from '../squares';
import { continueTurn, endTurn } from '../turn-flow';
import { GameContext } from '../game-context';
import { StepHandler } from './step-handler';

const LONGEST_MOVE_WITH_COLD = 3;

export const rollStep: StepHandler<'roll'> = {
  handle(game, _step, player, command) {
    if (command.type === 'useCard' && command.card === 'elders') acceptEldersHelp(game);
    if (command.type === 'roll' && !mustDiscard(game, player)) rollAndMove(game);
  },
  onTimeout: endTurn,
};

function rollAndMove(game: GameContext): void {
  const player = game.active;
  const die = rollDie(game.random);
  const steps = hasStatus(player, 'cold') ? Math.min(die, LONGEST_MOVE_WITH_COLD) : die;
  maybeTurnRound(player, game.random);
  movePlayer(game, player, steps, die);
  game.state.queue = [{ kind: 'endAction' }];
  resolveSquare(game, player);
  continueTurn(game);
}

/** Restores the player after a grave sin, and takes the whole turn. */
function acceptEldersHelp(game: GameContext): void {
  const player = game.active;
  if (!player.graveSin || !takeCard(player, 'elders')) return;
  player.graveSin = false;
  player.points = game.values.pointsAfterRestoration;
  game.goTo({
    kind: 'notice',
    notice: {
      tone: 'good',
      title: 'Ajutorul bătrânilor',
      text: `Bătrânii te-au ajutat cu blândețe să-ți refaci prietenia cu Iehova. Reiei drumul de la ${player.points} puncte.`,
    },
  });
}
