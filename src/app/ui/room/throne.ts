import { ChangeDetectionStrategy, Component } from '@angular/core';

/** The enthroned King, for the end of the game: solemn, not cartoonish, and silent. */
@Component({
  selector: 'app-throne',
  templateUrl: './throne.svg',
  styles: `
    :host {
      display: block;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .rays {
      transform-origin: 200px 170px;
      animation: shine 9s ease-in-out infinite alternate;
    }
    @keyframes shine {
      from {
        opacity: 0.55;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Throne {}
