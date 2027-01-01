import { DailyText, dailyTextId } from '../content/daily-texts';
import { GameContext } from './game-context';
import { groupQuestionAbout } from './quiz';
import { pick } from './random';

/** In each group of so many rounds, the text is shown in one and asked about two rounds later. */
const ROUNDS_BETWEEN_TEXTS = 4;
const SHOWN_IN = 2;

/** Called when a round starts. */
export function showDailyText(game: GameContext): void {
  const { state } = game;
  if (state.round % ROUNDS_BETWEEN_TEXTS !== SHOWN_IN) return;
  const dailyText = chooseDailyText(game);
  if (!dailyText) return;
  const { reference, url, text, learn } = dailyText;
  const id = dailyTextId(dailyText);
  state.dailyTextId = id;
  state.usedQuestionIds.push(id);
  for (const player of state.players) {
    game.notify(player, {
      tone: 'info',
      title: `Textul zilei: ${reference}`,
      text: 'Ține-l minte! Te întrebăm peste câteva ture.',
      lesson: {
        questionId: id,
        prompt: reference,
        answer: `„${text}”`,
        text: learn,
        sources: [{ label: reference, url }],
      },
    });
  }
}

/** Called when the first turn of a round is about to start; that turn waits for the answers. */
export function askAboutDailyText(game: GameContext): void {
  const { state } = game;
  if (!state.dailyTextId || state.round % ROUNDS_BETWEEN_TEXTS !== 0) return;
  const question = game.questions.get(state.dailyTextId);
  state.dailyTextId = undefined;
  game.doFirst(state.step);
  game.goTo(groupQuestionAbout(game, question));
}

/** One that these players have not seen yet, if there is any left. */
function chooseDailyText({ state, questions, random }: GameContext): DailyText | undefined {
  const seen = new Set([...state.usedQuestionIds, ...(state.askedBeforeIds ?? [])]);
  const unseen = questions.dailyTexts.filter((text) => !seen.has(dailyTextId(text)));
  const choice = unseen.length > 0 ? unseen : questions.dailyTexts;
  return choice.length > 0 ? pick(random, choice) : undefined;
}
