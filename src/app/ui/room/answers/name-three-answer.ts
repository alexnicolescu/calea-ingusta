import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';

const MAX_LENGTH = 40;

@Component({
  selector: 'app-name-three-answer',
  template: `
    <form class="stack" (submit)="send($event)">
      <p class="soft">Scrie-le din memorie. Fiecare răspuns bun aduce ceva.</p>
      @for (text of texts(); track $index) {
        <input
          class="field"
          autocomplete="off"
          [attr.aria-label]="'Răspunsul ' + ($index + 1)"
          [placeholder]="$index + 1"
          [maxLength]="maxLength"
          [value]="text"
          enterkeyhint="next"
          (keydown.enter)="goToNext($event)"
          (input)="write($index, $any($event.target).value)"
        />
      }
      <button class="button primary" [disabled]="written().length === 0">Trimite</button>
    </form>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NameThreeAnswer {
  readonly answered = output<string[]>();

  protected readonly maxLength = MAX_LENGTH;
  protected readonly texts = signal(['', '', '']);
  protected readonly written = computed(() =>
    this.texts()
      .map((text) => text.trim())
      .filter((text) => text !== ''),
  );

  protected write(place: number, text: string): void {
    this.texts.update((texts) => texts.map((old, index) => (index === place ? text : old)));
  }

  /** Enter sends the answer only from the last field. */
  protected goToNext(event: Event): void {
    const next = (event.target as HTMLElement).nextElementSibling;
    if (!(next instanceof HTMLInputElement)) return;
    event.preventDefault();
    next.focus();
  }

  protected send(event: Event): void {
    event.preventDefault();
    if (this.written().length > 0) this.answered.emit(this.written());
  }
}
