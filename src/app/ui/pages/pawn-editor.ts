import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Profile } from '../../application/profile';
import { PawnLook, Sex } from '../../domain/model/pawn';
import { Pawn } from '../shared/pawn/pawn';
import { Mood } from '../shared/pawn/pawn-appearance';
import { DEFAULT_CLOTHES, optionRowsFor, PAWN_TABS, PawnTab, randomLook } from './pawn-options';

const MAX_NAME_LENGTH = 14;

@Component({
  selector: 'app-pawn-editor',
  imports: [Pawn],
  templateUrl: './pawn-editor.html',
  styleUrl: './pawn-editor.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PawnEditor {
  /** The room to go to afterwards, when the player came with a link. */
  readonly camera = input<string>();

  private readonly router = inject(Router);
  protected readonly profile = inject(Profile);

  protected readonly tabs = PAWN_TABS;
  protected readonly tab = signal<PawnTab>('person');
  protected readonly mood = signal<Mood>('calm');
  protected readonly maxNameLength = MAX_NAME_LENGTH;
  protected readonly rows = computed(() => optionRowsFor(this.tab(), this.profile.pawn()));

  protected change(part: Partial<PawnLook>): void {
    const { sex } = this.profile.pawn();
    const clothes = part.sex && part.sex !== sex ? DEFAULT_CLOTHES[part.sex] : {};
    this.profile.pawn.update((look) => ({ ...look, ...clothes, ...part }));
  }

  protected chooseSex(sex: Sex): void {
    this.change({ sex });
  }

  protected randomize(): void {
    this.profile.pawn.set(randomLook(this.profile.pawn().sex));
  }

  protected finish(event: Event): void {
    event.preventDefault();
    if (!this.profile.isComplete()) return;
    const room = this.camera();
    void this.router.navigate(room ? ['/camera', room] : ['/']);
  }
}
