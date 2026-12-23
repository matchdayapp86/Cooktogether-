// Regression checks for prep and Cook Along instruction continuity.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = vm.createContext({window:{}});
for (const file of ["recipe-catalogue.js","breakfast-options.js","recipe-methods.js","recipes-november.js","meat-recipes.js","sunday-roasts.js","accompaniments.js","everyday-meals.js","from-scratch-recipes.js","cooking-time-audit.js","chicken-cuts.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context, {filename:file});
}
const recipes = context.window.COOK_RECIPES;
const get = id => { const recipe = recipes.find(r=>r.id===id); assert(recipe,id); return recipe; };
let tasks = 0;
for (const r of recipes) {
  const known = new Set(r.ingredients.map(i=>i[0]));
  const linked = new Set();
  for (const [i,t] of r.beginnerTasks.entries()) {
    const tag = r.id+' step '+(i+1);
    assert(t.instructions?.trim(),tag+' missing instruction');
    assert(t.check?.trim(),tag+' missing completion check');
    assert(Array.isArray(t.tools),tag+' missing equipment list');
    for (const key of t.uses||[]) {
      assert(known.has(key),tag+' unknown ingredient '+key);
      linked.add(key);
    }
    assert(!/^Check that (?:needed|serving|assembling|eaten|golden|softened|tender|cooked|crisp|thickened|fragrant|wilted|risen|elastic|melted|brown(?:ed)?|deeply|lightly|fully|puffed|pourable|comfortable|safe to handle|sweet|richer|glossy|soft|firm|set|piping|steaming|bubbling|just|nearly|moistened)\b/i.test(t.check),tag+' incomplete check: '+t.check);
    if (i) assert.notEqual(t.instructions.trim(),r.beginnerTasks[i-1].instructions.trim(),tag+' repeats previous instruction');
    if (/\bbeaten eggs?\b/i.test(t.instructions) && r.prep?.eggs && /^Measure the amount shown and set it aside/i.test(r.prep.eggs)) {
      assert(r.beginnerTasks.slice(0,i+1).some(stage=>/\b(?:beat|whisk)\b.*\beggs?\b|\bcrack\b.*\bbeat\b/i.test(stage.instructions)),tag+' uses beaten eggs without a preparation action');
    }
    tasks++;
  }
  for (const key of known) assert(linked.has(key),r.id+' ingredient not linked to any task: '+key);
}
const beans = get('lunch-black-bean-quesadillas');
assert.match(beans.prep['black-beans'],/mash.*fork/i);
assert.match(beans.beginnerTasks[0].instructions,/mashed black beans/i);
assert(!beans.beginnerTasks.some(t=>/the sauce is thicker/i.test(t.check)));
for (const id of ["lamb-pea-mint-hand-pies","turkey-sage-meatballs-tomato-orzo","beef-potato-parsnip-pasties","sausage-apple-sage-pastry-rolls","pork-leek-mushroom-puff-pie","crispy-lamb-cutlets-mustard-lemon","oven-crispy-turkey-cutlets","turkey-broccoli-cheddar-turnovers","chicken-carrot-parsley-puff-pie","chicken-sweetcorn-cheddar-pasties","lemon-crumbed-chicken-peas-potatoes","mince-pea-gravy-puff-pie","beef-mushroom-thyme-pasties","beef-parsley-rissoles-mash","pork-apple-carrot-puff-pie","pork-leek-mustard-pasties","pork-sage-rissoles-peas-mash","pork-parsley-crumb-broccoli-potatoes","lamb-leek-thyme-puff-pie","lamb-carrot-rosemary-pasties","lamb-mint-rissoles-carrots-mash","lamb-thyme-crumbed-cutlets-carrots"]) {
  const r=get(id);
  const t=r.beginnerTasks.find(t=>/beaten eggs?/i.test(t.instructions));
  assert(t && /Crack the eggs into.*beat with a fork/i.test(t.instructions),id+' missing egg beating instruction');
  assert(t.tools.some(tool=>/fork/i.test(tool)),id+' missing fork');
}
const chicken=get('chicken-cheddar-quesadillas');
assert(!chicken.beginnerTasks.some(t=>/shredded chicken/i.test(t.instructions)));
assert(chicken.beginnerTasks.some(t=>/cooked chicken strips/i.test(t.instructions)));
console.log('PASS: '+recipes.length+' recipe records, '+tasks+' cooking tasks; ingredient links, repeated steps, nonempty checks and equipment lists and prep regression cases.');

const appSource=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const renderer=appSource.slice(appSource.indexOf('function beginnerIngredientRows('),appSource.indexOf('function renderGlobalBeginnerTimers('));
vm.runInContext(fs.readFileSync(path.join(__dirname,'..','recipe-page-data.js'),'utf8'),context);
const renderRows=new Function('stepTools','esc','recipeItemAmount','stepIngredientLabel',renderer+';return beginnerIngredientRows;')(
  tools=>tools,s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;'),context.window.CookRecipePageData.recipeItemAmount,(_r,_t,i)=>i[1]);
let variantChecks=0,ingredientRows=0;
for (const recipe of recipes) {
  const ids=new Set();
  for (const ing of recipe.ingredients) {
    assert(!ids.has(ing[0]),recipe.id+' duplicate ingredient '+ing[0]);ids.add(ing[0]);ingredientRows++;
    assert(Number.isFinite(ing[2])&&ing[2]>0&&ing[3],recipe.id+' invalid amount '+ing[0]);
    for (const p of recipe.fixedBatch?[recipe.servings]:[1,2,4,6]) {
      const measured=context.window.CookRecipePageData.recipeItemMeasure(recipe,ing,p);
      // Validate the actual displayed measurement without assuming practical rounding is linear.
      assert(Number.isFinite(measured.qty)&&measured.qty>0&&measured.unit,recipe.id+' invalid scaled amount '+ing[0]);
    }
  }
  for(const t of recipe.beginnerTasks)for(const [id,amount] of Object.entries(t.ingredientAmounts||{})){
    const ingredient=recipe.ingredients.find(i=>i[0]===id);
    assert(ingredient&&Number.isFinite(amount)&&amount>0&&amount<=ingredient[2]+1e-7,recipe.id+' invalid explicit step amount '+id);
  }
}
for(const base of ['sunday-roast-chicken','sunday-roast-beef'])for(const mask of [1,2,3,7,15,2047])for(const method of ['','a','m','am']){
  const r=context.window.CookSunday.resolve(base+'~'+mask.toString(36)+(method?'~'+method:''));
  for(const task of r.beginnerTasks.filter(t=>t.ingredientAmounts?.potatoes)){
    assert(task.ingredientStates?.potatoes,r.id+' missing potato state '+task.title);
    for(const p of [2,4,6]){
      const text=renderRows(r,task,p,task.tools);
      const scaled=task.ingredientAmounts.potatoes*p/4;
      assert(text.includes(task.ingredientStates.potatoes),r.id+' missing state in step display '+task.title);
      assert(text.includes(scaled+'g'),r.id+' changed potato quantity '+task.title);
      variantChecks++;
    }
  }
}
console.log('PASS: '+ingredientRows+' ingredient rows and '+variantChecks+' roast-variant step/portion displays.');

// Timing-handoff regressions: a stage that starts a timer must not also
// require the final doneness check before opening the concurrent side stage.
const continuity=[
 ['turkey-sage-meatballs-tomato-orzo',1,2,/simmering/],
 ['cajun-chicken-corn-potato-skillet',1,2,/last batch/],
 ['chicken-olive-cacciatore',4,6,/simmering/],
 ['pork-schnitzel-potatoes',4,7,/timer is running/],
 ['pork-toad-hole',3,6,/timer is running/],
 ['chicken-adobo-rice',4,6,/timer is running/],
 ['chicken-leek-dumpling-supper',0,2,/timer is running/],
 ['beef-mushroom-spoon-dumplings',0,2,/timer is running/],
 ['pork-carrot-sage-dumpling-stew',0,2,/timer is running/],
 ['lamb-leek-spoon-dumpling-stew',0,2,/timer is running/]
];
for(const [id,startIndex,finishIndex,ongoing] of continuity){
 const r=get(id),start=r.beginnerTasks[startIndex],finish=r.beginnerTasks[finishIndex];
 assert.match(start.check,ongoing,id+' starting stage must describe food still cooking');
 assert.match(finish.instructions,/75°C (?:held for|maintained for|for) 30 seconds/,id+' missing final food temperature check');
 assert(finish.tools.some(x=>/thermometer/i.test(x)),id+' missing thermometer on final check');
 assert(r.steps.some(s=>s.includes(finish.instructions)),id+' short method missing final check');
 if(id!=='cajun-chicken-corn-potato-skillet')assert(!/75°C/.test(start.instructions),id+' premature doneness check');
 if(id.includes('dumpling')) assert(finish.instructions.indexOf('75°C')<finish.instructions.indexOf('drop two spoonfuls'),id+' dough added before checking meat');
}
for(const id of ['beef-paprika-goulash','beef-coconut-lemongrass','beef-japanese-style-curry','slow-beef-black-bean','slow-smoky-three-bean']){
 const r=get(id),i=r.beginnerTasks.findIndex(t=>t.title==='Cook the rice');
 assert.match(r.beginnerTasks[i-1].handoff,/fully tender/,id);
 assert.match(r.beginnerTasks[i].instructions,/Keep the (?:finished slow-cooker dish|tender beef and sauce)/,id);
 assert.match(r.beginnerTasks[i].instructions,/packet directions|packet reminder/,id);
}
console.log('PASS: 15 cooking-sequence regressions, including final temperature checks, short-method consistency and rice timing.');

// Exercise the actual displayed instruction scaler, not just the shopping-list
// arithmetic. A recipe total scales; an individual serving or fixed-size pan
// does not. Include odd portions and the app's full selectable range.
const scalingSource=appSource.slice(appSource.indexOf('function scaledInstruction('),appSource.indexOf('const GUIDE_ACTION_BREAK'));
const dishSizeSource=appSource.slice(appSource.indexOf('const OVEN_DISH_LITRES='),appSource.indexOf('function ovenDishNotice('));
vm.runInContext(dishSizeSource+'\n'+scalingSource,context);
const scale=vm.runInContext('scaledInstruction',context);
let renderedTasks=0;
for(const r of recipes)for(const p of r.fixedBatch?[r.servings]:Array.from({length:12},(_,i)=>i+1)){
 for(const t of r.beginnerTasks){
   const s=scale(t.instructions,r,p);
   assert(s.trim()&&!/NaN\b|__PACK\d+__|\bundefined\b/.test(s),r.id+' invalid display at '+p+' portions');
   renderedTasks++;
 }
}
for(const n of [1,2,3,4,6,8,12]){
 const orzo=get('lunch-tomato-pea-feta-orzo');
 assert.match(scale(orzo.beginnerTasks[0].instructions,orzo,n),/125 ml water per portion/);
 const skillet=get('beef-tomato-skillet-eggs');
 assert.match(scale(skillet.beginnerTasks.at(-1).instructions,skillet,n),/Crack one egg into each/);
 const rosti=get('breakfast-crispy-rosti-eggs');
 assert.match(scale(rosti.beginnerTasks.at(-1).instructions,rosti,n),/Put one egg on each rösti/);
 const shakshuka=get('breakfast-smoky-pepper-shakshuka');
 assert.match(scale(shakshuka.beginnerTasks.at(-1).instructions,shakshuka,n),/two eggs per person/);
 const french=get('breakfast-cinnamon-french-toast');
 assert(french.beginnerTasks.some(t=>/up to two slices at a time/.test(scale(t.instructions,french,n))),n+' French toast pan capacity changed');
 const satay=get('beef-pepper-peanut-satay-rice');
 assert.match(scale(satay.beginnerTasks[0].instructions,satay,n),/last batch goes into the pan/);
 const mayo=get('lunch-egg-cress-sandwiches');
 assert.match(scale(mayo.beginnerTasks[0].instructions,mayo,n),/boil the next whole egg/);
}
const base4={servings:4,id:'scaling-regression'};
assert.equal(scale('Use 100 ml stock per portion. Add 1 tsp at a time.',base4,6),'Use 100 ml stock per portion. Add 1 tsp at a time.');
assert.equal(scale('Add 100 ml stock a little at a time.',base4,6),'Add 150ml stock a little at a time.');
assert.equal(scale('Use two eggs for each plate.',base4,6),'Use two eggs for each plate.');
assert.equal(scale('Add 400g tomatoes, 2 eggs and 100ml stock.',base4,6),'Add 600g tomatoes, 3 eggs and 150ml stock.');
for(const id of ['chicken-carrot-yorkshire-dinner','beef-mushroom-yorkshire-pudding-dinner','pork-pea-yorkshire-dinner','lamb-leek-yorkshire-dinner']){
 const r=get(id);
 assert.match(r.beginnerTasks[0].instructions,/Put all the remaining flour into the batter bowl/);
 assert.match(r.beginnerTasks[1].instructions,/flour reserved for the gravy/);
 assert.match(r.prep.eggs,/required fraction/);
 assert.match(r.beginnerTasks[0].handoff,/Check the pudding/);
}
console.log('PASS: '+renderedTasks+' displayed task/portion combinations, per-unit amounts, fixed pan capacity, and split flour checks.');
