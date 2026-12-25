import { PawnLook, DEFAULT_PAWN } from '../../domain/model/pawn';
import { Mood } from '../shared/pawn/pawn-appearance';

export interface RulesSlide {
  presenter: 'brother' | 'sister';
  mood: Mood;
  title: string;
  text: string;
}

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
    text: 'Pornești cu 6 puncte din 10. La final ai nevoie de cel puțin 5 și de niciun păcat grav nerezolvat. Punctele tale le vezi doar tu.',
  },
  {
    presenter: 'brother',
    mood: 'happy',
    title: 'Întrebările',
    text: 'Dai cu zarul și rezolvi căsuța. Un răspuns corect te întărește. Dacă nu știi, nu pierzi nimic și afli ceva nou.',
  },
  {
    presenter: 'sister',
    mood: 'sad',
    title: 'Încercările',
    text: 'Se adună zarul și spiritualitatea ta. Cu 1 la zar cedezi mereu, cu 6 reziști mereu. Spre final e tot mai greu. Dacă ești slab sau ai căzut, folosește cartea Ajutorul bătrânilor.',
  },
  {
    presenter: 'brother',
    mood: 'calm',
    title: 'Cărțile',
    text: 'Le câștigi la Întrunire, la Predicare, prin studiu și încurajând pe cineva. Ții cel mult trei. Le poți dărui sau schimba.',
  },
  {
    presenter: 'sister',
    mood: 'happy',
    title: 'Ai grijă de ceilalți și de tine',
    text: 'Când încurajezi pe cineva, el crește, iar tu pierzi puțin. Dacă uiți să te îngrijești de tine, spiritualitatea ta scade. Mult succes!',
  },
];
