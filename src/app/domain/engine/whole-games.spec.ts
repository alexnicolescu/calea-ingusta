import { loadQuestions } from '../content/questions/load-questions';
import { MAX_PLAYERS } from '../content/game-lengths';
import { Command } from '../model/command';
import { GameState } from '../model/game-state';
import { Answer, Question, QuestionView } from '../model/question';
import { newGame, seededRandom } from '../testing/game-fixtures';
import { isCorrect, rightAnswer } from './answer-checker';
import { GameEngine } from './game-engine';
import { privateViewOf, publicViewOf } from './projector';
import { QuestionBank } from './question-bank';
import { pick, Random } from './random';
import { StepKind } from '../model/step';

/** Plays anything that is allowed, right or wrong. */
function randomCommand(state: GameState, playerId: string, random: Random): Command {
  const { step } = state;
  const player = state.players.find(({ id }) => id === playerId)!;
  const others = state.players.filter(({ id }) => id !== playerId);
  const card = pick(random, ['elders', 'prayer', 'study', 'friend'] as const);
  if (player.cards.length > state.setup.values.maxCards) {
    return { type: 'discard', card: pick(random, player.cards) };
  }
  switch (step.kind) {
    case 'roll':
      return player.graveSin && player.cards.includes('elders')
        ? { type: 'useCard', card: 'elders' }
        : { type: 'roll' };
    case 'question':
    case 'groupQuestion':
      return { type: 'answer', answer: anyAnswer(step.view, random) };
    case 'trial':
      if (!step.failedAttempt) return { type: 'roll' };
      return random.next() < 0.5 ? { type: 'useCard', card: 'prayer' } : { type: 'continue' };
    case 'choice':
      return { type: 'choose', option: Math.floor(random.next() * step.options.length) };
    case 'pickPlayer':
      return { type: 'pickPlayer', playerId: pick(random, others).id };
    case 'notice':
      return { type: 'continue' };
    case 'trade':
      return { type: 'respondTrade', card: random.next() < 0.5 ? null : card };
    case 'endAction':
      return pick<Command>(random, [
        { type: 'care' },
        { type: 'encourage', playerId: pick(random, others).id },
        { type: 'gift', playerId: pick(random, others).id, card },
        { type: 'offerTrade', playerId: pick(random, others).id, card },
      ]);
  }
}

function anyAnswer(view: QuestionView, random: Random): Answer {
  if (view.format === 'choice') return pick(random, view.options);
  return view.format === 'text' ? 'Moise' : view.options;
}

function expectValid(state: GameState): void {
  const { maxPoints } = state.setup.values;
  for (const player of state.players) {
    expect(player.points).toBeGreaterThanOrEqual(0);
    expect(player.points).toBeLessThanOrEqual(maxPoints);
    if (player.graveSin) expect(player.points).toBe(0);
    expect(player.cards.filter((card) => card === 'friend').length).toBeLessThanOrEqual(1);
    expect(state.board[player.position]).toBeDefined();
  }
}

describe('whole games with the real questions', () => {
  let bank: QuestionBank;
  let questions: Question[];

  beforeAll(async () => {
    questions = await loadQuestions();
    bank = new QuestionBank(questions);
  });

  it('has 125 questions for every category and level', () => {
    expect(questions).toHaveLength(1000);
    expect(new Set(questions.map(({ id }) => id)).size).toBe(1000);
    for (const category of ['bible', 'history'] as const) {
      for (const level of ['easy', 'medium', 'hard'] as const) {
        expect(bank.find({ category, level })).toHaveLength(125);
      }
    }
    expect(bank.find({ category: 'meeting', level: 'easy' })).toHaveLength(125);
    expect(bank.find({ category: 'preaching', level: 'easy' })).toHaveLength(125);
  });

  it('accepts the right answer of every question', () => {
    for (const question of questions) {
      const answer =
        question.format === 'order'
          ? question.items
          : question.format === 'match'
            ? question.pairs.map(([, right]) => right)
            : rightAnswer(question);
      expect(isCorrect(question, answer), question.id).toBe(true);
    }
  });

  it('always reaches the end and keeps every rule, with 2 to 12 players', () => {
    const seen = new Set<StepKind>();
    for (let seed = 1; seed <= 24; seed++) {
      const random = seededRandom(seed);
      const engine = new GameEngine(bank, random);
      let state = newGame(engine, 2 + (seed % (MAX_PLAYERS - 1)));
      let commands = 0;
      while (state.phase === 'playing') {
        expect(++commands).toBeLessThan(20_000);
        seen.add(state.step.kind);
        const { id } = pick(random, state.players);
        state =
          random.next() < 0.02
            ? engine.timeOut(state)
            : engine.execute(state, {
                playerId: id,
                stepId: state.stepId,
                command: randomCommand(state, id, random),
              });
        expectValid(state);
      }
      expect(state.round).toBe(state.totalRounds);
      expect(publicViewOf(state).outcomes).toHaveLength(state.players.length);
      expect(privateViewOf(state, 'p1', bank).step).toBeNull();
    }
    expect(seen.size).toBe(9);
  }, 60_000);
});
