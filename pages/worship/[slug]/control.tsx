import { useEffect, useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import WorshipPinForm from "../../../components/worship-pin-form";
import WorshipRemoteLive from "../../../components/worship-remote-live";
import { SAMPLE_WORSHIP_SLUG } from "../../../lib/worship-sample";
import { compileWorshipSlides, getSectionAnchors } from "../../../lib/worship-slides";
import { ProjectorTheme, WorshipSlide } from "../../../lib/worship-types";

function WorshipRemoteControlPage() {
  const router = useRouter();
  const slug = typeof router.query.slug === "string" ? router.query.slug : null;
  const set = useQuery(api.worship.getBySlug, slug ? { slug } : "skip");
  const checkPin = useMutation(api.worship.verifyPin);
  const setLiveState = useMutation(api.worship.setLiveState);

  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    const saved = window.sessionStorage.getItem(`worship-pin:${slug}`);
    if (saved) {
      setPin(saved);
      void checkPin({ slug, pin: saved }).then((ok) => setUnlocked(ok));
    } else if (set && !set.hasPin) {
      setUnlocked(true);
    }
  }, [slug, set, checkPin]);

  const slides = useMemo(() => (set ? compileWorshipSlides(set) : []), [set]);
  const anchors = useMemo(() => getSectionAnchors(slides), [slides]);

  const unlock = async () => {
    if (!slug) return;
    setChecking(true);
    setError(null);
    const ok = await checkPin({ slug, pin });
    setChecking(false);
    if (ok) {
      window.sessionStorage.setItem(`worship-pin:${slug}`, pin.trim());
      setUnlocked(true);
    } else {
      setError("Mã PIN chưa đúng. Xin kiểm tra lại.");
    }
  };

  const sendCommand = async (patch: { activeSlide?: number; blanked?: boolean; theme?: ProjectorTheme }) => {
    if (!slug || !set) return;
    setError(null);
    try {
      await setLiveState({ slug, pin, ...patch });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể gửi lệnh điều khiển.");
    }
  };

  const sectionNumber = (slide: WorshipSlide) => {
    const idx = set ? set.sections.findIndex((s) => s.kind === slide.sectionKind) : -1;
    return String(idx + 1).padStart(2, "0");
  };

  const activeIdx = set ? Math.min(Math.max(0, set.activeSlide), Math.max(0, slides.length - 1)) : 0;

  return (
    <div className="min-h-dvh bg-night text-night-text">
      <Head>
        <title>{`Điều khiển · ${set?.title ?? "Thánh Lễ"}`}</title>
      </Head>
      <main className={`max-w-md mx-auto min-h-dvh flex flex-col px-6 pt-6 ${unlocked && set ? "pb-4" : "pb-6"}`}>
        {unlocked && set ? (
          <header>
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase leading-[1.45] text-gold">Điều khiển</p>
              <p className="shrink-0 whitespace-nowrap text-xs font-medium leading-[1.45] text-night-muted">Đã kết nối</p>
            </div>
            <h1 className="mt-3 text-[1.375rem] font-semibold leading-[1.45]">{set.title}</h1>
          </header>
        ) : (
          <header className="flex items-center justify-between gap-4">
            <Link href="/worship" className="text-[1.375rem] font-bold leading-[1.45]">Sách Kinh</Link>
            <p className="text-xs font-bold uppercase leading-[1.45] text-gold">Điều khiển</p>
          </header>
        )}

        {!set ? (
          <p className="flex-1 flex items-center text-base text-night-muted">
            {set === undefined ? "Đang kết nối điều khiển…" : "Không tìm thấy bộ lễ."}
          </p>
        ) : unlocked ? (
          <WorshipRemoteLive
            slug={set.slug}
            slides={slides}
            anchors={anchors}
            activeIdx={activeIdx}
            blanked={set.blanked}
            theme={set.theme}
            error={error}
            sectionNumber={sectionNumber}
            onCommand={(patch) => void sendCommand(patch)}
          />
        ) : (
          <WorshipPinForm
            pin={pin}
            error={error}
            checking={checking}
            isSample={set.slug === SAMPLE_WORSHIP_SLUG}
            onPin={setPin}
            onSubmit={() => void unlock()}
          />
        )}
      </main>
    </div>
  );
}

WorshipRemoteControlPage.fullBleed = true;

export default WorshipRemoteControlPage;
