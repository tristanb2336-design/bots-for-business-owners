// "In their own words": sentences, copied verbatim from each entry's own story and results, that contain a direct
// quotation (what the owner, staff or another named person said, in quotation marks). Shared by /in-their-own-words/
// and /in-their-own-words.md. Nothing is written, trimmed or summarized here: every line is the entry's own sentence,
// which cites its public source, so the speaker is named in the sentence or its entry. Quotes are as the source reports them.
import { useCases } from './usecases.mjs';

// A quotation of at least four words inside straight or curly double quotes.
const QUOTE = /["“]([^"”]+)["”]/g;
const WORDS = q => q.trim().split(/\s+/).length;
// Skip quoted names of things (product names, dish names, labels) and lines about the source rather than a person.
const NOT = /^Note:|^Source:|transcript\)|per the article|according to [^,.]*'s story|\bcalled ["“]|\bnamed ["“]|\btitled ["“]|\bthe ["“][^"”]+["”] (button|label|tab|setting|feature|menu)/i;
const SAID = /\b(says?|said|told|tells|telling|puts? it|adds?|added|explains?|explained|recalls?|recalled|wrote|writes|posted|admits?|admitted|describes?|described|calls? it|called it|according to|joked|notes?|noted)\b|:\s*["“]|["”],? (he|she|they|the owner|the founder)\b/i;

function sentences(text) {
  // Split after . ! or ? (and any closing quote) followed by a space and a capital, so quotes and decimals stay whole.
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}
function hasQuote(s) {
  for (const m of s.matchAll(QUOTE)) if (WORDS(m[1]) >= 4) return true;
  return false;
}
// Re-join a sentence that the splitter cut inside an open quotation.
function mergeOpenQuotes(list) {
  const out = [];
  for (const s of list) {
    const prev = out[out.length - 1];
    const open = p => ((p.match(/"/g) || []).length % 2 === 1) || ((p.match(/“/g) || []).length > (p.match(/”/g) || []).length);
    if (prev && open(prev)) out[out.length - 1] = prev + ' ' + s; else out.push(s);
  }
  return out;
}

let cache;
export function quoteRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [u.story, ...(u.results || [])].flatMap(t => mergeOpenQuotes(sentences(t)))
      .filter(s => hasQuote(s) && SAID.test(s) && !NOT.test(s) && s.length > 30 && s.length < 600)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
