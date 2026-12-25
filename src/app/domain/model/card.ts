export type CardType =
  'elders' | 'prayer' | 'study' | 'friend' | 'hospitality' | 'familyWorship' | 'broadcasting';

/** Cards that strengthen the player together with others, whatever happens on the board. */
export type GatheringCard = Extract<CardType, 'hospitality' | 'broadcasting'>;

/** The friend card shows whom you encouraged yourself, so it never changes hands. */
export function isTransferable(card: CardType): boolean {
  return card !== 'friend';
}
