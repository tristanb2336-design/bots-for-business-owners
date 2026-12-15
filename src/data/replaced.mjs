// "What AI replaced": entries whose own text says the AI took the place of a paid service, a paid tool or a planned
// hire, and entries whose owners say it did not replace anyone. Shared by /what-ai-replaced/ and /what-ai-replaced.md.
// Picked by hand, but every line shown is copied verbatim from the entry's own job, story or results (checked below at
// build time: a line that is not found word for word in its entry fails the build). Nothing is written or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  { key: 'answering-service', name: 'An answering service or call centre',
    intro: 'Owners who had paid for, or looked at, a third-party answering service or call centre and put an AI receptionist or phone agent on those calls instead.',
    items: [
      ['plumbing-hvac-podium-ai-employee-warner-super-service', ['Office manager Danielle Stewardson said the answering service charged by the minute and bills ran from about $800 to $1,500 every month.', 'Saved about $800–$1,500+ per month by dropping the answering service (per Podium\'s case study).']],
      ['tile-grout-ai-scheduling-assistant-books-estimates-grout-medic', ['Its answering service and chat vendor cost about $2,000 a month but could only take messages, so staff had to call people back and some homeowners booked a competitor in the meantime.']],
      ['hvac-plumbing-ai-after-hours-agent-air-one', ['After 5 p.m. and on weekends, calls used to roll to a third-party answering service that took messages but could not book into the shop\'s scheduling software.']],
      ['windows-doors-firm-arrow-ai-receptionist-after-seven-call-centres-getty-glass', ['Over ten years he tried seven call centres; some missed calls altogether, others read from stiff scripts.', 'The vendor says the service costs "a fraction" of what he was paying the call centres; no figure is given.']],
      ['plumber-ai-receptionist-emergency-triage-nicholls', ['The owner had looked at a receptionist and a daytime answering service before choosing an AI receptionist with a call flow built around plumbing emergencies.']],
    ] },
  { key: 'software', name: 'A paid tool, software or spreadsheets',
    intro: 'Owners who dropped a subscription, moved off software that had grown too expensive, or replaced spreadsheets with something the AI helped them build.',
    items: [
      ['hardware-store-chatgpt-plus-supplier-emails-hennessey', ['He dropped the $79/month inventory tool.']],
      ['office-supply-dealer-microsoft-copilot-meeting-summaries-product-descriptions-wist-business-supplies', ['The paid vehicle-maintenance monitoring subscription was replaced by AI checklists built from the truck models, and servicing goes to cheaper shops.']],
      ['salon-canva-glossgenius-captions-booking-marisol', ['She cancelled a separate $35/month copywriting tool.']],
      ['family-coffee-shop-gemini-sales-forecast-newsletter-henrys-house-of-coffee', ['Instead of paying for tracking software, he asked Gemini in everyday language to write custom code for a daily sales forecaster, and shared screenshots with it to troubleshoot errors.']],
      ['plumbing-company-podium-ai-employee-cloned-gm-voice-books-one-in-four-jobs-spicewood-plumbing', ['the monthly bill grew from about $1,800 to about $3,400 as features were added.', 'The company was already using Podium for phones and moved its field-service work there too']],
      ['vacation-rental-manager-ai-guest-messages-homely-stay', ['Enso Connect replaced five separate tools, according to the case study.']],
      ['bbq-restaurant-owner-builds-kitchen-operations-app-with-claude-zavalas-barbecue', ['A phone-friendly operations app, built with Claude Code, that replaced every spreadsheet in the business']],
    ] },
  { key: 'hire', name: 'A hire, a helper or an outside specialist',
    intro: 'Owners who say the AI meant they stopped paying a helper, did not make a planned hire, or did work in-house they would have paid someone for.',
    items: [
      ['solo-home-buying-investor-claude-replaced-marketing-bookkeeping-contractors-131-cash-home-buyers', ['Before the switch he was paying $2,500 a month for marketing and nearly $1,000 a month for a bookkeeper.']],
      ['restaurant-ai-phone-agent-silvios', ['The dedicated seasonal phone hire is no longer needed.']],
      ['charcuterie-shop-chatgpt-drafts-customer-email-replies-bohemian-picnics', ['She stopped paying the assistant she had hired the previous year to help with email.']],
      ['donut-shop-chatgpt-emails-social-graphics-dear-donut', ['Emails and social graphics done in about five minutes instead of paying a designer roughly $500 for five hours of work (the owner\'s comparison).']],
      ['auto-detailing-studio-marlie-ai-receptionist-229-leads-exclusive-paint-protection', ['He turned down a $60,000-a-year receptionist hire that would have replaced it.']],
      ['roofing-contractor-copilot-studio-scheduling-agent-dc-roofing', ['$100k+ a year saved in a planned new hire and training costs, Commuserv says, because the business no longer needs the full-time scheduler it was about to hire.']],
      ['metal-foundry-gemini-training-quality-manuals-anderson-foundries', ['Drafting the quality manuals in-house with Gemini, instead of hiring a specialized consultant, saves the team thousands of dollars, Google says (no exact figure).']],
      ['restaurant-group-claude-financial-projections-real-estate-documents-jester-concepts', ['The company still employs a bookkeeper and a CPA, but after it parted ways with its finance director in February 2026 it did not fill the position, and he says AI has "in some respects replaced that."']],
      ['hair-salon-ai-photo-stock-take-call-answering-fergal-doyle-hair', ['He says he no longer needs reception or operations management staff (per the April 2026 debate).']],
    ] },
  { key: 'not-people', name: 'Owners who say it did not replace anyone',
    intro: 'Owners who say plainly that the AI saves time or covers gaps but did not take anyone\'s job.',
    items: [
      ['florist-chatgpt-product-descriptions-handbook-simply-beautiful', ['"It\'s not replacing me, but it\'s definitely saving me time."']],
      ['waterfront-restaurant-calibrate-ai-phone-agent-15000-calls-booking-links-claudios', ['"None of it replaced a single person," the post says.']],
      ['plumbing-hvac-broccoli-ai-after-hours-overflow-calls-tuck-and-howell', ['using it for after-hours and overflow calls rather than replacing their CSRs.']],
      ['lettings-agency-ai-chatbot-qr-viewings-tenant-faq-notts-relocate', ['He says the system is not meant to replace admin staff, who stay involved.']],
      ['pool-company-builds-own-ai-phone-receptionist-mill-bergen-pools', ['"Our goal wasn\'t to replace employees.']],
      ['one-man-electrician-claude-admin-ad-tracking-40-to-150-hours-simon-barker', ['He says none of it replaced a person: "most of this work would never have been outsourced.']],
      ['bureka-shop-claude-code-back-office-inventory-sops-bake-forecasts-buba-bureka', ['He says none of it replaces the job of a restaurateur; freed from spreadsheets, he spends more time making people feel welcome.']],
    ] },
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function replacedGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('replaced.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('replaced.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function replacedRows() { return replacedGroups().flatMap(g => g.rows); }
