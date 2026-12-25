import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { PublicPlayer } from '../../domain/model/views';
import { Pawn } from '../shared/pawn/pawn';

@Component({
  selector: 'app-player-picker',
  imports: [Pawn],
  template: `
    @for (player of players(); track player.id) {
      <button
        type="button"
        class="button"
        [attr.aria-pressed]="selected()?.includes(player.id) ?? null"
        (click)="picked.emit(player.id)"
      >
        <app-pawn class="still" [look]="player.pawn" label="" />
        {{ player.name }}
        @if (player.asksForHelp) {
          <small>cere ajutor</small>
        }
      </button>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .button {
      justify-content: flex-start;
      flex-wrap: wrap;
      padding: 6px 10px;
    }
    app-pawn {
      width: 32px;
      height: 40px;
    }
    small {
      padding: 0 6px;
      border-radius: 8px;
      background: #ffd866;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlayerPicker {
  readonly players = input.required<PublicPlayer[]>();
  /** Only when several may be chosen. */
  readonly selected = input<string[]>();
  readonly picked = output<string>();
}
