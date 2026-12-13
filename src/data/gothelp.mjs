// "Who helped them set it up": entries whose own text says where the owner got help getting started with AI or
// building the tool: a class or workshop, a free coaching program, a consultant, agency or developer, or family,
// students and friends; plus owners who say they did it with no developer at all. Shared by /getting-help/ and
// /getting-help.md. Different from /built-their-own/ (what owners built) and /rolling-it-out/ (how they introduced it
// to staff): this page answers "do I need to hire someone?". Picked by hand, but every line shown is copied verbatim
// from the entry's own job, story or results (checked below at build time: a line that is not found word for word in
// its entry fails the build). Nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

export const GROUPS = [
  { key: 'classes', name: 'Classes, workshops and courses',
    intro: 'Owners who learned in a local class, a university or nonprofit workshop, a bank-funded program, or a free online course, some of them run by the AI vendors themselves.',
    items: [
      ['bookstore-ai-built-staff-dashboard-special-orders-naughty-dog-books', ['Tarin Paradise was one of eight Brown County business owners in Project Fish, a 10-week class run by The STEAMery, a local nonprofit, that wrapped up on October 21, 2026.', 'Built by the owner without knowing how to code, during a 10-week class.']],
      ['vacation-rental-ai-guest-guide-booking-tracker-cottonwood-schoolhouse', ['She already used AI before joining Project Fish, a 10-week class for local business owners run by The STEAMery, a Brown County nonprofit, which wrapped up on October 21, 2026, and said the class helped her take the business much further.', '"The class has been outstanding, and I would say life changing" (owner\'s words); she says it let her do things she never would have had the time or money to do on her own.']],
      ['artist-shop-owner-ai-pricing-handmade-work-nashville-mercantile', ['The instructor told the class AI "really gets things wrong," so they practised checking its work.']],
      ['shoe-store-cross-checks-ai-assistants-accounting-inventory-springfield-running-center', ['After a six-week AI workshop sponsored by Innovate Springfield, she says she became more confident using AI in day-to-day business.']],
      ['catering-venue-chatgpt-claude-checklists-recipe-scaling-arlingtons', ['Reilly completed a six-week Innovate Springfield AI workshop sponsored by Downtown Springfield, Inc.']],
      ['vietnamese-restaurant-owner-uses-gemini-for-emails-reviews-and-contracts-saigon-sisters', ['Mary Nguyen Aregoni started using Gemini early in 2026 after taking free online AI courses and a webinar from Goldman Sachs\' 10,000 Small Businesses program.']],
      ['flooring-blinds-shop-claude-built-voice-quoting-app-floors-2-go', ['The business uses the Tradify job management app, but after attending an AI course last Christmas he started building his own bespoke platform with Claude.']],
      ['handweaver-microsoft-copilot-product-descriptions-instagram-website-inishbofin', ['After a free introductory AI course run by Microsoft with Galway County Council and FIT, she learned to write a detailed prompt about a piece for Copilot.', '"It\'s only when I did the course when I saw how easy it was to do it."']],
      ['wedding-planner-florist-gemini-catering-quotes-mood-boards-proposals-pollyanna-richter', ['She took the Google AI Fundamentals course.']],
      ['training-business-meta-business-agent-routine-enquiries-speakeasy-lab', ['Co-founder and lead trainer Gerald Wong attended Meta Upskill Day 2026 in Singapore, where Meta trained small businesses on setting up agents for WhatsApp and Messenger enquiries.']],
      ['cracker-maker-microsoft-copilot-designer-packaging-takoma', ['Alfitrah, the 23-year-old current owner and an architecture graduate, joined the AILeap Nusantara class at a Microsoft Elevate AI Innovation Week.']],
    ] },
  { key: 'coaching', name: 'Free coaching and small-business advisers',
    intro: 'Owners helped one to one by a local AI coach in a free program or by their Small Business Development Center.',
    items: [
      ['microgreens-farm-chatgpt-restaurant-outreach-ghost-grow-843', ['He was reluctant to use AI until Jim Reilly, a local AI teacher who co-founded Charleston AI and is a partner in OpenAI\'s new OpenWorks program, showed him how to use ChatGPT to target restaurants that already buy microgreens.', 'OpenWorks gives eligible independent US small businesses free one-on-one coaching and three months of ChatGPT Business at no cost.']],
      ['sign-shop-chatgpt-codex-inventory-vendor-prices-sign-badgers', ['Jake Ottiger, a partner in OpenAI\'s OpenWorks program, showed her how to use Codex and ChatGPT to automate it.']],
      ['miniatures-gift-shop-chatgpt-inventory-dashboard-tiny-things', ['Jake Ottiger, a partner in OpenAI\'s OpenWorks program, showed the owners how to use ChatGPT to build the dashboard themselves.']],
      ['caribbean-sushi-chatgpt-marketing-emails-tropirollz', ['He compared it to having an extra team member, and credited the SBDC at FIU with helping him adopt AI in a useful way.']],
    ] },
  { key: 'hired', name: 'A consultant, agency or developer set it up',
    intro: 'Businesses that paid someone to build or install the AI, often an AI phone receptionist, and what that looked like. Many of these accounts come from the consultant or agency itself, and are marked.',
    items: [
      ['tile-grout-ai-scheduling-assistant-books-estimates-grout-medic', ['A consultant, Explained Consulting, built the assistant on Retell AI and n8n workflows with a direct ServiceMinder connection, and reviews calls to fix weak spots one release at a time.']],
      ['landscaping-ai-voice-receptionist-quote-calculator-taylor-landscaping', ['Off-the-shelf options had been quoted at £400 a month and up, so a developer, LGP.dev, built all three tools around one shared price list so the bot never quotes a different price from the website.']],
      ['lawn-care-owner-jobber-ai-receptionist-catches-missed-calls-perfect-pass', ['A local consultant set up the add-on inside Jobber, which he already used for quoting.']],
      ['landlord-ai-voice-agent-tenant-repair-calls-macosie-properties', ['The agent was built with the IT and phone provider Flotek in one consultancy session.']],
      ['landscaping-company-gohighlevel-ai-voice-agent-813-calls-lawn-frogs', ['Its agency set up the voice agent, live since June 2025.']],
      ['bakery-claude-connector-orders-owner-runs-shop-from-chat-samarkand', ['The bakery\'s web agency, Ummah Design, built the connector and put it live on October 23, 2026.']],
    ] },
  { key: 'family', name: 'Family, students and friends',
    intro: 'A summer intern, a husband who writes code, a son, a daughter, a niece: the help many owners actually had.',
    items: [
      ['local-events-publisher-codex-claude-code-sales-reports-site-launches-video-newscast-kidsoutandabout', ['Vera came from a University of Rochester summer internship: the intern, Maryame Kouram, built it with Claude and Claude Code in about a month, then rewrote it to cut the Claude credits it uses to about 10% of what it cost in the summer.']],
      ['cake-studio-claude-code-order-system-bakery-buddy-marin-cake-studio', ['Her husband, Chad Holdorf, a product executive who writes code, built \'Bakery Buddy\' for her alone with Claude Code, against the real business rather than a demo.']],
      ['pool-company-builds-own-ai-phone-receptionist-mill-bergen-pools', ['Blanda and his son Rob, who manages much of the service side, built a receptionist around how the business actually runs.']],
      ['roofer-cyberstaff-ai-receptionist-missed-calls-david-mchugh-roofing', ['His daughter got him onto ChatGPT, and he used it to research AI receptionists before choosing Cyberstaff.']],
      ['hardware-store-chatgpt-plus-supplier-emails-hennessey', ['His AI stack is one ChatGPT Plus subscription and a laminated cheat sheet his niece taped to the register.']],
    ] },
  { key: 'no-developer', name: 'No one: owners who did it without a developer',
    intro: 'Owners who say the AI itself was the help, and what they would otherwise have had to pay a developer or agency for.',
    items: [
      ['local-events-publisher-codex-claude-code-sales-reports-site-launches-video-newscast-kidsoutandabout', ['Ross, an English major who never learned to code, uses ChatGPT or Claude as "my very specific expert developer who understands my business" to write the prompts she passes to Codex or Claude Code.']],
      ['outdoor-gear-shop-claude-code-fourteen-systems-fieldtrip-supply', ['He is not a developer: Claude Code wrote the systems from his descriptions of what he needed.']],
      ['salon-claude-code-training-portal-recruiting-time-off-maximum-fx', ['He has a corporate finance and information systems background but no coding background, and has never hired a developer.']],
      ['asian-grocery-chatgpt-licenses-translation-pricing-seoul-foods', ['Hensley and his wife opened Seoul Foods in 2025 and say they couldn\'t find any mentors in the area, so he turned to a ChatGPT subscription, which he likens to David\'s slingshot against Walmart.']],
      ['print-shop-builds-pantone-to-thread-color-tool-with-claude-smplfd', ['Co-founder Justin Fishaw says that not long ago a tool like that would have meant finding a developer, explaining the problem, scoping, building, testing and revising: probably weeks of work and thousands of dollars.']],
      ['granola-brand-shopify-sidekick-store-fixes-little-red-wagon', ['Quick store fixes and new product page features take "a couple hours versus the back and forth with a developer over the course of a week," she says.']],
      ['fashion-boutique-shopify-sidekick-returns-workflow-olivia-kate', ['The website developer quoted about €1,200 to build that workflow, so Boskma held off.']],
    ] },
];

const norm = s => String(s || '').replace(/\s+/g, ' ');
let cache;
export function helpGroups() {
  if (cache) return cache;
  const bySlug = new Map(useCases.map(u => [u.slug, u]));
  cache = GROUPS.map(g => ({ ...g, rows: g.items.map(([slug, lines]) => {
    const u = bySlug.get(slug);
    if (!u) throw new Error('gothelp.mjs: unknown slug ' + slug);
    const text = norm([u.job, u.story, ...(u.results || [])].join(' '));
    for (const l of lines) if (!text.includes(norm(l))) throw new Error('gothelp.mjs: line not found verbatim in ' + slug + ': ' + l);
    return { u, lines };
  }) }));
  return cache;
}
export function helpRows() { return helpGroups().flatMap(g => g.rows); }
// Distinct businesses (an entry may appear in more than one group).
export function helpBusinesses() { return [...new Map(helpRows().map(r => [r.u.slug, r.u])).values()]; }
