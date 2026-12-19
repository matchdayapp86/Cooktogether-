// Run from the repo root with node tests/kitchen-regressions.cjs.
// Real application logic and HTML generation. DOM, audio and storage are simulated.
// No browser layout, hardware alarm, deployment or kitchen claims.
const fs=require('fs'),vm=require('vm');
const dummy=new Proxy(function(){},{get:(_,k)=>k==='baseURI'?'https://example.org/':k==='length'?0:k===Symbol.iterator?[][Symbol.iterator].bind([]):k===Symbol.toPrimitive?()=>"":dummy,apply:()=>dummy});
Object.assign(global,{window:global,scrollTo(){},document:dummy,location:{hash:"",search:"",href:"https://example.org/",pathname:'/'},localStorage:{getItem:()=>null,setItem(){}},sessionStorage:{getItem:()=>null,setItem(){}},history:{pushState(){},back(){},state:null,replaceState(){}},addEventListener(){},setInterval(){},setTimeout(){},matchMedia:()=>({matches:false})});
for(const [,p] of fs.readFileSync('index.html','utf8').matchAll(/src="([^"?]+\.js)/g)){
let s=fs.readFileSync(p,'utf8');
if(p==='app.js')s=s.slice(0,s.lastIndexOf('  if(!window.history.state?.cookTogetherRecipe)render();'))+'global.qa={tickBeginnerTimers,dismissBeginnerTimer,recipeCard,buildRecipeCard,renderSettings,replaceSavedKitchen,current:()=>state,defaultState,preparedIngredient,orderedSlots,prepDisplay,openCookReview,saveCookReview,recipeById,needsForPlan,state,load,save,shopIngredients,reconcilePlanDates,applyBulkPantry,toggleFav,canOfferSharedMeal,withCounts,renderShopping,renderPantry,renderPlanner,renderHome,renderRecipes,renderBeginnerTask,recipeItemAmount,validateImport,sauceFor,renderShoppingMeal,setN:n=>guideServings=n,extendBeginnerTimer,shuffledBrowseList,recipeBrowseRank,RECIPES,guideTasks,nextTaskTiming,guideTimerOptions,taskTimerActions,simmerStirAllowed,scaledInstruction,startBeginnerTimer,timers:()=>beginnerTimers};})();';
vm.runInThisContext(s,{filename:p});
}
const {RECIPES,guideTasks,nextTaskTiming,guideTimerOptions,taskTimerActions,simmerStirAllowed}=qa;
let all=RECIPES.map(r=>guideTasks(r).map((t,i)=>[t.title,nextTaskTiming(r,i),guideTimerOptions(r,t,t.instructions).map(o=>[o.seconds,taskTimerActions(r,t,o),simmerStirAllowed(r,t,o)])]));
let j=RECIPES.findIndex(r=>r.id==='beef-cumin-patties-tomato-rice');
const assert=require('assert/strict'), r=RECIPES[j], d=CookRecipePageData, stock=r.ingredients.find(i=>i[0]==='beef-stock')
assert.equal(d.kitchenQuantity(81.25,'ml'),80)
assert.equal(d.kitchenQuantity(325,'ml'),325)
assert.equal(d.kitchenQuantity(2.5,'g'),2.5)
assert.equal(d.kitchenQuantity(1.5,'tsp'),1.5)
assert.deepEqual(all[j].flatMap(x=>x[2].map(o=>o[0])),[240,900,600,300])
for(const [i,s] of [[1,900],[2,600],[2,300]]){let t=r.beginnerTasks[i],o=guideTimerOptions(r,t,t.instructions).find(o=>o.seconds===s);qa.startBeginnerTimer(r,t,i,s,o)}
assert.equal(qa.timers().length,5)
let count=0,ids=new Set();
for(let r of RECIPES)for(let t of guideTasks(r)){
 const opts=guideTimerOptions(r,t,t.instructions)
 for(let o of opts.filter(o=>o.bothSides)){
  count++;ids.add(r.id)
  assert.equal(taskTimerActions(r,t,o)[0].seconds,o.seconds/2)
 }
}
for(const n of [1,2,4,6])for(const r of RECIPES)for(const t of guideTasks(r)){
let s=qa.scaledInstruction(t.instructions,r,n)
let opts=guideTimerOptions(r,t,s)
if(r.id==='beef-cumin-patties-tomato-rice')assert.deepEqual(opts.map(o=>o.seconds),[[],[240,900],[600,300],[]][t.sourceStage])
for(const o of opts)assert.ok(o.seconds>0)
}
for(const n of [1,2,3]){
let prev=qa.timers().map(t=>t.deadline);qa.extendBeginnerTimer(qa.timers()[2].id,n);assert.deepEqual(qa.timers().map((t,i)=>t.deadline-prev[i]),[0,0,n*60000,0,0])
}
let x=qa.shuffledBrowseList([...RECIPES]), y=qa.shuffledBrowseList([...RECIPES]);assert.deepEqual(x.map(r=>r.id),y.map(r=>r.id));let rank=x.map(recipe=>qa.recipeBrowseRank(recipe));assert.deepEqual(rank,[...rank].sort());console.log("order passed",rank.filter(i=>i===1).length)
let htmlCount=0,issues=[],nMeals=0;
for(const r of RECIPES){
 if(r.beginnerTasks?.some(t=>t.handoff))nMeals++;
 const meal={id:r.id,servings:r.servings},single=qa.shopIngredients([meal]),twice=qa.shopIngredients([meal,meal]);
 assert.equal(single.length,twice.length);for(let item of single)assert.equal(twice.find(k=>k.key===item.key).qty,item.qty*2)
 for(let n of [1,4]){
 qa.setN(r.fixedBatch?r.servings:n)
 guideTasks(r).forEach((t,i)=>{
 let h=qa.renderBeginnerTask(r,i)
 if(/NaN|\bundefined\b|\[object Object\]/.test(h))issues.push([r.id,i,h.match(/.{0,33}(?:NaN|\bundefined\b|\[object Object\]).{0,30}/)?.[0]])
 if(t.riceCountdown)assert.ok(h.includes('Start rice timer'),r.id)
 assert(!h.includes('data-seconds="86400"'))
 htmlCount++
 })
 }
}
let v={plan:{'2026-12-15':{id:r.id},'2026-12-16':{id:r.id},'2026-12-17':{id:r.id}},cookAlong:{},cooked:{}}
qa.reconcilePlanDates(v,new Date(2026,11,16));assert.deepEqual(Object.keys(v.plan),['2026-12-16','2026-12-17'])
let x1=qa.shopIngredients([{id:r.id,servings:4}]);qa.state.purchased=x1.slice()
assert.equal(qa.applyBulkPantry(x1,x1.map(i=>i.qty)),x1.length);assert.equal(qa.applyBulkPantry(x1,x1.map(i=>i.qty)),-1)
let memory={};localStorage.setItem=(k,v)=>memory[k]=v;localStorage.getItem=k=>memory[k];qa.toggleFav(r.id);assert(qa.load().favorites.includes(r.id));qa.toggleFav(r.id);assert(!qa.load().favorites.includes(r.id));console.log('fav ok')
let countMixed=0;
for(let r of RECIPES){
 if(qa.canOfferSharedMeal(r))for(const [m,v] of [[1,1],[2,2],[3,1]]){
 let t=qa.withCounts(r,{meat:m,vegetarian:v,root:'parsnips'});assert(t,r.id);assert(!t.household?.separate,r.id)
 qa.setN(m+v);guideTasks(t).forEach((step,i)=>{assert(!nextTaskTiming(t,i).includes('pending'));assert(qa.renderBeginnerTask(t,i))});countMixed++
 }
}
console.log({countMixed})
assert.equal(qa.orderedSlots().length,42)
qa.state.plan[qa.orderedSlots()[2]]={id:r.id,servings:4}
qa.openCookReview(qa.orderedSlots()[2]);qa.saveCookReview();
assert(qa.state.cooked[qa.orderedSlots()[2]])
assert.equal(qa.needsForPlan().length,0)
for (const item of x1)assert.equal(qa.state.inventory[item.key]?.qty||0,0)
for(const rr of RECIPES)if(rr.beginnerTasks.some(t=>t.riceCountdown)){
 assert(/10-minute (?:rice|total)|rice packet timing/.test(rr.steps.join(' ')),rr.id)
 assert(!rr.steps.join(' ').includes('undefined'),rr.id)
}

