import { Question, QuestionView } from '../model/question';
import { pick, Random, shuffle } from './random';

const OPTIONS_LEFT_BY_HINT = 1;

export function viewOf(question: Question, random: Random): QuestionView {
  const { category, level, format, prompt } = question;
  return {
    category,
    level,
    format,
    prompt,
    options: optionsOf(question, random),
    left: question.format === 'match' ? question.pairs.map(([left]) => left) : [],
  };
}

function optionsOf(question: Question, random: Random): string[] {
  switch (question.format) {
    case 'choice':
      return shuffle(random, [question.answer, ...question.wrong]);
    case 'order':
      return shuffledDifferently(question.items, random);
    case 'match':
      return shuffledDifferently(
        question.pairs.map(([, right]) => right),
        random,
      );
    case 'text':
      return [];
  }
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
    case 'choice': {
      const kept = shuffle(random, question.wrong).slice(0, OPTIONS_LEFT_BY_HINT);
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
    case 'text':
      return { ...view, hint: `Începe cu: ${question.accepted[0].charAt(0).toUpperCase()}` };
  }
}
