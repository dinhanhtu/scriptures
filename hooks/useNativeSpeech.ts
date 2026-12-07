import { useCallback, useEffect, useRef, useState } from "react";
import {
  createNativeSpeech,
  NATIVE_SPEECH_EVENT,
  type NativeSpeech,
  type NativeSpeechEvent,
  type NativeSpeechState,
} from "../lib/native-speech";

/** Device voice from the Android app; reports unsupported in a normal browser. */
export function useNativeSpeech() {
  const [state, setState] = useState<NativeSpeechState>({ supported: false, status: "idle", error: null });
  const speechRef = useRef<NativeSpeech | null>(null);

  useEffect(() => {
    const bridge = window.ScripturesSpeech;
    if (!bridge) return;
    const speech = createNativeSpeech(bridge, setState);
    const onEvent = (e: Event) => speech.handle((e as CustomEvent<NativeSpeechEvent>).detail);
    speechRef.current = speech;
    window.addEventListener(NATIVE_SPEECH_EVENT, onEvent);
    return () => {
      window.removeEventListener(NATIVE_SPEECH_EVENT, onEvent);
      speech.stop();
      speechRef.current = null;
    };
  }, []);

  const speak = useCallback((text: string) => speechRef.current?.speak(text), []);
  const pause = useCallback(() => speechRef.current?.pause(), []);
  const resume = useCallback(() => speechRef.current?.resume(), []);
  const stop = useCallback(() => speechRef.current?.stop(), []);

  return { ...state, speak, pause, resume, stop };
}
