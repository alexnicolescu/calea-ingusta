import { Injectable } from '@angular/core';
import { distinctUntilChanged, filter, map, Observable, startWith, Subject } from 'rxjs';
import { RealtimeStore } from './realtime-store';

const PREFIX = 'calea-ingusta/';
const DEVICE_KEY = `${PREFIX}tab`;

/**
 * Connects the tabs of one browser, each tab being a player. It is used while
 * Firebase is not configured, to try the game and to test it.
 */
@Injectable()
export class LocalStore extends RealtimeStore {
  private readonly changes = new Subject<string>();
  private appended = 0;

  constructor() {
    super();
    // The browser tells the other tabs, and only them, when something is stored.
    addEventListener('storage', ({ key }) => {
      if (key?.startsWith(PREFIX)) this.changes.next(key.slice(PREFIX.length));
    });
  }

  override async connect(): Promise<string> {
    const id = sessionStorage.getItem(DEVICE_KEY) ?? crypto.randomUUID();
    sessionStorage.setItem(DEVICE_KEY, id);
    return id;
  }

  override async read<T>(path: string): Promise<T | null> {
    return decode<T>(localStorage.getItem(PREFIX + path));
  }

  override async write(path: string, value: unknown): Promise<void> {
    localStorage.setItem(PREFIX + path, JSON.stringify(value));
    this.changes.next(path);
  }

  override async remove(path: string): Promise<void> {
    const below = Object.keys(this.childrenOf(path)).map((key) => `${path}/${key}`);
    for (const removed of [path, ...below]) {
      localStorage.removeItem(PREFIX + removed);
      this.changes.next(removed);
    }
  }

  override append(path: string, value: unknown): Promise<void> {
    const order = `${Date.now()}-${String(++this.appended).padStart(6, '0')}`;
    return this.write(`${path}/${order}`, value);
  }

  override watch<T>(path: string): Observable<T | null> {
    return this.observe(path, () => localStorage.getItem(PREFIX + path)).pipe(
      map((text) => decode<T>(text)),
    );
  }

  override watchChildren<T>(path: string): Observable<Record<string, T>> {
    return this.observe(path, () => JSON.stringify(this.childrenOf(path))).pipe(
      map((text) => JSON.parse(text ?? '{}')),
    );
  }

  override keepPresence(path: string): void {
    this.write(path, true);
    addEventListener('pagehide', () => this.remove(path));
    addEventListener('pageshow', () => this.write(path, true));
  }

  private childrenOf(path: string): Record<string, unknown> {
    const start = `${PREFIX}${path}/`;
    const keys = Object.keys(localStorage).filter((key) => key.startsWith(start));
    return Object.fromEntries(
      keys.sort().map((key) => [key.slice(start.length), decode(localStorage.getItem(key))]),
    );
  }

  private observe(path: string, read: () => string | null): Observable<string | null> {
    return this.changes.pipe(
      filter((changed) => changed === path || changed.startsWith(`${path}/`)),
      startWith(path),
      map(read),
      distinctUntilChanged(),
    );
  }
}

function decode<T>(text: string | null): T | null {
  return text === null ? null : JSON.parse(text);
}
