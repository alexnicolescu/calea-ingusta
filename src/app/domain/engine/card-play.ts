import { CARDS, MOST_GUESTS } from '../content/cards';
import { CardType, GatheringCard } from '../model/card';
import { NoticeContent } from '../model/notice';
import { Player } from '../model/player';
import { GameContext } from './game-context';
import { canAskElders, encourage, gainPoints, removeStatus, takeCard } from './player-rules';

/** The cards that help at any moment; the others wait for a question or for a trial. */
export function cardsUsableNow(game: GameContext, player: Player): CardType[] {
  const cards: CardType[] = ['hospitality', 'broadcasting'];
  if (canAskElders(game, player)) cards.unshift('elders');
  return cards.filter((card) => player.cards.includes(card));
}

/** @returns what happened, or null when the elders cannot help now */
export function acceptEldersHelp(game: GameContext, player: Player): NoticeContent | null {
  if (!canAskElders(game, player)) return null;
  takeCard(player, 'elders');
  const hadGraveSin = player.graveSin;
  player.graveSin = false;
  player.journey.helpFromElders++;
  player.turnsWithoutCare = 0;
  removeStatus(player, 'discouraged');
  const gained = gainPoints(game, player, game.values.eldersPoints);
  return {
    tone: 'good',
    title: 'Ajutorul bătrânilor',
    text: hadGraveSin
      ? `Bătrânii te-au ajutat cu blândețe să-ți refaci prietenia cu Iehova. Reiei drumul de la ${player.points} puncte.`
      : `Bătrânii te-au ascultat și te-au întărit cu gânduri din Biblie (+${gained}).`,
  };
}

const DEEDS: Record<GatheringCard, string> = {
  hospitality: 'te-a invitat în vizită',
  broadcasting: 'te-a invitat să vă uitați împreună la JW Broadcasting',
};

/**
 * Strengthens the player and the guests, so it is not time taken from oneself.
 * @returns whether the card was used
 */
export function gather(
  game: GameContext,
  player: Player,
  card: GatheringCard,
  playerIds: string[],
): boolean {
  const guests = [...new Set(playerIds)]
    .flatMap((id) => game.player(id) ?? [])
    .filter((guest) => guest !== player)
    .slice(0, MOST_GUESTS[card]);
  if (guests.length === 0 || !takeCard(player, card)) return false;
  const gained = gainPoints(game, player, 1);
  const { name: title } = CARDS[card];
  for (const guest of guests) encourage(game, player, guest, { title, deed: DEEDS[card] });
  const names = new Intl.ListFormat('ro').format(['Tu', ...guests.map(({ name }) => name)]);
  game.notify(player, {
    tone: 'good',
    title,
    text: `${names} v-ați întărit unii pe alții${gained ? ` (+${gained})` : ''}.`,
  });
  return true;
}
