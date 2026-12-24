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
    <h2>{{ view().prompt }}</h2>
    @if (view().hint; as hint) {
      <p class="hint">{{ hint }}</p>
    }
    @switch (view().format) {
      @case ('choice') {
        <app-choice-answer
          [options]="view().options"
          [readOnly]="readOnly()"
          (answered)="answered.emit($event)"
        />
      }
      @case ('order') {
        <app-order-answer
          [options]="view().options"
          [readOnly]="readOnly()"
          (answered)="answered.emit($event)"
        />
      }
      @case ('match') {
        <app-match-answer
          [left]="view().left"
          [options]="view().options"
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

  /** The same question may arrive again while it is answered; what was tapped has to stay. */
  protected readonly view = computed(() => this.question(), {
    equal: (one, other) => JSON.stringify(one) === JSON.stringify(other),
  });
  protected readonly caption = computed(() => {
    const { category, level } = this.view();
    return `${CATEGORY_NAMES[category]}, ${LEVEL_NAMES[level]}`;
  });
}
