import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-choice-answer',
  host: { class: 'stack' },
  template: `
    @for (option of options(); track option) {
      <button
        type="button"
        class="button"
        [class.shown]="readOnly()"
        [disabled]="readOnly()"
        (click)="answered.emit(option)"
      >
        {{ option }}
      </button>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChoiceAnswer {
  readonly options = input.required<string[]>();
  readonly readOnly = input(false);
  readonly answered = output<string>();
}
