import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { PrivateView } from '../../domain/model/views';
import { StatusKind } from '../../domain/model/player';
import { PointChange } from '../shared/point-change';
import { StudyProgress } from '../shared/study-progress';
import { CardList } from './card-list';

const STATUS_NAMES: Record<StatusKind, string> = {
  auxiliaryPioneer: 'Pionierat auxiliar: Predicarea aduce +2',
  newLanguage: 'O limbă nouă: Predicarea aduce încă +1',
  discouraged: 'Descurajare: nu câștigi puncte la mutarea ta',
  cold: 'Răceală: cel mult 3 căsuțe',
  missTurn: 'Pierzi mutarea următoare',
  missesMeetings: 'Întrunirea nu îți aduce nimic',
};

/** Points and cards stay covered: they are visible only while the finger holds the button. */
@Component({
  selector: 'app-my-status',
  imports: [CardList, PointChange, StudyProgress],
  template: `
    <app-point-change [points]="me().points" [delay]="hasRolled() ? 1100 : 0" />
    @if (isOpen()) {
      <section class="panel" aria-label="Punctele și cărțile mele">
        <p class="points">
          Spiritualitate <strong>{{ me().points }}</strong> din {{ maxPoints() }}
        </p>
        <div class="meter" aria-hidden="true">
          @for (point of meter(); track $index) {
            <span [class.full]="point.isFull" [class.new]="point.isNew"></span>
          }
        </div>
        @if (me().graveSin) {
          <p class="grave">Ai un păcat grav nerezolvat. Ai nevoie de cartea Ajutorul bătrânilor.</p>
        }
        @if (me().isUpset) {
          <p class="grave">Nu te-ai împăcat încă cu fratele care te-a supărat.</p>
        }
        @for (status of me().statuses; track status.kind) {
          <p class="soft">{{ statusNames[status.kind] }} (mutări: {{ status.turns }})</p>
        }
        @if (me().keepsDailyText) {
          <p class="soft">Îți amintești textul zilei: +1 la zar la următoarea încercare</p>
        }
        @if (me().study; as study) {
          <p>
            Studiezi Biblia cu <strong>{{ study.name }}</strong>
          </p>
          <app-study-progress [progress]="study" />
        }
        <app-card-list [cards]="me().cards" />
        @if (me().cards.length) {
          <p class="soft">Butonul pentru o carte apare când o poți folosi.</p>
        }
      </section>
    }
    <div class="row">
      <button
        type="button"
        class="button grow hold"
        (pointerdown)="open($event)"
        (pointerup)="close()"
        (pointercancel)="close()"
        (lostpointercapture)="close()"
        (keydown.space)="isOpen.set(true)"
        (keyup.space)="close()"
        (contextmenu)="$event.preventDefault()"
      >
        Punctele și cărțile mele ({{ me().cards.length }})
        <small>ține apăsat</small>
      </button>
      <button
        type="button"
        class="button"
        [attr.aria-pressed]="asksForHelp()"
        (click)="helpToggled.emit(!asksForHelp())"
      >
        Cer ajutor
      </button>
    </div>
  `,
  styles: `
    :host {
      position: relative;
      display: block;
    }
    .panel {
      position: absolute;
      inset: auto 0 calc(100% + 10px);
      z-index: 30;
      display: flex;
      flex-direction: column;
      gap: 10px;
      pointer-events: none;
    }
    .points strong {
      font: 700 1.8rem var(--title-font);
    }
    .meter {
      display: flex;
      gap: 4px;
    }
    .meter span {
      flex: 1;
      height: 14px;
      border-radius: 7px;
      background: var(--paper-dark);
    }
    .meter .full {
      background: #f0b429;
    }
    .meter .new {
      transform-origin: left;
      animation: fill 0.5s 0.15s ease-out backwards;
    }
    @keyframes fill {
      from {
        transform: scaleX(0);
      }
    }
    .grave {
      color: var(--bad);
    }
    .hold small {
      font-weight: 400;
      line-height: 1;
    }
    .hold {
      flex-direction: column;
      gap: 2px;
      padding-inline: 8px;
      font-size: 0.95rem;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      -webkit-touch-callout: none;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyStatus {
  readonly me = input.required<PrivateView>();
  readonly maxPoints = input.required<number>();
  readonly asksForHelp = input(false);
  readonly helpToggled = output<boolean>();

  protected readonly statusNames = STATUS_NAMES;
  protected readonly isOpen = signal(false);
  /** What the die decided is told only after it has stopped. */
  protected readonly hasRolled = computed(() => {
    const step = this.me().step;
    return step?.kind === 'notice' && !!step.notice.die;
  });
  /** When the player last looked; what came since then fills up before their eyes. */
  private readonly pointsSeen = signal(0);
  protected readonly meter = computed(() =>
    Array.from({ length: this.maxPoints() }, (_, index) => ({
      isFull: index < this.me().points,
      isNew: index >= this.pointsSeen() && index < this.me().points,
    })),
  );

  protected close(): void {
    if (this.isOpen()) this.pointsSeen.set(this.me().points);
    this.isOpen.set(false);
  }

  protected open(event: PointerEvent): void {
    (event.target as HTMLElement).setPointerCapture(event.pointerId);
    this.isOpen.set(true);
  }
}
