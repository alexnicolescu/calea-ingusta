import { TestBed } from '@angular/core/testing';
import { DEFAULT_SETUP } from '../../application/game-host';
import { GameSetup } from '../../domain/model/game-state';
import { SetupForm } from './setup-form';

describe('SetupForm', () => {
  function create({ readOnly = false, playerCount = 4 } = {}) {
    const fixture = TestBed.createComponent(SetupForm);
    fixture.componentRef.setInput('setup', DEFAULT_SETUP);
    fixture.componentRef.setInput('playerCount', playerCount);
    fixture.componentRef.setInput('readOnly', readOnly);
    const changes: GameSetup[] = [];
    fixture.componentInstance.changed.subscribe((setup) => changes.push(setup));
    fixture.detectChanges();
    const buttons = [...fixture.nativeElement.querySelectorAll('button')] as HTMLButtonElement[];
    const button = (name: string) => buttons.find(({ textContent }) => textContent.includes(name))!;
    return { button, changes };
  }

  it('shows medium difficulty as chosen', () => {
    const { button } = create();
    expect(button('Mediu').getAttribute('aria-pressed')).toBe('true');
    expect(button('Greu').getAttribute('aria-pressed')).toBe('false');
  });

  it('changes only the difficulty', () => {
    const { button, changes } = create();
    button('Greu').click();
    expect(changes).toEqual([{ ...DEFAULT_SETUP, difficulty: 'hard' }]);
  });

  it('cannot be changed by the other players', () => {
    const { button, changes } = create({ readOnly: true });
    button('Greu').click();
    expect(changes).toEqual([]);
  });

  it('shows the first one in the room the times for two players', () => {
    const alone = create({ playerCount: 1 }).button('Medie').textContent;
    expect(alone).toContain('15–25 min');
    expect(alone).toBe(create({ playerCount: 2 }).button('Medie').textContent);
  });
});
