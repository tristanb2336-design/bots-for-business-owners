import { useCases, TYPES } from '../data/usecases.mjs';
import { customerGroups, customerBusinesses } from '../data/customers.mjs';
import { isIndependent } from '../data/independent.mjs';
import { SITE, NAME } from '../site.mjs';
export function GET(){
  const groups = customerGroups(), biz = customerBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Finding and keeping customers: how small businesses use AI for marketing, listings and follow-up\n\n';
  t += '- Web page: ' + SITE + '/finding-customers/\n- ' + biz.length + ' of ' + useCases.length + ' use cases say how the business uses AI to bring customers in or back: following up and winning back customers who went quiet, listings, product descriptions and local search, social posts, flyers, newsletters and ads, and review replies, plus where owners keep AI out of their marketing. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + biz.length + ' businesses come from a source independent of the AI vendor; each entry is marked. Results are as the owner or source reports them and are often not tied to AI alone.\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: writing and email (' + SITE + '/jobs/writing-and-email/), customer reactions (' + SITE + '/customer-reactions/), money results (' + SITE + '/money-results/) and independently reported (' + SITE + '/independent/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
