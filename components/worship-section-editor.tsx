import { PART_GROUP_LABELS, WorshipSection } from "../lib/worship-types";

interface WorshipSectionEditorProps {
  section: WorshipSection;
  slideCount: number;
  onChange: (updated: WorshipSection) => void;
}

export default function WorshipSectionEditor({
  section,
  slideCount,
  onChange,
}: WorshipSectionEditorProps) {
  const showRefrain =
    section.kind === "ca-nhap-le" ||
    section.kind === "dap-ca" ||
    section.kind === "tung-ho-tin-mung" ||
    section.kind === "loi-nguyen-tin-huu" ||
    section.kind === "ca-dang-le" ||
    section.kind === "ca-hiep-le" ||
    section.kind === "ca-ket-le";

  const refrainLabel =
    section.kind === "dap-ca"
      ? "Câu Đáp (tự động xen kẽ sau mỗi câu Thánh Vịnh)"
      : section.kind === "tung-ho-tin-mung"
        ? "Câu Tung Hô (Ha-lê-lui-a / Mùa Chay)"
        : section.kind === "loi-nguyen-tin-huu"
          ? "Câu thưa cộng đoàn (mặc định: Xin Chúa nhậm lời chúng con.)"
          : "Điệp khúc (tự động lặp lại sau mỗi phiên khúc)";

  const showAcclamation =
    section.kind === "tin-mung" ||
    section.kind === "ca-dang-le" ||
    section.kind === "ca-hiep-le" ||
    section.kind === "ca-ket-le";

  const acclamationLabel =
    section.kind === "tin-mung"
      ? "Câu xướng đầu Tin Mừng (ví dụ: Tin Mừng Chúa Giêsu Kitô theo thánh Mát-thêu.)"
      : section.kind === "ca-hiep-le"
        ? "Kinh Rước Lễ Thiêng Liêng (chiếu cuối phần Hiệp Lễ, để trống nếu bỏ qua)"
        : section.kind === "ca-dang-le"
          ? "Lời thưa Tiến Lễ (để trống nếu bỏ qua)"
          : "Nghi thức Giải tán trước Ca Kết Lễ";

  return (
    <section
      className={`missal-folio rounded-lg p-5 sm:p-6 transition-opacity duration-150 ${
        section.enabled ? "" : "opacity-60"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-rule">
        <div>
          <p className="rubric-kicker">{PART_GROUP_LABELS[section.group]}</p>
          <h3 className="text-lg sm:text-xl font-bold text-ink mt-0.5">{section.label}</h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-sunken text-muted">
            {section.enabled ? `${slideCount} slide` : "Đang tắt"}
          </span>
          <label className="inline-flex items-center gap-2 min-h-11 px-3 rounded border border-rule bg-paper text-xs font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={section.enabled}
              onChange={(e) => onChange({ ...section, enabled: e.target.checked })}
              className="w-4 h-4 accent-marian"
            />
            <span>Chiếu phần này</span>
          </label>
        </div>
      </div>

      {section.enabled && (
        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-muted mb-1">
              Trích dẫn Thánh Kinh / Tên bài hát
            </label>
            <input
              type="text"
              value={section.reference}
              onChange={(e) => onChange({ ...section, reference: e.target.value })}
              placeholder="Ví dụ: Mt 15, 21-28 hoặc Tv 33 · Hãy Nếm Thử"
              className="w-full min-h-11 px-3.5 py-2 rounded border border-rule bg-paper text-sm text-ink"
            />
          </div>

          {showRefrain && (
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">
                {refrainLabel}
              </label>
              <textarea
                rows={2}
                value={section.refrain ?? ""}
                onChange={(e) => onChange({ ...section, refrain: e.target.value })}
                className="w-full p-3 rounded border border-rule bg-paper text-sm text-ink leading-relaxed"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-muted mb-1">
              Nội dung (nhấn Enter 2 lần để tách câu hát / đoạn slide; dùng &ldquo;Lm:&rdquo; và &ldquo;Cđ:&rdquo; cho đối đáp)
            </label>
            <textarea
              rows={5}
              value={section.body}
              onChange={(e) => onChange({ ...section, body: e.target.value })}
              className="w-full p-3 rounded border border-rule bg-paper text-sm text-ink leading-relaxed"
            />
          </div>

          {showAcclamation && (
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">
                {acclamationLabel}
              </label>
              <textarea
                rows={2}
                value={section.acclamation ?? ""}
                onChange={(e) => onChange({ ...section, acclamation: e.target.value })}
                className="w-full p-3 rounded border border-rule bg-paper text-sm text-ink leading-relaxed"
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
