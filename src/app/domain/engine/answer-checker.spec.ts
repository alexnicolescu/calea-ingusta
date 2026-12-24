import { Question } from '../model/question';
import { isCorrect } from './answer-checker';

function textQuestion(...accepted: string[]): Question {
  return {
    id: 'q',
    category: 'bible',
    level: 'hard',
    prompt: '',
    learn: '',
    sources: [],
    format: 'text',
    accepted,
  };
}

describe('isCorrect', () => {
  it.each(['Târgu-Mureș', 'targu mures', 'TÂRGU MUREȘ ', 'Tirgu Mures'])(
    'forgives how a name is written: %s',
    (answer) => expect(isCorrect(textQuestion('Târgu-Mureș'), answer)).toBe(true),
  );

  it('accepts every listed variant', () => {
    expect(isCorrect(textQuestion('Abana', 'Parpar'), 'parpar')).toBe(true);
  });

  it('does not accept a different name', () => {
    expect(isCorrect(textQuestion('Sorec'), 'Hebron')).toBe(false);
    expect(isCorrect(textQuestion('Sorec'), '')).toBe(false);
  });

  it('wants short names exactly', () => {
    expect(isCorrect(textQuestion('Gat'), 'Gad')).toBe(false);
  });

  it('wants numbers exactly, however they are grouped', () => {
    expect(isCorrect(textQuestion('12.000'), '12000')).toBe(true);
    expect(isCorrect(textQuestion('1931'), '1932')).toBe(false);
  });
});
