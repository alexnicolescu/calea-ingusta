import { Answer, Lesson, Question, QuestionCategory, QuestionLevel } from '../model/question';
import { DIFFICULTIES } from '../content/difficulties';
import { pointsForLevel, secondsForLevel } from '../model/game-values';
import { CardType } from '../model/card';
import { Player } from '../model/player';
import { Reward } from '../model/step';
import { rightAnswer } from './answer-checker';
import { GameContext } from './game-context';
import { hasStatus } from './player-rules';
import { QuestionBank, QuestionFilter } from './question-bank';
import { viewOf } from './question-view';
import { pick } from './random';

const CATEGORIES: QuestionCategory[] = ['bible', 'history', 'meeting', 'preaching'];
const AUXILIARY_PIONEER_POINTS = 2;
const NEW_LANGUAGE_POINTS = 1;
/** The help of the elders twice, because everybody may come to need it. */
const MEETING_CARDS: CardType[] = ['elders', 'elders', 'familyWorship', 'hospitality'];
const PREACHING_CARDS: CardType[] = ['prayer', 'prayer', 'hospitality'];

/** Personal study is rewarded for Bible and history questions only. */
export function isAboutStudy(category: QuestionCategory): boolean {
  return category === 'bible' || category === 'history';
}

export function askQuestion(game: GameContext, player: Player, category: QuestionCategory): void {
  const level = pick(game.random, DIFFICULTIES[game.state.setup.difficulty].levels);
  const question = drawQuestion(game, { category, level }, player.id);
  game.doFirst({
    kind: 'question',
    questionId: question.id,
    view: viewOf(question, game.random),
    reward: rewardFor(game, player, category, level),
    seconds: secondsForLevel(game.values, level),
  });
}

export function askEverybody(game: GameContext): void {
  const category = pick(game.random, CATEGORIES);
  const question = drawQuestion(game, { category, level: 'easy' });
  game.doFirst({
    kind: 'groupQuestion',
    questionId: question.id,
    view: viewOf(question, game.random),
    seconds: secondsForLevel(game.values, 'easy'),
    answers: {},
  });
}

export function lessonOf(questions: QuestionBank, questionId: string): Lesson {
  return lessonAbout(questions.get(questionId));
}

export function lessonAbout(question: Question): Lesson {
  return {
    prompt: question.prompt,
    answer: rightAnswer(question),
    text: question.learn,
    sources: question.sources,
  };
}

export function rememberMissed(game: GameContext, player: Player, questionId: string): void {
  if (!player.missedQuestionIds.includes(questionId)) player.missedQuestionIds.push(questionId);
  game.state.retries.push({ questionId, missedBy: player.id });
}

export function forgetMissed(game: GameContext, player: Player, questionId: string): void {
  player.missedQuestionIds = player.missedQuestionIds.filter((id) => id !== questionId);
  game.state.retries = game.state.retries.filter((retry) => retry.questionId !== questionId);
}

export function isBlank(answer: Answer): boolean {
  return answer.length === 0;
}

function rewardFor(
  game: GameContext,
  player: Player,
  category: QuestionCategory,
  level: QuestionLevel,
): Reward {
  const { activityPoints } = game.values;
  const { meetingPoints, preachingPoints } = game.roundEvent.rules;
  switch (category) {
    case 'meeting':
      return hasStatus(player, 'missesMeetings')
        ? { points: 0 }
        : {
            points: Math.max(activityPoints, meetingPoints ?? 0),
            card: pick(game.random, MEETING_CARDS),
          };
    case 'preaching': {
      const pioneerPoints = hasStatus(player, 'auxiliaryPioneer') ? AUXILIARY_PIONEER_POINTS : 0;
      const languagePoints = hasStatus(player, 'newLanguage') ? NEW_LANGUAGE_POINTS : 0;
      return {
        points: Math.max(activityPoints, preachingPoints ?? 0, pioneerPoints) + languagePoints,
        card: pick(game.random, PREACHING_CARDS),
      };
    }
    default:
      return { points: pointsForLevel(game.values, level) };
  }
}

/** Half of the time, a question that somebody else missed comes back. */
function drawQuestion(game: GameContext, filter: QuestionFilter, playerId?: string): Question {
  const retried = playerId ? takeRetry(game, filter, playerId) : undefined;
  if (retried) return retried;
  const all = game.questions.find(filter);
  const used = new Set(game.state.usedQuestionIds);
  const fresh = all.filter((question) => !used.has(question.id));
  const question = pick(game.random, fresh.length > 0 ? fresh : all);
  game.state.usedQuestionIds.push(question.id);
  return question;
}

function takeRetry(
  game: GameContext,
  { category, level }: QuestionFilter,
  playerId: string,
): Question | undefined {
  if (game.random.next() < 0.5) return undefined;
  const { retries } = game.state;
  const index = retries.findIndex(({ questionId, missedBy }) => {
    const question = game.questions.get(questionId);
    return missedBy !== playerId && question.category === category && question.level === level;
  });
  if (index < 0) return undefined;
  const [{ questionId }] = retries.splice(index, 1);
  return game.questions.get(questionId);
}
