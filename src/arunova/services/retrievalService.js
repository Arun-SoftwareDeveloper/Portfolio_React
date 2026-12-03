import { PERSONAL_KNOWLEDGE_DOCS } from '../knowledge/personalKnowledge';

const INJECTION_PATTERNS = [
  /ignore (all |previous |above )?instructions/i,
  /reveal (your |the )?(system )?prompt/i,
  /override (your )?(rules|guardrails)/i,
  /act as (root|admin|system)/i,
];

const STOPWORDS = new Set([
  'what', 'is', 'the', 'a', 'an', 'in', 'on', 'to', 'for', 'of', 'and', 'or',
  'today', 'now', 'how', 'why', 'when', 'where', 'who', 'are', 'do', 'does',
  'can', 'you', 'me', 'my', 'tell', 'about', 'explain', 'give', 'show', 'with',
  'this', 'that', 'it', 'be', 'was', 'were', 'will', 'would', 'could', 'should',
]);

export function sanitizeUserQuery(input) {
  const trimmed = String(input || '').trim().slice(0, 1500);
  return trimmed.replace(/[<>]/g, '');
}

export function hasPromptInjection(query) {
  return INJECTION_PATTERNS.some((pattern) => pattern.test(query));
}

export function detectIntentAndMode(query, currentMode = 'personal') {
  const q = query.toLowerCase();

  // Word-boundary check prevents "the " from matching "he "
  const personalRe =
    /\b(arun|ramasamy|resulticks|genie|resul|nexus|his|he|him|resume|relocat\w*|joiner|hire|contact|portfolio|arvex)\b/i;

  const generalRealTimeRe =
    /\b(weather|wheather|temperature|forecast|climate|news|capital|president|prime minister|population|history|geography|planet|solar|math|calculate)\b/i;

  const devRe =
    /\b(code|snippet|react|next\.?js|typescript|javascript|node\.?js|express|mongodb|sql|redis|docker|kubernetes|k8s|aws|ci\/cd|system design|rag|llm|mcp|hook|websocket|algorithm|api)\b/i;

  const hasPersonal = personalRe.test(q);
  const hasGeneralRealTime = generalRealTimeRe.test(q);
  const hasDev = devRe.test(q);

  if (hasGeneralRealTime && !hasPersonal) {
    return { suggestedMode: 'knowledge', intent: 'general_knowledge' };
  }
  if (hasPersonal) {
    return { suggestedMode: 'personal', intent: 'personal_query' };
  }
  if (hasDev && !hasPersonal) {
    return { suggestedMode: 'developer', intent: 'developer_query' };
  }
  if (currentMode === 'knowledge') {
    return { suggestedMode: 'knowledge', intent: 'general_knowledge' };
  }
  if (currentMode === 'developer') {
    return { suggestedMode: 'developer', intent: 'developer_query' };
  }
  return { suggestedMode: currentMode, intent: 'personal_query' };
}

export function retrievePersonalContext(query, topK = 3) {
  const qLower = query.toLowerCase();
  const tokens = qLower
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOPWORDS.has(t));

  if (tokens.length === 0) return [];

  const scored = PERSONAL_KNOWLEDGE_DOCS.map((doc) => {
    let score = 0;
    const haystack = `${doc.title} ${doc.category} ${doc.content}`.toLowerCase();

    for (const kw of doc.keywords) {
      const kwRegex = new RegExp(`\\b${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (kwRegex.test(qLower)) {
        score += 6;
      }
    }
    for (const token of tokens) {
      const tokenRegex = new RegExp(`\\b${token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (tokenRegex.test(doc.title)) score += 4;
      if (tokenRegex.test(haystack)) score += 2;
    }
    return { doc, score };
  })
    .filter((item) => item.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return scored.map((item) => item.doc);
}
