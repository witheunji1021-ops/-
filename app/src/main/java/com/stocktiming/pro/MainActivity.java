package com.stocktiming.pro;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

public class MainActivity extends Activity {

    private static final String BG = "#0B0F17";
    private static final String START_URL = "file:///android_asset/www/index.html";
    private static final int FETCH_POOL_SIZE = 6;
    private static final int FETCH_CONNECT_TIMEOUT_MS = 8000;
    private static final int FETCH_READ_TIMEOUT_MS = 8000;

    private WebView webView;
    private ExecutorService fetchPool;
    private Handler mainHandler;
    private final ConcurrentHashMap<String, String> fetchResults = new ConcurrentHashMap<>();
    private final AtomicInteger fetchIdGen = new AtomicInteger(0);
    private volatile boolean destroyed = false;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().setStatusBarColor(Color.parseColor(BG));
        getWindow().setNavigationBarColor(Color.parseColor(BG));

        mainHandler = new Handler(Looper.getMainLooper());
        fetchPool = Executors.newFixedThreadPool(FETCH_POOL_SIZE, r -> {
            Thread t = new Thread(r, "stp-fetch-" + fetchIdGen.incrementAndGet());
            t.setDaemon(true);
            return t;
        });

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor(BG));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        // Keep the WebView on the hardware (GPU) layer so scrolling stays composited.
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                webView.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, true);
            } catch (Exception ignored) {
            }
        }

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        settings.setTextZoom(100);
        // We never need viewport zooming; keeping the media playback flag off avoids extra work.
        settings.setMediaPlaybackRequiresUserGesture(true);

        webView.addJavascriptInterface(new NativeBridge(), "NativeBridge");

        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme() != null ? uri.getScheme().toLowerCase(Locale.US) : "";
                if ("file".equals(scheme)) {
                    return false;
                }
                if ("http".equals(scheme) || "https".equals(scheme)) {
                    try {
                        Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                        startActivity(intent);
                    } catch (Exception ignored) {
                    }
                    return true;
                }
                return false;
            }
        });

        setContentView(webView);
        webView.loadUrl(START_URL);
    }

    @Override
    protected void onDestroy() {
        destroyed = true;
        fetchResults.clear();
        if (fetchPool != null) {
            fetchPool.shutdownNow();
        }
        if (webView != null) {
            webView.removeJavascriptInterface("NativeBridge");
            webView.stopLoading();
            webView.destroy();
        }
        super.onDestroy();
    }

    @Override
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript(
                    "(function(){try{return (window.__handleBack&&window.__handleBack())?'1':'0';}catch(e){return '0';}})()",
                    value -> {
                        if (!"\"1\"".equals(value)) {
                            if (webView.canGoBack()) {
                                webView.goBack();
                            } else {
                                MainActivity.super.onBackPressed();
                            }
                        }
                    });
            return;
        }
        super.onBackPressed();
    }

    private static boolean isAllowedHost(String host) {
        if (host == null) return false;
        String h = host.toLowerCase(Locale.US);
        return h.equals("query1.finance.yahoo.com")
                || h.equals("query2.finance.yahoo.com")
                || h.equals("production.dataviz.cnn.io")
                || h.endsWith(".naver.com")
                || h.endsWith(".yahoo.com");
    }

    /** Returns null when the URL may be fetched, or a JSON error string when it may not. */
    private static String validateUrl(String urlStr) {
        try {
            URL url = new URL(urlStr);
            if (!"https".equalsIgnoreCase(url.getProtocol())) {
                return "{\"error\":\"https_only\"}";
            }
            if (!isAllowedHost(url.getHost())) {
                return "{\"error\":\"host_not_allowed\"}";
            }
            return null;
        } catch (Exception e) {
            return "{\"error\":\"bad_url\"}";
        }
    }

    /** Blocking HTTP GET (runs on a pool thread for async calls, or JavaBridge thread for the legacy sync call). */
    private static String doFetch(String urlStr) {
        HttpURLConnection conn = null;
        try {
            String invalid = validateUrl(urlStr);
            if (invalid != null) return invalid;
            URL url = new URL(urlStr);
            conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");
            conn.setConnectTimeout(FETCH_CONNECT_TIMEOUT_MS);
            conn.setReadTimeout(FETCH_READ_TIMEOUT_MS);
            conn.setRequestProperty("User-Agent", "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36");
            conn.setRequestProperty("Accept", "application/json,text/plain,*/*");
            if (url.getHost().contains("cnn.io")) {
                conn.setRequestProperty("Referer", "https://edition.cnn.com/markets/fear-and-greed");
            }
            int code = conn.getResponseCode();
            InputStream stream = (code >= 200 && code < 400) ? conn.getInputStream() : conn.getErrorStream();
            if (stream == null) {
                return "{\"error\":\"empty_stream\",\"status\":" + code + "}";
            }
            BufferedReader reader = new BufferedReader(new InputStreamReader(stream, StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(code >= 200 && code < 400 ? 16384 : 512);
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line).append('\n');
            }
            reader.close();
            return sb.toString();
        } catch (Exception e) {
            String msg = e.getMessage() != null ? e.getMessage().replace("\"", "'").replace("\n", " ") : "fetch_failed";
            return "{\"error\":\"" + msg + "\"}";
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    private void deliverResult(final String id, String body) {
        if (destroyed) return;
        fetchResults.put(id, body);
        if (destroyed) return;
        mainHandler.post(() -> {
            if (destroyed || webView == null) return;
            webView.evaluateJavascript("window.__nativeFetchDone&&window.__nativeFetchDone('" + id + "')", null);
        });
    }

    public class NativeBridge {

        /**
         * Legacy synchronous bridge (kept only as a fallback for older pages).
         * It blocks the WebView JS thread for the whole network round-trip.
         */
        @JavascriptInterface
        public String fetchUrl(String urlStr) {
            return doFetch(urlStr);
        }

        /**
         * Non-blocking fetch: the request runs on a worker thread and JS is called back through
         * window.__nativeFetchDone(id); the page then pulls the body with takeFetchResult(id).
         */
        @JavascriptInterface
        public void fetchUrlAsync(final String urlStr, final String reqId) {
            if (destroyed || reqId == null) return;
            final String id = reqId.length() > 48 ? reqId.substring(0, 48) : reqId;
            if (id.isEmpty()) return;
            final String invalid = validateUrl(urlStr);
            if (invalid != null) {
                deliverResult(id, invalid);
                return;
            }
            try {
                fetchPool.execute(() -> {
                    if (destroyed) return;
                    String body = doFetch(urlStr);
                    deliverResult(id, body);
                });
            } catch (Exception e) {
                deliverResult(id, "{\"error\":\"pool_rejected\"}");
            }
        }

        /** Pulls and removes the body produced by a finished fetchUrlAsync call. */
        @JavascriptInterface
        public String takeFetchResult(String reqId) {
            if (reqId == null) return null;
            return fetchResults.remove(reqId);
        }

        @JavascriptInterface
        public void openExternal(String urlStr) {
            try {
                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(urlStr));
                startActivity(intent);
            } catch (Exception ignored) {
            }
        }
    }
}
