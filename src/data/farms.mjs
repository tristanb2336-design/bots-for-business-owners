// Farms and growers: shared by /farms-and-growers/ and /farms-and-growers.md.
// Picked by hand; every line shown is the entry's own job line, copied verbatim
// (checked below at build time: a line that is not found word for word in its entry fails the build).
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    "key": "crop-records-field-data-and-forecasts",
    "name": "Crop records, field data and harvest forecasts",
    "intro": "Farms that use AI to log what happens in the field, read crop and weather data, and forecast harvests and labour.",
    "items": [
      [
        "seed-farm-chatgpt-voice-logging-crop-ledger",
        [
          "Makes decades of crop records searchable, logs loads by voice from the combine, diagnoses stressed plants from photos, and double-checks equipment parts mid-repair."
        ]
      ],
      [
        "farm-chatgpt-codex-greenhouse-bot-crop-disease-wfp-dacho-farm",
        [
          "Diagnoses problems from a phone photo of a crop, opens and closes greenhouse vents by text command, answers the crew's questions about today's tasks and greenhouse temperatures in the farm's group chat, and tallies what has been planted from the chat history."
        ]
      ],
      [
        "family-orchard-meta-muse-frost-data-weather-briefing-bennett-orchards",
        [
          "Muse for Small Business is connected to the temperature loggers in his orchards, which take a reading every minute all year. His Muse agent finds the nights that dropped below freezing, charts the blocks protected by wind machines against the unprotected ones, and assembles the graphs he shares with the University of Delaware and government agriculture partners. A daily briefing he built cross-references several weather sources into one read, with alerts as temperatures approach freezing during bloom. It also drafts federal crop-reporting PDFs in his own words and sources tractor parts."
        ]
      ],
      [
        "organic-vegetable-farm-chatgpt-claude-irrigation-projects-organic-paperwork-first-cut-farm",
        [
          "He uses ChatGPT and Claude to build projects that keep track of the farm's irrigation systems: where each one is used and on which crops. He can then ask specific questions about a system. For potatoes, if he wants to apply one inch of water, the project tells him how long to run the sprinklers and how fast the sprinkler boom needs to retract as it moves through the field. He also uses AI to help complete the paperwork a certified organic farm has to file."
        ]
      ],
      [
        "blueberry-farm-claude-desktop-ten-year-data-dashboard-weekly-audit-norris-blueberry-farms",
        [
          "Ellie Norris-Assmus uploaded the farm's order, sales and harvest data from the past 10 years to Claude desktop, Anthropic's AI assistant, built her own data analysis dashboard, and told it to find trends in production, nutrient use and harvests and to point out blind spots she might be missing."
        ]
      ],
      [
        "vegetable-farm-chatgpt-fieldlark-spray-records-cover-crop-roi-a-and-m-farms",
        [
          "Newton keeps a Google Doc for every field, where he writes observations and adds photos each time he goes out, and one Google Sheet with a tab per field listing every application: the date, product, rate, notes and who put it out. He has connected ChatGPT to his Google Docs and Sheets so it can work from those records alongside sap-test results. He uses FieldLark, an AI agronomy tool, before planting and to interpret sap tests from the Apical lab and recommend what to apply. The farm also runs an Ecorobotix AI precision sprayer, which uses cameras to tell crop from weed and sprays only what it is told to."
        ]
      ],
      [
        "berry-farm-barbara-ai-camera-fruit-count-picker-planning-richard-winspear",
        [
          "Drives a camera through the farm that counts flowers and fruit at each stage of ripening and how quickly they'll be ready to pick; the AI platform, named Barbara, pulls from his own data and files to help him order packaging and plan pickers and labour hours."
        ]
      ],
      [
        "winemaker-chatgpt-harvest-forecast-massican",
        [
          "Compares current vineyard data with past vintages to anticipate harvest timing, logs field observations by voice into a spreadsheet, and turns third-party reviews into a 'flavor lexicon' for each wine."
        ]
      ]
    ]
  },
  {
    "key": "farm-books-bills-and-margins",
    "name": "Farm books, bills and margins",
    "intro": "Farms that use AI for receipts and invoices, power bills, stock counts and daily margin numbers.",
    "items": [
      [
        "family-farm-claude-assistant-receipts-invoices-filed-overnight-pude-natural-farm",
        [
          "George photographs each receipt at the counter and sends it in a chat to the farm assistant his family built with Claude. It reads the shop, date, total and GST, records it under a category from an agreed list (splitting receipts that cover more than one), keeps the farm and household books apart and replies with what it recorded. A scheduled job saves supplier invoices from email, and at 1:47 every morning a program renames each file, moves it into that quarter's folder, enters it in the books and links it to its ledger line."
        ]
      ],
      [
        "sheep-crop-farm-claude-dashboard-power-bill-chemical-inventory-will-bignell",
        [
          "Brainstorms with Claude on his daily commute about farm tasks and what his staff are doing, built a single dashboard combining all his farm data, has Claude read his power bills against his benchmarking data, tracks fertiliser and herbicide by speaking instead of typing, and turns back-of-the-napkin notes into purchase orders."
        ]
      ],
      [
        "dairy-farm-gemini-flash-agents-daily-margin-briefing-dream-winds-dairy",
        [
          "A small set of AI agents built with Gemini 3.6 Flash in Google Antigravity watch a folder on the farm computer. When he saves milking-robot and feed exports, weather data, or photos of paper receipts, PDFs and invoices there, the agents standardize the files, work out each day's margin per cow, and write a plain-English morning briefing that names what moved it (for example lower feed intake on a humid day, or two cows in the treatment pen) with suggestions such as adjusting ventilation."
        ]
      ]
    ]
  },
  {
    "key": "selling-what-the-farm-produces",
    "name": "Selling what the farm produces",
    "intro": "Farms and farm brands that use AI to find buyers, price and promote what they make, and meet retailer requirements.",
    "items": [
      [
        "winery-chatgpt-square-sales-data-pricing-promotions-northern-cross-vineyard",
        [
          "ChatGPT analyzes the winery's own point-of-sale history from a pricing and promotion point of view: which price changes are worth testing, which promotions reward an extra bottle instead of discounting bottles people would buy anyway, which wines are bought together, and which customers should get which offer."
        ]
      ],
      [
        "microgreens-farm-chatgpt-restaurant-outreach-ghost-grow-843",
        [
          "ChatGPT finds restaurants across Charleston, James Island and Johns Island that already put microgreens on their dishes, builds a list of chefs to contact with their details, and drafts outreach emails in the owner's own voice. He now also uses it to source seeds and prepare grant applications."
        ]
      ],
      [
        "dairy-creamery-gemini-event-images-ice-cream-store-business-plan-hansens-dairy",
        [
          "Gemini made a branded social and ad image for the farm's \"Very Dairy Christmas\" event (a calf in a snowy scene with a Santa hat) when November photos weren't working, and helped write a business plan for buying an ice cream store, including checking the family's expectations for sales and traffic counts at that location."
        ]
      ],
      [
        "granola-brand-gemini-retailer-compliance-jamies-farm",
        [
          "Reads dense retailer delivery-guideline PDFs to avoid chargebacks, generates CSV files for shipping labels, writes spreadsheet formulas for inventory and cost-of-goods tracking, and finds themes in customer reviews."
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function farmGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('farms.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('farms.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function farmRows() { return farmGroups().flatMap(g => g.rows); }
export function farmBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of farmRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
