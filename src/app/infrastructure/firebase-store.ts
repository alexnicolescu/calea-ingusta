import { Injectable } from '@angular/core';
import { FirebaseApp, initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';
import {
  child,
  DataSnapshot,
  Database,
  get,
  getDatabase,
  onDisconnect,
  onValue,
  push,
  ref,
  remove,
  set,
} from 'firebase/database';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { RealtimeStore } from './realtime-store';

/**
 * Firebase Realtime Database. Values are kept as JSON text, because the database
 * itself drops empty lists and nulls.
 */
@Injectable()
export class FirebaseStore extends RealtimeStore {
  private readonly app: FirebaseApp = initializeApp(environment.firebase);
  private readonly database: Database = getDatabase(this.app);

  override async connect(): Promise<string> {
    const auth = getAuth(this.app);
    await auth.authStateReady();
    return (auth.currentUser ?? (await signInAnonymously(auth)).user).uid;
  }

  override async read<T>(path: string): Promise<T | null> {
    return decode<T>(await get(this.at(path)));
  }

  override write(path: string, value: unknown): Promise<void> {
    return set(this.at(path), JSON.stringify(value));
  }

  override remove(path: string): Promise<void> {
    return remove(this.at(path));
  }

  override async append(path: string, value: unknown): Promise<void> {
    await push(this.at(path), JSON.stringify(value));
  }

  override watch<T>(path: string): Observable<T | null> {
    return this.observe(path, (snapshot) => decode<T>(snapshot));
  }

  override watchChildren<T>(path: string): Observable<Record<string, T>> {
    return this.observe(path, (snapshot) => {
      const children: Record<string, T> = {};
      snapshot.forEach((entry) => {
        children[entry.key] = JSON.parse(entry.val());
      });
      return children;
    });
  }

  override keepPresence(path: string): void {
    const mark = this.at(path);
    onValue(ref(this.database, '.info/connected'), async (snapshot) => {
      if (!snapshot.val()) return;
      await onDisconnect(mark).remove();
      await set(mark, JSON.stringify(true));
    });
  }

  private at(path: string) {
    return child(ref(this.database), path);
  }

  private observe<T>(path: string, read: (snapshot: DataSnapshot) => T): Observable<T> {
    return new Observable((subscriber) =>
      onValue(
        this.at(path),
        (snapshot) => subscriber.next(read(snapshot)),
        (error) => subscriber.error(error),
      ),
    );
  }
}

function decode<T>(snapshot: DataSnapshot): T | null {
  return snapshot.exists() ? JSON.parse(snapshot.val()) : null;
}
