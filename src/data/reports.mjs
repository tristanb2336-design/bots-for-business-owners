// "Reports, dashboards and forecasts": entries whose own text says the business uses AI to turn its own data (POS
// sales, field-service software, spreadsheets, invoices, harvest records) into a dashboard, a report or an answer on
// demand, or a forecast or what-if model. Shared by /reports-and-dashboards/ and /reports-and-dashboards.md. Different
// from /built-their-own/ (any tool an owner built) and /checking-the-ai/ (how they check accuracy): this page answers
// "can AI make sense of my numbers?". Picked by hand, but every line shown is copied verbatim from the entry's own
// job, story or results (checked below at build time: a line that is not found word for word in its entry fails the
// build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  { key: 'dashboards', name: 'Dashboards built from their own data',
    intro: 'Owners and managers who pulled scattered numbers (POS, accounting, field-service software, years of harvest records) into one view, often built with an AI assistant rather than bought.',
    items: [
      ['hvac-plumbing-company-ai-built-hourly-servicetitan-kpi-dashboard-jays-heating-air-plumbing', ['Vaughan used AI to build a live KPI dashboard that pulls information directly from ServiceTitan and refreshes every hour, with its own view for each department.']],
      ['blueberry-farm-claude-desktop-ten-year-data-dashboard-weekly-audit-norris-blueberry-farms', ['Ellie Norris-Assmus uploaded the farm\'s order, sales and harvest data from the past 10 years to Claude desktop, Anthropic\'s AI assistant, built her own data analysis dashboard, and told it to find trends in production, nutrient use and harvests and to point out blind spots she might be missing.']],
      ['hvac-plumbing-company-ai-built-servicetitan-dashboard-standup-summaries-debrief-app-genz-ryan', ['An hourly dashboard from ServiceTitan data, built from a Python script AI wrote for a president who does not code.']],
      ['six-cafe-coffee-roaster-claude-weekly-brief-mothership-coffee', ['Pulls numbers from the point-of-sale system, QuickBooks, Slack and email into one consolidated view and serves as the leadership team\'s workspace for forecasting and weekly planning.', 'In-store margins rose to 22%, which she credits in part to tighter scheduling, ordering and inventory reporting.']],
      ['bookstore-ai-built-staff-dashboard-special-orders-naughty-dog-books', ['A dashboard she built with AI tracks book clubs and whether their books have been ordered, follows special orders from order to arrival to customer notice, and shows staff store and community events, rewards program details and maintenance issues.']],
      ['cake-studio-claude-code-order-system-bakery-buddy-marin-cake-studio', ['After building the usual dashboard, he noticed she didn\'t want to click through six pages to learn she was low on butter, so an assistant that answers from live data became the main feature.']],
    ] },
  { key: 'reports', name: 'Reports and answers on demand',
    intro: 'Month-end spreadsheets, weekly performance reports, client campaign reports, cost totals and plain-English questions about sales, produced in minutes instead of built by hand.',
    items: [
      ['local-events-publisher-codex-claude-code-sales-reports-site-launches-video-newscast-kidsoutandabout', ['With a summer data-science intern, the company built Vera, a chatbot that pulls each advertising campaign\'s results from Salesforce and the ad platforms into a database updated nightly, so sales reps get an editable campaign report in minutes.', 'Campaign reports that took hours are produced in minutes; the rewritten Vera runs for "a hundred dollars a year or so."']],
      ['vegetable-farm-chatgpt-fieldlark-spray-records-cover-crop-roi-a-and-m-farms', ['Totalling the cabbage fertility costs from a PDF of applications took about five minutes, against what he estimates would have been about four hours by hand.']],
      ['brewpub-openai-dot-month-end-inventory-spreadsheet-south-of-shaw', ['Two minutes after he handed over the job, the dot reported it was done; he double-checked the work and says it was perfect, saving him "a solid hour" (one month-end run, October 2026).']],
      ['plumbing-heating-custom-ai-assistant-plans-report-invoices-jades-heating', ['He fed an 88-page set of construction plans into the system, and it drafted in 15 minutes a report that would normally take 10 to 15 hours, detailing the required material and labor and listing discrepancies and questions to ask the architect; Beus said it was accurate.']],
      ['beard-care-brand-grok-bot-email-screening-weekly-reports-beardbrand', ['Weekly performance reports that used to be built by hand are now assembled by an agent.']],
      ['fashion-boutique-shopify-sidekick-returns-workflow-olivia-kate', ['Co-owner Steffen Boskma, who leads growth, data and performance marketing, found that answering a question about lifetime value, campaigns, discounts or returns used to mean building a full report.']],
      ['coffee-shop-ai-sales-questions-partners-coffee', ['Answers plain-English questions about sales data inside the POS, like year-over-year comparisons of menu items, so menu decisions are based on numbers instead of gut feel.']],
      ['family-gift-shops-square-ai-forecasts-handmade-candle-batches-comfortably-chic', ['Square AI, built into the Square dashboard, answers plain-English questions across about 13,000 SKUs: which items sell best, how a scent sells as a lotion versus as a candle, and year-over-year sales of each fall candle scent over the past four years, so the family can plan how many to make.']],
    ] },
  { key: 'forecasts', name: 'Forecasts and what-if models',
    intro: 'Daily sales forecasts, bake and production quantities, reorder amounts and the return on a decision, worked out from the business\'s own history. Forecasts can be wrong, as one bakery found on a rainy day.',
    items: [
      ['family-coffee-shop-gemini-sales-forecast-newsletter-henrys-house-of-coffee', ['Instead of paying for tracking software, he asked Gemini in everyday language to write custom code for a daily sales forecaster, and shared screenshots with it to troubleshoot errors.']],
      ['bakery-chatgpt-invoicing-forecasting-allergens-bakery-de-stefano', ['ChatGPT, connected to his email and other apps, prepares the month\'s invoicing documents ready to forward to his accountant, collects and reads incoming invoices and scanned documents and checks them against bank movements, and helps run a production forecast built on five years of sales, weather, local events and holidays.']],
      ['bureka-shop-claude-code-back-office-inventory-sops-bake-forecasts-buba-bureka', ['Bake quantities are suggested from POS sales history and the weather forecast (a rainy day once got it wrong).']],
      ['kids-clothing-brand-shopify-gemini-klaviyo-inventory-guava-jammies', ['She places more specific reorder quantities with her manufacturer using forecasts her bot generated.']],
      ['smoothie-chain-square-ai-forecast-ingredients-keva-juice', ['Answers questions about what sells, add-ons and average ticket in seconds, and helps forecast how much of a seasonal ingredient to buy and when to launch seasonal items.']],
      ['vegetable-farm-chatgpt-fieldlark-spray-records-cover-crop-roi-a-and-m-farms', ['The cover-crop ROI spreadsheet, built over a 45-minute lunch, estimated savings of $80 to $120 per acre on a 120-acre field after the costs of planting, watering, seed and inoculants.']],
    ] },
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function reportGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('reports.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('reports.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function reportRows() { return reportGroups().flatMap(g => g.rows); }
// Distinct businesses (an entry may appear in more than one group).
export function reportBusinesses() { return [...new Map(reportRows().map(r => [r.u.slug, r.u])).values()]; }
