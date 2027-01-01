import { Player } from '../../model/player';
import { StepOf } from '../../model/step';
import { shareOf, solutionOf } from '../answer-checker';
import { GameContext } from '../game-context';
import { gainPoints, takeCard } from '../player-rules';
import { lessonOf, rememberMissed } from '../quiz';
import { continueTurn } from '../turn-flow';
import { StepHandler } from './step-handler';

const GROUP_QUESTION_POINTS = 1;

/** Everybody answers at the same time, each on their own phone. */
export const groupQuestionStep: StepHandler<'groupQuestion'> = {
  isFor: () => true,
  seconds: (step) => step.seconds,
  handle(game, step, player, command) {
    if (player.id in step.answers) return;
    if (command.type === 'answer') step.answers[player.id] = command.answer;
    if (command.type === 'useCard' && command.card === 'study' && takeCard(player, 'study')) {
      step.answers[player.id] = solutionOf(game.questions.get(step.questionId));
    }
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
    const share = answer === undefined ? 0 : shareOf(question, answer);
    if (share === 1) player.journey.rightAnswers++;
    if (share === 0) rememberMissed(game, player, question.id);
    game.notify(player, {
      tone: share > 0 ? 'good' : 'info',
      title: titleFor(share),
      text: share > 0 ? reward(game, player, question.id) : 'Iată ce învățăm:',
      lesson,
    });
  }
  continueTurn(game);
}

/** @returns what the player gained */
function reward(game: GameContext, player: Player, questionId: string): string {
  if (!game.questions.isDailyText(questionId)) {
    return `+${gainPoints(game, player, GROUP_QUESTION_POINTS)}`;
  }
  player.keepsDailyText = true;
  return 'Îl ții minte: +1 la zar la următoarea încercare.';
}

function titleFor(share: number): string {
  if (share === 1) return 'Corect!';
  return share > 0 ? 'Aproape!' : 'Nu este corect';
}
