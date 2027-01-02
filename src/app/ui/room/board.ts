import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { Preferences } from '../../application/preferences';
import { Sounds } from '../../application/sounds';
import { SQUARE_DESCRIPTIONS, SQUARE_NAMES } from '../../domain/content/squares';
import { SquareType } from '../../domain/model/square';
import { GameView } from '../../domain/model/views';
import { Pawn } from '../shared/pawn/pawn';
import { Mood } from '../shared/pawn/pawn-appearance';
import { SQUARE_COLORS, SquareIcon } from '../shared/square-icon';
import { RollingDie } from '../shared/rolling-die';
import { climateOf, growthOf, seasonOf } from './scenery/atmosphere';
import { Decor } from './scenery/decor';
import { Glow, litPlaces } from './scenery/glow';
import { grown, roadsideFor } from './scenery/roadside';
import { isOnWater, landscapeOf, SCENES } from './scenery/scenes';
import { BoardLayout, CELL, layoutFor, Point } from './board-layout';
import { BoardWindow, fittedWidth, lookAt, nearestScale } from './camera';

/** So that the decor leaves room for the road. */
const DECOR_SCALE = 0.82;
const ROLL_MILLISECONDS = 1500;
const HOP_MILLISECONDS = 200;
/** In pixels: even a high sheet leaves the pawn on turn in sight. */
const LEAST_OPEN = 90;
const CHEER_MILLISECONDS = 2600;

/** Pawns on the same square stand a little apart, in rows of this many. */
const PAWNS_IN_ROW = 4;
/** More of them than a row, as at the start, spread round the square. */
const CLOSE = 15;
const WIDE = { x: 26, y: 24 };
/** How near the edge of the board a pawn in a crowd may stand; it is taller than it is wide. */
const EDGE = { x: 24, top: 44, bottom: 12 };

