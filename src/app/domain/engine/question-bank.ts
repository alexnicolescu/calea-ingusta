import { Question, QuestionCategory, QuestionLevel } from '../model/question';

export interface QuestionFilter {
  category: QuestionCategory;
  level: QuestionLevel;
  /** Formats that do not fit. */
  without?: Question['format'][];
}

export class QuestionBank {
  private readonly byId: Map<string, Question>;

  constructor(questions: Question[]) {
    this.byId = new Map(questions.map((question) => [question.id, question]));
  }

  get(id: string): Question {
    const question = this.byId.get(id);
    if (!question) throw new Error(`Unknown question: ${id}`);
    return question;
  }

  find({ category, level, without = [] }: QuestionFilter): Question[] {
    return [...this.byId.values()].filter(
      (question) =>
        question.category === category &&
        question.level === level &&
        !without.includes(question.format),
    );
  }
}
