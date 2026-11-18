import { WorshipSlide } from "../lib/worship-types";

interface WorshipEditorAsideProps {
  previewSlide: WorshipSlide | undefined;
  totalSlides: number;
  pin: string;
  isEditing: boolean;
}

export default function WorshipEditorAside({ previewSlide, totalSlides, pin, isEditing }: WorshipEditorAsideProps) {
  const previewText = previewSlide?.lines.map((line) => line.text).join(" ") ?? "";

  return (
    <aside className="flex flex-col gap-6">
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold leading-[1.45] text-ink">Xem trước máy chiếu</h2>
          <span className="text-sm text-muted">{totalSlides} slide</span>
        </div>
        <div
          role="img"
          aria-label={previewSlide ? `Slide đầu của ${previewSlide.sectionLabel}` : "Phần này chưa có slide"}
          className="mt-6 aspect-video rounded-xl bg-night text-night-text p-6 flex flex-col justify-center overflow-hidden"
        >
          {previewSlide ? (
            <>
              <p className="text-xs font-semibold uppercase leading-[1.45] text-gold">{previewSlide.sectionLabel}</p>
              <p className="mt-6 text-2xl font-semibold leading-[1.5] line-clamp-3">{previewText}</p>
            </>
          ) : (
            <p className="text-sm text-night-muted">Phần này đang tắt, không có slide.</p>
          )}
        </div>
      </div>

      <div>
        <p className="text-xl font-semibold leading-[1.45] text-marian">Chữ rõ từ cuối nhà thờ.</p>
        <p className="mt-3 text-sm leading-[1.45] text-muted">
          Nội dung ngắn trên mỗi slide.
          <br />
          Giữ dấu tiếng Việt và ngắt dòng theo ý nghĩa.
        </p>
      </div>

      <div className="rounded-xl bg-sunken border border-rule p-6">
        <p className="text-lg font-semibold leading-[1.45] text-ink">Điều khiển bằng điện thoại</p>
        <p className="mt-4 text-sm leading-[1.45] text-muted">Mở trang điều khiển và nhập mã PIN của bộ lễ.</p>
        <p className="mt-4 text-[2rem] font-bold leading-[1.45] tracking-[0.28em] tabular-nums text-marian" aria-live="polite">
          {pin || "····"}
        </p>
        <p className="mt-4 text-xs leading-[1.45] text-muted">
          {pin ? "Mã PIN đang nhập" : isEditing ? "Nhập mã PIN hiện tại để lưu" : "Chưa đặt mã PIN"}
        </p>
      </div>
    </aside>
  );
}
