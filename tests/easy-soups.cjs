// Easy Soups must link to distinct, existing, manageable beginner recipes.
// Run with: node tests/easy-soups.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const app=fs.readFileSync('app.js','utf8');
const source=app.match(/const EASY_SOUP_IDS=new Set\(\[([\s\S]*?)\]\);/);
assert(source,'Easy Soups category not defined');
const selected=[...source[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
assert(selected.length>=5,'Easy Soups should have a useful set of recipes');
assert.equal(new Set(selected).size,selected.length,'Duplicate easy soup option');
assert(app.includes("const RECIPE_SHORTCUTS=['All',...RECIPE_MEAL_TABS,'Easy Soups'];"),'Easy Soups shortcut not on Recipes screen');
assert(!/RECIPE_SHORTCUTS=\[[^\]]*'Easy'\s*[,\]]/.test(app),'Removed Easy shortcut must not return');
assert(app.includes("if(tab==='Easy Soups')return EASY_SOUP_IDS.has(recipe.id.split('~')[0]);"),'Easy Soups filter not connected');
const sandbox={window:{}};vm.createContext(sandbox);
for(const path of ['recipe-catalogue.js','breakfast-options.js','recipe-methods.js','recipes-november.js','meat-recipes.js','everyday-meals.js','sunday-roasts.js'])
  vm.runInContext(fs.readFileSync(path,'utf8'),sandbox,{filename:path});
const recipes=sandbox.window.COOK_RECIPES;
const byId=new Map(recipes.map(r=>[r.id,r]));
for(const id of selected){
  const r=byId.get(id);
  assert(r,'Selected soup missing: '+id);
  assert.match(r.title,/soup|chowder|minestrone/i,id+' does not appear to be a soup');
  assert(r.time>0&&r.time<=45,id+' exceeds beginner collection duration');
  assert(Array.isArray(r.ingredients)&&r.ingredients.length,id+' missing ingredients');
  assert(Array.isArray(r.beginnerTasks)&&r.beginnerTasks.length,id+' missing Cook Along');
  assert(r.beginnerTasks.every(t=>t.instructions?.trim()),id+' has a blank step');
  assert(!r.withdrawn,id+' recipe withdrawn');
}
console.log('PASS: '+selected.length+' distinct Easy Soups, all present, <=45 min, with ingredients and Cook Along steps.');
