import { deleteApp, FirebaseApp, initializeApp } from 'firebase/app';
import {
  connectDatabaseEmulator,
  Database,
  get,
  getDatabase,
  push,
  ref,
  set,
} from 'firebase/database';
import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

/** The emulator of the database, never the real one. Started by `npm run test:rules`. */
const [HOST, PORT] = (process.env['FIREBASE_DATABASE_EMULATOR_HOST'] ?? '127.0.0.1:9000').split(
  ':',
);
const NAMESPACE = 'rules-test';
const AS_OWNER = { Authorization: 'Bearer owner' };
const RULES = readFileSync(new URL('../database.rules.json', import.meta.url), 'utf8');
const ROOM = 'rooms/ABCD';

const apps: FirebaseApp[] = [];

/** @param id who is signed in; nobody without it */
function databaseOf(id?: string): Database {
  const app = initializeApp(
    { projectId: NAMESPACE, databaseURL: `http://${HOST}:${PORT}?ns=${NAMESPACE}` },
    id ?? 'nobody',
  );
  apps.push(app);
  const database = getDatabase(app);
  connectDatabaseEmulator(database, HOST, Number(PORT), id ? { mockUserToken: { sub: id } } : {});
  return database;
}

async function asOwner(path: string, body: string): Promise<void> {
  const url = `http://${HOST}:${PORT}/${path}.json?ns=${NAMESPACE}`;
  const response = await fetch(url, { method: 'PUT', headers: AS_OWNER, body });
  if (!response.ok) throw new Error(`${path}: ${await response.text()}`);
}

describe('the rules of the database', () => {
  let host: Database;
  let player: Database;
  let other: Database;
  let nobody: Database;

  const write = (who: Database, path: string, value: unknown = true) =>
    set(ref(who, path), JSON.stringify(value));
  const read = (who: Database, path: string) => get(ref(who, path));
  const allowed = (attempt: Promise<unknown>) => expect(attempt).resolves.not.toThrow();
  const denied = (attempt: Promise<unknown>) => expect(attempt).rejects.toThrow(/denied/i);

  beforeAll(async () => {
    await asOwner('.settings/rules', RULES);
    host = databaseOf('host');
    player = databaseOf('player');
    other = databaseOf('other');
    nobody = databaseOf();
  });

  beforeEach(async () => {
    await asOwner('', 'null');
    await write(host, `${ROOM}/host`, 'host');
  });

  afterAll(() => Promise.all(apps.map(deleteApp)));

  it('let nobody in who is not signed in', async () => {
    await denied(read(nobody, `${ROOM}/view`));
    await denied(read(nobody, 'visitors'));
    await denied(write(nobody, 'rooms/EFGH/host', 'nobody'));
  });

  it('do not let anyone list the rooms', async () => {
    await denied(read(player, 'rooms'));
    await denied(read(player, ROOM));
  });

  it('let everyone open a room of their own, but not take one that is open', async () => {
    await allowed(write(player, 'rooms/EFGH/host', 'player'));
    await denied(write(player, 'rooms/IJKL/host', 'other'));
    await denied(write(player, `${ROOM}/host`, 'player'));
    await allowed(read(player, `${ROOM}/host`));
  });

  it('let only the host change the table, which everyone sees', async () => {
    await allowed(write(host, `${ROOM}/view`));
    await denied(write(player, `${ROOM}/view`));
    await allowed(read(player, `${ROOM}/view`));
  });

  it('let players change only themselves, and the host everybody', async () => {
    await allowed(write(player, `${ROOM}/members/player`));
    await denied(write(other, `${ROOM}/members/player`));
    await allowed(write(host, `${ROOM}/members/player`));
    await allowed(read(other, `${ROOM}/members`));
  });

  it('keep the points and the cards of a player from the others', async () => {
    await allowed(write(host, `${ROOM}/private/player`));
    await allowed(read(player, `${ROOM}/private/player`));
    await denied(read(other, `${ROOM}/private/player`));
    await denied(read(other, `${ROOM}/private`));
    await denied(write(player, `${ROOM}/private/player`));
  });

  it('let nobody play for somebody else, nor see what others answer', async () => {
    const send = (who: Database) =>
      push(ref(who, `${ROOM}/commands/player`), JSON.stringify({ type: 'roll' }));
    await allowed(Promise.resolve(send(player)));
    await denied(Promise.resolve(send(other)));
    await allowed(read(host, `${ROOM}/commands/player`));
    await denied(read(other, `${ROOM}/commands/player`));
  });

  it('let everyone say only for themselves that they are here', async () => {
    await allowed(write(player, `${ROOM}/online/player`));
    await denied(write(other, `${ROOM}/online/player`));
    await denied(write(host, `${ROOM}/online/player`));
    await allowed(write(player, 'visitors/player'));
    await denied(write(other, 'visitors/player'));
  });

  it('let nothing else be written', async () => {
    await denied(write(host, `${ROOM}/anything`));
    await denied(write(host, 'anything'));
  });
});
