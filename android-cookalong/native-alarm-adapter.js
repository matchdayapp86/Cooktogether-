// Injected into the existing app closure only in Android packaging.
const nativeAlarmBridge=window.CookingNativeAlarms;
let nativeAlarmSyncing=false;
let nativeAlarmLastWarning=0;
let nativeAlarmLastPoll=0;
function nativeAlarmReady(){try{return !!nativeAlarmBridge?.readyForAlarms();}catch{return false;}}
function nativeAlarmOwned(t){try{return nativeAlarmReady()&&nativeAlarmBridge?.scheduled(t.id)===t.deadline;}catch{return false;}}
function syncNativeAlarms(force=true){
 if(!nativeAlarmBridge||nativeAlarmSyncing)return;
 if(!force&&Date.now()-nativeAlarmLastPoll<2000)return;
 nativeAlarmLastPoll=Date.now();
 nativeAlarmSyncing=true;
 try{
  // Read acknowledgements before writing any new schedules.
  for(const t of [...beginnerTimers]){
   if(nativeAlarmBridge.acknowledged(t.id)===t.deadline&&beginnerTimers.some(x=>x.id===t.id&&x.deadline===t.deadline))dismissBeginnerTimer(t.id);
  }
  const current=new Set(beginnerTimers.map(t=>t.id));
  for(const id of JSON.parse(nativeAlarmBridge.ids()))if(!current.has(id))nativeAlarmBridge.cancel(id);
  let failed=false;
  for(const t of beginnerTimers){
   const turn=t.id.lastIndexOf('|turn-'),parent=t.simmerTimerId||(turn>0?t.id.slice(0,turn):'');
   if(t.deadline>Date.now()&&!nativeAlarmOwned(t)){
    if(!nativeAlarmReady()||!nativeAlarmBridge.schedule(t.id,((t.recipeTitle||'Cooking')+': '+t.title).slice(0,400),t.deadline,parent))failed=true;
   }
  }
  if(failed&&Date.now()-nativeAlarmLastWarning>15000){nativeAlarmLastWarning=Date.now();toast('Native alarm not scheduled. Enable both permissions or use your Clock app as backup.');}
 }catch{if(Date.now()-nativeAlarmLastWarning>15000){nativeAlarmLastWarning=Date.now();toast('Native alarm unavailable. Keep this screen open and use a backup timer.');}}
 finally{nativeAlarmSyncing=false;}
}
window.addEventListener('cooking-native-resume',()=>{syncNativeAlarms();refreshBeginnerTimerPanels();});
