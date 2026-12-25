import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CARDS } from '../../domain/content/cards';
import { CardType } from '../../domain/model/card';
import { CardPicture } from '../shared/card-picture';

/** Cards to look at or, when "selectable", to choose from. */
@Component({
  selector: 'app-card-list',
  host: { '[class.many]': 'cards().length > 3' },
  imports: [CardPicture],
  template: `
    @for (card of cards(); track $index) {
      <button
        type="button"
        [class]="'card ' + card"
        [disabled]="!selectable()"
        (click)="picked.emit(card)"
      >
        <app-card-picture [type]="card" />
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
      justify-content: center;
      gap: 8px;
    }
    .card {
      flex: 0 1 150px;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-height: 172px;
      padding: 6px 4px;
      border: 4px solid #fffdf6;
      border-radius: 16px;
      box-shadow: 0 3px 8px rgb(20 50 74 / 0.28);
      color: #fff;
      font-size: 0.8rem;
      line-height: 1.25;
      text-align: center;
      animation: deal 0.35s ease-out backwards;
    }
    /* Two in a row, lower, because four next to each other are too narrow for their names. */
    :host(.many) {
      flex-wrap: wrap;
    }
    :host(.many) .card {
      flex: 0 1 calc(50% - 4px);
      min-height: 0;
    }
    :host(.many) app-card-picture {
      align-self: center;
      width: 72px;
    }
    .card:nth-child(2) {
      animation-delay: 0.07s;
    }
    .card:nth-child(3) {
      animation-delay: 0.14s;
    }
    app-card-picture {
      overflow: hidden;
      border-radius: 9px;
      background: rgb(255 255 255 / 0.22);
    }
    @keyframes deal {
      from {
        opacity: 0;
        transform: translateY(40px) rotate(-8deg);
      }
    }
    .card:enabled {
      cursor: pointer;
    }
    strong {
      font-size: clamp(0.72rem, 3.4vw, 0.95rem);
      line-height: 1.1;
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
    .broadcasting {
      background: #34508f;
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
