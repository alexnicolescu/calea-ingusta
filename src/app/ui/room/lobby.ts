import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MAX_PLAYERS, MIN_PLAYERS } from '../../domain/content/game-lengths';
import { GameSetup } from '../../domain/model/game-state';
import { PlayerIdentity } from '../../domain/model/player';
import { Pawn } from '../shared/pawn/pawn';
import { createBot } from './create-bot';
import { SetupForm } from './setup-form';

@Component({
  selector: 'app-lobby',
  imports: [Pawn, SetupForm],
  templateUrl: './lobby.html',
  styleUrl: './lobby.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Lobby {
  readonly code = input.required<string>();
  readonly members = input.required<PlayerIdentity[]>();
  readonly setup = input.required<GameSetup>();
  readonly isHost = input(false);
  readonly isStarting = input(false);
  readonly setupChanged = output<GameSetup>();
  readonly started = output<void>();
  readonly botAdded = output<PlayerIdentity>();
  /** The id of the bot. */
  readonly botRemoved = output<string>();

  protected readonly maxPlayers = MAX_PLAYERS;
  protected readonly address = location.host;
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
    const url = `${location.origin}/camera/${this.code()}`;
    // Closing the share sheet rejects the promise; there is nothing to do about it.
    navigator.share({ title: 'Calea îngustă', text: `Codul: ${this.code()}`, url }).catch(() => {});
  }
}
