// Reproduce a delayed service worker registration without claiming real phone notification delivery.
const fs=require('fs'),assert=require('node:assert/strict');
async function check(source){
  const start=source.indexOf('function notifyDueBeginnerTimers(');
  const end=source.indexOf('function closeBeginnerNotification(',start);
  if(start<0||end<0)throw Error('Notification function missing');
  const create=new Function('navigator','window','Date','beginnerNotificationCapable',source.slice(start,end)+'\nlet beginnerTimers=[];return {notifyDueBeginnerTimers,setTimers:ts=>beginnerTimers=ts};');
  async function scenario(change){
    let release,now=1000;const shown=[];
    const registration={showNotification:(_title,options)=>{shown.push(options.tag);return Promise.resolve();}};
    const nav={serviceWorker:{register:()=>new Promise(resolve=>{release=()=>resolve(registration);})}};
    const api=create(nav,{Notification:{permission:'granted'}},{now:()=>now},()=>true);
    const timer={id:'meal|1|60',title:'Check meal',recipeId:'meal',deadline:1000};
    const child={id:timer.id+'|turn-0',title:'Turn',recipeId:'meal',deadline:1000};
    const parent={...timer,deadline:2000};
    api.setTimers([timer]);let due=[timer];
    if(change==='turn' || change==='valid-turn'){api.setTimers([parent,child]);due=[child];}
    api.notifyDueBeginnerTimers(due);
    if(change==='stop')api.setTimers([]);
    if(change==='extend')api.setTimers([{...timer,deadline:2000}]);
    if(change==='restart')api.setTimers([{...timer}]);
    if(change==='turn')now=2000;
    release();await Promise.resolve();await Promise.resolve();
    return shown;
  }
  const outcomes={};
  for(const name of ['valid','stop','extend','restart','turn','valid-turn'])outcomes[name]=(await scenario(name)).length;
  return outcomes;
}
check(fs.readFileSync('app.js','utf8')).then(result=>{assert.deepEqual(result,{"valid":1,"stop":0,"extend":0,"restart":0,"turn":0,"valid-turn":1});console.log('PASS: delayed notification registration; stopped, extended, restarted and stale turn timers do not send outdated alerts.');}).catch(error=>{console.error(error);process.exitCode=1;});
