import { MOST_GUESTS } from '../content/cards';
import { GatheringCard, isTransferable } from '../model/card';
import { Command } from '../model/command';
import { GameState } from '../model/game-state';
import { Player } from '../model/player';
import { QuestionLevel } from '../model/question';
import { Step, StepKind, StepOf } from '../model/step';
import { solutionOf } from './answer-checker';
import { studyViewOf } from './bible-study';
import { GameContext } from './game-context';
import { canAskElders, costToEncourage, dutyOf, mustDiscard } from './player-rules';
import { QuestionBank } from './question-bank';
import { pick, Random, shuffle, systemRandom } from './random';
import { isStepFor } from './steps/step-registry';

const CHANCE_TO_KNOW: Record<QuestionLevel, number> = { easy: 0.85, medium: 0.6, hard: 0.4 };
const HELP_FROM_PARTNER = 0.2;
const CHANCE_TO_WANT_A_CLUE = 0.6;
const CHANCE_TO_TEACH = 0.35;
const CHANCE_TO_ENCOURAGE = 0.25;
const CHANCE_TO_ENCOURAGE_WHO_ASKS = 0.75;

type Decision<K extends StepKind> = (game: GameContext, bot: Player, step: StepOf<K>) => Command;

const DECISIONS: { [K in StepKind]: Decision<K> } = {
  roll: (game, bot) =>
    canAskElders(game, bot) && bot.points < game.values.pointsToEndure
      ? { type: 'useCard', card: 'elders' }
      : { type: 'roll' },
  question: (game, bot, step) => {
    if (bot.cards.includes('familyWorship') && !step.partnerId && !step.studentId) {
      return { type: 'answerTogether', playerId: whomToHelp(game, bot).id };
    }
    if (step.view.clues?.left && game.random.next() < CHANCE_TO_WANT_A_CLUE) {
      return { type: 'nextClue' };
    }
    return bot.cards.includes('study') && !step.studentId
      ? { type: 'useCard', card: 'study' }
      : answer(game, step);
  },
  groupQuestion: (game, _bot, step) => answer(game, step),
  trial: (_game, bot, step) => {
    if (!step.failedAttempt) return { type: 'roll' };
    return bot.cards.includes('prayer')
      ? { type: 'useCard', card: 'prayer' }
      : { type: 'continue' };
  },
  choice: (game, _bot, step) => {
    const enabled = step.options.flatMap(({ enabled }, index) => (enabled ? [index] : []));
    return { type: 'choose', option: pick(game.random, enabled) };
  },
  pickPlayer: (game, bot) => ({ type: 'pickPlayer', playerId: whomToHelp(game, bot).id }),
  notice: () => ({ type: 'continue' }),
  endAction: (game, bot) => {
    if (bot.isUpset) return { type: 'makePeace' };
    const duty = dutyOf(game, bot);
    if (duty === 'care') return { type: 'care' };
    if (wantsToTeach(game, bot)) return { type: 'teachBible' };
    const friend = whomToHelp(game, bot);
    const card = (['broadcasting', 'hospitality'] as const).find((type) =>
      bot.cards.includes(type),
    );
    if (card) return { type: 'gather', card, playerIds: guestsOf(game, bot, card, friend) };
    return duty === 'help' ||
      costToEncourage(game, bot) === 0 ||
      (canAffordToEncourage(game, bot) && wantsToEncourage(game, friend))
      ? { type: 'encourage', playerId: friend.id }
      : { type: 'care' };
  },
  trade: (_game, bot) => ({ type: 'respondTrade', card: spareCard(bot) ?? null }),
};

/**
 * Plays for a bot with the commands that people use, knowing only what its own phone
 * would show. Only its answers come from the solutions, as often as chance allows.
 */
export class BotPlayer {
  constructor(
    private readonly questions: QuestionBank,
    private readonly random: Random = systemRandom,
  ) {}

  /** @returns null when the game does not wait for this bot */
  decide(state: GameState, botId: string): Command | null {
    const game = new GameContext(state, this.random, this.questions);
    const bot = game.player(botId);
    if (!bot) return null;
    if (state.phase === 'finished') return bot.pointsRevealed ? null : { type: 'revealPoints' };
    if (mustDiscard(game, bot))
      return { type: 'discard', card: spareCard(bot) ?? bot.cards.at(-1)! };
    if (!isStepFor(game, bot) || hasAnswered(state.step, bot)) return null;
    // Same as for the step handlers: a step always has the decision of its own kind.
    const decision = DECISIONS[state.step.kind] as Decision<StepKind>;
    return decision(game, bot, state.step);
  }
}

function hasAnswered(step: Step, bot: Player): boolean {
  return step.kind === 'groupQuestion' && bot.id in step.answers;
}

/** A bot that does not know says nothing, so the host has no answer to judge. */
function answer(game: GameContext, step: StepOf<'question' | 'groupQuestion'>): Command {
  const question = game.questions.get(step.questionId);
  const hasPartner = step.kind === 'question' && step.partnerId;
  const chance = CHANCE_TO_KNOW[question.level] + (hasPartner ? HELP_FROM_PARTNER : 0);
  return { type: 'answer', answer: game.random.next() < chance ? solutionOf(question) : '' };
}

function whomToHelp(game: GameContext, bot: Player): Player {
  const others = game.state.players.filter(({ id }) => id !== bot.id);
  const asking = others.filter(({ asksForHelp }) => asksForHelp);
  return pick(game.random, asking.length > 0 ? asking : others);
}

function guestsOf(game: GameContext, bot: Player, card: GatheringCard, friend: Player): string[] {
  const others = game.state.players.filter((player) => player !== bot && player !== friend);
  return [friend, ...shuffle(game.random, others)].slice(0, MOST_GUESTS[card]).map(({ id }) => id);
}

function wantsToTeach(game: GameContext, bot: Player): boolean {
  if (bot.graveSin) return false;
  return studyViewOf(game, bot)?.isFading || game.random.next() < CHANCE_TO_TEACH;
}

function canAffordToEncourage(game: GameContext, bot: Player): boolean {
  return bot.points - costToEncourage(game, bot) > game.values.pointsToEndure;
}

function wantsToEncourage(game: GameContext, friend: Player): boolean {
  const chance = friend.asksForHelp ? CHANCE_TO_ENCOURAGE_WHO_ASKS : CHANCE_TO_ENCOURAGE;
  return game.random.next() < chance;
}

/** A card that the bot has twice, and that may change hands. */
function spareCard(bot: Player) {
  return bot.cards.find((card, index) => isTransferable(card) && bot.cards.indexOf(card) !== index);
}
