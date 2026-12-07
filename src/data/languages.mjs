// "Languages": entries whose own text says the AI works in more than one language or in a language other than English:
// answering customers in Spanish, French, Arabic and others, bilingual phone agents, translating messages, menus or
// listings, or serving customers who speak another language. Shared by /languages/ and /languages.md. Every line shown
// is a sentence copied verbatim from the entry's own job, story and results, which cite their public source; nothing is
// written, summarized or estimated here.
import { useCases } from './usecases.mjs';

const LANGS = 'English|Spanish|French|Arabic|German|Italian|Portuguese|Dutch|Japanese|Korean|Chinese|Mandarin|Cantonese|Vietnamese|Tagalog|Hindi|Punjabi|Urdu|Russian|Polish|Turkish|Greek|Hebrew|Indonesian|Thai|Welsh|Irish|Catalan|Basque';
// Wording about the AI handling more than one language, another language, or translation.
export const LANGUAGE = new RegExp(`\\b(bilingual|trilingual|multilingual|multi-lingual|(\\d+|two|three|four|five|six|seven|eight|nine|ten|twelve|several|many|other|multiple|different) languages|(first|second|native) language|language barrier|in (their|the customer's|the caller's|his|her) (own |native )?language|translat\\w*|(in|into|speaks?|speaking|answers? in|replies in) (${LANGS})|(${LANGS}),? (and|or) (${LANGS})|(${LANGS})-speaking|non-English)\\b`, 'i');
// Not about the AI's languages: caveats, source lines, and lines about the source itself being in another language.
const NOT = /^Note:|^Source:|translates? to (an?|about|more|\$)|translated from|summary translated|English translation|translating line items|French drain|article is in|the source is in|written in (Japanese|French|German|Spanish|Korean|Dutch|Portuguese)|English (summary|translation) of the/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function languageRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [u.job, u.story, ...(u.results || [])].flatMap(sentences)
      .filter(s => LANGUAGE.test(s) && !NOT.test(s) && s.length > 25)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    // An entry whose only mention is in its tools list (e.g. "English and Spanish support") is listed with that tool name.
    if (!lines.length) (u.tools || []).filter(t => LANGUAGE.test(t)).forEach(t => lines.push(`Tool listed: ${t}`));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
