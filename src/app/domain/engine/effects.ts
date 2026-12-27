import { CARDS } from '../content/cards';
import { Effect } from '../model/effect';
import { Player } from '../model/player';
import { GameContext } from './game-context';
import { movePlayer, stepsToNearest } from './movement';
import {
  addCard,
  addRandomCard,
  addStatus,
  encourage,
  gainPoints,
  losePoints,
  takeCard,
} from './player-rules';
import { askEverybody } from './quiz';
import { startTrial } from './trials';

type EffectOf<T extends Effect['type']> = Extract<Effect, { type: T }>;
type EffectRule<T extends Effect['type']> = (
  game: GameContext,
  player: Player,
  effect: EffectOf<T>,
) => string | void;

/** Each rule may return a short summary of what changed, such as "+1". */
const EFFECT_RULES: { [T in Effect['type']]: EffectRule<T> } = {
  points: (game, player, { amount }) => {
    if (amount >= 0) {
      const gained = gainPoints(game, player, amount);
      return gained ? `+${gained}` : undefined;
    }
    losePoints(player, -amount);
    return `−${-amount}`;
  },
  card: (game, player, { card }) => {
    if (card === 'random') return CARDS[addRandomCard(game, player)].name;
    return addCard(player, card) ? CARDS[card].name : undefined;
  },
  encourage: (game, player) => encourage(game, game.active, player),
  spendCard: (_game, player, { card }) => {
    takeCard(player, card);
  },
  status: (_game, player, { status, turns }) => addStatus(player, status, turns),
  upset: (_game, player) => {
    player.isUpset = true;
  },
  questionForAll: (game) => askEverybody(game),
  trial: (game, player, { level }) => startTrial(game, player, level),
  move: (game, player, { steps }) => movePlayer(game, player, steps),
  moveToNearest: (game, player, { square }) =>
    movePlayer(game, player, stepsToNearest(game, player, square)),
  pickPlayer: (game, _player, { prompt, onTarget, onSelf }) =>
    game.doFirst({ kind: 'pickPlayer', prompt, onTarget, onSelf }),
};

/** @returns a short summary of what changed, such as "+1, Rugăciune" */
export function applyEffects(game: GameContext, player: Player, effects: Effect[]): string {
  return effects
    .map((effect) => applyEffect(game, player, effect))
    .filter(Boolean)
    .join(', ');
}

function applyEffect<T extends Effect['type']>(
  game: GameContext,
  player: Player,
  effect: EffectOf<T>,
): string | void {
  const rule = EFFECT_RULES[effect.type as T] as EffectRule<T>;
  return rule(game, player, effect);
}
