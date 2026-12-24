import { TestBed } from '@angular/core/testing';
import { DEFAULT_SETUP } from '../../application/game-host';
import { MAX_PLAYERS } from '../../domain/content/game-lengths';
import { PlayerIdentity } from '../../domain/model/player';
import { identities } from '../../domain/testing/game-fixtures';
import { createBot } from './create-bot';
import { Lobby } from './lobby';

describe('Lobby', () => {
  function create(members: PlayerIdentity[], isHost = true) {
    const fixture = TestBed.createComponent(Lobby);
    fixture.componentRef.setInput('code', 'TEST');
    fixture.componentRef.setInput('members', members);
    fixture.componentRef.setInput('setup', DEFAULT_SETUP);
    fixture.componentRef.setInput('isHost', isHost);
    fixture.componentRef.setInput('myId', 'p1');
    fixture.detectChanges();
    const buttons = [...fixture.nativeElement.querySelectorAll('button')] as HTMLButtonElement[];
    const button = (name: string) => buttons.find(({ textContent }) => textContent.includes(name));
    return { lobby: fixture.componentInstance, button };
  }

  it('lets the host add a bot, and take it away', () => {
    const bot = createBot([]);
    const { lobby, button } = create([...identities(1), bot]);
    const added: PlayerIdentity[] = [];
    const removed: string[] = [];
    lobby.botAdded.subscribe((bot) => added.push(bot));
    lobby.memberRemoved.subscribe((id) => removed.push(id));
    button('Adaug un bot')!.click();
    button('Scot')!.click();
    expect(added).toHaveLength(1);
    expect(added[0]).toMatchObject({ isBot: true });
    expect(added[0].name).not.toBe(bot.name);
    expect(removed).toEqual([bot.id]);
  });

  it('lets the host take out a person who left, but not themselves', () => {
    const { lobby, button } = create(identities(2));
    const removed: string[] = [];
    lobby.memberRemoved.subscribe((id) => removed.push(id));
    button('Scot')!.click();
    expect(removed).toEqual(['p2']);
    expect(create(identities(1)).button('Scot')).toBeUndefined();
  });

  it('can start with one person and one bot', () => {
    expect(create([...identities(1), createBot([])]).button('Începem!')!.disabled).toBe(false);
  });

  it('has no place for bots at a full table, and only the host decides about them', () => {
    expect(create(identities(MAX_PLAYERS)).button('Adaug un bot')).toBeUndefined();
    const guest = create([...identities(1), createBot([])], false);
    expect(guest.button('Adaug un bot')).toBeUndefined();
    expect(guest.button('Scot')).toBeUndefined();
  });

  it('gives every bot of a full table its own name', () => {
    const members = identities(1);
    while (members.length < MAX_PLAYERS) members.push(createBot(members));
    expect(new Set(members.map(({ name }) => name)).size).toBe(MAX_PLAYERS);
  });
});
