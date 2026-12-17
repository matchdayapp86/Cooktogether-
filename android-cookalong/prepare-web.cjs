const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(__dirname,'build','web-assets');
fs.mkdirSync(out,{recursive:true});
for(const name of fs.readdirSync(root))if(/\.(js|css|html|webp)$/.test(name))fs.copyFileSync(path.join(root,name),path.join(out,name));
for(const name of ['assets','recipes'])if(fs.existsSync(path.join(root,name)))fs.cpSync(path.join(root,name),path.join(out,name),{recursive:true});
let s=fs.readFileSync(path.join(out,'app.js'),'utf8');
function patch(a,b){if(s.split(a).length!==2)throw Error('Expected unique anchor: '+a);s=s.replace(a,()=>b);}
patch('let beginnerAudio=null;',fs.readFileSync(path.join(__dirname,'native-alarm-adapter.js'),'utf8')+'\nlet beginnerAudio=null;');
patch("function saveBeginnerTimers(){try{localStorage.setItem(BEGINNER_TIMER_KEY,JSON.stringify(beginnerTimers));}catch{toast('Timers are running but could not be saved. Keep this page open.');}}","function saveBeginnerTimers(){syncNativeAlarms();try{localStorage.setItem(BEGINNER_TIMER_KEY,JSON.stringify(beginnerTimers));}catch{toast('Timers are running but could not be saved. Keep this page open.');}}");
patch('function tickBeginnerTimers(){','function tickBeginnerTimers(){\n syncNativeAlarms(false);');
patch("if(newlyDue.length&&document.visibilityState==='hidden')notifyDueBeginnerTimers(newlyDue);","if(newlyDue.length&&document.visibilityState==='hidden')notifyDueBeginnerTimers(newlyDue.filter(t=>!nativeAlarmOwned(t)));");
patch('const overdue=beginnerTimers.filter(t=>t.deadline<=now);','const overdue=beginnerTimers.filter(t=>t.deadline<=now&&!nativeAlarmOwned(t));');
patch('const notifyControls=beginnerNotificationCapable()','const notifyControls=nativeAlarmBridge? (nativeAlarmReady()?\'<small>Android alarm permissions enabled. Check alarm volume.</small>\':\'<small>Enable exact alarms and notifications above. Use a backup timer.</small>\') : beginnerNotificationCapable()');
patch("Check your media volume. The alarm repeats until stopped while the browser allows it. If you switch apps, close this page or lock your phone, alerts can be late or missed. Set a backup in your Clock app.","${nativeAlarmBridge?'Native timers use Android alarm volume; the slider and test sound below apply to browser backup only. Test background delivery before relying on it.':'Check your media volume. The alarm repeats until stopped while the browser allows it. If you switch apps, close this page or lock your phone, alerts can be late or missed. Set a backup in your Clock app.'}");
new Function(s);fs.writeFileSync(path.join(out,'app.js'),s);
let html=fs.readFileSync(path.join(out,'index.html'),'utf8');
html=html.replace('<head>','<head><meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data: blob:; frame-src \'none\'; object-src \'none\'; connect-src \'self\'; base-uri \'self\'">');
fs.writeFileSync(path.join(out,'index.html'),html);
console.log('Prepared Android-only app assets and verified JavaScript syntax');
