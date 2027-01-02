import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type AnimalType =
  | 'lamb'
  | 'rabbit'
  | 'fawn'
  | 'lionAndLamb'
  | 'ibex'
  | 'cat'
  | 'duck'
  | 'camel'
  | 'giraffe'
  | 'elephant'
  | 'heron'
  | 'turtle';

/** A calm animal, up to 30 units high and standing on its own origin. */
@Component({
  selector: 'g[appAnimal]',
  template: `
    @switch (type()) {
      @case ('lamb') {
        <svg:path d="M-5 0 V-5 M-1 0 V-5 M3 0 V-5 M6 0 V-5" stroke="#5b4a42" stroke-width="1.600" />
        <svg:g fill="#fffdf6">
          <svg:circle cx="-5" cy="-7" r="3.800" />
          <svg:circle cy="-8.500" r="4.400" />
          <svg:circle cx="5" cy="-7" r="3.800" />
          <svg:circle cy="-5.500" r="3.800" />
        </svg:g>
        <svg:ellipse cx="9" cy="-10" rx="3" ry="2.600" fill="#5b4a42" />
        <svg:circle cx="10" cy="-10.500" r="0.600" fill="#ffffff" />
      }
      @case ('rabbit') {
        <svg:ellipse cx="-1" cy="-4" rx="5" ry="4" fill="#c9a882" />
        <svg:path d="M4 -9 C2 -16 5 -17 5 -10 C6 -17 9 -16 6.500 -9Z" fill="#c9a882" />
        <svg:circle cx="5" cy="-7.500" r="3" fill="#d6b892" />
        <svg:circle cx="-6" cy="-4" r="1.800" fill="#fffdf6" />
        <svg:circle cx="6" cy="-8" r="0.700" fill="#3a2a20" />
      }
      @case ('fawn') {
        <svg:path d="M-6 0 V-9 M-3 0 V-9 M4 0 V-9 M7 0 V-9" stroke="#a8693c" stroke-width="1.700" />
        <svg:path d="M-8 -12 C-6 -16 5 -15 7 -14 L10 -21 L13 -20 L9 -8 H-7Z" fill="#c27f4a" />
        <svg:path
          d="M9 -20 L8 -24 L11.500 -22 L14 -25 L13.500 -21 L17 -19 L12 -17Z"
          fill="#c27f4a"
        />
        <svg:g fill="#fff3d9">
          <svg:circle cx="-4" cy="-13" r="0.900" />
          <svg:circle cx="-1" cy="-11.500" r="0.900" />
          <svg:circle cx="2" cy="-13" r="0.900" />
          <svg:circle cx="-8.500" cy="-12" r="1.600" />
        </svg:g>
        <svg:circle cx="13" cy="-20" r="0.700" fill="#3a2a20" />
      }
      @case ('lionAndLamb') {
        <svg:path d="M-16 0 C-18 -9 -4 -11 2 -8 L4 0Z" fill="#e0a95a" />
        <svg:path d="M-16 -3 q-5 -1 -5 -6" fill="none" stroke="#e0a95a" stroke-width="1.600" />
        <svg:circle cx="-21" cy="-9.500" r="1.800" fill="#a8622c" />
        <svg:circle cx="3" cy="-9" r="7" fill="#b9702f" />
        <svg:circle cx="3.500" cy="-8.500" r="4.500" fill="#eebf74" />
        <svg:path d="M2 -7 h3 l-1.500 1.500Z" fill="#6b4226" />
        <svg:circle cx="2" cy="-9.500" r="0.700" fill="#3a2a20" />
        <svg:circle cx="5.300" cy="-9.500" r="0.700" fill="#3a2a20" />
        <svg:g fill="#fffdf6">
          <svg:circle cx="12" cy="-3" r="3" />
          <svg:circle cx="16" cy="-3.500" r="3.400" />
          <svg:circle cx="19" cy="-2.500" r="2.500" />
        </svg:g>
        <svg:ellipse cx="11" cy="-6" rx="2.300" ry="2" fill="#5b4a42" />
      }
      @case ('ibex') {
        <svg:path d="M-6 0 V-8 M-3 0 V-8 M4 0 V-8 M7 0 V-8" stroke="#6f5a48" stroke-width="1.800" />
        <svg:path d="M-8 -12 C-5 -15 5 -15 7 -13 L9 -19 L14 -17 L9 -7 H-7Z" fill="#9a8068" />
        <svg:path
          d="M10 -19 C10 -26 4 -28 1 -25 M12 -19 C12 -27 6 -30 3 -28"
          fill="none"
          stroke="#5b4a3c"
          stroke-width="1.700"
          stroke-linecap="round"
        />
        <svg:circle cx="11.500" cy="-17.500" r="0.700" fill="#2a1d14" />
      }
      @case ('cat') {
        <svg:path d="M-5 0 C-6 -8 3 -9 4 0Z" fill="#e39a4f" />
        <svg:path d="M-5 -1 q-5 0 -4 -6" fill="none" stroke="#e39a4f" stroke-width="1.700" />
        <svg:path
          d="M-1 -8 L-1 -14 L1.500 -12 H3.500 L6 -14 V-8 C5 -5 0 -5 -1 -8Z"
          fill="#eda95f"
        />
        <svg:circle cx="1.200" cy="-9" r="0.700" fill="#3a2a20" />
        <svg:circle cx="4" cy="-9" r="0.700" fill="#3a2a20" />
      }
      @case ('duck') {
        <svg:path d="M-8 -4 C-4 -5 0 -6 3 -5 L3 -1 C-2 1 -7 0 -8 -4Z" fill="#fffdf6" />
        <svg:circle cx="4" cy="-8" r="2.600" fill="#3b7f5f" />
        <svg:path d="M2.500 -6 H5.500 V-3 H2.500Z" fill="#3b7f5f" />
        <svg:path d="M6 -8.500 L10 -7.500 L6 -6.500Z" fill="#f0a04b" />
      }
      @case ('camel') {
        <svg:path d="M-9 0 V-10 M-5 0 V-10 M4 0 V-10 M8 0 V-10" stroke="#b98549" stroke-width="2" />
        <svg:path
          d="M-12 -10 C-12 -16 -7 -17 -5 -17 C-3 -25 4 -25 5 -17 C8 -16 10 -14 12 -18 L13 -24 L19 -23 L18 -20 L15.500 -19.500 C15 -13 12 -8 8 -9 H-10Z"
          fill="#d2a063"
        />
        <svg:circle cx="15.500" cy="-22.500" r="0.700" fill="#3a2a20" />
      }
      @case ('giraffe') {
        <svg:path
          d="M-7 0 V-13 M-4 0 V-13 M3 0 V-13 M6 0 V-13"
          stroke="#d9a04e"
          stroke-width="1.700"
        />
        <svg:path
          d="M-8 -11 C-9 -17 2 -18 4 -19 L9 -35 L15 -33 L14 -31 L11 -31 L7.500 -11Z"
          fill="#ecbd68"
        />
        <svg:path d="M9 -35 V-38 M11 -35 V-38" stroke="#8a5a3c" stroke-width="1" />
        <svg:g fill="#b0703a">
          <svg:circle cx="-5" cy="-14" r="1.400" />
          <svg:circle cx="-1" cy="-15" r="1.500" />
          <svg:circle cx="3" cy="-13" r="1.400" />
          <svg:circle cx="6" cy="-18" r="1.300" />
          <svg:circle cx="7.500" cy="-23" r="1.200" />
          <svg:circle cx="9" cy="-28" r="1.100" />
        </svg:g>
        <svg:circle cx="11.500" cy="-33" r="0.700" fill="#3a2a20" />
      }
      @case ('elephant') {
        <svg:path d="M-9 0 V-9 M-4 0 V-9 M4 0 V-9 M9 0 V-9" stroke="#84929e" stroke-width="4" />
        <svg:path
          d="M-13 -9 C-14 -21 2 -23 7 -19 C15 -23 20 -17 18 -11 C18 -6 20 -3 22 -3 L21 -1 C16 -1 15 -5 14 -9 H-12Z"
          fill="#98a6b1"
        />
        <svg:path d="M6 -18 C0 -18 0 -8 7 -8 C10 -10 11 -16 6 -18Z" fill="#84929e" />
        <svg:circle cx="14" cy="-15" r="0.900" fill="#2a2f36" />
      }
      @case ('heron') {
        <svg:path d="M-1 0 V-10 M2 0 V-10" stroke="#8a5a3c" stroke-width="1" />
        <svg:path
          d="M-9 -9 C-6 -16 2 -16 4 -13 C6 -17 2 -20 5 -24 L8 -23 C6 -20 9 -16 5 -10 C1 -8 -5 -8 -9 -9Z"
          fill="#fffdf6"
        />
        <svg:path d="M7.500 -24 L14 -22.500 L7.500 -22Z" fill="#f0a04b" />
        <svg:circle cx="6.300" cy="-23.300" r="0.600" fill="#2a2f36" />
      }
      @case ('turtle') {
        <svg:path d="M-9 0 l3 -3 h4Z M5 0 l-1 -3 h4Z" fill="#7fae7c" />
        <svg:path d="M-9 -2 C-8 -11 6 -11 7 -2Z" fill="#4f8a63" />
        <svg:path d="M-4 -3 L-2 -8 H1 L3 -3" fill="none" stroke="#8cc09a" stroke-width="1" />
        <svg:circle cx="10" cy="-4" r="2.600" fill="#7fae7c" />
        <svg:circle cx="10.800" cy="-4.600" r="0.600" fill="#2a2f36" />
      }
    }
  `,
  styles: `
    path {
      stroke-linecap: round;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Animal {
  readonly type = input.required<AnimalType>({ alias: 'appAnimal' });
}
