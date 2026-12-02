// "Solo owners": entries where the business is run by one person (a one-person, one-woman or one-man business, a solo
// owner or contractor). Shared by /solo-owners/ and /solo-owners.md. An entry is listed only when its own title, business
// line, job, story or results say so in words; nothing is inferred from team size or guessed. Lines shown are copied
// verbatim from the entry's job, story and results, which cite their public source.
import { useCases } from './usecases.mjs';

// Wording that says one person runs the business.
export const SOLO = /\b(one-(wo)?man|one-person|one person business|solo|single-handed|sole (owner|trader|proprietor|employee)|only employee|runs? (it|the (business|shop|bakery|company)) (alone|by (him|her)self|on (his|her) own)|by (him|her)self|no (staff|employees))\b/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function soloRows() {
  if (cache) return cache;
  cache = useCases.filter(u => SOLO.test([u.title, u.business, u.job, u.story, ...(u.results || [])].join(' ')))
    .map(u => {
      const said = [u.story, ...(u.results || [])].flatMap(sentences).filter(s => SOLO.test(s) && !/^Note:/.test(s));
      const lines = [...new Set([sentences(u.job)[0], ...said].filter(Boolean))];
      return { u, lines };
    })
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
