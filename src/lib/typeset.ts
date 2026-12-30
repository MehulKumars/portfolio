// The small things a typesetter does by hand, done while the page is built. All of them put a space that may not break
// between words that belong together, so they hold in every browser and at every width:
// - a number stays with what it counts: 54 projects, 2.5 seconds, Tailwind 4
// - "a" and "I" don't hang at the end of a line, and neither does a small word that opens a clause: "…, if the idea is right"
// - the last line is never one short word
const keep = '\u00a0';
const tail = 11; // letters the last line has at least

export function typeset(text: string): string {
  const words = text
    .replace(/(\d%?) (?=\p{L})/gu, `$1${keep}`)
    .replace(/(\p{L}) (?=\d{1,2}(?:[.,]|$))/gu, `$1${keep}`)
    .replace(/(^|[\s(])(an?|I) /gi, `$1$2${keep}`)
    .replace(/([,.:] \p{L}{1,3}) /gu, `$1${keep}`)
    .split(' ');
  // a link written as [two words](address) counts by its words, not by its address
  const length = () => words[words.length - 1].replace(/\]\([^)]*\)/g, '').length;
  while (words.length > 2 && length() < tail) words.splice(-2, 2, words.slice(-2).join(keep));
  return words.join(' ');
}
