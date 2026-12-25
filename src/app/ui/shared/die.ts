import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Which of the nine places have a dot, for each side. */
export const DOTS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

@Component({
  selector: 'app-die',
  host: { role: 'img', '[attr.aria-label]': '"Zar: " + side()' },
  template: `
    <svg viewBox="0 0 48 48">
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="11"
        fill="#fff"
        stroke="#14324a"
        stroke-width="3"
      />
      @for (dot of dots(); track dot.id) {
        <circle [attr.cx]="dot.x" [attr.cy]="dot.y" r="4.2" fill="#14324a" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-block;
      width: 48px;
      animation: tumble 0.6s ease-out;
    }
    svg {
      display: block;
    }
    @keyframes tumble {
      from {
        transform: rotate(-300deg) scale(0.6);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Die {
  readonly side = input.required<number>();
  protected readonly dots = computed(() =>
    DOTS[this.side()].map((id) => ({ id, x: 12 + (id % 3) * 12, y: 12 + Math.floor(id / 3) * 12 })),
  );
}
