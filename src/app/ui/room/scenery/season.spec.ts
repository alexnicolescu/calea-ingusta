import { GameEngine } from '../../../domain/engine/game-engine';
import { publicViewOf } from '../../../domain/engine/projector';
import { newGame, SAMPLE_BANK, seededRandom } from '../../../domain/testing/game-fixtures';
import { seasonOf } from './season';

describe('seasonOf', () => {
  const game = publicViewOf(newGame(new GameEngine(SAMPLE_BANK, seededRandom(1))));

  it.each([
    [1, 'autumn'],
    [6, 'winter'],
    [10, 'spring'],
    [14, 'summer'],
    [17, 'summer'],
  ])('makes round %i of a short game that began in autumn a %s one', (round, season) => {
    expect(seasonOf({ ...game, firstSeason: 'autumn', round })).toBe(season);
  });

  it('begins with any of the seasons', () => {
    const engine = new GameEngine(SAMPLE_BANK, seededRandom(1));
    const first = new Set(Array.from({ length: 40 }, () => newGame(engine).firstSeason));
    expect(first.size).toBe(4);
  });
});
