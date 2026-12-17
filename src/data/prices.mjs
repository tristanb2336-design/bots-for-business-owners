// "Prices, costs and supplier bills": entries whose own text says the business uses AI to work out what things cost
// (recipes, plates, products, jobs, margins), to set or quote prices, or to check supplier bills and vendor prices,
// plus owners who say where pricing decisions stay with a person. Shared by /prices-and-costs/ and /prices-and-costs.md.
// Different from /costs/ (what the AI tools themselves cost) and /money-results/ (any money figure): this page answers
// "can AI help me with pricing, costing and supplier bills?". Picked by hand, but every line shown is copied verbatim
// from the entry's own job, story or results (checked below at build time: a line that is not found word for word in
// its entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  { key: 'costing', name: 'Costing recipes, products and jobs',
    intro: 'Working out what a plate, a product, a job or a day actually costs, from invoices, recipes, payroll and the business\'s own records.',
    items: [
      ['restaurant-owner-builds-claude-plate-costing-model-moznerova', ['Claude reads the restaurant\'s mixed-format vendor invoices and undocumented recipes, turns them into clean tables (one price book and recipe units, including "a pinch"), drafts each Python step from her prompts and runs a daily sales summary.', 'The checks caught a pasta recipe sheet listing 3 oz of pepper where the chef actually uses about 3 grams; as written the dish looked like a 33% food-cost problem, but with real weights it is about 13% of the delivery net price.']],
      ['family-bakery-claude-built-erp-orders-costing-production-brioche-and-company', ['Claude helped build what the owners call their ERP: a single-file web app that handles orders, delivery scheduling, production planning, ingredient costing, inventory and a profit-and-loss view with charts.', 'She found that "an AI will cheerfully \'improve\' those rules unless you tell it not to," so the costing rules are written down and locked: packaging is costed per order, ingredient cost flows into the P&L exactly once, a complimentary order shows ₱0 revenue but keeps its ingredient cost, and a cancelled order drops out of sales but stays in production.']],
      ['landscaper-claude-estimates-labor-underpricing-qa-landscaping', ['Comparing truck GPS stops with payroll showed labor costs running about 10% higher than the company had been pricing, and the company plans to use that analysis to adjust its rates next year.']],
      ['bbq-restaurant-owner-builds-kitchen-operations-app-with-claude-zavalas-barbecue', ['It also sends a daily prep briefing, an end-of-day sales and food-cost summary and a weekly digest.', 'Food cost went from 50% to 26% in the best week, with a normal target of 33-35% (per the case study).']],
      ['dairy-farm-gemini-flash-agents-daily-margin-briefing-dream-winds-dairy', ['He tracks a measure he calls Static Variable Margin, which holds milk and feed prices fixed so changes reflect the herd rather than the market.', 'Each day\'s margin change is broken down by cause, with recommended actions.']],
      ['wedding-planner-florist-gemini-catering-quotes-mood-boards-proposals-pollyanna-richter', ['First-draft floral proposals for weddings up to 12 months out start from a similar past wedding, her stem prices and her target margins; she verifies and finalizes each one.']],
    ] },
  { key: 'pricing', name: 'Setting prices and quoting them consistently',
    intro: 'Checking prices against competitors before a price change, setting prices for a new business, and making sure every quote uses the same price list.',
    items: [
      ['quick-service-restaurants-chatgpt-paperwork-pricing', ['Before their August price update, ChatGPT compared categories against competitors and accounted for delivery-app markups.', 'The pricing analysis helped them avoid increases that would have made some products uncompetitive.']],
      ['home-kitchen-thai-restaurant-chatgpt-bangkok-rush', ['Researched neighborhoods and kitchen economics, found a legal home-kitchen permit path, turned health rules into checklists, set prices and packaging, drafted flyers and review replies, and keeps a daily to-do list.']],
      ['landscaper-claude-estimates-labor-underpricing-qa-landscaping', ['Owner Quinten O\'Dea told RuntimeWire it has used Claude since April to build estimates from scopes he dictates, checking them against supplier prices and past jobs before they go out.']],
      ['landscaping-ai-voice-receptionist-quote-calculator-taylor-landscaping', ['Off-the-shelf options had been quoted at £400 a month and up, so a developer, LGP.dev, built all three tools around one shared price list so the bot never quotes a different price from the website.']],
      ['flooring-blinds-shop-claude-built-voice-quoting-app-floors-2-go', ['It started in August as a tool that fills in a quote from an email inquiry, is trained on the trade\'s price lists and processes, and its key feature is a voice-only mode so staff create jobs and quotes by talking to it instead of typing.']],
      ['window-cleaner-ai-agent-instant-quotes-whatsapp-earned-autonomy-smart-water', ['Anything it can\'t price the same way as the website, such as a gutter clean, goes to Ash first, and the agent takes their answer back to the customer.']],
    ] },
  { key: 'bills', name: 'Checking supplier bills and vendor prices',
    intro: 'Reading invoices against contracts and recipes, spotting overcharges and price gaps between vendors, and matching bills to what was ordered.',
    items: [
      ['vegan-cheese-maker-claude-manus-shipping-invoice-audit-rebel-cheese', ['Reads a year of carrier invoices against the shipping contract to find overcharge patterns, then checks each new week\'s invoices for charges that don\'t match the contract so the team can claim credits.', 'Rebel Cheese used the AI tools to claw back overcharges from the carrier, according to Fast Company.', 'The $250,000 figure is what the company paid for shipping above plan, not the amount recovered.']],
      ['restaurant-owner-builds-claude-plate-costing-model-moznerova', ['It found a vendor price gap worth $1,400 to $2,100 a year, but she doesn\'t let it pick vendors because the cheaper one doesn\'t always have the item.']],
      ['family-bakery-claude-built-erp-orders-costing-production-brioche-and-company', ['For the first time the owners could check their supplier\'s billing against what their recipes actually call for.']],
      ['plumbing-heating-custom-ai-assistant-plans-report-invoices-jades-heating', ['Before he pays an invoice, it checks online competitors\' prices and tells him if he can find cheaper alternatives.']],
      ['sign-shop-chatgpt-codex-inventory-vendor-prices-sign-badgers', ['Tools built with Codex and ChatGPT track the shop\'s inventory and check vendors for pricing updates automatically, so the team can see the lowest vendor prices without comparing them by hand.']],
      ['pasta-maker-claude-gobot-admin-agent-marias-pasta', ['An always-on Claude agent the business calls Assunta, built on GoBot, processes bank direct credits, handles customers\' weekly standing-order changes by email, pulls staff hours from Square and checks breaks against the pay award to prepare a payroll file, and matches supplier invoices against live ERP data with a confidence score.']],
      ['brewpub-openai-dot-month-end-inventory-spreadsheet-south-of-shaw', ['His OpenAI dot, an always-on ChatGPT agent he named Lars, takes the end-of-month product counts his employees text him, matches them to supplier invoices in his email for pricing, pulls numbers from another system and fills in the spreadsheet for the accountants.']],
    ] },
  { key: 'kept-human', name: 'Where owners keep pricing decisions',
    intro: 'Owners who say the AI drafts and checks, but a person sets prices, picks vendors and pays the bills.',
    items: [
      ['restaurant-owner-builds-claude-plate-costing-model-moznerova', ['"AI can read, draft and suggest, but it doesn\'t get to make up a number," she says.', 'Pricing and vendor decisions stay with her and her chef.']],
      ['landscape-company-ai-estimate-spreadsheet-to-client-proposal-geared-for-growing', ['It is good at translating line items into client language and spotting a quantity that doesn\'t match, but it also misses things, such as two different prices in the same proposal, and it sounds confident whether right or wrong.', 'Every price, date and promise is still checked by a person; AI is not used to set prices or make field decisions.']],
      ['plumbing-heating-custom-ai-assistant-plans-report-invoices-jades-heating', ['Beus personally clicks "send" on every email and "pay" on every bill.']],
      ['family-bakery-claude-built-erp-orders-costing-production-brioche-and-company', ['"Claude is not allowed to touch them without asking me first."']],
    ] },
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function priceGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('prices.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('prices.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function priceRows() { return priceGroups().flatMap(g => g.rows); }
// Distinct businesses (an entry may appear in more than one group).
export function priceBusinesses() { return [...new Map(priceRows().map(r => [r.u.slug, r.u])).values()]; }
