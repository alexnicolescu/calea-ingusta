/** The books of the Bible in their order, each with how many chapters it has. */
const BOOKS: [name: string, chapters: number][] = [
  ['Geneza', 50],
  ['Exodul', 40],
  ['Leviticul', 27],
  ['Numerele', 36],
  ['Deuteronomul', 34],
  ['Iosua', 24],
  ['Judecătorii', 21],
  ['Rut', 4],
  ['1 Samuel', 31],
  ['2 Samuel', 24],
  ['1 Regi', 22],
  ['2 Regi', 25],
  ['1 Cronici', 29],
  ['2 Cronici', 36],
  ['Ezra', 10],
  ['Neemia', 13],
  ['Estera', 10],
  ['Iov', 42],
  ['Psalmii', 150],
  ['Proverbele', 31],
  ['Eclesiastul', 12],
  ['Cântarea Cântărilor', 8],
  ['Isaia', 66],
  ['Ieremia', 52],
  ['Plângerile', 5],
  ['Ezechiel', 48],
  ['Daniel', 12],
  ['Osea', 14],
  ['Ioel', 3],
  ['Amos', 9],
  ['Obadia', 1],
  ['Iona', 4],
  ['Mica', 7],
  ['Naum', 3],
  ['Habacuc', 3],
  ['Țefania', 3],
  ['Hagai', 2],
  ['Zaharia', 14],
  ['Maleahi', 4],
  ['Matei', 28],
  ['Marcu', 16],
  ['Luca', 24],
  ['Ioan', 21],
  ['Faptele', 28],
  ['Romani', 16],
  ['1 Corinteni', 16],
  ['2 Corinteni', 13],
  ['Galateni', 6],
  ['Efeseni', 6],
  ['Filipeni', 4],
  ['Coloseni', 4],
  ['1 Tesaloniceni', 5],
  ['2 Tesaloniceni', 3],
  ['1 Timotei', 6],
  ['2 Timotei', 4],
  ['Tit', 3],
  ['Filimon', 1],
  ['Evrei', 13],
  ['Iacov', 5],
  ['1 Petru', 5],
  ['2 Petru', 3],
  ['1 Ioan', 5],
  ['2 Ioan', 1],
  ['3 Ioan', 1],
  ['Iuda', 1],
  ['Revelația', 22],
];
const STUDY_BIBLE_PAGE = /\/nwtsty\/(\d+)\/(\d+)/;

export interface BookCoverage {
  name: string;
  chapters: number;
  /** How many questions have a verse of this book among their sources. */
  questions: number;
  /** The chapters no question comes from. */
  untouched: number[];
}

/** @param urls the sources of each question */
export function coverageOf(urls: string[][]): BookCoverage[] {
  const pages = urls.map((ofQuestion) => ofQuestion.flatMap(pageOf));
  return BOOKS.map(([name, chapters], index) => {
    const touched = pages
      .map((ofQuestion) => ofQuestion.filter(({ book }) => book === index + 1))
      .filter((ofBook) => ofBook.length > 0);
    const known = new Set(touched.flat().map(({ chapter }) => chapter));
    const all = Array.from({ length: chapters }, (_, before) => before + 1);
    return {
      name,
      chapters,
      questions: touched.length,
      untouched: all.filter((chapter) => !known.has(chapter)),
    };
  });
}

function pageOf(url: string): { book: number; chapter: number }[] {
  const page = STUDY_BIBLE_PAGE.exec(url);
  return page ? [{ book: Number(page[1]), chapter: Number(page[2]) }] : [];
}
