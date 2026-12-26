import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { MAX_VISITORS } from '../../application/visitors';

const SECONDS_UNTIL_SLOW = 8;

/** Firebase gives no answer to those who do not fit, so after a while the reason is guessed. */
@Component({
  selector: 'app-connecting',
  template: `
    @if (isSlow()) {
      <section class="panel stack" role="alert">
        <h2>Nu reușesc să mă conectez</h2>
        <p>
          Dacă internetul merge, probabil sunt deja {{ max }} de persoane pe pagină, cât este
          limita. Mai încearcă peste câteva minute.
        </p>
        <button type="button" class="button primary" (click)="reload()">Încerc din nou</button>
      </section>
    } @else {
      <p>Mă conectez…</p>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Connecting {
  protected readonly max = MAX_VISITORS;
  protected readonly isSlow = signal(false);

  constructor() {
    const timer = setTimeout(() => this.isSlow.set(true), SECONDS_UNTIL_SLOW * 1000);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }

  protected reload(): void {
    location.reload();
  }
}
