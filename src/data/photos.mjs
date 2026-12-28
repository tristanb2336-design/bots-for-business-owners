// "Photos and images": entries whose own text says the business uses AI to read photos (to diagnose problems,
// price or estimate jobs, count stock, or turn paper records into lists), to make or edit product photos, posters,
// event images and mock-ups, or to stage listing photos, plus owners who say where AI photos failed or drew backlash.
// Shared by /photos-and-images/ and /photos-and-images.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results
// (checked below at build time: a line that is not found word for word in its entry fails the build).
// Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    key: 'reading-photos-to-diagnose-estimate-and-count',
    name: 'Reading photos to diagnose problems, estimate jobs and count stock',
    intro: 'Owners and staff who send AI a photo of a crop, a broken fryer, a kitchen, a roof or the stock shelves, and get back a diagnosis, a list of problems, a price or a stock count.',
    items: [
      [
        'farm-chatgpt-codex-greenhouse-bot-crop-disease-wfp-dacho-farm',
        [
          'When black spots appeared on harvested broccoli, he photographed them and asked ChatGPT whether it was a disease and what to do.'
        ]
      ],
      [
        'restaurant-ai-photo-fryer-troubleshooting-flyers-aura-kitchen-and-bar',
        [
          'When equipment acts up, the team takes a picture of it (in one case the fryer) and asks an AI assistant what is wrong, and fixes it themselves when they can before deciding to call a repair technician.'
        ]
      ],
      [
        'rotisserie-cafe-claude-brunch-kitchen-layout-manager-coaching-translation-shy-bird',
        [
          'He photographed the kitchen, pulled sales data, and wrote notes on where the cooks stood during a rush and what they reached for, then gave it all to Claude, along with feedback from his team, and asked why brunch was slow.'
        ]
      ],
      [
        'roofer-ai-photo-estimates-from-customer-driveway-rave-renovation',
        [
          "At each job he takes photos and, while still in the customer's driveway, loads them into an AI assistant without describing them.",
          'It points out the obvious problems it sees, sometimes things he had missed, and gives three prices he has set it up to base on his area: a cheap price, a middle-of-the-road price and an upscale price.'
        ]
      ],
      [
        'upholstery-cleaning-whatsapp-ai-quotes-maribel-clean',
        [
          'Greets customers on WhatsApp, asks for city and item details, prices a sofa from a photo, gives instant quotes, negotiates small discounts, understands voice notes and books the job, including between midnight and 5 AM.'
        ]
      ],
      [
        'hair-salon-ai-photo-stock-take-call-answering-fergal-doyle-hair',
        [
          'Staff photograph the colour bar and the open stock cupboards, upload the photos and ask the AI to do the stock take.',
          'The stock take used to be a two-person, two-hour job; team members now do it with AI from photos on a Tuesday morning.'
        ]
      ],
      [
        'hvac-plumbing-company-ai-built-servicetitan-dashboard-standup-summaries-debrief-app-genz-ryan',
        [
          "In the field, AI checks technicians' required photos, for example whether a furnace picture really shows the cover off and is clear enough, and can recognize an electrical panel subject to a national recall in a plumber's photo so a customer service rep can follow up with the homeowner."
        ]
      ]
    ]
  },
  {
    key: 'photos-of-paperwork-receipts-and-stock',
    name: 'Turning photos of paperwork, receipts and stock into lists and records',
    intro: 'Photographing paper inventory sheets, receipts, timecards, old quote pads or merchandise so AI can turn them into shopping lists, filed records, payroll totals, templates or reorder plans.',
    items: [
      [
        'cafe-custom-gpt-inventory-photo-to-shopping-list-coffee-and-kindness',
        [
          'A custom GPT called "C&K Inventory Manager" reads a photo of the paper inventory sheet staff fill in each day and returns a checkbox shopping list grouped by the store each item comes from (Sam\'s Club, Hannaford, Restaurant Depot and a local bakery supplier).'
        ]
      ],
      [
        'family-farm-claude-assistant-receipts-invoices-filed-overnight-pude-natural-farm',
        [
          'George photographs each receipt at the counter and sends it in a chat to the farm assistant his family built with Claude.',
          'The database refuses any category not on the list, the assistant checks for an entry from the same shop on the same day before recording, and it flags blurry photos and asks.'
        ]
      ],
      [
        'grocery-store-meta-muse-weekly-ad-schedules-payroll-mulholland-grocery',
        [
          "Meta's Muse agent (which he named Wally) builds the store's weekly ad from photos of the wholesaler catalog pages he has highlighted, updates the dates on the staff schedule he rewrites every two weeks, adds up photographed employee timecards for payroll, and writes Facebook and Instagram posts, such as offering to post about Thursday taco day."
        ]
      ],
      [
        'auto-body-shop-chatgpt-editable-quote-template-from-paper-pads-perfect-dash',
        [
          'Fed shop details and photos of ten past paper quotes into ChatGPT to build an editable repair-quote template that employees can fill out and send to customers, while the owner keeps final price review.'
        ]
      ],
      [
        'live-tour-chatgpt-work-event-listings-merch-inventory-atv-big-air-tour',
        [
          'For tour merchandise, she uploads photos of stock to ChatGPT Work, which builds an inventory spreadsheet, visual inventory page and reorder recommendations in under 15 minutes; she reviews and adjusts the numbers before sending the final order to her supplier.'
        ]
      ]
    ]
  },
  {
    key: 'product-photos-posters-mockups-and-staging',
    name: 'Product photos, posters, event images, mock-ups and listing staging',
    intro: 'Making or cleaning up product photos, turning the owner\'s own photos into posters, generating event images and mood boards, showing customers a paint color or wedding flowers before booking, and AI virtual staging of rental listings.',
    items: [
      [
        'boba-shop-chatgpt-canva-posters-menus-fruitea-boba-haus',
        [
          'The owner photographs her drinks and smoothie bowls, then has ChatGPT enhance the images and turn them into posters; she also uses it for menu designs and promotional videos, with Canva for design.',
          "She told CBC that creatives had quoted her $500 to $1,000 for a marketing package with photography and poster design, which a new shop couldn't afford yet."
        ]
      ],
      [
        'bakery-owner-claude-built-shift-sales-report-apps-chatgpt-calories-bakery-heidi',
        [
          'ChatGPT does research, calculations such as calories and salt for each bread, and cleans up the backgrounds of smartphone photos for the online shop and Instagram.',
          'He used to hire professional photographers for product photos.'
        ]
      ],
      [
        'functional-beverage-brand-chatgpt-sounding-board-ai-faire-listings-nano-banana-photos-pow-organics',
        [
          "He uses Nano Banana, Google's image model, to make product images that keep the brand looking current, and he has set up ChatGPT as a \"pseudo co-founder\": a sounding board he trains to push back on his ideas.",
          'Product images made with Nano Banana instead of paying for a photoshoot for every new product or season.'
        ]
      ],
      [
        'solo-ecommerce-operator-claude-chatgpt-12-brands-lone-trail-alex-willen',
        [
          "Anthropic's Claude helps with bookkeeping, customer service, advertising and inventory across his 12 e-commerce brands, OpenAI image tools replace photography and listing-design contractors, and ChatGPT and Claude helped rebuild Lone Trail's Shopify store alongside AI-assisted Meta ads."
        ]
      ],
      [
        'non-alcoholic-cocktail-maker-gemini-docs-campaigns-product-photos-suppliers-curious-elixirs',
        [
          "Uses Gemini in Google Docs to brainstorm marketing campaigns in the company's signature brand voice, and relies on Gemini to generate styled product photos and source high-quality ingredient suppliers."
        ]
      ],
      [
        'dairy-creamery-gemini-event-images-ice-cream-store-business-plan-hansens-dairy',
        [
          'Gemini made a branded social and ad image for the farm\'s "Very Dairy Christmas" event (a calf in a snowy scene with a Santa hat) when November photos weren\'t working, and helped write a business plan for buying an ice cream store, including checking the family\'s expectations for sales and traffic counts at that location.'
        ]
      ],
      [
        'spice-shop-gemini-inquiries-flyers-event-concepts-spice-suite',
        [
          "For an event at the Spice Suite marking America's 250th anniversary, she described the look she wanted (a bonfire, but upscale, like a cookout) and Gemini generated an image she could hand to her PR person."
        ]
      ],
      [
        'sole-trader-builder-gemini-voice-notes-to-customer-emails-paint-mockups-daniel-smoker',
        [
          "He also has it help write social posts and blogs for his website, and uses Gemini's image generation to make mock-ups so homeowners can see a paint colour before he starts."
        ]
      ],
      [
        'florist-chatgpt-notion-admin-wedding-visuals-florifera',
        [
          'She also uses AI to identify which flowers are in season and to generate visuals so couples can picture their wedding flowers before the day.'
        ]
      ],
      [
        'landlord-ai-voice-leasing-agent-virtual-staging-jennifer-beadles',
        [
          'Adding AI-staged furniture to listing photos increased showings by 50 percent in her own test.',
          'Her rule for the staging prompt is strict: add furniture without changing any hard surfaces, fixtures, flooring, windows or walls.'
        ]
      ]
    ]
  },
  {
    key: 'where-ai-photos-failed-or-drew-backlash',
    name: 'Where AI photos failed, drew backlash or owners keep real photos',
    intro: 'AI product photos that did not look right, AI-made food images that drew customer criticism, and owners who keep real photos of their food.',
    items: [
      [
        'granola-brand-shopify-sidekick-store-fixes-little-red-wagon',
        [
          "AI product photos failed: it couldn't keep multi-pack layouts the same across flavors, and its granola looked like oats."
        ]
      ],
      [
        'asian-grocery-chatgpt-licenses-translation-pricing-seoul-foods',
        [
          "In public it backfired: from June some local customers objected to the ChatGPT-made food images in the store's Facebook ads, and one regular told the Star Tribune she hasn't been back since.",
          'He now posts fewer AI images.'
        ]
      ],
      [
        'pizza-food-truck-gemini-sheets-ai-payroll-website-uncle-gs-pizza',
        [
          'An AI-made photo he posted drew backlash from locals online, so he now keeps AI out of creative work.'
        ]
      ],
      [
        'pasta-omakase-chef-chatgpt-plus-flyers-inventory-domi',
        [
          "He draws the line at AI images of food: all of Domi's dishes are photographed by a friend for $175 a shoot."
        ]
      ],
      [
        'donut-shop-chatgpt-emails-social-graphics-dear-donut',
        [
          'Graphics are built from photos of the real food to avoid misleading customers.',
          'The same article covers the backlash: the 119,000-member Columbia Foodies Facebook group bans AI-generated food photos, and a local food photographer argues owners should hire artists instead.'
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function photoGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('photos.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('photos.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function photoRows() { return photoGroups().flatMap(g => g.rows); }
export function photoBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of photoRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
