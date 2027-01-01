import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { Sounds } from '../../application/sounds';
import { Notice } from '../../domain/model/notice';
import { MoreBelow } from '../shared/more-below';
import { NoticeView } from './notice-view';

const SHOW_MILLISECONDS = 6000;

/** Shows the news one at a time. Those with something to learn wait to be closed. */
@Component({
  selector: 'app-inbox',
  imports: [MoreBelow, NoticeView],
  template: `
    @if (current(); as notice) {
      <section class="panel" role="status">
        <app-notice [notice]="notice" />
        <button type="button" class="button wide send" (click)="close(notice)">Am înțeles</button>
        <app-more-below />
      </section>
    }
  `,
  styles: `
    .panel {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 70dvh;
      overflow-y: auto;
      overscroll-behavior: contain;
      --more-below: 62px;
      animation: drop 0.3s ease-out;
    }
    @keyframes drop {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Inbox {
  readonly notices = input.required<Notice[]>();
  /** Keeps the news for later, while something with a clock needs the whole screen. */
  readonly held = input(false);

  private readonly sounds = inject(Sounds);
  private readonly lastSeen = signal(0);
  protected readonly current = computed(() =>
    this.held() ? undefined : this.notices().find(({ id }) => id > this.lastSeen()),
  );
  private readonly currentId = computed(() => this.current()?.id);

  constructor() {
    effect((onCleanup) => {
      if (this.currentId() === undefined) return;
      const notice = this.current()!;
      this.sounds.play(notice.tone === 'good' ? 'good' : 'event');
      if (notice.lesson) return;
      const timer = setTimeout(() => this.close(notice), SHOW_MILLISECONDS);
      onCleanup(() => clearTimeout(timer));
    });
  }

  protected close({ id }: Notice): void {
    this.lastSeen.set(id);
  }
}
