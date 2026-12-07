package us.ninosh.scriptures;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import java.util.regex.Pattern;

/** Shell around the hosted site; the native parts are the device voice and full-screen projection. */
public final class MainActivity extends Activity {
    private static final String HOST = "scriptures.ninosh.us";
    private static final String HOME = "https://" + HOST + "/";
    // The live remote and the projector are drawn on night; every other page on paper.
    private static final Pattern NIGHT_PAGE = Pattern.compile("^/worship/[^/]+/(control|present)/?$");
    private static final String PREFS = "shell";
    private static final String LAST_URL = "lastUrl";

    private WebView web;
    private FrameLayout root;
    private SpeechBridge speech;
    private View fullscreen;
    private WebChromeClient.CustomViewCallback fullscreenDone;
    private boolean nightPage;

    @Override
    @SuppressLint("SetJavaScriptEnabled") // a shell for our own site; navigation is host-checked below
    protected void onCreate(Bundle state) {
        super.onCreate(state);

        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.paper));
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true); // reading size in localStorage, remote PIN in sessionStorage
        speech = new SpeechBridge(this, web);
        web.addJavascriptInterface(speech, SpeechBridge.NAME);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (HOST.equals(request.getUrl().getHost())) return false;
                // Keep the bridge on our own origin: everything else opens in the browser.
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl()));
                } catch (ActivityNotFoundException ignored) {
                    // No app handles the link; staying on the page is the only option.
                }
                return true;
            }

            @Override
            public void onPageStarted(WebView view, String url, Bitmap favicon) {
                speech.stop(); // a full load drops the page that started the reading
            }

            // Also fires for Next.js client-side route changes, unlike onPageStarted.
            @Override
            public void doUpdateVisitedHistory(WebView view, String url, boolean isReload) {
                Uri uri = Uri.parse(url);
                if (!HOST.equals(uri.getHost())) return;
                // saveState only survives a process kill, not a swipe-away or back-out, so keep the page here.
                getSharedPreferences(PREFS, MODE_PRIVATE).edit().putString(LAST_URL, url).apply();
                String path = uri.getPath();
                boolean night = path != null && NIGHT_PAGE.matcher(path).matches();
                if (night == nightPage) return;
                nightPage = night;
                applyBars();
            }
        });
        // The projector page calls requestFullscreen(), which WebView routes here.
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onShowCustomView(View view, CustomViewCallback done) {
                enterFullscreen(view, done);
            }

            @Override
            public void onHideCustomView() {
                exitFullscreen();
            }
        });

        root = new FrameLayout(this);
        root.addView(web, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        root.setOnApplyWindowInsetsListener(this::padForBars);
        setContentView(root);
        applyBars();

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::goBackOrFinish);
        }

        if (state != null) web.restoreState(state);
        else web.loadUrl(startUrl());
    }

    private String startUrl() {
        String last = getSharedPreferences(PREFS, MODE_PRIVATE).getString(LAST_URL, null);
        return last != null && HOST.equals(Uri.parse(last).getHost()) ? last : HOME;
    }

    @SuppressWarnings("deprecation") // the getSystemWindowInset* calls are the only API before 30
    private WindowInsets padForBars(View v, WindowInsets insets) {
        if (Build.VERSION.SDK_INT >= 30) {
            android.graphics.Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
            v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
        } else {
            v.setPadding(insets.getSystemWindowInsetLeft(), insets.getSystemWindowInsetTop(),
                    insets.getSystemWindowInsetRight(), insets.getSystemWindowInsetBottom());
        }
        return insets;
    }

    private void applyBars() {
        boolean dark = nightPage || fullscreen != null;
        root.setBackgroundColor(getColor(dark ? R.color.night : R.color.paper));
        SystemBars.apply(getWindow(), dark, fullscreen != null);
    }

    private void enterFullscreen(View view, WebChromeClient.CustomViewCallback done) {
        if (fullscreen != null) {
            done.onCustomViewHidden();
            return;
        }
        fullscreen = view;
        fullscreenDone = done;
        root.addView(view, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); // projector must not sleep mid-Mass
        applyBars();
    }

    private void exitFullscreen() {
        if (fullscreen == null) return;
        root.removeView(fullscreen);
        fullscreen = null;
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        WebChromeClient.CustomViewCallback done = fullscreenDone;
        fullscreenDone = null;
        done.onCustomViewHidden();
        applyBars();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    // Before API 33 the system calls this; from 33 the registered callback above handles back.
    @Override
    @SuppressWarnings("deprecation")
    @SuppressLint("GestureBackNavigation") // API 33+ goes through the registered callback instead
    public void onBackPressed() {
        goBackOrFinish();
    }

    private void goBackOrFinish() {
        if (fullscreen != null) exitFullscreen();
        else if (web.canGoBack()) web.goBack();
        else finish();
    }

    @Override
    protected void onDestroy() {
        speech.shutdown();
        web.destroy();
        super.onDestroy();
    }
}
