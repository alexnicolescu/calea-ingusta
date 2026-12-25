import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LIFE_PICTURES } from './life-pictures';

/** A card with the "?" of its square, which turns over and shows what happened. */
@Component({
  selector: 'app-life-card',
  host: { 'aria-hidden': 'true' },
  template: `
    <div class="card">
      <div class="side back">?</div>
      <svg class="side" viewBox="0 0 200 120">
        <path d="M0 0H200V120H0Z" fill="#d6eff5" />
        <path d="M0 104C50 92 140 94 200 102V120H0Z" fill="#a5d7a4" />
        @for (thing of things(); track $index) {
          <g
            [attr.transform]="
              'translate(' + thing.x + ' ' + thing.y + ') scale(' + thing.scale + ')'
            "
          >
            @for (shape of thing.shapes; track $index) {
              <path
                [attr.d]="shape.d"
                [attr.fill]="shape.fill ?? 'none'"
                [attr.stroke]="shape.stroke"
                [attr.stroke-width]="shape.width"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            }
          </g>
        }
      </svg>
    </div>
  `,
  styles: `
    :host {
      display: block;
      align-self: center;
      flex: none;
      width: min(100%, 236px, 34vh);
      aspect-ratio: 5 / 3;
      perspective: 700px;
    }
    .card {
      position: relative;
      height: 100%;
      transform-style: preserve-3d;
      animation: turn 0.7s 0.25s cubic-bezier(0.3, 0.7, 0.3, 1) backwards;
    }
    .side {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 4px solid #fffdf6;
      border-radius: 16px;
      box-shadow: 0 3px 8px rgb(20 50 74 / 0.28);
      backface-visibility: hidden;
    }
    .back {
      display: grid;
      place-items: center;
      background: #14324a;
      color: #ffd866;
      font: 700 4rem/1 var(--title-font);
      transform: rotateY(180deg);
    }
    @keyframes turn {
      from {
        transform: rotateY(180deg) scale(0.85);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LifeCard {
  readonly eventId = input.required<string>();

  protected readonly things = computed(() => LIFE_PICTURES[this.eventId()] ?? []);
}
