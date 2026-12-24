import { continueTurn } from '../turn-flow';
import { StepHandler } from './step-handler';

export const noticeStep: StepHandler<'notice'> = {
  handle(game, _step, _player, command) {
    if (command.type === 'continue') continueTurn(game);
  },
  onTimeout: continueTurn,
};
