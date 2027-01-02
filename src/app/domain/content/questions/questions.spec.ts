import { HOW_MANY_TO_NAME, shareOf } from '../../engine/answer-checker';
import { viewOf } from '../../engine/question-view';
import { Question } from '../../model/question';
import { seededRandom } from '../../testing/game-fixtures';
import { loadQuestions } from './load-questions';

const MIN_ITEMS_TO_ORDER = 3;

/** An answer much longer than the wrong choices can be guessed without knowing it. */
const MAX_TIMES_LONGER = 1.5;
const LETTERS_THAT_DO_NOT_SHOW = 5;

/** Catches slips made while adding or correcting questions. */
describe('the question files', () => {
  let questions: Question[];

  beforeAll(async () => {
    questions = await loadQuestions();
  });

  function check(isGood: (question: Question) => boolean): void {
    expect(questions.filter((question) => !isGood(question)).map(({ id }) => id)).toEqual([]);
  }

  it('have a text, an explanation and an id that says where they belong', () => {
    check(
      ({ id, prompt, learn, category, level }) =>
        prompt.trim() !== '' && learn.trim() !== '' && id.startsWith(`${category}-${level}-`),
    );
  });

  it('have three different wrong choices', () => {
    check(
      (question) =>
        (question.format !== 'choice' && question.format !== 'oddOneOut') ||
        (question.wrong.length === 3 && new Set([question.answer, ...question.wrong]).size === 4),
    );
  });

  it('have an answer that does not stand out by its length', () => {
    check((question) => {
      if (question.format !== 'choice' && question.format !== 'oddOneOut') return true;
      const longestWrong = Math.max(...question.wrong.map(({ length }) => length));
      return (
        question.answer.length <= longestWrong * MAX_TIMES_LONGER ||
        question.answer.length <= longestWrong + LETTERS_THAT_DO_NOT_SHOW
      );
    });
  });

  it('have enough different items to put in order', () => {
    check(
      (question) =>
        question.format !== 'order' ||
        (question.items.length >= MIN_ITEMS_TO_ORDER &&
          new Set(question.items).size === question.items.length),
    );
  });

  it('have pairs that can be matched in only one way', () => {
    check((question) => {
      if (question.format !== 'match') return true;
      const [left, right] = [0, 1].map((side) => new Set(question.pairs.map((pair) => pair[side])));
      return left.size === question.pairs.length && right.size === question.pairs.length;
    });
  });

  it('have four clues for who somebody was, which do not give the name away', () => {
    check(
      (question) =>
        question.format !== 'whoAmI' ||
        (question.clues.length === 4 && !question.clues[0].includes(question.accepted[0])),
    );
  });

  it('ask for places that are on the map, with enough others to choose from', () => {
    check(
      (question) =>
        question.format !== 'map' ||
        [1, 2, 3].every((seed) => {
          const { options } = viewOf(question, seededRandom(seed));
          return options.includes(question.answer) && options.length === 5;
        }),
    );
  });

  it('have a written answer that is not empty', () => {
    check(
      (question) =>
        (question.format !== 'text' && question.format !== 'whoAmI') ||
        (question.accepted.length > 0 && question.accepted.every((text) => text.trim() !== '')),
    );
  });

  it('have at least three different things to name, each with an answer that is not empty', () => {
    check(
      (question) =>
        question.format !== 'nameThree' ||
        (question.accepted.length >= HOW_MANY_TO_NAME &&
          question.accepted.every((names) => names.length > 0 && names.every(Boolean))),
    );
  });

  it('have verses with enough words, but not too many for a phone', () => {
    check((question) => {
      if (question.format !== 'verse') return true;
      const { length } = viewOf(question, seededRandom(1)).options;
      return length >= 5 && length <= 12;
    });
  });

  it('have numbers on the line, but not where the choice starts', () => {
    check((question) => {
      if (question.format !== 'estimate') return true;
      const { answer, range } = question;
      const middle = Math.round((range.min + range.max) / 2);
      return answer >= range.min && answer <= range.max && shareOf(question, String(middle)) === 0;
    });
  });

  it('have sources that open on jw.org', () => {
    check(
      ({ sources }) =>
        sources.length > 0 &&
        sources.every(
          ({ label, url }) => label !== '' && /^https:\/\/(www|wol)\.jw\.org\//.test(url),
        ),
    );
  });
});
