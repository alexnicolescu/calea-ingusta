import { Answer, ViewFormat } from '../../model/question';
import { StepOf } from '../../model/step';
import { shareOf, solutionOf } from '../answer-checker';
import { GameContext } from '../game-context';
import { takeCard } from '../player-rules';
import { isBlank, pointsForClues } from '../quiz';
import { withNextClue } from '../question-view';
import { continueTurn } from '../turn-flow';
import { gradePart, gradeRight, gradeWrong, partOf } from './grading';
import { StepHandler } from './step-handler';

/** Only here may a right answer look wrong. */
const TYPED: ViewFormat[] = ['text', 'whoAmI', 'nameThree'];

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
  const share = shareOf(question, answer);
  if (share === 1) {
    game.doFirst(gradeRight(game, game.active, step));
    continueTurn(game);
    return;
  }
  const { questionId, reward, partnerId } = step;
  game.doFirst(
    share > 0
      ? gradePart(game, game.active, step, share)
      : gradeWrong(game, game.active, question, step),
  );
  continueTurn(game);
  if (TYPED.includes(step.view.format) && !isBlank(answer)) {
    game.state.dispute = {
      playerId: game.active.id,
      questionId,
      // What was already given is not given again.
      reward: { ...reward, points: reward.points - partOf(reward.points, share) },
      partnerId,
      answer: [answer].flat().join(', '),
    };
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

/** Whoever has studied knows the answer. */
function useStudyCard(game: GameContext, step: StepOf<'question'>): void {
  if (!takeCard(game.active, 'study')) return;
  const { active } = game;
  // An answer from the card does not count towards the next card.
  active.studyStreak = -1;
  grade(game, step, solutionOf(game.questions.get(step.questionId)));
  active.studyStreak = 0;
}

/** A new step, so that the two have the whole time to talk it over. */
function answerTogether(game: GameContext, step: StepOf<'question'>, partnerId: string): void {
  if (step.partnerId || step.studentId || !game.otherPlayer(partnerId)) return;
  if (!takeCard(game.active, 'familyWorship')) return;
  game.active.turnsWithoutHelping = 0;
  game.goTo({ ...step, partnerId });
}
