// "Built their own tools": entries where the owner or staff used AI to build their own app, software, dashboard,
// database or website instead of buying one (often called vibe coding or no-code building). Shared by /built-their-own/
// and /built-their-own.md. Every line shown is a sentence copied verbatim from the entry's own job, story and results,
// which cite their public source; nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

// A sentence about building software with AI: a build verb near a software noun, or a coding tool named.
const BUILD = /\b(built|builds|build|building|created|creates|coded|codes|wrote the code|made)\b[^.!?]{0,60}\b(apps?|application|software|tools?|dashboards?|CRM|database|website|web app|script|tracker|calculator|portal|plug-?in|add-?ons?)\b|\bClaude Code\b|\bCodex\b|\bLovable\b|\bReplit\b|\bCursor\b|\bvibe[- ]cod|without (writing )?(any )?code|no coding|no-code|without (a )?(developer|programmer)/i;
// Not about building with AI: the vendor built it, a builder or agency set it up, or it is a source/caveat line.
const NOT = /^Note:|^Source:|built into|built for (salons|restaurants|contractors|small businesses)|\b(IT|technology|Microsoft|implementation) partner\b|a developer, LGP|installed on|vendor (built|set up)|agency built|\bthe vendor\b|was built by|built by (a|an|the) (agency|vendor|partner|developer|consultant)|built-in|custom-built by|website builder/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function builderRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [u.job, u.story, ...(u.results || [])].flatMap(sentences)
      .filter(s => BUILD.test(s) && !NOT.test(s) && s.length > 25)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
