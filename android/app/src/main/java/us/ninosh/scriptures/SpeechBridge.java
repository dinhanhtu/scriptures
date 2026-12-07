package us.ninosh.scriptures;

import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import org.json.JSONArray;
import org.json.JSONException;

import java.util.Locale;

/**
 * Device voice for the "Nghe kinh" panel: Android WebView has no speechSynthesis.
 * The page side is lib/native-speech.ts; events reach it as "scriptures-speech" DOM events.
 */
final class SpeechBridge extends UtteranceProgressListener implements TextToSpeech.OnInitListener {
    static final String NAME = "ScripturesSpeech";
    private static final Locale VIETNAMESE = Locale.forLanguageTag("vi-VN");

    private final WebView web;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final TextToSpeech tts;
    private volatile String state = "pending";
    private volatile boolean closed;

    SpeechBridge(Context ctx, WebView web) {
        this.web = web;
        tts = new TextToSpeech(ctx, this);
    }

    @Override
    public void onInit(int status) {
        boolean ok = status == TextToSpeech.SUCCESS && tts.setLanguage(VIETNAMESE) >= TextToSpeech.LANG_AVAILABLE;
        if (ok) tts.setOnUtteranceProgressListener(this);
        state = ok ? "ready" : "unavailable";
        emit("{\"type\":\"" + state + "\"}");
    }

    /** "pending" until the engine starts, then "ready" or "unavailable" (no Vietnamese voice). */
    @JavascriptInterface
    public String state() {
        return state;
    }

    /** Replaces whatever is queued; utterance ids carry the page's session so it can drop stale events. */
    @JavascriptInterface
    public void speak(String chunksJson, int session) {
        if (!"ready".equals(state)) return;
        JSONArray chunks;
        try {
            chunks = new JSONArray(chunksJson);
        } catch (JSONException e) {
            return;
        }
        int last = chunks.length() - 1;
        for (int i = 0; i <= last; i++) {
            String id = session + ":" + i + (i == last ? ":last" : "");
            tts.speak(chunks.optString(i), i == 0 ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD, null, id);
        }
    }

    @JavascriptInterface
    public void stop() {
        tts.stop();
    }

    void shutdown() {
        closed = true;
        tts.shutdown();
    }

    @Override
    public void onStart(String id) {
        report("start", id);
    }

    @Override
    public void onDone(String id) {
        if (id.endsWith(":last")) report("done", id);
    }

    @Override
    @SuppressWarnings("deprecation") // still abstract; onError(String, int) delegates here
    public void onError(String id) {
        report("error", id);
    }

    private void report(String type, String id) {
        String[] parts = id.split(":");
        emit("{\"type\":\"" + type + "\",\"session\":" + Integer.parseInt(parts[0])
                + ",\"index\":" + Integer.parseInt(parts[1]) + "}");
    }

    // Progress callbacks arrive on a TTS binder thread; WebView must be touched on the main thread.
    private void emit(String detailJson) {
        main.post(() -> {
            if (closed) return;
            web.evaluateJavascript(
                    "window.dispatchEvent(new CustomEvent('scriptures-speech',{detail:" + detailJson + "}))", null);
        });
    }
}
