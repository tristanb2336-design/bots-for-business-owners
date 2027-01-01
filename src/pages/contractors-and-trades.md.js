import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { tradeGroups, tradeBusinesses } from '../data/trades.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = tradeGroups();
  const biz = tradeBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const lines = [
    `# Contractors and trades — ${NAME}`,
    '',
    `${biz.length} of ${useCases.length} documented small-business entries (${indep} from sources independent of the AI vendor) come from contractors and trades (plumbers, HVAC, electricians, roofers, landscapers, builders, flooring, pool and garage-door firms, auto repair): answering calls and booking jobs, pricing work and sending estimates, coding invoices and costing jobs, scheduling crews and building dashboards, and writing customer emails and posts. Each line below is the entry's own job line, quoted verbatim.`,
    `HTML page: ${SITE}/contractors-and-trades/`,
    '',
  ];
  for (const g of groups) {
    lines.push(`## ${g.name}`, '', g.intro, '');
    for (const { u, lines: ql } of g.rows) {
      lines.push(`- **${u.title}** (${TYPES[u.type]}; ${u.business}; Tools: ${u.tools.join(', ')}; ${isIndependent(u) ? 'Independent source' : 'Vendor / builder source'})`);
      for (const l of ql) lines.push(`  - "${l}"`);
      lines.push(`  - Entry: ${SITE}/use-cases/${u.slug}/ | Source: ${u.sourceName} (${u.sourceUrl})`);
    }
    lines.push('');
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
