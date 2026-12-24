import { CARDS } from '../../content/cards';
import { Player } from '../../model/player';
import { Question } from '../../model/question';
import { Reward, StepOf } from '../../model/step';
import { GameContext } from '../game-context';
import { addCard, gainPoints } from '../player-rules';
import { isAboutStudy, lessonOf, rememberMissed } from '../quiz';

const ANSWERS_FOR_STUDY_CARD = 2;

/** Rewards a right answer and returns the notice that tells about it. */
export function gradeRight(
  game: GameContext,
  player: Player,
  { questionId, reward }: { questionId: string; reward: Reward },
): StepOf<'notice'> {
  const hasPlenty = player === game.active && player.points >= game.values.maxPoints;
  const points = gainPoints(game, player, reward.points);
  const gains: string[] = hasPlenty ? [] : [`+${points}`];
  if (reward.card && addCard(player, reward.card)) gains.push(CARDS[reward.card].name);
  if (
    isAboutStudy(game.questions.get(questionId).category) &&
    ++player.studyStreak === ANSWERS_FOR_STUDY_CARD
  ) {
    player.studyStreak = 0;
    addCard(player, 'study');
    gains.push(CARDS.study.name);
  }
  if (hasPlenty) {
    player.hasPlenty = true;
    gains.push('La sfârșitul mutării poți încuraja pe cineva fără să te coste nimic');
  }
  game.state.cheer = { id: game.nextId(), playerId: player.id };
  return {
    kind: 'notice',
    notice: {
      tone: 'good',
      title: 'Corect!',
      text: gains.join(' · '),
      lesson: lessonOf(game.questions, questionId),
    },
  };
}

export function gradeWrong(
  game: GameContext,
  player: Player,
  question: Question,
): StepOf<'notice'> {
  if (isAboutStudy(question.category)) player.studyStreak = 0;
  rememberMissed(game, player, question.id);
  return {
    kind: 'notice',
    notice: {
      tone: 'info',
      title: 'Nu este corect',
      text: 'Nu pierzi nimic. Iată ce învățăm:',
      lesson: lessonOf(game.questions, question.id),
    },
  };
}
