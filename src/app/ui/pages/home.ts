import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Profile } from '../../application/profile';
import { isRoomCode, normalizeRoomCode } from '../../application/room-code';
import { RoomCreator } from '../../application/room-creator';
import { Connecting } from '../shared/connecting';
import { Pawn } from '../shared/pawn/pawn';
import { PreferencesForm } from '../shared/preferences-form';
import { VisitorCount } from '../shared/visitor-count';

@Component({
  selector: 'app-home',
  imports: [Connecting, Pawn, PreferencesForm, RouterLink, VisitorCount],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly router = inject(Router);
  private readonly roomCreator = inject(RoomCreator);
  protected readonly profile = inject(Profile);

  protected readonly code = signal('');
  protected readonly isCreating = signal(false);
  protected readonly error = signal('');
  protected readonly canJoin = computed(() => isRoomCode(this.code()));

  protected changeCode(input: HTMLInputElement): void {
    this.code.set(normalizeRoomCode(input.value));
    input.value = this.code();
  }

  protected join(event: Event): void {
    event.preventDefault();
    if (this.canJoin()) void this.router.navigate(['/camera', this.code()]);
  }

  protected async create(): Promise<void> {
    this.isCreating.set(true);
    this.error.set('');
    try {
      await this.router.navigate(['/camera', await this.roomCreator.create()]);
    } catch (error) {
      console.error(error);
      this.error.set('Nu am putut crea camera. Verifică conexiunea la internet.');
    } finally {
      this.isCreating.set(false);
    }
  }
}
