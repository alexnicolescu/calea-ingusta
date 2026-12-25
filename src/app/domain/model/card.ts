export type CardType = 'elders' | 'prayer' | 'study' | 'friend' | 'hospitality' | 'familyWorship';

/** The friend card shows whom you encouraged yourself, so it never changes hands. */
export function isTransferable(card: CardType): boolean {
  return card !== 'friend';
}
