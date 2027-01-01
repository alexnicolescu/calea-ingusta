import {
  BIBLE_STUDENTS,
  BibleStudent,
  bibleStudent,
  STUDY_STAGES,
} from '../content/bible-students';
import { textFor } from '../model/pawn';
import { Player } from '../model/player';
import { StudyView } from '../model/views';
import { GameContext } from './game-context';
import { gainPoints, hasStatus } from './player-rules';
import { pick } from './random';

const POINTS_FOR_TEACHER = 2;
const POINTS_FOR_EVERYBODY = 1;

export interface StudyProgress {
  text: string;
  stage: number;
}

/** The student whom the player teaches, or somebody new who may become one. */
export function studentFor(game: GameContext, player: Player): BibleStudent {
  if (player.study) return bibleStudent(player.study.studentId);
  const { players } = game.state;
  const known = new Set(
    players.flatMap(({ study, journey }) => [study?.studentId, ...(journey.baptized ?? [])]),
  );
  const ofSameSex = BIBLE_STUDENTS.filter(({ sex }) => sex === player.pawn.sex);
  const unknown = ofSameSex.filter(({ id }) => !known.has(id));
  return pick(game.random, unknown.length > 0 ? unknown : ofSameSex);
}

/** Each right answer in the ministry helps the student with one step, up to baptism. */
export function helpStudent(
  game: GameContext,
  player: Player,
  student = studentFor(game, player),
): StudyProgress | undefined {
  if (player.graveSin) return undefined;
  const stage = (player.study?.stage ?? 0) + 1;
  player.study = { studentId: student.id, stage, turnsAway: 0 };
  if (stage < STUDY_STAGES.length) return { stage, text: textOfStage(student, stage) };
  const gained = celebrateBaptism(game, player, student);
  const text = `${student.name} s-a botezat! Ați ajuns împreună până aici`;
  return { stage, text: `${text}${gained ? ` (+${gained})` : ''}.` };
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
  return (
    study && {
      name: bibleStudent(study.studentId).name,
      stage: study.stage,
      isFading: limit > 0 && study.turnsAway >= limit,
    }
  );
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

function textOfStage({ name, sex, about }: BibleStudent, stage: number): string {
  switch (stage) {
    case 1:
      return `${about} Începeți să studiați Biblia împreună.`;
    case 2:
      return `${name} a venit la întrunire și s-a simțit ca acasă.`;
    default:
      return textFor(
        {
          brother: `${name} a devenit vestitor nebotezat și ați ieșit împreună în predicare.`,
          sister: `${name} a devenit vestitoare nebotezată și ați ieșit împreună în predicare.`,
        },
        sex,
      );
  }
}
