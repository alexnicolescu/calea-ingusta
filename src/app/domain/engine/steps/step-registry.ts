import { Step, StepKind } from '../../model/step';
import { choiceStep } from './choice-step';
import { endActionStep } from './end-action-step';
import { groupQuestionStep } from './group-question-step';
import { noticeStep } from './notice-step';
import { pickPlayerStep } from './pick-player-step';
import { questionStep } from './question-step';
import { rollStep } from './roll-step';
import { DECISION_SECONDS, StepHandler } from './step-handler';
import { tradeStep } from './trade-step';
import { trialStep } from './trial-step';
import { GameContext } from '../game-context';
import { Player } from '../../model/player';

const HANDLERS: { [K in StepKind]: StepHandler<K> } = {
  roll: rollStep,
  question: questionStep,
  groupQuestion: groupQuestionStep,
  trial: trialStep,
  choice: choiceStep,
  pickPlayer: pickPlayerStep,
  notice: noticeStep,
  endAction: endActionStep,
  trade: tradeStep,
};

/** TypeScript cannot match a step with its own handler by itself, so it is done once, here. */
export function handlerFor(step: Step): StepHandler<StepKind> {
  return HANDLERS[step.kind] as unknown as StepHandler<StepKind>;
}

export function isStepFor(game: GameContext, player: Player): boolean {
  const { step } = game.state;
  return handlerFor(step).isFor?.(game, step, player) ?? player === game.active;
}

export function secondsFor(step: Step): number {
  return handlerFor(step).seconds?.(step) ?? DECISION_SECONDS;
}
