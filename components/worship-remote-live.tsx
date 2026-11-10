import Link from "next/link";
import { GOLD_BUTTON, NIGHT_OUTLINE_BUTTON } from "../lib/button-styles";
import { ProjectorTheme, WorshipSlide } from "../lib/worship-types";

interface LivePatch {
  activeSlide?: number;
  blanked?: boolean;
  theme?: ProjectorTheme;
}

interface WorshipRemoteLiveProps {
  slug: string;
  slides: WorshipSlide[];
  anchors: WorshipSlide[];
  activeIdx: number;
  blanked: boolean;
  theme: ProjectorTheme;
  error: string | null;
  sectionNumber: (slide: WorshipSlide) => string;
  onCommand: (patch: LivePatch) => void;
}

const TOOL_BUTTON =
  "min-h-[52px] px-4 rounded-xl border border-night-muted/60 text-sm font-semibold text-night-text cursor-pointer hover:border-night-text";

export default function WorshipRemoteLive(props: WorshipRemoteLiveProps) {
  const { slides, anchors, activeIdx, blanked, theme, sectionNumber, onCommand } = props;
  const current = slides[activeIdx];
  const next = slides[activeIdx + 1];
  const heading = (slide: WorshipSlide) =>
    slide.sectionKind === "cover" ? "Mở đầu" : `${sectionNumber(slide)} / ${slide.sectionLabel}`;

  return (
    <div className="flex-1 flex flex-col gap-6 pt-8">
      <section aria-live="polite" className="rounded-2xl border border-gold p-6">
        <p className="text-xs font-bold uppercase leading-[1.45] text-gold">{blanked ? "Đang tắt chữ" : "Đang chiếu"}</p>
        {current && (
          <>
            <p className="mt-4 text-base leading-[1.45] text-night-muted">{heading(current)}</p>
            <p className="mt-4 text-[2rem] font-bold leading-[1.45] line-clamp-4">
              {current.lines.map((line) => line.text).join(" ")}
            </p>
            {(current.badge || current.reference) && (
              <p className="mt-4 text-sm leading-[1.45] text-night-muted">{current.badge ?? current.reference}</p>
            )}
          </>
        )}
      </section>

      <section className="rounded-2xl border border-night-muted/70 p-5">
        <p className="text-xs font-bold uppercase leading-[1.45] text-night-muted">Tiếp theo</p>
        <p className="mt-1 text-xl font-semibold leading-[1.45]">
          {next ? heading(next) : "Đã đến slide cuối"}
          {next?.badge && <span className="text-base font-normal text-night-muted"> · {next.badge}</span>}
        </p>
      </section>

      <details className="group">
        <summary className="inline-flex items-center min-h-11 text-sm font-semibold text-night-muted cursor-pointer hover:text-night-text">
          Thêm điều khiển
        </summary>
        <div className="mt-3 flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => onCommand({ blanked: !blanked })} className={TOOL_BUTTON}>
              {blanked ? "Hiện lại chữ" : "Tắt chữ (bài giảng)"}
            </button>
            <button
              type="button"
              onClick={() => onCommand({ theme: theme === "sanctuary-dark" ? "missal-ivory" : "sanctuary-dark" })}
              className={TOOL_BUTTON}
            >
              {theme === "sanctuary-dark" ? "Nền giấy kem" : "Nền tối"}
            </button>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Chuyển nhanh phần phụng vụ">
            {anchors.map((anchor) => (
              <button
                key={anchor.sectionKind}
                type="button"
                aria-current={current?.sectionKind === anchor.sectionKind ? "step" : undefined}
                onClick={() => onCommand({ activeSlide: anchor.index, blanked: false })}
                className="min-h-11 px-3 rounded-lg border border-night-muted/50 text-xs font-semibold aria-[current=step]:border-gold aria-[current=step]:text-gold cursor-pointer"
              >
                {anchor.sectionKind === "cover" ? "Mở đầu" : anchor.sectionLabel}
              </button>
            ))}
          </div>
          <Link href={`/worship/${props.slug}/present`} target="_blank" className="inline-flex items-center min-h-11 text-sm font-semibold text-gold">
            Mở màn hình chiếu trên thiết bị này <span aria-hidden="true">&nbsp;&#8599;</span>
          </Link>
        </div>
      </details>

      <div className="mt-auto flex flex-col gap-3">
        {props.error && (
          <p role="alert" className="text-sm font-semibold text-gold">
            {props.error}
          </p>
        )}
        <button
          type="button"
          disabled={activeIdx >= slides.length - 1}
          onClick={() => onCommand({ activeSlide: activeIdx + 1, blanked: false })}
          className={`${GOLD_BUTTON} min-h-[88px]! rounded-2xl! text-lg! disabled:opacity-40`}
        >
          Trang tiếp <span aria-hidden="true">&rarr;</span>
        </button>
        <button
          type="button"
          disabled={activeIdx <= 0}
          onClick={() => onCommand({ activeSlide: activeIdx - 1, blanked: false })}
          className={`${NIGHT_OUTLINE_BUTTON} min-h-16! rounded-2xl! text-lg! disabled:opacity-40`}
        >
          <span aria-hidden="true">&larr;</span> Trang trước
        </button>
        <p className="text-xs leading-[1.45] text-night-muted">Chuyển slide trên màn hình chiếu</p>
      </div>
    </div>
  );
}
