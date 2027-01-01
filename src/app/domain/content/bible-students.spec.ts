import { Question } from '../model/question';
import { BIBLE_STUDENTS } from './bible-students';
import { loadQuestions } from './questions/load-questions';

describe('the Bible students', () => {
  let questions: Map<string, Question>;

  beforeAll(async () => {
    questions = new Map((await loadQuestions()).map((question) => [question.id, question]));
  });

  it('are different people, enough brothers and sisters for a full table', () => {
    expect(new Set(BIBLE_STUDENTS.map(({ id }) => id)).size).toBe(BIBLE_STUDENTS.length);
    // By their first question they are recognised in the next games.
    const firstQuestions = BIBLE_STUDENTS.map(({ steps }) => steps[0].questionId);
    expect(new Set(firstQuestions).size).toBe(BIBLE_STUDENTS.length);
    for (const sex of ['brother', 'sister']) {
      expect(BIBLE_STUDENTS.filter((student) => student.sex === sex).length).toBeGreaterThan(8);
    }
  });

  it.each(BIBLE_STUDENTS.map((student) => [student.name, student] as const))(
    '%s has a story that leads to baptism, with questions answered by verses',
    (name, { steps }) => {
      expect(steps.length).toBeGreaterThanOrEqual(4);
      expect(steps.length).toBeLessThanOrEqual(5);
      expect(steps[0].text).toContain(name);
      expect(steps.at(-1)?.stage).toBe('Botez');
      expect(new Set(steps.map(({ stage }) => stage)).size).toBe(steps.length);
      for (const { questionId } of steps) {
        const question = questions.get(questionId);
        expect(question?.category).toBe('preaching');
        expect(question?.format === 'choice' && question.answer).toMatch(/\d+:\d+/);
      }
    },
  );
});
