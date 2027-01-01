import { BIBLE_STUDENTS, bibleStudent } from '../content/bible-students';
import { CardType } from '../model/card';
import { Command } from '../model/command';
import { Player } from '../model/player';
import { GameState } from '../model/game-state';
import { StepKind, StepOf } from '../model/step';
import {
  activePlayer,
  alwaysRolling,
  newGame,
  play,
  SAMPLE_BANK,
  seededRandom,
} from '../testing/game-fixtures';
import { GameEngine } from './game-engine';
import { privateViewOf, publicViewOf } from './projector';

const engine = new GameEngine(SAMPLE_BANK, seededRandom(7));

const question: StepOf<'question'> = {
  kind: 'question',
  questionId: 'bible-choice',
  view: {
    category: 'bible',
    level: 'easy',
    format: 'choice',
    prompt: '',
    options: ['Noe', 'Moise', 'David', 'Pavel'],
    left: [],
  },
  reward: { points: 1 },
  seconds: 20,
};

/** A game that waits on the given step, as if the round event changed nothing. */
function gameAt<K extends StepKind>(step: StepOf<K>, engineInUse = engine): GameState {
  const state = newGame(engineInUse);
  for (const player of state.players) {
    player.points = state.setup.values.startPoints;
    player.cards = ['elders'];
  }
  return { ...state, roundEventId: 'quiet', step, queue: [{ kind: 'endAction' }] };
}

function trial(level: 'minor' | 'grave', threshold: number): StepOf<'trial'> {
  return { kind: 'trial', level, threshold, text: '' };
}

describe('a new game', () => {
  it('starts with a full board, a hidden end and one card of the elders', () => {
    const state = newGame(engine);
    expect(state.board).toHaveLength(40);
    expect(state.board.filter((type) => type === 'trial')).toHaveLength(5);
    expect(state.totalRounds).toBeGreaterThanOrEqual(10);
    expect(state.totalRounds).toBeLessThanOrEqual(14);
    expect(state.players.every((player) => player.cards.includes('elders'))).toBe(true);
  });

  it('starts with everybody on the same square', () => {
    const { board, players } = newGame(engine);
    expect(players.map(({ position }) => board[position])).toEqual(players.map(() => 'start'));
  });

  it('walks only forward, and goes on past the start', () => {
    const before = gameAt({ kind: 'roll' });
    const size = before.board.length;
    activePlayer(before).position = size - 1;
    const { path, die } = play(engine, before, { type: 'roll' }).lastMove!;
    expect(path.slice(0, die! + 1)).toEqual(
      Array.from({ length: die! + 1 }, (_, step) => (size - 1 + step) % size),
    );
  });

  it('counts only the squares where something happens, and always stops on one', () => {
    for (let seed = 1; seed <= 50; seed++) {
      const rolling = new GameEngine(SAMPLE_BANK, seededRandom(seed));
      const before = gameAt({ kind: 'roll' }, rolling);
      // What comes from there may move the pawn once more.
      before.board = before.board.map((type) => (type === 'surprise' ? 'bible' : type));
      const { path, die } = play(rolling, before, { type: 'roll' }).lastMove!;
      const passed = path.slice(1, die! * 2 + 1).map((position) => before.board[position]);
      expect(passed.filter((type) => type !== 'free')).toHaveLength(die!);
      expect(passed.at(-1)).not.toBe('free');
    }
  });

  it('never tells anybody when Armageddon comes, nor the points of the others', () => {
    const state = newGame(engine);
    expect(JSON.stringify(publicViewOf(state))).not.toMatch(/totalRounds|graveSin|"cards"/);
    expect(JSON.stringify(privateViewOf(state, 'p2', SAMPLE_BANK))).not.toContain('totalRounds');
  });
});

