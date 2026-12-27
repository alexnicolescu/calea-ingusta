import { DEFAULT_DIFFICULTY, DIFFICULTIES } from '../content/difficulties';
import { Difficulty } from '../model/game-state';
import { QuestionCategory } from '../model/question';
import { alwaysRolling, newGame, SAMPLE_BANK } from '../testing/game-fixtures';
import { GameContext } from './game-context';
import { GameEngine } from './game-engine';
import { askQuestion } from './quiz';

const CATEGORIES: QuestionCategory[] = [
  'bible',
  'creation',
  'song',
  'history',
  'meeting',
  'preaching',
];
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
