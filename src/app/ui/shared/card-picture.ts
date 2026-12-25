import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CardType } from '../../domain/model/card';

/** The drawing on a card. */
@Component({
  selector: 'app-card-picture',
  template: `
    <svg viewBox="0 0 100 62" aria-hidden="true">
      @switch (type()) {
        @case ('elders') {
          <path d="M0 62 V48 C25 38 70 40 100 50 V62Z" fill="#8bcb8f" />
          <path
            d="M72 58 V22 C72 10 88 10 88 20 C88 26 81 26 81 21"
            class="line"
            stroke="#8a5a3c"
          />
          <g fill="#fff">
            <circle cx="30" cy="36" r="9" />
            <circle cx="41" cy="33" r="10" />
            <circle cx="51" cy="38" r="9" />
            <circle cx="40" cy="43" r="10" />
          </g>
          <path d="M34 50 V57 M47 50 V57" class="line" stroke="#5a4636" />
          <ellipse cx="22" cy="35" rx="7" ry="8" fill="#5a4636" />
          <circle cx="20" cy="33" r="1.300" fill="#fff" />
        }
        @case ('prayer') {
          <circle cx="50" cy="26" r="25" fill="#ffe9a8" />
          <path d="M30 62 C30 44 38 38 50 38 C62 38 70 44 70 62Z" fill="#8f6cc4" />
          <circle cx="50" cy="26" r="13" fill="#f3c9a5" />
          <path d="M37 25 C36 8 64 8 63 25 C57 18 44 18 37 25Z" fill="#6b4630" />
          <path d="M43 28 q2.500 2.500 5 0 M52 28 q2.500 2.500 5 0" class="thin" />
          <path d="M47 33.500 q3 2 6 0" class="thin" />
          <path d="M45 60 L49 46 Q50 44 51 46 L55 60Z" fill="#f3c9a5" stroke="#c98f68" />
        }
        @case ('study') {
          <circle cx="50" cy="22" r="20" fill="#ffe9a8" />
          <path
            d="M50 24 C38 16 24 16 10 20 V54 C24 50 38 50 50 57 C62 50 76 50 90 54 V20 C76 16 62 16 50 24Z"
            fill="#fffdf6"
            stroke="#8a5a3c"
            stroke-width="3"
          />
          <path d="M50 24 V57" stroke="#8a5a3c" stroke-width="2" />
          <path
            d="M18 28 q12 -2 24 3 M18 36 q12 -2 24 3 M58 31 q12 -5 24 -3 M58 39 q12 -5 24 -3"
            class="thin"
          />
        }
        @case ('friend') {
          <path d="M50 20 C40 12 42 3 50 8 C58 3 60 12 50 20Z" fill="#e4573f" />
          <path d="M10 62 C10 46 18 40 30 40 C42 40 50 46 50 62Z" fill="#2f79c4" />
          <path d="M50 62 C50 46 58 40 70 40 C82 40 90 46 90 62Z" fill="#f0b429" />
          <circle cx="30" cy="30" r="13" fill="#f3c9a5" />
          <circle cx="70" cy="30" r="13" fill="#b87a52" />
          <path d="M17 29 C16 12 44 12 43 29 C36 22 24 22 17 29Z" fill="#6b4630" />
          <path d="M57 34 C54 10 86 10 83 34 C81 24 62 20 57 34Z" fill="#2e211b" />
          <path d="M25 35 q5 5 10 0 M65 35 q5 5 10 0" class="thin" />
        }
        @case ('hospitality') {
          <path d="M34 14 q-5 -5 0 -10 M46 14 q-5 -5 0 -10" class="line" stroke="#fff" />
          <path d="M22 22 H58 V38 C58 50 22 50 22 38Z" fill="#fffdf6" />
          <path d="M58 26 C70 24 70 40 57 39" class="line" stroke="#fffdf6" />
          <path d="M22 27 H58 V32 H22Z" fill="#e4573f" />
          <path d="M66 48 C66 34 92 34 92 48Z" fill="#d99a4e" />
          <path d="M73 42 l3 -3 M80 41 l3 -3" class="line" stroke="#fff3d9" />
          <path d="M6 50 H94 V56 H6Z" fill="#7a4f35" />
        }
        @case ('broadcasting') {
          <path d="M18 4 H82 V40 H18Z" fill="#14324a" />
          <path d="M22 8 H78 V36 H22Z" fill="#bfe6f2" />
          <circle cx="50" cy="19" r="6" fill="#f3c9a5" />
          <path d="M38 36 C38 24 62 24 62 36Z" fill="#c93f23" />
          <g fill="#6b4630">
            <circle cx="20" cy="46" r="7" />
            <circle cx="40" cy="48" r="7" />
            <circle cx="60" cy="48" r="7" />
            <circle cx="80" cy="46" r="7" />
          </g>
          <path d="M9 62 C9 50 31 50 31 62Z M69 62 C69 50 91 50 91 62Z" fill="#ffd866" />
          <path d="M29 62 C29 52 51 52 51 62Z" fill="#8bcb8f" />
          <path d="M49 62 C49 52 71 52 71 62Z" fill="#fffdf6" />
        }
        @case ('familyWorship') {
          <path d="M8 30 L50 4 L92 30Z" fill="#c9674a" />
          <path d="M16 28 H84 V62 H16Z" fill="#fff3d9" />
          <circle cx="34" cy="36" r="7" fill="#f3c9a5" />
          <circle cx="66" cy="36" r="7" fill="#b87a52" />
          <path d="M22 62 C22 48 28 44 34 44 C41 44 45 48 45 62Z" fill="#2f79c4" />
          <path d="M55 62 C55 48 59 44 66 44 C73 44 78 48 78 62Z" fill="#cf4a78" />
          <path
            d="M50 52 C44 48 38 48 34 50 V59 C40 57 45 58 50 61 C55 58 60 57 66 59 V50 C62 48 56 48 50 52Z"
            fill="#fffdf6"
            stroke="#8a5a3c"
            stroke-width="1.500"
          />
        }
      }
    </svg>
  `,
  styles: `
    svg {
      display: block;
      width: 100%;
    }
    .line {
      fill: none;
      stroke-width: 4;
      stroke-linecap: round;
    }
    .thin {
      fill: none;
      stroke: #5a4636;
      stroke-width: 1.8;
      stroke-linecap: round;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardPicture {
  readonly type = input.required<CardType>();
}
