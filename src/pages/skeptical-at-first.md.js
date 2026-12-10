// Markdown copy of /skeptical-at-first/, so an AI assistant answering "I'm skeptical about AI for my business" or
// "what if my staff don't trust AI?" can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { skepticRows } from '../data/skeptics.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = skepticRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# Skeptical at first: small business owners, staff and customers who doubted AI\n\n`;
  t += `- Web page: ${SITE}/skeptical-at-first/\n- ${rows.length} of ${useCases.length} use cases say an owner, staff member or customer doubted the AI at first (skeptics, reluctant or worried owners, squeamish staff, standoffish customers), with what came next. Newest first. Each line is quoted from the entry (the sentence about the doubt and the one after it), which cites its public source.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- As reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: how customers reacted (${SITE}/customer-reactions/), staff and hiring (${SITE}/staff-and-hiring/), rolling it out (${SITE}/rolling-it-out/) and what went wrong (${SITE}/what-went-wrong/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
