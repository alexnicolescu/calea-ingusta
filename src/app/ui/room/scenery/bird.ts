import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Flyer } from './flyers';

/** Birds that cross the sky. Only the whole picture moves, which costs a phone very little. */
@Component({
  selector: 'app-bird',
  template: `
    <svg viewBox="0 0 60 30">
      @switch (type()) {
        @case ('stork') {
          <path d="M12 16 L2 17.500" stroke="#d9573f" stroke-width="1.600" />
          <path d="M44 15 L56 14" stroke="#d9573f" stroke-width="2" />
          <path
            d="M10 16 C18 11 30 12 36 14 L45 13 L46 16 L36 18 C28 20 18 19 10 16Z"
            fill="#fffdf6"
          />
          <path d="M20 14 C20 6 26 2 34 1 C33 7 32 11 30 14Z" fill="#fffdf6" />
          <path d="M26 5 C28 2 31 1 34 1 C33.500 5 33 8 31.500 11Z" fill="#3a3f46" />
        }
        @case ('gull') {
          <path
            d="M6 14 C14 5 22 7 29 15 C36 7 45 5 54 14 C44 10 37 12 31 19 H27 C22 12 15 10 6 14Z"
            fill="#ffffff"
          />
          <path d="M6 14 L12 9 L11 12Z M54 14 L48 9 L49 12Z" fill="#5f6f7c" />
        }
        @case ('eagle') {
          <path
            d="M2 12 C12 5 22 8 30 14 C38 8 48 5 58 12 C48 12 40 15 34 20 L32 25 H28 L26 20 C20 15 12 12 2 12Z"
            fill="#7a5638"
          />
          <circle cx="30" cy="13" r="2.600" fill="#fff3d9" />
        }
        @case ('geese') {
          <path
            d="M4 6 q4 -4 7 0 q3 -4 7 0 M16 13 q4 -4 7 0 q3 -4 7 0 M28 20 q4 -4 7 0 q3 -4 7 0 M34 9 q4 -4 7 0 q3 -4 7 0 M44 3 q4 -4 6 0 q3 -4 6 0"
            fill="none"
            stroke="#56646f"
            stroke-width="2"
          />
        }
        @case ('parrot') {
          <path d="M18 17 L1 23 L16 20Z" fill="#3f7fb8" />
          <path
            d="M14 18 C20 11 34 10 41 13 C43 17 36 21 28 21 C22 21 17 20 14 18Z"
            fill="#d9483a"
          />
          <path d="M22 15 C20 7 25 2 33 1 C34 7 33 11 31 15Z" fill="#3f7fb8" />
          <path d="M22 15 C22 10 25 7 32 6 C33 9 32 12 31 15Z" fill="#ffd056" />
          <path d="M41 12 C45 12 46 15 44 17 L40.500 16Z" fill="#3a3f46" />
          <circle cx="39" cy="13.500" r="1" fill="#fffdf6" />
        }
        @case ('robin') {
          <path d="M14 17 C18 9 32 8 38 13 C36 21 24 23 14 17Z" fill="#8d6f58" />
          <path d="M27 20 C33 20 38 17 38 13 C34 11 29 14 27 20Z" fill="#e2694f" />
          <path d="M18 14 C20 6 27 3 33 4 C31 9 28 12 25 14Z" fill="#a5876d" />
          <path d="M14 17 L6 19 L13 14Z" fill="#8d6f58" />
          <path d="M38 12 L42 13.500 L38 14.500Z" fill="#f0a04b" />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      position: absolute;
      left: 0;
      width: 46px;
      animation: cross 34s linear infinite;
    }
    svg {
      display: block;
      animation: glide 3.4s ease-in-out infinite alternate;
    }
    path {
      stroke-linecap: round;
    }
    @keyframes cross {
      from {
        transform: translateX(-80px);
      }
      60%,
      to {
        transform: translateX(calc(100vw + 80px));
      }
    }
    @keyframes glide {
      from {
        transform: translateY(6px) rotate(-3deg);
      }
      to {
        transform: translateY(-8px) rotate(3deg);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Bird {
  readonly type = input.required<Flyer>();
}
