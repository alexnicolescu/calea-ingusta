import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { CARDS } from '../../domain/content/cards';
import { CardType, isTransferable } from '../../domain/model/card';
import { Command } from '../../domain/model/command';
import { Duty, PublicPlayer } from '../../domain/model/views';
import { CardList } from './card-list';
import { PlayerPicker } from './player-picker';

type Plan = 'encourage' | 'invite' | 'gift' | 'trade';

const WARNINGS: Record<Duty, string> = {
  care: 'Nu te-ai mai îngrijit de tine de câteva mutări. Dacă amâni din nou, spiritualitatea ta scade.',
  help: 'De câteva mutări te îngrijești doar de tine. Dacă nu ajuți pe cineva acum, spiritualitatea ta scade.',
};

/** The one thing a player does at the end of a turn. */
@Component({
  selector: 'app-end-action',
  imports: [CardList, PlayerPicker],
  template: `
    @if (!plan()) {
      <h2>Ce faci la sfârșitul mutării?</h2>
      @if (duty(); as duty) {
        <p class="warning">{{ warnings[duty] }}</p>
      }
      @if (isUpset()) {
        <button type="button" class="button" (click)="done.emit({ type: 'makePeace' })">
          Mă împac cu fratele care m-a supărat
        </button>
      }
      <button
        type="button"
        class="button"
        [class.primary]="duty() !== 'help'"
        (click)="done.emit({ type: 'care' })"
      >
        Mă îngrijesc de mine
      </button>
      <button
        type="button"
        class="button"
        [class.primary]="duty() === 'help'"
        (click)="plan.set('encourage')"
      >
        Încurajez pe cineva ({{ cost() ? 'mă costă ' + cost() : 'nu mă costă nimic' }})
      </button>
      @if (cards().includes('hospitality')) {
        <button type="button" class="button" (click)="plan.set('invite')">
          Invit pe cineva în vizită (Ospitalitate)
        </button>
      }
      <button
        type="button"
        class="button"
        [disabled]="!transferable().length"
        (click)="plan.set('gift')"
      >
        Dăruiesc o carte
      </button>
      <button
        type="button"
        class="button"
        [disabled]="!transferable().length"
        (click)="plan.set('trade')"
      >
        Propun un schimb de cărți
      </button>
    } @else {
      @if (needsCard()) {
        <h2>{{ plan() === 'gift' ? 'Ce carte dăruiești?' : 'Ce carte oferi la schimb?' }}</h2>
        <app-card-list [cards]="transferable()" [selectable]="true" (picked)="card.set($event)" />
      } @else {
        <h2>{{ question() }}</h2>
        <app-player-picker [players]="others()" (picked)="finish($event)" />
      }
      <button type="button" class="button" (click)="goBack()">Înapoi</button>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .warning {
      font-weight: 700;
      color: var(--bad);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EndAction {
  readonly cards = input.required<CardType[]>();
  readonly others = input.required<PublicPlayer[]>();
  readonly cost = input.required<number>();
  readonly duty = input<Duty | null>(null);
  readonly isUpset = input(false);
  readonly done = output<Command>();

  protected readonly warnings = WARNINGS;
  protected readonly plan = signal<Plan | null>(null);
  protected readonly card = signal<CardType | null>(null);
  protected readonly transferable = computed(() => this.cards().filter(isTransferable));
  protected readonly needsCard = computed(() =>
    this.plan() === 'gift' || this.plan() === 'trade' ? !this.card() : false,
  );
  protected readonly question = computed(() => {
    const card = this.card();
    if (!card) return this.plan() === 'invite' ? 'Pe cine inviți?' : 'Pe cine încurajezi?';
    return `Cui ${this.plan() === 'gift' ? 'dăruiești' : 'propui schimbul pentru'} cartea ${CARDS[card].name}?`;
  });

  protected finish(playerId: string): void {
    const card = this.card();
    const plan = this.plan();
    if (plan === 'encourage' || plan === 'invite') this.done.emit({ type: plan, playerId });
    else if (card) {
      this.done.emit({ type: this.plan() === 'gift' ? 'gift' : 'offerTrade', playerId, card });
    }
  }

  protected goBack(): void {
    this.card.set(null);
    this.plan.set(null);
  }
}
