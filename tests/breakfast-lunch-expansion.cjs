const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const history={state:null,length:1,pushState(v){this.state=v;},replaceState(v){this.state=v;},go:noop,back:noop};
const storage=new Map();
const sandbox={console,confirm:()=>true,history,window:{history,scrollTo:noop,addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{baseURI:"https://example.org/",addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{pathname:"/",hash:"",href:"https://example.org/"},URL,Date};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={recipes:RECIPES,resolve:recipeById,tasks:guideTasks,handoff:nextTaskTiming,prep:prepDisplay,render:renderBeginnerTask,overviewIllustrations,recipesInSelectedTabs,filteredPickerRecipes,recipeResults,suggestedRecipes,renderTonight,renderPantryNearIdeas,setTonight:filter=>tonightFilter=filter,setNutrition:value=>{nutritionSort=value;pickerNutritionSort=value},renderRecipeCategories,renderIngredientExclusions,setIngredientExclusion,recipeAllowedByExclusions,exclusionChoiceLabels,setBrowse:(q,tabs)=>{search=q;selectedRecipeTabs.clear();tabs.forEach(t=>selectedRecipeTabs.add(t));},setPicker:(q,tabs)=>{pickerQuery=q;selectedPickerTabs.clear();tabs.forEach(t=>selectedPickerTabs.add(t));},shop:shopIngredients,reminders:reminderOptions,guideTimerOptions,actions:taskTurnReminders,start:startBeginnerTimer,timers:()=>beginnerTimers,dismiss:dismissBeginnerTimer,getState:()=>state,reload:()=>{state=load();return state},save,toBuyIngredients,shoppingTotal,renderPlanner,renderShopping,renderPantry,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n, extend:extendBeginnerTimer, timerActions:taskTimerActions, simmer:simmerStirAllowed, price:recipeCost, amount:recipeItemAmount, scaled:scaledInstruction, stock:stockRow, dish:ovenDishSize, openReview:openCookReview, saveReview:saveCookReview, reviewUsage:gatherCookReviewUsage,resetNav:()=>{guideClosing=false;finishedCookHomePending=false;}};return;const initial=location.hash.slice(1);`);
 vm.runInContext(code,sandbox);sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}
const a=sandbox.window.testApi,b=sandbox.window.CookBreakfast;
const added=a.recipes.filter(r=>/^everyday-(breakfast|lunch)-/.test(r.id));
assert.equal(added.length,50);
assert.equal(added.filter(r=>r.mealType==='Breakfast').length,25);
assert.equal(added.filter(r=>r.mealType==='Lunch').length,25);
assert(!added.some(r=>r.category==='Turkey'));
const titles=new Set();
for(const r of a.recipes){const key=r.title.trim().toLowerCase();assert(!titles.has(key),'Duplicate recipe title '+r.title);titles.add(key);}
const categoryCounts={};
const nutrition=sandbox.window.CookNutrition;
let tasks=0,timers=0,packetTimers=0,renderedSteps=0,prepScreens=0,stockChecks=0,pantryReviews=0,timerStarts=0,timerEdits=0,temperatureChecks=0;
for(const r of added){
  categoryCounts[r.category]=(categoryCounts[r.category]||0)+1;
  assert.equal(r.servings,4);
  assert(r.time>0 && a.price(r,4)>0,r.id+' missing price or time');
  const nutritionData=nutrition.calculate(r,4);
  assert(nutritionData.ingredients.every(i=>i.entry&&Number.isFinite(i.amount)&&Number.isFinite(i.values[0])),r.id+' missing ingredient nutrition or weight '+JSON.stringify(nutritionData.ingredients.filter(i=>!i.entry||!Number.isFinite(i.amount)||!Number.isFinite(i.values[0]))));
  assert(!r.steps.some(s=>s.includes('centre of the centre')),r.id+' duplicate temperature wording');
  assert(r.ingredients.every(i=>i[0]!=='turkey-mince'&&i[0]!=='turkey-breast'));
  assert.equal(r.steps.length,r.beginnerTasks.length,r.id+' simple instructions not synchronised');
  for(const [index,t] of r.beginnerTasks.entries())assert.equal(r.steps[index],t.instructions,r.id+' simple instructions mismatch');
  // Every deliberately allocated amount must add up to the recipe total.
  for(const i of r.ingredients){
    const divided=r.beginnerTasks.filter(t=>Object.hasOwn(t.ingredientAmounts||{},i[0]));
    if(divided.length>1)assert(Math.abs(divided.reduce((sum,t)=>sum+t.ingredientAmounts[i[0]],0)-i[2])<1e-8,r.id+' invalid split '+i[0]);
  }
  assert.equal(r.reviewStatus,'Kitchen test pending');
  const ids=r.ingredients.map(i=>i[0]),used=new Set();
  assert.equal(ids.length,new Set(ids).size,r.id+' duplicate ingredient');
  for(const i of r.ingredients){assert(i[2]>0&&i[3]&&i[4],r.id+' invalid ingredient '+i[0]);assert(r.prep[i[0]],r.id+' missing prep '+i[0]);}
  for(const portions of [1,2,3,4,6,8,12]){
    a.setPortions(portions);
    const prep=a.prep(r,portions,[]);prepScreens++;
    assert(prep.includes('prep-equipment-title'),r.id+' prep equipment');
    assert(!prep.includes('undefined'),r.id+' prep undefined');
    const shopping=a.shop([{id:r.id,servings:portions}]);
    const twice=a.shop([{id:r.id,servings:portions},{id:r.id,servings:portions}]);
    assert.equal(shopping.length,twice.length);
    for(const i of shopping){assert(Math.abs(twice.find(x=>x.key===i.key).qty-2*i.qty)<1e-8,r.id+' duplicated shopping amount');stockChecks++;}
    assert(a.price(r,portions)>0,r.id+' missing scaled price');
    if(a.dish(r,portions))assert.match(prep,/Suggested capacity:/,r.id+' scaled dish size missing');
    if(portions===2||portions===4){
      const kitchen=a.getState();kitchen.inventory={};kitchen.standaloneCooked={};kitchen.cooked={};
      for(const item of shopping)kitchen.inventory[item.key]={...item,qty:Math.ceil(item.qty*200)/100+1};
      const before=JSON.parse(JSON.stringify(kitchen.inventory));
      const session=Date.now()+'-audit123';
      a.openReview(null,'recipe',r.id,portions,session);
      const usage=a.reviewUsage();
      assert.equal(usage.length,shopping.length,r.id+' pantry review rows missing');
      for(const item of shopping)assert(Math.abs(usage.find(i=>i.key===item.key).qty-item.qty)<.011,r.id+' review mismatch '+item.key);
      a.saveReview();
      const record=a.getState().standaloneCooked[session];assert(record,r.id+' no saved cook review');
      assert.equal(record.used.length,shopping.length,r.id+' missing recorded ingredient');
      for(const item of shopping)assert(Math.abs(a.getState().inventory[item.key].qty-(before[item.key].qty-item.qty))<.021,r.id+' incorrect pantry deduction '+item.key);
      const once=JSON.stringify(a.getState().inventory);
      a.openReview(null,'recipe',r.id,portions,session);a.saveReview();
      assert.equal(JSON.stringify(a.getState().inventory),once,r.id+' correcting record deducted twice');
      pantryReviews++;
      history.state=null;a.resetNav();
    }
    assert(shopping.length&&shopping.every(i=>i.qty>0&&i.name&&i.unit),r.id+' shopping quantities');
    assert.equal(shopping.length,new Set(shopping.map(i=>i.key)).size,r.id+' duplicate shopping row');
    for(const [n,t] of r.beginnerTasks.entries()){
      assert(t.title&&t.instructions&&t.check&&t.tools.length,r.id+' incomplete step '+n);
      assert.equal(t.uses.length,new Set(t.uses).size,r.id+' duplicate step use '+n);
      for(const key of t.uses){assert(ids.includes(key),r.id+' unknown step ingredient '+key);used.add(key);}
      assert(a.handoff(r,n).length>0,r.id+' missing move-on cue '+n);
      const html=a.render(r,n);renderedSteps++;
      assert(html.includes('Do this')&&!html.includes('undefined'),r.id+' invalid rendered step '+n);
      assert(html.includes('beginner-step-needs'),r.id+' no step ingredients/equipment '+n);
      const options=a.guideTimerOptions(r,t,a.scaled(t.instructions,r,portions));
      const shown=Array.from(html.matchAll(/data-action="beginner-start-timer" data-seconds="(\d+)"/g),m=>Number(m[1]));
      assert.deepEqual(shown,Array.from(options,o=>o.seconds),r.id+' mismatched timer controls '+n);
      if(/75°C for 30 seconds/.test(t.instructions)){assert.match(html,/No food thermometer\?/i,r.id+' missing non-thermometer advice');temperatureChecks++;}
      if(/packet (?:cooking time )?minus two minutes/.test(t.instructions)){
        assert(options.every(o=>o.seconds!==120),r.id+' false 2 minute packet timer');
        assert.match(html,/data-action="beginner-packet-timer"/,r.id+' missing packet time control');
      }
      if(portions===4){
        tasks++;timers+=options.length;packetTimers+=(html.match(/data-action="beginner-packet-timer"/g)||[]).length;
        for(const o of options){
          assert(o.seconds>0&&o.seconds<=86400);
          for(const turn of a.timerActions(r,t,o))assert(turn.seconds>0&&turn.seconds<o.seconds,r.id+' invalid action reminder');
          const initial=new Set(a.timers().map(x=>x.id));a.start(r,t,n,o.seconds,o);
          const id=r.id+'|'+n+'|'+o.seconds+(o.idSuffix||'');
          const timer=a.timers().find(x=>x.id===id);assert(timer,r.id+' unable to start timer');
          assert(timer.title&&timer.deadline>Date.now());timerStarts++;
          if(a.simmer(r,t,o))assert(a.timers().some(x=>x.simmerTimerId===id),r.id+' missing simmer stir alert');
          const before=new Map(a.timers().map(x=>[x.id,x.deadline]));
          for(const plus of [1,2,3]){
            const own=a.timers().find(x=>x.id===id).deadline;
            assert(a.extend(id,plus));assert.equal(a.timers().find(x=>x.id===id).deadline,own+plus*60000);
            for(const [key,deadline] of before)if(key!==id)assert.equal(a.timers().find(x=>x.id===key)?.deadline,deadline,r.id+' modified other countdown');
            timerEdits++;
          }
          a.dismiss(id);assert(!a.timers().some(x=>x.id===id||x.simmerTimerId===id||x.id.startsWith(id+'|turn-')));
          assert.deepEqual(Array.from(a.timers().map(x=>x.id)),Array.from(initial));
        }
      }
    }
  }
  for(const key of ids)assert(used.has(key),r.id+' omitted ingredient '+key);
}

// Ingredient exclusions must combine with categories, multiple search terms,
// nutrition and picker results, while leaving saved recipe IDs accessible.
const rules=sandbox.window.CookRecipeSearch;
const choiceLabels=[...a.exclusionChoiceLabels.values()];
assert.equal(new Set(choiceLabels.map(x=>x.toLowerCase())).size,choiceLabels.length,'duplicate exclusion labels');
const allIngredientNames=new Map();
for(const recipe of a.recipes)for(const [id,label] of recipe.ingredients){
 if(!allIngredientNames.has(id))allIngredientNames.set(id,label.replace(/\s*\(optional\)\s*$/i,'').trim());
}
const groupsByName=new Map();
for(const [id,label] of allIngredientNames){const key=label.toLowerCase();if(!groupsByName.has(key))groupsByName.set(key,[]);groupsByName.get(key).push(id);}
let duplicates=0;
for(const ids of groupsByName.values())if(ids.length>1){
 duplicates++;const choice=rules.canonicalExclusion('ingredient:'+ids[0]);
 for(const id of ids){assert.equal(rules.canonicalExclusion('ingredient:'+id),choice);assert(rules.exclusionMatch({ingredients:[[id,allIngredientNames.get(id)]]},choice));}
}
assert(duplicates>0,'duplicate-name test coverage');
const explicitCheese=/cheese|cheddar|parmesan|feta|mozzarella|ricotta|halloumi|paneer|mascarpone|stilton|pesto/i;
assert(a.exclusionChoiceLabels.has('group:cheese'));
const baseline=a.recipesInSelectedTabs().length;
a.setIngredientExclusion('group:cheese');
const without=a.recipesInSelectedTabs();
assert(without.length<baseline&&without.length>0);
for(const recipe of without)assert(!recipe.ingredients.some(i=>explicitCheese.test(i[0]+' '+i[1])),recipe.id+' cheese slipped into results');
assert(without.some(r=>r.ingredients.some(i=>i[0]==='greek-yoghurt')),'cheese must not exclude yoghurt');
assert(without.some(r=>r.ingredients.some(i=>i[0]==='milk')),'cheese must not exclude milk');
assert(without.some(r=>r.id==='everyday-breakfast-blueberry-lemon-pancakes'));
assert(!without.some(r=>r.id==='everyday-breakfast-blueberry-ricotta-toast'));
assert(!without.some(r=>r.id==='lunch-chicken-pesto-spinach-toasties'));
assert(a.resolve('everyday-breakfast-blueberry-ricotta-toast'),'existing saved recipe remains resolvable');
a.setBrowse('', ['Breakfast']);assert(a.recipesInSelectedTabs().every(r=>r.mealType==='Breakfast'&&rules.allowsRecipe(r,['group:cheese'])));
a.setBrowse('cheddar', ['Breakfast']);assert.match(a.recipeResults(),/No recipes found/);
a.setPicker('chicken', ['Lunch']);assert(a.filteredPickerRecipes().every(r=>r.mealType==='Lunch'&&rules.allowsRecipe(r,['group:cheese'])));
a.setIngredientExclusion('ingredient:eggs');
a.setBrowse('',[]);assert(a.recipesInSelectedTabs().every(r=>rules.allowsRecipe(r,['group:cheese','ingredient:eggs'])));
assert.deepEqual(JSON.parse(storage.get('itsCookingSimple.excludedRecipeIngredients')),['group:cheese','ingredient:eggs']);
assert(a.renderRecipeCategories().includes('2 excluded'));
assert(a.renderRecipeCategories(true).includes('picker-exclude-ingredient'));
assert(a.renderRecipeCategories().includes('Exclude ingredients'));
a.setIngredientExclusion('group:cheese','remove');
assert(a.recipesInSelectedTabs().some(r=>r.ingredients.some(i=>i[0]==='cheddar')&&!r.ingredients.some(i=>i[0]==='eggs')));
a.setIngredientExclusion(null,'clear');assert.equal(a.recipesInSelectedTabs().length,baseline);
assert.deepEqual(JSON.parse(storage.get('itsCookingSimple.excludedRecipeIngredients')),[]);
assert(rules.suggest('cheddar',without).every(x=>x.kind!=='recipe'||without.some(r=>r.id===x.value)));
console.log(JSON.stringify({added:added.length,breakfast:25,lunch:25,total:a.recipes.length,categoryCounts,tasks,timers,packetTimers,renderedSteps,prepScreens,stockChecks,pantryReviews,timerStarts,timerEdits,temperatureChecks,excludedCheese:baseline-without.length,cheeseFilterResults:without.length},null,2));
console.log('PASS: breakfast and lunch recipes, all scales, cost/nutrition, shopping/pantry, timers, and ingredient exclusion.');

/* Consistent meals-first ordering in browse, mixed filters, picker and pantry. */
const extraRecipe=r=>r.drink||r.category==='Drinks'||['Smoothies','Milkshakes','Mocktails','Sauces','Dips','Dressings'].includes(r.mealType);
const orderedIds=html=>Array.from(html.matchAll(/<article class="(?:recipe-card|suggest-card)[^"]*"[^>]*data-id="([^"]+)"/g),m=>m[1]);
function assertMealsFirst(ids,label){
 const types=Array.from(ids,id=>!!extraRecipe(a.resolve(id)));
 assert(types.includes(false)&&types.includes(true),label+' fixture needs meals and extras');
 assert(!types.slice(types.indexOf(true)).includes(false),label+' has a meal below an extra');
}
a.getState().useApplianceFilter=false;
a.setBrowse('',[]);
assertMealsFirst(orderedIds(a.recipeResults()),'all recipes');
a.setBrowse('', ['Breakfast','Drinks','Sauces']);
assertMealsFirst(orderedIds(a.recipeResults()),'mixed category filters');
a.setBrowse('', ['Drinks']);
assert(orderedIds(a.recipeResults()).every(id=>extraRecipe(a.resolve(id))));
a.setBrowse('chicken',[]);
const chickenIds=orderedIds(a.recipeResults());
assert(chickenIds.length&&chickenIds.some(id=>!extraRecipe(a.resolve(id))));
a.setPicker('', ['Breakfast','Drinks','Sauces']);
assertMealsFirst(a.filteredPickerRecipes().map(r=>r.id),'mixed picker filters');
a.setBrowse('',[]);
a.setNutrition('protein');
assertMealsFirst(orderedIds(a.recipeResults()),'nutrition-sorted recipes');
a.setNutrition('');
const kitchen=a.getState();kitchen.inventory={};kitchen.servings=4;
for(const r of a.recipes)for(const item of a.shop([{id:r.id,servings:r.fixedBatch?r.servings:4}])){
 kitchen.inventory[item.key]={...item,qty:100000};
}
for(const key of Object.keys(kitchen.inventory))if(/^milk::|^onion::/.test(key))delete kitchen.inventory[key];
const pantryOptions=a.suggestedRecipes();
assertMealsFirst(pantryOptions.map(o=>o.recipe.id),'pantry all ideas');
assertMealsFirst(pantryOptions.filter(o=>o.ready).map(o=>o.recipe.id),'pantry ready');
assertMealsFirst(pantryOptions.filter(o=>o.near&&o.details.some(i=>i.have>0)).map(o=>o.recipe.id),'pantry one or two missing');
for(const filter of ['all','ready','near','pantry']){
 a.setTonight(filter);
 assertMealsFirst(orderedIds(a.renderTonight()),'pantry '+filter+' screen');
}
const preview=Array.from(a.renderPantryNearIdeas(true).matchAll(/data-action="recipe" data-id="([^"]+)"/g),m=>m[1]);
assert(preview.length===3&&preview.every(id=>!extraRecipe(a.resolve(id))),'pantry preview should promote meals');
console.log('PASS: meals precede stand-alone sauces, dips, dressings and drinks in mixed browse, picker and pantry results.');
