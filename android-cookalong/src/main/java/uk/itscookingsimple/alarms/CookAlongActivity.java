package uk.itscookingsimple.alarms;
import android.Manifest;
import android.app.*;
import android.content.*;
import android.content.pm.PackageManager;
import android.media.AudioManager;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.webkit.*;
import android.widget.*;
import androidx.webkit.WebViewAssetLoader;
import org.json.*;
import java.io.ByteArrayInputStream;
import java.util.*;
public final class CookAlongActivity extends Activity {
 private WebView web;
 private LinearLayout setup;
 private CookingAlarmScheduler scheduler;
 private boolean foreground;
 private static final String HOST="appassets.androidplatform.net";
 private boolean ready(){return scheduler.canSchedule() && getSystemService(NotificationManager.class).areNotificationsEnabled()
    && (Build.VERSION.SDK_INT<33||checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)==PackageManager.PERMISSION_GRANTED);}
 private boolean local(Uri uri){return "https".equals(uri.getScheme())&&HOST.equals(uri.getHost())&&uri.getPort()==-1&&uri.getPath()!=null&&uri.getPath().startsWith("/assets/");}
 @Override public void onCreate(Bundle state){
  super.onCreate(state); scheduler=new CookingAlarmScheduler(this);
  setVolumeControlStream(AudioManager.STREAM_ALARM);
  LinearLayout root=new LinearLayout(this);root.setOrientation(LinearLayout.VERTICAL);
  root.setOnApplyWindowInsetsListener((v,i)->{v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());return i.consumeSystemWindowInsets();});
  setup=new LinearLayout(this);setup.setOrientation(LinearLayout.VERTICAL);
  Button exact=new Button(this);exact.setText("Allow exact cooking alarms");exact.setOnClickListener(v->{if(Build.VERSION.SDK_INT>=31&&!scheduler.canSchedule())startActivity(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,Uri.parse("package:"+getPackageName())));});setup.addView(exact);
  Button notify=new Button(this);notify.setText("Allow alarm notifications");notify.setOnClickListener(v->{if(Build.VERSION.SDK_INT>=33&&checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED)requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},1);else startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName()));});setup.addView(notify);
  root.addView(setup);web=new WebView(this);root.addView(web,new LinearLayout.LayoutParams(-1,0,1));setContentView(root);
  WebSettings settings=web.getSettings();settings.setJavaScriptEnabled(true);settings.setDomStorageEnabled(true);settings.setAllowFileAccess(false);settings.setAllowContentAccess(false);settings.setAllowFileAccessFromFileURLs(false);settings.setAllowUniversalAccessFromFileURLs(false);settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);settings.setSupportMultipleWindows(false);
  WebViewAssetLoader loader=new WebViewAssetLoader.Builder().addPathHandler("/assets/",new WebViewAssetLoader.AssetsPathHandler(this)).build();
  web.setWebViewClient(new WebViewClient(){
   @Override public WebResourceResponse shouldInterceptRequest(WebView view,WebResourceRequest request){
    if(local(request.getUrl())){WebResourceResponse result=loader.shouldInterceptRequest(request.getUrl());if(result!=null)return result;}
    return new WebResourceResponse("text/plain","UTF-8",403,"Blocked",Collections.emptyMap(),new ByteArrayInputStream(new byte[0]));
   }
   @Override public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest request){
    Uri uri=request.getUrl();if(local(uri))return false;
    if(request.isForMainFrame()&&request.hasGesture()&&("https".equals(uri.getScheme())||"mailto".equals(uri.getScheme())))try{startActivity(new Intent(Intent.ACTION_VIEW,uri));}catch(ActivityNotFoundException ignored){}
    return true;
   }
  });
  web.addJavascriptInterface(new Bridge(),"CookingNativeAlarms");
  web.loadUrl("https://"+HOST+"/assets/index.html");
 }
 private void refreshSetup(){setup.setVisibility(ready()?android.view.View.GONE:android.view.View.VISIBLE);}
 @Override public void onResume(){super.onResume();foreground=true;refreshSetup();if(web!=null)web.evaluateJavascript("window.dispatchEvent(new Event('cooking-native-resume'))",null);}
 @Override public void onPause(){foreground=false;super.onPause();}
 @Override public void onRequestPermissionsResult(int request,String[] names,int[] results){super.onRequestPermissionsResult(request,names,results);refreshSetup();}
 @Override public void onBackPressed(){if(web.canGoBack())web.goBack();else super.onBackPressed();}
 private void reconcile(){runOnUiThread(()->{if(foreground)try{startService(new Intent(this,AlarmPlaybackService.class).setAction("reconcile").setData(Uri.parse("cooking-check://timer/reconcile")));}catch(RuntimeException ignored){}});}
 public final class Bridge {
  @JavascriptInterface public boolean readyForAlarms(){return ready();}
  @JavascriptInterface public long scheduled(String id){return scheduler.deadline(id);}
  @JavascriptInterface public long acknowledged(String id){return scheduler.acknowledged(id);}
  @JavascriptInterface public boolean schedule(String id,String title,long end,String parent){
   if(!ready()||id==null||id.length()>500||title==null||title.length()>400||parent==null||parent.length()>500||end>System.currentTimeMillis()+86400000L||scheduler.ids().size()>100)return false;
   boolean result=scheduler.schedule(id,title,end,parent,AlarmPlaybackService.open(CookAlongActivity.this));reconcile();return result;
  }
  @JavascriptInterface public void cancel(String id){if(id!=null&&id.length()<=500){scheduler.cancel(id);reconcile();}}
  @JavascriptInterface public String ids(){return new JSONArray(scheduler.ids()).toString();}
 }
}
