package com.stocktiming.pro;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;

/**
 * v8.3.0: AlarmManager 로 예약된 로컬 알림을 띄운다.
 * 외부 라이브러리(WorkManager·androidx) 없이 플랫폼 Notification.Builder 만 사용한다.
 */
public class NotifyReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context context, Intent intent) {
        if (intent == null) return;
        String title = intent.getStringExtra("title");
        String body = intent.getStringExtra("body");
        showNotification(context, title, body);
    }

    @SuppressWarnings("deprecation")
    static void showNotification(Context ctx, String title, String body) {
        try {
            if (Build.VERSION.SDK_INT >= 33) {
                if (ctx.checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) return;
            }
            NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;
            MainActivity.ensureChannel(ctx);
            String t = (title == null || title.length() == 0) ? "종목 타점 대시보드 PRO" : title;
            String b = body == null ? "" : body;
            Intent open = new Intent(ctx, MainActivity.class);
            open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            PendingIntent pi = PendingIntent.getActivity(ctx, 0, open, MainActivity.pendingFlag());
            Notification.Builder nb;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                nb = new Notification.Builder(ctx, MainActivity.CHANNEL_ID);
            } else {
                nb = new Notification.Builder(ctx);
            }
            nb.setSmallIcon(R.drawable.ic_stat_chart)
                    .setContentTitle(t)
                    .setContentText(b)
                    .setStyle(new Notification.BigTextStyle().bigText(b))
                    .setAutoCancel(true)
                    .setContentIntent(pi);
            Notification n = nb.build();
            int id = (int) (Math.abs(System.currentTimeMillis() % 100000L));
            nm.notify(id, n);
        } catch (Throwable ignored) {
        }
    }
}
