import { inject, Injectable } from '@angular/core';
import { map, merge, Observable } from 'rxjs';
import { PlayerCommand } from '../domain/model/command';
import { PlayerIdentity } from '../domain/model/player';
import { PrivateView, PublicView } from '../domain/model/views';
import { RealtimeStore } from './realtime-store';

export type SentCommand = Omit<PlayerCommand, 'playerId'>;

export interface ReceivedCommand extends PlayerCommand {
  key: string;
}

/** Knows where everything about a room is kept. */
@Injectable({ providedIn: 'root' })
export class RoomRepository {
  private readonly store = inject(RealtimeStore);

  connect(): Promise<string> {
    return this.store.connect();
  }

  /** Counts this device for as long as the page is open. */
  markVisitor(id: string): void {
    this.store.keepPresence(`visitors/${id}`);
  }

  watchVisitorCount(): Observable<number> {
    return this.store
      .watchChildren<true>('visitors')
      .pipe(map((visitors) => Object.keys(visitors).length));
  }

  hostOf(code: string): Promise<string | null> {
    return this.store.read<string>(`rooms/${code}/host`);
  }

  open(code: string, hostId: string): Promise<void> {
    return this.store.write(`rooms/${code}/host`, hostId);
  }

  saveMember(code: string, member: PlayerIdentity): Promise<void> {
    return this.store.write(`rooms/${code}/members/${member.id}`, member);
  }

  removeMember(code: string, memberId: string): Promise<void> {
    return this.store.remove(`rooms/${code}/members/${memberId}`);
  }

  watchMembers(code: string): Observable<PlayerIdentity[]> {
    return this.store
      .watchChildren<PlayerIdentity>(`rooms/${code}/members`)
      .pipe(map((members) => Object.values(members)));
  }

  markOnline(code: string, memberId: string): void {
    this.store.keepPresence(`rooms/${code}/online/${memberId}`);
  }

  watchOnline(code: string): Observable<Set<string>> {
    return this.store
      .watchChildren<true>(`rooms/${code}/online`)
      .pipe(map((online) => new Set(Object.keys(online))));
  }

  publish(code: string, view: PublicView): Promise<void> {
    return this.store.write(`rooms/${code}/view`, view);
  }

  watchView(code: string): Observable<PublicView | null> {
    return this.store.watch<PublicView>(`rooms/${code}/view`);
  }

  publishTo(code: string, playerId: string, view: PrivateView): Promise<void> {
    return this.store.write(`rooms/${code}/private/${playerId}`, view);
  }

  watchPrivateView(code: string, playerId: string): Observable<PrivateView | null> {
    return this.store.watch<PrivateView>(`rooms/${code}/private/${playerId}`);
  }

  /** Leaves nothing of the last game behind, neither what a player saw nor late commands. */
  async clearGameOf(code: string, playerId: string): Promise<void> {
    await this.store.remove(`rooms/${code}/private/${playerId}`);
    await this.store.remove(`rooms/${code}/commands/${playerId}`);
  }

  send(code: string, playerId: string, command: SentCommand): Promise<void> {
    return this.store.append(`rooms/${code}/commands/${playerId}`, command);
  }

  /** Each player writes in a place of their own, so nobody can play for somebody else. */
  watchCommands(code: string, playerIds: string[]): Observable<ReceivedCommand[]> {
    return merge(
      ...playerIds.map((playerId) =>
        this.store
          .watchChildren<SentCommand>(`rooms/${code}/commands/${playerId}`)
          .pipe(
            map((commands) =>
              Object.entries(commands).map(([key, sent]) => ({ key, playerId, ...sent })),
            ),
          ),
      ),
    );
  }

  removeCommand(code: string, { playerId, key }: ReceivedCommand): Promise<void> {
    return this.store.remove(`rooms/${code}/commands/${playerId}/${key}`);
  }
}
