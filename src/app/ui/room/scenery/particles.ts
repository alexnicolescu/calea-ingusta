import { Season } from '../../../domain/model/season';
import { Climate, Light, Weather } from './atmosphere';

export type Particle = 'rain' | 'petal' | 'fallen' | 'blown' | 'flake' | 'butterfly' | 'firefly';

interface Moment {
  season: Season;
  climate: Climate;
  light: Light;
  weather: Weather;
}

/** @returns what is in the air */
export function particleOf({ season, climate, light, weather }: Moment): Particle | null {
  if (weather === 'rain') return 'rain';
  if (season === 'summer') return light === 'night' ? 'firefly' : 'butterfly';
  if (weather === 'snow') return 'flake';
  if (weather === 'wind') return 'blown';
  if (season === 'spring') return 'petal';
  return season === 'autumn' && climate === 'mild' ? 'fallen' : null;
}
