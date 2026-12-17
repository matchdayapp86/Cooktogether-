package uk.itscookingsimple.alarms;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.os.Build;

/** Prototype delivery: one independently tagged audible notification per due reminder.
 * Sustained playback and explicit acknowledgement are subsequent integration work. */
public final class CookingAlarmReceiver extends BroadcastReceiver {
    private static final String CHANNEL = "cooking_alarm_prototype_v1";
    @Override public void onReceive(Context context, Intent intent) {
        if (!CookingAlarmScheduler.isCurrent(context, intent)) return;
        if (Build.VERSION.SDK_INT >= 33 && context.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        if (manager == null || !manager.areNotificationsEnabled()) return;
        Notification.Builder builder;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel channel = new NotificationChannel(CHANNEL, "Cooking alarms (prototype)", NotificationManager.IMPORTANCE_HIGH);
            channel.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM),
                new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
            channel.enableVibration(true);
            manager.createNotificationChannel(channel);
            builder = new Notification.Builder(context, CHANNEL);
        } else {
            builder = new Notification.Builder(context).setPriority(Notification.PRIORITY_HIGH)
                .setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM),
                    new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
        }
        String id = intent.getData().getLastPathSegment();
        builder.setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle("It’s Cooking Simple — time to check")
            .setContentText(intent.getStringExtra("title"))
            .setCategory(Notification.CATEGORY_ALARM)
            .setAutoCancel(true);
        manager.notify(id, 1, builder.build());
    }
}
