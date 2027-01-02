import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export const ANIMALS_AFAR = [
  'reindeer',
  'seal',
  'horse',
  'toucan',
  'capybara',
  'kangaroo',
  'llama',
  'donkey',
  'buffalo',
  'pelican',
  'pigeon',
  'squirrel',
] as const;
export type AnimalAfarType = (typeof ANIMALS_AFAR)[number];

/** The calm animals of the lands far away, standing on their own origin. */
@Component({
  selector: 'g[appAnimalAfar]',
  template: `
    @switch (type()) {
      @case ('reindeer') {
        <svg:path d="M-7 0 V-9 M-4 0 V-9 M4 0 V-9 M7 0 V-9" stroke="#6f5543" stroke-width="1.7" />
        <svg:path
          d="M-9 -11 C-8 -16 4 -16 7 -14 L10 -20 L16 -18 L15 -16 L12 -15.500 L9 -8 H-8Z"
          fill="#8f6f57"
        />
        <svg:path
          d="M5 -14.500 L9.500 -19 L12 -15.500 L9 -8 C6 -9 4 -12 5 -14.500Z"
          fill="#e6d8c4"
        />
        <svg:path
          d="M10 -20 C7 -24 8 -28 5 -31 M7.800 -25 L4 -26 M11.500 -20 C11 -25 15 -27 14 -32 M13 -26 L17 -28 M9 -22 L12 -24"
          fill="none"
          stroke="#c9b08c"
          stroke-width="1.2"
        />
        <svg:circle cx="-9" cy="-12" r="1.6" fill="#fff8ea" />
        <svg:circle cx="13" cy="-18" r="0.7" fill="#3a2a20" />
      }
      @case ('seal') {
        <svg:path
          d="M-15 -1 L-19 -5 L-14 -4 C-9 -8 0 -6 4 -12 C6 -17 13 -16 13 -11 C13 -5 8 0 2 0 H-10Z"
          fill="#8fa0ad"
        />
        <svg:path d="M3 -2 C7 -3 11 -8 11 -10 C13 -4 9 0 4 0Z" fill="#c5d0d8" />
        <svg:path d="M1 -3 L-1 0 H6Z" fill="#76889a" />
        <svg:circle cx="8.5" cy="-12.5" r="0.8" fill="#2a2f36" />
        <svg:circle cx="12.8" cy="-11.3" r="0.9" fill="#2a2f36" />
      }
      @case ('horse') {
        <svg:path d="M-8 0 V-10 M-5 0 V-10 M4 0 V-10 M7 0 V-10" stroke="#8a5232" stroke-width="2" />
        <svg:path
          d="M-10 -11 C-15 -11 -14 -5 -15 -3"
          fill="none"
          stroke="#4f3222"
          stroke-width="2.2"
        />
        <svg:path
          d="M-11 -11 C-10 -17 2 -16 5 -16 L10 -25 L12 -24.500 L17 -19 L15.500 -17 L12 -19 L9 -9 H-9Z"
          fill="#a9653c"
        />
        <svg:path d="M4 -16 L9 -25.500 L11 -25 L7 -14Z" fill="#4f3222" />
        <svg:path d="M10 -24 L10.500 -27.500 L12.500 -24Z" fill="#a9653c" />
        <svg:circle cx="13" cy="-21.5" r="0.7" fill="#2a1d14" />
      }
      @case ('toucan') {
        <svg:path d="M-13 0 V-6 H12 V0Z" fill="#7a4f35" />
        <svg:ellipse cx="12" cy="-3" rx="1.6" ry="3" fill="#d9b184" />
        <svg:path d="M-9 -4 L-5 -9 L-2 -7Z" fill="#27313a" />
        <svg:path
          d="M-6 -8 C-6 -16 -1 -21 3 -20 C7 -19 6 -13 4 -9 C2 -6 -4 -5 -6 -8Z"
          fill="#27313a"
        />
        <svg:path d="M1 -17 C5 -18 6 -14 4 -11 C1 -11 0 -14 1 -17Z" fill="#fff3d9" />
        <svg:path
          d="M5 -19.500 C10 -22 16 -18 16 -13 C13 -16 9 -15.500 5.500 -15.500Z"
          fill="#f2a03d"
        />
        <svg:path d="M13.500 -18 C15.500 -16.500 16 -15 16 -13 L13 -15Z" fill="#c9553f" />
        <svg:path d="M-1 -6 v2 M2 -6.500 v2" stroke="#5f7f96" stroke-width="1.1" />
        <svg:circle cx="3.5" cy="-17.5" r="1" fill="#6fbfe0" />
        <svg:circle cx="3.5" cy="-17.5" r="0.5" fill="#1c2329" />
      }
      @case ('capybara') {
        <svg:path d="M-8 0 V-4 M-5 0 V-4 M4 0 V-4 M7 0 V-4" stroke="#7d5738" stroke-width="2.4" />
        <svg:path
          d="M-11 -5 C-12 -14 0 -14 5 -12.500 C7 -16 11 -16 13 -14 L16 -13 C17 -9 15 -7.500 11 -8 C9 -3 6 -2.500 0 -2.500 C-6 -2.500 -10 -2 -11 -5Z"
          fill="#a87a50"
        />
        <svg:path d="M13 -14 L16 -13 C17 -9 15 -7.500 13 -8Z" fill="#8a6140" />
        <svg:circle cx="7.5" cy="-15" r="1.3" fill="#8a6140" />
        <svg:circle cx="11" cy="-12.7" r="0.7" fill="#3a2a20" />
      }
      @case ('kangaroo') {
        <svg:path
          d="M-5 -5 C-10 -5 -13 -1 -18 -1"
          fill="none"
          stroke="#b9794c"
          stroke-width="2.8"
        />
        <svg:path
          d="M-6 -2 C-8 -10 -3 -17 2 -20 L4 -24 L9 -22 L6.500 -19 C7 -13 6 -7 2 -4 L6 -1.500 V0 H-4Z"
          fill="#c98a58"
        />
        <svg:path d="M1 -5 C0 -10 3 -14 5.500 -14 C6.500 -10 5 -6 1 -5Z" fill="#eccba2" />
        <svg:path d="M4 -24 L1.500 -29 L5 -26 L6 -29.500 L7.500 -24Z" fill="#b9794c" />
        <svg:path d="M5 -15 L9 -12" stroke="#b9794c" stroke-width="1.5" />
        <svg:circle cx="5.5" cy="-8.5" r="1.9" fill="#c98a58" />
        <svg:path d="M4.500 -10 L3.800 -12 L6 -10.300Z" fill="#b9794c" />
        <svg:circle cx="6.1" cy="-8.8" r="0.4" fill="#3a2a20" />
        <svg:circle cx="6.5" cy="-22.6" r="0.7" fill="#3a2a20" />
      }
      @case ('llama') {
        <svg:path d="M-7 0 V-8 M-4 0 V-8 M3 0 V-8 M6 0 V-8" stroke="#d8bf9c" stroke-width="2.2" />
        <svg:path
          d="M-10 -9 C-11 -16 -4 -16 3 -15 L5 -27 C6 -30 10 -29 14 -26.500 L13 -24.500 L9.500 -24 C10 -17 10 -10 7 -7 H-8Z"
          fill="#f6e8cf"
        />
        <svg:path d="M5.500 -28 L5 -32 L7.500 -28.500 L9 -32 L9.500 -28Z" fill="#e3cda9" />
        <svg:path d="M-6 -15.700 H1 L2 -8.500 H-7Z" fill="#c9553f" />
        <svg:path
          d="M-6.300 -13.500 H1.400 M-6.700 -10.500 H1.800"
          stroke="#ffd866"
          stroke-width="1.1"
        />
        <svg:circle cx="9.8" cy="-26.6" r="0.7" fill="#3a2a20" />
      }
      @case ('donkey') {
        <svg:path d="M-7 0 V-9 M-4 0 V-9 M4 0 V-9 M7 0 V-9" stroke="#7c7f86" stroke-width="2" />
        <svg:path d="M-9 -10 q-4 2 -3.500 6" fill="none" stroke="#7c7f86" stroke-width="1.2" />
        <svg:path
          d="M-10 -10 C-10 -16 2 -15 6 -15 L10 -21 L16 -16.500 L14.500 -14.500 L11 -15.500 L9 -8 H-8Z"
          fill="#9a9ea6"
        />
        <svg:path d="M9 -20 L6 -27 L10.500 -23 L11 -28 L13 -19.500Z" fill="#8a8e96" />
        <svg:path d="M14 -18 L16 -16.500 L14.500 -14.500 L12.800 -15.200Z" fill="#eef0f2" />
        <svg:path d="M-6 -14 H3 L2 -7 H-5Z" fill="#c9954f" />
        <svg:path
          d="M-5.500 -11.500 H2.500 M-5.300 -9.300 H2.300"
          stroke="#a5763a"
          stroke-width="0.8"
        />
        <svg:ellipse cx="-1.5" cy="-14" rx="4.5" ry="2.4" class="load" />
        <svg:circle cx="11.5" cy="-18.5" r="0.7" fill="#3a2a20" />
      }
      @case ('buffalo') {
        <svg:path d="M-12 -2 C-14 -13 -6 -16 2 -15 C8 -15 10 -12 11 -8 L9 -2Z" fill="#5f5a5c" />
        <svg:path
          d="M7 -14 C10 -17 17 -16 18 -12 L19 -7 C18 -4.500 14 -4.500 13 -7 L8 -7Z"
          fill="#6d676a"
        />
        <svg:path
          d="M9 -15 C4 -17 3 -21 6 -23 M14 -16 C18 -17 20 -20 18 -23"
          fill="none"
          stroke="#d8cbb4"
          stroke-width="2"
        />
        <svg:path d="M8 -13 L3.500 -12.500 L7.500 -10.500Z" fill="#5f5a5c" />
        <svg:ellipse cx="16.5" cy="-6.3" rx="2.6" ry="2" fill="#8d8587" />
        <svg:circle cx="13.5" cy="-11.5" r="0.8" fill="#1f1b1c" />
        <svg:path
          d="M-17 -1 q3 -2 6 0 M11 -1 q3 -2 6 0"
          fill="none"
          stroke="#ffffff"
          stroke-width="1"
          opacity="0.8"
        />
      }
      @case ('pelican') {
        <svg:path d="M-4 0 V-9 H5 V0Z" fill="#8a5a3c" />
        <svg:path d="M-4 -9 H5 V-10.500 H-4Z" fill="#a9774d" />
        <svg:path
          d="M-9 -13 C-7 -19 2 -20 5 -17 C7 -20 3 -23 5 -27 C7 -30 11 -29 11 -26 C11 -23 9 -22 9.500 -18 C10 -13 4 -10.500 0 -10.500 C-4 -10.500 -8 -11 -9 -13Z"
          fill="#fffdf6"
        />
        <svg:path d="M-9 -13 C-6 -17 0 -17 2 -15 C0 -12 -5 -11 -9 -13Z" fill="#d5dbe0" />
        <svg:path d="M10.500 -27 L23 -23 L10.500 -24.500Z" fill="#e8903a" />
        <svg:path d="M10.500 -25 L22 -23 C18 -18 11 -19 10.300 -23Z" fill="#f6bf62" />
        <svg:circle cx="8.5" cy="-26.7" r="0.8" fill="#2a2f36" />
      }
      @case ('pigeon') {
        <svg:path d="M-2 0 V-3 M1 0 V-3" stroke="#d9735f" stroke-width="1" />
        <svg:path
          d="M-13 -5 L-4 -11 C0 -12 3 -13 4 -16 C5 -19 9 -18.500 9.500 -15.500 C10 -10 7 -3 0 -2.500 C-4 -2.500 -6 -4 -7 -5Z"
          fill="#8f9dac"
        />
        <svg:path
          d="M-10 -5.500 L-3 -10 C0 -10 2 -8 1 -6 C-2 -4 -6 -4.500 -10 -5.500Z"
          fill="#b9c4cf"
        />
        <svg:path
          d="M4 -14 C5 -12 8 -11.500 9.500 -13 C9 -10.500 5 -10 3.500 -11.500Z"
          fill="#6fa58f"
        />
        <svg:path d="M9.300 -16 L12 -15 L9.300 -14.200Z" fill="#f0a04b" />
        <svg:circle cx="7.5" cy="-16" r="0.7" fill="#3a2a20" />
      }
      @case ('squirrel') {
        <svg:path
          d="M-4 -1 C-14 -2 -14 -18 -6 -19 C-2 -19 -3 -14 -6 -13 C-4 -11 -3 -6 -2 -3Z"
          fill="#c8713a"
        />
        <svg:path d="M-5 0 C-6 -8 0 -12 3 -11 L6 -2 L7 0Z" fill="#b8622f" />
        <svg:path
          d="M1 -12 L1.500 -17.500 L4 -15.500 C8 -15 9 -12 8.500 -10.500 C6 -8.500 2 -9 1 -12Z"
          fill="#b8622f"
        />
        <svg:path d="M2.500 -2 C2 -6 3.500 -9 5 -9 C6.500 -7 6 -3 5 -1Z" fill="#f3dcc0" />
        <svg:path d="M4 -7 L8.500 -6.500" stroke="#b8622f" stroke-width="1.5" />
        <svg:circle cx="9.5" cy="-6.5" r="1.6" fill="#8a5a3c" />
        <svg:circle cx="5.8" cy="-12.8" r="0.7" fill="#3a2a20" />
      }
    }
  `,
  styles: `
    path {
      stroke-linecap: round;
    }
    .load {
      fill: #7a4f9a;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimalAfar {
  readonly type = input.required<AnimalAfarType>({ alias: 'appAnimalAfar' });
}
