import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  OnInit,
} from '@angular/core';
import { normalizeRoomCode, roomUrl } from '../../application/room-code';
import { RoomSession } from '../../application/room-session';
import { keepScreenOn } from '../../application/wake-lock';
import { Board } from '../room/board';
import { Finale } from '../room/finale';
import { PlayerStrip } from '../room/player-strip';
import { RoundAnnouncement } from '../room/round-announcement';
import { RoundBanner } from '../room/round-banner';
import { Atmosphere } from '../room/scenery/atmosphere';
import { Scenery } from '../room/scenery/scenery';
import { TurnCaption } from '../room/turn-caption';
import { Confetti } from '../shared/confetti';
import { Connecting } from '../shared/connecting';
import { Pawn } from '../shared/pawn/pawn';
import { QrCode } from '../shared/qr-code';

/** The optional shared screen (a TV or a laptop). It shows only what everybody may see. */
@Component({
  selector: 'app-screen',
  imports: [
    Atmosphere,
    Board,
    Confetti,
    Connecting,
    Finale,
    Pawn,
    PlayerStrip,
    QrCode,
    RoundAnnouncement,
    RoundBanner,
    Scenery,
    TurnCaption,
  ],
  templateUrl: './screen.html',
  styleUrl: './screen.css',
  providers: [RoomSession],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Screen implements OnInit {
  readonly code = input.required<string>();

  protected readonly session = inject(RoomSession);
  protected readonly address = location.host;
  protected readonly url = computed(() => roomUrl(this.session.code()));
  protected readonly message = computed(() => {
    switch (this.session.status()) {
      case 'noRoom':
        return `Nu găsesc camera ${this.code()}.`;
      case 'failed':
        return 'Conexiunea nu merge. Reîncarcă pagina.';
      default:
        return '';
    }
  });

  constructor() {
    inject(DestroyRef).onDestroy(keepScreenOn());
  }

  ngOnInit(): void {
    void this.session.joinAsScreen(normalizeRoomCode(this.code()));
  }
}
