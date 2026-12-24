import { inject, Injectable } from '@angular/core';
import { Preferences } from './preferences';

export type SoundName = 'dice' | 'hop' | 'good' | 'bad' | 'turn' | 'event' | 'finale';

interface Note {
  /** In hertz. */
  pitch: number;
  /** In seconds, from the beginning. */
  at: number;
  length: number;
}

const melody = (pitches: number[], step: number, length = step * 1.6): Note[] =>
  pitches.map((pitch, index) => ({ pitch, at: index * step, length }));

const MELODIES: Record<SoundName, Note[]> = {
  dice: melody([320, 260, 380, 300], 0.06, 0.05),
  hop: melody([520], 0.05, 0.07),
  good: melody([523, 659, 784], 0.09),
  bad: melody([330, 262], 0.16),
  turn: melody([659, 880], 0.12),
  event: melody([392, 523, 659], 0.12),
  finale: melody([392, 523, 659, 784, 1047], 0.22, 0.9),
};

const VOLUME = 0.12;

/** Short sounds, made on the spot, so there is nothing to download. */
@Injectable({ providedIn: 'root' })
export class Sounds {
  private readonly preferences = inject(Preferences);
  private audio?: AudioContext;

  constructor() {
    // Phones let a page make sounds only after a tap, and stop them when it was in the background.
    document.addEventListener('pointerdown', () => {
      if (this.preferences.sound()) void this.context().resume();
    });
  }

  play(name: SoundName): void {
    if (!this.preferences.sound()) return;
    const audio = this.context();
    for (const note of MELODIES[name]) this.playNote(audio, note);
  }

  private context(): AudioContext {
    return (this.audio ??= new AudioContext());
  }

  private playNote(audio: AudioContext, { pitch, at, length }: Note): void {
    const start = audio.currentTime + at;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = 'triangle';
    oscillator.frequency.value = pitch;
    gain.gain.setValueAtTime(VOLUME, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + length);
  }
}
