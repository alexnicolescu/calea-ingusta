/** Without vowels, so no words, and without letters that look alike. */
const LETTERS = 'BCDFGHJKLMNPRSTVXZ';
const CODE_LENGTH = 4;

/** Opens the room straight away, from a link or a QR code. */
export function roomUrl(code: string): string {
  return `${location.origin}/camera/${code}`;
}

export function createRoomCode(): string {
  const numbers = crypto.getRandomValues(new Uint32Array(CODE_LENGTH));
  return Array.from(numbers, (number) => LETTERS[number % LETTERS.length]).join('');
}

export function normalizeRoomCode(text: string): string {
  return text
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, CODE_LENGTH);
}

export function isRoomCode(text: string): boolean {
  return text.length === CODE_LENGTH && [...text].every((letter) => LETTERS.includes(letter));
}
