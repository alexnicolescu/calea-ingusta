import { ChangeDetectionStrategy, Component, input } from '@angular/core';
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
}
