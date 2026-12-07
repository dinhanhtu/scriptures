import { useEffect } from "react";
import { READING_POSITION_PREFIX, readingFraction, resumeScrollY } from "../lib/reading-position";

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

/** Reopens a prayer where the reader stopped; `ready` once its text is on the page. */
export function useReadingPosition(slug: string | null, ready: boolean) {
  useEffect(() => {
    if (!slug || !ready) return;
    const key = READING_POSITION_PREFIX + slug;
    let saveTimer: number | undefined;
    let frame = 0;
    // Measured while this prayer is on screen; at cleanup the next prayer may already be rendered.
    let latest: number | null = null;

    const save = () => {
      window.clearTimeout(saveTimer);
      saveTimer = undefined;
      if (latest !== null) window.localStorage.setItem(key, latest.toFixed(4));
    };
    const onScroll = () => {
      latest = readingFraction(window.scrollY, maxScroll());
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(save, 250);
    };
    // The app or tab can be killed while hidden without another scroll event.
    const onHide = () => {
      if (document.visibilityState === "hidden") save();
    };

    // Two frames: Next resets scroll to the top after a route change renders.
    frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(() => {
        window.scrollTo(0, resumeScrollY(window.localStorage.getItem(key), maxScroll()));
        window.addEventListener("scroll", onScroll, { passive: true });
      });
    });
    document.addEventListener("visibilitychange", onHide);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onHide);
      save();
    };
  }, [slug, ready]);
}
