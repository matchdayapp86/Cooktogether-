package uk.itscookingsimple.alarms;
import android.Manifest;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.ViewGroup;
import android.widget.*;
import java.util.Locale;

public final class TestActivity extends Activity {
    private final String[] ids={"Potatoes","Chicken","Stir"};
    private final TextView[] statuses=new TextView[3];
    private final Handler handler=new Handler(Looper.getMainLooper());
    private CookingAlarmScheduler scheduler;
    private TextView permissions;
    private final Runnable refresh=new Runnable(){ public void run(){ update(); handler.postDelayed(this,500); } };
    @Override public void onCreate(Bundle state){
        super.onCreate(state);
        scheduler=new CookingAlarmScheduler(this);
        ScrollView scroll=new ScrollView(this);
        LinearLayout content=new LinearLayout(this); content.setOrientation(LinearLayout.VERTICAL);
        int pad=(int)(16*getResources().getDisplayMetrics().density); content.setPadding(pad,pad,pad,pad);
        scroll.addView(content); setContentView(scroll);
        TextView title=new TextView(this); title.setText("It’s Cooking Simple — alarm test"); title.setTextSize(24); content.addView(title);
        TextView help=new TextView(this); help.setText("Separate test app. No recipes or personal data. Enable both permissions and turn up Android alarm volume. Start timers, switch apps or lock the phone. Playback stops after five minutes as a test safeguard."); content.addView(help);
        permissions=new TextView(this);content.addView(permissions);
        button(content,"Allow exact alarms",()->{ if(Build.VERSION.SDK_INT>=31 && !scheduler.canSchedule())
            startActivity(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,Uri.parse("package:"+getPackageName()))); });
        button(content,"Allow notifications",()->{ if(Build.VERSION.SDK_INT>=33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED)
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},1);
            else startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName())); });
        button(content,"Start 1-, 2- and 3-minute timers",()->{for(int i=0;i<3;i++) schedule(ids[i],System.currentTimeMillis()+(i+1)*60000L);update();});
        button(content,"Start all three together (1 minute)",()->{long end=System.currentTimeMillis()+60000;for(String id:ids)schedule(id,end);update();});
        for(int i=0;i<3;i++){
            final String id=ids[i]; TextView status=new TextView(this);statuses[i]=status;content.addView(status);
            LinearLayout row=new LinearLayout(this); row.setOrientation(LinearLayout.HORIZONTAL);content.addView(row);
            button(row,"Start 1 min",()->{schedule(id,System.currentTimeMillis()+60000);update();});
            button(row,"+1 min",()->{if(scheduler.deadline(id)>0){schedule(id,Math.max(System.currentTimeMillis(),scheduler.deadline(id))+60000);update();}});
            button(row,"Stop",()->{stop(id);update();});
        }
        button(content,"Stop all",()->{for(String id:ids) stop(id);update();});
    }
    private void button(LinearLayout parent,String title,Runnable action){
        Button b=new Button(this);b.setText(title);b.setAllCaps(false);b.setOnClickListener(v->action.run());
        if(parent.getOrientation()==LinearLayout.HORIZONTAL)parent.addView(b,new LinearLayout.LayoutParams(0,ViewGroup.LayoutParams.WRAP_CONTENT,1));
        else parent.addView(b);
    }
    private boolean ready(){
        return scheduler.canSchedule() && getSystemService(NotificationManager.class).areNotificationsEnabled()
            && (Build.VERSION.SDK_INT<33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)==PackageManager.PERMISSION_GRANTED);
    }
    private void schedule(String id,long end){
        if(!ready()){Toast.makeText(this,"Enable exact alarms and notifications first.",Toast.LENGTH_LONG).show();return;}
        // First invalidate an old delivery; the playback service filters obsolete tokens on its next command.
        if(!scheduler.schedule(id,id,end,AlarmPlaybackService.open(this)))Toast.makeText(this,"Scheduling failed: "+id,Toast.LENGTH_LONG).show();
        Intent reconcile=new Intent(this,AlarmPlaybackService.class).setAction("reconcile").setData(new Uri.Builder().scheme("cooking-check").authority("timer").appendPath(id).build());
        startService(reconcile);
    }
    private void stop(String id){
        scheduler.cancel(id);
        startService(new Intent(this,AlarmPlaybackService.class).setAction(AlarmPlaybackService.STOP)
            .setData(new Uri.Builder().scheme("cooking-stop").authority("timer").appendPath(id).build()));
    }
    private void update(){
        permissions.setText("Exact alarms: "+(scheduler.canSchedule()?"allowed":"not allowed")+" | Notifications: "+(getSystemService(NotificationManager.class).areNotificationsEnabled()?"allowed":"not allowed"));
        for(int i=0;i<3;i++){
            long end=scheduler.deadline(ids[i]),delivered=scheduler.delivered(ids[i]),seconds=Math.max(0,(end-System.currentTimeMillis()+999)/1000);
            String text=end==0?"not running":delivered>0?String.format(Locale.UK,"delivered (%+d ms)",delivered-end):seconds==0?"due; delivery not recorded":String.format(Locale.UK,"%d:%02d",seconds/60,seconds%60);
            statuses[i].setText(ids[i]+": "+text);
        }
    }
    @Override protected void onResume(){super.onResume();handler.post(refresh);}
    @Override protected void onPause(){handler.removeCallbacks(refresh);super.onPause();}
}
