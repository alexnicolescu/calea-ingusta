import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { CARDS, MOST_GUESTS } from '../../domain/content/cards';
import { GatheringCard } from '../../domain/model/card';
import { Command } from '../../domain/model/command';
import { PublicPlayer } from '../../domain/model/views';
import { PlayerPicker } from './player-picker';

/** Whom the player brings together with a card. */
@Component({
  selector: 'app-gather-form',
  imports: [PlayerPicker],
  template: `
    <h2>{{ name() }}</h2>
    @if (most() === 1) {
      <p>Pe cine inviți? Primiți amândoi câte 1 punct.</p>
      <app-player-picker [players]="others()" (picked)="invite([$event])" />
    } @else {
      <p>Pe cine inviți? Alege cel mult {{ most() }}. Primiți toți câte 1 punct.</p>
      <app-player-picker [players]="others()" [selected]="guests()" (picked)="toggle($event)" />
      <button
        type="button"
        class="button primary"
        [disabled]="!guests().length"
        (click)="invite(guests())"
      >
        Ne uităm împreună
      </button>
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
export class GatherForm {
  readonly card = input.required<GatheringCard>();
  readonly others = input.required<PublicPlayer[]>();
  readonly done = output<Command>();

  protected readonly name = computed(() => CARDS[this.card()].name);
  protected readonly most = computed(() => MOST_GUESTS[this.card()]);
  private readonly otherIds = computed(() =>
    this.others()
      .map(({ id }) => id)
      .join(),
  );
  /** Everybody, when there is room for everybody. */
  protected readonly guests = linkedSignal(() => {
    const ids = this.otherIds().split(',');
    return ids.length <= this.most() ? ids : [];
  });

  protected toggle(id: string): void {
    this.guests.update((guests) => {
      if (guests.includes(id)) return guests.filter((guest) => guest !== id);
      return guests.length < this.most() ? [...guests, id] : guests;
    });
  }

  protected invite(playerIds: string[]): void {
    this.done.emit({ type: 'gather', card: this.card(), playerIds });
  }
}
