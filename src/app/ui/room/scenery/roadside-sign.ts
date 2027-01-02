import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type RoadsideSignType = 'blossom' | 'sheaf' | 'basket' | 'prints' | 'drift';

/** A small thing beside the road: what the season or the journey has left there. */
@Component({
  selector: 'g[appRoadsideSign]',
  template: `
    @switch (type()) {
      @case ('blossom') {
        <svg:path
          d="M-7 0 V-5 M0 0 V-8 M7 0 V-5"
          stroke="#4f9a63"
          stroke-width="1.300"
          stroke-linecap="round"
        />
        <svg:g class="bloom">
          <svg:circle cx="-7" cy="-6.500" r="3.400" />
          <svg:circle cy="-10" r="3.800" />
          <svg:circle cx="7" cy="-6.500" r="3.400" />
        </svg:g>
        <svg:g fill="#ffd866">
          <svg:circle cx="-7" cy="-6.500" r="1.300" />
          <svg:circle cy="-10" r="1.500" />
          <svg:circle cx="7" cy="-6.500" r="1.300" />
        </svg:g>
      }
      @case ('sheaf') {
        <svg:path d="M-5 0 L-2 -8 L-8 -18 H8 L2 -8 L5 0Z" fill="#e3b04b" />
        <svg:path
          d="M-6 -17 v-4 M-2 -18 v-5 M2 -18 v-5 M6 -17 v-4"
          stroke="#c98f2e"
          stroke-width="2"
          stroke-linecap="round"
        />
        <svg:path d="M-3 -8 H3" stroke="#a8622c" stroke-width="2" stroke-linecap="round" />
      }
      @case ('basket') {
        <svg:g>
          <svg:circle cx="-4" cy="-8.500" r="3" fill="#d1493a" />
          <svg:circle cx="1" cy="-9.500" r="3" fill="#e9a13b" />
          <svg:circle cx="5" cy="-8" r="2.800" fill="#8a4f8f" />
        </svg:g>
        <svg:path d="M-9 -8 H9 L6.500 0 H-6.500Z" fill="#b98a55" />
        <svg:path d="M-8 -5 H8 M-7 -2.500 H7" stroke="#8a5a3c" stroke-width="0.900" />
      }
      @case ('prints') {
        <svg:g fill="#a9c0cf">
          <svg:ellipse cx="-11" cy="0" rx="2.400" ry="1.500" />
          <svg:ellipse cx="-6" cy="-5" rx="2.400" ry="1.500" />
          <svg:ellipse cx="-1" cy="0" rx="2.400" ry="1.500" />
          <svg:ellipse cx="4" cy="-5" rx="2.400" ry="1.500" />
          <svg:ellipse cx="9" cy="0" rx="2.400" ry="1.500" />
        </svg:g>
      }
      @case ('drift') {
        <svg:path d="M-12 0 C-10 -7 -3 -8 1 -5 C5 -8 11 -5 12 0Z" fill="#ffffff" />
        <svg:path d="M-7 0 C-4 -3 4 -3 8 0Z" fill="#d6e4ec" />
      }
    }
  `,
  styles: `
    .bloom {
      fill: var(--bloom);
      transition: fill 2s;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoadsideSign {
  readonly type = input.required<RoadsideSignType>({ alias: 'appRoadsideSign' });
}
