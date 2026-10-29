import { useEffect, useMemo, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import WorshipSlideCanvas from "../../../components/worship-slide-canvas";
import { compileWorshipSlides, getSectionAnchors } from "../../../lib/worship-slides";
import { ProjectorTheme } from "../../../lib/worship-types";

export default function WorshipRemoteControlPage() {
  const router = useRouter();
  const slug = typeof router.query.slug === "string" ? router.query.slug : null;
  const set = useQuery(api.worship.getBySlug, slug ? { slug } : "skip");
  const checkPin = useMutation(api.worship.verifyPin);
  const setLiveState = useMutation(api.worship.setLiveState);

  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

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
  const sectionAnchors = useMemo(() => getSectionAnchors(slides), [slides]);

  const sendCommand = async (patch: {
    activeSlide?: number;
    blanked?: boolean;
    theme?: ProjectorTheme;
  }) => {
    if (!slug || !set) return;
    setAuthError(null);
    try {
      await setLiveState({ slug, pin, ...patch });
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Không thể gửi lệnh điều khiển.");
    }
  };

  if (!set) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center text-sm text-muted">
        {set === undefined ? "Đang kết nối điều khiển…" : "Không tìm thấy bộ lễ."}
      </div>
    );
  }

  const activeIdx = Math.min(Math.max(0, set.activeSlide), Math.max(0, slides.length - 1));
  const currentSlide = slides[activeIdx];
  const nextSlide = slides[activeIdx + 1];

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-5">
      <Head>
        <title>Điều Khiển · {set.title}</title>
      </Head>

      <div className="flex items-center justify-between gap-2">
        <Link href="/worship" className="min-h-11 inline-flex items-center text-xs font-semibold text-muted hover:text-marian">
          &larr; Bộ Lễ
        </Link>
        <Link href={`/worship/${set.slug}/present`} target="_blank" className="min-h-11 inline-flex items-center px-3 rounded border border-rule bg-sheet text-xs font-semibold text-marian">
          Mở Màn Hình Chiếu &#8599;
        </Link>
      </div>

      <div>
        <p className="rubric-kicker">Điều Khiển Trực Tiếp</p>
        <h1 className="text-xl font-bold text-ink mt-0.5">{set.title}</h1>
      </div>

      {!unlocked ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!slug) return;
            setAuthError(null);
            const ok = await checkPin({ slug, pin });
            if (ok) {
              window.sessionStorage.setItem(`worship-pin:${slug}`, pin.trim());
              setUnlocked(true);
            } else {
              setAuthError("Mã PIN chưa đúng.");
            }
          }}
          className="missal-folio rounded-lg p-5 space-y-3"
        >
          <label className="block text-xs font-semibold text-muted">
            Nhập mã PIN để điều khiển màn hình lớn
            {set.slug === "chua-nhat-20-thuong-nien-a" ? " (Bộ mẫu: 1234)" : ""}
          </label>
          <div className="flex gap-2">
            <input required type="password" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value)} placeholder="Mã PIN" className="flex-1 min-h-11 px-3.5 py-2 rounded border border-rule bg-paper text-sm text-ink" />
            <button type="submit" className="min-h-11 px-5 rounded bg-marian text-marian-fg text-sm font-semibold cursor-pointer">
              Mở khóa
            </button>
          </div>
          {authError && <p className="text-xs text-rubric font-medium">{authError}</p>}
        </form>
      ) : (
        <>
          <div className="rounded-lg overflow-hidden border border-rule aspect-video shadow-sm">
            <WorshipSlideCanvas
              slide={currentSlide}
              totalSlides={slides.length}
              liturgicalColor={set.liturgicalColor}
              theme={set.theme}
              blanked={set.blanked}
              mode="preview"
            />
          </div>

          <div className="p-3.5 rounded-lg bg-sunken/75 border border-rule text-xs space-y-1">
            <p className="font-bold text-rubric uppercase tracking-wider">Sắp tới</p>
            {nextSlide ? (
              <p className="text-ink font-medium leading-relaxed">
                [{nextSlide.sectionLabel}] {nextSlide.lines[0]?.text.slice(0, 95)}
              </p>
            ) : (
              <p className="text-muted">Đã ở slide cuối cùng.</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button type="button" disabled={activeIdx <= 0} onClick={() => void sendCommand({ activeSlide: activeIdx - 1, blanked: false })} className="min-h-14 rounded-lg border border-rule bg-sheet text-ink font-bold text-base disabled:opacity-40 cursor-pointer">
              &larr; Slide trước
            </button>
            <button type="button" disabled={activeIdx >= slides.length - 1} onClick={() => void sendCommand({ activeSlide: activeIdx + 1, blanked: false })} className="min-h-14 rounded-lg bg-marian text-marian-fg font-bold text-base disabled:opacity-40 cursor-pointer">
              Slide tiếp &rarr;
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => void sendCommand({ blanked: !set.blanked })}
              className={`min-h-11 rounded-md text-xs font-semibold border cursor-pointer ${
                set.blanked ? "bg-rubric text-marian-fg border-rubric" : "bg-sheet text-ink border-rule"
              }`}
            >
              {set.blanked ? "Hiện lại chữ trên màn hình" : "Tắt chữ (Lúc Bài Giảng)"}
            </button>
            <button
              type="button"
              onClick={() => void sendCommand({ theme: set.theme === "sanctuary-dark" ? "missal-ivory" : "sanctuary-dark" })}
              className="min-h-11 rounded-md text-xs font-semibold border border-rule bg-sheet text-ink cursor-pointer"
            >
              {set.theme === "sanctuary-dark" ? "Đổi sang nền Giấy Kem" : "Đổi sang nền Tối"}
            </button>
          </div>

          {authError && <p className="text-xs text-rubric font-medium">{authError}</p>}

          <section className="missal-folio rounded-lg p-4 space-y-2.5">
            <p className="rubric-kicker">Chuyển Nhanh Phần Phụng Vụ</p>
            <div className="flex flex-wrap gap-1.5">
              {sectionAnchors.map((anchor) => {
                const isCurrent = currentSlide?.sectionKind === anchor.sectionKind;
                return (
                  <button
                    key={anchor.sectionKind}
                    type="button"
                    onClick={() => void sendCommand({ activeSlide: anchor.index, blanked: false })}
                    className={`min-h-11 px-3 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                      isCurrent ? "bg-marian text-marian-fg border-marian" : "bg-paper text-ink border-rule"
                    }`}
                  >
                    {anchor.sectionKind === "cover" ? "Mở đầu" : anchor.sectionLabel}
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
