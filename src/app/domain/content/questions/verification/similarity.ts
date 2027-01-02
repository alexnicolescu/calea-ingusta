import type { StoredRecord } from './ledger';

export interface Match {
  id: string;
  /** From 0, nothing in common, to 1, the same words. */
  score: number;
}

/** What a question asks and what it expects. The explanation says nothing about that. */
const ASKED = ['prompt', 'text', 'answer', 'accepted', 'clues', 'items', 'pairs', 'missing'];
const SHORTEST_WORD = 3;
/** Words found in more questions than this say little by themselves, such as „Biblia”. */
const COMMON = 150;

/** @returns the words that matter, without capitals, diacritics and punctuation */
export function wordsOf(text: string): Set<string> {
  const plain = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');
  const words = plain.match(/[a-z0-9]+/g) ?? [];
  return new Set(words.filter((word) => word.length >= SHORTEST_WORD || /\d/.test(word)));
}

export function askedBy(record: StoredRecord): string {
  // Every odd one out has the same prompt; what it asks is in the others.
  const keys = record['format'] === 'oddOneOut' ? [...ASKED, 'wrong'] : ASKED;
  return keys
    .flatMap((key) => record[key] ?? [])
    .flat(2)
    .join(' ');
}

/** Finds the questions that ask about the same thing. Rare words weigh more than common ones. */
export class SimilarityIndex {
  private readonly words = new Map<string, Set<string>>();
  private readonly idsByWord = new Map<string, string[]>();

  constructor(records: StoredRecord[]) {
    for (const record of records) {
      const words = wordsOf(askedBy(record));
      this.words.set(record.id, words);
      for (const word of words) {
        this.idsByWord.set(word, [...(this.idsByWord.get(word) ?? []), record.id]);
      }
    }
  }

  closestTo(text: string, limit: number): Match[] {
    return this.matchesOf(wordsOf(text))
      .sort((one, other) => other.score - one.score)
      .slice(0, limit);
  }

  /** @returns each pair once, the most alike first */
  pairsAbove(score: number): [one: string, other: string, score: number][] {
    return [...this.words]
      .flatMap(([id, words]) =>
        this.matchesOf(words)
          .filter((match) => match.score >= score && id < match.id)
          .map((match): [string, string, number] => [id, match.id, match.score]),
      )
      .sort((one, other) => other[2] - one[2]);
  }

  private matchesOf(words: Set<string>): Match[] {
    const candidates = new Set(
      [...words].flatMap((word) => {
        const ids = this.idsByWord.get(word) ?? [];
        return ids.length <= COMMON ? ids : [];
      }),
    );
    return [...candidates].map((id) => ({ id, score: this.score(words, this.words.get(id)!) }));
  }

  private score(one: Set<string>, other: Set<string>): number {
    const weigh = (words: Iterable<string>) =>
      [...words].reduce((sum, word) => sum + this.weightOf(word), 0);
    const shared = [...one].filter((word) => other.has(word));
    return weigh(shared) / weigh(new Set([...one, ...other]));
  }

  private weightOf(word: string): number {
    return Math.log(1 + this.words.size / (this.idsByWord.get(word)?.length ?? 1));
  }
}
