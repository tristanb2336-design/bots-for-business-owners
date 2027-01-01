// Plain-language questions owners (and AI assistants on their behalf) ask, answered only from the entries on this site.
// Every number is a count of sourced entries here, computed at build time: not a survey, market share or quality score.
// Shared by /questions/ and /questions.md. Nothing is estimated; questions without data are left out.
import { useCases, TYPES } from './usecases.mjs';
import { groupByJob } from './jobs.mjs';
import { groupByTool } from './tools.mjs';
import { groupByCountry } from './places.mjs';
import { costRows } from './costs.mjs';
import { setbackRows } from './setbacks.mjs';
import { approvalRows } from './approvals.mjs';
import { independentRows, isIndependent } from './independent.mjs';
import { timeSavedRows } from './timesaved.mjs';
import { moneyRows } from './money.mjs';
import { builderRows } from './builders.mjs';
import { soloRows } from './solo.mjs';
import { voiceRows } from './voice.mjs';
import { afterHoursRows } from './afterhours.mjs';
import { staffRows } from './staff.mjs';
import { rolloutRows } from './rollout.mjs';
import { languageRows } from './languages.mjs';
import { accessRows } from './access.mjs';
import { reactionRows } from './reactions.mjs';
import { skepticRows } from './skeptics.mjs';
import { replacedGroups, replacedRows } from './replaced.mjs';
import { checkingGroups, checkingRows } from './checking.mjs';
import { helpGroups, helpBusinesses } from './gothelp.mjs';
import { reportGroups, reportBusinesses } from './reports.mjs';
import { customerGroups, customerBusinesses } from './customers.mjs';
import { priceGroups, priceBusinesses } from './prices.mjs';
import { bookkeepingGroups, bookkeepingBusinesses } from './bookkeeping.mjs';
import { inventoryGroups, inventoryBusinesses } from './inventory.mjs';
import { estimateGroups, estimateBusinesses } from './estimates.mjs';
import { emailGroups, emailBusinesses } from './email.mjs';
import { schedulingGroups, schedulingBusinesses } from './scheduling.mjs';
import { phoneGroups, phoneBusinesses } from './phone.mjs';
import { supportGroups, supportBusinesses } from './support.mjs';
import { sopsGroups, sopsBusinesses } from './sops.mjs';
import { complianceGroups, complianceBusinesses } from './compliance.mjs';
import { websiteGroups, websiteBusinesses } from './websites.mjs';
import { photoGroups, photoBusinesses } from './photos.mjs';
import { menuGroups, menuBusinesses } from './menus.mjs';
import { farmGroups, farmBusinesses } from './farms.mjs';
import { rentalGroups, rentalBusinesses } from './rentals.mjs';
import { tradeGroups, tradeBusinesses } from './trades.mjs';
import { quoteRows } from './quotes.mjs';

const newestFirst = list => [...list].sort((a, b) => b.added.localeCompare(a.added));
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const top = (groups, list, n = 3) => groups
  .filter(g => g.key !== 'other')
  .map(g => ({ g, c: g.list.filter(u => list.some(x => x.slug === u.slug)).length }))
  .filter(x => x.c > 0)
  .sort((a, b) => b.c - a.c || a.g.name.localeCompare(b.g.name))
  .slice(0, n);
const TYPE_ASK = {
  food: 'restaurants, cafés and food businesses', shops: 'shops and online stores', rentals: 'landlords and rental owners',
  trades: 'trades and home-service businesses', services: 'service businesses (salons, cleaners, studios and others)', makers: 'farms, makers and producers',
};

