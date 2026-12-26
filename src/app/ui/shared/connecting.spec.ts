import { TestBed } from '@angular/core/testing';
import { Connecting } from './connecting';

describe('Connecting', () => {
  afterEach(() => vi.useRealTimers());

  it('explains the limit only when the connection takes too long', async () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(Connecting);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Mă conectez');
    vi.advanceTimersByTime(8000);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('100 de persoane');
  });
});
