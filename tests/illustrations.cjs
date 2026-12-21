const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const sandbox = {window: {}, document: {addEventListener(){}}};
vm.createContext(sandbox);
for (const name of ['assets/techniques/catalog.js','assets/techniques/catalog-extra.js','illustration-ui.js','illustration-action-matching.js']) vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),sandbox);
const {select,catalog,render,imageSrc} = sandbox.window.CookIllustrations;
const cases = [
 ['Peel and finely dice the onion.',['dice']],
 ['Dice onion and season with pepper.',['dice']],
 ['Slice tomatoes and add onion.',['tomato-slice']],
 ['Wash potatoes and cut carrots.',[]],
 ['Finely dice half the red onion.',['dice']],
 ['Grate or finely mince the red onion.',['onion-grate']],
 ['Slice peppers and onion.',['slice-onion','pepper-strips']],
 ['Slice onions into wedges and courgette into thick half-moons.',['onion-wedges','courgette-half-moons']],
 ['Quarter red onions and add them to the tray.',['onion-wedges']],
 ['Slice cucumber into thin ribbons and spring onions into rings.',['spring-onion','cucumber-ribbons']],
 ['Turn to medium; soften diced onion and pepper for 6–8 minutes.',['soften']],
 ['Add finely chopped onion and carrots to the pan.',[]],
 ['Mix beef, finely diced onion and egg briefly.',[]],
 ['Mix lamb with the diced onion, crushed garlic and chopped mint.',[]],
 ['Add crushed garlic, chilli powder and tomato purée.',[]],
 ['Peel and crush the garlic.',['garlic']],
 ['Finely chop garlic.',['garlic-chop']],
 ['Deseed and dice the peppers.',['pepper-dice']],
 ['Drain and chop jarred roasted peppers into 1cm pieces.',[]],
 ['Halve the peppers and deseed.',['pepper-prep']],
 ['Cook rice noodles according to the pack and drain.',['noodles','drain']],
 ['Cook rice following its packet instructions.',['rice']],
 ['Stir risotto rice into the softened onion.',[]],
 ['Add rice to the sauce and stock; cover.',[]],
 ['Add the drained pasta and gently toss so every piece is covered.',[]],
 ['Add about 4 tablespoons reserved pasta water, mixing until smooth.',[]],
 ['Cook pasta for 2 minutes less than its pack time.',['pasta']],
 ['Cook spaghetti in salted water and save half a mug of cooking water.',['pasta']],
 ['Peel enough bananas; mash with a fork.',[]],
 ['Mash chickpeas coarsely with cumin.',[]],
 ['Let mash cool until comfortable to handle.',[]],
 ['Taste and serve over mash.',[]],
 ['Drain well, mash with butter and keep warm.',['mash']],
 ['Drain and chop jarred roasted peppers.',[]],
 ['Fry mushrooms until their liquid evaporates and edges brown.',['mushrooms']],
 ['While they cook, wash and deseed the peppers.',['pepper-prep']],
 ['Uncover and cook for 5 minutes more until peppers are tender.',[]],
 ['Make a well, add eggs and a splash of milk; gradually whisk in the remaining milk.',['whisk']],
 ['Add milk gradually, whisking smooth after each addition.',[]], // explicit recipe continuation
 ['Add spinach and stir until it wilts.',['spinach']],
 ['Preheat the oven to 200°C fan.',[]],
 ['Bake for 20 minutes until golden.',['roast']],
 ['Use a clean probe to check the centre reaches 75°C for 30 seconds.',['probe']],
 ['Fold flour into the mixture.',['fold']],
 ['Fold the tortilla over the filling.',[]],
 ['Knead the dough for 8 minutes.',['knead']],
 ['Do not knead soda bread.',[]]
];
assert.deepEqual([...select('Turn the frying-pan heat down to medium. Add the onion and carrots to the pan used for the lamb. Cook for 6–8 minutes, stirring across the base, until the onion softens.',{recipeId:'shepherds-pie',taskIndex:9})],['soften']);
for (const [text, expected] of cases) assert.deepEqual([...select(text)].sort(),expected.sort(),text);
for (const [ingredient,note,key] of [
 ['onion','Peel and dice finely.','dice'],
 ['onion','Peel and slice very thinly.','slice-onion'],
 ['red onion','Peel and cut into eight wedges.','onion-wedges'],
 ['spring onions','Wash, trim roots and slice into rings.','spring-onion'],
 ['garlic','Peel and finely chop.','garlic-chop'],
 ['carrots','Peel and finely dice.','carrot-dice'],
 ['mushrooms','Wipe clean and cut into thin slices.','mushroom-slice'],
 ['mixed peppers','Wash and remove the seeds, then slice into strips.','pepper-strips'],
 ['chicken thighs','Cut boneless thighs into 2cm pieces on a separate board.','chicken-cube'],
 ['floury potatoes','Cut into even sticks.','potato-sticks'],
 ['floury potatoes','Peel and dice 1cm.','potato-prep']
]) assert(select(note,{ingredient}).includes(key),ingredient+': '+note);
for (const [key,info] of Object.entries(catalog)) assert.equal(info.steps.length,3,key);
const approved=Object.keys(catalog).filter(key=>imageSrc(key));
assert(approved.length>=155,'keep the previously approved illustration types, plus new guides');
for(const key of approved){
 const src=imageSrc(key);
 assert(src && src.endsWith('.webp'),key+' approved WebP file');
 const data=fs.readFileSync(path.join(root,src));
 assert.equal(data.subarray(0,4).toString(),'RIFF',key+' RIFF header');
 assert.equal(data.subarray(8,12).toString(),'WEBP',key+' WEBP header');
 assert(render([key]).includes('.webp'),key+' card present');
}
assert.equal(render(['slice-carrot-rounds']),'','unapproved diagrams must not render');
for(const [instruction,ctx,key] of [
 ['Slice the carrots into rounds.',{},'carrot-slice'],
 ['Slice mushrooms into even pieces.',{},'mushroom-slice'],
 ['Cut the raw chicken breast into even cubes.',{},'chicken-cube'],
 ['Cut beef into thin strips across the grain.',{},'beef-strips'],
 ['Cut potatoes into wedges.',{},'potato-wedges'],
 ['Cut broccoli into small florets.',{},'broccoli-florets'],
 ['Dice the peppers into cubes.',{},'pepper-dice'],
 ['Crush the garlic clove.',{},'garlic']
]) assert(select(instruction,ctx).includes(key),instruction);
assert(!select('Add cooked chicken cubes to the pan.').includes('chicken-cube'));
assert(!select('Add sliced carrots and chopped mushrooms to the pan.').includes('carrot-slice'));