describe('turns', () => {
  it('lets only the active player roll', () => {
    const state = newGame(engine);
    const other = state.players[1].id;
    expect(play(engine, state, { type: 'roll' }, other)).toEqual(state);
    expect(play(engine, state, { type: 'roll' }).lastMove?.playerId).toBe(activePlayer(state).id);
  });

  it('ignores a late tap that belongs to an earlier step', () => {
    const state = newGame(engine);
    const late = { playerId: activePlayer(state).id, stepId: state.stepId - 1 };
    expect(engine.execute(state, { ...late, command: { type: 'roll' } })).toEqual(state);
  });

  it('does not change the state it receives', () => {
    const state = newGame(engine);
    const before = structuredClone(state);
    play(engine, state, { type: 'roll' });
    expect(state).toEqual(before);
  });

  it('goes to the next player when a player does not roll in time', () => {
    const state = newGame(engine);
    expect(engine.timeOut(state).activeIndex).toBe(1);
  });
});

describe('questions', () => {
  it('rewards a right answer', () => {
    const state = play(engine, gameAt(question), { type: 'answer', answer: 'Noe' });
    expect(activePlayer(state).points).toBe(7);
  });

  it('tells everybody the answer only after the player has answered', () => {
    const game = gameAt(question);
    expect(publicViewOf(game).closedQuestion).toBeNull();
    const { closedQuestion } = publicViewOf(play(engine, game, { type: 'answer', answer: 'Noe' }));
    expect(closedQuestion).toMatchObject({ stepId: game.stepId, question: { answer: 'Noe' } });
  });

  it('lets those who already have all the points encourage for free, in that turn only', () => {
    const game = gameAt(question);
    const { id } = activePlayer(game);
    const friend = game.players[1].id;
    activePlayer(game).points = 10;
    const answered = play(engine, game, { type: 'answer', answer: 'Noe' });
    const atTheEnd = play(engine, answered, { type: 'continue' });
    expect(privateViewOf(atTheEnd, id, SAMPLE_BANK).encouragementCost).toBe(0);
    const after = play(engine, atTheEnd, { type: 'encourage', playerId: friend });
    expect(after.players[0]).toMatchObject({ points: 10, hasPlenty: false });
    expect(after.players[1].points).toBe(7);
  });

  it('does not punish a wrong answer, but remembers it', () => {
    const state = play(engine, gameAt(question), { type: 'answer', answer: 'Moise' });
    expect(activePlayer(state).points).toBe(6);
    expect(activePlayer(state).missedQuestionIds).toEqual(['bible-choice']);
    expect(state.retries).toHaveLength(1);
  });

  it('gives a personal study card after two right answers in a row', () => {
    const game = gameAt(question);
    activePlayer(game).studyStreak = 1;
    const state = play(engine, game, { type: 'answer', answer: 'Noe' });
    expect(activePlayer(state).cards).toContain('study');
  });

  it('counts the study card as a right answer, which does not bring another card', () => {
    const game = gameAt(question);
    Object.assign(activePlayer(game), { cards: ['study'], studyStreak: 1 });
    const state = play(engine, game, { type: 'useCard', card: 'study' });
    expect(state.step).toMatchObject({ kind: 'notice', notice: { title: 'Corect!' } });
    expect(activePlayer(state)).toMatchObject({ points: 7, cards: [], studyStreak: 0 });
  });

  it('lets the study card answer a question for everybody', () => {
    const game = gameAt({ ...question, kind: 'groupQuestion', answers: {} });
    const [first, second] = game.players;
    first.cards = ['study'];
    const useCard: Command = { type: 'useCard', card: 'study' };
    const state = play(engine, game, useCard, first.id);
    expect(state.players[0].cards).toEqual([]);
    expect(play(engine, game, useCard, second.id)).toEqual(game);
    expect(engine.timeOut(state).players.map(({ points }) => points)).toEqual([7, 6, 6]);
  });

  it('lets the host accept a written answer that was rejected', () => {
    const game = gameAt({
      ...question,
      questionId: 'bible-text',
      view: { ...question.view, format: 'text' },
      reward: { points: 3 },
    });
    const rejected = play(engine, game, { type: 'answer', answer: 'Zarefat' });
    expect(privateViewOf(rejected, 'p1', SAMPLE_BANK).dispute?.answer).toBe('Zarefat');
    expect(play(engine, rejected, { type: 'acceptAnswer' }, 'p2')).toEqual(rejected);
    const accepted = play(engine, rejected, { type: 'acceptAnswer' }, 'p1');
    expect(activePlayer(accepted).points).toBe(9);
    expect(activePlayer(accepted).missedQuestionIds).toEqual([]);
    expect(accepted.retries).toEqual([]);
  });
});

