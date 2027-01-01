import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { Sounds } from '../../application/sounds';
import { GameView, PrivateView } from '../../domain/model/views';
import { LessonView } from '../shared/lesson-view';
import { Pawn } from '../shared/pawn/pawn';
import { ReportedQuestions } from './reported-questions';
import { RoadEnd } from './road-end';
import { Story } from './story/story';

@Component({
  selector: 'app-finale',
  imports: [LessonView, Pawn, ReportedQuestions, RoadEnd, Story],
  templateUrl: './finale.html',
  styleUrl: './finale.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Finale {
  readonly game = input.required<GameView>();
  readonly myId = input('');
  /** Missing on the shared screen. */
  readonly me = input<PrivateView | null>(null);
  readonly pointsRevealed = output<void>();

  protected readonly faithful = computed(() => {
    const { outcomes, players } = this.game();
    return outcomes
      .filter(({ endured }) => endured)
      .map((outcome) => ({
        ...outcome,
        player: players.find(({ id }) => id === outcome.playerId)!,
      }));
  });
  protected readonly myOutcome = computed(() =>
    this.game().outcomes.find(({ playerId }) => playerId === this.myId()),
  );

  constructor() {
    const sounds = inject(Sounds);
    effect(() => sounds.play('finale'));
  }
}
