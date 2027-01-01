import { Sex } from '../model/pawn';

export interface StudyStep {
  /** What the student asks. It has to be a question whose answer is a verse. */
  questionId: string;
  /** What the right answer leads to, in a word or two. */
  stage: string;
  /** The same, as a part of the student's story. */
  text: string;
}

/** Everyone has a story of their own; each ends with baptism. */
export interface BibleStudent {
  id: string;
  name: string;
  /** Brothers study with men and sisters with women. */
  sex: Sex;
  steps: StudyStep[];
}

export function bibleStudent(id: string): BibleStudent {
  const student = BIBLE_STUDENTS.find((student) => student.id === id);
  if (!student) throw new Error(`Unknown student: ${id}`);
  return student;
}

export const BIBLE_STUDENTS: BibleStudent[] = [
  {
    id: 'tudor',
    name: 'Tudor',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-39',
        stage: 'Studiază',
        text: 'Tudor, vecinul tău, se întreba de ce există atâta suferință. Acum studiați Biblia împreună.',
      },
      {
        questionId: 'preaching-easy-4',
        stage: 'Vine la întruniri',
        text: 'Tudor a venit la întrunire și s-a simțit ca acasă.',
      },
      {
        questionId: 'preaching-easy-10',
        stage: 'Predică',
        text: 'Tudor le povestește colegilor ce a aflat și a devenit vestitor nebotezat.',
      },
      {
        questionId: 'preaching-easy-26',
        stage: 'Botez',
        text: 'Tudor s-a botezat la congres, iar tu ai fost primul pe care l-a îmbrățișat.',
      },
    ],
  },
  {
    id: 'costel',
    name: 'Costel',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-33',
        stage: 'Studiază',
        text: 'Costel, șofer de autobuz, se întreba încotro merge lumea. Studiați dimineața, înainte de tura lui.',
      },
      {
        questionId: 'preaching-easy-45',
        stage: 'Vine la întruniri',
        text: 'Costel lucra chiar în serile cu întruniri. A vorbit cu șeful și a schimbat tura.',
      },
      {
        questionId: 'preaching-easy-22',
        stage: 'Predică',
        text: 'Costel predică împreună cu tine în ziua lui liberă.',
      },
      {
        questionId: 'preaching-easy-29',
        stage: 'Botez',
        text: 'Costel s-a rugat mult, s-a dedicat lui Iehova și s-a botezat.',
      },
    ],
  },
  {
    id: 'paul',
    name: 'Paul',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-62',
        stage: 'Studiază',
        text: 'Paul, student, se întreba dacă Biblia mai este de folos azi. Studiați în parc, după cursuri.',
      },
      {
        questionId: 'preaching-easy-68',
        stage: 'Prinde curaj',
        text: 'Colegii au râs de Paul, dar el le-a spus liniștit de ce studiază.',
      },
      {
        questionId: 'preaching-easy-57',
        stage: 'Vine la întruniri',
        text: 'Paul nu mai lipsește de la întruniri și își ia notițe.',
      },
      {
        questionId: 'preaching-easy-116',
        stage: 'Predică',
        text: 'Paul a devenit vestitor nebotezat. Un coleg care râsese i-a cerut și lui o Biblie.',
      },
      {
        questionId: 'preaching-easy-37',
        stage: 'Botez',
        text: 'Paul s-a botezat chiar în vacanța de vară.',
      },
    ],
  },
  {
    id: 'iulian',
    name: 'Iulian',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-101',
        stage: 'Studiază',
        text: 'Iulian, profesor, nu credea că există un Creator, dar era curios. Ați început să studiați.',
      },
      {
        questionId: 'preaching-easy-102',
        stage: 'Cercetează',
        text: 'Iulian a verificat totul singur, săptămâni la rând. Acum este convins că există un Creator.',
      },
      {
        questionId: 'preaching-easy-90',
        stage: 'Vine la întruniri',
        text: 'Iulian a venit la întrunire cu o listă de întrebări și a plecat cu prieteni noi.',
      },
      {
        questionId: 'preaching-easy-51',
        stage: 'Predică',
        text: 'Iulian a devenit vestitor nebotezat. Îi place să-i ajute pe cei care au îndoieli.',
      },
      {
        questionId: 'preaching-easy-122',
        stage: 'Botez',
        text: 'Iulian s-a botezat. A durat mult, dar a mers pas cu pas.',
      },
    ],
  },
  {
    id: 'grigore',
    name: 'Grigore',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-2',
        stage: 'Studiază',
        text: 'Grigore, pensionar, și-a pierdut soția și se întreba unde este. Studiați la el acasă, la un ceai.',
      },
      {
        questionId: 'preaching-easy-21',
        stage: 'Prinde speranță',
        text: 'Grigore a plâns când a citit despre înviere. De atunci zâmbește mai des.',
      },
      {
        questionId: 'preaching-easy-77',
        stage: 'Vine la întruniri',
        text: 'Grigore nu mai stă singur duminica. Cineva din congregație îl ia cu mașina.',
      },
      {
        questionId: 'preaching-easy-30',
        stage: 'Predică',
        text: 'Grigore le vorbește despre înviere altor oameni care au pierdut pe cineva.',
      },
      {
        questionId: 'preaching-easy-49',
        stage: 'Botez',
        text: 'Grigore s-a botezat la 74 de ani. Abia așteaptă s-o revadă pe soția lui.',
      },
    ],
  },
  {
    id: 'nelu',
    name: 'Nelu',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-6',
        stage: 'Studiază',
        text: 'Nelu, mecanic, voia liniște în familie. Studiați împreună cu soția lui.',
      },
      {
        questionId: 'preaching-easy-81',
        stage: 'Vine la întruniri',
        text: 'Soția lui Nelu a observat că el nu mai ridică vocea. Au venit amândoi la întrunire.',
      },
      {
        questionId: 'preaching-easy-124',
        stage: 'Nu mai fumează',
        text: 'Nelu a încercat de trei ori să se lase de fumat. A patra oară a reușit.',
      },
      {
        questionId: 'preaching-easy-67',
        stage: 'Predică',
        text: 'Nelu a devenit vestitor nebotezat. Clienții îl întreabă ce l-a schimbat.',
      },
      {
        questionId: 'preaching-easy-63',
        stage: 'Botez',
        text: 'Nelu și soția lui s-au botezat în aceeași zi.',
      },
    ],
  },
  {
    id: 'marin',
    name: 'Marin',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-28',
        stage: 'Studiază',
        text: 'Marin, zidar, credea că pentru el este prea târziu. Ați început totuși să studiați.',
      },
      {
        questionId: 'preaching-easy-109',
        stage: 'Nu mai bea',
        text: 'Marin a mai căzut o dată, dar a cerut ajutor și n-a renunțat. Acum nu mai bea.',
      },
      {
        questionId: 'preaching-easy-18',
        stage: 'Vine la întruniri',
        text: 'Marin se temea că va fi judecat. A fost primit cu brațele deschise.',
      },
      {
        questionId: 'preaching-easy-85',
        stage: 'Predică',
        text: 'Vechii prieteni abia îl mai recunosc pe Marin, iar el le spune ce l-a schimbat.',
      },
      {
        questionId: 'preaching-easy-65',
        stage: 'Botez',
        text: 'Marin s-a botezat. În sală erau și oameni cu care se certase cândva.',
      },
    ],
  },
  {
    id: 'emil',
    name: 'Emil',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-125',
        stage: 'Studiază',
        text: 'Emil, curier, muncea de dimineață până seara și tot nu era mulțumit. Studiați în pauza lui.',
      },
      {
        questionId: 'preaching-easy-43',
        stage: 'Nu mai pariază',
        text: 'Emil a renunțat la pariuri și își plătește datoriile puțin câte puțin.',
      },
      {
        questionId: 'preaching-easy-44',
        stage: 'Vine la întruniri',
        text: 'Emil și-a lăsat mai puține ore de muncă și are seri libere pentru întruniri.',
      },
      {
        questionId: 'preaching-easy-83',
        stage: 'Predică',
        text: 'Emil a devenit vestitor nebotezat. Șeful spune că este cel mai cinstit om al lui.',
      },
      {
        questionId: 'preaching-easy-75',
        stage: 'Botez',
        text: 'Emil s-a botezat și a venit cu toți colegii lui de serviciu să vadă.',
      },
    ],
  },
  {
    id: 'sandu',
    name: 'Sandu',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-88',
        stage: 'Studiază',
        text: 'Sandu, paznic de noapte, este foarte timid. La început studiați doar câte zece minute.',
      },
      {
        questionId: 'preaching-easy-40',
        stage: 'Se roagă',
        text: 'Sandu s-a rugat pentru prima oară cu cuvintele lui.',
      },
      {
        questionId: 'preaching-easy-11',
        stage: 'Vine la întruniri',
        text: 'De două ori, Sandu s-a întors din fața sălii. A treia oară l-ai așteptat la ușă și a intrat.',
      },
      {
        questionId: 'preaching-easy-100',
        stage: 'Predică',
        text: 'Sandu a citit primul lui verset la ușa cuiva. I-au tremurat mâinile, dar a zâmbit tot drumul.',
      },
      {
        questionId: 'preaching-easy-15',
        stage: 'Botez',
        text: 'Sandu s-a botezat. A spus că nu s-a mai simțit niciodată atât de liniștit.',
      },
    ],
  },
  {
    id: 'dorin',
    name: 'Dorin',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-34',
        stage: 'Studiază',
        text: 'Dorin, pasionat de politică, voia să schimbe lumea. Acum citiți împreună despre Regat.',
      },
      {
        questionId: 'preaching-easy-8',
        stage: 'Rămâne neutru',
        text: 'Dorin a ieșit din partidul în care era și se poartă frumos cu toți, orice părere ar avea.',
      },
      {
        questionId: 'preaching-easy-41',
        stage: 'Vine la întruniri',
        text: 'Dorin a venit la întrunire și a stat de vorbă cu toată lumea.',
      },
      {
        questionId: 'preaching-easy-50',
        stage: 'Predică',
        text: 'Dorin vorbea și înainte cu oamenii. Acum are o veste cu adevărat bună.',
      },
      {
        questionId: 'preaching-easy-52',
        stage: 'Botez',
        text: 'Dorin s-a botezat și slujește cu bucurie, fără să numere zilele.',
      },
    ],
  },
  {
    id: 'lucian',
    name: 'Lucian',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-13',
        stage: 'Studiază',
        text: 'Lucian nu vede, dar are o memorie foarte bună. Ați început să studiați la telefon.',
      },
      {
        questionId: 'preaching-easy-94',
        stage: 'Ascultă Biblia',
        text: 'Lucian ascultă în fiecare seară Biblia înregistrată și știe multe versete pe de rost.',
      },
      {
        questionId: 'preaching-easy-115',
        stage: 'Vine la întruniri',
        text: 'Un frate îl ia pe Lucian de acasă și îl ajută să ajungă la locul lui.',
      },
      {
        questionId: 'preaching-easy-78',
        stage: 'Predică',
        text: 'Lucian depune mărturie la telefon și nu uită niciun nume.',
      },
      {
        questionId: 'preaching-easy-119',
        stage: 'Botez',
        text: 'Lucian s-a botezat. Abia așteaptă să vadă chipurile celor care l-au ajutat.',
      },
    ],
  },
  {
    id: 'camelia',
    name: 'Camelia',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-7',
        stage: 'Studiază',
        text: 'Camelia, colega ta de serviciu, se întreba dacă Dumnezeu o aude. Studiați în pauza de prânz.',
      },
      {
        questionId: 'preaching-easy-112',
        stage: 'Vine la întruniri',
        text: 'Camelia a venit la întrunire chiar în prima săptămână și a rămas până s-au stins luminile.',
      },
      {
        questionId: 'preaching-easy-41',
        stage: 'Predică',
        text: 'Camelia a devenit vestitoare nebotezată și le-a vorbit tuturor rudelor ei.',
      },
      {
        questionId: 'preaching-easy-26',
        stage: 'Botez',
        text: 'Camelia s-a botezat. Parcă abia ieri vă vorbeați prima dată despre Biblie.',
      },
    ],
  },
  {
    id: 'doina',
    name: 'Doina',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-3',
        stage: 'Studiază',
        text: 'Doina, pensionară, n-a mai deschis de mult Biblia bunicii ei. Ați găsit în ea numele lui Dumnezeu.',
      },
      {
        questionId: 'preaching-easy-108',
        stage: 'Lasă icoanele',
        text: 'Doina avea icoanele de la bunica ei, așa că nu i-a fost ușor să renunțe la ele.',
      },
      {
        questionId: 'preaching-easy-12',
        stage: 'Vine la întruniri',
        text: 'Doina se temea de ce vor spune vecinele. A venit totuși la întrunire, de mână cu tine.',
      },
      {
        questionId: 'preaching-easy-53',
        stage: 'Predică',
        text: 'Doina le citește un verset vecinelor cu care stă pe bancă.',
      },
      {
        questionId: 'preaching-easy-74',
        stage: 'Botez',
        text: 'Doina s-a botezat la 70 de ani, cu Biblia bunicii în geantă.',
      },
    ],
  },
  {
    id: 'ramona',
    name: 'Ramona',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-118',
        stage: 'Studiază',
        text: 'Ramona, mamă a doi copii, voia să afle cum să-i crească bine. Studiați cu cei mici lângă voi.',
      },
      {
        questionId: 'preaching-easy-17',
        stage: 'Vine la întruniri',
        text: 'Cu doi copii mici, Ramona abia ajungea la întruniri. O soră stă acum lângă ea și o ajută.',
      },
      {
        questionId: 'preaching-easy-111',
        stage: 'Predică',
        text: 'Ramona a devenit vestitoare nebotezată, iar copiii duc ei pliantele.',
      },
      {
        questionId: 'preaching-easy-56',
        stage: 'Botez',
        text: 'Ramona s-a botezat. Cel mic a aplaudat cel mai tare.',
      },
    ],
  },
  {
    id: 'teodora',
    name: 'Teodora',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-58',
        stage: 'Studiază',
        text: 'Teodora, vânzătoare, a observat cât de calmă ești și te-a întrebat de ce. Așa ați început să studiați.',
      },
      {
        questionId: 'preaching-easy-46',
        stage: 'Vine la întruniri',
        text: 'Teodora lucra în fiecare duminică. Și-a schimbat ziua liberă cu o colegă.',
      },
      {
        questionId: 'preaching-easy-82',
        stage: 'Nu mai bârfește',
        text: 'La magazin, Teodora schimbă vorba când începe bârfa. Nu i-a fost ușor.',
      },
      {
        questionId: 'preaching-easy-59',
        stage: 'Predică',
        text: 'Teodora a devenit vestitoare nebotezată. Mulți clienți o cunosc și o ascultă.',
      },
      {
        questionId: 'preaching-easy-86',
        stage: 'Botez',
        text: 'Teodora s-a botezat, iar în sală erau și două dintre clientele ei.',
      },
    ],
  },
  {
    id: 'mirela',
    name: 'Mirela',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-119',
        stage: 'Studiază',
        text: 'Mirela, asistentă medicală, vede zilnic multă durere. Studiați după turele ei de noapte.',
      },
      {
        questionId: 'preaching-easy-36',
        stage: 'Ia o hotărâre',
        text: 'Mirela s-a gândit mult la ce spune Biblia despre sânge și a hotărât singură s-o urmeze.',
      },
      {
        questionId: 'preaching-easy-69',
        stage: 'Vine la întruniri',
        text: 'Mirela vine la întruniri chiar și după gardă, cu o cafea mare în mână.',
      },
      {
        questionId: 'preaching-easy-16',
        stage: 'Predică',
        text: 'Mirela a devenit vestitoare nebotezată și îi mângâie pe oameni cu ce a învățat.',
      },
      {
        questionId: 'preaching-easy-94',
        stage: 'Botez',
        text: 'Mirela s-a botezat. Colegele i-au ținut tura ca să poată fi acolo.',
      },
    ],
  },
  {
    id: 'anca',
    name: 'Anca',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-63',
        stage: 'Studiază',
        text: 'Anca, studentă, caută un sens în viață. Studiați la bibliotecă.',
      },
      {
        questionId: 'preaching-easy-64',
        stage: 'Rămâne hotărâtă',
        text: 'Părinții Ancăi s-au supărat când au aflat. Ea le-a vorbit cu respect și n-a renunțat.',
      },
      {
        questionId: 'preaching-easy-80',
        stage: 'Vine la întruniri',
        text: 'Mama Ancăi a venit o dată cu ea la întrunire, din curiozitate, și a plecat zâmbind.',
      },
      {
        questionId: 'preaching-easy-47',
        stage: 'Predică',
        text: 'Anca a devenit vestitoare nebotezată și predică în campus.',
      },
      {
        questionId: 'preaching-easy-98',
        stage: 'Botez',
        text: 'Anca s-a botezat. În ultimul rând stăteau și părinții ei.',
      },
    ],
  },
  {
    id: 'simona',
    name: 'Simona',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-95',
        stage: 'Studiază',
        text: 'Simona, coafeză, fusese rănită de multe ori. Voia să știe cum arată iubirea adevărată.',
      },
      {
        questionId: 'preaching-easy-38',
        stage: 'Se căsătorește',
        text: 'Simona locuia de trei ani cu prietenul ei. S-au căsătorit și v-au invitat la nuntă.',
      },
      {
        questionId: 'preaching-easy-96',
        stage: 'Vine la întruniri',
        text: 'Simona a venit la întrunire și a spus că n-a mai văzut atâția oameni care se îmbrățișează.',
      },
      {
        questionId: 'preaching-easy-97',
        stage: 'Predică',
        text: 'Simona a devenit vestitoare nebotezată. La salon, conversațiile vin de la sine.',
      },
      {
        questionId: 'preaching-easy-20',
        stage: 'Botez',
        text: 'Simona s-a botezat, iar soțul ei a început și el să studieze.',
      },
    ],
  },
  {
    id: 'viorica',
    name: 'Viorica',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-15',
        stage: 'Studiază',
        text: 'Viorica, femeie de serviciu, nu știe să citească bine. Ați început cu un videoclip și multă răbdare.',
      },
      {
        questionId: 'preaching-easy-116',
        stage: 'Învață să citească',
        text: 'Viorica știa puține litere. Acum citește singură câte un verset pe zi.',
      },
      {
        questionId: 'preaching-easy-27',
        stage: 'Vine la întruniri',
        text: 'Viorica a dat primul ei comentariu: trei cuvinte. Toată sala s-a bucurat.',
      },
      {
        questionId: 'preaching-easy-100',
        stage: 'Predică',
        text: 'Viorica a devenit vestitoare nebotezată și arată videoclipuri celor cu care vorbește.',
      },
      {
        questionId: 'preaching-easy-55',
        stage: 'Botez',
        text: 'Viorica s-a botezat și i-a mulțumit lui Iehova într-o rugăciune scurtă și frumoasă.',
      },
    ],
  },
  {
    id: 'oksana',
    name: 'Oksana',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-120',
        stage: 'Studiază',
        text: 'Oksana a plecat din țara ei din cauza războiului. Studiați cu o broșură în limba ei.',
      },
      {
        questionId: 'preaching-easy-21',
        stage: 'Prinde speranță',
        text: 'Oksana ține în portofel un bilet cu Ioan 5:28, 29.',
      },
      {
        questionId: 'preaching-easy-89',
        stage: 'Vine la întruniri',
        text: 'Oksana nu înțelege încă tot la întruniri, dar spune că aici nu se simte străină.',
      },
      {
        questionId: 'preaching-easy-31',
        stage: 'Predică',
        text: 'Oksana a devenit vestitoare nebotezată și îi caută pe cei care vorbesc limba ei.',
      },
      {
        questionId: 'preaching-easy-11',
        stage: 'Botez',
        text: 'Oksana s-a botezat. Cântarea a cântat-o fiecare în limba lui.',
      },
    ],
  },
  {
    id: 'silvia',
    name: 'Silvia',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-80',
        stage: 'Studiază',
        text: 'Silvia, croitoreasă, nu mai vorbea de șase ani cu sora ei. De aici a început discuția voastră.',
      },
      {
        questionId: 'preaching-easy-42',
        stage: 'Se împacă',
        text: 'Silvia și-a sunat sora prima. Au plâns amândouă la telefon.',
      },
      {
        questionId: 'preaching-easy-48',
        stage: 'Vine la întruniri',
        text: 'Silvia a venit la întrunire cu o rochiță cusută pentru fetița unei surori.',
      },
      {
        questionId: 'preaching-easy-84',
        stage: 'Predică',
        text: 'Silvia a devenit vestitoare nebotezată și povestește cum s-a împăcat cu sora ei.',
      },
      {
        questionId: 'preaching-easy-90',
        stage: 'Botez',
        text: 'Silvia s-a botezat, iar în primul rând stătea sora ei.',
      },
    ],
  },
  {
    id: 'larisa',
    name: 'Larisa',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-87',
        stage: 'Studiază',
        text: 'Larisa, florăreasă, se temea de blesteme și de deochi. Ați început să studiați ca să scape de frică.',
      },
      {
        questionId: 'preaching-easy-14',
        stage: 'Aruncă amuletele',
        text: 'Larisa a aruncat amuletele și cărțile de ghicit. În noaptea aceea a dormit liniștită.',
      },
      {
        questionId: 'preaching-easy-16',
        stage: 'Vine la întruniri',
        text: 'Larisa a venit la întrunire cu un buchet pentru sală.',
      },
      {
        questionId: 'preaching-easy-19',
        stage: 'Predică',
        text: 'Larisa a devenit vestitoare nebotezată și îi ajută pe alții să scape de teamă.',
      },
      {
        questionId: 'preaching-easy-70',
        stage: 'Botez',
        text: 'Larisa s-a botezat. Spune că nu s-a mai simțit niciodată atât de liberă.',
      },
    ],
  },
];
