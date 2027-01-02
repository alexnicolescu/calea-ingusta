import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export const PLANTS_AFAR = [
  'jungleTree',
  'bigLeaves',
  'gumTree',
  'cactus',
  'oliveTree',
  'cypress',
  'vines',
  'lotus',
] as const;
export type PlantAfarType = (typeof PLANTS_AFAR)[number];

/** What grows in the lands far away, standing on its own origin. */
@Component({
  selector: 'g[appPlantAfar]',
  template: `
    @switch (type()) {
      @case ('jungleTree') {
        <svg:path
          d="M-5 0 C-2 -4 -2.500 -14 -2 -22 H2.500 C2.500 -14 2 -4 6 0 L2 -2 L0 0 L-2 -2Z"
          fill="#7d5a41"
        />
        <svg:g class="leaf">
          <svg:ellipse cx="-10" cy="-23" rx="10" ry="5.500" />
          <svg:ellipse cx="11" cy="-24" rx="10" ry="5.500" />
        </svg:g>
        <svg:ellipse cx="0" cy="-29" rx="13" ry="6.5" class="leaf-light" />
        <svg:path d="M-13 -19 q-2 6 0 10 M9 -20 q3 6 1 12" class="blade" />
      }
      @case ('bigLeaves') {
        <svg:path
          d="M0 0 C-3 -10 -10 -15 -17 -13 C-15 -6 -8 -1 0 0Z M0 0 C3 -10 10 -15 17 -13 C15 -6 8 -1 0 0Z"
          class="leaf"
        />
        <svg:path d="M0 0 C-7 -8 -7 -18 0 -23 C7 -18 7 -8 0 0Z" class="leaf-light" />
        <svg:path d="M0 -2 V-19 M-3 -3 L-12 -10 M3 -3 L12 -10" class="vein" />
      }
      @case ('gumTree') {
        <svg:path
          d="M-2.500 0 C-1 -8 -3 -12 -7 -19 L-5 -20 C-2 -15 0 -14 0.500 -12 C2 -16 5 -18 8 -22 L9.500 -21 C6 -15 2 -10 2.500 0Z"
          fill="#e6d9c6"
        />
        <svg:g fill="#8aa886">
          <svg:ellipse cx="-9" cy="-22" rx="8" ry="5" />
          <svg:ellipse cx="10" cy="-24" rx="8.500" ry="5.500" />
        </svg:g>
        <svg:ellipse cx="0" cy="-28" rx="8.5" ry="5" fill="#a3bd98" />
      }
      @case ('cactus') {
        <svg:ellipse cx="0" cy="-7" rx="6" ry="7.500" fill="#5f9a62" />
        <svg:ellipse
          cx="-7"
          cy="-17"
          rx="5"
          ry="6.500"
          fill="#6fab6f"
          transform="rotate(-24 -7 -17)"
        />
        <svg:ellipse
          cx="6"
          cy="-18"
          rx="5.500"
          ry="7"
          fill="#7cb87a"
          transform="rotate(20 6 -18)"
        />
        <svg:g fill="#e8f2d8">
          <svg:circle cx="-2" cy="-9" r="0.700" />
          <svg:circle cx="2" cy="-5" r="0.700" />
          <svg:circle cx="-7" cy="-18" r="0.700" />
          <svg:circle cx="5" cy="-17" r="0.700" />
          <svg:circle cx="8" cy="-20" r="0.700" />
        </svg:g>
        <svg:g fill="#f06f8f">
          <svg:circle cx="-10" cy="-23.500" r="1.700" />
          <svg:circle cx="7" cy="-25.500" r="1.800" />
          <svg:circle cx="11" cy="-23" r="1.600" />
        </svg:g>
      }
      @case ('oliveTree') {
        <svg:path d="M-4 0 C-1 -5 -5 -8 -2 -13 L2 -13 C0 -8 4 -6 4 0 L1 -2Z" fill="#8d7560" />
        <svg:g fill="#8fa580">
          <svg:circle cx="-7" cy="-15" r="6.5" />
          <svg:circle cx="7" cy="-15" r="6.5" />
        </svg:g>
        <svg:circle cx="0" cy="-20" r="8" fill="#a8bb96" />
        <svg:g fill="#5b5a3f">
          <svg:circle cx="-7" cy="-13" r="1" />
          <svg:circle cx="-2" cy="-18" r="1" />
          <svg:circle cx="5" cy="-14" r="1" />
          <svg:circle cx="4" cy="-22" r="1" />
        </svg:g>
      }
      @case ('cypress') {
        <svg:path d="M-1.200 0 V-5 H1.200 V0Z" fill="#7a4f35" />
        <svg:path d="M0 -36 C6 -24 7 -10 3 -3 H-3 C-7 -10 -6 -24 0 -36Z" fill="#3f7a58" />
        <svg:path d="M0 -36 C2 -24 2 -12 -1 -3 H-3 C-7 -10 -6 -24 0 -36Z" fill="#55906a" />
      }
      @case ('vines') {
        <svg:path
          d="M-16 0 V-10 M-5 0 V-10 M6 0 V-10 M17 0 V-10"
          stroke="#8a5a3c"
          stroke-width="1.4"
        />
        <svg:g class="leaf-light">
          <svg:ellipse cx="-10.500" cy="-10" rx="7.5" ry="4" />
          <svg:ellipse cx="0.500" cy="-10.500" rx="7.5" ry="4" />
          <svg:ellipse cx="11.500" cy="-10" rx="7.5" ry="4" />
        </svg:g>
        <svg:g fill="#7a4f9a">
          <svg:path
            d="M-13 -8 h4.400 l-2.200 5.500Z M-1.700 -8 h4.400 l-2.200 5.500Z M9.300 -8 h4.400 l-2.200 5.500Z"
          />
        </svg:g>
      }
      @case ('lotus') {
        <svg:g class="leaf-light">
          <svg:ellipse cx="-9" cy="-3" rx="8" ry="3" />
          <svg:ellipse cx="9" cy="-2" rx="8" ry="2.800" />
        </svg:g>
        <svg:ellipse cx="1" cy="-6" rx="6.5" ry="2.4" class="leaf" />
        <svg:path
          d="M0 -5 C-7 -7 -7 -12 -6 -13 C-3 -12 -1 -9 0 -5Z M0 -5 C7 -7 7 -12 6 -13 C3 -12 1 -9 0 -5Z"
          fill="#f4a3bd"
        />
        <svg:path d="M0 -5 C-4 -9 -3 -14 0 -16 C3 -14 4 -9 0 -5Z" fill="#fbc9da" />
      }
    }
  `,
  styleUrl: './plant.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlantAfar {
  readonly type = input.required<PlantAfarType>({ alias: 'appPlantAfar' });
}
