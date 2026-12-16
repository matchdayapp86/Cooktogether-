// Render the real recipe functions with DOM stubs; this does not replace browser layout testing.
const fs=require('fs'),vm=require('vm');
const noop=()=>{};const element={innerHTML:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop};
const s={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,getElementById:()=>element,body:element,createElement:()=>element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop, navigator:{},location:{},URL,Date};s.window.window=s.window;vm.createContext(s);
for(const n of ['assets/techniques/catalog.js','assets/techniques/catalog-extra.js','illustration-ui.js','illustration-action-matching.js','illustration-task-matching.js'])vm.runInContext(fs.readFileSync(n,'utf8'),s);
s.CookIllustrations=s.window.CookIllustrations;
for(const file of ['recipe-catalogue.js','recipe-page-data.js','app.js']) {
 vm.runInContext(fs.readFileSync(file,'utf8').replace('const initial=location.hash.slice(1);', `window.testApi={recipes:RECIPES,tasks:guideTasks,render:renderBeginnerTask,setPortions:n=>guideServings=n,options:reminderOptions,guideOptions:guideTimerOptions,stepTools,start:startBeginnerTimer,timers:()=>beginnerTimers,dismiss:dismissBeginnerTimer,extend:extendBeginnerTimer,tick:tickBeginnerTimers}; return; const initial=location.hash.slice(1);`),s);
}

const assert=require('node:assert/strict'),api=s.window.testApi;
const recipe=api.recipes.find(r=>r.id==='chicken-roast');
// Regression: the red onion belongs in the ingredient strip of its specific cutting task.
assert(recipe.beginnerTasks[7].uses.includes('red-onion'),'onion-wedging task must reference red onion');
assert(api.render(recipe,7).includes('<strong>Red onion</strong>'),'onion missing in visible per-task ingredient list');
assert(api.render(recipe,3).includes('<strong>Potatoes · chopped</strong>'),'roasting vegetables should show potatoes, not glaze ingredients');
assert(recipe.beginnerTasks[6].instructions.includes('honey-mustard glaze remaining in the ORIGINAL mixing bowl'),'ambiguous chicken coating instructions');
assert(recipe.beginnerTasks[5].instructions.includes('separate clean bowl'),'reserved finishing glaze not explained');
assert(recipe.beginnerTasks[9].instructions.includes('last 5 minutes'),'finishing stage missing or vague');
assert(fs.readFileSync('app.js','utf8').includes('id="beginner-alarm-volume"'),'alarm volume slider missing');
assert(fs.readFileSync('app.js','utf8').includes('beginner-enable-notifications'),'opt-in notification control missing');

for(const index of [3,8]){
 const task=api.tasks(recipe)[index];
 const before=Date.now();api.start(recipe,task,index,1200);
 let timers=api.timers().filter(t=>t.id.startsWith(recipe.id+'|'+index+'|'));
 assert.equal(timers.length,2);
 let turn=timers.find(t=>t.id.endsWith('|turn-0')),cook=timers.find(t=>!t.id.endsWith('|turn-0'));
 assert.equal(turn.title,'Turn the vegetables');
 assert.equal(cook.deadline-turn.deadline,600000);
 assert(turn.deadline>=before+600000&&turn.deadline<=Date.now()+600000);
 assert(cook.title.includes('Check the traybake'));
 assert(api.render(recipe,index).includes('at 10 minutes'));
 // Repeated starts replace both timers instead of accumulating duplicates.
 api.start(recipe,task,index,1200);
 timers=api.timers().filter(t=>t.id.startsWith(recipe.id+'|'+index+'|'));
 assert.equal(timers.length,2);
 turn=timers.find(t=>t.id.endsWith('|turn-0'));cook=timers.find(t=>!t.id.endsWith('|turn-0'));
 const end=cook.deadline;
 turn.deadline=Date.now()-100;api.tick();
 assert.equal(turn.alertedAt,turn.deadline);assert.equal(cook.alertedAt,undefined);
 api.dismiss(turn.id);assert(api.timers().some(t=>t.id===cook.id));assert.equal(cook.deadline,end);
 api.extend(cook.id,2);assert.equal(api.timers().find(t=>t.id===cook.id).deadline,end+120000);
 api.dismiss(cook.id);
}
// Ordinary timers retain their original single-timer behaviour and title.
const other=api.recipes.find(r=>r.id==='chicken-fajitas'),task=api.tasks(other)[5];
api.start(other,task,5,300);assert.equal(api.timers().length,1);assert.equal(api.timers()[0].title,task.title);
console.log('Both traybake stages: paired deadlines, labels, restart, midpoint expiry, independent dismissal and extension passed; ordinary timer unchanged.');

