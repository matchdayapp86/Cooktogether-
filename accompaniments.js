// Standalone recipes. Meal recommendations are maintained separately in sauce-options.js.
(() => {
  'use strict';
  const definitions = {
    butter:['Butter','g','Chilled','Weigh and cut into small pieces.','Milk'],
    'plain-flour':['Plain flour','g','Cupboard','Weigh into a dry bowl.','Wheat'],
    milk:['Milk','ml','Chilled','Measure into a jug for pouring.','Milk'],
    cheddar:['Mature cheddar (vegetarian)','g','Chilled','Finely grate so it melts quickly.','Milk'],
    'double-cream':['Double cream','ml','Chilled','Measure into a jug.','Milk'],
    'veg-stock':['Ready-made vegetable stock','ml','Cupboard','Measure the prepared stock into a jug.','Check stock for celery and wheat'],
    mushrooms:['Mushrooms','g','Fresh produce','Wipe clean, trim the stalk ends and slice about 3 mm thick.'],
    garlic:['Garlic','cloves','Fresh produce','Peel and grate finely. For part of a clove, grate it first and divide the pulp.'],
    'black-pepper':['Coarsely ground black pepper','tsp'],
    'dijon-mustard':['Dijon mustard','tsp','Cupboard','','Mustard'],
    'olive-oil':['Olive oil','tbsp'],
    'lemon-juice':['Lemon juice','ml'],
    'lime-juice':['Lime juice','ml'],
    'brown-sugar':['Soft brown sugar','tsp'],
    'smoked-paprika':['Smoked paprika','tsp'],
    'cider-vinegar':['Cider vinegar','tbsp','Cupboard','','Check vinegar for sulphites'],
    'balsamic-vinegar':['Balsamic vinegar','tbsp','Cupboard','','Check vinegar for sulphites'],
    passata:['Tomato passata','ml','Tins & jars'],
    honey:['Runny honey','tsp'],
    mayonnaise:['Mayonnaise','g','Chilled','Weigh into the mixing bowl.','Egg, check for mustard'],
    'greek-yoghurt':['Plain Greek yoghurt','g','Chilled','Weigh into a bowl.','Milk'],
    cucumber:['Cucumber','g','Fresh produce','Wash, trim and coarsely grate over a bowl.'],
    'fresh-mint':['Fresh mint leaves','g','Fresh produce','Rinse, pat dry, strip off the stems and chop the leaves finely.'],
    avocado:['Ripe avocado flesh','g','Fresh produce','Wash and halve the avocado around the stone. Lift the stone out with a spoon and weigh the scooped flesh.'],
    tomatoes:['Ripe tomatoes','g','Fresh produce','Wash, quarter, scoop out the watery seeds and dice the flesh into 5 mm pieces.'],
    'red-onion':['Red onion','whole','Fresh produce','Peel and finely dice the amount shown.'],
    'chilli-flakes':['Chilli flakes','tsp'],
    'ground-cumin':['Ground cumin','tsp'],
    chickpeas:['Tinned chickpeas, drained','g','Tins & jars','Drain in a sieve, rinse under cold water and weigh the drained chickpeas.'],
    tahini:['Tahini','tbsp','Cupboard','Stir the oil back into the sesame paste before measuring.','Sesame'],
    water:['Cold water','ml','Kitchen','Measure cold drinking water into a jug.'],
    'soy-sauce':['Reduced-salt soy sauce','tbsp','Cupboard','','Soya, wheat'],
    'sesame-oil':['Toasted sesame oil','tsp','Cupboard','','Sesame'],
    'rice-vinegar':['Rice vinegar','tbsp'],
    ginger:['Fresh ginger','g','Fresh produce','Peel with the edge of a teaspoon and finely grate.'],
    parmesan:['Parmesan','g','Chilled','Finely grate into a bowl.','Milk']
  };
  const pan = ['Saucepan','Wooden spoon'];
  const whisk = ['Saucepan','Whisk'];
  const bowl = ['Mixing bowl','Spoon'];
  const mix = ['Mixing bowl','Whisk'];
  const mash = ['Mixing bowl','Fork'];
  function add(group,slug,title,emoji,time,cost,description,amounts,stages) {
    const ingredients=[], prep={}, allergens=new Set(), equipment=new Set();
    const hot=stages.some(stage=>stage[2].includes('Saucepan'));
    const toolsFor={g:'Kitchen scales',ml:'Measuring jug or measuring spoons',tbsp:'Measuring spoons',tsp:'Measuring spoons'};
    for(const [key,amount] of Object.entries(amounts)){
      const [name,unit,aisle='Cupboard',note,warning]=definitions[key];
      ingredients.push([key,name,amount,unit,aisle]);
      prep[key]=note||'Measure separately and keep ready.';
      if(warning)allergens.add(warning);
      if(toolsFor[unit])equipment.add(toolsFor[unit]);
      if(/cut|trim|halve|chop|quarter|dice/.test(note))equipment.add('Knife and chopping board');
      if(/grate/.test(note))equipment.add('Grater');
      if(/sieve/.test(note))equipment.add('Sieve');
      if(/spoon|scoop/.test(note))equipment.add('Spoon');
      if(/bowl/.test(note)&&key!=='mayonnaise'&&key!=='greek-yoghurt')equipment.add('Bowl for preparation');
    }
    if(equipment.has('Measuring spoons') && equipment.delete(toolsFor.ml))equipment.add('Measuring jug');
    const beginnerTasks=stages.map(([title,keys,tools,instructions,check],sourceStage)=>{
      tools.forEach(t=>equipment.add(t));
      return {title,uses:keys?keys.split(' '):[],tools,instructions,check,sourceStage,skills:[]};
    });
    const category=amounts.parmesan?'Other':amounts.butter||amounts['greek-yoghurt']||amounts.mayonnaise||amounts.honey?'Vegetarian':'Vegan';
    window.COOK_RECIPES.push({
      id:slug,title,flavour:description,emoji,theme:hot?'golden':'sage',time,cost,description,category,mealType:group,
      tags:[group,'Quick','New to test'],reviewStatus:'Kitchen test pending',servings:4,
      requiredAppliances:hot?['hob']:[],ingredients,prep,firstPrep:Object.keys(amounts),
      allergens:[...allergens],beginnerTasks,steps:beginnerTasks.map(t=>t.instructions),
      accompanimentTools:[...equipment],
      safety:{recipeAllergens:[...allergens],checkLabels:["Check ingredient labels for allergens, especially after swaps."],cooking:slug==='homemade-tomato-ketchup'?'Use a clean serving spoon. Keep cooled ketchup refrigerated.':hot?'Turn off the hob. Serve the sauce hot, using a clean spoon.':'Use a clean spoon to serve. Keep chilled until serving.'}
    });
  }

  add('Sauces','cheddar-cheese-sauce','Smooth cheddar cheese sauce','🧀',15,1.25,
    'Learn to make a roux, a butter and flour paste that thickens milk without lumps.',
    {butter:20,'plain-flour':20,milk:300,cheddar:80,'dijon-mustard':1},[
      ['Make a roux','butter plain-flour',whisk,'Melt the butter in a saucepan over low heat. Whisk in all the flour and cook for 1 minute, whisking constantly.','Look for a pale, bubbling paste with no dry patches.'],
      ['Whisk in the milk','milk',whisk,'Take the pan off the hob. Whisk in the milk a small splash at a time. Smooth out each addition before pouring in more.','The mixture should pour evenly. Press any lumps against the pan with the whisk.'],
      ['Thicken gently','',whisk,'Return to medium-low heat. When small bubbles appear, simmer for 3 minutes, whisking across the base constantly.','The sauce should coat the whisk. If still thin, keep stirring until it thickens.'],
      ['Melt the cheddar','cheddar dijon-mustard',whisk,'Remove from the heat. Whisk in the mustard and then the cheese a small handful at a time. Stop when melted and serve.','The sauce looks glossy. Avoid boiling after adding cheese as it can turn grainy.']
    ]);
  add('Sauces','creamy-peppercorn-sauce','Creamy peppercorn sauce','🫗',12,1.15,
    'Build peppery warmth in butter, then reduce stock for a concentrated flavour.',
    {butter:15,'black-pepper':2,'veg-stock':160,'double-cream':120,'dijon-mustard':1},[
      ['Warm the pepper','butter black-pepper',pan,'Melt the butter over low heat in a saucepan. Stir in the pepper for 30 seconds.','The pepper smells fragrant and the butter is still pale.'],
      ['Reduce the stock','veg-stock',pan,'Carefully pour in the stock. Bring to a lively bubble over medium heat and cook uncovered for 5 minutes, stirring often.','Check the liquid has reduced by roughly half. Allow longer for larger portions.'],
      ['Add the cream','double-cream dijon-mustard',pan,'Lower the heat and stir in the cream and mustard. Simmer gently for 3 minutes, stirring until the sauce coats the back of the spoon. Serve hot.','Small bubbles should break at the edges. If it looks thin, simmer a little longer.']
    ]);
  add('Sauces','garlic-mushroom-sauce','Garlic mushroom sauce','🍄',15,1.75,
    'Brown the mushrooms before adding cream for a deeper, savoury sauce.',
    {mushrooms:200,butter:20,garlic:2,'double-cream':140,'black-pepper':1},[
      ['Brown the mushrooms','butter mushrooms',pan,'Melt the butter in a wide saucepan over medium heat. Spread the mushrooms across the base. Cook for 7 minutes, stirring occasionally.','Let any pooled liquid evaporate and look for golden edges before continuing.'],
      ['Soften the garlic','garlic',pan,'Reduce to low heat. Stir in the grated garlic and cook for 1 minute, stirring constantly.','It smells fragrant without turning brown.'],
      ['Finish the sauce','double-cream black-pepper',pan,'Stir in the cream and pepper, scraping the brown bits from the base. Simmer gently for 3 minutes, stirring often. Serve warm.','The cream should cling to the mushroom slices.']
    ]);
  add('Sauces','smoky-barbecue-sauce','Smoky barbecue sauce','🍅',15,0.65,
    'Balance tomato, vinegar and brown sugar in a sticky, smoky sauce.',
    {passata:200,'cider-vinegar':2,'brown-sugar':6,'smoked-paprika':2,'soy-sauce':1},[
      ['Dissolve the sugar','passata cider-vinegar brown-sugar smoked-paprika soy-sauce',pan,'Stir all five ingredients together in a saucepan over low heat. Press any sugar lumps against the side.','No visible grains or dry streaks of paprika remain.'],
      ['Concentrate the tomato','',pan,'Raise the heat until small bubbles appear. Lower the heat and simmer uncovered for 9 minutes, stirring frequently across the base.','A line drawn through the sauce closes slowly. It thickens further as it cools.'],
      ['Check the texture','',pan,'Turn off the hob. If too thick, stir in a teaspoon of water at a time until spoonable. Serve warm.','It should fall from the spoon in a thick ribbon.']
    ]);
  add('Sauces','homemade-tomato-ketchup','Homemade tomato ketchup','🍅',18,0.55,
    'A smooth, tangy ketchup made with passata and cider vinegar.',
    {passata:250,'brown-sugar':5,'cider-vinegar':2,garlic:1},[
      ['Combine the ingredients','passata brown-sugar cider-vinegar garlic',pan,'Put the passata, sugar, vinegar and grated garlic in a saucepan. Stir over medium-low heat until the sugar dissolves.','The mixture is smooth and just beginning to bubble.'],
      ['Cook down slowly','',pan,'Turn the heat to low. Simmer uncovered for 12 minutes, stirring every few minutes and scraping the corners so it does not catch.','The ketchup should sit in a soft mound on the spoon. Cook longer if watery.'],
      ['Finish','',[...pan,'Heatproof serving bowl'],'Turn off the hob. Stir well and spoon into a heatproof serving bowl. Serve warm or allow to cool for a thicker dip.','The ketchup drops slowly from a spoon. This is a fresh sauce, not a cupboard preserve.']
    ]);
  add('Sauces','tomato-garlic-sauce','Garlic and tomato sauce','🧄',14,0.85,
    'Learn to soften garlic without scorching it and reduce a simple tomato sauce.',
    {'olive-oil':2,garlic:2,passata:400,'chilli-flakes':1},[
      ['Infuse the oil','olive-oil garlic chilli-flakes',pan,'Put the oil, garlic and chilli in a cold saucepan. Warm over low heat until it sizzles gently. Stir for 1 minute.','The garlic should still be pale. Take the pan off the heat if it starts colouring.'],
      ['Simmer the passata','passata',pan,'Take the pan off the heat. Carefully stir in the passata. Return to medium-low heat and once bubbling, simmer uncovered for 9 minutes, stirring frequently.','The sauce is thick enough to coat the spoon.'],
      ['Check and serve','',pan,'Turn off the heat and drag the spoon across the bottom of the pan. If the gap fills instantly, simmer a little longer before serving.','The bottom of the pan stays visible for a moment.']
    ]);

  add('Dips','garlic-mayo-dip','Lemon and garlic mayo','🧄',5,0.65,
    'Turn ready-made mayonnaise into a punchy garlic dip without using raw eggs.',
    {mayonnaise:120,garlic:1,'lemon-juice':10},[
      ['Spread the flavour','garlic lemon-juice',['Small cup','Spoon'],'Stir the grated garlic into the lemon juice in a small cup. Press any clumps against the side with the back of the spoon.','The garlic is evenly dispersed.'],
      ['Fold together','mayonnaise',bowl,'Stir the garlic mixture into the mayonnaise a little at a time, scraping the sides of the bowl. Serve chilled.','The dip holds a soft peak and has no watery streaks.']
    ]);
  add('Dips','mint-tzatziki','Cucumber and mint tzatziki','🥒',10,0.95,
    'Learn to squeeze moisture out of cucumber for a thick, refreshing yoghurt dip.',
    {cucumber:120,'greek-yoghurt':200,garlic:1,'fresh-mint':5,'lemon-juice':10},[
      ['Squeeze out excess water','cucumber',['Bowl for preparation'],'Hold a small handful of grated cucumber over the sink. Squeeze firmly between clean hands until the steady stream turns to drops. Put the cucumber back in the emptied bowl and repeat.','No water collects underneath the squeezed cucumber.'],
      ['Flavour the yoghurt','greek-yoghurt garlic fresh-mint lemon-juice',bowl,'Stir the garlic, mint and lemon juice into the yoghurt. Scrape the sides and stir again.','Mint is evenly scattered through the yoghurt.'],
      ['Fold in the cucumber','',bowl,'Add the squeezed cucumber to the yoghurt. Lift the mixture from the bottom and turn it over with a spoon until evenly combined. Serve chilled.','The dip stays on a tilted spoon.']
    ]);
  add('Dips','chunky-guacamole','Chunky lime guacamole','🥑',10,1.65,
    'Use a fork for a soft avocado dip with small, creamy chunks.',
    {avocado:240,'lime-juice':20,'red-onion':0.5,tomatoes:80},[
      ['Mash with lime','avocado lime-juice',mash,'Put the avocado flesh and lime juice in a bowl. Press down with the back of a fork, leaving a few pea-sized pieces.','The avocado is spreadable with some texture.'],
      ['Add crunch','red-onion tomatoes',mash,'Tip in the diced onion and tomatoes. Turn the mixture over gently with the fork and serve straight away.','The tomato pieces are still intact and the onion is evenly spread.']
    ]);
  add('Dips','fork-mashed-hummus','Fork-mashed lemon hummus','🍋',12,1.05,
    'Make a rustic chickpea dip without a blender. Learn how water loosens tahini.',
    {chickpeas:240,tahini:2,'lemon-juice':25,water:40,garlic:1,'ground-cumin':1},[
      ['Loosen the tahini','tahini lemon-juice water garlic ground-cumin',mash,'Stir the tahini, lemon juice, garlic and cumin in a bowl. It may stiffen. Beat in the measured cold water a small splash at a time with a fork.','The paste becomes pale and creamy.'],
      ['Crush the chickpeas','chickpeas',mash,'Add the chickpeas a handful at a time. Press them against the side of the bowl with the back of the fork, then stir them through the paste.','No whole chickpeas remain. Small soft pieces are fine.'],
      ['Check the dip','',mash,'Drag the fork through the hummus. If it crumbles, beat in an extra teaspoon of water at a time until spreadable. Spoon into a bowl to serve.','The fork leaves soft ridges in the dip.']
    ]);
  add('Dips','fresh-lime-salsa','Fresh tomato and lime salsa','🍅',10,0.85,
    'A juicy chopped salsa with a little heat and a crisp onion bite.',
    {tomatoes:250,'red-onion':0.5,'lime-juice':20,'chilli-flakes':1},[
      ['Season the onion','red-onion lime-juice chilli-flakes',bowl,'Stir the diced onion, lime juice and chilli flakes in a bowl. Leave for 3 minutes so the lime softens the sharp onion flavour.','All the onion pieces are coated in juice.'],
      ['Fold in the tomatoes','tomatoes',bowl,'Add the diced tomatoes. Turn gently with a spoon to coat them without crushing them. Lift the salsa out with the spoon to serve, leaving excess juice behind.','The salsa has separate pieces rather than a watery pulp.']
    ]);

  function vinaigrette(id,title,emoji,cost,description,amounts,base){
    add('Dressings',id,title,emoji,5,cost,description,amounts,[
      ['Mix the base',Object.keys(amounts).filter(k=>k!=='olive-oil').join(' '),mix,
        'In a mixing bowl, whisk together '+base+'. Sweep around the edge to pick up any unmixed ingredients.','The mixture is smooth with no pockets of mustard.'],
      ['Whisk in the oil','olive-oil',mix,'Keep whisking as you add the olive oil a few drops at a time. Once the mixture thickens, pour in the rest in a thin, steady stream.','Look for a glossy dressing without a layer of floating oil.'],
      ['Check the emulsion','',mix,'Tilt the bowl. If oil separates at the edge, whisk briskly from the centre outwards to bring the dressing back together. Drizzle just before serving.','The dressing flows in one even stream.']
    ]);
  }
  vinaigrette('honey-mustard-dressing','Honey and mustard dressing','🍯',0.55,
    'Whisk sweet honey and sharp mustard into a glossy dressing.',
    {honey:4,'dijon-mustard':3,'cider-vinegar':2,'olive-oil':4},'the honey, Dijon mustard and cider vinegar');
  vinaigrette('balsamic-dressing','Balsamic vinaigrette','🫒',0.5,
    'Learn to suspend olive oil in tangy balsamic vinegar with a little mustard.',
    {'balsamic-vinegar':2,'dijon-mustard':1,'olive-oil':4},'the balsamic vinegar and Dijon mustard');
  add('Dressings','lemon-tahini-dressing','Lemon tahini dressing','🍋',5,0.65,
    'Turn thick sesame paste into a silky, pourable dressing.',
    {tahini:4,'lemon-juice':30,garlic:1,water:50},[
      ['Make the paste','tahini lemon-juice garlic',mix,'Whisk the tahini, lemon juice and grated garlic together in a bowl. Scrape the paste from the edges into the middle.','A stiff or slightly grainy paste at this stage is normal.'],
      ['Thin gradually','water',mix,'Whisk in the measured water one splash at a time until smooth. If still thick, whisk in extra water a teaspoon at a time. Drizzle to serve.','It should fall from the whisk in a smooth ribbon.']
    ]);
  add('Dressings','ginger-sesame-dressing','Ginger and sesame dressing','🫚',6,0.5,
    'Balance the salty soy with sweet honey, sharp vinegar and fresh ginger.',
    {ginger:8,'soy-sauce':2,'rice-vinegar':2,honey:3,'sesame-oil':2},[
      ['Dissolve the honey','ginger soy-sauce rice-vinegar honey',mix,'Whisk the grated ginger, soy sauce, rice vinegar and honey in a bowl. Lift the whisk and check the bottom of the bowl.','No sticky honey remains on the base.'],
      ['Finish with sesame','sesame-oil',mix,'Drizzle in the sesame oil while whisking briskly. Whisk again immediately before pouring as this dressing naturally separates.','Tiny droplets of oil and ginger are spread through the dressing.']
    ]);
  add('Dressings','caesar-style-dressing','Caesar-style dressing','🧀',6,0.95,
    'A creamy, anchovy-free dressing using ready-made mayonnaise and Parmesan.',
    {mayonnaise:80,parmesan:25,'lemon-juice':20,garlic:1,'dijon-mustard':1,water:20},[
      ['Build the base','mayonnaise garlic dijon-mustard lemon-juice',mix,'Whisk the grated garlic, mustard and lemon juice into the mayonnaise in a bowl.','There are no visible streaks of mustard.'],
      ['Add the Parmesan','parmesan water',mix,'Whisk in the finely grated Parmesan. Add the measured water a little at a time, whisking to loosen the dressing. Serve chilled.','The dressing should cling lightly to the whisk with fine flecks of cheese.']
    ]);
})();

