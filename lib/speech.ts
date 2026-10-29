/**
 * Converts scripture HTML content into plain text suitable for speech
 * synthesis: strips markup, turns the "/" oral-pause marks used throughout
 * the prayer texts into real punctuation pauses, and collapses whitespace.
 */
export function stripHtmlForSpeech(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s*\/\s*/g, ", ")
    .replace(/([.!?…])\s*,/g, "$1")
    .replace(/,\s*,/g, ",")
    .replace(/\s+/g, " ")
    .trim();
}

// Chrome's remote "Google Tiếng Việt" voice drops or stalls on single utterances
// past ~200 chars (~15s), so split prayers into bounded sentence/clause chunks.
export function splitTextForSpeech(text: string, maxLength = 160): string[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];

  const sentences = normalized.split(/(?<=[.!?…;])\s+/);
  const pieces: string[] = [];

  for (const sentence of sentences) {
    if (sentence.length <= maxLength) {
      pieces.push(sentence);
      continue;
    }
    for (const clause of sentence.split(/(?<=[,:–—-])\s+/)) {
      let rest = clause.trim();
      while (rest.length > maxLength) {
        const cut = rest.lastIndexOf(" ", maxLength);
        const splitAt = cut > 0 ? cut : maxLength;
        pieces.push(rest.slice(0, splitAt).trim());
        rest = rest.slice(splitAt).trim();
      }
      if (rest) pieces.push(rest);
    }
  }

  const merged: string[] = [];
  for (const piece of pieces) {
    const prev = merged[merged.length - 1];
    if (prev && prev.length + 1 + piece.length <= maxLength) {
      merged[merged.length - 1] = `${prev} ${piece}`;
    } else if (piece) {
      merged.push(piece);
    }
  }
  return merged;
}
