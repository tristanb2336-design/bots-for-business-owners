// Menus and recipes: shared by /menus-and-recipes/ and /menus-and-recipes.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results
// (checked below at build time: a line that is not found word for word in its entry fails the build).
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    "key": "developing-recipes-and-adapting-menus",
    "name": "Developing recipes and adapting menus to dietary needs",
    "intro": "Food businesses that use AI to come up with recipes and flavors, plan menus around dietary needs and find ingredient swaps.",
    "items": [
      [
        "solo-cooking-class-chatgpt-menus-ingredient-swaps-meenu-bhasin",
        [
          "Uses ChatGPT to build cooking-class menus for groups with different dietary restrictions, preferences and kitchen constraints, to research ingredient swaps, and to draft client emails.",
          "With no staff to help her, she opened ChatGPT, typed in every ingredient she had on hand, and asked it to come up with two simple, egg-free recipes for young children."
        ]
      ],
      [
        "fudge-maker-gemini-new-flavors-rolys-fudge",
        [
          "Researches ingredients and alternative recipes, like sugar-free fudge that keeps its taste, texture and shelf life, and brainstorms new flavors that follow food trends."
        ]
      ],
      [
        "burger-shop-opened-with-chatgpt-recipes-posters-permits-fusehime-burger",
        [
          "ChatGPT was his main sounding board for opening the shop: developing the recipes and refining them through back-and-forth conversation, making the promotional posters, and working through the legal paperwork needed to open."
        ]
      ],
      [
        "restaurant-chef-ai-ice-cream-formula-recipe-book-invoices-one-by-spork",
        [
          "Frangiadis enters ingredients, a target such as 13% butterfat and the cooking method into an AI tool, and it works out the proportions and writes the recipe up in a format his kitchen staff can use.",
          "Within five minutes he had a formula and a document for the restaurant's recipe book."
        ]
      ],
      [
        "pop-up-bakery-gemini-order-form-recipes-social-scripts-salt-bread",
        [
          "US recipes didn't work in Singapore's humidity, so she gave Gemini several recipes and asked it to explain why they differ, then took its suggestions to an experienced baker at a café whose owner had offered his kitchen during off-hours."
        ]
      ],
      [
        "coffee-group-custom-gpts-equipment-hr-recipes-brewpoint",
        [
          "Ari answers basic product questions and cold-brew recipe ideas within parameters she set."
        ]
      ],
      [
        "bakery-owner-claude-built-shift-sales-report-apps-chatgpt-calories-bakery-heidi",
        [
          "Staff use AI too, for contest applications, recipe ideas and social media images, and he plans to use a grant to send employees to outside AI training."
        ]
      ]
    ]
  },
  {
    "key": "scaling-recipes-for-catering-and-classes",
    "name": "Scaling recipes for catering, events and classes",
    "intro": "Owners who give AI a recipe and a headcount to work out quantities, units and shopping or equipment lists.",
    "items": [
      [
        "deli-grocer-gemini-catering-recipe-scaling-edys-grocer",
        [
          "Scales family recipes into bulk catering batches, turns event menus into aisle-by-aisle shopping lists and prep schedules with shared ingredients totaled, and suggests ingredient swaps for dietary restrictions that keep the dishes' flavor."
        ]
      ],
      [
        "culinary-educator-claude-scale-workshop-recipes-equipment-lists-nourish-and-gather",
        [
          "She'll upload her recipes to Claude, tell it the number of participants, then prompt it to multiply the recipe ingredients and list out which equipment she needs to bring."
        ]
      ],
      [
        "catering-venue-chatgpt-claude-checklists-recipe-scaling-arlingtons",
        [
          "ChatGPT and Claude draft routine cleaning-procedure checklists and do the math to scale recipes from about 25–30 guests up to hundreds (for example 330), including bakery-style measurement conversions for mass batches.",
          "He screenshots recipes into the tools to cut his own typing errors, and says he avoids using AI in ways that would take work from graphic artists and similar creatives."
        ]
      ],
      [
        "cottage-bakery-launch-with-claude-chatgpt-family-kneads",
        [
          "Helped research what a Texas cottage bakery needs, name the business, scale recipes, write a brand guide, draft logo concepts, and produce social media and customer messages."
        ]
      ]
    ]
  },
  {
    "key": "menu-prices-costs-and-recipe-records",
    "name": "Menu prices, dish costs and recipe records",
    "intro": "Businesses that use AI to decide what goes on the menu, check prices and plate costs, store recipes and tell staff when a recipe or allergen changes.",
    "items": [
      [
        "coffee-shop-ai-sales-questions-partners-coffee",
        [
          "Answers plain-English questions about sales data inside the POS, like year-over-year comparisons of menu items, so menu decisions are based on numbers instead of gut feel."
        ]
      ],
      [
        "quick-service-restaurants-chatgpt-paperwork-pricing",
        [
          "Drafts required written procedures and HR policies, helps answer customer complaint emails, compares menu prices with local competitors, and (in progress) watches the catering inbox for urgent orders."
        ]
      ],
      [
        "restaurant-owner-builds-claude-plate-costing-model-moznerova",
        [
          "Claude reads the restaurant's mixed-format vendor invoices and undocumented recipes, turns them into clean tables (one price book and recipe units, including \"a pinch\")",
          "The checks caught a pasta recipe sheet listing 3 oz of pepper where the chef actually uses about 3 grams; as written the dish looked like a 33% food-cost problem, but with real weights it is about 13% of the delivery net price."
        ]
      ],
      [
        "restaurant-chain-replit-custom-recipe-app-five-hours-pincho",
        [
          "Used Replit's AI coding agent to build Recipe Kit, a custom recipe management app that replaces Excel spreadsheets, stores recipes in one place and exports them to the chain's training system."
        ]
      ],
      [
        "bakery-chatgpt-invoicing-forecasting-allergens-bakery-de-stefano",
        [
          "He also uses it for recipes, staff shifts and holidays, ingredient and allergen control, insurance reviews, ad-campaign analysis and raw-material price alerts."
        ]
      ],
      [
        "bureka-shop-claude-code-back-office-inventory-sops-bake-forecasts-buba-bureka",
        [
          "Recipe and allergen changes go out to the whole staff by text as soon as they change, with a record of who has read them."
        ]
      ],
      [
        "cake-studio-claude-code-order-system-bakery-buddy-marin-cake-studio",
        [
          "tracks orders, customers, inventory and recipes; answers the owner's questions from live business data"
        ]
      ]
    ]
  },
  {
    "key": "writing-designing-and-updating-menus",
    "name": "Writing, designing, updating and answering questions about menus",
    "intro": "Owners who use AI to write menu descriptions, design menus, keep online menus current and show customers what is available.",
    "items": [
      [
        "wine-bar-coworking-microsoft-copilot-events-wine-notes-meeting-summaries-gracies",
        [
          "drafts descriptions of new wines for the bar menu by voice chat"
        ]
      ],
      [
        "boba-shop-chatgpt-canva-posters-menus-fruitea-boba-haus",
        [
          "The owner photographs her drinks and smoothie bowls, then has ChatGPT enhance the images and turn them into posters; she also uses it for menu designs and promotional videos, with Canva for design."
        ]
      ],
      [
        "creperie-toast-ai-online-menu-stock-la-maracucha",
        [
          "Toast's built-in AI (described in the article as the POS system's own version of ChatGPT) answers restaurant-operations questions and automatically marks online-menu dishes out of stock when a shared ingredient runs out, so staff do not have to edit each dish by hand."
        ]
      ],
      [
        "bakery-claude-connector-orders-owner-runs-shop-from-chat-samarkand",
        [
          "Customers can ask in English, French or Arabic what is available this weekend, what has nuts in it or what feeds five people, see the real menu with the bakery's photos and prices"
        ]
      ]
    ]
  },
  {
    "key": "limits-and-human-checks",
    "name": "Where owners keep control or AI got it wrong",
    "intro": "Owners who cook and taste suggested dishes themselves, correct an AI-made menu, or choose not to use AI for recipes.",
    "items": [
      [
        "solo-cooking-class-chatgpt-menus-ingredient-swaps-meenu-bhasin",
        [
          "The final call is always hers: \"It gives me the legwork, and then I have to go in, use those ingredients, and make sure it actually tastes good.\""
        ]
      ],
      [
        "bakery-claude-connector-orders-owner-runs-shop-from-chat-samarkand",
        [
          "And when asked for the menu, ChatGPT once added food photos from a web search, putting other bakeries' food under the bakery's names, so the menu is now shown only as the connector's own cards."
        ]
      ],
      [
        "pop-up-bakery-gemini-order-form-recipes-social-scripts-salt-bread",
        [
          "AI helped with recipes and admin; practice and a real baker's guidance still did the rest."
        ]
      ],
      [
        "brewery-chatgpt-junior-analyst-cfo-monthly-pl-vice-beer",
        [
          "He does not use it to design labels, write social posts or develop recipes, and stresses that every recommendation still needs human judgment about the local market."
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function menuGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('menus.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('menus.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function menuRows() { return menuGroups().flatMap(g => g.rows); }
export function menuBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of menuRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
