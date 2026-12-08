package vin.brumbrum.tv;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Bundle;
import android.os.Build;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

public final class MainActivity extends Activity {
    private static final String HOME = "https://brumbrum.vin/tv";
    private static final String APP_HOST = "brumbrum.vin";
    private WebView webView;
    private FrameLayout root;
    private View errorPanel;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        getWindow().setStatusBarColor(Color.rgb(5, 10, 16));
        getWindow().setNavigationBarColor(Color.rgb(5, 10, 16));
        enterImmersiveMode();
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(5, 10, 16));
        webView = new WebView(this);
        webView.setFocusable(true);
        webView.setFocusableInTouchMode(true);
        webView.setBackgroundColor(Color.rgb(5, 10, 16));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) settings.setSafeBrowsingEnabled(true);
        settings.setSupportMultipleWindows(false);
        CookieManager cookies = CookieManager.getInstance();
        cookies.setAcceptCookie(true);
        cookies.setAcceptThirdPartyCookies(webView, false);
        webView.setWebViewClient(new TvWebViewClient());
        webView.setWebChromeClient(new WebChromeClient());
        root.addView(webView, new FrameLayout.LayoutParams(-1, -1));
        setContentView(root);
        if (state == null) webView.loadUrl(HOME); else webView.restoreState(state);
        webView.requestFocus();
    }

    private void enterImmersiveMode() {
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION |
            View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |
            View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }

    @Override public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) enterImmersiveMode();
    }

    @Override protected void onSaveInstanceState(Bundle outState) {
        if (webView != null) webView.saveState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override public boolean dispatchKeyEvent(KeyEvent event) {
        if (event.getAction() == KeyEvent.ACTION_DOWN &&
                (event.getKeyCode() == KeyEvent.KEYCODE_ESCAPE || event.getKeyCode() == KeyEvent.KEYCODE_DEL)) {
            onBackPressed();
            return true;
        }
        return super.dispatchKeyEvent(event);
    }

    @Override public void onBackPressed() {
        if (webView == null) { super.onBackPressed(); return; }
        String current = webView.getUrl();
        Uri currentUri = current == null ? null : Uri.parse(current);
        boolean atTvRoot = currentUri != null && "/tv".equals(currentUri.getPath());
        webView.evaluateJavascript(
            "(() => document.querySelector('.tv-qr-dialog:not([hidden])') ? 'dialog' : 'clear')()",
            result -> {
                if ("\"dialog\"".equals(result)) sendEscape();
                else if (atTvRoot && !webView.canGoBack()) finish();
                else sendEscape();
            });
    }

    private void sendEscape() {
        webView.dispatchKeyEvent(new KeyEvent(KeyEvent.ACTION_DOWN, KeyEvent.KEYCODE_ESCAPE));
        webView.dispatchKeyEvent(new KeyEvent(KeyEvent.ACTION_UP, KeyEvent.KEYCODE_ESCAPE));
    }

    private void showConnectionError() {
        if (errorPanel != null) return;
        LinearLayout panel = new LinearLayout(this);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setGravity(Gravity.CENTER);
        panel.setPadding(72, 48, 72, 48);
        panel.setBackgroundColor(Color.rgb(5, 17, 30));
        TextView title = new TextView(this);
        title.setText("Brak połączenia");
        title.setTextColor(Color.WHITE);
        title.setTextSize(32);
        title.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        title.setGravity(Gravity.CENTER);
        panel.addView(title);
        TextView detail = new TextView(this);
        detail.setText("Sprawdź połączenie internetowe i ponów ładowanie BRUMBRUM.VIN.");
        detail.setTextColor(Color.rgb(210, 223, 239));
        detail.setTextSize(20);
        detail.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams detailParams = new LinearLayout.LayoutParams(-2, -2);
        detailParams.topMargin = 18;
        panel.addView(detail, detailParams);
        Button retry = new Button(this);
        retry.setText("Ponów ładowanie");
        retry.setTextSize(20);
        retry.setAllCaps(false);
        retry.setFocusable(true);
        retry.setFocusableInTouchMode(true);
        retry.setOnClickListener(v -> {
            root.removeView(errorPanel);
            errorPanel = null;
            webView.loadUrl(HOME);
        });
        LinearLayout.LayoutParams buttonParams = new LinearLayout.LayoutParams(-2, -2);
        buttonParams.topMargin = 28;
        panel.addView(retry, buttonParams);
        panel.setFocusableInTouchMode(true);
        root.addView(panel, new FrameLayout.LayoutParams(-1, -1));
        errorPanel = panel;
        retry.requestFocus();
    }

    private final class TvWebViewClient extends WebViewClient {
        @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            String scheme = uri.getScheme() == null ? "" : uri.getScheme();
            String host = uri.getHost() == null ? "" : uri.getHost().toLowerCase();
            if ("https".equals(scheme) && APP_HOST.equals(host)) return false;
            if ("https".equals(scheme) || "http".equals(scheme)) {
                Intent browser = new Intent(Intent.ACTION_VIEW, uri);
                if (browser.resolveActivity(getPackageManager()) != null) startActivity(browser);
                return true;
            }
            return true;
        }

        @Override public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            super.onReceivedError(view, request, error);
            if (request.isForMainFrame()) showConnectionError();
        }

        @Override public void onReceivedHttpError(WebView view, WebResourceRequest request, android.webkit.WebResourceResponse response) {
            super.onReceivedHttpError(view, request, response);
            if (request.isForMainFrame() && response.getStatusCode() >= 500) showConnectionError();
        }
    }
}
