import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Preferences } from '../../application/preferences';
import { Pawn } from '../shared/pawn/pawn';
import { SQUARE_COLORS, SquareIcon } from '../shared/square-icon';
import { PRESENTERS, RULES_SLIDES } from './rules-slides';

/** A brother and a sister explain the game; it can be skipped at any time. */
@Component({
  selector: 'app-rules',
  imports: [Pawn, SquareIcon],
  template: `
    <main class="page">
      <button type="button" class="button skip" (click)="leave()">Sar peste</button>
      <app-pawn [look]="presenter()" [mood]="slide().mood" label="Cine explică regulile" />
      <section class="panel stack" aria-live="polite">
        <h2>{{ slide().title }}</h2>
        @if (slide().squares; as squares) {
          <ul class="squares">
            @for (square of squares; track square[0]) {
              <li>
                <svg [appSquareIcon]="square[0]" [style.background]="colors[square[0]]"></svg>
                {{ square[1] }}
              </li>
            }
          </ul>
        } @else if (slide().points; as points) {
          <ul class="points">
            @for (point of points; track point[0]) {
              <li>
                <strong>{{ point[0] }}</strong> {{ point[1] }}
              </li>
            }
          </ul>
        } @else {
          <p>{{ slide().text }}</p>
        }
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
    .points {
      display: grid;
      gap: 5px;
      margin: 0;
      padding-left: 18px;
      line-height: 1.3;
    }
    .squares {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px 10px;
      margin: 0;
      padding: 0;
      font-size: 0.92rem;
      line-height: 1.2;
      list-style: none;
    }
    .squares li {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .squares svg {
      flex: none;
      width: 32px;
      height: 32px;
      padding: 6px;
      border-radius: 50%;
      color: #fff;
    }
    @media (max-height: 720px) {
      app-pawn {
        width: 150px;
        height: 188px;
      }
      :host {
        background: linear-gradient(var(--sky), #d9f1e4 250px, var(--paper) 250px);
      }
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

  protected readonly colors = SQUARE_COLORS;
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
