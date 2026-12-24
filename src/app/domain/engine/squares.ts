import { LIFE_EVENTS, LifeEvent } from '../content/life-events';
import { textFor } from '../model/pawn';
import { Player } from '../model/player';
import { SquareType } from '../model/square';
import { applyEffects } from './effects';
import { GameContext } from './game-context';
import { askAnyQuestion, askEverybody, askQuestion } from './quiz';
import { pickWeighted, rollDie } from './random';
import { startTrial } from './trials';

type SquareRule = (game: GameContext, player: Player) => void;

const SQUARE_RULES: Record<SquareType, SquareRule> = {
  trial: (game, player) => startTrial(game, player),
  bible: (game, player) => askQuestion(game, player, 'bible'),
  history: (game, player) => askQuestion(game, player, 'history'),
  meeting: (game, player) => askQuestion(game, player, 'meeting'),
  preaching: (game, player) => askQuestion(game, player, 'preaching'),
  encouragement: (game) =>
    game.doFirst({
      kind: 'pickPlayer',
      prompt: 'Pe cine încurajezi? Aici nu te costă nimic.',
      onTarget: [{ type: 'encourage' }],
      onSelf: [{ type: 'card', card: 'friend' }],
    }),
  surprise: resolveSurprise,
  free: () => undefined,
};

/** What happens on the square where the player stands. */
export function resolveSquare(game: GameContext, player: Player): void {
  SQUARE_RULES[game.state.board[player.position]](game, player);
}

function resolveSurprise(game: GameContext, player: Player): void {
  switch (rollDie(game.random)) {
    case 1:
      return askEverybody(game);
    case 2:
      return askAnyQuestion(game, player);
    case 3:
      return startTrial(game, player);
    default:
      return startLifeEvent(game, player, pickWeighted(game.random, LIFE_EVENTS));
  }
}

export function startLifeEvent(game: GameContext, player: Player, event: LifeEvent): void {
  const text = textFor(event.text, player.pawn.sex);
  if (event.options) {
    const options = event.options.map(({ label, requiredCard }) => ({
      label,
      enabled: !requiredCard || player.cards.includes(requiredCard),
    }));
    game.doFirst({ kind: 'choice', eventId: event.id, text: `${event.title}. ${text}`, options });
    return;
  }
  const startPosition = player.position;
  const summary = applyEffects(game, player, event.effects ?? []);
  if (player.position !== startPosition) resolveSquare(game, player);
  game.doFirst({
    kind: 'notice',
    notice: {
      tone: summary.startsWith('−') ? 'bad' : 'info',
      title: event.title,
      text: summary ? `${text} (${summary})` : text,
    },
  });
}
