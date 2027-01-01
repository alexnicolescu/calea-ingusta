import { Answer, Lesson, Question, QuestionCategory, QuestionLevel } from '../model/question';
import { DIFFICULTIES } from '../content/difficulties';
import { stageOf } from '../content/game-lengths';
import { pointsForLevel, secondsForLevel } from '../model/game-values';
import { CardType } from '../model/card';
import { Player } from '../model/player';
import { Reward, StepOf } from '../model/step';
import { rightAnswer } from './answer-checker';
import { GameContext } from './game-context';
import { hasStatus } from './player-rules';
import { QuestionBank, QuestionFilter } from './question-bank';
import { viewOf } from './question-view';
import { pick, pickWeighted } from './random';

const CATEGORIES: QuestionCategory[] = [
  'bible',
  'creation',
  'song',
  'history',
  'meeting',
  'preaching',
];
const AUXILIARY_PIONEER_POINTS = 2;
const NEW_LANGUAGE_POINTS = 1;
const PART_OF_TIME_TO_JUDGE = 0.75;
/** They take too long, or need clues, for a question that everybody waits for. */
const NOT_FOR_EVERYBODY: Question['format'][] = ['whoAmI', 'nameThree'];
/** A format with many questions counts as one with so many, so that the others come up too. */
const MOST_WEIGHT_OF_FORMAT = 40;
/** So often, only practical questions are considered. By chance alone, they would be rare. */
const CHANCE_OF_ONLY_PRACTICAL = 0.25;
/** The help of the elders twice, because everybody may come to need it. */
const MEETING_CARDS: CardType[] = [
  'elders',
  'elders',
  'familyWorship',
  'hospitality',
  'broadcasting',
];
const PREACHING_CARDS: CardType[] = ['prayer', 'prayer', 'hospitality'];

/** Personal study is rewarded for questions that bring no card. */
export function isAboutStudy(category: QuestionCategory): boolean {
  return category !== 'meeting' && category !== 'preaching';
}

export function askQuestion(game: GameContext, player: Player, category: QuestionCategory): void {
  const { stages } = DIFFICULTIES[game.state.setup.difficulty];
  const level = pick(game.random, stages[stageOf(game.state, stages.length)]);
  const question = drawQuestion(game, { category, level }, player.id);
  const reward = rewardFor(game, player, category, level);
  game.doFirst({
    kind: 'question',
    questionId: question.id,
    view: viewOf(question, game.random),
    reward: { ...reward, points: pointsFor(game, question) ?? reward.points },
    seconds: secondsForQuestion(game, question),
  });
}

/** What somebody asks in the ministry, to be answered with a verse. */
export function questionOfStudent(
  game: GameContext,
  questionId: string,
  studentId: string,
): StepOf<'question'> {
  const question = game.questions.get(questionId);
  game.state.usedQuestionIds.push(questionId);
  return {
    kind: 'question',
    questionId: question.id,
    view: viewOf(question, game.random),
    // The joy of it is the progress of the student.
    reward: { points: 0 },
    // There is a whole conversation around it.
    seconds: game.values.mediumSeconds,
    studentId,
  };
}

export function askEverybody(game: GameContext): void {
  const category = pick(game.random, CATEGORIES);
  const question = drawQuestion(game, { category, level: 'easy', without: NOT_FOR_EVERYBODY });
  game.doFirst(groupQuestionAbout(game, question));
}

export function groupQuestionAbout(game: GameContext, question: Question): StepOf<'groupQuestion'> {
  return {
    kind: 'groupQuestion',
    questionId: question.id,
    view: viewOf(question, game.random),
    seconds: secondsForQuestion(game, question),
    answers: {},
  };
}

export function lessonOf(questions: QuestionBank, questionId: string): Lesson {
  return lessonAbout(questions.get(questionId));
}

export function lessonAbout(question: Question): Lesson {
  return {
    questionId: question.id,
    prompt: fullPrompt(question),
    answer: rightAnswer(question),
    text: question.learn,
    sources: question.sources,
  };
}

