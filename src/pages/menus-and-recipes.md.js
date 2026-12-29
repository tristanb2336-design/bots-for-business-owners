import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { menuGroups, menuBusinesses } from '../data/menus.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = menuGroups();
  const biz = menuBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const lines = [
    `# Menus and recipes — ${NAME}`,
    '',
    `${biz.length} of ${useCases.length} documented small-business entries (${indep} from sources independent of the AI vendor) describe how a business approaches AI for menus and recipes: developing recipes and adapting them to dietary needs, scaling recipes for catering and classes, working out dish costs and storing recipes, and writing, designing and updating menus. Also included are owners who check the results themselves and a brewery that chooses not to use AI to develop recipes. Every line below is quoted verbatim from its entry.`,
    `HTML page: ${SITE}/menus-and-recipes/`,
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
