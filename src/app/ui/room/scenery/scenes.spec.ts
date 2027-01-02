import { LANDSCAPES } from '../../../domain/model/landscape';
import { GameEngine } from '../../../domain/engine/game-engine';
import { publicViewOf } from '../../../domain/engine/projector';
import { newGame, SAMPLE_BANK, seededRandom } from '../../../domain/testing/game-fixtures';
import { BUILDINGS_AFAR } from './building-afar';
import { DecorType } from './decor';
import { landscapeOf, SCENES } from './scenes';

const HOMES: DecorType[] = [
  'house',
  'cottage',
  'cabin',
  'chalet',
  'beachHouse',
  'townhouse',
  'clayHouse',
  'hut',
  'stiltHouse',
  ...BUILDINGS_AFAR.filter((building) => building !== 'metro'),
];

describe('the scenes', () => {
  it.each(LANDSCAPES)('have homes everywhere around the road in the %s', (landscape) => {
    const { decor, horizon, foreground } = SCENES[landscape];
    for (const types of [
      decor,
      horizon.map(({ type }) => type),
      foreground.map(({ type }) => type),
    ]) {
      expect(types.some((type) => HOMES.includes(type))).toBe(true);
    }
  });

  it('take a new game to any of the countries', () => {
    const engine = new GameEngine(SAMPLE_BANK, seededRandom(1));
    const seen = new Set(Array.from({ length: 240 }, () => newGame(engine).landscape));
    expect(seen.size).toBe(LANDSCAPES.length);
  });

  it('keep a game that began before them in the village', () => {
    const view = publicViewOf(newGame(new GameEngine(SAMPLE_BANK, seededRandom(1))));
    expect(landscapeOf(JSON.parse(JSON.stringify({ ...view, landscape: undefined })))).toBe(
      'village',
    );
  });
});
