import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { MapId, PLACES } from '../../../domain/content/places';
import { MAP_DRAWINGS } from './map-drawings';

/** The lands of the Bible, with a few places to choose from. */
@Component({
  selector: 'app-map-answer',
  template: `
    @if (!readOnly()) {
      <p class="soft">Atinge locul pe hartă.</p>
    }
    <svg
      [attr.viewBox]="'0 0 300 ' + drawing().height"
      [style.aspect-ratio]="'300 / ' + drawing().height"
    >
      <path [attr.d]="drawing().land" class="land" />
      <path [attr.d]="drawing().rivers" class="river" />
      <path [attr.d]="drawing().lakes" class="lake" />
      @for (place of places(); track place.name) {
        <g
          class="place"
          [attr.role]="readOnly() ? null : 'button'"
          [attr.tabindex]="readOnly() ? null : 0"
          [attr.aria-label]="hasNames() ? place.name : 'Locul ' + ($index + 1)"
          [attr.transform]="'translate(' + place.x + ' ' + place.y + ')'"
          (click)="choose(place.name)"
          (keydown.enter)="choose(place.name)"
        >
          <circle r="20" class="target" />
          <path d="M0 0C-9 -11 -8 -20 0 -20C8 -20 9 -11 0 0Z" class="pin" />
          <circle cy="-13" r="3" fill="#fff" />
          @if (hasNames()) {
            <text y="13" [attr.x]="shiftOf(place)">{{ place.name }}</text>
          }
        </g>
      }
    </svg>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    svg {
      display: block;
      align-self: center;
      max-width: 100%;
      width: 100%;
      max-height: 44vh;
      border-radius: 16px;
      background: #a9d8ea;
    }
    .land {
      fill: #f1e2b6;
      stroke: #cfae66;
      stroke-width: 1.2;
    }
    .lake {
      fill: #7cc3de;
    }
    .river {
      fill: none;
      stroke: #7cc3de;
      stroke-width: 2.2;
      stroke-linejoin: round;
    }
    .place[role] {
      cursor: pointer;
    }
    .target {
      cy: -6px;
      fill: transparent;
    }
    .pin {
      fill: var(--accent);
      stroke: #fff;
      stroke-width: 1.2;
    }
    text {
      fill: var(--ink);
      stroke: #fffdf6;
      stroke-width: 3px;
      paint-order: stroke;
      font-size: 12.5px;
      font-weight: 700;
      text-anchor: middle;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapAnswer {
  readonly map = input.required<MapId>();
  /** Names of places on the map. */
  readonly options = input.required<string[]>();
  readonly hasNames = input(true);
  readonly readOnly = input(false);
  readonly answered = output<string>();

  protected readonly drawing = computed(() => MAP_DRAWINGS[this.map()]);
  protected readonly places = computed(() =>
    PLACES[this.map()].filter(({ name }) => this.options().includes(name)),
  );

  /** Keeps the names near the edges on the map. */
  protected shiftOf({ x, name }: { x: number; name: string }): number {
    const half = name.length * 3.6 + 4;
    return Math.max(half - x, Math.min(0, 300 - half - x));
  }

  protected choose(name: string): void {
    if (!this.readOnly()) this.answered.emit(name);
  }
}
