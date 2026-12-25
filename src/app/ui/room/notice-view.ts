import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NoticeContent } from '../../domain/model/notice';
import { LessonView } from '../shared/lesson-view';
import { RollingDie } from '../shared/rolling-die';

@Component({
  selector: 'app-notice',
  imports: [LessonView, RollingDie],
  host: { '[class.after-die]': '!!notice().die' },
  template: `
    @if (notice().die; as die) {
      <app-rolling-die [side]="die" />
    }
    <h2 [class]="notice().tone">{{ notice().title }}</h2>
    <p>{{ notice().text }}</p>
    @if (notice().lesson; as lesson) {
      <app-lesson [lesson]="lesson" />
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    app-rolling-die {
      align-self: center;
    }
    /* The result is told only after the die has stopped. */
    :host(.after-die) > :not(app-rolling-die) {
      animation: tell 0.3s 1.1s both;
    }
    @keyframes tell {
      from {
        opacity: 0;
      }
    }
    .good {
      color: var(--good);
    }
    .bad {
      color: var(--bad);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoticeView {
  readonly notice = input.required<NoticeContent>();
}
