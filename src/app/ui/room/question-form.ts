import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Answer, QuestionCategory, QuestionLevel, QuestionView } from '../../domain/model/question';
import { ChoiceAnswer } from './answers/choice-answer';
import { MatchAnswer } from './answers/match-answer';
import { OrderAnswer } from './answers/order-answer';
import { TextAnswer } from './answers/text-answer';

const CATEGORY_NAMES: Record<QuestionCategory, string> = {
  bible: 'Biblia',
  history: 'Istoria organizației',
  meeting: 'Întrunire',
  preaching: 'Predicare',
};

const LEVEL_NAMES: Record<QuestionLevel, string> = { easy: 'ușor', medium: 'mediu', hard: 'greu' };

/** A question and the way to answer it; read-only for those who only watch. */
@Component({
  selector: 'app-question-form',
  imports: [ChoiceAnswer, OrderAnswer, MatchAnswer, TextAnswer],
  template: `
    <p class="soft">{{ caption() }}</p>
    <h2>{{ question().prompt }}</h2>
    @if (question().hint; as hint) {
      <p class="hint">{{ hint }}</p>
    }
    @switch (question().format) {
      @case ('choice') {
        <app-choice-answer
          [options]="question().options"
          [readOnly]="readOnly()"
          (answered)="answered.emit($event)"
        />
      }
      @case ('order') {
        <app-order-answer
          [options]="question().options"
          [readOnly]="readOnly()"
          (answered)="answered.emit($event)"
        />
      }
      @case ('match') {
        <app-match-answer
          [left]="question().left"
          [options]="question().options"
          [readOnly]="readOnly()"
          (answered)="answered.emit($event)"
        />
      }
      @case ('text') {
        @if (!readOnly()) {
          <app-text-answer (answered)="answered.emit($event)" />
        }
      }
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .hint {
      padding: 8px 12px;
      border-radius: 12px;
      background: #ffeeb5;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestionForm {
  readonly question = input.required<QuestionView>();
  readonly readOnly = input(false);
  readonly answered = output<Answer>();

  protected readonly caption = computed(() => {
    const { category, level } = this.question();
    const hasLevel = category === 'bible' || category === 'history';
    return CATEGORY_NAMES[category] + (hasLevel ? `, ${LEVEL_NAMES[level]}` : '');
  });
}
