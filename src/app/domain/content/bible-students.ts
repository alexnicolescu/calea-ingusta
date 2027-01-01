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
        questionId: 'preaching-easy-17',
        stage: 'Își face timp',
        text: 'Tudor amâna des studiul: ba meciul, ba grătarul. I-ai propus altă oră și de atunci nu mai lipsește.',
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
        questionId: 'preaching-easy-81',
        stage: 'Conduce calm',
        text: 'Costel claxona și striga la toți șoferii. Acum numără până la zece și îi lasă să treacă.',
      },
      {
        questionId: 'preaching-easy-22',
        stage: 'Predică',
        text: 'La prima ușă, Costel a uitat tot ce pregătise. Ai continuat tu, iar la a doua a vorbit el.',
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
        questionId: 'preaching-easy-64',
        stage: 'Nu dă înapoi',
        text: 'Colegele au întrebat-o pe Camelia dacă a intrat într-o sectă. Le-a arătat în Biblie ce citește.',
      },
      {
        questionId: 'preaching-easy-112',
        stage: 'Vine la întruniri',
        text: 'Camelia a venit la întrunire chiar în prima săptămână și a rămas până s-au stins luminile.',
      },
      {
        questionId: 'preaching-easy-41',
        stage: 'Predică',
        text: 'Camelia le-a vorbit tuturor rudelor. Una a închis telefonul, alta a rămas la povești o oră.',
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
        questionId: 'preaching-easy-113',
        stage: 'Are răbdare',
        text: 'Ramona ridica vocea când era obosită. Acum iese întâi un minut pe balcon.',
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
        text: 'Teodora a bătut la o ușă și i-a deschis clienta ei cea mai pretențioasă. A fost invitată la cafea.',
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
        text: 'Mirela a stat lângă o femeie în doliu și a citit un singur verset. A fost de ajuns.',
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
        text: 'Anca a pus o Biblie pe masă, la bibliotecă, și a așteptat. A treia zi a întrebat-o cineva.',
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
        text: 'Ovidiu ține o Biblie lângă scaun. Un client a întrebat de ea și a coborât două străzi mai târziu.',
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
        text: 'Când Georgeta pleacă în predicare, soțul ei îi pune mănuși și ceai cald în geantă.',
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
        text: 'Alexandra era obișnuită să câștige orice discuție. În predicare a învățat să asculte.',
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
  {
    id: 'radu',
    name: 'Radu',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-89',
        stage: 'Vine la sală',
        text: 'Radu a intrat la sală doar ca s-o aducă pe mama lui. L-a mirat că oameni din popoare diferite se îmbrățișau.',
      },
      {
        questionId: 'preaching-easy-25',
        stage: 'Studiază',
        text: 'Radu a cerut un studiu, dar te contrazicea la fiecare pagină. L-ai ascultat până la capăt, fără să te superi.',
      },
      {
        questionId: 'preaching-easy-85',
        stage: 'Scapă de prejudecăți',
        text: 'Radu l-a ajutat să se mute pe un vecin străin, pe care înainte nici nu-l saluta.',
      },
      {
        questionId: 'preaching-easy-49',
        stage: 'Nu se dă bătut',
        text: 'Prietenii vechi l-au numit trădător. Radu a lipsit două săptămâni, apoi te-a sunat el.',
      },
      {
        questionId: 'preaching-easy-27',
        stage: 'Predică',
        text: 'Radu a învățat să salute în trei limbi. Acum vorbește cu oameni pe care altădată îi ocolea.',
      },
      {
        questionId: 'preaching-easy-31',
        stage: 'Botez',
        text: 'Radu s-a botezat. Primul care l-a îmbrățișat a fost vecinul străin.',
      },
    ],
  },
  {
    id: 'gabriel',
    name: 'Gabriel',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-40',
        stage: 'Studiază',
        text: 'Gabriel, șofer de tir, este plecat săptămâni întregi. Studiați prin video, el fiind mereu în altă parcare.',
      },
      {
        questionId: 'preaching-easy-94',
        stage: 'Nu renunță',
        text: 'Trei luni la rând, Gabriel a reușit să studieze doar de două ori. I-ai păstrat totuși seara de joi.',
      },
      {
        questionId: 'preaching-easy-41',
        stage: 'Caută sala',
        text: 'Unde oprește duminica, Gabriel caută o sală a Regatului. A fost la întruniri în cinci țări.',
      },
      {
        questionId: 'preaching-easy-45',
        stage: 'Schimbă cursele',
        text: 'Gabriel a ales curse mai scurte și un salariu mai mic. În sfârșit are congregația lui.',
      },
      {
        questionId: 'preaching-easy-10',
        stage: 'Predică',
        text: 'La coada de la vamă, Gabriel le vorbește celorlalți șoferi. Acum este vestitor nebotezat.',
      },
      {
        questionId: 'preaching-easy-26',
        stage: 'Botez',
        text: 'Gabriel s-a botezat la congres. În parcare erau două tiruri: veniseră colegii să-l vadă.',
      },
    ],
  },
  {
    id: 'horia',
    name: 'Horia',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-74',
        stage: 'Scrie din nou',
        text: 'Horia studiase acum douăzeci de ani și se oprise. Îi era rușine, dar ți-a scris un mesaj.',
      },
      {
        questionId: 'preaching-easy-116',
        stage: 'Reia studiul',
        text: 'Horia și-a găsit cartea veche, cu notițe de atunci. Ați luat-o de la început, fără grabă.',
      },
      {
        questionId: 'preaching-easy-112',
        stage: 'Revine la întruniri',
        text: 'În sală, un frate în vârstă l-a recunoscut pe Horia. Nu uitase niciodată cum îl cheamă.',
      },
      {
        questionId: 'preaching-easy-100',
        stage: 'Trece de un hop',
        text: 'Horia voia să se oprească iar, exact unde se oprise prima dată. De data asta ți-a spus ce îl apasă.',
      },
      {
        questionId: 'preaching-easy-22',
        stage: 'Predică',
        text: 'Horia îi caută pe cei care au studiat cândva și s-au oprit. Știe ce să le spună.',
      },
      {
        questionId: 'preaching-easy-98',
        stage: 'Botez',
        text: 'Horia s-a botezat după douăzeci de ani. Unele semințe cresc mai încet.',
      },
    ],
  },
  {
    id: 'sorin',
    name: 'Sorin',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-82',
        stage: 'Studiază',
        text: 'Sorin, instalator, înjura la fiecare țeavă spartă. Voia să vorbească altfel în fața copiilor.',
      },
      {
        questionId: 'preaching-easy-67',
        stage: 'Vorbește frumos',
        text: 'Sorin pune o monedă în borcan de câte ori îi scapă o înjurătură. Prima lună s-a umplut. Acum este gol.',
      },
      {
        questionId: 'preaching-easy-15',
        stage: 'Vine la întruniri',
        text: 'Sorin a ajuns la întrunire în salopetă, direct de la o urgență. Nimeni nu s-a uitat la haine.',
      },
      {
        questionId: 'preaching-easy-83',
        stage: 'Lucrează cinstit',
        text: 'Sorin le dă acum chitanță tuturor clienților. Câștigă mai puțin, dar doarme bine.',
      },
      {
        questionId: 'preaching-easy-50',
        stage: 'Predică',
        text: 'Un client vechi nu l-a recunoscut pe Sorin după cum vorbea. L-a întrebat ce s-a schimbat.',
      },
      {
        questionId: 'preaching-easy-85',
        stage: 'Botez',
        text: 'Sorin s-a botezat. Copiii au cumpărat înghețată pentru toți cu banii din borcan.',
      },
    ],
  },
  {
    id: 'mihai',
    name: 'Mihai',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-46',
        stage: 'Studiază',
        text: 'Mihai, programator, citea știri pe telefon până la trei noaptea. Studiați cu telefoanele în altă cameră.',
      },
      {
        questionId: 'preaching-easy-7',
        stage: 'Se roagă',
        text: 'Lui Mihai i se părea ciudat să vorbească cu cineva pe care nu-l vede. A început cu un simplu „mulțumesc”.',
      },
      {
        questionId: 'preaching-easy-17',
        stage: 'Lasă telefonul',
        text: 'Mihai și-a pus telefonul la încărcat în bucătărie. De două ori s-a dus noaptea după el, apoi s-a obișnuit.',
      },
      {
        questionId: 'preaching-easy-111',
        stage: 'Vine în sală',
        text: 'O jumătate de an, Mihai a urmărit întrunirile de acasă. Când a venit în sală, a rămas o oră de vorbă.',
      },
      {
        questionId: 'preaching-easy-88',
        stage: 'Predică',
        text: 'Mihai este tăcut, dar știe să asculte. La uși, oamenii îi spun lucruri pe care nu le spun altora.',
      },
      {
        questionId: 'preaching-easy-70',
        stage: 'Botez',
        text: 'Mihai s-a botezat. Telefonul i l-ai ținut tu.',
      },
    ],
  },
  {
    id: 'aurel',
    name: 'Aurel',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-73',
        stage: 'Studiază',
        text: 'Aurel, acordeonist, îi înveselea pe toți la nunți, dar acasă era trist. Studiați lunea, în ziua lui liberă.',
      },
      {
        questionId: 'preaching-easy-109',
        stage: 'Alege petrecerile',
        text: 'Aurel nu mai cântă la petreceri unde se bea fără măsură. A pierdut clienți și era să se răzgândească.',
      },
      {
        questionId: 'preaching-easy-44',
        stage: 'Strânge cureaua',
        text: 'A fost o iarnă grea. Aurel a dat lecții de acordeon și a descoperit că îi place să predea.',
      },
      {
        questionId: 'preaching-easy-112',
        stage: 'Vine la întruniri',
        text: 'Aurel vine și în weekend la întruniri. La cântări, toți îi aud vocea.',
      },
      {
        questionId: 'preaching-easy-22',
        stage: 'Predică',
        text: 'Aurel îi cunoaște pe toți din trei sate și toți îl primesc în casă. Este un vestitor nebotezat fericit.',
      },
      {
        questionId: 'preaching-easy-93',
        stage: 'Botez',
        text: 'Aurel s-a botezat. Seara a cântat la acordeon, iar de data asta se bucura și el.',
      },
    ],
  },
  {
    id: 'nicoleta',
    name: 'Nicoleta',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-83',
        stage: 'Studiază',
        text: 'Nicoleta, agent imobiliar, spunea mici minciuni ca să vândă. Întrebarea ei te-a luat prin surprindere.',
      },
      {
        questionId: 'preaching-easy-38',
        stage: 'Spune adevărul',
        text: 'Nicoleta i-a spus unui cumpărător că pivnița se inundă. A pierdut vânzarea, dar omul i-a trimis alți clienți.',
      },
      {
        questionId: 'preaching-easy-12',
        stage: 'Vine la întruniri',
        text: 'Nicoleta a venit de trei ori și de fiecare dată a găsit un motiv să plece devreme. A patra oară a rămas.',
      },
      {
        questionId: 'preaching-easy-90',
        stage: 'Întreabă mult',
        text: 'Nicoleta verifică tot ce aude, ca pe un contract. Ai recunoscut când n-ai știut și ați căutat împreună.',
      },
      {
        questionId: 'preaching-easy-50',
        stage: 'Predică',
        text: 'Nicoleta a devenit vestitoare nebotezată. Spune că e mai ușor să vorbești când nu ai nimic de ascuns.',
      },
      {
        questionId: 'preaching-easy-63',
        stage: 'Botez',
        text: 'Nicoleta s-a botezat. A venit și cumpărătorul cu pivnița.',
      },
    ],
  },
  {
    id: 'irina',
    name: 'Irina',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-98',
        stage: 'Pune o întrebare',
        text: 'Irina nu voia să audă de Biblie, deși soțul ei este Martor de zece ani. Într-o zi te-a întrebat ea ceva.',
      },
      {
        questionId: 'preaching-easy-90',
        stage: 'Studiază',
        text: 'Irina a vrut să studieze cu tine, nu cu soțul ei. El n-a zis nimic, dar în ziua aceea a spălat vasele fluierând.',
      },
      {
        questionId: 'preaching-easy-6',
        stage: 'Vorbește cu soțul',
        text: 'Irina și soțul ei se certau des pe aceeași temă. Acum citesc seara câte un verset împreună.',
      },
      {
        questionId: 'preaching-easy-48',
        stage: 'Vine la întruniri',
        text: 'Irina venea o dată pe an, la Comemorare. Acum are locul ei, pe rândul al treilea.',
      },
      {
        questionId: 'preaching-easy-47',
        stage: 'Predică',
        text: 'Irina îi înțelege pe cei care spun „nu mă interesează”. Așa spunea și ea.',
      },
      {
        questionId: 'preaching-easy-20',
        stage: 'Botez',
        text: 'Irina s-a botezat. Soțul ei n-a putut să cânte cântarea până la capăt, de emoție.',
      },
    ],
  },
  {
    id: 'magda',
    name: 'Magda',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-86',
        stage: 'Studiază',
        text: 'Magda are atacuri de panică și iese rar din casă. Studiați pe balcon, la o cană de ceai.',
      },
      {
        questionId: 'preaching-easy-23',
        stage: 'Primește ajutor',
        text: 'Magda merge și la medic. Într-o zi grea, ai stat lângă ea fără să spui nimic.',
      },
      {
        questionId: 'preaching-easy-115',
        stage: 'Vine la întruniri',
        text: 'Prima dată, Magda a stat zece minute la întrunire. A doua oară, douăzeci. Acum rămâne până la sfârșit.',
      },
      {
        questionId: 'preaching-easy-124',
        stage: 'Scrie scrisori',
        text: 'Magda predică prin scrisori. Cineva i-a răspuns, iar ea a citit scrisoarea de cinci ori.',
      },
      {
        questionId: 'preaching-easy-11',
        stage: 'Predică',
        text: 'Magda a mers cu tine la o singură ușă și apoi acasă. Luna următoare, la trei.',
      },
      {
        questionId: 'preaching-easy-100',
        stage: 'Botez',
        text: 'Magda s-a botezat dimineața devreme, când era puțină lume. A spus că nu i-a fost frică.',
      },
    ],
  },
  {
    id: 'valeria',
    name: 'Valeria',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-5',
        stage: 'Studiază',
        text: 'Valeria cânta de ani de zile în corul bisericii. A rămas uimită când a citit cine va trăi pe pământ.',
      },
      {
        questionId: 'preaching-easy-105',
        stage: 'Compară',
        text: 'Valeria a întrebat și la biserică, și pe tine. A scris răspunsurile pe două coloane.',
      },
      {
        questionId: 'preaching-easy-108',
        stage: 'Ia o hotărâre',
        text: 'Valeria a ieșit din cor. I-a fost dor de colege, dar nu mai putea cânta ce nu mai credea.',
      },
      {
        questionId: 'preaching-easy-16',
        stage: 'Vine la întruniri',
        text: 'La prima întrunire, Valeria nu știa nicio cântare. La a treia le exersase pe toate acasă.',
      },
      {
        questionId: 'preaching-easy-106',
        stage: 'Predică',
        text: 'Valeria s-a întâlnit la o ușă cu o colegă din cor. Au vorbit o oră, pe scări.',
      },
      {
        questionId: 'preaching-easy-122',
        stage: 'Botez',
        text: 'Valeria s-a botezat. Trei dintre colegele din cor au venit s-o vadă.',
      },
    ],
  },
  {
    id: 'petronela',
    name: 'Petronela',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-13',
        stage: 'Studiază',
        text: 'Petronela îngrijește singură de mama ei bolnavă. Studiați lângă pat, iar mama ascultă și ea.',
      },
      {
        questionId: 'preaching-easy-124',
        stage: 'Primește ajutor',
        text: 'Petronelei îi era greu să ceară ajutor. Acum surorile din congregație stau pe rând cu mama ei.',
      },
      {
        questionId: 'preaching-easy-46',
        stage: 'Vine la întruniri',
        text: 'O dată vine Petronela la sală, o dată ascultă de acasă, cu mama ei, la telefon.',
      },
      {
        questionId: 'preaching-easy-119',
        stage: 'Predică',
        text: 'Petronela le vorbește asistentelor și celor din sala de așteptare. Acolo își petrece zilele.',
      },
      {
        questionId: 'preaching-easy-91',
        stage: 'Botez',
        text: 'Petronela s-a botezat. Mama ei a privit totul pe telefon și a vrut să vadă încă o dată.',
      },
    ],
  },
  {
    id: 'tatiana',
    name: 'Tatiana',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-9',
        stage: 'Studiază',
        text: 'Tatiana, bucătăreasă la o grădiniță, e o fire aprinsă. Râde tare și se supără repede.',
      },
      {
        questionId: 'preaching-easy-56',
        stage: 'Vine la întruniri',
        text: 'Tatiana a venit la întrunire și din prima zi știa numele tuturor.',
      },
      {
        questionId: 'preaching-easy-96',
        stage: 'Trece peste supărare',
        text: 'Cineva de la sală i-a spus o vorbă nepotrivită și Tatiana n-a mai venit o lună. Ai ascultat-o și n-ai grăbit-o.',
      },
      {
        questionId: 'preaching-easy-42',
        stage: 'Iartă',
        text: 'Tatiana s-a întors și a vorbit cu sora care o supărase. Acum gătesc împreună.',
      },
      {
        questionId: 'preaching-easy-113',
        stage: 'Predică',
        text: 'La o ușă, un om a strigat la Tatiana. Ea a respirat adânc și i-a urat o zi bună.',
      },
      {
        questionId: 'preaching-easy-97',
        stage: 'Botez',
        text: 'Tatiana s-a botezat. Sora cu care se certase îi ținea prosopul.',
      },
    ],
  },
  {
    id: 'bogdan',
    name: 'Bogdan',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-79',
        stage: 'Vine în ultimul rând',
        text: 'Bogdan, bodyguard, nu voia să studieze, dar îi plăcea la sală. Venea târziu și stătea lângă ușă.',
      },
      {
        questionId: 'preaching-easy-65',
        stage: 'Cere un studiu',
        text: 'Un prieten de-al lui Bogdan a ajuns la spital după o bătaie. A doua zi, Bogdan ți-a cerut el un studiu.',
      },
      {
        questionId: 'preaching-easy-81',
        stage: 'Se stăpânește',
        text: 'Un șofer l-a înjurat. Bogdan a coborât din mașină, a respirat adânc și s-a urcat înapoi.',
      },
      {
        questionId: 'preaching-easy-45',
        stage: 'Schimbă munca',
        text: 'Bogdan și-a găsit de lucru într-un depozit. Câștigă mai puțin, dar nu mai pleacă la muncă pregătit de ceartă.',
      },
      {
        questionId: 'preaching-easy-113',
        stage: 'Predică',
        text: 'Bogdan vorbește încet și zâmbește mult, ca oamenii să nu se sperie de cât este de mare.',
      },
      {
        questionId: 'preaching-easy-85',
        stage: 'Botez',
        text: 'Bogdan s-a botezat. Spune că încă lucrează la răbdare, dar acum știe cum.',
      },
    ],
  },
  {
    id: 'felix',
    name: 'Felix',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-1',
        stage: 'Studiază',
        text: 'Felix studia ca să-i facă pe plac soției. Răspundea numai cu „da” și „nu”.',
      },
      {
        questionId: 'preaching-easy-111',
        stage: 'Se întoarce',
        text: 'Lui Felix nu i-a plăcut un verset despre prieteni și a oprit studiul. După un an, te-a sunat el.',
      },
      {
        questionId: 'preaching-easy-71',
        stage: 'Primește sfatul',
        text: 'Felix a recunoscut că versetul acela avea dreptate. A râs și a spus că îi trebuise un an ca să-l citească până la capăt.',
      },
      {
        questionId: 'preaching-easy-4',
        stage: 'Vine la întruniri',
        text: 'La sală, Felix s-a împrietenit cu un frate pasionat de pescuit, ca el.',
      },
      {
        questionId: 'preaching-easy-22',
        stage: 'Predică',
        text: 'Felix știe cum e să spui „nu”. Nu se supără când îl refuză cineva.',
      },
      {
        questionId: 'preaching-easy-26',
        stage: 'Botez',
        text: 'Felix s-a botezat, iar soția lui a plâns de bucurie. Se rugase pentru el ani la rând.',
      },
    ],
  },
  {
    id: 'nicu',
    name: 'Nicu',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-20',
        stage: 'Studiază',
        text: 'Nicu încercase de multe ori să se lase de droguri și nu mai credea că se poate. A vrut totuși să asculte.',
      },
      {
        questionId: 'preaching-easy-18',
        stage: 'Cunoaște un frate',
        text: 'La sală, Nicu a cunoscut un frate care trecuse prin același lucru. „Poți și tu”, i-a spus.',
      },
      {
        questionId: 'preaching-easy-124',
        stage: 'Renunță la droguri',
        text: 'Lui Nicu i-a luat mai mult de un an. A mers și la medic, iar în zilele grele te-a sunat, nu s-a ascuns.',
      },
      {
        questionId: 'preaching-easy-111',
        stage: 'Schimbă anturajul',
        text: 'Nicu și-a schimbat numărul de telefon. Câteva luni, singurul care l-a sunat ai fost tu. Apoi, și alții.',
      },
      {
        questionId: 'preaching-easy-93',
        stage: 'Predică',
        text: 'Nicu a devenit vestitor nebotezat. Mama lui le arată vecinelor cum arată acum băiatul ei.',
      },
      {
        questionId: 'preaching-easy-28',
        stage: 'Botez',
        text: 'Nicu s-a botezat. Fratele care îi spusese „poți și tu” stătea în primul rând.',
      },
    ],
  },
  {
    id: 'viorel',
    name: 'Viorel',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-100',
        stage: 'Studiază',
        text: 'Viorel se bâlbâie și vorbește puțin. La început îți scria răspunsurile pe o foaie.',
      },
      {
        questionId: 'preaching-easy-7',
        stage: 'Se roagă cu voce tare',
        text: 'Viorel s-a rugat cu voce tare pentru prima dată. A durat mult. Nu l-ai ajutat cu niciun cuvânt.',
      },
      {
        questionId: 'preaching-easy-112',
        stage: 'Vine la întruniri',
        text: 'Viorel se temea că îl va întreba cineva cum îl cheamă. L-au întrebat doisprezece și toți au așteptat răspunsul.',
      },
      {
        questionId: 'preaching-easy-11',
        stage: 'Dă un comentariu',
        text: 'Viorel a răspuns la întrunire cu un singur cuvânt. O soră din față s-a întors și i-a zâmbit.',
      },
      {
        questionId: 'preaching-easy-116',
        stage: 'Predică',
        text: 'Viorel citește un verset rar și clar. Oamenii îl ascultă tocmai pentru că nu se grăbește.',
      },
      {
        questionId: 'preaching-easy-53',
        stage: 'Botez',
        text: 'La întrebările de dinainte de botez, Viorel a spus „Da!” tare și dintr-odată.',
      },
    ],
  },
  {
    id: 'cristi',
    name: 'Cristi',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-57',
        stage: 'Studiază pe bune',
        text: 'Cristi a crescut la sală, cu părinți Martori, dar studia fiindcă așa se făcea. Ți-a spus-o pe față.',
      },
      {
        questionId: 'preaching-easy-102',
        stage: 'Se convinge singur',
        text: 'Cristi și-a scris toate îndoielile pe o listă. Ați luat-o pe rând, fără grabă, câteva luni.',
      },
      {
        questionId: 'preaching-easy-68',
        stage: 'Spune cine este',
        text: 'La școală, Cristi ascundea unde merge joi seara. Într-o zi i-a spus unui coleg. N-a râs nimeni.',
      },
      {
        questionId: 'preaching-easy-23',
        stage: 'Nu dă înapoi',
        text: 'Echipa lui Cristi avea meciuri chiar la ora întrunirii. A vorbit cu antrenorul și a pierdut locul de titular.',
      },
      {
        questionId: 'preaching-easy-116',
        stage: 'Predică',
        text: 'Cristi le vorbește altora despre ce a verificat el însuși, nu despre ce au spus părinții.',
      },
      {
        questionId: 'preaching-easy-29',
        stage: 'Botez',
        text: 'Cristi s-a botezat. N-a fost hotărârea părinților, a fost a lui.',
      },
    ],
  },
  {
    id: 'ioana',
    name: 'Ioana',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-92',
        stage: 'Studiază',
        text: 'Ioana îngrijește câini fără stăpân și spunea că îi plac mai mult decât oamenii. A întrebat de animale.',
      },
      {
        questionId: 'preaching-easy-96',
        stage: 'Prinde încredere',
        text: 'Ioana fusese înșelată de prieteni. A trecut o jumătate de an până te-a invitat în casă.',
      },
      {
        questionId: 'preaching-easy-17',
        stage: 'Vine la întruniri',
        text: 'Ioana venea, asculta și pleca prima. Într-o seară a rămas să ajute la curățenie.',
      },
      {
        questionId: 'preaching-easy-42',
        stage: 'Lasă supărarea',
        text: 'Ioana i-a scris unei vechi prietene, fără să-i ceară nimic. Prietena i-a răspuns după trei săptămâni.',
      },
      {
        questionId: 'preaching-easy-67',
        stage: 'Predică',
        text: 'Pe Ioana o opresc pe stradă toți cei cu câini. Discuțiile încep singure.',
      },
      {
        questionId: 'preaching-easy-91',
        stage: 'Botez',
        text: 'Ioana s-a botezat. Spune că îi plac și oamenii acum, mai ales cei din sală.',
      },
    ],
  },
  {
    id: 'lavinia',
    name: 'Lavinia',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-59',
        stage: 'Studiază',
        text: 'Lavinia număra aprecierile la fiecare poză și ștergea pozele cu prea puține.',
      },
      {
        questionId: 'preaching-easy-15',
        stage: 'Vede ce contează',
        text: 'Lavinia a citit că Iehova o iubește așa cum este. A lăsat telefonul jos și a tăcut mult.',
      },
      {
        questionId: 'preaching-easy-60',
        stage: 'Își face ordine',
        text: 'Lavinia a închis două conturi. Prima săptămână i-a venit de zeci de ori să intre la loc.',
      },
      {
        questionId: 'preaching-easy-58',
        stage: 'Vine la întruniri',
        text: 'La sală n-a întrebat-o nimeni câți urmăritori are. Lavinia s-a mirat și s-a simțit bine.',
      },
      {
        questionId: 'preaching-easy-50',
        stage: 'Predică',
        text: 'Câteva fete care o urmăreau au întrebat-o unde a dispărut. Lavinia le-a povestit.',
      },
      {
        questionId: 'preaching-easy-73',
        stage: 'Botez',
        text: 'Lavinia s-a botezat. Are o singură poză de atunci și o păstrează pentru ea.',
      },
    ],
  },
  {
    id: 'mioara',
    name: 'Mioara',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-2',
        stage: 'Studiază',
        text: 'Mioara făcea pomeni de ani de zile pentru mama ei și se temea că nu face destul.',
      },
      {
        questionId: 'preaching-easy-16',
        stage: 'Lasă pomenile',
        text: 'Mioara le-a spus rudelor că nu mai face pomeni. Sora ei n-a mai vorbit cu ea două luni.',
      },
      {
        questionId: 'preaching-easy-80',
        stage: 'Caută pacea',
        text: 'Mioara i-a dus surorii ei prăjituri în fiecare sâmbătă. La a șaptea vizită, sora a pus de cafea.',
      },
      {
        questionId: 'preaching-easy-21',
        stage: 'Vine la întruniri',
        text: 'Mioara a plâns la o cuvântare despre înviere. De data asta, de ușurare.',
      },
      {
        questionId: 'preaching-easy-69',
        stage: 'Predică',
        text: 'Mioara știe ce să le spună celor în doliu: puțin, și din Biblie.',
      },
      {
        questionId: 'preaching-easy-5',
        stage: 'Botez',
        text: 'Mioara s-a botezat. Sora ei a venit cu un buchet și cu o întrebare despre Biblie.',
      },
    ],
  },
  {
    id: 'steluta',
    name: 'Steluța',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-44',
        stage: 'Studiază',
        text: 'Steluța îngrijește o bătrână în Italia și le trimite bani copiilor. Ați început să studiați prin video.',
      },
      {
        questionId: 'preaching-easy-115',
        stage: 'Găsește o sală',
        text: 'Steluța se simțea singură printre străini. Ai căutat cu ea o congregație în limba română, aproape de casă.',
      },
      {
        questionId: 'preaching-easy-46',
        stage: 'Cere timp liber',
        text: 'Steluța n-avea liber duminica. A cerut trei ore în loc de un salariu mai mare și le-a primit.',
      },
      {
        questionId: 'preaching-easy-6',
        stage: 'Vorbește acasă',
        text: 'La telefon, Steluța și soțul ei vorbeau numai despre bani. Acum citesc și câte un verset.',
      },
      {
        questionId: 'preaching-easy-31',
        stage: 'Predică',
        text: 'Steluța le vorbește în parc altor îngrijitoare. Multe sunt la fel de singure cum era ea.',
      },
      {
        questionId: 'preaching-easy-41',
        stage: 'Botez',
        text: 'Steluța s-a botezat la un congres în Italia. Copiii au urmărit de acasă și au aplaudat la ecran.',
      },
    ],
  },
  {
    id: 'andra',
    name: 'Andra',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-74',
        stage: 'Răspunde la mesaj',
        text: 'Andra a crescut cu o mamă Martoră și a plecat de acasă supărată pe toate. Zece ani n-a vrut să audă.',
      },
      {
        questionId: 'preaching-easy-18',
        stage: 'Studiază',
        text: 'Mama ei îi scria scurt, fără reproșuri. Andra a cerut un studiu, dar cu altcineva, nu cu ea.',
      },
      {
        questionId: 'preaching-easy-38',
        stage: 'Își schimbă viața',
        text: 'Andra s-a mutat singură și a luat-o de la capăt. I-a fost greu, mai ales seara.',
      },
      {
        questionId: 'preaching-easy-4',
        stage: 'Vine la sală',
        text: 'În sală, Andra s-a oprit la intrare. O soră i-a ținut locul, fără nicio întrebare.',
      },
      {
        questionId: 'preaching-easy-47',
        stage: 'Predică',
        text: 'Andra îi înțelege pe cei care au plecat. Nu-i grăbește.',
      },
      {
        questionId: 'preaching-easy-20',
        stage: 'Botez',
        text: 'Andra s-a botezat. Mama ei i-a păstrat zece ani cartea de cântări.',
      },
    ],
  },
  {
    id: 'mitica',
    name: 'Mitică',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-44',
        stage: 'Studiază',
        text: 'Mitică dormea în parc, după ani de băutură și datorii. Ați vorbit pe o bancă, despre păsări și despre Iehova.',
      },
      {
        questionId: 'preaching-easy-83',
        stage: 'Spune adevărul',
        text: 'Mitică îl mințise ani de zile pe tatăl lui. I-a scris ce s-a întâmplat cu adevărat.',
      },
      {
        questionId: 'preaching-easy-37',
        stage: 'Își caută de lucru',
        text: 'La primele interviuri, Mitică a mers fără chef. La al nouălea s-a bărbierit și a fost angajat.',
      },
      {
        questionId: 'preaching-easy-115',
        stage: 'Vine la întruniri',
        text: 'Mitică se așeza lângă ieșire, din cauza hainelor. Un frate i-a adus un sacou și n-a spus nimănui.',
      },
      {
        questionId: 'preaching-easy-28',
        stage: 'Predică',
        text: 'Mitică se oprește la fiecare bancă din parc. Știe cum e să treacă toți pe lângă tine.',
      },
      {
        questionId: 'preaching-easy-4',
        stage: 'Botez',
        text: 'Mitică s-a botezat. Tatăl lui a venit cu trenul, de la trei sute de kilometri.',
      },
    ],
  },
  {
    id: 'petrica',
    name: 'Petrică',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-24',
        stage: 'Studiază',
        text: 'Petrică trăia pentru sala de lupte. L-a mirat un coleg Martor, care era și puternic, și blând.',
      },
      {
        questionId: 'preaching-easy-85',
        stage: 'Își pune întrebări',
        text: 'Petrică a citit ce simte Iehova față de violență. O săptămână n-a mai spus nimic.',
      },
      {
        questionId: 'preaching-easy-68',
        stage: 'Lasă luptele',
        text: 'Petrică a renunțat la meciuri. Dimineața i-au lipsit cel mai mult antrenamentele, așa că aleargă.',
      },
      {
        questionId: 'preaching-easy-111',
        stage: 'Vine la întruniri',
        text: 'Vechii prieteni l-au sunat tot mai rar. La întruniri, Petrică și-a făcut alții, de toate vârstele.',
      },
      {
        questionId: 'preaching-easy-67',
        stage: 'Predică',
        text: 'Cineva l-a îmbrâncit pe Petrică la o ușă. El i-a dorit o zi bună și a mers mai departe.',
      },
      {
        questionId: 'preaching-easy-120',
        stage: 'Botez',
        text: 'Petrică s-a botezat. Medaliile sunt într-o cutie, în pod.',
      },
    ],
  },
  {
    id: 'eugen',
    name: 'Eugen',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-90',
        stage: 'Studiază',
        text: 'Eugen, inginer, verifică tot de două ori. A început să studieze cu un creion roșu în mână.',
      },
      {
        questionId: 'preaching-easy-117',
        stage: 'Se convinge',
        text: 'Eugen n-a mai avut ce să sublinieze cu roșu. A trecut la creionul verde.',
      },
      {
        questionId: 'preaching-easy-116',
        stage: 'Vine la întruniri',
        text: 'Eugen vine mereu cu tema pregătită, dar n-a ridicat mâna jumătate de an. Apoi a ridicat-o.',
      },
      {
        questionId: 'preaching-easy-57',
        stage: 'Predică',
        text: 'Eugen voia să știe toate răspunsurile înainte să predice. A învățat să spună: „Nu știu, dar caut.”',
      },
      {
        questionId: 'preaching-easy-26',
        stage: 'Primește un sfat',
        text: 'Eugen credea că trebuie să cunoască toată Biblia ca să se boteze. Ați vorbit despre cum învățăm toată viața.',
      },
      {
        questionId: 'preaching-easy-122',
        stage: 'Botez',
        text: 'Eugen s-a botezat. A doua zi te-a sunat cu o întrebare nouă.',
      },
    ],
  },
  {
    id: 'alin',
    name: 'Alin',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-17',
        stage: 'Studiază',
        text: 'Alin spunea „da” la toate și nu termina nimic. A amânat primul studiu de patru ori.',
      },
      {
        questionId: 'preaching-easy-45',
        stage: 'Alege ce contează',
        text: 'Alin a făcut o listă cu tot ce promisese. A tăiat jumătate și s-a simțit mai ușor.',
      },
      {
        questionId: 'preaching-easy-49',
        stage: 'Reia studiul',
        text: 'O lună grea, Alin a lăsat iar studiul. L-ai sunat doar ca să-l întrebi ce face.',
      },
      {
        questionId: 'preaching-easy-46',
        stage: 'Vine la întruniri',
        text: 'Alin ia fiecare zi pe rând. Joi seara are un singur lucru de făcut: să vină la întrunire.',
      },
      {
        questionId: 'preaching-easy-22',
        stage: 'Predică',
        text: 'Alin promite mai puțin. Când spune că se întoarce la cineva, se întoarce.',
      },
      {
        questionId: 'preaching-easy-20',
        stage: 'Botez',
        text: 'Alin s-a botezat. Este primul „da” la care s-a gândit un an întreg.',
      },
    ],
  },
  {
    id: 'valentin',
    name: 'Valentin',
    sex: 'brother',
    steps: [
      {
        questionId: 'preaching-easy-108',
        stage: 'Studiază',
        text: 'Valentin sculpta icoane, ca bunicul lui. A citit versetul și a lăsat dalta jos.',
      },
      {
        questionId: 'preaching-easy-3',
        stage: 'Se roagă',
        text: 'Valentin nu se rugase niciodată fără o icoană în față. I-a fost greu să știe unde să se uite.',
      },
      {
        questionId: 'preaching-easy-125',
        stage: 'Schimbă meseria',
        text: 'Valentin n-a mai primit comenzi sculptate. Face acum mese și leagăne, pentru mai puțini bani.',
      },
      {
        questionId: 'preaching-easy-40',
        stage: 'Vine la întruniri',
        text: 'Valentin s-a uitat după icoane în sala Regatului. N-a găsit niciuna și i-a plăcut liniștea.',
      },
      {
        questionId: 'preaching-easy-101',
        stage: 'Predică',
        text: 'Valentin le arată oamenilor fibra lemnului și îi întreabă cine a gândit-o.',
      },
      {
        questionId: 'preaching-easy-123',
        stage: 'Botez',
        text: 'Valentin s-a botezat. Pentru frații care au venit a făcut un cuier mare de tot.',
      },
    ],
  },
  {
    id: 'liliana',
    name: 'Liliana',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-90',
        stage: 'Studiază',
        text: 'Liliana a acceptat să studieze ca să-ți arate că greșești. Venea cu o listă lungă de contradicții.',
      },
      {
        questionId: 'preaching-easy-62',
        stage: 'Lasă lista',
        text: 'Liliana n-a mai găsit ce să contrazică. S-a supărat puțin, apoi a început să asculte.',
      },
      {
        questionId: 'preaching-easy-18',
        stage: 'O ia de la capăt',
        text: 'Liliana s-a întors de două ori la viața de dinainte. De fiecare dată i-ai răspuns la telefon.',
      },
      {
        questionId: 'preaching-easy-7',
        stage: 'Se roagă la timp',
        text: 'Liliana a învățat să se roage înainte să cedeze, nu după. Uneori, chiar din fața ușii.',
      },
      {
        questionId: 'preaching-easy-88',
        stage: 'Predică',
        text: 'Când cineva o contrazice, Liliana zâmbește. Știe și ce urmează să întrebe.',
      },
      {
        questionId: 'preaching-easy-63',
        stage: 'Botez',
        text: 'Liliana s-a botezat. Lista o păstrează în Biblie, ca semn de carte.',
      },
    ],
  },
  {
    id: 'corina',
    name: 'Corina',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-56',
        stage: 'Studiază',
        text: 'Corina locuiește cu soacra ei și se certau pentru orice, chiar și pentru sare. Voia liniște.',
      },
      {
        questionId: 'preaching-easy-113',
        stage: 'Răspunde altfel',
        text: 'Soacra a criticat iar ciorba. Corina a întrebat-o cum o face ea. Au gătit-o împreună.',
      },
      {
        questionId: 'preaching-easy-80',
        stage: 'Cere iertare',
        text: 'Corina a cerut prima iertare pentru niște vorbe mai vechi. N-a primit niciun răspuns, dar a dormit bine.',
      },
      {
        questionId: 'preaching-easy-9',
        stage: 'Vine la întruniri',
        text: 'Joi seara, soacra rămâne cu copiii. Zice că o face pentru ei, nu pentru întrunire.',
      },
      {
        questionId: 'preaching-easy-82',
        stage: 'Predică',
        text: 'Corina le înțelege pe femeile care oftează când aud cuvântul „soacră”.',
      },
      {
        questionId: 'preaching-easy-5',
        stage: 'Botez',
        text: 'Corina s-a botezat. Soacra ei a venit, a stat în față și a spus că ciorba ei e tot mai bună.',
      },
    ],
  },
  {
    id: 'paula',
    name: 'Paula',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-48',
        stage: 'Studiază',
        text: 'Paula a crescut într-un orfelinat și nu se baza pe nimeni. Te-a întrebat de trei ori de ce o ajuți.',
      },
      {
        questionId: 'preaching-easy-112',
        stage: 'Prinde încredere',
        text: 'Paulei îi era greu să-i spună lui Iehova „Tată”. Într-o seară a spus-o în șoaptă.',
      },
      {
        questionId: 'preaching-easy-97',
        stage: 'Vine la întruniri',
        text: 'La sală, o familie i-a ținut Paulei un loc. Săptămâna următoare era tot acolo, liber.',
      },
      {
        questionId: 'preaching-easy-69',
        stage: 'Ajută la rândul ei',
        text: 'Paula a stat o noapte la spital, lângă o soră în vârstă. Știa cum e să n-ai pe nimeni.',
      },
      {
        questionId: 'preaching-easy-75',
        stage: 'Predică',
        text: 'Paula se întoarce mereu la oamenii cărora le-a promis. Pentru ea, asta contează cel mai mult.',
      },
      {
        questionId: 'preaching-easy-93',
        stage: 'Botez',
        text: 'Paula s-a botezat. La poza de familie n-au încăput toți în cadru.',
      },
    ],
  },
  {
    id: 'delia',
    name: 'Delia',
    sex: 'sister',
    steps: [
      {
        questionId: 'preaching-easy-4',
        stage: 'Studiază',
        text: 'Delia are o boală care o ține zile întregi în pat. Studiați când poate, uneori numai un verset.',
      },
      {
        questionId: 'preaching-easy-54',
        stage: 'Nu-l mai învinuiește',
        text: 'Delia credea că Dumnezeu i-a trimis boala. A plâns când a citit că nu este așa.',
      },
      {
        questionId: 'preaching-easy-124',
        stage: 'Face cât poate',
        text: 'Delia se supăra că face prea puțin. A învățat să se bucure de ce poate face azi.',
      },
      {
        questionId: 'preaching-easy-94',
        stage: 'Vine la întruniri',
        text: 'În zilele bune, Delia vine la sală. În celelalte ascultă de acasă, cu perna la spate.',
      },
      {
        questionId: 'preaching-easy-58',
        stage: 'Predică',
        text: 'Delia scrie scrisori și le vorbește asistentelor. Una o roagă mereu să-i citească ceva.',
      },
      {
        questionId: 'preaching-easy-119',
        stage: 'Botez',
        text: 'Delia s-a botezat într-o zi bună. Îi mulțumise lui Iehova pentru ea încă de dimineață.',
      },
    ],
  },
];
