import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { TurnSignal } from '../../application/turn-signal';
import { Command } from '../../domain/model/command';
import { GameView, PrivateView } from '../../domain/model/views';
import { Board } from './board';
import { CardList } from './card-list';
import { Inbox } from './inbox';
import { MyStatus } from './my-status';
import { MyStep } from './my-step';
import { PlayerStrip } from './player-strip';
import { RoundBanner } from './round-banner';
import { TurnCaption } from './turn-caption';

/** The game on a player's phone. */
@Component({
  selector: 'app-game-table',
  imports: [Board, CardList, Inbox, MyStatus, MyStep, PlayerStrip, RoundBanner, TurnCaption],
  templateUrl: './game-table.html',
  styleUrl: './game-table.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameTable {
  readonly game = input.required<GameView>();
  readonly me = input.required<PrivateView>();
  readonly myId = input.required<string>();
  readonly isHostOnline = input(true);
  readonly command = output<Command>();

  /** Nothing covers the board while a pawn is on its way. */
  protected readonly isWalking = signal(false);
  protected readonly isMyMove = computed(() => this.me().step !== null);
  protected readonly hasQuestion = computed(() => !!this.game().step.question);
  protected readonly myself = computed(() =>
    this.game().players.find(({ id }) => id === this.myId()),
  );

  constructor() {
    const turnSignal = inject(TurnSignal);
    const turnKey = computed(() => this.me().step?.kind === 'roll' && this.game().step.id);
    effect(() => {
      if (turnKey()) turnSignal.give();
    });
  }
}
