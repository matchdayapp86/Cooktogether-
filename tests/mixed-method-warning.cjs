// Structural regression: generic two-recipe household variants must never claim a
// synchronized finish until recipe-specific timings have been validated.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},
 document:{addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,getElementById:()=>element(),body:element(),createElement:element},
 localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{hash:''},URL,Date};
vm.createContext(sandbox);
for(const match of fs.readFileSync('index.html','utf8').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 const code=(match[1]?fs.readFileSync(match[1].split('?')[0],'utf8'):match[2])
  .replace('const initial=location.hash.slice(1);',
   'window.testApi={recipes:RECIPES,resolve:recipeById,handoff:nextTaskTiming,canOffer:canOfferSharedMeal,withCounts,renderChoices:renderHouseholdMealChoices};return;const initial=location.hash.slice(1);');
 vm.runInContext(code,sandbox);
 sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}
const {recipes,resolve,handoff,canOffer,withCounts,renderChoices}=sandbox.window.testApi;
let checked=0,missing=0,reason=[];
for(const base of recipes){
 if(['Vegetarian','Vegan'].includes(base.category)||base.breakfast||base.sundayRoast||
    sandbox.window.CookHouseholdMeals.supports(base))continue;
 for(const [meat,vegetarian] of [[3,1],[1,3],[6,6]]){
  const recipe=resolve(base.id+'~table-'+meat+'-'+vegetarian);
  if(!recipe){missing++;reason.push(base.id+' '+meat+'/'+vegetarian+' unresolved');continue;}
  assert.equal(canOffer(base),false,base.id+' must not advertise a separate vegetarian meal');
  assert.equal(withCounts(base,{meat,vegetarian}),null,base.id+' must reject a new split');
  assert.equal(recipe.withdrawn,true,recipe.id+' legacy mixed meal must be withdrawn');
  assert.equal(canOffer(recipe),false,recipe.id+' legacy mixed meal must have no split control');
  assert.match(recipe.household.note,/no longer offered/,recipe.id+' must explain removal');
  if(!recipe.household?.separate)continue;
  assert.doesNotMatch(recipe.household.note,/Cook and serve the vegetarian meal first/,recipe.id);
  const cut=recipe.beginnerTasks.findIndex((t,i)=>i>0&&t.part?.recipe!==recipe.beginnerTasks[i-1].part?.recipe);
  assert(cut>0,recipe.id+' has no transition between methods');
  const transition=handoff(recipe,cut-1);
  assert.match(transition,/not a synchronised finish/,recipe.id+' misleading transition');
  checked++;
 }
}
console.log('PASS: '+checked+' legacy mixed-method variants withdrawn, with no new unrelated vegetarian-main offer.'+
 (missing?' '+missing+' variants not resolved for independent review.':''));
if(missing)console.log('Unresolved sample: '+reason.slice(0,15).join('; '));

for(const [id,counts] of [
  ['three-bean-chilli',{meat:3,vegetarian:1}],
  ['lentil-bolognese',{meat:1,vegetarian:3}],
  ['veggie-fajitas',{meat:2,vegetarian:2}],
  ['chicken-root-veg-dumpling-stew',{meat:3,vegetarian:1,root:'parsnips'}],
  ['sunday-roast-chicken',{meat:3,vegetarian:1}],
  ['sunday-roast-beef',{meat:1,vegetarian:3}],
  ['breakfast-full-english',{meat:2,vegetarian:2}]
]){
  const base=resolve(id);
  assert(base,'supported shared-base meal missing '+id);
  assert.equal(canOffer(base),true,id+' must offer same-meal alternatives');
  const mix=withCounts(base,counts);
  assert(mix,id+' split did not resolve');
  assert.equal(mix.household.meat,counts.meat);
  assert.equal(mix.household.vegetarian,counts.vegetarian);
  assert.notEqual(mix.withdrawn,true,id+' valid shared-base mix incorrectly withdrawn');
}
const chops=recipes.filter(r=>/pork.*chop|chop.*pork/.test(r.id));
assert(chops.length,'pork chops example missing');
for(const chop of chops){
  assert.equal(canOffer(chop),false,chop.id+' incorrectly offers vegetarian choice');
  assert.equal(withCounts(chop,{meat:3,vegetarian:1}),null,chop.id+' generated another dinner');
}
console.log('PASS: '+chops.length+' pork-chop recipes blocked; seven supported shared-meal variants remain available.');