describe('family worship', () => {
  const askWith = (values: Partial<Player> = {}) => {
    const game = gameAt(question);
    Object.assign(activePlayer(game), { cards: ['familyWorship'], ...values });
    const partnerId = game.players[1].id;
    return {
      game,
      partnerId,
      together: play(engine, game, { type: 'answerTogether', playerId: partnerId }),
    };
  };

  it('gives both players the whole time and the same points', () => {
    const { game, partnerId, together } = askWith();
    expect(together.stepId).not.toBe(game.stepId);
    expect(activePlayer(together).cards).toEqual([]);
    expect(publicViewOf(together).step.partnerId).toBe(partnerId);
    const [first, second] = play(engine, together, { type: 'answer', answer: 'Noe' }).players;
    expect(first.points).toBeGreaterThan(6);
    expect(second.points).toBe(first.points);
    expect(second.inbox.at(-1)?.title).toBe('Închinare în familie');
  });

  it('lets only the active player answer', () => {
    const { partnerId, together } = askWith();
    expect(play(engine, together, { type: 'answer', answer: 'Noe' }, partnerId)).toEqual(together);
  });

  it('needs the card and somebody else', () => {
    const withoutCard = askWith({ cards: [] });
    expect(withoutCard.together).toEqual(withoutCard.game);
    const { game } = askWith();
    const alone = play(engine, game, { type: 'answerTogether', playerId: activePlayer(game).id });
    expect(alone).toEqual(game);
  });
});

describe('the host', () => {
  it('stops the game for everybody and lets it go on from the same step', () => {
    const state = newGame(engine);
    const paused = engine.setPaused(state, true);
    expect(play(engine, paused, { type: 'roll' })).toEqual(paused);
    expect(engine.timeOut(paused)).toEqual(paused);
    expect(engine.setPaused(paused, false)).toEqual(state);
  });

  it('ends the game early, with an outcome for everybody', () => {
    const state = engine.finish(engine.setPaused(newGame(engine), true));
    expect(state.phase).toBe('finished');
    expect(publicViewOf(state)).toMatchObject({ isPaused: false });
    expect(publicViewOf(state).outcomes).toHaveLength(3);
  });
});

describe('a free square', () => {
  it('leads straight to the end of the turn', () => {
    const game = newGame(engine);
    game.board = game.board.map(() => 'start');
    const state = play(engine, game, { type: 'roll' });
    expect(state.lastMove?.playerId).toBe(activePlayer(game).id);
    expect(state.step.kind).toBe('endAction');
    expect(activePlayer(state).points).toBe(activePlayer(game).points);
  });
});

