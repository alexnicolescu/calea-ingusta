import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { GameHost } from '../../application/game-host';
import { Profile } from '../../application/profile';
import { normalizeRoomCode } from '../../application/room-code';
import { RoomSession } from '../../application/room-session';
import { keepScreenOn } from '../../application/wake-lock';
import { GameView, PrivateView } from '../../domain/model/views';
import { Finale } from '../room/finale';
import { GameTable } from '../room/game-table';
import { Lobby } from '../room/lobby';
import { Connecting } from '../shared/connecting';
import { VisitorCount } from '../shared/visitor-count';

/** One player's place in a room, from the lobby to the end. */
@Component({
  selector: 'app-room',
  imports: [Connecting, Finale, GameTable, Lobby, RouterLink, VisitorCount],
  templateUrl: './room.html',
  providers: [RoomSession, GameHost],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Room implements OnInit {
  readonly code = input.required<string>();

  protected readonly host = inject(GameHost);
  private readonly profile = inject(Profile);
  private readonly router = inject(Router);
  protected readonly session = inject(RoomSession);
  protected readonly isStarting = signal(false);

  protected readonly lobby = computed(() => {
    const view = this.session.view();
    return view?.phase === 'lobby' ? view : null;
  });

  /** Stays on the screen until its reader leaves it, even if the host opens the next game. */
  protected readonly finale = signal<{ game: GameView; me: PrivateView } | null>(null);

  constructor() {
    effect(() => {
      const game = this.session.game();
      const me = this.session.me();
      if (game?.phase === 'finished' && me) this.finale.set({ game, me });
      if (game?.phase === 'playing') this.finale.set(null);
    });
    inject(DestroyRef).onDestroy(keepScreenOn());
  }

  async ngOnInit(): Promise<void> {
    const code = normalizeRoomCode(this.code());
    if (!this.profile.isComplete()) {
      await this.router.navigate(['/pion'], { queryParams: { camera: code } });
      return;
    }
    await this.session.joinAsPlayer(code);
    if (this.session.isHost()) await this.host.open(code, this.session.myId());
  }

  protected async start(): Promise<void> {
    const lobby = this.lobby();
    if (!lobby) return;
    this.isStarting.set(true);
    try {
      await this.host.start(lobby.setup, this.session.members());
    } finally {
      this.isStarting.set(false);
    }
  }

  protected async playAgain(): Promise<void> {
    await this.host.playAgain();
    this.finale.set(null);
  }

  protected changeSetup(setup: Parameters<GameHost['changeSetup']>[0]): void {
    void this.host.changeSetup(setup);
  }
}
