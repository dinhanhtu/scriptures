import { splitTextForSpeech } from "./speech";

/** Injected by the Android app (android/…/SpeechBridge.java); absent in browsers. */
export interface SpeechBridge {
  state(): string;
  speak(chunksJson: string, session: number): void;
  stop(): void;
}

declare global {
  interface Window {
    ScripturesSpeech?: SpeechBridge;
  }
}

export const NATIVE_SPEECH_EVENT = "scriptures-speech";

export type NativeSpeechEvent =
  | { type: "ready" | "unavailable" }
  | { type: "start" | "done" | "error"; session: number; index: number };

export interface NativeSpeechState {
  supported: boolean;
  status: "idle" | "speaking" | "paused";
  error: string | null;
}

/**
 * Android TextToSpeech has no pause, so pausing stops the queue and resuming
 * re-queues from the chunk that was being read. Each speak call gets a session
 * number so late events from a stopped queue are ignored.
 */
export function createNativeSpeech(bridge: SpeechBridge, onChange: (state: NativeSpeechState) => void) {
  let state: NativeSpeechState = { supported: bridge.state() === "ready", status: "idle", error: null };
  let chunks: string[] = [];
  let session = 0;
  let offset = 0;
  let current = 0;

  const set = (patch: Partial<NativeSpeechState>) => {
    state = { ...state, ...patch };
    onChange(state);
  };

  const start = (from: number) => {
    session += 1;
    offset = from;
    current = from;
    bridge.speak(JSON.stringify(chunks.slice(from)), session);
    set({ status: "speaking", error: null });
  };

  const halt = () => {
    session += 1;
    bridge.stop();
  };

  set({});

  return {
    speak(text: string) {
      if (!state.supported) return;
      chunks = splitTextForSpeech(text);
      if (chunks.length) start(0);
    },
    pause() {
      if (state.status !== "speaking") return;
      halt();
      set({ status: "paused" });
    },
    resume() {
      if (state.status === "paused") start(current);
    },
    stop() {
      if (state.status === "idle") return;
      halt();
      chunks = [];
      set({ status: "idle" });
    },
    handle(event: NativeSpeechEvent) {
      if (!("session" in event)) {
        set({ supported: event.type === "ready" });
        return;
      }
      if (event.session !== session) return;
      if (event.type === "start") current = offset + event.index;
      else if (event.type === "done") set({ status: "idle" });
      else set({ status: "idle", error: "Thiết bị chưa đọc được lời kinh. Hãy kiểm tra giọng đọc tiếng Việt trong cài đặt." });
    },
  };
}

export type NativeSpeech = ReturnType<typeof createNativeSpeech>;
