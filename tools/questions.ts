/**
 * The state of the questions and of the daily texts: which were checked, which changed since,
 * which come next, what is still missing and what was asked already.
 *
 *   npm run questions                          how many are checked
 *   npm run questions -- check                fails if some are new or changed; runs before a build
 *   npm run questions -- next 20 [category]    which to check next, grouped by source
 *   npm run questions -- old 50 [category]     which were checked the longest ago, to read again
 *   npm run questions -- gaps [book]           where there are few questions, or chapters without any
 *   npm run questions -- similar <text|id>     what was asked already about the same thing
 *   npm run questions -- similar               the questions that are most alike
 *   npm run questions -- confirm <id>...       each fact was read in the source
 *   npm run questions -- doubt <id>...         somebody reported it: back to the waiting ones
 */
import { readFileSync, writeFileSync } from 'node:fs';
import {
  CERTAINTIES,
  fingerprintOf,
  unaccounted,
  type Certainty,
  type Ledger,
  type StoredRecord,
} from '../src/app/domain/content/questions/verification/ledger.ts';
import { dailyTextRecords } from '../src/app/domain/content/daily-texts.ts';
import { coverageOf } from '../src/app/domain/content/questions/verification/coverage.ts';
import {
  askedBy,
  SimilarityIndex,
} from '../src/app/domain/content/questions/verification/similarity.ts';

const FOLDER = new URL('../src/app/domain/content/questions/', import.meta.url);
const LEDGER = new URL('verification/ledger.json', FOLDER);
const CATEGORIES = ['bible', 'creation', 'history', 'meeting', 'preaching', 'song'];
const DAILY_TEXT = 'daily-text';
const LEVELS = ['easy', 'medium', 'hard'];
const FEWEST_BOOKS = 20;
const ALIKE = 0.6;
const MOST_ALIKE = 40;
const NAMES: Record<Certainty, string> = {
  read: 'citite una câte una în sursă',
  audited: 'trecute prin verificarea generală',
  waiting: 'scrise după sursă, așteaptă a doua citire',
};

const read = (file: URL) => JSON.parse(readFileSync(file, 'utf8'));
const questions: StoredRecord[] = CATEGORIES.flatMap((name) =>
  read(new URL(`${name}.json`, FOLDER)),
);
const records: StoredRecord[] = [...questions, ...dailyTextRecords()];
const groups = read(new URL('source-groups.json', FOLDER));
const ledger: Ledger = read(LEDGER);

const [command = 'status', ...details] = process.argv.slice(2);
switch (command) {
  case 'status':
    showStatus();
    break;
  case 'check':
    check();
    break;
  case 'next':
    showNext(Number(details[0] ?? 20), details[1]);
    break;
  case 'old':
    showOld(Number(details[0] ?? 50), details[1]);
    break;
  case 'gaps':
    showGaps(details.join(' '));
    break;
  case 'similar':
    showSimilar(details.join(' '));
    break;
  case 'confirm':
    mark(details, 'read');
    break;
  case 'doubt':
    mark(details, 'waiting');
    break;
  default:
    fail(`Nu cunosc comanda „${command}”.`);
}

function showStatus(): void {
  const open = new Set(unaccounted(records, ledger));
  const share = (count: number, all: number) => `${((count / all) * 100).toFixed(1)}%`;
  console.log(
    `${questions.length} de întrebări și ${records.length - questions.length} de texte ale zilei\n`,
  );
  for (const certainty of CERTAINTIES) {
    const count = records.filter(({ id }) => !open.has(id) && ledger[id][0] === certainty).length;
    console.log(`${share(count, records.length).padStart(6)}  ${count} ${NAMES[certainty]}`);
  }
  console.log(`${share(open.size, records.length).padStart(6)}  ${open.size} noi sau schimbate\n`);
  for (const category of [...CATEGORIES, DAILY_TEXT]) {
    const own = records.filter(({ id }) => id.startsWith(category));
    const sure = own.filter(({ id }) => !open.has(id) && ledger[id][0] !== 'waiting').length;
    console.log(`${category.padEnd(10)} ${share(sure, own.length).padStart(6)} verificate`);
  }
}

function check(): void {
  const open = unaccounted(records, ledger);
  if (open.length === 0) return;
  fail(
    `Aceste întrebări sau texte ale zilei sunt noi sau schimbate și nu au fost citite lângă sursă:\n${open.join('\n')}\n` +
      'După ce le citești în sursă: npm run questions -- confirm <id>...',
  );
}

/** First the new and the changed ones, then the waiting ones, then those audited long ago. */
function showNext(count: number, category = ''): void {
  const open = new Set(unaccounted(records, ledger));
  const urgency = ({ id }: StoredRecord) =>
    open.has(id) ? 0 : { waiting: 1, audited: 2, read: 3 }[ledger[id][0]];
  const next = records
    .filter((record) => record.id.startsWith(category) && urgency(record) < 3)
    .sort((a, b) => urgency(a) - urgency(b) || pageOf(a).localeCompare(pageOf(b)))
    .slice(0, count);
  next.forEach(show);
}

