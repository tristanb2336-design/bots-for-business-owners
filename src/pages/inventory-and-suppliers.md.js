import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { inventoryGroups, inventoryBusinesses } from '../data/inventory.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = inventoryGroups();
  const biz = inventoryBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Inventory, reordering and suppliers: how small businesses use AI on stock, par levels and vendors\n\n';
  t += '- Web page: ' + SITE + '/inventory-and-suppliers/\n- ' + biz.length + ' of ' + useCases.length + ' use cases say how the business uses AI on inventory, reordering and suppliers: tracking stock and par levels, forecasting demand and reorder points, sourcing suppliers and checking vendor prices, plus where owners dropped an inventory tool or kept decisions human. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + biz.length + ' businesses come from a source independent of the AI vendor; each entry is marked. Results are as the owner or source reports them and are often not tied to AI alone.\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: prices and costs (' + SITE + '/prices-and-costs/), bookkeeping and payroll (' + SITE + '/bookkeeping-and-payroll/), reports and dashboards (' + SITE + '/reports-and-dashboards/) and what went wrong (' + SITE + '/what-went-wrong/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
