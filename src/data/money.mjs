// "Money results": sentences, quoted verbatim from each entry's own job, story and results, that state a money figure the
// business reports AI brought in or saved (sales booked, revenue, orders, costs avoided, a quote it replaced). Shared by
// /money-results/ and /money-results.md. Nothing is estimated, converted between currencies or added up here: every line is
// copied from the entry, which cites its public source, and the figures are as reported there (usually by the owner or vendor).
// What the AI tool itself costs is left out on purpose; that is on /costs/.
import { useCases } from './usecases.mjs';

// A money amount: a currency sign or code next to a number, or a number followed by a currency word.
const AMOUNT = /(?:[$£€]\s?\d|\b(?:US|CA|A|AU|NZ|S)\$\s?\d|\b\d[\d,.]*\s?(?:k\s)?(?:dollars|pounds|euros|EUR|USD|GBP|CAD|AUD)\b)/i;
// Words that make the amount an outcome: money in, money saved, a bill avoided or caught.
const OUTCOME = /\b(sales?|revenue|booked|bookings?|orders?|won|wins?|brought in|bring in|earn(s|ed|ing)?|made|making|pipeline|contracts?|jobs? worth|ticket|sav(e|es|ed|ing)|caught|recover(ed|s)?|avoid(ed|s)?|instead of|rather than|replac(e|ed|es|ing)|dropped|cut|cuts|lower|less than|quote[ds]?|would have cost|used to (pay|cost|spend)|no longer (pays?|paying|needs?)|double[- ]billed|refund(ed)?|grew|growth|increase[ds]?|rose|up from|lifted)\b/i;
// Lines that are about the price of the AI tool, setup fees or plans, or that carry no outcome of their own.
const NOT = /^Note:|^Limits|\b(costs?|pays?|paid|priced at|charges?|plan|subscription|seats?)\b[^.]{0,25}[$£€]\s?\d[\d,.]*\s?(a|per|\/)\s?(month|mo|year|yr|seat|user|location)\b|[$£€]\s?\d[\d,.]*\s?(a|per|\/)\s?(month|mo)\b[^.]{0,30}\b(plan|subscription|for (ChatGPT|Claude|Gemini|Copilot))|\([$£€]\s?\d[\d,.]*\s?\/\s?(month|mo)\)|\blist price\b|\bpricing page\b|\bstarting price\b|\bfree (plan|tier|trial)\b|\bfunded by\b|\bdonation\b|\bgrant\b/i;

function sentences(text) {
  // Split after . ! or ? followed by a space, so decimals like 1.5 stay inside their sentence.
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function moneyRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [...(u.results || []), u.job, u.story].flatMap(sentences)
      .filter(s => AMOUNT.test(s) && OUTCOME.test(s) && !NOT.test(s) && s.length > 25)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
