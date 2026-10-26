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
    .replace(/,\s*,/g, ",")
    .replace(/\s+/g, " ")
    .trim();
}
