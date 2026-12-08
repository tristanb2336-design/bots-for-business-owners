// "Access and data": entries whose own text says what the AI was given to work with: which accounts, inboxes,
// spreadsheets, point-of-sale or booking systems it was connected to, what files or exports were uploaded, and
// what it was given read-only or no access to. Shared by /access-and-data/ and /access-and-data.md. Every line shown
// is a sentence copied verbatim from the entry's own job, story and results, which cite their public source; nothing
// is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

// Wording about connecting the AI to a system, giving it access, or feeding it the business's own data.
export const ACCESS = /\b(access to|(gave|give|giving|given) (it|him|her|them|the (AI|agent|assistant|bot)) (access|read-only|permission)|read-only|connected (it |them )?to|connects? (it )?(to|with)|connector|integrat(es|ed|ion) (with|into)|plugged (it )?into|plugs (it |the [a-z' ]+)?into|hooked (it )?(up )?(in)?to|linked (it )?to|syncs? (with|to)|pulls? (data |numbers |information )?from|exported|exports? (from|of)|uploaded|uploads|pasted (in|into)|(his|her|their|its|the business's|the shop's|the restaurant's) own (data|files|documents|price list|menu|records|spreadsheet)|never (has|gets|had) access|no access|own computer|own database)\b/i;
// Not about what the AI was given: caveats, source lines, and lines about the site or the article itself.
const NOT = /^Note:|^Source:|this site|the article|the post (does|gives)|paywall|access to the back/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function accessRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [u.job, u.story, ...(u.results || [])].flatMap(sentences)
      .filter(s => ACCESS.test(s) && !NOT.test(s) && s.length > 25)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
