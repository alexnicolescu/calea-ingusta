import { QUIET_ROUND, ROUND_EVENTS, RoundEvent } from '../content/round-events';
import { NoticeContent } from '../model/notice';
import { askAboutDailyText, showDailyText } from './daily-text';
import { applyEffects } from './effects';
import { ageStudy } from './bible-study';
import { GameContext } from './game-context';
import { ageStatuses, hasStatus, losePoints } from './player-rules';
import { pickWeighted } from './random';
import { trialRise } from './trials';

const HARDER_TRIALS: NoticeContent = {
  tone: 'info',
  title: 'Încercările devin mai grele',
  text: 'De acum îți trebuie cu 1 mai mult ca să reziști.',
};

export function startRound(game: GameContext): void {
  const { state } = game;
  state.round++;
  state.activeIndex = 0;
  const event = pickWeighted(game.random, possibleEvents(state.roundEventId));
  state.roundEventId = event.id;
  const hasRisen = state.round > 1 && trialRise(game) > trialRise(game, state.round - 1);
  for (const player of state.players) {
    if (hasRisen) game.notify(player, HARDER_TRIALS);
    const summary = applyEffects(game, player, event.effects);
    if (summary) game.notify(player, { tone: 'good', title: event.name, text: summary });
  }
  showDailyText(game);
  startTurn(game);
  askAboutDailyText(game);
}

/** Only a quiet round may come twice in a row. */
function possibleEvents(lastEventId: string): RoundEvent[] {
  return ROUND_EVENTS.filter(({ id }) => id === QUIET_ROUND || id !== lastEventId);
}

function startTurn(game: GameContext): void {
  game.state.queue = [];
  if (hasStatus(game.active, 'missTurn')) {
    game.notify(game.active, {
      tone: 'info',
      title: 'Pierzi mutarea',
      text: 'Timpul tău este ocupat cu ceva bun, așa că stai o tură.',
    });
    endTurn(game);
    return;
  }
  game.goTo({ kind: 'roll' });
}

/** Goes to the next step of the turn, or to the next player when there is none left. */
export function continueTurn(game: GameContext): void {
  const next = game.state.queue.shift();
  if (next) game.goTo(next);
  else endTurn(game);
}

export function endTurn(game: GameContext): void {
  const { state } = game;
  ageStudy(game, game.active);
  ageStatuses(game.active);
  game.active.journey.points.push(game.active.points);
  game.active.hasPlenty = false;
  if (state.activeIndex < state.players.length - 1) {
    state.activeIndex++;
    startTurn(game);
  } else if (state.round < state.totalRounds) {
    startRound(game);
  } else {
    finishGame(game);
  }
}

export function finishGame(game: GameContext): void {
  for (const player of game.state.players) {
    if (player.isUpset) losePoints(player, game.values.upsetPoints);
    if (player.points !== player.journey.points.at(-1)) player.journey.points.push(player.points);
  }
  game.state.phase = 'finished';
  game.state.isPaused = false;
  game.goTo({ kind: 'notice', notice: { tone: 'info', title: 'Armaghedonul', text: '' } });
}
