import { CardType, isTransferable } from '../../model/card';
import { Player } from '../../model/player';
import { GameContext } from '../game-context';
import {
  addCard,
  costToEncourage,
  encourage,
  gainPoints,
  giveCard,
  losePoints,
} from '../player-rules';
import { continueTurn } from '../turn-flow';
import { StepHandler } from './step-handler';

/** One thing only at the end of a turn: care, encourage, give a card or propose a trade. */
export const endActionStep: StepHandler<'endAction'> = {
  handle(game, _step, player, command) {
    switch (command.type) {
      case 'care':
        return careForYourself(game);
      case 'encourage':
        return withTarget(game, command.playerId, (target) =>
          encourageAtOwnCost(game, player, target),
        );
      case 'gift':
        return withTarget(game, command.playerId, (target) =>
          giveAway(game, player, target, command.card),
        );
      case 'offerTrade':
        return withTarget(game, command.playerId, (target) =>
          offerTrade(game, player, target, command.card),
        );
    }
  },
  onTimeout: careForYourself,
};

function withTarget(game: GameContext, id: string, action: (target: Player) => void): void {
  const target = game.otherPlayer(id);
  if (target) action(target);
}

function careForYourself(game: GameContext): void {
  game.active.encouragementStreak = 0;
  continueTurn(game);
}

function encourageAtOwnCost(game: GameContext, player: Player, target: Player): void {
  const cost = costToEncourage(game, player);
  losePoints(player, cost);
  if (cost > 0) player.encouragementStreak++;
  encourage(game, player, target);
  addCard(player, 'friend');
  continueTurn(game);
}

function giveAway(game: GameContext, player: Player, target: Player, card: CardType): void {
  if (!giveCard(game, player, target, card)) return;
  const giftPoints = game.roundEvent.rules.giftPoints ?? 0;
  if (giftPoints > 0) {
    const gained = gainPoints(game, player, giftPoints);
    game.notify(player, { tone: 'good', title: 'Dărnicie', text: `+${gained}` });
  }
  continueTurn(game);
}

function offerTrade(game: GameContext, player: Player, partner: Player, card: CardType): void {
  if (!isTransferable(card) || !player.cards.includes(card)) return;
  game.goTo({ kind: 'trade', partnerId: partner.id, offered: card });
}
