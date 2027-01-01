import { DAILY_TEXTS } from '../content/daily-texts';
import { loadQuestions } from '../content/questions/load-questions';
import { GameState } from '../model/game-state';
import { activePlayer, newGame, SAMPLE_BANK, seededRandom } from '../testing/game-fixtures';
import { BotPlayer } from './bot-player';
import { GameEngine } from './game-engine';
import { QuestionBank } from './question-bank';

describe('BotPlayer', () => {
  const random = seededRandom(1);
  const engine = new GameEngine(SAMPLE_BANK, random);
  const bots = new BotPlayer(SAMPLE_BANK, random);

  it('waits while somebody else is on turn', () => {
    const state = newGame(engine);
    const other = state.players.find(({ id }) => id !== activePlayer(state).id)!;
    expect(bots.decide(state, other.id)).toBeNull();
  });

  it('asks the elders for help after a grave sin', () => {
    const state = newGame(engine);
    Object.assign(activePlayer(state), { graveSin: true, points: 0, cards: ['elders'] });
    expect(bots.decide(state, activePlayer(state).id)).toEqual({ type: 'useCard', card: 'elders' });
  });

  it('asks the elders for help when too weak to endure', () => {
    const state = newGame(engine);
    const bot = activePlayer(state);
    bot.points = 4;
    expect(bots.decide(state, bot.id)).toEqual({ type: 'useCard', card: 'elders' });
    bot.points = 5;
    expect(bots.decide(state, bot.id)).toEqual({ type: 'roll' });
  });

  it('gives up a card it has twice when it has too many', () => {
    const state = newGame(engine);
    activePlayer(state).cards = ['elders', 'prayer', 'study', 'prayer'];
    expect(bots.decide(state, activePlayer(state).id)).toEqual({ type: 'discard', card: 'prayer' });
  });

  it('answers a question for everybody only once', () => {
    const state = newGame(engine);
    const { id } = state.players[0];
    const question = { questionId: 'bible-choice', view: {} as never, seconds: 20 };
    state.step = { kind: 'groupQuestion', ...question, answers: {} };
    expect(bots.decide(state, id)?.type).toBe('answer');
    state.step = { kind: 'groupQuestion', ...question, answers: { [id]: '' } };
    expect(bots.decide(state, id)).toBeNull();
  });

  it('plays whole games by the rules, without ever running out of time', async () => {
    const bank = new QuestionBank(await loadQuestions(), DAILY_TEXTS);
    for (let seed = 1; seed <= 12; seed++) {
      const random = seededRandom(seed);
      const state = playWithBotsOnly(new GameEngine(bank, random), new BotPlayer(bank, random));
      expect(state.round).toBe(state.totalRounds);
      expect(state.players.every(({ pointsRevealed }) => pointsRevealed)).toBe(true);
    }
  }, 60_000);
});

function playWithBotsOnly(engine: GameEngine, bots: BotPlayer): GameState {
  let state = newGame(engine, 4);
  for (;;) {
    const before = state;
    for (const { id: playerId } of state.players) {
      const command = bots.decide(state, playerId);
      if (command) state = engine.execute(state, { playerId, stepId: state.stepId, command });
    }
    if (state === before) {
      expect(state.phase).toBe('finished');
      return state;
    }
    expect(state).not.toEqual(before);
  }
}
