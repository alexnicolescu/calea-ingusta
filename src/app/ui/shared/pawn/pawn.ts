import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { completeLook, PawnLook } from '../../../domain/model/pawn';
import { appearanceOf, Mood, visibleParts } from './pawn-appearance';

@Component({
  selector: 'app-pawn',
  templateUrl: './pawn.html',
  styleUrl: './pawn.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pawn {
  readonly look = input.required<PawnLook, PawnLook>({ transform: completeLook });
  readonly mood = input<Mood>('calm');
  readonly label = input('Pion');

  protected readonly p = computed(() => appearanceOf(this.look(), this.mood()));
  private readonly visible = computed(() => visibleParts(this.look(), this.mood()));

  protected part(name: string): 'inline' | 'none' {
    return this.visible().has(name) ? 'inline' : 'none';
  }
}
