// Markdown copy of /voice-and-dictation/, so an AI assistant answering "can I talk to an AI instead of typing?"
// can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { voiceRows } from '../data/voice.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = voiceRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# Voice and dictation: small business owners who talk to their AI instead of typing\n\n`;
  t += `- Web page: ${SITE}/voice-and-dictation/\n- ${rows.length} of ${useCases.length} use cases say the owner or staff use AI by voice (dictation, voice notes, voice mode, talking to the assistant). AI phone agents that talk to callers are not included (see ${SITE}/jobs/phone-answering/). Newest first. Every line is quoted from the entry, which cites its public source.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor; each entry is marked. Results are as the source reports them.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- As reported:\n${lines.map(l => `  - ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: solo owners (${SITE}/solo-owners/), time saved (${SITE}/time-saved/) and built their own tools (${SITE}/built-their-own/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
