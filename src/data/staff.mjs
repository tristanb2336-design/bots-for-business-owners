// "Staff and hiring": entries whose own text says what AI meant for staff, jobs and hiring (a hire not made, a role
// left unfilled, no jobs cut, staff moved to other work, help hired later). Shared by /staff-and-hiring/ and
// /staff-and-hiring.md. Every line shown is a sentence copied verbatim from the entry's own job, story and results,
// which cite their public source; nothing is written, summarized or estimated here.
import { useCases } from './usecases.mjs';

// Wording about staff, jobs and hiring decisions.
export const STAFF = /\bhir(e|es|ed|ing)\b|\bnew hire\b|\bheadcount\b|\blay(ing)? off\b|\blaid off\b|\blayoffs?\b|\bcut (any )?(jobs|staff)\b|\bjob cuts?\b|\breplac(e|ed|es|ing) (a |any |the )?(single )?(person|people|staff|employees?|workers?|anyone|humans?|receptionist|assistant|bookkeeper)\b|\bno plans to cut\b|\b(role|position|job) (was |is )?(left )?unfilled\b|\bleft (the role|the position|it) unfilled\b|\bfull-time (receptionist|employee|hire|assistant|staffer)\b|\bpart-time (receptionist|employee|hire|assistant|staffer)\b|\bstaff costs?\b|\bwage bill\b|\bsalar(y|ies)\b|\bin staff time\b|\bstaff (were |are )?(freed|moved|redeployed)\b|\bkept (all )?(his|her|their) staff\b|\bwithout (hiring|adding staff|adding headcount)\b|\bdid not fill the position\b|\bstill employs\b|\banother employee\b/i;
// Not about staffing decisions: caveats, source lines, and hiring the AI vendor or a developer.
const NOT = /^Note:|^Source:|hired? (an )?artists?|human interaction|after a layoff|hiring materials|hired (a |an )?(developer|agency|freelancer|consultant|AI engineer)|\bhire (a |an )?(developer|agency|freelancer)\b/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function staffRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [u.job, u.story, ...(u.results || [])].flatMap(sentences)
      .filter(s => STAFF.test(s) && !NOT.test(s) && s.length > 25)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
