// Landlords and rentals: shared by /landlords-and-rentals/ and /landlords-and-rentals.md.
// Picked by hand; every line shown is the entry's own job line, copied verbatim
// (checked below at build time: a line that is not found word for word in its entry fails the build).
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    "key": "rental-enquiries-viewings-and-leasing",
    "name": "Rental enquiries, viewings and leasing",
    "intro": "Landlords and letting agents that use AI to answer rental enquiries, ask qualifying questions and book viewings.",
    "items": [
      [
        "property-manager-ai-leasing-assistant-maine-properties",
        [
          "An AI assistant named 'Maddie' handles leasing conversations and tour scheduling, replies to after-hours messages, follows up on cancellations and assigns tours to agents by area to cut travel."
        ]
      ],
      [
        "lettings-agency-ai-assistant-qualifies-rental-enquiries-wright-letting",
        [
          "Replies to every rental enquiry by email and phone, asks the qualifying questions (income, affordability, pets, household size) until every answer is in, takes out-of-hours calls, and routes tenant queries to the right person on the team."
        ]
      ],
      [
        "landlord-ai-voice-leasing-agent-virtual-staging-jennifer-beadles",
        [
          "A bilingual (English and Spanish) voice AI agent answers every rental inquiry call around the clock, answers questions about the unit, offers a showing and texts a pre-application; follow-up emails and texts chase anyone who stalls; AI virtual staging furnishes iPhone photos of vacant units."
        ]
      ],
      [
        "lettings-agency-ai-chatbot-qr-viewings-tenant-faq-notts-relocate",
        [
          "An AI chatbot of the owner, reached through QR codes on the agency's letting boards, books viewings with no human involved, asks the income eligibility questions (minimum £14k to rent a room) before offering a calendar slot, sends application forms, and links to Stripe payment links for holding deposits. For existing tenants in shared houses (HMOs) it answers routine requests from a 12,000-word FAQ manual covering about 150 topics, suggests fixes before a maintenance visit is arranged, and will not take a maintenance request without a photo and permission-to-enter answer."
        ]
      ]
    ]
  },
  {
    "key": "tenant-messages-repairs-and-maintenance",
    "name": "Tenant messages, repairs and maintenance",
    "intro": "Landlords and property managers that use AI to answer tenant calls and texts and take maintenance requests.",
    "items": [
      [
        "landlord-ai-voice-agent-tenant-repair-calls-macosie-properties",
        [
          "An AI voice agent named Hannah answers every call. For repairs it takes the details, asks follow-up questions (for a leak, whether the tenant has turned off the stopcock), explains when a fault is the tenant's responsibility and sends contractor jobs straight to the plumber or electrician by text or email with a copy to the manager. It tells callers whether the office is open, logs non-urgent issues for the next working day, answers questions about available homes from the company website and politely declines sales calls and management enquiries."
        ]
      ],
      [
        "property-manager-magicdoor-ai-tenant-chat-troubleshooting-gk-properties",
        [
          "The AI chat built into MagicDoor's property-management software talks to tenants around the clock: it answers routine questions, asks the right questions about a maintenance problem and captures the details up front, and walks tenants through simple fixes such as resetting a breaker or GFCI outlet or unclogging a garbage disposal, so a work order and a vendor trip are only needed when they really are."
        ]
      ],
      [
        "co-living-landlord-claude-ai-assistant-tenant-messages-listings-andres-martinez",
        [
          "A self-built AI assistant he calls Kim, running on his own computer under his Claude subscription, answers tenant texts (lockouts, supply requests, maintenance issues) and posts and tracks room listings on Facebook Marketplace when a tenant gives notice, with a report every four hours. He says he still reads every conversation."
        ]
      ],
      [
        "landlord-pam-ai-maintenance-coordinator-19-units-stephanie-cabral",
        [
          "An AI maintenance coordinator she named Pam takes every tenant maintenance request. It asks the tenant diagnostic questions, tries a remote fix first (a reset button, a tripped breaker, a filter), tells them how to contain damage, and checks whether a warranty or service contract already covers the job. Only then does it dispatch, working down her own vendor list in her order (handyman, then drain tech, then plumber) inside the time windows and spending limits she sets. The first vendor to accept gets the ticket and contacts the tenant directly, and she sees every ticket's status."
        ]
      ],
      [
        "property-management-custom-ai-email-whatsapp-sops-daryl-aspire",
        [
          "Built an AI assistant (\"Daryl\") inside Aspire's custom Supabase and React portal grounded in company SOPs, New Zealand's Residential Tenancies Act and six insurance policies to triage inbound email and WhatsApp messages, draft replies in Aspire's voice and link straight to Tapi maintenance jobs and Renti listings."
        ]
      ]
    ]
  },
  {
    "key": "rent-bills-paperwork-and-owner-reports",
    "name": "Rent, bills, paperwork and owner reports",
    "intro": "Owners and managers that use AI for rent collection and late rent, bills and statements, rent reviews, owner reports, onboarding and checking deals.",
    "items": [
      [
        "landlord-five-units-claude-assistant-bills-escrow-owner-report-jeremy-belcher",
        [
          "A property management assistant he built in Claude reads the paperwork routed to a dedicated inbox (utility bills, invoices, escrow statements and notices from his property-management software), checks that inbox daily, reconciles against the bank twice a month, and sends him and his wife a monthly owner report with rent collected, bills paid, open maintenance and the decisions they need to make. It drafts and he approves; it never contacts a tenant, vendor or owner on its own."
        ]
      ],
      [
        "landlords-24-units-baselane-asana-chatgpt",
        [
          "Baselane collects rent, flags unpaid tenants, categorizes expenses and reports on property performance; Asana assigns contractor and maintenance tasks; ChatGPT drafts emails and helps answer landlord-vs-tenant questions, including during their first eviction."
        ]
      ],
      [
        "property-manager-ai-collections-assistant-late-rent-voicemails-complete-realty-solutions",
        [
          "An AI collections assistant reads the delinquency list from AppFolio (read-only, nothing is written back), leaves voicemails for late tenants on a fixed schedule (the 6th, 10th, 15th, 21st and 25th of each month), drops tenants off once they're caught up, and sends every return call to the office phones so the admin team can respond."
        ]
      ],
      [
        "property-management-claude-chatgpt-gemini-rent-reviews-complaints-ray-white-ferntree-gully",
        [
          "Runs Claude agents that call ChatGPT and Gemini to prepare 160 monthly rent reviews across Ignite and PropertyMe, investigate tenant complaints by emailing staff and collating answers, flag missed calls and maintenance leakage from RingCentral call logs, and compile one-on-one staff coaching briefs."
        ]
      ],
      [
        "furnished-rentals-gemini-workspace-property-onboarding-attache",
        [
          "Helps staff word difficult messages to renters and property owners in Gmail, turns a meeting agenda into a notes template with follow-ups, tracks every step of onboarding a new property in Google Sheets, and takes over data entry the company used to outsource."
        ]
      ],
      [
        "solo-home-buying-investor-claude-replaced-marketing-bookkeeping-contractors-131-cash-home-buyers",
        [
          "Jandick says Claude now handles nearly every administrative task in his one-person real-estate investing business, from marketing to bookkeeping. He tells it what to do from his office; a human still has to check the information and give it the right prompts, and the AI takes it from there. He puts in 25 to 30 hours a week and estimates Claude puts in about the same."
        ]
      ],
      [
        "property-investor-ai-deal-checker-podcast-editor-uk-deal-exchange",
        [
          "An AI agent checks his UK Deal Exchange portal every 15 minutes, runs uploaded property deals through 28 AIs trained on over 625 past deals to stress-test numbers and assemble investor packages, then sends a summary for human approval before publishing; a separate AI podcast editor triggered by Google Drive edits and publishes his daily voice-note episodes."
        ]
      ]
    ]
  },
  {
    "key": "holiday-and-short-term-rentals",
    "name": "Holiday and short-term rentals",
    "intro": "Holiday-let owners, parks and short-stay managers that use AI for guest messages, bookings and guest guides.",
    "items": [
      [
        "vacation-rental-manager-ai-guest-messages-homely-stay",
        [
          "An AI answers routine guest questions within seconds across Airbnb, Booking.com and WhatsApp, while if-this-then-that automations release check-in instructions only after a guest completes verification, work out city tax by guest type, and sell early check-in, late checkout and extras as paid add-ons."
        ]
      ],
      [
        "cave-holiday-rental-chatgpt-agent-bookings-press-leonards-lookout",
        [
          "Automatically replies to new Airbnb bookings, checks and cross-references calendars across the booking platforms to avoid double bookings, keeps a care schedule for the property's plants, and found a journalist, drafted the pitch email and prepared talking points for the interview."
        ]
      ],
      [
        "vacation-rental-ai-guest-guide-booking-tracker-cottonwood-schoolhouse",
        [
          "AI tools helped her build a digital guide guests open on their phones instead of printed instructions, an online travel guide to Brown County restaurants, shops and attractions, and a tracker for reservations that compares one month with another, shows how each property is performing and surfaces booking trends she uses for pricing and marketing decisions. She also uses AI to draft website articles and social posts promoting local businesses and attractions, and reads every word before publishing."
        ]
      ],
      [
        "caravan-park-parkpa-ai-receptionist-5569-calls-289-bookings-stanthorpe-holiday-park",
        [
          "An AI receptionist on ParkPA answers the park's phone, website chat, SMS, Facebook and Instagram. It answers questions about sites, cabins, pets, check-in times and things to do, and books sites on its own. Anything it cannot handle, like a cancellation or a complicated group booking, becomes a written message and a staff task, and emergencies such as a guest who cannot find their site or a water leak alert the team straight away."
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function rentalGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('rentals.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('rentals.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function rentalRows() { return rentalGroups().flatMap(g => g.rows); }
export function rentalBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of rentalRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
