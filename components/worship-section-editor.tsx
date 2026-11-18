import { Check } from "lucide-react";
import { WorshipSection, WorshipSectionKind } from "../lib/worship-types";
import { FIELD_INPUT, FIELD_LABEL } from "./worship-info-card";

interface WorshipSectionEditorProps {
  section: WorshipSection;
  number: number;
  slideCount: number;
  onChange: (updated: WorshipSection) => void;
}

const REFRAIN: Partial<Record<WorshipSectionKind, [string, string]>> = {
  "ca-nhap-le": ["Điệp khúc", "Tự động lặp lại sau mỗi phiên khúc."],
  "dap-ca": ["Câu đáp", "Tự động xen kẽ sau mỗi câu Thánh Vịnh."],
  "tung-ho-tin-mung": ["Câu tung hô", "Ha-lê-lui-a, hoặc câu tung hô Mùa Chay."],
  "loi-nguyen-tin-huu": ["Câu thưa cộng đoàn", "Mặc định: Xin Chúa nhậm lời chúng con."],
  "ca-dang-le": ["Điệp khúc", "Tự động lặp lại sau mỗi phiên khúc."],
  "ca-hiep-le": ["Điệp khúc", "Tự động lặp lại sau mỗi phiên khúc."],
  "ca-ket-le": ["Điệp khúc", "Tự động lặp lại sau mỗi phiên khúc."],
};

const ACCLAMATION: Partial<Record<WorshipSectionKind, string>> = {
  "tin-mung": "Câu xướng đầu Tin Mừng",
  "ca-dang-le": "Lời thưa Tiến Lễ (để trống nếu bỏ qua)",
  "ca-hiep-le": "Kinh Rước Lễ Thiêng Liêng (để trống nếu bỏ qua)",
  "ca-ket-le": "Nghi thức Giải tán trước Ca Kết Lễ",
};

export default function WorshipSectionEditor({ section, number, slideCount, onChange }: WorshipSectionEditorProps) {
  const refrain = REFRAIN[section.kind];
  const acclamationLabel = ACCLAMATION[section.kind];
  const id = (field: string) => `${section.kind}-${field}`;

  return (
    <section aria-labelledby={id("title")} className="rounded-xl bg-sheet border border-rule p-5 lg:p-6 flex flex-col gap-5">
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:gap-3">
        <h2 id={id("title")} className="text-[1.375rem] font-semibold leading-[1.45] text-ink">
          {String(number).padStart(2, "0")} / {section.label}
        </h2>
        {/* Negative margins keep the 40px hit area without pushing the 20px label off the Figma rhythm. */}
        <label className="shrink-0 inline-flex items-center gap-1.5 min-h-10 -my-2.5 -mx-2 px-2 rounded-lg text-sm font-semibold text-marian cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-marian">
          <input
            type="checkbox"
            checked={section.enabled}
            onChange={(e) => onChange({ ...section, enabled: e.target.checked })}
            className="sr-only"
          />
          <span
            aria-hidden="true"
            className={`inline-flex items-center justify-center w-4 h-4 rounded border ${
              section.enabled ? "border-transparent" : "border-rule"
            }`}
          >
            {section.enabled && <Check className="w-3 h-3" strokeWidth={3} />}
          </span>
          {section.enabled ? "Chiếu" : "Không chiếu"}
        </label>
      </div>

      <div>
        <label htmlFor={id("reference")} className={FIELD_LABEL}>Trích dẫn Thánh Kinh / Tên bài hát</label>
        <input
          id={id("reference")}
          type="text"
          value={section.reference}
          onChange={(e) => onChange({ ...section, reference: e.target.value })}
          placeholder="Ví dụ: Mt 15, 21-28 hoặc Tv 33 · Hãy Nếm Thử"
          className={FIELD_INPUT}
        />
      </div>

      {refrain && (
        <div>
          <label htmlFor={id("refrain")} className={FIELD_LABEL}>{refrain[0]}</label>
          <input
            id={id("refrain")}
            type="text"
            value={section.refrain ?? ""}
            onChange={(e) => onChange({ ...section, refrain: e.target.value })}
            aria-describedby={id("refrain-hint")}
            className={FIELD_INPUT}
          />
          <p id={id("refrain-hint")} className="mt-2 text-sm leading-[1.45] text-muted">{refrain[1]}</p>
        </div>
      )}

      <div>
        <label htmlFor={id("body")} className={FIELD_LABEL}>Nội dung</label>
        <textarea
          id={id("body")}
          rows={5}
          value={section.body}
          onChange={(e) => onChange({ ...section, body: e.target.value })}
          placeholder="Nhập nội dung phần này…"
          aria-describedby={id("body-hint")}
          className={`${FIELD_INPUT} block min-h-40 p-4! rounded-xl!`}
        />
        <p id={id("body-hint")} className="mt-2 text-sm leading-[1.45] text-muted">
          Xuống dòng hai lần để tách slide. Dùng &ldquo;Lm:&rdquo; và &ldquo;Cđ:&rdquo; cho lời đối đáp.
          <br />
          {section.enabled ? `Phần này tạo ${slideCount} slide.` : "Phần này đang tắt, không chiếu."}
        </p>
      </div>

      {acclamationLabel && (
        <div>
          <label htmlFor={id("acclamation")} className={FIELD_LABEL}>{acclamationLabel}</label>
          <textarea
            id={id("acclamation")}
            rows={2}
            value={section.acclamation ?? ""}
            onChange={(e) => onChange({ ...section, acclamation: e.target.value })}
            className={`${FIELD_INPUT} block p-4! rounded-xl!`}
          />
        </div>
      )}
    </section>
  );
}
