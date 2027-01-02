import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Landscape } from '../../../domain/model/landscape';
import { HorizonAfar } from './horizon-afar';
import { REPEATS } from './repeats';
import { isBeach } from './scenes';

/** How much lower each rice terrace lies. */
const TERRACES = [0, 14, 28, 42, 56];

/** What is seen far away, between the sky and the first houses. */
@Component({
  selector: 'g[appHorizon]',
  imports: [HorizonAfar],
  template: `
    @switch (landscape()) {
      @case ('mountains') {
        @for (x of repeats; track x) {
          <svg:g [attr.transform]="'translate(' + x + ' 0)'">
            <svg:path
              class="rock-far"
              d="M-20 230 L40 128 L84 172 L128 104 L190 176 L232 132 L290 178 L340 112 L420 230Z"
            />
            <svg:path
              class="rock"
              d="M-40 240 L20 160 L58 192 L104 138 L160 200 L214 158 L262 204 L312 150 L372 240Z"
            />
            <svg:path
              fill="#ffffff"
              d="M128 104 L111 129 L120 126 L127 133 L136 124 L146 129Z M340 112 L323 134 L332 131 L340 138 L348 130 L354 134Z M40 128 L30 145 L38 142 L45 146 L56 144Z M104 138 L88 157 L97 155 L104 161 L111 154 L120 156Z M312 150 L296 170 L305 167 L312 173 L320 166 L326 171Z"
            />
          </svg:g>
        }
      }
      @case ('forest') {
        <svg:path class="hill" d="M-1200 250 V176 H1600 V250Z" />
        @for (x of repeats; track x) {
          <svg:path
            class="wood"
            [attr.transform]="'translate(' + x + ' 0)'"
            d="M0 200 L14 158 L28 190 L44 146 L60 188 L74 162 L90 192 L108 150 L124 186 L140 164 L154 190 L172 154 L188 188 L204 166 L218 192 L236 148 L252 186 L268 160 L284 190 L300 152 L316 188 L332 166 L346 192 L364 148 L382 188 L400 160 V230 H0Z"
          />
        }
      }
      @case ('seaside') {
        <svg:path class="hill" d="M230 176 C270 146 300 156 330 148 C380 140 420 168 470 176Z" />
        <svg:path class="sea" d="M-1200 250 V174 H1600 V250Z" />
        @for (x of repeats; track x) {
          <svg:path
            class="glint"
            [attr.transform]="'translate(' + x + ' 0)'"
            d="M30 184 h22 M96 192 h30 M176 182 h18 M264 188 h26 M330 194 h20 M60 200 h16 M206 204 h24"
          />
        }
      }
      @case ('town') {
        <svg:path class="hill" d="M-1200 250 V196 H1600 V250Z" />
        @for (x of repeats; track x) {
          <svg:path
            class="roofs"
            [attr.transform]="'translate(' + x + ' 0)'"
            d="M0 210 V168 H22 V154 H46 V176 L60 164 L74 176 V148 H100 V170 H124 V158 H142 V180 L158 166 L174 180 V160 H196 V144 H222 V172 H246 V162 L262 150 L278 162 V176 H300 V152 H326 V168 H350 V158 H372 V174 L386 164 L400 174 V210Z"
          />
        }
      }
      @case ('desert') {
        <svg:path
          class="dune-far"
          d="M-1200 250 V176 C-900 130 -700 190 -400 168 C-200 140 -60 190 40 158 C120 134 190 186 270 160 C350 136 430 180 600 164 C900 140 1200 190 1600 160 V250Z"
        />
        <svg:path
          class="dune"
          d="M-1200 250 V200 C-800 160 -400 210 -140 190 C-40 168 60 206 140 186 C230 166 300 204 400 182 C700 160 1100 210 1600 184 V250Z"
        />
      }
      @case ('savanna') {
        <svg:path
          class="hill"
          d="M-1200 250 V184 C-700 176 -300 186 60 178 C120 150 190 150 240 176 C500 186 1100 174 1600 184 V250Z"
        />
        @for (x of repeats; track x) {
          <svg:path
            class="wood"
            [attr.transform]="'translate(' + x + ' 0)'"
            d="M26 178 q14 -10 30 0 h-14 v12 h-2 v-12Z M100 178 q18 -12 38 0 h-18 v12 h-2 v-12Z M198 176 q16 -11 34 0 h-16 v12 h-2 v-12Z M313 177 q17 -11 36 0 h-17 v12 h-2 v-12Z"
          />
        }
      }
      @case ('terraces') {
        <svg:path
          class="hill"
          d="M-1200 250 V150 C-800 110 -500 170 -200 130 C-60 104 60 150 150 118 C240 96 330 140 420 112 C800 100 1200 160 1600 120 V250Z"
        />
        @for (step of steps; track step) {
          <svg:path
            class="step"
            [attr.transform]="'translate(0 ' + step + ')'"
            d="M-1200 150 C-800 128 -500 166 -200 146 C-60 128 60 158 150 140 C240 124 330 154 420 136 C800 126 1200 164 1600 140 V192 H-1200Z"
          />
        }
      }
      @case ('island') {
        <svg:path class="sea" d="M-1200 250 V174 H1600 V250Z" />
        <svg:g class="steam">
          <svg:circle cx="206" cy="88" r="9" />
          <svg:circle cx="220" cy="76" r="12" />
          <svg:circle cx="238" cy="66" r="9" />
        </svg:g>
        <svg:path
          class="volcano"
          d="M96 178 C150 166 172 126 190 98 H220 C238 128 262 166 316 178Z"
        />
        <svg:path
          class="volcano-top"
          d="M176 120 L190 98 H220 L234 120 L224 114 L214 122 L204 112 L194 121 L186 115Z"
        />
        <svg:path
          class="jungle"
          d="M84 180 C110 160 130 172 150 164 C180 176 210 160 240 170 C270 158 300 170 330 180Z"
        />
        @for (x of repeats; track x) {
          <svg:path
            class="glint"
            [attr.transform]="'translate(' + x + ' 0)'"
            d="M30 188 h22 M96 198 h30 M176 190 h18 M264 196 h26 M340 188 h20"
          />
        }
      }
      @case ('north')
      @case ('steppe')
      @case ('jungle')
      @case ('outback')
      @case ('highlands')
      @case ('vineyards')
      @case ('lagoon')
      @case ('city') {
        <svg:g [appHorizonAfar]="landscape()" />
      }
      @default {
        <svg:path
          class="hill"
          d="M-1200 250 V170 C-800 140 -500 200 -200 190 C-120 150 -40 176 40 168 C110 140 170 150 230 172 C300 146 370 150 600 184 C900 200 1200 150 1600 176 V250Z"
        />
      }
    }
    <svg:path
      [class]="isBeach() ? 'sand' : 'meadow'"
      d="M-1200 250 V200 C-800 214 -500 190 -200 216 C-100 186 0 206 90 204 C180 182 260 210 330 202 C400 192 480 200 600 212 C900 224 1200 196 1600 210 V250Z"
    />
    @if (isBeach()) {
      <svg:path
        class="meadow"
        d="M-1200 251 V236 C-800 228 -400 244 -100 234 C0 228 100 242 200 234 C300 228 420 242 700 234 C1000 228 1300 242 1600 236 V251Z"
      />
    }
    @if (landscape() === 'desert') {
      <svg:ellipse class="sea" cx="190" cy="224" rx="62" ry="10" />
      <svg:path class="glint" d="M160 222 h20 M200 227 h22" />
    }
    @if (landscape() === 'lake') {
      <svg:ellipse class="sea" cx="184" cy="222" rx="104" ry="17" />
      <svg:path class="glint" d="M118 218 h26 M204 226 h34 M150 230 h18 M226 215 h18" />
      <svg:path class="ice" d="M110 216 l22 8 l-6 9 M180 208 l12 12 l26 4 M246 214 l-10 12" />
    }
  `,
  styles: `
    path,
    ellipse {
      transition: fill 2s;
    }
    .meadow {
      fill: var(--ground);
    }
    .hill {
      fill: var(--hill);
    }
    .sand {
      fill: var(--sand);
    }
    .sea {
      fill: var(--river);
    }
    .wood {
      fill: color-mix(in srgb, var(--hill) 45%, #2f6f55);
    }
    .rock {
      fill: color-mix(in srgb, var(--hill) 35%, #7f909c);
    }
    .rock-far {
      fill: color-mix(in srgb, var(--sky-low) 45%, #8fa2b0);
    }
    .roofs {
      fill: color-mix(in srgb, var(--sky-low) 50%, #a58f93);
    }
    .dune {
      fill: color-mix(in srgb, var(--hill) 25%, #ecc98c);
    }
    .dune-far {
      fill: color-mix(in srgb, var(--sky-low) 30%, #e6c492);
    }
    .step {
      fill: color-mix(in srgb, var(--river) 45%, var(--leaf-light));
      stroke: color-mix(in srgb, var(--leaf) 70%, #6f8f4a);
      stroke-width: 3;
    }
    .volcano {
      fill: #8d7468;
    }
    .volcano-top {
      fill: #b5564a;
    }
    .jungle {
      fill: var(--leaf);
    }
    .steam {
      fill: #ffffff;
      opacity: 0.7;
    }
    .ice {
      fill: none;
      stroke: #ffffff;
      stroke-width: 1.4;
      opacity: var(--snow-opacity);
    }
    .glint {
      fill: none;
      stroke: #ffffff;
      stroke-width: 1.6;
      stroke-linecap: round;
      opacity: 0.6;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Horizon {
  readonly landscape = input.required<Landscape>({ alias: 'appHorizon' });

  protected readonly repeats = REPEATS;
  protected readonly steps = TERRACES;
  protected readonly isBeach = computed(() => isBeach(this.landscape()));
}
