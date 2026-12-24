import { inject, Injectable } from '@angular/core';
import { RoomRepository } from '../infrastructure/room-repository';
import { createRoomCode } from './room-code';

@Injectable({ providedIn: 'root' })
export class RoomCreator {
  private readonly rooms = inject(RoomRepository);

  async create(): Promise<string> {
    const hostId = await this.rooms.connect();
    let code = createRoomCode();
    while (await this.rooms.hostOf(code)) code = createRoomCode();
    await this.rooms.open(code, hostId);
    return code;
  }
}
