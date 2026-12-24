import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';

/** Items get their number in the order in which they are tapped. */
@Component({
  selector: 'app-order-answer',
  host: { class: 'stack' },
  template: `
    @if (!readOnly()) {
      <p class="soft">Apasă-le în ordine, de la primul la ultimul.</p>
    }
    @for (option of options(); track option) {
      <button
        type="button"
        class="button"
        [class.shown]="readOnly()"
        [class.selected]="chosen().includes(option)"
        [disabled]="readOnly()"
        (click)="toggle(option)"
      >
        <span class="number">{{ chosen().indexOf(option) + 1 || '' }}</span>
        <span class="text">{{ option }}</span>
      </button>
    }
    @if (!readOnly()) {
      <button
        type="button"
        class="button primary send"
        [disabled]="!isComplete()"
        (click)="answered.emit(chosen())"
      >
        Trimite
      </button>
    }
  `,
  styles: `
    .number {
      flex: 0 0 28px;
      height: 28px;
      border-radius: 50%;
      background: #fff;
      color: var(--ink);
      line-height: 28px;
    }
    .text {
      flex: 1;
      text-align: left;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderAnswer {
  readonly options = input.required<string[]>();
  readonly readOnly = input(false);
  readonly answered = output<string[]>();

  protected readonly chosen = signal<string[]>([]);
  protected readonly isComplete = computed(() => this.chosen().length === this.options().length);

  protected toggle(option: string): void {
    this.chosen.update((chosen) =>
      chosen.includes(option) ? chosen.filter((item) => item !== option) : [...chosen, option],
    );
  }
}
