import { DEFAULT_PAWN, PawnLook } from '../../domain/model/pawn';
import { pawnFromText, pawnToText } from './pawn-file';
import { randomLook } from '../shared/pawn/pawn-options';

describe('A pawn file', () => {
  it('brings back the same pawn', () => {
    for (const sex of ['brother', 'sister'] as const) {
      for (let i = 0; i < 50; i++) {
        const look = randomLook(sex);
        expect(pawnFromText(pawnToText(look))).toEqual(look);
      }
    }
  });

  it('brings back a pawn from before there were faces to choose', () => {
    const { face, eyeColor, neckwear, hairPiece, ...old } = DEFAULT_PAWN;
    expect(pawnFromText(pawnToText(old as PawnLook))).toEqual({
      ...old,
      face,
      eyeColor,
      neckwear,
      hairPiece,
    });
  });

  it.each([
    ['is not JSON', 'poza.jpg'],
    ['is something else', '{"name":"Ana"}'],
    ['is empty', 'null'],
    ['has a colour that does not exist', pawnToText({ ...DEFAULT_PAWN, skin: 99 })],
    ['has clothes that do not fit', pawnToText({ ...DEFAULT_PAWN, outfit: 'dress' })],
  ])('is refused when it %s', (_, text) => {
    expect(pawnFromText(text)).toBeNull();
  });
});
