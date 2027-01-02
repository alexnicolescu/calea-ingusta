import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export const BUILDINGS_AFAR = [
  'redCabin',
  'yurt',
  'longhouse',
  'homestead',
  'stoneHouse',
  'whiteHouse',
  'floatingHouse',
  'tower',
  'gardenFlats',
  'metro',
] as const;
export type BuildingAfarType = (typeof BUILDINGS_AFAR)[number];

/** The homes of the lands far away, and the metro of the city, about 30 units high and standing on their own origin. */
@Component({
  selector: 'g[appBuildingAfar]',
  template: `
    @switch (type()) {
      @case ('redCabin') {
        <svg:g class="smoke">
          <svg:circle cx="7" cy="-29" r="1.8" />
          <svg:circle cx="9" cy="-33" r="2.5" />
          <svg:circle cx="8" cy="-38" r="3.2" />
        </svg:g>
        <svg:path d="M5 -16 V-27 H9 V-16Z" fill="#8f6a55" />
        <svg:path d="M-13 0 V-13 H13 V0Z" fill="#b8402f" />
        <svg:path
          d="M-9.500 -2 V-13 M-6 -2 V-13 M-2.500 -2 V-13 M1 -2 V-13 M4.500 -2 V-13 M8 -2 V-13"
          stroke="#9b3226"
          stroke-width="0.7"
        />
        <svg:path
          d="M-13 0 V-13 H-11.500 V0Z M11.500 0 V-13 H13 V0Z M-13 0 V-1.800 H13 V0Z"
          fill="#fffdf6"
        />
        <svg:path d="M-16 -12 L-10 -23 H10 L16 -12Z" fill="#4f5d68" />
        <svg:path
          d="M-16 -12 L-10 -23 H10 L16 -12 L11 -14.500 L6 -13 L0 -15.500 L-6 -13 L-11 -15Z"
          class="snow"
        />
        <svg:path d="M-3 0 V-9 H3 V0Z" fill="#fffdf6" />
        <svg:path d="M-2 0 V-8 H2 V0Z" fill="#5f7f96" />
        <svg:rect x="-9.5" y="-9.5" width="4.5" height="5" rx="0.8" class="window" />
        <svg:rect x="5" y="-9.5" width="4.5" height="5" rx="0.8" class="window" />
      }
      @case ('yurt') {
        <svg:g class="smoke">
          <svg:circle cx="0" cy="-24" r="1.8" />
          <svg:circle cx="2" cy="-28" r="2.5" />
          <svg:circle cx="1" cy="-33" r="3.2" />
        </svg:g>
        <svg:path d="M-15 0 V-11 H15 V0Z" fill="#fbf3e2" />
        <svg:path d="M-17 -10 C-12 -16 -6 -20 -3 -21 H3 C6 -20 12 -16 17 -10Z" fill="#efe2c8" />
        <svg:path d="M-3.500 -21 C-3 -23.500 3 -23.500 3.500 -21Z" fill="#c9674a" />
        <svg:path d="M-15 -8 H15 V-10.500 H-15Z" fill="#3f7fa8" />
        <svg:path
          d="M-13 -9.200 l2 -1 l2 1 l2 -1 l2 1 M5 -9.200 l2 -1 l2 1 l2 -1 l2 1"
          fill="none"
          stroke="#ffd866"
          stroke-width="0.8"
        />
        <svg:path
          d="M-17 -10 C-12 -16 -6 -20 -3 -21 H3 C6 -20 12 -16 17 -10 L11 -13 L5 -12 L-1 -14.500 L-7 -12 L-12 -13Z"
          class="snow"
        />
        <svg:path d="M-4 0 V-9 H4 V0Z" fill="#c9674a" />
        <svg:path d="M-2.600 0 V-7.600 H2.600 V0Z" class="window" />
      }
      @case ('longhouse') {
        <svg:path
          d="M-14 0 V-6 M-7 0 V-6 M0 0 V-6 M7 0 V-6 M14 0 V-6"
          stroke="#7a4f35"
          stroke-width="1.8"
        />
        <svg:path d="M-15 -5 V-13 H15 V-5Z" fill="#c2925c" />
        <svg:path
          d="M-11 -5 V-13 M-7 -5 V-13 M7 -5 V-13 M11 -5 V-13"
          stroke="#a5763f"
          stroke-width="0.9"
        />
        <svg:path d="M-17 -4.500 H17 V-6.500 H-17Z" fill="#7a4f35" />
        <svg:path
          d="M-20 -11 L-11 -27 H11 L20 -11 L15 -12 L10 -10.800 L5 -12 L0 -10.800 L-5 -12 L-10 -10.800 L-15 -12Z"
          fill="#a8934a"
        />
        <svg:path
          d="M-14 -15 L-9 -25 M-7 -15 L-5 -25 M0 -15 V-25 M7 -15 L5 -25 M14 -15 L9 -25"
          stroke="#87743a"
          stroke-width="1"
        />
        <svg:rect x="-5" y="-11" width="4" height="4" rx="0.8" class="window" />
        <svg:path d="M1 -6 V-12 H5.500 V-6Z" fill="#6f4a34" />
        <svg:path d="M3 -5 L-1 0" stroke="#7a4f35" stroke-width="1.6" />
      }
      @case ('homestead') {
        <svg:path d="M-15 0 V-11 H15 V0Z" fill="#f2e2bf" />
        <svg:path d="M-10 -13 L-7 -23 H7 L10 -13Z" fill="#8fa3a8" />
        <svg:path
          d="M-6 -14 L-4.500 -22 M-2 -14 L-1.500 -22 M2 -14 L1.500 -22 M6 -14 L4.500 -22"
          stroke="#74898e"
          stroke-width="0.9"
        />
        <svg:path d="M-20 -9 L-13 -14 H13 L20 -9Z" fill="#a9bbbf" />
        <svg:path d="M-18 0 V-9 M-9 0 V-9 M9 0 V-9 M18 0 V-9" stroke="#8a5a3c" stroke-width="1.3" />
        <svg:path d="M-19 0 V-1.500 H19 V0Z" fill="#b98a55" />
        <svg:path d="M-2.500 -1 V-8 H2.500 V-1Z" fill="#3f7f6f" />
        <svg:rect x="-7.5" y="-7.5" width="4" height="4" rx="0.8" class="window" />
        <svg:rect x="4" y="-7.5" width="4" height="4" rx="0.8" class="window" />
        <svg:path d="M13 -2 v-6 h5 v6Z" fill="#7f979c" />
      }
      @case ('stoneHouse') {
        <svg:g class="smoke">
          <svg:circle cx="-6" cy="-27" r="1.8" />
          <svg:circle cx="-4" cy="-31" r="2.5" />
          <svg:circle cx="-5" cy="-36" r="3.2" />
        </svg:g>
        <svg:path d="M-13 0 V-12 H13 V0Z" fill="#b59f86" />
        <svg:path
          d="M-13 -4 H13 M-13 -8 H13 M-9 0 V-4 M-2.500 -8 V-12 M9 -4 V-8 M10.500 0 V-4 M-10.500 -4 V-8 M6 -8 V-12"
          stroke="#94806a"
          stroke-width="0.8"
        />
        <svg:path
          d="M-17 -10 L-9 -24 H9 L17 -10 L12 -11 L6 -10 L0 -11 L-6 -10 L-12 -11Z"
          fill="#c8a85a"
        />
        <svg:path
          d="M-11 -14 L-7 -22 M-4 -14 L-3 -22 M4 -14 L3 -22 M11 -14 L7 -22"
          stroke="#a68742"
          stroke-width="1"
        />
        <svg:path
          d="M-17 -10 L-9 -24 H9 L17 -10 L11 -14 L5 -12.500 L-1 -15 L-7 -12.500 L-12 -14Z"
          class="snow"
        />
        <svg:path d="M-2.800 0 V-8 H2.800 V0Z" fill="#3f7fa8" />
        <svg:rect x="-9.5" y="-8" width="4" height="4" rx="0.8" class="window" />
        <svg:rect x="5.5" y="-8" width="4" height="4" rx="0.8" class="window" />
      }
      @case ('whiteHouse') {
        <svg:path d="M-14 0 V-14 H4 V0Z" fill="#fffdf6" />
        <svg:path d="M-8 -14 V-24 H6 V-14Z" fill="#f6f0e2" />
        <svg:path d="M4 0 V-10 H14 V0Z" fill="#f1e8d6" />
        <svg:path d="M-15 -14 H-8 V-15.500 H-15Z M-9 -24 H7 V-25.500 H-9Z" fill="#e3d6bd" />
        <svg:path d="M4 -10 L14 -10 L16 -8 H4Z" fill="#c9674a" />
        <svg:rect x="-4" y="-21.5" width="4" height="5" rx="0.8" class="window" />
        <svg:path
          d="M-5.500 -21.500 h1.300 v5 h-1.300Z M0.200 -21.500 h1.300 v5 h-1.300Z M-3.500 0 V-7 a2.500 2.500 0 0 1 5 0 V0Z"
          fill="#3f7fb8"
        />
        <svg:rect x="-11" y="-10" width="4" height="4.5" rx="0.8" class="window" />
        <svg:rect x="7.5" y="-6.5" width="3.5" height="3.5" rx="0.8" class="window" />
        <svg:path d="M-12 -3 h6 v3 h-6Z" fill="#c9674a" />
        <svg:g fill="#e0559a">
          <svg:circle cx="-11" cy="-4" r="1.5" />
          <svg:circle cx="-8.500" cy="-5" r="1.6" />
          <svg:circle cx="-6.500" cy="-3.800" r="1.4" />
        </svg:g>
      }
      @case ('floatingHouse') {
        <svg:g class="smoke">
          <svg:circle cx="7" cy="-29" r="1.8" />
          <svg:circle cx="9" cy="-33" r="2.5" />
          <svg:circle cx="8" cy="-38" r="3.2" />
        </svg:g>
        <svg:ellipse cx="0" cy="0" rx="21" ry="3.5" fill="#ffffff" opacity="0.35" />
        <svg:g fill="#4f86a5">
          <svg:rect x="-16" y="-4" width="6" height="4" rx="1.800" />
          <svg:rect x="-7" y="-4" width="6" height="4" rx="1.800" />
          <svg:rect x="2" y="-4" width="6" height="4" rx="1.800" />
          <svg:rect x="11" y="-4" width="6" height="4" rx="1.800" />
        </svg:g>
        <svg:path d="M-19 -4 H19 V-6.200 H-19Z" fill="#a9774d" />
        <svg:path d="M-12 -6 V-16 H9 V-6Z" fill="#7cc0b4" />
        <svg:path
          d="M-8.500 -6 V-16 M-5 -6 V-16 M-1.500 -6 V-16 M2 -6 V-16 M5.500 -6 V-16"
          stroke="#5fa79b"
          stroke-width="0.8"
        />
        <svg:path d="M-16 -15 L-10 -25 H7 L13 -15Z" fill="#d9794f" />
        <svg:path
          d="M9 -14.500 L18 -13 V-6 M18 -9.500 H9"
          fill="none"
          stroke="#8a5a3c"
          stroke-width="1.2"
        />
        <svg:path d="M-2.500 -6 V-13 H2 V-6Z" fill="#fff3d9" />
        <svg:rect x="-9.5" y="-13" width="4.5" height="4.5" rx="0.8" class="window" />
        <svg:rect x="4" y="-13" width="3.5" height="4.5" rx="0.8" class="window" />
        <svg:g fill="#f06f8f">
          <svg:circle cx="12" cy="-7.500" r="1.3" />
          <svg:circle cx="15" cy="-7.500" r="1.3" />
        </svg:g>
      }
      @case ('tower') {
        <svg:path d="M-10 0 V-44 H6 V0Z" fill="#7fa3bd" />
        <svg:path d="M6 0 V-36 H12 V0Z" fill="#628aa6" />
        <svg:path d="M-10 -44 L-6 -48 H6 V-44Z" fill="#9bbacf" />
        <svg:path d="M-10 -44 L-6 -48 H6 V-46 H-5 L-8 -44Z" class="snow" />
        <svg:g class="window">
          <svg:rect x="-8.3" y="-41" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-3.9" y="-41" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="0.5" y="-41" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-8.3" y="-35" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-3.9" y="-35" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="0.5" y="-35" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-8.3" y="-29" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-3.9" y="-29" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="0.5" y="-29" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-8.3" y="-23" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-3.9" y="-23" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="0.5" y="-23" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-8.3" y="-17" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-3.9" y="-17" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="0.5" y="-17" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-8.3" y="-11" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="-3.9" y="-11" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="0.5" y="-11" width="3.800" height="3.600" rx="0.5" />
          <svg:rect x="8" y="-33" width="2.600" height="3.600" rx="0.5" />
          <svg:rect x="8" y="-27" width="2.600" height="3.600" rx="0.5" />
          <svg:rect x="8" y="-21" width="2.600" height="3.600" rx="0.5" />
          <svg:rect x="8" y="-15" width="2.600" height="3.600" rx="0.5" />
          <svg:rect x="8" y="-9" width="2.600" height="3.600" rx="0.5" />
        </svg:g>
        <svg:path d="M-6 0 V-7 H2 V0Z" fill="#f2e2bf" />
        <svg:path d="M-8 -7 H4 V-8.500 H-8Z" fill="#4a5a68" />
      }
      @case ('gardenFlats') {
        <svg:path d="M-14 0 V-31 H14 V0Z" fill="#f0dcc0" />
        <svg:path d="M-15 -31 H15 V-33 H-15Z" fill="#c99a72" />
        <svg:g class="window">
          <svg:rect x="-11" y="-28.5" width="5" height="4.500" rx="0.6" />
          <svg:rect x="-2.5" y="-28.5" width="5" height="4.500" rx="0.6" />
          <svg:rect x="6" y="-28.5" width="5" height="4.500" rx="0.6" />
          <svg:rect x="-11" y="-20" width="5" height="4.500" rx="0.6" />
          <svg:rect x="-2.5" y="-20" width="5" height="4.500" rx="0.6" />
          <svg:rect x="6" y="-20" width="5" height="4.500" rx="0.6" />
          <svg:rect x="-11" y="-11.5" width="5" height="4.500" rx="0.6" />
          <svg:rect x="-2.5" y="-11.5" width="5" height="4.500" rx="0.6" />
          <svg:rect x="6" y="-11.5" width="5" height="4.500" rx="0.6" />
        </svg:g>
        <svg:path
          d="M-12.500 -22.500 h8 M4.500 -22.500 h8 M-4 -14 h8 M-12.500 -5.500 h8 M4.500 -5.500 h8"
          stroke="#a8765a"
          stroke-width="1.5"
        />
        <svg:g fill="#5fae6c">
          <svg:circle cx="-11" cy="-24" r="1.5" />
          <svg:circle cx="-8" cy="-24.5" r="1.5" />
          <svg:circle cx="7" cy="-24" r="1.5" />
          <svg:circle cx="10.5" cy="-24" r="1.5" />
          <svg:circle cx="-2" cy="-15.5" r="1.5" />
          <svg:circle cx="1.5" cy="-15.5" r="1.5" />
          <svg:circle cx="-10" cy="-7" r="1.5" />
          <svg:circle cx="8" cy="-7" r="1.5" />
          <svg:circle cx="-9" cy="-34" r="1.5" />
          <svg:circle cx="-5" cy="-35" r="1.5" />
          <svg:circle cx="5" cy="-34.5" r="1.5" />
          <svg:circle cx="9" cy="-34" r="1.5" />
        </svg:g>
        <svg:path d="M-15 -33 H15 V-34.500 H-15Z" class="snow" />
        <svg:path d="M-2.500 0 V-8 H2.500 V0Z" fill="#8a5a3c" />
      }
      @case ('metro') {
        <svg:path d="M-13 0 V-11 H11 V0Z" fill="#37505f" />
        <svg:path d="M-10 0 V-2 H-5 V-4 H0 V-6 H5 V-8 H9 V0Z" fill="#c5cfd4" />
        <svg:path d="M-15 -11 C-12 -18 10 -18 13 -11Z" fill="#6fb0c4" />
        <svg:path d="M-13 0 V-11 M11 0 V-11" stroke="#22343f" stroke-width="1.6" />
        <svg:path d="M16 0 V-22" stroke="#22343f" stroke-width="1.5" />
        <svg:circle cx="16" cy="-25" r="5" fill="#2f6f9f" />
        <svg:path
          d="M13.400 -22.800 V-27.200 L16 -24.200 L18.600 -27.200 V-22.800"
          fill="none"
          stroke="#ffffff"
          stroke-width="1.3"
          stroke-linejoin="round"
        />
      }
    }
  `,
  styleUrl: './building.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuildingAfar {
  readonly type = input.required<BuildingAfarType>({ alias: 'appBuildingAfar' });
}
