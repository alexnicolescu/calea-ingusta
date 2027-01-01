import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { shareOf } from '../../domain/engine/answer-checker';
import { lessonAbout } from '../../domain/engine/quiz';
import { Answer } from '../../domain/model/question';
import { StepKind } from '../../domain/model/step';
import { GameView } from '../../domain/model/views';
import { Countdown } from '../shared/countdown';
import { Die } from '../shared/die';
import { LessonView } from '../shared/lesson-view';
import { QuestionForm } from './question-form';

const DOING: Record<Exclude<StepKind, 'groupQuestion'>, string> = {
  roll: 'este la rând',
  question: 'răspunde la o întrebare',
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
  imports: [Countdown, Die, LessonView, QuestionForm],
  template: `
    <div class="row">
      @if (die(); as side) {
        <app-die [side]="side" />
      }
      <p>
        @if (doing(); as doing) {
          <strong>{{ activeName() }}</strong>
          @if (partnerName(); as partner) {
            și <strong>{{ partner }}</strong> răspund împreună
          } @else {
            {{ student() ? 'vorbește despre Biblie cu ' + student() : doing }}
          }
        } @else {
          Întrebare pentru toți
        }
      </p>
    </div>
    @if (game().step.question; as question) {
      <app-countdown
        [seconds]="game().step.seconds"
        [stepId]="game().step.id"
        [isPaused]="game().isPaused"
      />
      @if (isPartner()) {
        <p>
          Sfătuiți-vă cu voce tare. <strong>{{ activeName() }}</strong> răspunde pentru amândoi.
        </p>
        <app-question-form [question]="question" [readOnly]="true" />
      } @else if (!canAnswer()) {
        <app-question-form [question]="question" [readOnly]="true" />
      } @else if (isWaiting()) {
        <p class="soft">Ai răspuns pentru tine. Afli îndată dacă ai știut.</p>
      } @else {
        <p class="soft">Răspunde și tu, doar pentru tine:</p>
        <app-question-form [question]="question" (answered)="answer($event)" />
      }
    } @else if (result(); as result) {
      <h2 [class.good]="result.share > 0">
        {{ result.share === 1 ? 'Ai știut!' : result.share > 0 ? 'Aproape!' : 'Nu este corect' }}
      </h2>
      <app-lesson [lesson]="result.lesson" />
      <button type="button" class="button" (click)="myAnswer.set(null)">Am înțeles</button>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .good {
      color: var(--good);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TurnCaption {
  readonly game = input.required<GameView>();

  /** Lets this player answer too, only to learn: nothing is sent and nothing is gained. */
  readonly canAnswer = input(false);
  readonly myId = input('');

  protected readonly isPartner = computed(
    () => !!this.myId() && this.game().step.partnerId === this.myId(),
  );

  protected readonly myAnswer = signal<{ stepId: number; answer: Answer } | null>(null);
  protected readonly isWaiting = computed(() => this.myAnswer()?.stepId === this.game().step.id);
  /** Known only after the player on turn has answered. */
  protected readonly result = computed(() => {
    const mine = this.myAnswer();
    const closed = this.game().closedQuestion;
    if (!mine || closed?.stepId !== mine.stepId) return null;
    return {
      share: shareOf(closed.question, mine.answer),
      lesson: lessonAbout(closed.question),
    };
  });

  protected readonly doing = computed(() => {
    const { kind } = this.game().step;
    return kind === 'groupQuestion' ? null : DOING[kind];
  });
  protected readonly student = computed(() => this.game().step.student);
  protected readonly activeName = computed(
    () => this.game().players.find(({ id }) => id === this.game().activeId)?.name ?? '',
  );
  /** Only while two players answer together. */
  protected readonly partnerName = computed(() => {
    const { kind, partnerId } = this.game().step;
    if (kind !== 'question') return undefined;
    return this.game().players.find(({ id }) => id === partnerId)?.name;
  });
  protected readonly die = computed(() => {
    const { lastMove, activeId } = this.game();
    return lastMove?.playerId === activeId && this.game().step.kind !== 'roll'
      ? lastMove.die
      : null;
  });

  protected answer(answer: Answer): void {
    this.myAnswer.set({ stepId: this.game().step.id, answer });
  }
}