const additional=[
 ['Dice carrots into small cubes','carrot-dice'],['Cut carrot into batons','carrot-batons'],['Peel the carrot','peel-carrot'],
 ['Grate fresh ginger','ginger-grate'],['Chop fresh parsley','herbs-chop'],['Slice leeks','leeks-prep'],
 ['Slice potatoes into rounds','potato-slices'],['Cut aubergine into cubes','aubergine-cube'],
 ['Cube butternut squash','butternut-squash'],
 ['Cut cauliflower into florets','cauliflower-florets'],['Slice chicken breast into strips','chicken-strips'],
 ['Slice courgette into half-moons','courgette-half-moons'],['Slice halloumi','halloumi-slice'],
 ['Cube firm tofu','tofu-cube'],['Dice tomatoes','tomato-dice'],['Slice tomatoes into rounds','tomato-slice'],
 ['Cut tomatoes into wedges','tomato-wedges'],['Slice apples','apple-slice'],['Prepare avocado','avocado-prep'],
 ['Slice banana','banana-slice'],['Trim celery','celery-prep'],['Halve cherry tomatoes','cherry-tomatoes-halved'],
 ['Shred cooked chicken','chicken-shred-cooked'],['Dice courgette','courgette-dice'],['Dice cucumber','cucumber-dice'],
 ['Make cucumber ribbons','cucumber-ribbons'],['Shred cabbage into thin strips','cabbage-shred'],
 ['Dice apple','apple-dice'],['Peel the hard-boiled egg','boiled-egg-peel'],
 ['Cream butter and sugar','cream-butter-sugar'],['Quarter cucumber','cucumber-quarter'],
 ['Rub butter into flour','rub-butter-into-flour'],['Line the baking tin with parchment','line-baking-tin'],
 ['Dice mushrooms','dice-mushrooms'],['Cube feta','cube-paneer-or-feta']
];
for(const [action,key] of additional)assert(select(action).includes(key),action+': '+key);
for(const [action,key] of [
 ['Add diced tomatoes and grated cheese','tomato-dice'],
 ['Add pre-cut chicken strips to the pan','chicken-strips'],
 ['Add chopped herbs and sliced onions','herbs-chop'],
 ['Grate fresh ginger','grate'],
 ['Grate the red onion','grate'],
 ['Slice silken tofu','tofu-cube'],
 ['Add sliced carrots to the pan','carrot-slice']
])assert(!select(action).includes(key),'wrong artwork on '+action);
assert.equal(imageSrc('slice-carrot-rounds'),null,'duplicate carrot illustration not displayed');
console.log(cases.length+' base cases, '+additional.length+' new matches, 7 false-positive guards and '+approved.length+' WebP guides passed.');


