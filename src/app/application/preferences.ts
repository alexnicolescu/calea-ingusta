import { effect, Injectable } from '@angular/core';
import { storedSignal } from './stored-signal';

@Injectable({ providedIn: 'root' })
export class Preferences {
  readonly sound = storedSignal('sound', false);
  readonly vibration = storedSignal('vibration', true);
  readonly animations = storedSignal('animations', true);
  /** A new key when the rules change, so that everybody sees them once more. */
  readonly rulesSeen = storedSignal('rules-seen-4', false);

  constructor() {
    effect(() => document.body.classList.toggle('no-animations', !this.animations()));
  }
}
