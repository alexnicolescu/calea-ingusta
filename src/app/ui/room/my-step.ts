import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { Command } from '../../domain/model/command';
import { GameView, PrivateView } from '../../domain/model/views';
import { Countdown } from '../shared/countdown';
import { EndAction } from './end-action';
import { LifeCard } from './life/life-card';
import { NoticeView } from './notice-view';
import { PlayerPicker } from './player-picker';
import { QuestionForm } from './question-form';
import { TradeForm } from './trade-form';
import { TrialForm } from './trial-form';

/** What this player has to do now. Each kind of step has its own form. */
@Component({
  selector: 'app-my-step',
  imports: [
    Countdown,
    EndAction,
    LifeCard,
    NoticeView,
    PlayerPicker,
    QuestionForm,
    TradeForm,
    TrialForm,
  ],
  templateUrl: './my-step.html',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyStep {
  readonly game = input.required<GameView>();
  readonly me = input.required<PrivateView>();
  readonly myId = input.required<string>();
  readonly done = output<Command>();

  protected readonly others = computed(() =>
    this.game().players.filter(({ id }) => id !== this.myId()),
  );
  protected readonly activeName = computed(
    () => this.game().players.find(({ id }) => id === this.game().activeId)?.name ?? '',
  );
  protected readonly canUseStudyCard = computed(() => {
    const step = this.me().step;
    return step?.kind === 'question' && !step.view.hint && this.me().cards.includes('study');
  });

  protected readonly isChoosingPartner = signal(false);
  protected readonly partnerName = computed(() => {
    const { partnerId } = this.game().step;
    return this.others().find(({ id }) => id === partnerId)?.name;
  });
}
