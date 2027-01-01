import { DAILY_TEXTS } from '../content/daily-texts';
import { loadQuestions } from '../content/questions/load-questions';
import { MAX_PLAYERS } from '../content/game-lengths';
import { QUIET_ROUND } from '../content/round-events';
import { Command } from '../model/command';
import { GameState } from '../model/game-state';
import { Answer, Question, QuestionView, QuestionCategory } from '../model/question';
import { newGame, seededRandom } from '../testing/game-fixtures';
import { isCorrect, solutionOf } from './answer-checker';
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
    return pick<Command>(random, [
      { type: 'discard', card: pick(random, player.cards) },
      { type: 'useCard', card: 'elders' },
      { type: 'gather', card: 'hospitality', playerIds: [pick(random, others).id] },
    ]);
  }
  switch (step.kind) {
    case 'roll':
      return (player.graveSin || random.next() < 0.3) && player.cards.includes('elders')
        ? { type: 'useCard', card: 'elders' }
        : { type: 'roll' };
    case 'question':
      if (random.next() < 0.3) return { type: 'nextClue' };
      return { type: 'answer', answer: anyAnswer(step.view, random) };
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
        { type: 'teachBible' },
        { type: 'makePeace' },
        { type: 'encourage', playerId: pick(random, others).id },
        { type: 'gather', card: 'broadcasting', playerIds: others.map(({ id }) => id) },
        { type: 'gift', playerId: pick(random, others).id, card },
        { type: 'offerTrade', playerId: pick(random, others).id, card },
      ]);
  }
}

function anyAnswer(view: QuestionView, random: Random): Answer {
  if (view.format === 'order' || view.format === 'match') return view.options;
  return view.options.length > 0 ? pick(random, view.options) : 'Moise';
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
    bank = new QuestionBank(questions, DAILY_TEXTS);
  });

  it('has enough questions for every category and level', () => {
    expect(new Set(questions.map(({ id }) => id)).size).toBe(questions.length);
    const enough = {
      bible: 125,
      creation: 40,
      song: 40,
      history: 125,
      meeting: 125,
      preaching: 125,
    };
    for (const category of Object.keys(enough) as QuestionCategory[]) {
      for (const level of ['easy', 'medium', 'hard'] as const) {
        expect(bank.find({ category, level }).length).toBeGreaterThanOrEqual(enough[category]);
      }
    }
  });

  it('accepts the right answer of every question', () => {
    for (const question of questions) {
      expect(isCorrect(question, solutionOf(question)), question.id).toBe(true);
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
        const { round, roundEventId } = state;
        state =
          random.next() < 0.02
            ? engine.timeOut(state)
            : engine.execute(state, {
                playerId: id,
                stepId: state.stepId,
                command: randomCommand(state, id, random),
              });
        expectValid(state);
        if (state.round > round && roundEventId !== QUIET_ROUND) {
          expect(state.roundEventId).not.toBe(roundEventId);
        }
      }
      expect(state.round).toBe(state.totalRounds);
      expect(publicViewOf(state).outcomes).toHaveLength(state.players.length);
      expect(privateViewOf(state, 'p1', bank).step).toBeNull();
    }
    expect(seen.size).toBe(9);
  }, 60_000);
});
