import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type PlantType = 'baobab' | 'acacia' | 'bamboo' | 'paddy' | 'duneGrass' | 'fruitTree';

/** What grows in the warm countries, and the trees full of fruit near the end of the road. */
@Component({
  selector: 'g[appPlant]',
  template: `
    @switch (type()) {
      @case ('baobab') {
        <svg:path
          d="M-8 0 C-6 -6 -8 -14 -6 -19 L-15 -25 L-4 -22 L-2 -29 L1 -22 L12 -27 L6 -19 C8 -13 6 -6 9 0Z"
          fill="#a9805e"
        />
        <svg:g class="leaf-light">
          <svg:ellipse cx="-14" cy="-27" rx="7" ry="4" />
          <svg:ellipse cx="-2" cy="-31" rx="8" ry="4.500" />
          <svg:ellipse cx="12" cy="-28" rx="7" ry="4" />
        </svg:g>
      }
      @case ('acacia') {
        <svg:path d="M-1.500 0 L-1 -14 L-8 -20 L0 -16 L8 -21 L1.500 -13 L2 0Z" fill="#8a5a3c" />
        <svg:path d="M-18 -19 C-14 -27 14 -28 19 -20 C10 -17 -10 -17 -18 -19Z" class="leaf" />
        <svg:path d="M-11 -24 C-6 -30 8 -30 12 -25 C6 -22 -5 -22 -11 -24Z" class="leaf-light" />
      }
      @case ('bamboo') {
        <svg:path
          d="M-6 0 V-26 M0 0 V-31 M6 0 V-24"
          stroke="#7fae5c"
          stroke-width="2.400"
          stroke-linecap="round"
        />
        <svg:path
          d="M-7.500 -8 h3 M-7.500 -17 h3 M-1.500 -10 h3 M-1.500 -20 h3 M4.500 -7 h3 M4.500 -15 h3"
          stroke="#5d8a45"
          stroke-width="1"
        />
        <svg:path
          d="M-6 -24 q-7 -3 -9 1 q6 2 9 -1Z M0 -29 q7 -5 10 -1 q-6 3 -10 1Z M6 -22 q7 -2 8 2 q-5 1 -8 -2Z M0 -22 q-7 -1 -8 3 q6 0 8 -3Z"
          class="leaf-light"
        />
      }
      @case ('paddy') {
        <svg:path d="M-21 -2 C-19 -12 18 -13 21 -3 C15 2 -14 2 -21 -2Z" fill="#b08d5a" />
        <svg:path d="M-18 -3 C-16 -10 15 -11 18 -4 C13 0 -12 0 -18 -3Z" class="water" />
        <svg:path
          d="M-11 -4 v-4 M-6 -6 v-4 M-5 -2 v-4 M0 -5 v-4 M2 -1.500 v-4 M6 -6 v-4 M8 -2.500 v-4 M12 -4.500 v-4"
          class="blade"
        />
      }
      @case ('duneGrass') {
        <svg:path d="M-18 0 C-10 -8 8 -9 18 0Z" class="dune" />
        <svg:path
          d="M-2 -5 q-2 -7 -6 -8 M0 -6 q0 -7 -1 -10 M2 -5 q2 -6 6 -7"
          stroke="#9aa85e"
          stroke-width="1.400"
          fill="none"
          stroke-linecap="round"
        />
      }
      @case ('fruitTree') {
        <svg:path d="M-2 0 L-1.500 -12 H1.500 L2 0Z" fill="#8a5a3c" />
        <svg:circle cx="-7" cy="-14" r="7.500" class="leaf" />
        <svg:circle cx="7" cy="-14" r="7.500" class="leaf" />
        <svg:circle cy="-20" r="9.500" class="leaf-light" />
        <svg:g class="fruit">
          <svg:circle cx="-9" cy="-13" r="2.100" />
          <svg:circle cx="-3" cy="-19" r="2.100" />
          <svg:circle cx="4" cy="-24" r="2.100" />
          <svg:circle cx="9" cy="-15" r="2.100" />
          <svg:circle cx="1" cy="-12" r="2.100" />
          <svg:circle cx="5" cy="-18" r="2.100" />
        </svg:g>
      }
    }
  `,
  styles: `
    .leaf,
    .leaf-light,
    .water,
    .fruit {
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
    .water {
      fill: var(--river);
    }
    .blade {
      fill: none;
      stroke: var(--leaf);
      stroke-width: 1.5;
      stroke-linecap: round;
    }
    .dune {
      fill: color-mix(in srgb, var(--ground, #ecd09a) 60%, #f6e2b3);
    }
    .fruit {
      fill: #f0793a;
      opacity: calc(1 - var(--snow-opacity));
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Plant {
  readonly type = input.required<PlantType>({ alias: 'appPlant' });
}
