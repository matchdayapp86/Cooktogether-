const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{},URL,Date};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={canOfferSharedMeal,withCounts,servingCounts,recipes:RECIPES,resolve:recipeById,tasks:guideTasks,render:renderBeginnerTask,shop:shopIngredients,getState:()=>state,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n};return;const initial=location.hash.slice(1);`);
 vm.runInContext(code,sandbox);sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}
const a=sandbox.window.testApi,b=sandbox.window.CookBreakfast;
assert.equal(a.recipes.filter(r=>r.mealType==='Breakfast').length,36);
assert.equal(new Set(a.recipes.map(r=>r.id)).size,a.recipes.length);
const ids=['breakfast-full-english','breakfast-bacon-sandwich','breakfast-sausage-bap','breakfast-bacon-egg-muffin','breakfast-sausage-egg-muffin','breakfast-veggie-cooked'];
for(const id of ids){
 const r=a.resolve(id);
 for(const method of ['oven','air']){
 const v=b.changed(r,'method',method);assert(v);assert.equal(v.breakfast.method,method);
 assert(!v.steps.some(s=>s.includes(method==='air'?'25–30 minutes, turning':'Cook at 180°C for about 10–15')));
 for(const t of v.beginnerTasks)for(const key of t.uses)assert(v.ingredients.some(i=>i[0]===key),id+': '+key);
 for(let n=0;n<v.beginnerTasks.length;n++)assert(a.render(v,n).includes(v.beginnerTasks[n].title));
 }
}
for(const id of ['breakfast-bacon-sandwich','breakfast-bacon-sandwich~0~2~0~oven','breakfast-bacon-sandwich~0~2~0~air']){
 const r=a.resolve(id);
 assert.deepEqual(Array.from(r.ingredients,i=>i[0]),['back-bacon','bread-slices']);
 const irrelevant=/\b(?:sausages?|eggs?|vegetables?|oven|grill|ovenproof)\b/i;
 assert.match(r.steps[0],r.breakfast.method==='air'?/Use the air fryer for the bacon/:/Use the hob for the bacon/);
 assert.match(r.steps.at(-1),/cooked bacon evenly over half the slices/);
 for(let n=0;n<r.beginnerTasks.length;n++)assert.doesNotMatch(a.render(r,n),irrelevant);
 a.show(id);
 const instructions=elements.app.innerHTML.match(/<ol class="steps-list">([\s\S]*?)<\/ol>/)[1];
 assert.doesNotMatch(instructions,irrelevant);
 assert.match(elements.app.innerHTML,/<option value="air"[^>]*>Air fryer<\/option>/);
 assert.match(elements.app.innerHTML,/<option value="bacon-oven"[^>]*>Oven<\/option>/);
}
const ovenButty=b.changed(a.resolve('breakfast-bacon-sandwich'),'method','bacon-oven');
assert.equal(ovenButty.id,'breakfast-bacon-sandwich~0~2~0~bacon-oven');
assert.match(ovenButty.steps[0],/180°C fan \/ 200°C conventional for the bacon/);
assert.doesNotMatch(ovenButty.steps.join(' '),/\b(?:sausages?|eggs?|hob|air fryer)\b/i);
const ovenMuffin=b.changed(a.resolve('breakfast-bacon-egg-muffin'),'method','bacon-oven');
assert.match(ovenMuffin.steps[0],/oven.*bacon.*hob for the eggs/);
assert.equal(b.changed(ovenMuffin,'bacon','0').breakfast.method,'oven');
const ovenEnglish=b.changed(a.resolve('breakfast-full-english'),'method','bacon-oven');
assert.deepEqual(Array.from(ovenEnglish.beginnerTasks[2].uses),['pork-sausages','back-bacon']);
assert.match(ovenEnglish.steps[2],/sausage tray in by itself for 15 minutes/);
assert.match(ovenEnglish.steps[2],/separate shelf/);
for(const r of [ovenButty,ovenMuffin,ovenEnglish]){
 assert.match(r.steps[r===ovenEnglish?2:1],/thinner rashers for about 10–15 minutes/);
 assert.match(r.steps[r===ovenEnglish?2:1],/thicker rashers for about 12–20 minutes/);
 const guide=a.render(r,r===ovenEnglish?2:1);
 assert.match(guide,/data-seconds="600"[^>]*>[^<]*Check at 10 minutes · Bake thinner rashers \(range 10–15 minutes\) \+ 1 action reminder/);
 assert.match(guide,/data-seconds="720"[^>]*>[^<]*Check at 12 minutes · Bake thicker rashers \(range 12–20 minutes\) \+ 1 action reminder/);
 assert.match(guide,/Turn the bacon at 5 minutes/);
 assert.match(guide,/Turn the bacon at 6 minutes/);
 a.show(r.id);
 assert.match(elements.app.innerHTML,/<ol class="steps-list">.*thinner rashers for about 10–15 minutes.*thicker rashers for about 12–20 minutes/);
}
assert.match(a.render(ovenEnglish,2),/data-seconds="900"[^>]*>[^<]*Start timer · 15 minutes[^<]*sausage tray[^<]*<\/button>/);
const hobEnglish=b.changed(a.resolve('breakfast-full-english'),'method','hob');
assert.match(hobEnglish.steps[0],/Use the hob for the sausages, bacon, eggs/);
assert.match(hobEnglish.steps[2],/Fry for about 15–20 minutes/);
assert.equal(b.changed(hobEnglish,'sausage','0').breakfast.method,'oven');
const sausageBap=a.resolve('breakfast-sausage-bap');
assert.doesNotMatch(sausageBap.steps.join(' '),/\b(?:bacon|eggs?|muffins?|vegetables?|holding dish)\b/i);
assert.match(sausageBap.steps.at(-1),/sausages between the rolls/);
assert.doesNotMatch(b.changed(sausageBap,'method','hob').steps.join(' '),/\b(?:oven|air fryer)\b/i);
const eggMuffin=a.resolve('breakfast-bacon-egg-muffin~0~0~1~air');
assert.doesNotMatch(eggMuffin.steps.join(' '),/\b(?:bacon|sausages?|air fryer|oven)\b/i);
assert.match(eggMuffin.steps.at(-1),/fried eggs between the muffins/);
for(let sausages=0;sausages<=4;sausages++)for(let bacon=0;bacon<=4;bacon++)for(let eggs=0;eggs<=4;eggs++){
 const r=a.resolve(`breakfast-full-english~${sausages}~${bacon}~${eggs}~air`);assert(r);
 for(const [id,n] of [['pork-sausages',sausages],['back-bacon',bacon],['eggs',eggs]])assert.equal(r.ingredients.find(i=>i[0]===id)?.[2]||0,n*4);
 for(const t of r.beginnerTasks)for(const id of t.uses)assert(r.ingredients.some(i=>i[0]===id));
 for(const [quantity,term] of [[sausages,/\bsausages?\b/i],[bacon,/\bbacon\b/i],[eggs,/\beggs?\b/i]]){
  assert.equal(term.test(r.steps.join(' ')),quantity>0,r.id);
 }
}
for(const id of ['breakfast-full-english~9~2~1~air','breakfast-full-english~2~2~1~pressure','breakfast-bacon-sandwich~1~2~0~air','breakfast-bacon-sandwich~0~0~0~air','breakfast-steel-cut-oats~air','breakfast-full-english~2~2~1~air~junk','breakfast-sausage-bap~2~0~0~bacon-oven','breakfast-bacon-egg-muffin~0~0~1~bacon-oven','breakfast-veggie-cooked~2~0~1~hob'])assert(!a.resolve(id),id);
const first='breakfast-full-english~3~1~2~air',second='breakfast-full-english~1~0~1~oven';
a.getState().plan={Monday:{id:first,servings:2},Tuesday:{id:second,servings:4}};a.getState().cooked={};
const shop=a.shop();
assert.equal(shop.find(i=>i.id==='sausages').qty,10);
assert.equal(shop.find(i=>i.id==='back-bacon').qty,2);
assert.equal(shop.find(i=>i.id==='large-eggs').qty,8);
a.getState().favorites=[first];assert(a.favourites().includes(first));
const backup=a.validate({...a.defaults(),version:1,plan:a.getState().plan});assert.equal(backup.plan.Monday.id,first);assert.equal(backup.plan.Tuesday.id,second);
a.show(first,'Monday');assert(elements.app.innerHTML.includes('For 2 people: 6 sausages, 2 bacon rashers, 4 eggs'));
// Real change handler must change only this plan entry and preserve the servings.
listeners.change({target:{hasAttribute:()=>false,dataset:{breakfastChoice:'bacon'},value:'0'}});
assert.equal(a.getState().plan.Monday.id,'breakfast-full-english~3~0~2~air');assert.equal(a.getState().plan.Monday.servings,2);assert.equal(a.getState().plan.Tuesday.id,second);
assert(!a.shop().some(i=>i.id==='back-bacon'));
a.getState().plan.Monday={id:'breakfast-bacon-sandwich',servings:2};
a.show('breakfast-bacon-sandwich','Monday');
listeners.change({target:{hasAttribute:()=>false,dataset:{breakfastChoice:'method'},value:'bacon-oven'}});
assert.equal(a.getState().plan.Monday.id,ovenButty.id);
assert.equal(a.getState().plan.Monday.servings,2);
assert.equal(a.shop().find(i=>i.id==='back-bacon').qty,4);
assert.equal(a.validate({...a.defaults(),version:1,plan:a.getState().plan}).plan.Monday.id,ovenButty.id);
for(const method of ['hob','pressure']){
 const r=a.resolve('breakfast-steel-cut-oats~'+method);assert(r.fixedBatch);assert.equal(r.servings,4);assert.equal(r.ingredients.find(i=>i[0]==='water')[2],720);
 assert.equal(r.steps.some(s=>s.includes('High Pressure for 12 minutes')),method==='pressure');
 if(method==='pressure')assert(r.steps.some(s=>s.includes('Do not quick-release')));
}
for(const r of a.recipes.filter(r=>r.id.startsWith('breakfast-'))){
 assert(r.beginnerTasks.length);for(const t of r.beginnerTasks){assert(t.check&&t.instructions&&t.title);for(const id of t.uses)assert(r.ingredients.some(i=>i[0]===id),r.id+': '+id);}
}
const dinner=a.resolve('sausage-mash-beans'),methods=sandbox.window.CookMethods;
assert.equal(dinner.mealType,'Dinner');
assert.equal(dinner.cookingMethod.selected,'oven');
assert(!a.resolve('sausage-mash-beans~oven'));
assert(!a.resolve('sausage-mash-beans~slow'));
assert(!a.resolve('pork-toad-hole~air'));
assert.equal(methods.controls(a.resolve('pork-toad-hole')),'');
const sides=r=>r.beginnerTasks.filter(t=>!t.uses.includes('pork-sausages')&&t.title!=='Peel and chop the potatoes');
for(const [method,needed] of [['oven','Oven'],['air','Air fryer'],['hob','Non-stick frying pan']]){
 const variant=methods.change(dinner,method);
 assert.deepEqual(variant.ingredients,dinner.ingredients);
 assert.deepEqual(sides(variant).map(t=>t.instructions),sides(dinner).map(t=>t.instructions));
 const index=variant.beginnerTasks.findIndex(t=>t.title==='Start cooking the sausages');
 assert.equal(index,method==='oven'?1:2);
 assert(variant.beginnerTasks[index].tools.includes(needed));
 assert.match(a.render(variant,index),/keep the sausage timer running/);
 a.show(variant.id);
 assert.match(elements.app.innerHTML,/The mash and baked beans cook on the hob/);
 assert(elements.app.innerHTML.includes(`<option value="${method}" selected>`));
}
a.getState().plan={Monday:{id:dinner.id,servings:3}};a.getState().cooked={};
a.show(dinner.id,'Monday');
const dinnerShopping=JSON.stringify(a.shop());
listeners.change({target:{hasAttribute:()=>false,dataset:{cookingMethod:'true'},value:'air'}});
assert.equal(a.getState().plan.Monday.id,'sausage-mash-beans~air');
assert.equal(a.getState().plan.Monday.servings,3);
assert.equal(JSON.stringify(a.shop()),dinnerShopping);
assert.equal(a.validate({...a.defaults(),version:1,plan:a.getState().plan}).plan.Monday.id,'sausage-mash-beans~air');
listeners.change({target:{hasAttribute:()=>false,dataset:{cookingMethod:'true'},value:'oven'}});
assert.equal(a.getState().plan.Monday.id,dinner.id);
listeners.change({target:{hasAttribute:()=>false,dataset:{recipeSide:'true'},value:'gravy'}});
assert.equal(a.getState().plan.Monday.id,'sausage-mash-beans~oven~gravy');
assert.equal(a.getState().plan.Monday.servings,3);
assert.equal(a.shop().find(i=>i.id==='gravy-granules').unit,'tbsp');
assert.equal(a.shop().find(i=>i.id==='gravy-granules').qty,1);
assert(!a.shop().some(i=>i.id==='baked-beans'));
listeners.change({target:{hasAttribute:()=>false,dataset:{cookingMethod:'true'},value:'air'}});
const gravyId='sausage-mash-beans~air~gravy';
assert.equal(a.getState().plan.Monday.id,gravyId);
const gravy=a.resolve(gravyId);
assert.equal(gravy.time,30);
assert.match(gravy.title,/and gravy/);
assert.doesNotMatch(gravy.steps.join(' '),/\bbeans\b/i);
a.setPortions(3);
assert.match(a.render(gravy,3),/210ml of freshly boiled water/);
assert.match(a.render(gravy,3),/1 tbsp[^<]*15g|1tbsp[^<]*15g/);
const gravyKey='Monday|'+gravyId;
const gravyBackup=a.validate({...a.defaults(),version:1,plan:a.getState().plan,cookAlong:{[gravyKey]:{instructionsVersion:29,portions:3,step:4,checked:[0]}}});
assert.equal(gravyBackup.plan.Monday.id,gravyId);
assert.equal(gravyBackup.cookAlong[gravyKey].step,4);
listeners.change({target:{hasAttribute:()=>false,dataset:{recipeSide:'true'},value:'beans'}});
assert.equal(a.getState().plan.Monday.id,'sausage-mash-beans~air');
assert.equal(a.shop().find(i=>i.id==='baked-beans').unit,'tins');
assert.equal(a.shop().find(i=>i.id==='baked-beans').qty,.75);
assert(!a.shop().some(i=>i.id==='gravy-granules'));
console.log('PASS: breakfast quantity combinations; appliance-specific cooking steps and fixed sides; unchanged shopping quantities; backup restore; isolated planned changes; fixed pressure-cooker batch.');

// Exercise the same portion resolver used by the recipe form and saved plans.
for(const recipe of a.recipes){
  if(!a.canOfferSharedMeal(recipe)){assert.equal(a.withCounts(recipe,{meat:2,vegetarian:2}),null,recipe.id);continue;}
  const {root}=a.servingCounts(recipe,recipe.servings);
  for(const [meat,vegetarian] of [[2,2],[12,12],[0,12],[12,0]]){
    const servings=meat+vegetarian;
    const variant=a.withCounts(recipe,{meat,vegetarian,root});
    assert(variant,recipe.id);
    const saved=a.resolve(variant.id);
    assert(saved,variant.id);
    if(saved.fixedBatch)assert.equal(saved.servings,servings,variant.id);
    const split=a.servingCounts(saved,servings);
    assert.equal(split.meat,meat,variant.id);
    assert.equal(split.vegetarian,vegetarian,variant.id);
    const items=a.shop([{id:saved.id,servings}]);
    assert(items.length&&items.every(i=>Number.isFinite(i.qty)&&i.qty>0),variant.id);
    if(meat===2){
      a.show(saved.id);
      a.setPortions(servings);
      assert.match(elements.app.innerHTML,/Vegetarian portions/);
      for(let n=0;n<a.tasks(saved).length;n++)assert(a.render(saved,n),saved.id);
    }
  }
}
console.log('PASS: mixed and single-group counts, shopping quantities and mixed cooking tasks where available across '+a.recipes.length+' recipes.');