// Mixed Full English zero-sausage variants must not gain an unwanted second main.
let breakfastSplits=0;
for(const c of [
 {sausage:0,bacon:2,eggs:1,method:'oven'},
 {sausage:0,bacon:2,eggs:1,method:'bacon-oven'},
 {sausage:0,bacon:0,eggs:2,method:'oven'},
 {sausage:1,bacon:2,eggs:1,method:'oven'},
 {sausage:2,bacon:2,eggs:1,method:'oven-air'},
 {sausage:4,bacon:0,eggs:4,method:'hob'}
]) {
 const id='breakfast-full-english~'+c.sausage+'~'+c.bacon+'~'+c.eggs+'~'+c.method;
 const base=resolve(id);
 assert(base,'Full English choice did not resolve: '+id);
 for(const [meat,vegetarian] of [[3,1],[1,3],[2,2],[0,4],[6,6]]) {
  const split=withCounts(base,{meat,vegetarian});
  assert(split,'Full English split did not resolve: '+id+' '+meat+'/'+vegetarian);
  const items=new Map(split.ingredients.map(i=>[i[0],i[2]]));
  assert.equal(items.size,split.ingredients.length,'duplicate Full English ingredient');
  assert.equal(items.get('vegetarian-sausages'),c.sausage?c.sausage*vegetarian:undefined,
    'vegetarian sausages must follow the chosen per-person count');
  assert.equal(items.get('pork-sausages'),c.sausage&&meat?c.sausage*meat:undefined,
    'meat sausages must follow the chosen per-person count');
  assert.equal(items.get('back-bacon'),c.bacon&&meat?c.bacon*meat:undefined,
    'bacon must only be added for meat eaters');
  assert.equal(items.get('eggs'),c.eggs*(meat+vegetarian)||undefined,
    'eggs must be shared by the whole household');
  assert.equal(items.get('baked-beans'),200*(meat+vegetarian),
    'beans must be shared by the whole household');
  const vegSteps=split.beginnerTasks.filter(t=>t.title==='Cook the vegetarian sausages');
  assert.equal(vegSteps.length,c.sausage?1:0,'vegetarian cooking step must follow selection');
  const stages=split.beginnerTasks.map(t=>t.title);
  assert.equal(stages.at(-1),'Serve the breakfasts','breakfast must end with serving');
  for(const task of split.beginnerTasks)for(const key of task.uses||[])
   assert(items.has(key),'unknown ingredient in Full English step: '+key+' ('+id+')');
  if(!c.sausage){
   assert.doesNotMatch(split.household.note,/Vegetarian sausages · 2 per vegetarian/,
     'mixed Full English zero-sausage substitution silently added sausages');
   assert(!split.beginnerTasks.some(t=>t.uses?.includes('vegetarian-sausages')),
     'no sausage step should refer to a missing ingredient');
  }
  breakfastSplits++;
 }
}
console.log('PASS: '+breakfastSplits+' mixed Full English zero-sausage and quantity/step regressions.');

let breakfastOrder=0, jointMethods=0, combinedOvenMethods=0;
for(const key of ['breakfast-full-english','breakfast-veggie-cooked']){
 for(let sausage=0;sausage<=4;sausage++)for(let bacon=0;bacon<=(key==='breakfast-veggie-cooked'?0:4);bacon++)
 for(let eggs=0;eggs<=4;eggs++)for(const method of ['oven','bacon-oven','hob','air','oven-air']){
  const id=[key,sausage,bacon,eggs,method].join('~');
  const recipe=resolve(id);if(!recipe)continue;
  const titles=recipe.beginnerTasks.map(t=>t.title);
  assert.equal(titles[1],'Slice the mushrooms and tomatoes',id+' should prepare vegetables before meat');
  const firstMeat=titles.findIndex(t=>/^(Cook the sausages|Cook the bacon|Bake the sausages and bacon)/.test(t));
  if(firstMeat!==-1)assert(firstMeat>1,id+' raw meat started before knife prep');
  const intro=handoff(recipe,0);
  assert.match(intro,/vegetables|slice/i,id+' top-level handoff omits early vegetable prep');
  const iBacon=titles.indexOf('Cook the bacon'),iVeg=titles.indexOf('Soften the mushrooms and tomatoes');
  if(iBacon!==-1&&iVeg!==-1){
    assert.match(recipe.beginnerTasks[iBacon].whileCooking||'',/vegetables|Fry the eggs|finish the vegetables/i,id+' bacon and vegetable overlap missing');
    jointMethods++;
  }
  const ovenBoth=recipe.beginnerTasks.find(t=>t.title==='Bake the sausages and bacon');
  if(ovenBoth){assert.match(ovenBoth.whileCooking||'',/Once both trays are in the oven/,id+' lacks oven + hob overlap cue');combinedOvenMethods++;}
  breakfastOrder++;
 }
}
assert(combinedOvenMethods>0,'No combined oven breakfast variants were checked');
assert.equal(breakfastOrder,580);
console.log('PASS: '+breakfastOrder+' Full English and vegetarian breakfast variants have vegetable prep ahead of meat; '+jointMethods+' bacon+veg handoffs checked.');
