import { GameEngine } from '../../../domain/engine/game-engine';
import { publicViewOf } from '../../../domain/engine/projector';
import { newGame, SAMPLE_BANK, seededRandom } from '../../../domain/testing/game-fixtures';
import { seasonOf } from './season';

describe('seasonOf', () => {
  const game = publicViewOf(newGame(new GameEngine(SAMPLE_BANK, seededRandom(1))));

  it.each([
    [1, 'spring'],
    [4, 'summer'],
    [7, 'autumn'],
    [10, 'winter'],
    [12, 'winter'],
  ])('makes round %i of a short game a %s one', (round, season) => {
    expect(seasonOf({ ...game, round })).toBe(season);
  });
});
