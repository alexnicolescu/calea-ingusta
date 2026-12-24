import { lifeEvent } from '../../content/life-events';
import { StepOf } from '../../model/step';
import { applyEffects } from '../effects';
import { GameContext } from '../game-context';
import { continueTurn } from '../turn-flow';
import { StepHandler } from './step-handler';

export const choiceStep: StepHandler<'choice'> = {
  handle(game, step, _player, command) {
    if (command.type === 'choose' && step.options[command.option]?.enabled) {
      choose(game, step, command.option);
    }
  },
  onTimeout: (game, step) => choose(game, step, step.options.length - 1),
};

function choose(game: GameContext, step: StepOf<'choice'>, option: number): void {
  const event = lifeEvent(step.eventId);
  const summary = applyEffects(game, game.active, event.options?.[option].effects ?? []);
  if (summary) {
    game.notify(game.active, { tone: 'info', title: event.title, text: summary });
  }
  continueTurn(game);
}
