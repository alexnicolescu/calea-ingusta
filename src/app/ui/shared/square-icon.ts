import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SquareType } from '../../domain/model/square';

export const SQUARE_COLORS: Record<SquareType, string> = {
  start: '#6b4a36',
  trial: '#c93f23',
  bible: '#2f79c4',
  creation: '#3f8a35',
  song: '#8a7411',
  history: '#7a52b3',
  meeting: '#178580',
  preaching: '#b86b12',
  encouragement: '#cf4a78',
  surprise: '#14324a',
  free: '#f3dba0',
};

/** Paths in a 24 by 24 square. */
const SHAPES: Record<Exclude<SquareType, 'free'>, string> = {
  start: 'M6 22V3M6 4c4-2.500 7 2.500 13 0v9c-6 2.500-9-2.500-13 0',
  trial: 'M12 22V13M12 13C12 8 6 9 5 3M12 13C12 8 18 9 19 3M2.5 5.5 5 3l3 1.8M16 4.8 19 3l2.5 2.5',
  bible: 'M12 6C9 4 6 4 3 5v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v13',
  creation: 'M4 21C6 15 10 11 15 9M6 17C2 9 8 3 21 3c0 13-6 18-15 14Z',
  song: 'M9 18V6l11-2.500v12M9 18a3 2.500 0 1 1-6 0a3 2.500 0 0 1 6 0ZM20 16a3 2.500 0 1 1-6 0a3 2.500 0 0 1 6 0Z',
  history:
    'M6 3h12M6 21h12M7 3c0 5 3.5 6.5 5 9-1.5 2.5-5 4-5 9M17 3c0 5-3.5 6.5-5 9 1.5 2.5 5 4 5 9',
  meeting: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6',
  preaching: 'M4 5h16v11H11l-5 4v-4H4ZM8 9h8M8 12h5',
  encouragement:
    'M12 20C4 14 3 10 4 7.500c1.5-3.5 6-3.5 8 0 2-3.5 6.5-3.5 8 0 1 2.5 0 6.5-8 12.500Z',
  surprise: 'M8.5 8.500c0-5 7.5-5 7.5-.5 0 3-4 3-4 6.500M12 19v.2',
};

/** An SVG group, so it can be part of the board as well as stand alone. */
@Component({
  selector: 'svg[appSquareIcon]',
  host: { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
  template: `
    @if (type() === 'free') {
      @switch (variant() % 3) {
        @case (0) {
          <svg:path d="M4 19v-6M20 19v-6" stroke="#7a4f35" stroke-width="2" />
          <svg:path d="M2 12h20v3H2zM3 5.500h18V8H3zM3 9h18v2H3z" fill="#b07a4a" />
        }
        @case (1) {
          <svg:path
            d="M12 22v-9M12 19c-3 0-4-1.500-4.500-3.500M12 19c3 0 4-1.500 4.500-3.500"
            fill="none"
            stroke="#3a915b"
            stroke-width="2"
          />
          <svg:path
            d="M12 1a3 3 0 0 1 3 3.500a3 3 0 0 1 1.500 5a3 3 0 0 1-4.500 2a3 3 0 0 1-4.500-2a3 3 0 0 1 1.500-5a3 3 0 0 1 3-3.500Z"
            fill="#e8769c"
          />
          <svg:circle cx="12" cy="7" r="2.200" fill="#fff1b8" />
        }
        @case (2) {
          <svg:path d="M5 14V7M19 14V7" stroke="#7a4f35" stroke-width="2" />
          <svg:path d="M2 8 12 1.500 22 8Z" fill="#c9674a" />
          <svg:path d="M4 13h16v8H4z" fill="#a9b4b8" />
          <svg:path d="M4 13h16v2.500H4z" fill="#6fbfe0" />
        }
      }
    } @else {
      <svg:path
        [attr.d]="shape()"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SquareIcon {
  readonly type = input.required<SquareType>({ alias: 'appSquareIcon' });
  /** Free squares do not all look the same: a bench, a flower or a well. */
  readonly variant = input(0);
  protected readonly shape = computed(() => {
    const type = this.type();
    return type === 'free' ? null : SHAPES[type];
  });
}
