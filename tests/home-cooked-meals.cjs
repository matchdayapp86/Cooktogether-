const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({closest:()=>element(),scrollTo:noop,scrollIntoView:noop,dataset:{},innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,removeAttribute:noop,focus:noop});
// Simulate history traversal asynchronously, like the browser's popstate event.
const location={hash:'#home',search:''},baseURI='https://example.test/';
let entries=[{state:{},url:baseURI+'#home'}],position=0,pending=null,failSave=false;
const history={
 get state(){return entries[position].state;},get length(){return entries.length;},
 pushState(state,_,url){entries.splice(position+1);entries.push({state,url:url===undefined?entries[position].url:new URL(url,baseURI).href});position++;location.hash=new URL(entries[position].url).hash;},
 replaceState(state,_,url){entries[position]={state,url:url===undefined?entries[position].url:new URL(url,baseURI).href};location.hash=new URL(entries[position].url).hash;},
 go(delta){const target=position+delta;assert(target>=0&&target<entries.length,'invalid history traversal');pending=target;},
 back(){this.go(-1);}
};
function flushHistory(){assert.notEqual(pending,null);position=pending;pending=null;location.hash=new URL(entries[position].url).hash;listeners.popstate();listeners.hashchange?.();}
function seedHistory(stack){entries=stack;position=stack.length-1;pending=null;location.hash=new URL(entries[position].url).hash;}
const sandbox={console,window:{history,scrollTo:noop,addEventListener:(k,f)=>listeners[k]=f,matchMedia:()=>({matches:false,addEventListener:noop})},document:{baseURI,addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:()=>null,setItem(){if(failSave)throw Error('storage full');}},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location,URL,Date,confirm:()=>true,queueMicrotask:fn=>fn()};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={canOfferSharedMeal,withCounts,servingCounts,recipes:RECIPES,resolve:recipeById,tasks:guideTasks,render:renderBeginnerTask,shop:shopIngredients,renderHome,renderPlanSlot,openCookReview,saveCookReview,closeCookReview,dismissCookReview,getPage:()=>page,activeReview:()=>!!cookReviewRecipeId,activeGuide:()=>!!guideId,simulateFlow:(next,entry,guide)=>{page=next;recipePage=entry||null;guideId=guide?.id||null;guideDay=guide?.day||null;guideServings=guide?.portions||4;},slotsForDay,planDate,cleanCooked,openMealPicker,pickerCard,pickerNeedsOptions,pickerSlot:()=>pickerDay,previewId:()=>visibleRecipeId,pickerPortions:()=>pickerServings,previewPortions:()=>recipePreviewPortions,buyIngredients,undoIngredients,undoPurchase,buyQuantity,shoppingMealKey,shoppingTotal,selectShopping:(day,view='buy')=>{shoppingDay=day;shoppingView=view;},rows:stockRows,stockRow,cleanInventory,cleanPurchases,recipeStock,needsForPlan,toBuyIngredients,shoppingByMeal,renderShopping,pantryKey,stockNameKey,purchaseIngredient,orderedDays,getState:()=>state,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n};return;const initial=location.hash.slice(1);`);
 vm.runInContext(code,sandbox);sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}


const a=sandbox.window.testApi,state=a.getState();
const today=a.orderedDays()[0],tomorrow=a.orderedDays()[1];
const [breakfast,lunch,dinner]=a.slotsForDay(today);
const skewers=a.recipes.find(r=>r.id==='lamb-pepper-skewers-mint-yoghurt');
assert(skewers);
const planned=(id,day)=>({id,servings:4,date:a.planDate(day)});
state.plan={[dinner]:planned(skewers.id,dinner),[breakfast]:planned('breakfast-smoky-pepper-shakshuka',breakfast),[tomorrow]:planned('lamb-koftas',tomorrow)};
const seed=a.shop([{id:skewers.id,servings:4}]);
state.inventory=Object.fromEntries(seed.map(i=>[i.key,{...i,qty:i.qty+10}]));
const homeHtml=()=>a.renderHome();
const homeRow=day=>new RegExp('class="home-today-recipe"[^>]*data-day="'+day+'"');
assert.match(homeHtml(),homeRow(dinner));
assert.match(homeHtml(),homeRow(breakfast));
assert.doesNotMatch(homeHtml(),homeRow(tomorrow));
// Opening or cancelling the final confirmation is not cooking completion.
a.openCookReview(dinner,'guide');
assert.match(homeHtml(),homeRow(dinner));
assert(!state.cooked[dinner]);
a.dismissCookReview();flushHistory();
assert.match(homeHtml(),homeRow(dinner));
// Confirming the ingredient review actually writes the cooked record and deducts stock.
const entry={id:skewers.id,day:dinner,page:'planner'};
const guide={id:skewers.id,day:dinner,page:'planner',portions:4};
seedHistory([{state:{},url:baseURI+'#planner'},{state:{cookTogetherRecipe:entry},url:baseURI+'recipes/'+skewers.id+'/'},{state:{cookTogetherRecipe:entry,cookTogetherGuide:guide},url:baseURI+'recipes/'+skewers.id+'/'}]);
a.simulateFlow('planner',entry,guide);
a.openCookReview(dinner,'guide');
failSave=true;a.saveCookReview();failSave=false;
assert(!state.cooked[dinner]);assert(a.activeReview());assert.equal(pending,null);
for(const i of seed)assert.equal(state.inventory[i.key].qty,i.qty+10,i.key);
a.saveCookReview();
assert.equal(pending,0);flushHistory();
assert.equal(a.getPage(),'home');assert.equal(location.hash,'#home');
assert(!a.activeReview()&&!a.activeGuide());
assert.equal(history.length,2);assert.equal(Object.keys(history.state).length,0);
history.back();flushHistory();assert.equal(location.hash,'#planner');assert(!a.activeGuide()&&!a.activeReview());
assert.equal(state.cooked[dinner].id,skewers.id);
assert.equal(state.plan[dinner].id,skewers.id);
assert.doesNotMatch(homeHtml(),homeRow(dinner));
assert.match(homeHtml(),homeRow(breakfast));
assert.match(a.renderPlanSlot(dinner),/class="day-card is-cooked"/);
assert.match(a.renderPlanSlot(dinner),/class="plan-cooked-badge">✓ Cooked/);
assert.doesNotMatch(a.renderPlanSlot(breakfast),/plan-cooked-badge|is-cooked/);
assert.doesNotMatch(a.renderPlanSlot(lunch),/plan-cooked-badge|is-cooked/);
assert.match(fs.readFileSync('app.css','utf8'),/\.simple-day-content \.day-title > \.plan-cooked-badge\s*\{[^}]*color:#fff; background:var\(--forest\)/);
assert(!a.shoppingByMeal().some(x=>x.meal.day===dinner));
for(const i of seed)assert.equal(state.inventory[i.key].qty,10,i.key);
// Reloaded cooked records remain hidden and correcting amounts doesn't double-deduct.
state.cooked=a.cleanCooked(state.cooked,state.plan);
assert.doesNotMatch(homeHtml(),homeRow(dinner));
a.openCookReview(dinner,'planner');
a.saveCookReview();flushHistory();
assert.equal(a.getPage(),'planner');
for(const i of seed)assert.equal(state.inventory[i.key].qty,10,i.key);
state.cooked[breakfast]={id:state.plan[breakfast].id,servings:4};
assert.match(homeHtml(),/All planned meals for today are cooked/);
assert.doesNotMatch(homeHtml(),homeRow(breakfast));
assert(!homeHtml().includes('No meals planned for today.'));
state.plan={[tomorrow]:state.plan[tomorrow]};state.cooked={};
assert.match(homeHtml(),/No meals planned for today/);
state.plan[lunch]=planned('lamb-koftas',lunch);
assert.match(homeHtml(),homeRow(lunch));
console.log('PASS: confirmed cooking removes only that meal from Home, keeps planner record, updates shopping and pantry, persists on reload and does not deduct twice.');

// Standalone Cook Along, opened directly from a recipe link: no cooked planner
// marker is invented, and neither a Back nor a Forward can reopen its guide.
const recipeLink={id:skewers.id,day:null,page:'recipes',direct:true};
const extraGuide={id:skewers.id,day:null,page:'recipes',portions:4};
seedHistory([{state:{cookTogetherRecipe:recipeLink},url:baseURI+'recipes/'+skewers.id+'/'},{state:{cookTogetherRecipe:recipeLink,cookTogetherGuide:extraGuide},url:baseURI+'recipes/'+skewers.id+'/'}]);
a.simulateFlow('recipes',recipeLink,extraGuide);
a.openCookReview(null,'guide',skewers.id);
a.saveCookReview();assert.equal(pending,0);flushHistory();
assert.equal(a.getPage(),'home');assert.equal(location.hash,'#home');
assert.equal(Object.keys(state.standaloneCooked).length,1);
assert.equal(entries.length,2);assert(entries.every(x=>Object.keys(x.state).length===0&&x.url.endsWith('#home')));
history.back();flushHistory();assert(!a.activeGuide()&&!a.activeReview());
console.log('PASS: actual completion and correction paths, nested browser history, standalone direct recipe and failed pantry save rollback.');
// A guide started straight from Home has no recipe-card history entry.
const homeGuide={id:state.plan[lunch].id,day:lunch,page:'home',portions:4};
seedHistory([{state:{},url:baseURI+'#home'},{state:{cookTogetherGuide:homeGuide},url:baseURI+'#home'}]);
a.simulateFlow('home',null,homeGuide);
a.openCookReview(lunch,'guide');a.saveCookReview();assert.equal(pending,0);flushHistory();
assert.equal(a.getPage(),'home');assert.equal(state.cooked[lunch].id,homeGuide.id);
assert(!a.activeReview()&&!a.activeGuide());assert(entries.every(x=>Object.keys(x.state).length===0));
// First-time manual completion from the planner also goes Home.
seedHistory([{state:{},url:baseURI+'#planner'}]);a.simulateFlow('planner',null,null);
a.openCookReview(tomorrow,'planner');a.saveCookReview();assert.equal(pending,0);flushHistory();
assert.equal(a.getPage(),'home');assert(state.cooked[tomorrow]);assert(!a.activeReview());
console.log('PASS: direct Home Cook Along and first-time planner completion.');

 // Navigation polish: keep the cooked action outside collapsed options,
 // expose missing shopping directly, and undo removals without stock changes.
 const touch=(action,day)=>listeners.click({target:{closest:selector=>selector==='[data-action]'?{dataset:{action,day}}:null}});
 const slot=a.slotsForDay(a.orderedDays()[0])[0],meal=planned('breakfast-smoky-pepper-shakshuka',slot);
 state.plan[slot]=meal;delete state.cooked[slot];
 const card=a.renderPlanSlot(slot);
 assert(card.indexOf('data-action="cook-day"')<card.indexOf('simple-meal-options'));
 assert.match(a.renderHome(),new RegExp('data-action="plan-shopping" data-day="'+slot+'"'));
 const stockBefore=JSON.stringify(state.inventory);
 failSave=true;touch('remove-day',slot);failSave=false;assert.equal(state.plan[slot],meal);
 touch('remove-day',slot);assert(!state.plan[slot]);assert.match(a.renderPlanSlot(slot),/Undo removal/);
 failSave=true;touch('undo-remove-day',slot);failSave=false;assert(!state.plan[slot]);assert.match(a.renderPlanSlot(slot),/Undo removal/);
 touch('undo-remove-day',slot);assert.equal(state.plan[slot],meal);assert.doesNotMatch(a.renderPlanSlot(slot),/Undo removal/);
 assert.equal(JSON.stringify(state.inventory),stockBefore);
 const cooked={id:meal.id,servings:4,used:[]};state.cooked[slot]=cooked;
 touch('remove-day',slot);assert(!state.cooked[slot]);touch('undo-remove-day',slot);assert.equal(state.cooked[slot],cooked);
 assert.equal(JSON.stringify(state.inventory),stockBefore);
 console.log('PASS: visible completion, meal-specific shopping, undo and failed-save recovery without stock changes.');

// Exact selection and configuration round trip. This reproduces the picker history
// paths with the actual catalogue and click handlers, not a separate mock algorithm.
const click=(action,id,day)=>listeners.click({preventDefault:noop,target:{closest:selector=>selector==='[data-action]'?{dataset:{action,id,day},closest:()=>null}:null}});
state.appliances='all';
state.plan={};state.cooked={};state.cookAlong={};state.purchased=[];state.inventory={};state.manual=[];
const ordinary=a.recipes.find(r=>!r.withdrawn&&!a.pickerNeedsOptions(r)&&!r.fixedBatch);
const configurable=a.recipes.find(r=>!r.withdrawn&&a.pickerNeedsOptions(r)&&r.id.startsWith('breakfast-'));
assert(ordinary&&configurable);
seedHistory([{state:{},url:baseURI+'#planner'}]);a.simulateFlow('planner',null,null);
a.openMealPicker(dinner,null);
assert.match(a.pickerCard(ordinary),/Choose meal/);
click('picker-add',ordinary.id);flushHistory();
assert.equal(state.plan[dinner].id,ordinary.id);
assert.equal(state.plan[dinner].servings,4);
assert.equal(a.pickerSlot(),null);
assert.equal(a.getPage(),'planner');
// Configure the recipe the user actually clicked; preserve the existing meal until Add.
a.openMealPicker(dinner,null);
assert.match(a.pickerCard(configurable),/Choose options/);
assert.match(a.pickerCard(ordinary),/Keep meal/);
click('picker-add',configurable.id);
assert.equal(a.previewId(),configurable.id);
assert.equal(history.state.cookTogetherRecipe.id,configurable.id);
assert.equal(history.state.cookTogetherRecipe.pickerSlot,dinner);
assert.equal(a.previewPortions(),4);
assert.equal(state.plan[dinner].id,ordinary.id);
assert.match(elements.app.innerHTML,/Back to meal choices/);
click('close-modal');flushHistory();
assert.equal(a.pickerSlot(),dinner);assert.equal(a.pickerPortions(),4);
assert.equal(state.plan[dinner].id,ordinary.id);
// Confirm the configured choice; it must replace the correct slot and return to planner.
click('picker-add',configurable.id);
elements['meal-day']=element();elements['meal-day'].value=dinner;
elements['meal-portions']=element();elements['meal-portions'].value='3';
click('add-meal',configurable.id);flushHistory();
assert.equal(state.plan[dinner].id,configurable.id);
assert.equal(state.plan[dinner].servings,configurable.fixedBatch?configurable.servings:3);
assert.equal(a.getPage(),'planner');assert.equal(a.pickerSlot(),null);
// Configurable meal remains unchanged on keep, including the cooked record.
state.cooked[dinner]={id:configurable.id,servings:state.plan[dinner].servings,used:[]};
a.openMealPicker(dinner,null);
assert.match(a.pickerCard(configurable),/Keep meal/);
click('picker-add',configurable.id);flushHistory();
assert.equal(state.plan[dinner].id,configurable.id);
assert(state.cooked[dinner]);

// Two different meals using the same 400 g-pack product. Use catalogue measurements
// and a pantry quantity chosen so that the combined shortfall is exactly one pack.
state.plan={};state.cooked={};state.inventory={};state.purchased=[];state.manual=[];
const packKey='chopped-tomatoes::g';
const matches=a.recipes.filter(r=>!r.withdrawn&&a.shop([{id:r.id,servings:2}]).some(i=>i.key===packKey&&i.qty>0&&i.qty<=400));
assert(matches.length>=2);
state.plan[dinner]={...planned(matches[0].id,dinner),servings:2};
state.plan[tomorrow]={...planned(matches[1].id,tomorrow),servings:2};
let rows=()=>a.shoppingByMeal().flatMap(x=>Array.from(x.items));
let packRows=()=>rows().filter(i=>i.key===packKey);
const packNeed=packRows().reduce((sum,i)=>sum+i.need,0);
assert(packNeed>0);
const packItem=packRows()[0];
if(packNeed>400)state.inventory[packKey]={...packItem,qty:packNeed-400};
const expected=()=>a.toBuyIngredients().find(i=>i.key===packKey);
assert.equal(expected().qty,400);
const exact=()=>Math.round(packRows().reduce((sum,i)=>sum+i.qty,0)*100)/100;
assert.equal(expected().need,exact());
// Verify all ingredient quantities and counts using canonical identity/units.
function reconcile(){
 const alloc=rows(), byKey=new Map(), round=n=>Math.round(n*100)/100;
 for(const item of alloc){
  assert.equal(round(item.qty+item.fromPantry+item.fromBought),round(item.need),item.key);
  const grouped=byKey.get(item.key)||{missing:0,pantry:0,bought:0,item};
  grouped.missing=round(grouped.missing+item.qty);grouped.pantry=round(grouped.pantry+item.fromPantry);grouped.bought=round(grouped.bought+item.fromBought);byKey.set(item.key,grouped);
 }
 const buys=a.toBuyIngredients();
 assert.equal(buys.length,[...byKey.values()].filter(v=>v.missing>.001).length);
 for(const [key,v] of byKey){
  assert(v.pantry<=(state.inventory[key]?.qty||0)+.01,key);
  assert(v.bought<=(state.purchased.find(x=>x.key===key)?.qty||0)+.01,key);
  const buy=buys.find(i=>i.key===key);
  if(v.missing>.001){assert.equal(buy.need,v.missing,key);assert.equal(buy.qty,a.buyQuantity(v.item,v.missing),key);}
  else assert(!buy,key);
 }
 assert.equal(a.shoppingTotal(),buys.length+state.manual.filter(m=>!m.checked).length);
}
reconcile();
const lastMeal=a.shoppingByMeal().find(x=>x.meal.day===tomorrow);
assert(lastMeal.items.some(i=>i.key===packKey&&i.qty>0));
const snapshot=JSON.stringify(state.purchased);
failSave=true;a.purchaseIngredient(packKey,tomorrow);failSave=false;
assert.equal(JSON.stringify(state.purchased),snapshot);
a.purchaseIngredient(packKey,tomorrow);
assert.equal(state.purchased.find(i=>i.key===packKey).qty,400);
assert.equal(exact(),0);assert(!expected());reconcile();
a.selectShopping(tomorrow,'bought');
assert.match(a.renderShopping(),/Bought for this meal/);
assert.match(a.renderShopping(),/View whole-plan basket/);
a.selectShopping(null,'bought');assert.match(a.renderShopping(),/Your basket/);
a.undoPurchase(packKey);assert.equal(expected().qty,400);reconcile();
a.buyIngredients(tomorrow);reconcile();assert(!expected());
a.undoIngredients(tomorrow);assert.equal(expected().qty,400);reconcile();
// Many real recipes, all 14 days, mixed portion sizes, partial pantry stock and
// shopping from different scopes in varying order; no unit can be allocated twice.
const days=a.orderedDays();
const eligible=a.recipes.filter(r=>!r.withdrawn);
for(let scenario=0;scenario<12;scenario++){
 state.plan={};state.cooked={};state.inventory={};state.purchased=[];state.manual=[{id:'extra',name:'Extra',qty:'1 pack',checked:false}];
 for(let i=0;i<days.length;i++){
  const r=eligible[(scenario*17+i*31)%eligible.length];
  state.plan[days[i]]={...planned(r.id,days[i]),servings:r.fixedBatch?r.servings:1+(scenario+i)%8,sauceEnabled:i%3===0};
 }
 for(const [i,item] of a.shop().entries())if(i%3===0)state.inventory[item.key]={...item,qty:Math.round(item.qty*37)/100};
 reconcile();
 const first=a.toBuyIngredients()[0];if(first)a.purchaseIngredient(first.key);
 reconcile();
 a.buyIngredients(days[7]);reconcile();
 a.buyIngredients(days[2]);reconcile();
 a.buyIngredients('');reconcile();assert.equal(a.toBuyIngredients().length,0);assert.equal(a.shoppingTotal(),1);
}
console.log('PASS: exact recipe selection, preview/back/confirm, keep cooked, pack sharing, partial stock, failed saves, undo, batch purchases, and 12 mixed two-week plans.');
// Every active recipe at two portion sizes, with a partly stocked pantry and
// a recorded purchase. Compare total remaining against plan-level quantities.
let testedRecipes=0;
for(const r of eligible){
 for(const portions of new Set([r.fixedBatch?r.servings:1,r.fixedBatch?r.servings:7])){
  state.plan={[dinner]:{...planned(r.id,dinner),servings:portions,sauceEnabled:true}};
  state.cooked={};state.purchased=[];state.manual=[];state.inventory={};
  for(const [i,item] of a.shop().entries())if(i%2===0)state.inventory[item.key]={...item,qty:Math.round(item.qty*53)/100};
  reconcile();
  const first=a.toBuyIngredients()[0];
  if(first){a.purchaseIngredient(first.key,dinner);reconcile();}
  testedRecipes++;
 }
}
console.log('PASS: '+testedRecipes+' catalogue/portion scenarios with partial inventory and actual meal-scoped purchase.');

// Regression for the previous variant substitution: choosing the base recipe
// must not silently open a previously configured chicken breast adaptation.
state.plan={};state.cooked={};state.inventory={};state.purchased=[];state.manual=[];
const baseChicken=a.resolve('chicken-roast'),breastChicken=a.resolve('chicken-roast~breast');
assert(baseChicken&&breastChicken&&baseChicken.id!==breastChicken.id);
state.plan[dinner]={...planned(breastChicken.id,dinner),servings:4};
seedHistory([{state:{},url:baseURI+'#planner'}]);a.simulateFlow('planner',null,null);
a.openMealPicker(dinner,null);
assert.match(a.pickerCard(baseChicken),/Choose options/);
assert.doesNotMatch(a.pickerCard(baseChicken),/Keep meal/);
click('picker-add',baseChicken.id);
assert.equal(a.previewId(),baseChicken.id);
assert.equal(state.plan[dinner].id,breastChicken.id);
assert.equal(history.state.cookTogetherRecipe.pickerSlot,dinner);
click('close-modal');flushHistory();
assert.equal(a.pickerSlot(),dinner);
history.go(1);flushHistory();
assert.equal(a.previewId(),baseChicken.id);
assert.equal(a.previewPortions(),4);
click('close-modal');flushHistory();
assert.equal(state.plan[dinner].id,breastChicken.id);
click('close-picker');flushHistory();
assert.equal(state.plan[dinner].id,breastChicken.id);
console.log('PASS: exact base meal chosen despite existing breast adaptation; Back and Forward retain selection and leave plan unchanged.');

// Per-person display only: metric reference quantities, small measures and
// delicate baking ingredients, without rounding the underlying stock amounts.
{
 const p=sandbox.window.CookRecipePageData;
 const ref=(recipe,ingredient,qty,unit)=>p.personIngredientReference(recipe,ingredient,{qty,unit});
 const ordinary={id:'test-stew',servings:4};
 const stock=['beef-stock','Beef stock',330,'ml','Cupboard'];
 assert.equal(ref(ordinary,stock,82.5,'ml').amount,'85ml');
 assert.equal(ref(ordinary,stock,82.5,'ml').approx,true);
 assert.equal(ref(ordinary,stock,0.25,'litre').amount,'250ml');
 assert.equal(ref(ordinary,stock,100,'ml').approx,false);
 assert.equal(ref(ordinary,['cumin','Ground cumin'],0.25,'tsp').amount,'¼ tsp');
 assert.equal(ref(ordinary,['thyme','Dried thyme'],0.5,'tsp').amount,'½ tsp');
 assert.equal(ref({id:'bakery-cake',mealType:'Bakery'},['flour','Flour'],82.5,'g').amount,'82.5g');
 assert.equal(ref({id:'bakery-cake',mealType:'Bakery'},['baking-powder','Baking powder'],0.25,'tsp').amount,'¼ tsp');
 assert.equal(p.recipeItemMeasure(ordinary,stock,1).qty,82.5);
 assert.equal(p.recipeItemMeasure(ordinary,stock,4).qty,330);
 let checked=0;
 for(const recipe of a.recipes){
   for(const ingredient of recipe.ingredients){
     const m=p.recipeItemMeasure(recipe,ingredient,1), before=JSON.stringify(m);
     const display=p.personIngredientReference(recipe,ingredient,m);
     assert(display.amount && !/NaN|undefined/.test(display.amount),recipe.id+' '+ingredient[0]);
     assert.equal(JSON.stringify(m),before);
     if(/stock$/.test(ingredient[0])&&m.qty>=20&&m.unit==='ml')assert(!/\d\.\d/.test(display.amount),recipe.id);
     checked++;
   }
 }
 console.log('PASS: '+checked+' per-person ingredient references; stock units, spoon fractions, baking precision and unchanged underlying quantities.');
}

// Ingredient reference wording is natural, never exposes internal "whole"
// units, and preserves the exact recipe amount including count fractions.
{
 const p=sandbox.window.CookRecipePageData;
 const r={id:'test-stew',servings:4};
 const phrase=(id,name,qty,unit='whole',label='person')=>p.personIngredientText(r,[id,name],{qty,unit},label);
 assert.equal(phrase('egg','Large eggs',2/5),'two fifths of a large egg per person');
 assert.equal(phrase('lemon','Lemon',1/5),'a fifth of a lemon per person');
 assert.equal(phrase('lime','Lime',.5),'half a lime per person');
 assert.equal(phrase('lemon','Lemon',.25),'a quarter of a lemon per person');
 assert.equal(phrase('eggs','Eggs',.5),'half an egg per person');
 assert.equal(phrase('carrots','Carrots',1),'1 carrot per person');
 assert.equal(phrase('garlic','Garlic cloves',2),'2 garlic cloves per person');
 assert.equal(phrase('beef-stock','Beef stock',82.5,'ml'),'about 85ml per person');
 assert.equal(phrase('cumin','Cumin',.25,'tsp'),'¼ tsp per person');
 assert.equal(phrase('lime','Lime',.5,'whole','meat portion'),'half a lime per meat portion');
 let rows=0;
 for(const recipe of a.recipes)for(const ingredient of recipe.ingredients){
   const measure=p.recipeItemMeasure(recipe,ingredient,1);
   const before=JSON.stringify(measure);
   const line=p.personIngredientText(recipe,ingredient,measure);
   assert.match(line,/per person/i,recipe.id+' '+ingredient[0]);
   assert(!/\b(?:undefined|NaN)\b|\d whole per person|[¼½¾] whole per person/i.test(line),line);
   assert.equal(JSON.stringify(measure),before);
   rows++;
 }
 console.log('PASS: natural portion wording on '+rows+' ingredient rows, count nouns, spoon fractions and unchanged quantity values.');
}
