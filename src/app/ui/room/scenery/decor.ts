import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type DecorType = 'tree' | 'pine' | 'bush' | 'house' | 'flowers' | 'stones';

/**
 * Something small on the grass, about 30 units high and standing on its own origin.
 * The colours come from the season (see styles.css); the "cap" is blossom or snow.
 */
@Component({
  selector: 'g[appDecor]',
  template: `
    @switch (type()) {
      @case ('tree') {
        <svg:path d="M-2 0 L-1.500 -12 H1.500 L2 0Z" fill="#8a5a3c" />
        <svg:circle cx="-6" cy="-14" r="7" class="leaf" />
        <svg:circle cx="6" cy="-14" r="7" class="leaf" />
        <svg:circle cy="-20" r="9" class="leaf-light" />
        <svg:g class="cap">
          <svg:circle cx="-4" cy="-24" r="2.600" />
          <svg:circle cx="4" cy="-21" r="2.600" />
          <svg:circle cx="-7" cy="-15" r="2.200" />
          <svg:circle cx="7" cy="-14" r="2.200" />
          <svg:circle cx="1" cy="-28" r="2.400" />
        </svg:g>
      }
      @case ('pine') {
        <svg:path d="M-1.500 0 V-6 H1.500 V0Z" fill="#7a4f35" />
        <svg:path
          d="M-9 -5 L0 -18 L9 -5Z M-7 -13 L0 -25 L7 -13Z M-5 -20 L0 -31 L5 -20Z"
          fill="#3b7f5f"
        />
        <svg:path
          class="snow"
          d="M-3.500 -24 L0 -31 L3.500 -24 L1 -25.500 L-1 -23.500Z M-5 -16 L0 -22 L5 -16 L2 -17.500 L-1 -15.500Z"
        />
      }
      @case ('bush') {
        <svg:circle cx="-6" cy="-5" r="6" class="leaf" />
        <svg:circle cx="6" cy="-5" r="6" class="leaf" />
        <svg:circle cy="-8" r="7.500" class="leaf-light" />
        <svg:g class="cap">
          <svg:circle cx="-3" cy="-12" r="2" />
          <svg:circle cx="5" cy="-9" r="2" />
          <svg:circle cx="-7" cy="-7" r="1.800" />
        </svg:g>
      }
      @case ('house') {
        <svg:path d="M-11 0 V-13 H11 V0Z" fill="#fff3d9" />
        <svg:path d="M-14 -12 L0 -25 L14 -12Z" fill="#c9674a" />
        <svg:path d="M5 -24 H8.500 V-17 L5 -20.500Z" fill="#a4523a" />
        <svg:path
          class="snow"
          d="M-14 -12 L0 -25 L14 -12 L9 -14 L4 -16.500 L0 -15 L-5 -17 L-9 -13.500Z"
        />
        <svg:rect x="-8" y="-9" width="5.500" height="5.500" rx="1" class="window" />
        <svg:path d="M1.500 0 V-9 H7.500 V0Z" fill="#8a5a3c" />
      }
      @case ('flowers') {
        <svg:g class="flower">
          <svg:circle cx="-9" cy="-4" r="2.600" />
          <svg:circle cy="-7" r="2.600" />
          <svg:circle cx="8" cy="-3" r="2.600" />
          <svg:circle cx="-3" r="2.300" />
          <svg:circle cx="13" cy="-8" r="2.300" />
        </svg:g>
        <svg:g class="flower" style="fill: #ffd866">
          <svg:circle cx="-9" cy="-4" r="1" />
          <svg:circle cy="-7" r="1" />
          <svg:circle cx="8" cy="-3" r="1" />
          <svg:circle cx="-3" r="0.900" />
          <svg:circle cx="13" cy="-8" r="0.900" />
        </svg:g>
      }
      @case ('stones') {
        <svg:ellipse cx="-4" cy="-3" rx="7" ry="4.500" fill="#a9b4b8" />
        <svg:ellipse cx="6" cy="-2" rx="4.500" ry="3" fill="#bcc6c9" />
        <svg:path class="snow" d="M-10 -5 C-8 -9 0 -9 2 -5 C0 -6 -7 -6 -10 -5Z" />
      }
    }
  `,
  styles: `
    .leaf,
    .leaf-light,
    .cap,
    .snow,
    .flower {
      transition:
        fill 2s,
        opacity 2s;
    }
    .leaf {
      fill: var(--leaf);
    }
    .leaf-light {
      fill: var(--leaf-light);
    }
    .cap {
      fill: var(--cap);
      opacity: var(--cap-opacity);
    }
    .snow {
      fill: #ffffff;
      opacity: var(--snow-opacity);
    }
    .flower {
      fill: var(--flower);
      opacity: var(--flower-opacity);
    }
    .window {
      fill: var(--window);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Decor {
  readonly type = input.required<DecorType>({ alias: 'appDecor' });
}
