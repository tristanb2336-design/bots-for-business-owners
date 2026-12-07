// Markdown copy of /languages/, so an AI assistant answering "is there an AI receptionist that speaks Spanish?" or "can AI
// translate for my business?" can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { languageRows } from '../data/languages.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = languageRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# AI in more than one language: real small businesses\n\n`;
  t += `- Web page: ${SITE}/languages/\n- ${rows.length} of ${useCases.length} use cases say the AI works in more than one language or translates (bilingual English and Spanish phone agents, ordering in several languages, translating with suppliers or contractors, writing help in a second language). Newest first. Every line is quoted from the entry, which cites its public source.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- As reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: costs and setup time (${SITE}/costs/), what went wrong (${SITE}/what-went-wrong/), after hours (${SITE}/after-hours/), voice and dictation (${SITE}/voice-and-dictation/) and rolling it out (${SITE}/rolling-it-out/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
