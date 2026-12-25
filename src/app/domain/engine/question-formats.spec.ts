import { Question } from '../model/question';
import { activePlayer, newGame, play, seededRandom } from '../testing/game-fixtures';
import { isCorrect, shareOf, solutionOf } from './answer-checker';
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

describe('an answer that may be partly right', () => {
  const THREE: Question = {
    ...base,
    id: 'three',
    prompt: 'Numește trei regi.',
    format: 'nameThree',
    accepted: [['Ioram'], ['Iotam'], ['Ozia', 'Azaria'], ['Iosia']],
  };
  const NUMBER: Question = {
    ...base,
    id: 'number',
    prompt: 'Câți ani a trăit Metusala?',
    format: 'estimate',
    answer: 969,
    range: { min: 0, max: 1000 },
  };

  it.each([
    [['ioram', 'iotam', 'Azaria'], 1],
    [['Ozia', 'azaria', 'Iosia'], 2 / 3],
    [['Moise', 'Iosya'], 1 / 3],
    [['Moise'], 0],
    ['', 0],
  ])('counts each thing once: %j', (answer, share) =>
    expect(shareOf(THREE, answer)).toBeCloseTo(share),
  );

  it.each([
    ['969', 1],
    ['950', 2 / 3],
    ['900', 1 / 3],
    ['800', 0],
    ['', 0],
  ])('is worth less the further it is: %s', (answer, share) =>
    expect(shareOf(NUMBER, answer)).toBeCloseTo(share),
  );

  it('leaves the answer on the line that the study card makes shorter', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const { range } = withHint(viewOf(NUMBER, seededRandom(1)), NUMBER, seededRandom(seed));
      expect(range!.max - range!.min).toBe(500);
      expect(range!.min).toBeLessThanOrEqual(969);
      expect(range!.max).toBeGreaterThanOrEqual(969);
      expect(range!.max).toBeLessThanOrEqual(1000);
    }
  });

  it('gives a part of the points, and the rest if the host accepts the answer', () => {
    const engine = new GameEngine(new QuestionBank([THREE]), seededRandom(1));
    const game = newGame(engine);
    game.queue = [{ kind: 'endAction' }];
    game.step = {
      kind: 'question',
      questionId: 'three',
      view: viewOf(THREE, seededRandom(1)),
      reward: { points: 3 },
      seconds: 60,
    };
    activePlayer(game).points = 1;
    const after = play(engine, game, { type: 'answer', answer: ['Ioram', 'Iosia', 'Iehu'] });
    expect(activePlayer(after).points).toBe(3);
    expect(after.dispute?.answer).toBe('Ioram, Iosia, Iehu');
    const accepted = play(engine, after, { type: 'acceptAnswer' }, after.hostId);
    expect(activePlayer(accepted).points).toBe(4);
  });
});

describe('a verse', () => {
  const verse: Question = {
    ...base,
    id: 'v',
    prompt: '…',
    format: 'verse',
    text: 'Iehova însuși va lupta, voi nu.',
  };

  it('is put together from its own words, without the marks', () => {
    const { options } = viewOf(verse, seededRandom(1));
    expect([...options].sort()).toEqual(['Iehova', 'lupta', 'nu', 'va', 'voi', 'însuși']);
    expect(isCorrect(verse, ['Iehova', 'însuși', 'va', 'lupta', 'voi', 'nu'])).toBe(true);
    expect(isCorrect(verse, options)).toBe(false);
  });
});
