import { CARDS, CARD_TYPES } from '../content/cards';
import { CardType, isTransferable } from '../model/card';
import { Player, StatusKind } from '../model/player';
import { encouragementCost } from '../model/game-values';
import { Duty } from '../model/views';
import { GameContext } from './game-context';
import { pick } from './random';

/** @returns the points that were really gained */
export function gainPoints(game: GameContext, player: Player, amount: number): number {
  if (player.graveSin || isDiscouragedNow(game, player)) return 0;
  const before = player.points;
  player.points = Math.min(game.values.maxPoints, before + amount);
  return player.points - before;
}

/** After a grave sin, but also before it comes to that. */
export function canAskElders(game: GameContext, player: Player): boolean {
  const needsHelp = player.graveSin || player.points < game.values.weakBelow;
  return needsHelp && player.cards.includes('elders');
}

export function losePoints(player: Player, amount: number): void {
  player.points = Math.max(0, player.points - amount);
}

/** Only the strong owe help: a weak player may take the time to recover. */
export function dutyOf(game: GameContext, player: Player): Duty | null {
  const { turnsWithoutCare, turnsWithoutHelping, weakBelow } = game.values;
  if (isLastTurn(player.turnsWithoutCare, turnsWithoutCare)) return 'care';
  const isStrong = !player.graveSin && player.points >= weakBelow;
  return isStrong && isLastTurn(player.turnsWithoutHelping, turnsWithoutHelping) ? 'help' : null;
}

/** @param limit zero when the host turned the rule off */
function isLastTurn(turns: number, limit: number): boolean {
  return limit > 0 && turns + 1 >= limit;
}

function isDiscouragedNow(game: GameContext, player: Player): boolean {
  return player === game.active && hasStatus(player, 'discouraged');
}

export function hasStatus(player: Player, kind: StatusKind): boolean {
  return player.statuses.some((status) => status.kind === kind && !status.fresh);
}

export function addStatus(player: Player, kind: StatusKind, turns: number): void {
  removeStatus(player, kind);
  player.statuses.push({ kind, turns, fresh: true });
}

export function removeStatus(player: Player, kind: StatusKind): void {
  player.statuses = player.statuses.filter((status) => status.kind !== kind);
}

/** Called when the player's own turn ends. */
export function ageStatuses(player: Player): void {
  player.statuses = player.statuses
    .map((status) =>
      status.fresh ? { ...status, fresh: false } : { ...status, turns: status.turns - 1 },
    )
    .filter((status) => status.turns > 0);
}

/** @returns whether the card was really added: there is only one friend card at a time */
export function addCard(player: Player, card: CardType): boolean {
  if (card === 'friend' && player.cards.includes('friend')) return false;
  player.cards.push(card);
  return true;
}

export function addRandomCard(game: GameContext, player: Player): CardType {
  const card = pick(game.random, CARD_TYPES.filter(isTransferable));
  addCard(player, card);
  return card;
}

/** @returns whether the player had the card */
export function takeCard(player: Player, card: CardType): boolean {
  const index = player.cards.indexOf(card);
  if (index < 0) return false;
  player.cards.splice(index, 1);
  return true;
}

export function mustDiscard(game: GameContext, player: Player): boolean {
  return player.cards.length > game.values.maxCards;
}

export function costToEncourage(game: GameContext, player: Player): number {
  return game.roundEvent.rules.freeEncouragement || player.hasPlenty
    ? 0
    : encouragementCost(game.values, player.encouragementStreak);
}

/** The encouraged player gets over discouragement and gains a point. */
export function encourage(
  game: GameContext,
  helper: Player,
  target: Player,
  { title, deed } = { title: 'Încurajare', deed: 'te-a încurajat' },
): void {
  helper.turnsWithoutHelping = 0;
  helper.journey.encouraged.push(target.id);
  target.journey.encouragedBy.push(helper.id);
  removeStatus(target, 'discouraged');
  const gained = gainPoints(game, target, 1);
  target.asksForHelp = false;
  game.notify(target, {
    tone: 'good',
    title,
    text: `${helper.name} ${deed}${gained ? ' (+1)' : ''}.`,
  });
}

export function giveCard(game: GameContext, from: Player, to: Player, card: CardType): boolean {
  if (!isTransferable(card) || !takeCard(from, card)) return false;
  addCard(to, card);
  from.turnsWithoutHelping = 0;
  to.asksForHelp = false;
  game.notify(to, {
    tone: 'good',
    title: 'Ai primit un dar',
    text: `${from.name} ți-a dăruit cartea ${CARDS[card].name}.`,
  });
  return true;
}
