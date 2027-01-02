import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { lightHeight } from './decor';
import { PlacedDecor } from './scenes';

export interface LitPlace {
  x: number;
  y: number;
  radius: number;
}

/** @returns where the windows and the lamps of a place are lit at night */
export function litPlaces(decor: PlacedDecor[]): LitPlace[] {
  return decor.flatMap(({ type, x, y, scale }) => {
    const height = lightHeight(type);
    return height === null ? [] : [{ x, y: y - height * scale, radius: 17 * scale }];
  });
}

/** The warm light around the homes. It is drawn over the dark of the night. */
@Component({
  selector: 'g[appGlow]',
  template: `
    @for (place of places(); track $index) {
      <svg:g [attr.transform]="'translate(' + place.x + ' ' + place.y + ')'">
        <svg:circle [attr.r]="place.radius" opacity="0.16" />
        <svg:circle [attr.r]="place.radius * 0.6" opacity="0.22" />
        <svg:circle [attr.r]="place.radius * 0.28" opacity="0.5" />
      </svg:g>
    }
  `,
  styles: `
    :host {
      fill: #ffd97a;
      opacity: var(--night);
      transition: opacity 2s;
      pointer-events: none;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Glow {
  readonly places = input.required<LitPlace[]>({ alias: 'appGlow' });
}
