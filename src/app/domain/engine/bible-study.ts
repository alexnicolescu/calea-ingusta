import { BIBLE_STUDENTS, BibleStudent, bibleStudent } from '../content/bible-students';
import { textFor } from '../model/pawn';
import { Player } from '../model/player';
import { StudyProgress } from '../model/notice';
import { StudyView } from '../model/views';
import { GameContext } from './game-context';
import { gainPoints, hasStatus } from './player-rules';
import { pick } from './random';

const POINTS_FOR_TEACHER = 2;
const POINTS_FOR_EVERYBODY = 1;

/** The student whom the player teaches, or somebody new, if possible not from an earlier game. */
export function studentFor(game: GameContext, player: Player): BibleStudent {
  if (player.study) return bibleStudent(player.study.studentId);
  const { players } = game.state;
  const known = new Set(
    players.flatMap(({ study, journey }) => [study?.studentId, ...(journey.baptized ?? [])]),
  );
  const ofSameSex = BIBLE_STUDENTS.filter(({ sex }) => sex === player.pawn.sex);
  const unknown = ofSameSex.filter(({ id }) => !known.has(id));
  const metBefore = new Set(game.state.askedBeforeIds);
  const neverMet = unknown.filter(({ steps }) => !metBefore.has(steps[0].questionId));
  return pick(
    game.random,
    [neverMet, unknown, ofSameSex].find(({ length }) => length > 0)!,
  );
}

/** What the student wants to know next. The same question again, until it is answered. */
export function nextQuestionOf(student: BibleStudent, { study }: Player): string {
  return student.steps[study?.stage ?? 0].questionId;
}

/** Each right answer in the ministry helps the student with one step, up to baptism. */
export function helpStudent(
  game: GameContext,
  player: Player,
  student = studentFor(game, player),
): { text: string; progress: StudyProgress } | undefined {
  if (player.graveSin) return undefined;
  const { steps } = student;
  const stage = (player.study?.stage ?? 0) + 1;
  const progress = { stage, stages: stagesOf(student) };
  const { text } = steps[stage - 1];
  player.study = { studentId: student.id, stage, turnsAway: 0 };
  if (stage < steps.length) return { text, progress };
  const gained = celebrateBaptism(game, player, student);
  return { text: gained ? `${text} (+${gained})` : text, progress };
}

/** Even without the right answer, the student was not forgotten. */
export function visitStudent(player: Player): void {
  if (player.study) player.study.turnsAway = 0;
}

/** Called when the player's own turn ends. Whoever is left alone for too long stops studying. */
export function ageStudy(game: GameContext, player: Player): void {
  const limit = game.values.turnsWithoutStudying;
  if (!player.study || !(limit > 0) || player.graveSin || hasStatus(player, 'missTurn')) return;
  if (++player.study.turnsAway <= limit) return;
  const { name } = bibleStudent(player.study.studentId);
  player.study = undefined;
  game.notify(player, {
    tone: 'info',
    title: 'Studiul s-a oprit',
    text: `Nu ați mai studiat de mult, iar ${name} s-a luat cu altele. Poți găsi pe altcineva în predicare.`,
  });
}

export function studyViewOf(game: GameContext, { study }: Player): StudyView | undefined {
  const limit = game.values.turnsWithoutStudying;
  if (!study) return undefined;
  const student = bibleStudent(study.studentId);
  return {
    name: student.name,
    stage: study.stage,
    stages: stagesOf(student),
    isFading: limit > 0 && study.turnsAway >= limit,
  };
}

function stagesOf({ steps }: BibleStudent): string[] {
  return steps.map(({ stage }) => stage);
}

/** @returns the points that the teacher gained */
function celebrateBaptism(
  game: GameContext,
  teacher: Player,
  { id, name, sex }: BibleStudent,
): number {
  teacher.study = undefined;
  teacher.journey.baptized = [...(teacher.journey.baptized ?? []), id];
  for (const player of game.state.players) {
    if (player === teacher) continue;
    const gained = gainPoints(game, player, POINTS_FOR_EVERYBODY);
    game.notify(player, {
      tone: 'good',
      title: `S-a botezat ${name}!`,
      text: `${teacher.name} a studiat Biblia cu ${textFor({ brother: 'el', sister: 'ea' }, sex)}. Ne bucurăm cu toții${gained ? ` (+${gained})` : ''}!`,
    });
  }
  return gainPoints(game, teacher, POINTS_FOR_TEACHER);
}
