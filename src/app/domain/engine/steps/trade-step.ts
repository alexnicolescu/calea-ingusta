import { isTransferable } from '../../model/card';
import { StepOf } from '../../model/step';
import { GameContext } from '../game-context';
import { giveCard } from '../player-rules';
import { continueTurn } from '../turn-flow';
import { StepHandler } from './step-handler';

export const tradeStep: StepHandler<'trade'> = {
  isFor: (_game, step, player) => player.id === step.partnerId,
  handle(game, step, partner, command) {
    if (command.type !== 'respondTrade') return;
    if (command.card === null) return refuse(game, step);
    if (!isTransferable(command.card) || !partner.cards.includes(command.card)) return;
    giveCard(game, partner, game.active, command.card);
    giveCard(game, game.active, partner, step.offered);
    continueTurn(game);
  },
  onTimeout: refuse,
};

function refuse(game: GameContext, step: StepOf<'trade'>): void {
  const partner = game.player(step.partnerId);
  game.notify(game.active, {
    tone: 'info',
    title: 'Schimb refuzat',
    text: `${partner?.name} preferă să-și păstreze cărțile.`,
  });
  continueTurn(game);
}
