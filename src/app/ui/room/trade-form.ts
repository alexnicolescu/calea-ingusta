import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CARDS } from '../../domain/content/cards';
import { CardType, isTransferable } from '../../domain/model/card';
import { Command } from '../../domain/model/command';
import { StepOf } from '../../domain/model/step';
import { CardList } from './card-list';

@Component({
  selector: 'app-trade-form',
  imports: [CardList],
  template: `
    <h2>{{ from() }} îți oferă cartea {{ offeredName() }}</h2>
    <p>Alege ce dai la schimb, sau păstrează-ți cărțile.</p>
    <app-card-list
      [cards]="transferable()"
      [selectable]="true"
      (picked)="done.emit({ type: 'respondTrade', card: $event })"
    />
    <button type="button" class="button" (click)="done.emit({ type: 'respondTrade', card: null })">
      Nu fac schimb
    </button>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TradeForm {
  readonly step = input.required<StepOf<'trade'>>();
  readonly cards = input.required<CardType[]>();
  readonly from = input.required<string>();
  readonly done = output<Command>();

  protected readonly offeredName = computed(() => CARDS[this.step().offered].name);
  protected readonly transferable = computed(() => this.cards().filter(isTransferable));
}