export function questions(){
  const jobs = groupByJob(), tools = groupByTool(), total = useCases.length;
  const qs = [];
  for (const [k, label] of Object.entries(TYPES)) {
    const list = newestFirst(useCases.filter(u => u.type === k));
    if (!list.length) continue;
    const tj = top(jobs, list), tt = top(tools, list);
    qs.push({ key: `how-${k}-use-ai`, q: `How do ${TYPE_ASK[k]} use AI agents?`,
      a: `This site has ${plural(list.length, 'sourced example')} from ${label.toLowerCase()}. The jobs that come up most: ${tj.map(x => `${x.g.name.toLowerCase()} (${x.c})`).join(', ')}. Tools named most often in these entries: ${tt.map(x => `${x.g.name} (${x.c})`).join(', ')}. Counts are entries on this site, not a measure of quality or popularity.`,
      hub: [`/type/${k}/`, `All ${label.toLowerCase()} examples`], examples: list.slice(0, 3) });
  }
  for (const g of jobs.filter(g => g.key !== 'other')) {
    const list = newestFirst(g.list);
    const byType = Object.entries(TYPES).map(([k, v]) => [v, list.filter(u => u.type === k).length]).filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1]);
    qs.push({ key: `ai-for-${g.key}`, q: `Which small businesses use AI for ${g.name.charAt(0).toLowerCase() + g.name.slice(1)}?`,
      a: `${g.blurb} This site has ${plural(list.length, 'sourced example')}: ${byType.map(([v, c]) => `${v} (${c})`).join(', ')}.`,
      hub: [`/jobs/${g.key}/`, `All ${list.length} examples for this job`], examples: list.slice(0, 3) });
  }
  const rows = costRows(), withCost = rows.filter(r => r.cost);
  qs.push({ key: 'how-much-does-it-cost', q: 'How much does an AI agent cost a small business?',
    a: `It depends on the tool and setup, and most sources don't say. ${plural(withCost.length, 'entry', 'entries')} of ${total} state a cost (from the source, or a vendor list price clearly labelled as such), and ${plural(rows.length, 'entry', 'entries')} state a cost or a setup time. The newest stated costs: ${withCost.slice(0, 3).map(r => `${r.u.business.split(' (')[0]}: ${r.cost.basis === 'list-price' && !/^list price/i.test(r.cost.value) ? 'tool list price ' : ''}${r.cost.value.replace(/\.$/, '')}${r.cost.basis === 'list-price' ? ' (list price, not what they paid)' : ''}`).join('; ')}. Nothing is estimated: entries without a stated figure are left out of the cost table.`,
    hub: ['/costs/', 'Every stated cost and setup time'], examples: withCost.slice(0, 3).map(r => r.u) });
  const named = tools.filter(g => g.key !== 'other').map(g => ({ g, c: g.list.length })).sort((a, b) => b.c - a.c || a.g.name.localeCompare(b.g.name));
  qs.push({ key: 'which-ai-tools', q: 'Which AI tools do small businesses actually use?',
    a: `Across ${total} sourced examples here, the tool groups named most often are: ${named.slice(0, 6).map(x => `${x.g.name} (${x.c})`).join(', ')}. Entries range from general assistants (ChatGPT, Claude, Gemini, Copilot) used for writing and back-office work to specialised tools for phones, chat and bookings. Counts are entries on this site only; the site is vendor-neutral and does not rank tools.`,
    hub: ['/tools/', 'Use cases by AI tool'], extra: ['/compare/', 'Side-by-side comparisons'], examples: [] });
  const countries = groupByCountry();
  qs.push({ key: 'where-are-they', q: 'Are there examples outside the United States?',
    a: `Yes. Entries with a stated location come from ${plural(countries.length, 'country', 'countries')}: ${countries.map(c => `${c.name} (${c.list.length})`).join(', ')}.`,
    hub: ['/places/', 'Use cases by country'], examples: [] });
  const setbacks = setbackRows();
  qs.push({ key: 'what-can-go-wrong', q: 'What can go wrong when a small business uses AI agents?',
    a: `${plural(setbacks.length, 'entry', 'entries')} of ${total} report a specific problem with the AI itself, such as AI-made images that drew customer backlash, an automated phone system a customer couldn't get past, an AI receptionist getting names and addresses wrong, bugs in owner-built apps, and an assistant acting without approval. Each problem is quoted from the entry and linked to its source; many entries, especially vendor case studies, mention no downside at all.`,
    hub: ['/what-went-wrong/', 'Every reported setback, quoted'], examples: setbacks.slice(0, 3).map(r => r.u) });
  const approvals = approvalRows();
  qs.push({ key: 'what-do-owners-still-approve', q: 'What do owners still approve themselves when an AI agent does the work?',
    a: `${plural(approvals.length, 'entry', 'entries')} of ${total} say where a person stays in charge: owners approve schedule changes, postings to the books, payments and quotes before they go out, AI phone agents transfer callers to a person or escalate safety questions, and far-reaching actions need the owner's approval. Each line is quoted from the entry and linked to its source.`,
    hub: ['/human-in-the-loop/', 'What owners still approve, quoted'], examples: approvals.slice(0, 3).map(r => r.u) });
  qs.push({ key: 'can-i-trust-the-numbers', q: 'Can I trust the results these businesses report?',
    a: `Treat them as what is possible, not a promise. Every entry links to its public source and numbers appear only when that source states them. Many stories come from the vendor that sells the tool; those entries say so in the story (for example "not independent"), and where a source attributes a figure to the owner, the entry says so.`,
    hub: ['/sources/', 'Use cases by source'], extra: ['/about/', 'How entries are chosen'], examples: [] });
  const indep = independentRows();
  qs.push({ key: 'examples-not-from-vendors', q: 'Are there examples that are not from the AI company\'s own marketing?',
    a: `Yes. ${plural(indep.length, 'entry', 'entries')} of ${total} come from sources that are not published by the AI tool's maker, a software vendor, the company that set it up, or this site: newspapers, TV stations, trade magazines, podcasts, local business groups and owners' own posts. Independent of the vendor doesn't mean verified; figures are still as reported, usually by the owner.`,
    hub: ['/independent/', 'Independently reported use cases'], examples: indep.slice(0, 3) });
  const saved = timeSavedRows(), savedIndep = saved.filter(r => isIndependent(r.u));
  qs.push({ key: 'how-much-time-does-ai-save', q: 'How much time does AI actually save a small business?',
    a: `It varies widely, and most sources don't measure it. ${plural(saved.length, 'entry', 'entries')} of ${total} state a time figure, from minutes saved on one task to 20 or more hours a week of admin. ${plural(savedIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor or the company that set it up; the rest are vendor-reported, and almost all figures are the owner's or vendor's own estimate. Each figure is quoted from its entry and linked to its source.`,
    hub: ['/time-saved/', 'Every reported time saving, quoted'], examples: (savedIndep.length ? savedIndep : saved).slice(0, 3).map(r => r.u) });
  const money = moneyRows(), moneyIndep = money.filter(r => isIndependent(r.u));
  qs.push({ key: 'does-ai-make-money-for-small-business', q: 'Does AI actually bring in money or save money for a small business?',
    a: `Sometimes, and most sources don't put a figure on it. ${plural(money.length, 'entry', 'entries')} of ${total} state a money figure for what the AI brought in or saved: work booked from calls that used to be missed, bigger average orders, a designer's or developer's quote the owner didn't need to pay, or a system they didn't buy. ${plural(moneyIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor or the company that set it up; the rest are vendor-reported, and almost all figures are the owner's or vendor's own estimate. Each figure is quoted from its entry and linked to its source; what the tools cost is listed separately.`,
    hub: ['/money-results/', 'Every reported money figure, quoted'], extra: ['/costs/', 'What the tools cost'], examples: (moneyIndep.length ? moneyIndep : money).slice(0, 3).map(r => r.u) });
  const quotes = quoteRows(), quotesIndep = quotes.filter(r => isIndependent(r.u));
  qs.push({ key: 'what-do-owners-say', q: 'What do small business owners say about using AI, in their own words?',
    a: `${plural(quotes.length, 'entry carries', 'entries carry')} a direct quote from the owner, staff or another named person. They talk most about getting time back, no longer missing calls, building their own tools and still checking the AI's work before anything goes out; some say the impact is hard to measure. ${plural(quotesIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor or the company that set it up. Each quote is copied unedited from its entry and linked to its source.`,
    hub: ['/in-their-own-words/', 'Every direct quote, unedited'], examples: (quotesIndep.length ? quotesIndep : quotes).slice(0, 3).map(r => r.u) });
  const built = builderRows(), builtIndep = built.filter(r => isIndependent(r.u));
  qs.push({ key: 'can-owners-build-their-own-apps-with-ai', q: 'Can a small business owner build their own app or software with AI, without coding?',
    a: `Some have. ${plural(built.length, 'entry describes', 'entries describe')} an owner or staff member using AI to build their own tool instead of buying one: shift and sales-report apps, inventory and operations dashboards, a CRM, invoice checkers, training portals and websites, mostly with Claude, Claude Code, ChatGPT or Codex. Several say they had never written code; most describe testing the result and asking the AI for fixes over and over. ${plural(builtIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source; tools set up by vendors or hired developers are left out.`,
    hub: ['/built-their-own/', 'Every owner-built tool, quoted'], extra: ['/compare/', 'Compare AI assistants'], examples: (builtIndep.length ? builtIndep : built).slice(0, 3).map(r => r.u) });
  const solo = soloRows(), soloIndep = solo.filter(r => isIndependent(r.u));
  qs.push({ key: 'how-can-a-one-person-business-use-ai', q: 'How can a one-person business with no staff use AI agents?',
    a: `${plural(solo.length, 'entry is', 'entries are')} a business run by one person, as the entry itself says. They hand AI the phone and WhatsApp messages while they are working, quick replies to new leads, flyers and marketing emails, planning and paperwork, and their own order forms and reports. ${plural(soloIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/solo-owners/', 'Every one-person business, quoted'], extra: ['/costs/', 'Costs and setup time'], examples: (soloIndep.length ? soloIndep : solo).slice(0, 3).map(r => r.u) });
  const voice = voiceRows(), voiceIndep = voice.filter(r => isIndependent(r.u));
  qs.push({ key: 'can-i-talk-to-ai-instead-of-typing', q: 'Can I just talk to an AI assistant instead of typing, out on a job?',
    a: `${plural(voice.length, 'entry says', 'entries say')} the owner or staff use AI by voice: dictating notes that become customer or supplier emails, dictating job scopes that become estimates, logging loads and field notes by voice, taking an order out loud, or running their own app by voice. ${plural(voiceIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source; AI phone agents that talk to callers are a separate job.`,
    hub: ['/voice-and-dictation/', 'Every owner who talks to their AI, quoted'], extra: ['/jobs/phone-answering/', 'AI that answers the phone'], examples: (voiceIndep.length ? voiceIndep : voice).slice(0, 3).map(r => r.u) });
  const after = afterHoursRows(), afterIndep = after.filter(r => isIndependent(r.u));
  qs.push({ key: 'can-ai-handle-calls-after-hours', q: 'Can AI handle my calls and messages after hours, when the business is closed?',
    a: `${plural(after.length, 'entry says', 'entries say')} what AI handles while the business is closed or nobody is free: after-hours and weekend calls, overnight website chats and tenant messages, bookings made at night, emergencies routed to whoever is on call, and replies drafted overnight for the owner to check in the morning. Several started with after-hours or overflow calls only. ${plural(afterIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/after-hours/', 'Everything AI handles after hours, quoted'], extra: ['/jobs/phone-answering/', 'AI that answers the phone'], examples: (afterIndep.length ? afterIndep : after).slice(0, 3).map(r => r.u) });
  const staff = staffRows(), staffIndep = staff.filter(r => isIndependent(r.u));
  qs.push({ key: 'will-ai-replace-my-staff', q: 'Will AI replace my staff, or mean I do not need to hire?',
    a: `${plural(staff.length, 'entry says', 'entries say')} what AI meant for staff and hiring. Most describe a hire that was never made (a receptionist, a scheduler, a phone person, an assistant) or a role left unfilled, rather than people let go, and several say outright that no jobs were cut or that the AI replaced nobody. ${plural(staffIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source; savings are as reported.`,
    hub: ['/staff-and-hiring/', 'What owners say about jobs and hiring, quoted'], extra: ['/what-went-wrong/', 'What went wrong'], examples: (staffIndep.length ? staffIndep : staff).slice(0, 3).map(r => r.u) });
  const roll = rolloutRows(), rollIndep = roll.filter(r => isIndependent(r.u));
  qs.push({ key: 'how-should-i-roll-out-ai', q: 'How should I start with an AI agent, and how long until it works well?',
    a: `${plural(roll.length, 'entry says', 'entries say')} how the business introduced the AI. Many started with a trial or pilot (one or two locations, or after-hours calls only), tested it or listened to calls before going live, switched it on in stages, or approved everything at first and handed over more as it proved itself; several say the first weeks or months were rough and needed tuning. ${plural(rollIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source; timings and results are as reported.`,
    hub: ['/rolling-it-out/', 'How owners rolled out AI, quoted'], extra: ['/costs/', 'Costs and setup time'], examples: (rollIndep.length ? rollIndep : roll).slice(0, 3).map(r => r.u) });
  const lang = languageRows(), langIndep = lang.filter(r => isIndependent(r.u));
  qs.push({ key: 'can-ai-speak-spanish', q: 'Can an AI agent talk to my customers in Spanish or another language?',
    a: `${plural(lang.length, 'entry says', 'entries say')} the AI works in more than one language or translates: phone agents that answer in English and Spanish, an AI host that takes orders in several languages, a bakery whose customers order through Claude in English, French or Arabic, ChatGPT translating with suppliers or contractors, and owners using AI to write in a second language. ${plural(langIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source; results are as reported.`,
    hub: ['/languages/', 'AI in more than one language, quoted'], extra: ['/after-hours/', 'After hours'], examples: (langIndep.length ? langIndep : lang).slice(0, 3).map(r => r.u) });
  const acc = accessRows(), accIndep = acc.filter(r => isIndependent(r.u));
  qs.push({ key: 'what-does-ai-need-access-to', q: 'What does an AI agent need access to in my business, and can I keep it read-only?',
    a: `${plural(acc.length, 'entry says', 'entries say')} what the AI was given to work with. Many owners started by exporting a report (a Square or Toast sales file, monthly P&Ls, CRM data) and uploading it to ChatGPT or Claude; others gave an agent access to their email and Google Sheets, or connected it to the booking, field-service, point-of-sale or accounting software they already use. Some kept it read-only or made every change need their approval. ${plural(accIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source; results are as reported.`,
    hub: ['/access-and-data/', 'What owners connected their AI to, quoted'], extra: ['/human-in-the-loop/', 'What owners still approve'], examples: (accIndep.length ? accIndep : acc).slice(0, 3).map(r => r.u) });
  const rea = reactionRows(), reaIndep = rea.filter(r => isIndependent(r.u));
  qs.push({ key: 'how-do-customers-react-to-ai', q: 'How do customers react to talking to an AI, and should I tell them it is one?',
    a: `${plural(rea.length, 'entry says', 'entries say')} how customers, callers or guests took to the AI. Some owners report regulars who haven't minded and few callers asking for a person; others report callers hanging up once the agent says it is an AI, complaints about not reaching a person, or negative reviews over AI-generated ads. A caravan park found guests got frustrated until it told every caller upfront, and in the EU phone agents must now say they are AI. ${plural(reaIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source; results are as reported.`,
    hub: ['/customer-reactions/', 'How customers reacted, quoted'], extra: ['/what-went-wrong/', 'What went wrong'], examples: (reaIndep.length ? reaIndep : rea).slice(0, 3).map(r => r.u) });
  const skp = skepticRows(), skpIndep = skp.filter(r => isIndependent(r.u));
  qs.push({ key: 'skeptical-about-ai', q: "I'm skeptical about AI for my business. What changed other owners' minds?",
    a: `${plural(skp.length, 'entry says', 'entries say')} an owner, staff member or customer doubted the AI at first. A plumbing owner started out an AI skeptic; a microgreens grower was reluctant until someone showed him one concrete job; at a family salon the owner's wife worried for months that automated follow-ups were bugging people until he showed her the dashboard; restaurant staff were squeamish about an AI phone host and are now glad not to answer the phone. Some doubts stayed: one employee says it is going too fast. ${plural(skpIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/skeptical-at-first/', 'Skeptical at first, quoted'], extra: ['/rolling-it-out/', 'Rolling it out'], examples: (skpIndep.length ? skpIndep : skp).slice(0, 3).map(r => r.u) });
  const rpl = replacedRows(), rplIndep = rpl.filter(r => isIndependent(r.u)), rplN = k => replacedGroups().find(g => g.key === k).rows.length;
  qs.push({ key: 'can-ai-replace-my-answering-service', q: 'Can AI replace my answering service, my software or a hire? Will it replace my staff?',
    a: `${plural(rpl.length, 'entry says', 'entries say')} what the AI took the place of, or that it replaced no one. ${plural(rplN('answering-service'), 'business', 'businesses')} moved calls from a paid answering service or call centre to an AI phone agent; ${rplN('software')} dropped a paid tool or replaced spreadsheets (a hardware store dropped a $79/month inventory tool, a salon cancelled a $35/month copywriting tool); ${rplN('hire')} say it stood in for a helper, a planned hire or an outside specialist; and ${rplN('not-people')} owners say plainly it replaced no one. ${plural(rplIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/what-ai-replaced/', 'What AI replaced, quoted'], extra: ['/staff-and-hiring/', 'Staff and hiring'], examples: (rplIndep.length ? rplIndep : rpl).slice(0, 3).map(r => r.u) });
  const chk = checkingRows(), chkIndep = chk.filter(r => isIndependent(r.u)), chkN = k => checkingGroups().find(g => g.key === k).rows.length;
  qs.push({ key: 'how-do-i-check-the-ai', q: 'How do I check that the AI got it right, and what mistakes does it make?',
    a: `${plural(chk.length, 'entry says', 'entries say')} how the owner checks the AI's work or what it got wrong. ${chkN('numbers')} describe checking its numbers and analysis (a blueberry farm audits its Claude dashboard every week and traces each figure back; a restaurant's checks caught 3 oz of pepper where the chef uses about 3 grams; an electrician corrects prices and hours before a quote goes out); ${chkN('testing')} describe testing it before trusting it; and ${chkN('mistakes')} say what it got wrong (wrong answers before it was trained on a topic, wrong instant quotes, a surprise booking, a bake forecast thrown off by rain) and what they changed. ${plural(chkIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/checking-the-ai/', 'Checking the AI, quoted'], extra: ['/what-went-wrong/', 'What went wrong'], examples: (chkIndep.length ? chkIndep : chk).slice(0, 3).map(r => r.u) });
  const hb = helpBusinesses(), hbIndep = hb.filter(u => isIndependent(u)), hN = k => helpGroups().find(g => g.key === k).rows.length;
  qs.push({ key: 'do-i-need-to-hire-someone-to-set-up-ai', q: 'Do I need to hire someone to set up AI, or where can I learn it?',
    a: `${plural(hb.length, 'entry says', 'entries say')} who helped the owner get started. ${hN('classes')} name a class, workshop or course (a 10-week class run by a local nonprofit, a six-week city workshop, free courses from Goldman Sachs, Microsoft, Google and Meta); ${hN('coaching')} had free one-to-one coaching or help from a Small Business Development Center; ${hN('hired')} paid a consultant, agency or developer, mostly for an AI phone receptionist; ${hN('family')} had help from family or a student intern; and ${hN('no-developer')} say they did it with no developer at all. ${plural(hbIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/getting-help/', 'Who helped them, quoted'], extra: ['/built-their-own/', 'Built their own tools'], examples: (hbIndep.length ? hbIndep : hb).slice(0, 3) });
  const rb = reportBusinesses(), rbIndep = rb.filter(u => isIndependent(u)), rN = k => reportGroups().find(g => g.key === k).rows.length;
  qs.push({ key: 'can-ai-make-reports-dashboards-forecasts', q: 'Can AI turn my sales and job data into reports, dashboards and forecasts?',
    a: `${plural(rb.length, 'entry says', 'entries say')} how the business uses AI on its own numbers. ${rN('dashboards')} describe dashboards built from their own data (a blueberry farm's ten years of records in a Claude dashboard it audits weekly; an hourly ServiceTitan dashboard from a Python script AI wrote for a president who does not code); ${rN('reports')} describe reports or answers on demand (campaign reports in minutes instead of hours, a month-end inventory spreadsheet in two minutes, a farm's crop cost totals in five minutes instead of about four hours); and ${rN('forecasts')} describe forecasts or what-if models (a daily sales forecaster, bake quantities from POS history and the weather, reorder quantities, a cover-crop return model). ${plural(rbIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/reports-and-dashboards/', 'Reports and dashboards, quoted'], extra: ['/checking-the-ai/', 'Checking the AI'], examples: (rbIndep.length ? rbIndep : rb).slice(0, 3) });
  const cb = customerBusinesses(), cbIndep = cb.filter(u => isIndependent(u)), cN = k => customerGroups().find(g => g.key === k).rows.length;
  qs.push({ key: 'can-ai-help-me-get-more-customers', q: 'Can AI help me get more customers?',
    a: `${plural(cb.length, 'entry says', 'entries say')} how the business uses AI to bring customers in or back. ${cN('follow-up')} describe following up or winning customers back (a Louisiana HVAC and electrical contractor booked 23 jobs and $4,500 in two weeks from customers who had not booked in over a year, per a vendor-written op-ed); ${cN('listings')} describe listings, product descriptions and local search (a contractor's ChatGPT-rewritten SEO pages, a florist's keyword-rich descriptions, a solo beverage brand's AI-rewritten Faire listings before 305% year-over-year growth there); ${cN('content')} describe social posts, flyers, newsletters and ads; ${cN('reviews')} describe review replies the owner checks before posting; and ${cN('kept-out')} say where they keep AI out (no AI food photos, nothing that needs their own voice). Results are as reported and often not tied to AI alone.`,
    hub: ['/finding-customers/', 'Finding customers, quoted'], extra: ['/jobs/writing-and-email/', 'Writing and email'], examples: (cbIndep.length ? cbIndep : cb).slice(0, 3) });
  const pb = priceBusinesses(), pbIndep = pb.filter(u => isIndependent(u)), pN = k => priceGroups().find(g => g.key === k).rows.length;
  qs.push({ key: 'can-ai-help-with-pricing-costing-supplier-bills', q: 'Can AI help me with pricing, food or job costing, and supplier bills?',
    a: `${plural(pb.length, 'entry says', 'entries say')} how the business uses AI on its prices and costs. ${pN('costing')} describe costing recipes, products or jobs (a restaurant's plate-costing model built with Claude from vendor invoices, whose checks caught 3 oz of pepper written where the chef uses about 3 grams; a Pittsburgh landscaper that found labor running about 10% above what it had been pricing); ${pN('pricing')} describe setting or quoting prices (a competitor menu-price check before a price update, one shared price list for a chatbot, quote form and phone agent); ${pN('bills')} describe checking supplier bills and vendor prices (a vegan cheese maker that clawed back carrier overcharges after Claude read a year of invoices against the contract, per Fast Company); and ${pN('kept-human')} say where pricing decisions stay with a person. ${plural(pbIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/prices-and-costs/', 'Prices and costs, quoted'], extra: ['/costs/', 'What the AI tools cost'], examples: (pbIndep.length ? pbIndep : pb).slice(0, 3) });
  
  const bg = bookkeepingGroups(), bb = bookkeepingBusinesses(), bbIndep = newestFirst(bb.filter(u => isIndependent(u))), bN = k => bg.find(g => g.key === k).rows.length;
  qs.push({ key: 'can-ai-help-with-bookkeeping-invoices-and-payroll', q: 'Can AI help me with bookkeeping, invoices and payroll?',
    a: `${plural(bb.length, 'entry says', 'entries say')} how the business uses AI on its books, bills or payroll. ${bN('invoices')} describe invoices and receipts (a family farm photographs receipts into a Claude assistant that logs GST and splits farm and household books; a contractor's Microsoft Copilot agent prefills GL codes for project-manager review in Teams); ${bN('bookkeeping')} describe bookkeeping, bank reconciliation and Xero or QuickBooks workflows; ${bN('payroll')} describe payroll and timecards (a pasta maker's Claude agent checks Square hours against the pay award and generates a payroll file); and ${bN('oversight')} note where a person, bookkeeper or CPA stays in the loop. ${plural(bbIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/bookkeeping-and-payroll/', 'Bookkeeping and payroll, quoted'], extra: ['/prices-and-costs/', 'Prices and costs'], examples: (bbIndep.length ? bbIndep : bb).slice(0, 3) });
  const ig = inventoryGroups(), ib = inventoryBusinesses(), ibIndep = newestFirst(ib.filter(u => isIndependent(u))), iN = k => ig.find(g => g.key === k).rows.length;
  qs.push({ key: 'can-ai-help-with-inventory-reordering-and-suppliers', q: 'Can AI help me track inventory, reorder stock and deal with suppliers?',
    a: `${plural(ib.length, 'entry says', 'entries say')} how the business uses AI on inventory, reordering and suppliers. ${iN('tracking')} describe tracking stock and par levels (a café custom GPT that reads a photo of a paper inventory sheet and returns a store-by-store shopping list; a Toast POS that auto-marks dishes out of stock when a shared ingredient runs out); ${iN('forecasting')} describe forecasting demand and reorder points (Square AI across 13,000 SKUs, Shopify AI plus Gemini in Sheets, Claude connected to Lightspeed Retail POS); ${iN('suppliers')} describe supplier emails, vendor price checks and sourcing; and ${iN('limits')} say where an inventory tool did not fit — including a hardware store owner who abandoned a $79/month AI inventory optimizer after two months because it wanted 14,000 SKUs scanned by two employees. ${plural(ibIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/inventory-and-suppliers/', 'Inventory and suppliers, quoted'], extra: ['/prices-and-costs/', 'Prices and costs, quoted'], examples: (ibIndep.length ? ibIndep : ib).slice(0, 3) });

    const eg = estimateGroups(), eb = estimateBusinesses(), ebIndep = newestFirst(eb.filter(u => isIndependent(u))), eN = k => eg.find(g => g.key === k).rows.length;
  qs.push({ key: 'can-ai-help-with-quotes-estimates-and-proposals', q: 'Can AI help me write quotes, estimates and proposals faster?',
    a: `${plural(eb.length, 'entry says', 'entries say')} how the business uses AI on quotes, estimates or proposals. ${eN('drafting')} describe drafting quotes faster (an auto body shop turning ten photographed paper quote pads into an editable ChatGPT template for staff; a Vancouver electrician quoting six jobs a day from video calls; a roofer emailing three-tier photo estimates from the driveway); ${eN('instant')} describe instant WhatsApp, web or phone quoting and estimate booking; ${eN('proposals')} describe client proposals and comparing vendor quotes; and ${eN('checking')} highlight checking labor and material pricing and keeping final sign-off human. ${plural(ebIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/quotes-and-estimates/', 'Quotes and estimates, quoted'], extra: ['/prices-and-costs/', 'Prices and costs, quoted'], examples: (ebIndep.length ? ebIndep : eb).slice(0, 3) });
  const emg = emailGroups(), emb = emailBusinesses(), embIndep = emb.filter(u => isIndependent(u));
  const emN = k => emg.find(g => g.key === k).rows.length;
  qs.push({ key: 'can-ai-handle-my-business-email-and-inbox', q: 'Can AI handle my business email, inbox and customer replies?',
    a: `${plural(emb.length, 'entry describes', 'entries describe')} how real small businesses use AI on email and their inbox: ${emN('drafting')} draft customer replies or turn voice notes into emails; ${emN('triage')} sort, summarize or pull invoices out of the inbox; ${emN('outreach')} speed up outreach, follow-up flows or newsletters; and ${emN('approval')} highlight keeping a person on the Send button before anything goes out. ${plural(embIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/email-and-inbox/', 'Email and inbox, quoted'], extra: ['/human-in-the-loop/', 'What owners still approve'], examples: (embIndep.length ? embIndep : emb).slice(0, 3) });
  const sb = schedulingBusinesses(), sbIndep = newestFirst(sb.filter(u => isIndependent(u)));
  const sG = Object.fromEntries(schedulingGroups().map(g => [g.key, g.rows.length]));
  const sN = k => plural(sG[k] || 0, 'entry', 'entries');
  qs.push({ key: 'can-ai-handle-appointments-bookings-and-staff-schedules', q: 'Can AI handle my business appointments, bookings and staff schedules?',
    a: `${plural(sb.length, 'entry says', 'entries say')} how the business uses AI on scheduling and bookings. ${sN('booking')} describe booking customer appointments, viewings or service jobs directly onto Google Calendar or field-service software; ${sN('rescheduling')} describe recovering abandoned online bookings, rescheduling and catching late-client calls; ${sN('staff')} describe drafting staff shifts, spotting schedule conflicts and building kitchen prep schedules; and ${sN('approval')} highlight keeping a manager approving job-board or roster changes. ${plural(sbIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/scheduling-and-bookings/', 'Scheduling and bookings, quoted'], extra: ['/jobs/booking-and-scheduling/', 'All booking and scheduling entries'], examples: (sbIndep.length ? sbIndep : sb).slice(0, 3) });
  const ph = phoneBusinesses(), phIndep = ph.filter(u => isIndependent(u)), phG = phoneGroups();
  const phN = k => phG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ id: 'phone-answering', q: 'Can AI answer my business phone and take calls or orders?',
    a: `${ph.length} entries here describe how small businesses use AI on the phone: ${phN('orders-and-bookings')} show taking takeout orders or booking jobs directly; ${phN('missed-and-overflow')} show catching missed, rush or after-hours calls; ${phN('human-handoff')} show keeping a person on handoffs and sensitive calls; and ${phN('setbacks-and-pushback')} document where owners turned an AI phone agent off or changed policy after customer pushback. ${plural(phIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/phone-answering/', 'Phone answering, quoted'], extra: ['/jobs/phone-answering/', 'All phone answering entries'], examples: (phIndep.length ? phIndep : ph).slice(0, 3) });
  const sup = supportBusinesses(), supIndep = sup.filter(u => isIndependent(u)), supG = supportGroups();
  const supN = k => supG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ key: 'can-ai-handle-customer-service-returns-and-reviews', q: 'Can AI handle customer service, FAQs, returns and online reviews?',
    a: `${sup.length} entries here describe how small businesses use AI in customer service and reviews: ${supN('answering-questions')} answer FAQs, chat, WhatsApp or customer-care emails; ${supN('reviews-and-feedback')} reply to Google or Yelp reviews, send review requests or mine feedback; ${supN('returns-and-complaints')} cover returns workflows, complaint replies and pushback; and ${supN('human-oversight')} show keeping a person in charge of refunds and upset customers. ${plural(supIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/customer-service-and-reviews/', 'Customer service and reviews, quoted'], extra: ['/customer-reactions/', 'How customers reacted'], examples: (supIndep.length ? supIndep : sup).slice(0, 3) });
  const sop = sopsBusinesses(), sopIndep = sop.filter(u => isIndependent(u)), sopG = sopsGroups();
  const sopN = k => sopG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ key: 'can-ai-write-sops-checklists-and-staff-training', q: 'Can AI write SOPs, checklists and staff training materials for a small business?',
    a: `${sop.length} entries here describe how small businesses use AI for SOPs, checklists and staff training: ${sopN('handbooks-and-checklists')} draft employee handbooks, checklists, HR policies or unified SOP knowledge bases; ${sopN('onboarding-new-hires')} build new-hire onboarding plans, handbook Q&A bots or step-by-step trackers; ${sopN('coaching-and-learning')} turn call logs, activity data or business books into team coaching and audio summaries; and ${sopN('human-review-and-standards')} keep HR reviewers, owners and staff in charge of policies and rollout. ${plural(sopIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/training-and-sops/', 'Training and SOPs, quoted'], extra: ['/rolling-it-out/', 'Rolling it out to staff'], examples: (sopIndep.length ? sopIndep : sop).slice(0, 3) });
  const cmp = complianceBusinesses(), cmpIndep = cmp.filter(u => isIndependent(u)), cmpG = complianceGroups();
  const cmpN = k => cmpG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ key: 'can-ai-help-with-contracts-permits-and-compliance', q: 'Can AI help a small business with contracts, permits, licenses and compliance paperwork?',
    a: `${cmp.length} entries here describe how small businesses use AI on contracts, permits and compliance paperwork: ${cmpN('permits-licenses-and-grants')} navigate permits, licenses or grant applications; ${cmpN('contracts-and-invoice-audits')} flag red flags in legal docs, check legal rules or audit carrier bills against signed contracts; ${cmpN('regulations-and-retailer-compliance')} read retailer delivery PDFs, complete organic paperwork, draft state-required procedures or watch local rules; and ${cmpN('human-review-and-sign-off')} keep owners and outside reviewers on final sign-off. ${plural(cmpIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/contracts-and-compliance/', 'Contracts and compliance, quoted'], extra: ['/human-in-the-loop/', 'What owners still approve'], examples: (cmpIndep.length ? cmpIndep : cmp).slice(0, 3) });
  const web = websiteBusinesses(), webIndep = web.filter(u => isIndependent(u)), webG = websiteGroups();
  const webN = k => webG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ key: 'can-ai-build-or-update-my-website-or-online-store', q: 'Can AI build or update my small business website or online store?',
    a: `${web.length} entries here describe how small businesses use AI on their websites and online stores: ${webN('building-and-rebuilding-websites')} built, rebuilt or redesigned their business website; ${webN('online-stores-and-store-fixes')} built, rebuilt or fixed an online store or its pages; ${webN('prototypes-site-features-and-ai-search')} prototyped a new site, added site features or made a site readable to AI assistants; and ${webN('checking-and-finishing-with-people')} had a developer, staff or the owner check or finish the AI's website work. ${plural(webIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/websites-and-online-stores/', 'Websites and online stores, quoted'], extra: ['/built-their-own/', 'Built their own tools'], examples: (webIndep.length ? webIndep : web).slice(0, 3) });
    const pho = photoBusinesses(), phoIndep = pho.filter(u => isIndependent(u)), phoG = photoGroups();
  const phoN = k => phoG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ key: 'can-ai-help-with-photos-and-images', q: 'Can AI help my small business with photos and images?',
    a: `${pho.length} entries here describe how small businesses use AI with photos and images: ${phoN('reading-photos-to-diagnose-estimate-and-count')} send AI a photo to diagnose a problem, estimate a job or count stock; ${phoN('photos-of-paperwork-receipts-and-stock')} turn photos of paperwork, receipts or merchandise into lists and records; ${phoN('product-photos-posters-mockups-and-staging')} make or clean up product photos, posters, event images and mock-ups or stage listing photos; and ${phoN('where-ai-photos-failed-or-drew-backlash')} report AI photos that failed or drew customer backlash, or keep real photos. ${plural(phoIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/photos-and-images/', 'Photos and images, quoted'], extra: ['/finding-customers/', 'Finding customers'], examples: (phoIndep.length ? phoIndep : pho).slice(0, 3) });
  const men = menuBusinesses(), menIndep = men.filter(u => isIndependent(u)), menG = menuGroups();
  const menN = k => menG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ key: 'can-ai-help-with-menus-and-recipes', q: 'Can AI help my small food business with menus and recipes?',
    a: `${men.length} entries here describe how small businesses approach AI for menus and recipes: ${menN('developing-recipes-and-adapting-menus')} develop recipes or adapt them to dietary needs; ${menN('scaling-recipes-for-catering-and-classes')} scale recipes for catering, events or classes; ${menN('menu-prices-costs-and-recipe-records')} use AI for menu prices, dish costs or recipe records; and ${menN('writing-designing-and-updating-menus')} use it to write, design, update or answer questions about menus. ${plural(menIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/menus-and-recipes/', 'Menus and recipes, quoted'], extra: ['/inventory-and-suppliers/', 'Inventory and suppliers'], examples: (menIndep.length ? menIndep : men).slice(0, 3) });
  const fa = farmBusinesses(), faIndep = fa.filter(u => isIndependent(u)), faG = farmGroups();
  const faN = k => faG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ key: 'how-are-small-farms-using-ai', q: 'How are small farms using AI?',
    a: `${fa.length} entries here come from farms, orchards, vineyards, dairies and growers: ${faN('crop-records-field-data-and-forecasts')} use AI for crop records, field data or harvest forecasts; ${faN('farm-books-bills-and-margins')} use it for farm books, bills, stock counts or margins; and ${faN('selling-what-the-farm-produces')} use it to find buyers, price or promote what they produce. ${plural(faIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/farms-and-growers/', 'Farms and growers, quoted'], extra: ['/type/makers/', 'Makers and producers'], examples: (faIndep.length ? faIndep : fa).slice(0, 3) });
  const re = rentalBusinesses(), reIndep = re.filter(u => isIndependent(u)), reG = rentalGroups();
  const reN = k => reG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ key: 'how-do-small-landlords-use-ai', q: 'How do small landlords use AI?',
    a: `${re.length} entries here come from landlords, letting agents, property managers and holiday-rental owners: ${reN('rental-enquiries-viewings-and-leasing')} use AI to answer rental enquiries and book viewings; ${reN('tenant-messages-repairs-and-maintenance')} use it for tenant messages, repairs or maintenance; ${reN('rent-bills-paperwork-and-owner-reports')} use it for rent, bills, paperwork, owner reports or deals; and ${reN('holiday-and-short-term-rentals')} use it for guest messages and bookings in holiday or short-term rentals. ${plural(reIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/landlords-and-rentals/', 'Landlords and rentals, quoted'], extra: ['/type/rentals/', 'Landlords and rentals'], examples: (reIndep.length ? reIndep : re).slice(0, 3) });
  const tr = tradeBusinesses(), trIndep = tr.filter(u => isIndependent(u)), trG = tradeGroups();
  const trN = k => trG.find(g => g.key === k)?.rows.length || 0;
  qs.push({ key: 'how-do-contractors-and-tradespeople-use-ai', q: 'How do contractors and tradespeople use AI?',
    a: `${tr.length} entries here come from contractors and trades (plumbers, HVAC and electrical shops, roofers, landscapers, builders and more): ${trN('phone-calls-leads-and-bookings')} use AI to answer calls and book jobs; ${trN('quotes-estimates-and-proposals')} use it for quotes, estimates or proposals; ${trN('invoices-books-and-job-costing')} use it for invoices, books or job costing; ${trN('scheduling-dashboards-and-the-crew')} use it for scheduling, dashboards or the crew; and ${trN('customer-emails-and-marketing')} use it for customer emails and marketing. ${plural(trIndep.length, 'of them comes', 'of them come')} from a source independent of the AI vendor. Each is quoted from its entry and linked to its source.`,
    hub: ['/contractors-and-trades/', 'Contractors and trades, quoted'], extra: ['/type/trades/', 'Trades and home services'], examples: (trIndep.length ? trIndep : tr).slice(0, 3) });
return qs;
}
