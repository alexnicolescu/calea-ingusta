import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';

/** The answer is put together from its own letters. A tap on a placed letter takes it back. */
@Component({
  selector: 'app-letters-answer',
  host: { class: 'stack' },
  template: `
    @if (!readOnly()) {
      <p class="soft">Atinge literele în ordine.</p>
      <div class="letters word">
        @for (letter of letters(); track $index) {
          @let place = placed()[$index];
          <button
            type="button"
            [class.empty]="place === undefined"
            [disabled]="place === undefined"
            (click)="takeBack(place)"
          >
            {{ place === undefined ? '' : letters()[place] }}
          </button>
        }
      </div>
    }
    <div class="letters">
      @for (letter of letters(); track $index) {
        <button
          type="button"
          [class.used]="placed().includes($index)"
          [disabled]="readOnly() || placed().includes($index)"
          (click)="placed.set([...placed(), $index])"
        >
          {{ letter }}
        </button>
      }
    </div>
    @if (!readOnly()) {
      <button
        type="button"
        class="button primary"
        [disabled]="placed().length < letters().length"
        (click)="answered.emit(word())"
      >
        Trimite
      </button>
    }
  `,
  styles: `
    .letters {
      display: flex;
      justify-content: center;
      gap: 6px;
    }
    .letters button {
      flex: 0 1 46px;
      min-width: 0;
      height: 50px;
      padding: 0;
      border: 0;
      border-radius: 12px;
      background: var(--paper-dark);
      color: var(--ink);
      font: 700 1.4rem/50px var(--title-font);
      cursor: pointer;
      transition: transform 0.12s;
    }
    .letters button:active:enabled {
      transform: scale(0.9);
    }
    .word button {
      background: #f0b429;
      animation: place 0.18s ease-out;
    }
    .word .empty {
      background: none;
      box-shadow: inset 0 0 0 2px var(--paper-dark);
      cursor: default;
      animation: none;
    }
    .letters .used {
      opacity: 0.25;
    }
    @keyframes place {
      from {
        transform: scale(0.6);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LettersAnswer {
  readonly letters = input.required<string[]>();
  readonly readOnly = input(false);
  readonly answered = output<string>();

  /** The letters by their place among the shuffled ones, because the same letter may come twice. */
  protected readonly placed = linkedSignal<number[]>(() => (this.letters(), []));
  protected readonly word = computed(() =>
    this.placed()
      .map((index) => this.letters()[index])
      .join(''),
  );

  protected takeBack(index: number): void {
    this.placed.update((placed) => placed.filter((other) => other !== index));
  }
}
