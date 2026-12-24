import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NoticeContent } from '../../domain/model/notice';
import { LessonView } from '../shared/lesson-view';

@Component({
  selector: 'app-notice',
  imports: [LessonView],
  template: `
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
