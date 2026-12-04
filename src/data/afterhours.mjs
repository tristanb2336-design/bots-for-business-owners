// "After hours": entries whose own text says what the AI handles while the business is closed or nobody is free
// (after hours, overnight, nights and weekends, 24/7, outside business hours, while the office is shut). Shared by
// /after-hours/ and /after-hours.md. Every line shown is a sentence copied verbatim from the entry's own job, story and
// results, which cite their public source; nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

// Wording about the hours the business is closed or unstaffed.
export const AFTER = /\bafter[- ]hours\b|\bovernight\b|\bnights? and weekends?\b|\bevenings? and weekends?\b|\b24\/7\b|\b24 hours a day\b|\baround the clock\b|\boutside (of )?(normal |regular |weekday |office |business |opening )?(business |office )?hours\b|\boutside 9 to 5\b|\bbefore 9 ?am or after 5 ?pm\b|\bwhile (the|their|his|her|our) (office|shop|store|restaurant|business) (is|was) (closed|shut)\b|\bwhen (the|their|his|her) (office|shop|store|restaurant|business) is (closed|shut)\b|\bat (\d{1,2}(:\d\d)?\s?(am|pm|a\.m\.|p\.m\.)) (at night|on a Sunday)\b|\bin the middle of the night\b|\bat (2|3|4) ?(am|a\.m\.)\b|\bwhile (he|she|they|the owner) (sleeps?|slept|was asleep)\b|\bon (weekends|public holidays)\b/i;
// Not about AI covering closed hours: opening times, caveats and source lines.
const NOT = /^Note:|^Source:|throw ideas around|little assistant|\bopen (24\/7|around the clock)\b.*\b(gym|store)\b/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function afterHoursRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [u.job, u.story, ...(u.results || [])].flatMap(sentences)
      .filter(s => AFTER.test(s) && !NOT.test(s) && s.length > 25)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
