import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { GameView } from '../../../domain/model/views';
import { climateOf, lightOf, seasonOf, weatherOf } from './atmosphere';
import { Air } from './air';
import { Bird } from './bird';
import { Decor } from './decor';
import { flyerOf } from './flyers';
import { Glow, litPlaces } from './glow';
import { Horizon } from './horizon';
import { particleOf } from './particles';
import { PlacedDecor } from './scene';
import { isBeach, landscapeOf, SCENES } from './scenes';

const STARS = 46;
const RAINBOW = ['#e8705f', '#f3a65a', '#f7d86c', '#8fca84', '#6fb4dd', '#8f86cf'];
/** The northern lights fade towards their edges: one wide band over another. */
const AURORA = [58, 42, 26, 12];
/** The edge of the sea, wider than any screen. */
const WAVES = `M-1200 1000V108q15 -8 30 0${'t30 0'.repeat(93)}V1000Z`;

/** The place around the board: the sky, the country, and what the season and the hour bring. */
@Component({
  selector: 'app-scenery',
  imports: [Air, Bird, Decor, Glow, Horizon],
  templateUrl: './scenery.html',
  styleUrl: './scenery.css',
  host: { 'aria-hidden': 'true', '[attr.data-landscape]': 'landscape()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Scenery {
  readonly game = input.required<GameView>();

  protected readonly landscape = computed(() => landscapeOf(this.game()));
  protected readonly scene = computed(() => SCENES[this.landscape()]);
  protected readonly isBeach = computed(() => isBeach(this.landscape()));
  protected readonly weather = computed(() => weatherOf(this.game()));
  private readonly season = computed(() => seasonOf(this.game()));
  private readonly light = computed(() => lightOf(this.game()));
  protected readonly flyer = computed(() => flyerOf(this.landscape(), this.season(), this.light()));
  /** What floats in the air. */
  protected readonly particle = computed(() =>
    particleOf({
      season: this.season(),
      climate: climateOf(this.game()),
      light: this.light(),
      weather: this.weather(),
    }),
  );
  protected readonly horizonLights = computed(() => litPlaces(this.scene().horizon));
  protected readonly foregroundLights = computed(() => litPlaces(this.scene().foreground));

  protected readonly waves = WAVES;
  protected readonly rainbow = RAINBOW;
  protected readonly aurora = AURORA;
  /** Also beyond the edges, for wide screens. */
  protected readonly stars = Array.from({ length: STARS }, (_, index) => ({
    x: ((index * 197 + 23) % 1100) - 350,
    y: ((index * 61) % 132) + 4,
    radius: 0.8 + (index % 3) * 0.45,
  }));

  /** One colour of the rainbow, from the ground to the ground. */
  protected arcOf(radius: number): string {
    return `M${120 - radius} 215a${radius} ${radius} 0 0 1 ${2 * radius} 0`;
  }

  protected placeOf({ x, y, scale }: PlacedDecor): string {
    return `translate(${x} ${y}) scale(${scale})`;
  }
}
