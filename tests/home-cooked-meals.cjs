const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,removeAttribute:noop,focus:noop});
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
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={canOfferSharedMeal,withCounts,servingCounts,recipes:RECIPES,resolve:recipeById,tasks:guideTasks,render:renderBeginnerTask,shop:shopIngredients,renderHome,renderPlanSlot,openCookReview,saveCookReview,closeCookReview,dismissCookReview,getPage:()=>page,activeReview:()=>!!cookReviewRecipeId,activeGuide:()=>!!guideId,simulateFlow:(next,entry,guide)=>{page=next;recipePage=entry||null;guideId=guide?.id||null;guideDay=guide?.day||null;guideServings=guide?.portions||4;},slotsForDay,planDate,cleanCooked,rows:stockRows,stockRow,cleanInventory,cleanPurchases,recipeStock,needsForPlan,toBuyIngredients,shoppingByMeal,renderShopping,pantryKey,stockNameKey,purchaseIngredient,orderedDays,getState:()=>state,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n};return;const initial=location.hash.slice(1);`);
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