describe('trials', () => {
  const unlucky = new GameEngine(SAMPLE_BANK, alwaysRolling(1));
  const middling = new GameEngine(SAMPLE_BANK, alwaysRolling(3));
  const lucky = new GameEngine(SAMPLE_BANK, alwaysRolling(6));

  it('are endured when die and spirituality reach the threshold', () => {
    const state = play(middling, gameAt(trial('minor', 9)), { type: 'roll' });
    expect(activePlayer(state).points).toBe(7);
  });

  it('take two points when a minor one is lost', () => {
    const state = play(unlucky, gameAt(trial('minor', 9)), { type: 'roll' });
    expect(activePlayer(state).points).toBe(4);
    expect(activePlayer(state).graveSin).toBe(false);
  });

  it('are always endured with a six', () => {
    const state = play(lucky, gameAt(trial('grave', 99)), { type: 'roll' });
    expect(activePlayer(state).graveSin).toBe(false);
  });

  it('are always lost with a one, however strong the player is', () => {
    const game = gameAt(trial('minor', 11));
    activePlayer(game).points = 10;
    const state = play(unlucky, game, { type: 'roll' });
    expect(activePlayer(state).points).toBe(8);
    expect(state.step).toMatchObject({
      notice: { text: expect.stringContaining('cu 1 la zar cedezi mereu') },
    });
  });

  it('offer a second roll to those who have a prayer card', () => {
    const game = gameAt(trial('minor', 9));
    activePlayer(game).cards = ['prayer'];
    const failed = play(unlucky, game, { type: 'roll' });
    expect(failed.step.kind).toBe('trial');
    const state = play(lucky, failed, { type: 'useCard', card: 'prayer' });
    expect(activePlayer(state).points).toBe(7);
    expect(activePlayer(state).cards).toEqual([]);
  });

  it('use the friend card by themselves', () => {
    const game = gameAt(trial('minor', 10));
    activePlayer(game).cards = ['friend'];
    const state = play(middling, game, { type: 'roll' });
    expect(activePlayer(state).points).toBe(7);
    expect(activePlayer(state).cards).toEqual([]);
  });

  it('are easier, once, for whoever remembered the daily text', () => {
    const game = gameAt(trial('minor', 10));
    activePlayer(game).keepsDailyText = true;
    const state = play(middling, game, { type: 'roll' });
    expect(activePlayer(state).points).toBe(7);
    expect(activePlayer(state).keepsDailyText).toBe(false);
  });

  it('after a grave sin nothing can be gained until the elders help', () => {
    const game = gameAt(trial('grave', 9));
    const fallen = play(unlucky, game, { type: 'roll' });
    const player = activePlayer(fallen);
    expect(player.points).toBe(0);
    expect(player.graveSin).toBe(true);

    const encouraging = { ...fallen, step: { kind: 'endAction' as const }, activeIndex: 1 };
    const encouraged = play(unlucky, encouraging, { type: 'encourage', playerId: player.id });
    expect(encouraged.players[0].points).toBe(0);

    const ownTurn = { ...fallen, step: { kind: 'roll' as const }, queue: [] };
    const restored = play(unlucky, ownTurn, { type: 'useCard', card: 'elders' });
    expect(activePlayer(restored).points).toBe(2);
    expect(activePlayer(restored).graveSin).toBe(false);
    expect(play(unlucky, restored, { type: 'continue' }).activeIndex).toBe(1);
  });
});

describe('trials towards the end', () => {
  const thresholdIn = (round: number, trialRise = 2) => {
    const game = gameAt({ kind: 'roll' });
    game.setup.values.trialRise = trialRise;
    game.board = game.board.map(() => 'trial');
    const { step } = play(
      new GameEngine(SAMPLE_BANK, alwaysRolling(3)),
      { ...game, round },
      { type: 'roll' },
    );
    return step.kind === 'trial' ? step.threshold : null;
  };

  it.each([
    [1, 11],
    [5, 11],
    [6, 12],
    [11, 13],
    [14, 13],
  ])('ask in round %i for %i', (round, threshold) => {
    expect(thresholdIn(round)).toBe(threshold);
  });

  it('stay the same when the host wants so', () => {
    expect(thresholdIn(14, 0)).toBe(11);
  });

  it('are announced to everybody when they become harder', () => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [], round: 5, activeIndex: 2 };
    game.setup.values.trialRise = 2;
    const titles = play(engine, game, { type: 'care' }).players.map(({ inbox }) =>
      inbox.map(({ title }) => title),
    );
    for (const received of titles) expect(received).toContain('Încercările devin mai grele');
  });
});

