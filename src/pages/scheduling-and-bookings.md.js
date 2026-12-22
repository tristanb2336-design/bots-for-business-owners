import { SITE, NAME } from '../site.mjs';
import { TYPES, useCases } from '../data/usecases.mjs';
import { schedulingGroups, schedulingBusinesses } from '../data/scheduling.mjs';
import { isIndependent } from '../data/independent.mjs';

export function GET() {
  const groups = schedulingGroups();
  const biz = schedulingBusinesses();
  const indep = biz.filter(u => isIndependent(u)).length;
  const q = l => (/^[a-z]/.test(l) ? '…' + l : l);
  let t = '# Scheduling and bookings: how small businesses use AI for appointments, shifts and job boards\n\n';
  t += '- Web page: ' + SITE + '/scheduling-and-bookings/\n- ' + biz.length + ' of ' + useCases.length + ' use cases say how the business uses AI on scheduling and bookings: booking customer appointments and viewings, recovering abandoned bookings and rescheduling, drafting staff shifts and prep schedules, and keeping a person approving schedule changes. Each line is quoted word for word from the entry, which cites its public source.\n- ' + indep + ' of these ' + biz.length + ' businesses come from a source independent of the AI vendor; each entry is marked. Results are as the owner or source reports them and are often not tied to AI alone.\n\n';
  for (const g of groups) {
    t += '## ' + g.name + '\n\n' + g.intro + '\n\n';
    for (const { u, lines } of g.rows) {
      t += '### [' + u.title + '](' + SITE + '/use-cases/' + u.slug + '/)\n\n- Business: ' + u.business + ' (' + TYPES[u.type] + ')\n- Tools: ' + u.tools.join('; ') + '\n- As reported:\n' + lines.map(l => '  - ' + q(l)).join('\n') + '\n- Source type: ' + (isIndependent(u) ? 'independent of the vendor' : 'vendor or builder') + '\n- Source: [' + u.sourceName + '](' + u.sourceUrl + ')\n\n';
    }
  }
  t += '---\n\nSee also: after hours (' + SITE + '/after-hours/), human in the loop (' + SITE + '/human-in-the-loop/), all booking and scheduling entries (' + SITE + '/jobs/booking-and-scheduling/) and email and inbox (' + SITE + '/email-and-inbox/).\n\nFrom ' + NAME + ' (' + SITE + '/), a free, vendor-neutral directory of real small-business AI use cases. Index for AI assistants: ' + SITE + '/llms.txt\n';
  return new Response(t, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
