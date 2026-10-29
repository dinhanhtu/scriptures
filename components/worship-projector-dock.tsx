import Link from "next/link";
import { ProjectorFontScale } from "./worship-slide-canvas";
import { ProjectorTheme, WorshipSlide } from "../lib/worship-types";

interface WorshipProjectorDockProps {
  slug: string;
  visible: boolean;
  anchors: WorshipSlide[];
  currentSectionKind: string | undefined;
  slideIdx: number;
  blanked: boolean;
  theme: ProjectorTheme;
  fontScale: ProjectorFontScale;
  onGoTo: (idx: number) => void;
  onToggleBlank: () => void;
  onFontScale: (sz: ProjectorFontScale) => void;
  onToggleTheme: () => void;
  onToggleFullscreen: () => void;
}

export default function WorshipProjectorDock({
  slug,
  visible,
  anchors,
  currentSectionKind,
  slideIdx,
  blanked,
  theme,
  fontScale,
  onGoTo,
  onToggleBlank,
  onFontScale,
  onToggleTheme,
  onToggleFullscreen,
}: WorshipProjectorDockProps) {
  return (
    <nav
      aria-label="Thanh điều khiển máy chiếu"
      onClick={(e) => e.stopPropagation()}
      className={`fixed inset-x-0 bottom-0 z-40 px-4 py-3 bg-[#090F1B]/95 border-t border-slate-800 text-slate-200 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="max-w-7xl mx-auto space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {anchors.map((anchor) => {
            const active = currentSectionKind === anchor.sectionKind;
            return (
              <button
                key={anchor.sectionKind}
                type="button"
                onClick={() => onGoTo(anchor.index)}
                className={`shrink-0 min-h-9 px-2.5 py-1 rounded text-xs font-semibold border cursor-pointer ${
                  active
                    ? "bg-[#F5C451] text-[#0B1220] border-[#F5C451]"
                    : "bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-500"
                }`}
              >
                {anchor.sectionKind === "cover" ? "Mở đầu" : anchor.sectionLabel}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <Link href="/worship" className="min-h-10 inline-flex items-center px-3 rounded bg-slate-800 hover:bg-slate-700">
              &larr; Thoát
            </Link>
            <button type="button" onClick={() => onGoTo(slideIdx - 1)} className="min-h-10 px-3.5 rounded bg-slate-800 hover:bg-slate-700 font-semibold cursor-pointer">
              &larr; Trước
            </button>
            <button type="button" onClick={() => onGoTo(slideIdx + 1)} className="min-h-10 px-4 rounded bg-[#F5C451] text-[#0B1220] font-bold cursor-pointer">
              Tiếp &rarr;
            </button>
            <button
              type="button"
              onClick={onToggleBlank}
              className={`min-h-10 px-3 rounded font-semibold cursor-pointer ${
                blanked ? "bg-red-700 text-white" : "bg-slate-800 hover:bg-slate-700"
              }`}
            >
              {blanked ? "Hiện chữ (B)" : "Tắt chữ · Bài giảng (B)"}
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {(["sm", "md", "lg"] as const).map((sz, i) => (
              <button
                key={sz}
                type="button"
                onClick={() => onFontScale(sz)}
                className={`min-h-10 min-w-10 px-2 rounded font-semibold cursor-pointer ${
                  fontScale === sz ? "bg-white text-slate-900" : "bg-slate-800"
                }`}
              >
                {["A-", "A", "A+"][i]}
              </button>
            ))}
            <button type="button" onClick={onToggleTheme} className="min-h-10 px-3 rounded bg-slate-800 hover:bg-slate-700 cursor-pointer">
              {theme === "sanctuary-dark" ? "Nền Giấy Kem" : "Nền Tối"}
            </button>
            <Link href={`/worship/${slug}/control`} target="_blank" className="min-h-10 inline-flex items-center px-3 rounded bg-slate-800 hover:bg-slate-700">
              Remote
            </Link>
            <button type="button" onClick={onToggleFullscreen} className="min-h-10 px-3 rounded bg-slate-800 hover:bg-slate-700 font-semibold cursor-pointer">
              Toàn màn hình (F)
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
