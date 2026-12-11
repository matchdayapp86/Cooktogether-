'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const catalogue=fs.readFileSync(path.join(root,'recipe-catalogue.js'),'utf8');
const script=fs.readFileSync(path.join(root,'sauce-options.js'),'utf8');
const css=fs.readFileSync(path.join(root,'sauce-options.css'),'utf8');
const sandbox={window:{}};
vm.runInNewContext(script,sandbox,{filename:'sauce-options.js'});
const sauces=sandbox.window.COOK_OPTIONAL_SAUCES;
const ids=['crispy-garlic-chicken-crushed-potatoes','chicken-roast','greek-lamb-traybake','dinner-sausage-veg-traybake','pork-schnitzel-potatoes','tuna-pea-fishcakes','beef-burgers-wedges','mushroom-spinach-wellingtons','beef-pepper-skillet','beef-sesame-rice','breakfast-avocado-burritos','breakfast-pepper-potato-hash','breakfast-potato-spinach-frittata','lunch-lemon-chickpea-couscous','bakery-apple-crumble'];
assert.deepEqual(Object.keys(sauces).sort(),ids.sort());
assert.match(html,/<script src="sauce-options\.js\?v=[^"]+"><\/script>/);
assert.match(html,/<link rel="stylesheet" href="sauce-options\.css\?v=[^"]+">/);
for(const marker of ['renderGuideSauceChoice','renderGuideSauceStage','renderRecipeSauceCard','guide-sauce-toggle','sauce-add-shopping','sauceEnabled']){
  assert.ok(app.includes(marker),'Missing UI integration: '+marker);
}
for(const [id,s] of Object.entries(sauces)){
  assert.ok(s.name&&s.steps.length>=3&&s.ingredients.length>=1,'Incomplete sauce: '+id);
  assert.ok(s.sources.length>=1&&s.sources.every(url=>url.startsWith('https://')),'Missing references: '+id);
  assert.ok(s.minutes>0&&s.minutes<=20,'Unrealistic preparation time: '+id);
  for(const [name,amount,unit] of s.ingredients){
    assert.ok(name&&Number.isFinite(amount)&&amount>0&&unit,'Invalid ingredient for '+id);
  }
}

for(const file of ['recipe-catalogue.js','breakfast-options.js','recipe-methods.js','recipes-november.js','meat-recipes.js','sunday-roasts.js','everyday-meals.js']){
  vm.runInNewContext(fs.readFileSync(path.join(root,file),'utf8'),sandbox,{filename:file});
}
const recipes=sandbox.window.COOK_RECIPES;
assert.equal(new Set(recipes.map(r=>r.id)).size, recipes.length);
assert(ids.every(id=>recipes.some(r=>r.id===id)),'Optional sauce assigned to missing recipe');
assert(!Object.keys(sauces).some(id=>['salmon-traybake','fish-pie-cheddar-mash','pork-chops','lamb-koftas','pesto-chicken','chicken-fajitas','chicken-tikka-masala-rice','lentil-cottage-pie','chicken-poondu-milagu-kuzhambu'].includes(id)),'Existing sauce duplicated');
assert(Object.keys(sauces).length===15,'Expected 15 optional sauces');
assert.match(sauces['chicken-roast'].steps.join(' '),/raw chicken/i,'Raw chicken marinade protection missing');
assert.match(catalogue,/"id": "chicken-roast"[\s\S]{0,8500}?"time": 55/,'Original traybake cooking time changed');
assert.ok(css.includes('.optional-sauce-card'));
for(const match of html.matchAll(/<script src="([^"?]+)(?:\?[^"]+)?"><\/script>/g)){
  new vm.Script(fs.readFileSync(path.join(root,match[1]),'utf8'),{filename:match[1]});
}
console.log('Optional sauce data, safe pairing, base timing, UI wiring and JavaScript syntax: PASS ('+ids.length+' additions).');
