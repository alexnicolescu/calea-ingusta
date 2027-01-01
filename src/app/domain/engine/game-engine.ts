import { newJourney } from '../model/journey';
import { roundRange } from '../content/game-lengths';
import { PlayerCommand } from '../model/command';
import { GameState, NewGame } from '../model/game-state';
import { GameValues } from '../model/game-values';
import { Player, PlayerIdentity } from '../model/player';
import { LANDSCAPES } from '../model/landscape';
import { SEASONS } from '../model/season';
import { handleAnytimeCommand } from './anytime-commands';
import { GameContext } from './game-context';
import { createBoard, createRoad } from './board';
import { QuestionBank } from './question-bank';
import { intBetween, pick, Random, shuffle, systemRandom } from './random';
import { handlerFor, isStepFor } from './steps/step-registry';
import { finishGame, startRound } from './turn-flow';

/** Turns a game state and a command into the next state. It keeps nothing itself. */
export class GameEngine {
  constructor(
    private readonly questions: QuestionBank,
    private readonly random: Random = systemRandom,
  ) {}

  create({ hostId, setup, players, askedBeforeIds = [] }: NewGame): GameState {
    const road = createRoad(setup.boardSize, this.random);
    const board = createBoard(road, this.random);
    const [min, max] = roundRange(setup.length, players.length);
    const state: GameState = {
      hostId,
      setup,
      board,
      road,
      players: shuffle(this.random, players).map((identity) =>
        this.createPlayer(identity, setup.values, board.indexOf('start')),
      ),
      phase: 'playing',
      isPaused: false,
      round: 0,
      totalRounds: intBetween(this.random, min, max),
      firstSeason: pick(this.random, SEASONS),
      landscape: pick(this.random, LANDSCAPES),
      roundEventId: '',
      activeIndex: 0,
      step: { kind: 'roll' },
      stepId: 0,
      queue: [],
      usedQuestionIds: [],
      askedBeforeIds,
      reportedQuestionIds: [],
      retries: [],
      closedQuestion: null,
      dispute: null,
      lastMove: null,
      cheer: null,
      lastId: 0,
    };
    return this.change(state, startRound);
  }

  execute(state: GameState, { playerId, stepId, command }: PlayerCommand): GameState {
    return this.change(state, (game) => {
      const player = game.player(playerId);
      if (!player || handleAnytimeCommand(game, player, command)) return;
      if (state.phase === 'finished' || state.isPaused || stepId !== state.stepId) return;
      if (isStepFor(game, player)) {
        handlerFor(game.state.step).handle(game, game.state.step, player, command);
      }
    });
  }

  /** The time for the current step is up, or the player is gone. */
  timeOut(state: GameState): GameState {
    if (state.phase === 'finished' || state.isPaused) return state;
    return this.change(state, (game) => {
      handlerFor(game.state.step).onTimeout(game, game.state.step);
    });
  }

  setOnline(state: GameState, onlineIds: ReadonlySet<string>): GameState {
    return this.change(state, (game) => {
      for (const player of game.state.players) player.online = onlineIds.has(player.id);
    });
  }

  setPaused(state: GameState, isPaused: boolean): GameState {
    return { ...state, isPaused: isPaused && state.phase === 'playing' };
  }

  /** The host ends the game before its last round. */
  finish(state: GameState): GameState {
    return state.phase === 'finished' ? state : this.change(state, finishGame);
  }

  private change(state: GameState, rules: (game: GameContext) => void): GameState {
    const copy = structuredClone(state);
    rules(new GameContext(copy, this.random, this.questions));
    return copy;
  }

  private createPlayer(identity: PlayerIdentity, values: GameValues, position: number): Player {
    return {
      ...identity,
      online: true,
      role: null,
      position,
      points: values.startPoints,
      graveSin: false,
      isUpset: false,
      cards: ['elders'],
      statuses: [],
      encouragementStreak: 0,
      turnsWithoutCare: 0,
      turnsWithoutHelping: 0,
      hasPlenty: false,
      studyStreak: 0,
      asksForHelp: false,
      missedQuestionIds: [],
      journey: newJourney(values.startPoints),
      inbox: [],
      pointsRevealed: false,
    };
  }
}
