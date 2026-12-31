import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { rentalGroups, rentalBusinesses } from '../data/rentals.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = rentalGroups();
  const biz = rentalBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const lines = [
    `# Landlords and rentals — ${NAME}`,
    '',
    `${biz.length} of ${useCases.length} documented small-business entries (${indep} from sources independent of the AI vendor) come from landlords, letting agents, property managers and holiday-rental owners: answering rental enquiries and booking viewings, handling tenant messages and repair requests, collecting rent and chasing late payments, reading bills and statements, writing owner reports, and running guest messages and bookings for short-term rentals. Each line below is the entry's own job line, quoted verbatim.`,
    `HTML page: ${SITE}/landlords-and-rentals/`,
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
