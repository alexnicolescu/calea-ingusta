import { DAILY_TEXTS, questionAbout } from '../content/daily-texts';
import { GameState } from '../model/game-state';
import { newGame, play, SAMPLE_QUESTIONS, seededRandom } from '../testing/game-fixtures';
import { GameEngine } from './game-engine';
import { QuestionBank } from './question-bank';

describe('the daily text', () => {
  const [text] = DAILY_TEXTS;
  const question = questionAbout(text);
  const engine = new GameEngine(new QuestionBank(SAMPLE_QUESTIONS, [text]), seededRandom(3));

  /** The state in which the given round has just started. */
  function startOf(round: number, values: Partial<GameState> = {}): GameState {
    const state = newGame(engine);
    return play(
      engine,
      {
        ...state,
        ...values,
        round: round - 1,
        activeIndex: 2,
        step: { kind: 'endAction' },
        queue: [],
      },
      { type: 'care' },
    );
  }

  it('is shown to everybody, to be remembered', () => {
    const state = startOf(2);
    expect(state.step.kind).toBe('roll');
    expect(state.dailyTextId).toBe(question.id);
    for (const { inbox } of state.players) {
      expect(inbox.at(-1)?.lesson?.answer).toBe(`„${text.text}”`);
    }
  });

  it('is asked about later, before the first turn of a round', () => {
    const asked = startOf(4, { dailyTextId: question.id });
    expect(asked.step).toMatchObject({ kind: 'groupQuestion', questionId: question.id });
    const [first, second, third] = asked.players;
    let state = play(engine, asked, { type: 'answer', answer: text.missing }, first.id);
    state = play(engine, state, { type: 'answer', answer: text.missing }, second.id);
    state = play(engine, state, { type: 'answer', answer: text.wrong[0] }, third.id);
    expect(state.players.map(({ points }) => points)).toEqual(
      asked.players.map(({ points }) => points),
    );
    expect(state.players.map(({ keepsDailyText }) => !!keepsDailyText)).toEqual([
      true,
      true,
      false,
    ]);
    expect(state.step.kind).toBe('roll');
    expect(state.activeIndex).toBe(0);
    expect(state.dailyTextId).toBeUndefined();
    expect(state.retries).toEqual([]);
  });

  it('does not come up in other rounds, nor when there was none', () => {
    expect(startOf(3, { dailyTextId: question.id }).step.kind).toBe('roll');
    expect(startOf(4).step.kind).toBe('roll');
  });
});

describe('the list of daily texts', () => {
  it.each(DAILY_TEXTS.map((text) => [text.reference, text] as const))(
    '%s has one gap and three other ways to fill it',
    (_, { text, missing, wrong, url }) => {
      expect(text.split(missing)).toHaveLength(2);
      expect(new Set([missing, ...wrong]).size).toBe(4);
      expect(url).toMatch(/^https:\/\/wol\.jw\.org\//);
    },
  );

  it('has no verse twice', () => {
    expect(new Set(DAILY_TEXTS.map(({ reference }) => reference)).size).toBe(DAILY_TEXTS.length);
  });
});
