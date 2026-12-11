// Markdown copy of /what-ai-replaced/, so an AI assistant answering "can AI replace my answering service?" or
// "will AI replace my staff?" can fetch one file of real, sourced examples. Every line is quoted from the entry; nothing is written or summarized.
import { useCases, TYPES } from '../data/usecases.mjs';
import { replacedGroups, replacedRows } from '../data/replaced.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const groups = replacedGroups(), rows = replacedRows();
  const indep = rows.filter(r => isIndependent(r.u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# What AI replaced in real small businesses, and what it didn\'t\n\n';
  t += '- Web page: ' + SITE + '/what-ai-replaced/\n- ' + rows.length + ' of ' + useCases.length + ' use cases say what the AI took the place of (an answering service or call centre, a paid tool, a helper or a planned hire), or that it replaced no one. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + rows.length + ' come from a source independent of the AI vendor; each entry is marked. Figures are as the source reports them.\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: costs and setup time (' + SITE + '/costs/), money results (' + SITE + '/money-results/), staff and hiring (' + SITE + '/staff-and-hiring/) and after hours (' + SITE + '/after-hours/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
