import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { DIFFICULTIES } from '../../domain/content/difficulties';
import {
  LENGTH_NAMES,
  MIN_PLAYERS,
  roundRange,
  SECONDS_PER_MOVE,
} from '../../domain/content/game-lengths';
import { BOARD_SIZES, boardSizeFor, suggestedBoardSize } from '../../domain/content/squares';
import { Difficulty, GameLength, RoomSetup } from '../../domain/model/game-state';
import { DEFAULT_VALUES } from '../../domain/model/game-values';
import { ValuesForm } from './values-form';

const LENGTHS = Object.keys(LENGTH_NAMES) as GameLength[];

/** The host changes these before the start; the others only see them. */
@Component({
  selector: 'app-setup-form',
  imports: [ValuesForm],
  template: `
    <h2>Cât de lungă e partida?</h2>
    <div class="row">
      @for (option of lengths(); track option.length) {
        <button
          type="button"
          class="button grow option"
          [attr.aria-pressed]="option.length === setup().length"
          [disabled]="readOnly()"
          (click)="change({ length: option.length })"
        >
          {{ option.name }}
          <small>{{ option.rounds }}<br />{{ option.duration }}</small>
        </button>
      }
    </div>
    <p class="soft">Numărul exact de ture rămâne secret.</p>
    <h2>Cât de grele sunt întrebările?</h2>
    <div class="row">
      @for (option of difficulties; track option.id) {
        <button
          type="button"
          class="button grow option"
          [attr.aria-pressed]="option.id === setup().difficulty"
          [disabled]="readOnly()"
          (click)="change({ difficulty: option.id })"
        >
          {{ option.name }}
          <small>{{ option.hint }}</small>
        </button>
      }
    </div>
    <h2>Câte căsuțe are tabla?</h2>
    <div class="row">
      @for (size of sizes; track size) {
        <button
          type="button"
          class="button grow option"
          [attr.aria-pressed]="size === boardSize()"
          [disabled]="readOnly()"
          (click)="change({ boardSize: size === suggested() ? null : size })"
        >
          {{ size }}
          @if (size === suggested()) {
            <small>potrivită</small>
          }
        </button>
      }
    </div>
    <details>
      <summary>Valorile jocului</summary>
      <app-values-form
        [values]="setup().values"
        [readOnly]="readOnly()"
        (changed)="change({ values: $event })"
      />
      @if (!readOnly()) {
        <button type="button" class="button wide" (click)="change({ values: defaults })">
          Revin la valorile inițiale
        </button>
      }
    </details>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .option {
      flex-direction: column;
      gap: 0;
      padding: 8px 4px;
    }
    .option:disabled {
      opacity: 1;
    }
    small {
      font-weight: 600;
      font-size: 0.78rem;
      line-height: 1.25;
    }
    summary {
      min-height: 44px;
      padding: 10px 0;
      cursor: pointer;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SetupForm {
  readonly setup = input.required<RoomSetup>();
  readonly playerCount = input.required<number>();
  readonly readOnly = input(false);
  readonly changed = output<RoomSetup>();

  protected readonly defaults = { ...DEFAULT_VALUES };
  protected readonly difficulties = (Object.keys(DIFFICULTIES) as Difficulty[]).map((id) => ({
    id,
    ...DIFFICULTIES[id],
  }));
  protected readonly sizes = BOARD_SIZES;
  protected readonly suggested = computed(() => suggestedBoardSize(this.playerCount()));
  protected readonly boardSize = computed(() =>
    boardSizeFor(this.setup().boardSize, this.playerCount()),
  );
  protected readonly lengths = computed(() => {
    // Nobody plays alone, so the first one in the room already sees the times for two.
    const playerCount = Math.max(this.playerCount(), MIN_PLAYERS);
    const minutes = (rounds: number) =>
      Math.round((rounds * playerCount * SECONDS_PER_MOVE) / 300) * 5;
    return LENGTHS.map((length) => {
      const [min, max] = roundRange(length, playerCount);
      return {
        length,
        name: LENGTH_NAMES[length],
        rounds: `${min}–${max} ture`,
        duration: `${minutes(min)}–${minutes(max)} min`,
      };
    });
  });

  protected change(part: Partial<RoomSetup>): void {
    this.changed.emit({ ...this.setup(), ...part });
  }
}
