import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { TurnSignal } from '../../application/turn-signal';
import { Command } from '../../domain/model/command';
import { GameView, PrivateView } from '../../domain/model/views';
import { Confetti } from '../shared/confetti';
import { MoreBelow } from '../shared/more-below';
import { Board } from './board';
import { ExtraCard } from './extra-card';
import { Inbox } from './inbox';
import { MyStatus } from './my-status';
import { MyStep } from './my-step';
import { PausePanel } from './pause-panel';
import { PlayerStrip } from './player-strip';
import { RoundBanner } from './round-banner';
import { RoundAnnouncement } from './round-announcement';
import { Scenery } from './scenery/scenery';
import { seasonOf } from './scenery/season';
import { TurnCaption } from './turn-caption';

/** The game on a player's phone. */
@Component({
  selector: 'app-game-table',
  imports: [
    Board,
    Confetti,
    ExtraCard,
    Inbox,
    MoreBelow,
    MyStatus,
    MyStep,
    PausePanel,
    PlayerStrip,
    RoundAnnouncement,
    RoundBanner,
    Scenery,
    TurnCaption,
  ],
  templateUrl: './game-table.html',
  styleUrl: './game-table.css',
  host: { '[attr.data-season]': 'season()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GameTable {
  readonly game = input.required<GameView>();
  readonly me = input.required<PrivateView>();
  readonly myId = input.required<string>();
  readonly isHost = input(false);
  readonly isHostOnline = input(true);
  readonly command = output<Command>();
  /** The host's decisions about the whole game. */
  readonly paused = output<void>();
  readonly resumed = output<void>();
  readonly ended = output<void>();

  /** Nothing covers the board while a pawn is on its way. */
  protected readonly isWalking = signal(false);
  protected readonly season = computed(() => seasonOf(this.game()));
  protected readonly isMyMove = computed(() => this.me().step !== null);
  protected readonly hasQuestion = computed(() => !!this.game().step.question);
  protected readonly others = computed(() =>
    this.game().players.filter(({ id }) => id !== this.myId()),
  );
  protected readonly myself = computed(() =>
    this.game().players.find(({ id }) => id === this.myId()),
  );

  /** Known only to this player, so it is celebrated only on this phone. */
  protected readonly enduredTrial = computed(() => {
    const step = this.me().step;
    const hasEndured = step?.kind === 'notice' && step.notice.die && step.notice.tone === 'good';
    return hasEndured ? this.game().step.id : null;
  });

  private readonly footer = viewChild.required<ElementRef<HTMLElement>>('footer');
  protected readonly sheetTop = signal<number | null>(null);
  private readonly sheet = viewChild<ElementRef<HTMLElement>>('sheet');
  private readonly stepId = computed(() => this.game().step.id);

  constructor() {
    effect((onCleanup) => {
      const footer = this.footer().nativeElement;
      const observer = new ResizeObserver(() =>
        this.sheetTop.set(footer.getBoundingClientRect().top),
      );
      observer.observe(footer);
      onCleanup(() => observer.disconnect());
    });
    effect(() => {
      // A new step is read from its beginning.
      this.stepId();
      const sheet = this.sheet()?.nativeElement;
      if (sheet) sheet.scrollTop = 0;
    });
    const turnSignal = inject(TurnSignal);
    const turnKey = computed(() => this.me().step?.kind === 'roll' && this.game().step.id);
    effect(() => {
      if (turnKey()) turnSignal.give();
    });
  }
}
