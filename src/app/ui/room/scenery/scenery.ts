import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { roundEvent } from '../../../domain/content/round-events';
import { GameView } from '../../../domain/model/views';
import { Decor } from './decor';
import { Horizon } from './horizon';
import { landscapeOf, PlacedDecor, SCENES } from './scenes';
import { seasonOf } from './season';

const PARTICLES = 14;
/** The edge of the sea, wider than any screen. */
const WAVES = `M-1200 1000V108q15 -8 30 0${'t30 0'.repeat(93)}V1000Z`;

/** The place around the board: the sky, the country, and what the season brings. */
@Component({
  selector: 'app-scenery',
  imports: [Decor, Horizon],
  templateUrl: './scenery.html',
  styleUrl: './scenery.css',
  host: { 'aria-hidden': 'true', '[class]': 'mood()', '[attr.data-landscape]': 'landscape()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Scenery {
  readonly game = input.required<GameView>();

  protected readonly landscape = computed(() => landscapeOf(this.game()));
  protected readonly scene = computed(() => SCENES[this.landscape()]);
  protected readonly mood = computed(() => roundEvent(this.game().roundEventId).scenery);
  /** What floats in the air. They move without any script. */
  protected readonly particle = computed(() => {
    if (this.mood() === 'storm') return 'rain';
    const season = seasonOf(this.game());
    return ({ spring: 'petal', summer: null, autumn: 'fallen', winter: 'flake' } as const)[season];
  });
  protected readonly waves = WAVES;
  protected readonly particles = Array.from({ length: PARTICLES }, (_, index) => ({
    left: (index * 37 + 5) % 100,
    delay: -((index * 1.9) % 9),
    seconds: 8 + ((index * 5) % 6),
  }));

  protected placeOf({ x, y, scale }: PlacedDecor): string {
    return `translate(${x} ${y}) scale(${scale})`;
  }
}
