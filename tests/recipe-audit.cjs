const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{},URL,Date};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={recipes:RECIPES,resolve:recipeById,tasks:guideTasks,handoff:nextTaskTiming,prep:prepDisplay,render:renderBeginnerTask,shop:shopIngredients,reminders:reminderOptions,guideTimerOptions,actions:taskTurnReminders,start:startBeginnerTimer,timers:()=>beginnerTimers,dismiss:dismissBeginnerTimer,getState:()=>state,reload:()=>{state=load();return state},save,toBuyIngredients,shoppingTotal,renderPlanner,renderShopping,renderPantry,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n,scale:scaledInstruction,note:prepNoteForStart};return;const initial=location.hash.slice(1);`);
 vm.runInContext(code,sandbox);sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}
const a=sandbox.window.testApi,b=sandbox.window.CookBreakfast;
const fresh=a.getState();
assert.deepEqual(Object.keys(fresh.plan),[]);
assert.deepEqual(Object.keys(fresh.inventory),[]);
assert.equal(fresh.favorites.length,0);
assert.equal(a.shoppingTotal(),0);
const emptyPlanner=a.renderPlanner();
assert.match(emptyPlanner,/Your next 14 days/);
assert.equal((emptyPlanner.match(/class="planner-date simple-date-tile"/g)||[]).length,14);
assert.equal((emptyPlanner.match(/0 of 3 meals planned/g)||[]).length,14);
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
assert.equal(savedKitchen.inventory['carrots::whole'].unit,'whole');
assert.equal(savedKitchen.inventory['carrots::whole'].qty,3.75);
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
  // Step box must show only the ingredients and tools authored for this task.
  const stepBox=rendered.match(/<section class="beginner-amounts beginner-step-needs"[^>]*>[\s\S]*?<\/section>/);
  const hasIngredients=t.uses.length>0,hasTools=t.tools.length>0;
  assert.equal(Boolean(stepBox),hasIngredients||hasTools,r.id+' task '+n+' missing/extra step needs');
  if(stepBox){
   assert(stepBox.index<rendered.indexOf('<div class="beginner-do"'),r.id+' step needs appear after instructions');
   assert.equal(stepBox[0].includes('<h5>Ingredients</h5>'),hasIngredients,r.id+' ingredients incorrect at task '+n);
   assert.equal(stepBox[0].includes('<h5>Equipment</h5>'),hasTools,r.id+' equipment incorrect at task '+n);
   assert.equal((rendered.match(/<section class="beginner-amounts beginner-step-needs"/g)||[]).length,1,r.id+' step needs should appear once');
   assert.match(rendered,/data-action="guide-jump-amounts"/,r.id+' missing return to step amounts');
   assert(!stepBox[0].includes('<li>undefined</li>'),r.id+' has unspecified tool');
  }
  const options=a.guideTimerOptions(r,t,t.instructions);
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
for(const recipe of a.recipes){
 assert(!prepEquipment(recipe).includes('Garlic press or grater where needed'),recipe.id+' shows generic prep equipment');
}
// A measured dry ingredient needs actionable measuring guidance, not a cutting-action warning.
for (const recipe of a.recipes) {
 const markup=a.prep(recipe,recipe.servings,[]);
 assert(!markup.includes('no specific cutting action is recorded for this item'),recipe.id+' has generic preparation fallback');
}

for(const id of ['jerk-chicken-rice-beans','jerk-chicken-rice-beans~breast']){
 const recipe=a.resolve(id);
 const tools=prepEquipment(recipe);
 assert(!tools.some(item=>/garlic press|grater/i.test(item)),id+' needs neither garlic equipment nor a grater');
 assert.deepEqual(tools.filter(item=>/thermometer/i.test(item)),['Food thermometer (optional)']);
 for(const item of ['Small bowl','Mixing bowl','Baking tray','Oven gloves','Saucepan and lid','Sieve']){
  assert(tools.includes(item),item+' missing from '+id+' prep');
 }
 assert.doesNotMatch(a.render(recipe,0),/garlic press|grater/i);
 assert.match(a.render(recipe,2),/<li>Food thermometer \(optional\)<\/li>/);
}
assert(prepEquipment(a.resolve('chicken-cashew-lettuce-cups')).includes('Grater'));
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

assert.deepEqual(Array.from(a.tasks(satay)[4].uses),['cucumber','rice-vinegar']);
assert.match(a.render(satay,4),/Put the thinly sliced cucumber into a clean bowl away from the raw chicken/);
assert.match(a.render(satay,6),/data-seconds="480"/);
assert.match(a.render(satay,7),/Internal temperature <strong>75°C for 30 seconds/);
assert.doesNotMatch(a.render(satay,7),/data-seconds="30"/);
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
 ['pork-apple-meatballs',7,/Move on now to dice the apple.*11 minutes/],
 ['chicken-satay-cucumber-rice',6,/check it’s cooked through/],
 ['chicken-satay-cucumber-rice',7,/cooked and checked every batch/],
 ['lamb-koftas',3,/seasonings are distributed/],
 ['slow-beef-black-bean',5,/Check the rice packet now/],
 ['sausage-mash-beans~hob',2,/Move on once the sausages are cooking/]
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

const stewTools=prepEquipment(a.resolve('sweet-potato-peanut-stew'));
assert.equal(stewTools.filter(t=>/saucepan/.test(t)).length,2);
for(const id of ['veggie-fajitas','veggie-fajitas~split-2-2']){
 const meal=a.resolve(id),beans=a.tasks(meal).find(t=>t.title==='Warm the black beans');
 assert.deepEqual(Array.from(beans.tools),['Small saucepan','Heatproof spoon']);
 assert.equal(prepEquipment(meal).filter(t=>/frying pan/i.test(t)).length,id.includes('split')?2:1);
}
require('./mobile-render.cjs');

assert.match(a.handoff(a.resolve('lamb-koftas'),6),/10–12 minutes per batch/);
assert.match(a.handoff(a.resolve('lamb-koftas'),8),/30–45 seconds per side/);
assert.match(a.handoff(a.resolve('halloumi-couscous'),8),/2–3 minutes per side/);
for(const [id,indices,key] of [
 ['shepherds-pie',[5,6],'lamb-mince'],['lamb-koftas',[0,3],'garlic'],
 ['lamb-tagine',[1,2],'olive-oil'],['chicken-fajitas',[0,6],'olive-oil'],
 ['chicken-fajitas',[0,6],'fajita-spice']
]){
 const recipe=a.resolve(id),ingredient=recipe.ingredients.find(i=>i[0]===key);
 for(const portions of [2,4]){
  a.setPortions(portions);
  let sum=0;
  for(const index of indices){
   const amount=a.tasks(recipe)[index].ingredientAmounts[key];
   sum+=sandbox.window.cookRecipeQuantity(recipe,key,amount,portions);
   const display=sandbox.window.CookRecipePageData.recipeItemAmount(recipe,[key,ingredient[1],amount,ingredient[3]],portions);
   assert(a.render(recipe,index).includes('<span>'+display+'</span>'),id+' missing split '+display);
  }
  assert.equal(sum,sandbox.window.cookRecipeQuantity(recipe,key,ingredient[2],portions));
 }
}
a.setPortions(4);

// Portion scaling affects the amount of food, never per-person assembly or pan capacity.
{
 const data=sandbox.window.CookRecipePageData;
 let scaledRows=0;
 for(const recipe of a.recipes){
  if(recipe.fixedBatch)continue;
  for(const ingredient of recipe.ingredients){
   const base=data.recipeItemMeasure(recipe,ingredient,recipe.servings);
   for(const n of [1,2,3,4,6]){
    const scaled=data.recipeItemMeasure(recipe,ingredient,n);
    assert.equal(scaled.unit,base.unit,recipe.id+' '+ingredient[0]+' inconsistent unit');
    if(!recipe.ingredientRoundUp?.[ingredient[0]]){
     assert(Math.abs(scaled.qty-base.qty*n/recipe.servings)<1e-7,recipe.id+' '+ingredient[0]+' inconsistent portion quantity');
    }else{
     assert(Number.isFinite(scaled.qty)&&scaled.qty>=0,recipe.id+' '+ingredient[0]+' invalid rounded quantity');
    }
    scaledRows++;
   }
  }
 }
 const cases=[
  ['beef-tomato-skillet-eggs',2,/Crack an egg into each hollow/],
  ['breakfast-crispy-rosti-eggs',1,/Top each rösti with a fried egg/],
  ['breakfast-cinnamon-french-toast',3,/two slices at a time/],
  ['breakfast-smoky-pepper-shakshuka',8,/two eggs per person/],
  ['lunch-hummus-crunch-pittas',10,/evenly between the pittas/],
  ['lunch-jackets-beans-cheese',9,/evenly between the potatoes/],
  ['lunch-cheddar-tomato-toasties',5,/in batches, without crowding/],
  ['three-bean-chilli',1,/listed amounts of the three kinds/],
  ['turkey-bbq-meatloaf',9,/half of their packing liquid/]
 ];
 for(const [id,index,pattern] of cases){
  const r=a.resolve(id);
  for(const n of [1,2,3,4,6]){
   assert.match(a.scale(a.tasks(r)[index].instructions,r,n),pattern,id+' scaling '+n);
  }
 }
 const sandwich=a.resolve('lunch-egg-cress-sandwiches');
 for(const n of [1,2,3,4,6]){
  const egg=sandwich.ingredients.find(i=>i[0]==='eggs');
  const amount=data.recipeItemMeasure(sandwich,egg,n).qty;
  assert.equal(amount,Math.ceil(6*n/4));
  assert.equal(a.shop([{id:sandwich.id,servings:n}]).find(i=>i.id==='large-eggs').qty,amount);
  assert.match(a.prep(sandwich,n,[]),/whole eggs shown for your portions/);
 }
 const pancakes=a.resolve('breakfast-lemon-pancakes');
 assert.equal(data.recipeItemMeasure(pancakes,pancakes.ingredients.find(i=>i[0]==='eggs'),1).qty,.5);
 assert.match(a.prep(pancakes,1,[]),/beat an egg in a cup and measure only that fraction/);
 assert(!a.tasks(pancakes)[1].tools.some(t=>/saucepan/i.test(t)));
 assert(a.tasks(pancakes)[1].tools.includes('Whisk'));
 assert.deepEqual(Array.from(a.tasks(a.resolve('lunch-hummus-crunch-pittas'))[6].tools),['Kitchen paper']);
 assert(a.tasks(a.resolve('bakery-soda-bread'))[8].tools.includes('Cooling rack'));
 console.log('PASS: '+scaledRows+' ingredient portion measures; preserved pan capacity and serving instructions; whole boiled eggs and exact baking fractions.');
}
