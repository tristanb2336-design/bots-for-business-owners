// "Customer service and reviews": entries whose own text says the business uses AI to answer customer
// questions/chat/messages, reply to or analyze Google and Yelp reviews, handle returns and complaints,
// or keep a person in charge of refunds and upset customers.
// Shared by /customer-service-and-reviews/ and /customer-service-and-reviews.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results
// (checked below at build time: a line that is not found word for word in its entry fails the build).
// Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    key: 'answering-questions',
    name: 'Answering customer FAQs, chat and messages',
    intro: 'Handling routine customer questions across live chat, WhatsApp, Instagram, in-store kiosks and customer-care email drafts.',
    items: [
      [
        'salon-supply-stores-claude-built-chat-phone-email-support-salonplus',
        [
          "Every chat transcript is saved, and he has Claude sort the conversations the bot couldn't solve (missing specs, things it isn't allowed to do such as refunds, workflows not built yet, new cases) and automates the next slice."
        ]
      ],
      [
        'gift-shop-in-store-ai-assistant-millie-cotton-company',
        [
          "Millie, an AI chatbot with a physical presence in the store, answers routine walk-up questions (how to become a vendor, store and downtown history, navigating the shop) so employees can wrap gifts, greet guests and help with product finds. The team also reviews what customers ask Millie to spot trends to share with vendors."
        ]
      ],
      [
        'window-cleaner-ai-agent-instant-quotes-whatsapp-earned-autonomy-smart-water',
        [
          'One AI agent with the same rules answers calls and messages on WhatsApp, Facebook and Instagram.',
          'Before this there was no website: enquiries came through Facebook and WhatsApp and the owners picked them up at weekends and in the evenings around the round.'
        ]
      ],
      [
        'outdoor-gear-brand-gemini-sheets-gmail-ad-analysis-customer-care-rigstrips',
        [
          'On the customer-care side, Pham uses Gemini in Gmail to generate contextual, personalized first drafts for incoming customer questions and concerns, then edits and approves each message before clicking send.'
        ]
      ]
    ]
  },
  {
    key: 'reviews-and-feedback',
    name: 'Replying to reviews, requesting reviews and mining feedback',
    intro: 'Drafting replies to Google and Yelp reviews, sending owner-approved review requests, and pulling product themes from customer feedback.',
    items: [
      [
        'vietnamese-restaurant-owner-uses-gemini-for-emails-reviews-and-contracts-saigon-sisters',
        [
          "Google's Gemini drafts email campaigns and social media posts, takes notes in meetings, writes replies to customer reviews and emails, and reads legal documents to flag anything that looks like a red flag."
        ]
      ],
      [
        'cafe-owner-mamong-ai-agent-drafts-review-replies-dough-house',
        [
          "When she asks by chat or voice, the Mamong app's AI agent drafts a reply to a customer review; once she checks it, the agent posts it. The app can post review replies directly to Naver Place, Baedal Minjok and Coupang Eats, and the maker says it also prepares VAT filings (deadlines and estimated tax with the calculations) and makes and uploads promotional videos. Every task needs the owner's approval before it is carried out."
        ]
      ],
      [
        'pizzeria-chatgpt-toast-export-weekly-ticket-time-report-old-scratch-pizza',
        [
          "Writing samples loaded into ChatGPT and Claude are used to draft social posts, email promotions and replies to Google and Yelp reviews in the brand's voice; P&Ls, customer and employee surveys, job descriptions and review forms also go through AI."
        ]
      ],
      [
        'cake-studio-claude-code-order-system-bakery-buddy-marin-cake-studio',
        [
          "In the first week, the review-request automation went to nine customers and eight of them left a review. Nothing sends without the owner's yes."
        ]
      ],
      [
        'granola-brand-gemini-retailer-compliance-jamies-farm',
        [
          "Reviewing customer reviews also showed buyers cared more about taste than 'low sugar' claims."
        ]
      ],
      [
        'granola-brand-shopify-sidekick-store-fixes-little-red-wagon',
        [
          'The owner also uses ChatGPT for quick data analysis and Claude for visual mockups, and AI to analyze customer reviews and test five or six content ideas before picking one.'
        ]
      ],
      [
        'plumbing-hvac-podium-ai-employee-warner-super-service',
        [
          'Google review rating rose from 4.1 to 4.7 after implementing Podium (reputation tools plus later AI Employee; the case study attributes the climb to improved follow-up and engagement over time).'
        ]
      ]
    ]
  },
  {
    key: 'returns-and-complaints',
    name: 'Handling returns, complaints and customer pushback',
    intro: 'Building returns workflows, drafting complaint replies, and candid notes on what happened when AI drew negative feedback.',
    items: [
      [
        'fashion-boutique-shopify-sidekick-returns-workflow-olivia-kate',
        [
          "About €1,200 in development costs avoided by building the returns workflow with Sidekick (per Shopify's case study)."
        ]
      ],
      [
        'quick-service-restaurants-chatgpt-paperwork-pricing',
        [
          'Drafts required written procedures and HR policies, helps answer customer complaint emails, compares menu prices with local competitors, and (in progress) watches the catering inbox for urgent orders.'
        ]
      ],
      [
        'caravan-park-parkpa-ai-receptionist-5569-calls-289-bookings-stanthorpe-holiday-park',
        [
          'At first they did not say it was AI and some guests got frustrated; now every caller is told upfront, and she says they get roughly eight or nine positive comments for every complaint.'
        ]
      ],
      [
        'boba-shop-chatgpt-canva-posters-menus-fruitea-boba-haus',
        [
          'A few negative Google reviews were left because of the AI-generated ads (per the owner).'
        ]
      ]
    ]
  },
  {
    key: 'human-oversight',
    name: 'Keeping a person on refunds, complaints and upset customers',
    intro: 'Where owners draw a hard line so refunds, disputes and frustrated customers always go to a human.',
    items: [
      [
        'solo-property-selling-service-ai-agents-code-support-daily-checks-ads-offagent',
        [
          'He still deals with complaints and refund disputes himself, when a person needs to take responsibility.'
        ]
      ],
      [
        'bakery-claude-connector-orders-owner-runs-shop-from-chat-samarkand',
        [
          'Refunds, deleting customers or products, and changing settings or payment keys are never possible from a chat.'
        ]
      ],
      [
        'landscaping-company-ai-receptionist-jobber-make',
        [
          'An AI receptionist answers calls and books estimate visits directly in Jobber, and sends upset clients to the owner. A separate automation texts clients a photo after every service and routes happy clients to Google reviews.'
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function supportGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('support.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('support.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function supportRows() { return supportGroups().flatMap(g => g.rows); }
export function supportBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of supportRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
