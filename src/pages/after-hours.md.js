// Markdown copy of /after-hours/, so an AI assistant answering "can AI handle my calls and messages when I'm closed?"
// can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { afterHoursRows } from '../data/afterhours.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = afterHoursRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# After hours: what small businesses let AI handle while they are closed\n\n`;
  t += `- Web page: ${SITE}/after-hours/\n- ${rows.length} of ${useCases.length} use cases say what AI handles after hours, overnight, on weekends or 24/7 (calls, chats, tenant messages, bookings, emergencies). Newest first. Every line is quoted from the entry, which cites its public source.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- As reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: answering the phone (${SITE}/jobs/phone-answering/), what owners still approve (${SITE}/human-in-the-loop/) and costs and setup time (${SITE}/costs/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
