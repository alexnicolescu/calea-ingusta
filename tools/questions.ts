/**
 * The state of the questions: which were checked, which changed since and which come next.
 *
 *   npm run questions                          how many are checked
 *   npm run questions -- check                fails if some are new or changed; runs before a build
 *   npm run questions -- next 20 [category]    which to check next, grouped by source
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

const FOLDER = new URL('../src/app/domain/content/questions/', import.meta.url);
const LEDGER = new URL('verification/ledger.json', FOLDER);
const CATEGORIES = ['bible', 'creation', 'history', 'meeting', 'preaching', 'song'];
const NAMES: Record<Certainty, string> = {
  read: 'citite una câte una în sursă',
  audited: 'trecute prin verificarea generală',
  waiting: 'scrise după sursă, așteaptă a doua citire',
};

const read = (file: URL) => JSON.parse(readFileSync(file, 'utf8'));
const records: StoredRecord[] = CATEGORIES.flatMap((name) => read(new URL(`${name}.json`, FOLDER)));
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
  console.log(`${records.length} de întrebări\n`);
  for (const certainty of CERTAINTIES) {
    const count = records.filter(({ id }) => !open.has(id) && ledger[id][0] === certainty).length;
    console.log(`${share(count, records.length).padStart(6)}  ${count} ${NAMES[certainty]}`);
  }
  console.log(`${share(open.size, records.length).padStart(6)}  ${open.size} noi sau schimbate\n`);
  for (const category of CATEGORIES) {
    const own = records.filter(({ id }) => id.startsWith(`${category}-`));
    const sure = own.filter(({ id }) => !open.has(id) && ledger[id][0] !== 'waiting').length;
    console.log(`${category.padEnd(10)} ${share(sure, own.length).padStart(6)} verificate`);
  }
}

function check(): void {
  const open = unaccounted(records, ledger);
  if (open.length === 0) return;
  fail(
    `Aceste întrebări sunt noi sau schimbate și nu au fost citite lângă sursă:\n${open.join('\n')}\n` +
      'După ce le citești în sursă: npm run questions -- confirm <id>...',
  );
}

/** First the new and the changed ones, then the waiting ones, then those audited long ago. */
function showNext(count: number, category = ''): void {
  const open = new Set(unaccounted(records, ledger));
  const urgency = ({ id }: StoredRecord) =>
    open.has(id) ? 0 : { waiting: 1, audited: 2, read: 3 }[ledger[id][0]];
  const pageOf = (record: StoredRecord) => String(sourcesOf(record)[0]?.url).split('#')[0];
  const next = records
    .filter((record) => record.id.startsWith(category) && urgency(record) < 3)
    .sort((a, b) => urgency(a) - urgency(b) || pageOf(a).localeCompare(pageOf(b)))
    .slice(0, count);
  for (const { id, level, sources, sourceGroup, ...text } of next) {
    console.log(`\n${id}`);
    for (const [key, value] of Object.entries(text)) {
      console.log(`  ${key}: ${typeof value === 'string' ? value : JSON.stringify(value)}`);
    }
    for (const source of sourcesOf({ id, sources, sourceGroup })) {
      console.log(`  ${source.label} → ${source.url}`);
    }
  }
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
