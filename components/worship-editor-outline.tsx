import { MassPreset, WorshipSection, WorshipSectionKind } from "../lib/worship-types";

interface WorshipEditorOutlineProps {
  sections: WorshipSection[];
  selectedKind: WorshipSectionKind;
  onSelect: (kind: WorshipSectionKind) => void;
  onPreset: (preset: MassPreset) => void;
}

const PRESETS: readonly [MassPreset, string][] = [
  ["chua-nhat", "Chúa Nhật"],
  ["ngay-thuong", "Ngày thường"],
  ["mua-chay", "Mùa Chay"],
];

export default function WorshipEditorOutline({ sections, selectedKind, onSelect, onPreset }: WorshipEditorOutlineProps) {
  return (
    <nav aria-label="Nội dung Thánh Lễ" className="rounded-xl bg-sheet border border-rule p-3 flex flex-col gap-1">
      <div className="p-3">
        <p className="text-lg font-semibold leading-[1.45] text-ink">Nội dung Thánh Lễ</p>
        <p className="mt-2 text-sm leading-[1.45] text-muted">Toàn bộ {sections.length} phần</p>
      </div>

      <ol className="flex flex-col gap-1">
        {sections.map((sec, idx) => {
          const active = sec.kind === selectedKind;
          return (
            <li key={sec.kind}>
              <button
                type="button"
                aria-current={active ? "step" : undefined}
                onClick={() => onSelect(sec.kind)}
                className={`w-full min-h-10 lg:min-h-[52px] flex items-center gap-3 px-3 rounded-lg border text-left text-sm font-medium leading-[1.3] transition-colors duration-150 cursor-pointer ${
                  active
                    ? "bg-rubric-tint border-rubric text-ink"
                    : "border-transparent text-ink hover:bg-sunken/50"
                } ${sec.enabled ? "" : "text-muted"}`}
              >
                <span className="text-xs font-semibold tabular-nums text-muted">{String(idx + 1).padStart(2, "0")}</span>
                <span className={sec.enabled ? "" : "line-through decoration-rule"}>{sec.label}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="m-3 mt-3 pt-4 border-t border-rule">
        <p className="text-xs font-semibold text-muted">Mẫu nhanh</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {PRESETS.map(([preset, label]) => (
            <button
              key={preset}
              type="button"
              onClick={() => onPreset(preset)}
              className="min-h-10 px-3 rounded-lg border border-rule bg-sheet text-sm font-medium text-ink hover:border-marian cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
