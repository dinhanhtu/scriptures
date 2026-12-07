import { useEffect, useRef } from "react";
import { Pause, Play, Square } from "lucide-react";
import { OUTLINE_BUTTON, PRIMARY_BUTTON } from "../lib/button-styles";
import { useNativeSpeech } from "../hooks/useNativeSpeech";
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
  // Android WebView has no speechSynthesis; the app injects the device voice instead.
  const device = useNativeSpeech();
  const browser = useVietnameseSpeech();
  const { supported, status, error, speak, pause, resume, stop } = device.supported ? device : browser;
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
    <section aria-label="Giọng đọc" className="bg-sheet border-y border-rule px-5 py-3 md:py-4">
      <div className="max-w-[720px] mx-auto flex flex-col gap-2 md:gap-3">
        <div className="flex items-center justify-between gap-2">
          <p className="rubric-kicker" aria-live="polite">
            {STATUS_LABEL[status]}
          </p>
          <p className="text-xs leading-[1.45] text-muted">{device.supported ? "Giọng đọc thiết bị" : "Giọng đọc trình duyệt"}</p>
        </div>
        <div className="flex gap-2 md:gap-3">
          <button
            type="button"
            onClick={handlePrimary}
            className={`${PRIMARY_BUTTON} flex-1`}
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
            className={`${OUTLINE_BUTTON} disabled:opacity-50 disabled:hover:border-rule disabled:cursor-default`}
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
