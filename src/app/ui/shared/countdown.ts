import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  signal,
  untracked,
} from '@angular/core';

const LAST_SECONDS = 10;

/** Shows the time that is left. The host's phone is the one that decides when it is up. */
@Component({
  selector: 'app-countdown',
  host: { role: 'timer', '[class.last]': 'left() <= lastSeconds' },
  template: `
    <span class="bar" [style.width.%]="(left() / seconds()) * 100"></span>
    <span class="number">{{ left() }}</span>
  `,
  styles: `
    :host {
      position: relative;
      display: block;
      height: 22px;
      border-radius: 11px;
      background: var(--paper-dark);
      overflow: hidden;
    }
    .bar {
      position: absolute;
      inset: 0 auto 0 0;
      background: #f3bd4f;
      transition: width 1s linear;
    }
    :host(.last) .bar {
      background: #ee8a72;
    }
    .number {
      position: relative;
      display: block;
      font-size: 0.85rem;
      line-height: 22px;
      text-align: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Countdown {
  readonly seconds = input.required<number>();
  /** Starts again when this changes. */
  readonly stepId = input.required<number>();
  readonly isPaused = input(false);

  protected readonly lastSeconds = LAST_SECONDS;
  protected readonly left = signal(0);

  constructor() {
    effect(() => {
      this.stepId();
      this.left.set(this.seconds());
    });
    effect((onCleanup) => {
      this.stepId();
      if (this.isPaused()) return;
      const end = Date.now() + untracked(this.left) * 1000;
      const update = () => this.left.set(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
      const timer = setInterval(update, 250);
      onCleanup(() => clearInterval(timer));
    });
  }
}
