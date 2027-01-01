import { bibleStudent } from '../../../domain/content/bible-students';
import { Journey } from '../../../domain/model/journey';
import { SquareType } from '../../../domain/model/square';
import { PublicPlayer } from '../../../domain/model/views';

export interface StoryLine {
  icon: SquareType;
  text: string;
}

/** Tells the journey in words. What did not happen is left out. */
export function storyLines(journey: Journey, players: PublicPlayer[]): StoryLine[] {
  const names = (ids: string[]) => namesOf(ids, players);
  const baptized = (journey.baptized ?? []).map((id) => bibleStudent(id).name);
  const lines: [icon: SquareType, count: number, text: string][] = [
    [
      'trial',
      journey.trialsEndured,
      `Ai rezistat la ${counted(journey.trialsEndured, 'încercare', 'încercări')}.`,
    ],
    [
      'trial',
      journey.trialsYielded,
      `Ai cedat la ${counted(journey.trialsYielded, 'încercare', 'încercări')}, dar ai mers mai departe.`,
    ],
    ['meeting', journey.helpFromElders, 'Ai cerut ajutorul bătrânilor și te-ai întărit.'],
    [
      'bible',
      journey.rightAnswers,
      `Ai știut răspunsul la ${counted(journey.rightAnswers, 'întrebare', 'întrebări')}.`,
    ],
    ['preaching', baptized.length, `Ai studiat Biblia până la botez cu: ${baptized.join(', ')}.`],
    ['encouragement', journey.encouraged.length, `Ai încurajat: ${names(journey.encouraged)}.`],
    [
      'encouragement',
      journey.encouragedBy.length,
      `Ai primit încurajări de la: ${names(journey.encouragedBy)}.`,
    ],
    [
      'encouragement',
      journey.cardsGiven,
      `Ai dăruit ${counted(journey.cardsGiven, 'carte', 'cărți')}.`,
    ],
    ['encouragement', journey.timesReconciled, 'Te-ai împăcat cu fratele care te-a supărat.'],
  ];
  return lines.filter(([, count]) => count > 0).map(([icon, , text]) => ({ icon, text }));
}

/** @returns for instance "Ana, Radu (de 2 ori)" */
function namesOf(ids: string[], players: PublicPlayer[]): string {
  return [...new Set(ids)]
    .map((id) => {
      const name = players.find((player) => player.id === id)?.name ?? 'cineva';
      const times = ids.filter((other) => other === id).length;
      return times > 1 ? `${name} (de ${times} ori)` : name;
    })
    .join(', ');
}

function counted(count: number, one: string, many: string): string {
  if (count === 1) return `o ${one}`;
  return count < 20 ? `${count} ${many}` : `${count} de ${many}`;
}
