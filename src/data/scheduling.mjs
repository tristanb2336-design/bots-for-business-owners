// "Scheduling and bookings": entries whose own text says the business uses AI to book appointments,
// viewings or service jobs, recover unfinished bookings or reschedule, draft staff schedules and prep,
// or keep a person in charge of schedule changes.
// Shared by /scheduling-and-bookings/ and /scheduling-and-bookings.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results (checked below at
// build time: a line that is not found word for word in its entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    key: 'booking',
    name: 'Booking appointments, viewings and service jobs',
    intro: 'Answering calls or chat enquiries and putting confirmed appointments, viewings or jobs straight onto the calendar.',
    items: [
      [
        'dog-salon-ai-receptionist-google-calendar-paws-48',
        [
          'Answers the salon phone, books grooming appointments directly onto the owner\'s Google Calendar, and routes urgent calls straight to her cell.',
          '"Not only is it just taking a message, but it\'s also dropping that appointment on my Google Calendar," Angela says.'
        ]
      ],
      [
        'lettings-agency-ai-chatbot-qr-viewings-tenant-faq-notts-relocate',
        [
          'An AI chatbot of the owner, reached through QR codes on the agency\'s letting boards, books viewings with no human involved, asks the income eligibility questions (minimum £14k to rent a room) before offering a calendar slot, sends application forms, and links to Stripe payment links for holding deposits.'
        ]
      ],
      [
        'landscaping-ai-voice-receptionist-quote-calculator-taylor-landscaping',
        [
          'A voice agent answers every call day and night, gives quotes, books appointments and callbacks, and routes emergencies to the owner\'s mobile.',
          'Quotes issued rose from about 12 to 31 a week and booked jobs from about 5 to 9 a week.'
        ]
      ],
      [
        'hvac-company-ai-voice-agent-bill-joplins',
        [
          'Answers inbound calls, schedules appointments and keeps customers off hold when a maintenance campaign makes the phones light up.',
          'Handled more than 1,300 calls in just over three months, with more than 90% resulting in booked jobs and 72% completed without human help (per ServiceTitan\'s announcement).'
        ]
      ],
      [
        'plumbing-hvac-broccoli-ai-after-hours-overflow-calls-tuck-and-howell',
        [
          'Broccoli, an AI phone agent, answers calls on nights, weekends and when the phones are slammed in summer, supporting the company\'s customer service reps and booking jobs from those calls.',
          '2,254 calls answered and 375 jobs booked in the past year (vendor figures).'
        ]
      ]
    ]
  },
  {
    key: 'rescheduling',
    name: 'Recovering unfinished bookings and rescheduling',
    intro: 'Following up when a customer drops out halfway through booking, rescheduling appointments and catching late-client calls.',
    items: [
      [
        'salon-abandoned-booking-recovery-claude-hottie-hair',
        [
          'When someone starts an online booking — service, stylist, date or time — and leaves halfway, a recovery flow emails them about the exact service and stylist, follows with a text, and later may add an incentive, without staff chasing anyone.',
          '16% of abandoned bookings came back through the email flow (per Frehner\'s first-hand Medium post).',
          '17.3% once text messages were added.'
        ]
      ],
      [
        'plumbing-company-ai-virtual-agent-superior-plumbing',
        [
          'Answers calls as a front-line call taker or as a fallback, books and reschedules appointments, and escalates to a human when needed.',
          'Piper averages an 80% booking rate as a front-line call taker, with a 30% escalation rate (per ServiceTitan).'
        ]
      ],
      [
        'salon-ai-receptionist-missed-calls-locd-and-braided',
        [
          'Answers incoming calls using the salon\'s own website and business info, handles questions about services, specialties and availability, captures messages like a client running late, and sends the team call summaries plus an end-of-day recap.',
          '"We definitely have had an increase in booking and client retention," Allester says; the story does not give an exact figure.'
        ]
      ]
    ]
  },
  {
    key: 'staff',
    name: 'Staff schedules, shifts and kitchen prep',
    intro: 'Spotting shift conflicts, managing staff rosters and turning event menus into prep schedules.',
    items: [
      [
        'cafes-square-managerbot-daily-reports-inventory-schedules-roddy-vending',
        [
          'Uses Square Managerbot inside Square Dashboard to deliver a morning recap of the previous day across all four cafes, flag inventory risks before items run out, catch catalog issues before customers see them, and surface staff schedule conflicts — with owner approval required before any action executes.'
        ]
      ],
      [
        'bbq-restaurant-owner-builds-kitchen-operations-app-with-claude-zavalas-barbecue',
        [
          'A phone-friendly operations app, built with Claude Code, that replaced every spreadsheet in the business: inventory and par levels, live food cost, prep, staff scheduling, catering from first inquiry to invoice, and invoicing for the arena venues the restaurant cooks for.'
        ]
      ],
      [
        'bakery-chatgpt-invoicing-forecasting-allergens-bakery-de-stefano',
        [
          'He also uses it for recipes, staff shifts and holidays, ingredient and allergen control, insurance reviews, ad-campaign analysis and raw-material price alerts.'
        ]
      ],
      [
        'deli-grocer-gemini-catering-recipe-scaling-edys-grocer',
        [
          'Scales family recipes into bulk catering batches, turns event menus into aisle-by-aisle shopping lists and prep schedules with shared ingredients totaled, and suggests ingredient swaps for dietary restrictions that keep the dishes\' flavor.'
        ]
      ]
    ]
  },
  {
    key: 'approval',
    name: 'Keeping a person in charge of schedule changes',
    intro: 'Letting AI propose reschedules or drafts while an owner or manager approves every change — or pacing scheduling automation carefully.',
    items: [
      [
        'roofing-contractor-copilot-studio-scheduling-agent-dc-roofing',
        [
          'A custom Microsoft Copilot Studio agent works in the background on one live job board, proposing schedule changes when jobs move and matching jobs to contractors from a skills matrix, while the construction manager approves every change.',
          '"The agent can now reschedule in minutes, but the human in the loop is still the most important part," says Commuserv\'s COO.'
        ]
      ],
      [
        'cafes-square-managerbot-daily-reports-inventory-schedules-roddy-vending',
        [
          'Keeps the owner in control: every Managerbot action, including drafted staff schedules, requires seller approval before it executes.'
        ]
      ],
      [
        'physical-therapy-clinics-ambient-ai-notes-drops-ai-receptionist-activept',
        [
          'Intentionally pacing insurance verification, scheduling and records automation to respect medical privacy rules, without reducing headcount.'
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function schedulingGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('scheduling.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('scheduling.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function schedulingRows() { return schedulingGroups().flatMap(g => g.rows); }
export function schedulingBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of schedulingRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
