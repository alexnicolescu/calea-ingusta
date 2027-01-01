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
  {
    id: 'ovidiu',
    name: 'Ovidiu',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-15',
        stage: 'Studiază',
        text: 'Ovidiu, taximetrist, are mereu o întrebare nouă. Studiați în mașină, între două curse.',
      },
      {
        questionId: 'preaching-easy-74',
        stage: 'Reia studiul',
        text: 'Ovidiu n-a mai răspuns două luni. I-ai trimis un mesaj prietenos și v-ați văzut din nou.',
      },
      {
        questionId: 'preaching-easy-17',
        stage: 'Vine la întruniri',
        text: 'Ovidiu închide aplicația de taxi în serile cu întruniri.',
      },
      {
        questionId: 'preaching-easy-22',
        stage: 'Predică',
        text: 'Ovidiu a devenit vestitor nebotezat. Ține o Biblie lângă scaun, pentru cine întreabă.',
      },
      {
        questionId: 'preaching-easy-49',
        stage: 'Botez',
        text: 'Ovidiu s-a botezat. Bine că n-ai renunțat la el atunci când nu răspundea.',
      },
    ],
  },
  {
    id: 'cornel',
    name: 'Cornel',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-12',
        stage: 'Studiază',
        text: 'Cornel, bucătar, credea că toate religiile sunt la fel. Ați început să comparați ce spune Biblia.',
      },
      {
        questionId: 'preaching-easy-68',
        stage: 'Lasă sărbătorile',
        text: 'Rudele s-au supărat când Cornel a renunțat la sărbătorile fără bază biblică. El i-a invitat la masă în altă zi.',
      },
      {
        questionId: 'preaching-easy-73',
        stage: 'Vine la întruniri',
        text: 'Cornel vine la întruniri, iar după aceea toți îi cer rețete.',
      },
      {
        questionId: 'preaching-easy-32',
        stage: 'Predică',
        text: 'Cornel a gătit pentru voluntari după o inundație. Acum este vestitor nebotezat.',
      },
      {
        questionId: 'preaching-easy-122',
        stage: 'Botez',
        text: 'Cornel s-a botezat, iar două dintre rudele supărate au venit să-l vadă.',
      },
    ],
  },
  {
    id: 'stefan',
    name: 'Ștefan',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-59',
        stage: 'Studiază',
        text: 'Ștefan, de 19 ani, joacă pe calculator până noaptea târziu. A acceptat să studiați câte puțin.',
      },
      {
        questionId: 'preaching-easy-17',
        stage: 'Își face timp',
        text: 'Ștefan a șters două jocuri și doarme, în sfârșit, noaptea.',
      },
      {
        questionId: 'preaching-easy-111',
        stage: 'Vine la întruniri',
        text: 'La întrunire, Ștefan a cunoscut alți tineri. Duminică merg împreună pe munte.',
      },
      {
        questionId: 'preaching-easy-11',
        stage: 'Predică',
        text: 'Ștefan a devenit vestitor nebotezat și i-a vorbit despre Biblie unui coleg de joc.',
      },
      {
        questionId: 'preaching-easy-85',
        stage: 'Botez',
        text: 'Ștefan s-a botezat. Mama lui spune că are alt băiat.',
      },
    ],
  },
  {
    id: 'vasile',
    name: 'Vasile',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-55',
        stage: 'Studiază',
        text: 'Vasile, fermier, stă într-un sat îndepărtat. Studiați la telefon, seara, după ce hrănește animalele.',
      },
      {
        questionId: 'preaching-easy-7',
        stage: 'Ascultă întrunirile',
        text: 'Vasile ascultă întrunirile la telefon, pentru că sala este la 40 de kilometri.',
      },
      {
        questionId: 'preaching-easy-88',
        stage: 'Vine la întruniri',
        text: 'Vasile a venit prima dată la sală cu o ladă de mere pentru toți.',
      },
      {
        questionId: 'preaching-easy-10',
        stage: 'Predică',
        text: 'Vasile a devenit vestitor nebotezat. În satul lui nu mai predicase nimeni de ani de zile.',
      },
      {
        questionId: 'preaching-easy-121',
        stage: 'Botez',
        text: 'Vasile s-a botezat, iar jumătate din sat a vrut să știe ce s-a întâmplat.',
      },
    ],
  },
  {
    id: 'mircea',
    name: 'Mircea',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-18',
        stage: 'Scrie o scrisoare',
        text: 'Mircea era închis când a cerut o Biblie. V-ați scris luni la rând.',
      },
      {
        questionId: 'preaching-easy-28',
        stage: 'Studiază',
        text: 'Mircea s-a căit sincer de ce a făcut. Acum studiați față în față, la vizite.',
      },
      {
        questionId: 'preaching-easy-85',
        stage: 'Se schimbă',
        text: 'Gardienii au observat că Mircea nu se mai bate și îi liniștește pe alții.',
      },
      {
        questionId: 'preaching-easy-42',
        stage: 'Vine la întruniri',
        text: 'Mircea a fost eliberat. În prima duminică era deja la ușa sălii.',
      },
      {
        questionId: 'preaching-easy-93',
        stage: 'Predică',
        text: 'Mircea a devenit vestitor nebotezat și le spune altora că se pot schimba.',
      },
      {
        questionId: 'preaching-easy-70',
        stage: 'Botez',
        text: 'Mircea s-a botezat. A durat ani, dar a meritat fiecare scrisoare.',
      },
    ],
  },
  {
    id: 'adi',
    name: 'Adi',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-112',
        stage: 'Studiază',
        text: 'Adi este surd. Ai învățat câteva semne și ai rugat un frate care știe limba semnelor să vă ajute.',
      },
      {
        questionId: 'preaching-easy-94',
        stage: 'Se roagă',
        text: 'Adi a înțeles că Iehova îl ascultă și când se roagă prin semne.',
      },
      {
        questionId: 'preaching-easy-27',
        stage: 'Vine la întruniri',
        text: 'Adi vine la congregația în limba semnelor. Acolo înțelege totul, pentru prima dată.',
      },
      {
        questionId: 'preaching-easy-50',
        stage: 'Predică',
        text: 'Adi a devenit vestitor nebotezat și caută alți surzi prin tot orașul.',
      },
      {
        questionId: 'preaching-easy-78',
        stage: 'Botez',
        text: 'Adi s-a botezat, iar toată sala l-a aplaudat cu mâinile ridicate.',
      },
    ],
  },
  {
    id: 'georgeta',
    name: 'Georgeta',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-6',
        stage: 'Studiază',
        text: 'Georgeta, contabilă, voia să fie mai multă pace acasă. Studiați cât soțul ei este la serviciu.',
      },
      {
        questionId: 'preaching-easy-64',
        stage: 'Are răbdare',
        text: 'Soțul Georgetei s-a împotrivit. Ea a continuat să-i vorbească frumos și nu s-a certat cu el.',
      },
      {
        questionId: 'preaching-easy-67',
        stage: 'Vine la întruniri',
        text: 'Într-o zi ploioasă, soțul Georgetei a dus-o chiar el cu mașina la întrunire.',
      },
      {
        questionId: 'preaching-easy-113',
        stage: 'Predică',
        text: 'Georgeta a devenit vestitoare nebotezată. Soțul ei îi pregătește cina în serile acelea.',
      },
      {
        questionId: 'preaching-easy-98',
        stage: 'Botez',
        text: 'Georgeta s-a botezat, iar soțul ei a venit cu flori.',
      },
    ],
  },
  {
    id: 'alexandra',
    name: 'Alexandra',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-45',
        stage: 'Studiază',
        text: 'Alexandra, avocată, avea agenda plină. Ați început cu un sfert de oră, la telefon.',
      },
      {
        questionId: 'preaching-easy-90',
        stage: 'Studiază mai des',
        text: 'Alexandra a cerut ea însăși să studiați de două ori pe săptămână.',
      },
      {
        questionId: 'preaching-easy-43',
        stage: 'Vine la întruniri',
        text: 'Alexandra a refuzat un client bogat, ca să nu lipsească mereu de la întruniri.',
      },
      {
        questionId: 'preaching-easy-34',
        stage: 'Predică',
        text: 'Alexandra a devenit vestitoare nebotezată. Știe să pună întrebări bune.',
      },
      {
        questionId: 'preaching-easy-122',
        stage: 'Botez',
        text: 'Alexandra s-a botezat. Spune că a fost cea mai bună hotărâre din viața ei.',
      },
    ],
  },
  {
    id: 'rodica',
    name: 'Rodica',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-53',
        stage: 'Studiază',
        text: 'Rodica, învățătoare, își corectează singură răspunsurile și vrea să fie totul perfect.',
      },
      {
        questionId: 'preaching-easy-100',
        stage: 'Vine la întruniri',
        text: 'Rodica venea la întruniri, dar stătea mereu lângă ușă, gata să plece.',
      },
      {
        questionId: 'preaching-easy-11',
        stage: 'Dă un comentariu',
        text: 'Rodica a ridicat mâna cu inima cât un purice. Acum abia așteaptă să răspundă din nou.',
      },
      {
        questionId: 'preaching-easy-57',
        stage: 'Predică',
        text: 'Rodica a devenit vestitoare nebotezată și a înțeles că nu trebuie să fie perfectă.',
      },
      {
        questionId: 'preaching-easy-20',
        stage: 'Botez',
        text: 'Rodica s-a botezat, fără să-și mai facă griji că greșește ceva.',
      },
    ],
  },
  {
    id: 'ileana',
    name: 'Ileana',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-21',
        stage: 'Studiază',
        text: 'Ileana, de 86 de ani, locuiește într-un cămin. Îi citești cu voce tare, pentru că vede greu.',
      },
      {
        questionId: 'preaching-easy-115',
        stage: 'Ascultă întrunirile',
        text: 'Ileana ascultă întrunirile la telefon, împreună cu colega ei de cameră.',
      },
      {
        questionId: 'preaching-easy-37',
        stage: 'Predică',
        text: 'Ileana le vorbește despre Regat tuturor de la cămin, chiar și bucătăreselor.',
      },
      {
        questionId: 'preaching-easy-124',
        stage: 'Botez',
        text: 'Ileana s-a botezat în cada de la cămin, ajutată de două surori. Strălucea de bucurie.',
      },
    ],
  },
  {
    id: 'bianca',
    name: 'Bianca',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-77',
        stage: 'Studiază',
        text: 'Bianca, vânzătoare de flori, și-a pierdut mama. Ați început să vorbiți la cimitir.',
      },
      {
        questionId: 'preaching-easy-21',
        stage: 'Prinde speranță',
        text: 'Bianca a pus lângă poza mamei ei versetul despre înviere.',
      },
      {
        questionId: 'preaching-easy-63',
        stage: 'Lasă țigara',
        text: 'Bianca se apuca din nou de fumat la fiecare supărare. Când îi e greu, te sună acum pe tine.',
      },
      {
        questionId: 'preaching-easy-58',
        stage: 'Vine la întruniri',
        text: 'Bianca a plâns la prima cântare. Trei surori s-au așezat lângă ea.',
      },
      {
        questionId: 'preaching-easy-69',
        stage: 'Predică',
        text: 'Bianca a devenit vestitoare nebotezată și îi mângâie pe cei care au pierdut pe cineva.',
      },
      {
        questionId: 'preaching-easy-4',
        stage: 'Botez',
        text: 'Bianca s-a botezat. Abia așteaptă să-i povestească totul mamei ei.',
      },
    ],
  },
  {
    id: 'denisa',
    name: 'Denisa',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-68',
        stage: 'Studiază',
        text: 'Denisa, ospătăriță, se simțea goală după fiecare petrecere. A vrut să afle dacă există ceva mai bun.',
      },
      {
        questionId: 'preaching-easy-111',
        stage: 'Își alege prietenii',
        text: 'Gașca veche n-a mai sunat-o. Denisa a fost tristă o vreme, dar n-a rămas singură.',
      },
      {
        questionId: 'preaching-easy-95',
        stage: 'Vine la întruniri',
        text: 'Denisa a fost invitată la masă de trei familii în prima lună.',
      },
      {
        questionId: 'preaching-easy-83',
        stage: 'Predică',
        text: 'Denisa a devenit vestitoare nebotezată. O prietenă veche a întrebat-o de ce e atât de liniștită.',
      },
      {
        questionId: 'preaching-easy-116',
        stage: 'Botez',
        text: 'Denisa s-a botezat, iar prietena ei a venit și a cerut și ea un studiu.',
      },
    ],
  },
  {
    id: 'robert',
    name: 'Robert',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-23',
        stage: 'Studiază',
        text: 'Robert și-a pierdut serviciul și nu mai vedea nicio ieșire. Ați băut o cafea și ați deschis Biblia.',
      },
      {
        questionId: 'preaching-easy-44',
        stage: 'Se roagă',
        text: 'Robert se roagă pentru prima dată după mulți ani. A doua zi, un vecin i-a dat de lucru.',
      },
      {
        questionId: 'preaching-easy-45',
        stage: 'Vine la întruniri',
        text: 'Robert a primit un post cu ture în serile de întrunire. L-a refuzat și a găsit altul, mai modest.',
      },
      {
        questionId: 'preaching-easy-72',
        stage: 'Ajută pe alții',
        text: 'Robert îi duce mâncare unei familii la fel de strâmtorate cum era și el.',
      },
      {
        questionId: 'preaching-easy-50',
        stage: 'Predică',
        text: 'Robert a devenit vestitor nebotezat. Îi înțelege bine pe cei care au griji.',
      },
      {
        questionId: 'preaching-easy-60',
        stage: 'Botez',
        text: 'Robert s-a botezat. Are mai puțin decât înainte și este mai liniștit ca oricând.',
      },
    ],
  },
  {
    id: 'liviu',
    name: 'Liviu',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-110',
        stage: 'Studiază',
        text: 'Liviu își crește singur cei doi copii. Studiați seara, cu desene și creioane pe masă.',
      },
      {
        questionId: 'preaching-easy-81',
        stage: 'Are răbdare',
        text: 'Liviu nu mai ridică vocea când copiii varsă laptele. Ei au observat primii.',
      },
      {
        questionId: 'preaching-easy-82',
        stage: 'Vine la întruniri',
        text: 'Liviu ajunge la întrunire cu un copil de fiecare mână și cu șosete desperecheate. Este primit cu brațele deschise.',
      },
      {
        questionId: 'preaching-easy-91',
        stage: 'Predică',
        text: 'Liviu a devenit vestitor nebotezat. Fetița lui le povestește tuturor cum va fi în Paradis.',
      },
      {
        questionId: 'preaching-easy-55',
        stage: 'Botez',
        text: 'Liviu s-a botezat, iar copiii lui au strigat de bucurie mai tare ca toată sala.',
      },
    ],
  },
  {
    id: 'victor',
    name: 'Victor',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-66',
        stage: 'Studiază',
        text: 'Victor, pensionar, se certa de ani de zile cu vecinul pentru un gard. Ai început cu acest verset.',
      },
      {
        questionId: 'preaching-easy-71',
        stage: 'Ascultă sfatul',
        text: 'Lui Victor nu-i place să i se spună ce să facă. A tăcut o săptămână, apoi te-a chemat înapoi.',
      },
      {
        questionId: 'preaching-easy-79',
        stage: 'Se împacă',
        text: 'Victor a bătut la poarta vecinului cu o sticlă de suc. Gardul l-au reparat împreună.',
      },
      {
        questionId: 'preaching-easy-88',
        stage: 'Vine la întruniri',
        text: 'Victor vine la întruniri cu pălăria cea bună și ajunge mereu primul.',
      },
      {
        questionId: 'preaching-easy-37',
        stage: 'Predică',
        text: 'Victor a devenit vestitor nebotezat. Prima ușă la care a mers a fost a vecinului.',
      },
      {
        questionId: 'preaching-easy-122',
        stage: 'Botez',
        text: 'Victor s-a botezat la 74 de ani. Vecinul a venit și el, în primul rând.',
      },
    ],
  },
  {
    id: 'carmen',
    name: 'Carmen',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-54',
        stage: 'Studiază',
        text: 'Carmen, asistentă medicală, vede zilnic suferință. Credea că Dumnezeu o trimite.',
      },
      {
        questionId: 'preaching-easy-124',
        stage: 'Nu renunță',
        text: 'Carmen a adormit la studiu, după o tură de noapte. Acum studiați câte zece minute, când poate.',
      },
      {
        questionId: 'preaching-easy-17',
        stage: 'Vine la întruniri',
        text: 'Carmen schimbă ture cu o colegă ca să ajungă la întruniri. Uneori vine direct de la spital.',
      },
      {
        questionId: 'preaching-easy-119',
        stage: 'Predică',
        text: 'Carmen a devenit vestitoare nebotezată. Versetul acesta o ajută și pe ea în zilele grele.',
      },
      {
        questionId: 'preaching-easy-49',
        stage: 'Botez',
        text: 'Carmen s-a botezat într-o sâmbătă, iar luni colegele i-au pus o mie de întrebări.',
      },
    ],
  },
  {
    id: 'daria',
    name: 'Daria',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-24',
        stage: 'Studiază',
        text: 'Daria, elevă, le-a cerut voie părinților să studieze. Mama ei stă uneori și ascultă.',
      },
      {
        questionId: 'preaching-easy-118',
        stage: 'Ajută acasă',
        text: 'Daria spală vasele fără să i se spună. Părinții au devenit curioși ce învață.',
      },
      {
        questionId: 'preaching-easy-68',
        stage: 'Ia atitudine',
        text: 'Colegii au râs de Daria la școală. Ea le-a explicat calm ce crede, iar o fată a apărat-o.',
      },
      {
        questionId: 'preaching-easy-111',
        stage: 'Vine la întruniri',
        text: 'Daria vine la întruniri, iar într-o duminică i-a adus și pe părinți.',
      },
      {
        questionId: 'preaching-easy-101',
        stage: 'Predică',
        text: 'Daria a devenit vestitoare nebotezată. La ora de biologie a vorbit despre Creator.',
      },
      {
        questionId: 'preaching-easy-40',
        stage: 'Botez',
        text: 'Daria s-a botezat. Hotărârea a fost a ei, iar părinții au fost mândri.',
      },
    ],
  },
  {
    id: 'elena',
    name: 'Elena',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-105',
        stage: 'Studiază',
        text: 'Elena își cunoaște bine Biblia și are multe întrebări. Ați căutat răspunsul chiar în Biblia ei.',
      },
      {
        questionId: 'preaching-easy-123',
        stage: 'Cercetează singură',
        text: 'Elena a stat o lună pe gânduri. Nu te-ai grăbit, iar ea a comparat fiecare verset.',
      },
      {
        questionId: 'preaching-easy-108',
        stage: 'Renunță la icoane',
        text: 'Elenei i-a fost greu să renunțe la icoana de la bunica ei. A hotărât singură, după ce s-a rugat.',
      },
      {
        questionId: 'preaching-easy-90',
        stage: 'Vine la întruniri',
        text: 'La întrunire, Elena caută fiecare verset și notează tot.',
      },
      {
        questionId: 'preaching-easy-106',
        stage: 'Predică',
        text: 'Elena a devenit vestitoare nebotezată. Răspunde frumos celor care cred ce credea și ea.',
      },
      {
        questionId: 'preaching-easy-99',
        stage: 'Botez',
        text: 'Elena s-a botezat. Spune că a căutat adevărul douăzeci de ani.',
      },
    ],
  },
];
