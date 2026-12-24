import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { SquareType } from '../../domain/model/square';

export const SQUARE_COLORS: Record<SquareType, string> = {
  trial: '#c93f23',
  bible: '#2f79c4',
  history: '#7a52b3',
  meeting: '#178580',
  preaching: '#b86b12',
  encouragement: '#cf4a78',
  surprise: '#14324a',
  free: '#f3dba0',
};

/** Paths in a 24 by 24 square. */
const SHAPES: Record<SquareType, string> = {
  trial: 'M12 22V13M12 13C12 8 6 9 5 3M12 13C12 8 18 9 19 3M2.5 5.5 5 3l3 1.8M16 4.8 19 3l2.5 2.5',
  bible: 'M12 6C9 4 6 4 3 5v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v13',
  history:
    'M6 3h12M6 21h12M7 3c0 5 3.5 6.5 5 9-1.5 2.5-5 4-5 9M17 3c0 5-3.5 6.5-5 9 1.5 2.5 5 4 5 9',
  meeting: 'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6',
  preaching: 'M4 5h16v11H11l-5 4v-4H4ZM8 9h8M8 12h5',
  encouragement:
    'M12 20C4 14 3 10 4 7.500c1.5-3.5 6-3.5 8 0 2-3.5 6.5-3.5 8 0 1 2.5 0 6.5-8 12.500Z',
  surprise: 'M8.5 8.500c0-5 7.5-5 7.5-.5 0 3-4 3-4 6.500M12 19v.2',
  free: '',
};

/** An SVG group, so it can be part of the board as well as stand alone. */
@Component({
  selector: 'svg[appSquareIcon]',
  host: { viewBox: '0 0 24 24', 'aria-hidden': 'true' },
  template: `<svg:path
    [attr.d]="shape()"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SquareIcon {
  readonly type = input.required<SquareType>({ alias: 'appSquareIcon' });
  protected readonly shape = computed(() => SHAPES[this.type()]);
}
