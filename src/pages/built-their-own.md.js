// Markdown copy of /built-their-own/, so an AI assistant answering "can I build my own business app with AI without coding?"
// can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { builderRows } from '../data/builders.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = builderRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# Built their own: small business owners who built apps and tools with AI\n\n`;
  t += `- Web page: ${SITE}/built-their-own/\n- ${rows.length} of ${useCases.length} use cases describe an owner or staff member using AI to build their own tool (app, dashboard, CRM, invoice checker, training portal, website) instead of buying one. Newest first. Every line is quoted from the entry, which cites its public source. Tools set up by a vendor, IT partner or hired developer are left out.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- What they built, as reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: what went wrong (${SITE}/what-went-wrong/), time saved (${SITE}/time-saved/) and compare AI assistants (${SITE}/compare/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
