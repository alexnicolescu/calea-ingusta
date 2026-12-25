import { ChangeDetectionStrategy, Component, effect, input, signal } from '@angular/core';

const COLORS = ['#f0b429', '#cf4a78', '#2f79c4', '#178580', '#e4573f', '#ffffff'];
const PIECES = 26;
const SHOW_MILLISECONDS = 3200;

/** A small celebration over the whole screen, each time "occasion" becomes something new. */
@Component({
  selector: 'app-confetti',
  host: { 'aria-hidden': 'true' },
  template: `
    @if (isShown()) {
      @for (piece of pieces; track $index) {
        <i
          [style.background]="piece.color"
          [style.--x]="piece.x + 'vw'"
          [style.--up]="piece.up + 'vh'"
          [style.animation-delay.ms]="delay() + piece.delay"
        ></i>
      }
    }
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 60;
      overflow: hidden;
      pointer-events: none;
    }
    i {
      position: absolute;
      left: 50%;
      top: 55%;
      width: 9px;
      height: 14px;
      border-radius: 2px;
      opacity: 0;
      animation: burst 1.5s cubic-bezier(0.2, 0.7, 0.5, 1) both;
    }
    @keyframes burst {
      0% {
        opacity: 1;
        transform: translate3d(0, 0, 0) scale(0.4);
      }
      45% {
        opacity: 1;
        transform: translate3d(calc(var(--x) * 0.8), calc(var(--up) * -1), 0) rotate(260deg);
      }
      100% {
        opacity: 0;
        transform: translate3d(var(--x), 22vh, 0) rotate(720deg);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Confetti {
  readonly occasion = input.required<number | null>();
  /** Milliseconds to wait, for instance until the die has stopped. */
  readonly delay = input(0);

  protected readonly isShown = signal(false);
  protected readonly pieces = Array.from({ length: PIECES }, (_, index) => ({
    color: COLORS[index % COLORS.length],
    x: ((index * 29) % 90) - 45,
    up: 14 + ((index * 17) % 30),
    delay: (index * 23) % 140,
  }));

  /** What was already there when the page was opened is not celebrated again. */
  private isFirst = true;

  constructor() {
    effect((onCleanup) => {
      const occasion = this.occasion();
      const isOld = this.isFirst;
      this.isFirst = false;
      this.isShown.set(false);
      if (isOld || occasion === null) return;
      const start = setTimeout(() => this.isShown.set(true));
      const end = setTimeout(() => this.isShown.set(false), this.delay() + SHOW_MILLISECONDS);
      onCleanup(() => {
        clearTimeout(start);
        clearTimeout(end);
      });
    });
  }
}
