const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const c=vm.createContext({window:{}});
for(const name of ['recipe-catalogue','breakfast-options','recipe-methods','recipes-november','meat-recipes','sunday-roasts','accompaniments','everyday-meals','from-scratch-recipes','cooking-time-audit','chicken-cuts','recipe-appliances','nutrition-data','nutrition']){
 vm.runInContext(fs.readFileSync(name+'.js','utf8'),c,{filename:name+'.js'});
}
const w=c.window, cuts=w.CookChickenCuts, household=w.CookHouseholdMeals;
const rows=w.COOK_RECIPES.filter(r=>r.ingredients.some(i=>i[0]==='chicken-thighs'));
assert(rows.length>=20);
let stages=0, familyConfigurations=0;
for(const base of rows){
 const v=cuts.change(base,'breast');
 assert(v,base.id);
 assert.equal(cuts.resolve(v.id),v);
 assert.equal(cuts.change(v,'thighs').id,base.id);
 assert.equal(v.ingredients.find(i=>i[0]==='chicken-breast')[2],base.ingredients.find(i=>i[0]==='chicken-thighs')[2]);
 assert(!v.ingredients.some(i=>i[0]==='chicken-thighs'));
 const keys=new Set(v.ingredients.map(i=>i[0]));
 assert(v.prep['chicken-breast']); assert(!v.prep['chicken-thighs']);
 assert(v.steps.some(s=>/75°C (?:held |maintained )?for 30 seconds/.test(s)));
 for(const t of v.beginnerTasks){
  assert(t.instructions.trim()&&t.check.trim()&&t.tools.length);
  assert(t.uses.every(k=>keys.has(k)),v.id+' '+t.title);
  assert(!/\bthighs?\b/i.test(JSON.stringify([t.title,t.instructions,t.check,t.handoff,t.whileCooking])),v.id+' '+t.title);
  assert.equal(new Set(t.tools).size,t.tools.length);
  stages++;
 }
 for(const n of [1,2,4,8]){
  assert(w.cookRecipeQuantity(v,'chicken-breast',v.ingredients.find(i=>i[0]==='chicken-breast')[2],n)>0);
  assert(w.CookNutrition.calculate(v,n).ingredients.some(i=>i.name==='Boneless skinless chicken breast'&&i.entry));
 }
}
const stew=cuts.resolve('chicken-root-veg-dumpling-stew~breast');
for(const root of Object.keys(household.roots))for(const [meat,vegetarian] of [[1,0],[4,0],[2,2],[1,3],[8,4],[0,4]]){
 const id=household.idFor(stew,{root,meat,vegetarian});
 if(!meat){assert(!id.endsWith('~breast')); continue;}
 const v=cuts.resolve(id);assert(v,id);assert(household.supports(v));
 const counts=household.counts(v,vegetarian?meat+vegetarian:meat);
 assert.equal(counts.meat,meat);assert.equal(counts.vegetarian,vegetarian);assert.equal(counts.root,root);
 assert(!v.ingredients.some(i=>i[0]==='chicken-thighs'));
 if(vegetarian){
  assert.equal(v.ingredients.find(i=>i[0]==='chicken-breast')[2],meat*150);
  assert(v.household.meatIngredients.includes('chicken-breast'));
  assert(v.ingredients.some(i=>i[0]==='veg-stock'));
 }
 assert(cuts.change(v,'thighs').ingredients.some(i=>i[0]==='chicken-thighs'));
 assert(v.beginnerTasks.every(t=>t.uses.every(k=>v.ingredients.some(i=>i[0]===k))));
 familyConfigurations++;
}
console.log('PASS '+rows.length+' active thigh-to-breast recipe swaps, '+stages+' stages and '+familyConfigurations+' stew configurations, portion and nutrition checks.');
