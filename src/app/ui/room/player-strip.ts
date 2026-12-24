import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import { PublicPlayer } from '../../domain/model/views';
import { Pawn } from '../shared/pawn/pawn';

@Component({
  selector: 'app-player-strip',
  imports: [Pawn],
  template: `
    @for (player of players(); track player.id) {
      <li [class.active]="player.id === activeId()" [class.away]="!player.online">
        <app-pawn class="still" [look]="player.pawn" [label]="player.name" />
        <span class="name">{{ player.id === myId() ? 'Tu' : player.name }}</span>
        @if (player.asksForHelp) {
          <span class="help" title="Cere ajutor">Ajutor</span>
        }
      </li>
    }
  `,
  host: { role: 'list', 'aria-label': 'Jucători' },
  styles: `
    :host {
      position: relative;
      display: flex;
      gap: 6px;
      margin: 0;
      padding: 4px 12px;
      overflow-x: auto;
      list-style: none;
      scrollbar-width: none;
    }
    li {
      position: relative;
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 3px 10px 3px 4px;
      border-radius: 20px;
      background: #fff;
      font-size: 0.9rem;
    }
    app-pawn {
      width: 26px;
      height: 32px;
    }
    .active {
      background: var(--ink);
      color: #fff;
    }
    .away {
      opacity: 0.5;
    }
    .help {
      padding: 0 7px;
      border-radius: 9px;
      background: #ffd866;
      color: var(--ink);
      font-size: 0.75rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlayerStrip {
  readonly players = input.required<PublicPlayer[]>();
  readonly activeId = input('');
  readonly myId = input('');

  constructor() {
    const strip: HTMLElement = inject(ElementRef).nativeElement;
    afterRenderEffect(() => {
      this.activeId();
      const active = strip.querySelector<HTMLElement>('.active');
      if (!active) return;
      const left = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
      strip.scrollTo?.({ left, behavior: 'smooth' });
    });
  }
}
