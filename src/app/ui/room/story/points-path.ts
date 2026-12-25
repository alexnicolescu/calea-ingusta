import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const WIDTH = 300;
const HEIGHT = 96;
const MARGIN = 10;

/** The player's spirituality from the beginning to the end, drawn as a road. */
@Component({
  selector: 'app-points-path',
  template: `
    <svg
      viewBox="0 0 300 96"
      role="img"
      [attr.aria-label]="'Spiritualitatea: ' + points().join(', ')"
    >
      <path [attr.d]="'M0 ' + yOf(needed()) + 'H300'" class="needed" />
      <path [attr.d]="road()" class="edge" />
      <path [attr.d]="road()" class="road" pathLength="1" />
      <circle [attr.cx]="end().x" [attr.cy]="end().y" r="7" />
    </svg>
    <p class="soft">Linia punctată arată cele {{ needed() }} puncte necesare.</p>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
      overflow: visible;
    }
    path {
      fill: none;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .needed {
      stroke: #178580;
      stroke-width: 2;
      stroke-dasharray: 6 7;
    }
    .edge {
      stroke: var(--paper-dark);
      stroke-width: 11;
    }
    .road {
      stroke: #f0b429;
      stroke-width: 6;
      stroke-dasharray: 1;
      animation: walk 2.5s 0.4s ease-in-out backwards;
    }
    circle {
      fill: var(--ink);
      stroke: #fff;
      stroke-width: 3;
    }
    p {
      margin-top: 6px;
      font-size: 0.85rem;
    }
    @keyframes walk {
      from {
        stroke-dashoffset: 1;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PointsPath {
  readonly points = input.required<number[]>();
  readonly maxPoints = input.required<number>();
  readonly needed = input.required<number>();

  private readonly places = computed(() => {
    const points = this.points();
    const step = (WIDTH - 2 * MARGIN) / Math.max(1, points.length - 1);
    return points.map((value, index) => ({ x: MARGIN + index * step, y: this.yOf(value) }));
  });
  protected readonly road = computed(
    () =>
      `M${this.places()
        .map(({ x, y }) => `${x} ${y}`)
        .join('L')}`,
  );
  protected readonly end = computed(() => this.places().at(-1)!);

  protected yOf(points: number): number {
    return HEIGHT - MARGIN - (points / this.maxPoints()) * (HEIGHT - 2 * MARGIN);
  }
}
