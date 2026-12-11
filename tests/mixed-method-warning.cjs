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
