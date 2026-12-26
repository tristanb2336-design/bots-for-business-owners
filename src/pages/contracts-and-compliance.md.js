import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { complianceGroups, complianceBusinesses } from '../data/compliance.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = complianceGroups();
  const biz = complianceBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const lines = [
    `# Contracts and compliance — ${NAME}`,
    '',
    `${biz.length} of ${useCases.length} documented small-business entries (${indep} from sources independent of the AI vendor) describe how a business uses AI for permits, licenses, grant applications, contract and invoice audits, regulatory and retailer compliance paperwork, and human sign-off. Every line below is quoted verbatim from its entry.`,
    `HTML page: ${SITE}/contracts-and-compliance/`,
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
