import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { roomUrl } from '../../application/room-code';
import { MAX_PLAYERS, MIN_PLAYERS } from '../../domain/content/game-lengths';
import { RoomSetup } from '../../domain/model/game-state';
import { PlayerIdentity } from '../../domain/model/player';
import { MoreBelow } from '../shared/more-below';
import { Pawn } from '../shared/pawn/pawn';
import { PreferencesForm } from '../shared/preferences-form';
import { QrCode } from '../shared/qr-code';
import { createBot } from './create-bot';
import { SetupForm } from './setup-form';

@Component({
  selector: 'app-lobby',
  imports: [MoreBelow, Pawn, PreferencesForm, QrCode, SetupForm],
  templateUrl: './lobby.html',
  styleUrl: './lobby.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Lobby {
  readonly code = input.required<string>();
  readonly members = input.required<PlayerIdentity[]>();
  readonly setup = input.required<RoomSetup>();
  readonly online = input<ReadonlySet<string>>(new Set());
  readonly myId = input('');
  readonly isHost = input(false);
  readonly isStarting = input(false);
  readonly setupChanged = output<RoomSetup>();
  readonly started = output<void>();
  readonly botAdded = output<PlayerIdentity>();
  /** The id of the person or bot that the host takes out. */
  readonly memberRemoved = output<string>();

  protected readonly maxPlayers = MAX_PLAYERS;
  protected readonly address = location.host;
  protected readonly url = computed(() => roomUrl(this.code()));
  protected readonly canShare = 'share' in navigator;
  protected readonly canStart = computed(
    () => this.members().length >= MIN_PLAYERS && this.members().length <= MAX_PLAYERS,
  );
  protected readonly startCaption = computed(() => {
    if (this.isStarting()) return 'Pregătesc tabla…';
    return this.canStart() ? 'Începem!' : `Așteptăm cel puțin ${MIN_PLAYERS} jucători`;
  });

  protected addBot(): void {
    this.botAdded.emit(createBot(this.members()));
  }

  protected share(): void {
    // Closing the share sheet rejects the promise; there is nothing to do about it.
    navigator
      .share({ title: 'Calea îngustă', text: `Codul: ${this.code()}`, url: this.url() })
      .catch(() => {});
  }
}
