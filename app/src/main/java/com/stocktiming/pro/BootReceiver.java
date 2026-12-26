package com.stocktiming.pro;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;

/**
 * v8.3.0: 기기 재부팅 후 예약해 둔 로컬 알림(월말 리밸런싱 · 목표가 점검)을 다시 건다.
 */
public class BootReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context context, Intent intent) {
        try {
            if (intent == null || !Intent.ACTION_BOOT_COMPLETED.equals(intent.getAction())) return;
            SharedPreferences sp = context.getSharedPreferences(MainActivity.NOTIFY_PREFS, Context.MODE_PRIVATE);
            String cur = sp.getString("pending", "");
            if (cur == null || cur.length() == 0) return;
            long now = System.currentTimeMillis();
            for (String p : cur.split(",")) {
                try {
                    long at = Long.parseLong(p.trim());
                    if (at <= now) continue;
                    MainActivity.scheduleOne(context, sp.getString("t_" + p, ""), sp.getString("b_" + p, ""), at);
                } catch (Throwable ignored) {
                }
            }
        } catch (Throwable ignored) {
        }
    }
}
