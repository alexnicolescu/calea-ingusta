import { coverageOf } from './coverage';

const pageOf = (book: number, chapter: number) =>
  `https://wol.jw.org/ro/wol/b/r34/lp-m/nwtsty/${book}/${chapter}#study=discover&v=${book}:${chapter}:1`;

describe('how much of the Bible is asked about', () => {
  it('counts a question once for each book and knows the chapters left out', () => {
    const books = coverageOf([
      [pageOf(8, 1), pageOf(8, 2)],
      [pageOf(8, 2), pageOf(66, 22)],
      ['https://wol.jw.org/ro/wol/d/r34/lp-m/2017086'],
    ]);
    expect(books).toHaveLength(66);
    expect(books[7]).toEqual({ name: 'Rut', chapters: 4, questions: 2, untouched: [3, 4] });
    expect(books.at(-1)).toMatchObject({ name: 'Revelația', questions: 1 });
  });
});
