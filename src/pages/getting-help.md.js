import { useCases, TYPES } from '../data/usecases.mjs';
import { helpGroups, helpBusinesses } from '../data/gothelp.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const groups = helpGroups(), biz = helpBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Who helped them set up AI: classes, coaches, consultants, family, or no one\n\n';
  t += '- Web page: ' + SITE + '/getting-help/\n- ' + biz.length + ' of ' + useCases.length + ' use cases say who helped the owner get started with AI or build the tool: a class or workshop, free coaching, a paid consultant, agency or developer, family and students, or no one at all. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + biz.length + ' businesses come from a source independent of the AI vendor; each entry is marked. Several of the classes and coaching programs are run by AI vendors (Microsoft, Google, Meta, OpenAI).\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: built their own tools (' + SITE + '/built-their-own/), rolling it out (' + SITE + '/rolling-it-out/), costs and setup time (' + SITE + '/costs/) and solo owners (' + SITE + '/solo-owners/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