// Quantities and ingredient cost estimates are for one glass. The photo index is stable.
(() => {
  const foods={
    milk:['Semi-skimmed milk','ml','Chilled','Measure cold from the fridge.','Milk'],
    'plain-yoghurt':['Plain yoghurt','g','Chilled','Keep chilled until blending.','Milk'],
    'vanilla-ice':['Vanilla ice cream','g','Frozen','Weigh just before blending. Check the tub for egg.','Milk, possible egg'],
    'strawberry-ice':['Strawberry ice cream','g','Frozen','Weigh just before blending. Check the tub for egg.','Milk, possible egg'],
    'choc-ice':['Chocolate ice cream','g','Frozen','Weigh just before blending. Check the tub for egg.','Milk, possible egg'],
    strawberries:['Fresh strawberries','g',null,'Rinse, remove green tops and halve.'],
    banana:['Banana flesh','g',null,'Peel, slice and weigh the flesh.'],
    blueberries:['Fresh blueberries','g',null,'Rinse and drain.'],
    mango:['Ripe mango flesh','g',null,'Peel, remove the stone and dice into 2 cm pieces.'],
    pineapple:['Pineapple chunks in juice, drained','g','Cupboard','Drain the chunks in a sieve.'],
    raspberries:['Fresh raspberries','g',null,'Rinse gently and drain.'],
    blackberries:['Fresh blackberries','g',null,'Rinse gently and drain.'],
    'baby-spinach':['Baby spinach','g',null,'Wash well and drain.'],
    apples:['Apple','g',null,'Wash, remove the core and dice finely.'],
    pears:['Ripe pear','g',null,'Wash, remove the core and dice finely.'],
    kiwi:['Kiwi flesh','g',null,'Peel and slice.'],
    peaches:['Ripe peach','g',null,'Wash, remove the stone and slice thinly.'],
    carrots:['Carrot','g',null,'Wash, trim and finely grate.'],
    'fresh-mint':['Fresh mint leaves','g',null,'Rinse and pick the leaves off the stems.'],
    cucumber:['Cucumber','g',null,'Wash and peel into long ribbons with a vegetable peeler.'],
    'porridge-oats':['Porridge oats','g','Cupboard','Weigh out the dry oats.','Oats'],
    'peanut-butter':['Smooth peanut butter','g','Cupboard','Stir in any separated oil before weighing.','Peanuts'],
    cocoa:['Cocoa powder','g','Cupboard','Break up any lumps with a teaspoon.'],
    'chocolate-biscuits':['Chocolate sandwich biscuits','g','Cupboard','Break into small crumbs in a bowl.','Wheat, check for milk and soya'],
    caramel:['Caramel sauce','g','Cupboard','Weigh into a small bowl.','Check for milk'],
    'choc-chips':['Chocolate chips','g','Cupboard','Use small chips suitable for blending.','Check for milk and soya'],
    'decaf-coffee':['Chilled decaf black coffee','ml','Chilled','Use ready-made cold decaf coffee.'],
    'caster-sugar':['Caster sugar','g','Cupboard','Weigh into a small bowl.'],
    'orange-juice':['Orange juice','ml'], 'apple-juice':['Apple juice','ml'],
    'lime-juice':['Lime juice','ml'], 'lemon-juice':['Lemon juice','ml'],
    'pineapple-juice':['Pineapple juice','ml'], 'coconut-drink':['Coconut drink','ml'],
    'sparkling-water':['Sparkling water','ml'], 'ginger-ale':['Alcohol-free ginger ale','ml'],
    'cranberry-juice':['Cranberry juice drink','ml'], 'melon-juice':['Watermelon juice','ml'],
    'peach-tea':['Alcohol-free peach iced tea','ml'], 'pomegranate-juice':['Pomegranate juice','ml'],
    grenadine:['Alcohol-free grenadine syrup','ml','Cupboard','Measure separately for the sunrise layer.']
  };
  const groups=['Smoothies','Milkshakes','Mocktails'];
  function add(index,slug,title,minutes,cost,amounts,flavour,method,finish){
    const type=groups[Math.floor(index/10)],shake=type==='Milkshakes',mock=type==='Mocktails';
    const blender=!mock, tools=new Set(blender?['Blender with lid','Spoon']:['Mixing jug','Long spoon']);
    const prep={},warnings=new Set();
    const ingredients=Object.entries(amounts).map(([key,qty])=>{
      const [name,unit,aisle,note,allergen]=foods[key];
      prep[key]=note||'Measure chilled and keep separate until needed.';
      if(allergen)warnings.add(allergen);
      if(unit==='ml')tools.add('Measuring jug');
      if(unit==='g')tools.add('Kitchen scales');
      if(/halve|slice|dice|core|stone|trim/.test(note)){tools.add('Knife');tools.add('Chopping board');}
      if(/peeler/.test(note))tools.add('Vegetable peeler');
      if(/grate/.test(note))tools.add('Grater');
      if(/sieve/.test(note))tools.add('Sieve');
      if(/teaspoon/.test(note))tools.add('Teaspoon');
      if(/bowl/.test(note))tools.add('Small bowl');
      return [key,name,qty,unit,aisle||(unit==='ml'?'Drinks':'Fresh produce')];
    });
    tools.add('Serving glasses');
    const keys=Object.keys(amounts),last=mock?keys.slice(-1):[];
    const stages=mock?[
      ['Mix the base',keys.slice(0,-1),['Mixing jug','Long spoon'],method,'The flavours should be mixed through the cold base.'],
      ['Finish in the glass',last,['Serving glasses','Long spoon'],finish,'Serve straight away while chilled.']
    ]:[
      ['Fill the blender',keys,['Blender with lid','Spoon'],'Use a clean blender with the motor off. '+method+' Keep below the maximum fill line. For several glasses, divide every ingredient evenly between batches.','Remove the spoon and secure the lid before switching on.'],
      [shake?'Blend briefly':'Blend until smooth',[],['Blender with lid','Serving glasses'],shake?
       'Blend on low for 10–15 seconds. Stop and check. Use short pulses if you can still see lumps of ice cream. Let the blades stop before lifting the lid. Pour into glasses and serve immediately.':
       'Start on low, then blend on high for 30–45 seconds. Switch off and wait for the blades to stop before lifting the lid. If large pieces remain, replace the lid and blend for another 10 seconds. Pour into glasses.',
       shake?'The shake should pour in a thick, even stream.':flavour+' Small seeds or flecks of fruit skin are fine.']
    ];
    const beginnerTasks=stages.map(([title,uses,tools,instructions,check],sourceStage)=>({title,uses,tools,instructions,check,skills:[],sourceStage}));
    const allergens=[...warnings],equipment=blender?'Blender needed':'No blender needed';
    window.COOK_RECIPES.push({id:'drink-'+slug,title,drink:true,drinkIndex:index,blender,emoji:['🍓','🥤','🍹'][Math.floor(index/10)],
      mealType:type,category:'Drinks',theme:'sage',tags:[type,equipment,'Drinks','Quick','New to test'],
      time:minutes,cost,servings:1,flavour,description:flavour+' '+equipment+'.',ingredients,prep,firstPrep:keys,accompanimentTools:[...tools],requiredAppliances:[],
      reviewStatus:'Kitchen test pending',beginnerTasks,steps:beginnerTasks.map(t=>t.instructions),allergens,
      safety:{recipeAllergens:allergens,checkLabels:['Check labels for allergens and use alcohol-free ingredients.'],cooking:blender?'Use cold ingredients. Keep fingers and utensils out of the blender while connected to power.':'Use clean glasses and keep the ingredients chilled.'}});
  }
  add(0,'strawberry-banana','Strawberry and banana smoothie',5,.79,{milk:120,strawberries:90,banana:60},'Ripe banana gives the berries a creamy finish.','Pour in the milk, then add the banana and strawberries.');
  add(1,'mango-pineapple','Mango and pineapple smoothie',7,1.05,{'orange-juice':100,mango:90,pineapple:80},'Tangy pineapple balances sweet mango.','Add the juice, mango and drained pineapple.');
  add(2,'blueberry-oat','Blueberry oat smoothie',5,.85,{milk:160,blueberries:80,'porridge-oats':15},'Oats give the berries a thicker texture.','Pour the milk over the oats, then add the blueberries.');
  add(3,'apple-spinach','Green apple and spinach smoothie',6,.54,{'apple-juice':130,apples:80,'baby-spinach':25,banana:45},'Apple brightens the mild green leaves.','Add juice, banana and apple. Press the spinach lightly on top with the spoon.');
  add(4,'peach','Peach yoghurt smoothie',5,.83,{milk:80,'plain-yoghurt':80,peaches:120},'Tangy yoghurt brings out the sweetness of ripe peach.','Pour in milk, spoon in the yoghurt and add the peach.');
  add(5,'raspberry-lime','Raspberry and lime smoothie',5,1.02,{'apple-juice':120,raspberries:100,banana:45,'lime-juice':5},'Lime gives the raspberries a sharper finish.','Add both juices, the banana and raspberries.');
  add(6,'banana-peanut','Peanut butter and banana smoothie',4,.47,{milk:150,banana:100,'peanut-butter':15},'Ripe banana balances the roasted peanut flavour.','Add milk and banana, then spoon the peanut butter into the middle.');
  add(7,'carrot-orange','Carrot and orange smoothie',7,.59,{'orange-juice':160,carrots:50,pineapple:70},'Sweet pineapple softens the earthy carrot.','Add orange juice, drained pineapple and finely grated carrot.');
  add(8,'kiwi-pear','Kiwi and pear smoothie',6,.78,{'apple-juice':110,kiwi:65,pears:95},'Soft pear rounds out the sharp kiwi.','Add the juice, pear and kiwi slices.');
  add(9,'blackberry','Blackberry and apple smoothie',5,1.08,{'apple-juice':110,blackberries:90,banana:60},'Sweet apple juice complements tart blackberries.','Pour in apple juice and add banana and blackberries.');
  add(10,'strawberry-shake','Strawberry milkshake',5,.88,{milk:125,strawberries:75,'strawberry-ice':75},'Fresh strawberries sharpen the creamy ice cream.','Add milk and strawberries, then spoon in the strawberry ice cream.');
  add(11,'chocolate-shake','Double chocolate milkshake',4,.61,{milk:150,cocoa:4,'choc-ice':90},'Cocoa adds a deeper chocolate flavour.','Stir cocoa into the milk in the measuring jug. Pour in and add chocolate ice cream.');
  add(12,'vanilla-shake','Classic vanilla milkshake',3,.52,{milk:140,'vanilla-ice':110},'A generous scoop of vanilla ice cream gives a thick shake.','Pour in the milk, then spoon in the vanilla ice cream.');
  add(13,'banana-shake','Banana milkshake',4,.57,{milk:125,banana:85,'vanilla-ice':65},'A spotty, ripe banana makes a sweeter shake.','Add milk, banana slices and vanilla ice cream.');
  add(14,'cookies-cream','Cookies and cream milkshake',5,.65,{milk:150,'vanilla-ice':80,'chocolate-biscuits':25},'Dark biscuit crumbs contrast with the vanilla.','Add the milk, biscuit crumbs and ice cream.');
  add(15,'caramel','Caramel swirl milkshake',4,.66,{milk:150,caramel:20,'vanilla-ice':85},'Caramel adds a buttery toffee flavour.','Pour in the milk, spoon in the caramel and add ice cream.');
  add(16,'choc-peanut','Chocolate peanut butter shake',4,.72,{milk:150,'peanut-butter':15,'choc-ice':85},'Salty peanut butter balances sweet chocolate.','Add milk and chocolate ice cream. Spoon peanut butter into the centre.');
  add(17,'mint-chip','Mint chocolate chip milkshake',5,.73,{milk:140,'fresh-mint':2,'choc-chips':12,'vanilla-ice':85},'Fresh mint cuts through the sweet chocolate chips.','Pour in milk, tear in the mint leaves and add the chips and ice cream. Small chocolate flecks will remain.');
  add(18,'raspberry-shake','Raspberry ripple milkshake',4,.95,{milk:125,raspberries:75,'vanilla-ice':75},'Sharp raspberries balance the vanilla.','Add milk, berries and vanilla ice cream. Tiny berry seeds are normal.');
  add(19,'decaf','Decaf coffee milkshake',4,.89,{milk:100,'decaf-coffee':60,'vanilla-ice':90},'Cold coffee gives the vanilla a roasted flavour.','Pour in the cold coffee and milk, then add ice cream.');
  add(20,'mint-lime','Mint and lime fizz',4,.38,{'lime-juice':25,'caster-sugar':10,'fresh-mint':3,'sparkling-water':200},'Lime and fresh mint give a crisp finish.','Stir sugar into lime juice until dissolved. Press the mint gently into the juice with the spoon.','Divide the lime and mint between glasses. Top up slowly with sparkling water and stir once.');
  add(21,'sunrise','Orange sunrise',3,.52,{'orange-juice':150,'sparkling-water':80,grenadine:15},'Pomegranate syrup settles into a sunset layer.','Pour chilled orange juice into the jug and gently stir in the sparkling water.','Divide between glasses. Pour grenadine slowly over the back of the spoon into each glass. Leave the red layer at the bottom.');
  add(22,'berry-lemon','Strawberry lemonade',6,.76,{strawberries:65,'lemon-juice':20,'caster-sugar':12,'sparkling-water':175},'Crushed strawberries colour this sharp lemonade pink.','Press berries against the jug with the spoon. Stir in lemon juice and sugar until no grains remain.','Divide the crushed berries and juice between glasses. Pour in the sparkling water gradually and stir gently.');
  add(23,'cucumber','Cucumber and lime cooler',5,.41,{cucumber:45,'lime-juice':20,'apple-juice':60,'sparkling-water':150},'Cucumber keeps this lightly sweet cooler fresh.','Toss cucumber ribbons with lime and apple juices in the jug.','Share the ribbons and juice between glasses and pour in the sparkling water.');
  add(24,'coconut','Pineapple coconut cooler',3,.62,{'pineapple-juice':150,'lime-juice':10,'coconut-drink':100},'Lime balances the sweet tropical fruit.','Stir the pineapple and lime juices together.','Shake the closed coconut drink carton. Stir the drink into the juice until evenly cloudy and pour into glasses.');
  add(25,'apple-ginger','Apple ginger fizz',4,.48,{'apple-juice':120,'lemon-juice':10,'ginger-ale':110},'A ginger kick balances the apple.','Mix the apple and lemon juices in the jug.','Divide between glasses. Top up slowly with alcohol-free ginger ale and stir once.');
  add(26,'cranberry','Cranberry orange spritz',3,.52,{'cranberry-juice':100,'orange-juice':70,'sparkling-water':80},'Orange mellows the tart cranberry.','Stir the cranberry and orange juices together in the jug.','Share between glasses and top each one up with sparkling water.');
  add(27,'watermelon','Watermelon lime cooler',4,.87,{'melon-juice':170,'lime-juice':15,'sparkling-water':70},'A squeeze of lime sharpens sweet watermelon.','Stir watermelon juice and lime juice together.','Pour into glasses and add the sparkling water slowly.');
  add(28,'peach-tea','Peach and mint iced tea',5,.63,{peaches:50,'fresh-mint':2,'lemon-juice':10,'peach-tea':200},'Fresh peach and mint lift chilled tea.','Press the peach slices and mint lightly against the jug with the spoon. Stir in lemon juice.','Stir in the cold peach iced tea. Divide the fruit, mint and tea between glasses.');
  add(29,'pomegranate','Pomegranate mint fizz',4,.66,{'pomegranate-juice':120,'fresh-mint':3,'lime-juice':10,'sparkling-water':110},'Mint complements the tangy pomegranate.','Press the mint leaves gently with the spoon in the lime juice. Stir in pomegranate juice.','Divide between glasses and slowly top up with sparkling water.');
})();
