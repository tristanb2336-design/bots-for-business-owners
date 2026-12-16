// "Finding and keeping customers": entries whose own text says the business uses AI to bring customers in or back:
// following up and winning back past customers, listings, product descriptions and local search, social posts, flyers,
// newsletters and ads, and review replies, plus owners who say where they keep AI out of their marketing. Shared by
// /finding-customers/ and /finding-customers.md. Different from /jobs/writing-and-email/ (every writing task) and
// /money-results/ (any money figure): this page answers "can AI help me get more customers?". Picked by hand, but every
// line shown is copied verbatim from the entry's own job, story or results (checked below at build time: a line that
// is not found word for word in its entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  { key: 'follow-up', name: 'Following up and winning customers back',
    intro: 'Reaching customers who went quiet, following up after a visit or call, and chasing inquiries that stalled.',
    items: [
      ['hvac-electrical-contractor-ai-workflow-lapsed-customer-outreach-23-jobs-acadiana-comfort-systems', ['The team built a shared workflow with AI to organize outreach to hundreds of customers who hadn\'t scheduled service in more than a year: the calls every owner knows they should make and almost none have time for.', '23 jobs booked and $4,500 brought in during the first two weeks of the outreach, per the op-ed.']],
      ['mattress-store-chatgpt-gemini-customer-follow-up-video-content-live-well', ['ChatGPT and Gemini keep track of each customer\'s earlier conversations in the store and over the phone and help the owner draft follow-up emails in his own voice', 'Mattresses have a long sales cycle and few repeat buyers, and national brands sell direct online with far bigger budgets.']],
      ['landlord-ai-voice-leasing-agent-virtual-staging-jennifer-beadles', ['follow-up emails and texts chase anyone who stalls', 'She also uploads listings to Zillow by hand so inquiries land in her own inbox and flow into the same automated follow-up.', 'She says the system gets units leased in under a week, and one unit leased in a single day.']],
    ] },
  { key: 'listings', name: 'Listings, product descriptions and local search',
    intro: 'Rewriting website pages, marketplace listings and product descriptions so the business shows up when people search, and checking how it performs in local search.',
    items: [
      ['contractor-chatgpt-seo-invoice-filing-beach-cities-builder', ['He used ChatGPT to rewrite SEO pages, metadata and keyword checks against searches like "remodels Redondo Beach."', 'He estimates inbound contacts are up about 25%, which he says translates to an additional six figures in gross revenue per year (per OpenAI Academy).']],
      ['florist-chatgpt-product-descriptions-handbook-simply-beautiful', ['She uses it to write brief, keyword-rich descriptions for arrangements on her website so the shop shows up when people search for flowers in Gilmer.', 'Writing product descriptions with ChatGPT "can save me hours and helps me move up in the search engine," Brandy says.']],
      ['office-supply-dealer-microsoft-copilot-meeting-summaries-product-descriptions-wist-business-supplies', ['Product descriptions with keywords: "Where it used to take maybe 40 minutes to complete a task like this, AI spits it out in seconds."']],
      ['restaurant-butcher-shop-gemini-google-business-profile-local-search-burger-and-butcher', ['Between shifts, the owner uses Gemini connected to the shop\'s Google Business Profile to track how the business performs in local Search and Maps, write weekend updates tied to neighborhood events, and look at regional flavor trends while planning a new breakfast program and take-home butcher counter offerings.']],
      ['functional-beverage-brand-chatgpt-sounding-board-ai-faire-listings-nano-banana-photos-pow-organics', ['Rufino asked AI to act as a consultant on his listings on Faire, the wholesale marketplace; it came back with rewritten listings, photography suggestions and other recommendations.', '305% year-over-year growth on Faire in the fourth quarter after he implemented the AI\'s listing recommendations (Business Insider says it confirmed the figure from a tracking document).']],
      ['solo-skincare-brand-claude-chatgpt-market-research-ingredient-vetting-competitor-campaigns-medalist-skin', ['AI also pointed out website changes that would be obvious to user-interface experts but weren\'t to her: "Who knew that I just needed to move my free shipping banner from the bottom to the top?"']],
      ['landlord-ai-voice-leasing-agent-virtual-staging-jennifer-beadles', ['Adding AI-staged furniture to listing photos increased showings by 50 percent in her own test.']],
    ] },
  { key: 'content', name: 'Social posts, flyers, newsletters and ads',
    intro: 'Captions and post ideas in the business\'s own voice, flyers and weekly ads, and ad campaigns aimed at buyers.',
    items: [
      ['jewelry-store-chatgpt-social-captions-ads-radiant', ['Ninety-nine percent of the store\'s Instagram captions are ChatGPT-generated, per the owner in INSTORE.', 'Weekly social plans, ads, radio spots and email blasts are drafted in the tones she requests.']],
      ['afro-hair-salon-gemini-gem-social-media-strategy-hba-studio', ['Growth depends on reaching new customers, but she says her social posts had no clear story or rationale behind them.', 'One post built on the Gem\'s strategy got 10 times the salon\'s usual views, with interactions from around the world, the founder says.']],
      ['one-man-flooring-firm-gemini-social-posts-six-years-job-data-grimley-flooring', ['He gives Google Gemini a list of topics his customers might care about and asks it for fresh angles; once he approves one, it writes the post.']],
      ['holiday-decor-brand-chatgpt-product-line-inventory-black-paper-party', ['She trained ChatGPT on past Instagram captions and campaigns so it writes in the brand\'s "rich auntie" tone.']],
      ['grocery-store-meta-muse-weekly-ad-schedules-payroll-mulholland-grocery', ['Weekly ad: about 15 minutes, down from a couple of hours of typing items in by hand (owner\'s account).']],
      ['pasta-omakase-chef-chatgpt-plus-flyers-inventory-domi', ['A pop-up flyer that one Instagram quote put at $500 was done by him with the chatbot.']],
      ['florist-gemini-sales-analysis-marketing-spedales', ['In 2025 he used Gemini to analyze sales data and found customers were spending less, then moved to AI-run Google Ads campaigns aimed at buyers ready to purchase.', 'Ads no longer need daily manual tweaking, which he calls a huge time saving.']],
    ] },
  { key: 'reviews', name: 'Replying to reviews',
    intro: 'Drafting replies to Google, Yelp and delivery-app reviews, with the owner checking before anything is posted.',
    items: [
      ['cafe-owner-mamong-ai-agent-drafts-review-replies-dough-house', ['Review replies that used to take a back seat to making drinks and serving customers now get drafted when she asks, and posted once she checks them.']],
      ['vietnamese-restaurant-owner-uses-gemini-for-emails-reviews-and-contracts-saigon-sisters', ['Google\'s Gemini drafts email campaigns and social media posts, takes notes in meetings, writes replies to customer reviews and emails']],
      ['pizzeria-chatgpt-toast-export-weekly-ticket-time-report-old-scratch-pizza', ['Writing samples loaded into ChatGPT and Claude are used to draft social posts, email promotions and replies to Google and Yelp reviews in the brand\'s voice']],
    ] },
  { key: 'kept-out', name: 'Where owners keep AI out of their marketing',
    intro: 'Owners who draw a line: no AI food photos, no AI in work that needs their own voice, and personal touches they keep by hand.',
    items: [
      ['restaurant-ai-photo-fryer-troubleshooting-flyers-aura-kitchen-and-bar', ['The restaurant also uses AI regularly for flyers and social media graphics, but not for food pictures.', 'It also reports local backlash to AI-generated food photos: the 119,000-member Columbia Foodies Facebook group bans them, which is why some restaurants keep AI to flyers and menus and use real photos of their food.']],
      ['pasta-omakase-chef-chatgpt-plus-flyers-inventory-domi', ['He draws the line at AI images of food: all of Domi\'s dishes are photographed by a friend for $175 a shoot.']],
      ['pizza-food-truck-gemini-sheets-ai-payroll-website-uncle-gs-pizza', ['He keeps it away from creative work that needs his real voice, and writes his weekly newsletter himself.', 'A year and a half earlier, an AI-made photo he posted drew backlash from locals online, who told him he could have hired an artist.']],
      ['jewelry-store-chatgpt-social-captions-ads-radiant', ['she still handwrites thank-you notes because she does not want AI to take the personal part out of the business']],
      ['brewery-chatgpt-junior-analyst-cfo-monthly-pl-vice-beer', ['He does not use it to design labels, write social posts or develop recipes, and stresses that every recommendation still needs human judgment about the local market.']],
    ] },
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function customerGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('customers.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('customers.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function customerRows() { return customerGroups().flatMap(g => g.rows); }
// Distinct businesses (an entry may appear in more than one group).
export function customerBusinesses() { return [...new Map(customerRows().map(r => [r.u.slug, r.u])).values()]; }