assert.deepEqual(issues,[])
assert.equal(new Set(RECIPES.map(item=>item.id)).size,RECIPES.length)
for(const screen of ['renderHome','renderPlanner','renderShopping','renderPantry','renderRecipes','renderSettings']){
 const html=qa[screen]();assert(html.length>100,screen);assert(!html.includes('[object Object]'),screen)
}
const soup=qa.recipeById('lunch-ginger-chicken-noodle-soup')
assert.match(soup.steps[0],/75°C for 30 seconds/)
assert.match(qa.renderBeginnerTask(soup,2),/75°C for 30 seconds/)
assert.doesNotMatch(qa.preparedIngredient(soup,soup.ingredients.find(i=>i[0]==='chicken-breast'),2),/400g raw/)
for (const meal of RECIPES)for(const task of guideTasks(meal)){
 if(/\b75°C/.test(task.instructions))assert.match(task.instructions,/30 seconds/,meal.id)
}
// Stop a parent while two other clocks are running. Simulate browser suspension.
const main=qa.timers().find(t=>t.id===r.id+'|1|900')
assert(main)
qa.dismissBeginnerTimer(main.id)
assert(!qa.timers().some(t=>t.id.startsWith(main.id)))
assert.equal(qa.timers().length,3)
const clock=Date.now,after=Math.max(...qa.timers().map(t=>t.deadline))+100
try{
 Date.now=()=>after
 qa.tickBeginnerTimers()
 assert.equal(qa.timers().length,2)
 assert(qa.timers().every(t=>!t.id.includes('|turn-')&&t.alertedAt===t.deadline))
}finally{Date.now=clock}
for(const t of [...qa.timers()])qa.dismissBeginnerTimer(t.id)
// Verify cache output and favourite invalidation.
for(const meal of RECIPES)assert.equal(qa.recipeCard(meal),qa.buildRecipeCard(meal))
qa.toggleFav(r.id);assert.equal(qa.recipeCard(r),qa.buildRecipeCard(r));assert(qa.recipeCard(r).includes('aria-pressed="true"'))
const saved=qa.current(),original=JSON.stringify(saved),storage=localStorage.setItem
assert.throws(()=>qa.validateImport({...saved,plan:[]}))
const sauceRecipe=qa.RECIPES.find(meal=>qa.sauceFor(meal)?.ingredients.length);
assert(sauceRecipe,'At least one recipe has an optional sauce');
const sauceIngredient=qa.sauceFor(sauceRecipe).ingredients[0][0];
const sauceKey=sauceRecipe.id+'|'+sauceIngredient;
const restoredManual=qa.validateImport({...saved,manual:[
 {id:'m-sauce-qa',name:sauceIngredient,qty:'100 g',checked:false,sauceKey},
 {id:'m-sauce-checked',name:sauceIngredient,qty:'50 g',checked:true,sauceKey},
 {id:'ordinary',name:'Bread',qty:'1',checked:false},
 {id:'invalid',name:'Other',qty:'1',checked:false,sauceKey:sauceRecipe.id+'|not a sauce ingredient'}
]}).manual;
assert.equal(restoredManual[0].sauceKey,sauceKey);
assert.equal(restoredManual[1].sauceKey,sauceKey);
assert.equal(restoredManual[1].checked,true);
assert.equal(restoredManual[0].qty,'100 g');
assert(!('sauceKey' in restoredManual[2]));
assert(!('sauceKey' in restoredManual[3]));

localStorage.setItem=()=>{throw Error('Simulated storage full')}
try{
 assert.equal(qa.replaceSavedKitchen(qa.defaultState()),false)
 assert.equal(qa.current(),saved)
 assert.equal(JSON.stringify(qa.current()),original)
}finally{localStorage.setItem=storage}
assert(qa.replaceSavedKitchen(qa.validateImport(JSON.parse(original))))
assert(qa.load().favorites.includes(r.id))
console.log({recipes:RECIPES.length,htmlCount,perSideTimers:count,customHandoffs:nMeals})
console.log('Kitchen regression checks passed')

// General app feedback is available without opening a recipe.
const feedbackSettings=qa.renderSettings();
assert.match(feedbackSettings,/id="settings-feedback"/);
assert.match(feedbackSettings,/Feedback email/);
assert.match(feedbackSettings,/itscookingsimple@gmail\.com/);
assert.match(feedbackSettings,/data-action="general-feedback-email"/);
assert.match(fs.readFileSync('app.js','utf8'),/if\(act==='general-feedback-email'&&feedbackEmail\)\{\s*window\.location\.href='mailto:'\+feedbackEmail/);
console.log('Settings feedback email checks passed');
