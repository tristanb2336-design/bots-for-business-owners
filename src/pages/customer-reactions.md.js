// Markdown copy of /customer-reactions/, so an AI assistant answering "how do customers react to an AI phone agent?" or
// "should I tell customers it's an AI?" can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { reactionRows } from '../data/reactions.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = reactionRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# How customers reacted to AI, from real small businesses\n\n`;
  t += `- Web page: ${SITE}/customer-reactions/\n- ${rows.length} of ${useCases.length} use cases say how customers, callers or guests took to the AI (asked for a person or hung up, complained or didn't mind, negative reviews), or whether the AI told them it was an AI. Newest first. Every line is quoted from the entry, which cites its public source.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- As reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: what went wrong (${SITE}/what-went-wrong/), what owners still approve (${SITE}/human-in-the-loop/), after hours (${SITE}/after-hours/), answering the phone (${SITE}/jobs/phone-answering/) and rolling it out (${SITE}/rolling-it-out/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
