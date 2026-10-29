import { useCallback, useEffect, useRef, useState } from "react";
import { splitTextForSpeech } from "../lib/speech";

type SpeechStatus = "idle" | "speaking" | "paused";

function findVietnameseVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return (
    voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "vi-vn" && v.localService) ??
    voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "vi-vn") ??
    voices.find((v) => v.lang.toLowerCase().startsWith("vi") && v.localService) ??
    voices.find((v) => v.lang.toLowerCase().startsWith("vi")) ??
    null
  );
}

export function useVietnameseSpeech() {
  const [supported, setSupported] = useState(false);
  const [status, setStatus] = useState<SpeechStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const sessionRef = useRef(0);
  const chunksRef = useRef<string[]>([]);
  const indexRef = useRef(0);
  const pausedRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    setSupported(true);
    const syncVoices = () => {
      voiceRef.current = findVietnameseVoice(window.speechSynthesis.getVoices());
    };
    syncVoices();
    window.speechSynthesis.addEventListener("voiceschanged", syncVoices);
    return () => {
      sessionRef.current += 1;
      clearTimer();
      window.speechSynthesis.removeEventListener("voiceschanged", syncVoices);
      window.speechSynthesis.cancel();
    };
  }, [clearTimer]);

  const stop = useCallback(() => {
    if (!supported) return;
    sessionRef.current += 1;
    pausedRef.current = false;
    utteranceRef.current = null;
    clearTimer();
    window.speechSynthesis.cancel();
    setStatus("idle");
  }, [supported, clearTimer]);

  const speakChunk = useCallback(
    (sessionId: number, idx: number, allowVoiceFallback: boolean, retriedStuck = false) => {
      if (sessionRef.current !== sessionId) return;
      const chunks = chunksRef.current;
      if (idx >= chunks.length) {
        utteranceRef.current = null;
        pausedRef.current = false;
        setStatus("idle");
        return;
      }

      indexRef.current = idx;
      const synth = window.speechSynthesis;
      const detected = voiceRef.current ?? findVietnameseVoice(synth.getVoices());
      if (detected) voiceRef.current = detected;
      const chosenVoice = allowVoiceFallback ? detected : null;

      const utterance = new SpeechSynthesisUtterance(chunks[idx]);
      utterance.lang = chosenVoice?.lang.replace("_", "-") ?? "vi-VN";
      if (chosenVoice instanceof SpeechSynthesisVoice) utterance.voice = chosenVoice;
      utterance.rate = 0.95;
      utterance.pitch = 1;

      let started = false;
      utterance.onstart = () => {
        if (sessionRef.current !== sessionId) return;
        started = true;
        clearTimer();
        if (!pausedRef.current) setStatus("speaking");
      };
      utterance.onend = () => {
        if (sessionRef.current !== sessionId || pausedRef.current) return;
        clearTimer();
        speakChunk(sessionId, idx + 1, allowVoiceFallback);
      };
      utterance.onerror = (ev) => {
        if (sessionRef.current !== sessionId || pausedRef.current) return;
        clearTimer();
        if (ev.error === "canceled" || ev.error === "interrupted") {
          setStatus("idle");
          return;
        }
        // Retry once without pinning the remote voice if network synthesis fails.
        if (chosenVoice && allowVoiceFallback) {
          speakChunk(sessionId, idx, false, retriedStuck);
          return;
        }
        utteranceRef.current = null;
        setStatus("idle");
        setError("Không thể phát âm thanh trên trình duyệt này.");
      };

      utteranceRef.current = utterance;
      if (synth.paused) synth.resume();
      synth.speak(utterance);

      // Recover if Chrome's global speech queue wedged after sleep/backgrounding.
      if (idx === 0) {
        clearTimer();
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          if (sessionRef.current !== sessionId || started || pausedRef.current) return;
          if (!retriedStuck) {
            synth.cancel();
            timerRef.current = window.setTimeout(() => {
              timerRef.current = null;
              speakChunk(sessionId, 0, allowVoiceFallback, true);
            }, 60);
          } else {
            synth.cancel();
            utteranceRef.current = null;
            setStatus("idle");
            setError("Trình duyệt chưa phát được giọng đọc. Hãy kiểm tra âm thanh hoặc tải lại trang.");
          }
        }, retriedStuck ? 3500 : 2500);
      }
    },
    [clearTimer]
  );

  const speak = useCallback(
    (text: string) => {
      if (!supported) return;
      const chunks = splitTextForSpeech(text);
      if (chunks.length === 0) return;

      clearTimer();
      const sessionId = ++sessionRef.current;
      chunksRef.current = chunks;
      indexRef.current = 0;
      pausedRef.current = false;
      setError(null);

      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending || synth.paused) {
        if (synth.paused) synth.resume();
        synth.cancel();
        setStatus("speaking");
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          speakChunk(sessionId, 0, true);
        }, 60);
      } else {
        setStatus("speaking");
        speakChunk(sessionId, 0, true);
      }
    },
    [supported, clearTimer, speakChunk]
  );

  const pause = useCallback(() => {
    if (!supported) return;
    pausedRef.current = true;
    clearTimer();
    window.speechSynthesis.pause();
    setStatus("paused");
  }, [supported, clearTimer]);

  const resume = useCallback(() => {
    if (!supported) return;
    pausedRef.current = false;
    const synth = window.speechSynthesis;
    if (synth.paused && synth.speaking) {
      synth.resume();
      setStatus("speaking");
    } else {
      const sessionId = ++sessionRef.current;
      synth.cancel();
      setStatus("speaking");
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        speakChunk(sessionId, indexRef.current, true);
      }, 60);
    }
  }, [supported, speakChunk]);

  return { supported, status, error, speak, pause, resume, stop };
}
