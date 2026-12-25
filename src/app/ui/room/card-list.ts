import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CARDS } from '../../domain/content/cards';
import { CardType } from '../../domain/model/card';

/** Cards to look at or, when "selectable", to choose from. */
@Component({
  selector: 'app-card-list',
  template: `
    @for (card of cards(); track $index) {
      <button
        type="button"
        [class]="'card ' + card"
        [disabled]="!selectable()"
        (click)="picked.emit(card)"
      >
        <strong>{{ info[card].name }}</strong>
        <span>{{ info[card].description }}</span>
      </button>
    } @empty {
      <p class="soft">Nu ai nicio carte.</p>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .card {
      flex: 1 1 100px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-height: 96px;
      padding: 10px;
      border: 0;
      border-radius: 14px;
      color: #fff;
      font-size: 0.85rem;
      line-height: 1.25;
      text-align: left;
    }
    .card:enabled {
      cursor: pointer;
    }
    strong {
      font-size: 1rem;
    }
    .elders {
      background: #22638f;
    }
    .prayer {
      background: #6d4aa0;
    }
    .study {
      background: #1c7268;
    }
    .friend {
      background: #b8406b;
    }
    .hospitality {
      background: #a04f1d;
    }
    .familyWorship {
      background: #4b7030;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardList {
  readonly cards = input.required<CardType[]>();
  readonly selectable = input(false);
  readonly picked = output<CardType>();

  protected readonly info = CARDS;
}
