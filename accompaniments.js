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
