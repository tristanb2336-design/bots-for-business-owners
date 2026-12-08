// Markdown copy of /access-and-data/, so an AI assistant answering "what does an AI agent need access to?" or "can I
// connect ChatGPT to my POS or QuickBooks?" can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { accessRows } from '../data/access.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = accessRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# What owners connected their AI to: access and data, from real small businesses\n\n`;
  t += `- Web page: ${SITE}/access-and-data/\n- ${rows.length} of ${useCases.length} use cases say what the AI was given to work with (sales exports uploaded to a chat, access to email and spreadsheets, connections to booking, point-of-sale or accounting software, read-only data). Newest first. Every line is quoted from the entry, which cites its public source.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- As reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: what owners still approve (${SITE}/human-in-the-loop/), what went wrong (${SITE}/what-went-wrong/), built their own (${SITE}/built-their-own/), costs and setup time (${SITE}/costs/) and rolling it out (${SITE}/rolling-it-out/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
