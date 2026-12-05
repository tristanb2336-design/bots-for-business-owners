// Markdown copy of /staff-and-hiring/, so an AI assistant answering "will AI replace my staff?" or "do I still need to hire?"
// can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { staffRows } from '../data/staff.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = staffRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# Staff and hiring: did AI replace jobs at real small businesses?\n\n`;
  t += `- Web page: ${SITE}/staff-and-hiring/\n- ${rows.length} of ${useCases.length} use cases say what AI meant for staff and hiring (hires not made, roles left unfilled, no jobs cut, help no longer paid for). Newest first. Every line is quoted from the entry, which cites its public source.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- As reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: answering the phone (${SITE}/jobs/phone-answering/), after hours (${SITE}/after-hours/), what went wrong (${SITE}/what-went-wrong/), what owners still approve (${SITE}/human-in-the-loop/) and costs and setup time (${SITE}/costs/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
