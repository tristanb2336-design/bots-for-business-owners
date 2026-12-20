// "Quotes, estimates and proposals": entries whose own text says the business uses AI to draft quotes and estimates,
// give instant chat/web/phone quotes, turn spreadsheets or calls into client proposals, or check labor/material pricing
// before a quote goes out. Shared by /quotes-and-estimates/ and /quotes-and-estimates.md.
// Picked by hand, and every line shown is copied verbatim from the entry's own job, story or results (checked below at
// build time: a line that is not found word for word in its entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    key: 'drafting',
    name: 'Drafting quotes and estimates faster',
    intro: 'Turning job photos, video calls, dictated scopes, paper quote pads or field notes into structured, line-item estimates.',
    items: [
      [
        'auto-body-shop-chatgpt-editable-quote-template-from-paper-pads-perfect-dash',
        [
          'Fed shop details and photos of ten past paper quotes into ChatGPT to build an editable repair-quote template that employees can fill out and send to customers, while the owner keeps final price review.',
          'Quotes improved in quality and the time spent preparing them dropped within days, freeing the owner to spend more time on the shop floor.'
        ]
      ],
      [
        'electrician-liveswitch-video-quotes-grok-bot-admin-vancity-electric',
        [
          'On LiveSwitch video calls (sent to the client as a text link from Jobber), a saved prompt has the built-in AI check material prices, add labour, measure things like cable runs from the video and write a priced, line-item estimate that he edits before it goes into Jobber.',
          "Six quotes in a day by video, against about four a day when he drove to each site (owner's figures)."
        ]
      ],
      [
        'roofer-ai-photo-estimates-from-customer-driveway-rave-renovation',
        [
          "At each job he takes photos and, while still in the customer's driveway, loads them into an AI assistant without describing them. It points out the obvious problems it sees, sometimes things he had missed, and gives three prices he has set it up to base on his area: a cheap price, a middle-of-the-road price and an upscale price.",
          "Estimates go out from the customer's driveway instead of that night or the next day."
        ]
      ],
      [
        'plumbing-company-housecall-pro-ai-voice-quotes-good-guy',
        [
          'Coach AI drafts line-item quotes from historical labor, materials and margins for on-site approval in about 90 seconds',
          'On-site quotes that used to need night re-keying can be approved in about 90 seconds.'
        ]
      ],
      [
        'flooring-blinds-shop-claude-built-voice-quoting-app-floors-2-go',
        [
          "It started in August as a tool that fills in a quote from an email inquiry, is trained on the trade's price lists and processes, and its key feature is a voice-only mode so staff create jobs and quotes by talking to it instead of typing."
        ]
      ],
      [
        'cake-studio-claude-code-order-system-bakery-buddy-marin-cake-studio',
        [
          "Turns a customer's late-night text into a quote, invoice, deposit, calendar slot and shopping list; tracks orders, customers, inventory and recipes"
        ]
      ]
    ]
  },
  {
    key: 'instant',
    name: 'Instant chat, web and phone quotes',
    intro: 'WhatsApp, website and phone agents that price common jobs from a price list or photo and book estimate appointments around the clock.',
    items: [
      [
        'upholstery-cleaning-whatsapp-ai-quotes-maribel-clean',
        [
          'Greets customers on WhatsApp, asks for city and item details, prices a sofa from a photo, gives instant quotes, negotiates small discounts, understands voice notes and books the job, including between midnight and 5 AM.',
          'Time to close a deal dropped from 30 minutes to three.'
        ]
      ],
      [
        'landscaping-ai-voice-receptionist-quote-calculator-taylor-landscaping',
        [
          "A voice agent answers every call day and night, gives quotes, books appointments and callbacks, and routes emergencies to the owner's mobile. A website chatbot and a self-serve quote form use the same price list, and every lead lands in one shared inbox with a text and email to the owner.",
          'Quotes issued rose from about 12 to 31 a week and booked jobs from about 5 to 9 a week.'
        ]
      ],
      [
        'tile-grout-ai-scheduling-assistant-books-estimates-grout-medic',
        [
          "An AI scheduling assistant named Sarah answers calls and web chats, books free in-home estimates live using real availability in the business's job software (ServiceMinder)",
          "1,565 inbound calls answered and 755 estimates booked through October 2026 (per the consultant's case study).",
          '44% of inbound calls ended with a booked appointment; 88 estimates were booked on nights and weekends.'
        ]
      ]
    ]
  },
  {
    key: 'proposals',
    name: 'Client proposals and comparing vendor quotes',
    intro: 'Turning cost spreadsheets, recorded sales calls or past jobs into polished client proposals, and comparing incoming vendor quotes against a budget.',
    items: [
      [
        'landscape-company-ai-estimate-spreadsheet-to-client-proposal-geared-for-growing',
        [
          "The owner gives an AI assistant the estimator's finished cost spreadsheet, the company's proposal template and examples of proposals it has actually sent, and asks it to flag inconsistencies, explain the scope in plain English and format everything for the client.",
          'Work that used to take a full morning of formatting and proofreading is now mostly done by the assistant.'
        ]
      ],
      [
        'wedding-planner-florist-gemini-catering-quotes-mood-boards-proposals-pollyanna-richter',
        [
          "Gemini, connected to her Google Workspace, pulls files from Google Drive and compares vendor quotes against a client's budget, creates mood-board images for design proposals, builds first-draft floral proposals from a similar past wedding plus her wholesaler's stem prices and target margins",
          'First-draft floral proposals for weddings up to 12 months out start from a similar past wedding, her stem prices and her target margins; she verifies and finalizes each one.'
        ]
      ],
      [
        'brewery-ai-agent-built-events-crm-distributor-ordering-app-schoolhouse-brewing',
        [
          'An AI agent the owner works with turns each recorded sales call into a drafted email, a proposal and updates to the events CRM and Google Sheet. The CRM itself, with a lead pipeline, master calendar, event checklists and a quick-quote calculator he fills in while on the phone, was built by an AI chat assistant driving a coding agent.'
        ]
      ],
      [
        'solo-ai-consultancy-free-copilot-chatgpt-launch-pricing-proposals-trnsfrmaitn',
        [
          "Uses Microsoft Copilot and OpenAI's ChatGPT to pressure-test business offers, draft brand copy, website text and a lead-magnet ebook, research workshop pricing, and help with proposals and client strategy."
        ]
      ]
    ]
  },
  {
    key: 'checking',
    name: 'Checking the numbers and keeping sign-off human',
    intro: 'Auditing estimates against supplier prices, GPS/payroll data and actual job costs — and keeping a person in charge of every price before it goes out.',
    items: [
      [
        'landscaper-claude-estimates-labor-underpricing-qa-landscaping',
        [
          "Claude turns the owner's dictated job scopes into estimates and checks costs against supplier prices and the company's past jobs before a quote goes to a customer; an analysis matching truck GPS stops with payroll data showed crews spend more time at billable sites than the pricing assumed.",
          "Found labor costs were about 10% higher than the company had been pricing (owner's figure, per RuntimeWire)."
        ]
      ],
      [
        'landscape-company-ai-estimate-spreadsheet-to-client-proposal-geared-for-growing',
        [
          'Every price, date and promise is still checked by a person; AI is not used to set prices or make field decisions.'
        ]
      ],
      [
        'auto-body-shop-chatgpt-editable-quote-template-from-paper-pads-perfect-dash',
        [
          'Employees can fill out the editable quote template and send proposals to customers while the owner still checks and adjusts the numbers before final confirmation.'
        ]
      ],
      [
        'landscaping-company-claude-add-ons-aspire-job-costing-good-earth',
        [
          "Claude-powered add-ons built on the company's Aspire field-service software analyse clock-in times, job photos and real-time job costs against labor estimates and budgets, and turn that into checklists for field crews or targeted training."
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
export function estimateGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('estimates.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('estimates.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function estimateRows() { return estimateGroups().flatMap(g => g.rows); }
export function estimateBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of estimateRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
