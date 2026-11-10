import { GOLD_BUTTON } from "../lib/button-styles";

interface WorshipPinFormProps {
  pin: string;
  error: string | null;
  checking: boolean;
  isSample: boolean;
  onPin: (value: string) => void;
  onSubmit: () => void;
}

export default function WorshipPinForm({ pin, error, checking, isSample, onPin, onSubmit }: WorshipPinFormProps) {
  const boxCount = Math.max(4, pin.length);
  const activeBox = Math.min(pin.length, boxCount - 1);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="flex-1 flex flex-col justify-center py-10"
    >
      <h1 className="text-[2rem] font-bold leading-[1.45]">
        Kết nối
        <br />
        màn hình chiếu
      </h1>
      <p className="mt-3 text-lg leading-[1.45] text-night-muted max-w-[18rem]">
        Nhập mã PIN đã đặt trong bộ lễ để điều khiển từ điện thoại.
      </p>

      <label htmlFor="remote-pin" className="mt-10 text-xs font-bold uppercase leading-[1.45] text-gold">
        Mã PIN bộ lễ
      </label>
      <div className="group relative mt-3">
        <input
          id="remote-pin"
          required
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={12}
          value={pin}
          onChange={(e) => onPin(e.target.value.trim())}
          aria-describedby="remote-pin-hint"
          className="absolute inset-0 w-full h-full opacity-0 cursor-text"
        />
        <div aria-hidden="true" className="grid gap-3" style={{ gridTemplateColumns: `repeat(${boxCount}, minmax(0, 1fr))` }}>
          {Array.from({ length: boxCount }, (_, i) => (
            <span
              key={i}
              className={`flex items-center justify-center h-20 rounded-2xl border text-[2rem] font-semibold tabular-nums ${
                i === activeBox ? "border-night-muted group-has-[:focus-visible]:border-gold group-has-[:focus-visible]:border-2" : "border-night-muted/70"
              }`}
            >
              {pin[i] ?? ""}
            </span>
          ))}
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-semibold text-gold">
          {error}
        </p>
      )}

      <button type="submit" disabled={checking || pin.length === 0} className={`${GOLD_BUTTON} mt-8 disabled:opacity-60`}>
        {checking ? "Đang kiểm tra…" : "Kết nối điều khiển"} <span aria-hidden="true">&rarr;</span>
      </button>

      <p id="remote-pin-hint" className="mt-8 text-sm leading-[1.45] text-night-muted">
        Mã PIN nằm trong phần Thông tin Thánh Lễ trên máy tính.
        {isSample && " Bộ lễ mẫu dùng mã 1234."}
      </p>
    </form>
  );
}
