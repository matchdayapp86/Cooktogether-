const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{},URL,Date};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={recipes:RECIPES,resolve:recipeById,tasks:guideTasks,handoff:nextTaskTiming,prep:prepDisplay,sauceChoice:renderGuideSauceChoice,render:renderBeginnerTask,shop:shopIngredients,reminders:reminderOptions,actions:taskTurnReminders,start:startBeginnerTimer,timers:()=>beginnerTimers,dismiss:dismissBeginnerTimer,getState:()=>state,reload:()=>{state=load();return state},save,toBuyIngredients,shoppingTotal,renderPlanner,renderShopping,renderPantry,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n};return;const initial=location.hash.slice(1);`);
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
 assert(items.filter(item=>/thermometer/i.test(item)).length<=1,recipe.id+' repeats the thermometer');
 assert(!items.some(item=>/where needed|already in use|named in the action|^fridge$|^timer$/i.test(item)),recipe.id+' shows a generic equipment placeholder');
 if(items.includes('Hob')){
  assert(items.some(item=>/\b(?:pan|saucepans?|wok|casserole|pot|skillet)\b/i.test(item)),recipe.id+' is missing hob cookware');
 }
 if(items.includes('Oven')){
  assert(items.some(item=>/\b(?:trays?|tins?|dish(?:es)?|pan|ramekins|skillet|baking sheet|casserole)\b/i.test(item)),recipe.id+' is missing oven cookware');
 }
 return items;
}
const equipmentRecipes=new Map([...a.recipes,...sandbox.window.COOK_LEGACY_RECIPES].map(recipe=>[recipe.id,recipe]));
for(const recipe of equipmentRecipes.values()){
 if(recipe.id.includes('~'))continue;
 const id=recipe.id;
 const variants=[id+'~breast',...sandbox.window.CookMethods.jacketChoices(recipe).map(method=>id+'~'+method)];
 if(recipe.cookingMethod?.base==='sausage-mash-beans'){
  for(const method of ['oven','air','hob'])variants.push(id+'~'+method,id+'~'+method+'~gravy');
 }
 if(recipe.breakfast?.base==='breakfast-steel-cut-oats')variants.push(id+'~pressure');
 else if(recipe.breakfast){
  // Quantities above one use the same equipment. Check each combination of selected items and appliance.
  for(let flags=0;flags<8;flags++){
   for(const method of ['oven','bacon-oven','air','hob']){
    variants.push([id,flags&1,(flags>>1)&1,flags>>2,method].join('~'));
   }
  }
 }
 if(recipe.sundayRoast){
  const count=[...sandbox.window.CookSunday.controls(recipe).matchAll(/data-sunday-choice=/g)].length;
  for(let mask=0;mask<2**count;mask++)variants.push(id+'~'+mask.toString(36));
 }
 for(const variantID of variants){
  const variant=a.resolve(variantID);
  if(variant)equipmentRecipes.set(variant.id,variant);
 }
}
for(const recipe of equipmentRecipes.values())prepEquipment(recipe);
console.log('Checked Get Ready equipment for '+equipmentRecipes.size+' recipes and method combinations.');
const ovenTools=prepEquipment(a.resolve('sausage-mash-beans'));
const airFryerTools=prepEquipment(a.resolve('sausage-mash-beans~air'));
assert(ovenTools.includes('Rimmed baking tray'));
assert(airFryerTools.includes('Air fryer'));
assert(!airFryerTools.includes('Rimmed baking tray'));
const bakingTools=prepEquipment(a.resolve('bakery-banana-muffins'));
assert(!bakingTools.some(item=>/thermometer/i.test(item)));
for(const tool of ['12-hole muffin tin','Paper muffin cases','Cooling rack','Skewer'])assert(bakingTools.includes(tool),tool);
assert(!bakingTools.some(item=>/baking paper|baking tray|garlic press/i.test(item)));
const pancakeTools=prepEquipment(a.resolve('breakfast-lemon-pancakes'));
assert(pancakeTools.includes('Non-stick frying pan')&&pancakeTools.includes('Whisk'));
assert(!pancakeTools.some(item=>/tray|saucepan|oven gloves/i.test(item)));
assert.doesNotMatch(a.render(a.resolve('breakfast-lemon-pancakes'),3),/Equipment for this task/);
const hummusTools=prepEquipment(a.resolve('lunch-hummus-crunch-pittas'));
assert(hummusTools.includes('Grater')&&hummusTools.includes('Kitchen paper'));
assert(!hummusTools.some(item=>/oven|tray|saucepan/i.test(item)));
assert(prepEquipment(a.resolve('beef-stew')).includes('Heavy pot with lid'));
assert(!prepEquipment(a.resolve('chicken-olive-cacciatore')).includes('Grater'));
const microwaveJacket=prepEquipment(a.resolve('lunch-jackets-beans-cheese~microwave'));
assert(microwaveJacket.includes('Saucepan')&&microwaveJacket.includes('Microwave-safe plate'));
assert(!microwaveJacket.includes('Oven')&&!microwaveJacket.includes('Baking tray'));
const roastBase=a.resolve('sunday-roast-chicken~0');
const roastWithGravy=sandbox.window.CookSunday.changed(roastBase,'gravy',true);
assert(!prepEquipment(roastBase).includes('Kettle or saucepan'));
assert(prepEquipment(roastWithGravy).includes('Kettle or saucepan'));
assert(!prepEquipment(roastWithGravy).includes('Hob'));
assert(!prepEquipment(a.resolve('rice-chickpea-stuffed-peppers')).includes('Hob'));
assert.match(a.sauceChoice(a.resolve('chicken-roast'),{sauceEnabled:true}),/Equipment for the sauce/);
assert.doesNotMatch(a.sauceChoice(a.resolve('chicken-roast'),{sauceEnabled:false}),/Equipment for the sauce/);
for(const id of ['jerk-chicken-rice-beans','jerk-chicken-rice-beans~breast']){
 const jerk=a.resolve(id);
 const tools=prepEquipment(jerk);
 assert.deepEqual(tools.filter(item=>/thermometer|garlic press|grater/i.test(item)),['Food thermometer (optional)']);
 assert(tools.includes('Mixing bowl')&&tools.includes('Saucepan and lid')&&tools.includes('Sieve'));
 assert.doesNotMatch(a.render(jerk,0),/Garlic press or grater/);
 assert.match(a.render(jerk,2),/<strong>No food thermometer\?<\/strong>/);
 const beanIndex=a.tasks(jerk).findIndex(task=>task.title==='Warm the beans in the rice');
 const beanTask=a.tasks(jerk)[beanIndex];
 const beans=a.render(jerk,beanIndex);
 const actions=[...beans.matchAll(/<li>([\s\S]*?)<\/li>/g)];
 assert.match(actions[0][1],/^Drain and rinse the canned beans\.[\s\S]*data-illustration="beans-drain-rinse"/);
 assert.match(actions[1][1],/^Fold through rice,[\s\S]*data-seconds="300"/);
 assert.match(actions[2][1],/^Turn off heat and stand covered for 5 minutes\.[\s\S]*Start rest timer/);
 assert.equal([...beans.matchAll(/data-illustration="beans-drain-rinse"/g)].length,1);
 for(const timer of a.reminders(beanTask.instructions))a.start(jerk,beanTask,beanIndex,timer.seconds,timer);
 const beanTimers=a.timers().filter(timer=>timer.recipeId===id);
 assert.equal(beanTimers.length,2);
 assert.equal(new Set(beanTimers.map(timer=>timer.id)).size,2);
 for(const timer of beanTimers)a.dismiss(timer.id);
 assert.match(a.handoff(jerk,2),/start the coconut rice/);
}
assert(prepEquipment(a.resolve('chicken-coconut-lime-soup')).includes('Grater'));
const satay=a.resolve('chicken-satay-cucumber-rice');
const satayTools=prepEquipment(satay);
assert.equal(satayTools.length,10);
for(const item of ['2 bowls (one with a cover for the chicken)','2 saucepans (one with a lid for the rice, one for the satay sauce)','Knife and 2 chopping boards (one for raw chicken)','Grater','Food thermometer (optional)']){
 assert(satayTools.includes(item),item+' missing from satay prep');
}
assert.match(a.prep(satay,4,[]),/Wash the bowl you mixed the sauce in before using it for the cucumber/);
assert.match(a.render(satay,4),/covered and chilled separately/);
assert.match(a.render(satay,9),/data-seconds="300"/);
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
const katsu=a.resolve('chicken-katsu-rice');
assert.match(a.render(katsu,2),/Plain white flour<\/strong><span>20g for this task/);
assert.match(a.render(katsu,5),/Plain white flour<\/strong><span>60g for this task/);
a.setPortions(2);
assert.match(a.render(katsu,2),/Plain white flour<\/strong><span>10g for this task/);
assert.match(a.render(katsu,5),/Plain white flour<\/strong><span>30g for this task/);
a.setPortions(4);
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
assert.equal(a.reminders('Cook for 1 hour 45 minutes to 2 hours.')[0].seconds,6300);
assert.equal(a.reminders('Cook for 1 hour 45 minutes to 2 hours.').length,1);
assert.equal(a.reminders('Rest for 5 minutes before serving.')[0].seconds,300);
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
 ['slow-beef-black-bean',5,/Start the rice in the next task when the main dish has roughly that much cooking time left/],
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
 ['rosemary-lamb-steaks-mash',/cut into the thickest part.*centre is steaming hot/],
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
