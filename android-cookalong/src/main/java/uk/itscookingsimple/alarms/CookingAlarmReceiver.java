package uk.itscookingsimple.alarms;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.util.Log;

public final class CookingAlarmReceiver extends BroadcastReceiver {
    @Override public void onReceive(Context context, Intent intent) {
        if (!CookingAlarmScheduler.isCurrent(context, intent)) return;
        CookingAlarmScheduler.markDelivered(context,intent.getData().getLastPathSegment());
        Intent playback = new Intent(intent).setClass(context, AlarmPlaybackService.class);
        try { context.startForegroundService(playback); }
        catch (RuntimeException error) {
            Log.e("CookingAlarmTest","Could not start alarm playback",error);
            AlarmPlaybackService.showFallback(context,intent);
        }
    }
}