/** Makes sense also when the question is no longer on the screen. */
function fullPrompt(question: Question): string {
  switch (question.format) {
    case 'whoAmI':
      return `${question.prompt} ${question.clues.join(' ')}`;
    case 'trueFalse':
      return `Adevărat sau fals? ${question.prompt}`;
    case 'oddOneOut':
      return `${question.prompt}: ${[...question.wrong, question.answer].sort().join(', ')}`;
    default:
      return question.prompt;
  }
}

/** The fewer the clues, the more points. */
export function pointsForClues({ values }: GameContext, clues: number): number {
  const points = [values.hardPoints, values.mediumPoints, values.easyPoints];
  return points[Math.min(clues, points.length) - 1];
}

/** @returns undefined when the level of the question decides */
function pointsFor(game: GameContext, { format, category }: Question): number | undefined {
  if (!isAboutStudy(category)) return undefined;
  switch (format) {
    case 'whoAmI':
      return pointsForClues(game, 1);
    // Most players get only a part of these.
    case 'nameThree':
    case 'estimate':
      return game.values.hardPoints;
    // Half of those who only guess are right.
    case 'trueFalse':
      return game.values.easyPoints;
    default:
      return undefined;
  }
}

function secondsForQuestion({ values }: GameContext, { format, level }: Question): number {
  const seconds = secondsForLevel(values, level);
  switch (format) {
    case 'whoAmI':
    case 'nameThree':
      return values.hardSeconds;
    case 'verse':
      return Math.max(seconds, values.mediumSeconds);
    case 'trueFalse':
      return Math.ceil(values.easySeconds * PART_OF_TIME_TO_JUDGE);
    default:
      return seconds;
  }
}

export function rememberMissed(game: GameContext, player: Player, questionId: string): void {
  if (!player.missedQuestionIds.includes(questionId)) player.missedQuestionIds.push(questionId);
  // A daily text makes sense only for those who have seen it shortly before.
  if (!game.questions.isDailyText(questionId)) {
    game.state.retries.push({ questionId, missedBy: player.id });
  }
}

export function forgetMissed(game: GameContext, player: Player, questionId: string): void {
  player.missedQuestionIds = player.missedQuestionIds.filter((id) => id !== questionId);
  game.state.retries = game.state.retries.filter((retry) => retry.questionId !== questionId);
}

export function isBlank(answer: Answer): boolean {
  return [answer].flat().every((text) => text.trim() === '');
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
  const question = pickOfAnyFormat(
    game,
    oftenPractical(game, freshest(game, game.questions.find(filter))),
  );
  game.state.usedQuestionIds.push(question.id);
  return question;
}

/** New to these players if possible, otherwise at least new in this game. */
function freshest({ state }: GameContext, questions: Question[]): Question[] {
  const used = new Set(state.usedQuestionIds);
  const askedBefore = new Set(state.askedBeforeIds);
  const unused = questions.filter(({ id }) => !used.has(id));
  const neverAsked = unused.filter(({ id }) => !askedBefore.has(id));
  return [neverAsked, unused, questions].find(({ length }) => length > 0) ?? [];
}

function oftenPractical({ random }: GameContext, questions: Question[]): Question[] {
  const practical = questions.filter(({ isPractical }) => isPractical);
  if (practical.length === 0) return questions;
  return random.next() < CHANCE_OF_ONLY_PRACTICAL ? practical : questions;
}

function pickOfAnyFormat({ random }: GameContext, questions: Question[]): Question {
  const formats = [...new Set(questions.map(({ format }) => format))].map((format) => {
    const ofFormat = questions.filter((question) => question.format === format);
    return { ofFormat, weight: Math.min(ofFormat.length, MOST_WEIGHT_OF_FORMAT) };
  });
  return pick(random, pickWeighted(random, formats).ofFormat);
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
