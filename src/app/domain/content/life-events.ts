import { CardType } from '../model/card';
import { Effect } from '../model/effect';
import { GenderedText } from '../model/pawn';

export interface LifeOption {
  label: string;
  requiredCard?: CardType;
  effects: Effect[];
}

export interface LifeEvent {
  id: string;
  weight: number;
  title: string;
  text: GenderedText;
  /** What simply happens. */
  effects?: Effect[];
  /** What the player may choose. The last one is taken when the time is up. */
  options?: LifeOption[];
}

const USUAL = 3;
const RARE = 1;

const plus = (amount: number): Effect => ({ type: 'points', amount });
const card = (type: CardType): Effect => ({ type: 'card', card: type });

export const LIFE_EVENTS: LifeEvent[] = [
  // Joys
  {
    id: 'informal-witnessing',
    weight: USUAL,
    title: 'Mărturie informală',
    text: 'Începi o conversație la cumpărături și depui mărturie.',
    effects: [plus(1), card('prayer')],
  },
  {
    id: 'public-witnessing',
    weight: USUAL,
    title: 'Mărturie publică',
    text: 'Ieși la mărturia publică, cu căruciorul.',
    effects: [plus(1)],
  },
  {
    id: 'auxiliary-pioneer',
    weight: USUAL,
    title: 'Pionierat auxiliar',
    text: {
      brother:
        'Ești pionier auxiliar luna aceasta. La următoarele 3 mutări, Predicarea îți aduce +2.',
      sister:
        'Ești pionieră auxiliară luna aceasta. La următoarele 3 mutări, Predicarea îți aduce +2.',
    },
    effects: [{ type: 'status', status: 'auxiliaryPioneer', turns: 3 }],
  },
  {
    id: 'student-baptized',
    weight: RARE,
    title: 'Un botez',
    text: 'Persoana cu care studiezi Biblia se botează.',
    effects: [plus(2)],
  },
  {
    id: 'family-worship',
    weight: USUAL,
    title: 'Închinare în familie',
    text: 'Petreci o seară frumoasă studiind Biblia alături de cei dragi.',
    effects: [plus(1)],
  },
  {
    id: 'well-prepared',
    weight: USUAL,
    title: 'Pregătire bună',
    text: 'Te-ai pregătit bine pentru întrunire.',
    effects: [card('study')],
  },
  {
    id: 'hospitality',
    weight: USUAL,
    title: 'Ospitalitate',
    text: 'Inviți pe cineva la masă.',
    effects: [
      {
        type: 'pickPlayer',
        prompt: 'Pe cine inviți la masă? Primiți amândoi +1.',
        onTarget: [{ type: 'encourage' }],
        onSelf: [plus(1)],
      },
    ],
  },
  {
    id: 'shepherding-visit',
    weight: USUAL,
    title: 'Vizită de păstorire',
    text: 'Bătrânii îți fac o vizită încurajatoare.',
    effects: [card('elders')],
  },
  {
    id: 'kingdom-hall-construction',
    weight: USUAL,
    title: 'Pe șantier',
    text: 'Ajuți la construirea unei săli a Regatului.',
    effects: [plus(1), card('friend')],
  },
  {
    id: 'greater-need',
    weight: USUAL,
    title: 'Unde este mai mare nevoie',
    text: 'Te muți unde este mai mare nevoie de vestitori. Mergi la cea mai apropiată Predicare.',
    effects: [{ type: 'moveToNearest', square: 'preaching' }],
  },
  {
    id: 'first-talk',
    weight: USUAL,
    title: 'Prima temă la întrunire',
    text: 'Ai emoții, dar îți prezinți prima temă la întrunire.',
    effects: [plus(1)],
  },
  {
    id: 'visiting-the-sick',
    weight: USUAL,
    title: 'Vizită la un bolnav',
    text: 'Cineva din congregație este bolnav și îi faci o vizită.',
    effects: [
      {
        type: 'pickPlayer',
        prompt: 'Pe cine vizitezi? Primiți amândoi +1.',
        onTarget: [{ type: 'encourage' }],
        onSelf: [plus(1)],
      },
    ],
  },
  {
    id: 'return-visit',
    weight: USUAL,
    title: 'Vizită ulterioară',
    text: 'Cineva te-a rugat să revii și are multe întrebări. Mergi la cea mai apropiată Predicare.',
    effects: [{ type: 'moveToNearest', square: 'preaching' }],
  },
  {
    id: 'pioneer-school',
    weight: RARE,
    title: 'Școala pentru pionieri',
    text: 'Mergi la Școala pentru pionieri. Te întorci cu puteri noi, dar pierzi mutarea următoare.',
    effects: [plus(2), { type: 'status', status: 'missTurn', turns: 1 }],
  },
  {
    id: 'new-language',
    weight: USUAL,
    title: 'O limbă nouă',
    text: 'Înveți o limbă ca să predici mai multor oameni. La următoarele 2 mutări, Predicarea îți aduce încă +1.',
    effects: [{ type: 'status', status: 'newLanguage', turns: 2 }],
  },
  {
    id: 'evening-with-friends',
    weight: USUAL,
    title: 'Seară cu prietenii',
    text: 'Vă adunați împreună și cineva pune o întrebare pentru toți.',
    effects: [{ type: 'questionForAll' }],
  },
  // Somebody hurt the player. Chance decides which of the two comes.
  {
    id: 'hurt-and-forgiving',
    weight: USUAL,
    title: 'Un frate te-a supărat',
    text: 'Ți-a vorbit aspru, dar îl ierți din inimă.',
    effects: [plus(1)],
  },
  {
    id: 'hurt-and-upset',
    weight: USUAL,
    title: 'Un frate te-a supărat',
    text: {
      brother:
        'Ți-a vorbit aspru și rămâi supărat pe el. La sfârșitul unei mutări poți merge să te împaci. Fă-o până la Armaghedon!',
      sister:
        'Ți-a vorbit aspru și rămâi supărată pe el. La sfârșitul unei mutări poți merge să te împaci. Fă-o până la Armaghedon!',
    },
    effects: [plus(-1), { type: 'upset' }],
  },
  // Hardships
  {
    id: 'overtime',
    weight: USUAL,
    title: 'Ore suplimentare',
    text: 'Ai stat mult peste program la serviciu și n-ai mai avut timp de studiu.',
    effects: [plus(-1)],
  },
  {
    id: 'social-media',
    weight: USUAL,
    title: 'Timp pierdut',
    text: 'Ai petrecut prea mult timp pe rețelele sociale.',
    effects: [plus(-1)],
  },
  {
    id: 'money-worries',
    weight: USUAL,
    title: 'Îngrijorare pentru bani',
    text: 'Au venit cheltuieli neașteptate și nu-ți mai stă gândul la altceva.',
    options: [
      {
        label: 'Mă rog lui Iehova (folosesc cartea Rugăciune)',
        requiredCard: 'prayer',
        effects: [{ type: 'spendCard', card: 'prayer' }],
      },
      { label: 'Mă descurc eu (−1)', effects: [plus(-1)] },
    ],
  },
  {
    id: 'discouragement',
    weight: USUAL,
    title: 'Descurajare',
    text: {
      brother:
        'Te simți descurajat. La mutarea următoare nu câștigi puncte, decât dacă te încurajează cineva până atunci.',
      sister:
        'Te simți descurajată. La mutarea următoare nu câștigi puncte, decât dacă te încurajează cineva până atunci.',
    },
    effects: [{ type: 'status', status: 'discouraged', turns: 1 }],
  },
  {
    id: 'cold',
    weight: USUAL,
    title: 'Răceală',
    text: {
      brother: 'Ești răcit. La mutarea următoare mergi cel mult 3 căsuțe.',
      sister: 'Ești răcită. La mutarea următoare mergi cel mult 3 căsuțe.',
    },
    effects: [{ type: 'status', status: 'cold', turns: 1 }],
  },
  {
    id: 'political-talk',
    weight: USUAL,
    title: 'Discuție la serviciu',
    text: {
      brother: 'Colegii vor să iei partea cuiva într-o discuție politică.',
      sister: 'Colegele vor să iei partea cuiva într-o discuție politică.',
    },
    effects: [{ type: 'trial', level: 'minor' }],
  },
  {
    id: 'lost',
    weight: USUAL,
    title: 'Drum greșit',
    text: {
      brother: 'Te-ai rătăcit. Mergi 2 căsuțe înapoi.',
      sister: 'Te-ai rătăcit. Mergi 2 căsuțe înapoi.',
    },
    effects: [{ type: 'move', steps: -2 }],
  },
  // Choices
  {
    id: 'free-evening',
    weight: USUAL,
    title: 'O seară liberă',
    text: 'Ce faci cu ea?',
    options: [
      {
        label: 'Vizitez pe cineva (+1 pentru el, cartea Prieten pentru mine)',
        effects: [
          {
            type: 'pickPlayer',
            prompt: 'Pe cine vizitezi?',
            onTarget: [{ type: 'encourage' }],
            onSelf: [card('friend')],
          },
        ],
      },
      { label: 'Studiez (+1)', effects: [plus(1)] },
    ],
  },
  {
    id: 'moving-neighbour',
    weight: USUAL,
    title: 'Un vecin se mută',
    text: 'Are nevoie de ajutor la cărat mobila.',
    options: [
      {
        label: 'Ajut (+2, dar pierd mutarea următoare)',
        effects: [plus(2), { type: 'status', status: 'missTurn', turns: 1 }],
      },
      { label: 'Nu pot acum', effects: [] },
    ],
  },
  {
    id: 'job-offer',
    weight: USUAL,
    title: 'Ofertă de serviciu',
    text: 'Salariul este mai mare, dar ai lucra în timpul întrunirilor.',
    options: [
      {
        label: 'Accept (două cărți, dar 5 mutări Întrunirea nu-mi aduce nimic)',
        effects: [
          { type: 'card', card: 'random' },
          { type: 'card', card: 'random' },
          { type: 'status', status: 'missesMeetings', turns: 5 },
        ],
      },
      { label: 'Refuz (+1)', effects: [plus(1)] },
    ],
  },
];

export function lifeEvent(id: string): LifeEvent {
  const event = LIFE_EVENTS.find((candidate) => candidate.id === id);
  if (!event) throw new Error(`Unknown life event: ${id}`);
  return event;
}