/** A page can change, and so can what we understand: the oldest are worth reading again. */
function showOld(count: number, category = ''): void {
  const open = new Set(unaccounted(records, ledger));
  const dayOf = ({ id }: StoredRecord) => ledger[id][1];
  records
    .filter(({ id }) => id.startsWith(category) && !open.has(id))
    .sort((a, b) => dayOf(a).localeCompare(dayOf(b)) || pageOf(a).localeCompare(pageOf(b)))
    .slice(0, count)
    .forEach((record) => {
      show(record);
      console.log(`  verificată la ${dayOf(record)}`);
    });
}

function showGaps(bookName: string): void {
  const books = coverageOf(questions.map((record) => sourcesOf(record).map(({ url }) => url)));
  if (bookName) {
    const book = books.find(({ name }) => name.toLowerCase() === bookName.toLowerCase());
    if (!book) fail(`Nu cunosc cartea „${bookName}”.`);
    console.log(`${book.name}: ${book.questions} întrebări, ${book.chapters} capitole`);
    console.log(`Capitole fără întrebări: ${book.untouched.join(', ') || 'niciunul'}`);
    return;
  }
  console.log(`${''.padEnd(12)}${[...LEVELS, 'total'].map((name) => name.padStart(8)).join('')}`);
  for (const category of CATEGORIES) {
    const counts = [...LEVELS.map((level) => `${category}-${level}-`), `${category}-`].map(
      (start) => questions.filter(({ id }) => id.startsWith(start)).length,
    );
    console.log(`${category.padEnd(12)}${counts.map((n) => String(n).padStart(8)).join('')}`);
  }
  const perChapter = (book: (typeof books)[number]) => book.questions / book.chapters;
  console.log('\nCărțile cu cele mai puține întrebări, față de câte capitole au:');
  for (const book of books
    .toSorted((a, b) => perChapter(a) - perChapter(b))
    .slice(0, FEWEST_BOOKS)) {
    console.log(
      `  ${book.name.padEnd(22)}${String(book.questions).padStart(4)} întrebări, ` +
        `${book.untouched.length} din ${book.chapters} capitole fără niciuna`,
    );
  }
  console.log('\nCapitolele unei cărți: npm run questions -- gaps Isaia');
}

function showSimilar(wanted: string): void {
  const index = new SimilarityIndex(records);
  const known = new Map(records.map((record) => [record.id, record]));
  const line = (id: string) => `  ${id}: ${askedBy(known.get(id)!).slice(0, 150)}`;
  if (!wanted) {
    for (const [one, other, score] of index.pairsAbove(ALIKE).slice(0, MOST_ALIKE)) {
      console.log(`\n${Math.round(score * 100)}%\n${line(one)}\n${line(other)}`);
    }
    return;
  }
  const record = known.get(wanted);
  const matches = index
    .closestTo(record ? askedBy(record) : wanted, 11)
    .filter(({ id }) => id !== wanted);
  for (const { id, score } of matches) {
    console.log(`${String(Math.round(score * 100)).padStart(3)}%${line(id)}`);
  }
}

function show({ id, level, sources, sourceGroup, ...text }: StoredRecord): void {
  console.log(`\n${id}`);
  for (const [key, value] of Object.entries(text)) {
    console.log(`  ${key}: ${typeof value === 'string' ? value : JSON.stringify(value)}`);
  }
  for (const source of sourcesOf({ id, sources, sourceGroup })) {
    console.log(`  ${source.label} → ${source.url}`);
  }
}

function pageOf(record: StoredRecord): string {
  return String(sourcesOf(record)[0]?.url).split('#')[0];
}

function sourcesOf(record: StoredRecord): { label: string; url: string }[] {
  return (record['sources'] ?? groups[String(record['sourceGroup'])] ?? []) as never;
}

function mark(ids: string[], certainty: Certainty): void {
  if (ids.length === 0) fail('Spune-mi ce întrebări: bible-easy-1 bible-easy-2');
  const known = new Map(records.map((record) => [record.id, record]));
  const unknown = ids.filter((id) => !known.has(id));
  if (unknown.length) fail(`Nu există: ${unknown.join(', ')}`);
  const today = new Date().toLocaleDateString('sv');
  for (const id of ids) ledger[id] = [certainty, today, fingerprintOf(known.get(id)!)];
  save();
  console.log(`${ids.length}: ${NAMES[certainty]}`);
}

/** In the order of the questions, one on each line, so that a change is easy to follow. */
function save(): void {
  const lines = records
    .filter(({ id }) => ledger[id])
    .map(({ id }) => `  ${JSON.stringify(id)}: ${JSON.stringify(ledger[id])}`);
  writeFileSync(LEDGER, `{\n${lines.join(',\n')}\n}\n`);
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}
