import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { STUDY_STAGES } from '../../domain/content/bible-students';

/** How far a Bible student has come on the way to baptism. */
@Component({
  selector: 'app-study-progress',
  template: `
    <ol>
      @for (name of stages; track name) {
        <li
          [class.done]="$index < stage()"
          [attr.aria-current]="$index === stage() - 1 ? 'step' : null"
        >
          {{ name }}
        </li>
      }
    </ol>
  `,
  styles: `
    ol {
      display: flex;
      gap: 6px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      flex: 1;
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
  readonly stage = input.required<number>();
  protected readonly stages = STUDY_STAGES;
}
