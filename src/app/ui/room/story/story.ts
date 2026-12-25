import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { lifeEvent } from '../../../domain/content/life-events';
import { Journey } from '../../../domain/model/journey';
import { GameView } from '../../../domain/model/views';
import { SQUARE_COLORS, SquareIcon } from '../../shared/square-icon';
import { LifeCard } from '../life/life-card';
import { PointsPath } from './points-path';
import { storyLines } from './story-lines';

/** The road that this player walked, to look back on and to talk about after the game. */
@Component({
  selector: 'app-story',
  imports: [LifeCard, PointsPath, SquareIcon],
  template: `
    <h2>Povestea ta</h2>
    <app-points-path
      [points]="journey().points"
      [maxPoints]="game().setup.values.maxPoints"
      [needed]="game().setup.values.pointsToEndure"
    />
    <ul class="lines">
      @for (line of lines(); track line.text) {
        <li>
          <svg [appSquareIcon]="line.icon" [style.background]="colors[line.icon]"></svg>
          {{ line.text }}
        </li>
      }
    </ul>
    @if (lifeEvents().length) {
      <h3>Din viața ta</h3>
      <ul class="events">
        @for (event of lifeEvents(); track event.id) {
          <li>
            <app-life-card [eventId]="event.id" />
            {{ event.title }}
          </li>
        }
      </ul>
    }
    <p class="soft">Povestea o vezi doar tu. Dacă vrei, arată-le-o și celorlalți.</p>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .lines {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .lines li {
      display: flex;
      align-items: center;
      gap: 12px;
      line-height: 1.3;
    }
    .lines svg {
      flex: none;
      width: 34px;
      height: 34px;
      padding: 7px;
      border-radius: 50%;
      color: #fff;
    }
    .events {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 12px;
      font-size: 0.9rem;
      text-align: center;
    }
    .events app-life-card {
      width: 100%;
      margin-bottom: 6px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Story {
  readonly journey = input.required<Journey>();
  readonly game = input.required<GameView>();

  protected readonly colors = SQUARE_COLORS;
  protected readonly lines = computed(() => storyLines(this.journey(), this.game().players));
  protected readonly lifeEvents = computed(() =>
    [...new Set(this.journey().lifeEventIds)].map(lifeEvent),
  );
}
