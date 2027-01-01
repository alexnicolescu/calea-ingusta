import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { CARDS } from '../../domain/content/cards';
import { CardType, GatheringCard, isTransferable } from '../../domain/model/card';
import { Command } from '../../domain/model/command';
import { Duty, PublicPlayer, StudyView } from '../../domain/model/views';
import { CardList } from './card-list';
import { GatherForm } from './gather-form';
import { PlayerPicker } from './player-picker';

type Plan = 'encourage' | GatheringCard | 'gift' | 'trade';

const WARNINGS: Record<Duty, string> = {
  care: 'Nu te-ai mai îngrijit de tine de câteva mutări. Dacă amâni din nou, spiritualitatea ta scade.',
  help: 'De câteva mutări te îngrijești doar de tine. Dacă nu ajuți pe cineva acum, spiritualitatea ta scade.',
};

/** The one thing a player does at the end of a turn. */
@Component({
  selector: 'app-end-action',
  imports: [CardList, GatherForm, PlayerPicker],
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
        [class.primary]="duty() === 'care'"
        (click)="done.emit({ type: 'care' })"
      >
        Mă îngrijesc de mine
      </button>
      @if (canTeach()) {
        @if (study()?.isFading) {
          <p class="warning">
            Nu ai mai studiat de mult cu {{ study()?.name }}. Dacă amâni din nou, studiul se
            oprește.
          </p>
        }
        <button type="button" class="button" (click)="done.emit({ type: 'teachBible' })">
          {{ study() ? 'Studiez Biblia cu ' + study()?.name : 'Ies în predicare' }}
        </button>
      }
      <button
        type="button"
        class="button"
        [class.primary]="duty() === 'help'"
        (click)="plan.set('encourage')"
      >
        Încurajez pe cineva ({{ cost() ? 'mă costă ' + cost() : 'nu mă costă nimic' }})
      </button>
      @if (cards().includes('hospitality')) {
        <button type="button" class="button" (click)="plan.set('hospitality')">
          Invit pe cineva în vizită (Ospitalitate)
        </button>
      }
      @if (cards().includes('broadcasting')) {
        <button type="button" class="button" (click)="plan.set('broadcasting')">
          Ne uităm împreună (Broadcasting cu grupa)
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
      @if (gathering(); as card) {
        <app-gather-form [card]="card" [others]="others()" (done)="done.emit($event)" />
      } @else if (needsCard()) {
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
  readonly study = input<StudyView>();
  readonly canTeach = input(true);
  readonly done = output<Command>();

  protected readonly warnings = WARNINGS;
  protected readonly plan = signal<Plan | null>(null);
  protected readonly card = signal<CardType | null>(null);
  protected readonly transferable = computed(() => this.cards().filter(isTransferable));
  protected readonly needsCard = computed(() =>
    this.plan() === 'gift' || this.plan() === 'trade' ? !this.card() : false,
  );
  protected readonly gathering = computed(() => {
    const plan = this.plan();
    return plan === 'hospitality' || plan === 'broadcasting' ? plan : null;
  });
  protected readonly question = computed(() => {
    const card = this.card();
    if (!card) return 'Pe cine încurajezi?';
    return `Cui ${this.plan() === 'gift' ? 'dăruiești' : 'propui schimbul pentru'} cartea ${CARDS[card].name}?`;
  });

  protected finish(playerId: string): void {
    const card = this.card();
    const plan = this.plan();
    if (plan === 'encourage') this.done.emit({ type: 'encourage', playerId });
    else if (card) {
      this.done.emit({ type: plan === 'gift' ? 'gift' : 'offerTrade', playerId, card });
    }
  }

  protected goBack(): void {
    this.card.set(null);
    this.plan.set(null);
  }
}
