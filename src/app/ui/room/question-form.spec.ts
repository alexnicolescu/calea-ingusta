import { TestBed } from '@angular/core/testing';
import { viewOf } from '../../domain/engine/question-view';
import { SAMPLE_QUESTIONS, seededRandom } from '../../domain/testing/game-fixtures';
import { QuestionForm } from './question-form';

describe('QuestionForm', () => {
  function textOf(questionId: string): string {
    const question = SAMPLE_QUESTIONS.find(({ id }) => id === questionId)!;
    const fixture = TestBed.createComponent(QuestionForm);
    fixture.componentRef.setInput('question', viewOf(question, seededRandom(1)));
    fixture.detectChanges();
    return fixture.nativeElement.textContent;
  }

  it.each([
    ['meeting-choice', 'Întrunire, ușor'],
    ['preaching-order', 'Predicare, mediu'],
    ['bible-text', 'Biblia, greu'],
  ])('says what %s is about and how hard it is', (id, caption) => {
    expect(textOf(id)).toContain(caption);
  });
});
