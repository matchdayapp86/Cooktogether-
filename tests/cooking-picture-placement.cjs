const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),s={window:{},document:{addEventListener(){}}};vm.createContext(s);
for(const file of ['assets/techniques/catalog.js','assets/techniques/catalog-extra.js','illustration-ui.js','illustration-action-matching.js','illustration-task-matching.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),s);
const api=s.window.CookIllustrations;
const pictures=new Set(['simmer','soften','mash','spinach']);
const selected=(actions,context={})=>api.selectTaskActions(actions.join(' '),actions,context).map(keys=>[...keys].filter(k=>pictures.has(k)));
for(const [actions,context,expected] of [
 [['Bring the sauce to a gentle simmer.','While the sauce simmers, cook the pasta.'],{},[['simmer'],[]]],
 [['Aim to finish alongside the chickpea simmer and the final spinach wilt.','Stir in the spinach until wilted.'],{},[[],['spinach']]],
 [['Start 10-minute rice when the simmer timer shows 5:00 remaining.','Cover the pan and simmer for 4 minutes.'],{},[[],['simmer']]],
 [['Put the frying pan back on medium heat.','Cook the diced onion until translucent.'],{},[[],['soften']]],
 [['Fry the onion until golden.'],{},[[]]],
 [['Add sliced peppers and red onion and stir-fry until the edges begin to colour.'],{},[[]]],
 [['When the potatoes are tender, drain and mash with the butter.'],{taskIngredients:['potatoes']},[['mash']]],
 [['Mash with the butter.'],{taskIngredients:['potatoes']},[['mash']]],
 [['Mash the avocado flesh with a fork.'],{},[[]]],
 [['Drain and mash the sweet potatoes.'],{taskIngredients:['sweet-potatoes']},[[]]],
 [['While the potatoes simmer, put the butter in a bowl and mash it with a fork.'],{taskIngredients:['potatoes','butter']},[[]]],
 [['Serve over the mash.'],{taskIngredients:['potatoes']},[[]]],
 [['Wilt the spinach in a frying pan.'],{},[['spinach']]],
 [['Add wilted spinach to the sandwich.'],{},[[]]],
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
console.log('Passed cooking picture action placement, meat-specific matching and 4 new assets.');
