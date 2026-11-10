export interface ScriptureEntry {
  slug: string;
  name: string;
  topic: string;
  content: string;
  next: string;
  order: number;
}

export interface RosaryMysteryMeta {
  slug: string;
  shortLabel: string;
  daysLabel: string;
  weekdays: number[];
}

export const ROMAN_DAYS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"] as const;

export const ROSARY_MYSTERIES: readonly RosaryMysteryMeta[] = [
  {
    slug: "kinh-man-coi-su-vui",
    shortLabel: "Sự Vui",
    daysLabel: "Thứ Hai & Thứ Bảy",
    weekdays: [1, 6],
  },
  {
    slug: "kinh-man-coi-su-sang",
    shortLabel: "Sự Sáng",
    daysLabel: "Thứ Năm",
    weekdays: [4],
  },
  {
    slug: "kinh-man-coi-su-thuong",
    shortLabel: "Sự Thương",
    daysLabel: "Thứ Ba & Thứ Sáu",
    weekdays: [2, 5],
  },
  {
    slug: "kinh-man-coi-su-mung",
    shortLabel: "Sự Mừng",
    daysLabel: "Thứ Tư & Chúa Nhật",
    weekdays: [0, 3],
  },
];

export function getRosaryMeta(slug: string): RosaryMysteryMeta | undefined {
  return ROSARY_MYSTERIES.find((m) => m.slug === slug);
}

export function getRosarySlugForWeekday(weekday: number): string {
  return (
    ROSARY_MYSTERIES.find((m) => m.weekdays.includes(weekday))?.slug ??
    ROSARY_MYSTERIES[0].slug
  );
}

export function extractOpeningExcerpt(html: string, maxChars = 135): string {
  const firstParagraph = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1] ?? html;
  const plain = firstParagraph
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s*\/\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= maxChars) return plain;
  const cut = plain.lastIndexOf(" ", maxChars);
  return `${plain.slice(0, cut > 40 ? cut : maxChars).replace(/[.,;:–-]+$/, "")}…`;
}

// Style standalone "/" oral breath-pause marks in Vietnamese prayer prose
// without touching HTML closing tags like </p> or </em>.
export function formatPrayerHtml(html: string): string {
  return html.replace(/(?<=\s)\/(?![^<]*>)/g, '<span class="caesura">/</span> ');
}

// Rosary entries open with an introductory paragraph that the reader shows as a lead.
export function splitLeadParagraph(html: string): { lead: string | null; body: string } {
  const match = html.match(/^\s*<p[^>]*>[\s\S]*?<\/p>/i);
  if (!match) return { lead: null, body: html };
  return { lead: extractOpeningExcerpt(match[0], 400), body: html.slice(match[0].length) };
}
