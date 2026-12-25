import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { CARDS } from '../../domain/content/cards';
import { CardType, GatheringCard } from '../../domain/model/card';
import { Command } from '../../domain/model/command';
import { PublicPlayer } from '../../domain/model/views';
import { CardList } from './card-list';
import { GatherForm } from './gather-form';

/** One card too many: it may be used at once, or one of the cards goes. */
@Component({
  selector: 'app-extra-card',
  imports: [CardList, GatherForm],
  template: `
    @if (gathering(); as card) {
      <app-gather-form [card]="card" [others]="others()" (done)="done.emit($event)" />
      <button type="button" class="button" (click)="gathering.set(null)">Înapoi</button>
    } @else {
      <h2>Ai prea multe cărți</h2>
      @if (usable().length) {
        <p>Poți folosi una chiar acum:</p>
        @for (card of usable(); track card) {
          <button type="button" class="button primary" (click)="use(card)">
            Folosesc cartea {{ info[card].name }}
          </button>
        }
      }
      <p>{{ usable().length ? 'Sau alege la care renunți:' : 'Alege la care renunți:' }}</p>
      <app-card-list
        [cards]="cards()"
        [selectable]="true"
        (picked)="done.emit({ type: 'discard', card: $event })"
      />
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExtraCard {
  readonly cards = input.required<CardType[]>();
  readonly usable = input.required<CardType[]>();
  readonly others = input.required<PublicPlayer[]>();
  readonly done = output<Command>();

  protected readonly info = CARDS;
  protected readonly gathering = signal<GatheringCard | null>(null);

  protected use(card: CardType): void {
    if (card === 'hospitality' || card === 'broadcasting') this.gathering.set(card);
    else this.done.emit({ type: 'useCard', card });
  }
}
