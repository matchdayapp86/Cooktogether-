/* Family dinners, developed for four portions. Cooking trials are tracked separately. */
(() => {
  'use strict';

  const catalogue = window.COOK_RECIPES;
  const existingIds = new Set(catalogue.map(recipe => recipe.id));
  const ingredientRows = catalogue.flatMap(recipe => recipe.ingredients);
  ingredientRows.push(['turkey-breast','Boneless skinless turkey breast',500,'g','Meat & fish']);
  const ingredientNames = {
    'chicken-breast':'Boneless skinless chicken breast', 'beef-steak':'Beef rump steak',
    'chorizo':'Ready-to-eat chorizo', 'chopped-tomatoes':'Tinned chopped tomatoes',
    'chicken-stock':'Prepared chicken stock', 'beef-stock':'Prepared beef stock',
    'peas':'Frozen peas', 'orange':'Orange juice', 'water':'Water', 'soy-sauce':'Light soy sauce',
    'lamb-leg-steak':'Boneless lamb leg steaks', 'rice':'Basmati rice',
    'breadcrumbs':'Dried breadcrumbs', 'plain-flour':'Plain flour', 'kidney-beans':'Tinned kidney beans',
    'pork-chops':'Boneless pork chops', 'turkey-mince':'Turkey thigh mince'
  };
  const allergensByIngredient = {
    butter:'Milk', cheddar:'Milk', 'cream-cheese':'Milk', 'creme-fraiche':'Milk', feta:'Milk',
    'greek-yoghurt':'Milk', milk:'Milk', mozzarella:'Milk', yoghurt:'Milk', 'double-cream':'Milk',
    bread:'Wheat', 'bread-slices':'Wheat', 'bread-rolls':'Wheat', breadcrumbs:'Wheat', 'plain-flour':'Wheat',
    noodles:'Wheat, Egg', 'egg-noodles':'Wheat, Egg', orzo:'Wheat', pasta:'Wheat', tortillas:'Wheat',
    flatbreads:'Wheat', 'pitta-breads':'Wheat', 'lasagne-sheets':'Wheat',
    'puff-pastry':'Wheat, Milk (check pastry)', eggs:'Egg', 'dijon-mustard':'Mustard', mustard:'Mustard',
    'soy-sauce':'Soya, Wheat', 'white-miso':'Soya', 'sesame-oil':'Sesame',
    'beef-stock':'Celery (check stock)', 'chicken-stock':'Celery (check stock)', 'veg-stock':'Celery (check stock)',
    'cider-vinegar':'Sulphites (check vinegar)', 'balsamic-vinegar':'Sulphites (check vinegar)',
    'red-wine':'Sulphites', 'red-wine-vinegar':'Sulphites (check vinegar)',
    chorizo:'Check the chorizo label', 'pork-sausages':'Check the sausage label for wheat and sulphites',
    pesto:'Milk, Check pesto for nuts', 'cajun-spice':'Check the Cajun seasoning label',
    'peanut-butter':'Peanuts', peanuts:'Peanuts', 'self-raising-flour':'Wheat', ricotta:'Milk',
    'burger-buns':'Wheat', ciabatta:'Wheat', cannelloni:'Wheat', stilton:'Milk', spaghetti:'Wheat',
    'shortcrust-pastry':'Wheat, Milk (check pastry)', 'gravy-granules':'Check gravy label',
    'fish-sauce':'Fish', 'sesame-seeds':'Sesame', 'curry-paste':'Check the curry paste label for fish or crustaceans',
    'tikka-paste':'Check the tikka paste label', 'black-bean-sauce':'Soya, Wheat (check sauce)',
    cashews:'Cashew nuts', 'hard-cheese':'Milk', 'sour-cream':'Milk', 'worcestershire-sauce':'Fish (check sauce)'
  };
  const appearances = {
    Chicken:['🍗','golden'], Beef:['🥩','ember'], Pork:['🍖','coral'],
    Lamb:['🍖','earth'], Turkey:['🍗','sunshine']
  };
  const probe = target => 'Probe the centre of ' + target + ' with a clean food thermometer. Aim for 75°C held for 30 seconds. Cook longer and check again if it is below that.';
  const adjustSeasoning = 'Taste a spoonful with a clean teaspoon. If it tastes flat, stir in a small pinch of salt. Add a little ground black pepper if you want more warmth. Taste again before adding more.';
  const rawBoard = 'Take the meat out of the fridge and put it on a separate board.';
  const cleanBoard = 'Wash your hands, knife and board after handling the meat.';
  const rawMince = 'Wash your hands after handling the raw mince and clean any utensils that touched it.';
  const slowSetup = 'This is a fixed batch for four portions. Check your slow cooker manual for suitable capacity and fill limits before loading. Use fully thawed meat from the fridge. Follow the manual for any preheating and start cooking immediately after loading. Set an appliance timer or a separate alarm.';
  const slowBatch = 'Fixed batch for four portions. Cook a separate batch if you need more.';
  const pantryPrep = {
    garlic:'Peel and crush, or finely chop.', onion:'Peel and finely dice.',
    'red-onion':'Peel and thinly slice.', 'fresh-ginger':'Peel and finely grate.',
    carrots:'Peel and slice into even 1 cm rounds.', 'baby-potatoes':'Scrub and halve any large potatoes.',
    broccoli:'Cut into bite-sized florets.', 'sweet-potatoes':'Scrub and cut into even 2 cm chunks.',
    potatoes:'Peel and cut into 3 cm chunks.', 'baby-spinach':'Wash if the pack asks you to and drain well.',
    'spring-onions':'Trim, rinse and thinly slice.', 'red-pepper':'Remove the seeds and slice into strips.',
    peppers:'Remove the seeds and cut into 2 cm pieces.', leeks:'Trim, slice and rinse away any grit.',
    mushrooms:'Wipe clean and slice.', cabbage:'Remove the tough core and thinly slice.',
    cucumber:'Wash and dice.', tomatoes:'Wash and dice.', aubergine:'Trim and cut into 1 cm slices.',
    lemon:'Wash, halve and squeeze when the step asks for juice. Remove any pips.',
    lime:'Wash, halve and squeeze when the step asks for juice. Remove any pips.',
    'fresh-parsley':'Wash, pat dry and finely chop.', 'fresh-mint':'Wash, pat dry and finely chop the leaves.',
    'fresh-coriander':'Wash, pat dry and finely chop.', celery:'Wash, trim and finely dice.',
    parsnips:'Peel and cut into even 1 cm half-moons.', 'butternut-squash':'Use the prepared weight. Cut into even 2 cm cubes.',
    lettuce:'Wash, drain and separate the leaves.', 'salad-leaves':'Wash if the pack asks you to and drain.',
    courgette:'Wash, trim and dice.',
    sweetcorn:'Drain the tinned sweetcorn in a sieve.',
    'back-bacon':'Keep the bacon chilled until cooking. Use a separate board and wash your hands after handling.',
    cheddar:'Grate and keep chilled until needed.', feta:'Crumble and keep chilled until needed.',
    'cannellini-beans':'Drain and rinse the tinned beans.', 'black-beans':'Drain and rinse the tinned beans.',
    capers:'Drain before measuring.', artichokes:'Drain and roughly chop.', 'roasted-peppers':'Drain and cut into strips.'
  };
  const task = (title, uses, instructions, check, tools) => ({
    title, uses:uses.split(' ').filter(Boolean), instructions, check, tools, skills:[]
  });

  function add(category, id, title, time, description, flavour, amounts, firstPrep, tasks, options={}) {
    if (existingIds.has(id)) throw new Error('Duplicate recipe '+id);
    const ingredients = amounts.map(([key, qty, unit, name]) => {
      const source = ingredientRows.find(row => row[0] === key && (!unit || row[3] === unit)) ||
        ingredientRows.find(row => row[0] === key);
      if (!source) throw new Error(id+' uses unknown ingredient '+key);
      const aisle = source[4] === 'Meat' ? 'Meat & fish' : source[4];
      return [key, name || ingredientNames[key] || source[1].replace(/ \(optional\)/i, ''), qty, unit || source[3], aisle];
    });
    const prep = Object.fromEntries(ingredients.map(([key]) => [
      key, options.prep?.[key] || pantryPrep[key] || 'Measure the amount shown and set it aside until the task that uses it.'
    ]));
    for (const [key,,,,aisle] of ingredients) {
      if (aisle === 'Meat & fish' && !options.prep?.[key]) {
        prep[key] = key === 'chorizo' ? 'Keep chilled until the task that uses it and follow the pack instructions.'
          : 'Keep chilled until the cooking task. Use separate equipment and wash your hands after handling.';
      }
    }
    // Do not assume an egg has already been beaten when the prep only lists a quantity.
    if (prep.eggs === 'Measure the amount shown and set it aside until the task that uses it.') {
      const eggStage = tasks.findIndex(stage => stage.uses.includes('eggs') && /\bbeaten eggs?\b/i.test(stage.instructions));
      if (eggStage >= 0 && !tasks.slice(0, eggStage).some(stage => /\b(?:beat|whisk)\b.*\beggs?\b/i.test(stage.instructions))) {
        prep.eggs = 'Count out the eggs shown. Keep them in their shells until the cooking step that asks you to beat them.';
        tasks = tasks.map((stage, i) => {
          if (i !== eggStage) return stage;
          const shallow = stage.tools.some(tool => /shallow dishes/i.test(tool));
          const bowl = stage.tools.some(tool => /bowl/i.test(tool));
          const dish = shallow ? 'one of the shallow dishes' : bowl ? 'the clean bowl' : 'a clean small bowl';
          const tools = [...stage.tools];
          if (!shallow && !bowl) tools.push('Small bowl');
          if (!tools.some(tool => /fork/i.test(tool))) tools.push('Fork');
          return {...stage, tools, instructions: 'Crack the eggs into '+dish+' and beat with a fork until the yolks and whites are evenly mixed. Wash your hands after handling the shells. '+stage.instructions};
        });
      }
    }
    const allergens = [...new Set(ingredients.flatMap(([key]) => allergensByIngredient[key]?.split(', ') || []))];
    const [emoji,theme] = appearances[category];
    const beginnerTasks = tasks.map((stage, sourceStage) => ({...stage, sourceStage, ...(['rosemary-lamb-steaks-mash','peppercorn-steak-rosemary-chips','harissa-lamb-steaks-roast-squash','lamb-steak-chickpea-tomato-ragout'].includes(id) && stage.instructions.includes('Rest for 5 minutes. Start the resting timer,') ? {whileCooking:'Once the meat is safely cooked and on the plate, start its resting timer and continue with the remaining sides or sauce. Serve only after the resting time is complete.'} : {})}));
    const safety = {
      cooking:'Use a clean food thermometer to check the thickest part of the meat reaches at least 75°C for 30 seconds.',
      recipeAllergens:allergens,
      checkLabels:['Check packaged ingredients, including stocks, breads, sauces and spice blends, for allergens.']
    };
    catalogue.push({
      id, title, category, mealType:'Dinner', emoji, theme, time, servings:4, cost:0,
      description, flavour, family:options.family || '',
      tags:[category,'Dinner','New to test',...(time<=30?['Quick']:[]),...(options.tags || []),...(options.slow?['Slow Cooker']:[])],
      firstPrep:firstPrep.split(' '), requiredAppliances:options.slow?['slow']:options.appliances || (options.oven?['hob','oven']:['hob']),
      ...(options.slow?{instructionVersion:2,fixedBatch:true, batchNote:slowBatch, cookingMethod:'Slow Cooker'}:{}),
      allergens, safety, reviewStatus:'Kitchen test pending',
      ingredients, prep, steps:beginnerTasks.map(stage => stage.instructions), beginnerTasks
    });
    existingIds.add(id);
  }

  add('Chicken','chicken-lemon-caper-piccata','Lemon and caper chicken piccata',40,
    'Thin chicken cutlets in a bright lemon and caper butter sauce, with new potatoes and broccoli.',
    'The browned bits from the pan give the lemon sauce depth. Capers bring a salty bite.',
    [['chicken-breast',600],['baby-potatoes',650],['broccoli',300,'g'],['plain-flour',35,'g'],
     ['olive-oil',1],['butter',25],['chicken-stock',200],['lemon',1],['capers',2],['fresh-parsley',15,'g']],
    'baby-potatoes broccoli capers fresh-parsley', [
      task('Boil the potatoes and broccoli','baby-potatoes broccoli',
        'Cover the prepared potatoes with water. Bring to the boil and simmer for 12–15 minutes until a knife slides in easily. Add the broccoli for the final 4 minutes, then drain both.',
        'The potatoes are tender and the broccoli is bright green.',['Saucepan','Colander']),
      task('Prepare thin chicken cutlets','chicken-breast plain-flour',
        rawBoard+' Lay each breast flat and slice horizontally into two thinner cutlets. Dust both sides lightly with the flour and discard any flour left on the plate. '+cleanBoard,
        'You have thin, evenly sized pieces that will cook at a similar rate.',['Board','Knife','Plate']),
      task('Brown and cook the chicken','chicken-breast olive-oil',
        'Heat the oil in a wide frying pan over medium-high heat. Cook in a single layer for about 4 minutes on each side, in batches if needed. '+probe('the thickest cutlet, inserting the probe from the side')+' Lift onto a clean plate.',
        'The cutlets are golden and cooked through.',['Frying pan','Tongs','Food thermometer','Clean plate']),
      task('Make the piccata sauce','chicken-stock lemon capers butter fresh-parsley',
        'Pour the stock into the same pan and gently scrape up the browned bits. Simmer for 4 minutes. Squeeze the lemon into a bowl and remove the pips. Stir in the capers. Turn off the heat and whisk in the butter. Stir in 2 tsp of lemon juice and taste. Add more half a teaspoon at a time if you want it sharper. Spoon over the chicken and scatter over the parsley.',
        'The sauce is glossy and the lemon and capers balance the butter.',['Frying pan','Wooden spoon','Small bowl','Whisk'])
    ]);

  add('Chicken','peri-peri-chicken-wedges','Peri-peri chicken with sweet potato wedges',50,
    'Lemon, garlic and smoky chilli chicken with sweet potato wedges and cool yoghurt.',
    'Smoked paprika, garlic and lemon give the chicken its crust, and the yoghurt cools the heat.',
    [['chicken-thighs',650],['sweet-potatoes',750],['olive-oil',2],['smoked-paprika',2],['dried-oregano',1],
     ['chilli-flakes',0.5],['garlic',3],['lemon',1],['greek-yoghurt',160],['cucumber',0.5]],
    'sweet-potatoes garlic cucumber', [
      task('Start roasting the sweet potato','sweet-potatoes olive-oil',
        'Heat the oven to 200°C fan. Cut the sweet potatoes into 2 cm thick wedges and spread them on a lined tray. Toss with half the measured oil and roast for 35–40 minutes. Turn the wedges halfway through.',
        'The wedges are spaced out so they can brown.',['Oven','Baking tray','Board','Knife']),
      task('Coat and roast the chicken','chicken-thighs olive-oil smoked-paprika dried-oregano chilli-flakes garlic lemon',
        'Mix the remaining oil with the paprika, oregano, chilli flakes, crushed garlic and squeezed lemon juice. Add the chilled thighs and turn to coat. Spread the thighs in a single layer on a separate lined tray. Wash your hands and the raw-chicken bowl. Roast for 25–30 minutes. '+probe('the thickest thigh'),
        'The edges are browned and the thickest thigh is cooked through.',['Oven','Baking tray','Mixing bowl','Food thermometer']),
      task('Mix the cucumber yoghurt and serve','cucumber greek-yoghurt',
        'Mix the diced cucumber and yoghurt in a clean bowl. Check the wedges are soft in the centre and browned at the edges. Serve the chicken and wedges with the cool yoghurt on the side.',
        'The wedges are tender and the dip is ready to spoon on.',['Bowl','Spoon'])
    ], {appliances:['oven'],prep:{'sweet-potatoes':'Scrub and cut into 2 cm thick wedges.'},family:'Use half the chilli flakes for mild chicken, and put extra chilli on the table.'});

  add('Chicken','chicken-artichoke-pepper-pan','Chicken with artichokes and roasted peppers',30,
    'A tomato and herb chicken skillet with artichokes, roasted peppers and bread for dipping.',
    'Roasted peppers sweeten the tomato sauce while the artichokes keep it tangy.',
    [['chicken-breast',600],['olive-oil',1],['garlic',3],['artichokes',160],['roasted-peppers',180],
     ['chopped-tomatoes',1,'tin'],['dried-oregano',2],['baby-spinach',100],['bread',240]],
    'garlic artichokes roasted-peppers baby-spinach', [
      task('Prepare and sear the chicken','chicken-breast olive-oil',
        rawBoard+' Cut the chicken breasts into even 3 cm pieces. Heat the oil over medium-high heat in a deep frying pan and brown the chicken for 5 minutes, turning it often. '+cleanBoard,
        'The pieces have browned on the outside and will finish cooking in the sauce.',['Board','Knife','Frying pan','Tongs']),
      task('Simmer the chicken in the tomato sauce','garlic artichokes roasted-peppers chopped-tomatoes dried-oregano chicken-breast',
        'Reduce to medium heat. Stir in the garlic for 1 minute, then add the artichokes, peppers, tomatoes and oregano. Simmer uncovered for 12 minutes over medium-low heat. '+probe('the largest piece of chicken'),
        'The chicken is cooked through and the sauce coats the back of a spoon.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Wilt the spinach and serve','baby-spinach bread',
        'Fold the spinach into the hot sauce a handful at a time. Cook for 2 minutes, stirring gently, until wilted. Slice the crusty bread on a clean board and serve alongside.',
        'The spinach is soft and the bread is ready for dipping.',['Frying pan','Spoon','Clean board','Bread knife'])
    ]);

  add('Chicken','chicken-lentil-spinach-dhal','Mild chicken, red lentil and spinach dhal',45,
    'A gently spiced, spoonable lentil and chicken curry with flatbreads.',
    'Cumin and turmeric season the lentils as they soften, while a little lemon lifts the finished dish.',
    [['chicken-thighs',550],['red-lentils',200],['onion',1],['garlic',3],['fresh-ginger',15],
     ['olive-oil',1],['ground-cumin',2],['turmeric',1],['chicken-stock',750],['baby-spinach',120],
     ['lemon',1],['flatbreads',4]],
    'onion garlic fresh-ginger red-lentils baby-spinach', [
      task('Soften the onion and toast the spices','onion garlic fresh-ginger olive-oil ground-cumin turmeric',
        'Heat the oil in a deep saucepan over medium heat. Add the diced onion and stir often for 7 minutes, until soft. Stir in the garlic, ginger, cumin and turmeric for 1 minute.',
        'The onion is softened and the spices smell fragrant.',['Saucepan','Wooden spoon']),
      task('Simmer the lentils and chicken','red-lentils chicken-stock chicken-thighs',
        'Rinse the lentils in a sieve. '+rawBoard+' Cut the thighs into 3 cm pieces and add them to the saucepan. '+cleanBoard+' Add the lentils and stock and bring to a gentle simmer. Cook for 22–25 minutes, stirring regularly along the bottom. '+probe('the largest piece of chicken'),
        'The lentils mash easily and the chicken is cooked through.',['Separate board','Knife','Sieve','Saucepan','Food thermometer']),
      task('Finish with spinach and lemon','baby-spinach lemon flatbreads',
        'Stir the spinach into the dhal and cook for 2 minutes until wilted. Squeeze the lemon into a bowl. Stir in 1 tsp of juice and taste. Add more half a teaspoon at a time if you want more lemon flavour. Warm the flatbreads in batches in a dry frying pan over medium heat following the packet directions. Serve with the dhal.',
        'The dhal is thick enough to scoop with the flatbread.',['Small bowl','Frying pan','Spoon'])
    ], {tags:['Curry'],prep:{'red-lentils':'Measure the dry lentils and have a sieve ready to rinse them.'}});

  add('Chicken','crispy-garlic-chicken-crushed-potatoes','Crispy garlic-butter chicken with crushed potatoes',50,
    'Oven-baked chicken with a garlic and parsley crumb, crispy smashed new potatoes and peas.',
    'Garlic butter helps the chicken crumb brown; a second garlic-butter coating halfway through roasting gives the smashed potatoes more flavour.',
    [['chicken-breast',600],['baby-potatoes',650],['frozen-peas',280],['butter',60],
     ['garlic',3],['breadcrumbs',60],['fresh-parsley',15,'g'],['lemon',1]],
    'butter baby-potatoes garlic fresh-parsley', [
      task('Start boiling the potatoes and preheat the oven','baby-potatoes',
        'Preheat the oven to 200°C fan (220°C conventional). Scrub the baby potatoes and halve any large ones so they cook evenly. Put them in a saucepan, cover with cold water and bring to the boil over high heat. Turn down to a steady simmer for 12–15 minutes, until a fork slides into the largest potato easily. Start the potato simmer timer once the water is simmering. Do not wait for it to finish: move straight to the garlic crumb while the potatoes cook.',
        'The potatoes are simmering and the oven is heating; you can prepare the chicken now.',['Oven','Saucepan','Fork']),
      task('Make the garlic crumb while the potatoes simmer','butter garlic breadcrumbs fresh-parsley',
        'While the potatoes simmer, put the measured room-temperature butter in a small bowl and mash it with a fork until soft enough to stir; do not put it in the oven. Stir in the peeled, crushed garlic. Using clean spoons, divide the garlic butter into three roughly equal portions. In a second bowl, mix ONE portion into the breadcrumbs and finely chopped parsley. Keep the other TWO portions separate and untouched by raw chicken: one is for the potatoes before roasting and one is for basting them halfway through. Go straight to coating the chicken while the potato timer keeps running.',
        'The crumb is moistened, and two clean portions of garlic butter are reserved for the first and halfway potato basting.',['2 bowls','Fork']),
      task('Coat the chicken and start it baking','chicken-breast breadcrumbs',
        'While the potatoes are still simmering, place the chilled chicken breasts on a lined baking tray. Spoon and gently press the garlic crumbs onto the top of each breast. Wash your hands and any utensils that touched raw chicken. Put the chicken tray on the lower oven shelf and bake for 22–28 minutes. Start the chicken timer as soon as the tray goes in. Move on while the chicken bakes: return to the potatoes when their simmer timer sounds, keeping the chicken timer running.',
        'The chicken is baking on its own tray and the potatoes are cooking at the same time.',['Baking tray','Baking paper','Oven','Spoon']),
      task('Drain, smash and roast the potatoes','baby-potatoes butter',
        'When the potato simmer timer sounds, check the largest potato with a fork. If it is still firm, simmer a little longer until tender. Drain into a colander and let the steam escape for a minute. Spread on a second baking tray with space between the potatoes, then gently flatten each to about 1–2 cm thick with the back of a fork or the base of a sturdy glass. With a clean teaspoon, spread the FIRST reserved portion of garlic butter over the top and edges of every potato; it will melt on the warm potatoes. Keep the SECOND clean portion aside for halfway through roasting. Put the potato tray on the upper oven shelf, ABOVE the chicken so no raw chicken juices can drip onto it. Start a 15–20 minute potato roast timer and also set a separate 9-minute reminder for the halfway baste. When that reminder sounds, use oven gloves to pull the potato tray out carefully. Dab the SECOND portion of butter onto each hot potato with a clean spoon, then return the tray to the oven immediately. Check at 15 minutes and roast for up to 20 minutes, until the edges look golden and crisp. Keep the chicken timer running throughout. The halfway baste takes place while the potatoes roast; it does not restart the roasting timer.',
        'The potatoes have been coated twice and are golden at the edges but soft in the middle.',['Colander','Fork','Second baking tray','Teaspoon','Oven gloves','Oven']),
      task('Check the chicken and rest it while the potatoes finish','chicken-breast',
        'When the chicken timer sounds, check the centre of the thickest breast with a clean food thermometer: it must reach 75°C for 30 seconds. If it is below that, return the tray to the oven for another 3–6 minutes, then check again. If the crumb is browning too quickly, loosely cover the chicken with foil. Transfer the cooked chicken to a clean plate and rest for 3–5 minutes. Check the potato roasting timer too. If the potatoes are already crisp, take them out and keep them warm; do not leave them in long enough to burn. Move on to the peas while the chicken rests.',
        'The thickest chicken breast is safely cooked and resting; the potatoes are nearly ready or being kept warm.',['Food thermometer','Clean plate','Oven gloves']),
      task('Boil the peas and serve everything hot','frozen-peas lemon',
        'When the chicken is cooked and resting and the potatoes are almost crisp, bring fresh water to the boil in the potato saucepan. Add the frozen peas and simmer for 3 minutes until piping hot, then drain. Cut the lemon into wedges. Plate the peas and smashed potatoes, add the rested chicken and offer the lemon wedges. If you made the optional lemon-garlic sauce, warm it gently if needed and serve in a jug or spoon it BESIDE the chicken so the crispy crumb stays crunchy. If either oven tray needs longer, keep the peas covered off the heat and serve as soon as both are ready.',
        'Chicken is fully cooked, potatoes have a crisp crust, peas are steaming hot, and everything can be served together.',['Saucepan','Colander','Knife','Board'])
    ], {oven:true,family:'Beginner cooking tip: allow extra time for preparation and use the visual and doneness checks, not the clock alone. If the chicken is cooked before the potatoes, remove it to a clean plate and rest it rather than leaving it in the oven to dry out.',prep:{butter:'Cut the measured butter into small cubes and leave it in a small bowl at room temperature while you prepare the other ingredients. Allow around 15–30 minutes if it is straight from the fridge, until it is soft enough to mash with a fork but not melted. Do not put it in the oven or a hot pan.'}});

  add('Beef','steak-balsamic-onion-toasties','Steak, balsamic onion and cheddar toasties',35,
    'Warm steak toasties with sweet balsamic onions, melted cheddar and a crisp salad.',
    'Balsamic vinegar gives the softened onions the sweet tang of a chutney.',
    [['beef-steak',500],['red-onion',2],['olive-oil',2],['balsamic-vinegar',1],
     ['bread-slices',8],['cheddar',100],['dijon-mustard',1,'tsp'],['salad-leaves',120]],
    'red-onion cheddar salad-leaves', [
      task('Soften and glaze the onions','red-onion olive-oil balsamic-vinegar',
        'Heat half the oil in a frying pan over medium heat. Cook the sliced onions for 12–15 minutes, stirring often, until soft. Add the balsamic and stir for 2 minutes until sticky. Move the onions to a bowl.',
        'The onion slices are soft with a shiny glaze.',['Frying pan','Spoon','Bowl']),
      task('Cook and slice the steak','beef-steak olive-oil',
        'Pat the steak dry, then heat the remaining oil over medium-high heat. Sear the steaks for about 4 minutes per side to start, then reduce the heat if the outside browns quickly. '+probe('the thickest steak')+' Rest on a clean board for 3 minutes and slice thinly across the grain.',
        'The steak has rested and is cut into thin strips.',['Frying pan','Tongs','Food thermometer','Clean board','Knife']),
      task('Fill and toast the sandwiches','bread-slices cheddar dijon-mustard salad-leaves',
        'Spread a thin layer of mustard on one slice per sandwich. Add the steak, onions and grated cheddar, then close with the remaining bread. Toast in a dry frying pan over medium-low heat for 3 minutes on each side, in batches if needed. Serve with the salad leaves.',
        'The bread is crisp and the cheddar has melted into the filling.',['Frying pan','Spatula'])
    ]);

  add('Beef','beef-aubergine-yoghurt-moussaka','Beef and aubergine moussaka with yoghurt topping',75,
    'Roasted aubergine layered with cinnamon-scented beef and a golden yoghurt topping.',
    'Roasting the aubergine first gives it colour and keeps the layers from becoming watery.',
    [['beef-mince',500],['aubergine',2],['olive-oil',2],['onion',1],['garlic',3],
     ['ground-cinnamon',0.5],['dried-oregano',2],['chopped-tomatoes',1,'tin'],['tomato-puree',1],
     ['greek-yoghurt',300],['eggs',2],['cheddar',50]],
    'aubergine onion garlic cheddar', [
      task('Roast the aubergine slices','aubergine olive-oil',
        'Heat the oven to 200°C fan. Lay the prepared aubergine slices in one layer on lined trays. Brush with half the oil and roast for 20 minutes, turning halfway through.',
        'The slices bend easily and have golden edges.',['Oven','Baking trays','Pastry brush']),
      task('Cook down the beef sauce','beef-mince onion garlic ground-cinnamon dried-oregano chopped-tomatoes tomato-puree olive-oil',
        'Heat the remaining oil over medium heat. Cook the onion for 6 minutes. Add the mince and brown for 8 minutes. Break up large clumps with the back of a wooden spoon. Stir in garlic, cinnamon, oregano and tomato purée for 1 minute. Add the tomatoes and simmer uncovered for 15 minutes, stirring regularly.',
        'The beef sauce is thick enough to sit in a layer.',['Deep frying pan','Wooden spoon']),
      task('Layer and bake the moussaka','aubergine greek-yoghurt eggs cheddar beef-mince',
        'Lower the oven to 180°C fan. Whisk the eggs into the yoghurt and stir in the cheddar. Layer the aubergine and beef sauce in a baking dish, finishing with aubergine. Spread the yoghurt mixture on top. Bake for 25–30 minutes. '+probe('the casserole, avoiding the dish under it')+' Rest for 5 minutes before serving.',
        'The topping is set and golden and the centre is hot throughout.',['Oven','Baking dish','Bowl','Whisk','Food thermometer'])
    ], {oven:true});

  add('Beef','beef-sweetcorn-quesadillas','Smoky beef and sweetcorn quesadillas',30,
    'Griddled tortillas with smoky beef, sweetcorn and melted cheddar.',
    'A little smoked paprika and tomato purée season the mince without making the filling runny.',
    [['beef-mince',450],['onion',1],['garlic',2],['olive-oil',1],['smoked-paprika',2],
     ['ground-cumin',1],['tomato-puree',1],['sweetcorn',1,'tin'],['tortillas',4],
     ['cheddar',120],['greek-yoghurt',120],['lime',1]],
    'onion garlic cheddar sweetcorn', [
      task('Cook the smoky beef filling','beef-mince onion garlic olive-oil smoked-paprika ground-cumin tomato-puree sweetcorn',
        'Heat the oil over medium heat. Stir the onion for 5 minutes, then add the beef. Cook for 8 minutes, breaking up clumps with a wooden spoon. Stir in the garlic, paprika, cumin and tomato purée for 1 minute. Drain the sweetcorn and stir it through for 3 minutes. '+probe('a mound of the mince, keeping the probe off the pan'),
        'The beef is cooked through and the filling is thick and scoopable.',['Frying pan','Wooden spoon','Sieve','Food thermometer']),
      task('Fill and toast the tortillas','tortillas cheddar',
        'Divide the filling and cheddar evenly over one half of each tortilla. Fold over and press lightly. Toast in a dry frying pan over medium heat for about 2 minutes on each side, working in batches.',
        'The tortillas are golden and the cheddar holds the filling together.',['Frying pan','Spatula']),
      task('Make lime yoghurt and serve','lime greek-yoghurt',
        'Squeeze the lime into a bowl, removing any pips. Stir 1 tsp of juice into the yoghurt. Taste and add more half a teaspoon at a time if needed. Cut the quesadillas into wedges on a clean board and serve with the dip.',
        'The wedges are easy to pick up and the yoghurt tastes lightly of lime.',['Bowl','Clean board','Knife'])
    ], {prep:{sweetcorn:'Drain the tinned sweetcorn in a sieve.'}});

  add('Beef','cheeseburger-jacket-potatoes','Cheeseburger jacket potatoes with crunchy salad',80,
    'Crisp-skinned jacket potatoes topped with tangy beef mince, cheddar and shredded salad.',
    'Mustard, ketchup and a touch of cider vinegar give the beef the flavour of a burger topping.',
    [['baking-potatoes',4],['beef-mince',450],['onion',1],['olive-oil',1],['tomato-puree',1],
     ['ketchup',2],['dijon-mustard',1,'tsp'],['cider-vinegar',1,'tsp'],['cheddar',100],
     ['lettuce',120],['cucumber',0.5]],
    'baking-potatoes onion cheddar lettuce cucumber', [
      task('Bake the potatoes','baking-potatoes olive-oil',
        'Heat the oven to 200°C fan. Scrub and dry the potatoes, then prick them all over with a fork. Rub with half the oil and bake on a tray for 60–75 minutes.',
        'The skins are crisp and a knife slides into the centre easily.',['Oven','Baking tray','Fork']),
      task('Cook the burger topping','beef-mince onion olive-oil tomato-puree ketchup dijon-mustard cider-vinegar',
        'When the potatoes have about 20 minutes left, heat the remaining oil over medium heat. Cook the onion for 5 minutes. Add the mince and cook for 8–10 minutes, pressing large clumps apart. Stir in the purée, ketchup, mustard and cider vinegar. Cook for 2 minutes. '+probe('a mound of mince, keeping the probe off the pan'),
        'The beef is cooked through and the sauce just coats the mince.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Fill the potatoes and serve','baking-potatoes cheddar lettuce cucumber',
        'Use oven gloves to take out the potatoes. Cut a cross in each top and open carefully. Spoon in the beef and scatter over the grated cheddar. Return to the oven for 4 minutes. Serve with the shredded lettuce and diced cucumber.',
        'The filling is hot and the cheddar is melted.',['Oven gloves','Knife','Baking tray'])
    ], {oven:true,prep:{'baking-potatoes':'Scrub the skins, dry the potatoes and have a fork ready to prick them before baking.',lettuce:'Wash and shred the lettuce.'}});

  add('Beef','miso-beef-cabbage-noodle-soup','Miso beef, mushroom and cabbage noodle soup',35,
    'Beef strips and egg noodles in a ginger-miso broth with mushrooms and cabbage.',
    'Miso and browned mushrooms give the broth body without needing a long simmer.',
    [['beef-strips',450],['noodles',250],['mushrooms',200],['cabbage',220],['spring-onions',4],
     ['fresh-ginger',20],['beef-stock',900],['white-miso',2],['soy-sauce',1],['vegetable-oil',1]],
    'mushrooms cabbage spring-onions fresh-ginger', [
      task('Brown the beef strips','beef-strips vegetable-oil',
        'Heat the oil over medium-high heat in a deep pan. Add the chilled beef strips in batches and cook for 3–4 minutes per batch, turning to brown the sides. Lift onto a clean plate. The beef will finish in the broth.',
        'The beef is seared and the pan still has its browned juices.',['Deep frying pan','Tongs','Plate']),
      task('Build the broth and finish the beef','mushrooms cabbage fresh-ginger beef-stock soy-sauce beef-strips',
        'Cook the mushrooms in the same pan over medium heat for 5 minutes until their liquid evaporates. Stir in the cabbage and ginger for 2 minutes. Add the stock, soy sauce and beef, then simmer for 5 minutes. '+probe('the thickest beef strip'),
        'The cabbage is tender with a little bite and the beef is cooked through.',['Deep frying pan','Wooden spoon','Food thermometer']),
      task('Cook the noodles and add the miso','noodles white-miso spring-onions',
        'Cook the noodles in a separate saucepan following the packet instructions and drain. Spoon a little hot broth into a mug and stir in the miso until smooth. Take the soup off the heat and stir in the miso mixture. Divide the noodles among bowls, ladle over the broth and add the spring onions.',
        'The noodles are tender and the miso has dissolved into the broth.',['Saucepan','Colander','Mug','Ladle'])
    ]);

  add('Pork','pork-cider-apple-casserole','Pork and apple casserole with cider vinegar',95,
    'Tender pork shoulder and apples in a thyme-scented casserole, served with mash.',
    'A measured splash of cider vinegar brings out the apples without needing a bottle of cider.',
    [['pork-shoulder',650],['onion',1],['carrots',250,'g'],['apples',2],['olive-oil',1],
     ['plain-flour',20,'g'],['chicken-stock',450],['cider-vinegar',1],['dried-thyme',1],
     ['potatoes',750],['butter',25],['milk',75]],
    'onion carrots potatoes', [
      task('Brown the pork','pork-shoulder olive-oil',
        rawBoard+' Cut the pork into 3 cm chunks. Heat the oil over medium-high heat and brown the pork in batches for 5 minutes per batch. Move it to a plate. '+cleanBoard,
        'The pork has some colour and will cook through in the casserole.',['Board','Knife','Heavy saucepan','Tongs']),
      task('Braise the pork and vegetables','pork-shoulder onion carrots plain-flour chicken-stock cider-vinegar dried-thyme',
        'Reduce to medium heat. Stir the onion and carrots in the same pan for 6 minutes. Sprinkle in the flour and stir for 1 minute. Gradually stir in the stock, then add the vinegar, thyme and pork. Cover and simmer gently for 45–55 minutes, until the pork is fork-tender. '+probe('the largest piece of pork'),
        'A fork goes into the pork easily and the sauce has thickened.',['Heavy saucepan with lid','Wooden spoon','Food thermometer']),
      task('Add the apples and cook the mash','apples potatoes butter milk',
        'When the pork is tender, boil the prepared potatoes for 12–15 minutes until soft. While they cook, core and cut the apples into 2 cm chunks on a clean board. Stir them into the casserole and simmer uncovered for 10 minutes. Drain the potatoes and mash with the butter and milk. Serve the casserole over the mash.',
        'The apple pieces are tender and still hold their shape.',['Clean board','Knife','Saucepan','Colander','Masher'])
    ], {prep:{apples:'Wash the apples. Core and cut them near the end of the cook.'}});

  add('Pork','ginger-pork-patties-cucumber','Ginger pork patties with cucumber and lime',35,
    'Pan-fried pork patties with spring onion, noodles and a sharp cucumber salad.',
    'Fresh ginger and spring onion season the pork. The cool cucumber keeps the plate fresh.',
    [['pork-mince',500],['fresh-ginger',20],['spring-onions',4],['breadcrumbs',40],['egg-noodles',240],
     ['soy-sauce',1],['vegetable-oil',1],['cucumber',1],['lime',1],['rice-vinegar',1]],
    'fresh-ginger spring-onions cucumber', [
      task('Dress the cucumber','cucumber lime rice-vinegar',
        'Slice the cucumber into thin half-moons. Squeeze the lime into a bowl and remove any pips. Toss the cucumber with the vinegar and half the lime juice. Taste and add more lime only if needed.',
        'The cucumber is lightly dressed and ready to serve cold.',['Board','Knife','Bowl']),
      task('Shape and cook the pork patties','pork-mince fresh-ginger spring-onions breadcrumbs soy-sauce vegetable-oil',
        'Mix the pork with the ginger, spring onions, breadcrumbs and soy sauce. Divide the mixture into two small patties per person and flatten each to about 1.5 cm thick. '+rawMince+' Fry in the oil over medium heat for about 5 minutes on each side, in batches if needed. '+probe('the thickest patty, inserting the probe from the side'),
        'The patties are golden and cooked through.',['Mixing bowl','Frying pan','Spatula','Food thermometer']),
      task('Cook the noodles and serve','egg-noodles',
        'Cook the noodles following the packet instructions while the patties fry. Drain well and divide among plates. Top with the patties and serve the cucumber on the side.',
        'The noodles are tender and the cucumber is still crisp.',['Saucepan','Colander'])
    ], {prep:{cucumber:'Wash and cut into thin half-moons.'}});

  add('Pork','creamy-sausage-leek-macaroni','Creamy sausage and leek macaroni',35,
    'Golden sausage pieces and sweet leeks in a cheddar pasta sauce.',
    'Softened leeks give the cheese sauce sweetness, and browned sausage seasons the whole pan.',
    [['pork-sausages',6],['pasta',300,'g','Dried macaroni'],['leeks',240],['butter',25],['plain-flour',25,'g'],
     ['milk',425],['cheddar',100],['dijon-mustard',1,'tsp'],['frozen-peas',180]],
    'leeks cheddar', [
      task('Cook and slice the sausages','pork-sausages',
        'Put the sausages in a non-stick frying pan over medium heat. Fry for 14–18 minutes, turning every few minutes. '+probe('the thickest sausage')+' Move to a clean board and cut into thick rounds.',
        'The sausages are browned and cooked through.',['Frying pan','Tongs','Food thermometer','Clean board','Knife']),
      task('Boil the macaroni and peas','pasta frozen-peas',
        'Cook the macaroni in a saucepan following the packet instructions while the sausages cook. Add the peas for the final 3 minutes, then drain.',
        'The pasta is tender with a little bite.',['Saucepan','Colander']),
      task('Make the leek and cheese sauce','leeks butter plain-flour milk cheddar dijon-mustard',
        'Melt the butter in a saucepan over medium heat and soften the leeks for 6 minutes, stirring often. Stir in the flour for 1 minute. Add the milk gradually, stirring until smooth after each splash. Simmer for 4 minutes, then take off the heat and stir in the cheddar and mustard. Fold in the pasta, peas and sausage rounds.',
        'The sauce coats the macaroni and the sausage is hot.',['Saucepan','Whisk','Wooden spoon'])
    ], {prep:{pasta:'Use dried macaroni if you have it, or use another small pasta such as penne.'}});

  add('Pork','pork-tenderloin-caper-tomato','Pork tenderloin in tomato and caper sauce',40,
    'Pan-seared pork medallions in tomato, caper and parsley sauce with buttery crushed potatoes.',
    'The capers provide a sharp, salty finish to the sweet tomato sauce.',
    [['pork-tenderloin',600],['baby-potatoes',680],['olive-oil',1],['garlic',3],['chopped-tomatoes',1,'tin'],
     ['capers',2],['dried-oregano',1],['fresh-parsley',15,'g'],['butter',20]],
    'baby-potatoes garlic capers fresh-parsley', [
      task('Boil the new potatoes','baby-potatoes',
        'Cover the prepared potatoes with water, bring to the boil and simmer for 12–15 minutes. Drain well when you can pierce them easily with a fork.',
        'The potatoes are tender without falling apart.',['Saucepan','Colander']),
      task('Sear the pork medallions','pork-tenderloin olive-oil',
        rawBoard+' Slice the pork crosswise into medallions about 2 cm thick. Heat the oil over medium-high heat and sear the medallions for 2 minutes on each side, then move them to a plate. '+cleanBoard,
        'The pork is browned outside and ready to finish in the sauce.',['Board','Knife','Frying pan','Tongs','Plate']),
      task('Simmer the pork and finish the potatoes','garlic chopped-tomatoes capers dried-oregano pork-tenderloin fresh-parsley baby-potatoes butter',
        'Reduce to medium heat and stir the garlic for 1 minute. Add the tomatoes, capers and oregano and simmer for 6 minutes. Return the pork and its juices, then simmer gently for 5–8 minutes. '+probe('the thickest medallion')+' Stir the parsley into the sauce. Crush the potatoes lightly with a fork and mix in the butter.',
        'The pork is cooked through and the sauce is thick enough to spoon over the potatoes.',['Frying pan','Wooden spoon','Food thermometer','Fork'])
    ]);

  add('Pork','pork-lime-tacos','Crispy lime pork tacos with red cabbage',30,
    'Quick tortillas with browned pork mince, lime cabbage and creamy yoghurt.',
    'Cooking the mince until the edges catch gives it a crisp bite against the cool slaw.',
    [['pork-mince',500],['tortillas',8],['red-cabbage',240,'g'],['lime',2],['greek-yoghurt',150],
     ['olive-oil',1],['garlic',3],['smoked-paprika',2],['ground-cumin',1],['tomato-puree',1]],
    'red-cabbage garlic', [
      task('Dress the cabbage','red-cabbage lime',
        'Remove the tough cabbage core and slice the leaves thinly. Squeeze the limes into a bowl and toss half the juice through the cabbage. Set the rest aside for the hot pork.',
        'The cabbage is evenly dressed and still crisp.',['Board','Knife','Bowl']),
      task('Brown the lime and spice pork','pork-mince olive-oil garlic smoked-paprika ground-cumin tomato-puree lime',
        'Heat the oil in a wide frying pan over medium-high heat. Add the mince and cook for 10–12 minutes, pressing clumps apart with a wooden spoon. Let the loose mince sit briefly between stirs so the edges brown. Lower the heat. Stir in the garlic, paprika, cumin and tomato purée for 2 minutes. '+probe('a mound of mince, keeping the probe off the pan')+' Stir in the reserved lime juice.',
        'The mince is cooked through with browned edges and no pools of liquid.',['Wide frying pan','Wooden spoon','Food thermometer']),
      task('Warm and fill the tacos','tortillas greek-yoghurt',
        'Warm the tortillas in a dry frying pan over medium heat in batches, following the packet directions. Fill with pork, lime cabbage and a spoonful of yoghurt.',
        'The tortillas are warm and flexible enough to fold.',['Frying pan','Spoon'])
    ], {prep:{'red-cabbage':'Remove the tough core and slice thinly.'}});

  add('Lamb','lamb-rogan-josh-rice','Lamb rogan josh-style curry with basmati rice',110,
    'Slow-simmered lamb in a warming tomato, garlic and ginger sauce with basmati rice.',
    'Paprika rounds out the spices and yoghurt softens the tang of the tomato.',
    [['diced-lamb',650],['onion',1],['garlic',4],['fresh-ginger',20],['olive-oil',1],
     ['sweet-paprika',2],['ground-cumin',1],['ground-coriander',2],['garam-masala',2],['chilli-powder',0.5],
     ['chopped-tomatoes',1,'tin'],['veg-stock',250],['greek-yoghurt',120],['rice',270]],
    'onion garlic fresh-ginger', [
      task('Brown the lamb and soften the onion','diced-lamb onion olive-oil',
        'Heat the oil over medium-high heat in a heavy saucepan. Brown the lamb in batches for 5 minutes per batch, transferring each batch to a plate. Lower the heat to medium and cook the onion for 7 minutes, stirring often.',
        'The lamb has some colour and the onions are soft.',['Heavy saucepan with lid','Tongs','Plate','Wooden spoon']),
      task('Build and simmer the curry','garlic fresh-ginger sweet-paprika ground-cumin ground-coriander garam-masala chilli-powder chopped-tomatoes veg-stock diced-lamb',
        'Stir the garlic, ginger and spices into the onions for 1 minute. Add the tomatoes, stock and browned lamb. Cover and simmer very gently for 65–75 minutes. Stir occasionally and cook longer if the lamb is still firm. '+probe('the largest piece of lamb'),
        'The lamb is cooked through and a fork goes into it easily.',['Heavy saucepan with lid','Wooden spoon','Food thermometer']),
      task('Cook the rice and finish with yoghurt','rice greek-yoghurt',
        'With about 15 minutes left on the lamb, cook the rice following the packet instructions. Take the finished curry off the heat. Stir a spoonful of the warm sauce into the yoghurt in a bowl, then stir the yoghurt into the curry. Serve with the cooked rice.',
        'The curry sauce is creamy and the rice is tender.',['Saucepan','Bowl','Spoon'])
    ], {tags:['Curry'],family:'Use half the chilli powder to keep it mild. Serve a spoonful of plain yoghurt at the table if you have extra.'});

  add('Lamb','turkish-style-lamb-flatbreads','Turkish-style lamb flatbreads with tomato salad',35,
    'Crisp flatbreads topped with spiced lamb mince and a fresh tomato, cucumber and parsley salad.',
    'Paprika and cumin flavour the mince, and lemony salad adds a fresh bite.',
    [['lamb-mince',450],['onion',1],['garlic',2],['olive-oil',1],['sweet-paprika',2],
     ['ground-cumin',1],['tomato-puree',2],['flatbreads',4],['tomatoes',3],['cucumber',0.5],
     ['fresh-parsley',15,'g'],['lemon',1]],
    'onion garlic tomatoes cucumber fresh-parsley', [
      task('Brown and season the lamb','lamb-mince onion garlic olive-oil sweet-paprika ground-cumin tomato-puree',
        'Heat the oven to 200°C fan. Heat the oil in a frying pan over medium heat and soften the onions for 5 minutes. Add the lamb and brown for 8–10 minutes, pressing clumps apart. If fat pools in the pan, take it off the heat and spoon the excess into a heatproof bowl. Stir in the garlic, paprika, cumin and tomato purée for 2 minutes. '+probe('a mound of mince, keeping the probe off the pan'),
        'The mince is cooked through and thick enough to spread.',['Oven','Frying pan','Wooden spoon','Heatproof bowl','Food thermometer']),
      task('Top and bake the flatbreads','flatbreads',
        'Lay the flatbreads in a single layer on baking trays. Spread the cooked lamb over them, leaving a narrow border. Bake for 6–8 minutes to crisp the edges.',
        'The toppings are hot and the flatbread edges are crisp.',['Oven','Baking trays','Spoon']),
      task('Make the salad and serve','tomatoes cucumber fresh-parsley lemon',
        'Mix the diced tomatoes, cucumber and parsley. Squeeze the lemon into a bowl and remove any pips. Stir 1 tsp of lemon juice into the salad. Taste and add more half a teaspoon at a time if needed. Serve the salad alongside the baked flatbreads.',
        'The salad is lightly dressed and the flatbreads are ready to slice.',['Bowl','Spoon'])
    ], {oven:true});

  add('Lamb','rosemary-lamb-steaks-mash','Rosemary lamb steaks with mash and broccoli',35,
    'Pan-cooked lamb leg steaks with buttery mash, broccoli and a balsamic pan sauce.',
    'Rosemary perfumes the lamb, while a small amount of balsamic gives the sauce a tang.',
    [['lamb-leg-steak',550],['dried-rosemary',1],['olive-oil',1],['garlic',2],['beef-stock',160],
     ['balsamic-vinegar',1],['potatoes',700],['butter',25],['milk',75],['broccoli',300,'g']],
    'potatoes broccoli garlic', [
      task('Cook the potatoes and broccoli','potatoes broccoli butter milk',
        'Cover the potatoes with water and simmer for 12–15 minutes until tender. Put the broccoli in a separate pan of boiling water for 4 minutes and drain. Drain the potatoes and mash with the butter and milk.',
        'The mash is soft and the broccoli still has a little bite.',['Two saucepans','Colander','Masher']),
      task('Cook the lamb steaks','lamb-leg-steak dried-rosemary olive-oil',
        'Rub the rosemary over the chilled steaks and wash your hands. Heat the oil over medium-high heat. Cook for about 4 minutes on each side to start. Reduce the heat and carry on cooking if necessary. '+probe('the thickest steak')+' Transfer the cooked steaks to a clean, warm plate. Rest for 5 minutes. Start the resting timer, then move on to make the pan sauce.',
        'The steaks are browned and the centre has reached temperature.',['Frying pan','Tongs','Food thermometer','Clean plate']),
      task('Reduce the balsamic pan sauce','garlic beef-stock balsamic-vinegar',
        'Lower the heat to medium. Stir the garlic in the pan for 30 seconds, then pour in the stock and balsamic. Scrape any browned bits off the base and simmer for 4–6 minutes. Once the lamb’s resting timer has ended, spoon the sauce over it and serve with mash and broccoli.',
        'The sauce coats a spoon lightly.',['Frying pan','Wooden spoon'])
    ], {prep:{'lamb-leg-steak':'Use whole boneless leg steaks. Keep chilled until you are ready to cook.'}});

  add('Lamb','lamb-pea-mint-hand-pies','Lamb, pea and mint hand pies',65,
    'Individual puff pastry pies with savoury lamb mince, peas and a little fresh mint.',
    'Mint freshens the thick lamb filling, while the pastry bakes crisp around the edges.',
    [['lamb-mince',450],['onion',1],['frozen-peas',140],['fresh-mint',10,'g'],['plain-flour',15,'g'],
     ['beef-stock',150],['puff-pastry',320],['eggs',1],['salad-leaves',120]],
    'onion fresh-mint salad-leaves', [
      task('Make and cool the pie filling','lamb-mince onion frozen-peas fresh-mint plain-flour beef-stock',
        'Brown the lamb in a frying pan over medium-high heat for 8 minutes, pressing clumps apart. Lower to medium and stir in the onion for 6 minutes. Add the flour, stir for 1 minute, then gradually add the stock. Simmer uncovered for 6 minutes. Stir in the peas for 3 minutes. '+probe('a mound of mince, keeping the probe off the pan')+' Stir in the mint and spread the filling on a clean shallow plate to cool while the oven heats.',
        'The filling is cooked through and thick, without loose gravy.',['Frying pan','Wooden spoon','Food thermometer','Shallow plate']),
      task('Fill and seal the pies','puff-pastry eggs',
        'Heat the oven to 200°C fan. Unroll the pastry onto a lined tray and cut it into one rectangle per person. Divide the filling between them, leaving an edge. Brush the edges with beaten egg, fold each rectangle over the filling and press the edges with a fork. Brush the tops and cut a small slit in each. Discard any leftover egg wash and wash the brush.',
        'The edges are sealed and each pie has a vent.',['Oven','Baking tray','Knife','Bowl','Fork','Pastry brush']),
      task('Bake and serve','salad-leaves',
        'Bake the pies for 20–25 minutes until puffed and deep golden. Check the filling is steaming hot in the middle. Let the pies stand for 3 minutes and serve with the salad leaves.',
        'The pastry is crisp and the filling is hot in the centre.',['Oven','Oven gloves','Plates'])
    ], {oven:true,prep:{'puff-pastry':'Keep the ready-rolled pastry chilled until you are ready to fill it.'}});

  add('Lamb','lamb-orzo-lemon-pot','Lamb and tomato orzo with lemon and feta',35,
    'A one-pan lamb and tomato supper with tender orzo, spinach and crumbled feta.',
    'Tomato and oregano season the orzo as it cooks, and the lemon cuts through the richness of the lamb.',
    [['lamb-mince',450],['onion',1],['garlic',3],['tomato-puree',1],['dried-oregano',2],
     ['chopped-tomatoes',1,'tin'],['veg-stock',600],['orzo',260],['baby-spinach',100],['lemon',1],['feta',100]],
    'onion garlic baby-spinach feta', [
      task('Brown the lamb and soften the onion','lamb-mince onion garlic tomato-puree dried-oregano',
        'Heat a deep frying pan over medium-high heat. Brown the lamb for 8 minutes and break up clumps with the back of a wooden spoon. Take the pan off the heat and spoon away excess fat if it is pooling. Return to medium heat, stir in the onion for 5 minutes, then add the garlic, tomato purée and oregano for 1 minute.',
        'The lamb has browned and the onion is soft.',['Deep frying pan','Wooden spoon','Heatproof bowl']),
      task('Simmer the orzo with the lamb','chopped-tomatoes veg-stock orzo lamb-mince',
        'Stir in the tomatoes, stock and orzo. Bring to a gentle simmer and cook uncovered for 10–12 minutes, stirring along the bottom regularly. If the pan looks dry before the orzo is tender, stir in hot water a tablespoon at a time. '+probe('the centre of the pan, keeping the probe off the base'),
        'The orzo is tender and creamy, and the sauce is fully hot.',['Deep frying pan','Wooden spoon','Food thermometer']),
      task('Fold in the greens and finish','baby-spinach lemon feta',
        'Stir in the spinach and cook for 2 minutes until wilted. Squeeze the lemon into a bowl. Stir 1 tsp of lemon juice into the orzo. Taste and add more half a teaspoon at a time if needed. Sprinkle the feta over the bowls.',
        'The spinach has wilted and the lemon balances the rich sauce.',['Bowl','Spoon'])
    ]);

  add('Turkey','turkey-apple-burgers-slaw','Turkey and apple burgers with crunchy slaw',35,
    'Juicy turkey patties with grated apple, sage and a crisp cabbage slaw.',
    'Apple adds moisture to the turkey and sage gives the burgers a savoury flavour.',
    [['turkey-mince',500],['apples',1],['dried-sage',1],['breadcrumbs',45],['olive-oil',1],
     ['burger-buns',4],['cabbage',220],['carrots',120,'g'],['greek-yoghurt',100],['cider-vinegar',1]],
    'apples cabbage carrots', [
      task('Mix the cabbage slaw','cabbage carrots greek-yoghurt cider-vinegar',
        'Toss the finely sliced cabbage and grated carrot with the yoghurt and cider vinegar. Set the bowl in the fridge while you cook.',
        'The vegetables are lightly coated and stay crisp.',['Bowl','Grater','Spoon']),
      task('Shape and cook the turkey burgers','turkey-mince apples dried-sage breadcrumbs olive-oil',
        'Mix the grated apple with turkey mince, sage and breadcrumbs. Shape one patty per person, about 2 cm thick. '+rawMince+' Heat the oil over medium heat. Fry the patties for about 6 minutes per side. '+probe('the thickest burger, inserting the probe from the side'),
        'The patties are golden and cooked through.',['Bowl','Frying pan','Spatula','Food thermometer']),
      task('Toast and fill the buns','burger-buns',
        'Split the buns and toast cut-side down in a clean dry frying pan over medium heat for about 1 minute. Put a burger in each bun and pile the slaw on top or serve it alongside.',
        'The buns are warm and the slaw is still cold.',['Clean frying pan','Board','Bread knife'])
    ], {prep:{apples:'Core and coarsely grate the apple.', carrots:'Peel and coarsely grate the carrot.'}});

  add('Turkey','turkey-black-bean-stuffed-peppers','Turkey and black bean stuffed peppers',55,
    'Roasted peppers filled with turkey mince, black beans and sweetcorn, finished with cheddar.',
    'Smoked paprika and tomato season the turkey, and the pepper halves sweeten in the oven.',
    [['turkey-mince',500],['peppers',4],['onion',1],['garlic',2],['olive-oil',1],['smoked-paprika',2],
     ['ground-cumin',1],['chopped-tomatoes',1,'tin'],['black-beans',1,'tins'],['sweetcorn',1,'tin'],['cheddar',100]],
    'peppers onion garlic black-beans sweetcorn cheddar', [
      task('Start roasting the pepper halves','peppers olive-oil',
        'Heat the oven to 200°C fan. Halve the peppers from stalk to tip and scoop out the seeds. Rub the cut sides with half the oil and place cut-side up on a tray. Roast for 15 minutes.',
        'The pepper halves have begun to soften and still hold their shape.',['Oven','Baking tray','Board','Knife']),
      task('Cook the turkey and black bean filling','turkey-mince onion garlic olive-oil smoked-paprika ground-cumin chopped-tomatoes black-beans sweetcorn',
        'Heat the remaining oil over medium heat. Cook the onion for 6 minutes, then add the turkey. Cook for 8 minutes, breaking clumps apart with a spoon. Add the garlic and spices for 1 minute. Stir in the tomatoes, drained beans and drained sweetcorn. Simmer uncovered for 10–12 minutes, stirring regularly. '+probe('a mound of mince, keeping the probe off the pan'),
        'The turkey is cooked through and the filling can be spooned in without running out.',['Deep frying pan','Wooden spoon','Sieve','Food thermometer']),
      task('Fill the peppers and melt the cheese','peppers cheddar',
        'Use oven gloves to take out the tray. Spoon the hot filling into the peppers. Scatter over the cheddar and return to the oven for 8–10 minutes.',
        'The peppers are tender and the cheese is melted and bubbling.',['Oven gloves','Baking tray','Oven','Spoon'])
    ], {oven:true,prep:{peppers:'Halve the peppers lengthways and remove the seeds.',sweetcorn:'Drain the tinned sweetcorn in a sieve.'}});

  add('Turkey','creamy-turkey-leek-pea-pasta','Creamy turkey, leek and pea pasta',30,
    'Dried pasta tossed with turkey mince, sweet leeks, peas and a light mustard cream sauce.',
    'Mustard perks up the creaminess, and the leeks soften into the sauce.',
    [['turkey-mince',500],['pasta',300],['leeks',220],['frozen-peas',180],['olive-oil',1],
     ['garlic',2],['chicken-stock',150],['creme-fraiche',150],['dijon-mustard',1,'tsp'],['black-pepper',0.25]],
    'leeks garlic', [
      task('Start the pasta and peas','pasta frozen-peas',
        'Cook the pasta in a saucepan following the packet instructions. Add the peas for the final 3 minutes and save a mug of cooking water before draining.',
        'The peas are hot and the pasta still has a little bite.',['Saucepan','Mug','Colander']),
      task('Cook the turkey and leeks','turkey-mince leeks olive-oil garlic chicken-stock',
        'Meanwhile, heat the oil in a deep frying pan over medium heat. Soften the leeks for 5 minutes, stirring often. Add the turkey and cook for 8–10 minutes, breaking up clumps. Add the garlic for 1 minute, then pour in the stock and simmer for 4 minutes. '+probe('a mound of mince, keeping the probe off the pan'),
        'The turkey is cooked through and the stock has reduced slightly.',['Deep frying pan','Wooden spoon','Food thermometer']),
      task('Finish the creamy sauce','creme-fraiche dijon-mustard black-pepper pasta frozen-peas',
        'Turn the heat to low and stir the crème fraîche, mustard and pepper into the turkey. Fold in the cooked pasta and peas. If the sauce is too thick to coat the pasta, add a spoonful of the reserved cooking water and stir.',
        'The sauce coats the pasta and the dish is hot throughout.',['Deep frying pan','Wooden spoon'])
    ]);

  add('Turkey','turkey-sage-meatballs-tomato-orzo','Turkey and sage meatballs with tomato orzo',45,
    'Turkey meatballs simmered in tomato sauce and served over soft courgette and orzo.',
    'Sage gives the turkey a warm, savoury flavour, and lemon brightens the orzo.',
    [['turkey-mince',500],['dried-sage',1],['breadcrumbs',45],['eggs',1],['olive-oil',1],
     ['onion',1],['garlic',3],['passata',500],['veg-stock',120],['orzo',260],['courgette',1],['lemon',1]],
    'onion garlic courgette', [
      task('Shape and brown the meatballs','turkey-mince dried-sage breadcrumbs eggs olive-oil',
        'Mix the turkey, sage, breadcrumbs and beaten egg just until combined. Use damp hands to form four balls per person. '+rawMince+' Heat the oil over medium-high heat and brown the meatballs in batches for 5 minutes, turning them. Lift onto a plate.',
        'The meatballs hold together and have browned on the outside.',['Bowl','Frying pan','Tongs','Plate']),
      task('Simmer the meatballs in tomato sauce','onion garlic passata veg-stock turkey-mince',
        'Lower the heat to medium. Soften the onion in the same pan for 6 minutes and stir in the garlic for 1 minute. Add the passata and stock. Return the meatballs and simmer gently for 15–18 minutes, turning them halfway. '+probe('the largest meatball'),
        'The meatballs are cooked through and the sauce clings to them.',['Deep frying pan','Wooden spoon','Food thermometer']),
      task('Cook the orzo and courgette','orzo courgette lemon',
        'While the meatballs simmer, cook the orzo in a saucepan following the packet instructions. Add the finely diced courgette for the final 4 minutes. Drain, then stir in 1 tsp of squeezed lemon juice. Taste and add more half a teaspoon at a time if needed. Serve with the meatballs and tomato sauce.',
        'The courgette is tender and the orzo is ready to serve.',['Saucepan','Colander','Spoon','Small bowl'])
    ], {prep:{courgette:'Wash and finely dice the courgette into 1 cm pieces.'}});

  add('Chicken','chicken-pesto-tomato-melts','Pesto, tomato and mozzarella chicken melts',45,
    'Oven-baked chicken breasts finished with basil pesto, tomatoes and bubbling mozzarella.',
    'Add the pesto near the end so the basil stays fragrant beneath the melted cheese.',
    [['chicken-breast',600],['baby-potatoes',650],['olive-oil',1],['pesto',60],['cherry-tomatoes',200],['mozzarella',125]],
    'baby-potatoes cherry-tomatoes mozzarella', [
      task('Start roasting the potatoes','baby-potatoes olive-oil','Heat the oven to 200°C fan. Toss the halved potatoes with the oil and roast on a tray for 35–40 minutes, turning halfway. Start preparing the chicken while they roast.','The cut sides are golden and the centres are tender.',['Oven','Baking tray']),
      task('Bake the chicken breasts','chicken-breast','Put the chilled chicken breasts on a separate lined tray. Wash your hands after handling them. Bake for 18 minutes, then move straight to the topping step.','The chicken is in a single layer and will finish cooking under the topping.',['Oven','Baking tray']),
      task('Add the pesto and melt the topping','chicken-breast pesto cherry-tomatoes mozzarella','Spread the pesto over the chicken with a clean spoon. Add halved tomatoes and sliced mozzarella. Return to the oven for 7–10 minutes. '+probe('the thickest chicken breast')+' Serve with the potatoes.','The mozzarella bubbles and the chicken is cooked through.',['Oven gloves','Spoon','Oven','Food thermometer'])
    ], {appliances:['oven'],prep:{mozzarella:'Drain and slice the mozzarella.', 'cherry-tomatoes':'Wash and halve the tomatoes.'}});

  add('Chicken','mild-butter-chicken-rice','Mild butter chicken with basmati rice',45,
    'Tender chicken in a smooth, gently spiced tomato and butter sauce.',
    'Garam masala and ginger season the sauce, and the last bit of butter makes it glossy.',
    [['chicken-thighs',600],['onion',1],['garlic',3],['fresh-ginger',20],['garam-masala',2],['ground-cumin',1],['sweet-paprika',1],['passata',450],['butter',30],['double-cream',100],['rice',260]],
    'onion garlic fresh-ginger', [
      task('Soften the aromatics','onion garlic fresh-ginger butter garam-masala ground-cumin sweet-paprika','Melt half the butter over medium heat. Cook the onion for 7 minutes, stirring often. Add garlic, ginger and the spices and stir for 1 minute.','The onion is soft and the spices smell fragrant.',['Deep frying pan','Spoon']),
      task('Simmer the chicken in tomato','chicken-thighs passata',rawBoard+' Cut the thighs into 3 cm pieces and add them to the pan with the passata. '+cleanBoard+' Simmer gently for 18–22 minutes, stirring regularly. '+probe('the largest chicken piece'),'The chicken is cooked through and the sauce is thick.',['Board','Knife','Deep frying pan','Food thermometer']),
      task('Cook the rice and finish the sauce','rice double-cream butter','Cook the rice following the packet instructions while the chicken simmers. Once the chicken is cooked, turn the heat to low. Stir in the cream and remaining butter and heat gently for 2 minutes. Serve over the rice.','The sauce is smooth and hot, and the rice is tender.',['Saucepan','Spoon'])
    ], {tags:['Curry']});

  add('Chicken','paprika-chicken-cauliflower-tray','Paprika chicken and cauliflower traybake',50,
    'Roasted chicken thighs, cauliflower and red onion with a quick lemon yoghurt.',
    'The paprika coats both the chicken and the vegetables, and yoghurt cools the smoky flavour.',
    [['chicken-thighs',650],['cauliflower',1],['red-onion',2],['olive-oil',2],['smoked-paprika',2],['garlic',2],['greek-yoghurt',150],['lemon',1],['pitta-breads',4]],
    'cauliflower red-onion garlic', [
      task('Start the vegetable tray','cauliflower red-onion olive-oil smoked-paprika','Heat the oven to 200°C fan. Toss the prepared cauliflower florets and onion wedges on a tray with half the oil and half the paprika. Roast for 12 minutes before adding the chicken.','The vegetables are spread out in a single layer.',['Oven','Baking tray','Board','Knife']),
      task('Roast the chicken and vegetables','chicken-thighs olive-oil smoked-paprika garlic','Toss the thighs with the remaining oil, paprika and garlic. Use tongs to set the thighs in gaps on the vegetable tray. Wash any utensils that touched the raw chicken. Roast everything for 25–30 minutes. '+probe('the thickest thigh'),'The cauliflower is tender, and the chicken and vegetables are cooked through.',['Oven','Tongs','Food thermometer']),
      task('Prepare the yoghurt and warm the pittas','greek-yoghurt lemon pitta-breads','Squeeze the lemon into a cup and remove the pips. Mix 1 tsp of juice into the yoghurt. Taste, then add more half a teaspoon at a time if you want. Warm the pittas as directed on the pack and serve alongside.','The yoghurt tastes lightly of lemon and the pittas are soft.',['Bowl','Spoon','Oven'])
    ], {appliances:['oven'],prep:{cauliflower:'Cut into bite-sized florets.','red-onion':'Peel and cut into thick wedges.'}});

  add('Chicken','chicken-mustard-leek-skillet','Creamy mustard chicken and leeks with mash',40,
    'Pan-cooked chicken in a wholegrain mustard and leek sauce with buttery mash.',
    'Wholegrain mustard gives the creamy pan sauce a gentle bite.',
    [['chicken-breast',600],['leeks',260],['olive-oil',1],['chicken-stock',200],['mustard',1],['creme-fraiche',125],['potatoes',700],['milk',75],['butter',25]],
    'leeks potatoes', [
      task('Start the mash','potatoes milk butter','Cover the prepared potatoes with water. Bring to the boil and cook for 12–15 minutes until tender. Drain and mash with the butter and milk. Start the chicken while the potatoes cook.','The mash is smooth enough to spoon onto plates.',['Saucepan','Colander','Masher']),
      task('Sear the chicken and soften the leeks','chicken-breast olive-oil leeks',rawBoard+' Slice the breasts crosswise into pieces about 2 cm thick. Sear in the oil over medium-high heat for 5 minutes, turning. '+cleanBoard+' Add the leeks and stir for 5 minutes over medium heat.','The chicken is browned and the leeks are softened.',['Board','Knife','Frying pan','Tongs']),
      task('Make the mustard sauce','chicken-stock mustard creme-fraiche chicken-breast','Add the stock and mustard and simmer for 6–8 minutes. '+probe('the thickest chicken piece')+' Lower the heat and stir in the crème fraîche until hot. Serve over the mash.','The chicken is cooked through and the sauce coats a spoon.',['Frying pan','Wooden spoon','Food thermometer'])
    ]);

  add('Chicken','chicken-chorizo-gnocchi-bake','Chicken and chorizo gnocchi bake',45,
    'Soft gnocchi, chicken and smoky chorizo baked under a melted mozzarella topping.',
    'The chorizo seasons the tomato sauce as it fries, so the gnocchi absorb a smoky flavour.',
    [['chicken-breast',500],['chorizo',100],['gnocchi',500],['passata',500],['garlic',2],['cheddar',60],['mozzarella',100],['baby-spinach',100]],
    'garlic cheddar mozzarella baby-spinach', [
      task('Brown the chicken and chorizo','chicken-breast chorizo garlic','Heat the oven to 200°C fan. Dice the chorizo on a clean board and put it in a deep frying pan over medium heat for 3 minutes. '+rawBoard+' Cut the chicken into 2 cm pieces and add to the pan. '+cleanBoard+' Cook for 5 minutes, turning, then stir in the garlic.','The chorizo has released its oil and the chicken is browned on the surface.',['Oven','Boards','Knife','Frying pan']),
      task('Simmer the chicken and gnocchi','chicken-breast passata gnocchi baby-spinach','Add the passata and gnocchi. Bring to a gentle simmer and cook for 10 minutes, stirring gently. '+probe('the largest chicken piece')+' Stir through the spinach until it wilts.','The chicken is cooked through and the gnocchi are tender.',['Frying pan','Spoon','Food thermometer']),
      task('Bake the cheese topping','cheddar mozzarella','Transfer to a baking dish and scatter the cheeses over the top. Bake for 10–12 minutes until bubbling. Rest for 3 minutes before serving.','The cheese has melted into golden patches.',['Baking dish','Oven','Oven gloves'])
    ], {oven:true,prep:{mozzarella:'Drain and tear into pieces.',chorizo:'Dice the chorizo before handling the raw chicken.'}});

  add('Chicken','ginger-chicken-rice-congee','Ginger chicken and spring onion rice porridge',65,
    'A comforting congee-style rice porridge with shredded chicken, ginger and spring onions.',
    'A long simmer softens the rice into the stock. Fresh spring onion and sesame lift each bowl.',
    [['chicken-thighs',550],['long-grain-rice',180],['chicken-stock',1200],['water',300],['fresh-ginger',25],['spring-onions',4],['soy-sauce',1],['sesame-oil',1,'tsp']],
    'fresh-ginger spring-onions', [
      task('Simmer the rice in stock','long-grain-rice chicken-stock water fresh-ginger','Rinse the rice in a sieve. Put it into a large pan with the stock, measured water and ginger. Bring to the boil, then simmer gently for 30 minutes, stirring along the bottom every few minutes.','The rice is swelling and the broth has started to thicken.',['Sieve','Large saucepan','Wooden spoon']),
      task('Poach and shred the chicken','chicken-thighs','Add the whole boneless thighs straight from the fridge. Return to a gentle simmer and cook for 18–22 minutes. '+probe('the thickest thigh')+' Lift the cooked thighs into a clean bowl and pull apart with two forks.','The rice grains have softened and the chicken is fully cooked and shredded.',['Saucepan','Tongs','Food thermometer','Two forks','Clean bowl']),
      task('Season and serve','spring-onions soy-sauce sesame-oil','Stir the shredded chicken back into the porridge. Add the soy sauce and sesame oil and stir over low heat for 2 minutes. Ladle into bowls and scatter over the spring onions.','The porridge is hot throughout and pourable from a ladle.',['Wooden spoon','Ladle'])
    ]);

  add('Chicken','salt-pepper-chicken-wedges','Salt and pepper chicken with oven wedges',50,
    'Crispy chicken bites tossed with pepper, spring onions and garlic, served with oven wedges.',
    'Hot peppers and toasted garlic season the crisp coating after frying.',
    [['chicken-breast',600],['potatoes',700],['peppers',2],['spring-onions',4],['garlic',3],['cornflour',35,'g'],['vegetable-oil',3],['ground-black-pepper',0.5],['salt',0.25],['chilli-flakes',0.25]],
    'potatoes peppers spring-onions garlic', [
      task('Bake the potato wedges','potatoes vegetable-oil','Heat the oven to 200°C fan. Toss the wedges with one third of the oil and bake for 35–40 minutes, turning halfway. Begin the chicken while they roast.','The wedges are golden outside and tender inside.',['Oven','Baking tray']),
      task('Fry the chicken bites','chicken-breast cornflour vegetable-oil',rawBoard+' Cut the breasts into 2 cm pieces, coat in cornflour and discard unused flour. '+cleanBoard+' Fry in the remaining oil over medium-high heat in batches for 7–9 minutes per batch, turning often. '+probe('the largest bite')+' Set on a clean plate.','The chicken coating is golden and each batch is cooked through.',['Board','Knife','Bowl','Frying pan','Tongs','Food thermometer']),
      task('Toss the chicken with the peppers','peppers spring-onions garlic ground-black-pepper salt chilli-flakes','Stir-fry the chopped peppers in the same pan for 3 minutes. Add the spring onions, garlic, black pepper, salt and chilli flakes for 1 minute. Toss the cooked chicken through for 1 minute and serve with the wedges.','The peppers are still crisp and the chicken is coated in the seasonings.',['Frying pan','Spatula'])
    ], {oven:true,prep:{potatoes:'Scrub and cut into 2 cm thick wedges.'}});

  add('Chicken','orange-soy-chicken-noodles','Orange and soy chicken noodles',30,
    'Chicken strips in a glossy orange sauce with broccoli and egg noodles.',
    'Orange juice sweetens the light soy sauce, and cornflour helps it cling to the noodles.',
    [['chicken-breast',550],['noodles',260],['broccoli',300,'g'],['orange',180],['soy-sauce',2],['cornflour',2],['fresh-ginger',15],['vegetable-oil',1],['spring-onions',3]],
    'broccoli fresh-ginger spring-onions', [
      task('Mix the sauce and start the noodles','orange soy-sauce cornflour fresh-ginger noodles','Whisk the cold orange juice, soy sauce and cornflour in a jug until smooth, then stir in the ginger. Cook the noodles according to the packet, drain and set aside.','The sauce has no cornflour lumps and the noodles are tender.',['Jug','Whisk','Saucepan','Colander']),
      task('Stir-fry the chicken and broccoli','chicken-breast vegetable-oil broccoli',rawBoard+' Cut the chicken into thin strips. '+cleanBoard+' Heat the oil over medium-high heat and fry the strips for 6–8 minutes. Add the broccoli and cook for another 3 minutes, tossing often.','The chicken is browned and the broccoli turns bright green.',['Board','Knife','Wok','Tongs']),
      task('Thicken the orange sauce','chicken-breast spring-onions','Stir the sauce again, pour it into the wok and let it bubble for 2 minutes. '+probe('the thickest strip')+' Toss in the cooked noodles until hot and scatter over the spring onions.','The sauce coats the noodles and the chicken is cooked through.',['Wok','Tongs','Food thermometer'])
    ]);

  add('Chicken','chicken-spinach-savoury-pancakes','Chicken and spinach savoury pancakes',45,
    'Thin savoury pancakes folded around chicken, spinach and a quick mustard cream filling.',
    'A little Dijon balances the creaminess, while the thin pancakes keep the meal light.',
    [['chicken-breast',450],['plain-flour',120,'g'],['eggs',2],['milk',300],['vegetable-oil',2],['baby-spinach',120],['creme-fraiche',140],['dijon-mustard',1,'tsp'],['garlic',2]],
    'garlic baby-spinach', [
      task('Whisk and cook the pancakes','plain-flour eggs milk vegetable-oil','Whisk the eggs into the flour. Gradually whisk in the milk until smooth. Use half the oil to lightly grease a non-stick pan between batches. Cook thin pancakes over medium heat for about 1 minute on each side, aiming for two per person.','The pancakes are lightly golden and bend without cracking.',['Bowl','Whisk','Frying pan','Ladle']),
      task('Cook the chicken filling','chicken-breast vegetable-oil garlic baby-spinach',rawBoard+' Cut the chicken into 2 cm pieces. '+cleanBoard+' Fry in the remaining oil for 7–9 minutes over medium-high heat. Add garlic and spinach for 2 minutes. '+probe('the largest piece of chicken'),'The chicken is cooked through and the spinach has wilted.',['Board','Knife','Frying pan','Food thermometer']),
      task('Finish the filling and fold','creme-fraiche dijon-mustard','Lower the heat and stir the crème fraîche and mustard through the filling. Cook gently for 2 minutes. Divide the hot filling among the pancakes and fold each one over.','The filling is hot and thick enough to stay inside the pancakes.',['Frying pan','Spoon'])
    ]);

  add('Chicken','chicken-black-bean-burrito-bowls','Chicken and black bean burrito bowls',40,
    'Smoky chicken, black beans and sweetcorn over rice with cucumber and lime yoghurt.',
    'Smoked paprika and cumin flavour the hot chicken, and the cold toppings balance the bowl.',
    [['chicken-breast',550],['rice',260],['black-beans',1,'tins'],['sweetcorn',1,'tin'],['olive-oil',1],['smoked-paprika',2],['ground-cumin',1],['cucumber',0.5],['greek-yoghurt',120],['lime',1]],
    'black-beans sweetcorn cucumber', [
      task('Start the rice','rice','Cook the rice following the packet directions. Prepare the chicken and cold toppings while the rice cooks.','The grains are tender and the excess water has been drained if the pack calls for it.',['Saucepan','Colander']),
      task('Cook the smoky chicken, beans and corn','chicken-breast black-beans sweetcorn olive-oil smoked-paprika ground-cumin',rawBoard+' Dice the chicken into 2 cm pieces. '+cleanBoard+' Heat the oil over medium-high heat. Fry the chicken for 7–9 minutes, turning regularly. Stir through paprika, cumin, drained beans and drained sweetcorn and cook for 3 minutes. '+probe('the largest piece of chicken'),'The chicken is cooked through and the corn and beans are steaming hot.',['Board','Knife','Frying pan','Food thermometer']),
      task('Add the cold toppings','cucumber greek-yoghurt lime','Squeeze the lime into a bowl. Stir 1 tsp of juice into the yoghurt and taste before adding more half a teaspoon at a time. Divide the rice and hot filling among bowls and top with diced cucumber and yoghurt.','The bowls have a balance of hot filling, cold cucumber and creamy yoghurt.',['Bowl','Spoon'])
    ], {prep:{sweetcorn:'Drain the tinned sweetcorn.'}});

  add('Chicken','chicken-sweetcorn-fritters','Chicken, sweetcorn and spring onion fritters',30,
    'Little golden fritters made with ready-to-eat chicken, sweetcorn and spring onion.',
    'Sweetcorn gives crisp edges and little bursts of sweetness in each fritter.',
    [['cooked-chicken',350],['sweetcorn',1,'tin'],['spring-onions',4],['plain-flour',100,'g'],['eggs',2],['milk',90],['vegetable-oil',2],['greek-yoghurt',100],['salad-leaves',120]],
    'sweetcorn spring-onions salad-leaves', [
      task('Make the fritter batter','cooked-chicken sweetcorn spring-onions plain-flour eggs milk','Dice the ready-to-eat chicken on a clean board. Whisk the eggs and milk into the flour. Fold in the chicken, drained sweetcorn and sliced spring onions.','The batter is thick enough to drop from a spoon.',['Board','Knife','Bowl','Whisk']),
      task('Fry the fritters in batches','vegetable-oil','Heat some of the oil in a non-stick pan over medium heat. Drop spoonfuls of batter into the pan and flatten to about 1 cm thick. Fry for 3–4 minutes on each side, using the remaining oil as needed. '+probe('the thickest fritter')+' Keep cooked fritters on a clean plate.','Both sides are golden, and the middle is set and hot.',['Frying pan','Spatula','Food thermometer','Clean plate']),
      task('Serve with yoghurt and salad','greek-yoghurt salad-leaves','Divide the hot fritters among plates and serve with plain yoghurt for dipping and the salad leaves.','The fritters are hot and the yoghurt and salad are ready.',['Plates','Spoon'])
    ], {prep:{sweetcorn:'Drain the tinned sweetcorn in a sieve.','cooked-chicken':'Use chilled, ready-to-eat cooked chicken and check the pack is suitable for reheating.'}});

  add('Chicken','chicken-root-veg-dumpling-stew','Chicken and root veg stew with thyme dumplings',65,
    'A chicken, carrot and parsnip stew with soft spooned dumplings.',
    'The dumplings steam on the thyme-scented stock and are good for soaking it up.',
    [['chicken-thighs',600],['onion',1],['carrots',260,'g'],['parsnips',230],['chicken-stock',700],['olive-oil',1],['self-raising-flour',150],['butter',55],['milk',75],['dried-thyme',1]],
    'onion carrots parsnips', [
      task('Soften the vegetables','onion carrots parsnips olive-oil','Heat the oil in a large saucepan over medium heat. Add the diced onion and sliced roots. Stir often for 8 minutes. When the onion has softened, stir in a small pinch of ground black pepper.','The onion is soft and the roots have started to colour.',['Large saucepan with lid','Wooden spoon']),
      {...task('Start the chicken stew simmer — 20 minutes','chicken-thighs chicken-stock',rawBoard+' Cut the thighs into 3 cm pieces and add to the saucepan with the stock. '+cleanBoard+' Bring to a gentle simmer and start a 20-minute timer. Move to the next step NOW to prepare the dumplings while the stew simmers. Do not put the dumplings in yet. During this first simmer, gently stir across the bottom of the pan once about a third of the way through and once more about two-thirds of the way through, to make sure nothing is sticking. Otherwise leave it to simmer quietly. When the 20 minutes are up, '+probe('the largest chicken piece')+' The roots should be almost tender; if not, simmer longer before adding dumplings.','The initial 20-minute simmer has finished, the chicken is safely cooked and the roots are nearly tender.',['Board','Knife','Saucepan','Food thermometer']),
        whileCooking:'Start the 20-minute simmer timer, then move straight on to make the dumplings. Wait for the simmer to finish and check the chicken before adding them.'},
      task('Prepare the dumplings while the chicken simmers','self-raising-flour butter milk dried-thyme','During the chicken stew\'s first 20-minute simmer, rub the cold butter into the flour and thyme in a mixing bowl until crumbly. Stir in the milk just until a soft dough forms. Keep the dough in the bowl. WAIT until the initial 20-minute simmer has finished and the chicken is safely cooked before you add any dumplings.','The dumpling mixture is soft and ready, but has not yet been added to the stew.',['Mixing bowl','Spoon']),
      task('Add and steam the dumplings — 15–18 minutes','self-raising-flour','When the first chicken-simmer timer finishes, check that the chicken is safely cooked and the roots are nearly tender. Taste the broth with a clean teaspoon. If it tastes flat, stir in a small pinch of salt, then taste again with a fresh spoon. Use two spoons to drop two spoonfuls of dough per person onto the surface of the gently simmering stew. Put on the lid and start a NEW timer for 15–18 minutes. This is extra cooking time, not part of the first chicken simmer. Keep the lid on and simmer gently without stirring, so the dumplings can steam and stay intact. Split a dumpling to check it is fluffy and has no wet dough inside. Recheck that the chicken is cooked through before serving.','The dumplings are cooked through and the stew stays hot.',['Two spoons','Clean tasting spoon','Saucepan lid'])
    ], {prep:{parsnips:'Peel and cut into 1 cm half-moons.',butter:'Keep the butter cold until making the dumplings.'}});

  add('Chicken','chicken-spinach-white-lasagne','Chicken and spinach white lasagne',70,
    'Lasagne sheets layered with shredded chicken, wilted spinach and a creamy cheese sauce.',
    'A little nutmeg lifts the white sauce and the top turns crisp and golden.',
    [['cooked-chicken',450],['baby-spinach',180],['lasagne-sheets',240],['milk',750],['butter',55],['plain-flour',55,'g'],['cheddar',150],['nutmeg',0.25]],
    'baby-spinach cheddar', [
      task('Make the white sauce','milk butter plain-flour cheddar nutmeg','Heat the oven to 180°C fan. Melt the butter over medium heat. Stir in the flour for 1 minute. Add the milk in small pours, whisking until smooth after each one. Simmer for 4 minutes. Stir in the nutmeg and two thirds of the cheese.','The sauce coats a spoon and is smooth.',['Oven','Saucepan','Whisk']),
      task('Build the lasagne layers','cooked-chicken baby-spinach lasagne-sheets','Wilt the spinach in a pan for 2 minutes and squeeze out excess liquid when cool enough to handle. Shred the ready-to-eat chicken. Layer a little sauce, pasta sheets, chicken and spinach in a baking dish, following the sheet packet if it asks for precooking. Finish with pasta covered completely in sauce.','Each pasta layer has enough sauce to soften in the oven.',['Saucepan','Clean bowl','Baking dish','Spoon']),
      task('Bake and rest the lasagne','cheddar','Scatter the remaining cheese over the lasagne. Bake for 35–40 minutes, or as directed on the pasta packet, until the sheets are tender and the centre is steaming hot. Rest for 5 minutes before cutting.','A knife slips through the pasta and the middle is hot.',['Oven','Oven gloves','Knife'])
    ], {oven:true,prep:{'cooked-chicken':'Use ready-to-eat cooked chicken suitable for reheating. Keep chilled until you assemble the lasagne.'}});

  add('Chicken','cajun-chicken-corn-potato-skillet','Cajun chicken with buttery corn and potatoes',35,
    'Spiced chicken strips with a warm skillet of buttery new potatoes, sweetcorn and peppers.',
    'Cajun seasoning forms a savoury crust while the sweetcorn softens its heat.',
    [['chicken-breast',550],['cajun-spice',1],['baby-potatoes',600],['sweetcorn',1,'tin'],['red-pepper',1],['olive-oil',1],['butter',20],['spring-onions',3]],
    'baby-potatoes sweetcorn red-pepper spring-onions', [
      task('Boil the new potatoes','baby-potatoes','Cover the halved potatoes with water and simmer for 12–15 minutes until a fork slides into the centre easily. If still firm, simmer a little longer and check again. Drain in a colander and leave to steam dry while you start the chicken.','The potatoes are cooked and drained.',['Saucepan','Colander','Fork','Oven gloves']),
      {...task('Pan-fry the Cajun chicken','chicken-breast cajun-spice olive-oil',rawBoard+' Cut the chicken into thick strips, toss with the seasoning and add to the hot oil over medium-high heat. '+cleanBoard+' Fry for 7–9 minutes, turning often with tongs. Start the vegetable skillet as soon as the chicken is frying. Return to this pan to turn and check the chicken. '+probe('the thickest strip')+' Move the cooked chicken to a clean plate.','The chicken is browned and cooked through.',['Separate raw-chicken board','Knife','Frying pan','Tongs','Food thermometer','Clean plate']),
        whileCooking:'Once the chicken is frying, start the pepper in a second frying pan. Keep turning the chicken and check it when its timer sounds.'},
      task('Finish the corn and potato skillet','baby-potatoes sweetcorn red-pepper butter spring-onions','While the chicken fries, melt the butter in a second frying pan over medium heat. Stir-fry the pepper for 4 minutes. Stir in the drained sweetcorn and boiled potatoes and cook for another 4 minutes, stirring now and then. Keep an eye on the chicken while the vegetables cook. Once the chicken has passed the doneness check from the previous task, serve it with the hot vegetables and sliced spring onions.','The corn is hot, the potatoes have started to brown and the chicken has passed its doneness check.',['Second frying pan','Spatula','Plates'])
    ], {prep:{sweetcorn:'Drain the tinned sweetcorn.'}});

  add('Chicken','chicken-apple-sage-traybake','Chicken, apple and sage traybake',55,
    'Roasted chicken thighs with apple wedges, red onion and sage potatoes.',
    'The apples go in late so they soften and colour without collapsing.',
    [['chicken-thighs',650],['potatoes',700],['red-onion',2],['apples',2],['olive-oil',2],['dried-sage',1],['cider-vinegar',1]],
    'potatoes red-onion', [
      task('Start roasting the potatoes and onions','potatoes red-onion olive-oil dried-sage','Heat the oven to 200°C fan. Toss 2 cm potato chunks and thick onion wedges with half the oil and the sage. Roast for 12 minutes.','The vegetables are spaced out in a single layer.',['Oven','Baking tray','Board','Knife']),
      task('Add the chicken thighs','chicken-thighs olive-oil','Turn the vegetables and make gaps for the chilled thighs. Rub the thighs with the remaining oil and place them in the gaps. Wash hands and any utensils used. Roast for 18 minutes before adding the apples.','The chicken has started to brown and will finish cooking with the apples.',['Oven','Tongs','Oven gloves']),
      task('Roast the apples and check the chicken','apples cider-vinegar chicken-thighs','Core the apples and cut into thick wedges on a clean board. Add to the tray and drizzle the cider vinegar over the vegetables. Roast for another 12–15 minutes. '+probe('the thickest thigh'),'The apples have softened and the chicken is cooked through.',['Clean board','Knife','Oven gloves','Food thermometer'])
    ], {appliances:['oven'],prep:{potatoes:'Scrub or peel and cut into 2 cm chunks.','red-onion':'Peel and cut into thick wedges.',apples:'Wash and set aside to core and cut while the chicken roasts.'}});

  add('Beef','slow-beef-massaman-style','Slow-cooker beef and potato massaman-style curry',500,
    'A mild coconut curry with fork-tender beef, potatoes and peanuts.',
    'Peanut butter and a hint of cinnamon turn the coconut stock into a rich sauce.',
    [['diced-beef',650],['onion',1],['potatoes',550],['curry-paste',2],['ground-cinnamon',0.5],['coconut-milk',1,'tin'],['beef-stock',150],['peanut-butter',2],['peanuts',30],['lime',1]],
    'onion potatoes', [
      task('Layer the potatoes and onion','potatoes onion',slowSetup+' Put the potato chunks in the bottom of the slow cooker. Spread the diced onion on top.','The potatoes and onion are in the cooker.',['Slow cooker and manual']),
      task('Load and slow-cook the curry','diced-beef curry-paste ground-cinnamon coconut-milk beef-stock peanut-butter','In a jug, stir the curry paste, cinnamon and peanut butter into the beef stock until smooth. Stir in the coconut milk. Place the raw diced beef over the onion. Wash your hands thoroughly with soap and water. Pour the sauce over the beef. Cover and cook on LOW for 7–8 hours. '+probe('the largest piece of beef')+' Check the potatoes with a fork. If still firm, cover and continue on LOW until tender.','The potatoes are tender and the beef pulls apart with a fork.',['Large measuring jug','Slow cooker','Spoon','Fork','Food thermometer']),
      task('Finish with lime and peanuts','lime peanuts','Squeeze the lime into a bowl. Stir 1 tsp of juice into the cooked curry and taste. Add more half a teaspoon at a time if needed. Serve scattered with peanuts.','The sauce tastes rich and lightly tangy.',['Bowl','Spoon'])
    ], {slow:true,tags:['Curry']});

  add('Beef','beef-kidney-bean-enchiladas','Smoky beef and kidney bean enchiladas',50,
    'Soft tortillas baked with beef, kidney beans, tomato sauce and cheddar.',
    'Chipotle paste gives a little smoke and warmth, and beans stretch the filling.',
    [['beef-mince',450],['kidney-beans',1],['onion',1],['olive-oil',1],['chipotle',1],['ground-cumin',1],['passata',550],['tortillas',8],['cheddar',120]],
    'onion kidney-beans cheddar', [
      task('Cook the mince and beans','beef-mince kidney-beans onion olive-oil chipotle ground-cumin passata','Heat the oven to 190°C fan. Soften the onion in the oil over medium heat for 5 minutes. Brown the mince for 8 minutes, breaking up clumps. Add the chipotle, cumin, drained tinned beans and half the passata. Simmer for 6 minutes. '+probe('a mound of mince, keeping the probe off the pan'),'The filling is cooked through and thick enough to wrap.',['Oven','Frying pan','Spoon','Food thermometer']),
      task('Roll the tortillas','tortillas passata','Spread a little of the remaining passata over the baking dish. Fill the tortillas with the cooked beef mixture and roll up. Put them seam-side down and pour the rest of the passata over the centre.','The tortillas are snug in the dish with the filling enclosed.',['Baking dish','Spoon']),
      task('Bake the cheese topping','cheddar','Scatter over the cheddar. Bake for 16–20 minutes until the sauce is bubbling and the cheese is golden.','The enchiladas are steaming hot in the centre.',['Oven','Oven gloves'])
    ], {oven:true,prep:{'kidney-beans':'Use ready-cooked tinned kidney beans. Drain and rinse.'}});

  add('Beef','peppercorn-steak-rosemary-chips','Peppercorn steak with rosemary oven chips',55,
    'Rump steak with a creamy black pepper sauce, thick rosemary chips and peas.',
    'The sauce picks up the browned steak juices and the rosemary gives the chips a savoury edge.',
    [['beef-steak',600],['potatoes',750],['olive-oil',2],['dried-rosemary',1],['frozen-peas',250],['ground-black-pepper',0.75],['beef-stock',150],['double-cream',100]],
    'potatoes', [
      task('Roast the rosemary chips','potatoes olive-oil dried-rosemary','Heat the oven to 200°C fan. Cut the potatoes into 1.5 cm thick chips. Toss in half the oil and rosemary, spread onto a tray and bake for 35–40 minutes, turning halfway.','The chips are golden and easily pierced in the middle.',['Oven','Board','Knife','Baking tray']),
      task('Cook the steak and peas','beef-steak olive-oil frozen-peas','When the chips have about 12 minutes left, heat the remaining oil in a frying pan over medium-high heat. Start with 4 minutes on each side, then lower the heat and cook longer as needed. '+probe('the thickest steak')+' Transfer the cooked steak to a clean, warm plate. Rest for 5 minutes. Start the resting timer, then cook the peas according to the packet and move on to make the sauce.','The steak is cooked through and the peas are hot.',['Frying pan','Tongs','Food thermometer','Saucepan','Clean plate']),
      task('Make the peppercorn cream sauce','beef-stock double-cream ground-black-pepper','Add the stock and pepper to the steak pan over medium heat. Scrape up the browned bits and simmer for 4 minutes. Stir in the cream and simmer for 2 minutes. Once the steak’s resting timer has ended, serve the sauce over it with the chips and peas.','The sauce coats the back of a spoon.',['Frying pan','Wooden spoon'])
    ], {oven:true,prep:{potatoes:'Wash and cut into 1.5 cm thick chips.'}});

  add('Beef','lime-beef-lettuce-cups','Lime and coriander beef lettuce cups',30,
    'Savoury beef mince spooned into crisp lettuce leaves with cucumber and rice.',
    'Light soy, ginger and fresh lime keep the mince punchy and bright.',
    [['beef-mince',450],['lettuce',200],['rice',240],['cucumber',0.5],['garlic',2],['fresh-ginger',20],['soy-sauce',1],['fish-sauce',1,'tsp'],['lime',1],['fresh-coriander',0.5]],
    'lettuce cucumber garlic fresh-ginger fresh-coriander', [
      task('Cook the rice and prepare the leaves','rice lettuce cucumber','Cook the rice as directed on the packet. Separate the lettuce leaves into cups, then wash and dry them. Dice the cucumber and set both aside.','The cups can hold a spoonful of filling.',['Saucepan','Board','Knife']),
      task('Cook and season the beef','beef-mince garlic fresh-ginger soy-sauce fish-sauce','Brown the mince in a wide pan over medium-high heat for 8–10 minutes, breaking it up with a spoon. Stir in garlic and ginger for 1 minute, then add both sauces and cook for 2 minutes. '+probe('a mound of the mince, keeping the probe off the pan'),'The beef is fully cooked and there is no loose liquid.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Fill the cups','lime fresh-coriander','Squeeze the lime into a bowl. Stir 1 tsp of its juice through the mince and taste before adding more. Spoon rice, mince and cucumber into the lettuce cups and sprinkle with coriander.','The cups can be picked up and folded to eat.',['Bowl','Spoon'])
    ]);

  add('Beef','beef-tomato-cabbage-rolls','Beef and rice cabbage rolls in tomato sauce',85,
    'Soft cabbage leaves rolled around beef and rice, then baked in tomato sauce.',
    'Cabbage gives the rolls a sweet outer layer that softens in the tomato sauce.',
    [['cabbage',550],['beef-mince',450],['rice',110],['onion',1],['garlic',2],['dried-thyme',1],['passata',550],['beef-stock',150],['olive-oil',1]],
    'cabbage onion garlic', [
      task('Soften the leaves and cook the rice','cabbage rice','Cut around the cabbage core and peel off the largest intact leaves. Boil the leaves in batches for 3–4 minutes until flexible, then cool on a plate. Cook and drain the rice according to the packet.','The leaves fold without cracking.',['Board','Knife','Saucepan','Tongs','Colander']),
      task('Cook the beef filling','beef-mince onion garlic dried-thyme olive-oil','Heat the oil over medium heat. Soften the onion for 5 minutes, then brown the beef for 8–10 minutes, breaking up clumps. Stir in the garlic and thyme for 1 minute. '+probe('a mound of mince, keeping the probe off the pan')+' Mix in the hot rice.','The filling is fully cooked and dry enough to roll.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Roll and bake','passata beef-stock','Heat the oven to 180°C fan. Mix the passata and stock in a baking dish. Spoon the filling into the leaves, fold in the sides and roll up. Put the rolls in the sauce seam-side down. Cover and bake for 30 minutes until the rolls are steaming hot in the centre.','The leaves are tender and the rolls are hot through.',['Baking dish','Oven','Foil'])
    ], {oven:true,prep:{cabbage:'Remove damaged outer leaves. Keep the largest leaves whole for wrapping.'}});

  add('Beef','beef-cumin-patties-tomato-rice','Cumin beef patties with tomato rice',40,
    'Small pan-fried beef patties over tomato and courgette rice.',
    'Cumin and coriander season the beef; the rice picks up the stock and tomato.',
    [['beef-mince',500],['ground-cumin',2],['ground-coriander',1],['garlic',3],['breadcrumbs',35],['olive-oil',2],['long-grain-rice',260],['passata',250],['beef-stock',325],['courgette',1]],
    'garlic courgette', [
      task('Shape the beef patties','beef-mince ground-cumin ground-coriander garlic breadcrumbs','Mix the beef, cumin, coriander, crushed garlic and breadcrumbs. Divide the mixture into equal pieces, two per person. Roll each into a ball, then flatten with your palm to about 7–8 cm across and 1.5 cm thick. Cover and chill on a plate. '+rawMince+' Check that the patties will fit in a single layer with space between them. Use a second pan if needed so they can cook together.','The patties are evenly shaped and chilled.',['Mixing bowl','Plate','Cover']),
      task('Start the tomato rice','long-grain-rice passata beef-stock courgette olive-oil','Rinse the rice in a sieve under cold water and drain well. Heat half the oil in a saucepan over medium heat and stir the diced courgette for 4 minutes. Add the rinsed, uncooked rice, passata and beef stock. Bring to a simmer, cover and cook on low for 15 minutes. Leave the lid on and move straight to the next step while the timer runs.','The rice is simmering gently under the lid and its timer is running.',['Saucepan with lid','Sieve','Spoon']),
      task('Fry the patties and rest the rice','beef-mince olive-oil long-grain-rice','Heat the remaining oil over medium heat as the rice timer approaches the 6-minute mark. With 6:00 left on that timer, fry the patties for 10–12 minutes in total, turning halfway through. Flip them with a spatula at the 5-minute alert and use a clean utensil for serving. When the rice timer rings, take the saucepan off the heat and rest the rice covered for 5 minutes while the patties finish. '+probe('the thickest patty')+' Check the rice is tender and the liquid absorbed. If still firm, add a splash of hot water, cover and cook gently until tender.','The rice is tender and the patties are cooked through.',['Frying pan','Spatula','Food thermometer','Saucepan with lid']),
      task('Serve the patties over the rice','long-grain-rice beef-mince','Fluff the tomato rice with a fork and divide it among plates. Set the cooked patties on top. Optional: if you have a ready-made creamy mint yoghurt dip in the fridge, spoon a little over the patties and rice.','The patties and rice are both hot.',['Fork','Serving spoon'])
    ]);

  add('Beef','harissa-beef-chickpea-pittas','Harissa beef and chickpea pittas',30,
    'Spiced beef and chickpeas stuffed into warm pittas with tomato and yoghurt.',
    'Harissa gives smoky heat and chickpeas give the filling a soft bite.',
    [['beef-mince',450],['chickpeas',1],['onion',1],['olive-oil',1],['harissa-paste',1],['tomato-puree',1],['pitta-breads',4],['tomatoes',2],['greek-yoghurt',120]],
    'onion tomatoes chickpeas', [
      task('Soften the onion and brown the mince','beef-mince onion olive-oil','Heat the oil over medium heat. Stir the onion for 5 minutes. Add the beef and brown for 8–10 minutes, breaking up the large clumps.','The beef has browned in small pieces.',['Frying pan','Wooden spoon']),
      task('Add harissa and chickpeas','harissa-paste tomato-puree chickpeas beef-mince','Stir in the harissa and tomato purée for 1 minute. Drain and rinse the tinned chickpeas, then add and cook for 4 minutes. '+probe('a mound of mince, keeping the probe off the pan'),'The filling is hot and scoopable.',['Sieve','Frying pan','Food thermometer']),
      task('Warm and fill the pittas','pitta-breads tomatoes greek-yoghurt','Warm the pittas in a dry frying pan as directed on the pack. Split and fill with the beef, diced tomato and a spoonful of yoghurt.','The pittas open easily and the filling is evenly shared.',['Frying pan','Board','Knife','Spoon'])
    ], {family:'Use half the harissa for milder pittas.',prep:{chickpeas:'Drain and rinse the tinned chickpeas.'}});

  add('Beef','beef-pepper-peanut-satay-rice','Peanut satay beef and peppers with rice',35,
    'Pan-seared beef and peppers tossed in a lime and peanut sauce.',
    'Peanut butter gives body to the sauce and a touch of lime cuts through it.',
    [['beef-strips',500],['peppers',2],['rice',260],['peanut-butter',3],['soy-sauce',1],['lime',1],['water',120],['fresh-ginger',15],['vegetable-oil',1]],
    'peppers fresh-ginger', [
      task('Start the rice and mix the sauce','rice peanut-butter soy-sauce lime water','Cook the rice following the packet. In a jug, whisk the peanut butter with soy sauce, measured warm water and 1 tsp of lime juice until smooth.','The sauce is smooth and easily poured.',['Saucepan','Jug','Whisk']),
      task('Stir-fry the beef and peppers','beef-strips peppers fresh-ginger vegetable-oil','Heat the oil over medium-high heat. Cook the beef in batches for 4–5 minutes, turning often. Add the peppers and ginger and stir for 3 minutes.','The peppers still have a little crunch.',['Wok or frying pan','Tongs']),
      task('Coat the beef with satay sauce','beef-strips','Pour in the peanut sauce, stir and simmer for 2–3 minutes. '+probe('the thickest strip of beef')+' If the sauce looks too thick, stir in water a tablespoon at a time. Serve over the rice.','The beef is fully cooked and the sauce clings to the strips.',['Frying pan','Wooden spoon','Food thermometer'])
    ]);

  add('Beef','beef-mushroom-picado-potatoes','Beef and mushroom picado with crispy potatoes',55,
    'Small pieces of beef and mushrooms in a garlicky paprika pan sauce, served over potatoes.',
    'High heat browns the beef quickly; the sauce loosens the savoury bits from the pan.',
    [['beef-steak',550],['mushrooms',240],['potatoes',700],['olive-oil',2],['garlic',4],['sweet-paprika',1],['beef-stock',150],['red-wine-vinegar',1,'tbsp'],['fresh-parsley',15,'g']],
    'mushrooms potatoes garlic fresh-parsley', [
      task('Roast the potatoes','potatoes olive-oil','Heat the oven to 200°C fan. Cut the potatoes into 2 cm chunks, toss with half the oil and roast for 35 minutes, turning halfway.','The potatoes have crisp edges and tender middles.',['Oven','Baking tray','Board','Knife']),
      task('Sear the beef and mushrooms','beef-steak mushrooms olive-oil garlic',rawBoard+' Cut the steak into 2 cm pieces. '+cleanBoard+' Brown the meat in batches in the hot remaining oil for 4 minutes per batch and set aside. Fry the mushrooms in the same pan for 5 minutes, then add garlic.','The mushrooms have given up their moisture and are starting to colour.',['Board','Knife','Frying pan','Tongs']),
      task('Make the paprika pan sauce','sweet-paprika beef-stock red-wine-vinegar beef-steak fresh-parsley','Add paprika, stock and vinegar. Scrape the pan bottom and simmer for 3 minutes. Return the beef, then simmer gently until cooked through. '+probe('the largest piece')+' Scatter in the parsley and serve over the potatoes.','The beef is cooked through and the sauce lightly coats the potatoes.',['Frying pan','Wooden spoon','Food thermometer'])
    ], {oven:true,prep:{potatoes:'Wash and cut into even 2 cm chunks.'}});

  add('Beef','braised-beef-red-wine-pasta','Shredded beef and red wine ragù with pasta',155,
    'Braising beef cooked until it shreds into a rich tomato, carrot and red wine pasta sauce.',
    'Long cooking with carrot, celery and tomato makes the sauce rich enough to coat chunky pasta.',
    [['diced-beef',650],['onion',1],['carrots',160,'g'],['celery',2],['olive-oil',1],['tomato-puree',2],['red-wine',150],['beef-stock',300],['chopped-tomatoes',1,'tin'],['dried-thyme',1],['pasta',320]],
    'onion carrots celery', [
      task('Brown the beef and soften the vegetables','diced-beef onion carrots celery olive-oil','Heat the oil over medium-high heat. Brown the beef in batches for 5 minutes per batch. Move to a plate. Reduce the heat to medium and stir the diced vegetables for 8 minutes.','The beef is browned and the vegetables are soft.',['Heavy saucepan','Tongs','Wooden spoon']),
      task('Braise until the beef shreds','tomato-puree red-wine beef-stock chopped-tomatoes dried-thyme diced-beef','Stir in the purée for 1 minute. Add the wine and bubble for 4 minutes, then add the stock, tomatoes, thyme and beef. Cover and simmer very gently for 1 hour 45 minutes to 2 hours, until the beef pulls apart. '+probe('the largest piece')+' Shred the cooked beef with two forks and stir it back through.','The sauce is thick and the beef shreds easily.',['Heavy saucepan with lid','Food thermometer','Two forks']),
      task('Cook the pasta and toss','pasta','Cook the pasta as directed on the packet. Drain and toss it with the hot ragù.','The sauce holds to the pasta.',['Saucepan','Colander','Spoon'])
    ], {prep:{carrots:'Peel and finely dice the carrots.'}});

  add('Beef','beef-potato-parsnip-pasties','Beef, potato and parsnip pasties',65,
    'Individual shortcrust parcels with savoury beef, potato and parsnip.',
    'Parsnip sweetens the beef filling and pairs well with thyme.',
    [['beef-mince',400],['potatoes',210],['parsnips',160],['onion',1],['dried-thyme',1],['beef-stock',100],['shortcrust-pastry',400],['eggs',1]],
    'potatoes parsnips onion', [
      task('Cook and cool the pasty filling','beef-mince potatoes parsnips onion dried-thyme beef-stock','Brown the mince for 8 minutes over medium-high heat, breaking it apart. Add the onion, potato and parsnip in small cubes, the thyme and stock. Cover and simmer for 12–15 minutes, stirring regularly. '+probe('a mound of mince, keeping the probe off the pan')+' Spread on a shallow plate to cool.','The small cubes are tender and there is no loose liquid.',['Frying pan with lid','Spoon','Food thermometer','Shallow plate']),
      task('Fill and seal the pasties','shortcrust-pastry eggs','Heat the oven to 190°C fan. Cut the pastry into one rectangle per person, spoon on the cooled filling and leave a border. Brush the edges with beaten egg. Fold, press shut with a fork and cut a small slit. Brush the tops, wash the brush and discard unused egg wash.','The pasties have sealed edges and a little vent.',['Oven','Baking tray','Knife','Fork','Pastry brush']),
      task('Bake the pasties','shortcrust-pastry','Bake on a lined tray for 22–27 minutes until deep golden and steaming hot in the centre. Rest for 3 minutes.','The pastry has coloured and cooked underneath.',['Oven','Oven gloves'])
    ], {oven:true,prep:{potatoes:'Peel and cut into 1 cm cubes.',parsnips:'Peel and cut into 1 cm cubes.'}});

  add('Beef','beef-ricotta-cannelloni','Beef and ricotta cannelloni',70,
    'Pasta tubes filled with beef and ricotta and baked in a tomato sauce.',
    'Ricotta keeps the beef filling soft while the outer layer of sauce cooks the pasta.',
    [['beef-mince',450],['onion',1],['garlic',2],['olive-oil',1],['dried-basil',1],['passata',650],['ricotta',180],['cannelloni',220],['mozzarella',100]],
    'onion garlic mozzarella', [
      task('Prepare the beef filling','beef-mince onion garlic olive-oil dried-basil ricotta','Heat the oil over medium heat and soften the onion for 5 minutes. Brown the beef for 8–10 minutes, breaking it up. Add the garlic and basil. '+probe('a mound of mince, keeping the probe off the pan')+' Turn off the heat and stir in the ricotta.','The beef is fully cooked and the filling is soft and spoonable.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Fill and cover the pasta','cannelloni passata','Heat the oven to 180°C fan. Follow the pasta packet if the tubes need precooking. Spread a layer of passata in a baking dish. Fill the tubes using a teaspoon, lay them in the dish and cover the pasta with the remaining passata.','The pasta is completely covered in sauce.',['Oven','Baking dish','Teaspoon']),
      task('Bake with mozzarella','mozzarella','Scatter the mozzarella over the dish. Bake for 35–40 minutes, or according to the pasta packet, until the tubes are tender and the centre is steaming hot. Rest for 5 minutes.','A knife passes through the tubes easily.',['Oven','Oven gloves'])
    ], {oven:true,prep:{mozzarella:'Drain and tear the mozzarella into small pieces.'}});

  add('Beef','smoky-beef-corn-taco-salad','Smoky beef taco salad with crisp tortilla strips',35,
    'A chopped salad with hot smoky beef, black beans, corn and oven-crisp tortilla strips.',
    'Warm seasoned beef and cold salad offer a mix of textures in each bowl.',
    [['beef-mince',450],['tortillas',2],['olive-oil',1],['smoked-paprika',2],['ground-cumin',1],['black-beans',1,'tins'],['sweetcorn',1,'tin'],['lettuce',160],['tomatoes',3],['greek-yoghurt',130],['lime',1]],
    'black-beans sweetcorn lettuce tomatoes', [
      task('Crisp the tortilla strips','tortillas olive-oil','Heat the oven to 190°C fan. Cut the tortillas into thin strips, toss with half the oil and spread onto a tray. Bake for 7–9 minutes, checking near the end.','The strips are lightly golden and crisp as they cool.',['Oven','Board','Knife','Baking tray']),
      task('Cook the smoky beef and beans','beef-mince black-beans sweetcorn smoked-paprika ground-cumin olive-oil','Heat the remaining oil over medium-high heat. Brown the mince for 8–10 minutes, breaking it up with a spoon. Add the spices, drained beans and sweetcorn, then cook for 3 minutes. '+probe('a mound of mince, keeping the probe off the pan'),'The beef is cooked through and the beans are hot.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Build the salad bowls','lettuce tomatoes greek-yoghurt lime','Tear the lettuce and dice the tomatoes. Stir 1 tsp of squeezed lime juice into the yoghurt, taste and add more if needed. Top the salad with the hot beef, yoghurt and tortilla strips.','The strips stay crisp on top.',['Salad bowl','Spoon'])
    ], {oven:true});

  add('Beef','beef-tomato-skillet-eggs','Beef and tomato skillet with eggs',40,
    'Spiced beef and peppers in a thick tomato sauce with eggs cooked on top.',
    'Cumin and paprika flavour the sauce while the eggs set gently under the lid.',
    [['beef-mince',350],['eggs',4],['onion',1],['red-pepper',1],['garlic',2],['olive-oil',1],['chopped-tomatoes',1,'tin'],['ground-cumin',1],['smoked-paprika',1],['bread',240]],
    'onion red-pepper garlic', [
      task('Brown the beef with the vegetables','beef-mince onion red-pepper garlic olive-oil','Heat the oil over medium heat. Cook the onion and pepper for 6 minutes. Add the beef and break it up with a spoon. Cook for 8–10 minutes, then add the garlic.','The onion is soft and the beef has browned.',['Deep frying pan with lid','Wooden spoon']),
      task('Simmer the tomato base','chopped-tomatoes ground-cumin smoked-paprika beef-mince','Add the tomatoes and spices. Simmer uncovered for 10 minutes until thick. '+probe('a mound of mince, keeping the probe off the pan'),'The beef is cooked through and the sauce can hold little hollows.',['Frying pan','Food thermometer']),
      task('Set the eggs and serve','eggs bread','Make one hollow in the sauce per person. Crack one egg into each, cover and cook over low heat for about 7–10 minutes, until the whites and yolks are set. Slice the bread and serve for dipping.','The eggs are set and the sauce is hot.',['Frying pan lid','Board','Bread knife'])
    ]);

  add('Beef','paprika-beef-pepper-skewers','Paprika beef and pepper skewers with pittas',40,
    'Paprika steak and red pepper skewers served with pittas and a cool cucumber dip.',
    'The spaces between beef and pepper pieces let the hot oven brown each side.',
    [['beef-steak',560],['peppers',2],['red-onion',1],['olive-oil',1],['sweet-paprika',2],['dried-oregano',1],['greek-yoghurt',140],['cucumber',0.5],['pitta-breads',4]],
    'peppers red-onion cucumber', [
      task('Build the beef skewers','beef-steak peppers red-onion olive-oil sweet-paprika dried-oregano','Heat the oven to 210°C fan. Set the prepared pepper and onion pieces next to the skewers. '+rawBoard+' Cut the beef into 2.5 cm cubes. Toss the beef and vegetables with oil and spices and thread onto metal skewers with a little space between pieces. '+cleanBoard,'The pieces are even in size and loosely spaced.',['Oven','Boards','Knife','Metal skewers','Baking tray']),
      task('Roast and turn the skewers','beef-steak','Roast for 14–18 minutes, turning halfway. '+probe('the largest beef cube, avoiding the metal skewer'),'The meat and vegetables are browned and cooked through.',['Oven','Tongs','Food thermometer','Oven gloves']),
      task('Make the cucumber dip and serve','greek-yoghurt cucumber pitta-breads','Stir the prepared diced cucumber into the yoghurt. Warm the pittas as directed on the pack. Use tongs to slide the cooked meat and vegetables off the skewers and serve in the warm pittas.','The pittas are ready to fill and the yoghurt is cold.',['Bowl','Spoon','Tongs','Oven'])
    ], {appliances:['oven'],prep:{peppers:'Deseed and cut into 3 cm pieces.','red-onion':'Peel and cut into wide wedges through the root, then halve the wedges across.'}});

  add('Pork','pork-sage-ham-saltimbocca','Pork and sage saltimbocca-style medallions',40,
    'Tenderloin wrapped in cooked ham, with lemon pan juices and crushed potatoes.',
    'The ham browns against the pork and sage scents the pan sauce.',
    [['pork-tenderloin',550],['cooked-ham',100],['dried-sage',0.5],['baby-potatoes',650],['olive-oil',1],['butter',25],['chicken-stock',150],['lemon',1]],
    'baby-potatoes', [
      task('Start the crushed potatoes','baby-potatoes butter','Boil the halved potatoes for 12–15 minutes. Drain when tender, then crush roughly with a fork and mix with half the butter.','The potatoes break apart easily and still have some texture.',['Saucepan','Colander','Fork']),
      task('Wrap and pan-fry the medallions','pork-tenderloin cooked-ham dried-sage olive-oil',rawBoard+' Cut the pork into 2 cm medallions. Sprinkle with sage and wrap each piece with a piece of thin ham. '+cleanBoard+' Fry in the oil over medium heat for 4 minutes per side, then cook longer as needed. '+probe('the thickest medallion')+' Lift onto a clean plate.','The ham has browned and the pork is cooked through.',['Board','Knife','Frying pan','Tongs','Food thermometer']),
      task('Finish the lemon pan sauce','chicken-stock lemon butter','Pour the stock into the pan and scrape up the browned bits. Simmer for 4 minutes, then turn off the heat and stir in the rest of the butter and 1 tsp of squeezed lemon juice. Taste and add more lemon if needed. Spoon over the pork.','The sauce is glossy with a mild lemon tang.',['Frying pan','Spoon'])
    ]);

  add('Pork','sticky-honey-soy-pork-shoulder','Sticky honey and soy pork shoulder with rice',135,
    'Slow-braised pork shoulder finished in a honey, soy and ginger glaze.',
    'Reducing the braising liquid at the end gives the tender pork a sticky coating.',
    [['pork-shoulder',650],['olive-oil',1],['fresh-ginger',25],['garlic',3],['soy-sauce',2],['honey',2],['cider-vinegar',1],['chicken-stock',350],['rice',260],['spring-onions',3]],
    'fresh-ginger garlic spring-onions', [
      task('Brown the pork shoulder','pork-shoulder olive-oil',rawBoard+' Cut into 3 cm cubes. '+cleanBoard+' Heat the oil over medium-high heat and brown the pork in batches for 5 minutes per batch.','There are browned sides on most cubes.',['Board','Knife','Heavy saucepan','Tongs']),
      task('Braise until tender','fresh-ginger garlic soy-sauce honey cider-vinegar chicken-stock pork-shoulder','Add the ginger, garlic, soy, honey, vinegar and stock to the pan. Cover and simmer gently for 90–110 minutes until tender. '+probe('the largest piece of pork')+' Lift the meat to a clean bowl.','The pork is cooked through and easily pulls apart.',['Heavy saucepan with lid','Food thermometer','Tongs']),
      task('Reduce the glaze and serve','rice spring-onions','Cook the rice according to the packet. Meanwhile, simmer the pork liquid uncovered until it coats a spoon, about 8–12 minutes. Return the pork to the glaze and warm through. Serve over the rice with the spring onions.','The glaze clings to the pork without pooling as a thin stock.',['Two saucepans','Wooden spoon'])
    ]);

  add('Pork','pork-chorizo-pepper-skewers','Pork, chorizo and red pepper skewers',45,
    'Oven-cooked pork and chorizo skewers with soft peppers and warm bread.',
    'Chorizo releases paprika oil onto the neighbouring pork and peppers.',
    [['pork-tenderloin',520],['chorizo',110],['red-pepper',2],['red-onion',1],['olive-oil',1],['dried-oregano',1],['lemon',1],['bread',240]],
    'red-pepper red-onion', [
      task('Prepare the skewers','pork-tenderloin chorizo red-pepper red-onion olive-oil dried-oregano','Heat the oven to 210°C fan. Cut the chorizo into thick rounds and set it beside the prepared peppers and onion. '+rawBoard+' Cut the pork into 2.5 cm cubes. Toss with oil and oregano and thread everything loosely onto metal skewers. '+cleanBoard,'The pieces are of similar size with room between them.',['Oven','Boards','Knife','Metal skewers']),
      task('Roast and turn','pork-tenderloin','Roast on a lined tray for 16–20 minutes, turning halfway. '+probe('the thickest pork cube, without touching the skewer'),'The pork is cooked through and the peppers are soft.',['Oven','Baking tray','Tongs','Food thermometer']),
      task('Finish with lemon and bread','lemon bread','Squeeze the lemon into a small bowl. Slide the cooked meat and vegetables off the skewers with tongs, then spoon 1 tsp of lemon juice over the plate. Taste and add more if needed. Serve with the crusty bread.','The cooked meat is off the hot skewers and ready to share.',['Tongs','Small bowl','Bread knife'])
    ], {appliances:['oven'],prep:{'red-onion':'Peel and cut into wide wedges through the root, then halve the wedges across.','red-pepper':'Deseed and cut into 3 cm pieces.'}});

  add('Pork','sausage-mushroom-risotto','Sausage, mushroom and thyme risotto',45,
    'Creamy risotto rice with browned sausage pieces, mushrooms and thyme.',
    'Mushrooms brown first so their juices flavour the rice without watering it down.',
    [['pork-sausages',6],['mushrooms',240],['onion',1],['olive-oil',1],['risotto-rice',290],['chicken-stock',950],['dried-thyme',1],['butter',20],['hard-cheese',40]],
    'mushrooms onion', [
      task('Brown the sausage and mushrooms','pork-sausages mushrooms olive-oil','Heat the oil in a deep frying pan. Squeeze the sausage meat out of the skins and discard them. Cook over medium-high heat for 8 minutes, breaking the meat apart. Wash your hands and any utensils that touched the uncooked sausage. Add the mushrooms for 5 minutes, then lift the mixture onto a plate.','The sausage is browned and the mushroom liquid has evaporated.',['Deep frying pan','Wooden spoon','Plate']),
      task('Cook the risotto','onion risotto-rice chicken-stock dried-thyme','Soften the onion in the pan for 5 minutes. Stir in the rice and thyme for 1 minute. Add warm stock a ladle at a time, stirring and waiting until it is mostly absorbed before adding more. Continue for about 18–22 minutes.','The rice is creamy but has a little bite.',['Frying pan','Saucepan','Ladle','Wooden spoon']),
      task('Finish and check the sausage','pork-sausages butter hard-cheese','Return the sausage and mushrooms and cook for 4 minutes. '+probe('the largest piece of sausage')+' Stir in the butter and grated cheese off the heat.','The sausage is cooked through and the risotto loosens when stirred.',['Frying pan','Food thermometer','Spoon'])
    ]);

  add('Pork','pork-cabbage-pan-dumplings','Pork and cabbage pan-steamed dumplings',70,
    'Hand-folded dumplings with ginger pork filling and crisp bases.',
    'A short steam cooks the filling before the bottoms crisp in the pan.',
    [['pork-mince',300],['cabbage',100],['fresh-ginger',20],['spring-onions',3],['plain-flour',260,'g'],['water',150],['soy-sauce',2],['rice-vinegar',1],['vegetable-oil',1]],
    'cabbage fresh-ginger spring-onions', [
      task('Knead and rest wrapper dough — 20 minutes','plain-flour water','Stir the measured water into the flour. Knead for 5 minutes until smooth. Cover the dough and start a 20-minute resting timer. Go to the next step NOW and make the filling while the dough rests. Do not try to roll the wrappers until the 20-minute rest is complete.','The dough is covered and resting.',['Bowl','Clean worktop']),
      task('Mix the pork filling while the dough rests','pork-mince cabbage fresh-ginger spring-onions soy-sauce','While the dough rests, mix the raw pork with the finely chopped cabbage, ginger, spring onions and half the soy sauce in a separate bowl. '+rawMince+' Cover and chill the filling until the dough is ready to roll.','The filling is evenly mixed and kept chilled while the dough rests.',['Separate mixing bowl','Spoon']),
      task('Roll, fill and seal after the full 20-minute rest','plain-flour pork-mince','Once the dough has rested for 20 minutes, divide it into six pieces per person and roll into circles about 9 cm wide. Take the filling from the fridge, share it equally between the wrappers (about one tablespoon each), fold each wrapper over and pinch its edges shut. Wash hands and any tools that touched the raw pork.','Each dumpling is sealed with the pork filling inside.',['Rolling pin','Clean worktop','Teaspoon']),
      task('Steam, crisp and serve with dip','vegetable-oil rice-vinegar soy-sauce','In batches, heat some oil in a lidded frying pan. Fry the bases for 2 minutes over medium heat. Carefully add enough water to cover the pan base thinly and put on the lid. Steam for 7–9 minutes. '+probe('the largest dumpling')+' Uncover and cook for 1 minute to crisp the bases. Mix the remaining soy sauce and vinegar for dipping.','The dumplings are cooked through with crisp bases.',['Frying pan with lid','Spatula','Food thermometer','Small bowl'])
    ], {prep:{cabbage:'Core and finely chop the cabbage for the filling.'}});

  add('Pork','pork-sweet-potato-coconut-curry','Pork and sweet potato coconut curry',75,
    'Mild coconut curry with tender pork, sweet potato and baby spinach.',
    'Sweet potato thickens the coconut sauce as it softens.',
    [['pork-shoulder',550],['sweet-potatoes',500],['onion',1],['garlic',3],['curry-paste',2],['coconut-milk',1,'tin'],['chicken-stock',220],['olive-oil',1],['baby-spinach',100],['lime',1],['pitta-breads',4]],
    'sweet-potatoes onion garlic baby-spinach', [
      task('Brown the pork and soften the onion','pork-shoulder onion garlic olive-oil',rawBoard+' Cut the pork into 3 cm chunks. '+cleanBoard+' Brown in batches in the oil for 5 minutes per batch. Lower the heat and soften the onion for 6 minutes, then add garlic.','The pork has browned and the onion softened.',['Board','Knife','Heavy saucepan','Tongs']),
      task('Braise and add the sweet potato','curry-paste coconut-milk chicken-stock sweet-potatoes pork-shoulder','Stir in the paste for 1 minute, then add coconut milk and stock. Cover and simmer gently for 35 minutes. Add the prepared sweet potato and simmer for another 15–20 minutes. '+probe('the largest piece of pork'),'The pork is fork-tender and the sweet potato is soft.',['Heavy saucepan with lid','Wooden spoon','Food thermometer']),
      task('Add spinach and lime','baby-spinach lime pitta-breads','Stir the spinach into the hot curry for 2 minutes. Add 1 tsp of lime juice and taste before adding more if needed. Warm the pittas in a dry pan following the packet instructions.','The spinach is wilted and the pittas are warm.',['Saucepan','Frying pan','Spoon'])
    ], {tags:['Curry']});

  add('Pork','pork-chipotle-kidney-bean-chilli','Chipotle pork and kidney bean chilli',40,
    'Smoky pork mince and kidney beans in a tomato chilli with creamy yoghurt.',
    'Chipotle paste gives a little smoke, and kidney beans keep the bowl hearty.',
    [['pork-mince',500],['onion',1],['red-pepper',1],['olive-oil',1],['chipotle',1],['ground-cumin',1],['chopped-tomatoes',1,'tin'],['kidney-beans',1],['rice',260],['greek-yoghurt',120]],
    'onion red-pepper kidney-beans', [
      task('Brown the pork with the vegetables','pork-mince onion red-pepper olive-oil','Heat the oil over medium heat. Cook the onion and pepper for 6 minutes. Add the mince and brown for 8–10 minutes, breaking up clumps.','The pork has browned and the vegetables have softened.',['Deep frying pan','Wooden spoon']),
      task('Simmer the chilli','chipotle ground-cumin chopped-tomatoes kidney-beans pork-mince','Stir in the chipotle and cumin for 1 minute. Add the tomatoes and drained, ready-cooked kidney beans. Simmer for 12–15 minutes. '+probe('a mound of mince, keeping the probe off the pan'),'The sauce is thick and the pork is cooked through.',['Frying pan','Food thermometer']),
      task('Cook the rice and serve','rice greek-yoghurt','Cook the rice according to the packet while the chilli simmers. Spoon the chilli over the cooked rice and add a spoonful of yoghurt.','The chilli and rice are both hot.',['Saucepan','Spoon'])
    ], {prep:{'kidney-beans':'Drain and rinse the ready-cooked tinned kidney beans.'}});

  add('Pork','sausage-apple-sage-pastry-rolls','Sausage, apple and sage pastry rolls',50,
    'Flaky pastry rolls filled with sausage, grated apple and sage, with a crisp salad.',
    'Grated apple keeps the sausage filling moist and gives a subtle sweetness.',
    [['pork-sausages',6],['apples',1],['dried-sage',1],['breadcrumbs',30],['puff-pastry',320],['eggs',1],['salad-leaves',120]],
    'apples salad-leaves', [
      task('Mix the sausage filling','pork-sausages apples dried-sage breadcrumbs','Heat the oven to 190°C fan. Squeeze the sausage meat out of the skins. Mix with grated apple, sage and breadcrumbs. '+rawMince,'The filling holds together when pressed.',['Oven','Bowl','Clean board']),
      task('Roll and seal the pastry','puff-pastry eggs','Cut the pastry into one rectangle per person. Put a line of filling along each strip. Brush the edge with beaten egg and roll up. Put seam-side down on a lined tray and brush the tops. Discard unused egg wash and wash the brush and your hands.','The pastry seam is underneath each roll.',['Board','Knife','Pastry brush','Baking tray']),
      task('Bake and serve with salad','pork-sausages salad-leaves','Bake for 25–30 minutes. '+probe('the centre of the largest roll, inserting the probe from the side')+' Rest for 3 minutes and serve with the salad.','The pastry is golden and the sausage is cooked through.',['Oven','Food thermometer','Plates'])
    ], {appliances:['oven'],prep:{apples:'Core, coarsely grate and squeeze out any excess juice.'}});

  add('Pork','pork-feta-stuffed-aubergines','Pork and feta stuffed aubergines',55,
    'Roasted aubergine halves filled with oregano pork mince and crumbled feta.',
    'Soft aubergine flesh helps hold the pork filling together beneath the salty feta.',
    [['aubergine',2],['pork-mince',450],['onion',1],['garlic',2],['olive-oil',2],['dried-oregano',2],['chopped-tomatoes',1,'tin'],['feta',100]],
    'aubergine onion garlic feta', [
      task('Roast the aubergine halves','aubergine olive-oil','Heat the oven to 200°C fan. Cut the aubergines lengthways and score the cut faces without breaking through the skin. Brush with half the oil and roast cut-side up for 23–27 minutes.','The flesh is soft enough to scoop with a spoon.',['Oven','Board','Knife','Baking tray']),
      task('Make the pork filling','pork-mince onion garlic olive-oil dried-oregano chopped-tomatoes','Cook the onion in the remaining oil for 6 minutes. Add the mince and brown for 8 minutes, breaking up clumps. Add garlic, oregano and tomatoes and simmer uncovered for 12 minutes. '+probe('a mound of mince, keeping the probe off the pan'),'The filling is cooked and fairly thick.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Fill and finish with feta','aubergine feta','Lift out the aubergines with oven gloves. Scoop out most of the flesh, keeping a sturdy shell. Mash the flesh into the pork. Fill the shells, scatter over feta and bake for 8 minutes.','The shells hold their shape and the filling is hot.',['Oven gloves','Spoon','Oven'])
    ], {oven:true,prep:{aubergine:'Wash and trim. Cut into halves lengthways when the oven heats.'}});

  add('Pork','sausage-minestrone-pasta','Sausage minestrone with beans and small pasta',45,
    'A chunky tomato soup with sausage, carrots, cannellini beans and small pasta.',
    'Browned sausage gives the tomato and vegetable broth its savoury base.',
    [['pork-sausages',5],['onion',1],['carrots',180,'g'],['celery',2],['chopped-tomatoes',1,'tin'],['chicken-stock',800],['cannellini-beans',1],['pasta',130,'g','Small dried pasta'],['dried-oregano',1],['baby-spinach',100]],
    'onion carrots celery cannellini-beans baby-spinach', [
      task('Brown the sausage and soften the vegetables','pork-sausages onion carrots celery','Squeeze the sausage meat from the skins into a large pan. Break it into small pieces and cook over medium-high heat for 8 minutes. Wash your hands and clean utensils after handling the raw sausage. Add the diced vegetables and stir over medium heat for 6 minutes.','The sausage has browned and the onion has softened.',['Large saucepan','Wooden spoon']),
      task('Simmer the soup and cook the pasta','chopped-tomatoes chicken-stock cannellini-beans pasta dried-oregano pork-sausages','Add the tomatoes, stock, drained beans and oregano. Simmer for 10 minutes, then add the pasta and simmer according to the packet until tender. '+probe('the largest piece of sausage'),'The sausage is cooked through and the carrots and pasta are tender.',['Saucepan','Sieve','Food thermometer']),
      task('Wilt the greens','baby-spinach','Stir the spinach in for 2 minutes until wilted. Ladle the soup into bowls.','The spinach is soft and the soup is hot.',['Saucepan','Ladle'])
    ], {prep:{carrots:'Peel and cut into 1 cm pieces.'}});

  add('Pork','pork-chops-stilton-leek-sauce','Pork chops with Stilton and leek sauce',40,
    'Pan-seared pork chops over mash with softened leeks and a little Stilton.',
    'Stilton melts into the leek sauce and gives it a strong savoury flavour.',
    [['pork-chops',4],['olive-oil',1],['leeks',250],['chicken-stock',160],['creme-fraiche',100],['stilton',65],['potatoes',720],['butter',25],['milk',80]],
    'leeks potatoes', [
      task('Make the mash','potatoes butter milk','Boil the potatoes for 12–15 minutes until tender. Drain and mash with the butter and milk.','The mash is smooth and hot.',['Saucepan','Colander','Masher']),
      task('Sear and cook the pork chops','pork-chops olive-oil','Heat the oil over medium-high heat and sear the chops for 4 minutes each side. Reduce the heat and continue cooking as needed. '+probe('the thickest chop')+' Move the chops to a clean plate.','The chops are browned and cooked through.',['Frying pan','Tongs','Food thermometer','Clean plate']),
      task('Make the Stilton and leek sauce','leeks chicken-stock creme-fraiche stilton','Soften the leeks in the pork pan for 6 minutes over medium heat. Add the stock and simmer for 4 minutes. Turn to low, stir in the crème fraîche, then crumble in the Stilton. Stir until melted and spoon over the pork and mash.','The sauce is creamy and the crumbled cheese has melted.',['Frying pan','Wooden spoon'])
    ]);

  add('Pork','pork-onion-gravy-yorkshire-wraps','Pork and onion gravy Yorkshire pudding wraps',50,
    'Soft Yorkshire pudding wraps filled with pork strips, peas and onion gravy.',
    'The wraps are baked in a shallow tray so they are easy to fold around the filling.',
    [['pork-tenderloin',550],['plain-flour',110,'g'],['eggs',3],['milk',200],['vegetable-oil',2],['onion',1],['gravy-granules',3],['water',300],['frozen-peas',200]],
    'onion', [
      task('Bake the Yorkshire pudding sheet','plain-flour eggs milk vegetable-oil','Heat the oven to 210°C fan. Whisk eggs into the flour, then add milk gradually. Use half the oil to grease a shallow metal roasting tin. Heat it for 5 minutes, then set it on a stable heatproof surface and pour in the batter carefully. Bake for 18–22 minutes.','The sheet is puffed, golden and set in the middle.',['Oven','Bowl','Whisk','Metal roasting tin','Oven gloves']),
      task('Cook the pork strips','pork-tenderloin vegetable-oil',rawBoard+' Slice the pork into thin strips. '+cleanBoard+' Cook in half of the remaining oil over medium-high heat for 7–9 minutes, turning often. '+probe('the thickest pork strip')+' Move to a clean plate.','The pork strips are browned and cooked through.',['Board','Knife','Frying pan','Food thermometer']),
      task('Finish the onion gravy and fill','onion gravy-granules water frozen-peas vegetable-oil','Cook the onion in the remaining oil for 7 minutes. Make the gravy with the measured boiling water and granules, adjusting to the packet directions if needed. Stir it into the onions. Cook the peas according to the packet. Cut the pudding into one piece per person, add pork and peas and spoon over a little gravy before folding.','The wraps are filled and the gravy is ready for dipping.',['Frying pan','Jug','Saucepan','Knife'])
    ], {oven:true});

  add('Pork','bacon-mushroom-pea-frittata','Bacon, mushroom and pea frittata',35,
    'A golden baked omelette with bacon, peas, mushrooms and cheddar.',
    'Frying the mushrooms first keeps the egg mixture from becoming watery.',
    [['back-bacon',6],['mushrooms',200],['frozen-peas',150],['eggs',7],['cheddar',95],['olive-oil',1]],
    'mushrooms cheddar', [
      task('Cook the bacon, mushrooms and peas','back-bacon mushrooms frozen-peas olive-oil','Heat the oven to 180°C fan. Cut the bacon into strips and fry in the oil in an ovenproof pan over medium heat for 5–6 minutes. Add mushrooms for 6 minutes, then peas for 3 minutes.','The bacon is fully cooked and the mushroom liquid has evaporated.',['Oven','Ovenproof frying pan','Board','Knife']),
      task('Add the eggs and cheddar','eggs cheddar','Beat the eggs and stir in the grated cheddar. Pour over the bacon, mushrooms and peas and cook on low for 3 minutes, without stirring.','The egg begins to set around the edges.',['Bowl','Fork','Ovenproof frying pan']),
      task('Finish in the oven','eggs','Bake for 12–16 minutes until the centre is set. '+probe('the frittata without touching the base of the pan')+' Let it stand for 3 minutes before slicing.','The middle is firm without any runny egg.',['Oven','Oven gloves','Food thermometer','Knife'])
    ], {oven:true});

  add('Pork','pork-cabbage-sesame-fried-rice','Pork, cabbage and sesame fried rice',30,
    'Hot wok-fried rice with pork strips, cabbage, egg and spring onions.',
    'Quick frying keeps the cabbage crisp and the sesame oil gives the rice a toasted flavour.',
    [['pork-strips',450],['cooked-rice',2],['cabbage',220],['spring-onions',4],['eggs',2],['soy-sauce',2],['sesame-oil',1,'tsp'],['vegetable-oil',1]],
    'cabbage spring-onions', [
      task('Cook the pork strips','pork-strips vegetable-oil','Heat half the oil in a wide frying pan. Fry the pork over medium-high heat for 7–9 minutes, turning often. '+probe('the thickest strip')+' Transfer to a clean plate.','The pork is browned and cooked through.',['Frying pan','Tongs','Food thermometer']),
      task('Fry the cabbage and scramble the eggs','cabbage eggs vegetable-oil','Heat the remaining oil. Fry the cabbage for 3 minutes, then push it to one side. Beat the eggs in a bowl and pour them into the clear side. Stir until set.','The cabbage is crisp and the egg is set.',['Frying pan','Bowl','Spatula']),
      task('Heat the rice and finish','cooked-rice pork-strips soy-sauce sesame-oil spring-onions','Break up the rice pouches and add the rice to the pan. Fry according to the pack until steaming hot throughout. Stir in the cooked pork, soy sauce, sesame oil and spring onions and serve immediately.','The grains are separate and the whole dish is hot.',['Frying pan','Spatula'])
    ]);

  add('Pork','pork-leek-mushroom-puff-pie','Pork, leek and mushroom puff pastry pie',110,
    'A creamy pork shoulder pie with soft leeks, mushrooms and flaky pastry.',
    'Slow simmering softens the pork before the filling goes under the pastry.',
    [['pork-shoulder',620],['olive-oil',1],['leeks',240],['mushrooms',200],['plain-flour',25,'g'],['chicken-stock',360],['creme-fraiche',100],['dried-thyme',1],['puff-pastry',320],['eggs',1]],
    'leeks mushrooms', [
      task('Brown and braise the pork','pork-shoulder olive-oil leeks mushrooms plain-flour chicken-stock dried-thyme',rawBoard+' Cut into 3 cm cubes. '+cleanBoard+' Brown in the oil over medium-high heat. Add the leeks and mushrooms and cook for 6 minutes. Stir in the flour for 1 minute. Gradually add stock and thyme. Cover and simmer gently for 50–60 minutes. '+probe('the largest piece of pork'),'The pork is cooked through and pulls apart with a fork.',['Board','Knife','Heavy saucepan with lid','Food thermometer']),
      task('Finish and top the pie','creme-fraiche puff-pastry eggs','Heat the oven to 190°C fan. Stir the crème fraîche into the thick filling and spoon it into a baking dish. Set the pastry over the top, press to seal and cut a small steam slit. Brush with beaten egg, then discard the remaining egg wash and clean the brush.','The pastry covers the dish and has a central vent.',['Oven','Baking dish','Knife','Pastry brush']),
      task('Bake the pie','puff-pastry','Bake for 25–30 minutes until the top is raised and golden and the filling is steaming hot. Stand for 5 minutes before serving.','The pastry has crisp edges and the filling is bubbling.',['Oven','Oven gloves'])
    ], {oven:true});

  add('Lamb','lamb-white-bean-herb-casserole','Lamb, white bean and herb casserole',115,
    'Slow-simmered lamb and cannellini beans with thyme, carrots and crusty bread.',
    'Add the beans late to keep them intact while the lamb braises.',
    [['diced-lamb',600],['cannellini-beans',1],['onion',1],['carrots',240,'g'],['celery',2],['olive-oil',1],['chicken-stock',450],['dried-thyme',2],['bread',240]],
    'onion carrots celery cannellini-beans', [
      task('Brown the lamb and soften the roots','diced-lamb onion carrots celery olive-oil','Heat the oil over medium-high heat. Brown the lamb in batches for 5 minutes each. Set it aside. Soften the diced onion, sliced carrots and celery in the same pan for 7 minutes.','The onion is soft and the lamb has colour.',['Heavy saucepan','Tongs','Wooden spoon']),
      task('Braise the lamb','diced-lamb chicken-stock dried-thyme','Add the lamb, stock and thyme, cover and simmer very gently for 75–85 minutes, until a fork goes into the largest piece easily. '+probe('the largest piece of lamb'),'The lamb is cooked through and fork-tender.',['Heavy saucepan with lid','Food thermometer']),
      task('Add the beans and serve','cannellini-beans bread','Stir the drained and rinsed beans into the stew and simmer uncovered for 8 minutes. '+adjustSeasoning+' Slice the bread and serve alongside.','The beans are hot and still mostly whole.',['Saucepan','Board','Bread knife','Clean tasting spoon'])
    ]);

  add('Lamb','cumin-lamb-carrot-pilaf','Cumin lamb and carrot pilaf',90,
    'A one-pot rice supper with tender lamb, ribbons of carrot and toasted cumin.',
    'The rice absorbs the lamb stock as it steams under the lid.',
    [['diced-lamb',550],['carrots',240,'g'],['onion',1],['garlic',3],['olive-oil',1],['ground-cumin',2],['rice',280],['chicken-stock',700],['fresh-parsley',15,'g']],
    'carrots onion garlic fresh-parsley', [
      task('Brown the lamb and season the vegetables','diced-lamb onion carrots garlic olive-oil ground-cumin','Brown the lamb in the oil over medium-high heat. Move it to a plate and soften the onion and carrot sticks over medium heat for 6 minutes. Stir in garlic and cumin for 1 minute.','The onions are soft and the cumin smells fragrant.',['Heavy saucepan','Tongs','Wooden spoon']),
      task('Braise the lamb','diced-lamb chicken-stock','Return the lamb and add about two thirds of the stock. Cover and simmer gently for 45–55 minutes, until tender. '+probe('the largest piece of lamb'),'The lamb is cooked through and tender.',['Saucepan with lid','Food thermometer']),
      task('Steam the rice in the lamb stock','rice chicken-stock fresh-parsley','Rinse the rice, add it to the pan and pour in the remaining stock. Simmer covered on low for 15 minutes. Turn off the heat and rest for 5 minutes. If the rice is firm and the pan is dry, add hot water a tablespoon at a time and cook a little longer. Fluff up and add parsley.','The rice is tender and has absorbed the stock.',['Sieve','Saucepan lid','Fork'])
    ], {prep:{carrots:'Peel and cut into thin sticks.'}});

  add('Lamb','harissa-lamb-steaks-roast-squash','Harissa lamb steaks with roast squash',50,
    'Spicy lamb leg steaks with cumin-roasted squash and lemon yoghurt.',
    'Harissa browns onto the steak, and the sweet squash keeps the heat in balance.',
    [['lamb-leg-steak',550],['harissa-paste',1],['butternut-squash',680],['red-onion',1],['olive-oil',2],['ground-cumin',1],['greek-yoghurt',140],['lemon',1]],
    'butternut-squash red-onion', [
      task('Roast the squash and onion','butternut-squash red-onion olive-oil ground-cumin','Heat the oven to 200°C fan. Toss the cut squash and thick onion wedges with half the oil and cumin. Roast for 30–35 minutes, turning halfway.','The squash is soft with browned edges.',['Oven','Baking tray','Board','Knife']),
      task('Cook the harissa lamb','lamb-leg-steak harissa-paste olive-oil','Coat the chilled whole leg steaks in harissa and wash your hands. Heat the remaining oil over medium-high heat. Start with 4 minutes on each side, then lower the heat if needed. '+probe('the thickest steak')+' Transfer the cooked steaks to a clean, warm plate. Rest for 5 minutes. Start the resting timer, then move on to make the lemon yoghurt.','The steaks are fully cooked and lightly charred outside.',['Frying pan','Tongs','Food thermometer','Clean plate']),
      task('Make the lemon yoghurt','greek-yoghurt lemon','Squeeze the lemon into a bowl. Mix 1 tsp of the juice into the yoghurt and taste. Add more half a teaspoon at a time if wanted. Wait until the steaks’ resting timer has ended and the squash is tender, then serve with the yoghurt.','The yoghurt is mildly tangy.',['Bowl','Spoon'])
    ], {oven:true,prep:{'red-onion':'Peel and cut into wedges.','lamb-leg-steak':'Use whole boneless leg steaks and keep chilled until their cooking step.'}});

  add('Lamb','lamb-feta-roasted-pepper-burgers','Lamb and feta burgers with roasted peppers',35,
    'Pan-fried lamb and feta burgers in toasted buns with roasted red pepper and salad.',
    'Crumbled feta seasons the lamb from inside the patties.',
    [['lamb-mince',500],['feta',80],['dried-oregano',1],['breadcrumbs',30],['olive-oil',1],['burger-buns',4],['roasted-peppers',140],['salad-leaves',100]],
    'feta roasted-peppers salad-leaves', [
      task('Mix and shape the burgers','lamb-mince feta dried-oregano breadcrumbs','Mix the cold mince with the feta, oregano and breadcrumbs. Shape one patty per person, about 2 cm thick. '+rawMince,'The patties are even so they cook at a similar rate.',['Mixing bowl']),
      task('Pan-fry the burgers','lamb-mince olive-oil','Heat the oil over medium heat. Fry the patties for about 6 minutes on each side. '+probe('the thickest burger, inserting the probe from the side'),'The patties have a browned crust and are fully cooked.',['Frying pan','Spatula','Food thermometer']),
      task('Toast the buns and assemble','burger-buns roasted-peppers salad-leaves','Split the buns and toast cut-side down in a dry pan for 1 minute. Add the salad, cooked burgers and drained pepper strips.','The buns are warm and the peppers are well drained.',['Bread knife','Frying pan','Tongs'])
    ]);

  add('Lamb','lamb-red-lentil-chickpea-soup','Lamb, red lentil and chickpea soup',55,
    'A tomato-based lamb soup with red lentils, chickpeas and warm spices.',
    'Red lentils soften into the broth while the chickpeas add texture.',
    [['lamb-mince',400],['red-lentils',120],['chickpeas',1],['onion',1],['carrots',180,'g'],['olive-oil',1],['ras-el-hanout',2],['chopped-tomatoes',1,'tin'],['veg-stock',850],['fresh-coriander',0.5]],
    'onion carrots chickpeas fresh-coriander', [
      task('Soften the vegetables and brown the lamb','lamb-mince onion carrots olive-oil ras-el-hanout','Heat the oil and stir the onion and diced carrots over medium heat for 6 minutes. Add the mince, break it up and brown for 8 minutes. Stir in the spice blend for 1 minute.','The lamb has browned and the spices are fragrant.',['Large saucepan','Wooden spoon']),
      task('Simmer the soup','red-lentils chickpeas chopped-tomatoes veg-stock lamb-mince','Rinse the lentils and drain and rinse the tinned chickpeas. Add both to the pan with the tomatoes and stock. Simmer gently for 22–25 minutes, stirring occasionally. '+probe('the centre of the soup, keeping the probe off the pan'),'The lentils are tender and the soup is hot throughout.',['Sieve','Saucepan','Food thermometer']),
      task('Finish with coriander','fresh-coriander','Stir most of the chopped coriander through the soup. Ladle into bowls and sprinkle the rest on top.','The soup pours from a ladle and is ready to eat.',['Ladle','Bowls'])
    ], {prep:{carrots:'Peel and finely dice.',chickpeas:'Drain and rinse the tinned chickpeas.'}});

  add('Lamb','lamb-pepper-skewers-mint-yoghurt','Lamb and pepper skewers with mint yoghurt',45,
    'Roasted lamb and pepper skewers served with mint yoghurt and warm flatbreads.',
    'Lemon and oregano give the lamb a fresh flavour that works with the mint.',
    [['lamb-leg-steak',550],['peppers',2],['red-onion',1],['olive-oil',1],['dried-oregano',1],['lemon',1],['greek-yoghurt',145],['fresh-mint',10,'g'],['flatbreads',4]],
    'peppers red-onion fresh-mint', [
      task('Make the mint yoghurt','greek-yoghurt fresh-mint lemon','Stir the mint and 1 tsp of squeezed lemon juice into the yoghurt. Refrigerate it while you prepare the skewers. Keep the remaining juice for the lamb.','The mint is evenly mixed into the yoghurt.',['Bowl','Spoon']),
      task('Thread and roast the skewers','lamb-leg-steak peppers red-onion olive-oil dried-oregano lemon','Heat the oven to 210°C fan. '+rawBoard+' Cut the lamb into 2.5 cm cubes and coat with the oil, oregano and remaining lemon juice. Thread onto metal skewers with the pepper and onion chunks. '+cleanBoard+' Roast for 15–19 minutes, turning halfway. '+probe('the largest piece, avoiding the metal skewer'),'The lamb and vegetables are cooked through and lightly browned.',['Oven','Board','Knife','Metal skewers','Tongs','Food thermometer']),
      task('Warm the flatbreads','flatbreads','Warm the breads according to the packet. Slide the meat and vegetables off the hot skewers with tongs and serve with the mint yoghurt.','The flatbreads are soft and ready to fill.',['Oven','Tongs'])
    ], {appliances:['oven'],prep:{peppers:'Deseed and cut into 3 cm squares.','red-onion':'Peel and cut into wide wedges through the root, then halve the wedges across.'}});

  add('Lamb','lamb-carrot-parsnip-dumpling-stew','Lamb and root vegetable stew with herb dumplings',120,
    'Tender lamb, carrots and parsnips with soft, thyme-scented dumplings.',
    'The dumplings steam under the lid and soak up the lamb broth.',
    [['diced-lamb',620],['onion',1],['carrots',260,'g'],['parsnips',250],['olive-oil',1],['beef-stock',700],['self-raising-flour',155],['butter',55],['milk',80],['dried-thyme',1]],
    'onion carrots parsnips', [
      task('Brown and simmer the lamb and roots — 75–85 minutes','diced-lamb onion carrots parsnips olive-oil beef-stock','Heat the oil over medium-high heat and brown the lamb in batches. Stir in the onion and roots over medium heat for 6 minutes. Add the stock. Cover and simmer gently for 75–85 minutes until the lamb is tender. Start the simmer timer. Move to preparing dumplings when roughly 10–15 minutes remain, or the lamb is nearly tender, rather than at the start of the long simmer. There is no rush: keep the lamb gently simmering until it is tender and the dumplings are prepared. '+probe('the largest piece'),'The lamb is cooked through, tender enough to pierce easily with a fork, and the initial simmer is finished.',['Heavy saucepan with lid','Wooden spoon','Food thermometer']),
      task('Prepare the dumplings near the end of the lamb simmer','self-raising-flour butter milk dried-thyme','When about 10–15 minutes remain on the lamb simmer timer, rub the cold butter into the flour and thyme until crumbly. Stir in the milk with a spoon just until the dough comes together. Keep it in the bowl. Do NOT add the dough until the lamb has finished its 75–85-minute simmer and is tender.','The soft, slightly sticky dumpling dough is ready but remains in its bowl.',['Bowl','Spoon']),
      task('Add and steam the dumplings — 16–18 minutes','self-raising-flour','Once the lamb is cooked through and tender, '+adjustSeasoning+' Use two spoons to drop two spoonfuls of dough per person onto the gently simmering stew. Cover with the lid and start a separate 16–18-minute dumpling timer. Split a dumpling to check it is fluffy and has no wet dough inside before serving.','The dumplings are cooked in the centre with no wet dough.',['Saucepan lid','Two spoons','Clean tasting spoon'])
    ], {prep:{butter:'Keep the butter cold until making the dumplings.'}});

  add('Lamb','lamb-broccoli-sesame-noodles','Sesame lamb and broccoli noodle stir-fry',30,
    'Strips of lamb tossed with broccoli, ginger and sesame egg noodles.',
    'Ginger and light soy season the lamb, while a little sesame oil gives it a toasted finish.',
    [['lamb-leg-steak',500],['broccoli',300,'g'],['noodles',260],['garlic',2],['fresh-ginger',18],['soy-sauce',2],['sesame-oil',1,'tsp'],['vegetable-oil',1],['spring-onions',3]],
    'broccoli garlic fresh-ginger spring-onions', [
      task('Cook and drain the noodles','noodles','Cook the noodles according to their packet. When they are tender, drain them into a colander in the sink and leave them there while you prepare the lamb and broccoli.','The noodles are tender and the excess water has drained away.',['Saucepan','Colander']),
      task('Stir-fry the lamb and broccoli','lamb-leg-steak broccoli garlic fresh-ginger vegetable-oil',rawBoard+' Slice the lamb across the grain into 1 cm strips. '+cleanBoard+' Fry over medium-high heat in the oil for 5 minutes, turning often. Add the broccoli for 3 minutes and the garlic and ginger for 1 minute. '+probe('the thickest strip'),'The lamb is cooked through and the broccoli is bright green.',['Board','Knife','Wok','Tongs','Food thermometer']),
      task('Toss with the noodles and season','soy-sauce sesame-oil spring-onions','Add the cooked noodles, soy sauce and sesame oil and toss over medium heat for 2 minutes. Scatter over the spring onions.','Everything is coated and steaming hot.',['Wok','Tongs'])
    ], {prep:{'lamb-leg-steak':'Keep whole boneless lamb leg steaks chilled until you cut them into strips.'}});

  add('Lamb','slow-lamb-rosemary-potatoes','Slow-cooker rosemary lamb with potatoes and leeks',505,
    'A herby slow-cooker lamb supper with potatoes, leeks and carrots in its own broth.',
    'Rosemary seasons the potatoes as the lamb cooks slowly above them.',
    [['diced-lamb',650],['potatoes',600],['leeks',220],['carrots',240,'g'],['garlic',3],['dried-rosemary',1],['chicken-stock',350],['dijon-mustard',1,'tsp']],
    'potatoes leeks carrots garlic', [
      task('Layer the potatoes and carrots','potatoes carrots leeks garlic',slowSetup+' Put the potatoes and carrots in the bottom of the slow cooker. Spread the leeks and garlic on top.','The vegetables are in the cooker.',['Slow cooker and manual']),
      task('Load and cook on LOW','diced-lamb dried-rosemary chicken-stock','Place the raw diced lamb on the vegetables. Wash your hands thoroughly with soap and water. Sprinkle over the rosemary and pour in the stock. Fit the lid and cook on LOW for 7–8 hours. '+probe('the thickest piece of lamb')+' Check the potatoes and carrots with a fork. If still firm, cover and continue on LOW until tender.','The lamb and root vegetables are tender.',['Slow cooker','Fork','Food thermometer']),
      task('Finish the broth with mustard','dijon-mustard','Spoon some hot broth into a cup, stir in the mustard and return it to the cooker. Stir gently so the potatoes stay whole. Serve in bowls with the broth.','The mustard is mixed through and the meal is steaming hot.',['Cup','Ladle'])
    ], {slow:true});

  add('Lamb','coconut-lamb-spinach-curry','Coconut lamb and spinach curry',115,
    'Tender lamb in a coconut and turmeric curry with spinach and flatbreads.',
    'Turmeric and ginger make the mild coconut sauce warming and aromatic.',
    [['diced-lamb',620],['onion',1],['garlic',3],['fresh-ginger',20],['olive-oil',1],['turmeric',1],['ground-cumin',1],['coconut-milk',1,'tin'],['veg-stock',200],['baby-spinach',130],['lime',1],['flatbreads',4]],
    'onion garlic fresh-ginger baby-spinach', [
      task('Brown the lamb and soften the onion','diced-lamb onion garlic fresh-ginger olive-oil turmeric ground-cumin','Brown the lamb over medium-high heat in the oil. Lower to medium heat and soften the onion for 6 minutes. Add the garlic, ginger and spices for 1 minute.','The onion is soft and the pan smells of toasted spices.',['Heavy saucepan','Tongs','Wooden spoon']),
      task('Braise the curry','coconut-milk veg-stock diced-lamb','Stir in the coconut milk and stock. Cover and simmer very gently for 75–85 minutes, stirring occasionally, until the lamb is tender. '+probe('the largest piece of lamb'),'The lamb is cooked through and easily pierced.',['Saucepan with lid','Food thermometer']),
      task('Stir in the spinach and finish','baby-spinach lime flatbreads','Wilt the spinach in the curry for 2 minutes. Stir 1 tsp of lime juice into the sauce and taste before adding more. Warm the flatbreads in a dry pan as directed on the packet.','The spinach is tender and the flatbreads are warm.',['Frying pan','Spoon'])
    ], {tags:['Curry']});

  add('Lamb','lamb-raisin-rice-stuffed-peppers','Spiced lamb and raisin stuffed peppers',55,
    'Roast peppers filled with cinnamon lamb, rice, raisins and parsley.',
    'Small amounts of sweet raisin and cinnamon give the lamb filling a warm spice flavour.',
    [['lamb-mince',430],['peppers',4],['rice',160],['onion',1],['garlic',2],['olive-oil',1],['ground-cinnamon',0.5],['ground-cumin',1],['raisins',35],['tomato-puree',2],['fresh-parsley',15,'g']],
    'peppers onion garlic fresh-parsley', [
      task('Roast the pepper halves and cook the rice','peppers olive-oil rice','Heat the oven to 200°C fan. Cut the peppers in half lengthways and remove the seeds. Brush with half the oil and roast for 15 minutes. Cook the rice according to the packet while the peppers roast.','The peppers are slightly softened and the rice is tender.',['Oven','Baking tray','Knife','Saucepan']),
      task('Cook the lamb filling','lamb-mince onion garlic olive-oil ground-cinnamon ground-cumin raisins tomato-puree','Soften the onion in the remaining oil for 5 minutes. Brown the mince for 8–10 minutes, breaking it apart. Stir in garlic, spices, raisins and purée for 3 minutes. '+probe('a mound of the mince, keeping the probe off the pan')+' Stir in the hot rice.','The lamb is cooked through and the filling is easy to scoop.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Fill and finish the peppers','peppers fresh-parsley','Fill the hot pepper halves. Return to the oven for 8 minutes, until the peppers are tender. Sprinkle with chopped parsley.','The pepper halves hold together and the filling is hot.',['Oven','Oven gloves','Spoon'])
    ], {oven:true,prep:{peppers:'Halve lengthways and remove the seeds.'}});

  add('Lamb','lamb-black-bean-nachos','Smoky lamb and black bean nachos',35,
    'Crisp baked tortilla triangles with smoky lamb, beans, cheddar and lime yoghurt.',
    'The tortillas crisp separately before you pile the hot filling on top.',
    [['lamb-mince',420],['tortillas',6],['olive-oil',1],['smoked-paprika',2],['ground-cumin',1],['black-beans',1,'tins'],['tomato-puree',1],['cheddar',110],['greek-yoghurt',110],['lime',1]],
    'black-beans cheddar', [
      task('Bake the tortilla triangles','tortillas olive-oil','Heat the oven to 190°C fan. Cut the tortillas into triangles, brush lightly with oil and bake in a single layer for 7–10 minutes.','The edges are golden and the triangles crisp as they cool.',['Oven','Board','Knife','Baking trays']),
      task('Cook the smoky lamb and beans','lamb-mince smoked-paprika ground-cumin black-beans tomato-puree','Brown the lamb for 8–10 minutes over medium-high heat, breaking it apart. Remove excess fat with a spoon if it pools. Add the spices, drained beans and purée and cook for 4 minutes. '+probe('a mound of mince, keeping the probe off the pan'),'The lamb is hot throughout and the filling is thick.',['Frying pan','Spoon','Food thermometer']),
      task('Melt the cheese and finish','cheddar greek-yoghurt lime','Put the crisp tortillas in an ovenproof dish and spoon the lamb and cheese over the top. Bake for 5 minutes to melt the cheese. Stir 1 tsp of lime juice into the yoghurt and serve it on the side.','The cheese has melted and there are still crisp tortilla edges.',['Ovenproof dish','Oven','Bowl','Spoon'])
    ], {oven:true});

  add('Lamb','lamb-feta-oregano-pasta-bake','Lamb, feta and oregano pasta bake',55,
    'Chunky pasta in a lamb and tomato sauce with spinach and a crumbled feta top.',
    'Feta gives a salty finish and browns at the tips under the oven heat.',
    [['lamb-mince',450],['pasta',300],['onion',1],['garlic',2],['dried-oregano',2],['passata',550],['baby-spinach',100],['feta',120]],
    'onion garlic baby-spinach feta', [
      task('Cook the pasta briefly','pasta','Heat the oven to 190°C fan. Boil the pasta for 2 minutes less than the packet time, then drain.','The pasta is still a little firm and will finish in the oven.',['Oven','Saucepan','Colander']),
      task('Make the lamb sauce','lamb-mince onion garlic dried-oregano passata baby-spinach','Brown the lamb over medium-high heat for 8 minutes, pressing clumps apart. Lower to medium heat and add the onion for 5 minutes. Stir in the garlic, oregano and passata. Simmer for 10 minutes. '+probe('a mound of sauce, keeping the probe off the pan')+' Fold in the spinach for 2 minutes.','The lamb is cooked through and the spinach has wilted.',['Deep frying pan','Wooden spoon','Food thermometer']),
      task('Bake with feta','feta pasta','Stir in the drained pasta. Spoon into a baking dish and crumble the feta over. Bake for 15–18 minutes until bubbling and the pasta is tender.','The feta has lightly browned and the pasta is hot throughout.',['Baking dish','Oven','Oven gloves'])
    ], {oven:true});

  add('Lamb','lamb-steak-chickpea-tomato-ragout','Lamb steaks with tomato and chickpea ragout',35,
    'Seared lamb steaks over a quick tomato, chickpea and parsley stew.',
    'The chickpea ragout makes a hearty side and soaks up the lamb juices.',
    [['lamb-leg-steak',550],['onion',1],['garlic',3],['olive-oil',2],['chopped-tomatoes',1,'tin'],['chickpeas',1],['dried-rosemary',1],['fresh-parsley',15,'g']],
    'onion garlic chickpeas fresh-parsley', [
      task('Simmer the chickpea ragout','onion garlic olive-oil chopped-tomatoes chickpeas dried-rosemary','Soften the onion in half the oil over medium heat for 6 minutes. Stir in the garlic and rosemary, add the tomatoes and drained chickpeas and simmer for 14–16 minutes.','The chickpeas are hot and the tomato sauce is thick.',['Saucepan','Sieve','Wooden spoon']),
      task('Cook the lamb steaks','lamb-leg-steak olive-oil','Heat the remaining oil in a separate pan over medium-high heat. Begin with 4 minutes each side, then lower the heat and cook longer if needed. '+probe('the thickest steak')+' Lift onto a clean, warm plate. Rest for 5 minutes. Start the resting timer, then move on to finish the ragout.','The steaks are cooked through and have a browned crust.',['Frying pan','Tongs','Food thermometer','Clean plate']),
      task('Finish the ragout','fresh-parsley','Fold the chopped parsley through the ragout. Once the steaks’ resting timer has ended, serve them on top.','The ragout is hot and the parsley is freshly added.',['Spoon','Plates'])
    ], {prep:{'lamb-leg-steak':'Keep whole boneless leg steaks chilled until needed.',chickpeas:'Drain and rinse the tinned chickpeas.'}});

  add('Lamb','crispy-lamb-cutlets-mustard-lemon','Crispy lamb cutlets with mustard and lemon',40,
    'Thin crumbed lamb cutlets with boiled new potatoes and a bright lemon finish.',
    'A smear of mustard under the crumb adds sharpness to the crisp coating.',
    [['lamb-leg-steak',550],['plain-flour',45,'g'],['eggs',2],['breadcrumbs',95],['dijon-mustard',1],['vegetable-oil',2],['baby-potatoes',650],['lemon',1],['salad-leaves',100]],
    'baby-potatoes salad-leaves', [
      task('Boil the potatoes','baby-potatoes','Cook the halved potatoes in simmering water for 12–15 minutes until tender, then drain.','A knife slides into the potatoes easily.',['Saucepan','Colander']),
      task('Coat the lamb cutlets','lamb-leg-steak plain-flour eggs breadcrumbs dijon-mustard',rawBoard+' Use boneless leg steaks no more than 1 cm thick, slicing thicker pieces horizontally first. Coat lightly in flour, spread thinly with mustard, dip in beaten egg and press into the breadcrumbs. Discard leftover coating and '+cleanBoard.toLowerCase(),'The pieces are thin, evenly coated and ready to fry.',['Board','Knife','Three shallow dishes']),
      task('Fry the cutlets and serve','vegetable-oil lamb-leg-steak lemon salad-leaves','Heat the oil over medium heat. Fry in batches for about 4–5 minutes on each side. '+probe('the thickest cutlet, inserting the probe from the side')+' Serve the cooked cutlets with the potatoes, salad leaves and lemon wedges.','The coating is golden and the lamb is cooked through.',['Frying pan','Tongs','Food thermometer','Clean board'])
    ], {prep:{'lamb-leg-steak':'Use boneless leg steaks and keep chilled until coating.'}});

  add('Turkey','turkey-basil-tomato-skillet','Turkey, basil and cherry tomato skillet',30,
    'Quick turkey breast pieces with soft cherry tomatoes, basil and crusty bread.',
    'The burst tomatoes and their juices make a light sauce for the lean turkey.',
    [['turkey-breast',550],['cherry-tomatoes',330],['garlic',3],['olive-oil',1],['dried-basil',1],['chicken-stock',100],['baby-spinach',100],['bread',240]],
    'cherry-tomatoes garlic baby-spinach', [
      task('Brown the turkey','turkey-breast olive-oil',rawBoard+' Cut the turkey into even 2 cm pieces. '+cleanBoard+' Heat the oil over medium-high heat and fry for 6–8 minutes, turning often.','The turkey is browned and will finish cooking in the sauce.',['Board','Knife','Frying pan','Tongs']),
      task('Make the tomato pan sauce','cherry-tomatoes garlic dried-basil chicken-stock turkey-breast','Add the halved tomatoes, garlic, basil and stock. Simmer for 6–8 minutes, pressing a few tomatoes gently with a spoon. '+probe('the largest piece of turkey'),'The tomatoes have softened and the turkey is cooked through.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Wilt the spinach and serve','baby-spinach bread','Fold the spinach into the pan and stir for 2 minutes. Slice the bread and serve it with the turkey skillet.','The spinach has wilted and the sauce is ready for dipping.',['Frying pan','Clean board','Bread knife'])
    ], {prep:{'cherry-tomatoes':'Wash and halve the tomatoes.'}});

  add('Turkey','coconut-lime-turkey-rice','Coconut and lime turkey curry with rice',35,
    'Turkey breast, peppers and spinach in a mild coconut curry sauce.',
    'Fresh lime brightens the sauce after the turkey finishes poaching.',
    [['turkey-breast',550],['curry-paste',2,'tbsp','Mild Thai green curry paste'],['coconut-milk',1,'tin'],['red-pepper',1],['baby-spinach',100],['lime',1],['olive-oil',1],['rice',260]],
    'red-pepper baby-spinach', [
      task('Start the rice and fry the pepper','rice red-pepper olive-oil curry-paste','Cook the rice following the packet instructions. Meanwhile, fry the pepper in the oil over medium heat for 4 minutes, then stir in the curry paste for 1 minute.','The pepper is softening and the paste smells fragrant.',['Saucepan','Frying pan','Wooden spoon']),
      task('Poach the turkey in the curry','turkey-breast coconut-milk',rawBoard+' Cut the turkey into 2 cm pieces. '+cleanBoard+' Add the coconut milk to the pepper pan, bring to a simmer and add the turkey. Simmer gently for 10–14 minutes. '+probe('the largest piece of turkey'),'The turkey is cooked through and the sauce gently bubbles.',['Board','Knife','Deep frying pan','Food thermometer']),
      task('Finish with spinach and lime','baby-spinach lime','Stir in the spinach for 2 minutes. Squeeze the lime into a bowl and add 1 tsp of juice. Taste and add more if needed. Spoon over the cooked rice.','The spinach is wilted and the sauce tastes lightly tangy.',['Bowl','Spoon'])
    ], {tags:['Curry']});

  add('Turkey','oven-crispy-turkey-cutlets','Oven-crisp turkey cutlets with cucumber salad',45,
    'Thin turkey breast cutlets with crisp oven-baked crumbs and a lemon cucumber salad.',
    'Toasting the crumbs first gives the cutlets a deeper colour without overcooking the turkey.',
    [['turkey-breast',560],['breadcrumbs',95],['plain-flour',45,'g'],['eggs',2],['olive-oil',1],['cucumber',1],['tomatoes',3],['lemon',1],['greek-yoghurt',130],['pitta-breads',4]],
    'cucumber tomatoes', [
      task('Make the cucumber salad and toast the crumbs','cucumber tomatoes lemon greek-yoghurt breadcrumbs olive-oil','Heat the oven to 200°C fan. Mix diced cucumber and tomatoes with yoghurt and 1 tsp of squeezed lemon juice. Toss the crumbs with oil and bake spread out on a tray for 4–6 minutes until lightly golden.','The salad is chilled and the crumbs are golden.',['Oven','Bowl','Baking tray']),
      task('Coat the turkey cutlets','turkey-breast plain-flour eggs breadcrumbs',rawBoard+' Slice the turkey breast into pieces about 1 cm thick. Put flour, beaten egg and toasted crumbs in separate dishes. Dip the cutlets in flour, egg and then crumbs, and transfer to a clean lined tray. Discard any unused coating. '+cleanBoard,'Each cutlet has an even coat of crumbs.',['Board','Knife','Three shallow dishes','Baking tray']),
      task('Bake and assemble','turkey-breast pitta-breads','Bake for 14–18 minutes, turning halfway. '+probe('the thickest cutlet, inserting the probe from the side')+' Warm the pittas following the packet and serve with the cutlets and cucumber salad.','The cutlets are crisp and the turkey is cooked through.',['Oven','Tongs','Food thermometer'])
    ], {appliances:['oven']});

  add('Turkey','turkey-cashew-black-bean-stir-fry','Turkey and cashew black bean stir-fry',30,
    'Turkey breast strips, broccoli and cashews tossed with black bean sauce and noodles.',
    'The cashews go in at the end so they stay crisp.',
    [['turkey-breast',500],['broccoli',300,'g'],['egg-noodles',250],['black-bean-sauce',4],['fresh-ginger',18],['spring-onions',3],['cashews',55],['vegetable-oil',1]],
    'broccoli fresh-ginger spring-onions', [
      task('Prepare the noodles and toast the cashews','egg-noodles cashews','Cook the noodles according to the packet and drain. Shake the cashews in a dry pan over medium heat for 2–3 minutes until lightly coloured. Set aside.','The cashews are toasted and the noodles are tender.',['Saucepan','Colander','Frying pan']),
      task('Stir-fry the turkey and broccoli','turkey-breast broccoli vegetable-oil fresh-ginger',rawBoard+' Slice the turkey into 1 cm strips. '+cleanBoard+' Heat the oil over medium-high heat and fry the strips for 7–9 minutes, turning. Add the broccoli and ginger and fry for 3 minutes.','The broccoli is bright green and the turkey is close to cooked.',['Board','Knife','Wok','Tongs']),
      task('Sauce and finish the noodles','black-bean-sauce turkey-breast egg-noodles spring-onions cashews','Stir in the black bean sauce and cook for 2 minutes. '+probe('the thickest strip')+' Toss in the cooked noodles until hot, then add the spring onions and toasted cashews.','The turkey is cooked through and the sauce coats the noodles.',['Wok','Tongs','Food thermometer'])
    ]);

  add('Turkey','turkey-mushroom-stroganoff','Turkey breast and mushroom stroganoff',35,
    'Turkey strips and browned mushrooms in a paprika and soured cream sauce over rice.',
    'Let the mushrooms colour before adding the stock for a more savoury sauce.',
    [['turkey-breast',550],['mushrooms',260],['onion',1],['garlic',2],['olive-oil',1],['sweet-paprika',2],['chicken-stock',170],['sour-cream',140],['rice',260]],
    'onion mushrooms garlic', [
      task('Start the rice and brown the turkey','rice turkey-breast olive-oil','Cook the rice as directed on the packet. '+rawBoard+' Cut the turkey into strips. '+cleanBoard+' Fry the turkey in the oil over medium-high heat for 6 minutes, turning regularly. Transfer to a plate to finish cooking in the sauce later.','The turkey is browned and the rice is cooking.',['Saucepan','Board','Knife','Frying pan','Tongs']),
      task('Make the mushroom sauce','mushrooms onion garlic sweet-paprika chicken-stock turkey-breast','Soften the onion in the turkey pan for 5 minutes. Add the mushrooms for 6 minutes until coloured. Stir in the garlic and paprika, then the stock. Return the turkey and simmer for 6–8 minutes. '+probe('the thickest turkey strip'),'The turkey is cooked through and the stock has reduced.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Finish with soured cream','sour-cream','Lower the heat and stir in the soured cream. Warm for 2 minutes without boiling. Serve over the drained rice.','The sauce is smooth and hot.',['Frying pan','Spoon'])
    ]);

  add('Turkey','turkey-broccoli-cheddar-turnovers','Turkey, broccoli and cheddar turnovers',60,
    'Flaky pastry pockets filled with turkey breast, broccoli and thick cheddar sauce.',
    'Keep the filling thick and let it cool before wrapping for crisp pastry.',
    [['turkey-breast',430],['broccoli',220,'g'],['olive-oil',1],['butter',20],['plain-flour',20,'g'],['milk',180],['cheddar',85],['puff-pastry',320],['eggs',1]],
    'broccoli cheddar', [
      task('Cook the turkey and broccoli','turkey-breast broccoli olive-oil',rawBoard+' Dice the turkey into 1.5 cm pieces. '+cleanBoard+' Fry in the oil for 7–9 minutes, turning. '+probe('the largest piece of turkey')+' Boil the small broccoli florets for 3 minutes and drain well.','The turkey is cooked through and the florets are just tender.',['Board','Knife','Frying pan','Saucepan','Colander','Food thermometer']),
      task('Make a thick cheese filling','butter plain-flour milk cheddar','Melt the butter over medium heat. Stir in flour for 1 minute, then whisk in the milk in small pours. Simmer for 3 minutes, add cheddar off the heat, then stir in the turkey and broccoli. Spread on a shallow plate to cool.','The filling is thick and no longer steaming.',['Saucepan','Whisk','Shallow plate']),
      task('Fill and bake the turnovers','puff-pastry eggs','Heat the oven to 190°C fan. Cut the pastry into one rectangle per person. Fill, fold and press the edges with a fork. Cut a small vent and brush with beaten egg. Discard unused egg wash. Bake for 22–25 minutes until golden and steaming hot inside.','The pastry is cooked on top and underneath.',['Oven','Baking tray','Knife','Fork','Pastry brush'])
    ], {oven:true});

  add('Turkey','turkey-sweet-potato-cottage-pie','Turkey and sweet potato cottage pie',65,
    'Turkey mince and vegetables under a browned sweet potato and cheddar mash.',
    'The sweet potato topping balances the thyme-scented turkey gravy.',
    [['turkey-mince',550],['sweet-potatoes',760],['onion',1],['carrots',180,'g'],['frozen-peas',150],['olive-oil',1],['plain-flour',20,'g'],['chicken-stock',340],['dried-thyme',1],['cheddar',70]],
    'sweet-potatoes onion carrots cheddar', [
      task('Boil and mash the sweet potatoes','sweet-potatoes','Peel and cut the sweet potatoes into chunks. Boil for 12–15 minutes, until soft. Drain well and mash.','The mash is smooth enough to spread.',['Saucepan','Colander','Masher']),
      task('Make the turkey and vegetable gravy','turkey-mince onion carrots frozen-peas olive-oil plain-flour chicken-stock dried-thyme','Heat the oven to 200°C fan. Soften the onion and small carrot cubes in the oil for 6 minutes. Add the turkey and brown for 8 minutes, breaking it apart. Stir in the flour and thyme, then gradually stir in the stock. Add the peas and simmer for 8 minutes. '+probe('a mound of mince, keeping the probe off the pan'),'The turkey is cooked through and the gravy is thick.',['Oven','Frying pan','Spoon','Food thermometer']),
      task('Top with mash and bake','cheddar','Spoon the filling into a baking dish. Spread the sweet potato mash over it and scatter the cheese on top. Bake for 20 minutes until golden and steaming hot at the centre.','The topping has browned and the edges are bubbling.',['Baking dish','Oven','Oven gloves'])
    ], {oven:true,prep:{'sweet-potatoes':'Peel and cut into even chunks.',carrots:'Peel and cut into 1 cm cubes.'}});

  add('Turkey','turkey-green-pepper-bean-chilli','Turkey and green pepper white bean chilli',40,
    'Turkey mince, green peppers and cannellini beans in a mild cumin and lime broth.',
    'White beans make this chilli creamy, and fresh lime gives it a clean finish.',
    [['turkey-mince',500],['peppers',2,'whole','Green peppers'],['onion',1],['garlic',3],['olive-oil',1],['ground-cumin',2],['dried-oregano',1],['chilli-flakes',0.25],['cannellini-beans',2],['chicken-stock',390],['lime',1],['greek-yoghurt',110]],
    'peppers onion garlic cannellini-beans', [
      task('Soften the peppers and brown the turkey','turkey-mince peppers onion garlic olive-oil ground-cumin dried-oregano chilli-flakes','Heat the oil over medium heat. Soften the onion and green peppers for 6 minutes. Add the turkey and break clumps apart. Brown for 8 minutes and stir in the garlic and spices for 1 minute.','The turkey has browned and the peppers have softened.',['Deep saucepan','Wooden spoon']),
      task('Simmer with the white beans','cannellini-beans chicken-stock turkey-mince','Add the drained beans and stock. Simmer for 12–15 minutes, then mash a few beans against the side of the pan to thicken the broth. '+probe('a mound of mince, keeping the probe off the pan'),'The broth lightly coats a spoon and the turkey is cooked through.',['Saucepan','Wooden spoon','Food thermometer']),
      task('Finish each bowl','lime greek-yoghurt','Add 1 tsp of lime juice and taste before adding more. Ladle into bowls and top with a spoonful of yoghurt.','The bowls have a gentle heat and a fresh lime finish.',['Ladle','Spoon'])
    ]);

  add('Turkey','turkey-red-lentil-ragu','Turkey and red lentil ragù with pasta',50,
    'Tomato pasta with turkey mince, finely diced vegetables and red lentils.',
    'Red lentils simmer into the sauce and give it body without extra cream.',
    [['turkey-mince',420],['red-lentils',110],['onion',1],['carrots',150,'g'],['celery',2],['olive-oil',1],['passata',500],['veg-stock',340],['italian-herbs',2],['pasta',300],['hard-cheese',45]],
    'onion carrots celery red-lentils', [
      task('Soften the vegetables and brown the turkey','turkey-mince onion carrots celery olive-oil','Heat the oil and cook the finely diced vegetables over medium heat for 8 minutes. Add turkey and brown it for 8 minutes, pressing large clumps apart.','The vegetables are soft and the turkey has browned.',['Deep saucepan','Wooden spoon']),
      task('Simmer the lentil ragù','red-lentils passata veg-stock italian-herbs turkey-mince','Rinse the lentils. Stir them into the pan with the passata, stock and herbs. Simmer gently for 20–24 minutes and stir regularly. '+probe('a mound of mince, keeping the probe off the pan'),'The lentils are soft and the sauce clings to a spoon.',['Sieve','Saucepan','Food thermometer']),
      task('Cook the pasta and finish','pasta hard-cheese','Cook the pasta according to the packet while the sauce simmers. Drain and toss it in the ragù. Scatter grated hard cheese over the plates.','The pasta is tender and coated in the hot sauce.',['Saucepan','Colander','Serving spoon'])
    ], {prep:{carrots:'Peel and finely dice.', 'red-lentils':'Rinse the lentils in a sieve before cooking.'}});

  add('Turkey','turkey-tikka-patties-pittas','Turkey tikka patties with cucumber pittas',30,
    'Quick griddled turkey tikka patties with crunchy cucumber and cool yoghurt.',
    'Tikka paste seasons the patties inside and gives their edges colour in the pan.',
    [['turkey-mince',500],['tikka-paste',2],['breadcrumbs',40],['olive-oil',1],['pitta-breads',4],['cucumber',0.5],['greek-yoghurt',140],['salad-leaves',100]],
    'cucumber salad-leaves', [
      task('Shape the tikka patties','turkey-mince tikka-paste breadcrumbs','Mix the turkey mince with tikka paste and breadcrumbs. Shape two small, flat patties per person. '+rawMince,'The patties are even and about 1.5 cm thick.',['Bowl']),
      task('Pan-fry the patties','turkey-mince olive-oil','Heat the oil over medium heat and fry for 5–6 minutes on each side. '+probe('the thickest patty, inserting the probe from the side'),'The patties are browned and cooked through.',['Frying pan','Spatula','Food thermometer']),
      task('Warm and fill the pittas','pitta-breads cucumber greek-yoghurt salad-leaves','Warm the pittas in a dry pan according to the packet. Split each one and fill with the salad, diced cucumber, cooked patties and yoghurt.','The bread is soft enough to open without splitting.',['Frying pan','Knife','Spoon'])
    ]);

  add('Turkey','turkey-orzo-courgette-boats','Turkey and orzo courgette boats',55,
    'Courgette halves filled with tomato turkey mince and orzo, topped with mozzarella.',
    'The courgette flesh goes back into the filling to keep it juicy.',
    [['turkey-mince',430],['courgette',4],['orzo',150],['onion',1],['garlic',2],['olive-oil',1],['passata',320],['dried-basil',1],['mozzarella',110]],
    'courgette onion garlic mozzarella', [
      task('Hollow and roast the courgettes','courgette olive-oil','Heat the oven to 200°C fan. Halve the courgettes lengthways and scoop a channel out of each, leaving a sturdy shell. Chop and keep the scooped flesh. Brush the halves with half the oil and roast for 12 minutes.','The shells have begun to soften, but still hold their shape.',['Oven','Board','Knife','Spoon','Baking tray']),
      task('Cook the turkey and orzo filling','turkey-mince orzo onion garlic olive-oil passata dried-basil','Cook the orzo as directed on pack and drain. Meanwhile, cook the onion and chopped courgette flesh in the remaining oil for 6 minutes. Brown the turkey for 8 minutes, breaking up clumps. Add the garlic, passata and basil and simmer for 8 minutes. '+probe('a mound of mince, keeping the probe off the pan')+' Stir in the orzo.','The turkey is cooked through and the mixture is thick.',['Saucepan','Colander','Frying pan','Food thermometer']),
      task('Fill the shells and bake','mozzarella courgette','Fill the courgette halves and scatter over torn mozzarella. Bake for 10 minutes until the cheese is bubbling and the courgettes are tender.','The courgettes are hot and the filling stays in the shells.',['Oven','Oven gloves','Spoon'])
    ], {oven:true,prep:{courgette:'Wash and trim; halve lengthways at the start of the cooking steps.',mozzarella:'Drain and tear the mozzarella into pieces.'}});

  add('Turkey','turkey-sweetcorn-potato-hash','Turkey, potato and sweetcorn hash with eggs',40,
    'A skillet of golden potatoes, turkey mince and sweetcorn with eggs set on top.',
    'Brown the parboiled potatoes before adding the eggs for crisp edges.',
    [['turkey-mince',400],['potatoes',650],['onion',1],['sweetcorn',1,'tin'],['eggs',4],['olive-oil',2],['smoked-paprika',1],['spring-onions',3]],
    'potatoes onion sweetcorn spring-onions', [
      task('Parboil the potato cubes','potatoes','Cut the potatoes into 2 cm cubes and boil for 7–9 minutes. Drain well.','The outside of each cube is soft, but the pieces still hold together.',['Saucepan','Colander','Board','Knife']),
      task('Brown the turkey and crisp the potatoes','turkey-mince potatoes onion sweetcorn olive-oil smoked-paprika','Heat half the oil over medium-high heat. Cook the onion for 5 minutes, then brown the turkey for 8–10 minutes, pressing clumps apart. Push it aside and fry the cubes in the remaining oil for 6 minutes. Stir everything together with drained sweetcorn and paprika. '+probe('a mound of mince, keeping the probe off the pan'),'The turkey is cooked and the potatoes have browned edges.',['Wide frying pan with lid','Spatula','Food thermometer']),
      task('Set the eggs on top','eggs spring-onions','Make a hollow per person and crack an egg into each. Cover over low heat for about 7–10 minutes until the whites and yolks are set. Scatter with spring onions.','The eggs are set and the hash is hot.',['Frying pan lid','Spatula'])
    ], {prep:{potatoes:'Wash and cut into 2 cm cubes.'}});

  add('Turkey','turkey-ginger-peanut-lettuce-cups','Ginger and peanut turkey lettuce cups',30,
    'Turkey mince and rice noodles with a ginger-peanut sauce, tucked into crisp lettuce leaves.',
    'Peanut butter coats the mince while fresh cucumber keeps the lettuce cups crisp.',
    [['turkey-mince',450],['lettuce',200],['rice-noodles',180],['cucumber',0.5],['fresh-ginger',20],['soy-sauce',1],['peanut-butter',2],['rice-vinegar',1],['vegetable-oil',1]],
    'lettuce cucumber fresh-ginger', [
      task('Prepare the lettuce and cook the noodles','lettuce rice-noodles cucumber','Separate, wash and dry the lettuce leaves. Dice the cucumber. Cook the noodles as directed on the pack and drain well.','The leaves are dry and can hold the filling.',['Board','Knife','Saucepan','Colander']),
      task('Cook and sauce the turkey','turkey-mince fresh-ginger soy-sauce peanut-butter rice-vinegar vegetable-oil','Heat the oil and brown turkey over medium-high heat for 8–10 minutes, pressing the mince apart. Add the ginger for 1 minute. Mix the peanut butter with the soy, vinegar and 2 tbsp of hot water, then stir it in for 2 minutes. '+probe('a mound of mince, keeping the probe off the pan'),'The turkey is cooked through and the peanut sauce holds to it.',['Frying pan','Wooden spoon','Bowl','Food thermometer']),
      task('Fill the lettuce cups','lettuce rice-noodles cucumber','Put a little noodles, turkey and cucumber into each leaf. Serve while the turkey is hot and the leaves are still crisp.','The leaf can be folded around the filling.',['Serving spoon'])
    ]);

  add('Turkey','turkey-lemon-cannellini-soup','Lemon turkey, greens and white bean soup',35,
    'A light turkey breast broth with white beans, spinach and lemon.',
    'Lemon juice freshens the stock just before the soup goes into bowls.',
    [['turkey-breast',450],['cannellini-beans',2],['leeks',220],['garlic',2],['baby-spinach',130],['chicken-stock',850],['olive-oil',1],['lemon',1],['bread',230]],
    'leeks garlic baby-spinach cannellini-beans', [
      task('Soften the leeks and heat the broth','leeks garlic chicken-stock olive-oil','Soften the sliced leeks in the oil over medium heat for 6 minutes. Add the garlic for 1 minute, then add stock and bring to a simmer.','The leeks are soft and the stock is simmering.',['Saucepan','Wooden spoon']),
      task('Cook the turkey and white beans','turkey-breast cannellini-beans',rawBoard+' Cut turkey into 2 cm pieces. Add to the simmering stock. '+cleanBoard+' Add the drained beans and cook gently for 12–15 minutes. '+probe('the largest piece of turkey'),'The turkey is fully cooked and the beans are hot.',['Board','Knife','Saucepan','Sieve','Food thermometer']),
      task('Finish with spinach and lemon','baby-spinach lemon bread','Stir in the spinach for 2 minutes. Add 1 tsp of lemon juice, taste, then add more as needed. Ladle into bowls and serve with sliced bread.','The spinach has wilted and the broth is hot.',['Ladle','Clean board','Bread knife'])
    ]);

  add('Turkey','barbecue-turkey-loaded-wedges','Barbecue turkey loaded potato wedges',50,
    'Crisp potato wedges topped with smoky barbecue turkey, sweetcorn and melted cheddar.',
    'Add the turkey at the end so the wedges keep their browned edges.',
    [['turkey-mince',480],['potatoes',780],['olive-oil',2],['onion',1],['smoked-paprika',1],['bbq-sauce',3],['sweetcorn',1,'tin'],['cheddar',100],['spring-onions',3]],
    'potatoes onion sweetcorn cheddar spring-onions', [
      task('Bake the wedges','potatoes olive-oil','Heat the oven to 200°C fan. Toss 2 cm potato wedges in half the oil and spread onto a tray. Roast for 35–40 minutes, turning halfway.','The wedges are golden and tender inside.',['Oven','Baking tray','Board','Knife']),
      task('Cook the barbecue turkey','turkey-mince onion smoked-paprika bbq-sauce sweetcorn olive-oil','Soften the onion in the remaining oil for 5 minutes. Add the turkey and cook for 8–10 minutes, breaking clumps apart. Stir in paprika, barbecue sauce and drained sweetcorn for 3 minutes. '+probe('a mound of mince, keeping the probe off the pan'),'The turkey is cooked through and the barbecue sauce is sticky.',['Frying pan','Wooden spoon','Food thermometer']),
      task('Load the wedges and melt the cheddar','cheddar spring-onions','Spoon the turkey over the roasted wedges and scatter with cheddar. Bake for 5 minutes to melt. Scatter over the spring onions.','The cheese is melted and the wedges are hot.',['Oven gloves','Oven','Spoon'])
    ], {oven:true,prep:{potatoes:'Scrub and cut into even wedges about 2 cm thick.'}});

  add('Turkey','turkey-chorizo-pepper-rice','Turkey, chorizo and pepper paella-style rice',50,
    'Turkey breast and chorizo with saffron-free paprika rice, peppers and peas.',
    'Chorizo adds red paprika oil to the rice, and lemon freshens each serving.',
    [['turkey-breast',500],['chorizo',90],['paella-rice',280],['onion',1],['red-pepper',1],['garlic',2],['sweet-paprika',1],['chicken-stock',720],['frozen-peas',150],['lemon',1]],
    'onion red-pepper garlic', [
      task('Brown the chorizo and turkey','chorizo turkey-breast','Slice the chorizo on a clean board and fry it over medium heat for 3 minutes. '+rawBoard+' Cut the turkey into 2 cm pieces. '+cleanBoard+' Fry the turkey in the chorizo oil for 5 minutes, turning regularly. Move both meats onto a plate to finish cooking later.','The meats have browned and there is oil left in the pan.',['Boards','Knife','Wide frying pan','Tongs']),
      task('Simmer the paprika rice','paella-rice onion red-pepper garlic sweet-paprika chicken-stock turkey-breast chorizo','Soften onion and pepper in the pan for 6 minutes. Add garlic and paprika for 1 minute, then rice, stock and both meats. Simmer uncovered for 17–22 minutes, following the rice packet timing and stirring gently once at the start.','The rice has absorbed most of the stock and is nearly tender.',['Wide frying pan','Wooden spoon']),
      task('Finish with peas and check the turkey','frozen-peas turkey-breast lemon','Scatter the peas over and cook for 3–4 minutes, until the rice is tender and the peas are hot. '+probe('the largest turkey piece')+' Serve with lemon wedges.','The turkey is cooked through and the rice is tender.',['Food thermometer','Clean board','Knife'])
    ], {prep:{chorizo:'Slice the chorizo before handling the raw turkey.'}});

  // English Favourites use a small set of beginner methods, with different fillings,
  // vegetables and seasonings. Each card still has its own amounts and Cook Along.
  const dinnerMeats = {
    Chicken:{quick:'chicken-breast', filling:'chicken-breast', roast:'chicken-thighs', stock:'chicken-stock'},
    Beef:{quick:'beef-steak', filling:'beef-mince', roast:'beef-steak', stock:'beef-stock'},
    Pork:{quick:'pork-tenderloin', filling:'pork-mince', roast:'pork-chops', stock:'chicken-stock'},
    Lamb:{quick:'lamb-leg-steak', filling:'lamb-mince', roast:'lamb-leg-steak', stock:'beef-stock'}
  };
  const englishVegetables = {
    peas:{row:['frozen-peas',240], name:'peas', prep:'Keep frozen until you cook them.', time:3},
    carrots:{row:['carrots',280,'g'], name:'carrots', prep:'Peel and cut into thin rounds.', time:8},
    cabbage:{row:['cabbage',260], name:'cabbage', prep:'Cut out the tough core and slice thinly.', time:4},
    broccoli:{row:['broccoli',280,'g'], name:'broccoli', prep:'Cut into small florets.', time:4},
    leeks:{row:['leeks',240], name:'leeks', prep:'Trim, halve lengthways, rinse away grit and thinly slice.', time:5},
    spinach:{row:['baby-spinach',120], name:'spinach', prep:'Check the pack for washing instructions and drain.', time:2},
    mushrooms:{row:['mushrooms',230], name:'mushrooms', prep:'Wipe clean and cut into slices.', time:5},
    sweetcorn:{row:['sweetcorn',1,'tin'], name:'sweetcorn', prep:'Drain in a sieve.', time:3}
  };
  const englishSeasonings = {
    sage:{row:['dried-sage',1], name:'dried sage'},
    thyme:{row:['dried-thyme',1], name:'dried thyme'},
    rosemary:{row:['dried-rosemary',1], name:'dried rosemary'},
    mustard:{row:['mustard',1], name:'wholegrain mustard'},
    worcestershire:{row:['worcestershire-sauce',1,'tsp'], name:'Worcestershire sauce'},
    apple:{row:['apples',1], name:'diced apple', prep:'Core and cut into small cubes.'},
    tomato:{row:['tomato-puree',1], name:'tomato purée'},
    mint:{row:['fresh-mint',10,'g'], name:'chopped mint'},
    parsley:{row:['fresh-parsley',15,'g'], name:'chopped parsley'},
    cheddar:{row:['cheddar',85], name:'grated cheddar'},
    pepper:{row:['ground-black-pepper',0.5], name:'black pepper'},
    lemon:{row:['lemon',1], name:'lemon juice'}
  };
  const plainOil = ['rapeseed-oil',1];
  const sidePotatoes = ['potatoes',700];
  const crustyBread = ['bread',240];
  const brownMince = 'Cook in the oil over medium-high heat for 8–10 minutes, breaking up lumps with the back of a spoon.';
  const frySmallPieces = 'Cook in the oil over medium-high heat for 7–9 minutes, turning the pieces often.';

  function makeEnglishDinner(category, id, title, format, vegetable, seasoning, description) {
    const meat = dinnerMeats[category];
    const veg = englishVegetables[vegetable];
    const flavour = englishSeasonings[seasoning];
    const [vegKey] = veg.row;
    const [flavourKey] = flavour.row;
    const prep = {[vegKey]:veg.prep};
    const first = [];
    const rows = new Map();
    const stages = [];

    function use(...ingredients) {
      for (const row of ingredients) rows.set(row[0],row);
    }
    function ready(...keys) {
      first.push(...keys);
    }
    function step(heading, keys, instructions, check, tools) {
      stages.push(task(heading,[...new Set(keys.filter(Boolean))].join(' '),instructions,check,tools));
    }

    const mildHerb = ['sage','thyme','rosemary','mint','parsley'].includes(seasoning);
    const flavourText = seasoning === 'lemon'
      ? 'Stir in 1 tsp of squeezed lemon juice, then taste before adding more.'
      : 'Stir in the measured '+flavour.name+'.';
    const flavourNote = {
      sage:'Sage gives the meal a familiar stuffing-like flavour.',
      thyme:'Thyme brings out the savoury flavour of the meat and vegetables.',
      rosemary:'Rosemary gives the dish a roast dinner flavour.',
      mustard:'Wholegrain mustard gives the dish a gentle, tangy finish.',
      worcestershire:'Worcestershire sauce brings a savoury tang to the filling.',
      apple:'Small pieces of apple soften and sweeten the dish as it cooks.',
      tomato:'A spoonful of tomato purée gives the dish a fuller savoury flavour.',
      mint:'A little fresh mint gives the meal a brighter finish.',
      parsley:'A little chopped parsley freshens the finished dish.',
      cheddar:'Cheddar adds a savoury finish as it melts.',
      pepper:'A little black pepper brings warmth without chilli heat.',
      lemon:'A little lemon juice balances the richness of the meat.'
    }[seasoning];

    let time;
    let appliances=['hob'];

    function startVegetables() {
      if (vegKey!=='frozen-peas') ready(vegKey);
      if (flavour.prep || ['mint','parsley','cheddar'].includes(seasoning)) ready(flavourKey);
      if (flavour.prep) prep[flavourKey]=flavour.prep;
    }
    function startFilling({liquid=0, flour=0, amount=500, ovenTemperature}={}) {
      const key=meat.filling;
      const oil=rows.get('rapeseed-oil')||plainOil;
      use([key,amount],['onion',1],oil,flavour.row,veg.row);
      if(liquid)use([meat.stock,liquid]);
      if(flour&&!rows.has('plain-flour'))use(['plain-flour',flour,'g']);
      ready('onion');
      startVegetables();
      if(vegKey==='carrots')prep.carrots='Peel and cut into small 1 cm cubes.';
      const minced=key.endsWith('-mince');
      const cut=minced?'':rawBoard+' Cut the chicken into even 1 cm pieces. '+cleanBoard+' ';
      const vegCue=' Stir in the prepared '+veg.name+' and cook for '+(vegKey==='carrots'?6:veg.time)+' minutes.';
      const flourCue=format==='yorkshire'?'the reserved 15g of flour':'the measured flour';
      const sauceCue=liquid?(flour?' Sprinkle '+flourCue+' over the filling and stir for 1 minute. Gradually stir in the stock.':' Pour in the stock.')+' Simmer for 5 minutes.':'';
      const centre=minced?'a mound of the mince, keeping the probe off the pan':'the largest piece of chicken';
      const season=seasoning==='apple'?' Stir in the apple for the final 4 minutes.':'';
      const finish=seasoning==='apple'||(format==='mashPie'&&seasoning==='cheddar')?'':' '+flavourText;
      const preheat=ovenTemperature?'Heat the oven to '+ovenTemperature+'°C fan. ':'';
      const flavourInFilling=!(format==='mashPie'&&seasoning==='cheddar');
      const adjustHotpot=format==='hotpot'&&mildHerb;
      step('Cook the filling',[key,'onion','rapeseed-oil',vegKey,flavourInFilling?flavourKey:null,liquid?meat.stock:null,flour?'plain-flour':null],
        preheat+cut+'Heat '+(oil[1]>1?'half the measured oil':'the measured oil')+' in a deep frying pan over medium heat. Soften the onion for 5 minutes. Add the meat. '+
          (minced?brownMince:frySmallPieces)+vegCue+sauceCue+season+' '+probe(centre)+finish+(adjustHotpot?' '+adjustSeasoning:''),
        'The meat is cooked through and the vegetables are tender.',
        ['Deep frying pan','Wooden spoon','Food thermometer',...(minced?[]:['Separate board','Knife']),...(ovenTemperature?['Oven']:[]),...(adjustHotpot?['Clean tasting spoon']:[])]);
    }
    function mash() {
      use(sidePotatoes,['butter',25],['milk',80]);
      ready('potatoes');
      step('Make the mash',['potatoes','milk','butter'],
        'Cover the prepared potato chunks with water. Bring to the boil, then simmer for 12–15 minutes until a fork slides in easily. Drain and mash with the butter and milk. Start the next task while the potatoes simmer.',
        'The potatoes are soft and mash without hard lumps.',['Saucepan','Colander','Masher']);
    }
    function crispPotatoes() {
      use(sidePotatoes,['rapeseed-oil',2]);
      ready('potatoes');
      prep.potatoes='Scrub and cut into even 2 cm chunks.';
      step('Roast the potato chunks',['potatoes','rapeseed-oil'],
        'Heat the oven to 200°C fan. Toss the prepared potatoes with half the oil on a baking tray. Roast for 35–40 minutes, turning halfway. Start the filling while the potatoes roast.',
        'The potatoes are golden and soft in the middle.',['Oven','Baking tray','Spatula']);
    }
    function fryQuickMeat(thin=false) {
      const key=meat.quick;
      use([key,550],plainOil);
      const size=thin?'strips about 1 cm thick':'even 2 cm pieces';
      step('Fry the meat',[key,'rapeseed-oil'],
        rawBoard+' Cut the meat into '+size+'. '+cleanBoard+' Heat the oil in a wide frying pan over medium-high heat. '+
          (thin?'Fry for 6–8 minutes, turning often.':'Fry for 8–10 minutes, turning often.')+
          ' '+probe('the thickest piece')+' Lift onto a clean plate.',
        'The meat is browned and cooked through.',['Separate board','Knife','Frying pan','Tongs','Food thermometer','Clean plate']);
    }
    function addVegetableToPan() {
      return vegKey==='frozen-peas' || vegKey==='baby-spinach' || vegKey==='sweetcorn'
        ? 'Stir the '+veg.name+' into the sauce and cook for '+veg.time+' minutes.'
        : 'Cook the '+veg.name+' in the pan over medium heat for '+veg.time+' minutes, stirring often.';
    }

    switch (format) {
      case 'roast': {
        time=50; appliances=['oven'];
        const key=meat.roast;
        const quickSteak=category==='Beef'||category==='Lamb';
        const meatTime=quickSteak?'12–16 minutes':'24–30 minutes';
        use(sidePotatoes,['rapeseed-oil',2],veg.row,flavour.row,[key,key==='pork-chops'?4:600]);
        ready('potatoes'); startVegetables();
        prep.potatoes='Scrub and cut into even 2 cm pieces.';
        step('Start the roast potatoes',['potatoes','rapeseed-oil'],
          'Heat the oven to 200°C fan. Toss the potatoes with half the oil and give them a 15-minute head start on a baking tray.',
          'The potatoes are spaced out so the edges can brown.',['Oven','Baking tray']);
        const vegTime=vegKey==='carrots'?'20 minutes':vegKey==='leeks'||vegKey==='mushrooms'?'12–15 minutes':'10–12 minutes';
        step('Roast the meat and vegetables',[key,vegKey,flavourKey,'rapeseed-oil'],
          'Turn the potatoes after their head start. Keep them in the oven for 35–40 minutes in total. '+
          (quickSteak?'Give the potatoes another 8 minutes before putting in the meat. ':'')+
          'Put the meat on a separate lined tray and rub with most of the remaining oil. '+
          (['thyme','rosemary','sage','pepper'].includes(seasoning)?'Sprinkle the '+flavour.name+' over the meat. ':'')+
          'Wash your hands and put the meat in to roast. Allow about '+meatTime+' depending on thickness. '+
          'Toss the '+veg.name+' with the last of the oil and add to the potato tray when the potatoes have about '+vegTime+' left. '+
          probe(key==='pork-chops'?'the thickest chop':'the thickest piece of meat')+
          ' Check the potatoes are tender. '+(['thyme','rosemary','sage','pepper'].includes(seasoning)?'':flavourText),
          'The potatoes are tender, the vegetables are roasted and the meat is cooked through.',['Oven','Baking tray','Tongs','Food thermometer']);
        break;
      }
      case 'gravy':
      case 'cream': {
        time=40;
        mash(); fryQuickMeat();
        use(veg.row,flavour.row,[meat.stock,200],['plain-flour',15,'g'],['onion',1]);
        ready('onion');
        if(format==='cream')use(['creme-fraiche',130]);
        startVegetables();
        step(format==='cream'?'Make the creamy sauce':'Make the pan gravy',
          ['onion',vegKey,flavourKey,meat.stock,'plain-flour',format==='cream'?'creme-fraiche':null],
          'Lower the heat to medium. Stir the diced onion in the pan for 5 minutes until soft. '+(vegKey==='frozen-peas'||vegKey==='baby-spinach'||vegKey==='sweetcorn'?'':addVegetableToPan()+' ')+
          'Stir the flour into the pan for 1 minute, then pour in the stock a little at a time and stir until smooth. Simmer for 5 minutes. '+
          (vegKey==='frozen-peas'||vegKey==='baby-spinach'||vegKey==='sweetcorn'?addVegetableToPan()+' ':'')+
          (format==='cream'?'Turn the heat to low and stir in the crème fraîche. ':'')+flavourText+
          ' Return the cooked meat to the pan and heat through. Serve over the mash.',
          'The sauce coats a spoon and the meat is hot.', ['Frying pan','Wooden spoon','Measuring jug']);
        break;
      }
      case 'pastryPie': {
        time=55; appliances=['hob','oven'];
        startFilling({liquid:200,flour:20,ovenTemperature:200});
        use(['puff-pastry',320],['eggs',1]);
        step('Top the pie and bake',['puff-pastry','eggs'],
          'Spoon the thick filling into a shallow baking dish. Lay the pastry over it, cut a small slit in the middle and brush with beaten egg. Discard unused egg wash and wash the brush. Bake for 20–25 minutes until the pastry is golden and the filling is hot throughout.',
          'The pastry is crisp and the filling is steaming hot in the middle.',['Oven','Shallow baking dish','Pastry brush','Knife']);
        break;
      }
      case 'mashPie': {
        time=55; appliances=['hob','oven'];
        mash(); startFilling({liquid:220,flour:20,ovenTemperature:200});
        step('Top with mash and bake',['potatoes',seasoning==='cheddar'?'cheddar':null],
          'Put the filling into a baking dish and spread the mash on top. Draw lines in the mash with a fork. '+
          (seasoning==='cheddar'?'Scatter the grated cheddar over the top. ':'')+
          'Bake for 18–22 minutes until the top is starting to brown and the filling is steaming hot.',
          'The mash has golden ridges and the filling bubbles at the edges.',['Oven','Baking dish','Fork']);
        break;
      }
      case 'pasties': {
        time=55; appliances=['hob','oven'];
        startFilling({amount:380,ovenTemperature:190});
        use(['shortcrust-pastry',400],['eggs',1]);
        step('Fill and bake the pasties',['shortcrust-pastry','eggs'],
          'Spread the filling on a shallow plate to cool for 5 minutes. Cut the pastry into one rectangle per person. Add a scoop of filling with a clear edge, brush the edge with beaten egg, fold over and crimp with a fork. Cut a small slit on top and brush with egg. Discard unused egg wash. Bake on a lined tray for 22–25 minutes until golden and hot in the centre. Keep any extra filling hot and serve alongside.',
          'The pastry is cooked underneath and the middle is steaming hot.',['Oven','Shallow plate','Baking tray','Knife','Fork','Pastry brush']);
        break;
      }
      case 'rolls': {
        time=35;
        fryQuickMeat(true); use(veg.row,flavour.row,['bread-rolls',4]); startVegetables();
        step('Soften the vegetables and fill the rolls',[vegKey,flavourKey,'bread-rolls'],
          addVegetableToPan().replace('into the sauce','into the pan')+' '+(seasoning==='apple'?'Add the diced apple and cook for 4 minutes.':flavourText)+
          ' Return the meat to the pan and toss for 1 minute. Split the rolls on a clean board and fill them with the hot meat and vegetables.',
          'The meat and vegetables are hot and the rolls hold the filling.',['Frying pan','Spatula','Clean board','Bread knife']);
        break;
      }
      case 'patties': {
        time=40;
        mash(); use([meat.filling,500],['breadcrumbs',45],['eggs',1],plainOil,veg.row,flavour.row); startVegetables();
        const chicken=category==='Chicken';
        step('Shape and fry the patties',[meat.filling,'breadcrumbs','eggs','rapeseed-oil',flavourKey],
          (chicken?rawBoard+' Chop the chicken into pea-sized pieces. ':'')+
          'Mix the meat, breadcrumbs, beaten egg and '+flavour.name+'. Press into two flat patties per person, about 1.5 cm thick. '+
          (chicken?cleanBoard:rawMince)+' Fry in the oil over medium heat for 5–7 minutes on each side, in batches if needed. '+
          probe('the thickest patty, inserting the probe from the side'),
          'The patties hold together, are browned and cooked through.',['Mixing bowl','Frying pan','Spatula','Food thermometer',...(chicken?['Separate board','Knife']:[])]);
        step('Cook the side and serve',[vegKey],
          'Put the '+veg.name+' into a saucepan with a little water. Simmer for '+veg.time+' minutes, then drain. Serve with the hot patties and mash.',
          'The vegetables are tender and the patties stay hot.',['Saucepan','Colander']);
        break;
      }
      case 'hotpot': {
        time=55; appliances=['hob','oven'];
        use(sidePotatoes,['butter',20]); ready('potatoes');
        prep.potatoes='Peel and cut into thin slices, about 3 mm thick.';
        step('Part-cook the potato slices',['potatoes'],
          'Heat the oven to 200°C fan. Put the sliced potatoes into boiling water for 5 minutes, then drain carefully. Start the filling while the potatoes cook.',
          'The slices bend a little and still hold their shape.',['Oven','Saucepan','Colander']);
        startFilling({liquid:200,flour:15});
        step('Layer and bake',['potatoes','butter'],
          'Spoon the filling into a shallow baking dish. Lay the potato slices on top so the edges overlap, and dot with butter. Bake for 20–25 minutes until the tops are golden and a knife goes through the slices easily.',
          'The potatoes are tender and the filling is hot in the centre.',['Baking dish','Oven','Knife']);
        break;
      }
      case 'savouryMince': {
        time=35;
        use(['baby-potatoes',650]); ready('baby-potatoes');
        step('Boil the new potatoes',['baby-potatoes'],
          'Cover the prepared potatoes with water. Bring to the boil then simmer for 12–15 minutes until tender. Start the filling while they cook.',
          'A fork goes into the centre easily.',['Saucepan','Colander']);
        startFilling({liquid:200,flour:15});
        step('Spoon the filling over the potatoes',['baby-potatoes'],
          'Drain the potatoes and divide them onto plates. Spoon the hot filling and gravy over the top.',
          'Both parts of the meal are hot.',['Colander','Serving spoon']);
        break;
      }
      case 'jackets': {
        time=55; appliances=['hob','oven'];
        use(['baking-potatoes',4],['rapeseed-oil',2]); ready('baking-potatoes');
        prep['baking-potatoes']='Wash and dry the potatoes, then halve them lengthways.';
        step('Bake the potato halves',['baking-potatoes','rapeseed-oil'],
          'Heat the oven to 210°C fan. Rub the cut sides with half the oil and put them cut-side down on a lined tray. Bake for 35–45 minutes, until a knife slides into the thickest half. Start the filling while they roast.',
          'The cut sides are golden and the potato is soft inside.',['Oven','Baking tray','Knife']);
        startFilling({liquid:140,flour:10});
        step('Fill the potato halves',['baking-potatoes'],
          'Use oven gloves to take out the potatoes. Turn the halves over and gently press a hollow into the flesh with a fork. Spoon the hot filling over each half.',
          'The filling is steaming hot and sits in the hollow.',['Oven gloves','Fork','Spoon']);
        break;
      }
      case 'pasta': {
        time=45; appliances=['hob','oven'];
        use(['pasta',300,'g','Dried penne or macaroni'],['cheddar',115]);
        ready('cheddar');
        step('Start the oven and pasta',['pasta'],
          'Heat the oven to 200°C fan. Boil the pasta for 2 minutes less than the time on the pack and drain. Prepare the sauce while it cooks.',
          'The pasta is still slightly firm.',['Oven','Saucepan','Colander']);
        startFilling({liquid:220,flour:20});
        // Retain the full cheese amount when cheddar is also the chosen seasoning.
        if(seasoning==='cheddar')use(['cheddar',115]);
        step('Bake under the cheddar',['pasta','cheddar'],
          'Stir the pasta into the hot filling. Spoon it into a baking dish and scatter over the cheddar. Bake for 10–12 minutes until bubbling and steaming hot in the centre.',
          'The pasta is tender and the cheddar has melted.',['Baking dish','Oven','Serving spoon']);
        break;
      }
      case 'crumb': {
        time=40;
        const key=meat.quick;
        use([key,550],['plain-flour',40,'g'],['eggs',2],['breadcrumbs',90],['rapeseed-oil',2],
          ['baby-potatoes',650],veg.row,flavour.row);
        ready('baby-potatoes');startVegetables();
        step('Boil and drain the sides',['baby-potatoes',vegKey],
          'Boil the new potatoes for 12–15 minutes. Cook the '+veg.name+' in a second saucepan for '+veg.time+' minutes and drain.',
          'The potatoes and vegetables are fork-tender.',['Two saucepans','Colander']);
        const crumbSeason=seasoning==='mustard'?'Spread the mustard thinly over the pieces before coating.':
          seasoning==='lemon'?'Keep the lemon for serving.':'Mix the '+flavour.name+' into the breadcrumbs.';
        step('Coat and fry the thin cutlets',[key,'plain-flour','eggs','breadcrumbs',flavourKey,'rapeseed-oil'],
          rawBoard+' Slice the meat into thin pieces, about 1 cm thick. '+crumbSeason+' Dip in flour, beaten egg, then crumbs. Discard any leftover coating. '+cleanBoard+
          ' Fry in a wide pan in the oil over medium heat for about 4–6 minutes per side, in batches if needed. '+probe('the thickest cutlet, inserting the probe from the side')+
          (seasoning==='lemon'?' Cut the lemon into wedges and serve alongside.':''),
          'The crumb is golden and the meat is cooked through.',['Separate board','Knife','Three shallow dishes','Frying pan','Food thermometer']);
        break;
      }
      case 'hash': {
        time=40;
        use(sidePotatoes,veg.row,flavour.row,['eggs',4],['rapeseed-oil',2]);
        ready('potatoes');startVegetables();prep.potatoes='Scrub and cut into even 2 cm cubes.';
        step('Parboil the potatoes',['potatoes'],
          'Put the cubes into boiling water for 7–9 minutes. Drain well and leave them in the colander to steam dry while you start the filling.',
          'The outside of the potatoes is soft, and the cubes still hold their shape.',['Saucepan','Colander']);
        startFilling();
        step('Crisp the hash and set the eggs',['potatoes','eggs','rapeseed-oil'],
          'Move the cooked filling to a clean plate. Heat the remaining oil in the same wide pan and fry the potato cubes for 6 minutes, turning to brown a few sides. Stir the filling back in. Make one shallow gap per person and crack in the eggs. Cover and cook on low for 7–10 minutes, until the whites and yolks are set.',
          'The eggs are set and the potatoes are golden.',['Wide frying pan with lid','Spatula','Clean plate']);
        break;
      }
      case 'yorkshire': {
        time=45; appliances=['hob','oven'];
        use(['plain-flour',120,'g'],['eggs',2],['milk',190],['rapeseed-oil',2]);
        step('Bake a tray Yorkshire pudding',['plain-flour','eggs','milk','rapeseed-oil'],
          'Heat the oven to 210°C fan. Put 105g of the flour into a bowl and reserve 15g for the gravy. Whisk the eggs into the flour in the bowl, then add milk gradually until smooth. Put half the oil in a small metal roasting tin and heat it in the oven for 5 minutes. Wear oven gloves and move the tin to a stable heatproof surface. Carefully pour in the batter and return it to the oven. Bake for 18–22 minutes until puffed and set. Start the filling while it bakes.',
          'The Yorkshire pudding is golden at the edges and set in the middle.',['Oven','Metal roasting tin','Whisk','Bowl','Oven gloves']);
        startFilling({liquid:180,flour:15});
        step('Fill and serve the Yorkshire pudding',['eggs'],
          'Use oven gloves to lift the tin out. Cut the pudding into one piece per person and spoon the hot filling and gravy over it.',
          'The pudding is cooked and the filling is hot.',['Oven gloves','Knife','Serving spoon']);
        break;
      }
      case 'stew':
      case 'soup': {
        time=format==='soup'?35:45;
        const key=meat.quick, soup=format==='soup';
        use([key,500],['onion',1],plainOil,veg.row,flavour.row,[meat.stock,soup?900:520],['potatoes',soup?260:570]);
        if(soup)use(crustyBread);else use(['plain-flour',20,'g']);
        ready('onion','potatoes');startVegetables();
        prep.potatoes='Peel and cut into even 1.5 cm cubes.';
        step('Start the broth',['onion','potatoes','rapeseed-oil',meat.stock,soup?null:'plain-flour'],
          'Heat the oil in a large saucepan over medium heat. Soften the onion for 5 minutes. '+
          (soup?'':'Stir in the flour for 1 minute. ')+
          'Gradually stir in the stock. Add the potatoes and simmer gently for 8 minutes.',
          'The stock is bubbling gently and the potatoes have begun to soften.',['Large saucepan','Wooden spoon']);
        step('Add the meat and vegetables',[key,vegKey,flavourKey],
          rawBoard+' Cut the meat into even 1.5 cm pieces. Add them to the gently simmering pan. '+cleanBoard+
          ' Simmer for 10–14 minutes, adding the '+veg.name+' for the final '+veg.time+' minutes. '+probe('the largest piece of meat')+
          ' '+flavourText+' Check a potato cube with a fork before serving.'+
          (mildHerb?' Check that the meat is cooked through and the potatoes are tender before tasting. '+adjustSeasoning:''),
          'The potatoes are tender and the meat is cooked through.',['Separate board','Knife','Saucepan','Food thermometer',...(mildHerb?['Clean tasting spoon']:[])]);
        if(soup)step('Serve with crusty bread',['bread'],
          'Ladle the soup into bowls and slice the bread on a clean board to serve alongside.',
          'The soup is steaming hot.',['Ladle','Clean board','Bread knife']);
        break;
      }
      case 'dumplings': {
        time=55;
        const key=meat.quick;
        use([key,500],['onion',1],plainOil,veg.row,flavour.row,[meat.stock,650],
          ['self-raising-flour',150],['butter',55],['milk',80]);
        ready('onion');startVegetables();
        step('Start the meat and vegetable stew — 10 minutes',[key,'onion','rapeseed-oil',vegKey,flavourKey,meat.stock],
          rawBoard+' Cut into 1.5 cm pieces. '+cleanBoard+' Cook the onion in the oil over medium heat for 5 minutes. Add the meat and brown for 6–8 minutes. Add the stock and '+veg.name+' and bring to a gentle simmer. When small bubbles rise steadily, start the simmer timer for 10 minutes. Move on NOW to prepare the dumpling dough while the stew simmers, but do not add it yet. When the timer finishes, '+probe('the largest piece of meat')+
          ' If the meat or vegetables need longer, keep simmering before adding dumplings. '+flavourText,'The first 10-minute simmer is finished and the meat is safely cooked through.',['Separate board','Knife','Large saucepan with lid','Food thermometer']);
        step('Prepare the dumpling dough during the simmer',['self-raising-flour','butter','milk'],
          'While the first simmer timer runs, rub cold butter into the flour in a mixing bowl until crumbly. Stir in the milk just until a soft dough forms. Leave the dough in its bowl. Wait until the stew has finished its initial simmer and the meat is cooked before adding the dumplings.',
          'The dumpling dough is soft and ready, but is not in the stew yet.',['Mixing bowl','Spoon']);
        step('Add and steam the dumplings — 15–18 minutes',['self-raising-flour'],
          (mildHerb?'Once the initial 10-minute simmer is finished, check that the meat is cooked through. '+adjustSeasoning+' Use two spoons':'Once the initial 10-minute simmer is finished and the meat is safely cooked, use two spoons')+
          ' to drop two spoonfuls of dough per person onto the simmering stew. Put the lid on and start a separate 15–18-minute dumpling timer. Split one open to check it is fluffy with no wet dough inside; cook longer if needed.',
          'The dumplings are fluffy all the way through.',['Two spoons','Saucepan lid',...(mildHerb?['Clean tasting spoon']:[])]);
        break;
      }
      case 'pan': {
        time=40;
        use(['baby-potatoes',620],veg.row,flavour.row,['butter',20],[meat.stock,140]);
        ready('baby-potatoes'); startVegetables();
        step('Put the potatoes on',['baby-potatoes'],
          'Boil the prepared new potatoes in a covered pan for 12–15 minutes, until tender. Cook the meat while they simmer.',
          'The potatoes are soft enough to pierce with a fork.',['Saucepan','Colander']);
        fryQuickMeat();
        step('Make the quick pan juices',[vegKey,flavourKey,meat.stock,'butter'],
          'Lower the heat and melt the butter in the same pan. '+(vegKey==='frozen-peas'||vegKey==='baby-spinach'||vegKey==='sweetcorn'?'':addVegetableToPan()+' ')+
          'Pour in the stock and scrape the browned bits from the pan. Simmer for 4 minutes. '+
          (vegKey==='frozen-peas'||vegKey==='baby-spinach'||vegKey==='sweetcorn'?addVegetableToPan()+' ':'')+
          (seasoning==='apple'?'Stir in the apple and cook for 4 minutes until it softens a little.':flavourText)+
          ' Return the meat to the pan to heat through. Serve with the drained potatoes.',
          'The pan juices are lightly thickened and the meat is hot.',['Frying pan','Wooden spoon']);
        break;
      }
      case 'eggBake': {
        time=45; appliances=['hob','oven'];
        use(['eggs',6],['milk',80],['cheddar',85],['potatoes',380]);
        ready('potatoes','cheddar');prep.potatoes='Scrub and dice into 1.5 cm cubes.';
        step('Parboil the potato cubes',['potatoes'],
          'Heat the oven to 190°C fan. Boil the potato pieces for 7–9 minutes and drain. Begin the meat filling while they cook.',
          'The cubes are just tender and retain their shape.',['Oven','Saucepan','Colander']);
        startFilling();
        step('Bake the eggs, meat and potatoes',['eggs','milk','cheddar','potatoes'],
          'Put the cooked potatoes and filling into a shallow baking dish. Beat the eggs with the milk, then pour them over. Scatter with cheddar and bake for 18–23 minutes until completely set. Let it stand for 3 minutes before slicing.',
          'The middle is firm and there is no runny egg.',['Bowl','Whisk','Baking dish','Oven']);
        break;
      }
      case 'potatoTray': {
        time=50; appliances=['hob','oven'];
        crispPotatoes(); startFilling({liquid:100,flour:10});
        use(['rapeseed-oil',2]);
        step('Finish the potato tray',['potatoes'],
          'Take out the crisp potatoes using oven gloves. Divide into bowls and spoon over the hot filling. Leave some of the crisp potatoes around the edges on each plate.',
          'The potatoes are tender inside and the filling is steaming hot.',['Oven gloves','Serving spoon']);
        break;
      }
      default: throw new Error('Unknown English dinner method '+format);
    }
    if(!first.length)throw new Error(id+' needs an ingredient prep checklist');
    const firstPrep=[...new Set(first)].filter(key=>rows.has(key)).join(' ');
    add(category,id,title,time,description,flavourNote,[...rows.values()],firstPrep,stages,
      {appliances,prep,tags:['English Favourites']});
  }

  const englishDinnerMenus = {
    Chicken:[
      ['roast','rosemary-chicken-carrot-roast','Rosemary chicken with roast potatoes and carrots','carrots','rosemary','Chicken thighs, crisp potatoes and sweet carrots in a simple oven dinner.'],
      ['gravy','chicken-onion-gravy-peas-mash','Chicken in onion gravy with mash and peas','peas','thyme','Pan-cooked chicken with soft mash, peas and a little thyme and onion gravy.'],
      ['cream','chicken-sweetcorn-mustard-mash','Creamy chicken and sweetcorn with mash','sweetcorn','mustard','Chicken and sweetcorn in a creamy mustard sauce over buttery mash.'],
      ['pastryPie','chicken-carrot-parsley-puff-pie','Chicken, carrot and parsley puff pastry pie','carrots','parsley','A simple chicken gravy pie with soft carrots and a golden pastry lid.'],
      ['mashPie','chicken-cabbage-sage-mash-pie','Chicken and sage cottage-style pie','cabbage','sage','Chicken and cabbage in sage gravy under a soft potato topping.'],
      ['pasties','chicken-sweetcorn-cheddar-pasties','Chicken, sweetcorn and cheddar pasties','sweetcorn','cheddar','Warm shortcrust parcels stuffed with chicken, sweetcorn and melted cheddar.'],
      ['rolls','chicken-mushroom-mustard-rolls','Hot chicken and mushroom rolls','mushrooms','mustard','Browned chicken strips with soft mushrooms and wholegrain mustard in bread rolls.'],
      ['hotpot','chicken-carrot-thyme-hotpot','Chicken and carrot hotpot','carrots','thyme','Chicken and carrots in a shallow dish under overlapping slices of golden potato.'],
      ['savouryMince','chicken-leek-new-potatoes','Savoury chicken and leeks with new potatoes','leeks','pepper','Small pieces of chicken and softened leeks spooned over new potatoes.'],
      ['jackets','chicken-spinach-cheddar-potato-halves','Jacket potato halves with chicken, spinach and cheddar','spinach','cheddar','Crisp-edged potato halves filled with chicken and spinach in a cheesy sauce.'],
      ['pasta','chicken-pea-parsley-pasta-bake','Chicken, pea and parsley pasta bake','peas','parsley','A family pasta bake with chicken, peas and melted cheddar.'],
      ['crumb','lemon-crumbed-chicken-peas-potatoes','Lemon crumbed chicken with peas and new potatoes','peas','lemon','Golden chicken cutlets, boiled new potatoes and peas, with lemon wedges.'],
      ['hash','chicken-spinach-potato-egg-hash','Chicken, spinach and potato hash with eggs','spinach','pepper','Crisp potato cubes with diced chicken and spinach, finished with eggs on top.'],
      ['yorkshire','chicken-carrot-yorkshire-dinner','Chicken and carrot Yorkshire pudding dinner','carrots','thyme','A tray Yorkshire pudding filled with hot chicken, carrots and thyme gravy.'],
      ['stew','chicken-sweetcorn-potato-stew','Chicken, sweetcorn and potato stew','sweetcorn','parsley','A thick chicken and potato stew with sweetcorn, finished with fresh parsley.'],
      ['dumplings','chicken-leek-dumpling-supper','Chicken and leek stew with spoon dumplings','leeks','thyme','A gently simmered chicken and leek stew with simple, soft dumplings.'],
      ['pan','buttery-chicken-broccoli-new-potatoes','Buttery chicken and broccoli with new potatoes','broccoli','lemon','Pan-cooked chicken and broccoli in light lemon butter juices.'],
      ['eggBake','chicken-leek-potato-egg-bake','Chicken, leek and potato egg bake','leeks','sage','A sliceable bake of cooked chicken, leeks, potatoes and egg under cheddar.'],
      ['potatoTray','chicken-broccoli-mustard-potato-tray','Crisp potatoes with chicken, broccoli and mustard gravy','broccoli','mustard','Crisp potato chunks with a hot chicken and broccoli topping.'],
      ['soup','chicken-cabbage-potato-soup','Chicken, cabbage and potato soup','cabbage','parsley','A bowl of chicken broth with shredded cabbage, potato cubes and bread for dipping.']
    ],
    Beef:[
      ['roast','peppered-beef-mushroom-mini-roast','Peppered beef steaks with roast potatoes and mushrooms','mushrooms','pepper','A quick roast dinner with rump steaks, golden potatoes and browned mushrooms.'],
      ['gravy','beef-mushroom-worcester-gravy-mash','Beef and mushroom gravy with mash','mushrooms','worcestershire','Small pieces of rump steak in mushroom gravy with a little Worcestershire sauce.'],
      ['cream','creamy-beef-leeks-mash','Creamy beef and leeks with mash','leeks','mustard','Seared beef and soft leeks in a creamy wholegrain mustard sauce.'],
      ['pastryPie','mince-pea-gravy-puff-pie','Beef mince and pea puff pastry pie','peas','worcestershire','Browned beef and peas in rich gravy topped with ready-rolled pastry.'],
      ['mashPie','beef-carrot-cheddar-cottage-pie','Cheddar cottage pie with beef and carrots','carrots','cheddar','A family beef and carrot cottage pie with gravy and a golden cheddar mash topping.'],
      ['pasties','beef-mushroom-thyme-pasties','Beef, mushroom and thyme pasties','mushrooms','thyme','Shortcrust pasties with a savoury minced beef and mushroom filling.'],
      ['rolls','steak-leek-cheddar-rolls','Hot steak, leek and cheddar rolls','leeks','cheddar','Sliced steak, softened leeks and melted cheddar piled into bread rolls.'],
      ['patties','beef-parsley-rissoles-mash','Beef and parsley rissoles with mash and cabbage','cabbage','parsley','Small flat beef patties with soft mash and shredded cabbage.'],
      ['hotpot','beef-mince-leek-hotpot','Quick beef mince and leek hotpot','leeks','thyme','A savoury beef and leek filling under a lid of sliced potatoes.'],
      ['savouryMince','beef-mince-carrots-new-potatoes','Savoury beef mince and carrots with new potatoes','carrots','worcestershire','Everyday beef mince and carrots in gravy, spooned over boiled new potatoes.'],
      ['jackets','beef-cabbage-potato-halves','Jacket potato halves with savoury beef and cabbage','cabbage','mustard','Golden potato halves topped with a mince and cabbage filling with mild mustard.'],
      ['pasta','beef-sweetcorn-pasta-bake','Beef and sweetcorn pasta bake','sweetcorn','tomato','A tomato-tinged beef and sweetcorn pasta bake finished with grated cheddar.'],
      ['hash','beef-carrot-potato-hash','Beef, carrot and potato hash with eggs','carrots','pepper','Browned mince, carrot and potato in one pan, with eggs set on top.'],
      ['yorkshire','beef-mushroom-yorkshire-pudding-dinner','Beef and mushroom Yorkshire pudding dinner','mushrooms','thyme','A big tray Yorkshire cut into portions and topped with beef and mushroom gravy.'],
      ['stew','beef-rump-carrot-potato-stew','Quick rump steak, carrot and potato stew','carrots','rosemary','Small pieces of rump steak and roots simmered in a rosemary stock.'],
      ['dumplings','beef-mushroom-spoon-dumplings','Beef and mushrooms with spoon dumplings','mushrooms','pepper','Small pieces of beef and mushrooms in stock under soft, steamed dumplings.'],
      ['pan','beef-cabbage-mustard-pan-juices','Beef and cabbage with mustard pan juices','cabbage','mustard','Beef and soft cabbage in a light mustard sauce with boiled new potatoes.'],
      ['eggBake','beef-spinach-potato-egg-bake','Beef and spinach potato egg bake','spinach','pepper','A firm egg bake with browned mince, spinach, potatoes and cheddar.'],
      ['potatoTray','beef-pea-thyme-crisp-potato-tray','Crisp potatoes with beef, peas and thyme gravy','peas','thyme','Crisp roast potato chunks topped with a thick, herby beef and pea gravy.'],
      ['soup','beef-leek-potato-broth','Beef, leek and potato broth','leeks','parsley','A light beef and leek broth with small potato cubes and crusty bread.']
    ],
    Pork:[
      ['roast','sage-pork-chops-roast-leeks','Sage pork chops with roast potatoes and leeks','leeks','sage','Boneless pork chops cooked in the oven with golden potatoes and soft leeks.'],
      ['gravy','pork-carrot-mustard-gravy-mash','Pork and carrots in mustard gravy with mash','carrots','mustard','Tenderloin pieces and carrots in a pan gravy sharpened with wholegrain mustard.'],
      ['cream','pork-cabbage-sage-cream-mash','Creamy pork, cabbage and sage with mash','cabbage','sage','Seared pieces of pork with soft cabbage in a creamy sage sauce.'],
      ['pastryPie','pork-apple-carrot-puff-pie','Pork, apple and carrot puff pastry pie','carrots','apple','A warm pork mince and apple filling with carrots and a simple pastry lid.'],
      ['mashPie','pork-and-leek-mash-pie','Pork and leek pie with a mash topping','leeks','thyme','Soft leeks and pork mince in thyme gravy under ridges of golden mash.'],
      ['pasties','pork-leek-mustard-pasties','Pork, leek and mustard pasties','leeks','mustard','Shortcrust parcels with pork, soft leeks and a gentle mustard tang.'],
      ['rolls','pork-apple-cabbage-hot-rolls','Hot pork and apple rolls with cabbage','cabbage','apple','Warm rolls filled with strips of pork, shredded cabbage and soft apple pieces.'],
      ['patties','pork-sage-rissoles-peas-mash','Pork and sage rissoles with peas and mash','peas','sage','Flat pan-fried pork patties with sage, buttery mash and peas.'],
      ['savouryMince','savoury-pork-mince-sweetcorn-potatoes','Savoury pork mince and sweetcorn with new potatoes','sweetcorn','worcestershire','Pork mince and sweetcorn in a quick gravy spooned over new potatoes.'],
      ['jackets','pork-mushroom-potato-halves','Jacket potato halves with pork and mushrooms','mushrooms','thyme','Crisp potato halves filled with pork mince, mushrooms and thyme gravy.'],
      ['pasta','pork-mince-leek-cheddar-pasta-bake','Pork mince and leek cheddar pasta bake','leeks','mustard','A simple pasta bake in leek and mustard gravy under melted cheddar.'],
      ['crumb','pork-parsley-crumb-broccoli-potatoes','Parsley crumbed pork with broccoli and new potatoes','broccoli','parsley','Thin breaded pork pieces with a parsley crumb, soft new potatoes and broccoli.'],
      ['hash','pork-mince-mushroom-hash-eggs','Pork and mushroom potato hash with eggs','mushrooms','pepper','Browned pork mince and mushrooms tossed with potatoes and topped with eggs.'],
      ['yorkshire','pork-pea-yorkshire-dinner','Pork mince and pea Yorkshire pudding dinner','peas','sage','Golden tray Yorkshire pudding with hot pork mince, peas and sage gravy.'],
      ['stew','pork-leek-potato-mustard-stew','Quick pork, leek and potato stew','leeks','mustard','Small pieces of tenderloin and potato in a thick, mild mustard broth.'],
      ['dumplings','pork-carrot-sage-dumpling-stew','Pork, carrot and sage stew with spoon dumplings','carrots','sage','A quick pork and carrot stew topped with soft, spooned dumplings.'],
      ['pan','pork-apple-mushroom-pan-potatoes','Pork with apple, mushrooms and new potatoes','mushrooms','apple','Tenderloin pieces and mushrooms in buttery pan juices with small pieces of soft apple.'],
      ['eggBake','pork-pea-potato-egg-bake','Pork, pea and potato egg bake','peas','thyme','A golden, sliceable egg bake with pork, peas, potatoes and thyme.'],
      ['potatoTray','pork-carrot-crisp-potato-tray','Crisp potatoes with pork, carrots and sage gravy','carrots','sage','Roasted potato chunks under pork mince and carrot gravy.'],
      ['soup','pork-cabbage-potato-soup','Pork, cabbage and potato soup','cabbage','pepper','A gentle pork broth with cabbage and potato, served with crusty bread.']
    ],
    Lamb:[
      ['roast','lamb-steak-rosemary-roast-carrots','Lamb steaks with rosemary roast potatoes and carrots','carrots','rosemary','A quick roast dinner with boneless leg steaks, golden potatoes and tender carrots.'],
      ['gravy','lamb-mushroom-thyme-gravy-mash','Lamb and mushroom thyme gravy with mash','mushrooms','thyme','Sautéed lamb pieces in a thyme and mushroom pan gravy over mash.'],
      ['cream','lamb-spinach-mustard-cream-mash','Creamy lamb and spinach with mash','spinach','mustard','Small lamb pieces with wilted spinach in a creamy mustard pan sauce.'],
      ['pastryPie','lamb-leek-thyme-puff-pie','Lamb and leek puff pastry pie','leeks','thyme','A simple lamb mince and leek gravy pie with a flaky golden lid.'],
      ['mashPie','lamb-shepherds-pie-cabbage-thyme','Lamb and cabbage shepherd’s pie','cabbage','thyme','A mash-topped lamb pie with shredded cabbage stirred into the savoury filling.'],
      ['pasties','lamb-carrot-rosemary-pasties','Lamb, carrot and rosemary pasties','carrots','rosemary','Shortcrust parcels of gently herbed lamb mince and small pieces of carrot.'],
      ['rolls','lamb-leek-mint-hot-rolls','Hot lamb, leek and mint rolls','leeks','mint','Seared pieces of lamb, soft leeks and mint in warm bread rolls.'],
      ['patties','lamb-mint-rissoles-carrots-mash','Lamb and mint rissoles with carrots and mash','carrots','mint','Small flat lamb patties with mint, buttery mash and tender carrots.'],
      ['hotpot','quick-lamb-peas-lancashire-style-hotpot','Quick lamb and pea Lancashire-style hotpot','peas','rosemary','A lamb mince hotpot with peas and overlapping potato slices.'],
      ['savouryMince','lamb-mince-mushrooms-new-potatoes','Savoury lamb mince and mushrooms with new potatoes','mushrooms','pepper','Browned lamb mince and mushrooms in a quick peppery gravy with boiled potatoes.'],
      ['jackets','lamb-mint-pea-potato-halves','Jacket potato halves with minted lamb and peas','peas','mint','Golden jacket potato halves topped with lamb mince, peas and a little fresh mint.'],
      ['pasta','lamb-leek-cheddar-pasta-bake','Lamb and leek cheddar pasta bake','leeks','pepper','A comforting lamb and leek pasta bake with peppery stock and a melted cheddar top.'],
      ['crumb','lamb-thyme-crumbed-cutlets-carrots','Thyme crumbed lamb with carrots and new potatoes','carrots','thyme','Thin lamb leg cutlets in a golden thyme crumb, served with tender carrots.'],
      ['hash','lamb-cabbage-potato-hash-eggs','Lamb and cabbage potato hash with eggs','cabbage','pepper','A crisp potato and cabbage hash with lamb and eggs set in the same frying pan.'],
      ['yorkshire','lamb-leek-yorkshire-dinner','Lamb and leek Yorkshire pudding dinner','leeks','rosemary','A tray Yorkshire pudding filled with hot lamb, leeks and rosemary gravy.'],
      ['stew','quick-lamb-pea-potato-stew','Quick lamb, pea and potato stew','peas','mint','Small pieces of lamb leg in a potato stew with peas and a fresh mint finish.'],
      ['dumplings','lamb-leek-spoon-dumpling-stew','Lamb and leek stew with spoon dumplings','leeks','rosemary','A quick lamb and leek stew with rosemary and soft dumplings.'],
      ['pan','lamb-broccoli-parsley-pan-potatoes','Lamb and broccoli with parsley pan juices','broccoli','parsley','Bite-sized lamb, broccoli and new potatoes with a quick buttery parsley sauce.'],
      ['potatoTray','lamb-spinach-crisp-potato-tray','Crisp potatoes with lamb, spinach and thyme gravy','spinach','thyme','Crisp chunks of potatoes with a hot lamb, spinach and thyme topping.'],
      ['soup','lamb-carrot-potato-broth','Lamb, carrot and potato broth','carrots','parsley','A light, quick-cooking lamb soup with carrots, potatoes and crusty bread.']
    ]
  };
  for(const [category,menu] of Object.entries(englishDinnerMenus)){
    for(const [format,id,title,vegetable,seasoning,description] of menu){
      makeEnglishDinner(category,id,title,format,vegetable,seasoning,description);
    }
  }

  const familyStewId = 'chicken-root-veg-dumpling-stew';
  const rootChoices = {
    parsnips: {label:'Parsnips', prep:'Peel and cut into even 1 cm half-moons.'},
    carrots: {label:'Extra carrots', prep:'Peel and slice into even 1 cm rounds.'},
    potatoes: {label:'Potatoes', prep:'Peel and cut into 1 cm cubes so they soften with the carrots.'}
  };
  const supportsFamilyStew = recipe => (recipe?.household?.base || recipe?.chickenCut?.base || recipe?.id) === familyStewId;
  const familyStewIdFor = (meat, vegetarian, root) => {
    if (!Number.isInteger(meat) || !Number.isInteger(vegetarian) || meat < 0 || vegetarian < 0 ||
      !validSplit(meat,vegetarian) || !Object.hasOwn(rootChoices,root)) return null;
    if (vegetarian) return familyStewId + '~family-' + meat + '-' + vegetarian + '-' + root;
    return root === 'parsnips' ? familyStewId : familyStewId + '~root-' + root;
  };

  function resolveFamilyStew(id, base) {
    if (!base || typeof id !== 'string') return null;
    const choice = id.match(/^chicken-root-veg-dumpling-stew~(?:family-(\d{1,2})-(\d{1,2})|root)-(parsnips|carrots|potatoes)$/);
    if (!choice) return null;
    const [, meatText, vegText, root] = choice;
    const meat = Number(meatText ?? base.servings), vegetarian = Number(vegText ?? 0);
    if (familyStewIdFor(meat,vegetarian,root) !== id) return null;

    const prep = {...base.prep};
    const ingredients = base.ingredients.map(i=>[...i]);
    if (root !== 'parsnips') {
      const index = ingredients.findIndex(i=>i[0]==='parsnips');
      const rootWeight = ingredients[index][2];
      if (root === 'carrots') {
        ingredients.find(i=>i[0]==='carrots')[2] += rootWeight;
        ingredients.splice(index,1);
      } else {
        ingredients[index] = [root,rootChoices[root].label,rootWeight,'g','Fresh produce'];
      }
      delete prep.parsnips;
      prep[root] = rootChoices[root].prep;
    }
    const resolveRootKeys = keys => [...new Set(keys.map(key=>key==='parsnips'?root:key))];
    const household = {base:base.id,root,vegetarian,meat};
    const rootDescription = root === 'carrots' ? 'carrots' : 'carrots and ' + root;
    const firstPrep = resolveRootKeys(base.firstPrep);
    if (!vegetarian) {
      return {...base,id,household,ingredients,prep,firstPrep,cost:0,
        description:'Chicken stew with '+rootDescription+' and soft thyme dumplings.',
        beginnerTasks:base.beginnerTasks.map(t=>({...t,uses:resolveRootKeys(t.uses)}))};
    }

    const total = meat + vegetarian, mixed = meat > 0, share = vegetarian / total;
    const quantities = new Map(ingredients.map(row=>[row[0],row[2]]));
    const sizedIngredients = ingredients.filter(i=>mixed||!['chicken-thighs','chicken-stock'].includes(i[0]))
      .map(([key,label,qty,unit,aisle])=>[key,label,qty*(['chicken-thighs','chicken-stock'].includes(key)?meat:total)/base.servings,unit,aisle]);
    const vegStock = quantities.get('chicken-stock') * vegetarian / base.servings;
    sizedIngredients.push(['veg-stock','Prepared vegetarian vegetable stock',vegStock,'ml','Cupboard'],
      ['cannellini-beans','Tinned cannellini beans',vegetarian/2,'tins','Cupboard']);
    prep['veg-stock'] = 'Use stock marked suitable for vegetarians. If using a cube or concentrate, prepare it following the packet, then measure '+vegStock+' ml.';
    prep['cannellini-beans'] = 'Use tinned, ready-cooked beans. Drain and rinse the amount shown in a sieve.';
    const chickenStock = quantities.get('chicken-stock') * meat / base.servings;
    const panTools = mixed ? ['2 suitably sized saucepans with lids','2 separate stirring spoons'] : ['Saucepan with lid','Wooden spoon'];
    const checkRoots = 'Check the roots with a fork. They should be nearly tender. Simmer longer if needed before adding the dumplings.';
    const tasks = [
      task('Soften the vegetables',resolveRootKeys(['onion','carrots','parsnips','olive-oil']).join(' '),
        (total>8?'Use roomy saucepans. Work in batches if the vegetables will crowd the pan or either stew would fill its pan too high. Divide the amounts over the batches before you start. ':'')+
        'Heat the measured oil in a saucepan over medium heat. Add the diced onion and prepared '+rootDescription+'. Stir often for 8 minutes. Add a pinch of black pepper once the onion softens.'+
        (mixed?' Before handling the chicken, move about '+Math.round(share*100)+'% of the softened vegetables into a second saucepan for the vegetarian portions. Leave the rest in the chicken saucepan.':''),
        mixed?'The vegetables have softened and the two pans are ready.':'The onion is soft and the roots have started to colour.',panTools),
      {...task(mixed?'Start the chicken stew simmer and the vegetarian stew':'Start the vegetarian stew simmer',
        mixed?'veg-stock cannellini-beans chicken-thighs chicken-stock':'veg-stock cannellini-beans',
        'Pour '+vegStock+' ml of prepared vegetarian stock into the vegetarian saucepan and add the drained beans. Bring to a gentle simmer.'+
        (mixed?' On a separate raw-meat board, cut the chicken thighs into 3 cm pieces. Add them and '+chickenStock+' ml of prepared chicken stock to the chicken saucepan. Wash your hands and clean the raw-meat board, knife and work surface. Use separate spoons for the two pans. Bring the chicken stew to a gentle simmer. Once both pans are simmering, start a 20-minute timer.':' Start a 20-minute timer when the stew begins simmering.')+
        ' Move straight on to mix the dumplings. Stir '+(mixed?'each pan with its own spoon':'the stew')+' after about 7 and 14 minutes. '+
        (mixed?'When the timer finishes, '+probe('the largest chicken piece')+' ':'')+checkRoots,
        mixed?'Both pots have simmered for at least 20 minutes, the chicken is cooked through and the roots in both pans are nearly tender.':'The stew has simmered for 20 minutes and the roots are nearly tender.',
        [...panTools,...(mixed?['Separate raw-meat board and knife']:[])]),
        whileCooking:'Start the 20-minute simmer timer, then mix the dumpling dough. Wait for the simmer and check the stew before adding dumplings.'},
      task('Mix the thyme dumplings','self-raising-flour butter milk dried-thyme',
        'While the stew simmers, rub the cold butter into the flour and thyme in a mixing bowl until crumbly. Stir in the milk just until a soft dough forms. Keep the dough in the bowl until the simmer is finished.',
        'The dough is soft and the stew is still simmering.',['Mixing bowl','Spoon']),
      task('Add and steam the dumplings','',
        'Wait for the first simmer timer and check the roots'+(mixed?' in both pans and the chicken':'')+' before adding the dumplings. Use two spoons to drop '+(vegetarian*2)+' spoonfuls of dough onto the vegetarian stew'+(mixed?', then drop '+(meat*2)+' onto the chicken stew with separate spoons': '')+'. Put the lid'+(mixed?'s on both pans':' on the pan')+' and start a timer for 15–18 minutes. Simmer gently without stirring. At 15 minutes split a dumpling'+(mixed?' from each pan':'')+' to check that the centre is fluffy with no wet dough. If needed, cover and cook longer.',
        'The dumplings are fluffy all the way through.',mixed?['2 pairs of spoons for the dumplings']:['Two spoons']),
      task('Serve the stew and dumplings','',
        mixed?'Serve the vegetarian stew first, using its own ladle and bowls. Then use a different ladle to serve the chicken stew.':'Ladle the stew into bowls and share out the dumplings.',
        'Each bowl has its own stew and two dumplings.',mixed?['2 ladles','Bowls']:['Ladle','Bowls'])
    ].map((stage,sourceStage)=>({...stage,uses:stage.uses.filter(Boolean),sourceStage}));
    return {...base,id,household:{...household,meatIngredients:['chicken-thighs','chicken-stock'],vegetarianIngredients:['veg-stock','cannellini-beans']},
      servings:total,fixedBatch:true,cost:0,firstPrep,prep,
      title:mixed?'Chicken and vegetarian root veg stew with thyme dumplings':'Vegetarian root veg stew with thyme dumplings',
      description:'Thyme dumplings and '+rootDescription+' with '+(mixed?'separate chicken and cannellini bean stews.':'cannellini beans and vegetarian stock.'),
      batchNote:meat+' meat · '+vegetarian+' vegetarian. Change the portion counts above to update the ingredients.',
      flavour:'Thyme, softened roots and a rich broth give both versions the same cosy flavour.',
      safety:{...base.safety,cooking:mixed?base.safety.cooking:'Use fully cooked tinned beans and simmer until the roots and dumplings are cooked through.'},
      ingredients:sizedIngredients,beginnerTasks:tasks,steps:tasks.map(t=>t.instructions)};
  }


  const householdPortionLimit = 12;
  const familyPairs = [
    {meat:'beef-chilli', vegetarian:'three-bean-chilli', title:'Smoky bean chilli with lime rice', protein:'beef'},
    {meat:'beef-bolognese', vegetarian:'lentil-bolognese', title:'Tomato and lentil ragù with spaghetti', protein:'beef'},
    {meat:'chicken-fajitas', vegetarian:'veggie-fajitas', title:'Smoky pepper and bean fajitas', protein:'chicken'}
  ];
  const pairFor = id => familyPairs.find(pair=>pair.meat===id||pair.vegetarian===id);
  const validSplit = (meat, vegetarian) => [meat,vegetarian].every(n=>Number.isInteger(n)&&n>=0&&n<=householdPortionLimit)&&meat+vegetarian>0;

  function buildPairedMeal(pair, meat, vegetarian, scaleInstruction) {
    const vegetableRecipe = catalogue.find(r=>r.id===pair.vegetarian);
    const total = meat + vegetarian, chicken = pair.protein==='chicken';
    const meatKey = chicken?'chicken-breast':'beef-mince';
    const oilKey = pair.vegetarian==='lentil-bolognese'?'rapeseed-oil':'olive-oil';
    const meatName = chicken?'Boneless skinless chicken breast':'Lean beef mince';
    const id = pair.vegetarian+'~split-'+meat+'-'+vegetarian;
    const ingredients = vegetableRecipe.ingredients.map(([key,name,qty,...rest])=>
      [key,name,window.cookRecipeQuantity(vegetableRecipe,key,qty,total),...rest]);
    ingredients.push([meatKey,meatName,meat*(chicken?150:125),'g','Meat & fish'],
      [oilKey,oilKey==='olive-oil'?'Olive oil for the meat':'Rapeseed oil for the meat',meat/6,'tbsp','Oils & condiments']);
    const prep = {...vegetableRecipe.prep,
      [meatKey]:chicken?'Weigh the chicken and keep it chilled until the separate chicken step.':
        'Weigh the mince and keep it chilled until the separate meat step.',
      [oilKey]:'Measure this oil into a separate bowl for the meat pan.'};
    const oilName = oilKey==='olive-oil'?'olive oil':'rapeseed oil';
    const cookMeat = task(chicken?'Fry the chicken separately':'Cook the beef mince separately', meatKey+' '+oilKey,
      (chicken
        ? 'Cut the chicken into even strips on a board reserved for raw meat. Heat the measured '+oilName+' in a separate frying pan over medium-high heat. Fry the chicken in uncrowded batches for 5–7 minutes per batch, turning the strips as they brown. '
        : 'Heat the measured '+oilName+' in a separate frying pan over medium-high heat. Fry the mince in uncrowded batches for around 8–10 minutes per batch. Break it into small pieces with a spoon and stir regularly. ') +
      probe(chicken?'the thickest chicken strips':'the thickest pieces of mince') +
      ' Use clean utensils to transfer cooked meat to a clean plate. Wash your hands and clean the surfaces and utensils that touched raw meat. Keep the meat pan and utensils away from the vegetarian food.',
      'The meat is cooked through and has its own clean serving utensils.',
      ['Separate frying pan','Food thermometer','Clean plate',chicken?'Separate raw-meat board and knife':'Wooden spoon',chicken?'Tongs':'Serving spoon']);
    const veggieTasks = vegetableRecipe.beginnerTasks.map(stage=>({...stage,
      instructions:scaleInstruction(stage.instructions,vegetableRecipe,total),
      ...(stage.ingredientAmounts?{ingredientAmounts:Object.fromEntries(Object.entries(stage.ingredientAmounts).map(([key,qty])=>
        [key,window.cookRecipeQuantity(vegetableRecipe,key,qty,total)]))}:{})}));
    const finishIndex = veggieTasks.findIndex(t=>/^(?:Serve the chilli|Toss pasta with lentil ragù|Fill the tortillas)/.test(t.title));
    if (finishIndex<0) return null;
    const chilli = pair.vegetarian==='three-bean-chilli';
    const serve = task('Serve the vegetarian portions first',[meatKey,...(chicken?['tortillas']:chilli?['rice','lime']:['spaghetti'])].join(' '),
      chicken
        ? 'Fill the vegetarian wraps with the vegetable and bean filling and salsa first. Use a separate utensil to add the cooked chicken to the remaining wraps. Serve both versions while hot.'
        : (chilli?'Divide the rice between the plates and squeeze the lime over it. Spoon the vegetarian chilli onto the vegetarian plates first. ':
          'Divide the spaghetti between the plates and spoon lentil sauce onto the vegetarian portions first. ') +
          'Use a clean spoon to stir the cooked beef into the sauce still in the pan. Heat until steaming hot, then spoon it onto the meat portions.',
      'The vegetarian portions are served separately and the meat portions are hot.', ['Separate serving spoon','Plates']);
    const stages = veggieTasks.slice(0,finishIndex);
    if (total>8) stages.unshift(task('Plan your batches','',
      'Set out enough roomy pans so the vegetarian base, the separate meat and any rice, pasta or tortillas can finish together. Divide preparation quantities by batch before you start. If you cannot cook all portions at once, work out how you will keep finished food safely hot; never leave cooked batches standing at room temperature. Use separate utensils and do not plate either version until both are ready.',
      'You know how many batches you need.',[]));
    // The rice or spaghetti must already be cooking when the meat starts, so
    // both components finish near the same time. Warming tortillas is a short
    // finishing job: do it before the last chicken pan work, then assemble promptly.
    const starchIndex=stages.findIndex(t=>/^(?:Meanwhile cook rice|Meanwhile cook spaghetti|Warm the tortillas)/i.test(t.title));
    if(starchIndex>=0){
      const starch=stages[starchIndex];
      stages[starchIndex]={...starch,instructions:starch.instructions+
        (chicken?
          ' Stack the warmed tortillas under a clean tea towel and move directly to the chicken pan so the hot filling is ready just before serving.':
          ' Start a packet-time timer as soon as the rice or pasta goes into the water. Move straight to the separate meat pan while it cooks; do not wait for it to finish before the next step. Check the timer and drain the pasta or fluff the rice when ready. Keep it covered and hot until both versions are ready.')};
      stages.splice(starchIndex+1,0,cookMeat);
    }else stages.push(cookMeat);
    stages.push(serve);
    const beginnerTasks = stages.map((stage,sourceStage)=>({...stage,sourceStage}));
    return {...vegetableRecipe,id,title:pair.title+' with '+pair.protein+' option',
      description:'One shared vegetarian base, with '+pair.protein+' cooked separately for the meat portions.',
      household:{base:pair.vegetarian,meat,vegetarian,meatIngredients:[meatKey,oilKey]},ingredients,prep,
      servings:total,fixedBatch:true,cost:0,time:vegetableRecipe.time+(total>8?15:5),
      batchNote:meat+' meat · '+vegetarian+' vegetarian. Change the portion counts above to update the ingredients.',
      requiredAppliances:['hob'],beginnerTasks,steps:beginnerTasks.map(stage=>stage.instructions),
      safety:{...vegetableRecipe.safety,cooking:'Cook the meat in its own pan and check it is thoroughly cooked. Serve the vegetarian portions with separate utensils.'},
      reviewStatus:'Kitchen test pending'};
  }

  function splitCounts(recipe, portions) {
    if (recipe.household) {
      const {vegetarian,root} = recipe.household;
      return {vegetarian,meat:portions-vegetarian,root};
    }
    const pair = pairFor(recipe.id);
    return {vegetarian:pair?.vegetarian===recipe.id?portions:0,meat:pair?.vegetarian===recipe.id?0:portions,
      root:supportsFamilyStew(recipe)?'parsnips':undefined};
  }

  function householdIdFor(recipe, {meat, vegetarian, root}) {
    if (!validSplit(meat,vegetarian)) return null;
    if (supportsFamilyStew(recipe)) {
      const id = familyStewIdFor(meat,vegetarian,root);
      return id && meat && recipe.chickenCut?.selected === 'breast' ? id + '~breast' : id;
    }
    const pair = pairFor(recipe.household?.base||recipe.id);
    if (!pair) return null;
    if (!meat) return pair.vegetarian;
    if (!vegetarian) return pair.meat;
    return pair.vegetarian+'~split-'+meat+'-'+vegetarian;
  }

  function resolveHouseholdMeal(id, base, scaleInstruction) {
    if (supportsFamilyStew(base)) return resolveFamilyStew(id,base);
    const pair = pairFor(base?.id);
    const counts = id.match(/~split-(\d{1,2})-(\d{1,2})$/);
    if (!pair || !counts || base.id!==pair.vegetarian) return null;
    const meat = Number(counts[1]), vegetarian = Number(counts[2]);
    if (!meat || !vegetarian || !validSplit(meat,vegetarian)) return null;
    return buildPairedMeal(pair,meat,vegetarian,scaleInstruction);
  }

  const sameHouseholdMeal = (recipe, other) => !!recipe&&!!other&&
    (recipe.id===other.id||recipe.household?.base===other.id||
      (!!pairFor(recipe.household?.base||recipe.id)&&pairFor(recipe.household?.base||recipe.id)===pairFor(other.household?.base||other.id)));

  window.CookHouseholdMeals = {
    supports:recipe=>supportsFamilyStew(recipe)||!!pairFor(recipe?.household?.base||recipe?.id),
    isStew:supportsFamilyStew, roots:rootChoices, portionLimit:householdPortionLimit,
    counts:splitCounts, sameFamily:sameHouseholdMeal, idFor:householdIdFor, resolve:resolveHouseholdMeal
  };
})();
