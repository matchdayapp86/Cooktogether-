/* Original development recipes; method references are comparisons, not kitchen tests. */
(()=>{
'use strict';
const task=(title,uses,instructions,check,tools=[])=>({title,uses,instructions,check,tools,skills:[],sourceStage:0});
const I=(id,name,n,unit='g',aisle='Chilled')=>[id,name,n,unit,aisle];
const bread=()=>I('bread-slices','Sliced bread',8,'slices','Bakery');
const oil=()=>I('olive-oil','Olive oil',1,'tbsp','Oils & condiments');
const base=(id,title,ingredients,tasks,extra={})=>({id,title,mealType:'Breakfast',category:'Vegetarian',emoji:'🍳',theme:'golden',time:20,servings:4,cost:0,description:'A breakfast with clear instructions for each cooking task.',tags:['Breakfast','Vegetarian'],allergens:[],ingredients,beginnerTasks:tasks.map((t,n)=>({...t,sourceStage:n})),steps:tasks.map(t=>t.instructions),prep:Object.fromEntries(ingredients.map(i=>[i[0],'Measure the amount shown. Keep chilled ingredients refrigerated until needed.'])),flavour:'Prepare fresh and serve as soon as it is ready.',family:'Amounts are for everyone eating. Check the displayed quantities before starting.',reviewStatus:'Development recipe — not kitchen-tested by Cook Together',instructionVersion:30,...extra,safety:{recipeAllergens:extra.allergens||[],cooking:'Follow the steps and product labels; keep chilled food refrigerated until needed.',...extra.safety}});
const specs={
 'breakfast-full-english':{title:'Build your own full English',sausage:2,bacon:2,eggs:1,sides:true},
 'breakfast-bacon-sandwich':{title:'Bacon breakfast sandwich',bacon:2},
 'breakfast-sausage-bap':{title:'Sausage breakfast bap',sausage:2,roll:true},
 'breakfast-bacon-egg-muffin':{title:'Bacon and egg breakfast muffin',bacon:2,eggs:1,muffin:true},
 'breakfast-sausage-egg-muffin':{title:'Sausage, egg and cheese muffin',sausage:1,eggs:1,muffin:true,cheese:true},
 'breakfast-veggie-cooked':{title:'Build your own vegetarian breakfast',sausage:2,eggs:1,sides:true,veggie:true}
};
const meatCheck='Use a clean probe in the thickest centre: at least 75°C for 30 seconds. Without a probe, cut through the thickest part and check it is steaming throughout, with no pink meat and clear juices. Cook longer if needed.';
const sausageReference='https://www.bbcgoodfood.com/recipes/air-fryer-sausages';
const sausageCookingReference='https://www.bbcgoodfood.com/howto/guide/how-cook-sausages';
const baconReference='https://www.bbcgoodfood.com/howto/guide/how-cook-bacon';
const baconAirReference='https://www.bbcgoodfood.com/videos/easy-air-fryer-bacon';
const thickBaconReference='https://www.truebites.co.uk/products/smoked-back-bacon';
const ovenBaconTiming='Choose the timing for your rashers. Bake thinner rashers for about 10–15 minutes, turning with tongs halfway through. Bake thicker rashers for about 12–20 minutes, turning with tongs halfway through.';
const list=new Intl.ListFormat('en-GB');
function cooked(id,s,c){
 const split=c.method==='oven-air', baconAir=split||c.method==='air';
 const veg=!!s.veggie, air=c.method==='air', ingredients=[],tasks=[];
 const sausageId=veg?'vegetarian-sausages':'pork-sausages';
 const baconInOven=c.method==='bacon-oven', sausageOnHob=c.method==='hob';
 const oven=(c.sausage&&!air&&!sausageOnHob)||baconInOven, usesAir=baconAir&&(c.sausage||c.bacon);
 const hob=s.sides||c.eggs||sausageOnHob||(c.bacon&&!baconAir&&!baconInOven);
 const ovenMeats=list.format([c.sausage?'sausages':'',baconInOven?'bacon':''].filter(Boolean));
 const hold=s.sides&&(c.sausage||c.bacon);
 if(c.sausage)ingredients.push(I(sausageId,veg?'Vegetarian sausages':'Pork sausages',c.sausage*4,'whole'));
 if(c.bacon)ingredients.push(I('back-bacon','Back bacon rashers',c.bacon*4,'slices'));
 if(c.eggs)ingredients.push(I('eggs','Large eggs',c.eggs*4,'whole'));
 if(s.sides||c.eggs)ingredients.push(oil());
 if(s.sides)ingredients.push(I('mushrooms','Mushrooms',300),I('tomatoes','Tomatoes',4,'whole','Produce'),I('baked-beans','Baked beans in tomato sauce',800,'g','Tins & jars'),bread());
 else if(s.roll||s.muffin)ingredients.push(I(s.muffin?'english-muffins':'bread-rolls',s.muffin?'English muffins':'Bread rolls',4,'whole','Bakery'));
 else ingredients.push(bread());
 if(s.cheese)ingredients.push(I('cheddar','Cheddar',80));
 const setup=['Use the ingredient amounts shown for everyone eating.'];
 const equipment=[];
 if(oven){
  setup.push(veg?'Preheat the oven as directed on the vegetarian sausage packet.':`Preheat the oven to 180°C fan / 200°C conventional for the ${ovenMeats}. Follow the packet if it gives a different setting.`);
  equipment.push('Oven','Oven gloves',baconInOven&&c.sausage?'Two rimmed baking trays':'Rimmed baking tray');
 }
 if(usesAir){
  const fillings=list.format([c.sausage&&!split?'sausages':'',c.bacon?'bacon':''].filter(Boolean));
  setup.push(`Use the air fryer for the ${fillings}. Leave space around each piece and cook in batches if needed.`);
  equipment.push('Air fryer');
 }
 if(hob){
  const hobItems=[sausageOnHob?'sausages':'',c.bacon&&!baconAir&&!baconInOven?'bacon':'',c.eggs?'eggs':'',...(s.sides?['mushrooms','tomatoes','beans']:[])].filter(Boolean);
  setup.push(`Use the hob for the ${list.format(hobItems)}.`);
  equipment.push('Hob');
 }
 if(s.roll||s.muffin)equipment.push('Grill');
 if(hold){
  setup.push(`${oven?`After cooking the ${ovenMeats}, turn the oven down to 100°C fan.`:'If you need to keep food hot while you finish, set the oven to 100°C fan.'} Keep fully cooked food at or above 63°C in a covered ovenproof dish.`);
  if(!oven)equipment.push('Optional oven');
  equipment.push('Covered ovenproof dish');
 }
 if((c.sausage&&!veg)||c.bacon)setup.push('Wash your hands after handling raw meat.');
 if(c.eggs)setup.push('Wash your hands after handling egg shells.');
 tasks.push(task('Check your quantities and equipment',[],setup.join(' '),'You have the ingredients and equipment ready.',equipment));
 const cookedPlate=hold?'the covered dish in the oven, or a clean serving plate if serving straight away':'a clean plate';
 if(baconInOven&&c.sausage){
  const instructions=`Space out the sausages on a rimmed baking tray. Lay the bacon in one layer on a separate rimmed baking tray. Use oven gloves to handle the hot trays. If the packets give different oven settings or both trays will not fit, bake each tray separately and follow its own packet. If cooking both at the same setting, put the sausage tray in by itself for 15 minutes. Turn the sausages and slide the bacon tray onto a separate shelf. ${ovenBaconTiming} Start the bacon timer when its tray goes in and follow the bacon packet if it gives a different time. Use the sausage packet to time the sausages from when their tray went in. ${meatCheck} Check that the bacon is cooked through and steaming hot. Use clean tongs to move each meat to a clean plate as it finishes. Once both trays are out, turn the oven down to 100°C fan and transfer the cooked meats to the covered ovenproof dish to keep them hot while you finish.`;
  const bothMeats=task('Bake the sausages and bacon',[sausageId,'back-bacon'],instructions,'The sausages and bacon are cooked through and steaming hot.', ['Oven','Two rimmed baking trays','Oven gloves','Tongs','Food thermometer','Covered ovenproof dish']);
  if(s.sides)bothMeats.whileCooking='Once both trays are in the oven, start the mushrooms and tomatoes on a free hob ring. Keep both meat timers running and return to turn, check and safely remove each meat when done. If the oven settings differ or trays do not fit, allow separate batches and use safe hot holding rather than assuming a simultaneous finish.';
  tasks.push(bothMeats);
 }else{
  if(c.sausage){
   const cookSausages=sausageOnHob?'Arrange the pork sausages in one layer in a non-stick frying pan over medium heat. Fry for about 15–20 minutes, turning every few minutes. Lower the heat if the skins brown too fast and cook in batches if the pan is full.':`Arrange the sausages in a single layer ${air?'in the air-fryer basket. Cook at 180°C for about 10–15 minutes; turn with tongs every 5 minutes.':'on a roasting tray. Put in the preheated oven at 180°C fan / 200°C conventional for about 25–30 minutes, turning halfway through.'}`;
   tasks.push(task('Cook the sausages',[sausageId],veg?`Arrange the vegetarian sausages with space around them ${air?'in the air-fryer basket':'on an oven tray'}. Follow their packet ${air?'air-fryer':'oven'} setting and cooking time; vegetarian brands vary. Turn halfway through. If no ${air?'air-fryer':'oven'} instructions are provided, choose a product with instructions for this method. Move the cooked sausages to ${cookedPlate}.`:`${cookSausages} Follow the pack if it specifies a different time. ${meatCheck} Use clean tongs to move the cooked sausages to ${cookedPlate}.`,veg?'Sausages meet the packet cooking instructions and are steaming hot throughout.':meatCheck,[air?'Air fryer':sausageOnHob?'Frying pan':'Oven','Tongs','Food thermometer']));
  }
  if(c.bacon){
   const cookBacon=baconInOven?`Lay the back bacon in one layer on a rimmed baking tray. Use the preheated oven at 180°C fan / 200°C conventional. ${ovenBaconTiming} Use oven gloves to handle the tray. Use a second tray or cook in batches if the rashers won’t fit without overlapping.`:baconAir?'Lay the back bacon in the air-fryer basket without overlapping. Set to 200°C and cook for about 4–8 minutes, checking from 4 minutes. Check further batches earlier because the air fryer is already hot.':'Place the back bacon in a non-stick frying pan over medium heat without overlapping. Cook for about 6–10 minutes, turning with tongs regularly. Lower the heat if it browns too quickly. Cook in batches if the rashers won’t fit in one layer.';
   const baconTools=baconInOven?['Oven','Rimmed baking tray','Oven gloves']:[baconAir?'Air fryer':'Frying pan'];
   const holdBacon=baconInOven&&hold?' If keeping the bacon hot, turn the oven down to 100°C fan before putting it in the covered dish.':'';
   tasks.push(task('Cook the bacon',['back-bacon'],`${cookBacon} Follow the packet if it gives different instructions.${holdBacon} Once the bacon is cooked through and steaming hot, use clean tongs to move it to ${cookedPlate}.`,'The bacon is cooked through and steaming hot.',[...baconTools,'Tongs']));
  }
 }
 if(s.sides){
 tasks.push(task('Slice the mushrooms and tomatoes',['mushrooms','tomatoes'],'Wipe the mushrooms clean and slice them about the thickness of a pound coin. Rinse the tomatoes, put them on a stable board and cut each in half through the middle. Use a clean board and knife, away from any raw meat.','Mushrooms are sliced evenly and tomatoes are halved.',['Board','Knife']));
 tasks.push(task('Soften the mushrooms and tomatoes',['mushrooms','tomatoes','olive-oil'],`Heat ${c.eggs?'half':'all'} the measured oil in a large frying pan over medium heat. Add the mushrooms and tomatoes, cut sides down. Cook for about 8–10 minutes, stirring the mushrooms and turning the tomatoes once, until tender and hot. Use more than one pan or batches if crowded. Move to the hot holding dish or plates when ready.`,'Mushrooms have softened and tomatoes are hot and tender.',['Frying pan','Spatula']));
 tasks.push(task('Heat the beans',['baked-beans'],'Open the baked beans and pour them, including their tomato sauce, into a saucepan. Do not drain or rinse them. Heat gently for about 4–5 minutes, stirring frequently, until steaming hot throughout; follow the pack. Turn the heat very low while you finish, stirring so they do not catch.','Beans are steaming throughout and have not stuck to the pan.',['Saucepan','Spoon']));
 }
 if(c.eggs)tasks.push(task('Fry the eggs',['eggs','olive-oil'],`Heat ${s.sides?'the remaining half of':'all'} the measured oil in a clean non-stick frying pan over medium-low heat. Crack each egg into a cup, check for shell, then slide into the pan. Leave room between eggs and cook in batches if needed. Cook gently for about 3–5 minutes until the whites are opaque and set. For a fully set yolk, flip carefully and cook for another 1–2 minutes, or longer until set. Wash hands after handling shells.`,'Egg whites are fully set; for this beginner method, cook yolks until set too.',['Non-stick frying pan','Cup','Spatula']));
 const breadId=s.muffin?'english-muffins':s.roll?'bread-rolls':'bread-slices';
 const breadName=s.muffin?'muffins':'rolls';
 const fillings=list.format([c.sausage?'cooked sausages':'',c.bacon?'cooked bacon':'',c.eggs?'fried eggs':''].filter(Boolean));
 if(split){
   const sausages=tasks.find(t=>t.title==='Cook the sausages');
   const bacon=tasks.splice(tasks.findIndex(t=>t.title==='Cook the bacon'),1)[0];
   const vegPan=tasks.find(t=>t.title==='Soften the mushrooms and tomatoes');
   const beans=tasks.find(t=>t.title==='Heat the beans');
   sausages.whileCooking='Vegetables are already sliced. Turn the sausages halfway; start the mushrooms and tomatoes with about 18–20 minutes left on the sausage timer. Allow longer if several batches are needed.';
   vegPan.whileCooking='Start the beans on a second hob ring once the vegetables have cooked for about 4 minutes.';
   beans.whileCooking='Start the air fryer bacon now. Keep stirring the beans.';
   bacon.whileCooking=c.eggs?'Fry the eggs while the bacon cooks. Check the bacon after 4 minutes.':'Check the bacon after 4 minutes and finish the vegetables.';
   tasks.splice(tasks.indexOf(beans)+1,0,bacon);
 }

 // Complete vegetable knife work before raw-meat cooking, then overlap hot stages.
 if(s.sides){
   const earlyPrep=tasks.find(t=>t.title==='Slice the mushrooms and tomatoes');
   tasks.splice(tasks.indexOf(earlyPrep),1);
   tasks.splice(1,0,earlyPrep);
   if(!split){
     const sausageTask=tasks.find(t=>t.title==='Cook the sausages');
     const baconTask=tasks.find(t=>t.title==='Cook the bacon');
     const vegetableTask=tasks.find(t=>t.title==='Soften the mushrooms and tomatoes');
     const beanTask=tasks.find(t=>t.title==='Heat the beans');
     if(sausageTask)sausageTask.whileCooking=baconTask
       ? 'Start the bacon with about 10–12 minutes left on the sausage timer, allowing longer for batches. Continue the vegetables in a separate clean pan while both meats cook; keep checking and turning the meats.'
       : 'With about 12–15 minutes left on the sausage timer, start the mushrooms and tomatoes. Allow longer if using multiple batches.';
     if(baconTask)baconTask.whileCooking='Once the bacon is cooking, begin the vegetables in a separate clean pan on a free hob ring. Keep checking and turning the bacon. If you cannot safely run both pans, cook in batches and hold completed food safely hot rather than assuming everything will finish together.';
     if(vegetableTask)vegetableTask.whileCooking='Once the vegetables are cooking, start the beans on another hob ring if possible. Continue turning the tomatoes and stirring the mushrooms.';
     if(beanTask)beanTask.whileCooking=c.eggs
       ? 'Start the eggs with at least 3–5 minutes left before serving, longer for fully set yolks or multiple batches. Keep the beans gently hot and stir them.'
       : 'Keep the beans gently hot and stir them while you finish checking the meats and vegetables before toasting.';
   }
 }
 const serve=s.sides?'Toast the bread in a clean, dry frying pan on the hob over medium heat, turning when golden. Work in batches. If you have a toaster, you can use it instead. Divide the cooked breakfast between plates and serve with the toast.':s.roll||s.muffin
  ?`Split the ${breadName} in half and toast the cut sides under a medium grill, watching constantly. ${s.cheese?'Slice or grate the cheddar and put it on the hot muffin bases. ':''}Divide the ${fillings} between the ${breadName} and put the tops back on.`
  :'Lay out the bread. Divide the cooked bacon evenly over half the slices and top with the remaining slices.';
 tasks.push(task(s.sides?'Toast and serve':'Fill and serve',[breadId,...(s.cheese?['cheddar']:[])],`${serve} Serve straight away. Switch off the appliances you used.`,'The breakfast is ready to serve.',['Plates',...(s.sides?['Frying pan']:[]),...(s.roll||s.muffin?['Grill']:[]),...(s.cheese?['Knife or grater']:[])]));
 const references=[c.sausage?(air?sausageReference:sausageCookingReference):null,c.bacon?(baconAir?baconAirReference:baconReference):null].filter(Boolean);
 if(baconInOven)references.push(thickBaconReference);
 const safetyNotes=[];
 if(c.sausage)safetyNotes.push(veg?'Follow the vegetarian sausage packet instructions.':meatCheck);
 if(c.bacon)safetyNotes.push('Follow the bacon packet instructions and cook the rashers until steaming hot throughout.');
 if(c.eggs)safetyNotes.push('Cook the eggs until the whites and yolks are set.');
 const time=s.sides?(air?55:65):c.sausage?(air||sausageOnHob?35:45):baconInOven?30:25;
 const r=base(id,s.title,ingredients,tasks,{category:veg?'Vegetarian':'Pork',tags:['Breakfast',veg?'Vegetarian':'Pork'],time,description:'Choose your amounts per person and cooking method before starting. Times are guides for a batch; larger breakfasts need more time.',breakfast:{base:id.split('~')[0],...c},reference:references[0],references,allergens:[c.sausage?'Wheat/gluten (bread and some sausages)':'Wheat/gluten (bread)',...(c.eggs?['Egg']:[]),...(s.cheese?['Milk']:[])],safety:{...(safetyNotes.length?{cooking:safetyNotes.join(' ')}:{}),checkLabels:['Check the labels on the products you use for allergens.']}});
 r.prep[breadId]=s.sides?'Set out the bread for toasting.':`Set out the ${s.roll||s.muffin?breadName:'bread'} for serving.`;
 if(s.sides)r.prep['baked-beans']='Keep the tomato sauce: do not drain or rinse baked beans.';
 if(s.sides||c.eggs)r.prep['olive-oil']=s.sides&&c.eggs?'Measure the total; use half for vegetables and half for eggs.':'Measure the total for the frying pan.';
 return r;
}
const simple=[];
function add(id,title,ingredients,tasks,extra={}){simple.push(base('breakfast-'+id,title,ingredients,tasks,extra));}
add('apple-overnight-oats','Apple and cinnamon overnight oats',[I('porridge-oats','Rolled porridge oats',200,'g','Cereals'),I('milk','Milk',400,'ml'),I('yoghurt','Plain yoghurt',200),I('apples','Apples',2,'whole','Produce'),I('cinnamon','Ground cinnamon',1,'tsp','Herbs & spices')],[task('Grate the apples',['apples'],'Wash the apples. On a stable board cut into quarters and cut away the cores. Grate the flesh into a bowl, keeping fingers clear of the grater.','No core or pips remain.',['Board','Knife','Grater']),task('Mix and refrigerate',['porridge-oats','milk','yoghurt','cinnamon'],'Add the oats, milk, yoghurt and cinnamon to the grated apple. Stir well and divide between covered containers. Refrigerate overnight for at least 8 hours; do not leave on the worktop.','Everything is mixed and covered in the fridge.',['Bowl','Spoon','Containers']),task('Stir and eat',[],'Stir the chilled oats. If too thick, add a splash of milk to your bowl. Eat cold; use within 2 days and within the shortest ingredient use-by date.','Oats have softened and were kept refrigerated.',['Spoon'])],{time:10,description:'Ten minutes of preparation, then at least 8 hours in the fridge.',allergens:['Milk','Oats'],reference:'https://www.bbcgoodfood.com/recipes/overnight-oats'});
add('cheesy-beans-toast','Cheesy beans on toast',[bread(),I('baked-beans','Baked beans in tomato sauce',800,'g','Tins & jars'),I('cheddar','Cheddar',120)],[task('Grate the cheese',['cheddar'],'Grate the cheddar onto a clean plate. Keep fingertips away from the grater teeth.','Cheese is grated.',['Grater']),task('Heat the beans',['baked-beans'],'Pour the beans and their sauce into a saucepan. Do not drain or rinse. Heat gently for about 4–5 minutes, stirring often, until steaming throughout; follow the pack.','Beans and sauce are steaming hot.',['Saucepan','Spoon']),task('Toast and top',['bread-slices','cheddar'],'Toast the bread. Put on plates, spoon over the hot beans, then scatter over the grated cheese. Serve immediately.','Toast is crisp and the beans are hot.',['Toaster','Plates'])],{time:15,allergens:['Wheat','Milk'],prep:{'baked-beans':'Use the beans with all their tomato sauce; do not drain or rinse.'}});
add('spinach-cheese-omelette','Spinach and cheese omelette',[I('eggs','Large eggs',8,'whole'),I('spinach','Baby spinach',160,'g','Produce'),I('cheddar','Cheddar',100),oil()],[task('Prepare the fillings',['spinach','cheddar'],'Wash the spinach and shake dry. Grate the cheese. Divide both into one share for each person; each omelette is cooked separately.','Fillings are ready before eggs go into the pan.',['Colander','Grater']),task('Beat the eggs',['eggs'],'Crack the listed eggs into a bowl, checking for shell, and beat with a fork until evenly yellow. Wash hands after touching shells. Divide the mixture into one equal share per person.','No separate streaks of egg white remain.',['Bowl','Fork']),task('Cook one omelette',['eggs','olive-oil','spinach','cheddar'],'Divide the oil between the number of omelettes. Heat one share in a small non-stick frying pan over medium-low heat. Add one share of spinach and stir for 1–2 minutes until wilted. Pour in one share of egg. Gently draw set edges towards the centre with a spatula, tilting the pan to fill gaps. Cook for about 3–4 minutes until no liquid egg remains. Scatter on one share of cheese, fold in half and slide onto a plate.','The egg is set throughout, including inside the fold.',['Non-stick frying pan','Spatula']),task('Repeat and serve',[],'Serve each omelette as it is ready. Repeat the previous step with the remaining equal shares of oil, spinach, egg and cheese, one omelette per person. Do not add the full recipe amounts again.','Every person has a freshly cooked omelette.',['Plates'])],{time:30,allergens:['Egg','Milk']});
add('tofu-scramble-toast','Smoky tofu scramble on toast',[I('firm-tofu','Firm tofu',600),I('spinach','Baby spinach',160,'g','Produce'),I('smoked-paprika','Smoked paprika',1,'tsp','Herbs & spices'),I('turmeric','Ground turmeric',0.5,'tsp','Herbs & spices'),oil(),bread()],[task('Drain and crumble the tofu',['firm-tofu'],'Drain the tofu, pat dry with kitchen paper and crumble into bite-size pieces with clean fingers in a bowl.','Tofu is drained and broken up.',['Bowl','Kitchen paper']),task('Cook the tofu',['firm-tofu','olive-oil','smoked-paprika','turmeric'],'Heat the measured oil in a large frying pan over medium heat. Add the crumbled tofu, paprika and turmeric. Stir for about 5–7 minutes until hot throughout; reduce the heat if spices catch.','The spices coat the tofu and it is steaming hot.',['Frying pan','Spatula']),task('Wilt spinach and serve',['spinach','bread-slices'],'Wash and drain the spinach. Add it to the hot tofu and stir for 2–3 minutes until wilted. Toast the bread, divide the scramble over it and serve.','Spinach is wilted and the scramble is hot throughout.',['Colander','Toaster'])],{category:'Vegetarian',tags:['Breakfast','Vegetarian','Vegan'],allergens:['Soya','Wheat'],reference:'https://www.bbcgoodfood.com/recipes/tofu-scramble'});
add('banana-peanut-toast','Banana and peanut butter toast',[bread(),I('peanut-butter','Peanut butter',100,'g','Spreads'),I('bananas','Bananas',4,'whole','Produce')],[task('Slice the bananas',['bananas'],'Peel the bananas and slice into coins on a chopping board.','Peel has been removed.',['Board','Knife']),task('Toast and spread',['bread-slices','peanut-butter'],'Toast the bread. Spread the measured peanut butter evenly across the toast.','Peanut butter is spread over the toast.',['Toaster','Table knife']),task('Top with banana',['bananas'],'Divide the banana slices over the peanut butter toast and serve.','Banana is divided between portions.',['Plates'])],{time:10,allergens:['Peanuts','Wheat'],tags:['Breakfast','Vegetarian','Quick']});
add('fruit-yoghurt-bowl','Fruit, yoghurt and oat breakfast bowls',[I('yoghurt','Plain yoghurt',800),I('porridge-oats','Rolled porridge oats',120,'g','Cereals'),I('bananas','Bananas',2,'whole','Produce'),I('strawberries','Strawberries',300,'g','Produce')],[task('Prepare the fruit',['bananas','strawberries'],'Rinse the strawberries and cut away the green tops. Cut large berries into quarters. Peel and slice the bananas.','Fruit is washed where needed and cut into bite-size pieces.',['Board','Knife']),task('Build the bowls',['yoghurt','porridge-oats'],'Divide the yoghurt and rolled oats between bowls and stir. Use ready-to-eat rolled oats, not steel-cut oats. For softer oats, cover and refrigerate for 30 minutes before eating.','Oats and yoghurt are evenly divided.',['Bowls','Spoon']),task('Add the fruit',['bananas','strawberries'],'Top each bowl with the prepared fruit. Serve now or keep covered in the fridge until eating the same day.','All portions have fruit and have been kept chilled.',['Spoon'])],{time:10,allergens:['Milk','Oats']});
function oats(id,method){
 const pressure=method==='pressure';
 const tasks=[task('Measure this fixed batch',['steel-cut-oats','water','butter'],`This recipe makes four portions. Use a 240ml measuring cup: one level cup of steel-cut oats and three cups (720ml) water, plus the listed butter. Do not use rolled or quick-cook oats. ${pressure?'This method is for an Instant Pot electric pressure cooker whose manual permits oats. Check its minimum liquid requirement is met and the mixture is below the half-full line. Do not use a stovetop pressure cooker or a model whose manual prohibits oats.':'Use a large saucepan.'}`,'Oat type and measurements are correct.',[pressure?'Instant Pot electric pressure cooker':'Saucepan','240ml measuring cup']),task(pressure?'Pressure cook the oats':'Simmer the oats',['steel-cut-oats','water','butter'],pressure?'Put the oats, water and butter in the inner pot and stir. Check the sealing ring and steam vent are clean and correctly fitted following your manual. Lock the lid and set the valve to Sealing if your model requires it. Select High Pressure for 12 minutes. The cooker takes additional time to reach pressure before its countdown begins. Start an app reminder only when that countdown begins.':'Bring the measured water to a boil in a large saucepan. Stir in the oats and butter. Reduce to a gentle simmer and cook uncovered for about 25–30 minutes, stirring regularly, until tender. Follow the oat packet if different. If too thick before tender, add a little hot water and keep simmering.',pressure?'The cooking cycle has finished; do not open the lid yet.':'The oats are tender with no hard centre.',[pressure?'Instant Pot':'Saucepan','Spoon']),...(pressure?[task('Let pressure fall naturally',[],'When cooking finishes, turn off Keep Warm and leave the cooker untouched until pressure releases completely on its own. Allow about 15–25 minutes or longer. Do not quick-release foamy oats. Wait for the float valve to drop and follow the manual before opening; never force the lid. Keep your face and hands away from escaping steam.','The pressure indicator has dropped and the lid unlocks normally.',['Instant Pot'])]:[]),task('Stir and top',['bananas','cinnamon'],'Stir the oats thoroughly. They should be tender with a gentle chew; if still hard, simmer uncovered while stirring until tender. Peel and slice the bananas. Divide the oats into four bowls and top with banana and the measured cinnamon.','Oats are tender and ready to eat.',['Spoon','Knife','Bowls'])];
 return base(id,'Banana and cinnamon steel-cut oats',[I('steel-cut-oats','Steel-cut oats (240ml measuring cup)',1,'cups','Cereals'),I('water','Water',720,'ml','Kitchen basics'),I('butter','Butter',25),I('bananas','Bananas',2,'whole','Produce'),I('cinnamon','Ground cinnamon',1,'tsp','Herbs & spices')],tasks,{time:pressure?50:40,fixedBatch:true,batchNote:'This recipe makes a fixed batch of four portions so the liquid quantity and appliance limits stay clear. Do not scale it inside the pressure cooker.',breakfast:{base:'breakfast-steel-cut-oats',method},allergens:['Oats','Milk'],description:'Choose hob or Instant Pot. Total time includes coming to pressure and natural pressure release.',reference:'https://instantpot.com/blogs/recipes/steel-cut-oats-easy-camping-breakfast'});
}
function methodChoices(s,c){
 const hob=s.sides||c.eggs;
 // Saved variants with the original 'oven' key still cook bacon on the hob.
 return [
  ...(s.sides&&c.sausage&&c.bacon?[['oven-air','Hob + oven + air fryer']]:[]),
  ['oven',c.sausage?(c.bacon?'Oven sausages + hob bacon':hob?'Oven + hob':'Oven'):'Hob'],
  ...(c.bacon?[['bacon-oven',hob?'Oven + hob':'Oven']]:[]),
  ...(c.sausage&&!s.veggie?[['hob','Hob']]:[]),
  ['air',c.sausage||c.bacon?(hob?'Air fryer + hob':'Air fryer'):'Hob (no air-fryer items selected)']
 ];
}
function resolve(id){
 if(typeof id!=='string')return null;
 const [key,...p]=id.split('~');
 if(key==='breakfast-steel-cut-oats'){if(p.length!==1||!['hob','pressure'].includes(p[0]))return null;return oats(id,p[0]);}
 const s=specs[key];if(!s)return null;
 if(p.length!==4||!p.slice(0,3).every(x=>/^[0-4]$/.test(x)))return null;
 const c={sausage:+p[0],bacon:+p[1],eggs:+p[2],method:p[3]};
 if(['sausage','bacon','eggs'].some(k=>!s[k]&&c[k]))return null;
 if(!s.sides&&!c.sausage&&!c.bacon&&!c.eggs)return null;
 if(!methodChoices(s,c).some(([method])=>method===c.method))return null;
 return cooked(id,s,c);
}
function changed(r,key,value){
 const c={...r.breakfast,[key]:key==='method'?value:Number(value)},b=c.base;
 if(b==='breakfast-steel-cut-oats')return resolve(b+'~'+c.method);
 if(key!=='method'&&!methodChoices(specs[b],c).some(([method])=>method===c.method))c.method='oven';
 return resolve([b,c.sausage,c.bacon,c.eggs,c.method].join('~'));
}
function controls(r,portions){
 const c=r.breakfast;if(!c)return '';
 const s=specs[c.base];const select=(key,label,values)=>`<label>${label}<select class="select-field" data-breakfast-choice="${key}">${values.map(([v,t])=>`<option value="${v}" ${String(c[key])===String(v)?'selected':''}>${t}</option>`).join('')}</select></label>`;
 const methods=s?methodChoices(s,c):[['hob','Hob'],['pressure','Instant Pot (electric pressure cooker)']];
 return `<section class="breakfast-options"><h3>Make this breakfast yours</h3><div class="breakfast-fields">${s?['sausage','bacon','eggs'].filter(k=>s[k]).map(k=>select(k,({sausage:s.veggie?'Vegetarian sausages per person':'Sausages per person',bacon:'Bacon rashers per person',eggs:'Eggs per person'})[k],Array.from({length:5},(_,n)=>[n,n]))).join(''):''}${select('method','How are you cooking?',methods)}</div>${c.method==='oven-air'?'<p><strong>Oven</strong> for sausages, <strong>air fryer</strong> for bacon and <strong>hob</strong> for '+(c.eggs?'eggs, ':'')+'vegetables, beans and toast.</p>':''}<p>${s?`For ${portions} people${r.household?.meatIngredients?' (vegetarian sausages listed separately)':''}: ${['sausage','bacon','eggs'].filter(k=>s[k]).map(k=>`${c[k]*(r.household&&k!=='eggs'&&r.household.meatIngredients?r.household.meat:portions)} ${k==='sausage'?'sausages':k==='bacon'?'bacon rashers':'eggs'}`).join(', ')}. Choose 0 to leave an item out.`:'Fixed batch: four portions. Pressure cooking includes time to build and release pressure.'}</p><p>Only your chosen method appears in the cook-along. Choose before starting. Each combination keeps its own cook-along progress.</p></section>`;
}
for(const [id,s] of Object.entries(specs))window.COOK_RECIPES.push(cooked(id,s,{sausage:s.sausage||0,bacon:s.bacon||0,eggs:s.eggs||0,method:'oven'}));
window.COOK_RECIPES.push(...simple,oats('breakfast-steel-cut-oats','hob'));
window.CookBreakfast={resolve,changed,controls};
})();
