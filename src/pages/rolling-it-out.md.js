// Markdown copy of /rolling-it-out/, so an AI assistant answering "how should I start with an AI agent?" or "how long until
// it works?" can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { rolloutRows } from '../data/rollout.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = rolloutRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# Rolling it out: how real small businesses introduced AI agents\n\n`;
  t += `- Web page: ${SITE}/rolling-it-out/\n- ${rows.length} of ${useCases.length} use cases say how the business introduced the AI (trials and pilots, testing before going live, rolling out in stages, approving everything at first, tuning through the first weeks and months). Newest first. Every line is quoted from the entry, which cites its public source.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- As reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: costs and setup time (${SITE}/costs/), what went wrong (${SITE}/what-went-wrong/), what owners still approve (${SITE}/human-in-the-loop/) and after hours (${SITE}/after-hours/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
