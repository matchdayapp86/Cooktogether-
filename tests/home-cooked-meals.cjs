const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{history:{state:null,pushState:noop,back:noop},addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{},URL,Date,confirm:()=>true};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={canOfferSharedMeal,withCounts,servingCounts,recipes:RECIPES,resolve:recipeById,tasks:guideTasks,render:renderBeginnerTask,shop:shopIngredients,renderHome,renderPlanSlot,openCookReview,saveCookReview,closeCookReview,slotsForDay,planDate,cleanCooked,rows:stockRows,stockRow,cleanInventory,cleanPurchases,recipeStock,needsForPlan,toBuyIngredients,shoppingByMeal,renderShopping,pantryKey,stockNameKey,purchaseIngredient,orderedDays,getState:()=>state,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n};return;const initial=location.hash.slice(1);`);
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
a.closeCookReview();
assert.match(homeHtml(),homeRow(dinner));
// Confirming the ingredient review actually writes the cooked record and deducts stock.
a.openCookReview(dinner,'guide');
a.saveCookReview();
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
a.saveCookReview();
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
