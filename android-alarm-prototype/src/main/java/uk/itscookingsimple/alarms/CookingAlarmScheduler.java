package uk.itscookingsimple.alarms;
import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import java.util.UUID;

public final class CookingAlarmScheduler {
    private static final String ACTION = "uk.itscookingsimple.alarms.DUE";
    private static final String PREFS = "native_cooking_alarms";
    private final Context context;
    private final AlarmManager manager;
    private final SharedPreferences state;
    public CookingAlarmScheduler(Context context) {
        this.context = context.getApplicationContext();
        manager = this.context.getSystemService(AlarmManager.class);
        state = this.context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }
    public boolean canSchedule() {
        return manager != null && (Build.VERSION.SDK_INT < 31 || manager.canScheduleExactAlarms());
    }
    public long deadline(String id) { return state.getLong("deadline:"+id,0); }
    public long delivered(String id) { return state.getLong("delivered:"+id,0); }
    private Intent intent(String id) {
        return new Intent(context, CookingAlarmReceiver.class).setAction(ACTION)
            .setData(new Uri.Builder().scheme("cooking-alarm").authority("timer").appendPath(id).build());
    }
    private PendingIntent operation(int flags, Intent intent) {
        return PendingIntent.getBroadcast(context, 0, intent, flags | PendingIntent.FLAG_IMMUTABLE);
    }
    public synchronized boolean schedule(String id, String title, long deadlineMillis, PendingIntent showTimer) {
        if (id == null || id.isEmpty() || title == null || deadlineMillis <= System.currentTimeMillis()
                || showTimer == null || !canSchedule()) return false;
        String token = UUID.randomUUID().toString();
        Intent delivery = intent(id).putExtra("token", token).putExtra("title", title)
            .putExtra("deadline", deadlineMillis);
        PendingIntent pending = operation(PendingIntent.FLAG_UPDATE_CURRENT, delivery);
        if (!state.edit().putString(id, token).putLong("deadline:"+id,deadlineMillis).remove("delivered:"+id).commit()) {
            manager.cancel(pending); pending.cancel(); return false;
        }
        try {
            manager.setAlarmClock(new AlarmManager.AlarmClockInfo(deadlineMillis, showTimer), pending);
            return true;
        } catch (RuntimeException error) {
            cancel(id);
            return false;
        }
    }
    public synchronized void cancel(String id) {
        state.edit().remove(id).remove("deadline:"+id).remove("delivered:"+id).commit();
        PendingIntent pending = operation(PendingIntent.FLAG_NO_CREATE, intent(id));
        if (pending != null) { manager.cancel(pending); pending.cancel(); }
    }
    static boolean isCurrent(Context context, Intent intent) {
        if (!ACTION.equals(intent.getAction()) || intent.getData() == null) return false;
        String id = intent.getData().getLastPathSegment();
        String token = intent.getStringExtra("token");
        return id != null && token != null && token.equals(context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(id, null));
    }
    static void markDelivered(Context context, String id) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putLong("delivered:"+id,System.currentTimeMillis()).commit();
    }
}
