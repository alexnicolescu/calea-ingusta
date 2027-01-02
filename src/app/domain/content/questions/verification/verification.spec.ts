import { Question, Source } from '../../../model/question';
import { dailyTextRecords } from '../../daily-texts';
import bible from '../bible.json';
import creation from '../creation.json';
import history from '../history.json';
import { loadQuestions } from '../load-questions';
import meeting from '../meeting.json';
import preaching from '../preaching.json';
import song from '../song.json';
import { CERTAINTIES, fingerprintOf, Ledger, StoredRecord, unaccounted } from './ledger';
import ledgerFile from './ledger.json';
import { askedBy, wordsOf } from './similarity';
import { faultOf } from './source-rules';

const ledger = ledgerFile as unknown as Ledger;
const questionRecords = [
  ...bible,
  ...creation,
  ...history,
  ...meeting,
  ...preaching,
  ...song,
] as unknown as StoredRecord[];
const records: StoredRecord[] = [...questionRecords, ...dailyTextRecords()];

describe('the ledger of checked questions', () => {
  /**
   * When this fails, a question is new or was changed after it was checked. Read it against its
   * source, then run: npm run questions -- confirm <id>
   */
  it('knows every question and every daily text exactly as it is now', () => {
    expect(unaccounted(records, ledger)).toEqual([]);
  });

  it('has no questions that are gone, nor unknown states', () => {
    const ids = new Set(records.map(({ id }) => id));
    expect(Object.keys(ledger).filter((id) => !ids.has(id))).toEqual([]);
    expect(Object.values(ledger).every(([certainty]) => CERTAINTIES.includes(certainty))).toBe(
      true,
    );
  });

  it('notices any change of the text or of the source, but not of the level', () => {
    const [record] = records;
    const print = fingerprintOf(record);
    expect(fingerprintOf({ ...record, learn: `${record['learn']}.` })).not.toBe(print);
    expect(fingerprintOf({ ...record, sources: [] })).not.toBe(print);
    expect(fingerprintOf({ ...record, level: 'another' })).toBe(print);
  });
});

describe('the questions', () => {
  /** When this fails, look for what was asked already: npm run questions -- similar "the text" */
  it('never ask the same thing with the same words', () => {
    const first = new Map<string, string>();
    const repeated = questionRecords.flatMap((record) => {
      if (record['format'] === 'trueFalse') return [];
      const asked = [...wordsOf(askedBy(record))].sort().join(' ');
      const before = first.get(asked);
      first.set(asked, record.id);
      return before ? [`${before} = ${record.id}`] : [];
    });
    expect(repeated).toEqual([]);
  });
});

describe('the sources', () => {
  let questions: Question[];

  beforeAll(async () => {
    questions = await loadQuestions();
  });

  it('are Romanian pages or marked as English, with verses from the study edition', () => {
    const sourced: { id: string; sources: Source[] }[] = [...questions, ...dailyTextRecords()];
    const faults = sourced.flatMap(({ id, sources }) =>
      sources.flatMap((source) => {
        const fault = faultOf(source);
        return fault ? [`${id}: ${fault} (${source.label})`] : [];
      }),
    );
    expect(faults).toEqual([]);
  });

  it.each([
    ['https://example.org/', 'Pagina', 'sursa nu este pe jw.org'],
    [
      'https://wol.jw.org/ro/wol/b/r34/lp-m/bi12/40/5',
      'Matei 5',
      'versetul nu este din ediția de studiu',
    ],
    [
      'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/40/5#study=discover&v=40:5:3',
      'Matei 5:4',
      'eticheta spune alt verset decât linkul',
    ],
  ])('may not be %s', (url, label, fault) => {
    expect(faultOf({ label, url })).toBe(fault);
  });

  it('may be English only when it says so', () => {
    const url = 'https://wol.jw.org/en/wol/d/r1/lp-e/101980406';
    expect(faultOf({ label: 'Păsări, 1980', url })).not.toBeNull();
    expect(faultOf({ label: 'Păsări, 1980, în engleză', url })).toBeNull();
  });
});
