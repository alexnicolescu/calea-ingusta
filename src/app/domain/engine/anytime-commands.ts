import { Command } from '../model/command';
import { Player } from '../model/player';
import { acceptEldersHelp, gather } from './card-play';
import { GameContext } from './game-context';
import { mustDiscard, takeCard } from './player-rules';
import { forgetMissed } from './quiz';
import { gradeRight } from './steps/grading';

/**
 * Commands that do not depend on whose turn it is.
 * @returns whether the command was one of them
 */
export function handleAnytimeCommand(game: GameContext, player: Player, command: Command): boolean {
  if (mustDiscard(game, player) && playExtraCard(game, player, command)) return true;
  switch (command.type) {
    case 'discard':
      if (mustDiscard(game, player)) takeCard(player, command.card);
      return true;
    case 'askForHelp':
      player.asksForHelp = command.asks;
      return true;
    case 'acceptAnswer':
      if (player.id === game.state.hostId) acceptDisputedAnswer(game);
      return true;
    case 'reportQuestion':
      reportQuestion(game, command.questionId);
      return true;
    case 'revealPoints':
      if (game.state.phase === 'finished') player.pointsRevealed = true;
      return true;
    default:
      return false;
  }
}

/** With one card too many, a card may be used at once instead of being thrown away. */
function playExtraCard(game: GameContext, player: Player, command: Command): boolean {
  if (command.type === 'gather') return gather(game, player, command.card, command.playerIds);
  if (command.type !== 'useCard' || command.card !== 'elders') return false;
  const notice = acceptEldersHelp(game, player);
  if (notice) game.notify(player, notice);
  return true;
}

function reportQuestion({ state }: GameContext, questionId: string): void {
  const isNew = !state.reportedQuestionIds.includes(questionId);
  if (isNew && state.usedQuestionIds.includes(questionId)) {
    state.reportedQuestionIds.push(questionId);
  }
}

function acceptDisputedAnswer(game: GameContext): void {
  const { dispute } = game.state;
  const player = dispute && game.player(dispute.playerId);
  if (!player) return;
  forgetMissed(game, player, dispute.questionId);
  game.goTo(gradeRight(game, player, dispute));
}
