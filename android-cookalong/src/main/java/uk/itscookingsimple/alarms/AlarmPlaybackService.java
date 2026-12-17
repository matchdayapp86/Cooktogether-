package uk.itscookingsimple.alarms;
import android.app.*;
import android.content.*;
import android.media.*;
import android.os.*;
import android.util.Log;
import java.util.LinkedHashMap;
import java.util.Map;

public final class AlarmPlaybackService extends Service {
    static final String STOP = "uk.itscookingsimple.alarms.STOP";
    private static final String CHANNEL = "cooking_playback_test_v1";
    private static final String FALLBACK = "cooking_alarm_fallback_v1";
    private final Map<String,Intent> due = new LinkedHashMap<>();
    private final Handler handler = new Handler(Looper.getMainLooper());
    private MediaPlayer player;
    private final Runnable safetyStop = () -> { due.clear(); stopSelf(); };
    static PendingIntent open(Context context) {
        return PendingIntent.getActivity(context,0,new Intent(context,CookAlongActivity.class),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
    }
    static void showFallback(Context c,Intent intent) {
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        NotificationChannel channel = new NotificationChannel(FALLBACK,"Backup alarm notifications",NotificationManager.IMPORTANCE_HIGH);
        channel.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM),
            new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
        nm.createNotificationChannel(channel);
        Notification n = new Notification.Builder(c,FALLBACK).setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle("Cooking timer due — playback unavailable")
            .setContentText(intent.getStringExtra("title")).setContentIntent(open(c)).setAutoCancel(true).build();
        nm.notify(intent.getData().getLastPathSegment(),2,n);
    }
    private Notification notice() {
        Notification.Builder b = new Notification.Builder(this,CHANNEL).setSmallIcon(android.R.drawable.ic_lock_idle_alarm)
            .setContentTitle(due.size()+" cooking timer(s) due")
            .setContentText(String.join(", ",due.values().stream().map(i->i.getStringExtra("title")).collect(java.util.stream.Collectors.toList()))).setContentIntent(open(this)).setOngoing(true)
            .setCategory(Notification.CATEGORY_ALARM).setOnlyAlertOnce(true);
        for (String id : due.keySet()) {
            Intent stop = new Intent(this,AlarmPlaybackService.class).setAction(STOP)
                .setData(new android.net.Uri.Builder().scheme("cooking-stop").authority("timer").appendPath(id).appendPath(due.get(id).getStringExtra("token")).build());
            PendingIntent action = PendingIntent.getService(this,0,stop,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
            b.addAction(new Notification.Action.Builder(null,"Stop "+due.get(id).getStringExtra("title"),action).build());
        }
        return b.build();
    }
    @Override public void onCreate() {
        super.onCreate();
        NotificationChannel channel = new NotificationChannel(CHANNEL,"Active cooking alarms",NotificationManager.IMPORTANCE_HIGH);
        channel.setSound(null,null);
        getSystemService(NotificationManager.class).createNotificationChannel(channel);
    }
    @Override public int onStartCommand(Intent intent,int flags,int startId) {
        if (intent == null || intent.getData() == null) { if(due.isEmpty()) stopSelf(); return START_NOT_STICKY; }
        String id=intent.getData().getLastPathSegment();
        if (STOP.equals(intent.getAction())) {
            java.util.List<String> parts=intent.getData().getPathSegments();
            if(parts.size()==2){
                id=parts.get(0);
                Intent current=due.get(id);
                if(current!=null && parts.get(1).equals(current.getStringExtra("token")) && CookingAlarmScheduler.isCurrent(this,current)){
                    new CookingAlarmScheduler(this).acknowledge(id);
                    due.remove(id);
                    getSystemService(NotificationManager.class).cancel(id,2);
                }
            }
        } else if (CookingAlarmScheduler.isCurrent(this,intent)) {
            due.put(id,new Intent(intent));
        }
        due.entrySet().removeIf(e -> !CookingAlarmScheduler.isCurrent(this,e.getValue()));
        if (due.isEmpty()) { stopSelf(); return START_NOT_STICKY; }
        startForeground(101,notice());
        if (player == null) {
            try {
                MediaPlayer p = new MediaPlayer();
                player=p;
                p.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
                p.setWakeMode(this,PowerManager.PARTIAL_WAKE_LOCK);
                android.net.Uri uri=RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
                if(uri==null) throw new IllegalStateException("No default alarm tone");
                p.setDataSource(this,uri);
                p.setLooping(true);
                p.prepare();
                p.start();
                handler.removeCallbacks(safetyStop);
                handler.postDelayed(safetyStop,5*60*1000);
            } catch (Exception error) {
                Log.e("CookingAlarmTest","Playback failed",error);
                if(player!=null) { player.release(); player=null; }
                for(Intent i:due.values()) showFallback(this,i);
                stopSelf();
            }
        }
        return START_NOT_STICKY;
    }
    @Override public void onDestroy() {
        handler.removeCallbacksAndMessages(null);
        if(player!=null) { player.release(); player=null; }
        stopForeground(STOP_FOREGROUND_REMOVE);
        super.onDestroy();
    }
    @Override public IBinder onBind(Intent intent){ return null; }
}
