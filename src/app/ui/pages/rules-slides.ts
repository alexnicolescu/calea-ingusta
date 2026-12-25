import { PawnLook, DEFAULT_PAWN } from '../../domain/model/pawn';
import { DEFAULT_VALUES } from '../../domain/model/game-values';
import { SquareType } from '../../domain/model/square';
import { Mood } from '../shared/pawn/pawn-appearance';

export interface RulesSlide {
  presenter: 'brother' | 'sister';
  mood: Mood;
  title: string;
  text: string;
  /** What each kind of square means. */
  squares?: [SquareType, string][];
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

export const RULES_SLIDES: RulesSlide[] = [
  {
    presenter: 'brother',
    mood: 'calm',
    title: 'Bine ai venit pe calea îngustă!',
    text: 'Scopul este să rămâi integru până la Armaghedon. Nimeni nu știe când vine. Pot reuși toți, câțiva sau niciunul.',
  },
  {
    presenter: 'sister',
    mood: 'calm',
    title: 'Spiritualitatea',
    text: `Pornești cu ${VALUES.startPoints} puncte din ${VALUES.maxPoints}. La final ai nevoie de cel puțin ${VALUES.pointsToEndure} și de niciun păcat grav nerezolvat. Punctele tale le vezi doar tu.`,
  },
  {
    presenter: 'brother',
    mood: 'happy',
    title: 'Rândul tău',
    text: 'Dai cu zarul și rezolvi căsuța pe care ajungi. Atinge oricare căsuță ca să afli ce este. La sfârșit alegi un singur lucru: te îngrijești de tine, încurajezi pe cineva, dăruiești o carte sau propui un schimb.',
  },
  {
    presenter: 'sister',
    mood: 'calm',
    title: 'Căsuțele',
    text: '',
    squares: [
      ['bible', 'Întrebare biblică'],
      ['history', 'Istoria organizației'],
      ['meeting', 'Întrunire'],
      ['preaching', 'Predicare'],
      ['encouragement', 'Încurajezi gratuit'],
      ['trial', 'Încercare'],
      ['surprise', 'Din viața ta'],
      ['free', 'Liberă'],
    ],
  },
  {
    presenter: 'brother',
    mood: 'happy',
    title: 'Întrebările',
    text: 'Un răspuns corect te întărește. Dacă nu știi, nu pierzi nimic și afli ceva nou. La „Cine sunt?”, cu cât ceri mai puține indicii, cu atât primești mai mult. Când numești trei lucruri sau alegi un număr, primești ceva și pentru o parte din răspuns. Când e rândul altcuiva, poți răspunde și tu, doar pentru tine.',
  },
  {
    presenter: 'sister',
    mood: 'sad',
    title: 'Încercările',
    text: `Se adună zarul și spiritualitatea ta. Cu 1 la zar cedezi mereu, cu 6 reziști mereu. Dacă cedezi, pierzi ${VALUES.minorSinPoints} puncte sau, la un păcat grav, pe toate. Spre final, încercările și întrebările sunt tot mai grele.`,
  },
  {
    presenter: 'brother',
    mood: 'calm',
    title: 'Cărțile care te ajută',
    text: '',
    points: [
      ['Ajutorul bătrânilor:', `când ai sub ${VALUES.weakBelow} puncte sau un păcat grav`],
      ['Rugăciune:', 'mai dai o dată la o încercare'],
      ['Studiu personal:', 'te ajută la o întrebare'],
    ],
  },
  {
    presenter: 'sister',
    mood: 'happy',
    title: 'Cărțile împreună cu alții',
    text: '',
    points: [
      ['Prieten:', '+1 la zar, după ce ai încurajat'],
      ['Închinare în familie:', 'răspunzi cu cineva și câștigați amândoi'],
      ['Ospitalitate:', 'inviți pe cineva și primiți amândoi +1'],
      ['Broadcasting cu grupa:', 'inviți până la 3 și primiți toți +1'],
      ['În mână:', `cel mult ${VALUES.maxCards} cărți; una în plus o folosești sau renunți la ea`],
    ],
  },
  {
    presenter: 'brother',
    mood: 'happy',
    title: 'Ai grijă de tine și de ceilalți',
    text: '',
    points: [
      ['Încurajezi pe cineva:', 'el primește 1 punct, iar tu pierzi 1 sau mai mult'],
      [`Uiți de tine ${VALUES.turnsWithoutCare} mutări la rând:`, 'pierzi 1 punct'],
      [
        `Te îngrijești doar de tine ${VALUES.turnsWithoutHelping} mutări la rând:`,
        `pierzi 1 punct, dacă ai cel puțin ${VALUES.weakBelow}`,
      ],
    ],
  },
  {
    presenter: 'sister',
    mood: 'happy',
    title: 'Încă ceva',
    text: 'Uneori o tură aduce un eveniment: îl vezi sus. Dacă ești slab, apasă „Cer ajutor”, ca să știe și ceilalți. Dacă te supără cineva, împăcați-vă înainte de final. Mult succes!',
  },
];
