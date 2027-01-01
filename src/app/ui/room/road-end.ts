import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Where the narrow road leads: into the light. No persons are shown. */
@Component({
  selector: 'app-road-end',
  templateUrl: './road-end.svg',
  styles: `
    :host,
    svg {
      display: block;
    }
    svg {
      width: 100%;
      /* Without the blurred last line, which would show as an edge. */
      clip-path: inset(0 0 2px);
    }
    .glow {
      animation: shine 6s ease-in-out infinite alternate;
    }
    @keyframes shine {
      from {
        opacity: 0.55;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoadEnd {}
