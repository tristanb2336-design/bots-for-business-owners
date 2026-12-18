// "Bookkeeping, invoices and payroll": entries whose own text says the business uses AI for receipts, vendor or
// customer invoices, bank reconciliation, QuickBooks/Xero bookkeeping, or payroll and timecards, plus owners who say
// where a person, bookkeeper or CPA stays in the loop. Shared by /bookkeeping-and-payroll/ and /bookkeeping-and-payroll.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results (checked below at
// build time: a line that is not found word for word in its entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  { key: 'invoices', name: 'Invoices, receipts and filing',
    intro: 'Reading photographed receipts, coding vendor invoices to jobs or GL accounts, filing subcontractor bills and auditing carrier or supplier charges.',
    items: [
      ['family-farm-claude-assistant-receipts-invoices-filed-overnight-pude-natural-farm', [
        'George photographs each receipt at the counter and sends it in a chat to the farm assistant his family built with Claude.',
        'It reads the shop, date, total and GST, records it under a category from an agreed list (splitting receipts that cover more than one), keeps the farm and household books apart and replies with what it recorded.'
      ]],
      ['construction-contractor-microsoft-copilot-invoice-coding-agent-perry-contracting', [
        'Reads each vendor invoice, works out the right general-ledger code and job, prefills the entry, and sends it to the project manager for review in Microsoft Teams; approved invoices are imported into the accounting software automatically.'
      ]],
      ['contractor-chatgpt-seo-invoice-filing-beach-cities-builder', [
        'runs a script that reads subcontractor invoices from email and files each one in the right job folder.'
      ]],
      ['vegan-cheese-maker-claude-manus-shipping-invoice-audit-rebel-cheese', [
        'Reads a year of carrier invoices against the shipping contract to find overcharge patterns, then checks each new week\'s invoices for charges that don\'t match the contract so the team can claim credits.'
      ]],
      ['plumber-meta-muse-invoice-tagging-supplier-prices-aune-plumbing', [
        'Meta Muse, an AI agent with access to the owner\'s tools, read three years of Housecall Pro invoices and tagged customers for marketing, compared prices between two plumbing suppliers, flagged invoices with early-pay discounts, audited recurring subscriptions and replied to time-sensitive email while he was on a boiler job, with nothing sent without his say.'
      ]],
      ['bakery-chatgpt-invoicing-forecasting-allergens-bakery-de-stefano', [
        'ChatGPT, connected to his email and other apps, prepares the month\'s invoicing documents ready to forward to his accountant, collects and reads incoming invoices and scanned documents and checks them against bank movements, and helps run a production forecast built on five years of sales, weather, local events and holidays.'
      ]],
      ['brewpub-openai-dot-month-end-inventory-spreadsheet-south-of-shaw', [
        'His OpenAI dot, an always-on ChatGPT agent he named Lars, takes the end-of-month product counts his employees text him, matches them to supplier invoices in his email for pricing, pulls numbers from another system and fills in the spreadsheet for the accountants.'
      ]],
    ] },
  { key: 'bookkeeping', name: 'Bookkeeping, bank reconciliation and QuickBooks or Xero',
    intro: 'Connecting AI to accounting software, reconciling bank transactions against receipts and cutting down monthly back-office work.',
    items: [
      ['outdoor-gear-shop-claude-code-fourteen-systems-fieldtrip-supply', [
        'reconciles every bank transaction against Xero and finds the matching receipts in email'
      ]],
      ['craft-brewery-gemini-built-operating-system-red-barn-brewing', [
        'Sales reconciliation time has been cut by multiple hours each week.'
      ]],
      ['six-cafe-coffee-roaster-claude-weekly-brief-mothership-coffee', [
        'Pulls numbers from the point-of-sale system, QuickBooks, Slack and email into one consolidated view and serves as the leadership team\'s workspace for forecasting and weekly planning.'
      ]],
      ['solo-home-buying-investor-claude-replaced-marketing-bookkeeping-contractors-131-cash-home-buyers', [
        'Jandick says Claude now handles nearly every administrative task in his one-person real-estate investing business, from marketing to bookkeeping.',
        'Before the switch he was paying $2,500 a month for marketing and nearly $1,000 a month for a bookkeeper.'
      ]],
      ['solo-ecommerce-operator-claude-chatgpt-12-brands-lone-trail-alex-willen', [
        'Anthropic\'s Claude helps with bookkeeping, customer service, advertising and inventory across his 12 e-commerce brands'
      ]],
      ['plumbing-heating-custom-ai-assistant-plans-report-invoices-jades-heating', [
        'A custom AI assistant, set up by a local builder who ties it into the software a business already uses (QuickBooks, customer management apps, email, text messages and calendars), handles the office work an office manager used to do.'
      ]],
    ] },
  { key: 'payroll', name: 'Payroll, timecards and labor numbers',
    intro: 'Adding up timecards, checking breaks against pay awards, preparing payroll files and comparing payroll against actual jobs and P&Ls.',
    items: [
      ['pasta-maker-claude-gobot-admin-agent-marias-pasta', [
        'pulls staff hours from Square and checks breaks against the pay award to prepare a payroll file, and matches supplier invoices against live ERP data with a confidence score.',
        'Paul no longer re-keys staff hours by hand: a macro Claude wrote turns the checked hours into a file the payroll software accepts.'
      ]],
      ['grocery-store-meta-muse-weekly-ad-schedules-payroll-mulholland-grocery', [
        'adds up photographed employee timecards for payroll'
      ]],
      ['pizza-food-truck-gemini-sheets-ai-payroll-website-uncle-gs-pizza', [
        'the owner is teaching AI to run payroll'
      ]],
      ['landscaper-claude-estimates-labor-underpricing-qa-landscaping', [
        'Comparing truck GPS stops with payroll showed labor costs running about 10% higher than the company had been pricing, and the company plans to use that analysis to adjust its rates next year.'
      ]],
      ['brewery-chatgpt-junior-analyst-cfo-monthly-pl-vice-beer', [
        'Monthly profit-and-loss statements are uploaded to ChatGPT, which is asked to take on the role of CFO and review several months for trends and hold the owners accountable on spending and payroll.'
      ]],
    ] },
  { key: 'oversight', name: 'Keeping a person, bookkeeper or CPA in the loop',
    intro: 'Owners who use AI to prepare files, code bills or check numbers while keeping approvals, paying bills or a bookkeeper and CPA in place.',
    items: [
      ['restaurant-group-claude-financial-projections-real-estate-documents-jester-concepts', [
        'The finance director role, vacant since February 2026, was not refilled; a bookkeeper and CPA remain.'
      ]],
      ['construction-contractor-microsoft-copilot-invoice-coding-agent-perry-contracting', [
        'sends it to the project manager for review in Microsoft Teams; approved invoices are imported into the accounting software automatically.'
      ]],
      ['plumbing-heating-custom-ai-assistant-plans-report-invoices-jades-heating', [
        'Beus personally clicks "send" on every email and "pay" on every bill.'
      ]],
      ['shoe-store-cross-checks-ai-assistants-accounting-inventory-springfield-running-center', [
        'The owner and staff use AI assistants every day for accounting, inventory management, forecasting and fresh ideas, plus an image generator for visuals.'
      ]],
      ['family-social-club-chatgpt-work-grants-liquor-license-the-den', [
        'The team also uses it to think through partnerships and organize sales, inventory and accountant reports.'
      ]],
    ] },
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function bookkeepingGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('bookkeeping.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('bookkeeping.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function bookkeepingRows() { return bookkeepingGroups().flatMap(g => g.rows); }
export function bookkeepingBusinesses() { return [...new Map(bookkeepingRows().map(r => [r.u.slug, r.u])).values()]; }
