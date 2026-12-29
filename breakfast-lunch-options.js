/* Everyday breakfast and lunch expansion. Original recipes, kitchen test pending. */
(()=>{
'use strict';
const catalogue=window.COOK_RECIPES;
const known=new Map();
for(const r of catalogue)for(const i of r.ingredients)if(!known.has(i[0]))known.set(i[0],i);
const aliases={
 'bread-slices':['Sliced bread','slices','Bakery'], 'bread-rolls':['Soft bread rolls','whole','Bakery'],
 'english-muffins':['English muffins','whole','Bakery'],'bagels':['Plain bagels','whole','Bakery'],
 'pitta-breads':['Pitta breads','whole','Bakery'],'flatbreads':['Flatbreads','whole','Bakery'],
 'tortillas':['Flour tortillas','whole','Bakery'],'ciabatta':['Ciabatta rolls','whole','Bakery'],
 'eggs':['Eggs','whole','Chilled'],'milk':['Milk','ml','Chilled'],'butter':['Butter','g','Chilled'],
 'greek-yoghurt':['Greek yoghurt','g','Chilled'],'cheddar':['Mature cheddar','g','Chilled'],
 'ricotta':['Ricotta','g','Chilled'],'back-bacon':['Back bacon rashers','slices','Meat & fish'],
 'cooked-ham':['Cooked sliced ham','g','Chilled'],'pork-sausages':['Pork sausages','whole','Meat & fish'],
 'chicken-breast':['Boneless skinless chicken breast','g','Meat & fish'],'pork-tenderloin':['Pork tenderloin','g','Meat & fish'],
 'beef-strips':['Beef stir-fry strips','g','Meat & fish'],'salmon':['Salmon fillets','whole','Meat & fish'],
 'raw-prawns':['Raw peeled prawns','g','Meat & fish'],'tuna':['Tinned tuna in spring water','tins','Cupboard'],
 'porridge-oats':['Porridge oats','g','Cupboard'],'plain-flour':['Plain flour','g','Cupboard'],
 'self-raising-flour':['Self-raising flour','g','Cupboard'],'baking-powder':['Baking powder','tsp','Cupboard'],
 'ground-cinnamon':['Ground cinnamon','tsp','Cupboard'],'ground-cumin':['Ground cumin','tsp','Cupboard'],
 'salt':['Fine salt','tsp','Cupboard'],'black-pepper':['Ground black pepper','tsp','Cupboard'],
 'olive-oil':['Olive oil','tbsp','Cupboard'],'vegetable-oil':['Vegetable oil','tbsp','Cupboard'],
 'honey':['Runny honey','tbsp','Cupboard'],'peanut-butter':['Smooth peanut butter','tbsp','Cupboard'],
 'lemon-juice':['Lemon juice','ml','Cupboard'],'lemon':['Lemon','whole','Fresh produce'],
 'apples':['Apples','whole','Fresh produce'],'pears':['Pears','g','Fresh produce'],
 'banana':['Banana','whole','Fresh produce'],'ginger':['Fresh ginger','g','Fresh produce'],
 'onion':['Onion','whole','Fresh produce'],'garlic':['Garlic cloves','cloves','Fresh produce'],
 'carrots':['Carrots','whole','Fresh produce'],'tomatoes':['Tomatoes','whole','Fresh produce'],
 'cherry-tomatoes':['Cherry tomatoes','g','Fresh produce'],'cucumber':['Cucumber','whole','Fresh produce'],
 'cabbage':['White cabbage','g','Fresh produce'],'lettuce':['Romaine lettuce','g','Fresh produce'],
 'peppers':['Mixed peppers','whole','Fresh produce'],'spinach':['Baby spinach','g','Fresh produce'],
 'potatoes':['Potatoes','g','Fresh produce'],'spring-onions':['Spring onions','whole','Fresh produce'],
 'mushrooms':['Mushrooms','g','Fresh produce'],'leeks':['Leeks, trimmed','g','Fresh produce'],
 'fresh-mint':['Fresh mint','g','Fresh produce'],'fresh-parsley':['Fresh parsley','g','Fresh produce'],
 'chickpeas':['Tinned chickpeas, drained','g','Cupboard'],'butter-beans':['Tinned butter beans','tins','Cupboard'],
 'baked-beans':['Baked beans in tomato sauce','g','Cupboard'],'chopped-tomatoes':['Tinned chopped tomatoes','g','Cupboard'],
 'sweetcorn':['Tinned sweetcorn, drained','g','Cupboard'],'frozen-peas':['Frozen peas','g','Frozen'],
 'veg-stock':['Prepared vegetable stock','ml','Cupboard'],'chicken-stock':['Prepared chicken stock','ml','Cupboard'],
 'rice':['Basmati rice','g','Cupboard'],'pasta':['Dried pasta','g','Cupboard'],'mayonnaise':['Mayonnaise','tbsp','Chilled'],
 'dijon-mustard':['Dijon mustard','tsp','Cupboard']
};
const raw=new Set(['eggs','back-bacon','pork-sausages','chicken-breast','pork-tenderloin','beef-strips','salmon','raw-prawns']);
const prep={
 'bread-slices':'Count the slices and set aside.', 'bread-rolls':'Split the rolls.', 'bagels':'Split the bagels.',
 'english-muffins':'Split the muffins.', 'ciabatta':'Split the rolls.', 'pitta-breads':'Count the pittas; open carefully after warming.',
 'tortillas':'Count the tortillas.', 'flatbreads':'Count the flatbreads.',
 'eggs':'Keep chilled in their shells until needed. If scaled to a fraction of an egg, beat it and measure the required fraction. Refrigerate any unused beaten egg promptly and use in a fully cooked recipe the same day.',
 'chicken-breast':'Keep chilled until this cooking step. Cut on a separate raw-meat board; wash hands, board and knife afterwards. Do not wash raw chicken.',
 'pork-tenderloin':'Keep chilled. Cut on a separate raw-meat board; wash hands, board and knife afterwards.',
 'beef-strips':'Keep chilled; separate from ready-to-eat food. Wash hands and utensils after handling raw beef.',
 'pork-sausages':'Keep chilled in the original packaging until cooking. Wash hands and utensils after handling raw sausages.',
 'back-bacon':'Keep chilled until cooking; handle with separate clean utensils. Wash hands after handling raw bacon.',
 'salmon':'Keep chilled. Choose similarly sized salmon fillets around 140–160g each; check for bones.',
 'raw-prawns':'Fully defrost in the fridge if frozen. Keep chilled and separate from ready-to-eat food until cooking.',
 'cooked-ham':'Keep chilled until needed. Use ready-to-eat cooked ham within its use-by date.',
 'greek-yoghurt':'Measure and keep chilled.','milk':'Measure and keep chilled.','butter':'Measure and keep chilled.',
 'cheddar':'Grate the measured amount; use vegetarian rennet cheese for vegetarian meals.',
 'ricotta':'Measure and keep chilled; use pasteurised ricotta and check vegetarian suitability.',
 'apples':'Wash, remove the core and cut as directed.','pears':'Wash, remove the core and cut as directed.',
 'banana':'Peel when needed; slice or mash as directed.', 'berries':'Wash gently and drain.',
 'blueberries':'Wash and drain.','raspberries':'Wash gently and drain.',
 'ginger':'Peel and finely grate.','onion':'Peel and finely dice unless the recipe asks for slices.',
 'garlic':'Peel and crush or finely chop.','carrots':'Scrub or peel and cut as directed.',
 'tomatoes':'Wash and cut as directed.','cherry-tomatoes':'Wash and halve.','cucumber':'Wash and cut as directed.',
 'lettuce':'Wash, dry and tear into leaves.','cabbage':'Remove outer leaves; wash, remove hard core and finely shred.',
 'peppers':'Wash, halve, remove seeds and white ribs; cut as directed.','spring-onions':'Trim, wash and finely slice.',
 'mushrooms':'Wipe clean and slice unless directed otherwise.','spinach':'Wash and drain (unless packet says ready to eat).',
 'potatoes':'Scrub well; peel or cut as directed in the recipe.','leeks':'Trim, split lengthways, wash between layers and slice.',
 'fresh-mint':'Wash and finely chop leaves only.','fresh-parsley':'Wash and finely chop leaves.',
 'tuna':'Drain tinned tuna; refrigerate until needed.','chickpeas':'Use ready-cooked tinned chickpeas; drain, rinse and weigh the drained amount.',
 'butter-beans':'Drain and rinse ready-cooked tinned butter beans.','sweetcorn':'Drain and weigh the drained amount.',
 'baked-beans':'Measure beans together with their sauce.','frozen-peas':'Keep frozen until the cooking step.',
 'veg-stock':'Make the measured amount according to the packet; use water from the recipe amount only.',
 'chicken-stock':'Make the measured amount according to the packet.'
};
function rows(spec){
 return spec.split(' ').filter(Boolean).map(token=>{
  const [k,q,unit]=token.split(':');const old=known.get(k);if(!old)throw Error('Unknown breakfast/lunch ingredient '+k);
  const [name,u,aisle]=aliases[k]||[old[1],old[3],old[4]];
  return [k,name,+q,unit||u,aisle];
 });
}
const A={
 'bread-slices':'Wheat','bread-rolls':'Wheat','english-muffins':'Wheat','bagels':'Wheat','pitta-breads':'Wheat','flatbreads':'Wheat','tortillas':'Wheat','ciabatta':'Wheat','plain-flour':'Wheat','self-raising-flour':'Wheat','pasta':'Wheat','porridge-oats':'Oats (gluten)',
 'milk':'Milk','butter':'Milk','greek-yoghurt':'Milk','cheddar':'Milk','ricotta':'Milk','eggs':'Egg','mayonnaise':'Egg','peanut-butter':'Peanuts','salmon':'Fish','tuna':'Fish','raw-prawns':'Crustaceans','dijon-mustard':'Mustard','celery':'Celery','soy-sauce':'Soya (check wheat)'
};
const labelChecks={
 'pork-sausages':'Check sausages for gluten and sulphites.','back-bacon':'Check bacon label for allergens.','cooked-ham':'Check ham label for allergens.',
 'veg-stock':'Check vegetable stock for celery, wheat, milk or soya.','chicken-stock':'Check chicken stock for celery, wheat, milk or soya.',
 'baked-beans':'Check baked bean sauce for allergens.','curry-powder':'Check curry powder ingredients for mustard and other allergens.',
 'bread-slices':'Check bread for sesame, milk or soya.','bread-rolls':'Check rolls for sesame, milk or soya.','bagels':'Check bagels for sesame, milk or soya.',
 'pitta-breads':'Check pittas for sesame, milk or soya.','english-muffins':'Check muffins for milk, soya or sesame.','tortillas':'Check tortillas for sesame, milk or soya.',
 'flatbreads':'Check flatbreads for sesame, milk or soya.','ciabatta':'Check rolls for sesame, milk or soya.','mango-chutney':'Check chutney label for allergens.'
};
const task=(title,uses,instructions,check,tools,extra={})=>({title,uses:uses.split(' ').filter(Boolean),instructions,check,tools:tools.split('|'),skills:[],...extra});
const pan='Non-stick frying pan|Heatproof spoon',pot='Saucepan|Heatproof spoon',board='Knife|Chopping board',bowl='Mixing bowl|Spoon',tray='Oven|Baking tray|Oven gloves',toast='Toaster',whisk='Mixing bowl|Whisk',meatPan='Large frying pan|Tongs|Separate raw-meat board|Knife|Food thermometer';
const rawClean='Wash hands, board and knife after handling raw meat; use clean utensils and a clean plate for cooked food.';
const chickenSafe='Check the centre of the thickest chicken piece with a clean food thermometer: 75°C for 30 seconds. If it is cooler, keep cooking and test again using a clean probe.';
const porkSafe='Check the centre of the thickest piece with a clean food thermometer: 75°C for 30 seconds. Cook longer and recheck if needed.';
const sausageSafe='Check the centre of the thickest sausage with a clean food thermometer: 75°C for 30 seconds. If cooler, cook longer and recheck.';
const eggsSafe='Cook until both whites and yolks are set throughout.';
const seasoning='salt:0.25 black-pepper:0.25';
const oil='vegetable-oil:1';
function add(meal,id,title,category,time,appliances,description,spec,stages,overrides={}){
 const ingredients=rows(spec),keys=new Set(ingredients.map(i=>i[0])),seen=new Set();
 if(keys.size!==ingredients.length)throw Error('Duplicate ingredient '+id);
 const normalized=stages.map((s,sourceStage)=>{
  const notes={...s.ingredientNotes},states={...s.ingredientStates};
  for(const key of s.uses){
   if(!keys.has(key))throw Error(id+' unknown step ingredient '+key);
   if(seen.has(key)&&!Object.hasOwn(s.ingredientAmounts||{},key)&&!notes[key]){notes[key]='From the earlier step; no extra amount.';states[key]=states[key]||ingredients.find(i=>i[0]===key)[1]+' · prepared';}
   seen.add(key);
  }
  return {...s,sourceStage,handoff:s.handoff||s.check,...(Object.keys(notes).length?{ingredientNotes:notes}:{}),...(Object.keys(states).length?{ingredientStates:states}:{})};
 });
 if([...keys].some(k=>!seen.has(k)))throw Error(id+' unused ingredient '+[...keys].filter(k=>!seen.has(k)));
 if(category==='Vegetarian')for(const i of ingredients)if(i[0]==='cheddar')i[1]='Vegetarian mature cheddar';
 const allergens=[...new Set([...keys].map(k=>A[k]).filter(Boolean))];
 const checks=[...new Set([...keys].map(k=>labelChecks[k]).filter(Boolean))];
 const emoji=meal==='Breakfast'?'🍳':category==='Fish'?'🐟':category==='Chicken'?'🍗':category==='Vegetarian'?'🥗':'🥪';
 catalogue.push({id:'everyday-'+meal.toLowerCase()+'-'+id,title,mealType:meal,category,time,servings:4,cost:0,requiredAppliances:appliances,emoji,
  theme:meal==='Breakfast'?'golden':category==='Vegetarian'?'sage':category==='Fish'?'ocean':'golden',description,flavour:description,
  tags:[meal,'Everyday Meals',...(time<=30?['Quick']:[]),'New to test'],allergens,
  safety:{recipeAllergens:allergens,checkLabels:checks,cooking:'Follow the cooking and doneness instructions. Keep chilled foods refrigerated, and keep raw meat or fish separate from ready-to-eat food.'},
  ingredients,prep:Object.fromEntries(ingredients.map(([k])=>[k,(overrides[k]||prep[k]||'Measure the amount shown and set it aside.')+(stages.filter(t=>Object.hasOwn(t.ingredientAmounts||{},k)).length>1?' Divide the measured amount as shown in the cooking steps.':'')])),
  firstPrep:ingredients.filter(i=>!raw.has(i[0])).map(i=>i[0]),beginnerTasks:normalized,steps:normalized.map(s=>s.instructions),reviewStatus:'Kitchen test pending'});
}
const B=(...args)=>add('Breakfast',...args),L=(...args)=>add('Lunch',...args);

// BREAKFASTS — 25, including sweet and savoury alternatives.
B('pear-ginger-porridge','Pear and ginger porridge','Vegetarian',15,['hob'],'Warm creamy oats with soft pear and a little ginger.',
 'porridge-oats:160 milk:600 pears:320 ginger:5 honey:1',[
 task('Cook the porridge','porridge-oats milk ginger','Put the oats, milk and grated ginger in a large saucepan. Bring to a gentle bubble on medium heat, then reduce to low and cook for 5–7 minutes, stirring frequently.','The oats are soft and creamy.',pot),
 task('Add pear and serve','pears honey','Dice the washed and cored pears into 1 cm pieces. Stir most into the hot porridge, divide between bowls and top with the remaining pear and honey.','The porridge is ready to serve.',board+'|Bowls')],{pears:'Wash, core and dice into 1 cm pieces.'});
B('blueberry-lemon-pancakes','Fluffy blueberry and lemon pancakes','Vegetarian',30,['hob'],'Small fluffy pancakes with bursts of blueberry and lemon.',
 'self-raising-flour:200 eggs:2 milk:220 blueberries:150 lemon:1 vegetable-oil:1 honey:1',[
 task('Mix the batter','self-raising-flour eggs milk blueberries lemon','Whisk the eggs and milk in a bowl. Add the flour, then whisk just until smooth. Finely grate the washed lemon zest and fold it in with the blueberries.','The batter is thick but spoonable.',whisk+'|Fine grater'),
 task('Fry the pancakes','self-raising-flour vegetable-oil','Heat a little of the measured oil in a large non-stick pan over medium heat. Spoon in small circles of batter, about 8 cm across. Fry for 2–3 minutes until bubbles appear and edges set, then turn and fry for 1–2 minutes until cooked through. Repeat in batches with the remaining oil; keep cooked pancakes warm on a clean plate.','Pancakes are golden with no wet batter in the centre.', 'Non-stick frying pan|Turner|Spoon|Plate'),
 task('Serve','honey','Divide the hot pancakes between plates and drizzle with honey.','Serve while warm.','Plates')],{lemon:'Wash and finely grate the zest; save unused juice for another meal.'});
B('raspberry-toasted-oat-pots','Raspberry yoghurt pots with toasted oats','Vegetarian',12,['hob'],'Cool yoghurt topped with crushed raspberries and golden oats.',
 'porridge-oats:120 pumpkin-seeds:30 greek-yoghurt:500 raspberries:200 honey:2',[
 task('Toast the oats and seeds','porridge-oats pumpkin-seeds','Heat a dry frying pan over medium-low. Toast oats and seeds for 4–5 minutes, stirring often, until lightly golden. Transfer to a clean plate and cool.','The oats smell nutty without being burnt.',pan+'|Plate'),
 task('Layer the pots','greek-yoghurt raspberries honey','Crush half the raspberries with honey using a fork. Spoon yoghurt into bowls, swirl in the crushed berries and top with the remaining berries and toasted oats and seeds.','The yoghurt is chilled and the topping is crisp.', 'Fork|Bowls|Spoon')]);
B('banana-blueberry-oat-cups','Banana and blueberry baked oat cups','Vegetarian',40,['oven'],'Soft portion-sized baked oats, easy to pick up at breakfast.',
 'porridge-oats:160 banana:2 eggs:2 milk:180 blueberries:100 baking-powder:1 vegetable-oil:1',[
 task('Mix the oats','porridge-oats banana eggs milk blueberries baking-powder vegetable-oil','Heat the oven to 180°C fan / 200°C conventional. Lightly grease two muffin tin holes per person with the oil. Mash the peeled bananas, whisk in eggs and milk, stir in oats and baking powder, then fold in blueberries. Divide evenly between the holes; fill no more than three-quarters full.','The mixture is evenly divided. Use extra tin space for larger portions.','Oven|Muffin tin|Bowl|Fork|Whisk|Spoon'),
 task('Bake and serve','porridge-oats','Bake for 20–25 minutes until set and a skewer comes out without wet mixture. Check extra-large batches separately. Let cool in the tin for 5 minutes, then lift out with a spoon.','The centres are set, not wet.','Oven gloves|Skewer|Cooling rack|Spoon')],{banana:'Peel and mash with a fork.'});
B('apple-oat-breakfast-squares','Apple and cinnamon breakfast oat squares','Vegetarian',45,['oven'],'Soft baked oat squares with a juicy grated apple filling.',
 'porridge-oats:200 apples:2 milk:200 eggs:2 ground-cinnamon:1 honey:2 vegetable-oil:1',[
 task('Make the oat mixture','porridge-oats apples milk eggs ground-cinnamon honey vegetable-oil','Heat oven to 180°C fan / 200°C conventional. Grease and line a roughly 20 cm square baking tin for four portions; use a larger or second tin for more portions, keeping the mixture about 2–3 cm deep. Grate the cored apples. Whisk eggs, milk and honey, mix in oats, apple and cinnamon, then spread evenly in the tin.','The mixture is spread evenly.', 'Oven|Baking tin|Baking paper|Grater|Mixing bowl|Whisk|Spoon'),
 task('Bake and cut','porridge-oats','Bake for 25–30 minutes until set and lightly golden. Check the centre is set; bake longer if needed. Rest 5 minutes, then cut into squares and serve warm.','The squares hold their shape and the middle is cooked.','Oven gloves|Knife')],{apples:'Wash, core and grate.'});
B('banana-peanut-quesadilla','Warm banana and peanut butter tortillas','Vegetarian',15,['hob'],'Toasted folded tortillas with warm banana and peanut butter.',
 'tortillas:4 banana:2 peanut-butter:4 ground-cinnamon:0.5',[
 task('Fill and fold','tortillas banana peanut-butter ground-cinnamon','Spread the measured peanut butter over half of each tortilla. Slice the bananas, divide between tortillas and sprinkle with cinnamon. Fold over to form semicircles.','The filling is spread evenly and contained.',board+'|Spoon'),
 task('Toast and serve','tortillas','Toast in a dry non-stick pan over medium-low heat for 2–3 minutes on each side, working in batches. Turn gently and cut each into wedges.','Both sides are golden and the centres warm.','Frying pan|Turner|Knife')],{banana:'Peel and slice into 5 mm rounds.'});
B('ham-egg-cups','Baked ham and egg breakfast cups','Pork',30,['oven','toaster'],'Eggs baked in ham-lined muffin cups, with toast.',
 'cooked-ham:160 eggs:4 vegetable-oil:1 bread-slices:4 black-pepper:0.25',[
 task('Fill the muffin tin','cooked-ham eggs vegetable-oil black-pepper','Heat oven to 180°C fan / 200°C conventional. Lightly grease one muffin tin hole per portion. Line with slices of cooked ham, overlapping if needed. Crack an egg into each hole and sprinkle with pepper. Wash hands after touching shell.','Each egg is contained in its own ham cup.','Oven|Muffin tin|Small bowl|Spoon'),
 task('Bake the egg cups','eggs cooked-ham','Bake for 15–18 minutes until the whites and yolks are completely set. Check all cups and cook longer if needed.','Whites and yolks are set.','Oven gloves'),
 task('Toast and serve','bread-slices eggs cooked-ham','Toast the bread near the end of baking. Use a spoon to loosen each cooked egg cup and serve on toast.','Toast and fully cooked egg cups are ready.','Toaster|Spoon|Plates')]);
B('boiled-eggs-soldiers','Boiled eggs and buttered toast soldiers','Vegetarian',18,['hob','toaster'],'A familiar cooked breakfast with toast for dipping or slicing.',
 'eggs:8 bread-slices:8 butter:30',[
 task('Boil the eggs','eggs','Lower the eggs carefully into a saucepan of gently boiling water using a spoon. Keep at a gentle boil for 10–12 minutes for fully set yolks, depending on size. Cool briefly under cold running water so they can be handled safely.','Whites and yolks are set when opened; cook longer if needed.','Saucepan|Slotted spoon|Timer'),
 task('Toast and serve','bread-slices butter eggs','Start toasting the bread in the last few minutes of cooking the eggs. Spread with butter and cut into strips. Peel the eggs or place in egg cups, then serve.','The eggs are cooked and toast is warm.','Toaster|Knife|Egg cups')]);
B('bacon-tomato-bagels','Bacon and tomato breakfast bagels','Pork',20,['hob','toaster'],'Crisp bacon, ripe tomato and toasted bagels.',
 'back-bacon:8 bagels:4 tomatoes:2 black-pepper:0.25',[
 task('Cook the bacon','back-bacon','Heat a large non-stick pan over medium heat. Fry the rashers for 8–10 minutes, turning regularly, until cooked through and steaming hot. Cook in batches if crowded; use clean tongs for cooked rashers.','Bacon is cooked through and browned.','Frying pan|Tongs|Clean plate'),
 task('Toast and fill','bagels tomatoes black-pepper back-bacon','Toast the split bagels while the bacon finishes. Slice the washed tomatoes and divide between bagels. Add bacon and pepper, close and serve.','The bagels are warm and filling is evenly divided.',toast+'|'+board)],{tomatoes:'Wash and slice.'});
B('mushroom-egg-muffins','Mushroom and egg breakfast muffins','Vegetarian',25,['hob','toaster'],'Golden mushrooms and a cooked egg in a toasted English muffin.',
 'english-muffins:4 mushrooms:250 eggs:4 butter:20 black-pepper:0.25',[
 task('Cook the mushrooms','mushrooms butter black-pepper','Melt half the butter in a large non-stick pan over medium-high heat. Fry sliced mushrooms for 6–8 minutes, stirring regularly until released moisture evaporates. Season with pepper and keep warm on a clean plate.','Mushrooms are golden and not watery.',pan+'|Plate',{ingredientAmounts:{butter:10}}),
 task('Cook the eggs','eggs butter','Melt remaining butter over medium-low heat. Crack eggs into the pan, working in batches if needed. Cook for 4–6 minutes, covering with a lid if necessary, until both whites and yolks are set. Wash hands after handling shells.','Egg whites and yolks are completely set.','Frying pan|Lid|Turner',{ingredientAmounts:{butter:10}}),
 task('Toast and assemble','english-muffins eggs mushrooms','Toast the split muffins while the eggs finish. Divide mushrooms and cooked eggs between muffins, close and serve.','Muffins are toasted and filling is hot.',toast)]);
B('sausage-mushroom-wraps','Sausage and mushroom breakfast wraps','Pork',35,['hob'],'Hot sausage and golden mushrooms wrapped in a soft tortilla.',
 'pork-sausages:8 mushrooms:200 tortillas:4 vegetable-oil:1 black-pepper:0.25',[
 task('Cook the sausages','pork-sausages vegetable-oil','Heat half the oil in a non-stick pan over medium heat. Fry the whole sausages for 15–20 minutes, turning every few minutes; cook in batches if crowded. '+sausageSafe+' Transfer to a clean board. '+rawClean,'Sausages are thoroughly cooked.',meatPan,{ingredientAmounts:{'vegetable-oil':0.5}}),
 task('Fry mushrooms','mushrooms vegetable-oil black-pepper','Heat the remaining oil in a clean frying pan over medium-high heat. Fry the sliced mushrooms for 6–8 minutes, stirring frequently, until golden. Season with pepper.','Mushrooms are golden.',pan,{ingredientAmounts:{'vegetable-oil':0.5}}),
 task('Wrap and serve','tortillas pork-sausages mushrooms','Warm the tortillas according to their packet. Slice the cooked sausages on the clean board, divide with mushrooms between wraps, fold and serve.','All wraps are hot and ready.','Frying pan|Knife|Clean board')]);
B('tomato-cheddar-muffin','Cheese and tomato breakfast muffins','Vegetarian',15,['grill'],'Toasted English muffins with warm tomato and bubbling cheddar.',
 'english-muffins:4 tomatoes:2 cheddar:120 black-pepper:0.25',[
 task('Prepare the muffins','english-muffins tomatoes cheddar black-pepper','Preheat the grill to medium-high. Split muffins and place cut-side up on a grill-safe tray. Slice the washed tomatoes, grate cheese, and set aside.','Everything is ready for the grill.','Grill|Grill-safe tray|Knife|Chopping board|Grater'),
 task('Grill and serve','english-muffins tomatoes cheddar','Grill the muffin halves for 2–3 minutes until lightly toasted. Add tomato, cheddar and pepper, then grill for 3–4 minutes until melted and bubbling. Stay beside the grill and check sooner if needed.','Cheese is melted and toast is golden.','Grill|Oven gloves|Turner')],{tomatoes:'Wash and slice.'});
B('ham-mushroom-omelette','Ham and mushroom omelette','Pork',25,['hob'],'A folded omelette filled with warm ham and mushrooms.',
 'eggs:8 mushrooms:200 cooked-ham:160 vegetable-oil:2 black-pepper:0.25',[
 task('Cook the filling','mushrooms cooked-ham vegetable-oil','Heat half the oil in a large pan over medium heat. Fry sliced mushrooms for 6–8 minutes until golden; stir in strips of cooked ham and warm for 2 minutes. Transfer to a clean bowl.','The filling is hot and dry enough for an omelette.',pan+'|Bowl',{ingredientAmounts:{'vegetable-oil':1}}),
 task('Make the omelettes','eggs vegetable-oil black-pepper mushrooms cooked-ham','Beat eggs with black pepper. Make one omelette per person: heat a little remaining oil in a small non-stick pan on medium-low, pour in an equal share of beaten eggs and draw the edges in until it starts to set. When nearly set, share in the filling, fold and cook for another 1–2 minutes until the egg is fully set. Repeat, using the remaining oil.','Each omelette is cooked through without wet egg.',whisk+'|Frying pan|Turner',{ingredientAmounts:{'vegetable-oil':1}})],{ 'cooked-ham':'Cut into bite-sized strips and refrigerate.'});
B('chickpea-tomato-skillet','Smoky chickpea and tomato breakfast skillet','Vegetarian',25,['hob','toaster'],'Warm tomato and chickpeas on toast with mild smoky paprika.',
 'chickpeas:480 chopped-tomatoes:400 onion:1 garlic:2 smoked-paprika:1 vegetable-oil:1 bread-slices:8 '+seasoning,[
 task('Make the smoky base','onion garlic smoked-paprika vegetable-oil chopped-tomatoes chickpeas salt black-pepper','Heat oil over medium heat. Fry diced onion for 5 minutes, stirring, then stir in garlic and paprika for 30 seconds. Add tomatoes, drained chickpeas and seasoning. Bring to a gentle bubble and simmer for 8–10 minutes, stirring occasionally.','Chickpeas are steaming hot and sauce has thickened.',pan),
 task('Toast and serve','bread-slices chickpeas','Toast bread near the end of the simmer. Spoon the hot chickpea mixture over the toast and serve.','Toast is crisp and topping is hot.',toast+'|Plates')]);
B('bacon-potato-cakes','Crispy bacon and potato breakfast cakes','Pork',50,['hob'],'Pan-fried mashed potato cakes with browned bacon and onion.',
 'potatoes:700 back-bacon:4 onion:1 plain-flour:40 vegetable-oil:2 black-pepper:0.25',[
 task('Boil the potatoes','potatoes','Peel and cut potatoes into roughly 3 cm chunks. Cover with cold water, bring to a boil and simmer for 15–20 minutes until fork-tender. Drain well, let steam escape and mash without added liquid.','The mash is smooth and fairly dry.','Saucepan|Colander|Potato masher',{handoff:'Start the bacon and onion while the potatoes simmer.'}),
 task('Cook bacon and onion','back-bacon onion vegetable-oil','On a separate raw-meat board cut bacon into 1 cm pieces. Heat half the oil in a pan on medium. Fry bacon for 5 minutes, then add diced onion and cook 5–7 minutes until soft and the bacon is fully cooked and piping hot. Wash raw-meat utensils.','The bacon and onions are cooked.',meatPan,{ingredientAmounts:{'vegetable-oil':1}}),
 task('Shape and fry the cakes','plain-flour vegetable-oil black-pepper potatoes back-bacon onion','Mix the cooked bacon and onion into the mash with flour and pepper. Divide into two cakes per person, about 1.5 cm thick. Fry in remaining oil over medium heat for 4–5 minutes on each side until golden and hot throughout. Work in batches and serve.','Cakes are crisp outside and steaming hot inside.','Bowl|Frying pan|Turner',{ingredientAmounts:{'vegetable-oil':1}})],{potatoes:'Peel and cut into roughly 3 cm pieces.'});
B('blueberry-ricotta-toast','Blueberry and ricotta toast','Vegetarian',12,['hob','toaster'],'Creamy ricotta on toast with a warm blueberry topping.',
 'bread-slices:8 ricotta:240 blueberries:200 honey:1',[
 task('Warm the berries','blueberries honey','Put the washed blueberries and honey in a small saucepan with a tablespoon of water. Heat gently for 3–5 minutes, stirring until some berries burst. Turn off heat.','Berries are soft with a little syrup.',pot),
 task('Toast and top','bread-slices ricotta blueberries','Toast the bread. Spread evenly with ricotta and spoon the warm berries on top. Serve immediately.','Toast is warm and topped evenly.',toast+'|Spoon')]);
B('raisin-cinnamon-bagels','Cinnamon and raisin breakfast bagels','Vegetarian',10,['toaster'],'Warm toasted bagels with cinnamon, butter and raisins.',
 'bagels:4 butter:40 raisins:40 ground-cinnamon:0.5',[
 task('Mix the spread','butter raisins ground-cinnamon','Soften the measured butter briefly at room temperature, then mix with the raisins and cinnamon using a fork.','The cinnamon and raisins are mixed through.','Bowl|Fork'),
 task('Toast and spread','bagels butter','Toast the split bagels and spread both halves with the cinnamon raisin butter. Serve warm.','Bagels are golden and butter is melting.',toast+'|Knife')]);
B('tomato-beans-muffins','Tomato and baked bean breakfast muffins','Vegetarian',15,['hob','toaster'],'Warm baked beans and fresh tomato on toasted muffins, without cheese.',
 'baked-beans:600 tomatoes:2 english-muffins:4 black-pepper:0.25',[
 task('Heat the beans and tomatoes','baked-beans tomatoes black-pepper','Dice washed tomatoes. Warm the beans, tomato and pepper in a saucepan over medium-low heat for 5–7 minutes, stirring regularly until steaming hot.','Beans and tomatoes are hot.',pot+'|'+board),
 task('Toast and serve','english-muffins baked-beans tomatoes','Toast the split muffins and spoon the hot beans over them. Serve immediately.','The muffins are toasted and the beans are hot.',toast+'|Plates')],{tomatoes:'Wash and dice.'});
B('banana-berry-smoothie-bowl','Banana and berry breakfast smoothie bowls','Vegetarian',10,[],'Thick fruit and yoghurt bowls finished with oats.',
 'banana:2 berries:300 greek-yoghurt:400 porridge-oats:80 honey:1',[
 task('Blend the fruit','banana berries greek-yoghurt honey','Peel the bananas and wash the berries. Reserve a handful of berries for topping. Blend remaining fruit, yoghurt and honey until thick and smooth; add a splash of water only if necessary.','The mixture is thick and spoonable.','Blender|Spoon'),
 task('Add the toppings','porridge-oats berries banana','Divide into bowls and top with remaining berries and oats. Serve immediately while chilled.','Bowls are ready.','Bowls|Spoon')],{banana:'Peel and break into chunks.'});
B('sausage-egg-hash','Sausage and scrambled egg breakfast hash','Pork',40,['hob'],'Golden potatoes, cooked sausage and softly scrambled eggs.',
 'potatoes:600 pork-sausages:4 eggs:4 onion:1 vegetable-oil:2 black-pepper:0.25',[
 task('Parboil the potatoes','potatoes','Dice scrubbed potatoes into 1.5 cm cubes. Cover with cold water, bring to the boil and simmer for 6–8 minutes until just tender. Drain and steam dry.','Potatoes are tender but hold their shape.','Saucepan|Colander',{handoff:'Start the sausages on a separate ring as soon as the potatoes are simmering.'}),
 task('Cook the sausages','pork-sausages vegetable-oil','Fry sausages in half the oil on medium heat for 15–20 minutes, turning regularly. '+sausageSafe+' Use clean tongs and a clean board to slice the cooked sausages. '+rawClean,'Sausages are thoroughly cooked.',meatPan,{ingredientAmounts:{'vegetable-oil':1}}),
 task('Make the hash and eggs','onion eggs vegetable-oil black-pepper potatoes pork-sausages','Heat the remaining oil in a large clean frying pan on medium-high. Fry diced onion and drained potatoes for 8–10 minutes, turning frequently until golden. Add sausage pieces, reduce to medium-low, pour in beaten eggs and gently stir until completely set. Season with pepper and serve.','Potatoes are golden, sausage piping hot and eggs fully set.','Frying pan|Turner|Bowl|Fork',{ingredientAmounts:{'vegetable-oil':1}})],{potatoes:'Scrub and dice into 1.5 cm pieces.'});
B('sweetcorn-egg-muffins','Sweetcorn and spring onion egg muffins','Vegetarian',30,['oven'],'Little savoury baked omelettes with sweetcorn and spring onions.',
 'eggs:8 sweetcorn:160 spring-onions:3 milk:60 vegetable-oil:1 black-pepper:0.25',[
 task('Fill the muffin tin','eggs sweetcorn spring-onions milk vegetable-oil black-pepper','Heat oven to 180°C fan / 200°C conventional. Grease two muffin tin holes per person with oil. Beat eggs with milk and pepper. Stir in drained sweetcorn and sliced spring onions. Divide into holes, no more than three-quarters full; use extra tin space for larger portions.','The mixture is divided evenly.','Oven|Muffin tin|Bowl|Whisk|Spoon'),
 task('Bake and serve','eggs sweetcorn','Bake 15–20 minutes until risen and fully set. Check a centre and bake longer if wet. Rest 3 minutes and loosen with a spoon.','The eggs are fully set in every muffin.','Oven gloves|Spoon')]);
B('spinach-mushroom-scramble','Spinach and mushroom scrambled eggs on toast','Vegetarian',20,['hob','toaster'],'Scrambled eggs with golden mushrooms and wilted spinach.',
 'eggs:8 spinach:100 mushrooms:200 butter:30 bread-slices:8 black-pepper:0.25',[
 task('Cook the vegetables','spinach mushrooms butter','Melt half the butter over medium-high heat. Fry sliced mushrooms 6–8 minutes, stirring until their liquid evaporates. Add spinach and stir 1–2 minutes until wilted. Transfer to a clean plate.','Mushrooms are browned and spinach is wilted.',pan+'|Plate',{ingredientAmounts:{butter:15}}),
 task('Scramble and toast','eggs butter bread-slices black-pepper mushrooms spinach','Toast the bread. Melt remaining butter in the pan over medium-low. Beat eggs with pepper, pour into the pan and stir gently for 3–5 minutes until completely set. Fold in cooked vegetables and spoon onto toast.','Eggs are set, vegetables hot and toast golden.',whisk+'|Frying pan|Turner|Toaster',{ingredientAmounts:{butter:15}})]);
B('banana-raisin-bread-pudding','Banana and raisin breakfast bread pudding','Vegetarian',45,['oven'],'Soft baked bread with banana, cinnamon and raisins.',
 'bread-slices:8 banana:2 eggs:3 milk:350 raisins:50 ground-cinnamon:1 butter:20',[
 task('Assemble the dish','bread-slices banana eggs milk raisins ground-cinnamon butter','Heat oven to 180°C fan / 200°C conventional. Grease a roughly 1.5 litre ovenproof dish for 4 servings; for larger batches use a larger or second dish with similar depth. Tear bread into bite-sized pieces and layer with sliced banana and raisins. Whisk eggs, milk and cinnamon, pour over the bread and press it down to soak. Rest 5 minutes.','All bread is moistened.',whisk+'|Ovenproof dish|Oven|Spoon'),
 task('Bake and serve','bread-slices eggs','Bake 25–30 minutes until golden and the centre is fully set, not liquid. Bake longer if needed. Rest briefly and serve warm.','Custard centre is fully cooked.','Oven gloves|Serving spoon')],{banana:'Peel and slice.'});
B('bacon-egg-pitta','Bacon and scrambled egg breakfast pittas','Pork',25,['hob'],'Soft warmed pittas filled with crisp bacon and fluffy eggs.',
 'pitta-breads:4 back-bacon:8 eggs:4 butter:15 black-pepper:0.25',[
 task('Fry the bacon','back-bacon','Fry rashers in a non-stick frying pan over medium heat for 8–10 minutes, turning regularly until steaming hot throughout. Cook in batches if needed and transfer with clean tongs.','Bacon is cooked through.','Frying pan|Tongs|Clean plate'),
 task('Scramble the eggs','eggs butter black-pepper','Melt butter in a clean pan over medium-low heat. Beat eggs with pepper, pour in and fold gently for 3–5 minutes until completely set.','Eggs are cooked through.',whisk+'|Frying pan|Turner'),
 task('Warm and fill the pittas','pitta-breads eggs back-bacon','Warm pittas as directed on the packet, using a dry frying pan if suitable. Carefully open each and fill with bacon and scrambled eggs. Serve immediately.','Pittas are warm and fillings are hot.','Frying pan|Knife')]);
B('cheddar-chive-savoury-muffins','Cheddar and spring onion breakfast muffins','Vegetarian',35,['oven'],'Soft savoury baked muffins with melted vegetarian cheddar and spring onions.',
 'self-raising-flour:240 eggs:2 milk:180 cheddar:100 spring-onions:3 vegetable-oil:2 black-pepper:0.25',[
 task('Make the muffins','self-raising-flour eggs milk cheddar spring-onions vegetable-oil black-pepper','Heat oven to 180°C fan / 200°C conventional. Line two muffin holes per person with paper cases. Mix flour, grated cheese, sliced spring onions and pepper. Beat eggs, milk and oil; fold into dry ingredients until just combined. Divide into cases no more than three-quarters full.','Batter divided evenly without overmixing.','Oven|Muffin tin|Paper cases|Bowl|Whisk|Spoon|Grater'),
 task('Bake and cool','self-raising-flour cheddar','Bake for 20–25 minutes until golden and a skewer inserted in the centre comes out without wet batter. Leave 5 minutes in the tin, then cool briefly on a rack and serve warm.','Muffin centres are cooked.','Oven gloves|Cooling rack|Skewer')]);

// LUNCHES — 25 distinct lunch options.
L('blt','Bacon, lettuce and tomato sandwiches','Pork',20,['hob'],'A classic BLT with crisp bacon, fresh salad and mayo.',
 'back-bacon:8 lettuce:80 tomatoes:2 bread-slices:8 mayonnaise:3',[
 task('Prepare the salad','lettuce tomatoes bread-slices mayonnaise','Wash and dry lettuce and slice tomatoes. Lay out bread and spread mayonnaise evenly. Keep the prepared salad and bread away from raw bacon.','The sandwich bases are ready.',board+'|Knife'),
 task('Cook bacon and assemble','back-bacon bread-slices lettuce tomatoes mayonnaise','Fry the rashers in a large non-stick frying pan over medium heat for 8–10 minutes, turning regularly until cooked through and steaming hot. Use clean tongs to add cooked bacon, lettuce and tomato to sandwiches. Serve straight away.','Bacon is cooked and sandwiches are filled.','Frying pan|Tongs|Clean plate')],{tomatoes:'Wash and slice.'});
L('chicken-tikka-flatbreads','Chicken tikka flatbreads with cucumber yoghurt','Chicken',30,['hob'],'Mild spiced chicken with cucumber and cooling yoghurt.',
 'chicken-breast:500 flatbreads:4 greek-yoghurt:160 curry-powder:2:tsp cucumber:0.5 lettuce:80 vegetable-oil:1 lemon-juice:15',[
 task('Prepare the salad and sauce','cucumber lettuce greek-yoghurt lemon-juice','Wash lettuce and cucumber; dry and slice cucumber. Mix the measured yoghurt and lemon juice in a clean bowl. Keep chilled and separate from raw chicken.','Salad and yoghurt sauce are ready.',board+'|Bowl|Spoon'),
 task('Cook the tikka chicken','chicken-breast curry-powder vegetable-oil','Cut chicken into 2 cm strips on a separate board and rub with curry powder. '+rawClean+' Heat oil over medium-high heat. Fry in a single layer for 8–10 minutes, turning regularly. Work in batches if needed. '+chickenSafe,'Chicken is browned and fully cooked.',meatPan),
 task('Fill the flatbreads','flatbreads chicken-breast cucumber lettuce greek-yoghurt','Warm the flatbreads in a dry frying pan according to their packet. Fill evenly with salad, hot chicken and yoghurt sauce. Fold and serve.','Flatbreads are warm and filled.','Frying pan|Plates')],{cucumber:'Wash and thinly slice.'});
L('lemon-chicken-pasta-salad','Lemon chicken and cucumber pasta salad','Chicken',30,['hob'],'Tender chicken and pasta tossed with fresh cucumber and lemon dressing; serve warm.',
 'chicken-breast:480 pasta:300 cucumber:0.5 cherry-tomatoes:200 olive-oil:2 lemon-juice:25 black-pepper:0.25',[
 task('Start the pasta','pasta','Bring a saucepan of water to a boil, add pasta and cook for its packet cooking time. Drain when tender.','Pasta is tender and drained.','Saucepan|Colander',{handoff:'While pasta is cooking, start the chicken; allow extra time for batches.'}),
 task('Cook the chicken','chicken-breast olive-oil','Cut chicken into 2 cm strips on a separate board. '+rawClean+' Heat half the oil on medium-high; fry in one layer for 8–10 minutes, turning regularly. '+chickenSafe,'Chicken is cooked through.',meatPan,{ingredientAmounts:{'olive-oil':1}}),
 task('Toss and serve','cucumber cherry-tomatoes olive-oil lemon-juice black-pepper chicken-breast pasta','Dice washed cucumber and halve washed tomatoes on a clean board. In a clean bowl toss hot drained pasta and cooked chicken with salad, remaining oil, lemon juice and pepper. Serve immediately.','Chicken is fully cooked and dressing evenly coats the pasta.',board+'|Bowl|Spoon',{ingredientAmounts:{'olive-oil':1}})],{cucumber:'Wash and dice into 1 cm pieces.'});
L('tuna-cucumber-sandwich','Tuna and cucumber sandwiches','Fish',10,[],'A simple tuna mayo sandwich with crisp cucumber.',
 'tuna:2 bread-slices:8 cucumber:0.5 mayonnaise:3 lemon-juice:10 black-pepper:0.25',[
 task('Mix the tuna','tuna mayonnaise lemon-juice black-pepper','Drain the tuna thoroughly. Flake in a bowl with mayonnaise, lemon juice and pepper.','The filling is mixed but not watery.','Bowl|Fork|Tin opener'),
 task('Fill the sandwiches','bread-slices cucumber tuna mayonnaise','Wash and slice cucumber thinly. Divide the tuna filling and cucumber evenly between slices of bread, close the sandwiches and serve. Keep chilled if packing for later.','Sandwiches are filled evenly.',board+'|Knife')],{cucumber:'Wash and thinly slice.'});
L('prawn-mayo-rolls','Prawn mayonnaise and lettuce rolls','Fish',20,['hob'],'Freshly cooked prawns in lemon mayo with crisp lettuce.',
 'raw-prawns:400 bread-rolls:4 mayonnaise:4 lemon-juice:15 lettuce:80 vegetable-oil:1 black-pepper:0.25',[
 task('Prepare the dressing and rolls','bread-rolls mayonnaise lemon-juice lettuce black-pepper','Split rolls and wash and dry the lettuce. Mix mayonnaise, lemon juice and pepper in a clean bowl and refrigerate until needed.','Salad and dressing are ready.',board+'|Bowl|Spoon'),
 task('Cook the prawns','raw-prawns vegetable-oil','Pat thawed raw prawns dry with kitchen paper on a separate board. Wash hands and any utensils that touched raw prawns. Heat oil over medium-high heat; fry prawns in a single layer for 3–5 minutes, turning frequently. Cook in batches if needed. Check that the thickest prawns are opaque and firm throughout, with no translucent centre.','All prawns are fully cooked.','Frying pan|Tongs|Kitchen paper|Separate board|Clean plate'),
 task('Assemble the rolls','raw-prawns bread-rolls lettuce mayonnaise','Let steam escape briefly on a clean plate, toss cooked prawns with chilled dressing and fill rolls with lettuce and prawns. Eat immediately; for a cold packed lunch, chill cooked prawns promptly before mixing.','Prawns are cooked and rolls are ready.','Clean bowl|Spoon')]);
L('salmon-potato-salad','Warm salmon and mustard potato salad','Fish',35,['hob','oven'],'Oven-baked salmon with tender potatoes and a mustard dressing.',
 'salmon:4 potatoes:600 cucumber:0.5 spring-onions:3 olive-oil:2 dijon-mustard:2 lemon-juice:25 black-pepper:0.25',[
 task('Start the potatoes','potatoes','Scrub potatoes and cut into roughly 2 cm pieces. Cover with cold water, bring to a boil and simmer for 12–15 minutes until tender. Drain.','Potatoes are fork-tender.','Saucepan|Colander',{handoff:'Preheat the oven while the potatoes boil; put the salmon in when the potatoes are simmering.'}),
 task('Bake the salmon','salmon olive-oil','Heat oven to 180°C fan / 200°C conventional. Place similar-sized salmon fillets on a lined tray, brush with half the oil and bake 12–16 minutes. Check the thickest part is steaming hot, opaque and flakes apart easily. Cook longer if needed. Wash utensils used with raw fish.','Salmon is cooked through.',tray+'|Baking paper|Clean fork',{ingredientAmounts:{'olive-oil':1}}),
 task('Dress and serve','cucumber spring-onions olive-oil dijon-mustard lemon-juice black-pepper salmon potatoes','Dice washed cucumber, slice spring onions and whisk remaining olive oil, mustard, lemon juice and pepper. Toss with drained potatoes and salad; serve with fully cooked salmon. Eat straight away.','Potatoes are tender and salmon is fully cooked.',board+'|Bowl|Whisk',{ingredientAmounts:{'olive-oil':1}})],{potatoes:'Scrub and cut into 2 cm pieces.',cucumber:'Wash and dice.'});
L('pork-apple-slaw-wrap','Pork and apple slaw wraps','Pork',30,['hob'],'Tender pork strips with crunchy apple and cabbage slaw.',
 'pork-tenderloin:450 tortillas:4 apples:1 cabbage:160 carrots:1 greek-yoghurt:100 lemon-juice:15 vegetable-oil:1 smoked-paprika:1 black-pepper:0.25',[
 task('Make the apple slaw','apples cabbage carrots greek-yoghurt lemon-juice black-pepper','Wash and core apple, then grate. Finely shred cabbage and grate carrot. Mix in yoghurt, lemon juice and pepper in a clean bowl and refrigerate.','Slaw is crisp and evenly coated.','Chopping board|Knife|Grater|Bowl|Spoon'),
 task('Cook the pork','pork-tenderloin smoked-paprika vegetable-oil','Slice pork tenderloin across the grain into 1 cm medallions and cut into strips on a separate raw-meat board. Coat with paprika. '+rawClean+' Heat oil on medium-high, fry in one layer for 7–9 minutes, turning regularly. '+porkSafe,'Pork is fully cooked and hot.',meatPan),
 task('Make the wraps','tortillas pork-tenderloin apples cabbage','Warm tortillas as directed on the packet. Divide slaw and pork between them, fold the bottom and sides in and serve.','Wraps are ready.','Frying pan|Plates')],{apples:'Wash, core and grate.',carrots:'Scrub or peel and grate.'});
L('beef-pepper-wraps','Hot beef and pepper wraps','Beef',30,['hob'],'Quick pan-fried beef strips and sweet peppers with yoghurt.',
 'beef-strips:400 peppers:2 onion:1 tortillas:4 greek-yoghurt:100 smoked-paprika:1 vegetable-oil:1 black-pepper:0.25',[
 task('Cook the vegetables','peppers onion vegetable-oil','Cut the prepared peppers and onion into thin strips. Heat half the oil in a large pan on medium-high. Fry vegetables 5–7 minutes, stirring often until tender-crisp. Move to a clean plate.','Peppers are tender-crisp.',pan+'|'+board,{ingredientAmounts:{'vegetable-oil':0.5}}),
 task('Cook the beef','beef-strips smoked-paprika vegetable-oil black-pepper','Heat remaining oil on medium-high. Fry chilled beef strips in one uncrowded layer for 5–7 minutes, turning often; cook in batches if needed. Stir in paprika and pepper, check the centre of the thickest pieces with a clean food thermometer reaches 75°C for 30 seconds. Cook longer and recheck if needed, then return the vegetables. '+rawClean,'Beef and vegetables are hot throughout.',meatPan,{ingredientAmounts:{'vegetable-oil':0.5}}),
 task('Warm and fill wraps','tortillas greek-yoghurt beef-strips peppers onion','Warm tortillas as directed on the packet. Divide beef and pepper mixture between wraps, add yoghurt and fold. Serve hot.','Wraps are ready.','Frying pan|Spoon')],{peppers:'Deseed and cut into thin strips.',onion:'Peel and thinly slice.'});
L('ham-salad-bagels','Ham, cucumber and mustard bagels','Pork',10,[],'Fresh bagels with cooked ham, cucumber and a mild mustard dressing.',
 'bagels:4 cooked-ham:200 cucumber:0.5 lettuce:80 mayonnaise:2 dijon-mustard:1',[
 task('Make the dressing','mayonnaise dijon-mustard','Mix mayonnaise and mustard in a small bowl.','The dressing is smooth.',bowl),
 task('Fill the bagels','bagels cooked-ham cucumber lettuce mayonnaise','Wash and dry lettuce and thinly slice cucumber. Spread bagel halves with dressing, add cooked ham and salad, then close. Refrigerate if not eating immediately.','Bagels are evenly filled.',board+'|Knife')],{cucumber:'Wash and thinly slice.'});
L('chicken-sweetcorn-egg-soup','Chicken, sweetcorn and egg soup','Chicken',30,['hob'],'A warming clear chicken and sweetcorn soup with ribbons of egg.',
 'chicken-breast:360 chicken-stock:1000 sweetcorn:200 eggs:2 spring-onions:3 soy-sauce:1:tbsp ginger:10',[
 task('Cook the chicken in the broth','chicken-breast chicken-stock ginger','Cut chicken into 2 cm pieces on a separate board. '+rawClean+' Bring prepared stock and grated ginger to the boil in a large saucepan, add chicken and reduce to a gentle simmer for 10–12 minutes. '+chickenSafe,'Chicken is fully cooked.', 'Large saucepan|Separate board|Knife|Ladle|Food thermometer'),
 task('Finish the soup','sweetcorn eggs spring-onions soy-sauce chicken-breast chicken-stock','Add drained sweetcorn and return to a gentle bubble for 3–4 minutes. Beat eggs in a clean bowl. Stir soup gently and drizzle egg slowly into it, simmer for 2–3 minutes until the egg ribbons are fully set. Stir in spring onions and soy sauce and serve steaming hot.','Egg ribbons are cooked and soup is steaming hot.',pot+'|Bowl|Fork|Ladle')]);
L('pea-mint-soup','Pea and mint soup with bread','Vegetarian',25,['hob'],'A simple bright green soup with sweet peas and fresh mint.',
 'frozen-peas:600 onion:1 garlic:2 veg-stock:800 fresh-mint:10 olive-oil:1 bread-slices:8 black-pepper:0.25',[
 task('Make the soup','onion garlic olive-oil frozen-peas veg-stock fresh-mint black-pepper','Heat oil on medium in a large saucepan. Soften diced onion for 5 minutes, stir in garlic for 30 seconds. Add stock and frozen peas, bring to the boil and gently simmer 7–10 minutes until peas are tender and hot. Stir in chopped mint and pepper.','The peas are tender and hot.',pot),
 task('Blend and serve','bread-slices frozen-peas veg-stock','Take the saucepan off the heat. Carefully blend with a stick blender, keeping the head submerged; avoid splashes. Return to gentle heat if needed and serve hot with the bread.','Soup is smooth and steaming hot.','Stick blender|Ladle|Bowls')]);
L('creamy-mushroom-soup','Creamy mushroom soup with bread','Vegetarian',30,['hob'],'A smooth mushroom soup with milk and a little butter.',
 'mushrooms:500 onion:1 garlic:2 butter:25 plain-flour:25 milk:300 veg-stock:600 bread-slices:8 black-pepper:0.25',[
 task('Fry the mushrooms','mushrooms onion garlic butter','Melt butter in a large saucepan over medium heat. Fry diced onion 5 minutes, then sliced mushrooms 6–8 minutes, stirring until soft and their liquid evaporates. Add garlic for 30 seconds.','The mushrooms are golden and the onion softened.',pot),
 task('Make and blend the soup','plain-flour milk veg-stock black-pepper mushrooms onion','Stir in flour for 1 minute, then gradually stir in stock and milk. Bring to a gentle simmer and cook for 8–10 minutes, stirring often, until lightly thickened. Take off the heat and carefully blend with a stick blender. Season with pepper.','Soup is smooth and steaming hot.',pot+'|Whisk|Stick blender'),
 task('Serve','bread-slices mushrooms','Ladle hot soup into bowls and serve with the bread.','Soup is hot and ready.','Ladle|Bowls')]);
L('roasted-tomato-pepper-soup','Roasted tomato and pepper soup','Vegetarian',50,['oven','hob'],'Roasted tomatoes and sweet peppers blended into a warming soup.',
 'tomatoes:6 peppers:2 onion:1 garlic:3 olive-oil:2 veg-stock:600 bread-slices:8 '+seasoning,[
 task('Roast the vegetables','tomatoes peppers onion garlic olive-oil salt black-pepper','Heat oven to 200°C fan / 220°C conventional. Quarter washed tomatoes, deseeded peppers and peeled onion. Put on a large tray with peeled garlic, oil and seasoning. Roast 25–30 minutes until softened and lightly charred; use two trays if crowded.','The vegetables are tender and roasted.',tray+'|'+board),
 task('Blend the soup','veg-stock tomatoes peppers','Transfer roasted vegetables and tray juices to a large saucepan. Add stock and bring to a gentle simmer for 5 minutes. Take off heat and carefully blend with a stick blender. Check soup is piping hot.','Soup is blended and steaming hot.',pot+'|Stick blender'),
 task('Serve','bread-slices tomatoes','Divide soup into bowls and serve with bread.','Soup is ready to eat.','Ladle|Bowls')],{tomatoes:'Wash and quarter.',peppers:'Deseed and cut into quarters.',onion:'Peel and quarter.'});
L('butter-bean-toast','Tomato, butter bean and spinach toast','Vegetarian',20,['hob','toaster'],'Soft butter beans in a garlicky tomato sauce served on toast.',
 'butter-beans:2 chopped-tomatoes:400 garlic:2 spinach:100 olive-oil:1 bread-slices:8 '+seasoning,[
 task('Make the butter bean topping','butter-beans chopped-tomatoes garlic spinach olive-oil salt black-pepper','Heat oil over medium-low. Stir crushed garlic for 30 seconds, add tomatoes, drained butter beans and seasoning and simmer for 8–10 minutes, stirring often. Stir in spinach for 1–2 minutes until wilted.','Topping is thick and steaming hot.',pan),
 task('Toast and serve','bread-slices butter-beans spinach','Toast bread towards the end of cooking. Divide hot topping between slices.','Toast is hot and topping evenly divided.',toast+'|Plates')]);
L('bacon-bean-jackets','Baked jacket potatoes with bacon and beans','Pork',75,['oven','hob'],'Classic crisp-skinned potatoes topped with smoky bacon and beans.',
 'potatoes:4:large back-bacon:4 baked-beans:600 vegetable-oil:1 black-pepper:0.25',[
 task('Bake the jacket potatoes','potatoes vegetable-oil','Heat oven to 200°C fan / 220°C conventional. Scrub and dry similar-sized baking potatoes (around 250g each). Prick with a fork, rub with oil and bake on a tray for 50–65 minutes until a knife slides easily through the centre. Cook longer if needed.','Skins are crisp and centres soft.',tray+'|Fork|Knife',{handoff:'Start the topping when potatoes have approximately 15 minutes left.'}),
 task('Cook the bacon and beans','back-bacon baked-beans black-pepper','Fry rashers over medium heat for 8–10 minutes, turning often, until cooked through and steaming hot. Transfer to a clean board, slice, then add to a saucepan of beans and pepper. Heat gently for 4–5 minutes, stirring until piping hot.','Bacon is cooked and beans are steaming.', 'Frying pan|Tongs|Clean board|Knife|Saucepan|Spoon'),
 task('Fill the jackets','potatoes back-bacon baked-beans','Split each hot tender potato carefully, fluff the centre with a fork and spoon over the bacon and beans. Serve.','Potatoes are soft and filled.','Fork|Plates|Spoon')],{potatoes:'Scrub and dry; leave whole and prick just before baking.'});
L('curried-chickpea-jackets','Mild curried chickpea jacket potatoes','Vegetarian',75,['oven','hob'],'Baked jacket potatoes filled with gently spiced chickpeas.',
 'potatoes:4:large chickpeas:480 chopped-tomatoes:400 onion:1 curry-powder:2:tsp vegetable-oil:2 greek-yoghurt:80 '+seasoning,[
 task('Bake the potatoes','potatoes vegetable-oil','Heat oven to 200°C fan / 220°C conventional. Scrub and dry equal-sized baking potatoes, prick with a fork, rub with half the oil and roast 50–65 minutes until completely tender.','Centres are soft and skins crisp.',tray+'|Fork',{ingredientAmounts:{'vegetable-oil':1},handoff:'Make the chickpea filling when potatoes have about 20 minutes remaining.'}),
 task('Cook chickpea curry','chickpeas chopped-tomatoes onion curry-powder vegetable-oil salt black-pepper','Heat remaining oil in a saucepan on medium. Fry diced onion 5 minutes, stir in curry powder for 30 seconds, then add drained chickpeas, tomatoes and seasoning. Simmer 10–12 minutes, stirring occasionally until thick and hot.','Chickpeas are piping hot and sauce has thickened.',pot,{ingredientAmounts:{'vegetable-oil':1}}),
 task('Fill and serve','greek-yoghurt potatoes chickpeas','Split the tender jackets carefully and fill with hot chickpeas. Top with the measured yoghurt and serve.','Potatoes are soft and topping hot.','Fork|Spoon|Plates')],{potatoes:'Scrub and dry; leave whole.'});
L('roast-veg-chickpea-ciabatta','Roasted pepper and chickpea ciabatta','Vegetarian',40,['oven'],'Warm roasted vegetables and lemony mashed chickpeas in crisp ciabatta.',
 'ciabatta:4 peppers:2 onion:1 chickpeas:240 lemon-juice:20 olive-oil:2 garlic:1 '+seasoning,[
 task('Roast the vegetables','peppers onion olive-oil salt black-pepper','Heat oven to 200°C fan / 220°C conventional. Slice deseeded peppers into thick strips and peeled onion into wedges. Toss with half the oil and seasoning, spread on a tray and roast 20–25 minutes until tender.','Peppers are tender and lightly coloured.',tray+'|'+board,{ingredientAmounts:{'olive-oil':1}}),
 task('Make the chickpea spread','chickpeas lemon-juice garlic olive-oil','Mash drained ready-cooked chickpeas in a bowl with lemon juice, crushed garlic and remaining oil until spreadable. Add a small splash of water if too thick.','Spread holds together and is smooth enough to spoon.','Bowl|Fork',{ingredientAmounts:{'olive-oil':1}}),
 task('Warm and fill','ciabatta peppers chickpeas','Split the rolls and warm according to packet directions during the final few minutes of roasting. Spread with chickpeas and fill with hot roasted vegetables. Serve.','Rolls are warm and filling evenly distributed.',tray+'|Knife')],{peppers:'Wash, deseed and cut into thick strips.',onion:'Peel and cut into wedges.'});
L('curried-egg-pittas','Curried egg mayonnaise pittas','Vegetarian',25,['hob'],'Fully cooked eggs in a mild curry dressing with crisp salad.',
 'eggs:6 pitta-breads:4 lettuce:80 cucumber:0.5 mayonnaise:3 curry-powder:1:tsp mango-chutney:1',[
 task('Cook the eggs','eggs','Lower eggs into gently boiling water using a spoon and boil 10–12 minutes until whites and yolks are fully set. Drain and cool under cold running water, then peel.','Eggs are completely cooked and cooled.','Saucepan|Slotted spoon|Bowl'),
 task('Make the filling','mayonnaise curry-powder mango-chutney eggs','Chop the peeled eggs on a clean board. Mix mayo, mild curry powder and chutney, then fold in eggs. Keep chilled if not serving immediately.','Filling is evenly mixed.',board+'|Bowl|Spoon'),
 task('Fill pittas','pitta-breads lettuce cucumber eggs mayonnaise','Warm pittas according to packet directions in a dry pan. Carefully open, add washed dried lettuce and sliced cucumber, then share filling between pittas. Eat promptly or refrigerate.','Pittas are filled and ready.','Frying pan|Knife|Clean board')],{cucumber:'Wash and thinly slice.'});
L('chicken-cucumber-rice-bowls','Lemon chicken and cucumber rice bowls','Chicken',30,['hob'],'Hot fluffy rice with freshly cooked lemon chicken and crisp cucumber.',
 'chicken-breast:480 rice:240 cucumber:0.5 spring-onions:3 lemon-juice:20 smoked-paprika:1 vegetable-oil:1 greek-yoghurt:100 black-pepper:0.25',[
 task('Start the rice','rice','Check the rice packet for water quantity and cooking time. Rinse if advised, then cook according to packet directions until tender. Drain if needed and keep hot.','Rice is tender and hot.', 'Saucepan|Lid|Colander',{handoff:'Start chicken once the rice is cooking; return to check rice at the packet time.'}),
 task('Cook the chicken','chicken-breast lemon-juice smoked-paprika vegetable-oil black-pepper','Cut chicken into 2 cm pieces on a separate board. Coat with lemon juice, paprika and pepper. '+rawClean+' Heat oil over medium-high heat and fry in one layer for 8–10 minutes, turning frequently. '+chickenSafe,'Chicken is cooked through and browned.',meatPan),
 task('Assemble the bowls','cucumber spring-onions greek-yoghurt chicken-breast rice','Wash and dice cucumber and slice spring onions on a clean board. Divide steaming rice into bowls, add cooked chicken, cucumber and spring onions and top with yoghurt. Serve promptly.','Rice and chicken are hot and bowls assembled.',board+'|Bowls|Spoon')],{cucumber:'Wash and dice.'});
L('sausage-tomato-pasta','Sausage and cherry tomato lunch pasta','Pork',40,['hob'],'A quick sausage pasta with sweet cherry tomatoes.',
 'pork-sausages:4 pasta:300 cherry-tomatoes:250 onion:1 garlic:2 olive-oil:1 black-pepper:0.25',[
 task('Start the pasta','pasta','Bring water to a boil and cook pasta according to the packet time. Reserve a small mug of cooking water before draining.','Pasta is tender.','Saucepan|Colander|Heatproof mug',{handoff:'Start the sausages while the pasta cooks.'}),
 task('Cook the sausages','pork-sausages olive-oil','Heat oil on medium in a large pan. Fry sausages for 15–20 minutes, turning every few minutes. '+sausageSafe+' Slice on a clean board. '+rawClean,'Sausages are fully cooked.',meatPan),
 task('Cook tomatoes and toss','cherry-tomatoes onion garlic black-pepper pork-sausages pasta','In the same pan over medium heat fry finely diced onion for 4–5 minutes until soft, add garlic and halved cherry tomatoes and cook 4–5 minutes until softened. Add cooked sausage and drained pasta, pepper and a splash of reserved pasta water. Toss and heat through.','Everything is hot and coated with tomato juices.',pan+'|'+board)]);
L('warm-potato-chickpea-salad','Warm chickpea, potato and mustard salad','Vegetarian',25,['hob'],'Tender potatoes, chickpeas and fresh salad in a tangy mustard dressing.',
 'potatoes:600 chickpeas:360 cucumber:0.5 spring-onions:3 olive-oil:2 lemon-juice:20 dijon-mustard:2 black-pepper:0.25',[
 task('Cook the potatoes','potatoes','Scrub and cut potatoes into 2 cm pieces, cover with cold water, bring to boil and simmer 12–15 minutes until fork-tender. Drain well.','Potatoes are tender and drained.','Saucepan|Colander'),
 task('Make the dressing and salad','chickpeas cucumber spring-onions olive-oil lemon-juice dijon-mustard black-pepper potatoes','Drain and rinse ready-cooked chickpeas. Wash and dice cucumber, slice spring onions. Whisk oil, lemon juice, mustard and pepper; toss chickpeas, warm potatoes and salad with dressing. Serve straight away.','Salad is evenly dressed.','Bowl|Whisk|Knife|Chopping board')],{potatoes:'Scrub and cut into 2 cm chunks.',cucumber:'Wash and dice.'});
L('chicken-mushroom-toastie','Chicken and garlic mushroom toasted sandwiches','Chicken',35,['hob'],'Hot freshly cooked chicken and golden garlic mushrooms in pan-toasted bread.',
 'chicken-breast:400 mushrooms:200 garlic:2 bread-slices:8 vegetable-oil:2 mayonnaise:2 black-pepper:0.25',[
 task('Cook the chicken','chicken-breast vegetable-oil','Cut chicken into 2 cm strips on a separate board. '+rawClean+' Heat half the oil on medium-high in a frying pan and fry in a single layer for 8–10 minutes, turning often. '+chickenSafe+' Transfer to a clean plate.','Chicken is fully cooked.',meatPan,{ingredientAmounts:{'vegetable-oil':1}}),
 task('Fry the mushrooms','mushrooms garlic vegetable-oil black-pepper','Heat remaining oil in a clean pan on medium-high; fry sliced mushrooms 6–8 minutes until golden and dry. Add crushed garlic for 30 seconds and pepper.','Mushrooms are browned, not watery.',pan,{ingredientAmounts:{'vegetable-oil':1}}),
 task('Fill and toast the sandwiches','bread-slices mayonnaise chicken-breast mushrooms','Spread bread with mayo and divide cooked chicken and mushrooms between sandwiches. Toast in a clean dry non-stick pan over medium-low for 2–3 minutes on each side until bread is golden and filling hot. Work in batches.','Toast is crisp and filling piping hot.','Frying pan|Turner|Knife')]);
L('tuna-tomato-toast','Tuna and tomato open toast sandwiches','Fish',15,['hob','toaster'],'Warm garlicky tomato and tuna on crisp toast, without cheese.',
 'tuna:2 cherry-tomatoes:240 garlic:2 olive-oil:1 bread-slices:8 black-pepper:0.25',[
 task('Cook the tomatoes and tuna','cherry-tomatoes garlic olive-oil tuna black-pepper','Heat oil in a pan on medium-low. Stir in crushed garlic for 30 seconds, then halved tomatoes. Cook 4–6 minutes until softened. Add drained tuna and pepper, break up lightly and cook 2–3 minutes until steaming hot.','Tomatoes are soft and topping is hot.',pan),
 task('Toast and serve','bread-slices tuna cherry-tomatoes','Toast the bread and divide the warm tuna tomato topping over the slices. Serve immediately.','Toast is crisp and the topping is hot.',toast+'|Plates')]);
L('chicken-pea-pasta','Chicken and pea creamy lunch pasta','Chicken',30,['hob'],'Tender chicken and peas with a light yoghurt sauce instead of cheese.',
 'chicken-breast:400 pasta:300 frozen-peas:200 greek-yoghurt:160 garlic:2 vegetable-oil:1 black-pepper:0.25 lemon-juice:10',[
 task('Cook the pasta and peas','pasta frozen-peas','Bring water to the boil and cook pasta for its packet time. Add frozen peas for the final 3–4 minutes or their packet cooking time. Drain, reserving a small mug of hot cooking water.','Pasta is tender and peas are fully cooked.','Saucepan|Colander|Heatproof mug',{handoff:'Once pasta is cooking, start the chicken.'}),
 task('Cook the chicken','chicken-breast garlic vegetable-oil black-pepper','Cut chicken into 2 cm pieces on a separate board. '+rawClean+' Heat oil over medium-high, fry chicken for 8–10 minutes, turning often. Add crushed garlic for the final 30 seconds and pepper. '+chickenSafe,'Chicken is fully cooked.',meatPan),
 task('Finish the pasta','greek-yoghurt lemon-juice chicken-breast pasta frozen-peas','Take the chicken pan off the heat. Add drained hot pasta and peas, yoghurt and lemon juice. Loosen with a little hot reserved pasta water and toss; do not boil the yoghurt. Serve immediately while hot.','Pasta is evenly coated and chicken cooked through.','Heatproof spoon|Plates')]);
L('ham-leek-potato-soup','Ham, leek and potato soup','Pork',35,['hob'],'A hearty chunky leek and potato soup with cooked ham.',
 'potatoes:600 leeks:280 cooked-ham:160 veg-stock:900 butter:20 milk:150 black-pepper:0.25 bread-slices:8',[
 task('Soften the leeks','leeks butter','Melt butter in a large saucepan over medium-low heat. Add washed sliced leeks and stir for 6–8 minutes until soft, not brown.','Leeks have softened.',pot),
 task('Simmer and finish the soup','potatoes veg-stock cooked-ham milk black-pepper','Peel and dice potatoes into 2 cm pieces. Add stock and potatoes, bring to a boil then simmer 15–20 minutes until fork-tender. Stir in chopped cooked ham and milk, heat gently for 3–5 minutes until piping hot; do not boil hard. Season with pepper.','Potatoes are tender and soup is steaming hot.',pot+'|'+board),
 task('Serve','bread-slices potatoes leeks cooked-ham','Ladle soup into bowls and serve with bread.','Soup and bread are ready.','Ladle|Bowls')],{potatoes:'Peel and cut into 2 cm dices.','cooked-ham':'Dice and refrigerate.'});
})();
