import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Lesson } from '../../domain/model/question';

/** What players found wrong, for the host to send to whoever looks after the questions. */
@Component({
  selector: 'app-reported-questions',
  template: `
    <h2>Întrebări semnalate</h2>
    <ul>
      @for (question of questions(); track question.questionId) {
        <li>
          {{ question.prompt }} <strong>{{ question.answer }}</strong>
        </li>
      }
    </ul>
    <button type="button" class="button" (click)="send()">
      {{ isCopied() ? 'Am copiat lista' : canShare ? 'Trimit lista' : 'Copiez lista' }}
    </button>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    ul {
      display: grid;
      gap: 8px;
      margin: 0;
      padding-left: 20px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportedQuestions {
  readonly questions = input.required<Lesson[]>();

  protected readonly canShare = 'share' in navigator;
  protected readonly isCopied = signal(false);
  private readonly text = computed(() =>
    [
      'Calea îngustă, întrebări semnalate:',
      ...this.questions().map(
        ({ questionId, prompt, answer }) => `${questionId}: ${prompt} Răspuns: ${answer}`,
      ),
    ].join('\n'),
  );

  protected async send(): Promise<void> {
    if (this.canShare) {
      // Closing the share sheet rejects the promise; there is nothing to do about it.
      await navigator.share({ text: this.text() }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(this.text());
    this.isCopied.set(true);
  }
}
