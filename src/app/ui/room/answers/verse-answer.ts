import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';

/** A verse is put together from its own words. A tap on a placed word takes it back. */
@Component({
  selector: 'app-verse-answer',
  host: { class: 'stack' },
  template: `
    @if (!readOnly()) {
      <p class="soft">Atinge cuvintele în ordine.</p>
      <div class="words verse">
        @for (index of placed(); track index) {
          <button type="button" (click)="takeBack(index)">{{ words()[index] }}</button>
        }
      </div>
    }
    <div class="words">
      @for (word of words(); track $index) {
        <button
          type="button"
          [class.used]="placed().includes($index)"
          [disabled]="readOnly() || placed().includes($index)"
          (click)="placed.set([...placed(), $index])"
        >
          {{ word }}
        </button>
      }
    </div>
    @if (!readOnly()) {
      <button
        type="button"
        class="button primary send"
        [disabled]="placed().length < words().length"
        (click)="answered.emit(verse())"
      >
        Trimite
      </button>
    }
  `,
  styles: `
    .words {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .words button {
      min-height: 44px;
      padding: 6px 12px;
      border: 0;
      border-radius: 12px;
      background: var(--paper-dark);
      color: var(--ink);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .verse {
      align-content: flex-start;
      min-height: 110px;
      padding: 8px;
      border-radius: 14px;
      box-shadow: inset 0 0 0 2px var(--paper-dark);
    }
    .verse button {
      background: #f0b429;
      animation: place 0.18s ease-out;
    }
    .words .used {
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
export class VerseAnswer {
  readonly words = input.required<string[]>();
  readonly readOnly = input(false);
  readonly answered = output<string[]>();

  /** The words by their place among the shuffled ones, because the same word may come twice. */
  protected readonly placed = linkedSignal<number[]>(() => (this.words(), []));
  protected readonly verse = computed(() => this.placed().map((index) => this.words()[index]));

  protected takeBack(index: number): void {
    this.placed.update((placed) => placed.filter((other) => other !== index));
  }
}
