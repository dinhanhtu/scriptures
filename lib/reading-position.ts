// Stored as a fraction of the scrollable height so a different font size or a
// rotated phone still lands on the same passage.
export const READING_POSITION_PREFIX = "sach-kinh-scroll:";

// Past this point the prayer counts as finished, and the next visit starts at the top.
const FINISHED = 0.97;

export function readingFraction(scrollY: number, maxScroll: number): number {
  if (!(maxScroll > 0)) return 0;
  return Math.min(1, Math.max(0, scrollY / maxScroll));
}

export function resumeScrollY(saved: string | null, maxScroll: number): number {
  const fraction = Number(saved);
  if (!saved || !Number.isFinite(fraction) || fraction <= 0 || fraction >= FINISHED || !(maxScroll > 0)) return 0;
  return Math.round(Math.min(fraction, 1) * maxScroll);
}
