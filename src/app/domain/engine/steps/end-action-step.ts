import { CardType, isTransferable } from '../../model/card';
import { Player } from '../../model/player';
import { gather } from '../card-play';
import { nextQuestionOf, studentFor, visitStudent } from '../bible-study';
import { GameContext } from '../game-context';
import {
  addCard,
  costToEncourage,
  dutyOf,
  encourage,
  gainPoints,
  giveCard,
  losePoints,
} from '../player-rules';
import { questionOfStudent } from '../quiz';
import { continueTurn } from '../turn-flow';
import { StepHandler } from './step-handler';

/** One thing only at the end of a turn: care, teach, encourage, give a card or propose a trade. */
export const endActionStep: StepHandler<'endAction'> = {
  handle(game, _step, player, command) {
    switch (command.type) {
      case 'care':
        neglectOthers(game, player);
        return careForYourself(game);
      case 'teachBible':
        return teachBible(game, player);
      case 'makePeace':
        return makePeace(game, player);
      case 'encourage':
        return withTarget(game, command.playerId, (target) =>
          encourageAtOwnCost(game, player, target),
        );
      case 'gather':
        if (gather(game, player, command.card, command.playerIds)) continueTurn(game);
        return;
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
  game.active.turnsWithoutCare = 0;
  continueTurn(game);
}

/** It is help for somebody, and it takes the time for oneself. */
function teachBible(game: GameContext, player: Player): void {
  if (player.graveSin) return;
  postponeCare(game, player);
  player.encouragementStreak = 0;
  player.turnsWithoutHelping = 0;
  visitStudent(player);
  const student = studentFor(game, player);
  game.goTo(questionOfStudent(game, nextQuestionOf(student, player), student.id));
}

/** Regains what the hurt took. It is neither care for oneself nor time taken from it. */
function makePeace(game: GameContext, player: Player): void {
  if (!player.isUpset) return;
  player.isUpset = false;
  player.journey.timesReconciled++;
  const gained = gainPoints(game, player, 1);
  game.notify(player, {
    tone: 'good',
    title: 'V-ați împăcat',
    text: `Ai făcut primul pas și ați lămurit lucrurile${gained ? ` (+${gained})` : ''}.`,
  });
  continueTurn(game);
}

/** Not when the time ran out: whoever is away cannot help. */
function neglectOthers(game: GameContext, player: Player): void {
  if (dutyOf(game, player) === 'help') {
    losePoints(player, 1);
    game.notify(player, {
      tone: 'bad',
      title: 'Ai uitat de ceilalți',
      text: 'Spiritualitatea scade când te gândești doar la tine (−1). La următoarea mutare ajută pe cineva.',
    });
  }
  player.turnsWithoutHelping++;
}

/** @param pointsLost what this turn already cost: nobody is weakened twice for the same thing */
function postponeCare(game: GameContext, player: Player, pointsLost = 0): void {
  if (dutyOf(game, player) === 'care' && pointsLost === 0) {
    losePoints(player, 1);
    game.notify(player, {
      tone: 'bad',
      title: 'Ai uitat de tine',
      text: 'Spiritualitatea scade când nu o hrănești (−1). La următoarea mutare îngrijește-te de tine.',
    });
  }
  player.turnsWithoutCare++;
}

function encourageAtOwnCost(game: GameContext, player: Player, target: Player): void {
  const cost = costToEncourage(game, player);
  losePoints(player, cost);
  if (cost > 0) player.encouragementStreak++;
  postponeCare(game, player, cost);
  encourage(game, player, target);
  addCard(player, 'friend');
  continueTurn(game);
}

function giveAway(game: GameContext, player: Player, target: Player, card: CardType): void {
  if (!giveCard(game, player, target, card)) return;
  player.journey.cardsGiven++;
  postponeCare(game, player);
  const giftPoints = game.roundEvent.rules.giftPoints ?? 0;
  if (giftPoints > 0) {
    const gained = gainPoints(game, player, giftPoints);
    game.notify(player, { tone: 'good', title: 'Dărnicie', text: `+${gained}` });
  }
  continueTurn(game);
}

function offerTrade(game: GameContext, player: Player, partner: Player, card: CardType): void {
  if (!isTransferable(card) || !player.cards.includes(card)) return;
  postponeCare(game, player);
  game.goTo({ kind: 'trade', partnerId: partner.id, offered: card });
}
