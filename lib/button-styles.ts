// Phones get 40px/14px buttons (smaller than Figma's 44px by request); 52px/r12 from tablet up.
const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 min-h-10 px-3 rounded-lg text-sm md:min-h-[52px] md:px-5 md:rounded-xl md:text-base font-semibold transition-colors duration-150 cursor-pointer";

export const PRIMARY_BUTTON = `${BUTTON_BASE} bg-marian text-marian-fg hover:bg-marian-hover disabled:opacity-60`;

export const OUTLINE_BUTTON = `${BUTTON_BASE} bg-sheet border border-rule text-ink hover:border-marian`;

export const GOLD_BUTTON = `${BUTTON_BASE} bg-gold text-night hover:brightness-105`;

export const NIGHT_OUTLINE_BUTTON = `${BUTTON_BASE} border border-night-muted text-night-text hover:border-night-text`;
