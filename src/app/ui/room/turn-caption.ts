import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { StepKind } from '../../domain/model/step';
import { GameView } from '../../domain/model/views';
import { Countdown } from '../shared/countdown';
import { Die } from '../shared/die';
import { QuestionForm } from './question-form';

const DOING: Record<StepKind, string> = {
  roll: 'este la rând',
  question: 'răspunde la o întrebare',
  groupQuestion: 'a adus o întrebare pentru toți',
  trial: 'trece printr-o încercare',
  choice: 'are de ales',
  pickPlayer: 'se gândește la cineva',
  notice: 'își continuă drumul',
  endAction: 'își încheie mutarea',
  trade: 'propune un schimb de cărți',
};

/** What everybody may know about somebody else's turn. */
@Component({
  selector: 'app-turn-caption',
  imports: [Countdown, Die, QuestionForm],
  template: `
    <div class="row">
      @if (die(); as side) {
        <app-die [side]="side" />
      }
      <p>
        <strong>{{ activeName() }}</strong> {{ doing() }}
      </p>
    </div>
    @if (game().step.question; as question) {
      <app-countdown [seconds]="game().step.seconds" [stepId]="game().step.id" />
      <app-question-form [question]="question" [readOnly]="true" />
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
export class TurnCaption {
  readonly game = input.required<GameView>();

  protected readonly doing = computed(() => DOING[this.game().step.kind]);
  protected readonly activeName = computed(
    () => this.game().players.find(({ id }) => id === this.game().activeId)?.name ?? '',
  );
  protected readonly die = computed(() => {
    const { lastMove, activeId } = this.game();
    return lastMove?.playerId === activeId && this.game().step.kind !== 'roll'
      ? lastMove.die
      : null;
  });
}
