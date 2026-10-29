import { useEffect, useRef } from "react";
import { Pause, Play, Square } from "lucide-react";
import { useVietnameseSpeech } from "../hooks/useVietnameseSpeech";

interface TtsButtonProps {
  text: string;
}

function TtsButton({ text }: TtsButtonProps) {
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

  const handlePrimaryClick = () => {
    if (status === "idle") speak(text);
    else if (status === "speaking") pause();
    else resume();
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handlePrimaryClick}
        className="inline-flex items-center gap-2 min-h-11 px-4 py-2 bg-marian text-marian-fg text-sm font-medium rounded-md hover:bg-marian-hover active:scale-[0.98] transition-colors duration-150 cursor-pointer"
      >
        {status === "speaking" ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        {status === "idle" && "Nghe kinh"}
        {status === "speaking" && "Tạm dừng"}
        {status === "paused" && "Tiếp tục"}
      </button>

      {status !== "idle" && (
        <button
          type="button"
          onClick={stop}
          aria-label="Dừng đọc"
          className="inline-flex items-center gap-1.5 min-h-11 px-3 py-2 text-sm font-medium text-rubric border border-rule bg-sheet hover:bg-rubric-tint rounded-md transition-colors duration-150 cursor-pointer"
        >
          <Square className="w-3.5 h-3.5" />
          <span>Dừng</span>
        </button>
      )}

      {error && (
        <span role="status" className="text-xs text-rubric">
          {error}
        </span>
      )}
    </div>
  );
}

export default TtsButton;
