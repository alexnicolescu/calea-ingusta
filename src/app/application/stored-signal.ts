import { effect, signal, WritableSignal } from '@angular/core';

const PREFIX = 'calea-ingusta/';

/** A signal that keeps its value on this device. Must be created where injection works. */
export function storedSignal<T>(key: string, initial: T): WritableSignal<T> {
  const value = signal<T>(readStored<T>(key) ?? initial);
  effect(() => writeStored(key, value()));
  return value;
}

export function readStored<T>(key: string): T | null {
  try {
    const text = localStorage.getItem(PREFIX + key);
    return text === null ? null : JSON.parse(text);
  } catch {
    return null;
  }
}

/** Storage may be full or blocked; the game goes on without it. */
export function writeStored(key: string, value: unknown): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch (error) {
    console.warn('Nu se poate salva pe acest dispozitiv', error);
  }
}

export function removeStored(key: string): void {
  localStorage.removeItem(PREFIX + key);
}
