const assert=require('node:assert/strict'),fs=require('node:fs');
const source=fs.readFileSync(__dirname+'/native-backup-adapter.js','utf8');
const run=new Function('hasBridge',`
 const messages=[],calls=[],events={};let approved=true,saveOk=true,restored=null,navigated=0;
 const state={version:1,plan:{},pantry:['rice']},localDateKey=()=> '2026-12-17';
 const window={addEventListener:(name,fn)=>events[name]=fn};
 if(hasBridge)window.CookingNativeBackup={save:(text,name)=>calls.push(['save',JSON.parse(text),name]),open:()=>calls.push(['open'])};
 const toast=message=>messages.push(message);
 const validateImport=data=>{if(data.version!==1||!Array.isArray(data.pantry))throw Error('invalid');return data;};
 const confirm=()=>approved,replaceSavedKitchen=next=>{if(!saveOk)return false;restored=next;return true;},navigate=()=>navigated++;
 ${source}
 const send=(status,data)=>events['cooking-native-backup-result']({detail:{status,data}});
 return {messages,calls,send,exportNativeKitchenBackup,importNativeKitchenBackup,setApproval:v=>approved=v,setSave:v=>saveOk=v,restored:()=>restored,navigated:()=>navigated};
`);
const t=run(true);
assert(t.exportNativeKitchenBackup());assert.deepEqual(t.calls[0],['save',{version:1,plan:{},pantry:['rice']},'its-cooking-simple-backup-2026-12-17.json']);
assert.equal(t.messages.length,0);t.send('saved');assert.match(t.messages.at(-1),/Backup saved/);
assert(t.importNativeKitchenBackup());assert.deepEqual(t.calls.at(-1),['open']);
t.send('cancelled');assert.equal(t.restored(),null);
t.send('error');assert.equal(t.restored(),null);
t.send('import','{"version":2}');assert.equal(t.restored(),null);
t.setApproval(false);t.send('import','{"version":1,"pantry":["eggs"]}');assert.equal(t.restored(),null);
t.setApproval(true);t.setSave(false);t.send('import','{"version":1,"pantry":["eggs"]}');assert.equal(t.restored(),null);assert.equal(t.navigated(),0);
t.setSave(true);t.send('import','{"version":1,"pantry":["eggs"]}');assert.deepEqual(t.restored(),{version:1,pantry:['eggs']});assert.equal(t.navigated(),1);
const web=run(false);assert.equal(web.exportNativeKitchenBackup(),false);assert.equal(web.importNativeKitchenBackup(),false);
console.log('PASS: native export, file-picker open, cancellation, failure, malformed backup, confirmation, failed write rollback, restore, web fallback');