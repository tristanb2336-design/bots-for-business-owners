// "Inventory, reordering and suppliers": entries whose own text says the business uses AI to track stock and par
// levels, forecast demand and reorder points, source suppliers or check vendor prices, plus where owners dropped an
// inventory tool or kept stock decisions human. Shared by /inventory-and-suppliers/ and /inventory-and-suppliers.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results (checked below at
// build time: a line that is not found word for word in its entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    "key": "tracking",
    "name": "Tracking stock, par levels and shopping lists",
    "intro": "Dashboards, phone-friendly ops apps, photo-to-shopping-list workflows and POS stock alerts that keep shelves and kitchens stocked without hand-updating spreadsheets.",
    "items": [
      [
        "miniatures-gift-shop-chatgpt-inventory-dashboard-tiny-things",
        [
          "A custom dashboard, built with ChatGPT, connects to the shop's existing inventory tools so the owners can see stock across more than a thousand products and keep their bestsellers on the shelves."
        ]
      ],
      [
        "bbq-restaurant-owner-builds-kitchen-operations-app-with-claude-zavalas-barbecue",
        [
          "A phone-friendly operations app, built with Claude Code, that replaced every spreadsheet in the business: inventory and par levels, live food cost, prep, staff scheduling, catering from first inquiry to invoice, and invoicing for the arena venues the restaurant cooks for."
        ]
      ],
      [
        "craft-brewery-gemini-built-operating-system-red-barn-brewing",
        [
          "Runs 'BarnKeepr', an in-house app Gemini helped write, that keeps real-time inventory, beer tax calculations, staff performance data, marketing results and event coordination in one place."
        ]
      ],
      [
        "cafe-custom-gpt-inventory-photo-to-shopping-list-coffee-and-kindness",
        [
          "A custom GPT called \"C&K Inventory Manager\" reads a photo of the paper inventory sheet staff fill in each day and returns a checkbox shopping list grouped by the store each item comes from (Sam's Club, Hannaford, Restaurant Depot and a local bakery supplier)."
        ]
      ],
      [
        "creperie-toast-ai-online-menu-stock-la-maracucha",
        [
          "Toast's built-in AI (described in the article as the POS system's own version of ChatGPT) answers restaurant-operations questions and automatically marks online-menu dishes out of stock when a shared ingredient runs out, so staff do not have to edit each dish by hand."
        ]
      ]
    ]
  },
  {
    "key": "forecasting",
    "name": "Forecasting demand and setting reorder points",
    "intro": "Using POS history, spreadsheets and built-in platform AI to decide how much to make or reorder before running out or overbuying.",
    "items": [
      [
        "smoothie-chain-square-ai-forecast-ingredients-keva-juice",
        [
          "Answers questions about what sells, add-ons and average ticket in seconds, and helps forecast how much of a seasonal ingredient to buy and when to launch seasonal items."
        ]
      ],
      [
        "kids-clothing-brand-shopify-gemini-klaviyo-inventory-guava-jammies",
        [
          "Shopify's built-in AI flags product performance, when to reorder and which products to scale; Gemini inside Google Sheets suggests custom tables and formulas for inventory forecasting; Klaviyo AI drafts email campaigns from live Shopify stock levels, including low-stock pushes."
        ]
      ],
      [
        "bike-shop-claude-lightspeed-pos-bridge-reports-reorder-points-cadence-cyclery",
        [
          "Claude, connected to the shop's live Lightspeed Retail POS data through a connector called Bridge, answers questions such as \"What's open in the service department?\" in seconds instead of the owner pulling reports, and on Bridge's Pro tier handles jobs like tagging customers and updating reorder points that used to take hours of staff time."
        ]
      ],
      [
        "family-gift-shops-square-ai-forecasts-handmade-candle-batches-comfortably-chic",
        [
          "Square AI, built into the Square dashboard, answers plain-English questions across about 13,000 SKUs: which items sell best, how a scent sells as a lotion versus as a candle, and year-over-year sales of each fall candle scent over the past four years, so the family can plan how many to make."
        ]
      ]
    ]
  },
  {
    "key": "suppliers",
    "name": "Sourcing suppliers, ordering and checking vendor prices",
    "intro": "Drafting supplier messages, comparing distributor prices, researching new vendors and avoiding retailer delivery chargebacks.",
    "items": [
      [
        "market-food-truck-ai-agent-back-office-holy-fish",
        [
          "An AI agent called Mavi handles purchasing, staff scheduling and cleaning lists, supplier messages and production planning, and keeps the sales and usage numbers.",
          "It orders stock from suppliers based on the portions needed for the next event, calls staff who forget to clock in, drafts job ads, and researches suppliers, such as temperature sensors for the fridges."
        ]
      ],
      [
        "sign-shop-chatgpt-codex-inventory-vendor-prices-sign-badgers",
        [
          "Tools built with Codex and ChatGPT track the shop's inventory and check vendors for pricing updates automatically, so the team can see the lowest vendor prices without comparing them by hand."
        ]
      ],
      [
        "plumber-meta-muse-invoice-tagging-supplier-prices-aune-plumbing",
        [
          "compared prices between two plumbing suppliers, flagged invoices with early-pay discounts, audited recurring subscriptions and replied to time-sensitive email while he was on a boiler job, with nothing sent without his say."
        ]
      ],
      [
        "non-alcoholic-cocktail-maker-gemini-docs-campaigns-product-photos-suppliers-curious-elixirs",
        [
          "relies on Gemini to generate styled product photos and source high-quality ingredient suppliers."
        ]
      ],
      [
        "hardware-store-chatgpt-plus-supplier-emails-hennessey",
        [
          "ChatGPT Plus drafts supplier emails from a dictated note, translates for Spanish-speaking contractors in voice mode, and turns dense manufacturer warranty language into plain-English return explanations."
        ]
      ],
      [
        "granola-brand-gemini-retailer-compliance-jamies-farm",
        [
          "Reads dense retailer delivery-guideline PDFs to avoid chargebacks, generates CSV files for shipping labels, writes spreadsheet formulas for inventory and cost-of-goods tracking, and finds themes in customer reviews."
        ]
      ]
    ]
  },
  {
    "key": "limits",
    "name": "Where owners dropped an inventory tool or kept it human",
    "intro": "Not every AI inventory pitch survives contact with a real storeroom or kitchen. These entries say where owners walked away or kept decisions in human hands.",
    "items": [
      [
        "hardware-store-chatgpt-plus-supplier-emails-hennessey",
        [
          "He abandoned a $79/month AI inventory optimizer after two months because it wanted every SKU scanned across about 14,000 items with two employees."
        ]
      ],
      [
        "watch-retailer-uses-chatgpt-and-claude-to-rebuild-brand-and-open-store-medium",
        [
          "He has not formally measured time or cost savings, and says inventory, a physical store and people remain essential."
        ]
      ],
      [
        "restaurant-owner-builds-claude-plate-costing-model-moznerova",
        [
          "Her point-of-sale inventory module needed every ingredient entered by hand and did not read invoices.",
          "Pricing and vendor decisions stay with her and her chef."
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function inventoryGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('inventory.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('inventory.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function inventoryRows() { return inventoryGroups().flatMap(g => g.rows); }
export function inventoryBusinesses() { return [...new Map(inventoryRows().map(r => [r.u.slug, r.u])).values()]; }
