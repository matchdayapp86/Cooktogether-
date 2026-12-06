const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{},URL,Date};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={recipes:RECIPES,visibleRecipes:recipesInSelectedTabs,options:reminderOptions,scale:scaledInstruction,measure:recipeItemMeasure,taskAmount:taskIngredientAmount,sauce:sauceFor,sauceMarkup:renderGuideSauceStage,resolve:recipeById,tasks:guideTasks,handoff:nextTaskTiming,prep:prepDisplay,render:renderBeginnerTask,shop:shopIngredients,reminders:reminderOptions,actions:taskTurnReminders,start:startBeginnerTimer,timers:()=>beginnerTimers,dismiss:dismissBeginnerTimer,getState:()=>state,reload:()=>{state=load();return state},save,toBuyIngredients,shoppingTotal,renderPlanner,renderShopping,renderPantry,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n};return;const initial=location.hash.slice(1);`);
 vm.runInContext(code,sandbox);sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}
const a=sandbox.window.testApi,b=sandbox.window.CookBreakfast;
const fresh=a.getState();
assert.deepEqual(Object.keys(fresh.plan),[]);
assert.deepEqual(Object.keys(fresh.inventory),[]);
assert.equal(fresh.favorites.length,0);
assert.equal(a.shoppingTotal(),0);
assert.match(a.renderPlanner(),/0 of 7 days/);
assert.match(a.renderShopping(),/Your shopping list is empty/);
assert.match(a.renderPantry(),/Your pantry is ready to fill/);
let savedData=null;
sandbox.localStorage.getItem=()=>savedData;
sandbox.localStorage.setItem=(_,value)=>{savedData=value;};
fresh.plan.Wednesday={id:'chicken-fajitas',servings:3};
fresh.inventory['carrots::g']={id:'carrots',name:'Carrots',qty:300,unit:'g',aisle:'Vegetables'};
fresh.manual.push({id:'bread-test',name:'Bread',qty:'1 loaf',checked:false});
const planShopping=Array.from(a.toBuyIngredients(),item=>[item.key,item.qty]);
assert(planShopping.length>0,'Planning a meal should generate shopping items');
a.save();
const savedKitchen=a.reload();
assert.equal(savedKitchen.plan.Wednesday.id,'chicken-fajitas');
assert.equal(savedKitchen.plan.Wednesday.servings,3);
assert.equal(savedKitchen.inventory['carrots::g'].qty,300);
assert.equal(savedKitchen.manual[0].name,'Bread');
assert.deepEqual(Array.from(a.toBuyIngredients(),item=>[item.key,item.qty]),planShopping);
const originalBrowserLoad=sandbox.localStorage.getItem;
sandbox.localStorage.getItem=()=>null;
const otherKitchen=a.reload();
assert.deepEqual(Object.keys(otherKitchen.plan),[]);
assert.deepEqual(Object.keys(otherKitchen.inventory),[]);
assert.equal(otherKitchen.manual.length,0);
assert.equal(a.shoppingTotal(),0);
sandbox.localStorage.getItem=originalBrowserLoad;
assert.equal(a.reload().plan.Wednesday.servings,3);
sandbox.localStorage.getItem=()=>null;
sandbox.localStorage.setItem=noop;
a.reload();
console.log('Fresh kitchens start empty, and planned meals, pantry stock and shopping additions survive a reload in the original browser.');
let taskCount=0,actionSteps=0;
for(const r of a.recipes){
 const ids=r.ingredients.map(i=>i[0]);assert.equal(new Set(ids).size,ids.length,r.id+' duplicate ingredient');
 const used=new Set();
 for(const [n,t] of r.beginnerTasks.entries()){
  taskCount++;assert(t.instructions&&t.title&&t.check,r.id+' incomplete task');
  for(const id of t.uses){assert(ids.includes(id),r.id+' unknown '+id);used.add(id);}
  const rendered=a.render(r,n);assert(rendered.includes('Do this'));
  assert(!rendered.includes('undefined'),r.id+' undefined UI');
  const options=a.reminders(t.instructions);
  const shownTimes=Array.from(rendered.matchAll(/data-action="beginner-start-timer" data-seconds="(\d+)"/g),match=>Number(match[1]));
  assert.deepEqual(shownTimes,Array.from(options,option=>option.seconds),r.id+' timer placement changed the available durations');
  for(const option of options){const cues=a.actions(r,t,option.seconds);if(cues.length)actionSteps++;for(const c of cues)assert(c.seconds>0&&c.seconds<option.seconds,r.id+' reminder outside cooking period');}
 }
 for(const id of ids)assert(used.has(id),r.id+' ingredient missing from every task: '+id);
}
function prepEquipment(recipe) {
 const markup=a.prep(recipe,recipe.servings,[]);
 const match=markup.match(/<section[^>]*aria-labelledby="prep-equipment-title">([\s\S]*?)<\/section>/);
 assert(match,recipe.id+' has no equipment on Get Ready');
 assert(match.index<markup.indexOf('ready-list-header'),recipe.id+' equipment follows ingredients');
 const items=Array.from(match[1].matchAll(/<li>([^<]+)<\/li>/g),entry=>entry[1]);
 assert(items.length>0,recipe.id+' has an empty equipment list');
 assert.equal(new Set(items.map(item=>item.toLowerCase())).size,items.length,recipe.id+' repeats equipment');
 return items;
}
for(const recipe of a.recipes)prepEquipment(recipe);
const ovenTools=prepEquipment(a.resolve('sausage-mash-beans'));
const airFryerTools=prepEquipment(a.resolve('sausage-mash-beans~air'));
assert(ovenTools.includes('Rimmed baking tray'));
assert(airFryerTools.includes('Air fryer'));
assert(!airFryerTools.includes('Rimmed baking tray'));
const bakingTools=prepEquipment(a.resolve('bakery-banana-muffins'));
assert(!bakingTools.includes('Food thermometer'));
const satay=a.resolve('chicken-satay-cucumber-rice');
const satayTools=prepEquipment(satay);
assert.equal(satayTools.length,9);
for(const item of ['2 bowls (one with a cover for the chicken)','2 saucepans (one with a lid for the rice, one for the satay sauce)','Knife and 2 chopping boards (one for raw chicken)','Grater','Food thermometer (optional)']){
 assert(satayTools.includes(item),item+' missing from satay prep');
}
assert.match(a.prep(satay,4,[]),/Wash the bowl you mixed the sauce in before using it for the cucumber/);
assert(!prepEquipment(a.resolve('pesto-chicken')).some(item=>['Fridge','Clean spoon','Clean chopping board'].includes(item)));

assert.deepEqual(Array.from(a.tasks(satay)[5].uses),['cucumber','rice-vinegar']);
assert.match(a.render(satay,5),/Put the thinly sliced cucumber into a clean bowl away from the raw chicken/);
assert.match(a.render(satay,7),/data-seconds="480"/);
assert.match(a.render(satay,8),/Internal temperature <strong>75°C for 30 seconds/);
assert.doesNotMatch(a.render(satay,8),/data-seconds="30"/);
a.setPortions(3);
assert.match(a.render(a.resolve('lamb-koftas'),4),/Plan on two koftas per person/);
a.setPortions(4);
const riceStep=a.render(a.resolve('chicken-katsu-rice'),8);
assert.match(riceStep,/Cook rice following pack instructions while chicken bakes\.<\/p><div class="beginner-packet-timer"/);
const pastaStep=a.render(a.resolve('beef-meatballs-spaghetti'),7);
assert.match(pastaStep,/Cook spaghetti following pack instructions\.<div class="beginner-packet-timer".*<\/div><\/li><li>Check a thick meatball/);
assert.match(pastaStep,/add cooked meatballs to the sauce for 3–5 minutes\.<div class="beginner-reminder-buttons"[^>]*><button[^>]*data-seconds="180"/);
assert.doesNotMatch(pastaStep,/data-seconds="30"/);
const r=a.resolve('halloumi-couscous'),task=r.beginnerTasks.find(t=>/Roast 22/.test(t.instructions));
assert.equal(a.actions(r,task,1320)[0].seconds,660);
const lamb=a.resolve('lamb-koftas'),kofta=lamb.beginnerTasks.find(t=>/Fry koftas/.test(t.instructions));
assert.equal(a.actions(lamb,kofta,600).map(c=>c.seconds).join(','),'180,360,540');
assert.equal(a.actions(r,{instructions:'Bake for 30 minutes without turning.'},1800).length,0);
assert.equal(a.actions(r,{instructions:'Fry for 15 minutes, turning every 5 minutes.'},900).map(c=>c.seconds).join(','),'300,600');
assert.equal(a.reminders('Check the centre is 75°C for 30 seconds.').length,0);
// Starting a replacement duration for the same action must not leave stale cues.
a.start(r,task,4,1320);assert.equal(a.timers().length,2);
a.start(r,task,4,1320);assert.equal(a.timers().length,2);
const main=a.timers().find(t=>!t.id.includes('|turn-'));a.dismiss(a.timers().find(t=>t.id.includes('|turn-')).id);assert(a.timers().includes(main));
for(const [id,index,key] of [['lamb-tagine',5,'dried-apricots'],['breakfast-pepper-potato-hash',6,'eggs'],['fish-pie-cheddar-mash',6,'dijon-mustard'],['beef-lasagne',7,'lasagne-sheets']])assert(a.resolve(id).beginnerTasks[index].uses.includes(key));
assert(!a.render(a.resolve('roasted-cauliflower-lentils'),4).includes('Drain and rinse canned beans'));
assert(a.resolve('chicken-roast').beginnerTasks[10].instructions.includes('Resting means'));
const overlaps=[
 ['pesto-chicken',1,/tomatoes, garlic, spinach and sauce ingredients/],
 ['chicken-roast',3,/mix the honey-mustard glaze/],
 ['salmon-traybake',4,/mix the lemon dressing/],
 ['cod-parcels',6,/make the couscous/],
 ['dinner-sausage-veg-traybake',3,/cut the peppers and onions/],
 ['lunch-lemon-chickpea-couscous',3,/drain and rinse the chickpeas/],
 ['chicken-tikka-masala-rice',5,/put the rice on/],
 ['beef-meatballs-spaghetti',4,/start the tomato sauce/],
 ['pork-apple-meatballs',8,/check the potatoes/],
 ['chicken-katsu-rice',7,/put the rice on/],
 ['sausage-mash-beans',1,/put the potatoes on/],
 ['sausage-mash-beans~air~gravy',1,/start the sausages/],
 ['sausage-mash-beans~air~gravy',2,/onion gravy/]
];
for(const [id,index,next] of overlaps){
 const recipe=a.resolve(id);
 assert.match(a.handoff(recipe,index),next,id);
 assert.doesNotMatch(a.handoff(recipe,index,true),next,id+' optional sauce interrupts this handoff');
}
for(const [id,index,expected] of [
 ['chicken-roast',8,/5 minutes are left on the roast timer/],
 ['chicken-roast',10,/rest for 3 minutes/],
 ['paprika-chicken-chips-beans',0,/After 15 minutes, turn the chips/],
 ['turkey-bbq-meatloaf',3,/Wait 10 minutes/],
 ['sunday-roast-chicken',1,/55 minutes left on its timer/],
 ['pork-apple-meatballs',7,/go straight to the next task to dice the apple/],
 ['chicken-satay-cucumber-rice',7,/check it’s cooked through/],
 ['chicken-satay-cucumber-rice',8,/cooked and checked every batch/],
 ['lamb-koftas',3,/finished this task/],
 ['slow-beef-black-bean',5,/finished this task/],
 ['sausage-mash-beans~hob',2,/finished this task/]
]){
 assert.match(a.handoff(a.resolve(id),index),expected,id);
}
assert.match(a.resolve('chicken-roast').beginnerTasks[7].instructions,/finished their first roast/);
assert.match(a.resolve('cod-parcels').beginnerTasks[9].instructions,/opaque and flakes easily/);
assert.match(a.resolve('chicken-katsu-rice').beginnerTasks[8].check,/75°C for 30 seconds before slicing/);
const {thermometerAlternative,thermometerCheck}=sandbox.window.CookRecipePageData;
for(const [id,expected] of [
 ['sunday-roast-chicken',/drumstick and breast/],
 ['chicken-fajitas',/steam comes from the centre/],
 ['pork-chops',/juices are clear/],
 ['beef-burgers-wedges',/centre of the thickest piece/],
 ['beef-chilli',/largest clumps of mince/],
 ['rosemary-lamb-steaks-mash',/Sear every exposed outside surface/],
 ['turkey-bbq-meatloaf',/steaming hot with no pink/],
 ['beef-paprika-goulash',/largest pieces of meat/],
 ['lunch-bacon-sweetcorn-cheddar-toasties',/thickest rasher/]
]){
 const recipe=a.resolve(id);
 const notes=a.tasks(recipe).map(task=>thermometerAlternative(recipe,task.instructions+' '+(task.check||''),task.uses));
 assert.match(notes.join(' '),expected,id);
}
let cookChecks=0;
for(const recipe of a.recipes){
 for(const [index,task] of a.tasks(recipe).entries()){
  const text=[task.instructions,task.check].filter(Boolean).join(' ');
  if(!thermometerCheck.test(text))continue;
  cookChecks++;
  const existing=/\b(?:without|if you don['’]t have|if you have no)\s+(?:a\s+)?(?:food\s+)?(?:probe|thermometer)\b/i.test(text);
  if(!existing)assert.match(a.render(recipe,index),/thermometer-alternative/,recipe.id);
 }
}
console.log('Verified visual doneness advice for '+cookChecks+' temperature-check tasks.');
console.log(`PASS: ${a.recipes.length} recipes, ${taskCount} tasks rendered; all ingredients linked; ${actionSteps} timed action steps; kofta schedules, halfway deadlines and independent dismissal.`);

const twoActions = {
 title:'Rest the bread, then warm the sauce', uses:[], tools:[],
 instructions:'Let the bread rest for 5 minutes. Warm the sauce for 5 minutes, stirring halfway through.'
};
const repeatedTimes=a.options(twoActions.instructions);
assert.deepEqual(Array.from(repeatedTimes,option=>[option.actionIndex,option.seconds]),[[0,300],[1,300]]);
for(const option of repeatedTimes)a.start(satay,twoActions,99,option.seconds,option);
assert.deepEqual(Array.from(a.timers().filter(item=>item.id.includes('|99|')),item=>item.id),[
 satay.id+'|99|300',satay.id+'|99|300|action-1',satay.id+'|99|300|action-1|turn-0'
]);
assert.equal(a.options('The meat must reach 75°C and stay there for 30 seconds.').length,0);
assert.deepEqual(Array.from(a.options('Roast for 10 minutes. Turn after 5 minutes.')),[
 a.options('Roast for 10 minutes.')[0]
]);
assert.match(a.scale('Measure 1½ tsp salt.',{servings:4},2),/¾ tsp/);

const threeBeans=a.resolve('three-bean-chilli');
const threeBeansPrep=a.prep(threeBeans,4,[]);
assert.match(a.render(threeBeans,1),/Drain and rinse the canned beans[^<]*<aside[^>]+action-illustrations[\s\S]*?data-illustration="beans-drain-rinse"/);
assert.doesNotMatch(a.render(threeBeans,9),/data-illustration="beans-drain-rinse"/);
assert.match(a.render(threeBeans,9),/cook the rice according to its packet in a separate saucepan\.<div class="beginner-packet-timer"/);
assert.match(threeBeansPrep,/⅛ tsp for Task 6 and ⅛ tsp for Task 13|¼ tsp for Task 6 and ¼ tsp for Task 13/);
assert.doesNotMatch(a.render(satay,4),/data-action="beginner-start-timer"/);
assert.match(a.render(satay,9),/Set the reserved serving sauce over low heat for 5 minutes\.<div class="beginner-reminder-buttons"/);
assert.match(a.render(satay,6),/For one batch, cook the rice[^<]*<div class="beginner-packet-timer"/);
assert(prepEquipment(a.resolve('sausage-mash-beans~air')).some(item=>item.startsWith('2 saucepans')));
assert(!prepEquipment(a.resolve('sausage-mash-beans~air~gravy')).some(item=>item.startsWith('2 saucepans')));

const visible=Array.from(a.visibleRecipes(new Set()),recipe=>recipe);
const batchSize=30;
const batches=Array.from({length:Math.ceil(visible.length/batchSize)},(_,number)=>visible.slice(number*batchSize,(number+1)*batchSize));
const activeChoices=new Map();
function addChoice(recipe,category){
 if(recipe&&!activeChoices.has(recipe.id))activeChoices.set(recipe.id,{recipe,category});
}
for(const base of visible){
 if(base.sundayRoast){
  const flags=Array.from(sandbox.window.CookSunday.controls(base,false).matchAll(/data-sunday-choice="([^"]+)"/g),match=>match[1]);
  for(let mask=0;mask<2**flags.length;mask++){
   addChoice(a.resolve(base.id+'~'+mask.toString(36)),'Sunday roast');
  }
 }
 if(base.breakfast?.base==='breakfast-steel-cut-oats'){
  addChoice(b.changed(base,'method','pressure'),'Steel-cut oats');
 }
 if(base.breakfast&&base.breakfast.base!=='breakfast-steel-cut-oats'){
  for(let sausage=0;sausage<=4;sausage++)for(let bacon=0;bacon<=4;bacon++)for(let eggs=0;eggs<=4;eggs++){
   for(const method of ['oven','bacon-oven','hob','air']){
    const id=[base.id,sausage,bacon,eggs,method].join('~');
    const choice=a.resolve(id);
    if(!choice)continue;
    const keys=['sausage','bacon','eggs','method'];
    addChoice(keys.every(key=>base.breakfast[key]===choice.breakfast[key])?base:choice,'Breakfast builder');
   }
  }
 }
 const method=sandbox.window.CookMethods;
 for(const choice of method.jacketChoices(base))addChoice(method.change(base,choice),'Jacket potato');
 if(base.cookingMethod?.base==='sausage-mash-beans'){
  for(const side of ['beans','gravy'])for(const choice of ['oven','air','hob'])addChoice(method.change(base,choice,side),'Sausage dinner');
 }
 const chicken=sandbox.window.CookChickenCuts;
 if(chicken.supports(base))addChoice(chicken.change(base,'breast'),'Chicken breast');
}

let portionsChecked=0,variantsChecked=0;
const choiceCounts={};
const currentIds=new Set(visible.map(({id})=>id));
const checklist=[];
function checkPortions(recipe,sizes){
 const {id,ingredients}=recipe;
 const keys=new Set(ingredients.map(([key])=>key));
 const used=new Set();
 for(const task of a.tasks(recipe)){
  for(const item of task.uses){assert(keys.has(item),id+' unknown ingredient '+item);used.add(item);}
  for(const [item,share] of Object.entries(task.ingredientShares||{})){
   assert(task.uses.includes(item),id+' unused ingredient share '+item);
   assert(share.length===2&&share.every(Number.isInteger)&&share[0]>0&&share[1]>=share[0],id+' invalid share for '+item);
  }
  for(const option of a.options(task.instructions)){
   for(const cue of a.actions(recipe,task,option.seconds,option.actionIndex)){
    assert(cue.seconds>0&&cue.seconds<option.seconds,id+' invalid cue for '+task.title);
   }
  }
 }
 for(const item of ingredients)assert(used.has(item[0]),id+' skipped ingredient '+item[0]);
 for(const portions of sizes){
  for(const item of ingredients){
   const {qty,unit}=a.measure(recipe,item,portions);
   assert(Number.isFinite(qty)&&qty>0&&unit,id+' ambiguous quantity for '+item[0]);
  }
  portionsChecked++;
 }
}
for(const [index,batch] of batches.entries()){
 for(const [position,recipe] of batch.entries()){
  checkPortions(recipe,recipe.fixedBatch?[recipe.servings]:Array.from({length:12},(_,index)=>index+1));
  const sauce=a.sauce(recipe);
  if(sauce){
   for(const portions of [1,4,12]){
    const html=a.sauceMarkup(recipe,portions);
    assert.match(html,/Equipment for the sauce/);
    assert.doesNotMatch(html,/undefined|NaN/);
   }
  }
  checklist.push({order:index*batchSize+position+1,batch:index+1,id:recipe.id,title:recipe.title,tasks:a.tasks(recipe).length,
   portions:recipe.fixedBatch?'Fixed '+recipe.servings:'1–12',sauce:sauce?.name||'',testStatus:recipe.reviewStatus});
 }
 console.log('Catalogue batch '+(index+1)+' passed ('+batch.length+' base recipes).');
}
for(const {recipe,category} of activeChoices.values()){
 if(currentIds.has(recipe.id))continue;
 assert.equal(a.resolve(recipe.id)?.id,recipe.id);
 checkPortions(recipe,recipe.fixedBatch?[recipe.servings]:[1,4,12]);
 const prep=a.prep(recipe,4,[]);
 assert.match(prep,/id="prep-equipment-title"/,recipe.id);
 const tasks=a.tasks(recipe);
 for(const [index,task] of tasks.entries()){
  const amountMarkup=task.uses.map(id=>a.taskAmount(recipe,task,recipe.ingredients.find(item=>item[0]===id),4)).join(' ');
  assert.doesNotMatch(amountMarkup,/NaN|undefined/);
  assert(task.title&&task.check&&task.instructions&&task.tools.length,recipe.id+' incomplete task '+(index+1));
 }
 choiceCounts[category]=(choiceCounts[category]||0)+1;
 variantsChecked++;
}
if(process.env.COOK_AUDIT_EXPORT)fs.writeFileSync(process.env.COOK_AUDIT_EXPORT,JSON.stringify({checklist,choiceCounts,variantsChecked,portionsChecked}));
console.log('Checked '+variantsChecked+' additional recipe variants and '+portionsChecked+' recipe/portion combinations.',choiceCounts);
