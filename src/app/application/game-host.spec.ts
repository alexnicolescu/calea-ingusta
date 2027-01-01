import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { GameView, PrivateView, PublicView } from '../domain/model/views';
import { identities } from '../domain/testing/game-fixtures';
import { LocalStore } from '../infrastructure/local-store';
import { RealtimeStore } from '../infrastructure/realtime-store';
import { RoomRepository } from '../infrastructure/room-repository';
import { DEFAULT_SETUP, GameHost } from './game-host';

const CODE = 'TEST';
const PLAYERS = identities(3);
const HOST_ID = PLAYERS[0].id;

/** Everything from the command of a phone to what the phones see, without the network. */
describe('GameHost', () => {
  let rooms: RoomRepository;

  beforeEach(() => {
    localStorage.clear();
    usePhone();
  });

  function usePhone(): void {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [GameHost, { provide: RealtimeStore, useClass: LocalStore }],
    });
    rooms = TestBed.inject(RoomRepository);
  }

  async function startGame(): Promise<GameHost> {
    const host = TestBed.inject(GameHost);
    await host.open(CODE, HOST_ID);
    await host.start(DEFAULT_SETUP, PLAYERS);
    return host;
  }

  const view = () => firstValueFrom(rooms.watchView(CODE)) as Promise<PublicView>;
  const game = async () => (await view()) as GameView;
  const privateView = (id: string) =>
    firstValueFrom(rooms.watchPrivateView(CODE, id)) as Promise<PrivateView>;

  it('opens the lobby with medium difficulty', async () => {
    await TestBed.inject(GameHost).open(CODE, HOST_ID);
    const lobby = await view();
    expect(lobby.phase).toBe('lobby');
    expect(lobby.setup.difficulty).toBe('medium');
  });

  it('shows the settings that the host changes', async () => {
    const host = TestBed.inject(GameHost);
    await host.open(CODE, HOST_ID);
    await host.changeSetup({ ...DEFAULT_SETUP, difficulty: 'hard' });
    expect((await view()).setup.difficulty).toBe('hard');
  });

  it('starts with the points known only to each player', async () => {
    await startGame();
    expect(JSON.stringify((await game()).players)).not.toContain('points');
    for (const { id } of PLAYERS) {
      expect((await privateView(id)).points).toBeLessThanOrEqual(DEFAULT_SETUP.values.maxPoints);
    }
  });

  it('obeys the player whose turn it is and nobody else', async () => {
    await startGame();
    const { activeId, step } = await game();
    expect(step.kind).toBe('roll');
    const other = PLAYERS.find(({ id }) => id !== activeId)!.id;

    await rooms.send(CODE, other, { stepId: step.id, command: { type: 'roll' } });
    expect((await game()).step.id).toBe(step.id);

    await rooms.send(CODE, activeId, { stepId: step.id, command: { type: 'roll' } });
    const after = await game();
    expect(after.step.id).not.toBe(step.id);
    expect(after.lastMove?.playerId).toBe(activeId);
  });

  it('takes the game up again after the page was closed', async () => {
    await startGame();
    const before = await game();
    usePhone();
    await TestBed.inject(GameHost).open(CODE, HOST_ID);
    expect(await game()).toEqual(before);
  });

  it('makes the board as large as the players need, unless the host chose', async () => {
    const host = TestBed.inject(GameHost);
    await host.open(CODE, HOST_ID);
    await host.start(DEFAULT_SETUP, identities(6));
    expect((await game()).board).toHaveLength(56);
    await host.playAgain();
    await host.start({ ...DEFAULT_SETUP, boardSize: 40 }, identities(6));
    expect((await game()).board).toHaveLength(40);
  });

  it('plays again in the same room, with the same settings and nothing left behind', async () => {
    const host = TestBed.inject(GameHost);
    await host.open(CODE, HOST_ID);
    await host.start({ ...DEFAULT_SETUP, difficulty: 'hard' }, PLAYERS);
    await host.playAgain();
    const lobby = await view();
    expect(lobby.phase).toBe('lobby');
    expect(lobby.setup).toEqual({ ...DEFAULT_SETUP, difficulty: 'hard' });
    expect(await privateView('p2')).toBeNull();

    // Late taps from the last game must not play in the next one.
    for (const { id } of PLAYERS) {
      await rooms.send(CODE, id, { stepId: 1, command: { type: 'roll' } });
    }
    await host.start(DEFAULT_SETUP, PLAYERS);
    expect((await game()).lastMove).toBeNull();
  });

  it('remembers on this phone what was asked, so that the next game asks something else', async () => {
    const asked = () => JSON.parse(localStorage.getItem('calea-ingusta/asked-questions') ?? '[]');
    const saved = () => JSON.parse(localStorage.getItem(`calea-ingusta/host/${CODE}`)!);
    const host = await startGame();
    const game = {
      ...saved(),
      askedBeforeIds: ['old', 'again'],
      usedQuestionIds: ['again', 'new'],
    };
    localStorage.setItem(`calea-ingusta/host/${CODE}`, JSON.stringify(game));
    usePhone();
    const reopened = TestBed.inject(GameHost);
    await reopened.open(CODE, HOST_ID);
    expect(asked()).toEqual(['old', 'again', 'new']);

    await reopened.playAgain();
    await reopened.start(DEFAULT_SETUP, PLAYERS);
    expect(saved().askedBeforeIds).toEqual(['old', 'again', 'new']);
    host.finish();
  });

  it('keeps the time that was left while the game is paused', async () => {
    vi.useFakeTimers();
    try {
      const host = await startGame();
      for (const { id } of PLAYERS) rooms.markOnline(CODE, id);
      const { step } = await game();
      await vi.advanceTimersByTimeAsync((step.seconds - 10) * 1000);
      host.pause();
      await vi.advanceTimersByTimeAsync(600_000);
      expect(await game()).toMatchObject({ isPaused: true, step: { id: step.id } });
      host.resume();
      await vi.advanceTimersByTimeAsync(5_000);
      expect((await game()).step.id).toBe(step.id);
      await vi.advanceTimersByTimeAsync(15_000);
      expect((await game()).step.id).not.toBe(step.id);
    } finally {
      vi.useRealTimers();
    }
  });

  it('plays for the bots, and waits for the person', async () => {
    vi.useFakeTimers();
    try {
      const [person, ...others] = PLAYERS;
      const bots = others.map((bot) => ({ ...bot, isBot: true }));
      const host = TestBed.inject(GameHost);
      await host.open(CODE, HOST_ID);
      await host.start(DEFAULT_SETUP, [person, ...bots]);
      for (let second = 0; second < 600; second++) {
        const { activeId, step } = await game();
        if (activeId === person.id && step.kind === 'roll') break;
        await vi.advanceTimersByTimeAsync(1000);
      }
      const { activeId, step, players } = await game();
      expect(activeId).toBe(person.id);
      expect(players.every(({ online }, index) => online || players[index].id === person.id)).toBe(
        true,
      );
      await vi.advanceTimersByTimeAsync(20_000);
      expect((await game()).step.id).toBe(step.id);
    } finally {
      vi.useRealTimers();
    }
  });
});
