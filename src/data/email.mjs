// "Email and inbox": entries whose own text says the business uses AI to draft customer replies,
// sort and summarize the inbox, handle outreach or newsletters, or keep a person on the Send button.
// Shared by /email-and-inbox/ and /email-and-inbox.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results (checked below at
// build time: a line that is not found word for word in its entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    key: 'drafting',
    name: 'Drafting customer replies and everyday emails',
    intro: 'Turning customer inquiries, help-desk tickets and spoken voice notes into ready-to-send replies in the business\'s own voice.',
    items: [
      [
        'charcuterie-shop-chatgpt-drafts-customer-email-replies-bohemian-picnics',
        [
          'She pastes each customer inquiry into ChatGPT, gets a draft reply back, tweaks it and sends it herself.',
          'After about a year of use it tells apart her two businesses, the shop (where customers build a board and rent a picnic basket) and the event-planning company Bohemian Picnics, and replies in the right register for each.'
        ]
      ],
      [
        'sole-trader-builder-gemini-voice-notes-to-customer-emails-paint-mockups-daniel-smoker',
        [
          'Instead of handwritten notes, he turns on the mic and talks to Google Gemini, then asks it to put his words into a clear, professional, customer-friendly email, and to suggest what to add, such as reminding customers about extra services like dustless sanding.',
          'Customer emails that once took hours to write and correct now take far less time (his account).'
        ]
      ],
      [
        'salon-supply-stores-claude-built-chat-phone-email-support-salonplus',
        [
          "For email, AI drafts every reply into the help desk as a note, in the customer's language and in English, and a person always decides what gets sent."
        ]
      ],
      [
        'party-rental-gemini-gmail-daily-brief-lead-replies-bay-area-kids-rentals',
        [
          'Replies to inquiries in minutes instead of days (per Google).'
        ]
      ]
    ]
  },
  {
    key: 'triage',
    name: 'Sorting, summarizing and filing what lands in the inbox',
    intro: 'Pre-sorting spam and urgent messages, sending a morning briefing, and pulling invoices straight out of email.',
    items: [
      [
        'cleaning-company-ai-receptionist-email-triage-echo-janitorial',
        [
          'New inquiries from the website intake form flow straight into the job-management platform with an automatic acknowledgment, and an email tool sorts the inbox each morning and texts the owner a briefing.',
          'Fixer AI now pre-sorts his inbox into action required, drafted reply, likely spam and confirmed spam.'
        ]
      ],
      [
        'beard-care-brand-grok-bot-email-screening-weekly-reports-beardbrand',
        [
          'The email screener is "the executive assistant I never hired." The weekly report agent replaced a manual job.',
          'The founder now handles email only twice a day and only what the bot flags.'
        ]
      ],
      [
        'family-farm-claude-assistant-receipts-invoices-filed-overnight-pude-natural-farm',
        [
          "A scheduled job saves supplier invoices from email, and at 1:47 every morning a program renames each file, moves it into that quarter's folder, enters it in the books and links it to its ledger line."
        ]
      ],
      [
        'solo-property-selling-service-ai-agents-code-support-daily-checks-ads-offagent',
        [
          "AI agents work directly inside the business's app and database, payments, Google Ads and email rather than just answering questions: they write and fix code, deal with customer issues, run daily checks on listings and payments, and manage ad campaigns."
        ]
      ]
    ]
  },
  {
    key: 'outreach',
    name: 'Outreach, follow-up emails and newsletters',
    intro: 'Keeping stakeholder spreadsheets and follow-ups moving, cleaning up broken email flows, and cutting newsletter production time.',
    items: [
      [
        'business-mentor-claude-admin-outreach-voice-projects-dean-williams',
        [
          'Reports getting back at least 15 to 20 hours every week overall, including at least four to five hours a week from stakeholder outreach spreadsheets and inbox reply drafts alone.'
        ]
      ],
      [
        'local-newsroom-founder-ai-assisted-coding-newsletter-tool-voter-guide-planet-detroit',
        [
          'Producing the email newsletter went from about four hours of work to about 30 minutes.',
          'The bot-filled signup form cost her an unexpected email bill and a morning of cleanup.'
        ]
      ],
      [
        'online-boutique-meta-muse-agent-inbox-grant-email-cleanup-jaeluxe-shoetique',
        [
          'She says it audited her email automations, shut down duplicate flows that had been double-emailing customers, rebuilt her templates and turned on tracking.',
          "Duplicate email flows that had been double-emailing customers were shut down before the holiday rush (her claim in Meta's launch materials)."
        ]
      ],
      [
        'roofer-ai-photo-estimates-from-customer-driveway-rave-renovation',
        [
          'He puts the estimate together and emails it to the customer before he drives away.',
          'He also has the AI set up canned replies he sends with one button when people message asking what a job will cost, asking them detailed questions, and a follow-up system that keeps contacting customers after an estimate goes out.'
        ]
      ]
    ]
  },
  {
    key: 'approval',
    name: 'Keeping a person on the Send button',
    intro: 'Owners who let AI draft replies, summaries and outreach — while insisting nothing goes out in their name without human review.',
    items: [
      [
        'solo-real-estate-broker-ai-receptionist-email-compliance-agents-jen-busch',
        [
          'Two other agents — business manager \'Mr. Graham\' and compliance auditor \'The Terminator\' — draft email replies, prepare social media posts, collect data and double-check compliance checklists.',
          '"Basically, the bottom line is that the bots act as a specialized support staff that never sleeps. They never forget a checklist item. They never send anything without my explicit approval," Busch told the Post Bulletin.'
        ]
      ],
      [
        'business-mentor-claude-admin-outreach-voice-projects-dean-williams',
        [
          'He started with stakeholder outreach: Claude builds and updates his contact spreadsheet, reads incoming replies and drafts each response, while he reads and approves every draft before anything goes out in his name.'
        ]
      ],
      [
        'salon-supply-stores-claude-built-chat-phone-email-support-salonplus',
        [
          '"I don\'t send emails automatically, because that\'s really where I want the human to be there," he said.'
        ]
      ],
      [
        'brewery-ai-agent-built-events-crm-distributor-ordering-app-schoolhouse-brewing',
        [
          'Private-event follow-ups, proposals and CRM updates are drafted by the agent after each call, and he checks them before anything is sent.'
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function emailGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('email.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('email.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function emailRows() { return emailGroups().flatMap(g => g.rows); }
export function emailBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of emailRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
