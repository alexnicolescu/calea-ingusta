import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { roundEvent } from '../../../domain/content/round-events';
import { GameView } from '../../../domain/model/views';
import { Decor } from './decor';
import { seasonOf } from './season';

const PARTICLES = 14;

/** The place around the board: sky, hills, a village, and what the season brings. */
@Component({
  selector: 'app-scenery',
  imports: [Decor],
  templateUrl: './scenery.html',
  styleUrl: './scenery.css',
  host: { 'aria-hidden': 'true', '[class]': 'mood()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Scenery {
  readonly game = input.required<GameView>();

  protected readonly mood = computed(() => roundEvent(this.game().roundEventId).scenery);
  /** What floats in the air. They move without any script. */
  protected readonly particle = computed(() => {
    if (this.mood() === 'storm') return 'rain';
    const season = seasonOf(this.game());
    return ({ spring: 'petal', summer: null, autumn: 'fallen', winter: 'flake' } as const)[season];
  });
  protected readonly particles = Array.from({ length: PARTICLES }, (_, index) => ({
    left: (index * 37 + 5) % 100,
    delay: -((index * 1.9) % 9),
    seconds: 8 + ((index * 5) % 6),
  }));
}
