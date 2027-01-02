/** What the question files hold, before the question gets its category and its shared sources. */
export type StoredRecord = { id: string } & Record<string, unknown>;

/**
 * How well we know that a question is true:
 * - `read`: each fact was read in the source, for this question by itself;
 * - `audited`: it went through the check of all the questions and has not changed since;
 * - `waiting`: it was written from its source, but nobody has read it against the source again.
 */
export const CERTAINTIES = ['read', 'audited', 'waiting'] as const;
export type Certainty = (typeof CERTAINTIES)[number];

/** The day is that of the last check; the fingerprint is that of the text that was checked. */
export type Entry = [certainty: Certainty, day: string, fingerprint: string];
export type Ledger = Record<string, Entry>;

/** They say where a question belongs or how hard it is, not whether it is true. */
const BESIDE_THE_TEXT = ['id', 'level', 'isPractical'];

/** @returns a short text that changes whenever anything a player can read, or a source, changes */
export function fingerprintOf(record: StoredRecord): string {
  const text = JSON.stringify(
    Object.entries(record)
      .filter(([key]) => !BESIDE_THE_TEXT.includes(key))
      .sort(([one], [other]) => (one < other ? -1 : 1)),
  );
  let first = 0xdeadbeef;
  let second = 0x41c6ce57;
  for (let index = 0; index < text.length; index++) {
    const code = text.charCodeAt(index);
    first = Math.imul(first ^ code, 2654435761);
    second = Math.imul(second ^ code, 1597334677);
  }
  return [first, second].map((half) => (half >>> 0).toString(16).padStart(8, '0')).join('');
}

/** @returns the ids of the questions that are new, or not as they were when they were checked */
export function unaccounted(records: StoredRecord[], ledger: Ledger): string[] {
  return records
    .filter((record) => ledger[record.id]?.[2] !== fingerprintOf(record))
    .map(({ id }) => id);
}
