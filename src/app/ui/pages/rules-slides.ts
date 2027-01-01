import { PawnLook, DEFAULT_PAWN } from '../../domain/model/pawn';
import { DEFAULT_VALUES } from '../../domain/model/game-values';
import { Mood } from '../shared/pawn/pawn-appearance';

export interface RulesSlide {
  presenter: 'brother' | 'sister';
  mood: Mood;
  title: string;
  text: string;
  /** Short points, each with a bold beginning. */
  points?: [string, string][];
}

const VALUES = DEFAULT_VALUES;

export const PRESENTERS: Record<RulesSlide['presenter'], PawnLook> = {
  brother: { ...DEFAULT_PAWN, glasses: true },
  sister: {
    ...DEFAULT_PAWN,
    sex: 'sister',
    neckwear: 'none',
    hair: 'long',
    hairColor: 0,
    outfit: 'skirt',
    topColor: 2,
    bottomColor: 0,
    baseColor: 3,
    item: 'magazine',
    bagColor: 3,
  },
};

/** Only what somebody has to know before the first turn; the game explains the rest on the way. */
export const RULES_SLIDES: RulesSlide[] = [
  {
    presenter: 'brother',
    mood: 'calm',
    title: 'Scopul jocului',
    text: `Rămâi pe calea îngustă până la Armaghedon. Nimeni nu știe când vine. Ca să reușești, ai nevoie de cel puțin ${VALUES.pointsToEndure} puncte de spiritualitate. Pot reuși toți!`,
  },
  {
    presenter: 'sister',
    mood: 'happy',
    title: 'Când e rândul tău',
    text: '',
    points: [
      ['Dai cu zarul', 'și pionul merge singur. Popasurile mici arată drumul și nu se numără.'],
      ['Faci ce îți cere căsuța.', 'Atinge o căsuță ca să afli ce este.'],
      ['La sfârșit', 'ai grijă de tine, ajuți pe cineva sau ieși în predicare.'],
    ],
  },
  {
    presenter: 'brother',
    mood: 'calm',
    title: 'Ce întâlnești pe drum',
    text: '',
    points: [
      ['Întrebări:', 'dacă știi, câștigi puncte. Dacă nu, nu pierzi nimic.'],
      ['Încercări:', 'cu cât ai mai multe puncte, cu atât reziști mai ușor.'],
      ['Din viața ta:', 'bucurii, greutăți și alegeri.'],
      ['Textul zilei:', 'ține-l minte, pentru că te întrebăm mai târziu din el.'],
      [
        'Un studiu biblic:',
        'la Predicare, fiecare răspuns corect duce pe cineva cu un pas mai aproape de botez.',
      ],
    ],
  },
  {
    presenter: 'sister',
    mood: 'happy',
    title: 'Punctele și cărțile tale',
    text: 'Le vezi doar tu, cât ții apăsat butonul de jos. Cărțile te ajută la greu. Când poți folosi una, îți apare un buton pentru ea.',
  },
  {
    presenter: 'brother',
    mood: 'happy',
    title: 'Ajutați-vă între voi',
    text: 'Dacă ți-e greu, apasă „Cer ajutor”. Dacă altcuiva îi este greu, încurajează-l. Restul afli pe parcurs. Mult succes!',
  },
];
