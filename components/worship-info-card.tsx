import { LITURGICAL_COLORS, LiturgicalColor } from "../lib/worship-types";

interface WorshipInfoCardProps {
  title: string;
  dateLabel: string;
  liturgicalColor: LiturgicalColor;
  pin: string;
  isEditing: boolean;
  pinRequired: boolean;
  onTitle: (value: string) => void;
  onDateLabel: (value: string) => void;
  onColor: (value: LiturgicalColor) => void;
  onPin: (value: string) => void;
}

export const FIELD_LABEL = "block text-sm font-semibold leading-[1.45] text-muted mb-2";
export const FIELD_INPUT =
  "w-full px-4 py-3 rounded-lg border border-rule bg-sheet text-base leading-[1.45] text-ink placeholder:text-muted/70";

export default function WorshipInfoCard(props: WorshipInfoCardProps) {
  const { title, dateLabel, liturgicalColor, pin, isEditing, pinRequired } = props;
  return (
    <section aria-labelledby="mass-info" className="rounded-xl bg-sheet border border-rule p-5 lg:p-6 flex flex-col gap-4">
      <h2 id="mass-info" className="text-xl font-semibold leading-[1.45] text-ink">
        Thông tin Thánh Lễ
      </h2>

      <div>
        <label htmlFor="mass-title" className={FIELD_LABEL}>Tên Thánh Lễ</label>
        <input id="mass-title" required type="text" value={title} onChange={(e) => props.onTitle(e.target.value)} className={FIELD_INPUT} />
      </div>

      <div>
        <label htmlFor="mass-date" className={FIELD_LABEL}>Ghi chú ngày / mùa phụng vụ</label>
        <input id="mass-date" type="text" value={dateLabel} onChange={(e) => props.onDateLabel(e.target.value)} className={FIELD_INPUT} />
      </div>

      <fieldset>
        <legend className="block text-sm font-semibold leading-[1.45] text-muted mb-4">Màu lễ phục</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(Object.keys(LITURGICAL_COLORS) as LiturgicalColor[]).map((key) => {
            const meta = LITURGICAL_COLORS[key];
            const checked = liturgicalColor === key;
            return (
              <label
                key={key}
                className={`flex items-center gap-2 min-h-[43px] px-3 rounded-lg border text-xs font-semibold cursor-pointer has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-marian ${
                  checked ? "bg-sunken border-marian text-ink" : "bg-sheet border-rule text-ink hover:border-marian"
                }`}
              >
                <input
                  type="radio"
                  name="liturgical-color"
                  value={key}
                  checked={checked}
                  onChange={() => props.onColor(key)}
                  className="sr-only"
                />
                <span aria-hidden="true" className="w-3 h-3 rounded-full" style={{ backgroundColor: meta.swatch }} />
                {meta.short}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="mass-pin" className={FIELD_LABEL}>
          {isEditing ? "Mã PIN hiện tại (để lưu cập nhật)" : "Mã PIN điều khiển từ xa"}
        </label>
        <input
          id="mass-pin"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          pattern={isEditing ? undefined : "\\d{4}"}
          maxLength={isEditing ? 12 : 4}
          title={isEditing ? undefined : "4 chữ số"}
          required={pinRequired}
          value={pin}
          onChange={(e) => props.onPin(isEditing ? e.target.value : e.target.value.replace(/\D/g, ""))}
          placeholder={isEditing ? "Mã PIN của bộ lễ" : "4 chữ số"}
          className={`${FIELD_INPUT} tracking-[0.5em] tabular-nums`}
        />
      </div>
    </section>
  );
}