describe('the help of the elders', () => {
  const ask = (points: number) => {
    const game = { ...gameAt({ kind: 'roll' }), queue: [] };
    Object.assign(activePlayer(game), { points, cards: ['elders'] });
    return { game, after: play(engine, game, { type: 'useCard', card: 'elders' }) };
  };

  it('strengthens a weak player, instead of a move', () => {
    const { after } = ask(4);
    expect(activePlayer(after).points).toBe(6);
    expect(activePlayer(after).cards).toEqual([]);
    expect(after.lastMove).toBeNull();
    expect(play(engine, after, { type: 'continue' }).activeIndex).toBe(1);
  });

  it('is kept for later by those who are strong', () => {
    const { game, after } = ask(5);
    expect(after).toEqual(game);
    expect(privateViewOf(game, activePlayer(game).id, SAMPLE_BANK).canAskElders).toBe(false);
  });
});

describe('the end of a turn', () => {
  const encourage = (state: GameState): Command => ({
    type: 'encourage',
    playerId: state.players[1].id,
  });

  it.each([
    [0, 5],
    [1, 4],
    [2, 3],
    [5, 3],
  ])('encouraging for the time after %i in a row leaves %i points', (streak, points) => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
    game.players[0].encouragementStreak = streak;
    const state = play(engine, game, encourage(game));
    expect(state.players[0].points).toBe(points);
    expect(state.players[0].cards).toContain('friend');
    expect(state.players[1].points).toBe(7);
  });

  it('encouraging for free does not count for the row', () => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [], roundEventId: 'memorial' };
    const player = play(engine, game, encourage(game)).players[0];
    expect(player.points).toBe(6);
    expect(player.encouragementStreak).toBe(0);
  });

  it('caring for yourself ends the row', () => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
    game.players[0].encouragementStreak = 2;
    expect(play(engine, game, { type: 'care' }).players[0].encouragementStreak).toBe(0);
  });

  describe('without caring for yourself', () => {
    const giving = (turnsWithoutCare: number, limit = 3) => {
      const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
      game.setup.values.turnsWithoutCare = limit;
      Object.assign(game.players[0], { turnsWithoutCare, cards: ['prayer'] });
      return play(engine, game, { type: 'gift', playerId: game.players[1].id, card: 'prayer' })
        .players[0];
    };

    it('weakens the player only from the third turn in a row', () => {
      expect(giving(1)).toMatchObject({ points: 6, turnsWithoutCare: 2 });
      expect(giving(2)).toMatchObject({ points: 5, turnsWithoutCare: 3 });
      expect(giving(9, 0).points).toBe(6);
    });

    it('does not cost twice when encouraging already costs', () => {
      const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
      Object.assign(game.players[0], { turnsWithoutCare: 2, encouragementStreak: 2 });
      expect(play(engine, game, encourage(game)).players[0].points).toBe(3);
    });

    it('starts again after caring', () => {
      const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
      game.players[0].turnsWithoutCare = 2;
      expect(play(engine, game, { type: 'care' }).players[0].turnsWithoutCare).toBe(0);
    });
  });

  describe('caring only for yourself', () => {
    const caring = (values: Partial<Player>, limit = 4) => {
      const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
      game.setup.values.turnsWithoutHelping = limit;
      Object.assign(game.players[0], values);
      return play(engine, game, { type: 'care' }).players[0];
    };

    it('weakens a strong player from the fourth turn', () => {
      expect(caring({ points: 8, turnsWithoutHelping: 2 }).points).toBe(8);
      expect(caring({ points: 8, turnsWithoutHelping: 3 }).points).toBe(7);
      expect(caring({ points: 8, turnsWithoutHelping: 9 }, 0).points).toBe(8);
    });

    it('is allowed to those who are weak or away', () => {
      expect(caring({ points: 4, turnsWithoutHelping: 9 }).points).toBe(4);
      const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
      game.players[0].turnsWithoutHelping = 3;
      expect(engine.timeOut(game).players[0].points).toBe(6);
    });

    it('is forgotten as soon as the player helps somebody', () => {
      const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
      game.players[0].turnsWithoutHelping = 3;
      expect(play(engine, game, encourage(game)).players[0].turnsWithoutHelping).toBe(0);
    });
  });

  it('is remembered in the journeys, which stay secret until the end', () => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
    const after = play(engine, game, encourage(game));
    const [helper, friend] = after.players;
    expect(helper.journey.encouraged).toEqual([friend.id]);
    expect(friend.journey.encouragedBy).toEqual([helper.id]);
    expect(helper.journey.points).toEqual([6, 5]);
    expect(privateViewOf(after, helper.id, SAMPLE_BANK).journey).toBeNull();
    expect(privateViewOf(engine.finish(after), helper.id, SAMPLE_BANK).journey).not.toBeNull();
    expect(JSON.stringify(publicViewOf(engine.finish(after)))).not.toContain('journey');
  });

  describe('for somebody who is upset', () => {
    const upset = (values: Partial<Player> = {}) => {
      const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
      Object.assign(game.players[0], { isUpset: true, points: 5, ...values });
      return game;
    };

    it('may bring peace, which gives back a point', () => {
      const [player] = play(engine, upset(), { type: 'makePeace' }).players;
      expect(player).toMatchObject({ isUpset: false, points: 6 });
    });

    it('offers no peace to those who are not upset', () => {
      const game = upset({ isUpset: false });
      expect(play(engine, game, { type: 'makePeace' })).toEqual(game);
    });

    it('costs points when the end comes first', () => {
      const [player, other] = engine.finish(upset()).players;
      expect(player.points).toBe(3);
      expect(other.points).toBe(6);
    });
  });

  it('strengthens both with hospitality', () => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
    Object.assign(game.players[0], { cards: ['hospitality'], turnsWithoutHelping: 3 });
    const invite: Command = {
      type: 'gather',
      card: 'hospitality',
      playerIds: game.players.map(({ id }) => id),
    };
    const [host, guest, other] = play(engine, game, invite).players;
    expect(host).toMatchObject({ points: 7, cards: [], turnsWithoutHelping: 0 });
    expect(guest.points).toBe(7);
    expect(other.points).toBe(6);
    game.players[0].cards = [];
    expect(play(engine, game, invite)).toEqual(game);
  });

  it('tells why the one who helps is strengthened too', () => {
    const helpAt = (points: number) => {
      const game = gameAt({
        kind: 'pickPlayer',
        prompt: '',
        onTarget: [{ type: 'encourage' }],
        onSelf: [{ type: 'points', amount: 1 }],
      });
      const [helper, helped] = game.players;
      helper.points = points;
      helper.inbox = [];
      const state = play(engine, game, { type: 'pickPlayer', playerId: helped.id });
      return { helped, texts: state.players[0].inbox.map(({ text }) => text) };
    };
    const { helped, texts } = helpAt(6);
    expect(texts).toEqual([`+1, pentru că ai fost alături de ${helped.name}.`]);
    expect(helpAt(newGame(engine).setup.values.maxPoints).texts).toEqual([]);
  });

  it('strengthens the whole group with broadcasting', () => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
    game.players[0].cards = ['broadcasting'];
    const playerIds = game.players.slice(1).map(({ id }) => id);
    const state = play(engine, game, { type: 'gather', card: 'broadcasting', playerIds });
    expect(state.players.map(({ points }) => points)).toEqual(game.players.map(() => 7));
    expect(state.activeIndex).toBe(1);
  });

  it('trades a card for a card only when the partner agrees', () => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
    const [giver, partner] = game.players;
    giver.cards = ['prayer'];
    partner.cards = ['study'];
    const offer: Command = { type: 'offerTrade', playerId: partner.id, card: 'prayer' };
    const offered = play(engine, game, offer);
    expect(publicViewOf(offered).step.partnerId).toBe(partner.id);

    const answer: Command = { type: 'respondTrade', card: 'study' };
    const traded = play(engine, offered, answer, partner.id);
    expect(traded.players[0].cards).toEqual(['study']);
    expect(traded.players[1].cards).toEqual(['prayer']);

    const refused = play(engine, offered, { type: 'respondTrade', card: null }, partner.id);
    expect(refused.players[0].cards).toEqual(['prayer']);
  });

  it('never gives the friend card away', () => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
    game.players[0].cards = ['friend'];
    const gift: Command = { type: 'gift', playerId: game.players[1].id, card: 'friend' };
    expect(play(engine, game, gift)).toEqual(game);
  });
});

