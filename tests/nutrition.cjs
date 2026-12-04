const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const context = vm.createContext({window: {}});
vm.runInContext(read('recipe-catalogue.js'), context);
for (const file of ['breakfast-options.js', 'recipe-methods.js', 'recipes-november.js', 'meat-recipes.js', 'sunday-roasts.js', 'everyday-meals.js', 'sauce-options.js', 'nutrition-data.js', 'nutrition.js']) {
  vm.runInContext(read(file), context, {filename: file});
}

const {COOK_RECIPES: recipes, COOK_LEGACY_RECIPES: legacyRecipes, COOK_OPTIONAL_SAUCES: sauces, CookBreakfast, CookNutrition} = context.window;
const {calculate, render} = CookNutrition;
const closeTo = (left, right) => assert(Math.abs(left - right) < 1e-8, left + ' differs from ' + right);

for (const recipe of [...recipes, ...legacyRecipes]) {
  const sauce = sauces[recipe.id];
  const single = calculate(recipe, 1, sauce);
  const doubled = calculate(recipe, 2, sauce);
  assert(single.batch[0] > 0, 'Missing recipe energy: ' + recipe.id);
  if (sauce) assert(single.withSauce[0] > single.batch[0], 'Missing sauce energy: ' + recipe.id);
  for (const line of [...single.ingredients, ...single.extras]) {
    assert(line.entry, 'No reference for ' + recipe.id + ' / ' + line.name);
    assert(line.amount > 0, 'No edible weight for ' + recipe.id + ' / ' + line.name);
    assert(line.values[0] !== null, 'No energy reference for ' + recipe.id + ' / ' + line.name);
    assert(line.values.every(value => value === null || (Number.isFinite(value) && value >= 0)), line.name);
  }
  single.batch.forEach((value, index) => {
    if (value === null) assert.equal(doubled.batch[index], null);
    else if (!recipe.ingredientRoundUp) closeTo(doubled.batch[index], value * 2);
  });
}

const souvlaki = recipes.find(recipe => recipe.id === 'chicken-souvlaki-pittas');
const souvlakiIngredients = portions => Object.fromEntries(calculate(souvlaki, portions).ingredients.map(line => [line.name, line.amount]));
const forThree = souvlakiIngredients(3), forFour = souvlakiIngredients(4);
for (const name of ['Lemon', 'Garlic cloves', 'Cucumber', 'Medium tomatoes']) closeTo(forThree[name], forFour[name]);
closeTo(forThree['Ground cumin'], forFour['Ground cumin'] * 0.75);

const breakfast = recipes.find(recipe => recipe.id === 'breakfast-full-english');
const fewerEggs = CookBreakfast.changed(breakfast, 'eggs', 0);
const original = calculate(breakfast, 4);
const withoutEggs = calculate(fewerEggs, 4);
const eggs = original.ingredients.find(line => line.name === 'Large eggs');
closeTo(original.batch[2] - withoutEggs.batch[2], eggs.values[2]);
const airFryer = CookBreakfast.changed(breakfast, 'method', 'air');
assert.deepEqual(calculate(airFryer, 4).batch, original.batch);

const roast = recipes.find(recipe => recipe.id === 'chicken-roast');
const roastSauce = sauces[roast.id];
const roastResult = calculate(roast, 4, roastSauce);
closeTo(roastResult.withSauce[8], roastResult.batch[8] + roastResult.extras.reduce((sum, line) => sum + line.values[8], 0));
assert.match(render(roast, 4, roastSauce, true, true), /open><summary>Nutrition estimates.*Included in your planned meal/);
assert.match(render(roast, 4, roastSauce, false, false), /Per 100 g.*In one serving/);

const edgeCase = {id: 'unknown', servings: 1, ingredients: [['unknown', '<ingredient>', 10, 'g']]};
const unknown = calculate(edgeCase, 1);
assert(unknown.batch.every(value => value === null));
assert.match(render(edgeCase, 1), /&lt;ingredient&gt;.*Nutrition data unavailable/);

const scaled = {servings: 1, ingredients: [['chickpeas', 'Chickpeas', 1, 'tin'], ['veg-stock', 'Prepared vegetable stock', 0.5, 'litre']]};
const lines = calculate(scaled, 1).ingredients;
assert.equal(lines[0].amount, 240);
assert.equal(lines[1].amount, 500);
for (const [key, [, index, direction]] of Object.entries(CookNutrition.sortOptions)) {
  const ranked = CookNutrition.sortRecipes([edgeCase, ...recipes], key);
  assert.equal(ranked.length, recipes.length + 1);
  assert.match(ranked.find(item => item.recipe === edgeCase).nutritionLabel, /estimate unavailable/);
  let previous = null;
  let hasUnknown = false;
  for (const {recipe, nutritionLabel} of ranked) {
    const batch = calculate(recipe, recipe.servings).batch;
    if (batch[index] === null) {
      hasUnknown = true;
      continue;
    }
    assert(!hasUnknown, key + ' sorted a missing estimate before a known value');
    const current = batch[index] / recipe.servings;
    if (previous !== null) assert((current - previous) * direction >= 0, key + ' out of order');
    assert.match(nutritionLabel, /per serving$/);
    previous = current;
  }
}
console.log('Nutrition checked for ' + recipes.length + ' current recipes, ' + legacyRecipes.length + ' saved-only recipes and ' + Object.keys(sauces).length + ' optional sauces.');

const {CookSunday} = context.window;
for (const full of CookSunday.allTrimmings) {
  const {base, mask: allBits} = full.sundayRoast;
  const defaultRoast = CookSunday.resolve(base);
  assert.equal(defaultRoast.id, base);
  assert.equal(full.ingredients.find(i => i[0] === 'potatoes')[2], 1250);
  for (let mask = 0; mask <= allBits; mask++) {
    const variant = CookSunday.resolve(base + '~' + mask.toString(36));
    assert.equal(variant.sundayRoast.mask, mask);
    assert.equal(CookSunday.resolve(variant.id).sundayRoast.mask, mask);
    const keys = variant.ingredients.map(i => i[0]);
    assert.equal(new Set(keys).size, keys.length);
    const used = new Set(variant.beginnerTasks.flatMap(task => task.uses));
    assert.deepEqual([...used].sort(), [...keys].sort());
    const nutrition = calculate(variant, 3);
    assert(nutrition.batch[0] > 0);
    assert(nutrition.ingredients.every(line => line.entry && line.amount > 0));
  }
  assert.equal(CookSunday.resolve(base + '~' + (allBits + 1).toString(36)), null);
  const onlyMeat = CookSunday.resolve(base + '~0');
  assert.equal(onlyMeat.beginnerTasks.length, 4);
  const gravy = CookSunday.changed(onlyMeat, 'gravy', true);
  assert(gravy.ingredients.some(([id]) => id === 'gravy-granules'));
  assert.equal(CookSunday.changed(gravy, 'gravy', false).id, onlyMeat.id);
}

const sundayChicken = CookSunday.resolve('sunday-roast-chicken');
const dinnerForOne = calculate(sundayChicken, 1);
assert.equal(dinnerForOne.ingredients.find(line => line.name.startsWith('Whole chicken')).amount, 140);
assert.equal(context.window.cookRecipeQuantity(sundayChicken, 'whole-roast-chicken', 1, 1), 1);
assert.equal(context.window.cookRecipeQuantity(sundayChicken, 'whole-roast-chicken', 1, 5), 2);
console.log('Checked all Sunday roast combinations, nutrition, task ingredient coverage and whole chicken scaling.');
