import { roundRange } from '../content/game-lengths';
import { TRIAL_SITUATIONS } from '../content/trial-situations';
import { textFor } from '../model/pawn';
import { Player } from '../model/player';
import { TrialLevel } from '../model/step';
import { GameContext } from './game-context';
import { pick, rollDie } from './random';

const DIE_SIDE_OF_GRAVE_TRIAL = 6;

/** @param level when missing, it is left to chance */
export function startTrial(game: GameContext, player: Player, level = randomLevel(game)): void {
  const { minorThreshold, graveThreshold } = game.values;
  const threshold = level === 'grave' ? graveThreshold : minorThreshold;
  game.doFirst({
    kind: 'trial',
    level,
    text: textFor(pick(game.random, TRIAL_SITUATIONS[level]), player.pawn.sex),
    threshold: threshold + trialRise(game) + (game.roundEvent.rules.trialThreshold ?? 0),
  });
}

/** Grows in equal steps towards the longest possible end, so that it does not betray the real one. */
export function trialRise({ state, values }: GameContext, round = state.round): number {
  const [, longest] = roundRange(state.setup.length, state.players.length);
  return Math.floor(((values.trialRise + 1) * (round - 1)) / longest);
}

function randomLevel(game: GameContext): TrialLevel {
  return rollDie(game.random) === DIE_SIDE_OF_GRAVE_TRIAL ? 'grave' : 'minor';
}
