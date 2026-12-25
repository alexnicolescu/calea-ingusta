import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-choice-answer',
  host: { '[class]': "isGrid() ? 'grid' : 'stack'" },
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
  styles: `
    :host(.grid) {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    :host(.grid) .button {
      min-height: 76px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChoiceAnswer {
  readonly options = input.required<string[]>();
  /** Side by side, for short options that are compared. */
  readonly isGrid = input(false);
  readonly readOnly = input(false);
  readonly answered = output<string>();
}
