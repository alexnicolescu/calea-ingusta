import { completeLook, PawnLook } from '../../domain/model/pawn';
import { isValidLook } from '../shared/pawn/pawn-options';

const FORMAT = 'calea-ingusta/pion';
const FILE_NAME = 'pionul-meu.json';

/** Lets the player keep the look of the pawn in a file, for another phone or browser. */
export function downloadPawn(look: PawnLook): void {
  const url = URL.createObjectURL(new Blob([pawnToText(look)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = FILE_NAME;
  link.click();
  // Some phones start reading the file only after the click has ended.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export function pawnToText(look: PawnLook): string {
  return JSON.stringify({ format: FORMAT, pawn: look }, null, 2);
}

/** @returns null when the text is not a pawn of this game */
export function pawnFromText(text: string): PawnLook | null {
  try {
    const content = JSON.parse(text);
    if (content?.format !== FORMAT || !content.pawn) return null;
    const look = completeLook(content.pawn);
    return isValidLook(look) ? look : null;
  } catch {
    return null;
  }
}
