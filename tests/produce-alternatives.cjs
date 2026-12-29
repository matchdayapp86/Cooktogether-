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
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={recipes:RECIPES,alternatives:PRODUCE_ALTERNATIVES,foods:ALTERNATIVE_FOODS,variants:produceVariantsFor,produce:produceVariant,catalogue:CATALOGUE,choices:produceChoices,prepNote:prepNoteForStart,recipeHref,applyChoice:applyRecipeChoice,resolve:recipeById,tasks:guideTasks,handoff:nextTaskTiming,prep:prepDisplay,render:renderBeginnerTask,overviewIllustrations,recipesInSelectedTabs,filteredPickerRecipes,recipeResults,suggestedRecipes,renderTonight,renderPantryNearIdeas,setTonight:filter=>tonightFilter=filter,setNutrition:value=>{nutritionSort=value;pickerNutritionSort=value},renderRecipeCategories,renderIngredientExclusions,setIngredientExclusion,recipeAllowedByExclusions,exclusionChoiceLabels,setBrowse:(q,tabs)=>{search=q;selectedRecipeTabs.clear();tabs.forEach(t=>selectedRecipeTabs.add(t));},setPicker:(q,tabs)=>{pickerQuery=q;selectedPickerTabs.clear();tabs.forEach(t=>selectedPickerTabs.add(t));},shop:shopIngredients,reminders:reminderOptions,guideTimerOptions,actions:taskTurnReminders,start:startBeginnerTimer,timers:()=>beginnerTimers,dismiss:dismissBeginnerTimer,getState:()=>state,reload:()=>{state=load();return state},save,toBuyIngredients,shoppingTotal,renderPlanner,renderShopping,renderPantry,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n, extend:extendBeginnerTimer, timerActions:taskTimerActions, simmer:simmerStirAllowed, price:recipeCost, amount:recipeItemAmount, scaled:scaledInstruction, stock:stockRow, dish:ovenDishSize, openReview:openCookReview, saveReview:saveCookReview, reviewUsage:gatherCookReviewUsage,resetNav:()=>{guideClosing=false;finishedCookHomePending=false;}};return;const initial=location.hash.slice(1);`);
 vm.runInContext(code,sandbox);sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}
const a=sandbox.window.testApi,b=sandbox.window.CookBreakfast;
let checks=0, renders=0, pantryReviews=0, count=0;
const totals=[1,2,4,6,8,12];
for(const [id,keys] of Object.entries(a.alternatives)){
  const base=a.resolve(id);assert(base,id+' base missing');
  const variants=a.variants(base);
  assert.equal(variants.length,2**keys.length-1,id+' variant count');
  assert.match(a.choices(base,4),/Ingredient alternatives/);
  assert(!a.choices(base,4).includes(' open>'),id+' options should start collapsed');
  for(const r of variants){
    count++;assert.equal(a.resolve(r.id).id,r.id);
    assert.equal(r.reviewStatus,'Kitchen test pending');
    assert.equal(r.ingredients.length,base.ingredients.length);
    assert.equal(a.tasks(r).length,a.tasks(base).length);
    for(const k of r.produceChoices){
      const f=a.foods[k],old=base.ingredients.find(i=>i[0]===k),row=r.ingredients.find(i=>i[0]===f.id);
      assert(old&&row,id+' ingredient unresolved');assert(!r.ingredients.some(i=>i[0]===k));
      assert.equal(row[3],f.unit);assert(row[2]>0);assert.equal(a.prepNote(r,row),f.prep);
      assert(a.catalogue.some(x=>x.id===f.id&&x.unit===f.unit));
      if(k.startsWith('dried-'))assert.equal(row[2],old[2]);
      if(k.startsWith('fresh-'))assert(row[2]<old[2]);
    }
    for(const p of totals){
      a.setPortions(p);
      const display=a.prep(r,p,[]);assert(!display.includes('undefined'));
      const choices=a.choices(r,p);assert(choices.includes(' open>'));assert(!choices.includes('undefined'));
      const shopping=a.shop([{id:r.id,servings:p}]);
      const double=a.shop([{id:r.id,servings:p},{id:r.id,servings:p}]);
      for(const k of r.produceChoices){
        const f=a.foods[k],ri=r.ingredients.find(i=>i[0]===f.id),stock=a.stock(r,ri,p);
        assert(shopping.some(x=>x.key===stock.key&&Math.abs(x.qty-stock.qty)<1e-8),r.id+' missing shopping '+stock.key);
        assert(!shopping.some(x=>x.id===k),r.id+' original in shopping');
        assert(double.some(x=>x.key===stock.key&&Math.abs(x.qty-2*stock.qty)<1e-8),r.id+' merging failure');
        assert(display.includes(f.name.replace(/&/g,'&amp;')),r.id+' replacement not visible');
        checks++;
      }
      for(const [n,t] of a.tasks(r).entries()){
        const html=a.render(r,n);assert(!html.includes('undefined'),r.id+' task '+n);
        assert(a.handoff(r,n).length>0,r.id+' move on '+n);
        for(const k of t.uses||[])assert(r.ingredients.some(i=>i[0]===k),r.id+' unknown task ingredient '+k);
        for(const key of Object.keys(t.ingredientAmounts||{}))assert(r.ingredients.some(i=>i[0]===key),r.id+' unknown split '+key);
        renders++;
      }
      if(p===2||p===4){
        const kitchen=a.getState();kitchen.inventory={};kitchen.standaloneCooked={};kitchen.cooked={};
        for(const item of shopping) kitchen.inventory[item.key]={...item,qty:item.qty+2};
        const session=Date.now()+'-audit123';
        a.openReview(null,'recipe',r.id,p,session);
        const usage=a.reviewUsage();
        for(const item of shopping)assert(Math.abs(usage.find(i=>i.key===item.key).qty-item.qty)<.011,r.id+' review mismatch '+item.key);
        a.saveReview();assert(a.getState().standaloneCooked[session],r.id+' review missing');
        for(const item of shopping)assert(Math.abs(a.getState().inventory[item.key].qty-2)<.021,r.id+' incorrect pantry deduction '+item.key);
        const once=JSON.stringify(a.getState().inventory);
        a.openReview(null,'recipe',r.id,p,session);a.saveReview();assert.equal(JSON.stringify(a.getState().inventory),once);
        pantryReviews++;history.state=null;a.resetNav();
      }
    }
  }
}
// The selected alternative survives saving and reloading the plan.
const day=new Date().toISOString().slice(0,10)+'-breakfast';
const baseRecipe=a.resolve('everyday-breakfast-pear-ginger-porridge');
const alternate=a.variants(baseRecipe)[0];
const current=a.getState();current.plan={[day]:{id:baseRecipe.id,servings:2}};current.cooked={};current.inventory={};current.standaloneCooked={};
a.show(baseRecipe.id,day);
assert(a.applyChoice(alternate,2,'[data-produce-choice]'));
assert.equal(a.getState().plan[day].id,alternate.id);
assert.equal(a.reload().plan[day].id,alternate.id);
assert(a.shop([a.getState().plan[day]]).some(i=>i.id==='tinned-pears'&&i.qty===160));
assert(a.validate(a.getState()).plan[day].id===alternate.id);
assert(a.recipeHref(alternate.id).includes('?variant=produce-pears'));
assert(a.recipeHref('drink-peach~produce-peaches').includes('drink=drink-peach~produce-peaches'));
a.show(alternate.id,day);assert(a.applyChoice(baseRecipe,2,'[data-produce-choice]'));
assert.equal(a.getState().plan[day].id,baseRecipe.id);
assert(!a.shop([a.getState().plan[day]]).some(i=>i.id==='tinned-pears'));
assert(a.exclusionChoiceLabels.has('ingredient:tinned-pears'));
a.setIngredientExclusion('ingredient:tinned-pears');assert(!a.recipeAllowedByExclusions(alternate));assert(a.recipeAllowedByExclusions(baseRecipe));a.setIngredientExclusion('ingredient:tinned-pears','remove');
assert(!a.resolve('drink-mango-pineapple~produce-pineapple.mango'));
assert(!a.resolve('drink-peach~produce-pineapple'));
assert(!a.resolve('drink-peach~produce-peaches.peaches'));
console.log({recipes:Object.keys(a.alternatives).length,variants:count,quantityChecks:checks,renderedTasks:renders,pantryReviews});
