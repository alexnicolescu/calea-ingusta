import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Command } from '../../domain/model/command';
import { StepOf } from '../../domain/model/step';
import { Die } from '../shared/die';

@Component({
  selector: 'app-trial-form',
  imports: [Die],
  template: `
    <p class="level" [class.grave]="step().level === 'grave'">
      Încercare {{ step().level === 'grave' ? 'gravă' : 'minoră' }}
    </p>
    <h2>{{ step().text }}</h2>
    @if (step().failedAttempt; as attempt) {
      <div class="row">
        <app-die [side]="attempt.die" />
        <p>
          Cu tot cu spiritualitatea ta ai {{ attempt.total }}, iar pragul este
          {{ step().threshold }}.
          @if (attempt.total >= step().threshold) {
            Dar cu 1 la zar cedezi mereu.
          }
        </p>
      </div>
      <button
        type="button"
        class="button primary"
        (click)="done.emit({ type: 'useCard', card: 'prayer' })"
      >
        Mă rog și mai dau o dată
      </button>
      <button type="button" class="button" (click)="done.emit({ type: 'continue' })">
        Nu folosesc cartea Rugăciune
      </button>
    } @else {
      <p>
        Pragul este {{ step().threshold }}. Se adună zarul, spiritualitatea ta și un prieten, dacă
        ai. Cu 6 la zar reziști mereu, iar cu 1 cedezi mereu.
      </p>
      <button type="button" class="button primary" (click)="done.emit({ type: 'roll' })">
        Dau cu zarul
      </button>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .level {
      align-self: flex-start;
      padding: 2px 12px;
      border-radius: 12px;
      background: #ffd866;
    }
    .grave {
      background: var(--bad);
      color: #fff;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrialForm {
  readonly step = input.required<StepOf<'trial'>>();
  readonly done = output<Command>();
}
