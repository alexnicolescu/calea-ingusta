import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Preferences } from '../../application/preferences';
import { Pawn } from '../shared/pawn/pawn';
import { PRESENTERS, RULES_SLIDES } from './rules-slides';

/** A brother and a sister explain the game; it can be skipped at any time. */
@Component({
  selector: 'app-rules',
  imports: [Pawn],
  template: `
    <main class="page">
      <button type="button" class="button skip" (click)="leave()">Sar peste</button>
      <app-pawn [look]="presenter()" [mood]="slide().mood" label="Cine explică regulile" />
      <section class="panel stack" aria-live="polite">
        <h2>{{ slide().title }}</h2>
        <p>{{ slide().text }}</p>
      </section>
      <p class="soft center">{{ index() + 1 }} din {{ slides.length }}</p>
      <div class="row">
        <button
          type="button"
          class="button"
          [disabled]="index() === 0"
          (click)="index.set(index() - 1)"
        >
          Înapoi
        </button>
        <button type="button" class="button primary grow" (click)="next()">
          {{ isLast() ? 'Am înțeles' : 'Mai departe' }}
        </button>
      </div>
    </main>
  `,
  styles: `
    :host {
      display: block;
      background: linear-gradient(var(--sky), #d9f1e4 320px, var(--paper) 320px);
    }
    .skip {
      align-self: flex-end;
      background: #fff;
    }
    app-pawn {
      width: 200px;
      height: 250px;
      margin: 0 auto;
    }
    .panel {
      min-height: 170px;
    }
    .center {
      text-align: center;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Rules {
  private readonly router = inject(Router);
  private readonly preferences = inject(Preferences);

  protected readonly slides = RULES_SLIDES;
  protected readonly index = signal(0);
  protected readonly slide = computed(() => RULES_SLIDES[this.index()]);
  protected readonly presenter = computed(() => PRESENTERS[this.slide().presenter]);
  protected readonly isLast = computed(() => this.index() === RULES_SLIDES.length - 1);

  protected next(): void {
    if (this.isLast()) this.leave();
    else this.index.update((index) => index + 1);
  }

  protected leave(): void {
    this.preferences.rulesSeen.set(true);
    void this.router.navigate(['/']);
  }
}
