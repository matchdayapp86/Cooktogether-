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
import java.io.*;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.util.*;
public final class CookAlongActivity extends Activity {
 private WebView web;
 private LinearLayout setup;
 private CookingAlarmScheduler scheduler;
 private boolean foreground;
 private static final int BACKUP_OPEN=41,BACKUP_SAVE=42,MAX_BACKUP=1024*1024;
 private byte[] pendingBackup;
 private boolean backupBusy;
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
  // WebView suppresses confirm dialogs without a WebChromeClient.
  web.setWebChromeClient(new WebChromeClient(){
   @Override public boolean onJsConfirm(WebView view,String url,String message,JsResult result){
    if(url==null||!local(Uri.parse(url))){result.cancel();return true;}
    new AlertDialog.Builder(CookAlongActivity.this).setTitle("It's Cooking Simple").setMessage(message)
      .setPositiveButton("Confirm",(d,w)->result.confirm()).setNegativeButton("Cancel",(d,w)->result.cancel())
      .setOnCancelListener(d->result.cancel()).show();
    return true;
   }
  });
  web.addJavascriptInterface(new KitchenBackupBridge(),"CookingNativeBackup");
  web.addJavascriptInterface(new Bridge(),"CookingNativeAlarms");
  web.loadUrl("https://"+HOST+"/assets/index.html");
 }
 private void refreshSetup(){setup.setVisibility(ready()?android.view.View.GONE:android.view.View.VISIBLE);}
 @Override public void onResume(){super.onResume();foreground=true;refreshSetup();if(web!=null)web.evaluateJavascript("window.dispatchEvent(new Event('cooking-native-resume'))",null);}
 @Override public void onPause(){foreground=false;super.onPause();}
 @Override public void onRequestPermissionsResult(int request,String[] names,int[] results){super.onRequestPermissionsResult(request,names,results);refreshSetup();}
 @Override public void onBackPressed(){if(web.canGoBack())web.goBack();else super.onBackPressed();}
 private void reconcile(){runOnUiThread(()->{if(foreground)try{startService(new Intent(this,AlarmPlaybackService.class).setAction("reconcile").setData(Uri.parse("cooking-check://timer/reconcile")));}catch(RuntimeException ignored){}});}
 private void backupResult(String status,String data){
  runOnUiThread(()->{
   backupBusy=false;pendingBackup=null;
   if(isDestroyed()||isFinishing()||web==null||web.getUrl()==null||!local(Uri.parse(web.getUrl())))return;
   JSONObject result=new JSONObject();
   try{result.put("status",status);if(data!=null)result.put("data",data);}
   catch(JSONException ignored){return;}
   String encoded=result.toString().replace("\u2028","\\u2028").replace("\u2029","\\u2029");
   web.evaluateJavascript("window.dispatchEvent(new CustomEvent('cooking-native-backup-result',{detail:"+encoded+"}))",null);
  });
 }
 private void pickBackup(boolean save,byte[] bytes,String name){
  runOnUiThread(()->{
   if(backupBusy||isDestroyed()||isFinishing())return;
   backupBusy=true;pendingBackup=bytes;
   try{
    Intent intent=new Intent(save?Intent.ACTION_CREATE_DOCUMENT:Intent.ACTION_OPEN_DOCUMENT);
    intent.addCategory(Intent.CATEGORY_OPENABLE);
    if(save){intent.setType("application/json");intent.putExtra(Intent.EXTRA_TITLE,name);}
    else {intent.setType("*/*");intent.putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"application/json","text/plain","application/octet-stream"});}
    startActivityForResult(intent,save?BACKUP_SAVE:BACKUP_OPEN);
   }catch(RuntimeException e){backupResult("error",null);}
  });
 }
 @Override protected void onActivityResult(int request,int result,Intent intent){
  super.onActivityResult(request,result,intent);
  if(request!=BACKUP_OPEN&&request!=BACKUP_SAVE)return;
  if(result!=RESULT_OK){backupResult("cancelled",null);return;}
  Uri uri=intent==null?null:intent.getData();
  if(uri==null||!"content".equals(uri.getScheme())){backupResult("error",null);return;}
  byte[] bytes=pendingBackup;pendingBackup=null;
  if(request==BACKUP_SAVE&&bytes==null){backupResult("error",null);return;}
  backupBusy=true;
  new Thread(()->{
   try{
    if(request==BACKUP_SAVE){
     try(OutputStream out=getContentResolver().openOutputStream(uri,"wt")){
      if(out==null)throw new IOException("No output stream");out.write(bytes);out.flush();
     }
     backupResult("saved",null);
    }else{
     ByteArrayOutputStream buffer=new ByteArrayOutputStream();
     try(InputStream in=getContentResolver().openInputStream(uri)){
      if(in==null)throw new IOException("No input stream");
      byte[] chunk=new byte[8192];int n;
      while((n=in.read(chunk))!=-1){if(n>MAX_BACKUP-buffer.size())throw new IOException("Backup too large");buffer.write(chunk,0,n);}
     }
     String json=StandardCharsets.UTF_8.newDecoder().decode(ByteBuffer.wrap(buffer.toByteArray())).toString();
     backupResult("import",json);
    }
   }catch(Exception e){backupResult("error",null);}
  },"kitchen-backup").start();
 }
 public final class KitchenBackupBridge {
  @JavascriptInterface public void save(String json,String name){
   if(json==null||json.length()>MAX_BACKUP){backupResult("error",null);return;}
   byte[] bytes=json.getBytes(StandardCharsets.UTF_8);
   if(bytes.length>MAX_BACKUP){backupResult("error",null);return;}
   String fileName=name!=null&&name.matches("its-cooking-simple-backup-[0-9]{4}-[0-9]{2}-[0-9]{2}\\.json")?name:"its-cooking-simple-backup.json";
   pickBackup(true,bytes,fileName);
  }
  @JavascriptInterface public void open(){pickBackup(false,null,null);}
 }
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
