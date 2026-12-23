// "Phone answering": entries whose own text says the business uses AI to answer customer phone calls,
// take phone orders or book jobs, catch after-hours and rush calls, hand off to humans, or where owners
// dropped an AI phone agent or hit customer pushback.
// Shared by /phone-answering/ and /phone-answering.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results (checked below at
// build time: a line that is not found word for word in its entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    key: 'orders-and-bookings',
    name: 'Taking phone orders and booking jobs',
    intro: 'Answering inbound customer calls directly, taking takeout orders into the POS, or booking appointments and service jobs.',
    items: [
      [
        'pizzeria-ai-phone-orders-boardwalk-pizza',
        [
          'Answers every phone call, takes orders (including half-and-half pizzas, coupons and specials), answers dietary questions and sends orders straight into the point-of-sale system.',
          'Across 5,000+ calls, the agent took 1,500+ orders and captured over $70,000 in revenue (per the vendor case study).'
        ]
      ],
      [
        'pizzeria-phone-ai-prepaid-takeout-fournos',
        [
          'Takes unscripted phone orders, answers questions, collects payment over the phone and sends the ticket straight to the kitchen. Customers just walk in, say their name and pick up.',
          'Orders are placed, paid and routed in about one minute (per the case study).'
        ]
      ],
      [
        'pizzeria-loman-ai-phone-orders-crush-pizza',
        [
          'Handles at least a thousand calls per month at each store, per the owner.',
          '"We can\'t imagine going back to like a Friday night and answering the phones," the owner told the Globe.'
        ]
      ],
      [
        'pizzeria-ai-phone-agent-friday-rush-upsells-dechecos',
        [
          'Only 6 to 7 percent of callers ask for a person (per Hospitality Technology).',
          'Average ticket rose from $31 to $35 with automated upsells; prompting callers to add potato wedges raised wedge sales 30 percent in one week.'
        ]
      ],
      [
        'hvac-company-ai-voice-agent-bill-joplins',
        [
          'Handled more than 1,300 calls in just over three months, with more than 90% resulting in booked jobs and 72% completed without human help (per ServiceTitan\'s announcement).'
        ]
      ],
      [
        'dog-salon-ai-receptionist-google-calendar-paws-48',
        [
          'Answers the salon phone, books grooming appointments directly onto the owner\'s Google Calendar, and routes urgent calls straight to her cell.',
          'Upfirst handles ten to twenty calls a day for the salon, according to the vendor\'s customer story.'
        ]
      ]
    ]
  },
  {
    key: 'missed-and-overflow',
    name: 'Catching missed, rush and after-hours calls',
    intro: 'Picking up when the crew is cooking, on a job site or closed for the night so leads do not hang up and call a competitor.',
    items: [
      [
        'hot-chicken-shop-ai-phone-ordering-fiery-nashville',
        [
          'Weekly missed calls went from about 113 to 0, according to the vendor\'s case study.',
          'Single-item call length dropped from 130 seconds to 35 seconds.'
        ]
      ],
      [
        'mobile-truck-repair-ai-receptionist-rite-wrench',
        [
          'Answers when nobody can get to the phone, collects the caller\'s contact info, vehicle details and reason for calling, and emails a transcript so the team can follow up prepared.',
          'The owner estimates 1–2 new customers a week, about a 5–10% increase in weekly volume.'
        ]
      ],
      [
        'landscaping-ai-voice-receptionist-quote-calculator-taylor-landscaping',
        [
          'After four weeks, 100% of inbound calls were answered, up from about 62% (per the developer).',
          'The owner\'s time on phones and admin fell from 14 to 4 hours a week; about 7% of calls still fall back to a callback or transfer to him.'
        ]
      ]
    ]
  },
  {
    key: 'human-handoff',
    name: 'Keeping a person on handoffs and sensitive calls',
    intro: 'Using an AI phone agent as a front-line helper or fallback while routing upset callers, complex problems or people who ask for a human straight to staff.',
    items: [
      [
        'plumbing-company-ai-virtual-agent-superior-plumbing',
        [
          'Answers calls as a front-line call taker or as a fallback, books and reschedules appointments, and escalates to a human when needed.',
          'Piper averages an 80% booking rate as a front-line call taker, with a 30% escalation rate (per ServiceTitan).'
        ]
      ],
      [
        'landscaping-company-ai-receptionist-jobber-make',
        [
          'An AI receptionist answers calls and books estimate visits directly in Jobber, and sends upset clients to the owner.',
          'She listened to every call and adjusted the prompt, training it \'like a junior employee\'.'
        ]
      ],
      [
        'restaurant-ai-phone-agent-silvios',
        [
          'Answers every call instantly during the lunch and dinner rush, takes orders straight into the system, and transfers callers who want a person to staff.'
        ]
      ]
    ]
  },
  {
    key: 'setbacks-and-pushback',
    name: 'Where owners dropped an AI phone agent or hit pushback',
    intro: 'Real cases where customers disliked talking to a bot, sales dropped, or the owner had to change store policy around phone orders.',
    items: [
      [
        'pizzeria-ditches-ai-phone-order-system-after-customer-pushback-dedham-house-of-pizza',
        [
          'Received customer complaints and requests to speak with a human after launching AI phone ordering — "It was negative all around," the owner told WBZ NewsRadio.',
          'Shut off the AI phone system, apologized publicly on Facebook and moved phone orders back to the front-of-house team.'
        ]
      ],
      [
        'physical-therapy-clinics-ambient-ai-notes-drops-ai-receptionist-activept',
        [
          'Dropped AI receptionists after testing because "it didn\'t feel real," keeping a live person on screen via Welcome Wear instead.'
        ]
      ],
      [
        'takeaway-mangia-mangia-ai-phone-orders-pay-first-bluebells',
        [
          'Phone orders are now paid before pick-up; cash customers order and pay at the counter, "no different from walking into McDonald\'s or KFC," the owner said.'
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function phoneGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('phone.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('phone.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function phoneRows() { return phoneGroups().flatMap(g => g.rows); }
export function phoneBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of phoneRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
