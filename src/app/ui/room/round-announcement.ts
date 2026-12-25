import { ChangeDetectionStrategy, Component, computed, effect, input, signal } from '@angular/core';
import { QUIET_ROUND, roundEvent } from '../../domain/content/round-events';
import { EventPicture } from './event-picture';

const SHOW_MILLISECONDS = 2600;

/** Tells everybody at once what the new round brings, then leaves by itself or at a tap. */
@Component({
  selector: 'app-round-announcement',
  imports: [EventPicture],
  template: `
    @if (isShown()) {
      <button type="button" [class]="event().scenery" (click)="isShown.set(false)">
        <span>Tura {{ round() }}</span>
        <app-event-picture [eventId]="eventId()" />
        <strong>{{ event().name }}</strong>
        <span>{{ event().description }}</span>
      </button>
    }
  `,
  styles: `
    :host {
      position: absolute;
    }
    button {
      position: fixed;
      inset: 0;
      z-index: 50;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 14px;
      width: 100%;
      padding: 24px;
      border: 0;
      background: linear-gradient(#bfe6f2, #fff3d0);
      font-size: 1.15rem;
      text-align: center;
      cursor: pointer;
      animation: come 0.35s ease-out;
    }
    .feast {
      background: linear-gradient(#ffe08a, #fff6dc);
    }
    .evening,
    .storm,
    .dusk {
      color: #fff;
    }
    .evening {
      background: linear-gradient(#1d2a55, #51629b);
    }
    .storm {
      background: linear-gradient(#3a4e5e, #6f8a99);
    }
    .dusk {
      background: linear-gradient(#4a2738, #a0573f);
    }
    app-event-picture {
      width: min(78vw, 46vh, 420px);
      animation: grow 0.6s cubic-bezier(0.2, 1.4, 0.4, 1) both;
    }
    strong {
      font: 700 clamp(1.9rem, 7vw, 3.2rem) / 1.1 var(--title-font);
      text-wrap: balance;
    }
    @keyframes come {
      from {
        opacity: 0;
      }
    }
    @keyframes grow {
      from {
        transform: scale(0.6);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoundAnnouncement {
  readonly round = input.required<number>();
  readonly eventId = input.required<string>();

  protected readonly event = computed(() => roundEvent(this.eventId()));
  protected readonly isShown = signal(false);

  constructor() {
    effect((onCleanup) => {
      this.round();
      this.isShown.set(this.eventId() !== QUIET_ROUND);
      const timer = setTimeout(() => this.isShown.set(false), SHOW_MILLISECONDS);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
