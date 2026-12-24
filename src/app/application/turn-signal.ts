import { inject, Injectable } from '@angular/core';
import { Preferences } from './preferences';
import { Sounds } from './sounds';

const VIBRATION_PATTERN = [120, 80, 120];

/** iPhones do not let web pages vibrate. */
export const CAN_VIBRATE = 'vibrate' in navigator;

/** Calls the player back to the phone when it is their turn. */
@Injectable({ providedIn: 'root' })
export class TurnSignal {
  private readonly preferences = inject(Preferences);
  private readonly sounds = inject(Sounds);

  give(): void {
    this.sounds.play('turn');
    if (CAN_VIBRATE && this.preferences.vibration()) navigator.vibrate(VIBRATION_PATTERN);
  }
}
