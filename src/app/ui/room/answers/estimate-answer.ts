import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberRange } from '../../../domain/model/question';

/** A number is chosen on a line; the buttons are for the last steps, too small for a finger. */
@Component({
  selector: 'app-estimate-answer',
  host: { class: 'stack' },
  template: `
    @if (readOnly()) {
      <p>Un număr între {{ range().min }} și {{ range().max }}.</p>
    } @else {
      <p class="soft">Alege numărul. Primești ceva și dacă ești aproape.</p>
      <output class="number" for="number">{{ value() }}</output>
      <input
        id="number"
        type="range"
        aria-label="Numărul"
        [min]="range().min"
        [max]="range().max"
        [value]="value()"
        (input)="value.set($any($event.target).valueAsNumber)"
      />
      <div class="row ends">
        <span class="soft">{{ range().min }}</span>
        <button type="button" class="button" aria-label="Cu unu mai puțin" (click)="move(-1)">
          −
        </button>
        <button type="button" class="button" aria-label="Cu unu mai mult" (click)="move(1)">
          +
        </button>
        <span class="soft">{{ range().max }}</span>
      </div>
      <button type="button" class="button primary" (click)="answered.emit('' + value())">
        Trimite
      </button>
    }
  `,
  styles: `
    .number {
      text-align: center;
      font: 700 2.6rem/1.1 var(--title-font);
    }
    input {
      width: 100%;
      height: 44px;
      margin: 0;
      accent-color: var(--accent);
      touch-action: none;
    }
    .ends {
      justify-content: space-between;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EstimateAnswer {
  readonly range = input.required<NumberRange>();
  readonly readOnly = input(false);
  readonly answered = output<string>();

  protected readonly middle = computed(() => Math.round((this.range().min + this.range().max) / 2));
  protected readonly value = linkedSignal(() => this.middle());

  protected move(step: number): void {
    const { min, max } = this.range();
    this.value.update((value) => Math.min(max, Math.max(min, value + step)));
  }
}
