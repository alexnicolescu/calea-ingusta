import { effect, Injectable } from '@angular/core';
import { storedSignal } from './stored-signal';

@Injectable({ providedIn: 'root' })
export class Preferences {
  readonly sound = storedSignal('sound', false);
  readonly vibration = storedSignal('vibration', true);
  readonly animations = storedSignal('animations', true);
  readonly rulesSeen = storedSignal('rules-seen', false);

  constructor() {
    effect(() => document.body.classList.toggle('no-animations', !this.animations()));
  }
}
