import { StepOf } from '../../model/step';
import { Player } from '../../model/player';
import { applyEffects } from '../effects';
import { GameContext } from '../game-context';
import { pick } from '../random';
import { continueTurn } from '../turn-flow';
import { StepHandler } from './step-handler';

export const pickPlayerStep: StepHandler<'pickPlayer'> = {
  handle(game, step, _player, command) {
    const target = command.type === 'pickPlayer' && game.otherPlayer(command.playerId);
    if (target) apply(game, step, target);
  },
  onTimeout(game, step) {
    const others = game.state.players.filter((player) => player !== game.active);
    apply(game, step, pick(game.random, others));
  },
};

function apply(game: GameContext, step: StepOf<'pickPlayer'>, target: Player): void {
  applyEffects(game, target, step.onTarget);
  const summary = applyEffects(game, game.active, step.onSelf);
  if (summary) {
    game.notify(game.active, {
      tone: 'good',
      title: 'Ai primit',
      text: `${summary}, pentru că ai fost alături de ${target.name}.`,
    });
  }
  continueTurn(game);
}
