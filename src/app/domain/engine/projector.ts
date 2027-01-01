import { GameState } from '../model/game-state';
import { Player } from '../model/player';
import { GameView, Outcome, PrivateView, PublicStep } from '../model/views';
import { cardsUsableNow } from './card-play';
import { bibleStudent } from '../content/bible-students';
import { studyViewOf } from './bible-study';
import { GameContext } from './game-context';
import { canAskElders, costToEncourage, dutyOf, mustDiscard } from './player-rules';
import { QuestionBank } from './question-bank';
import { lessonOf } from './quiz';
import { systemRandom } from './random';
import { isStepFor, secondsFor } from './steps/step-registry';

/** Decides what each phone may know. Secrets leave the host only through this file. */
export function publicViewOf(state: GameState): GameView {
  return {
    phase: state.phase,
    isPaused: state.isPaused,
    hostId: state.hostId,
    setup: state.setup,
    board: state.board,
    road: state.road,
    firstSeason: state.firstSeason,
    landscape: state.landscape,
    players: state.players.map(({ id, name, pawn, online, position, asksForHelp }) => ({
      id,
      name,
      pawn,
      online,
      position,
      asksForHelp,
    })),
    round: state.round,
    roundEventId: state.roundEventId,
    activeId: state.players[state.activeIndex].id,
    step: publicStepOf(state),
    closedQuestion: state.closedQuestion,
    lastMove: state.lastMove,
    cheer: state.cheer,
    outcomes:
      state.phase === 'finished' ? state.players.map((player) => outcomeOf(state, player)) : [],
  };
}

export function privateViewOf(
  state: GameState,
  playerId: string,
  questions: QuestionBank,
): PrivateView {
  const game = new GameContext(state, systemRandom, questions);
  const player = game.player(playerId);
  if (!player) throw new Error(`Unknown player: ${playerId}`);
  const isPlaying = state.phase === 'playing';
  const { step } = state;
  return {
    points: player.points,
    graveSin: player.graveSin,
    isUpset: player.isUpset,
    canAskElders: canAskElders(game, player),
    cards: player.cards,
    statuses: player.statuses,
    encouragementCost: costToEncourage(game, player),
    duty: dutyOf(game, player),
    study: studyViewOf(game, player),
    keepsDailyText: player.keepsDailyText ?? false,
    mustDiscard: mustDiscard(game, player),
    usableNow: cardsUsableNow(game, player),
    inbox: player.inbox,
    step: isPlaying && isStepFor(game, player) ? withoutOtherAnswers(step) : null,
    hasAnswered: step.kind === 'groupQuestion' && playerId in step.answers,
    missed: isPlaying ? [] : player.missedQuestionIds.map((id) => lessonOf(questions, id)),
    journey: isPlaying ? null : player.journey,
    reported:
      isPlaying || playerId !== state.hostId
        ? []
        : state.reportedQuestionIds.map((id) => lessonOf(questions, id)),
    dispute: playerId === state.hostId ? disputeOf(game) : null,
  };
}

function publicStepOf({ step, stepId }: GameState): PublicStep {
  const base = { id: stepId, kind: step.kind, seconds: secondsFor(step) };
  switch (step.kind) {
    case 'question':
      return {
        ...base,
        question: step.view,
        partnerId: step.partnerId,
        student: step.studentId && bibleStudent(step.studentId).name,
      };
    case 'groupQuestion':
      return { ...base, question: step.view };
    case 'trade':
      return { ...base, partnerId: step.partnerId };
    default:
      return base;
  }
}

function withoutOtherAnswers(step: GameState['step']): GameState['step'] {
  return step.kind === 'groupQuestion' ? { ...step, answers: {} } : step;
}

function outcomeOf(state: GameState, player: Player): Outcome {
  const endured = !player.graveSin && player.points >= state.setup.values.pointsToEndure;
  return {
    playerId: player.id,
    endured,
    points: player.pointsRevealed ? player.points : null,
  };
}

function disputeOf(game: GameContext): PrivateView['dispute'] {
  const { dispute } = game.state;
  if (!dispute) return null;
  return {
    ...dispute,
    playerName: game.player(dispute.playerId)?.name ?? '',
    rightAnswer: lessonOf(game.questions, dispute.questionId).answer,
  };
}
