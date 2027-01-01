import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { StudyProgress as Progress } from '../../domain/model/notice';

/** How far a Bible student has come on the way to baptism. */
@Component({
  selector: 'app-study-progress',
  template: `
    <ol>
      @for (name of progress().stages; track name) {
        <li
          [class.done]="$index < progress().stage"
          [attr.aria-current]="$index === progress().stage - 1 ? 'step' : null"
        >
          {{ name }}
        </li>
      }
    </ol>
  `,
  styles: `
    ol {
      /* Up to six steps, on two rows where the names would not fit on one. */
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
      gap: 8px 6px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      padding-top: 6px;
      border-top: 8px solid var(--paper-dark);
      color: var(--ink-soft);
      font-size: 0.8rem;
      line-height: 1.2;
      text-align: center;
    }
    .done {
      border-color: #b86b12;
      color: var(--ink);
      font-weight: 800;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudyProgress {
  readonly progress = input.required<Progress>();
}
