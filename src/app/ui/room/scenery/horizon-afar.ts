import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Landscape } from '../../../domain/model/landscape';
import { REPEATS } from './repeats';

/** What is seen behind the homes of the lands far away. */
@Component({
  selector: 'g[appHorizonAfar]',
  template: `
    @switch (landscape()) {
      @case ('north') {
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M-20 190 L30 132 L66 160 L112 112 L158 158 L204 126 L250 164 L300 118 L346 156 L380 134 L420 190Z"
              class="ice-far"
            />
            <svg:path
              d="M112 112 L96 129 L106 127 L113 134 L122 126 L131 131Z M300 118 L285 133 L295 131 L302 138 L310 130 L317 133Z M30 132 L17 147 L28 144 L35 149 L45 145Z M204 126 L190 138 L201 137 L208 142 L216 137Z"
              class="white"
            />
          </svg:g>
        }
        <svg:path d="M-1200 250 V180 H1600 V250Z" class="sea" />
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M40 196 l8 -8 h20 l10 8Z M226 192 l6 -7 h14 l9 7Z M336 200 l10 -12 l12 4 l10 8Z"
              class="white"
            />
            <svg:path d="M100 190 h26 M170 198 h22 M284 196 h20 M10 204 h18" class="glint" />
          </svg:g>
        }
      }
      @case ('steppe') {
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M-20 200 C20 168 50 156 84 164 C120 140 160 138 196 160 C240 148 280 142 310 162 C350 152 390 168 420 200Z"
              class="blue"
            />
          </svg:g>
        }
        <svg:path
          d="M-1200 250 V186 C-900 160 -600 196 -300 180 C-120 164 40 190 160 178 C280 168 420 192 620 178 C900 166 1200 196 1600 180 V250Z"
          class="hill"
        />
      }
      @case ('jungle') {
        <svg:path
          d="M-1200 250 V150 C-800 120 -500 164 -200 140 C-40 116 80 150 180 132 C280 116 380 150 520 136 C900 120 1200 156 1600 136 V250Z"
          class="mist-hill"
        />
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M-10 220 V176 q8 -16 22 -10 q8 -20 28 -10 q14 -14 28 2 q12 -14 28 -2 q10 -18 30 -6 q14 -12 26 4 q12 -16 30 -4 q12 -16 30 -2 q12 -14 28 0 q12 -18 32 -6 q14 -14 28 2 q12 -14 28 -2 q10 -16 30 -4 q14 -10 24 6 q10 -10 22 0 V220Z"
              class="wood"
            />
          </svg:g>
        }
      }
      @case ('outback') {
        <svg:path d="M-1200 250 V186 H1600 V250Z" class="red-plain" />
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M104 190 C106 164 116 150 132 148 C170 140 226 142 250 150 C264 156 268 172 272 190Z"
              class="red-rock"
            />
            <svg:path
              d="M132 148 C128 160 130 176 128 190 H140 C140 174 138 160 142 147Z M186 143 C182 158 188 176 184 190 H198 C198 174 194 158 198 143Z M238 147 C236 160 242 176 240 190 H250 C250 176 246 160 248 149Z"
              class="red-shade"
            />
            <svg:path d="M330 188 l6 -14 h26 l8 14Z M20 190 l5 -9 h18 l6 9Z" class="red-rock" />
          </svg:g>
        }
      }
      @case ('highlands') {
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M-20 230 L24 140 L50 166 L92 92 L132 148 L168 110 L214 162 L262 98 L304 156 L338 126 L420 230Z"
              class="rock-far"
            />
            <svg:path
              d="M92 92 L74 124 L84 120 L93 130 L102 119 L112 120Z M168 110 L154 128 L163 126 L170 133 L178 125 L183 127Z M262 98 L244 126 L254 122 L263 131 L272 121 L281 124Z M24 140 L14 160 L24 156 L32 160 L36 152Z M338 126 L325 139 L335 138 L341 144 L350 141Z"
              class="white"
            />
          </svg:g>
        }
        <svg:path
          d="M-1200 250 V176 C-800 150 -500 190 -200 170 C-60 150 60 186 170 172 C280 158 400 186 560 170 C900 154 1200 188 1600 168 V250Z"
          class="hill"
        />
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M12 184 q40 -10 86 0 M20 194 q40 -10 84 0 M238 180 q46 -10 96 0 M232 190 q48 -10 104 0"
              class="field"
            />
          </svg:g>
        }
      }
      @case ('vineyards') {
        <svg:path d="M-1200 250 V164 H1600 V250Z" class="sea" />
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path d="M40 172 h22 M150 178 h28 M300 170 h24" class="glint" />
          </svg:g>
        }
        <svg:path
          d="M-1200 250 V186 C-900 150 -600 190 -300 168 C-180 148 -40 150 60 176 C140 192 200 190 270 166 C340 148 420 156 520 176 C900 196 1200 160 1600 178 V250Z"
          class="hill"
        />
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M300 168 v-9 h10 v9Z M312 170 v-13 h9 v13Z M323 168 v-8 h11 v8Z M8 178 v-9 h10 v9Z M20 180 v-7 h9 v7Z"
              fill="#fffdf6"
            />
            <svg:path
              d="M44 186 l30 12 M58 184 l30 14 M30 190 l26 10 M240 184 l-26 14 M256 180 l-28 18 M272 180 l-24 20"
              class="field"
            />
          </svg:g>
        }
      }
      @case ('lagoon') {
        <svg:path
          d="M-1200 250 V164 C-900 140 -600 172 -300 156 C-140 142 20 166 140 154 C260 142 400 168 560 154 C900 140 1200 168 1600 152 V250Z"
          class="mist-hill"
        />
        <svg:path d="M-1200 250 V180 H1600 V250Z" class="sea" />
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M36 188 h24 M104 196 h30 M182 188 h20 M244 198 h28 M330 190 h22"
              class="glint"
            />
          </svg:g>
        }
      }
      @case ('city') {
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              d="M0 210 V150 H24 V128 H44 V162 H62 V112 L74 102 V112 H84 V156 H106 V136 H130 V166 H148 V120 H170 V146 H190 V104 H200 V98 H212 V104 H220 V158 H244 V132 H266 V164 H284 V116 L306 124 V150 H326 V138 H350 V160 H368 V126 H388 V150 H400 V210Z"
              class="skyline"
            />
            <svg:path
              d="M28 136 h3 M35 136 h3 M28 144 h3 M35 152 h3 M66 120 h3 M74 120 h3 M66 130 h3 M74 138 h3 M66 146 h3 M112 144 h3 M120 144 h3 M112 154 h3 M153 128 h3 M160 128 h3 M153 138 h3 M160 146 h3 M194 112 h3 M202 112 h3 M211 112 h3 M194 122 h3 M211 130 h3 M202 140 h3 M249 140 h3 M257 148 h3 M289 126 h3 M297 134 h3 M289 142 h3 M333 146 h3 M341 146 h3 M373 134 h3 M380 142 h3"
              class="lit"
            />
            <svg:path
              d="M0 210 V178 H30 V166 H54 V182 H92 V170 H116 V186 H160 V174 H186 V184 H232 V168 H258 V180 H292 V172 H318 V186 H352 V170 H380 V178 H400 V210Z"
              class="skyline-near"
            />
          </svg:g>
        }
      }
    }
  `,
  styles: `
    path {
      transition: fill 2s;
    }
    .hill {
      fill: var(--hill);
    }
    .sea {
      fill: var(--river);
    }
    .white {
      fill: #ffffff;
    }
    .ice-far {
      fill: color-mix(in srgb, var(--sky-low) 35%, #8fb0c6);
    }
    .blue {
      fill: color-mix(in srgb, var(--sky-high) 60%, #8f9fc0);
    }
    .mist-hill {
      fill: color-mix(in srgb, var(--hill) 60%, var(--sky-low));
    }
    .wood {
      fill: color-mix(in srgb, var(--leaf) 65%, #2f6f55);
    }
    .red-plain {
      fill: color-mix(in srgb, var(--hill) 20%, #e0a06c);
    }
    .red-rock {
      fill: color-mix(in srgb, var(--hill) 8%, #c4613f);
    }
    .red-shade {
      fill: #a94e33;
    }
    .skyline {
      fill: color-mix(in srgb, var(--sky-low) 45%, #8aa3b8);
    }
    .skyline-near {
      fill: color-mix(in srgb, var(--sky-low) 30%, #a3a8ad);
    }
    .lit {
      fill: none;
      stroke: var(--window);
      stroke-width: 3;
    }
    .rock-far {
      fill: color-mix(in srgb, var(--sky-low) 30%, #9a8f9c);
    }
    .field,
    .glint {
      fill: none;
      stroke-linecap: round;
    }
    .field {
      stroke: color-mix(in srgb, var(--leaf) 60%, var(--hill));
      stroke-width: 2.4;
    }
    .glint {
      stroke: #ffffff;
      stroke-width: 1.6;
      opacity: 0.6;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HorizonAfar {
  readonly landscape = input.required<Landscape>({ alias: 'appHorizonAfar' });

  protected readonly repeats = REPEATS;
}
