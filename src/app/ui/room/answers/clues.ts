import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ShownClues } from '../../../domain/model/question';

/** What somebody from the Bible says about themselves, one clue at a time. */
@Component({
  selector: 'app-clues',
  host: { class: 'stack' },
  template: `
    <ol>
      @for (text of clues().texts; track text) {
        <li>{{ text }}</li>
      }
    </ol>
    @if (canAsk() && clues().left) {
      <button type="button" class="button" (click)="asked.emit()">
        Încă un indiciu
        <small>{{ clues().texts.length < 3 ? 'cu un punct mai puțin' : 'pe același punct' }}</small>
      </button>
    }
  `,
  styles: `
    ol {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      padding: 9px 14px;
      border-radius: 4px 16px 16px;
      background: #e3f1f6;
      line-height: 1.3;
      animation: say 0.35s ease-out;
    }
    .button {
      flex-direction: column;
      gap: 0;
    }
    small {
      font-weight: 400;
    }
    @keyframes say {
      from {
        opacity: 0;
        transform: translateX(-24px);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Clues {
  readonly clues = input.required<ShownClues>();
  readonly canAsk = input(false);
  readonly asked = output<void>();
}
