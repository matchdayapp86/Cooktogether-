const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{},URL,Date};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={recipes:RECIPES,resolve:recipeById,tasks:guideTasks,handoff:nextTaskTiming,prep:prepDisplay,render:renderBeginnerTask,shop:shopIngredients,reminders:reminderOptions,guideTimerOptions,actions:taskTurnReminders,start:startBeginnerTimer,timers:()=>beginnerTimers,dismiss:dismissBeginnerTimer,getState:()=>state,reload:()=>{state=load();return state},save,toBuyIngredients,shoppingTotal,renderPlanner,renderShopping,renderPantry,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n};return;const initial=location.hash.slice(1);`);
 vm.runInContext(code,sandbox);sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}
const a=sandbox.window.testApi,b=sandbox.window.CookBreakfast;
const added=a.recipes.filter(r=>r.id.startsWith('family-'));
assert(added.length>=30);
const titles=new Set();
for(const r of a.recipes){const key=r.title.trim().toLowerCase();assert(!titles.has(key),'Duplicate recipe title '+r.title);titles.add(key);}
const categoryCounts={};
let tasks=0,timers=0,packetTimers=0;
for(const r of added){
  categoryCounts[r.category]=(categoryCounts[r.category]||0)+1;
  assert.equal(r.servings,4);
  assert.equal(r.reviewStatus,'Kitchen test pending');
  const ids=r.ingredients.map(i=>i[0]),used=new Set();
  assert.equal(ids.length,new Set(ids).size,r.id+' duplicate ingredient');
  for(const i of r.ingredients){assert(i[2]>0&&i[3]&&i[4],r.id+' invalid ingredient '+i[0]);assert(r.prep[i[0]],r.id+' missing prep '+i[0]);}
  for(const portions of [2,4]){
    a.setPortions(portions);
    const prep=a.prep(r,portions,[]);
    assert(prep.includes('prep-equipment-title'),r.id+' prep equipment');
    assert(!prep.includes('undefined'),r.id+' prep undefined');
    const shopping=a.shop([{id:r.id,servings:portions}]);
    assert(shopping.length&&shopping.every(i=>i.qty>0&&i.name&&i.unit),r.id+' shopping quantities');
    assert.equal(shopping.length,new Set(shopping.map(i=>i.key)).size,r.id+' duplicate shopping row');
    for(const [n,t] of r.beginnerTasks.entries()){
      assert(t.title&&t.instructions&&t.check&&t.tools.length,r.id+' incomplete step '+n);
      assert.equal(t.uses.length,new Set(t.uses).size,r.id+' duplicate step use '+n);
      for(const key of t.uses){assert(ids.includes(key),r.id+' unknown step ingredient '+key);used.add(key);}
      assert(a.handoff(r,n).length>0,r.id+' missing move-on cue '+n);
      const html=a.render(r,n);
      assert(html.includes('Do this')&&!html.includes('undefined'),r.id+' invalid rendered step '+n);
      assert(html.includes('beginner-step-needs'),r.id+' no step ingredients/equipment '+n);
      const options=a.guideTimerOptions(r,t,t.instructions);
      const shown=Array.from(html.matchAll(/data-action="beginner-start-timer" data-seconds="(\d+)"/g),m=>Number(m[1]));
      assert.deepEqual(shown,Array.from(options,o=>o.seconds),r.id+' mismatched timer controls '+n);
      if(portions===4){tasks++;timers+=options.length;packetTimers+=(html.match(/data-action="beginner-packet-timer"/g)||[]).length;}
    }
  }
  for(const key of ids)assert(used.has(key),r.id+' omitted ingredient '+key);
}
console.log(JSON.stringify({added:added.length,total:a.recipes.length,categoryCounts,tasks,timers,packetTimers,burgers:added.filter(r=>/burger/i.test(r.title)).length},null,2));
for(const r of added)console.log(r.category+' | '+r.title+' | '+r.id);
