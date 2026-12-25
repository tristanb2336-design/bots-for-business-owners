// "Training and SOPs": entries whose own text says the business uses AI to write SOPs, handbooks
// or checklists, onboard new hires, coach staff or turn books/manuals into team training, or keep
// people reviewing policies and leading staff training.
// Shared by /training-and-sops/ and /training-and-sops.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results
// (checked below at build time: a line that is not found word for word in its entry fails the build).
// Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    key: 'handbooks-and-checklists',
    name: 'Writing SOPs, handbooks, checklists and policy manuals',
    intro: 'Drafting employee handbooks, cleaning and compliance checklists, HR policies and unified SOP knowledge bases from existing business rules.',
    items: [
      [
        'quick-service-restaurants-chatgpt-paperwork-pricing',
        [
          'He also wrote a social media policy for the handbook, and a professional HR firm later reviewed it without changing a word.'
        ]
      ],
      [
        'florist-chatgpt-product-descriptions-handbook-simply-beautiful',
        [
          "ChatGPT also helped her create an employee handbook based on her preferences and state and federal law, and a set of daily and weekly to-do lists (her shop's 'little Bible') that she refined by giving it feedback."
        ]
      ],
      [
        'catering-venue-chatgpt-claude-checklists-recipe-scaling-arlingtons',
        [
          'ChatGPT and Claude draft routine cleaning-procedure checklists and do the math to scale recipes from about 25–30 guests up to hundreds (for example 330), including bakery-style measurement conversions for mass batches.'
        ]
      ],
      [
        'home-kitchen-thai-restaurant-chatgpt-bangkok-rush',
        [
          'Rosenberg turned regulations into step-by-step checklists for permits and inspection prep; the Alameda County health inspector told him he was the best-prepared applicant she had ever met.'
        ]
      ],
      [
        'coffee-group-custom-gpts-equipment-hr-recipes-brewpoint',
        [
          "Custom ChatGPT GPTs: one loaded with equipment manuals for troubleshooting, one that drafts HR policies from existing documents, and 'Ari', a Brewpoint product expert that answers café and coffee questions and suggests recipes using the company's cold-brew concentrate.",
          'Staff can ask the equipment GPT when something goes awry instead of hunting manuals.'
        ]
      ],
      [
        'property-management-custom-ai-email-whatsapp-sops-daryl-aspire',
        [
          'Between July and September 2026, Aspire worked with AI New Zealand on a 12-week, four-phase build to unify its SOPs, standard replies, the Residential Tenancies Act and six insurance policies into one knowledge layer inside the portal.'
        ]
      ]
    ]
  },
  {
    key: 'onboarding-new-hires',
    name: 'Onboarding new hires and step-by-step rollouts',
    intro: 'Building new-hire training plans, handbook Q&A bots, floor lookup tools for new staff and repeatable onboarding trackers.',
    items: [
      [
        'hvac-plumbing-claude-quickbooks-onboarding-avoca-notebooklm-bws',
        [
          'He uploaded core values, brand assets and a Markdown context file into Claude and used it to build a two-week customer service representative (CSR) onboarding plan in 30 minutes.'
        ]
      ],
      [
        'cafe-chain-chatgpt-staff-onboarding-plex-coffee',
        [
          'Answers staff questions from the company wiki on an in-store iPad, teaches new hires through a custom GPT built from the handbook, and helps with expansion research and demand questions.'
        ]
      ],
      [
        'family-hardware-store-ai-chat-assistant-lenehans',
        [
          "The assistant doubles as a training tool that tells new employees where items are and what's in stock."
        ]
      ],
      [
        'arcade-lovable-back-office-command-center-membership-retro-knights',
        [
          'The central command center links check-in tablets to a database, powers a membership program (about $6,000 in monthly recurring revenue, including $500 annual family passes), tracks machine maintenance and inventory shortages, handles employee to-do lists and onboarding, and runs a customer review incentive program that helped the arcade reach double the online reviews of a nearby trampoline park.'
        ]
      ],
      [
        'furnished-rentals-gemini-workspace-property-onboarding-attache',
        [
          "Owner and president Tim Touchette wrote on Google's Workspace blog that the team uses Gemini's 'Help me write' in Gmail to share less-than-ideal news with renters and owners in the right tone, and 'Help me organize' in Google Sheets to build step-by-step onboarding trackers that show what's missing at a glance."
        ]
      ]
    ]
  },
  {
    key: 'coaching-and-learning',
    name: 'Coaching staff, audio summaries and team upskilling',
    intro: 'Turning job recordings, activity logs and business books into practical coaching briefs and learning sessions.',
    items: [
      [
        'hvac-plumbing-claude-quickbooks-onboarding-avoca-notebooklm-bws',
        [
          'Created NotebookLM audio summaries of 18 business books for team members who prefer listening over reading, and shifted after-hours phone coverage to Avoca AI phone agents.'
        ]
      ],
      [
        'property-management-claude-chatgpt-gemini-rent-reviews-complaints-ray-white-ferntree-gully',
        [
          'Connected to RingCentral call logs and AI reception notes, the agent also spots missed unreturned calls and compiles one-on-one coaching documents from sales activity data.'
        ]
      ],
      [
        'coffee-roaster-microsoft-copilot-admin-social-shipping-321-coffee',
        [
          "Lenovo, which has worked with the business since 2021, moved it onto Microsoft 365, supplied AI PCs and Microsoft 365 and Copilot licenses, and ran tailored Copilot training sessions built around the team's own pain points, followed by a Q&A a few weeks later.",
          'Through the trainings, the team was able to save up to 30 hours a week (per the source).'
        ]
      ]
    ]
  },
  {
    key: 'human-review-and-standards',
    name: 'Keeping humans in charge of policies, coaching and team buy-in',
    intro: 'Having professionals review drafted policies, letting staff lead rollout ideas, and keeping human managers responsible for standards.',
    items: [
      [
        'quick-service-restaurants-chatgpt-paperwork-pricing',
        [
          'He also wrote a social media policy for the handbook, and a professional HR firm later reviewed it without changing a word.'
        ]
      ],
      [
        'property-management-claude-chatgpt-gemini-rent-reviews-complaints-ray-white-ferntree-gully',
        [
          "McConnachie draws two firm lines: he will not give AI access to bank details and will not let it replace client relationships, and he holds staff planning days so upskilling comes from the team's own ideas."
        ]
      ],
      [
        'property-management-custom-ai-email-whatsapp-sops-daryl-aspire',
        [
          'Aspire enforced a non-negotiable human-in-the-loop rule: a person approves every client-facing message, edits are captured as training signal, and any reply type must clear a 0.95 precision bar before unattended sending is even considered.'
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function sopsGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('sops.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('sops.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function sopsRows() { return sopsGroups().flatMap(g => g.rows); }
export function sopsBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of sopsRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
