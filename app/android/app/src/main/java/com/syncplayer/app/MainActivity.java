package com.syncplayer.app;

import android.content.Context;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.NetworkRequest;
import android.os.Bundle;
import android.webkit.WebView;

import com.getcapacitor.BridgeActivity;

/**
 * 셀룰러 감지 (12/03) — 웹의 저데이터 모드가 쓰는 window.__setNetCellular 를 안드로이드에서도 밀어 준다.
 *  · iOS 는 AppDelegate 의 NWPathMonitor 가 같은 일을 한다
 *  · 지금 연결이 셀룰러이고 와이파이가 아닐 때만 true
 *  · 웹이 아직 준비되지 않았어도 다음 네트워크 변화/재개 시점에 다시 넣는다
 */
public class MainActivity extends BridgeActivity {

    private ConnectivityManager.NetworkCallback callback;
    private boolean cellular = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try {
            final ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return;
            Network active = cm.getActiveNetwork();
            cellular = isCellular(cm, active);
            push();
            NetworkRequest req = new NetworkRequest.Builder()
                    .addCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                    .build();
            callback = new ConnectivityManager.NetworkCallback() {
                @Override
                public void onAvailable(Network network) {
                    cellular = isCellular(cm, cm.getActiveNetwork());
                    push();
                }

                @Override
                public void onLost(Network network) {
                    cellular = isCellular(cm, cm.getActiveNetwork());
                    push();
                }
            };
            cm.registerNetworkCallback(req, callback);
        } catch (Exception e) {
            /* 감지에 실패해도 앱은 그대로 — 저데이터 모드가 auto 에서만 조용히 안 켜진다 */
        }
    }

    private boolean isCellular(ConnectivityManager cm, Network network) {
        if (cm == null || network == null) return false;
        NetworkCapabilities cap = cm.getNetworkCapabilities(network);
        if (cap == null) return false;
        return cap.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR)
                && !cap.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
                && !cap.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET);
    }

    /** 웹뷰의 저데이터 모드에 지금 회선을 알린다 (메인 스레드에서) */
    private void push() {
        final String js = "window.__setNetCellular && window.__setNetCellular(" + (cellular ? "true" : "false") + ");";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    WebView wv = getBridge() != null ? getBridge().getWebView() : null;
                    if (wv != null) wv.evaluateJavascript(js, null);
                } catch (Exception e) {
                    /* 무시 */
                }
            }
        });
    }

    @Override
    public void onResume() {
        super.onResume();
        push();
    }
}
