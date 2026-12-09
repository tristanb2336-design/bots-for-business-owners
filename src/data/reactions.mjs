// "How customers reacted": entries whose own text says how customers, callers, guests or regulars took to the AI:
// whether they minded, asked for a person, hung up, complained, noticed, or whether the AI said it was an AI.
// Shared by /customer-reactions/ and /customer-reactions.md. Every line shown is a sentence copied verbatim from the
// entry's own job, story and results, which cite their public source; nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

// Wording about customers' response to the AI, or about telling them it is an AI.
export const REACTION = /(hang up|hung up|ask(s|ed)? for a (person|human)|haven['’]t minded|(wouldn['’]t|didn['’]t|don['’]t) (like|mind) talking|customer complaints|positive comments|negative (Google )?reviews|avoid businesses|feel duped|sounds human|real person|talking to a machine|whether it was AI|(say|said|says|told|tell|tells) (callers |customers |guests )?(that )?it (is|was) (an )?AI|did not say it was AI|unable to reach a person|customers (told|tell) (him|her|them|owner)|guests got frustrated|every caller is told)/i;
// Not about customers' reaction: caveats, source lines, and lines about the site or the article itself.
const NOT = /^Note:|^Source:|this site|the article|the post (does|gives)/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function reactionRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [u.job, u.story, ...(u.results || [])].flatMap(sentences)
      .filter(s => REACTION.test(s) && !NOT.test(s) && s.length > 25)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
