import { ChoiceQuestion } from '../model/question';

/** A short verse, shown to everybody and asked about some rounds later. */
export interface DailyText {
  reference: string;
  url: string;
  /** Exactly as in the New World Translation, study edition. */
  text: string;
  /** What has to be remembered from it. */
  missing: string;
  wrong: string[];
  learn: string;
}

export function dailyTextId({ reference }: DailyText): string {
  return `daily-text ${reference}`;
}

export function questionAbout(dailyText: DailyText): ChoiceQuestion {
  const { reference, url, text, missing, wrong, learn } = dailyText;
  return {
    id: dailyTextId(dailyText),
    category: 'bible',
    level: 'easy',
    format: 'choice',
    prompt: `Textul zilei a fost din ${reference}. Completează: „${text.replace(missing, '___')}”`,
    answer: missing,
    wrong,
    // Seen once more as a whole, it is easier to keep in mind.
    learn: `„${text}” ${learn}`,
    sources: [{ label: reference, url }],
  };
}

export const DAILY_TEXTS: DailyText[] = [
  {
    reference: 'Psalmul 56:3',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/19/56#study=discover&v=19:56:3',
    text: 'Când mi-e teamă, îmi pun încrederea în tine.',
    missing: 'încrederea',
    wrong: ['speranța', 'viața', 'bucuria'],
    learn: 'Și David a simțit teamă, dar știa la cine să meargă',
  },
  {
    reference: 'Isaia 41:10',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/23/41#study=discover&v=23:41:10',
    text: 'Nu te teme, căci eu sunt cu tine!',
    missing: 'cu tine',
    wrong: ['aproape', 'în ajutor', 'Dumnezeu'],
    learn: 'Iehova spune asta și azi celor care îl iubesc',
  },
  {
    reference: 'Isaia 40:29',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/23/40#study=discover&v=23:40:29',
    text: 'El îi dă putere celui obosit',
    missing: 'obosit',
    wrong: ['tânăr', 'sărac', 'harnic'],
    learn: 'Iehova îi întărește pe cei care speră în el',
  },
  {
    reference: 'Plângerile 3:26',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/25/3#study=discover&v=25:3:26',
    text: 'Este bine să aștepți în tăcere salvarea de la Iehova!',
    missing: 'în tăcere',
    wrong: ['cu lacrimi', 'cu teamă', 'cu bucurie'],
    learn: 'Răbdarea arată încredere',
  },
  {
    reference: 'Maleahi 3:7',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/39/3#study=discover&v=39:3:7',
    text: 'Întoarceți-vă la mine, iar eu mă voi întoarce la voi',
    missing: 'Întoarceți-vă',
    wrong: ['Uitați-vă', 'Rugați-vă', 'Gândiți-vă'],
    learn: 'Iehova îi primește cu drag pe cei care se întorc',
  },
  {
    reference: 'Hagai 1:5',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/37/1#study=discover&v=37:1:5',
    text: 'Gândiți-vă bine la ceea ce faceți!',
    missing: 'ceea ce faceți',
    wrong: ['ceea ce spuneți', 'ceea ce vedeți', 'ceea ce cereți'],
    learn: 'Din când în când, e bine să ne verificăm prioritățile',
  },
  {
    reference: 'Proverbele 3:5',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/20/3#study=discover&v=20:3:5',
    text: 'Încrede-te în Iehova din toată inima ta',
    missing: 'inima',
    wrong: ['puterea', 'mintea', 'viața'],
    learn: 'Iehova ne arată calea dacă ținem cont de el',
  },
  {
    reference: 'Proverbele 17:17',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/20/17#study=discover&v=20:17:17',
    text: 'Un prieten adevărat iubește tot timpul',
    missing: 'tot timpul',
    wrong: ['fără cuvinte', 'la bucurie', 'din obligație'],
    learn: 'La necaz este ca un frate',
  },
  {
    reference: 'Romani 12:21',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/45/12#study=discover&v=45:12:21',
    text: 'Nu te lăsa învins de rău',
    missing: 'învins',
    wrong: ['cuprins', 'atras', 'mâniat'],
    learn: 'Trebuie să învingem răul prin bine',
  },
  {
    reference: 'Proverbele 15:1',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/20/15#study=discover&v=20:15:1',
    text: 'Un răspuns blând îndepărtează furia',
    missing: 'blând',
    wrong: ['scurt', 'isteț', 'tăcut'],
    learn: 'Cum vorbim contează mult când cineva e supărat',
  },
  {
    reference: 'Proverbele 18:10',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/20/18#study=discover&v=20:18:10',
    text: 'Numele lui Iehova este un turn tare.',
    missing: 'un turn',
    wrong: ['un zid', 'un scut', 'un munte'],
    learn: 'Cel drept aleargă în el și este ocrotit',
  },
  {
    reference: 'Psalmul 119:105',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/19/119#study=discover&v=19:119:105',
    text: 'Cuvântul tău este o lampă pentru piciorul meu',
    missing: 'o lampă',
    wrong: ['o hartă', 'o punte', 'un toiag'],
    learn: 'Biblia ne arată cum să ne purtăm în fiecare zi',
  },
  {
    reference: 'Coloseni 3:13',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/51/3#study=discover&v=51:3:13',
    text: 'Continuați să vă suportați unii pe alții',
    missing: 'suportați',
    wrong: ['salutați', 'învățați', 'vizitați'],
    learn: 'Pavel ne îndeamnă și să ne iertăm cu mărinimie',
  },
  {
    reference: 'Matei 6:33',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/40/6#study=discover&v=40:6:33',
    text: 'Continuați să căutați mai întâi Regatul',
    missing: 'Regatul',
    wrong: ['adevărul', 'pacea', 'înțelepciunea'],
    learn: 'Tatăl nostru știe de ce avem nevoie',
  },
  {
    reference: 'Iacov 1:19',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/59/1#study=discover&v=59:1:19',
    text: 'Orice om trebuie să fie prompt la ascultare',
    missing: 'ascultare',
    wrong: ['muncă', 'rugăciune', 'iertare'],
    learn: 'Trebuie să fim înceți la vorbire și la mânie',
  },
  {
    reference: 'Galateni 6:9',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/48/6#study=discover&v=48:6:9',
    text: 'Să nu renunțăm deci să facem ce este bine',
    missing: 'bine',
    wrong: ['drept', 'frumos', 'necesar'],
    learn: 'La timpul potrivit vom secera, dacă nu obosim',
  },
  {
    reference: '1 Corinteni 13:8',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/46/13#study=discover&v=46:13:8',
    text: 'Iubirea nu dă greș niciodată.',
    missing: 'nu dă greș',
    wrong: ['nu obosește', 'nu se plânge', 'nu se teme'],
    learn: 'Iubirea este mai mare decât credința și speranța',
  },
  {
    reference: 'Filipeni 4:6',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/50/4#study=discover&v=50:4:6',
    text: 'Nu vă îngrijorați pentru nimic',
    missing: 'îngrijorați',
    wrong: ['certați', 'grăbiți', 'supărați'],
    learn: 'Pavel ne îndeamnă să-i spunem totul lui Dumnezeu în rugăciune',
  },
  {
    reference: '1 Tesaloniceni 5:11',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/52/5#study=discover&v=52:5:11',
    text: 'Continuați să vă încurajați unii pe alții',
    missing: 'încurajați',
    wrong: ['ascultați', 'întrebați', 'însoțiți'],
    learn: 'Avem nevoie unii de alții',
  },
  {
    reference: 'Psalmul 55:22',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/19/55#study=discover&v=19:55:22',
    text: 'Aruncă-ți povara asupra lui Iehova',
    missing: 'povara',
    wrong: ['speranța', 'mânia', 'privirea'],
    learn: 'El promite că ne va susține',
  },
  {
    reference: '1 Corinteni 15:33',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/46/15#study=discover&v=46:15:33',
    text: 'Tovărășiile rele strică obiceiurile bune',
    missing: 'obiceiurile',
    wrong: ['gândurile', 'cuvintele', 'planurile'],
    learn: 'Prietenii ne influențează mai mult decât credem',
  },
  {
    reference: 'Efeseni 4:26',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/49/4#study=discover&v=49:4:26',
    text: 'Nu lăsați să apună soarele peste mânia voastră',
    missing: 'soarele',
    wrong: ['luna', 'ziua', 'steaua'],
    learn: 'Cu cât ne împăcăm mai repede, cu atât este mai ușor',
  },
  {
    reference: 'Proverbele 14:29',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/20/14#study=discover&v=20:14:29',
    text: 'Cel încet la mânie are mult discernământ',
    missing: 'discernământ',
    wrong: ['timp', 'curaj', 'succes'],
    learn: 'Câteva clipe de tăcere pot opri o ceartă',
  },
  {
    reference: 'Psalmul 46:9',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/19/46#study=discover&v=19:46:9',
    text: 'El pune capăt războaielor pe tot pământul',
    missing: 'războaielor',
    wrong: ['lacrimilor', 'bolilor', 'furtunilor'],
    learn: 'O promisiune frumoasă pentru cei triști din cauza războaielor',
  },
  {
    reference: 'Psalmul 34:8',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/19/34#study=discover&v=19:34:8',
    text: 'Gustați și vedeți ce bun este Iehova!',
    missing: 'Gustați',
    wrong: ['Ascultați', 'Gândiți', 'Căutați'],
    learn: 'David a scris asta după ce Iehova l-a salvat',
  },
  {
    reference: 'Matei 5:44',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/40/5#study=discover&v=40:5:44',
    text: 'Continuați să-i iubiți pe dușmanii voștri',
    missing: 'dușmanii',
    wrong: ['vecinii', 'părinții', 'conducătorii'],
    learn: 'Isus ne-a îndemnat și să ne rugăm pentru ei',
  },
  {
    reference: 'Iacov 4:8',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/59/4#study=discover&v=59:4:8',
    text: 'Apropiați-vă de Dumnezeu, și el se va apropia de voi!',
    missing: 'Apropiați-vă',
    wrong: ['Temeți-vă', 'Bucurați-vă', 'Minunați-vă'],
    learn: 'Oricine poate fi prietenul lui Dumnezeu',
  },
  {
    reference: 'Psalmul 34:18',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/19/34#study=discover&v=19:34:18',
    text: 'Iehova este lângă cei cu inima frântă',
    missing: 'inima frântă',
    wrong: ['mâinile goale', 'ochii închiși', 'pașii mici'],
    learn: 'Versetul îi mângâie pe cei triști',
  },
  {
    reference: 'Iosua 1:9',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/6/1#study=discover&v=6:1:9',
    text: 'Nu te teme și nu te înspăimânta',
    missing: 'înspăimânta',
    wrong: ['grăbi', 'opri', 'mânia'],
    learn: 'Iehova îl încuraja pe Iosua, noul conducător',
  },
  {
    reference: 'Luca 1:37',
    url: 'https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/42/1#study=discover&v=42:1:37',
    text: 'Pentru Dumnezeu nimic nu este imposibil',
    missing: 'imposibil',
    wrong: ['ascuns', 'mic', 'greu'],
    learn: 'Îngerul Gabriel i-a spus asta Mariei',
  },
];
