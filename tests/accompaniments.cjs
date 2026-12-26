const assert = require('node:assert/strict');
global.window={COOK_RECIPES:[]};
require('../accompaniments.js');
const recipes=window.COOK_RECIPES;
for(const [group,count] of Object.entries({Sauces:6,Dips:5,Dressings:5,Smoothies:10,Milkshakes:10,Mocktails:10})){
  assert.equal(recipes.filter(r=>r.mealType===group).length,count);
}
for(const r of recipes){
  const keys=r.ingredients.map(i=>i[0]);
  const used=r.beginnerTasks.flatMap(t=>t.uses);
  assert.deepEqual(used.sort(),keys.sort(),r.id);
  assert.ok(keys.every(k=>r.prep[k]));
  assert.ok(r.beginnerTasks.every(t=>t.check && t.tools.length && t.tools.every(x=>r.accompanimentTools.includes(x))));
  assert.ok(r.ingredients.every(i=>i[2]>0 && i[3]));
  assert.ok(r.cost>0 && r.servings===(r.id.startsWith("drink-")?1:4),r.id+" original yield");
}
console.log('Verified standalone recipes:',recipes.length);
