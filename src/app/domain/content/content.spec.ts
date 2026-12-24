import { GenderedText, textFor } from '../model/pawn';
import { DIFFICULTIES } from './difficulties';
import { LIFE_EVENTS } from './life-events';
import { QUIET_ROUND, ROUND_EVENTS } from './round-events';
import { BOARD_MIX, BOARD_SIZES } from './squares';
import { TRIAL_SITUATIONS } from './trial-situations';

function hasTexts(text: GenderedText): boolean {
  return textFor(text, 'brother').trim() !== '' && textFor(text, 'sister').trim() !== '';
}

describe('the content of the game', () => {
  it.each([
    ['round events', ROUND_EVENTS],
    ['life events', LIFE_EVENTS],
  ])('has %s with their own id and a chance to come', (_, events) => {
    expect(new Set(events.map(({ id }) => id)).size).toBe(events.length);
    expect(events.every(({ weight }) => weight > 0)).toBe(true);
  });

  it('keeps about every second round quiet', () => {
    const total = ROUND_EVENTS.reduce((sum, { weight }) => sum + weight, 0);
    const quiet = ROUND_EVENTS.find(({ id }) => id === QUIET_ROUND)!;
    expect(quiet.weight / total).toBeCloseTo(0.5, 1);
  });

  it('has life events that do something or offer a choice', () => {
    for (const { id, text, effects, options } of LIFE_EVENTS) {
      expect(hasTexts(text), id).toBe(true);
      expect((effects?.length ?? 0) + (options?.length ?? 0), id).toBeGreaterThan(0);
    }
  });

  it('lets a player without cards get out of every choice', () => {
    for (const { id, options } of LIFE_EVENTS) {
      if (options) expect(options.at(-1)?.requiredCard, id).toBeUndefined();
    }
  });

  it('has a text for brothers and sisters in every trial', () => {
    expect(Object.values(TRIAL_SITUATIONS).flat().every(hasTexts)).toBe(true);
  });

  it.each(BOARD_SIZES)('fills a board of %i squares exactly', (size) => {
    expect(Object.values(BOARD_MIX[size]).reduce((sum, count) => sum + count)).toBe(size);
  });

  it('asks harder questions as the difficulty grows', () => {
    const weight = { easy: 1, medium: 2, hard: 3 };
    const [easy, medium, hard] = (['easy', 'medium', 'hard'] as const).map((difficulty) => {
      const { levels } = DIFFICULTIES[difficulty];
      return levels.reduce((sum, level) => sum + weight[level], 0) / levels.length;
    });
    expect(easy).toBeLessThan(medium);
    expect(medium).toBeLessThan(hard);
  });
});
