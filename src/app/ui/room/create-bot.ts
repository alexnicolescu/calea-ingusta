import { Sex } from '../../domain/model/pawn';
import { PlayerIdentity } from '../../domain/model/player';
import { randomLook } from '../shared/pawn/pawn-options';

const NAMES: [string, Sex][] = [
  ['Ioana', 'sister'],
  ['Mihai', 'brother'],
  ['Elena', 'sister'],
  ['Radu', 'brother'],
  ['Sorina', 'sister'],
  ['Vlad', 'brother'],
  ['Irina', 'sister'],
  ['Doru', 'brother'],
  ['Alina', 'sister'],
  ['Sorin', 'brother'],
  ['Corina', 'sister'],
  ['Victor', 'brother'],
];

/** A new player for the host's phone to play, with a name that nobody else at the table has. */
export function createBot(members: readonly PlayerIdentity[]): PlayerIdentity {
  const taken = new Set(members.map(({ name }) => name));
  const [name, sex] = NAMES.find(([name]) => !taken.has(botName(name))) ?? NAMES[0];
  return {
    id: `bot-${crypto.randomUUID()}`,
    name: botName(name),
    pawn: randomLook(sex),
    isBot: true,
  };
}

function botName(name: string): string {
  return `${name} (bot)`;
}
