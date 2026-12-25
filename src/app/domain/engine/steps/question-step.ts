import { Answer, ViewFormat } from '../../model/question';
import { StepOf } from '../../model/step';
import { isCorrect } from '../answer-checker';
import { GameContext } from '../game-context';
import { takeCard } from '../player-rules';
import { pointsForClues } from '../quiz';
import { withHint, withNextClue } from '../question-view';
import { continueTurn } from '../turn-flow';
import { gradeRight, gradeWrong } from './grading';
import { StepHandler } from './step-handler';

/** Only here may a right answer look wrong. */
const TYPED: ViewFormat[] = ['text', 'whoAmI'];

export const questionStep: StepHandler<'question'> = {
  seconds: (step) => step.seconds,
  handle(game, step, _player, command) {
    if (command.type === 'answer') grade(game, step, command.answer);
    if (command.type === 'nextClue') showNextClue(game, step);
    if (command.type === 'answerTogether') answerTogether(game, step, command.playerId);
    if (command.type === 'useCard' && command.card === 'study') useStudyCard(game, step);
  },
  onTimeout: (game, step) => grade(game, step, ''),
};

function grade(game: GameContext, step: StepOf<'question'>, answer: Answer): void {
  const question = game.questions.get(step.questionId);
  game.state.closedQuestion = { stepId: game.state.stepId, question };
  if (isCorrect(question, answer)) {
    game.doFirst(gradeRight(game, game.active, step));
    continueTurn(game);
    return;
  }
  game.doFirst(gradeWrong(game, game.active, question, step.partnerId));
  continueTurn(game);
  if (TYPED.includes(step.view.format) && typeof answer === 'string' && answer.trim()) {
    const { questionId, reward, partnerId } = step;
    game.state.dispute = { playerId: game.active.id, questionId, reward, partnerId, answer };
  }
}

function showNextClue(game: GameContext, step: StepOf<'question'>): void {
  const question = game.questions.get(step.questionId);
  if (question.format !== 'whoAmI' || !step.view.clues?.left) return;
  const view = withNextClue(step.view, question);
  const points = pointsForClues(game, view.clues!.texts.length);
  // The same step goes on, so the clock does not start again.
  game.state.step = { ...step, view, reward: { ...step.reward, points } };
}

function useStudyCard(game: GameContext, step: StepOf<'question'>): void {
  if (step.view.hint || !takeCard(game.active, 'study')) return;
  const question = game.questions.get(step.questionId);
  // The same step goes on, so the clock does not start again.
  game.state.step = { ...step, view: withHint(step.view, question, game.random) };
}

/** A new step, so that the two have the whole time to talk it over. */
function answerTogether(game: GameContext, step: StepOf<'question'>, partnerId: string): void {
  if (step.partnerId || !game.otherPlayer(partnerId)) return;
  if (!takeCard(game.active, 'familyWorship')) return;
  game.active.turnsWithoutHelping = 0;
  game.goTo({ ...step, partnerId });
}
