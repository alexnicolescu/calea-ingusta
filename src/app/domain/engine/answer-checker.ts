import { Answer, Question } from '../model/question';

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

export function isCorrect(question: Question, answer: Answer): boolean {
  switch (question.format) {
    case 'order':
    case 'match':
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
  }
}

/** The answer as a text to read. */
export function rightAnswer(question: Question): string {
  switch (question.format) {
    case 'order':
      return question.answerNote ?? question.items.join(' → ');
    case 'match':
      return question.pairs.map(([left, right]) => `${left} – ${right}`).join('; ');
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

/** Forgives capitals, diacritics and small typos, but numbers have to be exact. */
function isSameText(expected: string, given: string): boolean {
  const right = normalize(expected);
  const text = normalize(given);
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
