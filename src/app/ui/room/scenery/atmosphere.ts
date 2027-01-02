import { computed, Directive, input } from '@angular/core';
import { stageOf } from '../../../domain/content/game-lengths';
import { roundEvent } from '../../../domain/content/round-events';
import { Landscape } from '../../../domain/model/landscape';
import { Season, SEASONS } from '../../../domain/model/season';
import { GameView } from '../../../domain/model/views';
import { landscapeOf } from './scenes';

export const DAYPARTS = ['morning', 'noon', 'sunset', 'night'] as const;
export type Daypart = (typeof DAYPARTS)[number];
/** Some events of the round bring their own light. */
export type Light = Daypart | 'feast' | 'storm' | 'dusk';
export type Weather = 'clear' | 'mist' | 'rain' | 'rainbow' | 'wind' | 'snow';
/** In warm countries it never snows. */
export type Climate = 'mild' | 'warm';

/** How much the road has come to life: from 0 to this. */
export const FULL_GROWTH = 3;

const WARM: Landscape[] = [
  'desert',
  'savanna',
  'terraces',
  'island',
  'jungle',
  'outback',
  'vineyards',
  'lagoon',
];

/*
 * Everything here follows only from the public view of the game, so that all the phones
 * show the same sky. The stages are those of the longest game: they do not betray its end.
 */

export function seasonOf(view: GameView): Season {
  const first = SEASONS.indexOf(view.firstSeason);
  return SEASONS[(first + stageOf(view, SEASONS.length)) % SEASONS.length];
}

/** Each season has a whole day. */
export function daypartOf(view: GameView): Daypart {
  return DAYPARTS[stageOf(view, SEASONS.length * DAYPARTS.length) % DAYPARTS.length];
}

export function climateOf(view: GameView): Climate {
  return WARM.includes(landscapeOf(view)) ? 'warm' : 'mild';
}

export function lightOf(view: GameView): Light {
  const daypart = daypartOf(view);
  switch (roundEvent(view.roundEventId).scenery) {
    case 'storm':
      return 'storm';
    case 'dusk':
      return 'dusk';
    case 'evening':
      return 'night';
    case 'feast':
      return daypart === 'night' ? 'night' : 'feast';
    case 'day':
      return daypart;
  }
}

export function weatherOf(view: GameView): Weather {
  if (roundEvent(view.roundEventId).scenery === 'storm') return 'rain';
  const season = seasonOf(view);
  const daypart = daypartOf(view);
  const isWarm = climateOf(view) === 'warm';
  if (season === 'winter' && !isWarm) return 'snow';
  if (season === 'autumn' && daypart !== 'morning') return 'wind';
  if (season === 'autumn' || (season === 'spring' && daypart === 'morning')) return 'mist';
  /** A short rain, and the rainbow after it. */
  if (season === (isWarm ? 'winter' : 'spring')) {
    if (daypart === 'noon') return 'rain';
    if (daypart === 'sunset') return 'rainbow';
  }
  return 'clear';
}

export function growthOf(view: GameView): number {
  return stageOf(view, FULL_GROWTH + 1);
}

/** Gives a place the colours of the season and the light of the moment (see styles.css). */
@Directive({
  selector: '[appAtmosphere]',
  host: {
    '[attr.data-season]': 'season()',
    '[attr.data-climate]': 'climate()',
    '[attr.data-light]': 'light()',
  },
})
export class Atmosphere {
  readonly game = input.required<GameView>();

  protected readonly season = computed(() => seasonOf(this.game()));
  protected readonly climate = computed(() => climateOf(this.game()));
  protected readonly light = computed(() => lightOf(this.game()));
}
