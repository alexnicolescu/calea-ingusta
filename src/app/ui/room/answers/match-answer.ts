import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';

/** The highlighted item on the left receives the option that is tapped. */
@Component({
  selector: 'app-match-answer',
  host: { class: 'stack' },
  template: `
    @for (item of left(); track item; let index = $index) {
      <button
        type="button"
        class="pair"
        [class.current]="!readOnly() && index === current()"
        [disabled]="readOnly()"
        (click)="current.set(index)"
      >
        <strong>{{ item }}</strong>
        <span>{{ chosen()[index] ?? '…' }}</span>
      </button>
    }
    @if (!readOnly()) {
      <p class="soft">Alege perechea pentru „{{ left()[current()] }}”:</p>
    }
    <div class="options">
      @for (option of options(); track option) {
        <button
          type="button"
          class="button"
          [class.shown]="readOnly()"
          [class.selected]="chosen().includes(option)"
          [disabled]="readOnly()"
          (click)="choose(option)"
        >
          {{ option }}
        </button>
      }
    </div>
    @if (!readOnly()) {
      <button type="button" class="button primary send" [disabled]="!isComplete()" (click)="send()">
        Trimite
      </button>
    }
  `,
  styles: `
    .options {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      overflow-wrap: break-word;
    }
    .options .button {
      padding: 6px 10px;
    }
    .pair {
      display: flex;
      flex-wrap: wrap;
      gap: 2px 8px;
      min-height: 44px;
      padding: 8px 12px;
      border: 2px solid var(--paper-dark);
      border-radius: 14px;
      background: #fff;
      text-align: left;
    }
    .current {
      border-color: var(--accent);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MatchAnswer {
  readonly left = input.required<string[]>();
  readonly options = input.required<string[]>();
  readonly readOnly = input(false);
  readonly answered = output<string[]>();

  protected readonly chosen = linkedSignal<(string | null)[]>(() => this.left().map(() => null));
  protected readonly current = linkedSignal(() => (this.left(), 0));
  protected readonly isComplete = computed(() => this.chosen().every((option) => option !== null));

  protected choose(option: string): void {
    const chosen = this.chosen().map((other) => (other === option ? null : other));
    chosen[this.current()] = option;
    this.chosen.set(chosen);
    const nextEmpty = chosen.indexOf(null);
    if (nextEmpty >= 0) this.current.set(nextEmpty);
  }

  protected send(): void {
    this.answered.emit(this.chosen().filter((option) => option !== null));
  }
}
