// Regression checks for split meat/vegetarian meals. Run: node tests/household-split.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const context = vm.createContext({window:{}});
for (const file of ['recipe-catalogue.js','breakfast-options.js','recipe-methods.js','recipes-november.js','meat-recipes.js']) {
  vm.runInContext(fs.readFileSync(file, 'utf8'), context, {filename:file});
}
vm.runInContext(fs.readFileSync('sunday-roasts.js', 'utf8'), context, {filename:'sunday-roasts.js'});
const kitchen = context.window;
const find = id => kitchen.COOK_RECIPES.find(recipe => recipe.id === id);
const household = kitchen.CookHouseholdMeals;
let checked = 0;
for (const [id, meatKey, gramsEach] of [
  ['three-bean-chilli','beef-mince',125],
  ['lentil-bolognese','beef-mince',125],
  ['veggie-fajitas','chicken-breast',150]
]) {
  const base = find(id);
  assert(base, id+' missing');
  for (let meat = 1; meat <= 12; meat++) {
    for (let vegetarian = 1; vegetarian <= 12; vegetarian++) {
      const recipe = household.resolve(id+'~split-'+meat+'-'+vegetarian, base, value => value);
      assert(recipe, id+' missing mixed variant '+meat+'/'+vegetarian);
      assert.equal(recipe.servings, meat+vegetarian);
      const ingredients = new Map(recipe.ingredients.map(item => [item[0],item]));
      assert.equal(ingredients.size, recipe.ingredients.length, id+' repeated ingredient');
      assert.equal(ingredients.get(meatKey)?.[2], meat*gramsEach, id+' meat amount wrong');
      const titles = recipe.beginnerTasks.map(task => task.title);
      const starch = titles.findIndex(title => /^(?:Meanwhile cook rice|Meanwhile cook spaghetti|Warm the tortillas)/.test(title));
      assert(starch !== -1, id+' starch step missing');
      assert.match(titles[starch+1], /Fry the chicken separately|Cook the beef mince separately/);
      assert.equal(titles.at(-1), 'Serve the vegetarian portions first');
      for (const task of recipe.beginnerTasks) {
        for (const key of task.uses) assert(ingredients.has(key), id+' unknown task ingredient '+key);
      }
      checked++;
    }
  }
}
const stew = find('chicken-root-veg-dumpling-stew');
assert(stew);
for (const root of ['parsnips','carrots','potatoes']) {
  for (let meat = 0; meat <= 12; meat++) {
    for (let vegetarian = 1; vegetarian <= 12; vegetarian++) {
      const id = household.idFor(stew, {meat,vegetarian,root});
      const recipe = household.resolve(id,stew);
      assert(recipe, 'stew variant missing '+id);
      assert.equal(recipe.servings, meat+vegetarian);
      const ingredients = new Set(recipe.ingredients.map(item => item[0]));
      assert.equal(ingredients.size,recipe.ingredients.length);
      if(meat)assert(ingredients.has('chicken-thighs'));
      assert(ingredients.has('veg-stock'));
      const simmer = recipe.beginnerTasks.find(task => /Start the .*stew simmer/.test(task.title));
      assert(simmer,'stew simmer missing');
      const dumplings = recipe.beginnerTasks.find(task => /Add and steam the dumplings/.test(task.title));
      assert(dumplings);
      assert(dumplings.instructions.includes(String(vegetarian*2)+' spoonfuls'));
      for(const task of recipe.beginnerTasks)
        for(const key of task.uses) assert(ingredients.has(key),'unknown stew task ingredient '+key);
      checked++;
    }
  }
}
let roastCount=0, yorkshireCount=0;
for (const base of ['sunday-roast-chicken','sunday-roast-beef']) {
  for (let mask=0; mask<2048; mask++) {
    const roast=kitchen.CookSunday.resolve(base+'~'+mask.toString(36));
    assert(roast,'Sunday roast variant missing: '+base+'/'+mask);
    const titles=roast.beginnerTasks.map(t=>t.title);
    assert.equal(titles.at(-1),'Carve and serve', 'Sunday roast serving step must be last');
    const yorkshire=titles.indexOf('Warm the Yorkshire puddings');
    if(yorkshire!==-1) {
      assert.equal(yorkshire,titles.length-2,'Yorkshire puddings must finish after the other sides: '+base+'/'+mask);
      yorkshireCount++;
    }
    roastCount++;
  }
}
assert.equal(roastCount,4096);
assert.equal(yorkshireCount,2048);
console.log('PASS: '+roastCount+' Sunday roast side selections: Yorkshire puddings immediately before carving in '+yorkshireCount+' configurations.');
console.log('PASS: '+checked+' split-meal variants: quantities, steps, meal coordination and ingredient references.');
