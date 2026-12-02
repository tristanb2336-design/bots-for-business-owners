// Markdown copy of /solo-owners/, so an AI assistant answering "how can a one-person business use AI agents?"
// can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { soloRows } from '../data/solo.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = soloRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# Solo owners: how one-person businesses use AI agents\n\n`;
  t += `- Web page: ${SITE}/solo-owners/\n- ${rows.length} of ${useCases.length} use cases are businesses run by one person (the entry itself says one-person, one-woman, one-man or solo; nothing is guessed from team size). Newest first. Every line is quoted from the entry, which cites its public source: first what the AI does, then any line saying the owner works alone.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- As reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: costs and setup time (${SITE}/costs/), what owners still approve (${SITE}/human-in-the-loop/) and time saved (${SITE}/time-saved/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
