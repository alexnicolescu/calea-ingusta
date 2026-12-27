import { LIFE_EVENTS, LifeEvent } from '../content/life-events';
import { textFor } from '../model/pawn';
import { Player } from '../model/player';
import { SquareType } from '../model/square';
import { applyEffects } from './effects';
import { GameContext } from './game-context';
import { askQuestion } from './quiz';
import { pickWeighted } from './random';
import { startTrial } from './trials';

type SquareRule = (game: GameContext, player: Player) => void;

const SQUARE_RULES: Record<SquareType, SquareRule> = {
  start: () => undefined,
  trial: (game, player) => startTrial(game, player),
  bible: (game, player) => askQuestion(game, player, 'bible'),
  creation: (game, player) => askQuestion(game, player, 'creation'),
  song: (game, player) => askQuestion(game, player, 'song'),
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
  surprise: (game, player) => startLifeEvent(game, player, pickWeighted(game.random, LIFE_EVENTS)),
  free: () => undefined,
};

/** What happens on the square where the player stands. */
export function resolveSquare(game: GameContext, player: Player): void {
  SQUARE_RULES[game.state.board[player.position]](game, player);
}

export function startLifeEvent(game: GameContext, player: Player, event: LifeEvent): void {
  player.journey.lifeEventIds.push(event.id);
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
      lifeEventId: event.id,
      title: event.title,
      text: summary ? `${text} (${summary})` : text,
    },
  });
}
