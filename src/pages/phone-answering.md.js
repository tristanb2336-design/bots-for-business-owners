import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { phoneGroups, phoneBusinesses } from '../data/phone.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = phoneGroups();
  const biz = phoneBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Phone answering: how small businesses use AI to answer calls and take orders\n\n';
  t += '- Web page: ' + SITE + '/phone-answering/\n- ' + biz.length + ' of ' + useCases.length + ' use cases show how small businesses use AI on the phone: taking takeout orders and booking jobs, catching missed and after-hours calls, handing off sensitive calls to staff, and where owners turned the bot off. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + biz.length + ' businesses come from a source independent of the AI vendor; each entry is marked. Results are as the owner or source reports them and are often not tied to AI alone.\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: all phone answering entries (' + SITE + '/jobs/phone-answering/), after hours (' + SITE + '/after-hours/), customer reactions (' + SITE + '/customer-reactions/) and what went wrong (' + SITE + '/what-went-wrong/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
