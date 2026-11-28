package vin.brumbrum.tv;
import android.app.Activity;
import android.os.Bundle;
import android.webkit.*;
public class Player extends Activity {
  private WebView screen;
  @Override public void onCreate(Bundle state) {
    super.onCreate(state);
    screen = new WebView(this);
    screen.getSettings().setJavaScriptEnabled(true);
    screen.getSettings().setDomStorageEnabled(true);
    screen.getSettings().setAllowFileAccess(false);
    screen.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        return !"https".equals(request.getUrl().getScheme()) || !"brumbrum.vin".equals(request.getUrl().getHost());
      }
    });
    setContentView(screen);
    screen.loadUrl("https://brumbrum.vin/tv");
  }
  @Override public void onBackPressed() {
    if (screen.canGoBack()) screen.goBack(); else super.onBackPressed();
  }
}
