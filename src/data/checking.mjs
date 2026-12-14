// "Checking the AI's work": entries whose own text says how the owner or staff check what the AI produces (its numbers,
// analysis, quotes and answers), how they tested it before trusting it, and what mistakes they caught and changed.
// Shared by /checking-the-ai/ and /checking-the-ai.md. Different from /human-in-the-loop/, which is about who approves
// before something is sent: this page is about accuracy. Picked by hand, but every line shown is copied verbatim from
// the entry's own job, story or results (checked below at build time: a line that is not found word for word in its
// entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  { key: 'numbers', name: 'Checking its numbers and analysis',
    intro: 'Owners who trace figures back to the source, double-check a spreadsheet, cross-check one assistant against another, or correct prices and hours before they go out.',
    items: [
      ['blueberry-farm-claude-desktop-ten-year-data-dashboard-weekly-audit-norris-blueberry-farms', ['She does not take its analysis on trust: "I audit the data my dashboard provides every week, also to find out where Claude gets the data from, because I have to make sure the origin of the data is correct."']],
      ['restaurant-owner-builds-claude-plate-costing-model-moznerova', ['Early mistakes shaped the rules: fuzzy matching paired "Sage" with "Sausage" and an AI guess at a wine price was off, so she replaced both with an explicit name map and the invoice price.', 'The checks caught a pasta recipe sheet listing 3 oz of pepper where the chef actually uses about 3 grams; as written the dish looked like a 33% food-cost problem, but with real weights it is about 13% of the delivery net price.']],
      ['brewpub-openai-dot-month-end-inventory-spreadsheet-south-of-shaw', ['Two minutes after he handed over the job, the dot reported it was done; he double-checked the work and says it was perfect, saving him "a solid hour" (one month-end run, October 2026).']],
      ['electrician-liveswitch-video-quotes-grok-bot-admin-vancity-electric', ['He corrects its numbers before the price goes out, for example telling it a breaker is overpriced or that a job it put at seven hours will take 10.']],
      ['shoe-store-cross-checks-ai-assistants-accounting-inventory-springfield-running-center', ['She drafts with one assistant, then takes the result into another to expand on it and check its accuracy.', 'She says cross-checking gives her more reliable information for the business.']],
      ['pizzeria-chatgpt-toast-export-weekly-ticket-time-report-old-scratch-pizza', ['To avoid made-up answers he uses column-specific wording, uploads a PDF version of the same CSV, keeps a prompt library, asks the AI to check its own work, and uses Perplexity when he needs sources for facts.']],
      ['landscape-company-ai-estimate-spreadsheet-to-client-proposal-geared-for-growing', ['It is good at translating line items into client language and spotting a quantity that doesn\'t match, but it also misses things, such as two different prices in the same proposal, and it sounds confident whether right or wrong.']],
      ['landscape-company-chatgpt-virtual-cfo-budget-landscape-endeavors', ['He is clear that it informs decisions rather than making them: "As business owners, we most likely know the right decision, but it\'s nice to have a double-check and backup of your thesis."']],
      ['wedding-planner-florist-gemini-catering-quotes-mood-boards-proposals-pollyanna-richter', ['First-draft floral proposals for weddings up to 12 months out start from a similar past wedding, her stem prices and her target margins; she verifies and finalizes each one.']],
      ['family-farm-claude-assistant-receipts-invoices-filed-overnight-pude-natural-farm', ['George\'s own estimate is that the models read receipts better than 99 per cent right; the reply-back, the category list, the duplicate check and the blurry-photo flag catch the rest.']],
    ] },
  { key: 'testing', name: 'Testing it before trusting it',
    intro: 'Businesses that ran checks before launch, kept testing against real data, had one assistant review another, or set rules for what must be verified.',
    items: [
      ['hvac-plumbing-company-ai-built-servicetitan-dashboard-standup-summaries-debrief-app-genz-ryan', ['His warning is that AI can be wrong: set a "source of truth" and make the AI check its work against it.']],
      ['bakery-claude-connector-orders-owner-runs-shop-from-chat-samarkand', ['The connector went through 121 automated checks on a copy of the site before launch, then staff checked it again on the live site.']],
      ['engraving-shop-microsoft-copilot-grants-listings-let-it-be-company', ['The shop\'s rules: the tool drafts and the human ships, every fact, setting and number is verified (test laser settings on scrap, because AI will invent them), and customer relationships stay personal.']],
      ['lawn-care-owner-jobber-ai-receptionist-catches-missed-calls-perfect-pass', ['In testing it sometimes got names and street addresses wrong, so he listens to the recordings and calls back.']],
      ['flooring-blinds-shop-claude-built-voice-quoting-app-floors-2-go', ['The system is still being tested: a staff member is training Flondo on years of data from completed jobs, which will take at least three months, so the business can stress-test its outputs and cut the risk of costly mistakes.']],
      ['bakery-claude-codex-built-crm-dashboards-invoicing-hobbs-house-bakery', ['Different assistants review each other\'s work: one builds a feature while another checks the code, looks for mistakes or runs security reviews.']],
      ['pool-company-builds-own-ai-phone-receptionist-mill-bergen-pools', ['His lessons: it has to know the business\'s own language and priorities, it has to know when to bring in an employee, and "building an AI receptionist isn\'t a one-time installation. It requires testing, reviewing conversations, correcting mistakes, and adapting to changing business needs."']],
    ] },
  { key: 'mistakes', name: 'Mistakes they caught, and what they changed',
    intro: 'Wrong answers, wrong quotes, surprise bookings and bad forecasts that owners report, and how they fixed or reined in the AI afterwards.',
    items: [
      ['restaurant-chef-ai-ice-cream-formula-recipe-book-invoices-one-by-spork', ['The cooking advice is less reliable: asked how to prepare a delicate whitefish mousse, the AI suggested unmolding it, vacuum-sealing it and cooking it at 160 degrees Fahrenheit, which he says was too hot and would have ruined its shape, so he cooked it in its mold at a lower temperature instead.']],
      ['local-events-publisher-codex-claude-code-sales-reports-site-launches-video-newscast-kidsoutandabout', ['Early tries went badly: two years ago, when she asked an AI tool for a list of private schools in San Jose, "it would make up a whole lot of private schools in San Jose."', 'The newscast nearly went wrong: about two weeks before the interview the scripts suddenly turned "wooden" and "not how I say things"; she thinks the model changed and reworked the process.']],
      ['caravan-park-parkpa-ai-receptionist-5569-calls-289-bookings-stanthorpe-holiday-park', ['"Early on, the AI sometimes gave the wrong answer, and almost every time it was because we hadn\'t trained it on that topic yet," Amanda Dempster writes.']],
      ['window-cleaner-ai-agent-instant-quotes-whatsapp-earned-autonomy-smart-water', ['"We went a bit big bang at the start, and we got a couple of quotes wrong," he writes; under-quotes cost a bit of money and over-quotes lost a couple of clients.']],
      ['auto-detailing-studio-marlie-ai-receptionist-229-leads-exclusive-paint-protection', ['With Marlie, a customer once showed up for a job the AI had booked that he did not know about; because the team is small and does not want surprise arrivals, he turned open booking back down and wants calendar-aware booking he can trust before turning it up again.']],
      ['bureka-shop-claude-code-back-office-inventory-sops-bake-forecasts-buba-bureka', ['Bake quantities are suggested from POS sales history and the weather forecast (a rainy day once got it wrong).']],
      ['family-orchard-meta-muse-frost-data-weather-briefing-bennett-orchards', ['He corrects the briefing when a forecast is off, so it sharpens over time.']],
      ['roofing-contractor-copilot-studio-scheduling-agent-dc-roofing', ['The agent learns the business rules by being corrected when it gets them wrong.']],
      ['catering-venue-chatgpt-claude-checklists-recipe-scaling-arlingtons', ['Accuracy, he notes, hinges on clean inputs; he catches mistakes when his prompt is wrong.']],
    ] },
  { key: 'whose-job', name: 'Whose job it is to catch mistakes',
    intro: 'Owners and instructors who say plainly that the AI will get things wrong and that checking it is the owner\'s job.',
    items: [
      ['plumbing-heating-custom-ai-assistant-plans-report-invoices-jades-heating', ['"At the end of the day, if there\'s a mistake, it\'s because I didn\'t catch it."']],
      ['pasta-omakase-chef-chatgpt-plus-flyers-inventory-domi', ['"You got to read out and look over everything. It\'s going to make mistakes," he says.']],
      ['bookstore-ai-built-staff-dashboard-special-orders-naughty-dog-books', ['The instructor\'s warning: AI "really gets things wrong," so check its work the way you would a new employee\'s.']],
    ] },
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function checkingGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('checking.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('checking.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function checkingRows() { return checkingGroups().flatMap(g => g.rows); }
