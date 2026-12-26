import { inject, Injectable, signal } from '@angular/core';
import { RoomRepository } from '../infrastructure/room-repository';

/** As many devices as the free plan of Firebase connects at the same time. */
export const MAX_VISITORS = 100;

/** Everybody who has the page open now, in a room or not. */
@Injectable({ providedIn: 'root' })
export class Visitors {
  private readonly rooms = inject(RoomRepository);
  /** Null as long as it is not known. */
  readonly count = signal<number | null>(null);

  constructor() {
    this.start().catch((error) => console.error(error));
  }

  private async start(): Promise<void> {
    this.rooms.markVisitor(await this.rooms.connect());
    this.rooms.watchVisitorCount().subscribe({
      next: (count) => this.count.set(count),
      error: () => this.count.set(null),
    });
  }
}