// Shape-specific regressions from the December catalogue-wide screening.
for(const [instruction,ctx,expected] of [
 ['Deseed and cut into 2cm pieces.',{ingredient:'red peppers'},['pepper-dice']],
 ['Wash, remove stalks, seeds and white ribs; cut into 2cm squares.',{ingredient:'mixed peppers'},['pepper-dice']],
 ['Cut the peppers in half lengthways and remove the seeds.',{},['pepper-prep']],
 ['Slice the carrots lengthways into thin slabs, then cut the slabs lengthways into matchsticks.',{},['carrot-batons']],
 ['Peel and cut into thin rounds.',{ingredient:'carrots'},['peel-carrot','carrot-slice']],
 ['Drain, pat dry and cut into cubes about 2.5 cm across.',{ingredient:'vegetarian halloumi'},['halloumi-cubes']],
 ['Weigh 100g plain flour; have a whisk and bowl ready.',{ingredient:'plain flour'},[]],
 ['Heat oven to 170°C fan and line a 12-hole muffin tin with paper cases.',{},[]],
 ['Toss the cut squash and thick onion wedges with half the oil and cumin.',{},[]],
 ['If you already cut the potatoes in Get Ready, put the chunks in the large saucepan now.',{},[]],
 ['Drain one 400g tin; keep the liquid in the second.',{ingredient:'cannellini beans, canned'},[]],
 ['Drain and rinse the chickpeas.',{},['beans-drain-rinse']],
 ['Drain the kidney beans and rinse them.',{},['beans-drain-rinse']],
 ['Rinse and drain beans only after cooking dry beans.',{},[]],
 ['Rinse the rice until the water runs clear.',{},['rice-rinse']],
 ['Drain and rinse the green beans.',{},[]],
 ['Drain and rinse the baked beans.',{},[]],
 ['Add drained and rinsed chickpeas.',{},[]],
 ['Rinse and drain.',{ingredient:'Kidney beans',ingredientId:'kidney-beans',ingredientUnit:'tins'},['beans-drain-rinse']],
 ['Drain and rinse.',{ingredient:'Rice'},['rice-rinse']]
])assert.deepEqual([...select(instruction,ctx)].filter(key=>imageSrc(key)),expected,instruction);

// Get Ready rows may refer to other ingredients or alternative prep methods.
for(const [ingredient,note,key] of [
 ['Butter','Keep chilled until needed; grate cheese, dice ham or bacon, or unroll pastry when instructed.','grate'],
 ['Beef mince','Dice the onion and peppers first; then cook the mince.','dice'],
 ['Beef mince','Dice the onion and peppers first; then cook the mince.','pepper-dice'],
 ['Roasted red peppers in a jar, drained','Drain peppers from their jar; cut into 1 cm pieces.','pepper-dice'],
 ['Boneless lamb leg steaks','Keep chilled until you cut them into strips.','beef-strips'],
 ['Carrots','Peel, cut lengthways into thin sticks, then cut across into roughly 5 mm cubes.','carrot-batons'],
]) assert(!select(note,{ingredient:ingredient.toLowerCase()}).includes(key),ingredient+': '+key);
assert(select('Peel and cut into 1cm slices.',{ingredient:'carrots'}).includes('carrot-slice'));

for(const [ingredient,note,key] of [
 ['lemon','Wash, halve and squeeze when the step asks for juice.','citrus-juice'],
 ['lime','Wash and zest finely then squeeze the juice.','citrus-zest'],
 ['baby potatoes','Scrub and halve any large potatoes.','baby-potato-halves'],
 ['cucumber','Wash the cucumber and cut it into thin slices.','cucumber-rounds'],
 ['carrot','Scrub, trim and grate coarsely.','carrot-grate'],
 ['cucumber','Grate and squeeze out excess water.','cucumber-grate'],
 ['halloumi','Cut into 2 cm cubes.','halloumi-cubes'],
 ['basmati rice','Rinse before cooking.','rice-rinse'],
]) assert(select(note,{ingredient}).includes(key),key);
for (const [instruction,ingredient,key] of [
 ['Add sliced cucumber to the salad.','cucumber','cucumber-rounds'],
 ['Cut into half-moons.','cucumber','cucumber-rounds'],
 ['Do not rinse cooked rice.','rice','rice-rinse'],
 ['Add the grated carrot to the pan.','carrot','carrot-grate'],
]) assert(!select(instruction,{ingredient}).includes(key),instruction);
