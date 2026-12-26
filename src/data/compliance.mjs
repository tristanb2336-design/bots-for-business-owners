// "Contracts and compliance": entries whose own text says the business uses AI for permits,
// licenses, grant applications, contract or invoice audits, regulatory/retailer compliance
// paperwork, or human sign-off on legal and compliance documents.
// Shared by /contracts-and-compliance/ and /contracts-and-compliance.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results
// (checked below at build time: a line that is not found word for word in its entry fails the build).
// Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    key: 'permits-licenses-and-grants',
    name: 'Permits, licenses and grant applications',
    intro: 'Navigating local permits, home-kitchen and liquor licenses, inspection checklists and dense grant RFPs.',
    items: [
      [
        'home-kitchen-thai-restaurant-chatgpt-bangkok-rush',
        [
          "It pointed them to California's Microenterprise Home Kitchen Operation rules. Rosenberg turned regulations into step-by-step checklists for permits and inspection prep",
          'The home-kitchen pivot cut startup capital by more than 90%, from a potential six-figure lease to a few thousand dollars in permits and equipment (per OpenAI Academy).'
        ]
      ],
      [
        'microbakery-gemini-license-labels-baking-schedule-plum-perfect',
        [
          'Gemini helped the owner through her home-bakery license paperwork, showed her how to create labels for her loaves, worked out ingredient measurements and baking schedules, and helped name the business.',
          'Owner says she could not have done the license without AI help.'
        ]
      ],
      [
        'family-social-club-chatgpt-work-grants-liquor-license-the-den',
        [
          "ChatGPT Work, connected to the team's Gmail, Slack and Google Drive, gathers documents from across the business, spots what's missing and converts files into the formats that grant and liquor-license applications require.",
          'Grant applications take about 2 hours instead of 3 days; liquor-license materials took 3 hours of team review instead of about four days.'
        ]
      ],
      [
        'engraving-shop-microsoft-copilot-grants-listings-let-it-be-company',
        [
          'Copilot plus ChatGPT structure dense grant RFPs and draft narrative sections.',
          'For a forty-plus-page state grant application, Copilot laid out a draft outline in twenty minutes; the founder wrote every sentence himself.'
        ]
      ],
      [
        'microgreens-farm-chatgpt-restaurant-outreach-ghost-grow-843',
        [
          'He now also uses ChatGPT to source seeds and prepare grant applications (per OpenAI).'
        ]
      ]
    ]
  },
  {
    key: 'contracts-and-invoice-audits',
    name: 'Reviewing contracts, legal documents and carrier invoices',
    intro: 'Flagging red flags in legal documents, checking carrier bills against signed shipping contracts and verifying whether new product ideas meet legal rules.',
    items: [
      [
        'vietnamese-restaurant-owner-uses-gemini-for-emails-reviews-and-contracts-saigon-sisters',
        [
          "Google's Gemini drafts email campaigns and social media posts, takes notes in meetings, writes replies to customer reviews and emails, and reads legal documents to flag anything that looks like a red flag."
        ]
      ],
      [
        'vegan-cheese-maker-claude-manus-shipping-invoice-audit-rebel-cheese',
        [
          "Reads a year of carrier invoices against the shipping contract to find overcharge patterns, then checks each new week's invoices for charges that don't match the contract so the team can claim credits.",
          '"I handed it a year of invoices and a contract, and it found patterns I would have needed a forensic accountant to surface, which would have been time-consuming and expensive," Maitland told Fast Company.'
        ]
      ],
      [
        'packaged-meal-maker-uses-chatgpt-and-claude-for-labels-retailer-paperwork-laos-to-your-house',
        [
          'ChatGPT and Claude help with market research on potential retailers, consolidating orders, the paperwork retailers require and checking whether new ideas are legal.'
        ]
      ]
    ]
  },
  {
    key: 'regulations-and-retailer-compliance',
    name: 'Regulations, certifications and retailer compliance',
    intro: 'Reading retailer delivery guidelines to avoid chargebacks, completing organic certification forms, drafting state-required safety procedures and watching for new local rules.',
    items: [
      [
        'granola-brand-gemini-retailer-compliance-jamies-farm',
        [
          'Reads dense retailer delivery-guideline PDFs to avoid chargebacks, generates CSV files for shipping labels, writes spreadsheet formulas for inventory and cost-of-goods tracking, and finds themes in customer reviews.',
          "The carton-labeling job went from a full day's work to about an hour, according to the owner."
        ]
      ],
      [
        'organic-vegetable-farm-chatgpt-claude-irrigation-projects-organic-paperwork-first-cut-farm',
        [
          'AI helps him complete the paperwork required for organic certification; he hopes it will cut the compliance burden (no time saving given).'
        ]
      ],
      [
        'pet-boutique-ai-bots-invoices-loyalty-regulations-reorders-fifi-and-fidos',
        [
          'Bridges Astro Loyalty with Square where no native integration exists, watches local government for new regulations and suggests reorders for three distributors based on sales velocity and stock levels.'
        ]
      ],
      [
        'property-management-custom-ai-email-whatsapp-sops-daryl-aspire',
        [
          'Between July and September 2026, Aspire worked with AI New Zealand on a 12-week, four-phase build to unify its SOPs, standard replies, the Residential Tenancies Act and six insurance policies into one knowledge layer inside the portal.'
        ]
      ],
      [
        'quick-service-restaurants-chatgpt-paperwork-pricing',
        [
          'When New Mexico required a written procedure for bodily-fluid incidents, Ted had a draft in about 30 seconds.'
        ]
      ]
    ]
  },
  {
    key: 'human-review-and-sign-off',
    name: 'Keeping humans on compliance review and final sign-off',
    intro: 'Owners here treat AI as a drafter, checker or organizer — keeping people, HR firms and final sign-off on every legal or compliance submission.',
    items: [
      [
        'solo-real-estate-broker-ai-receptionist-email-compliance-agents-jen-busch',
        [
          "an AI auditor ('The Terminator') that checks documents for compliance — with explicit owner approval before anything sends.",
          'Shorter turnaround on client marketing materials, tighter compliance timelines and more time for client relationships and family, with nothing sent or posted without her explicit approval.'
        ]
      ],
      [
        'family-social-club-chatgpt-work-grants-liquor-license-the-den',
        [
          'The team still reviews the output for accuracy and makes the final decisions'
        ]
      ],
      [
        'engraving-shop-microsoft-copilot-grants-listings-let-it-be-company',
        [
          'For a forty-plus-page state grant application, Copilot laid out a draft outline in twenty minutes; the founder wrote every sentence himself.'
        ]
      ],
      [
        'quick-service-restaurants-chatgpt-paperwork-pricing',
        [
          'He also wrote a social media policy for the handbook, and a professional HR firm later reviewed it without changing a word.'
        ]
      ],
      [
        'property-management-custom-ai-email-whatsapp-sops-daryl-aspire',
        [
          'Enforces human approval on every client-facing email and WhatsApp reply, with a 0.95 precision bar required before any reply type could ever send unattended.'
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function complianceGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('compliance.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('compliance.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function complianceRows() { return complianceGroups().flatMap(g => g.rows); }
export function complianceBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of complianceRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
