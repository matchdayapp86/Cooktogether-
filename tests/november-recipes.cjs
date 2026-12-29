const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{},URL,Date};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={selectDay:d=>plannerDay=d,recipes:RECIPES,resolve:recipeById,tasks:guideTasks,render:renderBeginnerTask,shop:shopIngredients,stockRow,sauceFor,renderPlanner,picker:(f)=>{selectedPickerTabs.clear();for(const tab of [f].flat())toggleRecipeTab(selectedPickerTabs,tab);pickerQuery="";return filteredPickerRecipes()},browse:(f,q="")=>{selectedRecipeTabs.clear();for(const tab of [f].flat())toggleRecipeTab(selectedRecipeTabs,tab);search=q;return recipeResults()},renderRecipeSearch,taskHeat,taskInternalTemperature,reminders:reminderOptions,actions:taskTurnReminders,start:startBeginnerTimer,timers:()=>beginnerTimers,dismiss:dismissBeginnerTimer,getState:()=>state,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n,guideTimers:guideTimerOptions,withCounts,servingCounts};return;const initial=location.hash.slice(1);`);
 vm.runInContext(code,sandbox);sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}
const a=sandbox.window.testApi,b=sandbox.window.CookBreakfast;

const added=a.recipes.filter(r=>[31,32].includes(r.instructionVersion)),slow=added.filter(r=>r.cookingMethod==='Slow Cooker');
assert.equal(added.length,44);assert.equal(slow.length,14);
for(const cat of ['Chicken','Pork','Beef'])assert.equal(added.filter(r=>r.category===cat&&!r.cookingMethod).length,10);
assert.equal(new Set(a.recipes.map(r=>r.id)).size,a.recipes.length);
assert.equal(new Set(a.recipes.map(r=>r.title.toLowerCase())).size,a.recipes.length);
assert.equal(a.picker('Slow Cooker').length,16);
const browse=a.browse('Slow Cooker');for(const r of slow)assert(browse.includes(r.id));assert(!browse.includes('data-id="chicken-roast"'));
const curryIds = [
  'chickpea-curry', 'paneer-pea-masala', 'roasted-cauliflower-lentils',
  'chicken-tikka-masala-rice', 'chicken-katsu-rice', 'lamb-keema-peas',
  'squash-red-lentil-dhal', 'chicken-poondu-milagu-kuzhambu',
  'beef-coconut-lemongrass', 'beef-japanese-style-curry', 'slow-sweet-potato-chickpea',
  'chicken-lentil-spinach-dhal', 'lamb-rogan-josh-rice', 'mild-butter-chicken-rice',
  'slow-beef-massaman-style', 'pork-sweet-potato-coconut-curry', 'coconut-lamb-spinach-curry', 'coconut-lime-turkey-rice'
];
assert.deepEqual(Array.from(a.picker('Curry'), r => r.id), curryIds);
assert.deepEqual(Array.from(a.browse('Curry').matchAll(/<article[^>]*data-id="([^"]+)"/g), match => match[1]), curryIds);
assert(a.picker('Chicken').some(r => r.id === 'chicken-poondu-milagu-kuzhambu'));
assert(a.picker('Vegetarian').some(r => r.id === 'paneer-pea-masala'));
assert(a.picker('Slow Cooker').some(r => r.id === 'slow-sweet-potato-chickpea'));
const withdrawnId='slow-chicken-lemon-olive';
assert(!a.recipes.some(r=>r.id===withdrawnId));
assert(!a.picker('Slow Cooker').some(r=>r.id===withdrawnId));
assert.doesNotMatch(a.browse('All','lemon, olive and potato chicken'),new RegExp(withdrawnId));
const priorFavourites=a.getState().favorites;
a.getState().favorites=[withdrawnId,withdrawnId+'~breast'];
assert.doesNotMatch(a.favourites(),new RegExp(withdrawnId));
a.getState().favorites=priorFavourites;
for(const id of [withdrawnId,withdrawnId+'~breast']){
 assert(a.resolve(id)?.withdrawn);
 assert.equal(a.validate({...a.defaults(),plan:{Sunday:{id,servings:4}}}).plan.Sunday.id,id);
 a.show(id);
 assert.match(elements.app.innerHTML,/has been withdrawn from the catalogue/);
 assert.match(elements.app.innerHTML,/data-action="add-meal" [^>]*disabled/);
}
assert(!fs.readFileSync('sitemap.xml','utf8').includes('/'+withdrawnId+'/'));
assert.match(fs.readFileSync('recipes/'+withdrawnId+'/index.html','utf8'),/<meta name="robots" content="noindex">/);
const englishFavourites=a.picker('English Favourites');
assert.equal(englishFavourites.length,80);
for(const category of ['Chicken','Beef','Pork','Lamb']){
 assert.equal(englishFavourites.filter(recipe=>recipe.category===category).length,20);
}
assert(englishFavourites.every(recipe=>recipe.time<60&&recipe.firstPrep.length&&recipe.reviewStatus==='Kitchen test pending'));
assert.equal([...a.browse('English Favourites').matchAll(/<article[^>]*data-id="([^"]+)"/g)].length,80);
const kitchenTestedIds = [
  'chicken-roast', 'beef-stew', 'sausage-gnocchi', 'lentil-bolognese', 'three-bean-chilli',
  'ginger-chicken-rice', 'pork-apple-meatballs', 'beef-pepper-skillet', 'chicken-katsu-rice',
  'chicken-souvlaki-pittas', 'lamb-keema-peas', 'slow-chicken-apricot', 'slow-beef-brisket'
];
const testedCards = [...a.browse('All').matchAll(/<article[^>]*data-id="([^"]+)"[^>]*>[\s\S]*?<\/article>/g)]
  .filter(([card]) => card.includes('class="pill kitchen-tested-pill">Kitchen-tested'))
  .map(([, id]) => id);
assert.deepEqual(testedCards.sort(), kitchenTestedIds.sort());
a.show('lamb-keema-peas');
assert.match(elements.app.innerHTML, /class="recipe-test-note">Kitchen-tested[^<]*Optional extra chilli/);
a.show('slow-chicken-apricot');
assert.match(elements.app.innerHTML, /class="recipe-test-note">Kitchen-tested[^<]*couscous[^<]*potato sides still need a kitchen test/);
assert.match(a.browse('All','souvlaki'), /Kitchen-tested \(breast\)/);
a.show('chicken-souvlaki-pittas');
assert.match(elements.app.innerHTML, /Kitchen test pending for the chicken thigh method/);
a.show('chicken-souvlaki-pittas~breast');
assert.match(elements.app.innerHTML, /Kitchen-tested with chicken breast[^<]*18 minutes/);
a.show('chicken-roast~breast');
assert.doesNotMatch(elements.app.innerHTML, /class="recipe-test-note"/);
const cardIds=markup=>Array.from(markup.matchAll(/<article[^>]*data-id="([^"]+)"/g),match=>match[1]);

const chickenDinners=Array.from(a.recipes.filter(r=>r.category==='Chicken'&&(r.mealType||'Dinner')==='Dinner'),r=>r.id);
assert(chickenDinners.length>0);
assert(chickenDinners.length<a.picker('Dinner').length);
assert.deepEqual(cardIds(a.browse(['Dinner','Chicken'])),chickenDinners);
assert.deepEqual(Array.from(a.picker(['Chicken','Dinner']),r=>r.id),chickenDinners);
assert(!chickenDinners.includes('turkey-bbq-meatloaf'));
assert(a.picker(['Dinner','Turkey']).some(r=>r.id==='turkey-bbq-meatloaf'));
const quickChickenDinners=chickenDinners.filter(id=>a.resolve(id).time<=30);
assert.deepEqual(Array.from(a.picker(['Quick','Dinner','Chicken']),r=>r.id),quickChickenDinners);

const broccoliRecipes=a.recipes.filter(r=>r.ingredients.some(i=>/broccoli/i.test(i[1])));
assert(broccoliRecipes.some(r=>!/broccoli/i.test([r.title,r.description,...r.tags].join(' '))));
assert.deepEqual(cardIds(a.browse('All',' BROCCOLI ')),Array.from(broccoliRecipes,r=>r.id));
assert.deepEqual(cardIds(a.browse('Chicken','broccoli')),Array.from(broccoliRecipes.filter(r=>r.category==='Chicken'),r=>r.id));
assert(cardIds(a.browse('All','chicken katsu')).includes('chicken-katsu-rice'));
const broccoliChicken=['ginger-chicken-rice','chicken-adobo-rice','chicken-lemon-caper-piccata','orange-soy-chicken-noodles',
 'buttery-chicken-broccoli-new-potatoes','chicken-broccoli-mustard-potato-tray','family-chicken-broccoli-cheese-bake'];
for(const query of ['broccoli and chicken','broccoli, chicken',' CHICKEN + BROCCOLI ','broccoli & chicken']){
 assert.deepEqual(cardIds(a.browse('All',query)),broccoliChicken);
}
assert.deepEqual(cardIds(a.browse('All','broccoli and chicken stock')),['pork-chops','chicken-lemon-caper-piccata',
 'buttery-chicken-broccoli-new-potatoes','chicken-broccoli-mustard-potato-tray']);
assert.deepEqual(cardIds(a.browse('All','broccoli, chicken, soy sauce')),['ginger-chicken-rice','chicken-adobo-rice','orange-soy-chicken-noodles']);
assert.deepEqual(cardIds(a.browse('Beef','broccoli and chicken')),[]);
assert.deepEqual(cardIds(a.browse('All','broccoli, chocolate')),[]);
assert(cardIds(a.browse('All','Broccoli and cheddar pasta bake')).includes('broccoli-cheddar-pasta-bake'));
const titleWithComma=a.recipes.find(r=>r.title==='Sausage, pepper and potato traybake');
assert(cardIds(a.browse('All',titleWithComma.title)).includes(titleWithComma.id));

const easy=a.picker('Easy');
assert.equal(easy.length,0);
assert.equal(a.picker('Easy Soups').length,0);
assert.equal(cardIds(a.browse('Easy Soups')).length,0);
assert(cardIds(a.browse('All','tomato soup')).includes('tomato-soup-cheese-toasties'));
assert(a.picker('Quick').every(r=>r.time<=30));
assert(cardIds(a.browse('Dinner')).includes('sausage-mash-beans'));

const equipment=sandbox.window.CookAppliances;
for (const r of a.recipes) assert(equipment.needsFor(r).length, 'Missing appliances for '+r.id);
assert.equal(equipment.match(a.resolve('sausage-mash-beans'),['air']),null);
assert.equal(equipment.match(a.resolve('sausage-mash-beans'),['oven']),null);
assert.equal(equipment.match(a.resolve('sausage-mash-beans'),['oven','hob']).id,'sausage-mash-beans');
assert.equal(equipment.match(a.resolve('sausage-mash-beans'),['hob']).id,'sausage-mash-beans~hob');
assert.equal(equipment.match(a.resolve('sausage-mash-beans'),['air','hob','oven']).id,'sausage-mash-beans~air');
assert.equal(equipment.match(a.resolve('breakfast-bacon-sandwich'),['oven']).breakfast.method,'bacon-oven');
assert.equal(equipment.match(a.resolve('breakfast-bacon-egg-muffin'),['air','hob']),null);
assert.equal(equipment.match(a.resolve('breakfast-bacon-egg-muffin'),['air','hob','grill']).breakfast.method,'oven');
assert.equal(equipment.match(a.resolve('breakfast-steel-cut-oats'),['pressure']).breakfast.method,'pressure');
assert.equal(equipment.match(a.resolve('slow-chicken-apricot'),['slow','oven']).id,'slow-chicken-apricot');
assert.equal(equipment.match(a.resolve('slow-beef-black-bean'),['slow']),null);
assert.equal(equipment.match(a.resolve('chicken-roast'),['air']),null);
assert.equal(a.validate(a.defaults()).appliances,null);
assert.deepEqual(Array.from(a.validate({...a.defaults(),appliances:['bad','air','air','hob']}).appliances),['hob','air']);
a.getState().appliances=['air'];
const airBrowse=cardIds(a.browse('All')),airPicker=Array.from(a.picker('All'),r=>r.id);
assert.deepEqual(airBrowse.slice().sort(),airPicker.slice().sort(),'Recipe browsing and picker must offer the same eligible recipes');
const extra=id=>{const r=a.resolve(id);return r.drink||r.category==='Drinks'||['Sauces','Dips','Dressings','Smoothies','Milkshakes','Mocktails'].includes(r.mealType);};
for(const ids of [airBrowse,airPicker]){let seenExtra=false;for(const id of ids){if(extra(id))seenExtra=true;else assert(!seenExtra,id+' appears after an unselected sauce or drink');}}
assert.equal(a.picker('All').filter(r=>r.id.startsWith('sausage-mash')).length,0);
a.getState().appliances=['hob','air'];
assert(a.picker('Quick').some(r=>r.id==='sausage-mash-beans~air'));
a.getState().appliances=[];
const noAppliances=Array.from(a.picker('All'));
assert.deepEqual(noAppliances.map(r=>r.id).sort(),Array.from(a.recipes,r=>equipment.match(r,[])).filter(Boolean).map(r=>r.id).sort());
assert(noAppliances.every(r=>equipment.supports(r,[])));
assert(noAppliances.some(r=>extra(r.id)),'Appliance-free drinks and accompaniments must remain available');
const everydayWithoutAppliances=Array.from(a.picker('Everyday Meals'),r=>r.id);
for(const id of ['ham-cheddar-pickle-baguettes','breakfast-carrot-cinnamon-overnight-oats','breakfast-apple-peanut-pittas','lunch-lemon-chickpea-crunch-pittas'])assert(everydayWithoutAppliances.includes(id),id+' missing from appliance-free meals');
for(const id of ['garlic-mayo-chicken-salad-wraps','falafel-hummus-wraps']){assert(!everydayWithoutAppliances.includes(id),id+' now cooks from raw ingredients');assert(!equipment.supports(a.resolve(id),[]));assert(equipment.supports(a.resolve(id),['hob']));}
assert.deepEqual(everydayWithoutAppliances.slice().sort(),noAppliances.filter(r=>r.tags.includes('Everyday Meals')).map(r=>r.id).sort());
a.getState().useApplianceFilter=false;
assert.equal(a.picker('All').length,a.recipes.length);
a.getState().appliances=null;
a.getState().useApplianceFilter=true;

const everyday = a.picker('Everyday Meals');
assert.equal(everyday.length, 151);
assert.equal(everyday.filter(r => r.mealType === 'Lunch').length, 50);
assert.equal(a.picker('Breakfast').length, 61);
assert.equal(a.picker('Lunch').length, 68);
const panToasties = a.picker('Lunch').filter(r => r.title.startsWith('Pan-fried'));
assert.equal(panToasties.length, 5);
assert(panToasties.every(r => equipment.supports(r, ['hob']) && !equipment.supports(r, ['toaster'])));
assert.equal(everyday.filter(r => r.mealType === 'Dinner' && r.category === 'Vegetarian').length, 22);
assert.deepEqual(cardIds(a.browse('Everyday Meals')), Array.from(everyday, r => r.id));
const mugOmelette = a.resolve('microwave-mug-omelette');
assert.equal(equipment.match(mugOmelette, ['hob']), null);
assert.equal(equipment.match(mugOmelette, ['microwave']).id, mugOmelette.id);
assert.match(a.render(mugOmelette, 1), /data-seconds="45"/);
const gnocchiTray = a.resolve('crispy-gnocchi-veg-traybake');
assert.match(a.render(gnocchiTray, 1), /Turn halfway through at 9 minutes/);
assert(cardIds(a.browse('Everyday Meals', 'tuna and pasta')).includes('tuna-sweetcorn-pasta-salad'));

const {recipeCost} = sandbox.window.CookRecipeCosts;
// Raw and dry ingredients must be priced in the quantities bought, not cooked weights.
for(const [id,grams,price] of [['beetroot',450,2.20],['quinoa',300,3.10]]){
 const reference={id:'cost-reference',servings:2,ingredients:[[id,id,grams,'g','Produce']]};
 assert(Math.abs(recipeCost(reference,2)-price)<1e-9,id+' missing raw ingredient cost');
 assert(Math.abs(recipeCost(reference,4)-price*2)<1e-9,id+' cost scaling');
}
for (const recipe of a.recipes) {
  for (const portions of [1, recipe.servings, 12]) {
    assert(recipeCost(recipe, portions) > 0, 'Missing estimate for ' + recipe.id);
    const sauce = a.sauceFor(recipe);
    if (sauce) assert(recipeCost(recipe, portions, sauce) > recipeCost(recipe, portions), recipe.id);
  }
}
for (const variant of sandbox.window.CookSunday.allTrimmings) {
  assert(recipeCost(variant, 4) > 0, 'Missing roast estimate for ' + variant.id);
}
assert.equal(recipeCost(a.resolve('three-bean-chilli'), 4), 9.4);
assert.equal(recipeCost(a.resolve('bakery-banana-muffins'), 12), recipeCost(a.resolve('bakery-banana-muffins'), 1));
const paprikaChicken = a.resolve('paprika-chicken-chips-beans');
assert.equal(recipeCost(paprikaChicken, 2).toFixed(2), '3.08');
assert.equal(recipeCost(paprikaChicken, 4), recipeCost(paprikaChicken, 2) * 2);
a.getState().plan = {Sunday: {id: paprikaChicken.id, servings: 3}};
assert(a.renderPlanner().includes("<strong>£4.61</strong> estimated"));
a.show(paprikaChicken.id, 'Sunday');
assert.match(elements.app.innerHTML, /Estimated ingredient cost £4\.61 total/);
assert.match(elements.app.innerHTML, /£1\.54 per person/);
a.getState().plan = {};

const methods = sandbox.window.CookMethods;
const jacketRecipes = a.recipes.filter(r => methods.jacketChoices(r).length);
assert.equal(jacketRecipes.length, 9);
for (const base of jacketRecipes) {
  const slow = methods.change(base, 'slow-oven');
  const quick = methods.change(base, 'microwave');
  assert.equal(a.resolve(slow.id).cookingMethod.selected, 'slow-oven');
  assert.equal(methods.change(slow, methods.selectedMethod(base)).id, base.id);
  assert.equal(a.resolve(base.id+'~slow-oven~extra'), undefined);
  assert(slow.time >= 120 && quick.time < slow.time);
  assert(recipeCost(slow, 4) > 0 && recipeCost(quick, 4) > 0);
  assert.match(slow.beginnerTasks[0].instructions, /170°C fan.*105–120 minutes/);
  assert.doesNotMatch(slow.steps.join(' '), /microwave/i);
  assert.match(quick.beginnerTasks[0].instructions, /800 W/);
  assert.match(a.render(slow, 0), /data-seconds="6300"/);
  for (const recipe of [slow, quick]) {
    for (const item of recipe.ingredients) {
      assert(recipe.beginnerTasks.some(stage => stage.uses.includes(item[0])), recipe.id + ' / ' + item[0]);
    }
    const ingredientKeys = new Set(recipe.ingredients.map(item => item[0]));
    assert(recipe.beginnerTasks.every(stage => stage.uses.every(id => ingredientKeys.has(id))));
  }
}
const tunaJacket = a.resolve('tuna-sweetcorn-microwave-jackets');
const slowTuna = a.resolve(tunaJacket.id+'~slow-oven');
assert.match(methods.controls(tunaJacket), /Microwave.*Slow oven/);
assert.equal(equipment.match(tunaJacket, ['oven']).id, slowTuna.id);
assert.equal(equipment.match(slowTuna, ['microwave']).id, tunaJacket.id);
assert.equal(equipment.match(a.resolve('chilli-cheddar-jacket-potatoes'), ['oven']), null);
assert.equal(equipment.match(a.resolve('chilli-cheddar-jacket-potatoes'), ['oven','hob']).id, 'chilli-cheddar-jacket-potatoes~slow-oven');
a.getState().plan = {Sunday: {id: tunaJacket.id, servings: 3}};
a.show(tunaJacket.id, 'Sunday');
listeners.change({target:{hasAttribute:()=>false,dataset:{cookingMethod:'true'},value:'slow-oven'}});
assert.equal(a.getState().plan.Sunday.id, slowTuna.id);
assert.equal(a.getState().plan.Sunday.servings, 3);
assert.equal(a.validate({...a.defaults(), plan:a.getState().plan}).plan.Sunday.id, slowTuna.id);
assert.equal(a.shop().find(item => item.id === 'olive-oil')?.qty, 0.5);
listeners.change({target:{hasAttribute:()=>false,dataset:{cookingMethod:'true'},value:'microwave'}});
assert.equal(a.getState().plan.Sunday.id, tunaJacket.id);
assert(!a.shop().some(item => item.id === 'olive-oil'));

// Test the combined shopping list against each canonical ingredient at its original yield.
// Dedicated shopping tests independently check conversions and alias identities.
function assertShoppingScale(recipe,portions,shopping){
 const expected=new Map();
 for(const ingredient of recipe.ingredients){
  if(ingredient[4]==='Kitchen'||ingredient[5])continue;
  const base=a.stockRow(recipe,ingredient,recipe.servings);
  const scaled=a.stockRow(recipe,ingredient,portions);
  assert.equal(scaled.key,base.key,recipe.id+' unstable shopping identity');
  assert(Math.abs(scaled.qty-base.qty*(recipe.fixedBatch?1:portions/recipe.servings))<1e-8,recipe.id+' ingredient portion scaling: '+base.key);
  const prior=expected.get(base.key)||0;expected.set(base.key,prior+scaled.qty);
 }
 assert.equal(shopping.length,expected.size,recipe.id+' shopping item count');
 for(const [key,qty] of expected){const item=shopping.find(row=>row.key===key);assert(item,recipe.id+' missing '+key);assert(Math.abs(item.qty-qty)<1e-8,recipe.id+' combined quantity '+key);}
}
for (const r of everyday) {
  assert.equal(r.servings, /^(?:family-|everyday-(?:breakfast|lunch)-)/.test(r.id) ? 4 : 2);
  assert.equal(r.reviewStatus,r.fromScratch?'From-scratch method updated · Kitchen test pending':'Kitchen test pending');
  assert(r.firstPrep.length > 0);
  const ingredients = r.ingredients.map(([key]) => key).sort();
  assert.deepEqual(Object.keys(r.prep).sort(), Array.from(ingredients));
  assert.deepEqual([...new Set(r.beginnerTasks.flatMap(task => task.uses))].sort(), Array.from(ingredients));
  for (const portions of [1, 2, 4]) {
    a.setPortions(portions);
    for (let index = 0; index < r.beginnerTasks.length; index++) {
      const markup = a.render(r, index);
      assert.match(markup, /Do this/);
      assert.doesNotMatch(markup, /undefined/);
    }
    a.getState().plan = {Monday: {id: r.id, servings: portions}};
    const shopping = a.shop();
    assertShoppingScale(r,portions,shopping);
  }
}

assert.match(a.renderRecipeSearch(),/Search by recipe name or ingredients[^<]*broccoli and chicken[^<]*<\/p>.*aria-describedby="recipe-search-hint"/);


let missingNutrition=new Set();
for(const r of added){
 assert(r.ingredients.every(i=>i[2]>0&&Number.isFinite(i[2])));
 assert(r.beginnerTasks.length>=5);
 assert.equal(r.reviewStatus.startsWith('Kitchen-tested'),['slow-chicken-apricot','slow-beef-brisket'].includes(r.id));
 assert.equal(r.steps.join('|'),r.beginnerTasks.map(t=>t.instructions).join('|'));
 for(const n of (r.fixedBatch?[4]:[1,2,4,6])){
  a.setPortions(n);for(let index=0;index<r.beginnerTasks.length;index++){const html=a.render(r,index);assert(!html.includes('undefined'));assert(html.includes('Do this'));}
  const nutrition=sandbox.window.CookNutrition.calculate(r,n);
  assert(nutrition.batch.every(x=>x===null||Number.isFinite(x)));
  for(const i of nutrition.ingredients)if(!i.entry||i.amount===null)missingNutrition.add(i.name);
 }
 a.getState().plan={Monday:{id:r.id,servings:4}};a.getState().cooked={};
 assertShoppingScale(r,4,a.shop());
 if(r.fixedBatch){
  assert(r.batchNote.includes('four'));assert(r.beginnerTasks[0].instructions.includes('minimum and maximum'));
  const cooking=r.beginnerTasks.find(t=>t.title==='Cook on LOW');assert(cooking);assert(cooking.instructions.includes('Do not use WARM'));
  assert(a.reminders(cooking.instructions).some(t=>t.seconds===(r.category==='Chicken'||r.category==='Vegetarian'?21600:28800)));
 }
}
console.log('PASS: 30 distinct standard recipes + 14 slow-cooker recipes; browse/picker, step rendering at portions, shopping, fixed batches and long timers.');
console.log('Nutrition references not yet available for: '+[...missingNutrition].join(', '));

async function verifyChickenCuts(){
 const cuts=sandbox.window.CookChickenCuts;
 const originals=[...a.recipes,...sandbox.window.COOK_LEGACY_RECIPES].filter(cuts.supports);
 assert.equal(originals.length,[...a.recipes,...sandbox.window.COOK_LEGACY_RECIPES].filter(r=>r.ingredients.some(i=>i[0]==="chicken-thighs")).length);
 assert(a.recipes.filter(r=>r.ingredients.some(i=>i[0]==="chicken-thighs")).every(cuts.supports));
 assert.equal(cuts.change(a.resolve('chicken-fajitas'),'breast'),null);
 for(const original of originals){
  const variant=cuts.change(original,'breast');
  assert(variant,original.id+' missing breast option');
  assert.equal(a.resolve(variant.id),variant);
  assert.equal(cuts.change(variant,'thighs'),original);
  assert.deepEqual(Array.from(equipment.needsFor(variant),xs=>Array.from(xs)),Array.from(equipment.needsFor(original),xs=>Array.from(xs)));
  const ingredient=variant.ingredients.find(i=>i[0]==='chicken-breast');
  assert.equal(ingredient[2],original.ingredients.find(i=>i[0]==='chicken-thighs')[2]);
  assert.equal(ingredient[3],'g');
  if(!original.withdrawn)for(const portions of variant.fixedBatch?[variant.servings]:[2,4]){
   const shop=a.shop([{id:variant.id,servings:portions}]);
   assert(!shop.some(i=>i.id==='chicken-thighs'));
   assert.equal(shop.find(i=>i.id==='chicken-breast').qty,ingredient[2]*portions/variant.servings);
  }
  assert(!/\bthighs?\b/i.test(JSON.stringify([variant.ingredients,variant.prep,variant.beginnerTasks,variant.safety])));
  assert(variant.steps.some(step=>/75°C for 30 seconds/.test(step)));
  assert.equal(variant.steps.join('|'),variant.beginnerTasks.map(t=>t.instructions).join('|'));
  a.setPortions(variant.fixedBatch?4:3);
  for(const [n,t] of variant.beginnerTasks.entries()){
   assert(t.uses.every(key=>variant.ingredients.some(i=>i[0]===key)),variant.id+': '+t.title);
   assert(a.render(variant,n).includes('Do this'));
  }
  const nutrition=sandbox.window.CookNutrition.calculate(variant,variant.servings);
  assert(nutrition.ingredients.some(i=>i.name==='Boneless skinless chicken breast'&&i.entry));
  if(variant.fixedBatch){
   assert.equal(variant.servings,4);
   const slowCook=variant.beginnerTasks.find(t=>t.title==='Cook the breast on LOW');
   assert(a.reminders(slowCook.instructions).some(o=>o.seconds===18000));
   assert(!slowCook.instructions.includes('6 hours'));
  }
 }
 for (const id of ['chicken-souvlaki-pittas','chicken-souvlaki-pittas~breast']){
  const souvlaki=a.resolve(id);
  a.setPortions(3);
  assert.match(a.render(souvlaki,0),/Lemon<\/strong><span class="ingredient-usage">Zest and half the juice/);
  assert.match(a.render(souvlaki,0),/fine grater .* yellow outer skin of the lemon/);
  assert.match(a.render(souvlaki,0),/Ground cumin<\/strong><span>¾ tsp/);
  assert.doesNotMatch(a.render(souvlaki,2),/<strong>Lemon<\/strong>/);
  const yoghurtTask=a.render(souvlaki,3);
  assert.match(yoghurtTask,/Lemon<\/strong><span class="ingredient-usage">Juice saved in Task 1/);
  assert.match(yoghurtTask,/Cucumber<\/strong><span>½<\/span>/);
  assert.match(yoghurtTask,/large holes of a box grater.*With clean hands, squeeze the grated cucumber a small handful at a time over the sink.*Stir the cucumber shreds into the yoghurt/);
  assert.doesNotMatch(yoghurtTask,/tea towel/i);
  assert.doesNotMatch(souvlaki.prep.cucumber,/tea towel/i);
  a.setPortions(8);
  assert.match(a.render(souvlaki,3),/Cucumber<\/strong><span>1<\/span>/);
  a.setPortions(3);
  assert.match(a.render(souvlaki,1),/class="btn btn-sm beginner-timer-start" data-action="beginner-start-timer" data-seconds="1800"/);
  assert.match(a.render(souvlaki,5),/Heat: <strong>200°C fan<\/strong>/);
  const chickenCheck=a.render(souvlaki,8);
  assert.match(chickenCheck,/<h3>Check the chicken is cooked<\/h3>/);
  assert.match(chickenCheck,/Internal temperature <strong>75°C for 30 seconds<\/strong>/);
  assert.match(chickenCheck,/Wait for the baking timer to reach the first check/);
  assert.doesNotMatch(chickenCheck,/Heat: <strong>75°C/);
  assert.match(chickenCheck,/id="guide-task-amounts"[^>]*aria-label="Equipment needed/);
  assert.doesNotMatch(a.render(souvlaki,7),/Internal temperature/);
  a.getState().plan={Monday:{id,servings:3}};
  const amounts=Object.fromEntries(a.shop().map(i=>[i.id,i.qty]));
  assert.equal(amounts.lemon,1);
  assert.equal(amounts.garlic,3);
  assert.equal(amounts.cucumber,.5);
  assert.equal(amounts.cumin,.25);
 }

 const mixed='Bake at 200°C for 20 minutes, then check the centre reaches 75°C for 30 seconds.';
 assert.equal(a.taskHeat(mixed),'200°C');
 assert.equal(a.taskInternalTemperature(mixed),'75°C for 30 seconds');
 assert.equal(a.taskHeat('Cook to 75°C for 30 seconds in the centre.'),null);
 assert.equal(a.taskInternalTemperature('Confirm 75°C held for 30 seconds with a clean thermometer.'),'75°C for 30 seconds');
 assert.equal(a.reminders('Confirm 75°C held for 30 seconds with a clean thermometer.').length,0);
 const tray=a.resolve('chicken-roast~breast');
 const roast=tray.beginnerTasks.find(t=>t.title==='Roast the chicken breasts');
 assert.equal(a.actions(tray,roast,900)[0].title,'Turn the vegetables');
 assert(a.sauceFor(tray));

 const stew=a.resolve('chicken-root-veg-dumpling-stew~breast');
 const family=a.withCounts(stew,{meat:2,vegetarian:2,root:'potatoes'});
 assert.equal(family.id,'chicken-root-veg-dumpling-stew~family-2-2-potatoes~breast');
 assert.equal(a.resolve(family.id),family);
 assert.equal(a.shop([{id:family.id,servings:4}]).find(i=>i.id==='chicken-breast').qty,300);
 assert(!a.shop([{id:family.id,servings:4}]).some(i=>i.id==='chicken-thighs'));
 assert.equal(a.servingCounts(family,4).vegetarian,2);
 assert.equal(a.servingCounts(family,4).root,'potatoes');
 for(const recipe of [stew,family]){
  assert.deepEqual(Array.from(a.guideTimers(recipe,recipe.beginnerTasks[1],recipe.beginnerTasks[1].instructions),x=>x.seconds),[1200]);
  assert.deepEqual(Array.from(a.guideTimers(recipe,recipe.beginnerTasks[3],recipe.beginnerTasks[3].instructions),x=>x.seconds),[900]);
 }
 const state=a.getState();
 state.plan={Monday:{id:'chicken-roast',servings:3,sauceEnabled:true}};state.cooked={};
 a.show('chicken-roast','Monday');
 assert.match(elements.app.innerHTML,/value="thighs" selected/);
 await listeners.change({target:{hasAttribute:()=>false,dataset:{chickenCut:'true'},value:'breast'}});
 assert.equal(state.plan.Monday.id,tray.id);
 assert.equal(state.plan.Monday.servings,3);
 assert.equal(state.plan.Monday.sauceEnabled,true);
 assert.equal(a.shop().find(i=>i.id==='chicken-breast').qty,525);
 assert(!a.shop().some(i=>i.id==='chicken-thighs'));
 assert.match(elements.app.innerHTML,/value="breast" selected/);
 a.selectDay('Monday');
 assert.match(a.renderPlanner(),/Chicken breast ·/);
 assert.equal(a.validate(state).plan.Monday.id,tray.id);
 await listeners.change({target:{hasAttribute:()=>false,dataset:{chickenCut:'true'},value:'thighs'}});
 assert.equal(state.plan.Monday.id,'chicken-roast');
 assert.equal(a.shop().find(i=>i.id==='chicken-thighs').qty,525);

 a.show('chicken-roast');
 await listeners.change({target:{hasAttribute:()=>false,dataset:{chickenCut:'true'},value:'breast'}});
 assert.equal(state.plan.Monday.id,'chicken-roast');
 assert.match(elements.app.innerHTML,/guide-start" data-id="chicken-roast~breast"/);
 console.log('PASS: all '+originals.length+' chicken breast methods, portion scaling, nutrition, appliance filters, Cook Along, backup and planned chicken swaps.');
}
verifyChickenCuts().catch(error=>{console.error(error);process.exitCode=1;});
