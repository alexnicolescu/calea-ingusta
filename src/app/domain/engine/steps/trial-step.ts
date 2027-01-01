import { Player } from '../../model/player';
import { StepOf, TrialAttempt } from '../../model/step';
import { GameContext } from '../game-context';
import { gainPoints, losePoints, takeCard } from '../player-rules';
import { rollDie } from '../random';
import { continueTurn } from '../turn-flow';
import { StepHandler } from './step-handler';

/** However strong or weak the player is, these two sides decide by themselves. */
const DIE_SIDE_THAT_ALWAYS_YIELDS = 1;
const DIE_SIDE_THAT_ALWAYS_ENDURES = 6;
const FRIEND_BONUS = 1;
const DAILY_TEXT_BONUS = 1;

export const trialStep: StepHandler<'trial'> = {
  handle(game, step, player, command) {
    if (command.type === 'roll' && !step.failedAttempt) attempt(game, step, player);
    if (command.type === 'continue' && step.failedAttempt) yieldToTrial(game, step, player);
    if (command.type === 'useCard' && command.card === 'prayer' && step.failedAttempt) {
      if (takeCard(player, 'prayer')) attempt(game, step, player);
    }
  },
  onTimeout(game, step) {
    if (step.failedAttempt) yieldToTrial(game, step, game.active);
    else attempt(game, step, game.active);
  },
};

function attempt(game: GameContext, step: StepOf<'trial'>, player: Player): void {
  const friendBonus =
    step.failedAttempt?.friendBonus ?? (takeCard(player, 'friend') ? FRIEND_BONUS : 0);
  const textBonus = step.failedAttempt?.textBonus ?? (takeDailyText(player) ? DAILY_TEXT_BONUS : 0);
  const die = rollDie(game.random);
  const total = die + player.points + friendBonus + textBonus;
  const passed = endures(die, total, step.threshold);
  const result: TrialAttempt = {
    die,
    points: player.points,
    friendBonus,
    textBonus,
    total,
    passed,
  };
  if (passed) endure(game, step, player, result);
  else if (player.cards.includes('prayer')) game.goTo({ ...step, failedAttempt: result });
  else yieldToTrial(game, { ...step, failedAttempt: result }, player, die);
}

/** @returns whether the player had it in mind */
function takeDailyText(player: Player): boolean {
  const keepsIt = player.keepsDailyText ?? false;
  player.keepsDailyText = false;
  return keepsIt;
}

function endures(die: number, total: number, threshold: number): boolean {
  if (die === DIE_SIDE_THAT_ALWAYS_YIELDS) return false;
  return die === DIE_SIDE_THAT_ALWAYS_ENDURES || total >= threshold;
}

function endure(
  game: GameContext,
  step: StepOf<'trial'>,
  player: Player,
  result: TrialAttempt,
): void {
  const gained = gainPoints(game, player, game.values.trialPoints);
  player.journey.trialsEndured++;
  game.goTo({
    kind: 'notice',
    notice: {
      tone: 'good',
      die: result.die,
      title: 'Ai rezistat!',
      text: `${describe(result, step.threshold)}. Ai rămas pe calea îngustă${gained > 0 ? ` (+${gained})` : ''}.`,
    },
  });
}

/** @param die given only if the player has not seen it yet */
function yieldToTrial(
  game: GameContext,
  step: StepOf<'trial'>,
  player: Player,
  die?: number,
): void {
  const roll = step.failedAttempt ? `${describe(step.failedAttempt, step.threshold)}. ` : '';
  const isGrave = step.level === 'grave';
  player.journey.trialsYielded++;
  if (isGrave) {
    player.points = 0;
    player.graveSin = true;
  } else {
    losePoints(player, game.values.minorSinPoints);
  }
  game.goTo({
    kind: 'notice',
    notice: {
      tone: 'bad',
      ...(die && { die }),
      title: isGrave ? 'Ai căzut într-un păcat grav' : 'Ai cedat',
      text: isGrave
        ? `${roll}Nu mai poți câștiga puncte până nu folosești cartea Ajutorul bătrânilor.`
        : `${roll}Pierzi ${game.values.minorSinPoints} puncte, dar te poți reface.`,
    },
  });
}

function describe(
  { die, points, friendBonus, textBonus, total, passed }: TrialAttempt,
  threshold: number,
): string {
  const friend = friendBonus ? ` + prieten ${friendBonus}` : '';
  const text = textBonus ? ` + textul zilei ${textBonus}` : '';
  const sum = `Zar ${die} + spiritualitate ${points}${friend}${text} = ${total}, pragul era ${threshold}`;
  if (passed === total >= threshold) return sum;
  return `${sum}, dar cu ${die} la zar ${passed ? 'reziști' : 'cedezi'} mereu`;
}
