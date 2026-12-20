import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { estimateGroups, estimateBusinesses } from '../data/estimates.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = estimateGroups();
  const biz = estimateBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Quotes, estimates and proposals: how small businesses use AI to price and win jobs\n\n';
  t += '- Web page: ' + SITE + '/quotes-and-estimates/\n- ' + biz.length + ' of ' + useCases.length + ' use cases say how the business uses AI on quotes, estimates and proposals: drafting line-item estimates faster, giving instant chat/web/phone quotes, formatting client proposals and comparing vendor quotes, and checking labor and material pricing before sending. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + biz.length + ' businesses come from a source independent of the AI vendor; each entry is marked. Results are as the owner or source reports them and are often not tied to AI alone.\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: prices and costs (' + SITE + '/prices-and-costs/), finding customers (' + SITE + '/finding-customers/), human in the loop (' + SITE + '/human-in-the-loop/) and checking the AI (' + SITE + '/checking-the-ai/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