describe('one card too many', () => {
  function withTooMany(...cards: CardType[]) {
    const game = newGame(engine);
    for (const player of game.players) player.points = 6;
    game.players[1].cards = cards;
    return game;
  }

  it('may be used at once, even when it is not the turn of its owner', () => {
    const game = withTooMany('hospitality', 'study', 'prayer', 'prayer');
    const [guest, owner] = game.players;
    expect(privateViewOf(game, owner.id, SAMPLE_BANK).usableNow).toEqual(['hospitality']);
    const invite: Command = { type: 'gather', card: 'hospitality', playerIds: [guest.id] };
    const state = play(engine, game, invite, owner.id);
    expect(state.players.map(({ points }) => points)).toEqual([7, 7, 6]);
    expect(state.players[1].cards).toEqual(['study', 'prayer', 'prayer']);
    expect(state.stepId).toBe(game.stepId);
    expect(play(engine, state, invite, owner.id)).toEqual(state);
  });

  it('brings the help of the elders only to those who need it', () => {
    const game = withTooMany('elders', 'study', 'prayer', 'prayer');
    const owner = game.players[1];
    const askElders: Command = { type: 'useCard', card: 'elders' };
    expect(play(engine, game, askElders, owner.id).players[1]).toEqual(owner);
    owner.graveSin = true;
    owner.points = 0;
    expect(play(engine, game, askElders, owner.id).players[1]).toMatchObject({
      graveSin: false,
      points: 2,
      cards: ['study', 'prayer', 'prayer'],
    });
  });
});

