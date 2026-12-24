import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';

const MAX_LENGTH = 40;

@Component({
  selector: 'app-text-answer',
  template: `
    <form class="stack" (submit)="send($event)">
      <label class="soft" for="answer">Scrie răspunsul, cel mult trei cuvinte</label>
      <input
        id="answer"
        class="field"
        autocomplete="off"
        [maxLength]="maxLength"
        [value]="text()"
        (input)="text.set($any($event.target).value)"
      />
      <button class="button primary" [disabled]="!text().trim()">Trimite</button>
    </form>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextAnswer {
  readonly answered = output<string>();

  protected readonly maxLength = MAX_LENGTH;
  protected readonly text = signal('');

  protected send(event: Event): void {
    event.preventDefault();
    if (this.text().trim()) this.answered.emit(this.text().trim());
  }
}
