import { computed, Injectable } from '@angular/core';
import { completeLook, DEFAULT_PAWN } from '../domain/model/pawn';
import { storedSignal } from './stored-signal';

/** Who plays on this phone. Kept for the next games. */
@Injectable({ providedIn: 'root' })
export class Profile {
  readonly name = storedSignal('name', '');
  readonly pawn = storedSignal('pawn', DEFAULT_PAWN);
  readonly isComplete = computed(() => this.name().trim().length > 0);

  constructor() {
    this.pawn.update(completeLook);
  }
}
