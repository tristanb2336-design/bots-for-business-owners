import { useCases, TYPES } from '../data/usecases.mjs';
import { reportGroups, reportBusinesses } from '../data/reports.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const groups = reportGroups(), biz = reportBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Reports, dashboards and forecasts: how small businesses use AI on their own numbers\n\n';
  t += '- Web page: ' + SITE + '/reports-and-dashboards/\n- ' + biz.length + ' of ' + useCases.length + ' use cases say how the business uses AI on its own data: dashboards built from POS, accounting, field-service or harvest records, reports and answers on demand, and sales, production and reorder forecasts. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + biz.length + ' businesses come from a source independent of the AI vendor; each entry is marked. Owners still check the numbers: see ' + SITE + '/checking-the-ai/\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: checking the AI (' + SITE + '/checking-the-ai/), built their own tools (' + SITE + '/built-their-own/), inventory, sales questions and forecasting (' + SITE + '/jobs/inventory-and-forecasting/) and time saved (' + SITE + '/time-saved/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
