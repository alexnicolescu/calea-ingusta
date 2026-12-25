import { StepOf } from '../../model/step';
import { isCorrect } from '../answer-checker';
import { GameContext } from '../game-context';
import { gainPoints } from '../player-rules';
import { lessonOf, rememberMissed } from '../quiz';
import { continueTurn } from '../turn-flow';
import { StepHandler } from './step-handler';

const GROUP_QUESTION_POINTS = 1;

/** Everybody answers at the same time, each on their own phone. */
export const groupQuestionStep: StepHandler<'groupQuestion'> = {
  isFor: () => true,
  seconds: (step) => step.seconds,
  handle(game, step, player, command) {
    if (command.type !== 'answer' || player.id in step.answers) return;
    step.answers[player.id] = command.answer;
    const everybodyAnswered = game.state.players.every(
      ({ id, online }) => !online || id in step.answers,
    );
    if (everybodyAnswered) finish(game, step);
  },
  onTimeout: finish,
};

function finish(game: GameContext, step: StepOf<'groupQuestion'>): void {
  const question = game.questions.get(step.questionId);
  const lesson = lessonOf(game.questions, question.id);
  for (const player of game.state.players) {
    const answer = step.answers[player.id];
    const isRight = answer !== undefined && isCorrect(question, answer);
    if (isRight) player.journey.rightAnswers++;
    else rememberMissed(game, player, question.id);
    game.notify(player, {
      tone: isRight ? 'good' : 'info',
      title: isRight ? 'Corect!' : 'Nu este corect',
      text: isRight ? `+${gainPoints(game, player, GROUP_QUESTION_POINTS)}` : 'Iată ce învățăm:',
      lesson,
    });
  }
  continueTurn(game);
}
