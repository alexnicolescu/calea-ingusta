import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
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
import { Finale } from '../room/finale';
import { GameTable } from '../room/game-table';
import { Lobby } from '../room/lobby';

/** One player's place in a room, from the lobby to the end. */
@Component({
  selector: 'app-room',
  imports: [Finale, GameTable, Lobby, RouterLink],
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

  constructor() {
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
    await this.host.start(lobby.setup, this.session.members());
  }

  protected changeSetup(setup: Parameters<GameHost['changeSetup']>[0]): void {
    void this.host.changeSetup(setup);
  }
}
