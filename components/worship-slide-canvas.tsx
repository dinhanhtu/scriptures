import {
  LITURGICAL_COLORS,
  LiturgicalColor,
  ProjectorTheme,
  WorshipSlide,
} from "../lib/worship-types";

export type ProjectorFontScale = "sm" | "md" | "lg";

interface WorshipSlideCanvasProps {
  slide: WorshipSlide | undefined;
  totalSlides: number;
  liturgicalColor: LiturgicalColor;
  theme: ProjectorTheme;
  blanked: boolean;
  fontScale?: ProjectorFontScale;
  mode?: "stage" | "preview";
}

const STAGE_TEXT_SIZE: Record<ProjectorFontScale, string> = {
  sm: "clamp(1.6rem, 3.3vw, 3.1rem)",
  md: "clamp(1.9rem, 4vw, 3.85rem)",
  lg: "clamp(2.2rem, 4.7vw, 4.5rem)",
};

export default function WorshipSlideCanvas({
  slide,
  totalSlides,
  liturgicalColor,
  theme,
  blanked,
  fontScale = "md",
  mode = "stage",
}: WorshipSlideCanvasProps) {
  const isDark = theme === "sanctuary-dark";
  const colorMeta = LITURGICAL_COLORS[liturgicalColor] ?? LITURGICAL_COLORS.green;
  const accentHex = isDark ? colorMeta.projectorAccent : colorMeta.swatch;
  const isPreview = mode === "preview";

  const surfaceCls = isDark
    ? "bg-[#0B1220] text-[#FAF6EE]"
    : "bg-paper text-ink";
  const rubricColor = isDark ? "#F5C451" : "#8F2429";
  const mutedCls = isDark ? "text-slate-400" : "text-muted";

  if (blanked) {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center select-none ${
          isDark ? "bg-[#050811] text-slate-700" : "bg-paper text-rule"
        }`}
      >
        <span className={isPreview ? "text-xs" : "text-2xl"} aria-label="Màn hình đang tạm tắt chữ">
          &#10016;
        </span>
      </div>
    );
  }

  if (!slide) {
    return (
      <div className={`w-full h-full flex items-center justify-center ${surfaceCls}`}>
        <p className="text-sm opacity-70">Chưa có nội dung trình chiếu.</p>
      </div>
    );
  }

  const isCover = slide.sectionKind === "cover";

  return (
    <div className={`relative w-full h-full flex flex-col justify-between ${surfaceCls}`}>
      <div
        className="w-full h-1.5 shrink-0"
        style={{ backgroundColor: accentHex }}
        aria-hidden="true"
      />

      <header
        className={`flex flex-wrap items-center justify-between gap-2 shrink-0 ${
          isPreview ? "px-4 pt-3 text-[11px]" : "px-8 sm:px-14 pt-6 sm:pt-8 text-xs sm:text-base"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 font-semibold uppercase tracking-[0.14em]">
          <span style={{ color: rubricColor }}>{slide.groupLabel}</span>
          {!isCover && (
            <>
              <span className={mutedCls}>&middot;</span>
              <span>{slide.sectionLabel}</span>
            </>
          )}
          {slide.badge && (
            <span
              className="px-2 py-0.5 rounded text-[0.78em] font-bold tracking-wider"
              style={{
                backgroundColor: isDark ? "rgba(245, 196, 81, 0.14)" : "#F7ECEA",
                color: rubricColor,
              }}
            >
              {slide.badge}
            </span>
          )}
        </div>
        <div className={`font-medium tabular-nums ${mutedCls}`}>
          {slide.reference && <span className="mr-3">{slide.reference}</span>}
          <span>
            {slide.index + 1}/{totalSlides}
          </span>
        </div>
      </header>

      <div
        className={`flex-1 flex flex-col justify-center mx-auto w-full ${
          isPreview ? "px-4 py-3 max-w-none" : "px-8 sm:px-16 py-6 max-w-6xl"
        } ${isCover || slide.isRefrain ? "text-center items-center" : ""}`}
      >
        {isCover ? (
          <div className="space-y-4">
            <div className={isPreview ? "text-lg" : "text-3xl sm:text-4xl"} style={{ color: rubricColor }}>
              &#10016;
            </div>
            <h1
              className="font-extrabold tracking-tight leading-[1.12]"
              style={{ fontSize: isPreview ? "1.35rem" : STAGE_TEXT_SIZE[fontScale] }}
            >
              {slide.sectionLabel}
            </h1>
            {slide.reference && (
              <p className={`${isPreview ? "text-xs" : "text-lg sm:text-2xl"} font-medium ${mutedCls}`}>
                {slide.reference}
              </p>
            )}
          </div>
        ) : (
          <div className={isPreview ? "space-y-2" : "space-y-5 sm:space-y-7"}>
            {slide.lines.map((line, i) => {
              if (line.role === "rubric") {
                return (
                  <p
                    key={i}
                    className={`italic font-medium ${isPreview ? "text-xs" : "text-base sm:text-2xl"}`}
                    style={{ color: rubricColor }}
                  >
                    {line.text}
                  </p>
                );
              }
              if (line.role === "leader") {
                return (
                  <p
                    key={i}
                    className={`leading-[1.45] font-normal ${mutedCls}`}
                    style={{
                      fontSize: isPreview ? "0.9rem" : `calc(${STAGE_TEXT_SIZE[fontScale]} * 0.78)`,
                    }}
                  >
                    {line.text}
                  </p>
                );
              }
              const isCong = line.role === "congregation";
              return (
                <p
                  key={i}
                  className={`leading-[1.38] ${isCong ? "font-extrabold" : "font-semibold"}`}
                  style={{
                    fontSize: isPreview ? "1rem" : STAGE_TEXT_SIZE[fontScale],
                    color: isCong && slide.isRefrain ? rubricColor : undefined,
                  }}
                >
                  {isCong && !slide.isRefrain && (
                    <span className="mr-2 font-bold" style={{ color: rubricColor }}>
                      Đáp:
                    </span>
                  )}
                  {line.text}
                </p>
              );
            })}
          </div>
        )}
      </div>

      <footer className={`shrink-0 ${isPreview ? "px-4 pb-3 min-h-6" : "px-8 sm:px-14 pb-28 sm:pb-32 min-h-14"}`}>
        {slide.footerResponse && (
          <div
            className={`border-t pt-3 font-bold ${isDark ? "border-slate-800" : "border-rule"} ${isPreview ? "text-xs" : "text-lg sm:text-2xl"}`}
            style={{ color: rubricColor }}
          >
            {slide.footerResponse}
          </div>
        )}
      </footer>
    </div>
  );
}
