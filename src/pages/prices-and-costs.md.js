import { useCases, TYPES } from '../data/usecases.mjs';
import { priceGroups, priceBusinesses } from '../data/prices.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const groups = priceGroups(), biz = priceBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Prices, costs and supplier bills: how small businesses use AI for costing, pricing and checking invoices\n\n';
  t += '- Web page: ' + SITE + '/prices-and-costs/\n- ' + biz.length + ' of ' + useCases.length + ' use cases say how the business uses AI on its prices and costs: costing recipes, plates, products and jobs, setting prices and quoting them from one price list, and checking supplier bills and vendor prices, plus where owners keep pricing decisions with a person. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + biz.length + ' businesses come from a source independent of the AI vendor; each entry is marked. Results are as the owner or source reports them and are often not tied to AI alone.\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: what the AI tools cost (' + SITE + '/costs/), money results (' + SITE + '/money-results/), reports and dashboards (' + SITE + '/reports-and-dashboards/) and independently reported (' + SITE + '/independent/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
