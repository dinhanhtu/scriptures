import { useEffect } from "react";
import { Pause, Play, Square } from "lucide-react";
import { useVietnameseSpeech } from "../hooks/useVietnameseSpeech";

interface TtsButtonProps {
  text: string;
}

function TtsButton({ text }: TtsButtonProps) {
  const { supported, status, hasVietnameseVoice, speak, pause, resume, stop } =
    useVietnameseSpeech();

  // Stop reading whenever the underlying scripture text changes (e.g. the
  // reader navigates to the next day/mystery) so audio never bleeds across pages.
  useEffect(() => {
    stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  if (!supported) return null;

  const handlePrimaryClick = () => {
    if (status === "idle") speak(text);
    else if (status === "speaking") pause();
    else resume();
  };

  return (
    <div className="flex items-center gap-3 mb-6">
      <button
        type="button"
        onClick={handlePrimaryClick}
        className="inline-flex items-center gap-2 px-4 py-2 bg-brand-blue text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-200 active:scale-95"
      >
        {status === "speaking" ? (
          <Pause className="w-4 h-4" />
        ) : (
          <Play className="w-4 h-4" />
        )}
        {status === "idle" && "Nghe kinh"}
        {status === "speaking" && "Tạm dừng"}
        {status === "paused" && "Tiếp tục"}
      </button>

      {status !== "idle" && (
        <button
          type="button"
          onClick={stop}
          aria-label="Dừng đọc"
          className="p-2 text-slate-500 hover:text-brand-blue hover:bg-slate-100 rounded-full transition-all"
        >
          <Square className="w-4 h-4" />
        </button>
      )}

      {!hasVietnameseVoice && (
        <span className="text-xs text-slate-400">
          Thiết bị chưa có giọng đọc tiếng Việt, sẽ dùng giọng mặc định.
        </span>
      )}
    </div>
  );
}

export default TtsButton;
