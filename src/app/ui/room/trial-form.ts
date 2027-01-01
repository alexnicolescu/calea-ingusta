import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CardType } from '../../domain/model/card';
import { Command } from '../../domain/model/command';
import { StepOf } from '../../domain/model/step';
import { CardPicture } from '../shared/card-picture';
import { RollingDie } from '../shared/rolling-die';

/** What each card does in a trial. */
const HELP: Partial<Record<CardType, string>> = {
  friend: 'Cartea Prieten îți aduce +1. Se folosește singură.',
  prayer: 'Dacă nu reușești, cu cartea Rugăciune mai dai o dată.',
};

@Component({
  selector: 'app-trial-form',
  imports: [CardPicture, RollingDie],
  template: `
    <p class="level" [class.grave]="step().level === 'grave'">
      Încercare {{ step().level === 'grave' ? 'gravă' : 'minoră' }}
    </p>
    <h2>{{ step().text }}</h2>
    @if (step().failedAttempt; as attempt) {
      <app-rolling-die [side]="attempt.die" />
      <p class="told">
        Zar {{ attempt.die }} + spiritualitate {{ attempt.points }}
        @if (attempt.friendBonus) {
          + prieten {{ attempt.friendBonus }}
        }
        @if (attempt.textBonus) {
          + textul zilei {{ attempt.textBonus }}
        }
        = {{ attempt.total }}, iar pragul este {{ step().threshold }}.
        @if (attempt.total >= step().threshold) {
          Dar cu 1 la zar cedezi mereu.
        }
      </p>
      <button
        type="button"
        class="button primary told"
        (click)="done.emit({ type: 'useCard', card: 'prayer' })"
      >
        Folosesc cartea Rugăciune: mai dau o dată
      </button>
      <button type="button" class="button told" (click)="done.emit({ type: 'continue' })">
        Nu o folosesc
      </button>
    } @else {
      <p>
        Pragul este {{ step().threshold }}. Se adună zarul și spiritualitatea ta. Cu 6 la zar
        reziști mereu, iar cu 1 cedezi mereu.
      </p>
      @if (keepsDailyText()) {
        <p class="text">Îți amintești textul zilei: ai +1.</p>
      }
      @for (card of helpful(); track card.type) {
        <div class="row">
          <app-card-picture [class]="card.type" [type]="card.type" />
          <p>{{ card.help }}</p>
        </div>
      }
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
    app-rolling-die {
      align-self: center;
    }
    /* The result is told only after the die has stopped. */
    .told {
      animation: tell 0.3s 1.1s both;
    }
    @keyframes tell {
      from {
        opacity: 0;
      }
    }
    .text {
      padding: 8px 12px;
      border-radius: 12px;
      background: var(--paper);
      font-weight: 700;
    }
    app-card-picture {
      flex: 0 0 64px;
      overflow: hidden;
      border-radius: 9px;
    }
    .friend {
      background: #b8406b;
    }
    .prayer {
      background: #6d4aa0;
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
  readonly cards = input.required<CardType[]>();
  readonly keepsDailyText = input(false);
  readonly done = output<Command>();

  protected readonly helpful = computed(() =>
    [...new Set(this.cards())].flatMap((type) => {
      const help = HELP[type];
      return help ? [{ type, help }] : [];
    }),
  );
}
