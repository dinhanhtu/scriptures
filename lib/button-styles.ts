// Shared 52px touch-target buttons from the Figma component library.
const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 min-h-[52px] px-5 rounded-xl text-base font-semibold transition-colors duration-150 cursor-pointer";

export const PRIMARY_BUTTON = `${BUTTON_BASE} bg-marian text-marian-fg hover:bg-marian-hover disabled:opacity-60`;

export const OUTLINE_BUTTON = `${BUTTON_BASE} bg-sheet border border-rule text-ink hover:border-marian`;

export const GOLD_BUTTON = `${BUTTON_BASE} bg-gold text-night hover:brightness-105`;

export const NIGHT_OUTLINE_BUTTON = `${BUTTON_BASE} border border-night-muted text-night-text hover:border-night-text`;
