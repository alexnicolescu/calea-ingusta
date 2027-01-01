import { Sex } from '../model/pawn';

export interface BibleStudent {
  id: string;
  name: string;
  /** Brothers study with men and sisters with women. */
  sex: Sex;
  /** Who it is and what started the conversation. */
  about: string;
}

/** What a student goes through, one step for each right answer. */
export const STUDY_STAGES = ['Studiază', 'Vine la întruniri', 'Predică', 'Botez'] as const;

export const BIBLE_STUDENTS: BibleStudent[] = [
  {
    id: 'tudor',
    name: 'Tudor',
    sex: 'brother',
    about: 'Tudor, vecinul tău, se întreabă de ce există atâta suferință.',
  },
  {
    id: 'costel',
    name: 'Costel',
    sex: 'brother',
    about: 'Costel, șofer de autobuz, vrea să știe ce urmează pentru lumea aceasta.',
  },
  {
    id: 'paul',
    name: 'Paul',
    sex: 'brother',
    about: 'Paul, student, se întreabă dacă Biblia mai este de folos azi.',
  },
  {
    id: 'iulian',
    name: 'Iulian',
    sex: 'brother',
    about: 'Iulian, profesor, ar vrea să înțeleagă profețiile.',
  },
  {
    id: 'grigore',
    name: 'Grigore',
    sex: 'brother',
    about: 'Grigore, pensionar, și-a pierdut soția și se întreabă unde sunt morții.',
  },
  {
    id: 'nelu',
    name: 'Nelu',
    sex: 'brother',
    about: 'Nelu, mecanic, vrea să afle cum poate avea liniște în familie.',
  },
  {
    id: 'camelia',
    name: 'Camelia',
    sex: 'sister',
    about: 'Camelia, colega ta de serviciu, se întreabă dacă Dumnezeu îi aude rugăciunile.',
  },
  {
    id: 'doina',
    name: 'Doina',
    sex: 'sister',
    about: 'Doina, pensionară, nu a mai deschis de mult Biblia moștenită de la bunica ei.',
  },
  {
    id: 'ramona',
    name: 'Ramona',
    sex: 'sister',
    about: 'Ramona, mamă a doi copii, vrea să afle cum să-i crească bine.',
  },
  {
    id: 'teodora',
    name: 'Teodora',
    sex: 'sister',
    about: 'Teodora, vânzătoare, a observat cât de calmă ești și te-a întrebat de ce.',
  },
  {
    id: 'mirela',
    name: 'Mirela',
    sex: 'sister',
    about: 'Mirela, asistentă medicală, se întreabă dacă va dispărea vreodată boala.',
  },
  {
    id: 'anca',
    name: 'Anca',
    sex: 'sister',
    about: 'Anca, studentă, vrea să știe dacă există un Creator.',
  },
];

export function bibleStudent(id: string): BibleStudent {
  const student = BIBLE_STUDENTS.find((student) => student.id === id);
  if (!student) throw new Error(`Unknown student: ${id}`);
  return student;
}
