import { DEFAULT_DIFFICULTY, DIFFICULTIES } from '../content/difficulties';
import { Difficulty } from '../model/game-state';
import { QuestionCategory, QuestionLevel } from '../model/question';
import { alwaysRolling, newGame, SAMPLE_BANK, SAMPLE_QUESTIONS } from '../testing/game-fixtures';
import { GameContext } from './game-context';
import { GameEngine } from './game-engine';
import { QuestionBank } from './question-bank';
import { askQuestion } from './quiz';

const CATEGORIES: QuestionCategory[] = [
  'bible',
  'creation',
  'song',
  'history',
  'meeting',
  'preaching',
];
const LEVELS: QuestionLevel[] = ['easy', 'medium', 'hard'];
const PLACES = [1, 2, 3, 4, 5, 6];

/** The longest short game of three players has 14 rounds. */
const FIRST_ROUND_OF_STAGES = [1, 6, 11];

function askedLevel(
  difficulty: Difficulty,
  round: number,
  place: number,
  category: QuestionCategory,
) {
  const random = alwaysRolling(place);
  const state = newGame(new GameEngine(SAMPLE_BANK, random), 3, difficulty);
  state.round = round;
  const game = new GameContext(state, random, SAMPLE_BANK);
  askQuestion(game, state.players[0], category);
  const [step] = game.state.queue;
  return step.kind === 'question' ? SAMPLE_BANK.get(step.questionId).level : null;
}

describe('the difficulty of a game', () => {
  it('is medium unless the host changes it', () => {
    expect(DEFAULT_DIFFICULTY).toBe('medium');
  });

  describe.each(['easy', 'medium', 'hard'] as const)('%s', (name) => {
    it.each(CATEGORIES)('decides the levels of the questions about %s', (category) => {
      const asked = FIRST_ROUND_OF_STAGES.map((round) =>
        PLACES.map((place) => askedLevel(name, round, place, category)),
      );
      expect(asked).toEqual(DIFFICULTIES[name].stages);
    });
  });
});

describe('the choice of a question', () => {
  const [sample] = SAMPLE_QUESTIONS;
  const names = ['first', 'second', 'third'];
  /** The same names in each level, because the level is left to chance. */
  const idsOf = (name: string) => LEVELS.map((level) => `${level} ${name}`);
  const bank = new QuestionBank(
    LEVELS.flatMap((level) => names.map((name) => ({ ...sample, level, id: `${level} ${name}` }))),
  );

  function askedName(before: string[], now: string[], place: number) {
    const random = alwaysRolling(place);
    const state = newGame(new GameEngine(bank, random));
    state.askedBeforeIds = before.flatMap(idsOf);
    state.usedQuestionIds = now.flatMap(idsOf);
    askQuestion(new GameContext(state, random, bank), state.players[0], sample.category);
    const [step] = state.queue;
    return step.kind === 'question' ? step.questionId.split(' ')[1] : null;
  }

  it.each([
    ['one that was never asked', ['first'], ['second'], ['third']],
    [
      'one from an earlier game, when none is new',
      ['first', 'second'],
      ['third'],
      ['first', 'second'],
    ],
    ['any, when all came up in this game', [], names, names],
  ])('prefers %s', (_, before, now, expected) => {
    const asked = PLACES.map((place) => askedName(before, now, place));
    expect(new Set(asked)).toEqual(new Set(expected));
  });

  it('is a practical one somewhat more often than by chance', () => {
    const practicalIds = idsOf('third');
    const bankWithPractical = new QuestionBank(
      LEVELS.flatMap((level) => bank.find({ category: sample.category, level })).map(
        (question) => ({ ...question, isPractical: practicalIds.includes(question.id) }),
      ),
    );
    const isPracticalAt = (chance: number) => {
      const random = { next: () => chance };
      const state = newGame(new GameEngine(bankWithPractical, random));
      askQuestion(
        new GameContext(state, random, bankWithPractical),
        state.players[0],
        sample.category,
      );
      const [step] = state.queue;
      return step.kind === 'question' && practicalIds.includes(step.questionId);
    };
    // By chance alone, the third would be picked only at 0.9.
    expect([0, 0.2, 0.3, 0.5, 0.9].map(isPracticalAt)).toEqual([true, true, false, false, true]);
  });
});