@Component({
  selector: 'app-board',
  imports: [Decor, Glow, Pawn, RollingDie, SquareIcon],
  templateUrl: './board.html',
  styleUrl: './board.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Board {
  readonly game = input.required<GameView>();
  /** Where the sheet over the board begins, from the top of the window. */
  readonly sheetTop = input<number | null>(null);
  /** Tells when a pawn starts and stops walking. */
  readonly walking = output<boolean>();

  private readonly preferences = inject(Preferences);
  private readonly place: HTMLElement = inject(ElementRef).nativeElement;
  private readonly sounds = inject(Sounds);

  protected readonly decorScale = DECOR_SCALE;
  protected readonly colors = SQUARE_COLORS;
  protected readonly names = SQUARE_NAMES;
  protected readonly descriptions = SQUARE_DESCRIPTIONS;
  /** The square whose meaning the player asked for. */
  protected readonly explained = signal<SquareType | null>(null);
  /** The die, as long as it is in the air. */
  protected readonly rolled = signal<number | null>(null);
  protected readonly layout = computed(() =>
    layoutFor(this.game().road, SCENES[landscapeOf(this.game())].decor),
  );
  private readonly growth = computed(() => growthOf(this.game()));
  protected readonly decor = computed(() =>
    this.layout().decor.map((item, index) => ({
      ...item,
      type: grown(item.type, index, this.growth()),
    })),
  );
  protected readonly lights = computed(() =>
    litPlaces(this.layout().decor.map((item) => ({ ...item, scale: DECOR_SCALE }))),
  );
  /** What the season and the journey have put beside the road. */
  protected readonly roadside = computed(() => {
    const { spots } = this.layout();
    const game = this.game();
    const things = roadsideFor(spots.length, {
      season: seasonOf(game),
      climate: climateOf(game),
      growth: this.growth(),
      isOnWater: isOnWater(landscapeOf(game)),
    });
    return spots.flatMap((spot, index) => {
      const type = things[index];
      return type ? [{ ...spot, type }] : [];
    });
  });

  /** Where the walking pawn is for now; the others stand on their own position. */
  private readonly walker = signal<{ playerId: string; position: number } | null>(null);
  private readonly cheering = signal<string | null>(null);

  protected readonly pawns = computed(() => {
    const { width, height, points } = this.layout();
    const walker = this.walker();
    const { players, activeId } = this.game();
    const placed = players.map((player) => ({
      player,
      position: walker?.playerId === player.id ? walker.position : player.position,
    }));
    return placed.map(({ player, position }) => {
      const together = placed.filter((other) => other.position === position);
      const { x, y } = spread(
        points[position],
        together.findIndex((other) => other.player === player),
        together.length,
        this.layout(),
      );
      const isActive = player.id === activeId;
      const mood: Mood = this.cheering() === player.id ? 'happy' : 'calm';
      return {
        player,
        position,
        isActive,
        mood,
        isWalking: walker?.playerId === player.id,
        left: (x / width) * 100,
        top: (y / height) * 100,
        order: Math.round(y) + (isActive ? 1000 : 0),
      };
    });
  });

  private readonly size = signal({ top: 0, width: 0, height: 0 });
  private readonly window = computed<BoardWindow>(() => {
    const { top, width, height } = this.size();
    const open = Math.min(height, (this.sheetTop() ?? Infinity) - top);
    return { width, height, open: Math.max(LEAST_OPEN, open) };
  });
  protected readonly columns = computed(() => this.layout().width / CELL);
  protected readonly landWidth = computed(() => fittedWidth(this.layout(), this.window()));
  private readonly nearScale = computed(() => nearestScale(this.layout(), this.window()));
  protected readonly canZoom = computed(() => this.nearScale() > 1);
  /** The board is seen whole, until the player asks to come near the pawn on turn. */
  protected readonly isWhole = signal(true);

  /** Follows the pawn on turn. */
  protected readonly camera = computed(() => {
    const active = this.pawns().find(({ isActive }) => isActive);
    const point = this.layout().points[active?.position ?? 0];
    return lookAt(point, this.layout(), this.window(), this.isWhole() ? 1 : this.nearScale());
  });

  constructor() {
    effect((onCleanup) => {
      const observer = new ResizeObserver(() => {
        const { top, width, height } = this.place.getBoundingClientRect();
        this.size.set({ top, width, height });
      });
      observer.observe(this.place);
      onCleanup(() => observer.disconnect());
    });
    effect((onCleanup) => {
      const moveId = this.lastMoveId();
      const isFirst = this.seenMoveId === undefined;
      this.seenMoveId = moveId;
      if (isFirst || moveId === null) return;
      onCleanup(untracked(() => this.walk()));
    });
    effect((onCleanup) => {
      if (this.cheerId() === null) return;
      this.cheering.set(untracked(this.game).cheer?.playerId ?? null);
      const timer = setTimeout(() => this.cheering.set(null), CHEER_MILLISECONDS);
      onCleanup(() => clearTimeout(timer));
    });
  }

  private readonly lastMoveId = computed(() => this.game().lastMove?.id ?? null);
  private readonly cheerId = computed(() => this.game().cheer?.id ?? null);
  /** Moves made before this page was opened are not shown again. */
  private seenMoveId?: number | null;

  /** @returns how to stop the walk */
  private walk(): () => void {
    const move = this.game().lastMove;
    if (!move || !this.preferences.animations()) return () => undefined;
    const { playerId, path, die } = move;
    let step = 0;
    let timer: ReturnType<typeof setTimeout>;
    this.explained.set(null);
    this.walking.emit(true);
    this.walker.set({ playerId, position: path[0] });
    const finish = () => {
      clearTimeout(timer);
      this.rolled.set(null);
      this.walker.set(null);
      this.walking.emit(false);
    };
    const hop = () => {
      this.rolled.set(null);
      if (++step >= path.length) return finish();
      this.walker.set({ playerId, position: path[step] });
      if (this.game().board[path[step]] !== 'free') this.sounds.play('hop');
      timer = setTimeout(hop, HOP_MILLISECONDS);
    };
    this.rolled.set(die ?? null);
    timer = setTimeout(hop, die ? ROLL_MILLISECONDS : HOP_MILLISECONDS);
    return () => {
      if (step < path.length) finish();
    };
  }
}

/** @returns where one of the pawns on the same square stands */
function spread(square: Point, index: number, count: number, board: BoardLayout): Point {
  if (count === 1) return square;
  const row = Math.floor(index / PAWNS_IN_ROW);
  const inThisRow = Math.min(PAWNS_IN_ROW, count - row * PAWNS_IN_ROW);
  const fromMiddle = (index % PAWNS_IN_ROW) - (inThisRow - 1) / 2;
  if (count <= PAWNS_IN_ROW) return { x: square.x + fromMiddle * CLOSE, y: square.y - 4 };
  const halfWidth = ((PAWNS_IN_ROW - 1) / 2) * WIDE.x;
  const halfHeight = ((Math.ceil(count / PAWNS_IN_ROW) - 1) / 2) * WIDE.y;
  const middle = {
    x: clamp(square.x, halfWidth + EDGE.x, board.width - halfWidth - EDGE.x),
    y: clamp(square.y, halfHeight + EDGE.top, board.height - halfHeight - EDGE.bottom),
  };
  return { x: middle.x + fromMiddle * WIDE.x, y: middle.y - halfHeight + row * WIDE.y };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
