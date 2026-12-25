import { Question } from '../model/question';
import { activePlayer, newGame, play, seededRandom } from '../testing/game-fixtures';
import { isCorrect, solutionOf } from './answer-checker';
import { GameEngine } from './game-engine';
import { QuestionBank } from './question-bank';
import { viewOf, withHint } from './question-view';

const base = { category: 'bible' as const, level: 'easy' as const, learn: '', sources: [] };
const WHO: Question = {
  ...base,
  id: 'who',
  prompt: 'Cine sunt?',
  format: 'whoAmI',
  clues: ['Aveam oi.', 'Cântam la harpă.', 'Am fost rege.', 'L-am învins pe Goliat.'],
  accepted: ['David'],
};
const TEXT: Question = {
  ...base,
  id: 'text',
  prompt: 'Unde a fost trimis Ilie?',
  format: 'text',
  accepted: ['Sarepta'],
};

describe('"Who am I?"', () => {
  const engine = new GameEngine(new QuestionBank([WHO]), seededRandom(1));
  const start = () => {
    const game = newGame(engine);
    game.queue = [{ kind: 'endAction' }];
    game.step = {
      kind: 'question',
      questionId: 'who',
      view: viewOf(WHO, seededRandom(1)),
      reward: { points: 3 },
      seconds: 60,
    };
    activePlayer(game).points = 1;
    return game;
  };

  it.each([
    [0, 3],
    [1, 2],
    [2, 1],
    [3, 1],
    [9, 1],
  ])('gives fewer points after %i more clues', (clues, points) => {
    let game = start();
    for (let asked = 0; asked < clues; asked++) game = play(engine, game, { type: 'nextClue' });
    const after = play(engine, game, { type: 'answer', answer: 'david' });
    expect(activePlayer(after).points).toBe(1 + points);
  });

  it('shows no more than what was asked for', () => {
    expect(JSON.stringify(viewOf(WHO, seededRandom(1)))).not.toContain('harpă');
  });
});

describe('a written answer', () => {
  const views = Array.from({ length: 20 }, (_, seed) => viewOf(TEXT, seededRandom(seed)));

  it('is sometimes put together from its own letters', () => {
    expect(new Set(views.map(({ format }) => format))).toEqual(new Set(['text', 'letters']));
    const { options } = views.find(({ format }) => format === 'letters')!;
    expect([...options].sort().join('')).toBe('AAEPRST');
    expect(isCorrect(TEXT, 'SAREPTA')).toBe(true);
  });
});

describe('a statement', () => {
  const statement: Question = { ...base, id: 's', prompt: '…', format: 'trueFalse', isTrue: false };

  it('is right or wrong', () => {
    expect(solutionOf(statement)).toBe('Fals');
    expect(isCorrect(statement, 'Adevărat')).toBe(false);
  });
});

describe('a place on the map', () => {
  const place: Question = {
    ...base,
    id: 'm',
    prompt: 'Unde s-a născut Isus?',
    format: 'map',
    map: 'israel',
    answer: 'Betleem',
  };

  it('stays among the two that the study card leaves', () => {
    const view = withHint(viewOf(place, seededRandom(2)), place, seededRandom(2));
    expect(view.options).toHaveLength(2);
    expect(view.options).toContain('Betleem');
  });
});
