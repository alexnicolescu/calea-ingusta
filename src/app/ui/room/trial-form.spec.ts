import { TestBed } from '@angular/core/testing';
import { CardType } from '../../domain/model/card';
import { StepOf, TrialAttempt } from '../../domain/model/step';
import { TrialForm } from './trial-form';

function textOf(cards: CardType[], failedAttempt?: TrialAttempt): string {
  const step: StepOf<'trial'> = {
    kind: 'trial',
    level: 'minor',
    text: 'O încercare',
    threshold: 12,
    failedAttempt,
  };
  const fixture = TestBed.createComponent(TrialForm);
  fixture.componentRef.setInput('step', step);
  fixture.componentRef.setInput('cards', cards);
  fixture.detectChanges();
  return fixture.nativeElement.textContent.replace(/\s+/g, ' ');
}

describe('TrialForm', () => {
  it('tells before the roll which cards will help', () => {
    const text = textOf(['elders', 'friend', 'prayer']);
    expect(text).toContain('cartea Rugăciune');
    expect(text).toContain('Cartea Prieten');
  });

  it('does not speak about cards that the player does not have', () => {
    expect(textOf(['elders'])).not.toMatch(/carte/i);
  });

  it('shows what the friend card added, and offers the prayer card', () => {
    const attempt = { die: 3, points: 5, textBonus: 0, friendBonus: 1, total: 9, passed: false };
    const text = textOf(['prayer'], attempt);
    expect(text).toContain('Zar 3 + spiritualitate 5 + prieten 1 = 9');
    expect(text).toContain('Folosesc cartea Rugăciune');
  });
});
