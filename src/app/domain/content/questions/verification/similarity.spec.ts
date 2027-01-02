import { StoredRecord } from './ledger';
import { SimilarityIndex, wordsOf } from './similarity';

const RECORDS: StoredRecord[] = [
  { id: 'goliath', prompt: 'Din ce oraș era Goliat?', answer: 'Gat' },
  { id: 'goliath-again', prompt: 'Goliat era din ce oraș?', accepted: ['Gat'] },
  { id: 'noah', prompt: 'Ce a construit Noe?', answer: 'o corabie', learn: 'Goliat era din Gat' },
];

describe('the search for similar questions', () => {
  const index = new SimilarityIndex(RECORDS);

  it('looks at the words, whatever their accents, capitals and order', () => {
    expect(wordsOf('Țara, ȚARA și tara!')).toEqual(new Set(['tara']));
    expect(index.pairsAbove(0.9)).toEqual([['goliath', 'goliath-again', expect.closeTo(1)]]);
  });

  it('puts the closest first and leaves the explanations out', () => {
    const ids = index.closestTo('În ce oraș locuia Goliat?', 5).map(({ id }) => id);
    expect(ids).toEqual(expect.arrayContaining(['goliath', 'goliath-again']));
    expect(ids).not.toContain('noah');
  });

  it('finds nothing where nothing was asked', () => {
    expect(index.closestTo('Hagai', 5)).toEqual([]);
  });
});
