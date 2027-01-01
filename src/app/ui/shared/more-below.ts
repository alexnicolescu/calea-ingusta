import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';

/** Less than this under the edge is only empty space. */
const TOLERANCE_PIXELS = 16;
/** How much of the visible part one tap goes down; the rest keeps the reader in place. */
const STEP = 0.7;

/** Ends something that scrolls, and says that there is more below until its end is seen. */
@Component({
  selector: 'app-more-below',
  template: `
    <span #end></span>
    @if (hasMore()) {
      <div>
        <button type="button" (click)="goOn()">
          Mai jos
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v13M6 12l6 6 6-6" /></svg>
        </button>
      </div>
    }
  `,
  styles: `
    /* Takes no room: the cue floats over what is cut off. */
    :host {
      display: contents;
    }
    span,
    div {
      flex: none;
      height: 0;
      margin-top: calc(-1 * var(--gap, 10px));
    }
    div {
      position: sticky;
      z-index: 2;
      bottom: var(--more-below, 0px);
    }
    button {
      position: absolute;
      bottom: 6px;
      left: 50%;
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 6px 10px 6px 14px;
      border: 0;
      border-radius: 20px;
      background: var(--ink);
      box-shadow: var(--shadow);
      color: #fff;
      font-size: 0.95rem;
      font-weight: 800;
      white-space: nowrap;
      transform: translateX(-50%);
      cursor: pointer;
    }
    svg {
      width: 18px;
      fill: none;
      stroke: currentColor;
      stroke-width: 3;
      stroke-linecap: round;
      stroke-linejoin: round;
      animation: nod 1.2s ease-in-out infinite alternate;
    }
    @keyframes nod {
      to {
        transform: translateY(3px);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MoreBelow {
  protected readonly hasMore = signal(false);
  private readonly end = viewChild.required<ElementRef<HTMLElement>>('end');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        (entries) => this.hasMore.set(isBelow(entries.at(-1)!)),
        { root: this.scrollingBox(), rootMargin: `0px 0px ${TOLERANCE_PIXELS}px` },
      );
      observer.observe(this.end().nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected goOn(): void {
    const box = this.scrollingBox() ?? document.documentElement;
    box.scrollBy({ top: box.clientHeight * STEP, behavior: 'smooth' });
  }

  /** What holds the cue, if it scrolls by itself; otherwise the page does. */
  private scrollingBox(): HTMLElement | null {
    const parent = this.host.parentElement!;
    return getComputedStyle(parent).overflowY === 'auto' ? parent : null;
  }
}

function isBelow({ isIntersecting, boundingClientRect, rootBounds }: IntersectionObserverEntry) {
  return !isIntersecting && !!rootBounds && boundingClientRect.top >= rootBounds.bottom;
}
