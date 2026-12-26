package com.stocktiming.pro;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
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
import java.net.SocketTimeoutException;
import java.net.URL;
import java.net.UnknownHostException;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

public class MainActivity extends Activity {

    private static final String BG = "#17171C";
    private static final String START_URL = "file:///android_asset/www/index.html";
    private static final int FETCH_POOL_SIZE = 6;
    /** v8.0.0 토스증권 스타일: 네이버 금융(한국 서버) 직결 호스트를 최우선 허용. 빠른 실패 — 1차 4s 연결 / 5s 읽기, query2 페일오버 2.5s / 3s, 전체 예산 9.5s (JS 10s 상한 안). */
    private static final int FETCH_CONNECT_TIMEOUT_MS = 4000;
    private static final int FETCH_READ_TIMEOUT_MS = 5000;
    private static final int FAILOVER_CONNECT_TIMEOUT_MS = 2500;
    private static final int FAILOVER_READ_TIMEOUT_MS = 3000;
    private static final long FETCH_TOTAL_BUDGET_MS = 9500;
    /** v7.0.4: current Chrome/Android User-Agent — old UAs can get blocked by Yahoo's edge. */
    private static final String USER_AGENT = "Mozilla/5.0 (Linux; Android 15; SM-S921N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";
    /** v7.0.3: if JS has not pulled the result yet, call window.__nativeFetchDone(id) again. */
    private static final int NOTIFY_RETRY_MS = 1200;
    private static final int NOTIFY_MAX_ATTEMPTS = 3;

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
        /* v7.0.4: keep chrome://inspect / adb diagnostics available on debug builds of the WebView. */
        try {
            WebView.setWebContentsDebuggingEnabled(true);
        } catch (Throwable ignored) {
        }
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
        // v7.2.0 국내 전용: 네이버 금융 한국 서버 직결 (국내 종목 최우선 호스트)
        if (h.equals("api.stock.naver.com")          // 시세·차트 Open API
                || h.equals("m.stock.naver.com")     // 현재가·종목명 basic (국내 직결)
                || h.equals("fchart.stock.naver.com") // 일봉 차트 (1300봉 ≈ 5년)
                || h.equals("ac.stock.naver.com")) { // 종목 검색 자동완성
            return true;
        }
        return h.equals("query1.finance.yahoo.com")
                || h.equals("query2.finance.yahoo.com")
                || h.equals("production.dataviz.cnn.io")
                || h.equals("raw.githubusercontent.com")      // v7.1.0: 오늘 신호 뜬 종목 공개 피드
                || h.endsWith(".naver.com")
                || h.endsWith(".yahoo.com");
    }

    /* ---------- v7.0.3 error envelope helpers ---------- */

    /** Escapes a string so it can be embedded inside a JSON string literal. */
    static String escapeJson(String s) {
        if (s == null) return "";
        StringBuilder sb = new StringBuilder(s.length() + 8);
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            switch (c) {
                case '"': sb.append("\\\""); break;
                case '\\': sb.append("\\\\"); break;
                case '\n': sb.append("\\n"); break;
                case '\r': sb.append("\\r"); break;
                case '\t': sb.append("\\t"); break;
                default:
                    if (c < 0x20) sb.append(' '); else sb.append(c);
            }
        }
        return sb.toString();
    }

    /**
     * JSON body the JS engine understands:
     * {"__nativeHttpError":{"status":429,"error":"HTTP 429","detail":"..."}}
     * status 0 means the request never got an HTTP response (timeout / offline / DNS / bridge).
     */
    static String errEnvelope(int status, String code, String detail) {
        StringBuilder sb = new StringBuilder(96);
        sb.append("{\"__nativeHttpError\":{\"status\":").append(status)
                .append(",\"error\":\"").append(escapeJson(code == null ? "error" : code)).append("\"");
        if (detail != null && detail.length() > 0) {
            String d = detail.length() > 240 ? detail.substring(0, 240) : detail;
            sb.append(",\"detail\":\"").append(escapeJson(d)).append("\"");
        }
        sb.append("}}");
        return sb.toString();
    }

    /** Keeps only [A-Za-z0-9_-] so the id can be embedded into evaluateJavascript safely. */
    static String safeJsId(String id) {
        if (id == null) return "x";
        StringBuilder sb = new StringBuilder(id.length());
        for (int i = 0; i < id.length(); i++) {
            char c = id.charAt(i);
            if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9') || c == '_' || c == '-') {
                sb.append(c);
            }
        }
        return sb.length() == 0 ? "x" : sb.toString();
    }

    /** Returns null when the URL may be fetched, or a JSON error envelope when it may not. */
    private static String validateUrl(String urlStr) {
        try {
            if (urlStr == null) return errEnvelope(0, "bad_url", null);
            URL url = new URL(urlStr);
            if (!"https".equalsIgnoreCase(url.getProtocol())) {
                return errEnvelope(0, "https_only", url.getProtocol());
            }
            if (!isAllowedHost(url.getHost())) {
                return errEnvelope(0, "host_not_allowed", url.getHost());
            }
            return null;
        } catch (Exception e) {
            return errEnvelope(0, "bad_url", e.getClass().getSimpleName());
        }
    }

    /**
     * v7.0.4: query1.finance.yahoo.com ↔ query2.finance.yahoo.com failover.
     * Both hosts serve the same chart API; the alternate host is tried when the first
     * attempt fails with a network error / HTTP 429 / 5xx.
     */
    static String alternateYahooUrl(String urlStr) {
        try {
            URL url = new URL(urlStr);
            String host = url.getHost().toLowerCase(Locale.US);
            String alt;
            if (host.equals("query1.finance.yahoo.com")) alt = "query2.finance.yahoo.com";
            else if (host.equals("query2.finance.yahoo.com")) alt = "query1.finance.yahoo.com";
            else return null;
            String file = url.getFile();
            return "https://" + alt + (file == null || file.isEmpty() ? "/" : file);
        } catch (Throwable t) {
            return null;
        }
    }

    /** True when the first attempt failed in a way the alternate host might fix. */
    static boolean shouldFailover(String body) {
        if (body == null) return true;
        if (!body.startsWith("{\"__nativeHttpError\"")) return false;      // a real response arrived
        if (body.contains("\"bad_url\"") || body.contains("\"https_only\"") || body.contains("\"host_not_allowed\"")) return false;
        return true;
    }

    /** One HTTP GET attempt. Never throws: every failure comes back as a JSON error envelope. */
    private static String doFetchOnce(String urlStr, int connectMs, int readMs) {
        HttpURLConnection conn = null;
        try {
            String invalid = validateUrl(urlStr);
            if (invalid != null) return invalid;
            URL url = new URL(urlStr);
            conn = (HttpURLConnection) url.openConnection();
            conn.setRequestMethod("GET");
            conn.setInstanceFollowRedirects(true);
            conn.setConnectTimeout(connectMs);
            conn.setReadTimeout(readMs);
            conn.setRequestProperty("User-Agent", USER_AGENT);
            conn.setRequestProperty("Accept", "application/json,text/plain,*/*");
            conn.setRequestProperty("Accept-Language", "ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7");
            conn.setRequestProperty("Cache-Control", "no-cache");
            conn.setRequestProperty("Connection", "close");
            if (url.getHost().contains("cnn.io")) {
                conn.setRequestProperty("Referer", "https://edition.cnn.com/markets/fear-and-greed");
                conn.setRequestProperty("Origin", "https://edition.cnn.com");
            }
            int code = conn.getResponseCode();
            InputStream stream = (code >= 200 && code < 400) ? conn.getInputStream() : conn.getErrorStream();
            if (stream == null) {
                return errEnvelope(code, "HTTP " + code, "empty_stream");
            }
            BufferedReader reader = new BufferedReader(new InputStreamReader(stream, StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(code >= 200 && code < 400 ? 16384 : 512);
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line).append('\n');
            }
            reader.close();
            String body = sb.toString();
            if (code < 200 || code >= 400) {
                // v7.0.3: Yahoo 429 / 5xx 등을 JS가 정확히 알아볼 수 있게 오류 봉투로 돌려준다.
                return errEnvelope(code, "HTTP " + code, body.length() > 200 ? body.substring(0, 200) : body);
            }
            return body;
        } catch (Throwable e) {
            // v7.0.3: Exception 뿐 아니라 모든 Throwable 을 잡아 반드시 응답을 돌려준다 (작업 스레드가 조용히 죽지 않게).
            String code;
            if (e instanceof SocketTimeoutException
                    || (e.getMessage() != null && (e.getMessage().toLowerCase(Locale.US).contains("timeout")
                    || e.getMessage().toLowerCase(Locale.US).contains("timed out")))) {
                code = "timeout";
            } else if (e instanceof UnknownHostException) {
                code = "DNS " + (e.getMessage() != null ? e.getMessage() : "unknown_host");
            } else if (e.getClass().getSimpleName().contains("SSL") || e.getClass().getSimpleName().contains("Cert")) {
                code = "SSL " + e.getClass().getSimpleName();
            } else {
                code = (e.getMessage() != null && e.getMessage().length() > 0) ? e.getMessage() : e.getClass().getSimpleName();
            }
            return errEnvelope(0, code, e.getClass().getSimpleName());
        } finally {
            if (conn != null) {
                try {
                    conn.disconnect();
                } catch (Throwable ignored) {
                }
            }
        }
    }

    /** Blocking HTTP GET with query1 <-> query2 failover (runs on a pool thread for async calls).
     *  v7.1.0: the whole doFetch stays inside FETCH_TOTAL_BUDGET_MS (~9.5s) so the JS 10s deadline is never overshot. */
    private static String doFetch(String urlStr) {
        final long started = SystemClock.elapsedRealtime();
        String first = doFetchOnce(urlStr, FETCH_CONNECT_TIMEOUT_MS, FETCH_READ_TIMEOUT_MS);
        String alt = alternateYahooUrl(urlStr);
        if (alt == null || !shouldFailover(first)) return first;
        long elapsed = SystemClock.elapsedRealtime() - started;
        if (elapsed >= FETCH_TOTAL_BUDGET_MS - 2000) return first;     // 페일오버(2.5s+3s)를 마칠 시간이 없다
        String second = doFetchOnce(alt, FAILOVER_CONNECT_TIMEOUT_MS, FAILOVER_READ_TIMEOUT_MS);
        if (second != null && !second.startsWith("{\"__nativeHttpError\"")) return second;
        // Both failed: prefer a concrete HTTP status error over a network-level one.
        if (second != null && second.contains("\"error\":\"HTTP \"") && first != null && !first.contains("\"error\":\"HTTP \"")) return second;
        return first;
    }

    private boolean isNetworkAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return true;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                Network n = cm.getActiveNetwork();
                if (n == null) return false;
                NetworkCapabilities caps = cm.getNetworkCapabilities(n);
                return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
            }
            NetworkInfo ni = cm.getActiveNetworkInfo();
            return ni != null && ni.isConnected();
        } catch (Throwable t) {
            return true;
        }
    }

    /** Stores the body and notifies JS on the UI thread (re-notifying if JS has not pulled it yet). */
    private void deliverResult(final String id, final String body) {
        if (id == null || id.isEmpty()) return;
        if (destroyed) return;
        fetchResults.put(id, body == null ? errEnvelope(0, "empty_result", null) : body);
        notifyFetchDone(id, 1);
    }

    private void notifyFetchDone(final String id, final int attempt) {
        if (destroyed) return;
        mainHandler.post(() -> {
            if (destroyed || webView == null) return;
            try {
                webView.evaluateJavascript(
                        "window.__nativeFetchDone&&window.__nativeFetchDone('" + safeJsId(id) + "')", null);
            } catch (Throwable ignored) {
            }
            if (attempt < NOTIFY_MAX_ATTEMPTS) {
                mainHandler.postDelayed(() -> {
                    if (destroyed) return;
                    // JS 가 아직 takeFetchResult(id) 로 가져가지 않았으면 다시 알린다.
                    if (fetchResults.containsKey(id)) notifyFetchDone(id, attempt + 1);
                }, NOTIFY_RETRY_MS);
            } else {
                // 3회 알림에도 JS가 가져가지 않았으면(타임아웃으로 포기) 잠시 뒤 정리한다.
                mainHandler.postDelayed(() -> fetchResults.remove(id), 30000);
            }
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
         * v7.0.3: every path (bad url, offline, pool rejected, Throwable) ends with a delivered result.
         */
        @JavascriptInterface
        public void fetchUrlAsync(final String urlStr, final String reqId) {
            if (reqId == null || destroyed) return;
            final String id = reqId.length() > 48 ? reqId.substring(0, 48) : reqId;
            if (id.isEmpty()) return;
            try {
                final String invalid = validateUrl(urlStr);
                if (invalid != null) {
                    deliverResult(id, invalid);
                    return;
                }
                if (!isNetworkAvailable()) {
                    deliverResult(id, errEnvelope(0, "offline", null));
                    return;
                }
                fetchPool.execute(() -> {
                    final String body;
                    try {
                        body = doFetch(urlStr);
                    } catch (Throwable t) {
                        deliverResult(id, errEnvelope(0, "native_exception", t.getClass().getSimpleName()));
                        return;
                    }
                    deliverResult(id, body);
                });
            } catch (Throwable t) {
                deliverResult(id, errEnvelope(0, "pool_rejected", t.getClass().getSimpleName()));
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