describe('a reported question', () => {
  it('is kept once, and only the host sees it, at the end', () => {
    const game = newGame(engine);
    game.usedQuestionIds = ['bible-choice'];
    const report = (questionId: string): Command => ({ type: 'reportQuestion', questionId });
    let state = play(engine, game, report('bible-choice'), 'p2');
    state = play(engine, state, report('bible-choice'), 'p3');
    state = play(engine, state, report('unknown'), 'p3');
    const reportedFor = (id: string, at: GameState) =>
      privateViewOf(at, id, SAMPLE_BANK).reported.map(({ questionId }) => questionId);
    expect(reportedFor('p1', state)).toEqual([]);
    const finished = engine.finish(state);
    expect(reportedFor('p1', finished)).toEqual(['bible-choice']);
    expect(reportedFor('p2', finished)).toEqual([]);
  });
});

describe('a Bible study', () => {
  const teach: Command = { type: 'teachBible' };
  const atTheEndWith = (values: Partial<Player> = {}) => {
    const game = { ...gameAt({ kind: 'endAction' }), queue: [] };
    Object.assign(activePlayer(game), values);
    return game;
  };
  const studying = (stage: number, turnsAway = 1) =>
    atTheEndWith({ study: { studentId: 'tudor', stage, turnsAway } });
  const answerWith = (game: GameState, answer: string) =>
    play(engine, play(engine, game, teach), { type: 'answer', answer });

  it('begins with a question that somebody asks, answered with the right verse', () => {
    const asked = play(engine, atTheEndWith(), teach);
    const { student, question } = publicViewOf(asked).step;
    expect(question?.prompt).toBe('Are Dumnezeu un nume?');
    const { players } = play(engine, asked, { type: 'answer', answer: 'Psalmul 83:18' });
    expect(privateViewOf({ ...asked, players }, players[0].id, SAMPLE_BANK).study).toEqual({
      name: student,
      stage: 1,
      stages: expect.arrayContaining(['Botez']),
      isFading: false,
    });
    expect(players[0].points).toBe(6);
  });

  it('begins with somebody who was not met in an earlier game', () => {
    const game = atTheEndWith();
    const firstQuestions = BIBLE_STUDENTS.filter(({ name }) => name !== 'Sandu').map(
      ({ steps }) => steps[0].questionId,
    );
    game.askedBeforeIds = firstQuestions;
    expect(publicViewOf(play(engine, game, teach)).step.student).toBe('Sandu');
  });

  it('goes on with the same student, who makes a step only after a right answer', () => {
    expect(answerWith(studying(1), 'Psalmul 83:18').players[0].study).toMatchObject({
      studentId: 'tudor',
      stage: 2,
    });
    const missed = answerWith(studying(1), 'Matei 5:5');
    expect(missed.players[0].study).toEqual({ studentId: 'tudor', stage: 1, turnsAway: 0 });
    // Next time, the student asks the same.
    const again = { ...missed, activeIndex: 0, step: { kind: 'endAction' as const } };
    const [asked, askedAgain] = [studying(1), again].map(
      (game) => play(engine, game, teach).step as StepOf<'question'>,
    );
    expect(askedAgain.questionId).toBe(asked.questionId);
  });

  it('also goes on after a right answer on a preaching square', () => {
    const game = gameAt({ ...question, questionId: 'preaching-choice' });
    const state = play(engine, game, { type: 'answer', answer: 'Noe' });
    expect(activePlayer(state).study?.stage).toBe(1);
    expect(state.step).toMatchObject({ notice: { study: { stage: 1 } } });
  });

  it('ends with a baptism, to the joy of everybody', () => {
    const lastStage = bibleStudent('tudor').steps.length - 1;
    const { players } = answerWith(studying(lastStage), 'Psalmul 83:18');
    expect(players.map(({ points }) => points)).toEqual([8, 7, 7]);
    expect(players[0].study).toBeUndefined();
    expect(players[0].journey.baptized).toEqual(['tudor']);
    expect(players[1].inbox.at(-1)?.title).toBe('S-a botezat Tudor!');
  });

  it('counts as help for somebody, but not as care for oneself', () => {
    const game = atTheEndWith({ turnsWithoutHelping: 3, turnsWithoutCare: 1 });
    expect(play(engine, game, teach).players[0]).toMatchObject({
      turnsWithoutHelping: 0,
      turnsWithoutCare: 2,
    });
  });

  it('stops when the student is left alone for too long, after a warning', () => {
    const isFading = (game: GameState) =>
      privateViewOf(game, activePlayer(game).id, SAMPLE_BANK).study?.isFading;
    const almost = play(engine, studying(2, 3), { type: 'care' }).players[0];
    expect(almost.study?.turnsAway).toBe(4);
    expect(isFading(studying(2, 3))).toBe(false);
    expect(isFading(studying(2, 4))).toBe(true);
    const left = play(engine, studying(2, 4), { type: 'care' }).players[0];
    expect(left.study).toBeUndefined();
    expect(left.inbox.at(-1)?.title).toBe('Studiul s-a oprit');
  });

  it('waits while a grave sin is not resolved', () => {
    const game = studying(2, 4);
    Object.assign(activePlayer(game), { graveSin: true, points: 0 });
    expect(play(engine, game, teach)).toEqual(game);
    expect(play(engine, game, { type: 'care' }).players[0].study?.turnsAway).toBe(4);
  });
});
