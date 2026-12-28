import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { photoGroups, photoBusinesses } from '../data/photos.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = photoGroups();
  const biz = photoBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const lines = [
    `# Photos and images — ${NAME}`,
    '',
    `${biz.length} of ${useCases.length} documented small-business entries (${indep} from sources independent of the AI vendor) describe how a business uses AI to read photos to diagnose problems, estimate jobs and count stock, turn photos of paperwork, receipts and merchandise into lists and records, make or clean up product photos, posters, event images and mock-ups, and stage listing photos, plus where AI photos failed or drew backlash. Every line below is quoted verbatim from its entry.`,
    `HTML page: ${SITE}/photos-and-images/`,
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
