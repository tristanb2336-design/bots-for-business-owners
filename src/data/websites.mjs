// "Websites and online stores": entries whose own text says the business uses AI to build, rebuild,
// redesign or prototype its website, build or manage an online store, fix or improve store pages,
// or add site features and content.
// Shared by /websites-and-online-stores/ and /websites-and-online-stores.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results
// (checked below at build time: a line that is not found word for word in its entry fails the build).
// Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    key: 'building-and-rebuilding-websites',
    name: 'Building or rebuilding the business website',
    intro: 'Owners who used AI coding help or an AI agent to build, rebuild or redesign their own business website, sometimes replacing a costly developer quote.',
    items: [
      [
        'salon-abandoned-booking-recovery-claude-hottie-hair',
        [
          "He rebuilt the company's website and booking flow with AI coding help (Claude), then added e-commerce-style abandoned-cart recovery for unfinished appointments — something he says most salons still lack."
        ]
      ],
      [
        'cave-holiday-rental-chatgpt-agent-bookings-press-leonards-lookout',
        [
          'Adrian Beadell started using ChatGPT earlier in the year for help building the WordPress website, and its use grew from there into an agent they named Scout.'
        ]
      ],
      [
        'watch-retailer-uses-chatgpt-and-claude-to-rebuild-brand-and-open-store-medium',
        [
          'ChatGPT and Claude are used across brand strategy, product development, building the website, marketing content, hiring materials and day-to-day operating processes.'
        ]
      ],
      [
        'pizza-food-truck-gemini-sheets-ai-payroll-website-uncle-gs-pizza',
        [
          "He rebuilt the whole website with AI; he says five years ago that would have been a $10,000 website he couldn't afford."
        ]
      ],
      [
        'online-boutique-meta-muse-agent-inbox-grant-email-cleanup-jaeluxe-shoetique',
        [
          'She said it rebuilt her website in about half an hour.'
        ]
      ],
      [
        'salon-claude-code-training-portal-recruiting-time-off-maximum-fx',
        [
          "a redesigned salon website with a 'Find Your Stylist' quiz that sends visitors to book, and a seasonal retail page guests order from."
        ]
      ],
      [
        'garage-door-claude-voice-agent-leads-job-stories-seaside-garage-door',
        [
          'He also used AI to add pages to his rebuilt website (now more than 180 pages) and to run cold email outreach, one of which led to a TV segment.'
        ]
      ]
    ]
  },
  {
    key: 'online-stores-and-store-fixes',
    name: 'Building, rebuilding and fixing online stores',
    intro: 'Building and managing a Shopify store, rebuilding a neglected store, and using the store platform\'s own AI assistant for code fixes and product-page features.',
    items: [
      [
        'sauce-starter-brand-chatgpt-claude-chrome-extension-pastacraft',
        [
          'Uses ChatGPT and Claude as a solo founder to organize information, develop content and build and manage her Shopify store without an outside agency (per her Entrepreneur Q&A).'
        ]
      ],
      [
        'solo-ecommerce-operator-claude-chatgpt-12-brands-lone-trail-alex-willen',
        [
          "After acquiring Lone Trail, a hunting-gear brand selling binocular harnesses, packs and other outdoor accessories, its Shopify site accounted for roughly 1% of sales; rather than shut it down, he used ChatGPT and Claude to rebuild the site and AI to help run Meta advertising, and in a recent 30-day period Shopify accounted for roughly 30% of Lone Trail's revenue."
        ]
      ],
      [
        'granola-brand-shopify-sidekick-store-fixes-little-red-wagon',
        [
          "Shopify Sidekick, the AI assistant built into the Shopify admin, edits the store's code for quick fixes such as a broken URL, adds features like a flavor toggle on the product page, makes product page variants and color scheme changes for review, and analyzes the store's sales data.",
          'She says Sidekick lets her use Shopify far beyond what she would have known how to do on her own, and because it already has her store\'s data, its analysis goes deeper than an outside AI tool limited to the files she uploads.'
        ]
      ],
      [
        'solo-skincare-brand-claude-chatgpt-market-research-ingredient-vetting-competitor-campaigns-medalist-skin',
        [
          'AI also pointed out website changes that would be obvious to user-interface experts but weren\'t to her: "Who knew that I just needed to move my free shipping banner from the bottom to the top?"',
          'Website fixes such as moving the free shipping banner to the top came from asking AI rather than hiring a consultant.'
        ]
      ]
    ]
  },
  {
    key: 'prototypes-site-features-and-ai-search',
    name: 'Website prototypes, site features and getting found by AI assistants',
    intro: 'Prototyping a new site, adding tools such as trackers and guides to a website, launching regional sites faster, and rebuilding a site so AI assistants can read it.',
    items: [
      [
        'portable-sink-manufacturer-claude-contracts-health-codes-rental-website-monsam',
        [
          'The company\'s old rental website meant answering the same questions by email over and over, so Dana used Claude to design and build a working prototype of a new site in an afternoon or two, complete with a contact form she can click through.',
          'Dana built a working prototype of a new rental website, with a clickable contact form, in an afternoon or two; "Something like that would have cost thousands of dollars," she says.'
        ]
      ],
      [
        'tamale-business-chatgpt-farmers-market-tracker',
        [
          'Wrote the code for a searchable farmers-market tracker on the company website, helps create social media content, and helps an owner whose second language is English write staff letters and messages.'
        ]
      ],
      [
        'local-newsroom-founder-ai-assisted-coding-newsletter-tool-voter-guide-planet-detroit',
        [
          "Ignaczak, the only technical person on the staff, started with a small AI-assisted coding experiment: showing Detroit's current air quality rating on the website.",
          "She went on to build a web tool that simplifies producing the site's email newsletter, an interactive voter guide for the November midterm elections, and a Civic Action Toolbox that shows readers how to act on what they read, such as writing to lawmakers or attending public meetings."
        ]
      ],
      [
        'local-events-publisher-codex-claude-code-sales-reports-site-launches-video-newscast-kidsoutandabout',
        [
          'Launching a new regional site went from about six weeks of one person\'s work to "about a day and a half" earlier in 2026, and now "four and a half hours"; she plans to go from 52 regions to 160 over 2027.'
        ]
      ],
      [
        'hvac-plumbing-servicetitan-claude-agents-technician-coaching-airworks-solutions',
        [
          'AirWorks also worked with CI Web Group (using its Hydra product) to make its website readable to AI assistants like ChatGPT, Claude and Google AI.',
          'Reports new inbound leads coming from both the rebuilt website and AI assistants including ChatGPT, Claude and Google AI.'
        ]
      ]
    ]
  },
  {
    key: 'checking-and-finishing-with-people',
    name: 'Checking AI website work and finishing it with people',
    intro: 'Where a developer recreated an AI-built site, staff checked changes on the live site, or the owner approves changes before they go live.',
    items: [
      [
        'family-bakery-claude-built-erp-orders-costing-production-brioche-and-company',
        [
          'The website was first built in Claude and then recreated by a developer.'
        ]
      ],
      [
        'bakery-claude-connector-orders-owner-runs-shop-from-chat-samarkand',
        [
          "The connector went through 121 automated checks on a copy of the site before launch, then staff checked it again on the live site."
        ]
      ],
      [
        'local-events-publisher-codex-claude-code-sales-reports-site-launches-video-newscast-kidsoutandabout',
        [
          '"Expect it to break," she says, and a person on her team still checks before anything new goes on the site.'
        ]
      ],
      [
        'online-boutique-meta-muse-agent-inbox-grant-email-cleanup-jaeluxe-shoetique',
        [
          'She said she still reviews and adjusts its work, and the agent does not make changes without her approval.'
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function websiteGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('websites.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('websites.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function websiteRows() { return websiteGroups().flatMap(g => g.rows); }
export function websiteBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of websiteRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
