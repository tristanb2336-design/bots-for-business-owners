// "Skeptical at first": entries whose own text says an owner, partner or employee doubted AI, was wary of it or held
// back, and what (if anything) changed their mind. Shared by /skeptical-at-first/ and /skeptical-at-first.md.
// Every line shown (the sentence that says so, plus the next sentence in the same field) is a sentence copied verbatim from the entry's own job, story and results, which cite their public
// source; nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

// Wording about doubt, wariness or reluctance toward AI (or toward the vendor), and about being won over.
export const DOUBT = /\b(scepti|skepti|cynic|squeamish|snake oil|doubt|wary\b|hesitan|reluctan|standoffish|scared of AI|not a tech (guy|person)|on the fence|not sold|not (really |totally |fully )?convinced|(isn|wasn)['’]t convinced|reservations about|not (really )?on board|burned (numerous times|before|by)|didn['’]t trust|don['’]t trust|distrust|nervous|worried (that |for months that |about )?(AI|it|the AI|the follow|older|the bot|they|the tech|customers would find)|afraid|tougher sell|hard sell|change[ds]? (his|her|their) mind|won (him|her|them) over|came around|too good to be true|going too fast)/i;
// Not about doubt toward AI: caveats, source lines, and lines about the site or the article itself.
const NOT = /^Note:|^Source:|this site|the article|the post (does|gives)|the report does/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function skepticRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    // Each matching sentence plus the one right after it in the same field (often what changed their mind).
    const lines = [u.job, u.story, ...(u.results || [])].flatMap(f => {
      const ss = sentences(f), out = [];
      ss.forEach((x, i) => { if (DOUBT.test(x) && !NOT.test(x) && x.length > 20) { out.push(x); if (ss[i + 1] && !NOT.test(ss[i + 1])) out.push(ss[i + 1]); } });
      return out;
    }).filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
