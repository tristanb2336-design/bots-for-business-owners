// "Rolling it out": entries whose own text says how the business introduced the AI: a trial or pilot, testing before
// going live, rolling out in stages, starting small or with one job, running it alongside staff, tuning it in the first
// weeks or months, and how long it took to settle. Shared by /rolling-it-out/ and /rolling-it-out.md. Every line shown is
// a sentence copied verbatim from the entry's own job, story and results, which cite their public source; nothing is
// written, summarized or estimated here.
import { useCases } from './usecases.mjs';

// Wording about how the AI was introduced, tested and tuned.
export const ROLLOUT = /\b(trial(l?ed|l?ing)?|pilot(ed|ing)?|test(ed|ing)? (it|the|before|on|with)|tested|testing|went live|go(ing)? live|live since|rolled (it )?out|roll(ing)? (it )?out|rollout|in (three|two|four) stages|in stages|phased|started (small|with|by)|start(ed)? small|began (with|by)|first (few )?(weeks?|months?)|early (weeks|months|days)|tun(e|ed|ing) (it|the)|fine-tun\w*|earned autonomy|earn(ed|s)? the right|approve(d)? everything|side by side|alongside (the |his |her |their )?(staff|team)|compare(d)? (its|it|the AI's) (answers?|numbers?|work)|got used to)\b/i;
// Not about introducing the AI: caveats, source lines, testing the food or the product, unrelated launches.
const NOT = /^Note:|^Source:|taste[- ]test|test kitchen|recipe test|tested (the )?(recipes?|flavou?rs?|products?|dishes)|blood test|soil test|test(ed)? positive|pilot (light|program for students)|went live on (Kickstarter|Etsy)|first (few )?months? (of|in) business|finding a developer|in its first (year|months?) of trading/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function rolloutRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [u.job, u.story, ...(u.results || [])].flatMap(sentences)
      .filter(s => ROLLOUT.test(s) && !NOT.test(s) && s.length > 25)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
