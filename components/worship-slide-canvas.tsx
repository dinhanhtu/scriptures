import { ProjectorTheme, WorshipSlide } from "../lib/worship-types";

export type ProjectorFontScale = "sm" | "md" | "lg";

interface WorshipSlideCanvasProps {
  slide: WorshipSlide | undefined;
  totalSlides: number;
  theme: ProjectorTheme;
  blanked: boolean;
  fontScale?: ProjectorFontScale;
}

const SCALE: Record<ProjectorFontScale, number> = { sm: 0.85, md: 1, lg: 1.15 };

// Figma frame 05 is 1920×1080: 96px safe area, 112/156 congregation text, 32px kicker.
// Sizes are expressed against that frame and capped by height so 4:3 screens fit too.
const px = (value: number, scale = 1) =>
  `min(${((value / 1920) * 100 * scale).toFixed(3)}vw, ${((value / 1080) * 100 * scale).toFixed(3)}vh)`;

export default function WorshipSlideCanvas({
  slide,
  totalSlides,
  theme,
  blanked,
  fontScale = "md",
}: WorshipSlideCanvasProps) {
  const isDark = theme === "sanctuary-dark";
  const surface = isDark ? "bg-night text-night-text" : "bg-paper text-ink";
  const kicker = isDark ? "text-gold" : "text-rubric";
  const muted = isDark ? "text-night-muted" : "text-muted";
  const scale = SCALE[fontScale];

  if (blanked) {
    return (
      <div className={`w-full h-full ${isDark ? "bg-[#050811]" : "bg-paper"}`} aria-label="Màn hình đang tạm tắt chữ" />
    );
  }

  if (!slide) {
    return (
      <div className={`w-full h-full flex items-center justify-center ${surface}`}>
        <p className={muted} style={{ fontSize: px(32) }}>Chưa có nội dung trình chiếu.</p>
      </div>
    );
  }

  const isCover = slide.sectionKind === "cover";
  const centered =
    isCover || slide.isRefrain || slide.lines.every((line) => line.role === "congregation");

  return (
    <div className={`w-full h-full flex flex-col ${surface}`} style={{ padding: px(96) }}>
      <header className="flex items-start justify-between gap-8 font-semibold uppercase leading-[1.45]">
        <p className={kicker} style={{ fontSize: px(32) }}>
          {isCover ? slide.groupLabel : slide.sectionLabel}
        </p>
        {slide.badge && (
          <p className={`${muted} font-medium text-right`} style={{ fontSize: px(24) }}>
            {slide.badge}
          </p>
        )}
      </header>

      <div className={`flex-1 flex flex-col justify-center ${centered ? "items-center text-center" : "items-start"}`}>
        {isCover ? (
          <h1 className="font-bold leading-[1.39] max-w-[80%]" style={{ fontSize: px(112, scale) }}>
            {slide.sectionLabel}
          </h1>
        ) : (
          <div className="flex flex-col max-w-[88%]" style={{ gap: px(32) }}>
            {slide.lines.map((line, i) => {
              if (line.role === "rubric") {
                return (
                  <p key={i} className={`${kicker} italic font-medium`} style={{ fontSize: px(32, scale) }}>
                    {line.text}
                  </p>
                );
              }
              if (line.role === "leader") {
                return (
                  <p key={i} className={`${muted} leading-[1.45]`} style={{ fontSize: px(64, scale) }}>
                    {line.text}
                  </p>
                );
              }
              const isCong = line.role === "congregation";
              return (
                <p
                  key={i}
                  className={`leading-[1.39] ${isCong ? "font-bold" : "font-semibold"}`}
                  style={{ fontSize: px(isCong ? 112 : 80, scale) }}
                >
                  {isCong && !centered && <span className={`${kicker} mr-[0.3em]`}>Đáp:</span>}
                  {line.text}
                </p>
              );
            })}
          </div>
        )}
      </div>

      <footer className={`flex items-end justify-between gap-8 ${muted}`} style={{ fontSize: px(24) }}>
        <p className={slide.footerResponse ? `${kicker} font-semibold` : ""} style={slide.footerResponse ? { fontSize: px(32) } : undefined}>
          {slide.footerResponse ?? slide.reference}
        </p>
        <p className="tabular-nums shrink-0">
          {slide.index + 1}/{totalSlides}
        </p>
      </footer>
    </div>
  );
}
