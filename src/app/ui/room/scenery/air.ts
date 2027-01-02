import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Particle } from './particles';

const PARTICLES = 14;

/** What floats in the air. It moves without any script. */
@Component({
  selector: 'app-air',
  template: `
    @for (item of particles; track $index) {
      <i
        [class]="kind()"
        [style.left.%]="item.left"
        [style.--height]="item.height"
        [style.animation-delay.s]="item.delay"
        [style.animation-duration.s]="durationOf(item.seconds)"
      ></i>
    }
  `,
  styleUrl: './air.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Air {
  readonly kind = input.required<Particle>();

  protected readonly particles = Array.from({ length: PARTICLES }, (_, index) => ({
    left: (index * 37 + 5) % 100,
    height: (index * 29 + 11) % 100,
    delay: -((index * 1.9) % 9),
    seconds: 8 + ((index * 5) % 6),
  }));

  protected durationOf(seconds: number): number {
    if (this.kind() === 'rain') return 0.9;
    return this.kind() === 'blown' ? seconds / 2 : seconds;
  }
}
