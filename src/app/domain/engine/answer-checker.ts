import { Answer, EstimateQuestion, NameThreeQuestion, Question } from '../model/question';

export const TRUE = 'Adevărat';
export const FALSE = 'Fals';

const MIN_LENGTH_FOR_ONE_TYPO = 4;
const MIN_LENGTH_FOR_TWO_TYPOS = 8;

const NUMBER_WORDS: Readonly<Record<string, string>> = {
  unu: '1',
  una: '1',
  un: '1',
  o: '1',
  doi: '2',
  doua: '2',
  trei: '3',
  patru: '4',
  cinci: '5',
  sase: '6',
  sapte: '7',
  opt: '8',
  noua: '9',
  zece: '10',
  unsprezece: '11',
  doisprezece: '12',
  douasprezece: '12',
  paisprezece: '14',
  saptesprezece: '17',
  optsprezece: '18',
  douazeci: '20',
  treizeci: '30',
  patruzeci: '40',
  saizeci: '60',
  saptezeci: '70',
};

const MULTIPLIERS = ['suta', 'sute', 'mie', 'mii', 'milion', 'milioane'];

/** Words that may stand in front of a name without changing it: „în Gat”, „muntele Tabor”. */
const WORDS_IN_FRONT = new Set(
  (
    'in din la de pe cu lui un o a al ai ale spre catre pentru ' +
    'muntele orasul cetatea satul tara insula raul marea valea ' +
    'regele regina profetul apostolul'
  ).split(' '),
);

export const HOW_MANY_TO_NAME = 3;

/** How far from the answer, as a part of the whole line, and how much that is still worth. */
const CLOSE_ENOUGH = [
  { distance: 0, share: 1 },
  { distance: 0.03, share: 2 / 3 },
  { distance: 0.1, share: 1 / 3 },
];

/** @returns 1 for a right answer, 0 for a wrong one, or a part for one that is partly right */
export function shareOf(question: Question, answer: Answer): number {
  switch (question.format) {
    case 'nameThree':
      return howManyNamed(question, [answer].flat()) / HOW_MANY_TO_NAME;
    case 'estimate':
      return closenessOf(question, Number(answer || NaN));
    default:
      return isCorrect(question, answer) ? 1 : 0;
  }
}

function howManyNamed({ accepted }: NameThreeQuestion, answers: string[]): number {
  const named = answers.map((answer) => {
    const indexWhere = (isSame: (name: string, given: string) => boolean) =>
      accepted.findIndex((names) => names.some((name) => isSame(name, answer)));
    // Ioram and Iotam are almost the same, so whoever wrote it well comes first.
    const exact = indexWhere((name, given) => bareName(name) === bareName(given));
    return exact >= 0 ? exact : indexWhere(isSameText);
  });
  return Math.min(new Set(named.filter((index) => index >= 0)).size, HOW_MANY_TO_NAME);
}

function closenessOf({ answer, range }: EstimateQuestion, guess: number): number {
  const distance = Math.abs(guess - answer) / (range.max - range.min);
  return CLOSE_ENOUGH.find((step) => distance <= step.distance)?.share ?? 0;
}

export function isCorrect(question: Question, answer: Answer): boolean {
  switch (question.format) {
    case 'nameThree':
    case 'estimate':
      return shareOf(question, answer) === 1;
    case 'order':
    case 'match':
    case 'verse':
      return sameList(solutionOf(question), answer);
    case 'text':
    case 'whoAmI':
      return (
        typeof answer === 'string' && question.accepted.some((text) => isSameText(text, answer))
      );
    default:
      return answer === solutionOf(question);
  }
}

/** What a player who knows would answer. */
export function solutionOf(question: Question): Answer {
  switch (question.format) {
    case 'choice':
    case 'oddOneOut':
    case 'map':
      return question.answer;
    case 'trueFalse':
      return question.isTrue ? TRUE : FALSE;
    case 'order':
      return question.items;
    case 'match':
      return question.pairs.map(([, right]) => right);
    case 'text':
    case 'whoAmI':
      return question.accepted[0];
    case 'nameThree':
      return question.accepted.slice(0, HOW_MANY_TO_NAME).map(([name]) => name);
    case 'verse':
      return wordsOf(question.text);
    case 'estimate':
      return String(question.answer);
  }
}

/** Without the marks that would tell which word comes where. */
function wordsOf(verse: string): string[] {
  return verse.replace(/[.,;:!?„”]/g, '').split(' ');
}

/** The answer as a text to read. */
export function rightAnswer(question: Question): string {
  switch (question.format) {
    case 'order':
      return question.answerNote ?? question.items.join(' → ');
    case 'match':
      return question.pairs.map(([left, right]) => `${left} – ${right}`).join('; ');
    case 'nameThree':
      return question.accepted.map(([name]) => name).join(', ');
    case 'verse':
      return question.text;
    default:
      return String(solutionOf(question));
  }
}

function sameList(expected: Answer, answer: Answer): boolean {
  return (
    Array.isArray(expected) &&
    Array.isArray(answer) &&
    answer.length === expected.length &&
    expected.every((item, index) => item === answer[index])
  );
}

/** Forgives small words in front, capitals, diacritics and small typos, but numbers have to be exact. */
function isSameText(expected: string, given: string): boolean {
  const right = normalize(expected);
  const text = normalize(given);
  return isSameName(right, text) || isSameName(bareName(expected), bareName(given));
}

function isSameName(right: string, text: string): boolean {
  if (/^\d+$/.test(right)) return right === onlyNumberIn(text);
  if (/\d/.test(right)) return right === text;
  return editDistance(right, text) <= allowedTypos(right);
}

/** Finds the number in "7", "7 ani" or "șapte ani"; anything less clear gives nothing. */
function onlyNumberIn(text: string): string | undefined {
  const words = text.split(' ');
  if (words.some((word) => MULTIPLIERS.includes(word))) return undefined;
  const digits = words.filter((word) => /^\d+$/.test(word));
  const numbers = digits.length
    ? digits
    : words.filter((word) => word in NUMBER_WORDS).map((word) => NUMBER_WORDS[word]);
  return numbers.length === 1 ? numbers[0] : undefined;
}

/** Without the small words in front; if there is nothing else, the last of them stays. */
function bareName(text: string): string {
  const words = normalize(text).split(' ');
  const first = words.findIndex((word) => !WORDS_IN_FRONT.has(word));
  return words.slice(first).join(' ');
}

function allowedTypos(text: string): number {
  if (text.length >= MIN_LENGTH_FOR_TWO_TYPOS) return 2;
  return text.length >= MIN_LENGTH_FOR_ONE_TYPO ? 1 : 0;
}

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/(\d)[.\s](?=\d{3})/g, '$1')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function editDistance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      const substitution = previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, substitution);
    }
    previous = current;
  }
  return previous[b.length];
}
