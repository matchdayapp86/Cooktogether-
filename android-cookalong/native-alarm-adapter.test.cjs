const fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/native-alarm-adapter.js','utf8');
const run=new Function(`
let now=100000,ready=true,fail=false,beginnerTimers=[],calls=[],warnings=[],scheduled=new Map(),acks=new Map();
const Date={now:()=>now};
const window={addEventListener(){},CookingNativeAlarms:{
 readyForAlarms:()=>ready,scheduled:id=>scheduled.get(id)||0,acknowledged:id=>acks.get(id)||0,ids:()=>JSON.stringify([...scheduled.keys()]),
 schedule:(id,title,end,parent)=>{calls.push([id,end,parent]);if(fail)return false;scheduled.set(id,end);return true;},
 cancel:id=>{scheduled.delete(id);}
}};
const toast=x=>warnings.push(x),refreshBeginnerTimerPanels=()=>{};
const dismissBeginnerTimer=id=>{beginnerTimers=beginnerTimers.filter(x=>x.id!==id);syncNativeAlarms();};
${source}
const results=[];
const check=(name,value)=>{if(!value)throw Error(name);results.push(name);};
const a={id:'potato|0|60',deadline:160000,title:'Potatoes'},b={id:'chicken|1|60',deadline:160000,title:'Chicken'};
beginnerTimers=[a,b];syncNativeAlarms();
check('simultaneous independent deadlines',scheduled.size===2&&calls.length===2);
syncNativeAlarms();check('no duplicate scheduling',calls.length===2);
beginnerTimers=[{...a,deadline:220000},b];syncNativeAlarms();
check('extend only selected timer',scheduled.get(a.id)===220000&&scheduled.get(b.id)===160000&&calls.length===3);
acks.set(a.id,160000);syncNativeAlarms();
check('old acknowledgement cannot stop extended timer',beginnerTimers.length===2);
acks.set(b.id,160000);scheduled.delete(b.id);syncNativeAlarms();
check('notification acknowledgement updates app without reschedule',beginnerTimers.length===1&&scheduled.size===1&&calls.length===3);
const turn={id:a.id+'|turn-0',deadline:130000,title:'Turn'},stir={id:a.id+'|stir',deadline:140000,title:'Stir',simmerTimerId:a.id};
beginnerTimers.push(turn,stir);syncNativeAlarms();
check('turn and stir linked to exact parent',calls.at(-1)[2]===a.id&&calls.at(-2)[2]===a.id);
beginnerTimers=[];syncNativeAlarms();check('removed timers cancelled',scheduled.size===0);
const c={id:'rice|0|60',deadline:160000,title:'Rice'};
beginnerTimers=[c];fail=true;syncNativeAlarms();check('failed schedule stays browser owned',!nativeAlarmOwned(c)&&warnings.length===1);
fail=false;syncNativeAlarms();check('native ownership after successful schedule',nativeAlarmOwned(c));
ready=false;syncNativeAlarms();check('permission loss restores browser fallback',!nativeAlarmOwned(c));
return results;
`);
const results=run();assert.equal(results.length,10);console.log('PASS: '+results.join('; '));
