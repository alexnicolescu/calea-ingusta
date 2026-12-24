import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Sounds } from '../../application/sounds';
import { roundEvent } from '../../domain/content/round-events';

const OPEN_MILLISECONDS = 5000;

/** The event of the round: large when it starts, then only its name. */
@Component({
  selector: 'app-round-banner',
  template: `
    <button type="button" [class.open]="isOpen()" (click)="isOpen.set(!isOpen())">
      <span class="soft">Tura {{ round() }}</span>
      <strong>{{ event().name }}</strong>
      @if (isOpen()) {
        <span>{{ event().description }}</span>
      }
    </button>
  `,
  styles: `
    button {
      display: flex;
      flex-wrap: wrap;
      gap: 0 10px;
      width: 100%;
      min-height: 44px;
      align-items: center;
      padding: 6px 14px;
      border: 0;
      border-radius: 14px;
      background: #fff;
      text-align: left;
      cursor: pointer;
    }
    .open {
      background: #ffeeb5;
    }
    .open > :last-child {
      flex-basis: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoundBanner {
  readonly round = input.required<number>();
  readonly eventId = input.required<string>();

  private readonly sounds = inject(Sounds);
  protected readonly event = computed(() => roundEvent(this.eventId()));
  protected readonly isOpen = signal(true);

  constructor() {
    effect((onCleanup) => {
      this.round();
      this.isOpen.set(true);
      this.sounds.play('event');
      const timer = setTimeout(() => this.isOpen.set(false), OPEN_MILLISECONDS);
      onCleanup(() => clearTimeout(timer));
    });
  }
}
