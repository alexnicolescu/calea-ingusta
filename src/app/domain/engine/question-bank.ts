import { DailyText, dailyTextId, questionAbout } from '../content/daily-texts';
import { Question, QuestionCategory, QuestionLevel } from '../model/question';

export interface QuestionFilter {
  category: QuestionCategory;
  level: QuestionLevel;
  /** Formats that do not fit. */
  without?: Question['format'][];
}

export class QuestionBank {
  private readonly byId: Map<string, Question>;

  constructor(
    private readonly questions: Question[],
    readonly dailyTexts: DailyText[] = [],
  ) {
    const all = [...questions, ...dailyTexts.map(questionAbout)];
    this.byId = new Map(all.map((question) => [question.id, question]));
  }

  get(id: string): Question {
    const question = this.byId.get(id);
    if (!question) throw new Error(`Unknown question: ${id}`);
    return question;
  }

  isDailyText(id: string): boolean {
    return this.dailyTexts.some((text) => dailyTextId(text) === id);
  }

  find({ category, level, without = [] }: QuestionFilter): Question[] {
    return this.questions.filter(
      (question) =>
        question.category === category &&
        question.level === level &&
        !without.includes(question.format),
    );
  }
}
