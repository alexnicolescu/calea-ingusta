import { Answer, Question } from '../model/question';

const MIN_LENGTH_FOR_ONE_TYPO = 4;
const MIN_LENGTH_FOR_TWO_TYPOS = 8;

export function isCorrect(question: Question, answer: Answer): boolean {
  switch (question.format) {
    case 'choice':
      return answer === question.answer;
    case 'order':
      return sameList(question.items, answer);
    case 'match':
      return sameList(
        question.pairs.map(([, right]) => right),
        answer,
      );
    case 'text':
      return (
        typeof answer === 'string' && question.accepted.some((text) => isSameText(text, answer))
      );
  }
}

/** What a player who knows would answer. */
export function solutionOf(question: Question): Answer {
  switch (question.format) {
    case 'choice':
      return question.answer;
    case 'order':
      return question.items;
    case 'match':
      return question.pairs.map(([, right]) => right);
    case 'text':
      return question.accepted[0];
  }
}

/** The answer as a text to read. */
export function rightAnswer(question: Question): string {
  switch (question.format) {
    case 'choice':
      return question.answer;
    case 'order':
      return question.answerNote ?? question.items.join(' → ');
    case 'match':
      return question.pairs.map(([left, right]) => `${left} – ${right}`).join('; ');
    case 'text':
      return question.accepted[0];
  }
}

function sameList(expected: string[], answer: Answer): boolean {
  return (
    Array.isArray(answer) &&
    answer.length === expected.length &&
    expected.every((item, index) => item === answer[index])
  );
}

/** Forgives capitals, diacritics and small typos, but numbers have to be exact. */
function isSameText(expected: string, given: string): boolean {
  const right = normalize(expected);
  const text = normalize(given);
  if (/\d/.test(right)) return right === text;
  return editDistance(right, text) <= allowedTypos(right);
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
