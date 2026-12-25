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
import { Decor } from './scenery/decor';
import { layoutFor } from './board-layout';

const ROLL_MILLISECONDS = 1500;
const HOP_MILLISECONDS = 300;
/** In pixels: its name below, and the pawn itself above the place where it stands. */
const BELOW_PAWN = 30;
const PAWN_HEIGHT = 62;
const CHEER_MILLISECONDS = 2600;

/** Pawns on the same square stand a little apart, in rows of this many. */
const PAWNS_IN_ROW = 4;

@Component({
  selector: 'app-board',
  imports: [Decor, Pawn, RollingDie, SquareIcon],
  templateUrl: './board.html',
  host: { '[class.lifted]': 'lift() > 0' },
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

  protected readonly colors = SQUARE_COLORS;
  protected readonly names = SQUARE_NAMES;
  protected readonly descriptions = SQUARE_DESCRIPTIONS;
  /** The square whose meaning the player asked for. */
  protected readonly explained = signal<SquareType | null>(null);
  /** The die, as long as it is in the air. */
  protected readonly rolled = signal<number | null>(null);
  protected readonly layout = computed(() => layoutFor(this.game().setup.boardSize));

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
      const { dx, dy } = spread(
        together.findIndex((other) => other.player === player),
        together.length,
      );
      const isActive = player.id === activeId;
      const mood: Mood = this.cheering() === player.id ? 'happy' : 'calm';
      return {
        player,
        isActive,
        mood,
        isWalking: walker?.playerId === player.id,
        left: ((points[position].x + dx) / width) * 100,
        top: ((points[position].y + dy) / height) * 100,
        order: Math.round(points[position].y + dy) + (isActive ? 1000 : 0),
      };
    });
  });

  /** How far the board moves up, so that the sheet does not cover the pawn on turn. */
  protected readonly lift = computed(() => {
    const sheetTop = this.sheetTop();
    const active = this.pawns().find(({ isActive }) => isActive);
    if (sheetTop === null || !active) return 0;
    const place = this.place.getBoundingClientRect();
    const { width, height } = this.layout();
    const landHeight = Math.min(place.height, (place.width * height) / width);
    const landTop = place.top + (place.height - landHeight) / 2;
    const pawnAt = landTop + (active.top / 100) * landHeight;
    const hidden = pawnAt + BELOW_PAWN - sheetTop;
    const roomAbove = pawnAt - PAWN_HEIGHT - place.top;
    return Math.max(0, Math.min(hidden, roomAbove));
  });

  constructor() {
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
      this.sounds.play('hop');
      timer = setTimeout(hop, HOP_MILLISECONDS);
    };
    this.rolled.set(die ?? null);
    timer = setTimeout(hop, die ? ROLL_MILLISECONDS : HOP_MILLISECONDS);
    return () => {
      if (step < path.length) finish();
    };
  }
}

function spread(index: number, count: number): { dx: number; dy: number } {
  if (count === 1) return { dx: 0, dy: 0 };
  const row = Math.floor(index / PAWNS_IN_ROW);
  const inThisRow = Math.min(PAWNS_IN_ROW, count - row * PAWNS_IN_ROW);
  const column = index % PAWNS_IN_ROW;
  return { dx: (column - (inThisRow - 1) / 2) * 15, dy: row * 12 - 4 };
}
