// Contractors and trades: shared by /contractors-and-trades/ and /contractors-and-trades.md.
// Picked by hand; every line shown is the entry's own job line, copied verbatim
// (checked below at build time: a line that is not found word for word in its entry fails the build).
import { useCases } from './usecases.mjs';

export const GROUPS = [
  {
    "key": "phone-calls-leads-and-bookings",
    "name": "Phone calls, leads and booking jobs",
    "intro": "Plumbers, HVAC shops, electricians, roofers, landscapers and other trades that use AI to answer calls and messages, triage emergencies and book jobs while the crew is working.",
    "items": [
      [
        "plumbing-company-ai-virtual-agent-superior-plumbing",
        [
          "Answers calls as a front-line call taker or as a fallback, books and reschedules appointments, and escalates to a human when needed."
        ]
      ],
      [
        "hvac-company-ai-voice-agent-bill-joplins",
        [
          "Answers inbound calls, schedules appointments and keeps customers off hold when a maintenance campaign makes the phones light up."
        ]
      ],
      [
        "hvac-plumbing-bilingual-voice-ai-dr-cool",
        [
          "Picks up instantly in English or Spanish, identifies the customer, figures out the issue and urgency, finds an open slot and confirms the booking."
        ]
      ],
      [
        "landscaping-company-ai-receptionist-jobber-make",
        [
          "An AI receptionist answers calls and books estimate visits directly in Jobber, and sends upset clients to the owner. A separate automation texts clients a photo after every service and routes happy clients to Google reviews."
        ]
      ],
      [
        "mobile-truck-repair-ai-receptionist-rite-wrench",
        [
          "Answers when nobody can get to the phone, collects the caller's contact info, vehicle details and reason for calling, and emails a transcript so the team can follow up prepared."
        ]
      ],
      [
        "family-plumber-ai-receptionist-messages-frankies-plumbing",
        [
          "Answers the phone when the plumber can't, takes clear messages with the caller's details, and logs them so he can call back between jobs."
        ]
      ],
      [
        "junk-removal-ai-phone-assistant-yelp-leads-bye-junk",
        [
          "Picks up calls the crew can't answer while out on jobs, takes messages so the team knows what each caller needs, sends notifications and gives quick quotes, working alongside the company's Yelp listing to capture leads."
        ]
      ],
      [
        "hvac-plumbing-ai-after-hours-agent-air-one",
        [
          "Answers after-hours and weekend calls in English and Spanish as \"Jenny,\" recognizes returning customers, triages emergencies, and books jobs straight onto the ServiceTitan schedule — including same-night emergency slots once the shop set job types and after-hours tech shifts correctly."
        ]
      ],
      [
        "plumbing-hvac-podium-ai-employee-warner-super-service",
        [
          "An AI Employee answers and rolls over phone calls after hours and during busy daytime periods, captures lead information, and keeps customer conversations going so the office is not stuck with voicemail or a per-minute answering service."
        ]
      ],
      [
        "plumber-ai-receptionist-emergency-triage-nicholls",
        [
          "Answers every call 24/7, routes burst pipes, no-heat and gas calls straight to the on-call engineer, takes down details for routine quotes and texts and emails the owner a summary of each call."
        ]
      ],
      [
        "tile-grout-ai-scheduling-assistant-books-estimates-grout-medic",
        [
          "An AI scheduling assistant named Sarah answers calls and web chats, books free in-home estimates live using real availability in the business's job software (ServiceMinder), creates the customer record, reschedules and cancels appointments, answers common service questions, screens callers outside the service area and hands off to the office only when a caller needs a person."
        ]
      ],
      [
        "lawn-care-owner-jobber-ai-receptionist-catches-missed-calls-perfect-pass",
        [
          "Jobber's AI receptionist answers first, 24/7, on a dedicated line that the owner's cell forwards to. It captures each caller's details, answers questions about how he gets paid (job-based pricing, invoice terms, payment methods) and notifies him to follow up. By his choice it does not quote prices or book jobs. Callers who hang up early get an automatic text, escalation keywords hand urgent or frustrated callers to him, and a confirmation text checks the address before he visits."
        ]
      ],
      [
        "plumbing-company-housecall-pro-ai-voice-quotes-good-guy",
        [
          "Housecall Pro's CSR AI voice agent answers 24/7, triages the issue and books onto the calendar; smart scheduling suggests technician, slot and route; Coach AI drafts line-item quotes from historical labor, materials and margins for on-site approval in about 90 seconds; Pipeline texts a review link two days after the job and a water-heater flush reminder six months later."
        ]
      ],
      [
        "commercial-electrician-ai-receptionist-job-briefs-hughes",
        [
          "Team-Connect's AI receptionist answers a local 0121 business number 24/7, captures structured commercial job briefs (company, site address, scope, access, timeline, budget when offered), emails Carl a summary within seconds, routes electrical emergencies to the on-call engineer, and sends Stripe invoices by SMS or email after the job."
        ]
      ],
      [
        "owner-operator-hvac-ai-receptionist-riley-ridgeline",
        [
          "An AI phone receptionist (\"Riley\") answers 24/7, collects each caller's name, number and what they need, texts qualified leads to the owner to call back, and filters out spam, misdials and vendor calls."
        ]
      ],
      [
        "plumbing-hvac-broccoli-ai-after-hours-overflow-calls-tuck-and-howell",
        [
          "Broccoli, an AI phone agent, answers calls on nights, weekends and when the phones are slammed in summer, supporting the company's customer service reps and booking jobs from those calls."
        ]
      ],
      [
        "plumbing-hvac-ai-website-chat-assistant-alexa-diy-safety-aaron-services",
        [
          "Answers homeowner plumbing and HVAC questions around the clock on the website (and through a hands-free Alexa version), walks people through preliminary troubleshooting, stops and escalates on gas, electrical, venting and pressurized-system questions, and offers real-time availability to book a visit when the job is beyond DIY."
        ]
      ],
      [
        "hvac-plumbing-servicetitan-ai-virtual-agent-summer-call-surge-comfort-now",
        [
          "ServiceTitan's AI Virtual Agent answers inbound calls, collects the job type, address and service issue, finds an open slot and books the appointment. The office phone only rings when a caller asks for a person, and that call goes straight to a customer service rep's wireless earpiece."
        ]
      ],
      [
        "garage-door-claude-voice-agent-leads-job-stories-seaside-garage-door",
        [
          "An AI voice agent, trained to answer the business phone in the owner's own voice, records each call and turns the transcript into a lead with the customer's name, address, phone number and notes; one tap moves it into his job system as a ticket. Claude also interviews him about finished jobs and writes job stories for his website and social media, and when a new review arrives the system pulls the job notes and before-and-after photos, replies to the customer and posts the story of the job with a homeowner tip."
        ]
      ],
      [
        "solo-electrician-podium-ai-employee-lead-response-sloan-electric",
        [
          "Podium's AI Employee handles incoming calls and messages and sends a first reply to every new lead within one to two minutes, so the conversation starts while the owner is working. Call transcripts, scheduling, estimates, invoices and customer notes sit in one system, and review requests go out automatically after each job."
        ]
      ],
      [
        "plumbing-shop-servicetitan-ai-virtual-agent-warranty-status-calls-gardner",
        [
          "An AI virtual agent the owner named Penny Pipes answers the repeated job-status calls from home warranty companies during every service window, so those calls no longer reach the office."
        ]
      ],
      [
        "roofer-cyberstaff-ai-receptionist-missed-calls-david-mchugh-roofing",
        [
          "Answers the calls the owner can't pick up, takes the caller's details, turns away cold callers and emails him a summary with the call recording, so he replies between jobs. It greets repeat callers by name."
        ]
      ],
      [
        "landscaping-company-gohighlevel-ai-voice-agent-813-calls-lawn-frogs",
        [
          "An AI voice agent named Amanda answers the main business line around the clock. She answers questions about services, takes the caller's name, number and job address, reads every detail back to confirm it, and hands a complete lead to the team. She books nothing the business can't deliver and doesn't pretend to be a person."
        ]
      ],
      [
        "pool-company-builds-own-ai-phone-receptionist-mill-bergen-pools",
        [
          "An AI phone receptionist answers the main line, tells a routine service question apart from an equipment problem or something that needs a person right away, asks the right questions, and passes what it collected to the right department (service, construction, retail or the office) so customers don't have to repeat themselves."
        ]
      ],
      [
        "windows-doors-firm-arrow-ai-receptionist-after-seven-call-centres-getty-glass",
        [
          "An AI receptionist named Stephanie answers the company's main freephone number whenever it rings, greets the caller, finds out what they need and takes their name, number and reason for calling, then sends that message straight to the team's inbox so they can call back."
        ]
      ],
      [
        "plumbing-company-podium-ai-employee-cloned-gm-voice-books-one-in-four-jobs-spicewood-plumbing",
        [
          "An AI employee named Lucy, speaking in a clone of the general manager's voice, greets callers, says it is a virtual assistant and books jobs. A second AI tool answers the manager's questions about revenue, invoices and technician hours, creates tasks and assigns customer conversations to staff. Calls are transcribed and texts recorded in one place, so she can pick up a conversation later from her phone."
        ]
      ],
      [
        "auto-repair-shop-tekmetric-ai-receptionist-missed-after-hours-calls-jossys-auto",
        [
          "Uses Tekmetric Receptionist to answer calls the shop's service advisors cannot reach during busy hours, after hours and on weekends, book appointments onto the live Tekmetric schedule, answer routine questions, deflect spam, and queue callback summaries with suggested next steps."
        ]
      ],
      [
        "plumbing-company-broccoli-ai-appointment-reminders-inbound-calls-answering-service-armstrong-plumbing",
        [
          "Uses Broccoli AI agents, which answer inbound calls and book jobs into the scheduling software the contractor already uses, follow up on open estimates and renew service memberships; Armstrong first used an automated appointment-reminder call, then moved inbound calls to the AI instead of a paid answering service."
        ]
      ]
    ]
  },
  {
    "key": "quotes-estimates-and-proposals",
    "name": "Quotes, estimates and proposals",
    "intro": "Trades that use AI to price jobs, turn site notes, photos or spreadsheets into estimates and proposals, and send quotes faster.",
    "items": [
      [
        "pool-demolition-contractor-grok-bot-chatgpt-five-minute-estimates-quickbooks-frisch-and-sons",
        [
          "On the walk-through he types the customer info, project details, scope and his pricing into the bot from his phone; it creates the customer in QuickBooks, turns his notes into a clean scope of work, drafts an itemized estimate, links it to the CRM and sends it to the homeowner after he reviews and approves it. Other bots draft invoices and change orders for his review, prepare contracts and schedule signed jobs, start an 811 DigAlert ticket for every project and track permits once a contract is signed, send clients updates as a start date gets close, and give new emails and inquiries a first reply while he is on a machine."
        ]
      ],
      [
        "landscaping-ai-voice-receptionist-quote-calculator-taylor-landscaping",
        [
          "A voice agent answers every call day and night, gives quotes, books appointments and callbacks, and routes emergencies to the owner's mobile. A website chatbot and a self-serve quote form use the same price list, and every lead lands in one shared inbox with a text and email to the owner."
        ]
      ],
      [
        "lawn-care-chatgpt-pricing-and-customer-texts-shades-of-green",
        [
          "Works out the average cost per single and double pass and the seed needed per square foot from the company's CRM production data, and drafts the pre-written texts technicians send customers when they spot a lawn problem, plus service descriptions, job descriptions and complex Excel functions."
        ]
      ],
      [
        "landscaper-claude-estimates-labor-underpricing-qa-landscaping",
        [
          "Claude turns the owner's dictated job scopes into estimates and checks costs against supplier prices and the company's past jobs before a quote goes to a customer; an analysis matching truck GPS stops with payroll data showed crews spend more time at billable sites than the pricing assumed."
        ]
      ],
      [
        "landscape-company-ai-estimate-spreadsheet-to-client-proposal-geared-for-growing",
        [
          "The owner gives an AI assistant the estimator's finished cost spreadsheet, the company's proposal template and examples of proposals it has actually sent, and asks it to flag inconsistencies, explain the scope in plain English and format everything for the client. He is also working toward a \"world model\" of the company: CRM entries, proposals, time entries, emails and meeting notes organized in a shared drive so the assistant can pull together the background before he talks to a client."
        ]
      ],
      [
        "electrician-liveswitch-video-quotes-grok-bot-admin-vancity-electric",
        [
          "On LiveSwitch video calls (sent to the client as a text link from Jobber), a saved prompt has the built-in AI check material prices, add labour, measure things like cable runs from the video and write a priced, line-item estimate that he edits before it goes into Jobber. Grok Bot, logged into his email, calendar and Jobber, starts draft quotes from contractors' drawings and scopes, drafts invoice and estimate follow-ups for his approval, flags which clients are happy, waiting or upset, and compares his recorded calls with the jobs he won."
        ]
      ],
      [
        "roofer-ai-photo-estimates-from-customer-driveway-rave-renovation",
        [
          "At each job he takes photos and, while still in the customer's driveway, loads them into an AI assistant without describing them. It points out the obvious problems it sees, sometimes things he had missed, and gives three prices he has set it up to base on his area: a cheap price, a middle-of-the-road price and an upscale price. He puts the estimate together and emails it to the customer before he drives away. He also has the AI set up canned replies he sends with one button when people message asking what a job will cost, asking them detailed questions, and a follow-up system that keeps contacting customers after an estimate goes out."
        ]
      ],
      [
        "flooring-blinds-shop-claude-built-voice-quoting-app-floors-2-go",
        [
          "Using Claude, the owner is building his own quoting app, Flondo (he calls it a platform), to quote and confirm customer orders. It started in August as a tool that fills in a quote from an email inquiry, is trained on the trade's price lists and processes, and its key feature is a voice-only mode so staff create jobs and quotes by talking to it instead of typing."
        ]
      ],
      [
        "window-cleaner-ai-agent-instant-quotes-whatsapp-earned-autonomy-smart-water",
        [
          "A quote form on the website works out an estimate for a standard house from where the windows are, the property type and the access to the back; gutters, fascias, soffits and commercial work go to a tailored quote. One AI agent with the same rules answers calls and messages on WhatsApp, Facebook and Instagram. For standard properties it can now give the quote, send the Direct Debit payment link and add the customer to the round. Anything it can't price the same way as the website, such as a gutter clean, goes to Ash first, and the agent takes their answer back to the customer."
        ]
      ],
      [
        "auto-body-shop-chatgpt-editable-quote-template-from-paper-pads-perfect-dash",
        [
          "Fed shop details and photos of ten past paper quotes into ChatGPT to build an editable repair-quote template that employees can fill out and send to customers, while the owner keeps final price review."
        ]
      ],
      [
        "design-build-company-microsoft-copilot-project-plans-quotes-seven-development",
        [
          "Uses Microsoft Copilot to put project plans together and draft detailed customer quotes and project timelines from approved project documents, pricing templates and schedules, with the lead project manager reviewing and signing off on every number before it goes to the customer and lender."
        ]
      ]
    ]
  },
  {
    "key": "invoices-books-and-job-costing",
    "name": "Invoices, books and job costing",
    "intro": "Trades that use AI to code and file invoices, check supplier prices, cost jobs and keep the office paperwork moving.",
    "items": [
      [
        "pool-demolition-contractor-grok-bot-chatgpt-five-minute-estimates-quickbooks-frisch-and-sons",
        [
          "On the walk-through he types the customer info, project details, scope and his pricing into the bot from his phone; it creates the customer in QuickBooks, turns his notes into a clean scope of work, drafts an itemized estimate, links it to the CRM and sends it to the homeowner after he reviews and approves it. Other bots draft invoices and change orders for his review, prepare contracts and schedule signed jobs, start an 811 DigAlert ticket for every project and track permits once a contract is signed, send clients updates as a start date gets close, and give new emails and inquiries a first reply while he is on a machine."
        ]
      ],
      [
        "contractor-chatgpt-seo-invoice-filing-beach-cities-builder",
        [
          "Rebuilds local SEO pages and metadata to win more remodel leads, and runs a script that reads subcontractor invoices from email and files each one in the right job folder."
        ]
      ],
      [
        "construction-contractor-microsoft-copilot-invoice-coding-agent-perry-contracting",
        [
          "Reads each vendor invoice, works out the right general-ledger code and job, prefills the entry, and sends it to the project manager for review in Microsoft Teams; approved invoices are imported into the accounting software automatically."
        ]
      ],
      [
        "landscape-company-chatgpt-virtual-cfo-budget-landscape-endeavors",
        [
          "A project in the paid version of ChatGPT is told \"You are my CFO\", given what the business does and its parameters, and loaded with the company's financials, spreadsheets, budgets and other documents. It analyzes numbers, tracks margins and helps build budgets, and is set up to pressure-test information and double-confirm every assumption before answering. Managers also use ChatGPT to keep emails professional and to draft responses to difficult situations."
        ]
      ],
      [
        "plumber-meta-muse-invoice-tagging-supplier-prices-aune-plumbing",
        [
          "Meta Muse, an AI agent with access to the owner's tools, read three years of Housecall Pro invoices and tagged customers for marketing, compared prices between two plumbing suppliers, flagged invoices with early-pay discounts, audited recurring subscriptions and replied to time-sensitive email while he was on a boiler job, with nothing sent without his say."
        ]
      ],
      [
        "landscaping-company-claude-add-ons-aspire-job-costing-good-earth",
        [
          "Claude-powered add-ons built on the company's Aspire field-service software analyse clock-in times, job photos and real-time job costs against labor estimates and budgets, and turn that into checklists for field crews or targeted training. The company also uses AI to create renderings of work being discussed with clients and for back-office processing and analysis."
        ]
      ],
      [
        "plumbing-heating-custom-ai-assistant-plans-report-invoices-jades-heating",
        [
          "A custom AI assistant, set up by a local builder who ties it into the software a business already uses (QuickBooks, customer management apps, email, text messages and calendars), handles the office work an office manager used to do. It drafts reports from construction plans, tracks utility bills across the owner's rental properties, alerts him when vendor part prices are trending upward, and checks online competitors' prices before he pays an invoice."
        ]
      ],
      [
        "one-man-electrician-claude-admin-ad-tracking-40-to-150-hours-simon-barker",
        [
          "Claude handles the admin around the electrical work: ad tracking, pricing rules, enquiry routing and follow-ups. He is also building automations on top of it that keep giving him time back each week."
        ]
      ],
      [
        "hvac-plumbing-claude-quickbooks-onboarding-avoca-notebooklm-bws",
        [
          "Uses Claude connected directly to QuickBooks Online for quarterly financial executive summaries and visual reporting, builds CSR onboarding plans in Claude, runs Avoca for after-hours AI phone calls, and uses Google NotebookLM to turn business books into audio summaries for staff."
        ]
      ]
    ]
  },
  {
    "key": "scheduling-dashboards-and-the-crew",
    "name": "Scheduling, dashboards and the crew",
    "intro": "Trades that use AI to propose schedule changes, build live dashboards, coach technicians and win back past customers.",
    "items": [
      [
        "roofing-contractor-copilot-studio-scheduling-agent-dc-roofing",
        [
          "A custom Microsoft Copilot Studio agent works in the background on one live job board, proposing schedule changes when jobs move and matching jobs to contractors from a skills matrix, while the construction manager approves every change. Power Automate turns outgoing quote emails into jobs in monday.com with SharePoint folders, and contractors get automatic emails and texts when their jobs move."
        ]
      ],
      [
        "hvac-plumbing-company-ai-built-servicetitan-dashboard-standup-summaries-debrief-app-genz-ryan",
        [
          "Ryan's first project was a platform connected to ServiceTitan that refreshes every hour, run by a Python script AI wrote for him. The company's daily 15-minute standup huddles are recorded and transcribed, with AI pulling out action items and keeping a running history, and each morning managers can start with a five-day AI-generated summary by division that looks for recurring problems and suggests adjustments. He also used AI to build an app called Debrief that walks each manager through a conversational review of any KPIs that fell short that day, creates action items and calendar reminders, and gives him a summary of every manager's debrief the next morning. In the field, AI checks technicians' required photos, for example whether a furnace picture really shows the cover off and is clear enough, and can recognize an electrical panel subject to a national recall in a plumber's photo so a customer service rep can follow up with the homeowner."
        ]
      ],
      [
        "hvac-plumbing-company-ai-built-hourly-servicetitan-kpi-dashboard-jays-heating-air-plumbing",
        [
          "Vaughan used AI to build a live KPI dashboard that pulls information directly from ServiceTitan and refreshes every hour, with its own view for each department. He mostly watches how much work each department has committed to for the day and where there is unused capacity to fill; if a department is short on sales calls, management can address it while there is still time."
        ]
      ],
      [
        "hvac-plumbing-servicetitan-claude-agents-technician-coaching-airworks-solutions",
        [
          "Downloads in-home technician visit recordings from ServiceTitan Field Pro (captured on technicians' iPads and phones) and feeds them into Anthropic Claude agents to give technicians fast, same-day coaching feedback against visit standards, while also rebuilding its website for AI answer engines."
        ]
      ],
      [
        "hvac-electrical-contractor-ai-workflow-lapsed-customer-outreach-23-jobs-acadiana-comfort-systems",
        [
          "The team built a shared workflow with AI to organize outreach to hundreds of customers who hadn't scheduled service in more than a year: the calls every owner knows they should make and almost none have time for."
        ]
      ]
    ]
  },
  {
    "key": "customer-emails-and-marketing",
    "name": "Customer emails and marketing",
    "intro": "Sole traders and small firms that use AI to write customer emails from voice notes, draft social posts and rebuild local search pages.",
    "items": [
      [
        "sole-trader-builder-gemini-voice-notes-to-customer-emails-paint-mockups-daniel-smoker",
        [
          "Instead of handwritten notes, he turns on the mic and talks to Google Gemini, then asks it to put his words into a clear, professional, customer-friendly email, and to suggest what to add, such as reminding customers about extra services like dustless sanding. He also has it help write social posts and blogs for his website, and uses Gemini's image generation to make mock-ups so homeowners can see a paint colour before he starts."
        ]
      ],
      [
        "one-man-flooring-firm-gemini-social-posts-six-years-job-data-grimley-flooring",
        [
          "He gives Google Gemini a list of topics his customers might care about and asks it for fresh angles; once he approves one, it writes the post. He also fed Gemini six years of business data, including where he quoted and which jobs he won, and asked it to look for patterns. Next he plans a website assistant powered by Google's Gemini Notebook that answers customer questions from the information he gives it."
        ]
      ],
      [
        "contractor-chatgpt-seo-invoice-filing-beach-cities-builder",
        [
          "Rebuilds local SEO pages and metadata to win more remodel leads, and runs a script that reads subcontractor invoices from email and files each one in the right job folder."
        ]
      ]
    ]
  }
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function tradeGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('trades.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('trades.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function tradeRows() { return tradeGroups().flatMap(g => g.rows); }
export function tradeBusinesses() {
  const seen = new Set(), out = [];
  for (const { u } of tradeRows()) if (!seen.has(u.slug)) { seen.add(u.slug); out.push(u); }
  return out;
}