// Stir reminders share one slot and repeat on the original countdown.
const chilli=api.recipes.find(r=>r.id==='beef-chilli'), simmerIndex=6;
const simmer=api.tasks(chilli)[simmerIndex], option=api.options(simmer.instructions)[0];
const realNow=Date.now;
let now=realNow();
Date.now=()=>now;
try {
 api.dismiss(api.timers()[0].id);
 assert.match(api.render(chilli,simmerIndex), /small bubbles break the surface/);
 assert.match(api.render(chilli,simmerIndex), /stir every 3 min/);
 api.start(chilli,simmer,simmerIndex,1200,option);
 api.start(chilli,simmer,simmerIndex,1200,option);
 assert.equal(api.timers().length,2);
 const main=api.timers().find(t=>!t.simmerTimerId);
 const stir=()=>api.timers().find(t=>t.simmerTimerId===main.id);
 const started=now;
 assert.equal(stir().deadline,started+180000);
 now+=180000;api.tick();
 assert.equal(stir().alertedAt,now);
 assert.equal(main.alertedAt,undefined);
 api.dismiss(stir().id);
 assert.equal(main.deadline,started+1200000);
 assert.equal(stir().deadline,started+360000);
 now=started+1100000;api.tick();
 api.dismiss(stir().id);
 assert.equal(stir(),undefined,'missed reminders must not play in a backlog');
 api.extend(main.id,2);
 assert.equal(stir().deadline,started+1260000);
 const extended=api.timers().find(t=>t.id===main.id);now=extended.deadline;api.tick();
 assert.equal(stir(),undefined,'stir alerts stop when the simmer timer ends');
 assert.equal(extended.alertedAt,now);
 api.start(chilli,simmer,simmerIndex,1200,option);
 const restarted=api.timers().find(t=>!t.simmerTimerId);
 api.dismiss(restarted.id);
 assert.equal(api.timers().length,0,'stopping the main timer stops its stir reminder');
 const paella=api.recipes.find(r=>r.id==='prawn-pea-paella');
 assert.match(api.render(paella,4), /small bubbles break the surface/);
 assert.doesNotMatch(api.render(paella,4), /stir every 3 min/);
} finally {
 Date.now=realNow;
}
console.log('Simmer cues, three-minute reminders, acknowledgement, extension, expiry and cancellation passed.');

// Three consecutive actions in one task must each have their own labelled timer.
const tikka=api.recipes.find(r=>r.id==='chicken-tikka-masala-rice');
const tikkaIndex=1,tikkaTask=api.tasks(tikka)[tikkaIndex];
const tikkaTimers=Array.from(api.guideOptions(tikka,tikkaTask,tikkaTask.instructions));
assert.deepEqual(tikkaTimers.map(o=>o.seconds),[600,300,60]);
assert.deepEqual(tikkaTimers.map(o=>o.actionIndex),[0,1,2]);
assert.deepEqual(tikkaTimers.map(o=>o.timerName),[
 '10 minutes · Soften the onion',
 '5 minutes · Add the pepper and cook',
 '1 minute · Stir in the tikka paste and tomato purée and cook'
]);
for(const o of tikkaTimers)api.start(tikka,tikkaTask,tikkaIndex,o.seconds,o);
assert.deepEqual(Array.from(api.timers(),t=>t.title),tikkaTimers.map(o=>o.timerName));
const markup=api.render(tikka,tikkaIndex);
assert.equal((markup.match(/data-action="beginner-start-timer"/g)||[]).length,3);
assert(!markup.includes('<li>Heatproof spoon or spatula</li>'));
assert.deepEqual(Array.from(api.stepTools(['Heatproof spoon','Heatproof spoon or spatula'],false)),['Heatproof spoon']);
console.log('Tikka masala: separate action timers, distinct countdown labels and deduplicated heatproof spoon passed.');
