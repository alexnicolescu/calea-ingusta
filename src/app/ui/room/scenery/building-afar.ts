import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export const BUILDINGS_AFAR = [
  'redCabin',
  'yurt',
  'longhouse',
  'homestead',
  'stoneHouse',
  'whiteHouse',
] as const;
export type BuildingAfarType = (typeof BUILDINGS_AFAR)[number];

/** The homes of the lands far away, about 30 units high and standing on their own origin. */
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
    }
  `,
  styleUrl: './building.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BuildingAfar {
  readonly type = input.required<BuildingAfarType>({ alias: 'appBuildingAfar' });
}
