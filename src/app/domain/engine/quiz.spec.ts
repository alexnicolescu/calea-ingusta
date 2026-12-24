import { DEFAULT_DIFFICULTY, DIFFICULTIES } from '../content/difficulties';
import { Difficulty } from '../model/game-state';
import { alwaysRolling, newGame, SAMPLE_BANK } from '../testing/game-fixtures';
import { GameContext } from './game-context';
import { GameEngine } from './game-engine';
import { askQuestion } from './quiz';

const PLACES = [1, 2, 3, 4, 5, 6];

function askedLevel(difficulty: Difficulty, place: number, category: 'bible' | 'meeting') {
  const random = alwaysRolling(place);
  const state = newGame(new GameEngine(SAMPLE_BANK, random), 3, difficulty);
  const game = new GameContext(state, random, SAMPLE_BANK);
  askQuestion(game, state.players[0], category);
  const [step] = game.state.queue;
  return step.kind === 'question' ? SAMPLE_BANK.get(step.questionId).level : null;
}

describe('the difficulty of a game', () => {
  it('is medium unless the host changes it', () => {
    expect(DEFAULT_DIFFICULTY).toBe('medium');
  });

  it.each(['easy', 'medium', 'hard'] as const)('%s decides the levels of the questions', (name) => {
    const asked = PLACES.map((place) => askedLevel(name, place, 'bible'));
    expect(asked).toEqual(DIFFICULTIES[name].levels);
  });

  it('leaves the short questions about meetings as they are', () => {
    expect(askedLevel('hard', 6, 'meeting')).toBe('easy');
  });
});
