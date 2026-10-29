import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import WorshipProjectorDock from "../../../components/worship-projector-dock";
import WorshipSlideCanvas, { ProjectorFontScale } from "../../../components/worship-slide-canvas";
import { compileWorshipSlides, getSectionAnchors } from "../../../lib/worship-slides";
import { ProjectorTheme } from "../../../lib/worship-types";

function WorshipPresentPage() {
  const router = useRouter();
  const slug = typeof router.query.slug === "string" ? router.query.slug : null;
  const set = useQuery(api.worship.getBySlug, slug ? { slug } : "skip");
  const pushLive = useMutation(api.worship.setLiveState);

  const [slideIdx, setSlideIdx] = useState(0);
  const [blanked, setBlanked] = useState(false);
  const [theme, setTheme] = useState<ProjectorTheme>("sanctuary-dark");
  const [fontScale, setFontScale] = useState<ProjectorFontScale>("md");
  const [dockVisible, setDockVisible] = useState(true);
  const lastRemoteTs = useRef<number>(0);
  const idleTimer = useRef<number | null>(null);

  const slides = useMemo(() => (set ? compileWorshipSlides(set) : []), [set]);
  const anchors = useMemo(() => getSectionAnchors(slides), [slides]);

  useEffect(() => {
    if (!set || set.updatedAt === lastRemoteTs.current) return;
    lastRemoteTs.current = set.updatedAt;
    setSlideIdx(Math.min(Math.max(0, set.activeSlide), Math.max(0, slides.length - 1)));
    setBlanked(set.blanked);
    setTheme(set.theme);
  }, [set, slides.length]);

  const syncIfAuthorized = useCallback(
    (nextSlide: number, nextBlanked: boolean, nextTheme: ProjectorTheme) => {
      if (!slug) return;
      const savedPin = window.sessionStorage.getItem(`worship-pin:${slug}`);
      if (!savedPin) return;
      void pushLive({
        slug,
        pin: savedPin,
        activeSlide: nextSlide,
        blanked: nextBlanked,
        theme: nextTheme,
      }).catch(() => {});
    },
    [slug, pushLive]
  );

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.min(Math.max(0, target), Math.max(0, slides.length - 1));
      setSlideIdx(clamped);
      setBlanked(false);
      syncIfAuthorized(clamped, false, theme);
    },
    [slides.length, theme, syncIfAuthorized]
  );

  const toggleBlank = useCallback(() => {
    setBlanked((prev) => {
      const next = !prev;
      syncIfAuthorized(slideIdx, next, theme);
      return next;
    });
  }, [slideIdx, theme, syncIfAuthorized]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) void document.documentElement.requestFullscreen?.();
    else void document.exitFullscreen?.();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        goTo(slideIdx + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goTo(slideIdx - 1);
      } else if (e.key === "b" || e.key === "B") toggleBlank();
      else if (e.key === "f" || e.key === "F") toggleFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slideIdx, goTo, toggleBlank, toggleFullscreen]);

  const revealDock = () => {
    setDockVisible(true);
    if (idleTimer.current) window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setDockVisible(false), 4000);
  };

  if (!set) {
    return (
      <div className="fixed inset-0 bg-[#0B1220] text-[#FAF6EE] flex items-center justify-center">
        <p className="text-base opacity-80">
          {set === undefined ? "Đang mở màn hình trình chiếu…" : "Không tìm thấy bộ lễ."}
        </p>
      </div>
    );
  }

  const current = slides[slideIdx] ?? slides[0];

  return (
    <main onMouseMove={revealDock} onClick={revealDock} className="fixed inset-0 overflow-hidden select-none">
      <Head>
        <title>{set.title} · Trình Chiếu Thánh Lễ</title>
      </Head>

      <WorshipSlideCanvas
        slide={current}
        totalSlides={slides.length}
        liturgicalColor={set.liturgicalColor}
        theme={theme}
        blanked={blanked}
        fontScale={fontScale}
        mode="stage"
      />

      <WorshipProjectorDock
        slug={set.slug}
        visible={dockVisible}
        anchors={anchors}
        currentSectionKind={current?.sectionKind}
        slideIdx={slideIdx}
        blanked={blanked}
        theme={theme}
        fontScale={fontScale}
        onGoTo={goTo}
        onToggleBlank={toggleBlank}
        onFontScale={setFontScale}
        onToggleTheme={() => {
          const next = theme === "sanctuary-dark" ? "missal-ivory" : "sanctuary-dark";
          setTheme(next);
          syncIfAuthorized(slideIdx, blanked, next);
        }}
        onToggleFullscreen={toggleFullscreen}
      />
    </main>
  );
}

WorshipPresentPage.fullBleed = true;

export default WorshipPresentPage;
