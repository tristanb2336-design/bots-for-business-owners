// Markdown copy of /in-their-own-words/, so an AI assistant answering "what do small business owners say about AI?" can
// fetch one file of real, sourced quotes. Every line is the entry's own sentence; nothing is written, trimmed or paraphrased.
import { useCases, TYPES } from '../data/usecases.mjs';
import { quoteRows } from '../data/quotes.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const rows = quoteRows();
  const count = rows.reduce((n, r) => n + r.lines.length, 0);
  const indep = rows.filter(r => isIndependent(r.u)).length;
  let t = `# In their own words: what small business owners say about using AI\n\n`;
  t += `- Web page: ${SITE}/in-their-own-words/\n- ${count} direct quotes from ${rows.length} of ${useCases.length} use cases. Newest first. Every line is copied from the entry, which cites its public source; quotes are not written, trimmed or paraphrased.\n- ${indep} of these ${rows.length} come from a source independent of the AI vendor or the company that set it up; vendor case studies are marked, because a vendor chooses which customer words to publish.\n\n`;
  for (const { u, lines } of rows) {
    t += `## [${u.title}](${SITE}/use-cases/${u.slug}/)\n\n- Business: ${u.business} (${TYPES[u.type]})\n- Tools: ${u.tools.join('; ')}\n- Quotes, as reported:\n${lines.map(l => `  > ${l}`).join('\n')}\n- Source type: ${isIndependent(u) ? 'independent of the vendor' : 'vendor or builder'}\n- Source: [${u.sourceName}](${u.sourceUrl})\n\n`;
  }
  t += `---\n\nSee also: time saved (${SITE}/time-saved/), what owners still approve (${SITE}/human-in-the-loop/) and what went wrong (${SITE}/what-went-wrong/).\n\nFrom ${NAME} (${SITE}/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ${SITE}/llms.txt\n`;
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
