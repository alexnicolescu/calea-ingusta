import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export const BUILDINGS = [
  'house',
  'cottage',
  'cabin',
  'chalet',
  'beachHouse',
  'townhouse',
  'shop',
  'flats',
  'lighthouse',
  'clayHouse',
  'hut',
  'stiltHouse',
  'tent',
] as const;
export type BuildingType = (typeof BUILDINGS)[number];

/** A place where people live or work, about 30 units high and standing on its own origin. */
@Component({
  selector: 'g[appBuilding]',
  template: `
    @switch (type()) {
      @case ('house') {
        <svg:g class="smoke">
          <svg:circle cx="7" cy="-27" r="1.800" />
          <svg:circle cx="9" cy="-31" r="2.500" />
          <svg:circle cx="8" cy="-36" r="3.200" />
        </svg:g>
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
      @case ('cottage') {
        <svg:g class="smoke">
          <svg:circle cx="-7" cy="-31" r="1.800" />
          <svg:circle cx="-5" cy="-35" r="2.500" />
          <svg:circle cx="-6" cy="-40" r="3.200" />
        </svg:g>
        <svg:path d="M-13 0 V-12 H13 V0Z" fill="#cfe3ea" />
        <svg:path d="M-16 -11 L-10 -23 H10 L16 -11Z" fill="#5f7f96" />
        <svg:path d="M-9 -23 H-5 V-28 H-9Z" fill="#a4523a" />
        <svg:path
          class="snow"
          d="M-16 -11 L-10 -23 H10 L16 -11 L11 -14 L6 -12.500 L0 -15 L-6 -12.500 L-11 -14.500Z"
        />
        <svg:path d="M-2.500 0 V-8 a2.500 2.500 0 0 1 5 0 V0Z" fill="#c9674a" />
        <svg:rect x="-10" y="-8.500" width="5" height="5" rx="1" class="window" />
        <svg:rect x="5" y="-8.500" width="5" height="5" rx="1" class="window" />
      }
      @case ('cabin') {
        <svg:g class="smoke">
          <svg:circle cx="8" cy="-28" r="1.800" />
          <svg:circle cx="10" cy="-32" r="2.500" />
          <svg:circle cx="9" cy="-37" r="3.200" />
        </svg:g>
        <svg:path d="M6 -14 V-25 H10 V-14Z" fill="#8f6a55" />
        <svg:path d="M-12 0 V-12 H12 V0Z" fill="#b07a4b" />
        <svg:path d="M-12 -3 H12 M-12 -6 H12 M-12 -9 H12" stroke="#8a5a3c" stroke-width="0.900" />
        <svg:path d="M-15 -11 L0 -27 L15 -11Z" fill="#6f4a34" />
        <svg:path
          class="snow"
          d="M-15 -11 L0 -27 L15 -11 L9.500 -14 L4 -17.500 L-1 -16 L-6 -18 L-10 -13.500Z"
        />
        <svg:rect x="-3" y="-17.500" width="6" height="5" rx="1" class="window" />
        <svg:path d="M-9 0 V-8.500 H-3.500 V0Z" fill="#6f4a34" />
        <svg:rect x="2" y="-8.500" width="6.500" height="5" rx="1" class="window" />
      }
      @case ('chalet') {
        <svg:g class="smoke">
          <svg:circle cx="9" cy="-28" r="1.800" />
          <svg:circle cx="11" cy="-32" r="2.500" />
          <svg:circle cx="10" cy="-37" r="3.200" />
        </svg:g>
        <svg:path d="M7 -14 V-25 H11 V-14Z" fill="#8f6a55" />
        <svg:path d="M-13 0 V-7 H13 V0Z" fill="#fff3d9" />
        <svg:path d="M-13 -7 V-15 H13 V-7Z" fill="#b07a4b" />
        <svg:path d="M-19 -13 L0 -25 L19 -13 L18 -11 L0 -21 L-18 -11Z" fill="#7a4f35" />
        <svg:path d="M-12 -15 L0 -22 L12 -15Z" fill="#b07a4b" />
        <svg:path
          class="snow"
          d="M-19 -13 L0 -25 L19 -13 L14 -14 L7 -18.500 L0 -21 L-8 -18 L-13 -14.500Z"
        />
        <svg:path
          d="M-14 -7 H14 M-11 -7 V-10 M-7 -7 V-10 M-3 -7 V-10 M3 -7 V-10 M7 -7 V-10 M11 -7 V-10"
          stroke="#7a4f35"
          stroke-width="1.100"
        />
        <svg:rect x="-8" y="-15" width="5" height="4" rx="0.800" class="window" />
        <svg:rect x="3" y="-15" width="5" height="4" rx="0.800" class="window" />
        <svg:path d="M-3 0 V-6 H3 V0Z" fill="#7a4f35" />
      }
      @case ('beachHouse') {
        <svg:path d="M-10 0 V-6 M10 0 V-6 M0 0 V-6" stroke="#b98a55" stroke-width="2" />
        <svg:path d="M-14 -5 H14 V-7 H-14Z" fill="#b98a55" />
        <svg:path d="M-11 -7 V-18 H11 V-7Z" fill="#fffdf6" />
        <svg:path d="M-11 -7 V-18 H-7 V-7Z M-3 -7 V-18 H1 V-7Z M5 -7 V-18 H9 V-7Z" fill="#a9dcea" />
        <svg:path d="M-15 -17 L-9 -25 H9 L15 -17Z" fill="#3f8fa8" />
        <svg:path class="snow" d="M-15 -17 L-9 -25 H9 L15 -17 L8 -19.500 L0 -18.500 L-8 -20Z" />
        <svg:path d="M-3 -7 V-15 H3 V-7Z" fill="#e2694f" />
      }
      @case ('townhouse') {
        <svg:path d="M-13 0 V-21 H-1 V0Z" fill="#f0b98d" />
        <svg:path d="M-1 0 V-17 H12 V0Z" fill="#cfe0b8" />
        <svg:path d="M-14 -20 L-7 -31 L0 -20Z" fill="#9c5a45" />
        <svg:path d="M-2 -16 L5.500 -25 L13 -16Z" fill="#5f7f96" />
        <svg:path
          class="snow"
          d="M-14 -20 L-7 -31 L0 -20 L-4 -22.500 L-7 -21.500 L-10.500 -23Z M0 -18.500 L5.500 -25 L13 -16 L8 -18.500 L5 -17.500Z"
        />
        <svg:g class="window">
          <svg:rect x="-10.500" y="-18" width="3" height="4.500" rx="0.600" />
          <svg:rect x="-6" y="-18" width="3" height="4.500" rx="0.600" />
          <svg:rect x="-10.500" y="-11" width="3" height="4.500" rx="0.600" />
          <svg:rect x="1.500" y="-14" width="3" height="4.500" rx="0.600" />
          <svg:rect x="6.500" y="-14" width="3" height="4.500" rx="0.600" />
          <svg:rect x="1.500" y="-7" width="3" height="4" rx="0.600" />
        </svg:g>
        <svg:path d="M-6 0 V-8 H-2.500 V0Z M6.500 0 V-7.500 H10 V0Z" fill="#8a5a3c" />
      }
      @case ('shop') {
        <svg:path d="M-13 0 V-20 H13 V0Z" fill="#f7d9a8" />
        <svg:path d="M-14.500 -20 H14.500 V-23 H-14.500Z" fill="#8a5a3c" />
        <svg:path class="snow" d="M-14.500 -23 H14.500 V-24.500 H-14.500Z" />
        <svg:path d="M-13 -15 H13 L15 -9 H-15Z" fill="#fffdf6" />
        <svg:path
          d="M-13 -15 H-8 L-9 -9 H-15Z M-3 -15 H3 V-9 H-3Z M8 -15 H13 L15 -9 H9Z"
          fill="#c9553f"
        />
        <svg:rect x="-10" y="-8" width="10" height="5.500" rx="0.800" class="window" />
        <svg:path d="M3 0 V-8 H9 V0Z" fill="#8a5a3c" />
      }
      @case ('flats') {
        <svg:path d="M-11 0 V-34 H11 V0Z" fill="#e7cdb8" />
        <svg:path d="M-12.500 -34 H12.500 V-36.500 H-12.500Z" fill="#a98873" />
        <svg:path class="snow" d="M-12.500 -36.500 H12.500 V-38 H-12.500Z" />
        <svg:g class="window">
          @for (floor of floors; track floor) {
            <svg:rect x="-8.500" [attr.y]="floor" width="4" height="4.500" rx="0.600" />
            <svg:rect x="-2" [attr.y]="floor" width="4" height="4.500" rx="0.600" />
            <svg:rect x="4.500" [attr.y]="floor" width="4" height="4.500" rx="0.600" />
          }
        </svg:g>
        <svg:path d="M-3 0 V-7 H3 V0Z" fill="#8a5a3c" />
      }
      @case ('lighthouse') {
        <svg:path d="M-7 0 L-4.500 -28 H4.500 L7 0Z" fill="#fffdf6" />
        <svg:path
          d="M-6.500 -6 L-5.900 -13 H5.900 L6.500 -6Z M-5.200 -20 L-4.700 -26 H4.700 L5.200 -20Z"
          fill="#c9553f"
        />
        <svg:path d="M-3 -29 V-35 H3 V-29Z" fill="#ffe08a" />
        <svg:path d="M-6 -28 H6 V-30 H-6Z M-4.500 -35 L0 -39 L4.500 -35Z" fill="#4a5a68" />
        <svg:path d="M-2 0 V-4 a2 2 0 0 1 4 0 V0Z" fill="#8a5a3c" />
      }
      @case ('clayHouse') {
        <svg:path d="M-13 0 V-16 H5 V0Z" fill="#e2b98a" />
        <svg:path d="M5 0 V-11 H14 V0Z" fill="#d3a372" />
        <svg:path d="M-14 -16 H6 V-18.500 H-14Z M5 -11 H15 V-13 H5Z" fill="#b9854f" />
        <svg:path
          d="M-10 -13 v1.500 M-6 -13 v1.500 M-2 -13 v1.500 M2 -13 v1.500"
          stroke="#8a5a3c"
        />
        <svg:path d="M-8 0 V-7 a2.500 2.500 0 0 1 5 0 V0Z" fill="#7a4f35" />
        <svg:rect x="-0.500" y="-9" width="3.500" height="4" rx="1" class="window" />
        <svg:rect x="8" y="-7.500" width="3.500" height="4" rx="1" class="window" />
      }
      @case ('hut') {
        <svg:path d="M-9 0 V-11 H9 V0Z" fill="#d9a877" />
        <svg:path d="M-9 -4 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2" stroke="#a9653c" fill="none" />
        <svg:path d="M-14 -9 L0 -25 L14 -9 C6 -12 -6 -12 -14 -9Z" fill="#c9a24f" />
        <svg:path d="M-7 -14 L-9 -10 M0 -20 V-11 M7 -14 L9 -10" stroke="#a37e35" />
        <svg:path d="M-2.500 0 V-8 a2.500 2 0 0 1 5 0 V0Z" class="window" />
      }
      @case ('stiltHouse') {
        <svg:path
          d="M-10 0 V-7 M-3 0 V-7 M4 0 V-7 M10 0 V-7"
          stroke="#8a5a3c"
          stroke-width="1.800"
        />
        <svg:path d="M-12 -7 V-17 H12 V-7Z" fill="#c99a63" />
        <svg:path d="M-14 -6 H14 V-8 H-14Z" fill="#8a5a3c" />
        <svg:path d="M-18 -15 C-10 -18 -5 -23 0 -28 C5 -23 10 -18 18 -15Z" fill="#8f5a3d" />
        <svg:rect x="-9" y="-14" width="5" height="4.500" rx="0.800" class="window" />
        <svg:path d="M1 -8 V-15 H7 V-8Z" fill="#6f4a34" />
        <svg:path d="M4 -7 L9 0" stroke="#8a5a3c" stroke-width="1.600" />
      }
      @case ('tent') {
        <svg:path d="M-17 0 L-9 -15 L0 -19 L9 -15 L17 0Z" fill="#7a5a4a" />
        <svg:path d="M-9 -15 L0 -19 L9 -15 L12 -9 H-12Z" fill="#94705c" />
        <svg:path d="M-12.500 -9 H12.500 L13.500 -7 H-13.500Z" fill="#e9c27a" />
        <svg:path d="M-4 0 L0 -12 L4 0Z" class="window" />
      }
    }
  `,
  styles: `
    .window,
    .smoke,
    .snow {
      transition:
        fill 2s,
        opacity 2s;
    }
    .window {
      fill: var(--window);
    }
    .smoke {
      fill: #ffffff;
      opacity: var(--smoke);
    }
    .snow {
      fill: #ffffff;
      opacity: var(--snow-opacity);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Building {
  readonly type = input.required<BuildingType>({ alias: 'appBuilding' });

  /** Where the windows of each floor begin. */
  protected readonly floors = [-31, -23.5, -16];
}
