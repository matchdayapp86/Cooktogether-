const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),s={window:{},document:{addEventListener(){}}};vm.createContext(s);
for(const file of ['assets/techniques/catalog.js','assets/techniques/catalog-extra.js','illustration-ui.js','illustration-action-matching.js','illustration-task-matching.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),s);
const api=s.window.CookIllustrations;
const pictures=new Set(['simmer','soften','mash','spinach','potato-boil','brown-mince','brown-pieces','drain','roast','probe','reduce','pasta','rice','noodles','mushrooms','roux','milk-sauce']);
const selected=(actions,context={})=>api.selectTaskActions(actions.join(' '),actions,context).map(keys=>[...keys].filter(k=>pictures.has(k)));
for(const [actions,context,expected] of [
 [['Bring the sauce to a gentle simmer.','While the sauce simmers, cook the pasta.'],{},[['simmer'],['pasta']]],
 [['Aim to finish alongside the chickpea simmer and the final spinach wilt.','Stir in the spinach until wilted.'],{},[[],['spinach']]],
 [['Start 10-minute rice when the simmer timer shows 5:00 remaining.','Cover the pan and simmer for 4 minutes.'],{},[[],['simmer']]],
 [['Put the frying pan back on medium heat.','Cook the diced onion until translucent.'],{},[[],['soften']]],
 [['Fry the onion until golden.'],{},[[]]],
 [['Add sliced peppers and red onion and stir-fry until the edges begin to colour.'],{},[[]]],
 [['When the potatoes are tender, drain and mash with the butter.'],{taskIngredients:['potatoes']},[['mash','drain']]],
 [['Mash with the butter.'],{taskIngredients:['potatoes']},[['mash']]],
 [['Mash the avocado flesh with a fork.'],{},[[]]],
 [['Drain and mash the sweet potatoes.'],{taskIngredients:['sweet-potatoes']},[['drain']]],
 [['While the potatoes simmer, put the butter in a bowl and mash it with a fork.'],{taskIngredients:['potatoes','butter']},[[]]],
 [['Serve over the mash.'],{taskIngredients:['potatoes']},[[]]],
 [['Wilt the spinach in a frying pan.'],{},[['spinach']]],
 [['Add wilted spinach to the sandwich.'],{},[[]]],
 [['Peel the potatoes and cut into chunks.','Boil the potatoes for 12 minutes.'],{taskIngredients:['potatoes']},[[],['potato-boil']]],
 [['Bring fresh water to the boil in the potato saucepan.'],{taskIngredients:['frozen-peas']},[[]]],
 [['Heat the olive oil.','Brown the beef mince in two batches.','Transfer the browned mince to a plate.'],{taskIngredients:['beef-mince']},[[],['brown-mince'],[]]],
 [['Brown the lamb for 8 minutes, pressing clumps apart.'],{taskIngredients:['lamb-mince']},[['brown-mince']]],
 [['Brown the beef in batches.'],{taskIngredients:['diced-beef']},[['brown-pieces']]],
 [['Drain the cooked pasta in a colander.'],{taskIngredients:['pasta']},[['drain']]],
 [['Drain the fat from the cooked mince.'],{taskIngredients:['beef-mince']},[[]]],
 [['Preheat the oven.','Roast the vegetables for 25 minutes.'],{},[[],['roast']]],
 [['Once the vegetables have finished their first roast, add the onions.'],{},[[]]],
 [['Insert a clean food thermometer into the thickest part.'],{},[['probe']]],
 [['Stir in 2 tbsp reduced-salt soy sauce.'],{},[[]]],
 [['Reduce to a gentle simmer.'],{},[['simmer']]],
 [['Simmer uncovered for 10 minutes to reduce into a glossy sauce.'],{},[['simmer','reduce']]],
 [['While the chicken simmers, cook rice according to its packet.'],{taskIngredients:['rice']},[['rice']]],
 [['Add the cooked rice.'],{taskIngredients:['rice']},[[]]],
 [['Prepare rice noodles according to the pack.'],{taskIngredients:['rice-noodles']},[['noodles']]],
 [['Boil egg noodles according to the pack.'],{taskIngredients:['egg-noodles']},[[]]],
 [['Fry mushrooms until golden.'],{taskIngredients:['mushrooms']},[['mushrooms']]],
 [['Stir in flour for 1 minute to make a paste.'],{taskIngredients:['butter','plain-flour']},[['roux']]],
 [['Whisk in the milk a small splash at a time.'],{taskIngredients:['milk']},[['milk-sauce']]],
 [['Whisk the eggs into the flour, then add milk gradually.'],{taskIngredients:['plain-flour','eggs','milk']},[[]]],
]){
 // Compare JSON to normalize arrays originating in a separate vm realm.
 assert.equal(JSON.stringify(selected(actions,context)),JSON.stringify(expected),actions.join(' '));
}
for(const [instruction,ingredient,expected,wrong] of [
 ['Dice the lamb leg steak into even pieces.','','lamb-cubes','beef-cubes'],
 ['Dice into even pieces.','diced lamb leg steak','lamb-cubes','beef-cubes'],
 ['Dice rump steak into cubes.','','beef-cubes','lamb-cubes'],
 ['Dice into cubes.','rump steak','beef-cubes','lamb-cubes'],
]){
 const keys=api.select(instruction,{ingredient});assert(keys.includes(expected),instruction);assert(!keys.includes(wrong),instruction);
}
for(const key of pictures){
 const src=api.imageSrc(key);assert(src&&fs.existsSync(path.join(root,src)),key);
 assert(api.render([key]).includes(src),key);
 assert(!api.select('Cook this later, then simmer gently.',{ingredient:'tomatoes'}).includes(key));
}
console.log('Passed cooking picture action placement, meat-specific matching and 17 cooking assets.');
