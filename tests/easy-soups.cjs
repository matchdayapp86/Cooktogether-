// The removed Easy Soups menu must stay hidden, but its recipes remain.
// Run with: node tests/easy-soups.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const app=fs.readFileSync('app.js','utf8');
const selected=['tomato-soup-cheese-toasties','dinner-red-lentil-soup','lunch-leek-potato-soup','lunch-carrot-coriander-soup','lunch-ginger-chicken-noodle-soup','chicken-cabbage-potato-soup','pork-cabbage-potato-soup','sausage-minestrone-pasta'];
assert(!app.includes("'Easy Soups'"),'Removed Easy Soups shortcut or collection must not return');
assert(!/RECIPE_SHORTCUTS=\[[^\]]*'Easy'\s*[,\]]/.test(app),'Removed Easy shortcut must not return');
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
console.log('PASS: '+selected.length+' original soup recipes, all present, <=45 min, with ingredients and Cook Along steps.');
