// "Talk to it": entries where the owner or staff work with AI by voice (dictated notes, voice mode, talking to the
// assistant instead of typing). Shared by /voice-and-dictation/ and /voice-and-dictation.md. Every line shown is a
// sentence copied verbatim from the entry's own job, story and results, which cite their public source; nothing is
// written, summarized or estimated here. AI phone agents that talk to callers are a different job (see /jobs/phone-answering/).
import { useCases } from './usecases.mjs';

// The owner or staff speak to the AI: dictation, voice notes, voice mode, talking to the assistant, out loud.
export const VOICE = /\bvoice (notes?|memos?|mode|dictation|commands?|chat|-only|only mode)\b|\bvoice-only\b|\bdictat\w*|\bput the mic on\b|\bturns? on the mic\b|\btalk(s|ed|ing)? (to|into) (it|the AI|ChatGPT|Gemini|Claude|Copilot|Grok|his phone|her phone|the app)\b|\bspeak(s|ing)? (to|into) (it|the AI|ChatGPT|Gemini|Claude|Copilot|his phone|her phone)\b|\brecords? (a )?voice\b|\bby voice\b|\bout loud\b|\bthrew the keyboard away\b|\b(voice|speech)-to-text\b|\bjust talked to it\b|\b(chat|text) or voice\b/i;
// Not the owner talking to the AI: phone agents and receptionists talking to callers, customers' voice notes, caveats.
const NOT = /^Note:|^Source:|receptionist|\bcallers?\b|phone agent|voice agent|AI-voiced|answers (the )?(phone|calls)|understands voice notes|brand voice|in (his|her|their) (own )?voice/i;

function sentences(text) {
  return String(text || '').replace(/\s+/g, ' ').split(/(?<=[.!?]["'”)]*)\s+(?=["'“(]?[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
}

let cache;
export function voiceRows() {
  if (cache) return cache;
  cache = useCases.map(u => {
    const seen = new Set();
    const lines = [u.job, u.story, ...(u.results || [])].flatMap(sentences)
      .filter(s => VOICE.test(s) && !NOT.test(s) && s.length > 25)
      .filter(s => (seen.has(s) ? false : seen.add(s)));
    return { u, lines };
  }).filter(r => r.lines.length)
    .sort((a, b) => (b.u.added).localeCompare(a.u.added) || a.u.slug.localeCompare(b.u.slug));
  return cache;
}
