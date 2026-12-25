import { MapPlace, PLACES } from '../content/places';
import {
  EstimateQuestion,
  MapQuestion,
  NumberRange,
  Question,
  QuestionView,
  ShownClues,
  TextQuestion,
  WhoAmIQuestion,
} from '../model/question';
import { FALSE, solutionOf, TRUE } from './answer-checker';
import { pick, Random, shuffle } from './random';

const OPTIONS_LEFT_BY_HINT = 1;
const CHANCE_OF_LETTERS = 0.5;
const SHORT_WORD = /^\p{L}{4,9}$/u;
const PLACES_TO_CHOOSE = 5;
/** In the units of the maps. */
const NAME_WIDTH = 92;
const NAME_HEIGHT = 34;

export function viewOf(question: Question, random: Random): QuestionView {
  const { category, level, format, prompt } = question;
  const base = { category, level, format, prompt, left: [] };
  switch (question.format) {
    case 'choice':
    case 'oddOneOut':
      return { ...base, options: shuffle(random, [question.answer, ...question.wrong]) };
    case 'trueFalse':
      return { ...base, options: [TRUE, FALSE] };
    case 'order':
      return { ...base, options: shuffledDifferently(question.items, random) };
    case 'match': {
      const [left, right] = [0, 1].map((side) => question.pairs.map((pair) => pair[side]));
      return { ...base, left, options: shuffledDifferently(right, random) };
    }
    case 'text':
      return isShortWord(question.accepted[0]) && random.next() < CHANCE_OF_LETTERS
        ? { ...base, format: 'letters', options: lettersOf(question, random) }
        : { ...base, options: [] };
    case 'whoAmI':
      return { ...base, options: [], clues: cluesOf(question, 1) };
    case 'map':
      return { ...base, options: placesToChoose(question, random), map: question.map };
    case 'nameThree':
      return { ...base, options: [] };
    case 'verse':
      return { ...base, options: shuffledDifferently(solutionOf(question) as string[], random) };
    case 'estimate':
      return { ...base, options: [], range: question.range };
  }
}

function isShortWord(text: string): boolean {
  return SHORT_WORD.test(text);
}

function lettersOf({ accepted }: TextQuestion, random: Random): string[] {
  return shuffledDifferently([...accepted[0].toLocaleUpperCase('ro')], random);
}

function cluesOf({ clues }: WhoAmIQuestion, count: number): ShownClues {
  return { texts: clues.slice(0, count), left: clues.length - count };
}

export function withNextClue(view: QuestionView, question: WhoAmIQuestion): QuestionView {
  return { ...view, clues: cluesOf(question, (view.clues?.texts.length ?? 0) + 1) };
}

/** The place itself and others that are far enough from each other to be tapped. */
function placesToChoose({ map, answer }: MapQuestion, random: Random): string[] {
  const places = PLACES[map];
  const chosen = places.filter(({ name }) => name === answer);
  for (const place of shuffle(random, places)) {
    if (chosen.length < PLACES_TO_CHOOSE && chosen.every((other) => areApart(place, other))) {
      chosen.push(place);
    }
  }
  return shuffle(
    random,
    chosen.map(({ name }) => name),
  );
}

function areApart(one: MapPlace, other: MapPlace): boolean {
  return Math.abs(one.x - other.x) >= NAME_WIDTH || Math.abs(one.y - other.y) >= NAME_HEIGHT;
}

/** Half of the line, with the answer anywhere on it. */
function shorterRange({ answer, range }: EstimateQuestion, random: Random): NumberRange {
  const length = Math.ceil((range.max - range.min) / 2);
  const lowest = Math.max(range.min, answer - length);
  const highest = Math.min(answer, range.max - length);
  const min = lowest + Math.floor(random.next() * (highest - lowest + 1));
  return { min, max: min + length };
}

/** The starting order must not already be the answer. */
function shuffledDifferently(items: string[], random: Random): string[] {
  const shuffled = shuffle(random, items);
  const isUnchanged = shuffled.every((item, index) => item === items[index]);
  return isUnchanged ? [...items.slice(1), items[0]] : shuffled;
}

/** The help that the personal study card gives. */
export function withHint(view: QuestionView, question: Question, random: Random): QuestionView {
  switch (question.format) {
    case 'choice':
    case 'oddOneOut':
    case 'map': {
      const wrong = view.options.filter((option) => option !== question.answer);
      const kept = shuffle(random, wrong).slice(0, OPTIONS_LEFT_BY_HINT);
      return {
        ...view,
        options: view.options.filter(
          (option) => option === question.answer || kept.includes(option),
        ),
        hint: 'Au rămas două variante.',
      };
    }
    case 'order':
      return { ...view, hint: `Primul este: ${question.items[0]}` };
    case 'match': {
      const [left, right] = pick(random, question.pairs);
      return { ...view, hint: `${left} – ${right}` };
    }
    case 'trueFalse':
      return { ...view, hint: `Gândește-te la: ${question.sources[0].label}` };
    case 'nameThree':
      return { ...view, hint: `Unul dintre răspunsuri: ${pick(random, question.accepted)[0]}` };
    case 'verse':
      return { ...view, hint: `Începe cu: ${question.text.split(' ', 2).join(' ')}` };
    case 'estimate':
      return { ...view, range: shorterRange(question, random), hint: 'Linia s-a scurtat.' };
    case 'text':
    case 'whoAmI':
      return { ...view, hint: `Începe cu: ${question.accepted[0].charAt(0).toUpperCase()}` };
  }
}
