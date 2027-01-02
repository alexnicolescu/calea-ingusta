import { GameEngine } from '../../../domain/engine/game-engine';
import { publicViewOf } from '../../../domain/engine/projector';
import { GameView } from '../../../domain/model/views';
import { newGame, SAMPLE_BANK, seededRandom } from '../../../domain/testing/game-fixtures';
import { daypartOf, FULL_GROWTH, growthOf, lightOf, seasonOf, weatherOf } from './atmosphere';

/** The longest short game. */
const ROUNDS = Array.from({ length: 14 }, (_, index) => index + 1);

function viewAt(round: number, changes: Partial<GameView> = {}): GameView {
  const view = publicViewOf(newGame(new GameEngine(SAMPLE_BANK, seededRandom(1))));
  return { ...view, round, firstSeason: 'spring', landscape: 'village', ...changes };
}

describe('the atmosphere', () => {
  it('goes from morning to night in the first season, then a new day begins', () => {
    const days = [1, 2, 3, 4, 5].map((round) => daypartOf(viewAt(round)));
    expect(days).toEqual(['morning', 'noon', 'sunset', 'night', 'morning']);
    expect(seasonOf(viewAt(4))).toBe('spring');
    expect(seasonOf(viewAt(5))).toBe('summer');
  });

  it('never snows in the warm countries', () => {
    const weather = (landscape: GameView['landscape']) =>
      ROUNDS.map((round) => weatherOf(viewAt(round, { landscape })));
    expect(weather('village')).toContain('snow');
    for (const landscape of [
      'desert',
      'savanna',
      'terraces',
      'island',
      'jungle',
      'outback',
      'vineyards',
      'lagoon',
    ] as const) {
      expect(weather(landscape)).not.toContain('snow');
    }
  });

  it('shows the rainbow right after the rain', () => {
    expect(weatherOf(viewAt(2))).toBe('rain');
    expect(weatherOf(viewAt(3))).toBe('rainbow');
  });

  it('gives the Memorial its evening, whatever the hour', () => {
    for (const round of ROUNDS) {
      expect(lightOf(viewAt(round, { roundEventId: 'memorial' }))).toBe('night');
    }
  });

  it('brings more life to the road, never less', () => {
    const growth = ROUNDS.map((round) => growthOf(viewAt(round)));
    expect(growth).toEqual([...growth].sort((one, other) => one - other));
    expect(growth[0]).toBe(0);
    expect(growth.at(-1)).toBe(FULL_GROWTH);
  });
});

describe('seasonOf', () => {
  const game = publicViewOf(newGame(new GameEngine(SAMPLE_BANK, seededRandom(1))));

  it.each([
    [1, 'autumn'],
    [5, 'winter'],
    [8, 'spring'],
    [12, 'summer'],
    [14, 'summer'],
  ])('makes round %i of a short game that began in autumn a %s one', (round, season) => {
    expect(seasonOf({ ...game, firstSeason: 'autumn', round })).toBe(season);
  });

  it('begins with any of the seasons', () => {
    const engine = new GameEngine(SAMPLE_BANK, seededRandom(1));
    const first = new Set(Array.from({ length: 40 }, () => newGame(engine).firstSeason));
    expect(first.size).toBe(4);
  });
});
