import test from "node:test";
import assert from "node:assert/strict";
import { createNativeSpeech, type NativeSpeechState } from "./native-speech";
import { splitTextForSpeech } from "./speech";

function fakeBridge(initial: string) {
  const calls: { chunks: string[]; session: number }[] = [];
  let stops = 0;
  return {
    calls,
    stops: () => stops,
    bridge: {
      state: () => initial,
      speak: (json: string, session: number) => void calls.push({ chunks: JSON.parse(json), session }),
      stop: () => void (stops += 1),
    },
  };
}

const PRAYER = Array.from({ length: 6 }, (_, i) => `Câu kinh số ${i + 1} ${"lời kinh ".repeat(15)}.`).join(" ");

test("resume re-queues from the sentence being read when paused", () => {
  const fake = fakeBridge("ready");
  let state!: NativeSpeechState;
  const speech = createNativeSpeech(fake.bridge, (s) => (state = s));
  const chunks = splitTextForSpeech(PRAYER);
  assert.ok(chunks.length >= 4);

  speech.speak(PRAYER);
  const first = fake.calls[0];
  speech.handle({ type: "start", session: first.session, index: 2 });
  speech.pause();
  assert.equal(state.status, "paused");
  assert.equal(fake.stops(), 1);

  speech.resume();
  assert.deepEqual(fake.calls[1].chunks, chunks.slice(2));

  // Indexes in the resumed queue are relative to its first chunk.
  speech.handle({ type: "start", session: fake.calls[1].session, index: 1 });
  speech.pause();
  speech.resume();
  assert.deepEqual(fake.calls[2].chunks, chunks.slice(3));
});

test("events from a stopped queue do not change the new reading", () => {
  const fake = fakeBridge("ready");
  let state!: NativeSpeechState;
  const speech = createNativeSpeech(fake.bridge, (s) => (state = s));

  speech.speak(PRAYER);
  const old = fake.calls[0].session;
  speech.stop();
  speech.speak("Kính mừng Maria.");
  speech.handle({ type: "done", session: old, index: 0 });
  assert.equal(state.status, "speaking");

  speech.handle({ type: "done", session: fake.calls[1].session, index: 0 });
  assert.equal(state.status, "idle");
});

test("stays unsupported until the device voice is ready, and reports read errors", () => {
  const fake = fakeBridge("pending");
  let state!: NativeSpeechState;
  const speech = createNativeSpeech(fake.bridge, (s) => (state = s));
  assert.equal(state.supported, false);
  speech.speak(PRAYER);
  assert.equal(fake.calls.length, 0);

  speech.handle({ type: "ready" });
  speech.speak(PRAYER);
  speech.handle({ type: "error", session: fake.calls[0].session, index: 0 });
  assert.equal(state.status, "idle");
  assert.match(state.error ?? "", /giọng đọc tiếng Việt/);
});
