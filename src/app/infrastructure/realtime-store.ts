import { Observable } from 'rxjs';

/**
 * A small tree of values that all phones see change, such as "rooms/ABCD/game".
 * The game only knows this class, so the service behind it can be replaced.
 */
export abstract class RealtimeStore {
  /** Signs in and returns an id that stays the same on this device. */
  abstract connect(): Promise<string>;
  abstract read<T>(path: string): Promise<T | null>;
  abstract write(path: string, value: unknown): Promise<void>;
  abstract remove(path: string): Promise<void>;
  /** Adds a value under a new key, in order. */
  abstract append(path: string, value: unknown): Promise<void>;
  abstract watch<T>(path: string): Observable<T | null>;
  abstract watchChildren<T>(path: string): Observable<Record<string, T>>;
  /** Keeps a mark at this path for as long as the device is connected. */
  abstract keepPresence(path: string): void;
}
