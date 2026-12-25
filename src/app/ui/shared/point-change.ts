import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  signal,
  untracked,
} from '@angular/core';

const SHOW_MILLISECONDS = 1800;

/** "+1" or "−2" that rises for a moment whenever the points change, but never the total. */
@Component({
  selector: 'app-point-change',
  host: { 'aria-hidden': 'true' },
  template: `
    @if (change(); as amount) {
      <strong [class.lost]="amount < 0">{{ amount > 0 ? '+' + amount : '−' + -amount }}</strong>
    }
  `,
  styles: `
    :host {
      position: absolute;
      left: 30%;
      bottom: 60%;
      z-index: 35;
      pointer-events: none;
    }
    strong {
      display: block;
      padding: 2px 14px;
      border-radius: 20px;
      background: #f0b429;
      color: var(--ink);
      font: 700 1.6rem/1.3 var(--title-font);
      animation: rise 1.8s ease-out both;
    }
    .lost {
      background: var(--bad);
      color: #fff;
      animation-name: sink;
    }
    @keyframes rise {
      0% {
        opacity: 0;
        transform: translateY(20px) scale(0.6);
      }
      20%,
      70% {
        opacity: 1;
        transform: translateY(-14px) scale(1);
      }
      100% {
        opacity: 0;
        transform: translateY(-46px) scale(1);
      }
    }
    @keyframes sink {
      0% {
        opacity: 0;
        transform: translateY(-40px);
      }
      20%,
      70% {
        opacity: 1;
        transform: translateY(-14px);
      }
      100% {
        opacity: 0;
        transform: translateY(16px);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PointChange {
  readonly points = input.required<number>();
  /** Milliseconds to wait, for instance until the die has stopped. */
  readonly delay = input(0);

  protected readonly change = signal(0);
  private last?: number;

  constructor() {
    effect((onCleanup) => {
      const points = this.points();
      const amount = points - (this.last ?? points);
      this.last = points;
      this.change.set(0);
      if (amount === 0) return;
      const delay = untracked(this.delay);
      const start = setTimeout(() => this.change.set(amount), delay);
      const end = setTimeout(() => this.change.set(0), delay + SHOW_MILLISECONDS);
      onCleanup(() => {
        clearTimeout(start);
        clearTimeout(end);
      });
    });
  }
}
