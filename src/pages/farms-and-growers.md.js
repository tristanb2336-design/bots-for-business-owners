import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { farmGroups, farmBusinesses } from '../data/farms.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = farmGroups();
  const biz = farmBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const lines = [
    `# Farms and growers — ${NAME}`,
    '',
    `${biz.length} of ${useCases.length} documented small-business entries (${indep} from sources independent of the AI vendor) come from farms, orchards, vineyards, dairies and growers: logging crop and field records, reading weather and crop data, forecasting harvests and labour, filing receipts and checking bills, tracking margins, and finding buyers for what the farm produces. Each line below is the entry's own job line, quoted verbatim.`,
    `HTML page: ${SITE}/farms-and-growers/`,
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
