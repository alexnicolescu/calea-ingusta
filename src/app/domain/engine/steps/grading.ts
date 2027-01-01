import { CARDS } from '../../content/cards';
import { Player } from '../../model/player';
import { Question } from '../../model/question';
import { StepOf } from '../../model/step';
import { bibleStudent } from '../../content/bible-students';
import { helpStudent } from '../bible-study';
import { GameContext } from '../game-context';
import { addCard, gainPoints } from '../player-rules';
import { isAboutStudy, lessonOf, rememberMissed } from '../quiz';

const ANSWERS_FOR_STUDY_CARD = 2;

/** The question step, or what was kept of it until the host judged the answer. */
type Graded = Pick<StepOf<'question'>, 'questionId' | 'reward' | 'partnerId' | 'studentId'>;

/** Rewards a right answer and returns the notice that tells about it. */
export function gradeRight(
  game: GameContext,
  player: Player,
  { questionId, reward, partnerId, studentId }: Graded,
): StepOf<'notice'> {
  const { category } = game.questions.get(questionId);
  const hasPlenty = player === game.active && !studentId && player.points >= game.values.maxPoints;
  const points = gainPoints(game, player, reward.points);
  player.journey.rightAnswers++;
  const gains: string[] = hasPlenty || studentId ? [] : [`+${points}`];
  if (reward.card && addCard(player, reward.card)) gains.push(CARDS[reward.card].name);
  if (isAboutStudy(category) && ++player.studyStreak === ANSWERS_FOR_STUDY_CARD) {
    player.studyStreak = 0;
    addCard(player, 'study');
    gains.push(CARDS.study.name);
  }
  if (hasPlenty) {
    player.hasPlenty = true;
    gains.push('La sfârșitul mutării poți încuraja pe cineva fără să te coste nimic');
  }
  const progress =
    category === 'preaching'
      ? helpStudent(game, player, studentId ? bibleStudent(studentId) : undefined)
      : undefined;
  const partner = partnerId && game.player(partnerId);
  if (partner) {
    const gained = gainPoints(game, partner, reward.points);
    partner.journey.rightAnswers++;
    game.notify(partner, {
      tone: 'good',
      title: CARDS.familyWorship.name,
      text: `Ați răspuns corect împreună (+${gained}).`,
      lesson: lessonOf(game.questions, questionId),
    });
  }
  game.state.cheer = { id: game.nextId(), playerId: player.id };
  return {
    kind: 'notice',
    notice: {
      tone: 'good',
      title: 'Corect!',
      text: [gains.join(' · '), progress?.text].filter(Boolean).join('. '),
      studyStage: progress?.stage,
      lesson: lessonOf(game.questions, questionId),
    },
  };
}

/** The points for a share of the answer, at least one if there are any. */
export function partOf(points: number, share: number): number {
  return share === 0 ? 0 : Math.min(points, Math.max(1, Math.round(points * share)));
}

/** Rewards an answer that is partly right: only with points, and only with some of them. */
export function gradePart(
  game: GameContext,
  player: Player,
  { questionId, reward, partnerId }: Graded,
  share: number,
): StepOf<'notice'> {
  const points = partOf(reward.points, share);
  const gained = gainPoints(game, player, points);
  const lesson = lessonOf(game.questions, questionId);
  const partner = partnerId && game.player(partnerId);
  if (partner) {
    game.notify(partner, {
      tone: 'good',
      title: CARDS.familyWorship.name,
      text: `Ați știut o parte împreună (+${gainPoints(game, partner, points)}).`,
      lesson,
    });
  }
  return {
    kind: 'notice',
    notice: {
      tone: 'good',
      title: 'Aproape!',
      text: gained > 0 ? `+${gained}` : 'Ai știut o parte din răspuns.',
      lesson,
    },
  };
}

export function gradeWrong(
  game: GameContext,
  player: Player,
  question: Question,
  { partnerId, studentId }: Pick<Graded, 'partnerId' | 'studentId'>,
): StepOf<'notice'> {
  if (isAboutStudy(question.category)) player.studyStreak = 0;
  rememberMissed(game, player, question.id);
  const partner = partnerId && game.player(partnerId);
  if (partner) {
    game.notify(partner, {
      tone: 'info',
      title: CARDS.familyWorship.name,
      text: 'De data aceasta nu ați știut. Iată ce învățăm:',
      lesson: lessonOf(game.questions, question.id),
    });
  }
  return {
    kind: 'notice',
    notice: {
      tone: 'info',
      title: 'Nu este corect',
      text: studentId
        ? 'Îți notezi întrebarea și revii cu răspunsul data viitoare. Iată ce învățăm:'
        : 'Nu pierzi nimic. Iată ce învățăm:',
      lesson: lessonOf(game.questions, question.id),
    },
  };
}
