import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Sounds } from '../../application/sounds';
import { DOTS } from './die';

/** How each face stands on the cube, and how the cube turns to show it: [around x, around y]. */
const FACES: { side: number; place: string; shown: [number, number] }[] = [
  { side: 1, place: 'rotateY(0deg)', shown: [0, 0] },
  { side: 6, place: 'rotateY(180deg)', shown: [0, 180] },
  { side: 3, place: 'rotateY(90deg)', shown: [0, -90] },
  { side: 4, place: 'rotateY(-90deg)', shown: [0, 90] },
  { side: 2, place: 'rotateX(90deg)', shown: [-90, 0] },
  { side: 5, place: 'rotateX(-90deg)', shown: [90, 0] },
];

/** A large die that tumbles and stops on the right side. Moved only by the graphics card. */
@Component({
  selector: 'app-rolling-die',
  host: { role: 'img', '[attr.aria-label]': '"Zar: " + side()' },
  template: `
    <div class="jump">
      <div class="cube" [style.--x.deg]="turn()[0]" [style.--y.deg]="turn()[1]">
        @for (face of faces; track face.side) {
          <svg viewBox="0 0 48 48" [style.transform]="face.place + ' translateZ(44px)'">
            <rect x="0.5" y="0.5" width="47" height="47" rx="8" />
            @for (dot of face.dots; track dot) {
              <circle [attr.cx]="12 + (dot % 3) * 12" [attr.cy]="12 + row(dot) * 12" r="4.4" />
            }
          </svg>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      width: 88px;
      height: 88px;
      margin: 12px;
      perspective: 500px;
      pointer-events: none;
    }
    .jump {
      height: 100%;
      transform-style: preserve-3d;
      animation: jump 1.1s cubic-bezier(0.3, 0.6, 0.4, 1) both;
    }
    .cube {
      position: relative;
      height: 100%;
      transform-style: preserve-3d;
      transform: rotateX(-12deg) rotateY(12deg) rotateX(var(--x)) rotateY(var(--y));
      animation: tumble 1.1s cubic-bezier(0.15, 0.6, 0.3, 1) both;
    }
    svg {
      position: absolute;
      inset: 0;
      display: block;
      backface-visibility: hidden;
    }
    rect {
      fill: #fffdf6;
      stroke: #d9c9a3;
    }
    circle {
      fill: #14324a;
    }
    @keyframes tumble {
      from {
        transform: rotateX(-12deg) rotateY(12deg) rotateX(calc(var(--x) - 720deg))
          rotateY(calc(var(--y) - 540deg));
      }
    }
    @keyframes jump {
      0% {
        opacity: 0;
        transform: translate3d(-120px, 60px, 0) scale(0.6);
      }
      15% {
        opacity: 1;
      }
      45% {
        transform: translate3d(-30px, -90px, 0) scale(1.25);
      }
      75% {
        transform: translate3d(0, 0, 0) scale(1);
      }
      86% {
        transform: translate3d(0, -14px, 0) scale(1);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RollingDie {
  readonly side = input.required<number>();

  protected readonly faces = FACES.map((face) => ({ ...face, dots: DOTS[face.side] }));
  protected readonly turn = computed(
    () => FACES.find(({ side }) => side === this.side())?.shown ?? [0, 0],
  );

  constructor() {
    inject(Sounds).play('dice');
  }

  protected row(dot: number): number {
    return Math.floor(dot / 3);
  }
}
