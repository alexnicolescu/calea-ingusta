import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';
import { Command } from '../domain/model/command';
import { PlayerIdentity } from '../domain/model/player';
import { GameView, PrivateView, PublicView } from '../domain/model/views';
import { RoomRepository } from '../infrastructure/room-repository';
import { Profile } from './profile';

export type SessionStatus = 'connecting' | 'ready' | 'noRoom' | 'failed';

/** One device in one room: what it sees and what it asks for. */
@Injectable()
export class RoomSession {
  private readonly rooms = inject(RoomRepository);
  private readonly profile = inject(Profile);
  private readonly destroyRef = inject(DestroyRef);

  readonly code = signal('');
  readonly myId = signal('');
  readonly status = signal<SessionStatus>('connecting');
  readonly hostId = signal('');
  readonly members = signal<PlayerIdentity[]>([]);
  readonly online = signal<ReadonlySet<string>>(new Set());
  readonly view = signal<PublicView | null>(null);
  readonly me = signal<PrivateView | null>(null);

  readonly isHost = computed(() => this.hostId() !== '' && this.hostId() === this.myId());
  readonly isHostOnline = computed(() => this.online().has(this.hostId()));
  readonly game = computed<GameView | null>(() => {
    const view = this.view();
    return view && view.phase !== 'lobby' ? view : null;
  });
  readonly isPlayer = computed(() => {
    const players = this.game()?.players ?? this.members();
    return players.some(({ id }) => id === this.myId());
  });
  /** Whether the host took this player out of the lobby. */
  readonly wasRemoved = computed(() => this.members().length > 0 && !this.isPlayer());
  readonly isMyTurn = computed(() => this.game()?.activeId === this.myId());

  joinAsPlayer(code: string): Promise<void> {
    return this.enter(code, async (id) => {
      await this.takeSeat();
      this.rooms.markOnline(code, id);
      this.follow(this.rooms.watchPrivateView(code, id), (view) => this.me.set(view));
    });
  }

  /** Also for somebody whom the host took out of the lobby. */
  takeSeat(): Promise<void> {
    const member = {
      id: this.myId(),
      name: this.profile.name().trim(),
      pawn: this.profile.pawn(),
    };
    return this.rooms.saveMember(this.code(), member);
  }

  /** A shared screen only watches: it never receives anything private. */
  joinAsScreen(code: string): Promise<void> {
    return this.enter(code, async () => undefined);
  }

  send(command: Command): void {
    const stepId = this.game()?.step.id ?? 0;
    void this.rooms.send(this.code(), this.myId(), { stepId, command });
  }

  private async enter(code: string, join: (id: string) => Promise<void>): Promise<void> {
    this.code.set(code);
    try {
      const id = await this.rooms.connect();
      const hostId = await this.rooms.hostOf(code);
      if (!hostId) return this.status.set('noRoom');
      this.myId.set(id);
      this.hostId.set(hostId);
      await join(id);
      this.follow(this.rooms.watchMembers(code), (members) => this.members.set(members));
      this.follow(this.rooms.watchOnline(code), (online) => this.online.set(online));
      this.follow(this.rooms.watchView(code), (view) => this.view.set(view));
      this.status.set('ready');
    } catch (error) {
      console.error(error);
      this.status.set('failed');
    }
  }

  private follow<T>(source: Observable<T>, next: (value: T) => void): void {
    source.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next,
      error: (error) => {
        console.error(error);
        this.status.set('failed');
      },
    });
  }
}
