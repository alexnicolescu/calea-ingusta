export type CardType = 'elders' | 'prayer' | 'study' | 'friend';

/** The friend card shows whom you encouraged yourself, so it never changes hands. */
export function isTransferable(card: CardType): boolean {
  return card !== 'friend';
}
