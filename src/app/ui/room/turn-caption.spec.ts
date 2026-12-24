import { TestBed } from '@angular/core/testing';
import { GameEngine } from '../../domain/engine/game-engine';
import { publicViewOf } from '../../domain/engine/projector';
import { viewOf } from '../../domain/engine/question-view';
import { GameState } from '../../domain/model/game-state';
import {
  newGame,
  play,
  SAMPLE_BANK,
  SAMPLE_QUESTIONS,
  seededRandom,
} from '../../domain/testing/game-fixtures';
import { TurnCaption } from './turn-caption';

describe('TurnCaption', () => {
  const random = seededRandom(1);
  const engine = new GameEngine(SAMPLE_BANK, random);
  const question = SAMPLE_QUESTIONS.find(({ id }) => id === 'bible-choice')!;

  function create(canAnswer = true) {
    const game: GameState = {
      ...newGame(engine),
      queue: [{ kind: 'endAction' }],
      step: {
        kind: 'question',
        questionId: question.id,
        view: viewOf(question, random),
        reward: { points: 1 },
        seconds: 20,
      },
    };
    const fixture = TestBed.createComponent(TurnCaption);
    const show = (state: GameState) => {
      fixture.componentRef.setInput('game', publicViewOf(state));
      fixture.detectChanges();
    };
    fixture.componentRef.setInput('canAnswer', canAnswer);
    show(game);
    const element: HTMLElement = fixture.nativeElement;
    const tap = (name: string) => {
      [...element.querySelectorAll('button')]
        .find(({ textContent }) => textContent.includes(name))!
        .click();
      fixture.detectChanges();
    };
    return { game, show, tap, text: () => element.textContent };
  }

  it.each([
    ['Noe', 'Ai știut!'],
    ['Moise', 'Nu este corect'],
  ])('tells who answered %s for themselves: %s, but only after the turn', (answer, verdict) => {
    const { game, show, tap, text } = create();
    tap(answer);
    expect(text()).toContain('Ai răspuns pentru tine');
    expect(text()).not.toContain(verdict);
    show(play(engine, game, { type: 'answer', answer: 'David' }));
    expect(text()).toContain(verdict);
  });

  it('says nothing about the answer to those who did not try', () => {
    const { game, show, text } = create();
    show(play(engine, game, { type: 'answer', answer: 'Noe' }));
    expect(text()).not.toContain('Noe');
  });

  it('only shows the question on the shared screen', () => {
    expect(create(false).text()).not.toContain('Răspunde și tu');
  });
});
