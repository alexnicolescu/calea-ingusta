import { maybeTurnRound, movePlayer } from '../movement';
import {
  canAskElders,
  gainPoints,
  hasStatus,
  mustDiscard,
  removeStatus,
  takeCard,
} from '../player-rules';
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

/** Takes the whole turn. */
function acceptEldersHelp(game: GameContext): void {
  const player = game.active;
  if (!canAskElders(game, player)) return;
  takeCard(player, 'elders');
  const hadGraveSin = player.graveSin;
  player.graveSin = false;
  player.journey.helpFromElders++;
  player.turnsWithoutCare = 0;
  removeStatus(player, 'discouraged');
  const gained = gainPoints(game, player, game.values.eldersPoints);
  game.goTo({
    kind: 'notice',
    notice: {
      tone: 'good',
      title: 'Ajutorul bătrânilor',
      text: hadGraveSin
        ? `Bătrânii te-au ajutat cu blândețe să-ți refaci prietenia cu Iehova. Reiei drumul de la ${player.points} puncte.`
        : `Bătrânii te-au ascultat și te-au întărit cu gânduri din Biblie (+${gained}).`,
    },
  });
}
