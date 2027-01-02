import { Source } from '../../../model/question';

const SITE = /^https:\/\/(www|wol)\.jw\.org\//;
const ROMANIAN = /^https:\/\/(www\.jw\.org\/ro\/|wol\.jw\.org\/ro\/wol\/)/;
const IN_ENGLISH = ', în engleză';
const BIBLE_PAGE = '/wol/b/';
const STUDY_EDITION = '/ro/wol/b/r34/lp-m/nwtsty/';
/** The letters with a cedilla, which are not Romanian. */
const CEDILLA = /[şţŞŢ]/;

/** @returns what is wrong with a source, in words, or null when it follows all the rules */
export function faultOf({ label, url }: Source): string | null {
  if (!SITE.test(url)) return 'sursa nu este pe jw.org';
  if (url.includes(BIBLE_PAGE) && !url.includes(STUDY_EDITION)) {
    return 'versetul nu este din ediția de studiu';
  }
  if (!ROMANIAN.test(url) && !label.endsWith(IN_ENGLISH)) {
    return `pagina nu este în română, dar eticheta nu se termină cu „${IN_ENGLISH}”`;
  }
  if (CEDILLA.test(label)) return 'eticheta are ş/ţ cu sedilă';
  const opened = /v=\d+:(\d+):(\d+)/.exec(url);
  if (opened && !namesVerse(label, opened[1], opened[2])) {
    return 'eticheta spune alt verset decât linkul';
  }
  return null;
}

/** Books with a single chapter are quoted without it. */
function namesVerse(label: string, chapter: string, verse: string): boolean {
  const named = /(\d+):(\d+)/.exec(label);
  if (named) return named[1] === chapter && named[2] === verse;
  return chapter === '1' && /\s(\d+)/.exec(label.replace(/^\d /, ''))?.[1] === verse;
}
