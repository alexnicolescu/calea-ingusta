import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RoomSession } from '../../application/room-session';
import { Lesson } from '../../domain/model/question';

const FEW_SOURCES = 2;

/** "Ce învățăm": the right answer, why, and where to read more. */
@Component({
  selector: 'app-lesson',
  template: `
    <p class="answer">{{ lesson().answer }}</p>
    <p>{{ lesson().text }}</p>
    <details [open]="lesson().sources.length <= fewSources">
      <summary>Citește pe jw.org</summary>
      <ul>
        @for (source of lesson().sources; track source.url) {
          <li>
            <a [href]="source.url" target="_blank" rel="noopener">{{ source.label }}</a>
          </li>
        }
      </ul>
    </details>
    @if (canReport()) {
      @if (isReported()) {
        <p class="soft">Mulțumim! Gazda vede la final întrebările semnalate.</p>
      } @else {
        <button type="button" (click)="report()">Semnalează o greșeală</button>
      }
    }
  `,
  styles: `
    :host {
      display: block;
      padding: 12px 14px;
      border-radius: 14px;
      background: var(--paper);
    }
    .answer {
      margin-bottom: 4px;
      font-weight: 800;
      font-size: 1.1rem;
    }
    details {
      margin-top: 8px;
    }
    button {
      margin-top: 4px;
      padding: 8px 0;
      border: 0;
      background: none;
      color: var(--ink-soft);
      font-size: 0.9rem;
      text-decoration: underline;
      cursor: pointer;
    }
    summary {
      cursor: pointer;
      color: var(--ink-soft);
    }
    ul {
      margin: 4px 0 0;
      padding-left: 20px;
    }
    a {
      display: inline-block;
      padding: 4px 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonView {
  readonly lesson = input.required<Lesson>();
  protected readonly fewSources = FEW_SOURCES;

  /** Missing where nobody plays. */
  private readonly session = inject(RoomSession, { optional: true });
  private readonly reportedId = signal('');
  protected readonly isReported = computed(() => this.reportedId() === this.lesson().questionId);

  protected canReport(): boolean {
    return this.session?.isPlayer() ?? false;
  }

  protected report(): void {
    const { questionId } = this.lesson();
    this.session?.send({ type: 'reportQuestion', questionId });
    this.reportedId.set(questionId);
  }
}
