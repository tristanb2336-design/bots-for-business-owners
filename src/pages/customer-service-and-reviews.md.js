import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { supportGroups, supportBusinesses } from '../data/support.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = supportGroups();
  const biz = supportBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Customer service and reviews: how small businesses use AI for FAQs, returns and online reviews\n\n';
  t += '- Web page: ' + SITE + '/customer-service-and-reviews/\n- ' + biz.length + ' of ' + useCases.length + ' use cases show how small businesses use AI in customer service and reviews: answering routine FAQs and messages, replying to Google and Yelp reviews and mining feedback, handling returns and complaints, and keeping humans in charge of refunds and upset customers. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + biz.length + ' businesses come from a source independent of the AI vendor; each entry is marked. Results are as the owner or source reports them and are often not tied to AI alone.\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: how customers reacted (' + SITE + '/customer-reactions/), email and inbox (' + SITE + '/email-and-inbox/), phone answering (' + SITE + '/phone-answering/) and what owners still approve (' + SITE + '/human-in-the-loop/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
