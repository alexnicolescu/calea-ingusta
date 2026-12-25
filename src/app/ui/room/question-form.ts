import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { Answer, QuestionCategory, QuestionLevel, QuestionView } from '../../domain/model/question';
import { ChoiceAnswer } from './answers/choice-answer';
import { Clues } from './answers/clues';
import { EstimateAnswer } from './answers/estimate-answer';
import { LettersAnswer } from './answers/letters-answer';
import { MapAnswer } from './answers/map-answer';
import { MatchAnswer } from './answers/match-answer';
import { NameThreeAnswer } from './answers/name-three-answer';
import { OrderAnswer } from './answers/order-answer';
import { TextAnswer } from './answers/text-answer';
import { VerseAnswer } from './answers/verse-answer';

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
  imports: [
    ChoiceAnswer,
    Clues,
    EstimateAnswer,
    LettersAnswer,
    MapAnswer,
    MatchAnswer,
    NameThreeAnswer,
    OrderAnswer,
    TextAnswer,
    VerseAnswer,
  ],
  template: `
    <p class="soft">{{ caption() }}</p>
    <h2>{{ view().prompt }}</h2>
    @if (view().hint; as hint) {
      <p class="hint">{{ hint }}</p>
    }
    @if (view().clues; as clues) {
      <app-clues [clues]="clues" [canAsk]="canAskClues()" (asked)="clueAsked.emit()" />
    }
    @switch (view().format) {
      @case ('letters') {
        <app-letters-answer
          [letters]="view().options"
          [readOnly]="readOnly()"
          (answered)="answered.emit($event)"
        />
      }
      @case ('map') {
        <app-map-answer
          [map]="view().map!"
          [options]="view().options"
          [hasNames]="view().level !== 'hard'"
          [readOnly]="readOnly()"
          (answered)="answered.emit($event)"
        />
      }
      @case ('choice')
      @case ('oddOneOut')
      @case ('trueFalse') {
        <app-choice-answer
          [isGrid]="view().format !== 'choice'"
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
      @case ('verse') {
        <app-verse-answer
          [words]="view().options"
          [readOnly]="readOnly()"
          (answered)="answered.emit($event)"
        />
      }
      @case ('estimate') {
        <app-estimate-answer
          [range]="view().range!"
          [readOnly]="readOnly()"
          (answered)="answered.emit($event)"
        />
      }
      @case ('nameThree') {
        @if (!readOnly()) {
          <app-name-three-answer (answered)="answered.emit($event)" />
        }
      }
      @case ('text')
      @case ('whoAmI') {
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
  /** Only for the player whose points depend on it. */
  readonly canAskClues = input(false);
  readonly answered = output<Answer>();
  readonly clueAsked = output<void>();

  /** The same question may arrive again while it is answered; what was tapped has to stay. */
  protected readonly view = computed(() => this.question(), {
    equal: (one, other) => JSON.stringify(one) === JSON.stringify(other),
  });
  protected readonly caption = computed(() => {
    const { category, level, format } = this.view();
    const about = `${CATEGORY_NAMES[category]}, ${LEVEL_NAMES[level]}`;
    return format === 'trueFalse' ? `${about}. Adevărat sau fals?` : about;
  });
}
