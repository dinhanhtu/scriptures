import { useEffect, useRef } from "react";
import { Pause, Play, Square } from "lucide-react";
import { useVietnameseSpeech } from "../hooks/useVietnameseSpeech";

interface ListeningControlsProps {
  text: string;
}

const STATUS_LABEL = {
  idle: "Nghe lời kinh",
  speaking: "Đang nghe",
  paused: "Đã tạm dừng",
} as const;

export default function ListeningControls({ text }: ListeningControlsProps) {
  const { supported, status, error, speak, pause, resume, stop } = useVietnameseSpeech();
  const prevTextRef = useRef(text);

  // Stop reading only when the reader navigates to a different prayer.
  useEffect(() => {
    if (prevTextRef.current !== text) {
      prevTextRef.current = text;
      stop();
    }
  }, [text, stop]);

  if (!supported) return null;

  const handlePrimary = () => {
    if (status === "idle") speak(text);
    else if (status === "speaking") pause();
    else resume();
  };

  return (
    <section aria-label="Giọng đọc" className="bg-sheet border-y border-rule px-5 py-4">
      <div className="max-w-[720px] mx-auto flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <p className="rubric-kicker" aria-live="polite">
            {STATUS_LABEL[status]}
          </p>
          <p className="text-xs leading-[1.45] text-muted">Giọng đọc trình duyệt</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handlePrimary}
            className="flex-1 inline-flex items-center justify-center gap-2 min-h-[52px] px-5 rounded-xl bg-marian text-marian-fg text-base font-semibold hover:bg-marian-hover transition-colors duration-150 cursor-pointer"
          >
            {status === "speaking" ? (
              <Pause aria-hidden="true" className="w-4 h-4" fill="currentColor" />
            ) : (
              <Play aria-hidden="true" className="w-4 h-4" fill="currentColor" />
            )}
            {status === "speaking" ? "Tạm dừng" : "Nghe kinh"}
          </button>
          <button
            type="button"
            onClick={stop}
            disabled={status === "idle"}
            className="inline-flex items-center justify-center gap-2 min-h-[52px] px-5 rounded-xl bg-sheet border border-rule text-ink text-base font-semibold hover:border-marian disabled:opacity-50 disabled:hover:border-rule transition-colors duration-150 cursor-pointer disabled:cursor-default"
          >
            <Square aria-hidden="true" className="w-3.5 h-3.5" fill="currentColor" />
            Dừng
          </button>
        </div>
        {error && (
          <p role="status" className="text-sm text-rubric">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}
