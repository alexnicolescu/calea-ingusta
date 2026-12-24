import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Profile } from '../../application/profile';
import { PawnLook, Sex } from '../../domain/model/pawn';
import { Pawn } from '../shared/pawn/pawn';
import { Mood } from '../shared/pawn/pawn-appearance';
import { downloadPawn, pawnFromText } from './pawn-file';
import {
  DEFAULT_CLOTHES,
  optionRowsFor,
  PAWN_TABS,
  PawnTab,
  randomLook,
} from '../shared/pawn/pawn-options';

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
  protected readonly fileMessage = signal('');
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

  protected saveToFile(): void {
    downloadPawn(this.profile.pawn());
  }

  protected async loadFromFile(input: HTMLInputElement): Promise<void> {
    const file = input.files?.[0];
    if (!file) return;
    const look = pawnFromText(await file.text());
    if (look) this.profile.pawn.set(look);
    this.fileMessage.set(
      look ? 'Pionul tău este din nou aici.' : 'Fișierul acesta nu conține un pion.',
    );
    // Otherwise choosing the same file again would not be noticed.
    input.value = '';
  }

  protected finish(event: Event): void {
    event.preventDefault();
    if (!this.profile.isComplete()) return;
    const room = this.camera();
    void this.router.navigate(room ? ['/camera', room] : ['/']);
  }
}
