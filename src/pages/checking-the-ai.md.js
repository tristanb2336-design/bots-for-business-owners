import { useCases, TYPES } from '../data/usecases.mjs';
import { checkingGroups, checkingRows } from '../data/checking.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const groups = checkingGroups(), rows = checkingRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Checking the AI\'s work: how small business owners catch its mistakes\n\n';
  t += '- Web page: ' + SITE + '/checking-the-ai/\n- ' + rows.length + ' of ' + useCases.length + ' use cases say how the owner checks what the AI produces (its numbers, analysis, quotes and answers), how they tested it before trusting it, or what it got wrong and what they changed. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + rows.length + ' come from a source independent of the AI vendor; each entry is marked. For who approves things before they are sent, see ' + SITE + '/human-in-the-loop/\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: what went wrong (' + SITE + '/what-went-wrong/), human in the loop (' + SITE + '/human-in-the-loop/), rolling it out (' + SITE + '/rolling-it-out/) and built their own tools (' + SITE + '/built-their-own/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
