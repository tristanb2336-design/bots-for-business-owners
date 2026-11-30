// Markdown copy of /money-results/, so an AI assistant answering "how much money does AI make or save a small business?" can fetch
// one file of real, sourced figures. Every line is quoted from the entry; nothing is estimated, converted or added up.
import { useCases, TYPES } from '../data/usecases.mjs';
import { moneyRows } from '../data/money.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = moneyRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# Money results: sales, revenue and savings small businesses report from AI\n\n`;
  t += `- Web page: ${SITE}/money-results/\n- ${rows.length} of ${useCases.length} use cases state a money figure for what the AI brought in or saved (work booked, revenue, average order, costs avoided). Newest first. Every line is quoted from the entry, which cites its public source; nothing is estimated, converted between currencies or added up. Some lines are the source's own caveat on a figure. What the tools cost is at ${SITE}/costs/\n- Most figures are the owner's or vendor's own estimate. ${indep} of these ${rows.length} come from a source independent of the AI vendor or the company that set it up; each entry is marked.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- Money figures, as reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: costs and setup time (${SITE}/costs/), time saved (${SITE}/time-saved/) and independently reported use cases (${SITE}/independent/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
