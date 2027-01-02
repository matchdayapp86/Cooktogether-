/* Familiar meals for two, with quantities that scale down for one. */
(() => {
  'use strict';

  const produce = 'Fresh produce';
  const meat = 'Meat & fish';
  const chilled = 'Chilled';
  const cupboard = 'Cupboard';
  const frozen = 'Frozen';
  const tins = 'Tins & jars';
  const appearances = {
    Chicken: ['🍗', 'golden'], Fish: ['🐟', 'ocean'], Pork: ['🍳', 'coral'],
    Beef: ['🥩', 'ember'], Vegetarian: ['🥕', 'sage']
  };
  const task = (title, uses, instructions, check, tools, whileCooking) => ({
    title, uses: uses.split(' '), instructions, check, tools, skills: [],
    ...(whileCooking ? {whileCooking} : {})
  });
  const probe = food => 'Use a clean food thermometer to check the centre of '+food+' reaches 75°C for 30 seconds. If it needs longer, keep cooking and check again.';
  const rawCleanup = 'Wash your hands and anything that touched the raw meat before handling other food.';
  const grateCheese = 'Grate the cheese on the large holes of a box grater.';
  const sliceCucumber = 'Wash the cucumber and cut it into thin slices.';
  const drainCorn = 'Drain the sweetcorn in a sieve, then weigh the kernels.';
  const measureOil = 'Measure the oil before turning on the heat.';

  function add(id, title, category, mealType, time, requiredAppliances, description, flavour, allergens, ingredients, firstPrep, tasks) {
    const [emoji, theme] = appearances[category];
    window.COOK_RECIPES.push({
      id, title, category, mealType, time, requiredAppliances, description, flavour, allergens, emoji, theme,
      servings: 2, cost: 0,
      tags: [mealType, 'Everyday Meals', ...(time <= 30 ? ['Quick'] : []), 'New to test'],
      reviewStatus: 'Kitchen test pending',
      firstPrep: firstPrep.split(' '),
      ingredients: ingredients.map(([key, name, amount, unit, aisle]) => [key, name, amount, unit, aisle]),
      prep: Object.fromEntries(ingredients.map(([key, , , , , note]) => [key, note])),
      steps: tasks.map(stage => stage.instructions),
      beginnerTasks: tasks.map((stage, sourceStage) => ({...stage, sourceStage}))
    });
  }

  add('paprika-chicken-chips-beans', 'Paprika chicken with chips and baked beans', 'Chicken', 'Dinner', 40, ['oven', 'hob'],
    'Pan-cooked chicken, crisp oven chips and baked beans in tomato sauce.',
    'Mild smoked paprika gives the chicken a smoky crust. The tomato sauce from the beans goes well with the chips.',
    ['Check the baked beans label'],
    [
      ['potatoes', 'Potatoes', 450, 'g', produce, 'Scrub the skins and dry well. Cut into chips about 1 cm thick just before roasting.'],
      ['chicken-breast', 'Boneless skinless chicken breast', 300, 'g', meat, 'Keep chilled. Slice into strips about 2 cm thick on a separate board when the chips are nearly halfway through.'],
      ['vegetable-oil', 'Vegetable oil', 2, 'tbsp', cupboard, 'Use half for the chips and half for the chicken.'],
      ['smoked-paprika', 'Mild smoked paprika', 1, 'tsp', cupboard, 'Measure for the chicken.'],
      ['baked-beans', 'Baked beans in tomato sauce', 300, 'g', tins, 'Keep the beans in their sauce.']
    ], 'potatoes vegetable-oil smoked-paprika', [
      {...task('Get the chips in the oven', 'potatoes vegetable-oil',
        'Heat the oven to 210°C fan / 230°C conventional. Scrub and dry the potatoes. Cut them into chips about 1 cm thick. Toss with half the oil and spread on a large baking tray in one layer. Roast for 25–30 minutes, turning after 15 minutes.',
        'The chips are spaced out so they can crisp up.', ['Oven', 'Baking tray', 'Knife', 'Board', 'Turner'],
        'Once the chips are in and the timer is running, open the beans and get the frying pan and separate board ready for the chicken.'), ingredientAmounts:{'vegetable-oil':1}, ingredientStates:{'vegetable-oil':'Vegetable oil · for chips'}},
      {...task('Season and fry the chicken', 'chicken-breast smoked-paprika vegetable-oil',
        'After turning the chips, cut the chicken into strips about 2 cm thick on a separate board. Coat with the paprika and a small pinch of salt. '+rawCleanup+' Heat the remaining oil in a frying pan over medium-high heat. Fry in one layer for 8–10 minutes, turning the strips halfway through. '+probe('the thickest strip'),
        'The chicken is browned and cooked through.', ['Knife', 'Separate board', 'Frying pan', 'Tongs', 'Food thermometer']), ingredientAmounts:{'vegetable-oil':1}, ingredientStates:{'vegetable-oil':'Vegetable oil · for chicken'}},
      task('Heat the beans and serve', 'baked-beans potatoes chicken-breast',
        'Put the beans and their sauce in a small saucepan. Warm over low heat for 4–5 minutes, stirring often, until steaming hot. Check the chips are golden and soft inside. Serve with the chicken and spoon the beans alongside.',
        'The chips are golden and the chicken and beans are hot.', ['Saucepan', 'Spoon'])
    ]);

  add('crispy-fish-finger-rolls', 'Crispy fish finger rolls with lemon mayo', 'Fish', 'Dinner', 30, ['oven'],
    'Oven-baked fish fingers in soft rolls with cucumber and lemon mayo.',
    'Fine breadcrumbs turn crisp in the oven and lemon cuts through the creamy mayo.',
    ['Fish', 'Egg (mayonnaise)', 'Wheat (breadcrumbs and rolls)'],
    [
      ['white-fish', 'Skinless boneless cod fillets', 280, 'g', meat, 'Keep chilled. Check for stray bones and cut into thick fingers just before coating.'],
      ['breadcrumbs', 'Dried breadcrumbs', 45, 'g', cupboard, 'Put into a shallow dish for coating the fish.'],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, measureOil],
      ['mayonnaise', 'Mayonnaise', 3, 'tbsp', cupboard, 'Put about a third in a dish for the raw fish. Keep the rest in a separate clean bowl for the rolls.'],
      ['lemon-juice', 'Lemon juice', 10, 'ml', produce, 'Measure for the serving mayo.'],
      ['bread-rolls', 'Soft bread rolls', 2, 'whole', 'Bakery', 'Split the rolls and set them aside.'],
      ['cucumber', 'Cucumber', 90, 'g', produce, sliceCucumber]
    ], 'cucumber bread-rolls breadcrumbs mayonnaise lemon-juice', [
      task('Get the tray and rolls ready', 'bread-rolls cucumber mayonnaise lemon-juice',
        'Heat the oven to 200°C fan / 220°C conventional and line a baking tray. Split the rolls and slice the washed cucumber. In a clean bowl, stir the lemon juice into about two-thirds of the mayo and set aside.',
        'The rolls, cucumber and lemon mayo are ready before you handle the fish.', ['Oven', 'Baking tray', 'Baking paper', 'Knife', 'Board', 'Bowl']),
      task('Coat the fish fingers', 'white-fish mayonnaise breadcrumbs vegetable-oil',
        'Check the chilled fish for bones. Pat dry with kitchen paper and cut into strips about 2 cm thick. Brush the strips lightly with the rest of the plain mayo and press them into the breadcrumbs. Spread them on the tray and drizzle with oil. Discard mayo and crumbs that touched raw fish. Wash your hands and the equipment you used.',
        'Each piece has a thin, even coating and space around it.', ['Separate board', 'Knife', 'Shallow dish', 'Pastry brush or spoon']),
      task('Bake and fill the rolls', 'white-fish bread-rolls cucumber mayonnaise',
        'Bake the fish for 12–16 minutes, turning halfway through. Check that the centre of the thickest piece is steaming hot, opaque and flakes easily with a fork. Cook longer and check again if needed. Spread the rolls with the lemon mayo and add the cucumber and hot fish.',
        'The coating is crisp and the fish is cooked right through.', ['Oven gloves', 'Turner', 'Fork'])
    ]);

  add('ham-cheddar-omelette-toast', 'Ham and cheddar omelette with toast', 'Pork', 'Dinner', 15, ['hob', 'toaster'],
    'A folded omelette with warm ham, melted cheddar and toast on the side.',
    'Mature cheddar and black pepper give the eggs plenty of flavour.',
    ['Egg', 'Milk', 'Wheat (bread)'],
    [
      ['eggs', 'Eggs', 4, 'whole', chilled, 'Keep in their shells until you are ready to whisk the eggs.'],
      ['cooked-ham', 'Cooked sliced ham', 80, 'g', chilled, 'Cut into bite-sized strips and keep chilled until cooking.'],
      ['cheddar', 'Mature cheddar', 45, 'g', chilled, grateCheese],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, 'Measure for the eggs.'],
      ['butter', 'Butter', 10, 'g', chilled, 'Divide into one small piece per omelette.'],
      ['bread-slices', 'Bread', 2, 'slices', 'Bakery', 'Allow one slice per person and toast near the end.']
    ], 'cooked-ham cheddar butter bread-slices', [
      task('Get the filling ready', 'cooked-ham cheddar',
        'Cut the ham into bite-sized strips and grate the cheese. Divide both into one pile per person. Get a small non-stick frying pan and a spatula ready.',
        'Each omelette has its own pile of filling.', ['Knife', 'Board', 'Grater', 'Frying pan', 'Spatula']),
      task('Make one omelette at a time', 'eggs black-pepper butter cooked-ham cheddar bread-slices',
        'Whisk two eggs per person with their share of the pepper. Melt one piece of butter in the pan over medium-low heat. Pour in one portion of egg. As it sets, pull the edges towards the middle with a spatula and tilt the pan so uncooked egg runs to the edges. When there is no runny egg, put one pile of ham and cheese on one half. Fold the other half over and cook for 1–2 minutes until the cheese melts. Repeat for the other portions. Toast the bread and serve.',
        'The eggs are set all the way through and the cheese is melted.', ['Bowl', 'Fork', 'Frying pan', 'Spatula', 'Toaster'])
    ]);

  add('lemon-butter-pork-rice-peas', 'Lemon butter pork chops with rice and peas', 'Pork', 'Dinner', 30, ['hob'],
    'Pan-fried pork chops with fluffy rice, peas and a little lemon butter.',
    'Butter picks up the browned bits in the pan. Lemon gives the juices a fresh finish.',
    ['Milk'],
    [
      ['pork-chops', 'Boneless pork loin chops', 2, 'whole', meat, 'Choose chops about 2 cm thick. Keep them chilled until you heat the frying pan.'],
      ['rice', 'Basmati rice', 140, 'g', cupboard, 'Measure the rice and check the packet for water and cooking time.'],
      ['peas', 'Frozen peas', 140, 'g', frozen, 'Weigh and keep frozen until cooking.'],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, measureOil],
      ['butter', 'Butter', 20, 'g', chilled, 'Measure for finishing the pan juices.'],
      ['lemon-juice', 'Lemon juice', 15, 'ml', produce, 'Measure for the pan juices.']
    ], 'rice peas vegetable-oil butter lemon-juice', [
      task('Start the rice', 'rice',
        'Cook the rice according to the packet. Follow its advice for water, heat and whether to use a lid. Keep its timer running while you cook the chops.',
        'The rice is cooking at the heat shown on the packet.', ['Saucepan', 'Measuring jug'],
        'Start the pork chops once the rice is cooking.'),
      task('Fry the pork chops', 'pork-chops vegetable-oil',
        'Heat the oil in a frying pan over medium-high heat. Pat the chops dry with kitchen paper and season with a small pinch of salt and pepper. '+rawCleanup+' Fry the chops for about 4–6 minutes on each side. '+probe('the thickest chop, inserting the probe from the side')+' Transfer to a clean plate.',
        'The chops are golden and cooked through.', ['Frying pan', 'Tongs', 'Food thermometer', 'Clean plate']),
      task('Finish the peas and lemon butter', 'peas butter lemon-juice pork-chops rice',
        'Cook the peas according to the packet. Take the frying pan off the heat, add the butter and tip the pan to swirl it until melted. Stir in the lemon juice and scrape the browned bits from the base with a wooden spoon. Drain the peas and finish the rice as directed on its packet. Serve with the pork and spoon the lemon butter over it.',
        'The sides are hot and the butter and lemon have mixed with the pan juices.', ['Saucepan', 'Colander', 'Wooden spoon'])
    ]);

  add('sausage-pepper-buns', 'Sausage and sweet pepper rolls', 'Pork', 'Dinner', 35, ['hob'],
    'Pork sausages and soft red peppers tucked into rolls with ketchup.',
    'Letting the peppers and onions soften in the pan brings out their sweetness.',
    ['Wheat (rolls)', 'Check sausage and ketchup labels'],
    [
      ['pork-sausages', 'Pork sausages', 4, 'whole', meat, 'Keep chilled until the pan is ready. Read the packet for cooking instructions.'],
      ['peppers', 'Red pepper', 1, 'whole', produce, 'Wash, remove stalk and seeds, then cut into thin strips.'],
      ['onion', 'Onion', 0.5, 'whole', produce, 'Peel and slice thinly into half-moons.'],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, measureOil],
      ['bread-rolls', 'Soft bread rolls', 2, 'whole', 'Bakery', 'Split the rolls ready for filling.'],
      ['ketchup', 'Tomato ketchup', 2, 'tbsp', cupboard, 'Keep ready for serving.']
    ], 'peppers onion bread-rolls', [
      task('Slice the pepper and onion', 'peppers onion bread-rolls',
        'Wash the pepper, remove its stalk and seeds, then slice the flesh into thin strips. Peel the onion and cut it into thin half-moons. Split the rolls before handling the raw sausages.',
        'The pepper and onion are sliced thinly enough to soften quickly.', ['Knife', 'Board']),
      task('Cook the sausages', 'pork-sausages vegetable-oil',
        'Heat a little of the oil in a frying pan over medium heat. Add the sausages and follow the packet directions, typically 15–20 minutes, turning every few minutes. '+rawCleanup+' '+probe('the thickest sausage')+' Transfer to a clean plate.',
        'The sausages are browned all over and cooked through.', ['Frying pan', 'Tongs', 'Food thermometer', 'Clean plate']),
      task('Fry the peppers and fill the rolls', 'peppers onion vegetable-oil pork-sausages bread-rolls ketchup',
        'Put the remaining oil in the pan with the peppers and onion. Fry over medium heat for 6–8 minutes, stirring frequently so they soften and brown without sticking. Fill each roll with ketchup, two cooked sausages per person and a share of the peppers and onions.',
        'The vegetables are soft and the rolls are ready to eat.', ['Frying pan', 'Wooden spoon'])
    ]);

  add('paprika-beef-pea-macaroni', 'Beef and pea macaroni', 'Beef', 'Dinner', 30, ['hob'],
    'Macaroni with browned beef mince, peas and a lightly smoky tomato sauce.',
    'Browning the mince first and adding a little smoked paprika gives the tomato sauce more depth.',
    ['Wheat (pasta)'],
    [
      ['pasta', 'Macaroni', 160, 'g', cupboard, 'Measure the dry pasta and check the packet for its cooking time.'],
      ['beef-mince', 'Beef mince', 250, 'g', meat, 'Weigh the mince and keep it chilled until the pan is hot.'],
      ['onion', 'Onion', 0.5, 'whole', produce, 'Peel and finely dice into pieces about 5 mm across.'],
      ['chopped-tomatoes', 'Tinned chopped tomatoes', 300, 'g', tins, 'Open the tin. Keep the juice for the sauce.'],
      ['peas', 'Frozen peas', 100, 'g', frozen, 'Weigh and keep frozen until adding to the sauce.'],
      ['smoked-paprika', 'Mild smoked paprika', 1, 'tsp', cupboard, 'Measure so it is ready to stir in with the tomatoes.'],
      ['vegetable-oil', 'Vegetable oil', 2, 'tsp', cupboard, measureOil]
    ], 'pasta onion chopped-tomatoes smoked-paprika', [
      task('Cook the macaroni', 'pasta',
        'Bring a saucepan of water to a boil. Add the macaroni and cook for the time on the packet, stirring once at the start so it does not stick. Test a cooled piece for a tender centre, then drain carefully in a colander.',
        'The pasta is tender but still holds its shape.', ['Saucepan', 'Spoon', 'Colander'],
        'Once the pasta is cooking, start the sauce in a second pan.'),
      task('Soften the onion and brown the beef', 'onion beef-mince vegetable-oil',
        'Heat the oil over medium heat. Fry the diced onion for 4–5 minutes, stirring frequently. Add the mince, then wash your hands and anything that touched it raw. Fry for 5–7 minutes, pressing the mince with the back of a wooden spoon to break large clumps into small pieces.',
        'The onion is soft and the mince is broken up and browned in patches.', ['Wide frying pan', 'Wooden spoon']),
      task('Finish the sauce and mix in the pasta', 'chopped-tomatoes smoked-paprika peas beef-mince pasta',
        'Stir in the tomatoes and paprika. Bring to a simmer and cook for 10 minutes. Look for a light bubble, and stir every 3 minutes to keep it from sticking. Add the peas for the final 4 minutes, or earlier if the packet calls for longer. Scoop some mince into a mound and use a clean food thermometer to check the middle reaches 75°C for 30 seconds, keeping the probe clear of the pan. Give it longer and check again if needed before stirring in the drained pasta.',
        'The mince has passed the temperature check, the peas are steaming and the sauce clings to the macaroni.', ['Wide frying pan', 'Wooden spoon', 'Food thermometer'])
    ]);

  add('garlic-mayo-chicken-salad-wraps', 'Chicken salad wraps with garlic mayo', 'Chicken', 'Lunch', 10, [],
    'Soft wraps filled with cooked chicken, crisp lettuce, cucumber and garlic mayo.',
    'A little crushed garlic and lemon turn ordinary mayo into a quick dressing.',
    ['Egg (mayonnaise)', 'Wheat (wraps)'],
    [
      ['cooked-chicken', 'Ready-to-eat cooked chicken breast', 180, 'g', chilled, 'Use chilled ready-to-eat cooked chicken and check the use-by date. Slice or tear into thin strips.'],
      ['tortillas', 'Soft tortilla wraps', 2, 'whole', 'Bakery', 'Use wraps suitable for serving cold.'],
      ['lettuce', 'Lettuce', 50, 'g', produce, 'Wash and pat dry, then tear into small pieces.'],
      ['cucumber', 'Cucumber', 100, 'g', produce, sliceCucumber],
      ['mayonnaise', 'Mayonnaise', 2, 'tbsp', cupboard, 'Measure for the dressing.'],
      ['garlic', 'Garlic clove', 0.5, 'cloves', produce, 'Peel and crush, or chop very finely.'],
      ['lemon-juice', 'Lemon juice', 5, 'ml', produce, 'Measure for the dressing.']
    ], 'lettuce cucumber garlic cooked-chicken', [
      task('Make the garlic mayo', 'garlic mayonnaise lemon-juice',
        'Peel the garlic and crush it with a press, or chop it very finely. Stir it into the mayo with the lemon juice. Taste with a clean spoon and add a little more lemon if you want it sharper.',
        'The garlic is finely crushed and evenly mixed into the mayo.', ['Small bowl', 'Spoon', 'Garlic press or knife']),
      task('Fill and roll the wraps', 'tortillas cooked-chicken lettuce cucumber mayonnaise',
        'Wash and dry the lettuce and cucumber. Tear the lettuce and thinly slice the cucumber. Spread the garlic mayo down the middle of each wrap. Add the lettuce, cucumber and sliced cooked chicken. Fold the bottom up over the filling, then fold the sides in and roll. Serve or refrigerate straight away.',
        'The filling is tucked into the wrap so it does not fall out.', ['Knife', 'Board', 'Spoon'])
    ]);

  add('tuna-sweetcorn-microwave-jackets', 'Jacket potatoes with tuna and sweetcorn', 'Fish', 'Lunch', 25, ['microwave'],
    'Fluffy microwave jacket potatoes piled with creamy tuna and sweetcorn.',
    'A little lemon and black pepper brighten up the filling.',
    ['Fish', 'Egg (mayonnaise)'],
    [
      ['potatoes', 'Large baking potatoes', 2, 'large', produce, 'Choose potatoes around 250–300 g each. Scrub, dry and prick several times with a fork.'],
      ['tuna', 'Tinned tuna in spring water, drained', 120, 'g', tins, 'Drain well and break up the tuna with a fork.'],
      ['sweetcorn', 'Tinned sweetcorn', 80, 'g', tins, drainCorn],
      ['mayonnaise', 'Mayonnaise', 2, 'tbsp', cupboard, 'Measure for the filling.'],
      ['lemon-juice', 'Lemon juice', 10, 'ml', produce, 'Measure for the filling.'],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, 'Measure for the filling.']
    ], 'potatoes tuna sweetcorn', [
      task('Microwave the potatoes', 'potatoes',
        'Scrub and dry the potatoes and prick the skins several times with a fork. Put them on a microwave-safe plate. At 800 W, start with 8 minutes for one potato or 12 minutes for two. Turn them halfway through using oven gloves and tongs. Check the centre with a fork, then cook in 1-minute bursts until soft. Microwave a separate batch if you are serving more than two.',
        'A fork slides easily into the centre of every potato.', ['Microwave', 'Microwave-safe plate', 'Fork', 'Tongs', 'Oven gloves'],
        'Start mixing the tuna filling while the potatoes cook, and turn the potatoes halfway through.'),
      task('Mix the filling and serve', 'tuna sweetcorn mayonnaise lemon-juice black-pepper potatoes',
        'Drain the tuna and sweetcorn. Break up the tuna with a fork and mix it with the sweetcorn, mayo, lemon juice and pepper. Let the potatoes stand for 2 minutes. Using oven gloves if needed, slit the tops carefully to let steam escape and spoon in the filling.',
        'The centres are fluffy and the filling is creamy with no large clumps of tuna.', ['Sieve', 'Bowl', 'Fork', 'Knife'])
    ]);

  add('stovetop-tomato-spinach-pasta', 'Tomato and spinach pasta with cheddar', 'Vegetarian', 'Dinner', 25, ['hob'],
    'Pasta tossed in a quick tomato and garlic sauce with spinach and mature cheddar.',
    'Briefly frying the garlic brings out its flavour. Mature cheddar gives the tomato sauce a savoury finish.',
    ['Wheat (pasta)', 'Milk'],
    [
      ['pasta', 'Penne or fusilli', 180, 'g', cupboard, 'Measure the dry pasta and check the packet for its cooking time.'],
      ['chopped-tomatoes', 'Tinned chopped tomatoes', 400, 'g', tins, 'Open the tin and keep the juice with the tomatoes.'],
      ['garlic', 'Garlic cloves', 2, 'cloves', produce, 'Peel and crush, or chop very finely.'],
      ['spinach', 'Baby spinach', 100, 'g', produce, 'Wash if the pack instructs you to and drain well.'],
      ['cheddar', 'Mature cheddar suitable for vegetarians', 50, 'g', chilled, grateCheese],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, measureOil]
    ], 'pasta chopped-tomatoes garlic spinach cheddar', [
      task('Put the pasta on', 'pasta',
        'Bring a saucepan of water to a boil. Stir in the pasta and follow the packet cooking time. Cool and taste one piece to check the centre is tender before draining. Save a spoonful of the pasta water in a heatproof cup as you drain.',
        'The cooked pasta holds its shape and has no hard centre.', ['Saucepan', 'Colander', 'Heatproof cup'],
        'Make the sauce in a second pan while the pasta cooks.'),
      task('Make the tomato and garlic sauce', 'garlic chopped-tomatoes vegetable-oil',
        'Heat the oil over medium heat and stir the garlic for about 30 seconds, until fragrant. Add the tomatoes straight away to stop the garlic browning. Simmer gently for 10 minutes. The sauce should bubble lightly. Stir every 3 minutes, scraping along the bottom so it does not stick.',
        'The sauce is slightly thicker and the garlic smells sweet.', ['Saucepan', 'Wooden spoon']),
      task('Wilt the spinach and finish', 'spinach pasta cheddar',
        'Stir the spinach into the sauce for about 2 minutes until the leaves soften. If the sauce is thick, add a splash of pasta water and cover briefly with a lid to help the leaves wilt. Stir the drained pasta through the sauce. Take the pan off the heat, add the cheddar and stir until melted.',
        'The spinach is wilted and the sauce coats the pasta.', ['Saucepan with lid', 'Wooden spoon'])
    ]);

  add('cheddar-sweetcorn-fritters', 'Cheddar and sweetcorn fritters with cucumber dip', 'Vegetarian', 'Dinner', 25, ['hob'],
    'Small, golden sweetcorn and cheddar fritters with a cool cucumber yoghurt dip.',
    'The cheddar makes the edges savoury and the sweetcorn stays juicy inside.',
    ['Wheat (flour)', 'Egg', 'Milk'],
    [
      ['sweetcorn', 'Tinned sweetcorn', 220, 'g', tins, drainCorn],
      ['cheddar', 'Mature cheddar suitable for vegetarians', 65, 'g', chilled, grateCheese],
      ['eggs', 'Eggs', 2, 'whole', chilled, 'Leave in the shells until you make the batter.'],
      ['plain-flour', 'Plain flour', 70, 'g', cupboard, 'Weigh into a bowl for the batter.'],
      ['milk', 'Milk', 30, 'ml', chilled, 'Measure for loosening the batter.'],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, measureOil],
      ['cucumber', 'Cucumber', 100, 'g', produce, 'Wash and finely dice into pieces about 5 mm across.'],
      ['yoghurt', 'Natural yoghurt', 120, 'g', chilled, 'Measure for the dip and keep chilled until serving.']
    ], 'sweetcorn cheddar plain-flour cucumber', [
      task('Mix the dip', 'cucumber yoghurt',
        'Wash the cucumber and cut it into very small cubes. Pat it dry with kitchen paper and stir into the yoghurt. Keep the dip chilled while you fry the fritters.',
        'The cucumber pieces are small enough to scoop up with a fritter.', ['Knife', 'Board', 'Bowl', 'Spoon']),
      task('Make the fritter batter', 'plain-flour eggs milk sweetcorn cheddar',
        'Beat the eggs and milk together in a mixing bowl. Add the flour a little at a time and beat out any lumps. Fold in the drained sweetcorn and grated cheese. The batter should hold a mound on a spoon. If it is very stiff, add a teaspoon of water and stir again.',
        'The corn and cheese are coated in thick batter.', ['Mixing bowl', 'Whisk', 'Spoon']),
      task('Fry the fritters', 'vegetable-oil sweetcorn cheddar',
        'Heat a thin layer of oil in a frying pan over medium heat. Use the batter to make three small fritters per person. Spoon them into the pan and flatten each with the back of the spoon so it is roughly 1 cm thick. Fry for 3–4 minutes per side, cooking in batches if needed. Split the thickest fritter and check the middle is set with no wet batter. Serve warm with the cucumber dip.',
        'The fritters are golden on both sides and cooked all the way through.', ['Frying pan', 'Spoon', 'Turner'])
    ]);

  const bakery = 'Bakery';
  const measure = 'Measure and set aside.';
  const keepChilled = 'Keep chilled until needed.';
  const drainTuna = 'Drain the tuna over the sink, then break it into flakes with a fork.';
  const halveTomatoes = 'Wash and cut the cherry tomatoes in half.';
  const drainMozzarella = 'Drain, pat dry with kitchen paper and tear into small pieces.';
  const sliceSpringOnions = 'Wash, cut off the roots and any wilted tips, then slice thinly.';
  const cutPepper = 'Wash, remove the stalk and seeds, then slice into strips.';
  const crushGarlic = 'Peel and finely chop or crush.';
  const pouch = 'Check the pouch for its heating time and microwave power.';
  const cookPouch = 'Heat a fresh pouch of rice according to its packet, opening or venting it first as directed. Open carefully, pointing the steam away from you.';
  const checkPack = 'Check the packet for cooking instructions and allergens.';
  const pastaPan = ['Saucepan', 'Colander', 'Spoon'];

  add('basil-pesto-pasta', 'Basil pesto and cherry tomato pasta', 'Vegetarian', 'Dinner', 20, ['hob'],
    'Penne with basil pesto, cherry tomatoes and a little grated hard cheese.',
    'A spoonful of starchy pasta water loosens the pesto so it coats the penne.', ['Wheat', 'Milk', 'Check the pesto label for nuts'],
    [
      ['pasta', 'Penne pasta', 180, 'g', cupboard, checkPack],
      ['pesto', 'Vegetarian basil pesto', 55, 'g', tins, 'Check the label for vegetarian suitability and measure.'],
      ['cherry-tomatoes', 'Cherry tomatoes', 160, 'g', produce, halveTomatoes],
      ['hard-cheese', 'Vegetarian Italian-style hard cheese', 25, 'g', chilled, 'Finely grate for serving.']
    ], 'pasta pesto cherry-tomatoes hard-cheese', [
      task('Cook the penne', 'pasta cherry-tomatoes hard-cheese', 'Bring a saucepan of water to a boil and cook the penne according to its packet. While it cooks, wash and halve the tomatoes and finely grate the cheese.', 'A piece of penne is tender with a little bite.', [...pastaPan, 'Knife', 'Board', 'Grater']),
      task('Toss with pesto and tomatoes', 'pasta pesto cherry-tomatoes hard-cheese', 'Switch off the hob. Scoop out a little pasta water with a heatproof mug before draining. Return the pasta to the pan, stir in the pesto and add the water a tablespoon at a time until the pesto coats the pasta. Fold in the tomatoes and scatter the cheese over the top.', 'The penne looks glossy and there is no puddle at the bottom of the pan.', ['Heatproof mug', 'Colander', 'Spoon'])
    ]);

  add('tuna-sweetcorn-pasta-salad', 'Tuna and sweetcorn pasta salad', 'Fish', 'Lunch', 20, ['hob'],
    'Cold pasta with flaked tuna, sweetcorn and lemon mayonnaise.',
    'Lemon and black pepper brighten the creamy tuna dressing.', ['Wheat', 'Fish', 'Egg (mayonnaise)'],
    [
      ['pasta', 'Fusilli pasta', 160, 'g', cupboard, checkPack],
      ['tuna', 'Tinned tuna in spring water, drained', 112, 'g', tins, drainTuna],
      ['sweetcorn', 'Tinned sweetcorn, drained', 100, 'g', tins, drainCorn],
      ['mayonnaise', 'Mayonnaise', 3, 'tbsp', cupboard, measure],
      ['lemon-juice', 'Lemon juice', 10, 'ml', produce, measure],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'pasta tuna sweetcorn mayonnaise lemon-juice black-pepper', [
      task('Cook and cool the pasta', 'pasta', 'Boil the fusilli according to its packet until tender. Drain in a colander and rinse under cold running water until cool. Shake off the water well.', 'The pasta is cool and there is no water dripping from the colander.', pastaPan),
      task('Mix the tuna dressing', 'pasta tuna sweetcorn mayonnaise lemon-juice black-pepper', 'Drain the tuna and sweetcorn. In a bowl, stir the mayo, lemon juice and pepper together. Flake the tuna with a fork and fold it in with the sweetcorn and cooled pasta. Serve straight away or cover and refrigerate promptly.', 'The pasta is lightly coated and the tuna is broken into bite-sized flakes.', ['Bowl', 'Sieve', 'Fork', 'Spoon'])
    ]);

  add('garlic-butter-spaghetti', 'Garlic butter spaghetti', 'Vegetarian', 'Dinner', 20, ['hob'],
    'Spaghetti slicked with oregano and garlic butter, finished with grated hard cheese.',
    'Gentle heat takes the sharp edge off the garlic. Pasta water brings the butter and cheese together.', ['Wheat', 'Milk'],
    [
      ['spaghetti', 'Spaghetti', 180, 'g', cupboard, checkPack],
      ['butter', 'Butter', 30, 'g', chilled, measure],
      ['garlic', 'Garlic cloves', 2, 'whole', produce, crushGarlic],
      ['dried-oregano', 'Dried oregano', 0.5, 'tsp', cupboard, measure],
      ['hard-cheese', 'Vegetarian Italian-style hard cheese', 35, 'g', chilled, 'Finely grate.']
    ], 'spaghetti butter garlic dried-oregano hard-cheese', [
      task('Cook the spaghetti', 'spaghetti garlic hard-cheese', 'Cook the spaghetti according to the packet. While it cooks, peel and finely chop the garlic and grate the cheese. Just before draining, save a little pasta water in a heatproof mug.', 'The spaghetti bends easily and is tender with a little bite.', [...pastaPan, 'Heatproof mug', 'Knife', 'Board', 'Grater']),
      task('Make the garlic butter', 'butter garlic dried-oregano spaghetti hard-cheese', 'Melt the butter in the empty pan over low heat. Stir in the garlic and oregano for 30–45 seconds. Take the pan off the heat as soon as the garlic smells fragrant and is still pale. Toss in the spaghetti and stir in most of the cheese. Add pasta water a tablespoon at a time until glossy. Scatter the rest of the cheese over the bowls.', 'The garlic is pale and fragrant and the butter coats the spaghetti.', ['Saucepan', 'Tongs', 'Spoon'])
    ]);

  add('one-pot-cheesy-broccoli-pasta', 'One-pot cheesy broccoli pasta', 'Vegetarian', 'Dinner', 20, ['hob'],
    'Pasta and broccoli cooked together and coated with cream cheese and cheddar.',
    'Mature cheddar gives the quick cream cheese sauce a deeper flavour.', ['Wheat', 'Milk'],
    [
      ['pasta', 'Penne or fusilli pasta', 170, 'g', cupboard, checkPack],
      ['broccoli', 'Broccoli florets', 220, 'g', produce, 'Wash and cut into florets about 2 cm across.'],
      ['cream-cheese', 'Plain cream cheese', 80, 'g', chilled, measure],
      ['cheddar', 'Vegetarian mature cheddar', 55, 'g', chilled, grateCheese],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'pasta broccoli cream-cheese cheddar black-pepper', [
      task('Boil the pasta and broccoli', 'pasta broccoli', 'Bring the water to a boil and start the pasta according to the packet. When the pasta has 3–4 minutes left, add the broccoli. Once both are tender, scoop out some cooking water in a heatproof mug and drain.', 'A fork goes into a broccoli stem easily and the pasta still has a little bite.', [...pastaPan, 'Knife', 'Board', 'Heatproof mug']),
      task('Stir in the cheeses', 'pasta broccoli cream-cheese cheddar black-pepper', 'Put the pasta and broccoli back in the warm pan with the hob off. Stir in the cream cheese, grated cheddar and pepper. Add the saved water a tablespoon at a time and stir until the cheese melts into a smooth sauce. Taste and add a small pinch of salt only if it needs it.', 'The sauce sticks to the pasta and the broccoli is still bright green.', ['Saucepan', 'Spoon'])
    ]);

  add('instant-ramen-egg-peas', 'Instant ramen with egg and peas', 'Vegetarian', 'Lunch', 15, ['hob'],
    'Packet ramen with sliced boiled egg, peas and spring onion.',
    'Spring onion gives the broth a fresh finish. Start with half the packet seasoning and taste before adding more.', ['Egg', 'Wheat', 'Check the ramen label for soya and other allergens'],
    [
      ['instant-ramen', 'Vegetable-flavour instant ramen', 2, 'whole', cupboard, 'Choose a vegetarian packet and read its directions for noodles, water and seasoning.'],
      ['eggs', 'Eggs', 2, 'whole', chilled, keepChilled],
      ['frozen-peas', 'Frozen peas', 100, 'g', frozen, 'Weigh and leave frozen until cooking.'],
      ['spring-onions', 'Spring onions', 2, 'whole', produce, sliceSpringOnions]
    ], 'instant-ramen frozen-peas spring-onions', [
      task('Boil and peel the eggs', 'eggs', 'Bring water to a gentle boil in a small saucepan. Lower the eggs in carefully with a spoon and cook for 9–10 minutes. Transfer to a bowl of cold water, cool enough to handle, then peel and halve.', 'The white and yolk are set.', ['Saucepan', 'Spoon', 'Bowl']),
      task('Cook the noodles and peas', 'instant-ramen frozen-peas spring-onions eggs', 'Cook the ramen and the peas according to their packets. Start the two pans together so both are hot. Use half the seasoning sachet per portion to start. Taste a spoonful of broth and add a little more seasoning if needed. Drain the peas, add to the noodle bowls and top with the egg and sliced spring onion.', 'The peas are steaming hot and the noodles separate easily.', ['Saucepans', 'Colander', 'Ladle', 'Bowls'])
    ]);

  add('quick-teriyaki-veg-noodles', 'Quick teriyaki vegetable noodles', 'Vegetarian', 'Dinner', 15, ['hob'],
    'Straight-to-wok noodles with frozen stir-fry vegetables and a splash of teriyaki.',
    'The vegetables pick up colour in a hot pan before the sweet and savoury sauce goes in.', ['Wheat', 'Soya', 'Check noodle and sauce labels'],
    [
      ['wok-noodles', 'Straight-to-wok wheat noodles', 300, 'g', cupboard, 'Check the pack for how long they need in the pan.'],
      ['stirfry-veg', 'Frozen stir-fry vegetables', 350, 'g', frozen, 'Weigh out and keep frozen until cooking.'],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, measure],
      ['teriyaki', 'Vegetarian teriyaki marinade', 25, 'ml', cupboard, measure],
      ['lime-juice', 'Lime juice', 10, 'ml', produce, measure]
    ], 'wok-noodles stirfry-veg vegetable-oil teriyaki lime-juice', [
      task('Get the vegetables hot', 'stirfry-veg vegetable-oil', 'Heat the oil in a wide frying pan or wok over medium-high heat. Stir-fry the vegetables according to the packet, stirring regularly so they cook evenly. Cook in batches if they crowd the pan.', 'The vegetables are steaming throughout and excess water has mostly evaporated.', ['Frying pan or wok', 'Spatula']),
      task('Add the noodles and teriyaki', 'stirfry-veg wok-noodles teriyaki lime-juice', 'Add the noodles and teriyaki. Lift and toss with tongs until the noodles separate and are steaming hot. Follow the noodle packet for the cooking time. Turn off the heat and stir through the lime juice.', 'The sauce coats the noodles and there are no cold clumps.', ['Tongs'])
    ]);

  add('sausage-tomato-pasta', 'Sausage and tomato pasta', 'Pork', 'Dinner', 25, ['hob'],
    'Penne with sliced cooked sausages and a garlicky tomato sauce.',
    'Garlic and oregano season the passata as it reduces to a sauce thick enough to cling to the pasta.', ['Wheat', 'Check the sausage label'],
    [
      ['pasta', 'Penne pasta', 170, 'g', cupboard, checkPack],
      ['cooked-pork-sausages', 'Fully cooked pork sausages', 180, 'g', chilled, 'Choose ready-to-eat sausages. Slice into rounds about 1 cm thick.'],
      ['passata', 'Passata', 300, 'g', tins, measure],
      ['olive-oil', 'Olive oil', 1, 'tbsp', cupboard, measure],
      ['garlic', 'Garlic cloves', 2, 'whole', produce, crushGarlic],
      ['dried-oregano', 'Dried oregano', 0.5, 'tsp', cupboard, measure]
    ], 'pasta cooked-pork-sausages passata olive-oil garlic dried-oregano', [
      task('Start the pasta', 'pasta', 'Bring water to a boil and cook the penne according to the packet. Keep its timer running while you start the sauce.', 'The pasta is boiling steadily.', pastaPan, 'Start the sauce as soon as the pasta is in the water.'),
      task('Simmer the sausage sauce', 'cooked-pork-sausages passata olive-oil garlic dried-oregano', 'Warm the oil over medium heat in a frying pan. Stir the crushed garlic for 30 seconds, keeping it pale. Add the passata and oregano, then stir in the sliced sausages. Simmer for 8–10 minutes, stirring occasionally, until the sauce thickens and the sausage is piping hot through. Follow the sausage packet if it needs longer.', 'A spoon drawn through the sauce leaves a line briefly and the sausages are steaming inside.', ['Frying pan', 'Spoon']),
      task('Toss the pasta through', 'pasta passata cooked-pork-sausages', 'Drain the pasta, saving a little of its water first. Stir it through the sauce. Add a tablespoon of the saved water if the sauce is too thick. Taste and add a small pinch of pepper if needed.', 'The pasta is hot and evenly coated.', ['Heatproof mug', 'Colander', 'Spoon'])
    ]);

  add('hob-macaroni-cheese', 'Simple stovetop macaroni cheese', 'Vegetarian', 'Dinner', 25, ['hob'],
    'Macaroni folded through a smooth cheddar sauce with a little mustard.',
    'Mature cheddar and a little Dijon give the sauce a rounded flavour.', ['Wheat', 'Milk', 'Mustard'],
    [
      ['pasta', 'Macaroni pasta', 180, 'g', cupboard, checkPack],
      ['butter', 'Butter', 20, 'g', chilled, measure],
      ['plain-flour', 'Plain flour', 20, 'g', cupboard, measure],
      ['milk', 'Semi-skimmed milk', 300, 'ml', chilled, measure],
      ['cheddar', 'Vegetarian mature cheddar', 100, 'g', chilled, grateCheese],
      ['dijon-mustard', 'Dijon mustard', 5, 'g', cupboard, measure]
    ], 'pasta butter plain-flour milk cheddar dijon-mustard', [
      task('Get the macaroni cooking', 'pasta', 'Boil the macaroni according to its packet. Drain it once tender. Start the sauce in a second pan while the macaroni cooks.', 'The macaroni is tender with a little bite.', pastaPan),
      task('Whisk the sauce base', 'butter plain-flour milk', 'Melt the butter over medium-low heat. Stir in the flour and cook for 1 minute, stirring constantly. Pour in a small splash of milk and whisk smooth. Add another splash and whisk again. Gradually whisk in all the milk. Bring to a gentle bubble and stir for 3–5 minutes until thickened.', 'The sauce is smooth and coats the back of a spoon.', ['Saucepan', 'Whisk', 'Spoon']),
      task('Melt the cheese and finish', 'cheddar dijon-mustard pasta', 'Take the sauce off the heat. Stir in the grated cheddar and Dijon until the cheese melts. Fold in the drained macaroni and taste before adding any salt. Serve while hot.', 'The macaroni is coated in a smooth sauce with no lumps of cheese.', ['Spoon'])
    ]);

  add('easy-peanut-butter-noodles', 'Easy peanut butter and lime noodles', 'Vegetarian', 'Dinner', 15, ['hob'],
    'Noodles and edamame tossed in a quick peanut butter, light soy and lime sauce.',
    'Lime cuts through the creamy peanut sauce and light soy gives it a savoury edge.', ['Peanut', 'Soya', 'Wheat', 'Egg'],
    [
      ['noodles', 'Dried egg noodles', 150, 'g', cupboard, checkPack],
      ['edamame', 'Frozen shelled edamame', 150, 'g', frozen, 'Weigh out and keep frozen until cooking.'],
      ['peanut-butter', 'Smooth peanut butter', 55, 'g', cupboard, measure],
      ['soy-sauce', 'Light soy sauce', 1, 'tbsp', cupboard, measure],
      ['lime-juice', 'Lime juice', 15, 'ml', produce, measure],
      ['spring-onions', 'Spring onions', 2, 'whole', produce, sliceSpringOnions]
    ], 'noodles edamame peanut-butter soy-sauce lime-juice spring-onions', [
      task('Cook the noodles and edamame', 'noodles edamame', 'Cook the noodles and edamame according to their packets, using separate pans if their timings differ. Save a little noodle cooking water in a heatproof mug before draining.', 'The noodles are tender and the edamame are steaming hot.', ['Saucepans', 'Heatproof mug', 'Colander']),
      task('Mix and toss', 'noodles edamame peanut-butter soy-sauce lime-juice spring-onions', 'Stir the peanut butter, light soy and lime juice together in a bowl. Add the saved hot water one tablespoon at a time and stir until the sauce pours from a spoon. Toss through the hot noodles and edamame, then scatter with sliced spring onion.', 'The sauce is loose enough to coat the noodles without clumping.', ['Bowl', 'Spoon', 'Tongs'])
    ]);

  add('avocado-fried-egg-toast', 'Smashed avocado and fried egg on toast', 'Vegetarian', 'Breakfast', 15, ['hob', 'toaster'],
    'Lemony mashed avocado on toast topped with a fried egg.',
    'Lemon and black pepper bring out the creamy avocado.', ['Egg', 'Wheat'],
    [
      ['avocado', 'Ripe avocado flesh', 140, 'g', produce, 'Cut around the stone on a board. Twist the halves apart and scoop out the flesh with a spoon.'],
      ['eggs', 'Eggs', 2, 'whole', chilled, keepChilled],
      ['bread-slices', 'Bread', 4, 'slices', bakery, 'Toast near serving.'],
      ['lemon-juice', 'Lemon juice', 10, 'ml', produce, measure],
      ['vegetable-oil', 'Vegetable oil', 2, 'tsp', cupboard, measure],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'avocado lemon-juice vegetable-oil black-pepper', [
      task('Mash the avocado', 'avocado lemon-juice black-pepper', 'Put the avocado on a stable board. Cut around the stone, rotate the halves to separate them, then scoop the stone and flesh out with a spoon. Discard the stone. Mash the flesh with the lemon and pepper using a fork.', 'The mash is spreadable with a few small lumps.', ['Knife', 'Board', 'Bowl', 'Spoon', 'Fork']),
      task('Fry the eggs and toast the bread', 'eggs bread-slices vegetable-oil avocado', 'Warm the oil in a non-stick frying pan over medium heat. Crack in the eggs without crowding them. Turn the heat down if the edges brown too fast. Fry for 3–5 minutes, then cover and continue on low if needed until the yolks and whites are set. Toast the bread while the eggs cook. Spread the avocado and put the eggs on top.', 'The whites are opaque and the yolks are set.', ['Frying pan', 'Lid', 'Turner', 'Toaster'])
    ]);

  add('microwave-mug-omelette', 'Microwave pepper and cheese mug omelette', 'Vegetarian', 'Breakfast', 10, ['microwave'],
    'A fluffy mug omelette with diced red pepper, cheddar and black pepper.',
    'Finely diced pepper adds sweetness and mature cheddar seasons the eggs.', ['Egg', 'Milk'],
    [
      ['eggs', 'Eggs', 4, 'whole', chilled, keepChilled],
      ['peppers', 'Red pepper', 0.5, 'whole', produce, 'Wash, remove the stalk and seeds, and dice into pieces about 5 mm across.'],
      ['cheddar', 'Vegetarian mature cheddar', 40, 'g', chilled, grateCheese],
      ['vegetable-oil', 'Vegetable oil', 1, 'tsp', cupboard, 'Use a thin smear inside each mug.'],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'peppers cheddar vegetable-oil black-pepper', [
      task('Fill one mug per person', 'eggs peppers cheddar vegetable-oil black-pepper', 'Lightly oil large microwave-safe mugs that hold at least 350 ml each. Crack two eggs per mug and beat well with a fork. Stir in each portion of grated cheese, finely diced pepper and black pepper. Keep each mug no more than half full.', 'The egg is well mixed and each mug has room for it to rise.', ['Microwave-safe mugs', 'Fork', 'Knife', 'Board', 'Grater']),
      task('Microwave one mug at a time', 'eggs peppers cheddar', 'Microwave one mug for 45 seconds at 800 W. Stir with the fork, take it out, then microwave for 30 seconds. Cook in further 15-second bursts until the centre is piping hot and fully set. Let the mug stand for 1 minute before eating. Use a tea towel to remove the hot mug and repeat for the remaining portions.', 'The centre is firm, with no liquid egg when checked with a clean spoon.', ['Microwave', 'Fork', 'Spoon', 'Tea towel'])
    ]);

  add('chicken-cheddar-quesadillas', 'Chicken and cheddar quesadillas', 'Chicken', 'Lunch', 20, ['hob'],
    'Pan-toasted wraps with cooked chicken, spring onion and melted cheddar.',
    'Smoked paprika adds warmth and the spring onion keeps the filling fresh.', ['Wheat', 'Milk'],
    [
      ['tortillas', 'Flour tortillas', 2, 'whole', bakery, 'Lay out one per person.'],
      ['cooked-chicken', 'Cooked chicken breast', 160, 'g', chilled, 'Use ready-to-eat chicken. Shred finely or cut it into small pieces and keep chilled.'],
      ['cheddar', 'Mature cheddar', 80, 'g', chilled, grateCheese],
      ['spring-onions', 'Spring onions', 2, 'whole', produce, sliceSpringOnions],
      ['smoked-paprika', 'Mild smoked paprika', 0.5, 'tsp', cupboard, measure]
    ], 'tortillas cooked-chicken cheddar spring-onions smoked-paprika', [
      task('Fill and fold the wraps', 'tortillas cooked-chicken cheddar spring-onions smoked-paprika', 'Mix the shredded chicken with the spring onion and paprika. Scatter half of the cheese over one half of each tortilla. Add an even layer of chicken, then top with the rest of the cheese. Fold the empty side over and press lightly.', 'The filling is spread in a thin layer with a finger-width gap at the edge.', ['Bowl', 'Grater', 'Knife', 'Board']),
      task('Toast and turn each quesadilla', 'tortillas cooked-chicken cheddar', 'Heat a dry non-stick frying pan over medium-low heat. Toast one folded wrap at a time for 3–4 minutes per side. Use a wide spatula to flip it. If the tortilla colours before the filling is steaming hot, turn the heat down and cook a little longer. Cut into wedges on a board.', 'Both sides are golden and the filling is steaming hot and melted.', ['Frying pan', 'Turner', 'Knife', 'Board'])
    ]);

  add('tuna-melt-toasties', 'Tuna melt toasties', 'Fish', 'Lunch', 15, ['hob'],
    'Pan-toasted sandwiches with lemon tuna mayo and melted cheddar.',
    'Black pepper and lemon lift the tuna and the cheddar gives it a crisp, melty edge.', ['Fish', 'Egg (mayonnaise)', 'Milk', 'Wheat'],
    [
      ['tuna', 'Tinned tuna in spring water, drained', 112, 'g', tins, drainTuna],
      ['mayonnaise', 'Mayonnaise', 2, 'tbsp', cupboard, measure],
      ['lemon-juice', 'Lemon juice', 5, 'ml', produce, measure],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure],
      ['bread-slices', 'Bread', 4, 'slices', bakery, 'Allow two slices per person.'],
      ['cheddar', 'Mature cheddar', 70, 'g', chilled, grateCheese],
      ['butter', 'Butter', 15, 'g', chilled, 'Use a thin layer on the outside of each slice.']
    ], 'tuna mayonnaise lemon-juice black-pepper bread-slices cheddar butter', [
      task('Build the toasties', 'tuna mayonnaise lemon-juice black-pepper bread-slices cheddar butter', 'Mix the drained, flaked tuna with mayo, lemon juice and black pepper. Butter one side of each slice of bread. Lay the first slice butter-side down, add cheddar, tuna and the rest of the cheddar, then close with the second slice butter-side up. Divide the fillings evenly between the sandwiches.', 'The butter is on the outsides and the filling stops just short of the bread edges.', ['Bowl', 'Fork', 'Butter knife', 'Grater']),
      task('Toast in a frying pan', 'bread-slices tuna cheddar butter', 'Heat a frying pan over medium-low heat. Toast each sandwich for 3–4 minutes per side, flipping with a wide spatula. Turn down the heat if the bread darkens before the cheese melts. Slice and serve.', 'The bread is golden and the cheese is melted in the centre.', ['Frying pan', 'Turner', 'Knife', 'Board'])
    ]);

  add('crispy-chicken-goujon-wraps', 'Crispy chicken goujon wraps', 'Chicken', 'Lunch', 25, ['oven'],
    'Oven-baked breaded chicken in soft wraps with crisp lettuce and lemon mayo.',
    'Lemon gives the mayo a little tang and the lettuce stays crisp when added just before serving.', ['Wheat', 'Egg (mayonnaise)', 'Check the goujon label'],
    [
      ['chicken-goujons', 'Oven-ready breaded chicken goujons', 260, 'g', chilled, checkPack],
      ['tortillas', 'Flour tortillas', 2, 'whole', bakery, 'Lay out one per person.'],
      ['lettuce', 'Little gem lettuce', 65, 'g', produce, 'Wash, dry well and tear into bite-sized leaves.'],
      ['mayonnaise', 'Mayonnaise', 3, 'tbsp', cupboard, measure],
      ['lemon-juice', 'Lemon juice', 10, 'ml', produce, measure]
    ], 'chicken-goujons tortillas lettuce mayonnaise lemon-juice', [
      task('Bake the goujons', 'chicken-goujons', 'Preheat the oven as directed on the goujon packet. Lay the goujons on a tray with space between them. Bake for the packet time and turn them if instructed. Wash your hands and the tools used to handle them before preparing the salad. '+probe('the thickest goujon'), 'The coating is golden and the chicken is cooked all the way through.', ['Oven', 'Baking tray', 'Oven gloves', 'Tongs', 'Food thermometer']),
      task('Fill and roll the wraps', 'chicken-goujons tortillas lettuce mayonnaise lemon-juice', 'Mix the mayo and lemon juice. Spread it over the middle of each wrap and add the dry lettuce and cooked goujons. Fold the sides in over the ends of the filling and roll up from the side nearest you.', 'The filling is snug in the wrap and the ends are tucked in.', ['Bowl', 'Spoon'])
    ]);

  add('ham-cheddar-pickle-baguettes', 'Ham, cheddar and pickle baguettes', 'Pork', 'Lunch', 10, [],
    'Crusty baguette filled with sliced ham, mature cheddar and sandwich pickle.',
    'Sandwich pickle brings a sweet, sharp bite to the ham and cheese.', ['Wheat', 'Milk', 'Check the pickle label'],
    [
      ['bread', 'Ready-to-eat crusty baguette', 220, 'g', bakery, 'Use baked baguette that can be eaten straight away.'],
      ['cooked-ham', 'Cooked sliced ham', 100, 'g', chilled, keepChilled],
      ['cheddar', 'Mature cheddar', 60, 'g', chilled, 'Cut into thin slices.'],
      ['sandwich-pickle', 'Small-chunk sandwich pickle', 35, 'g', tins, measure],
      ['lettuce', 'Little gem lettuce', 50, 'g', produce, 'Wash and pat dry.']
    ], 'bread cooked-ham cheddar sandwich-pickle lettuce', [
      task('Cut and fill the baguettes', 'bread cooked-ham cheddar sandwich-pickle lettuce', 'Put the baguette on a stable board. Use a serrated bread knife to cut into one piece per person. Lay each piece flat and slice horizontally, keeping your fingers above the knife. Spread pickle on the cut bread, then add the dry lettuce, folded ham and cheddar. Close and serve.', 'The filling reaches both ends and the bread closes comfortably.', ['Bread knife', 'Board', 'Spoon'])
    ]);

  add('falafel-hummus-wraps', 'No-cook falafel and hummus wraps', 'Vegetarian', 'Lunch', 10, [],
    'Ready-to-eat falafel, hummus and crunchy cucumber rolled in flour tortillas.',
    'Hummus holds the falafel and cucumber together, with lemon to freshen the filling.', ['Wheat', 'Sesame', 'Check the falafel label'],
    [
      ['tortillas', 'Flour tortillas', 2, 'whole', bakery, 'Lay out one per person.'],
      ['falafel', 'Ready-to-eat falafel', 160, 'g', chilled, 'Choose a pack suitable to eat cold. Cut each falafel in half.'],
      ['hummus', 'Hummus', 70, 'g', chilled, measure],
      ['cucumber', 'Cucumber', 100, 'g', produce, 'Wash and cut into thin sticks about 5 cm long.'],
      ['baby-spinach', 'Baby spinach', 40, 'g', produce, 'Wash if needed and dry well.'],
      ['lemon-juice', 'Lemon juice', 10, 'ml', produce, measure]
    ], 'tortillas falafel hummus cucumber baby-spinach lemon-juice', [
      task('Fill and roll the wraps', 'tortillas falafel hummus cucumber baby-spinach lemon-juice', 'Stir the lemon juice into the hummus and spread it in a strip down the middle of each tortilla. Put the spinach, cucumber sticks and halved falafel on the hummus. Fold the sides in, then roll from the edge nearest you until the seam is underneath.', 'The fillings are held firmly and the wrap stays closed when you set it down.', ['Knife', 'Board', 'Bowl', 'Spoon'])
    ]);

  add('pepperoni-pizza-bagels', 'Pepperoni pizza bagels', 'Pork', 'Lunch', 15, ['grill'],
    'Bagel halves with herby tomato sauce, mozzarella and pepperoni.',
    'Toasting the cut sides first keeps the bagels crisp under the pizza topping.', ['Wheat', 'Milk', 'Check the pepperoni label'],
    [
      ['bagels', 'Plain bagels', 2, 'whole', bakery, 'Use pre-sliced bagels or split carefully on a board.'],
      ['passata', 'Passata', 60, 'g', tins, measure],
      ['dried-oregano', 'Dried oregano', 0.5, 'tsp', cupboard, measure],
      ['mozzarella', 'Mozzarella', 100, 'g', chilled, drainMozzarella],
      ['pepperoni', 'Ready-to-eat pepperoni slices', 35, 'g', chilled, keepChilled]
    ], 'bagels passata dried-oregano mozzarella pepperoni', [
      task('Toast the bagel halves', 'bagels passata dried-oregano', 'Heat the grill to medium-high. Place the bagel halves cut-side up on a baking tray and grill for 1–2 minutes. Watch them so they just start to go golden. Mix the passata with the oregano.', 'The cut sides are lightly crisp.', ['Grill', 'Baking tray', 'Oven gloves', 'Bowl']),
      task('Add the toppings and melt', 'bagels passata dried-oregano mozzarella pepperoni', 'Use oven gloves to take the tray out. Spread a thin layer of the passata over the cut sides. Top each half with mozzarella and pepperoni. Grill for 3–5 minutes, checking early, until the cheese bubbles. Let the bagels stand for 2 minutes before serving so the topping is less hot.', 'The cheese has melted and the bagels are lightly crisp at the edges.', ['Grill', 'Oven gloves', 'Spoon'])
    ]);

  add('sweetcorn-pepper-pitta-pizzas', 'Sweetcorn and pepper pitta pizzas', 'Vegetarian', 'Lunch', 20, ['oven'],
    'Whole pitta breads with oregano, peppers, sweetcorn and mozzarella.',
    'A thin layer of herby tomato keeps the base crisp and small pieces of pepper cook quickly.', ['Wheat', 'Milk'],
    [
      ['pitta-breads', 'Pitta breads', 4, 'whole', bakery, 'Keep whole to use as pizza bases.'],
      ['passata', 'Passata', 90, 'g', tins, measure],
      ['dried-oregano', 'Dried oregano', 0.5, 'tsp', cupboard, measure],
      ['peppers', 'Red pepper', 0.5, 'whole', produce, 'Wash, remove stalk and seeds, then dice about 5 mm across.'],
      ['sweetcorn', 'Tinned sweetcorn, drained', 75, 'g', tins, drainCorn],
      ['mozzarella', 'Vegetarian mozzarella', 120, 'g', chilled, drainMozzarella]
    ], 'pitta-breads passata dried-oregano peppers sweetcorn mozzarella', [
      task('Top the pittas', 'pitta-breads passata dried-oregano peppers sweetcorn mozzarella', 'Heat the oven to 200°C fan / 220°C conventional. Put the whole pittas on a baking tray. Mix the passata with the oregano and spread thinly, leaving a small border. Add the pepper, sweetcorn and mozzarella in an even layer.', 'The toppings are spread out and the bases are not soaked with sauce.', ['Oven', 'Baking tray', 'Bowl', 'Spoon', 'Knife', 'Board']),
      task('Bake until bubbling', 'pitta-breads mozzarella', 'Bake for 8–10 minutes until the base edges crisp and the cheese bubbles. Use oven gloves to remove the tray and let the pizzas stand for 2 minutes before slicing.', 'The edges are crisp and the cheese is melted.', ['Oven', 'Oven gloves', 'Knife', 'Board'])
    ]);

  add('easy-egg-fried-rice', 'Easy egg fried rice with peas', 'Vegetarian', 'Dinner', 15, ['hob'],
    'Egg fried rice with peas, spring onion and light soy sauce.',
    'A hot pan gives the rice a light toasted flavour and the spring onion adds freshness.', ['Egg', 'Soya', 'Wheat'],
    [
      ['cooked-rice', 'Ready-cooked plain rice, suitable for stir-frying', 250, 'g', cupboard, 'Use a fresh pouch. Check that the packet has a stir-fry method. Loosen the rice inside the sealed pouch.'],
      ['eggs', 'Eggs', 4, 'whole', chilled, 'Beat with a fork just before cooking.'],
      ['frozen-peas', 'Frozen peas', 140, 'g', frozen, 'Cook according to the packet and drain just before frying the rice.'],
      ['spring-onions', 'Spring onions', 2, 'whole', produce, sliceSpringOnions],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, 'Use half for the eggs and half for the rice.'],
      ['soy-sauce', 'Light soy sauce', 1, 'tbsp', cupboard, measure]
    ], 'cooked-rice frozen-peas spring-onions vegetable-oil soy-sauce', [
      task('Cook the peas and scramble the eggs', 'frozen-peas eggs vegetable-oil', 'Cook and drain the peas following their packet. Beat the eggs in a bowl. Heat half the oil in a wide frying pan over medium heat. Pour in the eggs and push the set parts gently to the centre with a spatula until there is no runny egg. Move to a clean plate.', 'The eggs have just set and the peas are steaming.', ['Saucepan', 'Colander', 'Frying pan', 'Bowl', 'Fork', 'Spatula', 'Plate']),
      task('Fry the rice and combine', 'cooked-rice spring-onions vegetable-oil soy-sauce eggs frozen-peas', 'Heat the remaining oil over medium-high heat. Stir the spring onion for 30 seconds. Tip the rice straight from its pouch into the pan and break up clumps with a spatula. Stir-fry for the packet time, in batches if the pan is full. Toss in the peas, egg and light soy and keep stirring until every part is steaming hot. Serve straight away.', 'There are no cold clumps of rice and every part of the dish is steaming hot.', ['Frying pan', 'Spatula'])
    ]);

  add('tuna-cucumber-rice-bowl', 'Tuna and cucumber rice bowl', 'Fish', 'Lunch', 10, ['microwave'],
    'Warm rice with flaked tuna, crunchy cucumber and a light soy and chilli mayo.',
    'Lime and a little sweet chilli give the mayo a tangy, mild kick.', ['Fish', 'Egg (mayonnaise)', 'Soya', 'Wheat'],
    [
      ['cooked-rice', 'Microwave pouch rice', 250, 'g', cupboard, pouch],
      ['tuna', 'Tinned tuna in spring water, drained', 160, 'g', tins, drainTuna],
      ['cucumber', 'Cucumber', 140, 'g', produce, 'Wash and cut into cubes about 1 cm across.'],
      ['mayonnaise', 'Mayonnaise', 2, 'tbsp', cupboard, measure],
      ['sweet-chilli', 'Sweet chilli sauce', 1, 'tbsp', cupboard, measure],
      ['soy-sauce', 'Light soy sauce', 2, 'tsp', cupboard, measure],
      ['lime-juice', 'Lime juice', 10, 'ml', produce, measure]
    ], 'cooked-rice tuna cucumber mayonnaise sweet-chilli soy-sauce lime-juice', [
      task('Mix the tuna and dice the cucumber', 'tuna cucumber mayonnaise sweet-chilli soy-sauce lime-juice', 'Mix the mayo, sweet chilli sauce, light soy and lime juice in a bowl. Flake the drained tuna with a fork and fold it into the dressing. Wash and dice the cucumber.', 'The tuna is lightly coated and the cucumber is cut into bite-sized pieces.', ['Bowl', 'Fork', 'Knife', 'Board']),
      task('Heat the rice and build the bowls', 'cooked-rice tuna cucumber', cookPouch+' Check the rice is steaming throughout, fluff it with a fork and divide between bowls. Add the tuna and cucumber and serve straight away.', 'The rice is hot and the cucumber stays cool and crunchy.', ['Microwave', 'Fork', 'Bowls'])
    ]);

  add('chicken-fajita-rice-bowls', 'Chicken and pepper fajita rice bowls', 'Chicken', 'Dinner', 25, ['hob', 'microwave'],
    'Fajita-spiced chicken and sweet peppers served over rice with lime.',
    'Browning the pepper and onion brings out their sweetness. Lime lifts the smoky seasoning.', ['Check the fajita seasoning label'],
    [
      ['chicken-breast', 'Boneless skinless chicken breast', 300, 'g', meat, 'Keep chilled. Cut into strips about 2 cm thick on a separate board after prepping the vegetables.'],
      ['peppers', 'Red or yellow pepper', 1, 'whole', produce, cutPepper],
      ['red-onion', 'Red onion', 1, 'whole', produce, 'Peel and slice into thin half-moons.'],
      ['fajita-spice', 'Mild fajita seasoning', 2, 'tsp', cupboard, measure],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, 'Divide between the vegetables and chicken.'],
      ['cooked-rice', 'Microwave pouch rice', 250, 'g', cupboard, pouch],
      ['lime-juice', 'Lime juice', 15, 'ml', produce, measure]
    ], 'peppers red-onion fajita-spice vegetable-oil cooked-rice lime-juice', [
      task('Fry the onion and pepper', 'peppers red-onion vegetable-oil', 'Heat half the oil in a large frying pan over medium-high heat. Fry the sliced onion and pepper for 5–7 minutes, stirring often. Tip onto a clean plate when the edges start to colour.', 'The onion has softened and the pepper is still a little firm.', ['Frying pan', 'Spatula', 'Plate']),
      task('Season and fry the chicken', 'chicken-breast fajita-spice vegetable-oil peppers red-onion', 'Slice the chilled chicken on a separate board and toss with the fajita seasoning. '+rawCleanup+' Heat the remaining oil and fry the chicken for 8–10 minutes in one layer, turning halfway through. '+probe('the thickest strip')+' Use clean tongs to return the vegetables to the pan and toss until hot.', 'The chicken is cooked through and the vegetables are hot.', ['Knife', 'Separate board', 'Frying pan', 'Tongs', 'Food thermometer']),
      task('Heat the rice and serve', 'cooked-rice chicken-breast peppers red-onion lime-juice', cookPouch+' Check that the rice is steaming hot throughout. Divide into bowls and top with the chicken and peppers. Drizzle the lime juice over the top and serve straight away.', 'The rice and chicken are both hot.', ['Microwave', 'Bowls', 'Fork'])
    ]);

  add('feta-tomato-olive-couscous', 'Feta, tomato and olive couscous', 'Vegetarian', 'Lunch', 15, ['kettle'],
    'Fluffy couscous with cherry tomatoes, olives and crumbly feta.',
    'Lemon balances the salty feta and olives. The tomatoes add freshness and a little juice.', ['Wheat', 'Milk', 'Check the stock label for celery'],
    [
      ['couscous', 'Plain quick-cook couscous', 140, 'g', cupboard, 'Measure and check the packet for the liquid ratio and standing time.'],
      ['veg-stock', 'Vegetable stock, prepared with boiling water', 180, 'ml', cupboard, 'Use the stock cube packet for the dilution and the couscous packet for how much liquid to use.'],
      ['cherry-tomatoes', 'Cherry tomatoes', 180, 'g', produce, halveTomatoes],
      ['feta', 'Vegetarian feta', 100, 'g', chilled, 'Crumble into small pieces.'],
      ['olives', 'Pitted olives', 45, 'g', tins, 'Drain and halve.'],
      ['lemon-juice', 'Lemon juice', 15, 'ml', produce, measure],
      ['olive-oil', 'Olive oil', 1, 'tbsp', cupboard, measure]
    ], 'couscous veg-stock cherry-tomatoes feta olives lemon-juice olive-oil', [
      task('Soak the couscous', 'couscous veg-stock', 'Put the couscous in a heatproof bowl. Make the stock with boiling water from the kettle. Pour on the amount your couscous packet calls for and cover with a plate. Leave for the time shown on the packet, usually 5 minutes, then fluff with a fork.', 'It has absorbed the stock and the grains separate with a fork.', ['Kettle', 'Heatproof bowl', 'Measuring jug', 'Plate', 'Fork']),
      task('Fold in the toppings', 'couscous cherry-tomatoes feta olives lemon-juice olive-oil', 'Stir the tomatoes and olives into the couscous. Add the lemon and olive oil, then gently fold in the feta. Taste before adding salt, as the feta and olives are already salty.', 'There are tomatoes and feta in every serving and the couscous is loose and fluffy.', ['Knife', 'Board', 'Spoon'])
    ]);

  add('oven-fish-chips-peas', 'Easy oven fish and chips with peas', 'Fish', 'Dinner', 35, ['oven', 'hob'],
    'Oven-baked breaded fish and chips with garden peas and lemon.',
    'Lemon brightens the crisp fish and the peas add sweetness.', ['Fish', 'Wheat', 'Check the fish and chip labels'],
    [
      ['breaded-fish-fillets', 'Frozen breaded fish fillets', 280, 'g', frozen, 'Keep frozen. Check their oven temperature and cooking time.'],
      ['oven-chips', 'Frozen oven chips', 400, 'g', frozen, 'Keep frozen. Check their oven temperature and cooking time.'],
      ['frozen-peas', 'Frozen peas', 160, 'g', frozen, 'Weigh out and check the packet.'],
      ['lemon', 'Lemon', 1, 'whole', produce, 'Wash and cut into wedges for serving.']
    ], 'breaded-fish-fillets oven-chips frozen-peas lemon', [
      task('Time the fish and chips', 'breaded-fish-fillets oven-chips', 'Read both packets. If they have an oven temperature in common, preheat to that temperature. Put the chips and fish in their own single layers on separate trays. Start whichever needs longer first and put the other tray in when that much time is left. If there is no shared temperature, cook each at its own setting and keep the first tray warm while the second finishes. Turn anything the packet says to turn.', 'The chips are crisp and soft inside. The fish is steaming hot at the centre and opaque and flakes easily.', ['Oven', 'Baking trays', 'Oven gloves', 'Turner', 'Fork']),
      task('Cook the peas and serve', 'frozen-peas lemon breaded-fish-fillets oven-chips', 'When the fish and chips are nearly ready, cook the peas according to their packet, then drain. Serve the peas with the fish, chips and lemon wedges.', 'The peas are steaming hot and the fish is cooked through.', ['Saucepan', 'Colander', 'Knife', 'Board'])
    ]);

  add('crispy-gnocchi-veg-traybake', 'Crispy gnocchi and vegetable traybake', 'Vegetarian', 'Dinner', 30, ['oven'],
    'Roasted gnocchi with courgette, pepper, cherry tomatoes and crusty edges.',
    'The tomatoes burst on the tray and mix with the oregano and olive oil.', ['Wheat', 'Milk', 'Check the gnocchi label'],
    [
      ['gnocchi', 'Potato gnocchi suitable for roasting', 400, 'g', cupboard, 'Choose a pack suitable for cooking in the oven. Separate any stuck pieces.'],
      ['courgette', 'Courgette', 1, 'whole', produce, 'Wash, trim the ends, halve lengthways and slice into 1 cm half-moons.'],
      ['peppers', 'Red or yellow pepper', 1, 'whole', produce, 'Wash, deseed and cut into 2 cm pieces.'],
      ['cherry-tomatoes', 'Cherry tomatoes', 160, 'g', produce, 'Wash and leave whole.'],
      ['olive-oil', 'Olive oil', 1.5, 'tbsp', cupboard, measure],
      ['dried-oregano', 'Dried oregano', 1, 'tsp', cupboard, measure],
      ['hard-cheese', 'Vegetarian Italian-style hard cheese', 30, 'g', chilled, 'Finely grate for serving.']
    ], 'gnocchi courgette peppers cherry-tomatoes olive-oil dried-oregano hard-cheese', [
      task('Prepare the tray', 'gnocchi courgette peppers cherry-tomatoes olive-oil dried-oregano', 'Heat the oven to 200°C fan / 220°C conventional. Put the gnocchi, courgette, pepper and whole tomatoes on a large baking tray. Toss with the olive oil and oregano and spread into a single layer. Use a second tray if the first is crowded.', 'There is a little space between the pieces so they can brown.', ['Oven', 'Baking tray', 'Knife', 'Board', 'Spoon']),
      task('Roast and finish with cheese', 'gnocchi courgette peppers cherry-tomatoes hard-cheese', 'Roast for 18–22 minutes, turning the gnocchi and vegetables halfway through. Start checking at the shorter time. When the gnocchi are crisp in spots and soft in the middle, pull the tray out and scatter with cheese.', 'The gnocchi are hot throughout, the peppers are tender and the tomatoes have started to burst.', ['Oven gloves', 'Turner', 'Grater'])
    ]);

  add('halloumi-pepper-mushroom-skewers', 'Halloumi, pepper and mushroom skewers', 'Vegetarian', 'Dinner', 25, ['grill'],
    'Grilled halloumi and vegetables with lemon and warm pittas.',
    'The halloumi turns golden under the grill and the lemon balances its saltiness.', ['Milk', 'Wheat'],
    [
      ['halloumi', 'Vegetarian halloumi', 200, 'g', chilled, 'Drain, pat dry and cut into cubes about 2.5 cm across.'],
      ['peppers', 'Red pepper', 1, 'whole', produce, 'Wash, remove the stalk and seeds and cut into 2.5 cm squares.'],
      ['mushrooms', 'Button mushrooms', 150, 'g', produce, 'Wipe clean and halve any that are larger than the halloumi cubes.'],
      ['olive-oil', 'Olive oil', 1, 'tbsp', cupboard, measure],
      ['dried-oregano', 'Dried oregano', 0.5, 'tsp', cupboard, measure],
      ['lemon-juice', 'Lemon juice', 15, 'ml', produce, measure],
      ['pitta-breads', 'Pitta breads', 2, 'whole', bakery, 'Warm under the same grill just before serving.']
    ], 'halloumi peppers mushrooms olive-oil dried-oregano lemon-juice pitta-breads', [
      task('Thread the cheese and vegetables', 'halloumi peppers mushrooms olive-oil dried-oregano', 'Heat the grill to medium-high. Toss the halloumi, peppers and mushrooms with oil and oregano. Thread them slowly onto metal skewers, pushing the skewer tip away from your hand. Leave a small gap between the pieces.', 'The pieces are similar sizes and sit firmly on the skewers.', ['Grill', 'Knife', 'Board', 'Bowl', 'Metal skewers']),
      task('Grill, turn and serve', 'halloumi peppers mushrooms lemon-juice pitta-breads', 'Put the skewers on a grill tray and grill for 8–10 minutes, turning halfway through with tongs. Move them to a plate once browned and tender. Warm the pittas under the grill briefly, watching so they do not burn. Use a fork to slide the food off the hot skewers into the pittas and drizzle over the lemon juice.', 'The halloumi is golden, the mushrooms are hot throughout and the pepper is tender.', ['Grill tray', 'Oven gloves', 'Tongs', 'Fork'])
    ]);

  const microwaveJacket = () => task('Microwave the jacket potatoes', 'baking-potatoes',
    'Scrub and dry the potatoes. Prick them all over with a fork. Put one on a microwave-safe plate and cook for 5 minutes at 800 W. Turn it with tongs and cook for 3 minutes, then check the centre with a knife. If it still feels firm, cook in 1-minute bursts until the knife slides in easily. Use oven gloves to remove the plate. Rest the potato for 2 minutes and repeat for the remaining portions.',
    'A small knife slides into the middle without resistance.', ['Microwave', 'Microwave-safe plate', 'Fork', 'Knife', 'Tongs', 'Oven gloves']);

  add('chilli-cheddar-jacket-potatoes', 'Jacket potatoes with chilli and cheddar', 'Beef', 'Dinner', 25, ['microwave'],
    'Microwaved jacket potatoes topped with hot chilli, cheddar and spring onion.',
    'Sharp cheddar melts into the chilli and spring onion adds crunch.', ['Milk', 'Check the chilli label'],
    [
      ['baking-potatoes', 'Medium baking potatoes', 2, 'whole', produce, 'Choose similar-sized potatoes. Scrub, dry and prick the skins with a fork.'],
      ['tinned-chilli', 'Tinned beef chilli con carne', 400, 'g', tins, 'Choose mild chilli if preferred. Read the microwave directions.'],
      ['cheddar', 'Mature cheddar', 55, 'g', chilled, grateCheese],
      ['spring-onions', 'Spring onions', 2, 'whole', produce, sliceSpringOnions]
    ], 'baking-potatoes tinned-chilli cheddar spring-onions', [
      microwaveJacket(),
      task('Heat the chilli and fill the potatoes', 'baking-potatoes tinned-chilli cheddar spring-onions', 'Tip the chilli out of the tin into a microwave-safe bowl. Cover loosely and heat according to its packet, stirring as directed. Check that it is steaming throughout. Slash the potato tops with a knife and gently open with a fork. Spoon in the chilli and top with the grated cheddar and spring onion.', 'The chilli is steaming throughout and the cheese starts to melt on top.', ['Microwave', 'Microwave-safe bowl', 'Knife', 'Fork', 'Spoon'])
    ]);

  add('cottage-cheese-chive-jackets', 'Cottage cheese and chive jacket potatoes', 'Vegetarian', 'Lunch', 25, ['microwave'],
    'Fluffy jacket potatoes filled with creamy cottage cheese, chives and black pepper.',
    'Fresh chives and a squeeze of lemon brighten the cool cottage cheese filling.', ['Milk'],
    [
      ['baking-potatoes', 'Medium baking potatoes', 2, 'whole', produce, 'Choose similar-sized potatoes. Scrub, dry and prick the skins with a fork.'],
      ['cottage-cheese', 'Vegetarian cottage cheese', 220, 'g', chilled, keepChilled],
      ['fresh-chives', 'Fresh chives', 8, 'g', produce, 'Wash, pat dry and snip into short pieces with clean kitchen scissors.'],
      ['lemon-juice', 'Lemon juice', 10, 'ml', produce, measure],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'baking-potatoes cottage-cheese fresh-chives lemon-juice black-pepper', [
      microwaveJacket(),
      task('Mix and spoon in the filling', 'baking-potatoes cottage-cheese fresh-chives lemon-juice black-pepper', 'Mix the cottage cheese, chives, lemon juice and pepper. Cut a cross into the top of each hot potato. Gently separate the sides with a fork and fluff the flesh, then spoon in the filling.', 'The potato is hot and fluffy with cool, creamy filling on top.', ['Scissors', 'Bowl', 'Knife', 'Fork', 'Spoon'])
    ]);

  add('tomato-soup-cheese-toasties', 'Tomato soup and cheese toasties', 'Vegetarian', 'Lunch', 15, ['hob'],
    'Hot tomato soup with golden pan-toasted cheddar sandwiches for dipping.',
    'A little Dijon balances the mature cheddar, and black pepper livens up the soup.', ['Milk', 'Wheat', 'Mustard', 'Check the soup label'],
    [
      ['tomato-soup', 'Tinned vegetarian tomato soup', 600, 'g', tins, 'Check the label and hob heating instructions.'],
      ['bread-slices', 'Bread', 4, 'slices', bakery, 'Allow two slices per person.'],
      ['cheddar', 'Vegetarian mature cheddar', 90, 'g', chilled, grateCheese],
      ['butter', 'Butter', 15, 'g', chilled, 'Use a thin layer on the outside of each slice.'],
      ['dijon-mustard', 'Dijon mustard', 10, 'g', cupboard, measure],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'tomato-soup bread-slices cheddar butter dijon-mustard black-pepper', [
      task('Build and toast the sandwiches', 'bread-slices cheddar butter dijon-mustard', 'Butter the outside of each slice and spread a thin layer of Dijon on an inside face. Divide the cheddar between the sandwiches and close them with the buttered sides facing out. Toast in a frying pan over medium-low heat for 3–4 minutes per side. Turn with a spatula and lower the heat if the bread browns too fast.', 'Both sides are golden and the cheese is melted.', ['Butter knife', 'Grater', 'Frying pan', 'Turner']),
      task('Heat the soup and serve', 'tomato-soup black-pepper bread-slices cheddar', 'Pour the soup into a saucepan and warm as directed on the tin, stirring often, until steaming hot. Taste and add a little pepper at a time if you want it. Slice the toasties into fingers for dipping.', 'The soup is steaming all the way through and the toasties are crisp.', ['Saucepan', 'Spoon', 'Knife', 'Board'])
    ]);

  add('black-bean-salsa-nachos', 'Black bean and salsa nachos', 'Vegetarian', 'Dinner', 20, ['oven'],
    'Tortilla chips baked with black beans and cheddar, then topped with salsa and soured cream.',
    'Smoked paprika brings out the savoury beans, and salsa adds freshness as the nachos come out of the oven.', ['Milk', 'Check the tortilla chip and salsa labels'],
    [
      ['tortilla-chips', 'Plain tortilla chips', 110, 'g', cupboard, 'Have ready to spread in a shallow ovenproof dish.'],
      ['black-beans', 'Tinned black beans, drained', 230, 'g', tins, 'Drain, rinse and shake dry in a sieve.'],
      ['cheddar', 'Vegetarian mature cheddar', 90, 'g', chilled, grateCheese],
      ['smoked-paprika', 'Mild smoked paprika', 0.5, 'tsp', cupboard, measure],
      ['tomato-salsa', 'Mild tomato salsa', 90, 'g', tins, measure],
      ['sour-cream', 'Soured cream', 60, 'g', chilled, keepChilled]
    ], 'tortilla-chips black-beans cheddar smoked-paprika tomato-salsa sour-cream', [
      task('Layer the chips, beans and cheese', 'tortilla-chips black-beans cheddar smoked-paprika', 'Heat the oven to 190°C fan / 210°C conventional. Toss the drained beans with the paprika. Spread the chips in a shallow ovenproof dish. Scatter the beans and cheese over the chips so the toppings reach the edges.', 'The chips are in a shallow layer and the cheese covers most of the beans.', ['Oven', 'Ovenproof dish', 'Bowl', 'Grater']),
      task('Bake and add the cool toppings', 'tortilla-chips black-beans cheddar tomato-salsa sour-cream', 'Bake for 8–10 minutes until the cheese bubbles and the beans are steaming hot. Use oven gloves to remove the dish. Spoon the salsa and soured cream over the nachos just before eating so the chips stay crisp.', 'The beans are hot and the top is melted and crisp in places.', ['Oven gloves', 'Spoon'])
    ]);

  add('frankfurter-fried-onion-hot-dogs', 'Frankfurter hot dogs with fried onions', 'Pork', 'Dinner', 20, ['hob'],
    'Hot dogs with soft golden onions and a little yellow mustard.',
    'Frying the onions gently brings out their sweetness against the smoky frankfurters.', ['Wheat', 'Mustard', 'Check the frankfurter label'],
    [
      ['frankfurters', 'Cooked frankfurters', 4, 'whole', chilled, 'Read the pack heating instructions. Use two small frankfurters per roll.'],
      ['hot-dog-rolls', 'Soft hot dog rolls', 2, 'whole', bakery, 'Split each roll lengthways, keeping one edge attached.'],
      ['onion', 'Onion', 1, 'whole', produce, 'Peel, halve and slice into thin half-moons.'],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, measure],
      ['american-mustard', 'Yellow mustard', 10, 'g', cupboard, measure]
    ], 'frankfurters hot-dog-rolls onion vegetable-oil american-mustard', [
      task('Soften and brown the onions', 'onion vegetable-oil', 'Heat the oil in a frying pan over medium heat. Add the sliced onion and cook for 10–12 minutes, stirring regularly. Reduce the heat if the edges colour before the slices soften. If the pan looks dry, stir in a spoonful of water.', 'The onions are soft and golden with no burnt edges.', ['Frying pan', 'Spoon']),
      task('Warm the frankfurters and fill the rolls', 'frankfurters hot-dog-rolls onion american-mustard', 'Heat the frankfurters in a saucepan following their packet. Keep the onions warm over low heat while they cook. Lift the frankfurters out with tongs and let excess water drip off. Put into the split rolls and top with onions and mustard.', 'The frankfurters are steaming hot and the rolls hold the filling.', ['Saucepan', 'Tongs', 'Spoon'])
    ]);

  add('corned-beef-potato-bean-hash', 'Corned beef hash with baked beans', 'Beef', 'Dinner', 30, ['hob'],
    'Golden potato and onion hash with diced corned beef and baked beans.',
    'Crisping the potatoes first gives the hash crunchy edges. Corned beef gives the pan plenty of seasoning.', ['Check the baked bean and corned beef labels'],
    [
      ['potatoes', 'Potatoes', 400, 'g', produce, 'Scrub or peel and cut into cubes about 1.5 cm across.'],
      ['corned-beef', 'Tinned corned beef', 180, 'g', tins, 'Open carefully using the key or ring pull as directed. Cut into 1.5 cm cubes.'],
      ['onion', 'Onion', 1, 'whole', produce, 'Peel and dice into small pieces about 5 mm across.'],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, measure],
      ['baked-beans', 'Baked beans in tomato sauce', 300, 'g', tins, 'Keep the beans in their sauce.'],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'potatoes corned-beef onion vegetable-oil baked-beans black-pepper', [
      task('Boil the potato cubes', 'potatoes', 'Put the potato cubes in a saucepan and cover with cold water. Bring to a boil, then cook for 7–9 minutes until the point of a knife slips into a cube with a little resistance. Drain well and let the steam escape while you heat the pan.', 'The edges are tender and the cubes still hold together.', ['Saucepan', 'Colander', 'Knife']),
      task('Crisp the hash and warm the beans', 'potatoes corned-beef onion vegetable-oil baked-beans black-pepper', 'Heat the oil in a wide pan over medium heat. Fry the onion for 4–5 minutes, stirring often. Add the drained potatoes and fry for 6–8 minutes, turning every few minutes. Add the corned beef and pepper and fry for another 3–4 minutes until piping hot throughout. While that finishes, warm the beans in a small saucepan according to the tin. Serve the beans beside the hash to keep the potatoes crisp.', 'The potatoes have golden edges and the beef and beans are steaming hot.', ['Frying pan', 'Saucepan', 'Turner', 'Spoon'])
    ]);

  add('potato-waffles-beans-sausages', 'Potato waffles with beans and sausages', 'Pork', 'Dinner', 25, ['oven', 'hob'],
    'Crisp potato waffles with baked beans and slices of cooked pork sausage.',
    'Letting the waffles crisp before adding the beans keeps some crunch underneath.', ['Check the waffle, bean and sausage labels'],
    [
      ['potato-waffles', 'Frozen potato waffles', 4, 'whole', frozen, 'Keep frozen and follow the packet oven directions.'],
      ['cooked-pork-sausages', 'Fully cooked pork sausages', 160, 'g', chilled, 'Use ready-to-eat sausages and cut into bite-sized slices.'],
      ['baked-beans', 'Baked beans in tomato sauce', 400, 'g', tins, 'Keep the beans in their sauce.'],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'potato-waffles cooked-pork-sausages baked-beans black-pepper', [
      task('Bake the waffles', 'potato-waffles', 'Preheat the oven following the packet. Lay the waffles flat on a baking tray and cook for the packet time, turning if directed. Start heating the beans and sausage when the waffles are close to done.', 'The waffles are golden at the edges and steaming in the centre.', ['Oven', 'Baking tray', 'Oven gloves', 'Turner']),
      task('Warm the beans and sausage and serve', 'baked-beans cooked-pork-sausages black-pepper potato-waffles', 'Put the sliced sausage and baked beans in a small saucepan. Heat gently, stirring often, until both the beans and the centre of the sausage pieces are steaming hot. Follow the sausage packet if it needs longer. Taste and add a little pepper if you want it, then spoon over the crisp waffles.', 'The topping is steaming hot and the waffles still have a crisp edge.', ['Saucepan', 'Spoon'])
    ]);

  const measureEggs = 'Keep chilled until needed. For a fractional egg, beat a whole egg in a cup, then measure out the fraction shown.';

  add('breakfast-strawberry-lemon-baked-oats', 'Strawberry and lemon baked oats', 'Vegetarian', 'Breakfast', 35, ['oven'],
    'A warm oat bake with soft strawberries and a golden top.',
    'Lemon zest and vanilla brighten the berries. The edges turn golden while the middle stays soft.',
    ['Egg', 'Milk', 'Oats'], [
      ['porridge-oats', 'Porridge oats', 100, 'g', cupboard, measure],
      ['milk', 'Semi-skimmed milk', 200, 'ml', chilled, measure],
      ['eggs', 'Eggs', 1, 'whole', chilled, measureEggs],
      ['strawberries', 'Strawberries', 150, 'g', produce, 'Rinse, remove the green tops and cut into quarters.'],
      ['lemon', 'Lemon', 1, 'whole', produce, 'Wash it and grate just the yellow skin. Stop when you reach the white pith.'],
      ['vanilla', 'Vanilla extract', 1, 'tsp', cupboard, measure],
      ['honey', 'Honey', 1, 'tbsp', cupboard, measure],
      ['vegetable-oil', 'Vegetable oil', 1, 'tsp', cupboard, 'Use to lightly grease the dish.']
    ], 'porridge-oats strawberries lemon vanilla honey vegetable-oil', [
      task('Mix the oats', 'porridge-oats milk eggs strawberries lemon vanilla honey vegetable-oil',
        'Heat the oven to 175°C fan / 195°C conventional. Lightly grease a small oven dish or enough dishes for your portions. For a larger shallow dish, keep the mixture about 3 cm deep. Whisk the full measured amount of egg with the milk, vanilla and honey in a bowl; do not leave out eggs when increasing portions. Stir in the oats, lemon zest and half the strawberries. Pour into the dish and scatter the remaining berries on top.',
        'The oats are evenly wet and the berries are spread out.', ['Oven', 'Baking dish', 'Bowl', 'Whisk', 'Fine grater']),
      task('Bake the strawberry oats', 'porridge-oats eggs strawberries',
        'Put the dish into the preheated oven. Bake for 25–30 minutes; start the baking timer as soon as the dish goes in. When it sounds, check that the edges are golden and the centre is set with no liquid egg when you gently nudge the dish. If the middle is still loose, give it a few more minutes and check again. Keep the mixture about 3 cm deep if you scale the portions.',
        'The edges are golden and the centre is set without liquid egg. A timer is a reminder to check, not a guarantee it is done.', ['Oven', 'Oven gloves']),
      task('Rest the baked oats and serve', 'porridge-oats strawberries',
        'Once the middle is fully set, remove the dish from the oven using oven gloves and place it on a heatproof surface. Start a 3-minute resting timer as soon as the dish comes out of the oven. When the rest is complete, spoon the oats into bowls.',
        'The oats have rested and are ready to serve. The dish will still be hot.', ['Oven gloves', 'Heatproof surface', 'Spoon'])
    ]);

  add('breakfast-carrot-cinnamon-overnight-oats', 'Carrot cake overnight oats', 'Vegetarian', 'Breakfast', 10, [],
    'Oats with grated carrot, cinnamon, raisins and yoghurt. Mix in 10 minutes, then chill overnight.',
    'The raisins plump up overnight and add sweetness to the cinnamon and carrot.',
    ['Milk', 'Oats'], [
      ['porridge-oats', 'Porridge oats', 90, 'g', cupboard, measure],
      ['carrots', 'Carrot', 90, 'g', produce, 'Scrub, trim both ends and finely grate.'],
      ['milk', 'Semi-skimmed milk', 180, 'ml', chilled, measure],
      ['greek-yoghurt', 'Plain Greek yoghurt', 120, 'g', chilled, measure],
      ['raisins', 'Raisins', 30, 'g', cupboard, measure],
      ['ground-cinnamon', 'Ground cinnamon', 1, 'tsp', cupboard, measure]
    ], 'carrots porridge-oats raisins ground-cinnamon', [
      task('Mix and chill overnight', 'porridge-oats carrots milk greek-yoghurt raisins ground-cinnamon',
        'Stir the oats, carrot, milk, half the yoghurt, raisins and cinnamon together. Divide into jars or bowls, cover and refrigerate for at least 6 hours or overnight.',
        'There are no dry pockets of oats before the jars go in the fridge.', ['Grater', 'Bowl', 'Spoon', 'Lidded jars']),
      task('Stir and top with yoghurt', 'porridge-oats greek-yoghurt',
        'Stir the cold oats. If they are thicker than you like, mix in a splash of cold water. Divide the remaining yoghurt between the portions and serve straight from the fridge.',
        'The oats are soft and spoonable.', ['Spoon'])
    ]);

  add('breakfast-chocolate-orange-porridge', 'Chocolate orange porridge', 'Vegetarian', 'Breakfast', 12, ['hob'],
    'Creamy cocoa porridge with banana and a splash of orange juice.',
    'Orange wakes up the cocoa and ripe banana sweetens the oats as they cook.',
    ['Milk', 'Oats'], [
      ['porridge-oats', 'Porridge oats', 100, 'g', cupboard, measure],
      ['milk', 'Semi-skimmed milk', 350, 'ml', chilled, measure],
      ['orange-juice', 'Orange juice', 60, 'ml', chilled, measure],
      ['cocoa', 'Unsweetened cocoa powder', 10, 'g', cupboard, measure],
      ['banana', 'Banana', 1, 'whole', produce, 'Peel the banana. Mash half with a fork and slice the rest.']
    ], 'porridge-oats cocoa banana orange-juice', [
      task('Make the cocoa porridge', 'porridge-oats milk cocoa banana',
        'In a saucepan, stir the cocoa into a splash of the measured cold milk to make a smooth paste. Stir in the remaining milk, the oats and the mashed banana. Bring to a gentle bubble over medium heat, then cook for 5–7 minutes, stirring frequently so the oats do not stick.',
        'The oats are soft and the cocoa is evenly mixed in.', ['Saucepan', 'Spoon', 'Fork']),
      task('Add the orange and serve', 'orange-juice banana',
        'Take the pan off the heat. Stir in the orange juice a little at a time and spoon the porridge into bowls. Top with the banana slices.',
        'The porridge still falls easily from a spoon.', ['Spoon', 'Bowls'])
    ]);

  add('breakfast-apple-peanut-pittas', 'Crunchy apple and peanut butter pittas', 'Vegetarian', 'Breakfast', 10, [],
    'Soft ready-to-eat pittas filled with peanut butter, crisp apple and raisins.',
    'Tart apple and a pinch of cinnamon cut through the rich peanut butter.',
    ['Wheat', 'Peanuts'], [
      ['pitta-breads', 'Ready-to-eat pitta breads', 2, 'whole', bakery, 'Use pittas labelled ready to eat. Carefully split each into a pocket.'],
      ['apples', 'Eating apple', 1, 'whole', produce, 'Wash, cut into quarters, remove the core and slice thinly.'],
      ['peanut-butter', 'Smooth peanut butter', 50, 'g', cupboard, measure],
      ['raisins', 'Raisins', 20, 'g', cupboard, measure],
      ['ground-cinnamon', 'Ground cinnamon', 0.5, 'tsp', cupboard, measure]
    ], 'pitta-breads apples peanut-butter raisins ground-cinnamon', [
      task('Fill the pittas', 'pitta-breads apples peanut-butter raisins ground-cinnamon',
        'Open the pitta pockets and spread a thin layer of peanut butter inside each. Lay in the sliced apple, scatter in the raisins and dust lightly with cinnamon. Cut each in half to serve.',
        'The pitta closes easily with the apple slices inside.', ['Knife', 'Board', 'Spoon'])
    ]);

  add('breakfast-apple-oat-pancakes', 'Apple and cinnamon oat pancakes', 'Vegetarian', 'Breakfast', 25, ['hob'],
    'Small fluffy pancakes with grated apple, oats and cool yoghurt.',
    'Grated apple keeps the centres soft, and the cinnamon smells toasty as the pancakes brown.',
    ['Wheat', 'Oats', 'Milk', 'Egg'], [
      ['self-raising-flour', 'Self-raising flour', 100, 'g', cupboard, measure],
      ['porridge-oats', 'Porridge oats', 30, 'g', cupboard, measure],
      ['ground-cinnamon', 'Ground cinnamon', 0.5, 'tsp', cupboard, measure],
      ['apples', 'Eating apple', 1, 'whole', produce, 'Wash and grate on the large holes, turning the apple so you leave the core.'],
      ['eggs', 'Eggs', 1, 'whole', chilled, measureEggs],
      ['milk', 'Semi-skimmed milk', 110, 'ml', chilled, measure],
      ['vegetable-oil', 'Vegetable oil', 2, 'tsp', cupboard, 'Use a thin film for each batch.'],
      ['greek-yoghurt', 'Plain Greek yoghurt', 80, 'g', chilled, measure]
    ], 'self-raising-flour porridge-oats ground-cinnamon apples vegetable-oil', [
      task('Make a thick batter', 'self-raising-flour porridge-oats ground-cinnamon apples eggs milk',
        'Stir together the flour, oats and cinnamon. Beat the egg and milk in a jug. Pour into the dry ingredients, add the grated apple and stir just until no dry flour remains. Leave for 5 minutes so the oats soften.',
        'The thick batter drops from a spoon without running like milk.', ['Bowl', 'Jug', 'Fork', 'Spoon']),
      task('Fry the pancakes in batches', 'vegetable-oil eggs apples greek-yoghurt',
        'Heat a film of oil in a non-stick pan over medium heat. Drop in heaped tablespoons of batter, leaving a gap. Cook for 2–3 minutes until the rims look set, then slide a turner under each and flip. Cook for about 2 minutes more. Break the first one open to check the middle is fluffy and cooked through. Repeat and serve with the yoghurt.',
        'Both sides are golden and there is no wet batter in the middle.', ['Frying pan', 'Turner', 'Tablespoon'])
    ]);

  add('breakfast-ham-cheddar-egg-wraps', 'Toasted ham, egg and cheddar breakfast wraps', 'Pork', 'Breakfast', 18, ['hob'],
    'Toasted wraps filled with scrambled eggs, ham, spring onion and melted cheddar.',
    'Spring onion adds bite and the dry pan gives the outside a little crunch.',
    ['Egg', 'Milk', 'Wheat'], [
      ['eggs', 'Eggs', 3, 'whole', chilled, measureEggs],
      ['cooked-ham', 'Cooked ham', 70, 'g', chilled, 'Cut the slices into thin strips.'],
      ['cheddar', 'Cheddar', 45, 'g', chilled, grateCheese],
      ['spring-onions', 'Spring onions', 2, 'whole', produce, sliceSpringOnions],
      ['tortillas', 'Wheat tortillas', 2, 'whole', bakery, 'Set out the tortillas ready to fill.'],
      ['vegetable-oil', 'Vegetable oil', 1, 'tsp', cupboard, measureOil]
    ], 'cooked-ham cheddar spring-onions tortillas vegetable-oil', [
      task('Scramble the eggs', 'eggs spring-onions vegetable-oil',
        'Beat the eggs in a bowl. Heat the oil over medium-low heat in a non-stick pan and stir the spring onion for 1 minute. Add the eggs. Push them gently from the edges towards the centre with a soft spatula until just set all over with no runny egg, about 2–3 minutes. Take the pan off the heat.',
        'The eggs form soft curds and there is no liquid egg in the pan.', ['Bowl', 'Fork', 'Frying pan', 'Spatula']),
      task('Fill, fold and toast', 'tortillas eggs cooked-ham cheddar',
        'Share the eggs, ham and cheddar down the middles of the tortillas. Fold in the sides, then roll snugly. Put the wraps seam-side down in the dry pan over medium heat for 2 minutes. Turn and toast for 1–2 minutes more until the cheese melts. Cut in half to serve.',
        'The wraps hold together and their outsides are lightly crisp.', ['Frying pan', 'Turner', 'Knife'])
    ]);

  add('breakfast-cheddar-sweetcorn-fritters', 'Cheddar and sweetcorn breakfast fritters', 'Vegetarian', 'Breakfast', 20, ['hob'],
    'Golden sweetcorn fritters with spring onion and yoghurt.',
    'Cheddar gives the edges a savoury crust and sweetcorn pops in every bite.',
    ['Egg', 'Milk', 'Wheat'], [
      ['sweetcorn', 'Tinned sweetcorn', 160, 'g', tins, drainCorn],
      ['cheddar', 'Cheddar', 50, 'g', chilled, grateCheese],
      ['spring-onions', 'Spring onions', 2, 'whole', produce, sliceSpringOnions],
      ['eggs', 'Eggs', 1, 'whole', chilled, measureEggs],
      ['self-raising-flour', 'Self-raising flour', 55, 'g', cupboard, measure],
      ['milk', 'Semi-skimmed milk', 40, 'ml', chilled, measure],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, measureOil],
      ['greek-yoghurt', 'Plain Greek yoghurt', 70, 'g', chilled, measure]
    ], 'sweetcorn cheddar spring-onions self-raising-flour vegetable-oil', [
      task('Mix the fritters', 'sweetcorn cheddar spring-onions eggs self-raising-flour milk',
        'Beat the egg with the milk. Stir in the flour to make a thick batter, then fold in the drained corn, grated cheddar and sliced spring onions.',
        'The batter coats the corn and holds together on a spoon.', ['Bowl', 'Fork', 'Spoon']),
      task('Fry until golden', 'eggs cheddar sweetcorn vegetable-oil greek-yoghurt',
        'Heat a thin film of oil over medium heat. Drop in spoonfuls of the batter and flatten each to about 1 cm thick. Fry for 3–4 minutes on each side in batches, until golden and set all the way through. Split the first fritter to check for wet batter. Serve with yoghurt for dipping.',
        'The outside is crisp and the centre is set.', ['Frying pan', 'Spoon', 'Turner'])
    ]);

  add('breakfast-crispy-rosti-eggs', 'Crispy potato rösti with fried eggs', 'Vegetarian', 'Breakfast', 30, ['hob'],
    'Thin, golden grated-potato cakes topped with fried eggs.',
    'Squeezing water from the potato makes the edges crisp. A pinch of smoked paprika makes the eggs more savoury.',
    ['Egg'], [
      ['potatoes', 'Potatoes', 400, 'g', produce, 'Peel and grate on the large holes of a box grater just before cooking.'],
      ['cornflour', 'Cornflour', 12, 'g', cupboard, measure],
      ['vegetable-oil', 'Vegetable oil', 1, 'tbsp', cupboard, 'Save a teaspoon for frying the eggs.'],
      ['eggs', 'Eggs', 2, 'whole', chilled, keepChilled],
      ['smoked-paprika', 'Mild smoked paprika', 0.5, 'tsp', cupboard, measure]
    ], 'potatoes cornflour smoked-paprika vegetable-oil', [
      task('Shape and fry the rösti', 'potatoes cornflour vegetable-oil',
        'Squeeze the grated potato in handfuls over the sink. Mix it with the cornflour and a small pinch of salt. Heat most of the oil in a non-stick pan over medium heat. Divide the potato into equal portions and press into rounds no thicker than 1 cm. Cook for 6–8 minutes a side, turning with a wide spatula. Work in batches if needed.',
        'The rounds are golden on both sides and the potato in the middle is tender.', ['Box grater', 'Bowl', 'Frying pan', 'Wide turner']),
      task('Fry and season the eggs', 'eggs vegetable-oil smoked-paprika potatoes',
        'Transfer the rösti to plates. Add the reserved oil to the pan over medium-low heat and crack in the eggs. Cook until the whites are opaque and the yolks are firm. Cover briefly if the tops need help setting. Put one egg on each rösti and dust lightly with paprika.',
        'The eggs are fully set and the rösti still crisp.', ['Frying pan with lid', 'Turner'])
    ]);

  add('breakfast-lemon-pea-feta-toast', 'Lemon, pea and feta toast', 'Vegetarian', 'Breakfast', 15, ['hob', 'toaster'],
    'Toast topped with lemony smashed peas and crumbled feta.',
    'Sweet peas and tangy feta balance the lemon, and a little black pepper gives it a kick.',
    ['Milk', 'Wheat'], [
      ['frozen-peas', 'Frozen peas', 200, 'g', frozen, 'Keep frozen until the water boils.'],
      ['feta', 'Feta', 75, 'g', chilled, 'Crumble into small pieces with clean fingers.'],
      ['lemon-juice', 'Lemon juice', 10, 'ml', produce, measure],
      ['olive-oil', 'Olive oil', 1, 'tsp', cupboard, measure],
      ['bread-slices', 'Sliced bread', 4, 'slices', bakery, 'Set out the bread ready for the toaster.'],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'bread-slices feta lemon-juice olive-oil black-pepper', [
      task('Cook and smash the peas', 'frozen-peas feta lemon-juice olive-oil black-pepper',
        'Cook the frozen peas in boiling water following the packet. Drain well. Mash roughly in a bowl with a fork, then stir in the lemon juice, oil, pepper and half the feta.',
        'The peas are cooked through and the mash still has texture.', ['Saucepan', 'Colander', 'Bowl', 'Fork']),
      task('Top the toast', 'bread-slices frozen-peas feta',
        'Toast the bread until crisp. Spread with the warm pea mash and scatter the rest of the feta over the top.',
        'The toast is crisp enough to hold the topping.', ['Toaster', 'Spoon'])
    ]);

  add('breakfast-leek-cheddar-baked-eggs', 'Leek and cheddar baked eggs', 'Vegetarian', 'Breakfast', 30, ['hob', 'oven'],
    'Individual baked eggs with soft buttery leeks and melted cheddar.',
    'Slowly softening the leeks brings out their sweetness. Mature cheddar adds a sharp finish.',
    ['Egg', 'Milk'], [
      ['leeks', 'Leek', 160, 'g', produce, 'Trim the root and dark green tops. Split lengthways, rinse between the layers and slice thinly.'],
      ['butter', 'Butter', 15, 'g', chilled, measure],
      ['cheddar', 'Mature cheddar', 50, 'g', chilled, grateCheese],
      ['eggs', 'Eggs', 2, 'whole', chilled, keepChilled],
      ['greek-yoghurt', 'Plain Greek yoghurt', 60, 'g', chilled, measure],
      ['black-pepper', 'Ground black pepper', 0.25, 'tsp', cupboard, measure]
    ], 'leeks butter cheddar black-pepper', [
      task('Soften the leeks', 'leeks butter greek-yoghurt black-pepper',
        'Heat the oven to 170°C fan / 190°C conventional. Melt the butter in a pan over medium-low heat. Add the sliced leeks and cook gently for 7–9 minutes, stirring often. Take the pan off the heat and stir in the yoghurt and pepper.',
        'The leeks are soft and sweet without browned edges.', ['Oven', 'Frying pan', 'Spoon']),
      task('Bake the eggs in dishes', 'leeks cheddar eggs',
        'Share the leeks between small ovenproof dishes, making one hollow in each. Crack an egg into each hollow and sprinkle the cheddar around it. Set the dishes on a baking tray and bake for 13–18 minutes. Check that both the whites and yolks are set before serving. The dishes stay hot, so set them on plates.',
        'The cheese has melted and both parts of the eggs are firm.', ['Ramekins', 'Baking tray', 'Oven gloves'])
    ]);

  const toastieBread = ['bread-slices', 'Slices of bread', 4, 'slices', bakery, 'Lay out the slices in pairs.'];
  const toastieButter = ['butter', 'Softened butter', 20, 'g', chilled, 'Use a thin layer on the outside faces of the sandwiches.'];
  const toastInPan = uses => task('Toast in a frying pan', uses,
    'Heat a dry frying pan over medium-low heat. Put the sandwiches in buttered-side down and cook for 3–4 minutes. Slide a turner underneath and flip carefully. Cook for 3–4 minutes on the other side. If the bread browns quickly, turn down the heat so the filling has time to warm through. Work in batches if the pan is crowded.',
    'Both sides are golden and the cheese has melted.', ['Frying pan', 'Turner']);

  add('lunch-apple-cheddar-mustard-toasties', 'Pan-fried cheddar, apple and mustard toasties', 'Vegetarian', 'Lunch', 15, ['hob'],
    'Golden toasties with melted cheddar and thin slices of crisp apple.',
    'A little Dijon adds warmth to the sweet apple and strong cheddar.', ['Milk', 'Wheat', 'Mustard'], [
      toastieBread, toastieButter,
      ['cheddar', 'Mature cheddar', 100, 'g', chilled, grateCheese],
      ['apples', 'Eating apple', 1, 'whole', produce, 'Wash, quarter and remove the core. Slice very thinly so the layers sit flat.'],
      ['dijon-mustard', 'Dijon mustard', 2, 'tsp', cupboard, measure]
    ], 'bread-slices butter cheddar apples dijon-mustard', [
      task('Layer the apple and cheese', 'bread-slices butter cheddar apples dijon-mustard',
        'Spread the butter on one side of each bread slice, then turn the slices over. Spread a thin layer of mustard on the unbuttered side of half the slices. Add half the cheddar, a single layer of apple and the rest of the cheddar. Close the sandwiches with the buttered sides facing out.',
        'The apple sits in a thin layer between the cheese.', ['Board', 'Butter knife', 'Grater']),
      toastInPan('bread-slices butter cheddar apples dijon-mustard')
    ]);

  add('lunch-mozzarella-pizza-toasties', 'Pan-fried pizza toasties', 'Vegetarian', 'Lunch', 15, ['hob'],
    'Crisp toasted sandwiches with tomato, melted mozzarella and oregano.',
    'Tomato purée gives a concentrated pizza flavour without soaking the bread.', ['Milk', 'Wheat'], [
      toastieBread, toastieButter,
      ['mozzarella', 'Mozzarella', 110, 'g', chilled, drainMozzarella],
      ['tomato-puree', 'Tomato purée', 25, 'g', cupboard, measure],
      ['dried-oregano', 'Dried oregano', 1, 'tsp', cupboard, measure],
      ['garlic', 'Garlic clove', 1, 'cloves', produce, 'Peel and grate finely or crush.']
    ], 'bread-slices butter mozzarella tomato-puree dried-oregano garlic', [
      task('Mix the pizza sauce and fill the bread', 'bread-slices butter mozzarella tomato-puree dried-oregano garlic',
        'Stir the tomato purée, oregano and garlic with a teaspoon of water for each sandwich. Butter one side of each slice of bread. Spread a thin layer of sauce on the unbuttered side of half the slices, add the drained mozzarella and close with the buttered sides out.',
        'The sauce is spread thinly and the mozzarella is tucked away from the edges.', ['Bowl', 'Spoon', 'Butter knife']),
      toastInPan('bread-slices butter mozzarella tomato-puree dried-oregano garlic')
    ]);

  add('lunch-chicken-pesto-spinach-toasties', 'Pan-fried chicken, pesto and spinach toasties', 'Chicken', 'Lunch', 18, ['hob'],
    'A toasted sandwich with cooked chicken, basil pesto, spinach and cheddar.',
    'Pesto seasons the chicken, and cheddar melts around the spinach.', ['Milk', 'Wheat', 'Pesto may contain nuts'], [
      toastieBread, toastieButter,
      ['cooked-chicken', 'Ready-to-eat cooked chicken', 120, 'g', chilled, 'Keep chilled. Slice thinly so the sandwich heats evenly.'],
      ['pesto', 'Basil pesto', 25, 'g', chilled, 'Check the label for nuts and measure.'],
      ['baby-spinach', 'Baby spinach', 35, 'g', produce, 'Wash if needed, then pat dry so it does not soak the bread.'],
      ['cheddar', 'Cheddar', 75, 'g', chilled, grateCheese]
    ], 'bread-slices butter pesto baby-spinach cheddar', [
      task('Build the toasties', 'bread-slices butter cooked-chicken pesto baby-spinach cheddar',
        'Butter the outside of the bread and spread the pesto on the inside of half the slices. Add a little cheddar, a thin layer of cooked chicken, the spinach and the remaining cheese. Close each sandwich with the buttered faces outward.',
        'The filling is spread thinly and reaches almost to the edges.', ['Board', 'Knife', 'Grater']),
      task('Toast and heat the centre', 'bread-slices butter cooked-chicken pesto baby-spinach cheddar',
        'Set a dry frying pan over medium-low heat. Toast the sandwiches for 3–4 minutes on the first side. Turn carefully and cook for 3–4 minutes more. Open one slightly and check the chicken is steaming hot through the centre. If it needs longer, turn the heat down, cover the pan and check again after a minute or two.',
        'The bread is golden and the chicken filling is steaming hot all the way through.', ['Frying pan with lid', 'Turner'])
    ]);

  add('lunch-mushroom-thyme-cheddar-toasties', 'Pan-fried garlic mushroom and cheddar toasties', 'Vegetarian', 'Lunch', 22, ['hob'],
    'Browned garlicky mushrooms and cheddar in crisp pan-fried bread.',
    'Cooking the mushrooms until their liquid evaporates concentrates the flavour and keeps the toast crunchy.', ['Milk', 'Wheat'], [
      toastieBread, toastieButter,
      ['mushrooms', 'Mushrooms', 180, 'g', produce, 'Wipe or rinse and dry, then slice about 5 mm thick.'],
      ['cheddar', 'Mature cheddar', 90, 'g', chilled, grateCheese],
      ['garlic', 'Garlic clove', 1, 'cloves', produce, crushGarlic],
      ['dried-thyme', 'Dried thyme', 0.5, 'tsp', cupboard, measure],
      ['olive-oil', 'Olive oil', 1, 'tsp', cupboard, measureOil]
    ], 'bread-slices butter mushrooms cheddar garlic dried-thyme olive-oil', [
      task('Brown the mushrooms', 'mushrooms garlic dried-thyme olive-oil',
        'Heat the oil in a wide frying pan over medium-high heat. Add the mushrooms and cook for 6–8 minutes, stirring occasionally, until their released moisture evaporates and the edges brown. Turn the heat down, stir in the garlic and thyme for 30 seconds, then tip onto a plate.',
        'The mushrooms smell garlicky and there is no puddle in the pan.', ['Frying pan', 'Spoon', 'Plate']),
      task('Fill the toasties', 'bread-slices butter mushrooms cheddar',
        'Butter one side of each slice. Layer half the cheese, the mushrooms and the rest of the cheese on the unbuttered faces of half the slices. Close each sandwich with the buttered sides facing out. Take the pan off the heat and wipe out any loose mushroom pieces with kitchen paper held in tongs.',
        'The mushrooms are held between the two layers of cheese.', ['Board', 'Butter knife', 'Kitchen paper']),
      toastInPan('bread-slices butter mushrooms cheddar')
    ]);

  add('lunch-bacon-sweetcorn-cheddar-toasties', 'Pan-fried bacon, sweetcorn and cheddar toasties', 'Pork', 'Lunch', 22, ['hob'],
    'Crisp toasties with browned bacon, sweetcorn and melted cheddar.',
    'The corn adds sweetness to the smoky bacon and sharp cheddar.', ['Milk', 'Wheat'], [
      toastieBread, toastieButter,
      ['back-bacon', 'Smoked back bacon', 120, 'g', meat, 'Keep chilled until the pan is ready. Use a separate board and utensils for the raw bacon.'],
      ['sweetcorn', 'Tinned sweetcorn', 80, 'g', tins, drainCorn],
      ['cheddar', 'Cheddar', 90, 'g', chilled, grateCheese]
    ], 'bread-slices butter sweetcorn cheddar', [
      task('Cook the bacon', 'back-bacon',
        'Put the bacon in a dry frying pan over medium heat. Cook for about 3–4 minutes per side, or as directed on the packet. Check that the thickest part reaches 75°C for 30 seconds with a clean food thermometer. Transfer it to a clean plate and cut into strips with clean utensils. '+rawCleanup,
        'The bacon is cooked through and browned at the edges.', ['Frying pan', 'Tongs', 'Food thermometer', 'Clean plate']),
      task('Fill the toasties', 'bread-slices butter back-bacon sweetcorn cheddar',
        'Butter one side of each slice of bread. Layer the cheddar, bacon strips and well-drained sweetcorn on the unbuttered faces of half the slices. Press the fillings gently into the cheese and close with the buttered faces out. Take the pan off the heat. Spoon any excess fat into a heatproof container before toasting.',
        'There is a single layer of filling and the sweetcorn is tucked inside.', ['Board', 'Butter knife', 'Heatproof container']),
      toastInPan('bread-slices butter back-bacon sweetcorn cheddar')
    ]);

  add('lunch-lemon-chickpea-crunch-pittas', 'Lemon chickpea and carrot crunch pittas', 'Vegetarian', 'Lunch', 12, [],
    'Ready-to-eat pittas with lemony smashed chickpeas, grated carrot and cucumber.',
    'A spoonful of yoghurt softens the chickpeas and the veg adds a fresh crunch.', ['Milk', 'Wheat'], [
      ['pitta-breads', 'Ready-to-eat pitta breads', 2, 'whole', bakery, 'Use pittas labelled ready to eat. Split them carefully.'],
      ['chickpeas', 'Tinned chickpeas', 240, 'g', tins, 'Drain and rinse the chickpeas. The amount is the drained weight.'],
      ['greek-yoghurt', 'Plain Greek yoghurt', 60, 'g', chilled, measure],
      ['lemon-juice', 'Lemon juice', 15, 'ml', produce, measure],
      ['carrots', 'Carrot', 80, 'g', produce, 'Scrub, trim and grate coarsely.'],
      ['cucumber', 'Cucumber', 100, 'g', produce, sliceCucumber],
      ['ground-cumin', 'Ground cumin', 0.5, 'tsp', cupboard, measure]
    ], 'pitta-breads chickpeas lemon-juice carrots cucumber ground-cumin', [
      task('Mash and fill the pittas', 'pitta-breads chickpeas greek-yoghurt lemon-juice carrots cucumber ground-cumin',
        'Mash the chickpeas roughly with a fork so some stay chunky. Stir in the yoghurt, lemon juice, cumin and grated carrot. Spoon into the pitta pockets and add cucumber slices. Taste the filling and add a pinch of salt if it needs it.',
        'The chickpea filling holds together and the cucumber still crunches.', ['Bowl', 'Fork', 'Grater', 'Spoon'])
    ]);

  add('lunch-egg-cucumber-herb-bagels', 'Egg, cucumber and lemon cream cheese bagels', 'Vegetarian', 'Lunch', 16, ['hob'],
    'Soft bagels with sliced hard-boiled eggs, cucumber and lemony cream cheese.',
    'Lemon and spring onion lift the creamy filling, with cucumber for crunch.', ['Egg', 'Milk', 'Wheat'], [
      ['bagels', 'Ready-to-eat plain bagels', 2, 'whole', bakery, 'Split each bagel through the middle.'],
      ['eggs', 'Eggs', 2, 'whole', chilled, keepChilled],
      ['cream-cheese', 'Plain cream cheese', 80, 'g', chilled, measure],
      ['cucumber', 'Cucumber', 100, 'g', produce, sliceCucumber],
      ['spring-onions', 'Spring onion', 1, 'whole', produce, sliceSpringOnions],
      ['lemon-juice', 'Lemon juice', 10, 'ml', produce, measure]
    ], 'bagels cucumber spring-onions lemon-juice', [
      task('Hard-boil the eggs', 'eggs',
        'Bring enough water to cover the eggs to a gentle boil. Lower the eggs in carefully with a spoon and cook for 10 minutes. Drain and cool under cold running water. Tap the shells all over, peel and slice.',
        'The yolks and whites are firm.', ['Saucepan', 'Spoon', 'Knife']),
      task('Mix the spread and fill the bagels', 'bagels eggs cream-cheese cucumber spring-onions lemon-juice',
        'Stir the sliced spring onion and lemon juice into the cream cheese. Spread it over the cut faces of the bagels. Add the cucumber and egg slices and close the bagels to serve.',
        'The filling sits in a flat layer and the bagels are easy to hold.', ['Bowl', 'Spoon', 'Butter knife'])
    ]);

  add('lunch-peanut-crunch-noodle-salad', 'Peanut and lime crunch noodle salad', 'Vegetarian', 'Lunch', 18, ['hob'],
    'Rice noodles tossed with raw carrot, cucumber and a quick peanut-lime dressing.',
    'Lime and soy balance the peanut butter, and crisp veg keeps each bite fresh.', ['Peanuts', 'Soya', 'Check the soy sauce label for wheat'], [
      ['rice-noodles', 'Dry rice noodles', 130, 'g', cupboard, measure],
      ['carrots', 'Carrot', 100, 'g', produce, 'Scrub, trim and grate coarsely.'],
      ['cucumber', 'Cucumber', 130, 'g', produce, 'Wash, halve lengthways and cut into thin half-moons.'],
      ['spring-onions', 'Spring onions', 2, 'whole', produce, sliceSpringOnions],
      ['peanut-butter', 'Smooth peanut butter', 45, 'g', cupboard, measure],
      ['less-salt-soy', 'Reduced-salt light soy sauce', 15, 'ml', cupboard, measure],
      ['lime-juice', 'Lime juice', 20, 'ml', produce, measure]
    ], 'rice-noodles carrots cucumber spring-onions peanut-butter less-salt-soy lime-juice', [
      task('Cook the noodles and mix the dressing', 'rice-noodles peanut-butter less-salt-soy lime-juice',
        'Cook the noodles according to the packet. Rinse briefly under cold water and drain well. In a large bowl, mix the peanut butter, soy and lime juice. Add cold water a teaspoon at a time and stir until the dressing drizzles from a spoon.',
        'The noodles are tender and the dressing is smooth enough to coat them.', ['Saucepan', 'Colander', 'Bowl', 'Spoon']),
      task('Toss with the crunchy vegetables', 'rice-noodles carrots cucumber spring-onions peanut-butter less-salt-soy lime-juice',
        'Add the drained noodles and the vegetables to the dressing. Lift and turn them with two forks until the strands are coated. Divide into bowls and serve straight away.',
        'The vegetables are mixed through and the noodles have no dry clumps.', ['Bowl', 'Forks'])
    ]);

  add('lunch-tomato-pea-feta-orzo', 'One-pan tomato, pea and feta orzo', 'Vegetarian', 'Lunch', 23, ['hob'],
    'A warm tomato orzo bowl with sweet peas and crumbled feta.',
    'Oregano brings out the tomato and the salty feta contrasts with the sweet peas.', ['Milk', 'Wheat'], [
      ['orzo', 'Dry orzo', 150, 'g', cupboard, measure],
      ['passata', 'Tomato passata', 250, 'ml', tins, measure],
      ['frozen-peas', 'Frozen peas', 130, 'g', frozen, 'Keep frozen until you add them to the pan.'],
      ['feta', 'Feta', 70, 'g', chilled, 'Crumble into small pieces.'],
      ['olive-oil', 'Olive oil', 1, 'tsp', cupboard, measureOil],
      ['garlic', 'Garlic cloves', 2, 'cloves', produce, crushGarlic],
      ['dried-oregano', 'Dried oregano', 1, 'tsp', cupboard, measure]
    ], 'orzo passata olive-oil garlic dried-oregano', [
      task('Simmer the tomato orzo', 'orzo passata olive-oil garlic dried-oregano',
        'Heat the oil over medium-low heat. Stir in the garlic and oregano for 30 seconds. Add the orzo, passata and 125 ml water per portion. Bring to a gentle bubble. Simmer for about 8 minutes, stirring often along the bottom so the orzo does not stick. If the pan dries before the pasta is tender, add a splash more water.',
        'The pasta is nearly tender and the sauce is still loose.', ['Saucepan', 'Spoon', 'Measuring jug']),
      task('Cook the peas and finish', 'orzo frozen-peas feta',
        'Stir in the peas and bring the pan back to a gentle bubble. Cook for the packet cooking time or until the peas are piping hot, checking that the orzo is tender too. Divide into bowls and crumble the feta over the top.',
        'The peas are hot all the way through and the pasta is soft with a little bite.', ['Spoon', 'Bowls'])
    ]);

  add('lunch-lime-black-bean-sweetcorn-bowls', 'Black bean and sweetcorn salsa bowls', 'Vegetarian', 'Lunch', 12, ['microwave'],
    'Warm rice topped with black beans, sweetcorn, salsa and lime yoghurt.',
    'The beans and corn bring sweetness and texture to the tangy salsa and lime.', ['Milk', 'Check the salsa and rice pouch labels'], [
      ['cooked-rice', 'Ready-to-heat microwave rice', 250, 'g', cupboard, pouch],
      ['black-beans', 'Tinned black beans', 240, 'g', tins, 'Drain and rinse. The amount is the drained weight.'],
      ['sweetcorn', 'Tinned sweetcorn', 120, 'g', tins, drainCorn],
      ['tomato-salsa', 'Mild tomato salsa', 80, 'g', chilled, measure],
      ['greek-yoghurt', 'Plain Greek yoghurt', 70, 'g', chilled, measure],
      ['lime-juice', 'Lime juice', 15, 'ml', produce, measure],
      ['spring-onions', 'Spring onions', 2, 'whole', produce, sliceSpringOnions]
    ], 'black-beans sweetcorn tomato-salsa lime-juice spring-onions', [
      task('Mix the topping and dressing', 'black-beans sweetcorn tomato-salsa greek-yoghurt lime-juice spring-onions',
        'Toss the drained beans and corn with the salsa and spring onion. In a separate bowl stir the lime juice into the yoghurt.',
        'The beans and corn are evenly coated and the yoghurt is spoonable.', ['Sieve', 'Bowls', 'Spoon']),
      task('Heat the rice and serve', 'cooked-rice black-beans sweetcorn tomato-salsa greek-yoghurt lime-juice spring-onions',
        cookPouch+' Divide the piping-hot rice between bowls and spoon over the bean topping and lime yoghurt. Serve straight away.',
        'The rice is piping hot before adding the cold toppings.', ['Microwave', 'Oven gloves', 'Spoon'])
    ]);
})();

/* Familiar family dinners — intentionally separate from existing meal variants. */
(() => {
  'use strict';
  const catalogue = window.COOK_RECIPES;
  const existing = new Map();
  for (const r of catalogue) for (const i of r.ingredients) if (!existing.has(i[0])) existing.set(i[0], i);
  const names = {
    'chicken-breast':'Boneless skinless chicken breast','turkey-breast':'Boneless skinless turkey breast',
    'turkey-mince':'Turkey thigh mince','pork-tenderloin':'Pork tenderloin','white-fish':'Skinless boneless white fish fillets',
    'cod':'Skinless boneless cod fillets','diced-lamb':'Diced lamb shoulder','beef-mince':'Beef mince',
    'pork-mince':'Pork mince','lamb-mince':'Lamb mince','bacon':'Bacon rashers','chorizo':'Ready-to-eat chorizo',
    'cheddar':'Cheddar cheese','mozzarella':'Vegetarian mozzarella','veg-stock':'Prepared vegetable stock',
    'chicken-stock':'Prepared chicken stock','beef-stock':'Prepared beef stock','peas':'Frozen peas',
    'vegetable-oil':'Vegetable oil','chopped-tomatoes':'Tinned chopped tomatoes','passata':'Tomato passata'
  };
  const prep = {
    potatoes:'Peel and cut into even 3 cm pieces; keep covered in cold water in the fridge until needed.',
    'baby-potatoes':'Scrub; halve any large potatoes so they are a similar size.',
    carrots:'Scrub, trim and finely dice.',
    onion:'Peel and finely dice.',
    'red-onion':'Peel and thinly slice.',
    garlic:'Peel and finely crush the cloves.',
    leeks:'Trim the root and tough green ends, split lengthways, rinse between layers and thinly slice.',
    mushrooms:'Wipe clean, trim the stalk ends and slice.',
    portobello:'Wipe clean and remove tough stalks.',
    broccoli:'Wash and cut into small, evenly sized florets.',
    cauliflower:'Remove leaves, wash and cut into evenly sized florets.',
    peppers:'Wash, deseed and cut into bite-sized pieces.',
    courgette:'Wash, trim and dice into 2 cm pieces.',
    aubergine:'Wash, trim and dice into 2 cm pieces.',
    lettuce:'Wash, drain and tear into leaves.',
    'salad-leaves':'Wash if not ready washed and dry.',
    tomatoes:'Wash and slice.',
    cabbage:'Remove damaged outer leaves, wash and finely shred.',
    cucumber:'Wash and slice.',
    cheddar:'Grate the cheese (use vegetarian cheddar for vegetarian meals).',
    mozzarella:'Drain and tear into small pieces.',
    apples:'Wash; grate the flesh, discarding core; squeeze out excess juice.',
    'fresh-parsley':'Wash, shake dry and finely chop the leaves.',
    'fresh-mint':'Wash, shake dry and finely chop the leaves.',
    'fresh-ginger':'Peel and finely grate.',
    celery:'Wash and finely dice.',
    'hard-cheese':'Finely grate.',
    'vegetarian-cheese':'Finely grate.',
    'roasted-peppers':'Drain and pat dry.',
    'pasta':'Weigh the dry pasta and check the packet cooking time.',
    'spaghetti':'Weigh the dry spaghetti and check the packet cooking time.',
    'rice':'Weigh the dry rice and check its packet cooking time and water quantity.',
    'chicken-stock':'Make up the measured stock following the packet instructions.',
    'beef-stock':'Make up the measured stock following the packet instructions.',
    'veg-stock':'Make up the measured stock following the packet instructions.',
    'lemon-juice':'Measure the juice.',
    'black-beans':'Drain and rinse the beans; weigh the drained beans.',
    'kidney-beans':'Drain and rinse the beans; weigh the drained beans.',
    chickpeas:'Drain and rinse the chickpeas; weigh the drained chickpeas.',
    lentils:'Drain and rinse the lentils; weigh the drained lentils.',
    sweetcorn:'Drain the sweetcorn; weigh the drained kernels.',
    'burger-buns':'Split the buns and set aside.',
    tortillas:'Keep covered until serving.',
    'puff-pastry':'Keep chilled until the filling is ready.',
    eggs:'Keep chilled in their shells until needed. If the amount includes a fraction of an egg, beat a whole egg in a clean bowl and weigh or measure the stated fraction; refrigerate leftover beaten egg promptly and use in another fully cooked dish the same day.',
    'frozen-peas':'Keep frozen until cooking.',
    peas:'Keep frozen until cooking.',
    'chicken-breast':'Keep chilled. Cut on a separate raw-meat board only when instructed.',
    'turkey-breast':'Keep chilled. Cut on a separate raw-meat board only when instructed.',
    'pork-tenderloin':'Keep chilled. Remove any tough silver skin and cut on a separate raw-meat board when instructed.',
    'diced-lamb':'Keep chilled until cooking.',
    'beef-mince':'Keep chilled until cooking.',
    'turkey-mince':'Keep chilled until cooking.',
    'pork-mince':'Keep chilled until cooking.',
    'lamb-mince':'Keep chilled until cooking.',
    'pork-sausages':'Keep chilled until cooking.',
    bacon:'Keep chilled; cut into strips with clean kitchen scissors just before cooking.',
    'back-bacon':'Keep chilled until cooking.',
    chorizo:'Remove any inedible casing and slice.',
    cod:'Choose similar-sized fillets, roughly 140–160g each. Keep chilled; if frozen, defrost fully in the fridge first. Check for stray bones just before cooking.',
    'white-fish':'Keep chilled; if frozen, defrost fully in the fridge first. Check for stray bones just before cooking.',
    salmon:'Choose similar-sized fillets, roughly 140–160g each. Keep chilled; if frozen, defrost fully in the fridge first. Check for stray bones just before cooking.',
    halloumi:'Drain, cut into slices about 1 cm thick and pat dry.',
    'cream-cheese':'Measure the amount shown and refrigerate until needed.',
    'greek-yoghurt':'Measure the amount shown and refrigerate until needed.',
    milk:'Measure the amount shown and refrigerate until needed.',
    butter:'Measure the amount shown and keep chilled until needed.',
    mayonnaise:'Measure the amount shown and keep chilled until needed.',
    'salt':'Measure the amount with level measuring spoons.',
    'black-pepper':'Measure the amount with level measuring spoons; for very small amounts, use a small pinch.'
  };
  const meatKeys = new Set(['chicken-breast','turkey-breast','pork-tenderloin','diced-lamb','beef-mince','turkey-mince','pork-mince','lamb-mince','pork-sausages','bacon','back-bacon','cod','white-fish','salmon','puff-pastry','eggs','peas','frozen-peas']);
  const clean = 'Wash your hands and any board, knife or utensil that touched the raw meat or fish. Use clean utensils and plates for the cooked food.';
  const probe = food => 'Use a clean food thermometer to check '+(/^the centre of /i.test(food)?food:'the centre of '+food)+' reaches 75°C for 30 seconds. If not, continue cooking and check again using a clean probe.';
  const fishCheck = 'Check the thickest part is opaque, steaming hot throughout and flakes easily with a fork. Cook longer and check again if needed. Wash any utensil used to check undercooked fish before rechecking.';
  const salt = 'salt:0.5 black-pepper:0.25';
  const oil = 'vegetable-oil:2';
  const tool = s=>s.split('|');
  const task=(title,uses,instructions,check,tools,extra={})=>({title,uses:uses.split(' ').filter(Boolean),instructions,check,tools:tool(tools),skills:[],...extra});
  function ingredients(spec) {
    return spec.split(' ').filter(Boolean).map(token=>{
      const [key,qty,unit]=token.split(':');
      const row=existing.get(key);
      if(!row)throw Error('Unknown ingredient '+key);
      return [key,names[key]||row[1],Number(qty),unit||row[3],key==='chicken-breast'||key==='turkey-breast'?'Meat & fish':row[4]];
    });
  }
  function add(id,title,category,time,appliances,description,allergens,spec,tasks,overrides={}) {
    const rows=ingredients(spec);
    if(category==='Vegetarian')for(const i of rows)if(i[0]==='cheddar')i[1]='Vegetarian cheddar';
    const emoji={Chicken:'🍗',Beef:'🥩',Pork:'🍖',Lamb:'🍖',Turkey:'🍗',Fish:'🐟',Vegetarian:'🥕'}[category];
    const theme={Chicken:'golden',Beef:'ember',Pork:'coral',Lamb:'ember',Turkey:'golden',Fish:'ocean',Vegetarian:'sage'}[category];
    const burger=/burger/i.test(title);
    const firstPrep=rows.filter(i=>!meatKeys.has(i[0])).map(i=>i[0]);
    const prepNotes=Object.fromEntries(rows.map(([k])=>[k,overrides[k]||prep[k]||'Measure the amount shown and set it aside.']));
    for(const [k] of rows) {
      const split=tasks.map(t=>t.ingredientNotes?.[k]).filter(Boolean);
      if(split.length && split.some(v=>/half|quarter|fifth|reserve|remaining/i.test(v)))prepNotes[k]+=' Divide as stated in the cooking steps: '+split.join('; ')+'.';
    }
    const stages=tasks.map((t,sourceStage)=>({...t,sourceStage}));
    catalogue.push({id:'family-'+id,title,category,mealType:'Dinner',servings:4,time,cost:0,requiredAppliances:appliances,
      description,flavour:description,allergens,emoji,theme,tags:['Dinner','Everyday Meals',...(burger?['Burgers']:[]),...(time<=30?['Quick']:[]),'New to test'],
      reviewStatus:'Kitchen test pending',firstPrep,ingredients:rows,prep:prepNotes,steps:stages.map(t=>t.instructions),beginnerTasks:stages});
  }
  const pan='Large frying pan|Heatproof spoon';
  const pot='Saucepan|Colander';
  const oven='Oven|Baking tray|Oven gloves|Turner';
  const separate='Separate chopping board for raw meat or fish|Knife';
  const safety='Food thermometer';
  const cheeseSauce=(extra='')=>'Melt the butter over medium-low heat. Stir in the flour and cook for 1 minute. Gradually whisk in the milk a little at a time until smooth. Bring to a gentle bubble and simmer for 3–5 minutes, stirring often, until it coats a spoon. Take off the heat and stir in '+extra+'the cheese until melted.';
  const riceTask=()=>task('Start the rice','rice','Check the rice packet now. Rinse if instructed. Start the rice so it finishes with the main dish (allow about 20 minutes for the following main-dish steps, plus extra if cooking in batches). Cook using the packet water quantity and time. Drain if needed and serve promptly; if ready first, cover and keep steaming hot until serving.','The rice is tender and steaming hot.',pot,{whileCooking:'Once the rice is cooking, move on to the main dish. Use the packet time to check and drain the rice.',handoff:'Start the main dish once the rice is cooking; return to check it at the packet time.'});
  const mashTask=()=>task('Make the mash','potatoes butter milk','Peel the potatoes and cut into 3 cm pieces. Cover with cold water in a saucepan, bring to a boil and simmer for 15–20 minutes. Drain when a fork slides through easily. Mash with the butter and milk until smooth; cover and keep hot.','The potatoes are soft and the mash has no hard lumps.',pot+'|Potato masher',{whileCooking:'Start the main dish while the potatoes simmer; come back to drain and mash them when tender.',handoff:'Once the potatoes are simmering, start the main dish.'});
  const roastWedges=(key='potatoes')=>task('Get the wedges in the oven',key+' vegetable-oil','Heat the oven to 200°C fan / 220°C conventional. Scrub and dry the potatoes; cut into wedges about 2 cm thick. Toss with half the measured oil and spread on a large tray in a single layer. Roast for 30–35 minutes, turning halfway through.','The wedges are in the oven with space around them.',oven+'|Knife|Board|Bowl',{ingredientNotes:{'vegetable-oil':'Half the measured oil'},whileCooking:'Prepare the burger filling while the wedges roast. Start cooking the burgers so they finish with the wedges; check the timing in the following steps.',handoff:'Once wedges are roasting, prepare the filling; follow the start time in the next step.'});
  // Chicken family dinners.
  function meatPastaBake({id,title,category,meat,amount,extras,extraKeys,method,allergens,description,extraPrep={},time=55}) {
    add(id,title,category,time,['hob','oven'],description,allergens,
      'pasta:320:g '+meat+':'+amount+':'+(meat==='pork-sausages'?'whole':'g')+' '+extras+' onion:1 garlic:2 passata:500:g cheddar:120:g '+oil+' '+salt,[
      task('Preheat the oven and start the pasta','pasta','Heat the oven to 190°C fan / 210°C conventional. Bring a large saucepan of water to a boil and cook the pasta for 2 minutes less than its packet time. Drain when ready.','The pasta is just firm; it will finish cooking in the oven.',pot+'|Oven',{whileCooking:'Start the filling as soon as the pasta goes into the boiling water.',handoff:'Once the pasta is cooking, start the filling and return to drain it at the packet time.'}),
      task('Make the filling',meat+' '+extraKeys+' onion garlic passata vegetable-oil salt black-pepper',method+' Add the diced onion and fry over medium heat for 5 minutes, stirring frequently. Stir in crushed garlic, passata, salt and pepper. Bring to a gentle simmer for 5 minutes, stirring often. '+probe(meat==='pork-sausages'?'the thickest piece of sausage meat':'the thickest piece of chicken'),'The meat is cooked through and the sauce is bubbling.',pan+'|'+separate+'|'+safety),
      task('Assemble and bake','pasta '+meat+' '+extraKeys+' passata cheddar','Mix the drained pasta and hot filling in a roughly 2 litre ovenproof dish (allow about 500 ml capacity per serving; use a larger dish or two dishes for larger batches). Scatter over all the grated cheddar. Bake for 15–20 minutes until bubbling hot and golden.','The middle is piping hot and the cheese is melted and golden. Serve hot.','Oven|Ovenproof dish|Oven gloves|Large spoon',{ingredientStates:{pasta:'Drained pasta',[meat]:'Cooked meat',passata:'Cooked tomato sauce'}})
    ],extraPrep);
  }
  meatPastaBake({id:'chicken-bacon-pasta-bake',title:'Chicken and bacon tomato pasta bake',category:'Chicken',meat:'chicken-breast',amount:500,extras:'bacon:150:g',extraKeys:'bacon',method:'Cut the chicken into 2 cm pieces on a separate board and snip the bacon into strips. '+clean+' Heat the oil in a large frying pan over medium-high heat. Fry the chicken and bacon for 8–10 minutes, stirring frequently; cook in batches if crowded.',allergens:['Milk','Wheat'],description:'Chicken, smoky bacon and pasta in a tomato sauce with a golden cheddar topping.'});
  add('chicken-chorizo-pasta','Creamy chicken and chorizo pasta','Chicken',40,['hob'],'Smoky chorizo and chicken in a creamy paprika pasta sauce.',['Milk','Wheat','Check chorizo label'],'pasta:320:g chicken-breast:500:g chorizo:100:g onion:1 garlic:2 cream-cheese:120:g smoked-paprika:1 '+oil+' '+salt,[
    task('Cook the pasta','pasta','Bring a large pan of water to the boil and cook the pasta for its packet time. Reserve a mug of cooking water, then drain.', 'The pasta is tender with a little bite.',pot+'|Mug',{handoff:'Start the chicken and chorizo as soon as the pasta is cooking.',whileCooking:'Start the next step and return to drain the pasta at the packet time.'}),
    task('Fry the chicken and chorizo','chicken-breast chorizo onion garlic smoked-paprika vegetable-oil salt black-pepper','Cut the chicken into 2 cm pieces on a separate board. '+clean+' Heat oil over medium-high heat; fry chicken and sliced chorizo for 8–10 minutes, stirring frequently in batches if needed. Lower to medium, add onion and fry for 5 minutes; stir in garlic, paprika and seasoning. '+probe('the thickest chicken piece'),'The chicken is cooked through and onion soft.',pan+'|'+separate+'|'+safety),
    task('Finish the creamy sauce','pasta cream-cheese chicken-breast chorizo','Lower the heat. Stir the cream cheese into the chicken with a splash of reserved pasta water until smooth. Toss through the drained pasta, adding more water a spoonful at a time if dry. Serve piping hot.','The pasta is evenly coated and the sauce is creamy.',pan,{ingredientStates:{pasta:'Drained pasta','chicken-breast':'Cooked chicken',chorizo:'Cooked chorizo'}})
  ]);
  add('bbq-chicken-rice','Sticky barbecue chicken with pepper rice','Chicken',40,['hob'],'Sweet-smoky glazed chicken with colourful pepper and paprika rice.',['Check barbecue sauce label'],'chicken-breast:600:g rice:280:g peppers:2 onion:1 bbq-sauce:6:tbsp smoked-paprika:1 garlic:2 '+oil+' '+salt,[
    riceTask(),
    task('Cook the pepper base','peppers onion garlic smoked-paprika vegetable-oil salt black-pepper','Heat half the oil in a large frying pan on medium. Fry the chopped peppers and onion for 6–8 minutes, stirring often. Stir in the garlic, paprika and seasoning; transfer to a bowl.', 'The onion is soft and peppers are tender-crisp.',pan+'|Bowl',{ingredientNotes:{'vegetable-oil':'Half the measured oil'}}),
    task('Fry and glaze the chicken','chicken-breast bbq-sauce vegetable-oil','Cut the chicken into 2 cm pieces on a separate board. '+clean+' Heat remaining oil on medium-high and fry chicken for 8–10 minutes, turning frequently in batches if needed. '+probe('the thickest chicken piece')+' Reduce heat, stir in the barbecue sauce and gently bubble for 2 minutes until sticky.','The chicken is cooked through and coated with a glossy glaze.',pan+'|'+separate+'|'+safety,{ingredientNotes:{'vegetable-oil':'Remaining half of oil'}}),
    task('Finish the rice and serve','rice peppers onion chicken-breast','Check and drain the cooked rice if necessary. Fold the pepper mixture through the hot rice. Spoon onto plates and top with the glazed chicken.','The rice and chicken are steaming hot.','Saucepan|Serving spoon|Plates',{ingredientStates:{rice:'Cooked rice','chicken-breast':'Cooked glazed chicken',peppers:'Cooked peppers',onion:'Cooked onion'}})
  ]);
  add('chicken-broccoli-cheese-bake','Chicken and broccoli cheese bake with potatoes','Chicken',55,['hob','oven'],'Tender chicken and broccoli in a homemade cheddar sauce, served with new potatoes.',['Milk','Wheat'],'chicken-breast:600:g broccoli:1:heads baby-potatoes:800:g butter:40:g plain-flour:3:tbsp milk:500:ml cheddar:160:g '+oil+' '+salt,[
    task('Start the potatoes and broccoli','baby-potatoes broccoli','Heat the oven to 190°C fan / 210°C conventional. Cover the baby potatoes with cold water, bring to the boil and simmer for 15–20 minutes. In a separate pan, boil the broccoli florets for 3 minutes, then drain well.','Potatoes are tender when pierced; broccoli is bright green and still firm.',pot+'|Second saucepan|Oven',{handoff:'Once the potatoes are simmering and broccoli drained, move on to the chicken.'}),
    task('Cook the chicken','chicken-breast vegetable-oil salt black-pepper','Cut the chicken into 2 cm pieces on a separate board. '+clean+' Heat oil over medium-high heat; fry chicken for 8–10 minutes, stirring often in batches if required. Season. '+probe('the thickest chicken piece'),'The chicken is cooked through.',pan+'|'+separate+'|'+safety),
    task('Make the cheddar sauce','butter plain-flour milk cheddar',cheeseSauce('three-quarters of '),'The sauce is smooth and thick enough to coat a spoon.','Saucepan|Whisk|Spoon',{ingredientNotes:{cheddar:'Three-quarters of the grated cheese; reserve a quarter for topping'}}),
    task('Bake and serve','chicken-breast broccoli cheddar baby-potatoes','Combine the cooked chicken, drained broccoli and cheese sauce in a roughly 2 litre ovenproof dish (500 ml capacity per serving). Top with the remaining grated cheddar. Bake for 15–20 minutes until bubbling and golden. Drain the potatoes when tender; cover and keep hot, reheating gently if necessary. Serve alongside the bake.','The bake is piping hot in the centre and potatoes are tender.','Oven|Ovenproof dish|Oven gloves|Serving spoon',{ingredientNotes:{cheddar:'Remaining quarter of grated cheese'},ingredientStates:{'chicken-breast':'Cooked chicken',broccoli:'Part-cooked broccoli','baby-potatoes':'Boiled new potatoes'}})
  ]);
  // Beef and pork.
  add('beef-meatballs-onion-gravy','Beef meatballs in homemade onion gravy with mash','Beef',50,['hob'],'Juicy beef meatballs simmered in savoury onion gravy with mash and peas.',['Wheat','Egg','Milk','Check stock label'],'beef-mince:500:g breadcrumbs:50:g eggs:1 onion:2 beef-stock:450:ml plain-flour:2:tbsp dried-thyme:1 potatoes:900:g butter:30:g milk:100:ml frozen-peas:200:g '+oil+' '+salt,[
    mashTask(),
    task('Shape and brown the meatballs','beef-mince breadcrumbs eggs vegetable-oil salt black-pepper','Mix the mince, breadcrumbs, measured beaten egg and half the salt and pepper gently in a bowl. Divide into 4 meatballs per serving, about 4 cm across. '+clean+' Heat half the oil on medium-high and brown the balls for 5–6 minutes, turning gently; transfer to a plate reserved for part-cooked meat; do not reuse it for cooked food.','The meatballs hold their shape and are browned outside (not yet cooked through).','Bowl|Frying pan|Tongs|Plate',{ingredientNotes:{'vegetable-oil':'Half the measured oil',salt:'Half the measured salt','black-pepper':'Half the measured pepper'}}),
    task('Simmer the onion gravy and meatballs','onion plain-flour beef-stock dried-thyme vegetable-oil beef-mince salt black-pepper','Heat remaining oil over medium-low. Fry thinly sliced onions for 8–10 minutes, stirring frequently, until soft and golden. Stir in flour for 1 minute, gradually stir in stock and thyme. Add remaining seasoning and bring to a gentle simmer. Return the meatballs and simmer for 12–15 minutes, turning them gently once. '+probe('the largest meatball'),'The gravy coats a spoon and each meatball is cooked through.',pan+'|'+safety,{ingredientNotes:{'vegetable-oil':'Remaining half of oil',salt:'Remaining salt','black-pepper':'Remaining pepper'},ingredientStates:{'beef-mince':'Browned meatballs (not yet cooked through)'}}),
    task('Cook the peas and serve','frozen-peas potatoes beef-mince','In the final few minutes of the meatball simmer, cook the peas according to the packet. Drain. Check the mash is hot and the meatballs are cooked through. Spoon meatballs and gravy over the mash, with peas alongside.','All components are steaming hot.','Saucepan|Colander|Plates|Serving spoon',{ingredientStates:{potatoes:'Prepared mash','beef-mince':'Cooked meatballs'}})
  ],{onion:'Peel and thinly slice.'});
  add('loaded-beef-chilli-wedges','Loaded beef chilli wedges with cheddar','Beef',45,['hob','oven'],'Crispy oven wedges topped with a smoky beef and bean chilli and melted cheddar.',['Milk'],'potatoes:1000:g beef-mince:500:g kidney-beans:240:g onion:1 garlic:2 chopped-tomatoes:400:g tomato-puree:1:tbsp smoked-paprika:2 ground-cumin:1 chilli-powder:0.5 cheddar:120:g '+oil+' '+salt,[
    {...roastWedges(),whileCooking:'Start making the chilli as soon as the wedges are in the oven; turn the wedges halfway.',handoff:'Once the wedges are roasting, start the chilli.'},
    task('Cook the beef and chilli','beef-mince onion garlic kidney-beans chopped-tomatoes tomato-puree smoked-paprika ground-cumin chilli-powder vegetable-oil salt black-pepper','Heat remaining oil on medium-high. Fry onion for 5 minutes, then add mince and break it up with a spoon. Fry for 8–10 minutes until no raw clumps remain. Stir in garlic, spices, tomato purée, tomatoes, drained beans and seasoning. Simmer for 12–15 minutes, stirring regularly. '+probe('the centre of the chilli'),'The chilli is thick enough to spoon over wedges and the mince is cooked through.',pan+'|'+safety,{ingredientNotes:{'vegetable-oil':'Remaining half of oil'}}),
    task('Load the wedges and melt the cheese','potatoes beef-mince cheddar','Check the wedges are golden and tender. Spoon the thick hot chilli over them, sprinkle over the grated cheddar and return the tray to the oven for 5 minutes. Serve straight away.','The cheese has melted and everything is hot throughout.',oven+'|Serving spoon',{ingredientStates:{potatoes:'Roasted wedges','beef-mince':'Cooked chilli'}})
  ]);
  add('creamy-garlic-pork-rice','Creamy garlic pork with rice','Pork',40,['hob'],'Tender pork tenderloin pieces in a creamy garlic and mushroom sauce with rice.',['Milk','Check stock label'],'pork-tenderloin:600:g rice:280:g mushrooms:250:g onion:1 garlic:3 chicken-stock:200:ml cream-cheese:100:g dried-thyme:1 '+oil+' '+salt,[
    riceTask(),
    task('Fry the pork','pork-tenderloin vegetable-oil salt black-pepper','Cut the tenderloin into 2 cm pieces on a separate board. '+clean+' Heat half the oil over medium-high heat, season the pork and fry for 7–9 minutes, turning halfway; work in batches if crowded. '+probe('the thickest pork piece')+' Transfer to a clean plate.','The pork is cooked through.',pan+'|'+separate+'|'+safety+'|Plate',{ingredientNotes:{'vegetable-oil':'Half the measured oil'}}),
    task('Make the garlic sauce','mushrooms onion garlic chicken-stock cream-cheese dried-thyme vegetable-oil pork-tenderloin','Heat remaining oil on medium. Fry sliced mushrooms and onion for 6–8 minutes, stirring frequently. Add garlic and thyme for 30 seconds, add stock and simmer for 3–5 minutes. Stir in cream cheese and return the cooked pork. Heat gently until piping hot.','The sauce is smooth, mushrooms are tender and pork is piping hot.',pan,{ingredientNotes:{'vegetable-oil':'Remaining half of oil'},ingredientStates:{'pork-tenderloin':'Cooked pork'}}),
    task('Serve the pork and rice','rice pork-tenderloin','Check the rice is tender and drain if needed. Divide the hot rice and spoon over the creamy pork and mushroom sauce.','Both rice and pork are piping hot.','Colander|Serving spoon|Plates',{ingredientStates:{rice:'Cooked rice','pork-tenderloin':'Cooked pork in sauce'}})
  ]);
  meatPastaBake({id:'sausage-bacon-pasta-bake',title:'Sausage and bacon tomato pasta bake',category:'Pork',meat:'pork-sausages',amount:6,extras:'bacon:120:g dried-sage:1',extraKeys:'bacon dried-sage',method:'Snip bacon into strips. Remove the casings from the sausages. Heat the oil over medium-high heat and add the sausage meat and bacon; break up the sausage meat with a spoon. Fry for 8–10 minutes, stirring frequently, then stir in the sage. '+clean,allergens:['Milk','Wheat','Check sausage label'],description:'Sage-seasoned sausage meat and bacon in a tomato and cheddar pasta bake.'});
  add('sausage-vegetable-casserole','Sausage and vegetable casserole with crusty bread','Pork',45,['hob'],'Sausages, carrots and peppers in a thick tomato and thyme casserole.',['Wheat (bread and check sausage label)','Check stock label'],'pork-sausages:8 carrots:2 peppers:2 onion:1 garlic:2 chopped-tomatoes:400:g chicken-stock:250:ml tomato-puree:2:tbsp dried-thyme:1 bread:320:g '+oil+' '+salt,[
    task('Brown the sausages','pork-sausages vegetable-oil','Heat oil in a large deep pan on medium. Fry whole sausages for 6–8 minutes, turning frequently until browned on all sides. Move to a plate reserved for the part-cooked sausages; do not reuse it for cooked food. '+clean,'The sausages are browned outside.','Deep frying pan|Tongs|Plate'),
    task('Cook the vegetables and simmer','pork-sausages carrots peppers onion garlic chopped-tomatoes chicken-stock tomato-puree dried-thyme salt black-pepper','Dice the prepared carrots into 1 cm pieces. Fry the onion, carrots and peppers in the same pan on medium for 6–8 minutes, stirring often. Add garlic, purée, tomatoes, stock, thyme and seasoning. Return the sausages, bring to a gentle bubble and cover. Simmer for 20–25 minutes, stirring regularly. '+probe('the centre of the thickest sausage'),'The vegetables are soft, sauce thickened and sausages cooked through.','Deep pan with lid|Spoon|'+safety,{ingredientStates:{'pork-sausages':'Browned sausages (not yet cooked through)'}}),
    task('Serve with bread','pork-sausages bread','Slice the crusty bread. Divide the hot sausages and vegetables between bowls and serve with bread for dipping.','The casserole is piping hot.','Knife|Board|Serving spoon|Bowls',{ingredientStates:{'pork-sausages':'Cooked sausages'}})
  ],{carrots:'Scrub, trim and dice into 1 cm pieces.'});
  add('lamb-onion-gravy','Slow-cooked lamb with onion gravy, mash and peas','Lamb',160,['hob'],'Tender diced lamb shoulder in rich onion gravy with mashed potatoes and peas.',['Wheat','Milk','Check stock label'],'diced-lamb:650:g onion:2 garlic:2 beef-stock:500:ml plain-flour:2:tbsp dried-rosemary:1 dried-thyme:1 potatoes:900:g milk:100:ml butter:30:g frozen-peas:200:g '+oil+' '+salt,[
    task('Brown the lamb','diced-lamb vegetable-oil salt black-pepper','Pat the lamb dry with kitchen paper. Season. Heat half the oil in a deep heavy pan on medium-high. Brown the lamb in batches for 5–6 minutes per batch, turning halfway. Transfer to a plate reserved for part-cooked lamb; do not reuse it for cooked food. '+clean,'The lamb is browned outside, not yet cooked through.','Deep pan|Tongs|Plate|Kitchen paper',{ingredientNotes:{'vegetable-oil':'Half the measured oil'}}),
    task('Make the onion gravy and braise','diced-lamb onion garlic beef-stock plain-flour dried-rosemary dried-thyme vegetable-oil','Heat remaining oil over medium-low and fry sliced onions for 8–10 minutes, stirring frequently until golden. Stir in garlic and flour for 1 minute. Gradually stir in stock, add herbs and lamb. Bring to a gentle bubble, cover and simmer on low for 90–120 minutes, stirring every few minutes and adding a splash of water if the gravy dries. '+probe('the thickest lamb piece')+' Cook until fork-tender.','The meat is tender enough to pull apart with a fork and the gravy is thick.','Deep pan with lid|Spoon|'+safety,{ingredientNotes:{'vegetable-oil':'Remaining half of oil'},ingredientStates:{'diced-lamb':'Browned lamb (not yet cooked through)'},whileCooking:'Start the mash when the lamb is nearly tender and has about 25 minutes remaining.',handoff:'When the lamb is nearly tender, with about 25 minutes left, move on to the mash.'}),
    task('Make the mash','potatoes butter milk','Peel and cut potatoes into 3 cm pieces. Cover in cold water, bring to a boil and simmer for 15–20 minutes. Drain when tender and mash with butter and milk. Keep covered and hot.','A fork slides easily through each piece before mashing.',pot+'|Potato masher'),
    task('Cook the peas and serve','frozen-peas diced-lamb potatoes','Cook peas according to the packet. Drain. Check the lamb is fork-tender and steaming hot; if needed, simmer longer and keep the mash and peas covered. Serve the lamb and onion gravy over the mash with peas.','The lamb is fork-tender and all components are hot.','Saucepan|Colander|Plates|Serving spoon',{ingredientStates:{'diced-lamb':'Cooked lamb in gravy',potatoes:'Prepared mash'}})
  ],{onion:'Peel and thinly slice.'});
  add('lamb-potato-curry','Mild lamb and potato curry with rice','Lamb',130,['hob'],'A mild tomato-based lamb curry with tender potatoes and basmati rice.',['Check curry powder and stock labels'],'diced-lamb:600:g potatoes:500:g rice:240:g onion:1 garlic:3 fresh-ginger:15:g curry-powder:2:tbsp chopped-tomatoes:400:g veg-stock:300:ml tomato-puree:1:tbsp '+oil+' '+salt,[
    task('Brown the lamb and build the curry','diced-lamb onion garlic fresh-ginger curry-powder chopped-tomatoes veg-stock tomato-puree vegetable-oil salt black-pepper','Heat oil in a deep saucepan on medium-high. Brown the lamb in batches for 5–6 minutes per batch, turning halfway. Set aside on a plate reserved for part-cooked meat. Reduce heat to medium, fry diced onion for 5 minutes and add garlic, finely grated ginger, curry powder and purée for 1 minute. Stir in tomatoes, stock, seasoning and browned lamb. Cover and simmer gently for 60–75 minutes, stirring regularly. '+clean,'The lamb has begun to soften and the sauce is thickening.','Deep saucepan with lid|Spoon|Tongs|Plate|Grater'),
    task('Add the potatoes','potatoes diced-lamb','Peel and cut potatoes into 3 cm chunks. Stir into the curry, cover and simmer for 20–25 minutes, stirring gently and regularly. Add a little water if needed. '+probe('the largest lamb piece')+' Check lamb is fork-tender and potatoes are fully soft.','The potatoes are tender and the lamb is cooked through and soft.','Knife|Board|Saucepan lid|Spoon|'+safety,{ingredientStates:{'diced-lamb':'Part-cooked lamb'},handoff:'Once the potatoes are simmering, start the rice when the curry has the packet cooking time remaining.'}),
    task('Cook the rice and serve','rice diced-lamb potatoes','Check the rice packet and cook using its water quantity and time; drain if needed. Check the curry is piping hot, the lamb fork-tender and the potatoes soft; simmer longer if needed. Serve over the hot rice.','Both curry and rice are piping hot.',pot+'|Serving spoon',{ingredientStates:{'diced-lamb':'Cooked lamb',potatoes:'Cooked curry potatoes'}})
  ],{'fresh-ginger':'Peel and finely grate.'});
  // Turkey.
  add('turkey-bolognese','Turkey mince spaghetti bolognese','Turkey',40,['hob'],'A classic tomato bolognese made with turkey thigh mince and spaghetti.',['Wheat','Milk'],'turkey-mince:500:g spaghetti:320:g onion:1 carrots:1 celery:2 garlic:2 passata:500:g tomato-puree:2:tbsp italian-herbs:2 hard-cheese:40:g '+oil+' '+salt,[
    task('Build the bolognese','turkey-mince onion carrots celery garlic passata tomato-puree italian-herbs vegetable-oil salt black-pepper','Heat oil in a deep frying pan on medium. Fry finely diced onion, carrot and celery for 6–8 minutes, stirring often. Add the turkey mince, break up with a spoon and fry for 8–10 minutes. Stir in garlic, tomato purée, passata, herbs and seasoning. Simmer for 15–20 minutes, stirring regularly. '+probe('the centre of the sauce'),'The mince is cooked through and the tomato sauce thickened.',pan+'|'+safety,{handoff:'When the sauce has roughly the spaghetti packet cooking time remaining, start the spaghetti.',whileCooking:'Start the spaghetti when the sauce has its packet cooking time left.'}),
    task('Cook the spaghetti and serve','spaghetti turkey-mince hard-cheese','Bring water to a boil and cook spaghetti for its packet time. Drain and divide into bowls. Check the bolognese is piping hot and spoon it over the pasta; finish with grated hard cheese.','The pasta is tender and the sauce steaming hot.',pot+'|Grater|Serving spoon',{ingredientStates:{'turkey-mince':'Cooked bolognese'}})
  ],{carrots:'Scrub, trim and finely dice.',celery:'Wash, trim and finely dice.','hard-cheese':'Finely grate.'});
  add('turkey-bacon-leek-pie','Turkey, bacon and leek pie with peas','Turkey',65,['hob','oven'],'A creamy turkey, bacon and leek filling under golden puff pastry with garden peas.',['Wheat','Milk','Egg','Check pastry and stock labels'],'turkey-breast:550:g bacon:120:g leeks:300:g puff-pastry:320:g butter:25:g plain-flour:3:tbsp chicken-stock:250:ml milk:200:ml eggs:1 frozen-peas:250:g '+oil+' '+salt,[
    task('Cook the turkey and bacon','turkey-breast bacon vegetable-oil salt black-pepper','Heat oven to 190°C fan / 210°C conventional. Cut turkey into 2 cm pieces on a separate board and snip bacon into strips. '+clean+' Heat oil on medium-high. Fry turkey and bacon for 8–10 minutes, stirring often in batches as needed. Season. '+probe('the thickest turkey piece')+' Transfer to a plate.','The turkey is cooked through.','Oven|'+pan+'|'+separate+'|'+safety+'|Plate'),
    task('Make the creamy leek filling','leeks butter plain-flour chicken-stock milk turkey-breast bacon','Melt butter in the same pan over medium-low. Add washed sliced leeks and fry for 5–7 minutes, stirring frequently. Stir in flour for 1 minute. Gradually stir in stock and milk until smooth; simmer for 4–5 minutes, stirring often, until thick. Return cooked turkey and bacon.','The leeks are soft and filling is thick enough to coat a spoon.',pan+'|Whisk',{ingredientStates:{'turkey-breast':'Cooked turkey',bacon:'Cooked bacon'}}),
    task('Top the pie and bake','puff-pastry eggs turkey-breast leeks','Spoon filling into a shallow roughly 1.5–2 litre pie dish (about 400–500 ml per serving). Let the steam escape for 5 minutes. Lay the pastry over the dish, trim edges, press to seal and cut two small steam vents. Beat egg and brush a thin layer on the top; discard leftover raw egg wash. Bake for 20–25 minutes until pastry is golden and filling piping hot.','The pastry is risen and cooked, and the filling is steaming hot.','Oven|Pie dish|Knife|Bowl|Fork|Pastry brush|Oven gloves',{handoff:'When the pie has about the pea packet cooking time remaining, move on to the peas.',ingredientStates:{'turkey-breast':'Cooked pie filling',leeks:'Cooked leeks'}}),
    task('Cook peas and serve','frozen-peas turkey-breast','Cook peas to packet timing and drain. Check the pie is piping hot in the middle; rest for a few minutes before cutting into portions. Serve with peas.','Pie and peas are hot and the pastry is crisp.',pot+'|Knife|Serving spoon',{ingredientStates:{'turkey-breast':'Baked turkey pie'}})
  ]);
  add('turkey-meatball-mozzarella-bake','Turkey meatball and mozzarella pasta bake','Turkey',60,['hob','oven'],'Homemade turkey meatballs baked in tomato sauce with pasta and melted mozzarella.',['Egg','Milk','Wheat'],'turkey-mince:500:g breadcrumbs:50:g eggs:1 pasta:320:g passata:600:g onion:1 garlic:2 dried-oregano:2 mozzarella:150:g '+oil+' '+salt,[
    task('Shape and bake the meatballs','turkey-mince breadcrumbs eggs salt black-pepper vegetable-oil','Heat oven to 190°C fan / 210°C conventional. Mix mince, breadcrumbs, measured beaten egg and seasoning gently. Shape 4 balls per serving, roughly 4 cm across. '+clean+' Lightly oil a tray and space the meatballs apart. Bake for 15–20 minutes. '+probe('the largest meatball'),'The meatballs are fully cooked and browned.',oven+'|Bowl|'+safety,{ingredientNotes:{'vegetable-oil':'Half the measured oil'},handoff:'Once the meatballs are in the oven, start the tomato sauce and pasta.',whileCooking:'Cook the sauce and pasta while the meatballs bake; remember to check the meatballs.'}),
    task('Cook the tomato sauce','onion garlic passata dried-oregano vegetable-oil','Heat remaining oil in a saucepan over medium. Fry onion for 5 minutes, stirring frequently. Add garlic, passata and oregano. Simmer for 8–10 minutes, stirring regularly.','The sauce has thickened slightly.',pan,{ingredientNotes:{'vegetable-oil':'Remaining half of oil'}}),
    task('Cook the pasta','pasta','Bring water to the boil and cook the pasta for 2 minutes less than its packet time. Drain. Check the meatballs when their timer ends.','The pasta is just firm, ready to finish in the oven.',pot),
    task('Combine and bake','pasta turkey-mince passata mozzarella','Tip drained pasta, tomato sauce and fully cooked meatballs into a roughly 2 litre ovenproof dish (500 ml capacity per serving). Tear mozzarella over the top. Bake for 12–15 minutes until the cheese melts and centre is piping hot.','The cheese is bubbling and the middle is steaming hot.','Oven|Ovenproof dish|Oven gloves|Serving spoon',{ingredientStates:{pasta:'Drained pasta','turkey-mince':'Cooked meatballs',passata:'Cooked tomato sauce'}})
  ]);
  add('smoky-turkey-chilli','Smoky turkey and kidney bean chilli with rice','Turkey',35,['hob'],'A colourful tomato chilli with turkey thigh mince, red pepper and kidney beans.',['Check spice and stock labels'],'turkey-mince:500:g rice:280:g kidney-beans:240:g chopped-tomatoes:400:g peppers:1 onion:1 garlic:2 smoked-paprika:2 ground-cumin:1 chilli-powder:0.5 tomato-puree:1:tbsp '+oil+' '+salt,[
    task('Make the turkey chilli','turkey-mince onion peppers garlic smoked-paprika ground-cumin chilli-powder tomato-puree chopped-tomatoes kidney-beans vegetable-oil salt black-pepper','Heat oil on medium. Fry onion and chopped pepper for 5 minutes, stirring frequently. Add mince, break it up with a spoon and fry for 8–10 minutes. Stir in garlic, spices, purée, tomatoes, drained beans and seasoning. Simmer for 15–20 minutes, stirring regularly. '+probe('the centre of the chilli'),'The mince is cooked through and sauce thickened.',pan+'|'+safety,{handoff:'Once the chilli is simmering, start the rice when the chilli has its packet cooking time left.',whileCooking:'Cook the rice towards the end of the simmer.'}),
    task('Cook the rice and serve','rice turkey-mince','Check the rice packet. Cook using the packet time and water quantity, then drain if needed. Check the chilli is steaming hot and spoon over the hot rice.','The chilli and rice are hot throughout.',pot+'|Serving spoon',{ingredientStates:{'turkey-mince':'Cooked chilli'}})
  ]);
  add('garlic-turkey-steaks','Garlic butter turkey steaks with new potatoes and peas','Turkey',35,['hob'],'Pan-fried turkey breast steaks basted in garlic butter, with new potatoes and peas.',['Milk'],'turkey-breast:600:g baby-potatoes:800:g frozen-peas:250:g butter:40:g garlic:3 dried-thyme:1 vegetable-oil:1:tbsp '+salt,[
    task('Start the new potatoes','baby-potatoes','Cover scrubbed new potatoes with cold water. Bring to a boil and simmer for 15–20 minutes until easily pierced with a fork; drain when ready.','The potatoes are soft all the way through.',pot,{handoff:'When the potatoes have about 12 minutes left, start the turkey.'}),
    task('Fry and baste the turkey steaks','turkey-breast butter garlic dried-thyme vegetable-oil salt black-pepper','On a separate board, slice the breast into one steak per person, about 1.5 cm thick. Season both sides. '+clean+' Heat oil in a large frying pan on medium-high. Fry steaks in a single layer for 10–12 minutes, turning halfway; use two pans or batches if needed. Near the end lower heat, add butter, garlic and thyme and spoon over the steaks. '+probe('the thickest steak'),'The turkey is cooked through, with a golden surface.',pan+'|'+separate+'|Tongs|'+safety,{handoff:'When the turkey is almost cooked through, cook the peas using their packet time.'}),
    task('Cook the peas and serve','frozen-peas turkey-breast baby-potatoes','Cook peas for their packet timing and drain. Drain the potatoes once tender. Serve each hot turkey steak with potatoes, peas and garlic butter from the pan.','All components are steaming hot.',pot+'|Plates|Serving spoon',{ingredientStates:{'turkey-breast':'Cooked turkey steaks','baby-potatoes':'Boiled new potatoes'}})
  ]);
  add('creamy-turkey-mushroom-pasta','Creamy turkey and mushroom pasta','Turkey',40,['hob'],'Turkey breast and mushrooms in a garlic cream cheese sauce tossed through pasta.',['Wheat','Milk','Check stock label'],'turkey-breast:500:g pasta:320:g mushrooms:300:g garlic:3 onion:1 chicken-stock:150:ml cream-cheese:120:g dried-thyme:1 '+oil+' '+salt,[
    task('Cook the pasta','pasta','Bring water to the boil and cook pasta for its packet time. Reserve a mug of cooking water and drain.','The pasta is tender with a little bite.',pot+'|Mug',{handoff:'Move on to the turkey as soon as the pasta is cooking.'}),
    task('Cook the turkey and mushrooms','turkey-breast mushrooms onion garlic dried-thyme vegetable-oil salt black-pepper','Cut turkey into 2 cm pieces on a separate board. '+clean+' Heat oil over medium-high and fry turkey for 8–10 minutes, stirring frequently; use batches if needed. '+probe('the thickest turkey piece')+' Add sliced mushrooms and onion, lower to medium and fry for 6–8 minutes. Stir in garlic, thyme and seasoning.','The turkey is cooked through and mushrooms soft.',pan+'|'+separate+'|'+safety),
    task('Finish the sauce and serve','turkey-breast pasta chicken-stock cream-cheese','Add stock and simmer for 3 minutes. Reduce heat and stir in cream cheese until smooth. Toss in the drained pasta and loosen with a little reserved pasta water if necessary. Serve piping hot.','The sauce coats every piece of pasta.',pan,{ingredientStates:{'turkey-breast':'Cooked turkey',pasta:'Drained pasta'}})
  ]);
  add('honey-bbq-turkey-wraps','Honey barbecue turkey wraps with crunchy slaw','Turkey',25,['hob'],'Sticky turkey strips, crisp cabbage and carrot slaw in warm wraps.',['Wheat','Egg (mayonnaise)','Check barbecue sauce label'],'turkey-breast:600:g tortillas:8 cabbage:200:g carrots:2 mayonnaise:3:tbsp cider-vinegar:1:tbsp bbq-sauce:4:tbsp honey:1:tbsp vegetable-oil:1:tbsp '+salt,[
    task('Make the slaw','cabbage carrots mayonnaise cider-vinegar','Mix shredded cabbage and grated carrot in a bowl. Stir in mayonnaise and vinegar. Refrigerate until serving.','The vegetables are evenly coated and still crisp.','Bowl|Grater|Spoon'),
    task('Fry and glaze the turkey','turkey-breast bbq-sauce honey vegetable-oil salt black-pepper','Slice turkey into strips about 2 cm thick on a separate board. '+clean+' Heat oil on medium-high. Fry strips in batches for 8–10 minutes, turning halfway. Season. '+probe('the thickest strip')+' Lower heat and stir in barbecue sauce and honey; bubble gently for 2 minutes.','The turkey is cooked through and the glaze is sticky.',pan+'|'+separate+'|'+safety),
    task('Fill the wraps','tortillas turkey-breast cabbage carrots','Warm tortillas in a clean dry pan according to the packet. Add turkey and slaw, fold up the bottom and roll the sides in. Serve straight away.','The wraps hold the hot turkey and chilled slaw.','Clean frying pan|Tongs|Plates',{ingredientStates:{'turkey-breast':'Cooked glazed turkey',cabbage:'Prepared slaw',carrots:'Prepared slaw'}})
  ],{carrots:'Scrub, trim and coarsely grate.'});
  // Fish family dinners.
  add('salmon-broccoli-pasta','Creamy salmon and broccoli pasta','Fish',30,['hob','oven'],'Flaked baked salmon and broccoli in a light lemon cream cheese sauce.',['Fish','Milk','Wheat'],'salmon:4:whole pasta:320:g broccoli:1:heads cream-cheese:120:g lemon-juice:20:ml garlic:2 vegetable-oil:1:tbsp '+salt,[
    task('Bake the salmon','salmon vegetable-oil salt black-pepper','Heat oven to 190°C fan / 210°C conventional. Check fillets for stray bones, pat dry, place on a lightly oiled tray and season. Bake for 12–18 minutes, depending on thickness. '+clean+' '+fishCheck,'The fish is opaque and flakes easily.',oven+'|Fork',{handoff:'Once salmon is in the oven, start cooking the pasta and broccoli.'}),
    task('Cook pasta and broccoli','pasta broccoli','Bring water to the boil and cook pasta according to its packet. Add small broccoli florets for the final 4 minutes. Reserve a mug of cooking water and drain.','The pasta and broccoli are tender.',pot+'|Mug'),
    task('Mix the sauce and serve','pasta broccoli salmon cream-cheese garlic lemon-juice','Return pasta and broccoli to the pan over low heat. Stir crushed garlic, cream cheese and a splash of reserved water together through the pasta; heat gently for 2–3 minutes, stirring often. Add lemon juice, then flake cooked salmon into large pieces and fold through. Serve immediately.','Sauce is creamy and the salmon and pasta are piping hot.','Saucepan|Fork|Spoon',{ingredientStates:{pasta:'Drained pasta',broccoli:'Cooked broccoli',salmon:'Cooked salmon'}})
  ]);
  add('cod-parsley-mash','Cod in parsley sauce with mash and peas','Fish',35,['hob','oven'],'Tender baked cod with homemade parsley sauce, buttery mash and peas.',['Fish','Milk','Wheat'],'cod:4:whole potatoes:900:g butter:55:g milk:500:ml plain-flour:2:tbsp fresh-parsley:20:g frozen-peas:250:g vegetable-oil:1:tbsp '+salt,[
    task('Cook the potatoes','potatoes butter milk','Peel potatoes and cut into 3 cm chunks. Cover in cold water, bring to a boil then simmer for 15–20 minutes until tender. Drain; mash with half the butter and one-fifth of the milk. Cover and keep hot.','The mash is smooth with no hard lumps.',pot+'|Potato masher',{ingredientNotes:{butter:'Half the measured butter',milk:'One-fifth of the milk'},handoff:'Once the potatoes are simmering, move on to the fish.'}),
    task('Bake the cod','cod vegetable-oil salt black-pepper','Heat oven to 190°C fan / 210°C conventional. Check fish for bones, pat dry and place on a lightly oiled tray. Season. Bake for 12–18 minutes depending on thickness. '+clean+' '+fishCheck,'The cod flakes easily and is hot through.',oven+'|Fork',{handoff:'As soon as the fish is in the oven, move on to the sauce.'}),
    task('Make the parsley sauce','butter plain-flour milk fresh-parsley','Melt remaining butter in a small saucepan over low-medium heat. Stir in flour for 1 minute. Add remaining milk gradually, whisking until smooth. Bring to a gentle bubble and simmer for 3–5 minutes, stirring, until it coats a spoon. Stir in chopped parsley.','The sauce is smooth and spoonable.','Saucepan|Whisk|Spoon',{ingredientNotes:{butter:'Remaining half of butter',milk:'Remaining four-fifths of milk'}}),
    task('Cook peas and serve','frozen-peas cod potatoes','Cook peas according to packet and drain. Check the cod is cooked, mash is hot and sauce is steaming. Spoon parsley sauce over each fillet and serve with mash and peas.','All components are hot and fish is cooked through.',pot+'|Serving spoon|Plates',{ingredientStates:{cod:'Cooked cod',potatoes:'Prepared mash'}})
  ]);
  add('tomato-cheddar-fish','Tomato and cheddar baked fish with roast potatoes','Fish',45,['hob','oven'],'White fish baked in tomato sauce under cheddar, with golden roast potatoes.',['Fish','Milk'],'white-fish:600:g potatoes:900:g passata:400:ml onion:1 garlic:2 cheddar:100:g dried-oregano:1 '+oil+' '+salt,[
    task('Roast the potatoes','potatoes vegetable-oil','Heat oven to 200°C fan / 220°C conventional. Cut scrubbed potatoes into 2–3 cm chunks, toss with half the oil and spread on a tray. Roast for 30–35 minutes, turning halfway.','The potatoes are spaced out to crisp up.',oven+'|Knife|Board|Bowl',{ingredientNotes:{'vegetable-oil':'Half the measured oil'},handoff:'Once potatoes are roasting, make the tomato sauce.'}),
    task('Make the tomato sauce','onion garlic passata dried-oregano vegetable-oil salt black-pepper','Heat remaining oil over medium. Fry onion for 5 minutes, stirring frequently. Add garlic, passata, oregano and seasoning. Simmer for 5 minutes until slightly thickened.','The tomato sauce is bubbling and onion soft.',pan,{ingredientNotes:{'vegetable-oil':'Remaining half of oil'}}),
    task('Bake the fish','white-fish passata cheddar','Check the fish for bones and place in a shallow ovenproof dish about 1–1.5 litres (allow space for fillets in a single layer). Spoon hot tomato sauce over, sprinkle with cheddar and bake for 15–20 minutes. '+clean+' '+fishCheck,'The fish flakes easily; cheese is melted and sauce bubbles.','Oven|Ovenproof dish|Oven gloves|Fork',{ingredientStates:{passata:'Cooked tomato sauce'}}),
    task('Serve','white-fish potatoes','Check potatoes are golden and soft inside, and fish is fully cooked. Divide both between plates and spoon the tomato sauce over the fish.','Both components are steaming hot.','Oven gloves|Serving spoon|Plates',{ingredientStates:{'white-fish':'Baked fish',potatoes:'Roasted potatoes'}})
  ]);
  // Vegetarian family dinners.
  add('cauliflower-broccoli-cheese','Cauliflower and broccoli cheese bake with roast potatoes','Vegetarian',50,['hob','oven'],'Cauliflower and broccoli baked in a homemade vegetarian cheddar sauce, with roast potatoes.',['Milk','Wheat'],'cauliflower:1:heads broccoli:1:heads potatoes:800:g butter:40:g plain-flour:3:tbsp milk:500:ml cheddar:160:g mustard:1:tbsp '+oil+' '+salt,[
    task('Roast the potatoes','potatoes vegetable-oil salt black-pepper','Heat oven to 200°C fan / 220°C conventional. Scrub and cut potatoes into 2–3 cm chunks. Toss with oil, salt and pepper and spread on a tray. Roast for 30–35 minutes, turning halfway.','The potatoes are in the oven in one layer.',oven+'|Knife|Board|Bowl',{handoff:'Once the potatoes are roasting, start the vegetables.'}),
    task('Part-cook the vegetables','cauliflower broccoli','Bring a large pan of water to the boil. Add cauliflower florets and boil for 5 minutes. Add broccoli florets and boil for another 3 minutes. Drain thoroughly.','The florets are slightly tender but still firm.',pot),
    task('Make the cheese sauce','butter plain-flour milk cheddar mustard',cheeseSauce('three-quarters of ')+' Stir in the mustard.','The sauce is smooth and creamy.','Saucepan|Whisk|Spoon',{ingredientNotes:{cheddar:'Three-quarters of the grated cheese; reserve a quarter for topping'}}),
    task('Bake and serve','cauliflower broccoli cheddar potatoes','Tip drained florets into a roughly 2 litre baking dish (about 500 ml capacity per serving). Pour over the sauce and sprinkle with remaining cheese. Bake for 15–20 minutes until golden and piping hot. Check potatoes are golden and soft inside. Serve together.','The cheese is bubbling and potatoes are tender.','Oven|Ovenproof dish|Oven gloves|Serving spoon',{ingredientStates:{cauliflower:'Part-cooked cauliflower',broccoli:'Part-cooked broccoli',potatoes:'Roasted potatoes'},ingredientNotes:{cheddar:'Remaining quarter of cheese'}})
  ]);
  add('garlic-mushroom-pasta','Creamy garlic mushroom pasta','Vegetarian',25,['hob'],'Golden mushrooms in a creamy garlic sauce tossed with pasta and vegetarian hard cheese.',['Milk','Wheat'],'pasta:320:g mushrooms:500:g garlic:3 onion:1 butter:25:g cream-cheese:120:g veg-stock:100:ml vegetarian-cheese:50:g dried-thyme:1 vegetable-oil:1:tbsp '+salt,[
    task('Start the pasta','pasta','Bring water to a boil and cook pasta for its packet time. Reserve a mug of cooking water and drain.','The pasta is tender with a little bite.',pot+'|Mug',{handoff:'Once the pasta is cooking, move on to the mushrooms.'}),
    task('Brown the mushrooms','mushrooms onion garlic butter vegetable-oil dried-thyme salt black-pepper','Heat oil and butter in a wide frying pan on medium-high. Fry mushrooms in a single layer for 6–8 minutes, stirring occasionally; use batches to avoid steaming. Lower heat and add onion for 5 minutes, stirring often. Stir in garlic, thyme and seasoning.','The mushrooms are golden and onion soft.',pan),
    task('Make the creamy sauce and serve','pasta mushrooms veg-stock cream-cheese vegetarian-cheese','Pour stock into the pan and simmer for 3 minutes. Lower heat, stir in cream cheese and toss through drained pasta. Add a splash of reserved pasta water if needed. Sprinkle with grated vegetarian hard cheese and serve.','The sauce coats the hot pasta evenly.',pan+'|Grater',{ingredientStates:{pasta:'Drained pasta',mushrooms:'Cooked mushrooms'}})
  ],{'vegetarian-cheese':'Finely grate.'});
  add('cheese-potato-onion-pie','Cheese, potato and onion pie with peas','Vegetarian',65,['hob','oven'],'A traditional cheese and potato filling in puff pastry with garden peas.',['Milk','Egg','Wheat'],'potatoes:900:g onion:2 butter:40:g milk:100:ml cheddar:200:g puff-pastry:320:g eggs:1 frozen-peas:250:g '+salt,[
    task('Boil the potatoes','potatoes','Peel potatoes and cut into 3 cm pieces. Cover with cold water, bring to a boil and simmer for 15–20 minutes until tender. Drain.','The potato pieces are easily pierced with a fork.',pot,{handoff:'Once potatoes are simmering, start the onions.'}),
    task('Cook onions and make filling','onion butter potatoes milk cheddar salt black-pepper','Heat oven to 190°C fan / 210°C conventional. Melt butter in a frying pan on medium-low. Fry sliced onions for 8–10 minutes, stirring frequently until soft and lightly golden. Mash drained potatoes with milk; fold in the buttery onion, grated cheddar, salt and pepper.','The filling is soft and evenly mixed.','Oven|Frying pan|Spoon|Potato masher',{ingredientStates:{potatoes:'Boiled potatoes'}}),
    task('Top the pie and bake','puff-pastry eggs potatoes cheddar','Spoon filling into a shallow 1.5–2 litre pie dish (about 400–500 ml capacity per serving). Allow steam to escape for 5 minutes. Unroll pastry, lay over dish, trim, press edges to seal and cut two small steam vents. Beat egg and brush thinly over top; discard leftover egg wash. Bake for 25–30 minutes until crisp and golden.','The pastry is cooked and the centre is piping hot.','Oven|Pie dish|Knife|Fork|Bowl|Pastry brush|Oven gloves',{ingredientStates:{potatoes:'Prepared cheese and potato filling',cheddar:'Cheese in the filling'},handoff:'When the pie has the peas’ packet cooking time left, cook the peas.'}),
    task('Cook peas and serve','frozen-peas potatoes','Cook the frozen peas according to the packet and drain. Rest the hot pie for a few minutes before dividing into portions. Serve with peas.','The pie and peas are hot throughout.',pot+'|Knife|Serving spoon',{ingredientStates:{potatoes:'Baked cheese and potato pie'}})
  ],{onion:'Peel and thinly slice.',cheddar:'Use vegetarian cheddar; grate the cheese.'});
  add('roast-veg-mozzarella-pasta','Roasted vegetable and mozzarella pasta bake','Vegetarian',55,['hob','oven'],'Roasted peppers, courgette and aubergine in tomato pasta with golden mozzarella.',['Milk','Wheat'],'pasta:320:g peppers:2 courgette:1 aubergine:1 red-onion:1 garlic:2 passata:500:g dried-oregano:2 mozzarella:200:g '+oil+' '+salt,[
    task('Roast the vegetables','peppers courgette aubergine red-onion vegetable-oil salt black-pepper','Heat oven to 200°C fan / 220°C conventional. Cut vegetables into bite-sized 2 cm pieces and onion into wedges. Toss with oil, salt and pepper. Spread on a large tray in a single layer and roast for 20–25 minutes, turning halfway.','The vegetables are soft and lightly browned.',oven+'|Knife|Board|Bowl',{handoff:'Once the vegetables are in the oven, start the sauce and pasta.'}),
    task('Simmer the tomato sauce','passata garlic dried-oregano','Put passata, crushed garlic and oregano in a saucepan. Bring to a gentle bubble and simmer for 8–10 minutes, stirring regularly.','The sauce has thickened slightly.','Saucepan|Spoon',{handoff:'Start the pasta while the sauce simmers; check the sauce when its timer sounds.'}),
    task('Cook the pasta','pasta','Bring a pan of water to the boil. Cook pasta for 2 minutes less than its packet time and drain.','The pasta is just firm; it will finish cooking in the oven.',pot),
    task('Assemble and bake','pasta peppers courgette aubergine red-onion passata mozzarella','Mix the hot roasted vegetables, tomato sauce and drained pasta in a roughly 2.5 litre baking dish (600 ml capacity per serving). Tear mozzarella over the top. Bake for 15–20 minutes until golden and piping hot.','The mozzarella is bubbling and the middle is steaming hot.','Oven|Ovenproof dish|Oven gloves|Serving spoon',{ingredientStates:{pasta:'Drained pasta',peppers:'Roasted peppers',courgette:'Roasted courgette',aubergine:'Roasted aubergine','red-onion':'Roasted onion',passata:'Cooked sauce'}})
  ],{'red-onion':'Peel and cut into wedges.'});
  add('chickpea-potato-curry','Mild chickpea and potato curry with rice','Vegetarian',45,['hob'],'A comforting tomato and potato curry with chickpeas and gentle spices.',['Check curry powder label'],'chickpeas:480:g potatoes:600:g rice:240:g onion:1 garlic:2 fresh-ginger:15:g curry-powder:2:tbsp chopped-tomatoes:400:g veg-stock:250:ml tomato-puree:1:tbsp '+oil+' '+salt,[
    task('Make the curry base','onion garlic fresh-ginger curry-powder chopped-tomatoes veg-stock tomato-puree vegetable-oil salt black-pepper','Heat oil in a deep saucepan on medium. Fry onion for 5 minutes, stirring frequently. Stir in crushed garlic, grated ginger, curry powder and tomato purée for 1 minute. Add tomatoes, stock and seasoning and bring to a gentle bubble.','The onion is soft and the sauce gently bubbling.','Deep saucepan|Spoon|Grater'),
    task('Simmer the potatoes and chickpeas','potatoes chickpeas','Peel potatoes, cut into 2–3 cm chunks and add to the sauce. Add drained and rinsed chickpeas. Cover and simmer for 20–25 minutes, stirring gently and regularly. Add a splash of water if needed.','Potatoes are soft all the way through and chickpeas steaming hot.','Knife|Board|Saucepan lid|Spoon',{handoff:'When the potatoes have the packet rice cooking time remaining, start the rice.',whileCooking:'Start the rice towards the end of the curry simmer.'}),
    task('Cook the rice and serve','rice potatoes chickpeas','Cook rice according to the packet water quantity and timing; drain if needed. Check curry is piping hot and potatoes fully tender, simmer longer if necessary. Serve with hot rice.','The rice and curry are hot throughout.',pot+'|Serving spoon',{ingredientStates:{potatoes:'Cooked curry potatoes',chickpeas:'Cooked chickpeas'}})
  ],{'fresh-ginger':'Peel and finely grate.'});
  // Burger range: use genuine differences in protein, mix, coating or sauce.
  function minceBurger({id,title,category,meat,extras='',mixKeys='',mix='',toppings='',toppingKeys='',toppingPrep='',condiment='ketchup',condimentQty='4:tbsp',description,allergens,notes={},finish='',cookExtra='',cookKeys='',cookTools='',temp=12}) {
    const ingredientSpec='potatoes:1000:g '+meat+':500:g burger-buns:4 '+condiment+':'+condimentQty+' '+extras+' '+toppings+' '+oil+' '+salt;
    add(id,title,category,45,['hob','oven'],description,allergens,ingredientSpec,[
      roastWedges(),
      task('Prepare the toppings and shape the patties',meat+' '+mixKeys+' '+toppingKeys+' salt black-pepper',
        (toppingPrep?toppingPrep+' ':'')+'In a bowl, gently mix the mince with the remaining salt and pepper'+(mix?', '+mix:'.')+' Divide into one equal patty per person. Press each into a round about 10 cm wide and 1.5–2 cm thick; make a shallow dimple in the middle. Refrigerate until ready to fry. '+clean,
        'The patties are evenly sized and the toppings are ready away from raw meat.','Bowl|Plate'+(toppingPrep?'|Knife|Board':''),
        {handoff:'Start frying when the wedges have about 15 minutes remaining; allow extra time if cooking in batches.'}),
      task('Fry the patties'+(cookExtra?' and toppings':''),meat+' vegetable-oil '+cookKeys,
        'Heat remaining oil in a large frying pan over medium-high. Fry the patties in one layer for '+temp+'–'+(temp+2)+' minutes, turning halfway; lower heat if browning too quickly. Work in batches if necessary. '+probe('the centre of each patty')+' '+cookExtra,
        'Each patty is cooked through and browned on both sides.',pan+'|Turner|'+safety+(cookTools?'|'+cookTools:''),{ingredientNotes:{'vegetable-oil':'Remaining half of oil'},ingredientStates:{[meat]:'Shaped raw patties'}}),
      task('Build the burgers and serve','burger-buns '+meat+' '+condiment+' '+toppingKeys+' '+cookKeys+' potatoes',
        'Check that the potato wedges are golden and soft inside. '+(finish||'Spread the split buns with '+(condiment==='greek-yoghurt'?'yoghurt':condiment==='bbq-sauce'?'barbecue sauce':condiment==='mayonnaise'?'mayonnaise':'ketchup')+' and add the cooked patties and prepared toppings.')+' Serve straight away with the hot wedges.',
        'The patties are fully cooked, buns filled and wedges hot.','Plates|Turner|Spoon',{ingredientStates:{[meat]:'Cooked patties',potatoes:'Roasted wedges'}})
    ],notes);
  }
  minceBurger({id:'bacon-cheeseburgers',title:'Beef and bacon cheeseburgers with wedges',category:'Beef',meat:'beef-mince',toppings:'back-bacon:4:slices cheddar:100:g lettuce:80:g tomatoes:2',toppingKeys:'lettuce tomatoes',toppingPrep:'Wash and dry lettuce, slice tomatoes.',cookKeys:'back-bacon cheddar',cookExtra:'While the patties cook, fry bacon in a separate frying pan according to the packet until fully cooked. Lay cheddar over each cooked patty, cover the pan briefly and allow it to melt.',cookTools:'Second frying pan|Tongs|Pan lid',finish:'Spread the buns with ketchup, add lettuce, tomato, a cheese-topped patty and a cooked bacon rasher to each.',description:'Homemade beef patties with melted cheddar, bacon and salad.',allergens:['Wheat','Milk'],notes:{cheddar:'Cut into one thin slice per burger.'}});
  minceBurger({id:'pork-apple-burgers',title:'Pork and apple burgers with wedges',category:'Pork',meat:'pork-mince',extras:'apples:1 dried-sage:1 breadcrumbs:40:g',mixKeys:'apples dried-sage breadcrumbs',mix:'the grated, squeezed apple, sage and breadcrumbs.',toppings:'lettuce:80:g',toppingKeys:'lettuce',toppingPrep:'Wash and dry the lettuce.',condiment:'mayonnaise',description:'Sage and apple pork patties with crisp lettuce and mayonnaise.',allergens:['Wheat','Egg (mayonnaise)']});
  minceBurger({id:'mint-lamb-burgers',title:'Minted lamb burgers with wedges',category:'Lamb',meat:'lamb-mince',extras:'fresh-mint:15:g garlic:2 ground-cumin:1',mixKeys:'fresh-mint garlic ground-cumin',mix:'the crushed garlic, cumin and half the chopped mint.',toppings:'lettuce:80:g cucumber:0.5:whole',toppingKeys:'lettuce cucumber',toppingPrep:'Wash and dry lettuce; slice cucumber.',condiment:'greek-yoghurt',condimentQty:'120:g',finish:'Mix the reserved chopped mint into yoghurt. Add lettuce, cucumber, cooked patties and mint yoghurt to the split buns.',description:'Mint and garlic lamb patties with cucumber and cooling mint yoghurt.',allergens:['Wheat','Milk'],notes:{'fresh-mint':'Wash and finely chop. Divide in half for the patties and yoghurt.'}});
  // Mint is also consumed at the serving step.
  catalogue[catalogue.length-1].beginnerTasks.at(-1).uses.push('fresh-mint');
  catalogue[catalogue.length-1].beginnerTasks[1].ingredientNotes={ 'fresh-mint':'Half the chopped mint' };
  catalogue[catalogue.length-1].beginnerTasks.at(-1).ingredientNotes={'fresh-mint':'Remaining half of mint'};
  minceBurger({id:'turkey-cheeseburgers',title:'Turkey cheeseburgers with wedges',category:'Turkey',meat:'turkey-mince',extras:'breadcrumbs:40:g eggs:1 dried-thyme:1',mixKeys:'breadcrumbs eggs dried-thyme',mix:'the breadcrumbs, egg and thyme.',toppings:'cheddar:100:g lettuce:80:g tomatoes:2',toppingKeys:'lettuce tomatoes',toppingPrep:'Wash lettuce and slice tomatoes.',cookKeys:'cheddar',cookExtra:'Lay a slice of cheddar over each fully cooked patty. Cover the pan over low heat until the cheese melts.',cookTools:'Pan lid',description:'Juicy turkey thigh mince patties with melted cheddar and salad.',allergens:['Wheat','Egg','Milk'],notes:{cheddar:'Cut one slice per burger.'}});
  minceBurger({id:'bbq-onion-burgers',title:'Barbecue beef burgers with golden onions and wedges',category:'Beef',meat:'beef-mince',toppings:'onion:2 lettuce:80:g',toppingKeys:'lettuce',toppingPrep:'Wash and dry the lettuce.',cookKeys:'onion',cookExtra:'While the patties cook, in a separate non-stick pan soften thinly sliced onion over medium-low heat with a splash of water for 10–15 minutes, stirring frequently. Add a little more water if it catches.',cookTools:'Second frying pan',condiment:'bbq-sauce',finish:'Spread buns with barbecue sauce and add lettuce, cooked patties and golden onions.',description:'Beef burgers with slowly softened onions and smoky barbecue sauce.',allergens:['Wheat','Check barbecue sauce label'],notes:{onion:'Peel and thinly slice.'}});
  function filletBurger({id,title,category,meat,qty='600:g',coated=false,season='smoked-paprika:2',seasonKeys='smoked-paprika',seasonText='smoked paprika',condiment='mayonnaise',condimentQty='4:tbsp',extras='',extraKeys='',topping='lettuce:80:g cucumber:0.5:whole',toppingKeys='lettuce cucumber',prepToppings='Wash and dry lettuce and slice cucumber.',finish='',description,allergens,notes={}}) {
    const fish=category==='Fish';
    const cooking=fish?'15–20':'18–22';
    const coating=coated?'plain-flour:3:tbsp eggs:2 breadcrumbs:100:g ':'';
    add(id,title,category,45,['oven'],description,allergens,'potatoes:1000:g '+meat+':'+qty+' burger-buns:4 '+condiment+':'+condimentQty+' '+coating+season+' '+extras+' '+topping+' '+oil+' '+salt,[
      roastWedges(),
      task('Prepare the bun toppings',toppingKeys+' '+condiment+' '+extraKeys,prepToppings+' '+(extraKeys?'Mix the extra sauce ingredients with the '+(condiment==='greek-yoghurt'?'yoghurt':'mayonnaise')+' in a clean bowl and refrigerate.':'Keep the sauce and toppings chilled until serving.'),'Everything for the buns is ready and kept separate from raw fish or poultry.','Knife|Board|Bowl|Spoon',{handoff:'Start coating the fillets now; put them in the oven when the wedges have about '+(fish?'18':'22')+' minutes left.'}),
      task(coated?'Coat and bake the fillets':'Season and bake the fillets',meat+' '+(coated?'plain-flour eggs breadcrumbs ':'')+seasonKeys+' salt black-pepper vegetable-oil',
        (fish?'Check each fillet for stray bones and pat dry. Use one piece per burger.':'Cut the breast into one piece per person on a separate raw-meat board. If a piece is thicker, cover it with baking parchment and gently flatten with a rolling pin to about 1.5 cm thick.')+' '+(coated?'Put flour, beaten egg and breadcrumbs in three shallow dishes; mix '+seasonText+' and seasoning into the crumbs. Coat each piece in flour, then egg, then crumbs. Discard any unused coating that has touched raw food.':'Coat each piece with '+seasonText+' and seasoning.')+' '+clean+' Use a little of the remaining oil to grease a tray, place the fillets on it, drizzle with the rest and bake for '+cooking+' minutes, turning halfway. '+(fish?fishCheck:probe('the thickest fillet')),
        'The fillets are golden and cooked right through.',oven+'|'+separate+(coated?'|Three shallow dishes|Fork':'')+(fish?'|Fork':'|'+safety),{ingredientNotes:{'vegetable-oil':'Remaining half of oil'}}),
      task('Build the burgers and serve','burger-buns '+meat+' '+condiment+' '+extraKeys+' '+toppingKeys+' potatoes','Check wedges are golden and tender. '+(finish||'Spread the split buns with the prepared sauce, add salad and one cooked fillet each.')+' Serve immediately with wedges.','The filling is cooked through and the wedges are hot.','Plates|Turner|Spoon',{ingredientStates:{[meat]:'Cooked fillets',potatoes:'Roasted wedges'}})
    ],notes);
  }
  filletBurger({id:'southern-chicken-burgers',title:'Southern-style crispy chicken burgers with wedges',category:'Chicken',meat:'chicken-breast',coated:true,season:'paprika:2 garlic:2 dried-thyme:1',seasonKeys:'paprika garlic dried-thyme',seasonText:'paprika, crushed garlic and thyme',description:'Oven-crisp seasoned chicken breast with lettuce, cucumber and mayonnaise.',allergens:['Wheat','Egg'],notes:{garlic:'Peel and finely crush.'}});
  filletBurger({id:'peri-peri-chicken-burgers',title:'Peri-peri chicken burgers with wedges',category:'Chicken',meat:'chicken-breast',season:'smoked-paprika:2 ground-cumin:1 chilli-flakes:0.5 garlic:2',seasonKeys:'smoked-paprika ground-cumin chilli-flakes garlic',seasonText:'paprika, cumin, chilli flakes and crushed garlic',condiment:'greek-yoghurt',condimentQty:'120:g',extras:'lemon-juice:20:ml',extraKeys:'lemon-juice',description:'Spicy paprika and chilli chicken breast, cool lemon yoghurt and salad.',allergens:['Milk','Wheat']});
  filletBurger({id:'crispy-cod-tartare-burgers',title:'Crispy cod burgers with homemade tartare sauce',category:'Fish',meat:'cod',qty:'4:whole',coated:true,season:'dried-dill:1',seasonKeys:'dried-dill',seasonText:'dill',extras:'capers:2:tbsp lemon-juice:15:ml',extraKeys:'capers lemon-juice',description:'A whole crisp cod fillet with lemon and caper tartare sauce, salad and wedges.',allergens:['Fish','Wheat','Egg'],notes:{capers:'Drain and finely chop.'}});
  add('halloumi-burgers','Halloumi burgers with roasted peppers and wedges','Vegetarian',40,['hob','oven'],'Golden halloumi slices with sweet roasted pepper, crisp lettuce and yoghurt.',['Milk','Wheat'],'potatoes:1000:g halloumi:400:g burger-buns:4 roasted-peppers:150:g lettuce:80:g greek-yoghurt:120:g lemon-juice:15:ml '+oil+' '+salt,[
    roastWedges(),
    task('Prepare the toppings','roasted-peppers lettuce greek-yoghurt lemon-juice','Drain roasted peppers and pat dry. Wash and dry lettuce. Mix yoghurt with lemon juice and keep chilled.','The salad, pepper and sauce are ready.','Bowl|Spoon|Kitchen paper',{handoff:'Start frying the halloumi when the wedges have about 8 minutes remaining.'}),
    task('Fry the halloumi','halloumi vegetable-oil salt black-pepper','Cut the halloumi into slices about 1 cm thick and pat dry. Season lightly with pepper and only a little salt if needed; halloumi is already salty. Heat remaining oil over medium-high and fry for 4–6 minutes, turning halfway, until golden on both sides.','The cheese is golden on both sides.',pan+'|Knife|Board|Turner',{ingredientNotes:{'vegetable-oil':'Remaining half of oil'}}),
    task('Build and serve','burger-buns halloumi roasted-peppers lettuce greek-yoghurt potatoes','Check wedges are golden and soft inside. Spread buns with lemon yoghurt and fill with lettuce, roasted peppers and hot halloumi. Serve with wedges.','The halloumi and wedges are hot.','Plates|Spoon|Turner',{ingredientStates:{halloumi:'Fried halloumi',potatoes:'Roasted wedges'}})
  ]);
  function beanBurger({id,title,pulse,extras,extraKeys,mix,prepExtra='',description,allergens,notes={}}) {
    add(id,title,'Vegetarian',50,['hob','oven'],description,allergens,
      'potatoes:1000:g '+pulse+(pulse==='lentils'?':1.5:tins':':360:g')+' '+extras+' breadcrumbs:60:g eggs:1 onion:0.5 garlic:2 smoked-paprika:1 burger-buns:4 lettuce:80:g greek-yoghurt:120:g lemon-juice:15:ml '+oil+' '+salt,[
      roastWedges(),
      task('Prepare toppings and burger mixture',pulse+' '+extraKeys+' breadcrumbs eggs onion garlic smoked-paprika lettuce greek-yoghurt lemon-juice salt black-pepper',
        'Wash and dry lettuce. Mix yoghurt with lemon juice and refrigerate. '+prepExtra+' Pat the drained '+(pulse==='lentils'?'lentils':pulse==='black-beans'?'black beans':'chickpeas')+' dry and mash firmly in a bowl, leaving a little texture. Mix in '+mix+', finely diced onion, crushed garlic, paprika, most of the breadcrumbs, measured beaten egg, and remaining salt and pepper. Divide into one patty per person, about 10–11 cm wide and no more than 2 cm thick. If the mixture is too wet, stir in the reserved breadcrumbs and reshape. Chill for 10 minutes. Wash hands after handling raw egg.',
        'The mixture holds together without crumbling or leaking liquid.','Bowl|Fork|Knife|Board|Plate|Spoon'+(prepExtra?'|Frying pan|Grater':''),{handoff:'Start frying when the wedges have about 12 minutes left.'}),
      task('Fry the veggie patties',pulse+' '+extraKeys+' vegetable-oil','Heat remaining oil over medium heat. Fry patties in a single layer for 10–12 minutes, turning carefully halfway. Work in batches if needed. '+probe('the centre of each patty')+' Avoid pressing down while cooking.','The patties are golden, firm and piping hot throughout.',pan+'|Turner|'+safety,{ingredientNotes:{'vegetable-oil':'Remaining half of oil'},ingredientStates:{[pulse]:'Shaped patties'}}),
      task('Build the burgers and serve','burger-buns '+pulse+' lettuce greek-yoghurt potatoes','Check the wedges are golden and soft in the middle. Spread buns with lemon yoghurt and add lettuce and a hot cooked patty to each. Serve immediately with wedges.','The patties are cooked through and wedges are piping hot.','Plates|Turner|Spoon',{ingredientStates:{[pulse]:'Cooked veggie patties',potatoes:'Roasted wedges'}})
    ],notes);
  }
  beanBurger({id:'mushroom-lentil-burgers',title:'Mushroom and lentil burgers with wedges',pulse:'lentils',extras:'mushrooms:200:g',extraKeys:'mushrooms',mix:'the cooled mushrooms',prepExtra:'Finely chop mushrooms and dry-fry in a non-stick pan over medium-high for 6–8 minutes, stirring often, until their liquid evaporates. Cool briefly.',description:'Homemade savoury mushroom and lentil patties with lemon yoghurt.',allergens:['Wheat','Egg','Milk'],notes:{mushrooms:'Wipe clean and finely chop.'}});
  beanBurger({id:'black-bean-sweetcorn-burgers',title:'Smoky black bean and sweetcorn burgers',pulse:'black-beans',extras:'sweetcorn:120:g',extraKeys:'sweetcorn',mix:'the drained and dried sweetcorn',description:'Smoky black bean patties with sweetcorn, lettuce and lemon yoghurt.',allergens:['Wheat','Egg','Milk']});
  beanBurger({id:'chickpea-carrot-burgers',title:'Chickpea and carrot burgers with wedges',pulse:'chickpeas',extras:'carrots:1 ground-cumin:1',extraKeys:'carrots ground-cumin',mix:'the finely grated and squeezed carrot and cumin',description:'Cumin-spiced chickpea and carrot patties with cooling yoghurt.',allergens:['Wheat','Egg','Milk'],notes:{carrots:'Scrub, trim, finely grate and squeeze out excess moisture.'}});
  add('portobello-garlic-burgers','Garlic mushroom and cheddar burgers with wedges','Vegetarian',40,['oven'],'Roasted whole portobello mushrooms with garlic and melted vegetarian cheddar.',['Milk','Wheat','Egg (mayonnaise)'],'potatoes:1000:g portobello:4 cheddar:100:g garlic:2 burger-buns:4 lettuce:80:g mayonnaise:4:tbsp '+oil+' '+salt,[
    roastWedges(),
    task('Prepare mushrooms and toppings','portobello cheddar garlic lettuce','Wipe mushrooms clean, remove stalks and pat dry. Crush garlic and cut the cheddar into one thin slice per burger. Wash and dry lettuce.','The mushroom caps are intact and dry.','Knife|Board|Kitchen paper',{handoff:'When the wedges have about 18 minutes left, put the mushrooms in the oven.'}),
    task('Roast and melt the cheddar','portobello garlic cheddar vegetable-oil salt black-pepper','Rub mushrooms with the remaining oil, garlic, salt and pepper. Put cap-side down on a separate baking tray. Roast for 12–15 minutes, then top each with cheddar and roast for 3–5 minutes more.','The mushrooms are soft and steaming, and the cheddar fully melted.',oven,{ingredientNotes:{'vegetable-oil':'Remaining half of oil'}}),
    task('Build and serve','burger-buns portobello lettuce mayonnaise potatoes','Carefully lift mushrooms from the tray, allowing excess moisture to drain. Spread buns with mayonnaise and add lettuce and a hot cheese-topped mushroom to each. Serve with the golden, tender wedges.','The mushrooms and wedges are hot.','Turner|Spoon|Plates',{ingredientStates:{portobello:'Roasted mushrooms',potatoes:'Roasted wedges'}})
  ],{cheddar:'Use vegetarian cheddar and slice.'});

  // Publication audit: recipe-specific timings, handoffs and component states.
  // Keep an action which starts an overlapping timer distinct from the final doneness check.
  const family = id => catalogue.find(r=>r.id==='family-'+id);
  const set = (id,stages,time) => {const r=family(id);r.beginnerTasks=stages;if(time)r.time=time;};
  const stage = (id,n) => family(id).beginnerTasks[n];
  const edit = (id,n,changes) => Object.assign(stage(id,n),changes);
  const use = (...keys) => keys.filter(Boolean).join(' ');
  const keepHot='If a component finishes first, cover it and keep it piping hot for the short remaining cooking time; never serve before the other checks pass.';
  const getReady=(id,key,note)=>family(id).prep[key]=note;
  const startPasta=(bake=false)=>task('Cook the pasta','pasta',
    'Bring the water to a boil. Add the dry pasta and cook '+(bake?'for the packet cooking time minus two minutes':'for its packet cooking time')+'. '+(bake?'Drain when just firm.':'Reserve a mug of the pasta water, then drain when tender with a little bite.'),
    bake?'The drained pasta is just firm; it will finish in the oven.':'The pasta is tender with a little bite.',pot+(bake?'':'|Mug'));
  const boilNew=()=>task('Boil the new potatoes','baby-potatoes','Cover the scrubbed, evenly sized potatoes with cold water. Bring to a boil and simmer for 15–20 minutes until pierced easily with a fork. Drain when tender.','The potatoes are tender all the way through.',pot);
  const cookRice=(mainKey,mainLabel,finish)=>task('Cook the rice and serve',use('rice',mainKey),
    'Check the rice packet for the water quantity and cooking time, and cook the rice accordingly. Drain if the packet directs. '+finish+' Serve promptly with the piping-hot rice. '+keepHot,
    'The rice is tender and the main dish is cooked through and hot.',pot+'|Serving spoon',{ingredientStates:{[mainKey]:mainLabel},ingredientNotes:{[mainKey]:'Prepared main dish from the earlier step; no extra ingredient.'}});
  const ovenDish='Oven|Ovenproof dish|Oven gloves|Serving spoon';
  const plate='Plate reserved for part-cooked food';
  const tongs='Tongs';
  // Pasta bakes: build the sauce before starting pasta. Separate real timed actions
  // so identical timer durations never suppress a required timer.
  for(const id of ['chicken-bacon-pasta-bake','sausage-bacon-pasta-bake']){
    const r=family(id),isChicken=r.category==='Chicken',meat=isChicken?'chicken-breast':'pork-sausages';
    const raw=stage(id,1).instructions.split(' Add the diced onion')[0];
    const extras=isChicken?'bacon':'bacon dried-sage';
    set(id,[
      task('Preheat the oven and cook the meat',use(meat,extras,'vegetable-oil'),
        'Heat the oven to 190°C fan / 210°C conventional. '+raw+' '+probe(isChicken?'the thickest chicken piece':'the thickest piece of sausage meat')+' Move the cooked meat to a clean bowl.',
        'The meat is fully cooked, including the bacon.',pan+'|Oven|'+separate+'|Kitchen scissors|'+safety+'|Bowl'),
      task('Soften the onion and make the tomato sauce',use('onion','garlic','passata','salt','black-pepper',meat,'bacon'),
        'Lower the heat to medium. Fry the diced onion in the same pan for 5 minutes, stirring frequently; add a splash of water if the pan looks dry. Add the crushed garlic and stir for 30 seconds. Add passata, seasoning and cooked meat. Bring the sauce to a gentle simmer. Simmer for 8–10 minutes, stirring regularly.',
        'The onion is soft and the sauce is gently bubbling.',pan,{ingredientStates:{[meat]:'Cooked meat',bacon:'Cooked bacon'},handoff:'Once the sauce is simmering, start the pasta in a separate pan. Check the sauce at its timer and keep it hot.'}),
      startPasta(true),
      task('Assemble and bake',use('pasta',meat,'bacon','passata','cheddar'),
        'Make sure the sauce and meat are piping hot and the drained pasta is still just firm. Combine in the ovenproof dish suggested in Get Ready. Scatter over the grated cheddar. Bake for 20–25 minutes until golden and the centre is piping hot. Serve straight away.',
        'The middle is steaming hot and cheese melted and golden.',ovenDish,{ingredientStates:{pasta:'Drained part-cooked pasta',[meat]:'Cooked meat in tomato sauce',bacon:'Cooked bacon in sauce',passata:'Prepared tomato sauce'}})
    ],65);
  }
  // Creamy hob pastas: start pasta only once the meat and vegetables are nearly ready.
  for(const id of ['chicken-chorizo-pasta','creamy-turkey-mushroom-pasta']){
    const r=family(id),ch=r.category==='Chicken',meat=ch?'chicken-breast':'turkey-breast';
    const hot=ch?'chorizo':'mushrooms onion';
    const first=task(ch?'Cook the chicken and chorizo':'Cook the turkey',
      use(meat,ch?'chorizo':'','vegetable-oil','salt','black-pepper'),
      'Cut the '+(ch?'chicken':'turkey')+' into even 2 cm pieces on a separate raw-meat board. '+clean+' Heat the oil in a wide pan on medium-high. Fry the '+(ch?'chicken and sliced chorizo':'turkey')+' for 8–10 minutes, stirring frequently. Work in uncrowded batches if necessary. Season. '+probe('the thickest piece')+' Transfer the cooked meat to a clean plate.',
      'The poultry is cooked through and browned.',pan+'|'+separate+'|'+safety+'|Plate');
    const veg=task('Cook the vegetables and start the sauce',use('onion','garlic',ch?'smoked-paprika':'mushrooms dried-thyme chicken-stock'),
      'Lower to medium heat. In the same pan, fry the '+(ch?'diced onion':'sliced mushrooms and diced onion')+' for '+(ch?'5–7':'6–8')+' minutes, stirring frequently. '+(ch?'Stir in garlic and paprika for 30 seconds.':'Stir in garlic and thyme for 30 seconds. Add the stock and simmer for 3 minutes.')+' Add a splash of water if the pan dries.',
      'The onion is soft and the vegetables are tender.',pan,{handoff:'Start the pasta when the vegetables are nearly tender. Keep the pan on low heat once the vegetables are ready.'});
    const last=task('Finish the creamy sauce and serve',use('pasta','cream-cheese',meat,hot),
      'Lower the heat. Return the cooked meat to the pan with the vegetables and stir in cream cheese and a splash of reserved pasta water. Gently heat until piping hot. Toss through drained pasta, adding a little reserved water if needed. Serve immediately.',
      'The hot sauce evenly coats the pasta and the meat is hot throughout.',pan,{ingredientStates:{pasta:'Drained pasta',[meat]:'Cooked poultry',...(ch?{chorizo:'Cooked chorizo'}:{mushrooms:'Cooked mushrooms',onion:'Cooked onion'})}});
    set(id,[first,veg,startPasta(false),last],40);
  }
  // Rice: start the main first, then set a packet timer close to the end; do not
  // invent a fixed rice cooking duration or leave rice at room temperature.
  {
    const id='bbq-chicken-rice',base=stage(id,1),glaze=stage(id,2),last=stage(id,3);
    base.handoff='Once the pepper mixture is ready, get the rice water boiling and check its packet time.';
    const rice=task('Start the rice','rice','Check the rice packet now. Get the water boiling and start the rice so it finishes with the next step (cooking the chicken and glazing it). Follow the packet water quantity and cooking time; drain if needed.','The rice is tender and hot when its timer ends.',pot,{handoff:'Once the rice is cooking, move on to the chicken. If its packet time is shorter than the chicken cooking time, start the chicken first and add the rice at the appropriate point.'});
    glaze.instructions='Cut the chicken into 2 cm pieces on a separate raw-meat board. '+clean+' Heat the remaining oil on medium-high. Fry chicken in an uncrowded layer for 8–10 minutes, turning halfway; allow extra time for batches. '+probe('the thickest chicken piece')+' Reduce the heat. Stir in barbecue sauce and gently bubble for 2 minutes until sticky.';
    glaze.handoff='Once the chicken is fully cooked and sticky, check the rice timer and proceed to serve.';
    last.instructions='Drain the rice if needed. Gently reheat the pepper mixture in a clean pan with the hot rice, stirring until steaming hot. Divide rice between plates and top with the glazed chicken. Serve straight away.';
    last.tools=['Saucepan','Heatproof spoon','Serving plates','Colander'];
    set(id,[base,rice,glaze,last],40);
  }
  {
    const id='creamy-garlic-pork-rice',fry=stage(id,1),sauce=stage(id,2),last=stage(id,3);
    fry.handoff='When the pork has passed the temperature check, start the mushroom sauce.';
    sauce.instructions='Heat the remaining oil on medium. Fry sliced mushrooms and diced onion for 6–8 minutes, stirring frequently. Add garlic and thyme and stir for 30 seconds. Add the stock and bring to a gentle simmer. Simmer for 3–5 minutes until the stock has reduced slightly. Stir in cream cheese, return the cooked pork and heat gently until piping hot.';
    sauce.handoff='Once the mushrooms are frying, start the rice when its packet cooking time remains before the sauce is ready. Keep tracking the sauce and check the pork is hot again before serving.';
    last.instructions='Check the rice packet. Cook using its water quantity and timing, then drain if required. Check the pork and sauce are piping hot; heat gently if needed. Spoon the creamy pork and mushroom sauce over the hot rice and serve.';
    last.title='Cook the rice and serve';last.tools=['Saucepan','Colander','Serving spoon','Plates'];
    delete last.ingredientStates.rice;
    set(id,[fry,sauce,last],40);
  }
  // Broccoli and cheese bake: potatoes cook alongside the oven stage, not 30 minutes earlier.
  {
    const id='chicken-broccoli-cheese-bake',ch=stage(id,1),sauce=stage(id,2);
    const broc=task('Preheat and blanch the broccoli','broccoli','Heat the oven to 190°C fan / 210°C conventional. Bring water to a boil in a saucepan and boil broccoli florets for 3 minutes. Drain well.','The broccoli is bright green and still firm.',pot+'|Oven');
    const bake=task('Assemble the bake','chicken-breast broccoli cheddar','Combine the fully cooked chicken, drained broccoli and hot cheese sauce in the ovenproof dish suggested in Get Ready. Scatter over the remaining grated cheddar. Bake for 20–25 minutes until the centre is steaming hot and top golden.','The dish is in the oven and the bake timer is running.',ovenDish,{ingredientNotes:{cheddar:'Remaining quarter of grated cheese'},ingredientStates:{'chicken-breast':'Cooked chicken',broccoli:'Part-cooked broccoli'},handoff:'Once the dish is in the oven, put the new potatoes on to boil. Check the bake when its timer sounds.'});
    set(id,[broc,ch,sauce,bake,boilNew(),task('Check the bake and serve','chicken-breast broccoli baby-potatoes','Check the bake is piping hot throughout and the cheese is melted. If needed bake longer. Drain the potatoes when tender and serve alongside the hot bake. '+keepHot,'The bake is golden and hot in the middle; the potatoes are tender.', 'Oven gloves|Serving spoon|Colander|Plates',{ingredientStates:{'chicken-breast':'Baked chicken in cheese sauce',broccoli:'Baked broccoli','baby-potatoes':'Boiled new potatoes'}})],60);
  }
  // Mash and meatballs: time potatoes to the gravy and peas to the final check.
  {
    const id='beef-meatballs-onion-gravy',shape=stage(id,1),gravy=stage(id,2);
    shape.instructions=shape.instructions.replace('4 meatballs per serving, about 4 cm across','4 meatballs per serving, roughly 4 cm across').replace('Heat half the oil','Heat half the oil');
    shape.tools.push('Fork');
    const potatoes=task('Start boiling the potatoes','potatoes','Peel and cut potatoes into 3 cm chunks if not already prepared. Cover in cold water, bring to a boil and simmer for 15–20 minutes until fork-tender.','The potatoes are simmering.',pot,{handoff:'Once the potatoes are simmering, start the onion gravy. Check and drain potatoes at their timer; cover until mashing.'});
    gravy.instructions='Heat the remaining oil on medium-low. Fry the sliced onions for 8–10 minutes, stirring frequently, until soft and golden. Stir in flour for 1 minute. Slowly stir in the stock, thyme and remaining seasoning until smooth. Bring to a gentle simmer and return the browned meatballs. Simmer gently for 12–15 minutes, turning them carefully halfway through.';
    gravy.check='The meatballs are simmering in gravy; complete the doneness check before serving.';
    gravy.handoff='As soon as the meatballs are gently simmering, move on to prepare the mash and peas; return to check the meatballs at their timer.';
    const mash=task('Drain and mash the potatoes','potatoes butter milk','Check the potatoes are fork-tender and drain them. Mash with the measured butter and milk until smooth. Cover and keep the mash hot.','The mash is smooth, soft and hot.','Colander|Potato masher|Saucepan',{ingredientStates:{potatoes:'Boiled potatoes'}});
    const final=task('Cook peas, test meatballs and serve','frozen-peas potatoes beef-mince','Cook the peas for their packet cooking time near the end of the gravy simmer, then drain. '+probe('the centre of the largest meatball')+' Check every batch is thoroughly cooked, and the gravy and mash are hot. Spoon the meatballs and gravy over the mash and serve with peas.','The meatballs are fully cooked, gravy coats a spoon and all sides are piping hot.',pot+'|Plates|Serving spoon|'+safety,{ingredientStates:{potatoes:'Prepared mash','beef-mince':'Simmered meatballs'}});
    set(id,[shape,potatoes,gravy,mash,final],55);
  }
  // Wedges and casseroles.
  edit('loaded-beef-chilli-wedges',1,{instructions:'Heat remaining oil on medium-high. Fry the diced onion for 5 minutes. Add beef mince, break it up with a spoon and fry for 8–10 minutes. Stir in garlic, spices and tomato purée for 30 seconds. Add tomatoes, drained beans and seasoning. Simmer for 12–15 minutes, stirring regularly. '+probe('the centre of the chilli'),check:'The mince is cooked through, the chilli is thick enough to spoon over wedges.',handoff:'When the chilli is thick and fully cooked, check that the wedges are golden and tender before loading them.'});
  edit('sausage-vegetable-casserole',0,{instructions:'Heat oil in a large deep pan over medium heat. Fry the whole sausages for 6–8 minutes, turning regularly with tongs until browned on all sides. Move to a plate reserved for the part-cooked sausages. '+clean,tools:['Deep frying pan','Tongs',plate]});
  edit('sausage-vegetable-casserole',1,{instructions:'Fry the prepared diced carrots, onion and peppers in the same pan on medium heat for 6–8 minutes, stirring often. Add garlic, tomato purée, tomatoes, stock, thyme and seasoning. Return the sausages, bring to a gentle bubble and cover. Simmer for 20–25 minutes, stirring regularly. '+probe('the centre of the thickest sausage')+' Check every sausage is cooked throughout. If the sauce is very thin, simmer uncovered until it coats a spoon.',tools:['Deep pan with lid','Heatproof spoon','Food thermometer']});
  family('sausage-vegetable-casserole').time=55;
  // Long braises: separate the point at which cooking can overlap from final safety/tenderness checks.
  {
    const id='lamb-onion-gravy';
    const braise=stage(id,1);
    braise.instructions='Heat the remaining oil over medium-low heat. Fry the sliced onions for 8–10 minutes, stirring frequently, until golden. Stir in garlic and flour for 1 minute. Gradually stir in stock, add the herbs and browned lamb. Bring to a gentle bubble, cover and simmer on low for 90–120 minutes. Stir occasionally, and add a little water if drying out.';
    braise.check='The lamb is braising gently; when nearly tender, start the mash.';
    braise.handoff='Check the lamb at the lower end of the time range. When it is nearly fork-tender, start the mash; continue braising until fully tender.';
    delete braise.whileCooking;
    const last=stage(id,3);last.instructions='Cook peas according to the packet and drain. '+probe('the thickest piece of lamb')+' Check the lamb is fork-tender; simmer longer if needed. Check the gravy coats a spoon; if thin, simmer uncovered. Serve the piping-hot lamb and onion gravy over the hot mash with peas.';last.tools.push(safety);
    family(id).time=170;
  }
  {
    const id='lamb-potato-curry',first=stage(id,0),second=stage(id,1);
    first.instructions='Heat oil in a deep saucepan on medium-high. Brown the lamb in batches for 5–6 minutes per batch, turning halfway. Move to a plate reserved for part-cooked meat. '+clean+' Reduce heat to medium, fry diced onion for 5 minutes. Add garlic, grated ginger, curry powder and purée and stir for 1 minute. Stir in tomatoes, stock, seasoning and browned lamb. Cover and simmer gently for 60–75 minutes, stirring regularly. Check the lamb is beginning to soften before adding potatoes; if still tough, cook longer first.';
    second.instructions='Stir the prepared 3 cm potato chunks into the curry; cover and simmer gently for 20–25 minutes, stirring gently and regularly. Add a little water if the sauce becomes too thick.';
    second.check='The potatoes are simmering; check their tenderness and lamb temperature before serving.';
    second.handoff='Once the potatoes are simmering, start rice when the curry has its packet cooking time remaining (allow time for the water to boil).';
    second.tools=['Deep saucepan with lid','Heatproof spoon'];
    set(id,[first,second,cookRice('diced-lamb','Lamb curry from the previous stages',probe('the largest lamb piece')+' Check lamb is fork-tender and potatoes completely soft; simmer longer if needed.')],135);
    stage(id,2).uses.push('potatoes');stage(id,2).ingredientStates.potatoes='Cooked curry potatoes';stage(id,2).tools.push(safety,'Fork');
  }
  // Turkey bolognese and chilli: move the temperature checks to the finishing step.
  for(const [id,starch,meatLabel] of [['turkey-bolognese','spaghetti','Turkey bolognese'],['smoky-turkey-chilli','rice','Turkey chilli']]){
    const start=stage(id,0),end=stage(id,1);
    start.instructions=start.instructions.split(' '+probe('the centre of the '+(starch==='rice'?'chilli':'sauce')))[0];
    start.check='The sauce is gently simmering; check the mince is cooked through before serving.';
    start.tools=start.tools.filter(x=>x!==safety);
    end.instructions=(starch==='rice'?'Check the rice packet and cook using its water quantity and cooking time. Drain if needed.':'Bring water to a boil and cook the spaghetti for its packet cooking time. Drain when tender.')+' '+probe('the centre of the '+(starch==='rice'?'chilli':'sauce'))+' Check the sauce is thick and piping hot. '+(starch==='rice'?'Serve spooned over the hot rice.':'Serve over the hot spaghetti, topped with grated hard cheese.');
    end.ingredientStates['turkey-mince']=meatLabel+' from earlier';end.tools.push(safety);
    family(id).time=45;
  }
  {
    const id='turkey-bacon-leek-pie';
    edit(id,0,{instructions:stage(id,0).instructions.replace('Transfer to a plate.','Transfer to a clean plate for cooked food.'),tools:[...stage(id,0).tools,'Kitchen scissors']});
    edit(id,2,{instructions:'Spoon the hot filling into the pie dish suggested in Get Ready. Let excess steam escape for 5 minutes while you work with the chilled pastry. Roll or trim the pastry to cover the dish; leave a small overhang, press to seal, and cut two small steam vents. Beat the measured egg and brush a thin layer over the pastry. Discard leftover raw egg wash. Bake for 25–30 minutes until risen, golden and piping hot in the centre.',check:'The pie is in the oven and the bake timer is running.'});
    edit(id,3,{instructions:'When the pie has its final packet pea cooking time remaining, cook the peas according to their packet and drain. Check the pie is golden and the filling is piping hot in the middle. Rest briefly before cutting into portions and serve with the hot peas.',tools:['Saucepan','Colander','Oven gloves','Knife','Serving spoon','Plates']});
    family(id).time=70; family(id).prep['puff-pastry']='Keep chilled; unroll just before topping the pie. Use enough to cover the dish suggested in Get Ready; roll gently a little thinner if needed.';
  }
  {
    const id='turkey-meatball-mozzarella-bake';
    edit(id,0,{instructions:'Heat oven to 190°C fan / 210°C conventional. Mix mince, breadcrumbs, the measured beaten egg and seasoning gently in a bowl. Shape into 4 meatballs per serving, about 4 cm across. '+clean+' Use half the oil to grease the baking tray and space the meatballs apart. Bake for 15–20 minutes.',check:'The meatballs are baking; test the centre before adding them to the pasta.',tools:['Oven','Baking tray','Oven gloves','Bowl','Turner'],handoff:'Once the meatballs are in the oven, move on to the tomato sauce; check the meatballs at their timer.'});
    edit(id,1,{handoff:'When the sauce begins to simmer, start the pasta in a separate saucepan. Keep checking both timers.',tools:['Saucepan','Heatproof spoon']});
    edit(id,2,{instructions:'Bring water to the boil and cook the pasta for the packet cooking time minus two minutes. Drain when just firm. Check the meatballs when their oven timer ends. '+probe('the largest meatball')+' If not cooked, return them to the oven and check again. Use a clean utensil to remove the cooked meatballs.',uses:['pasta','turkey-mince'],ingredientStates:{'turkey-mince':'Baked meatballs to check'},tools:['Saucepan','Colander','Food thermometer','Oven gloves','Turner']});
    edit(id,3,{instructions:'Mix the drained pasta, hot tomato sauce and fully cooked meatballs in the ovenproof dish suggested in Get Ready. Tear mozzarella over the top. Bake for 15–20 minutes until the cheese is melted and the centre is piping hot. Serve straight away.'});
    family(id).time=65;
  }
  {
    const id='garlic-turkey-steaks';
    edit(id,0,{instructions:'Cover scrubbed, evenly sized new potatoes in cold water. Bring to a boil and simmer for 15–20 minutes. Drain when easily pierced with a fork.',check:'The potatoes are simmering; check tenderness at their timer.',handoff:'Prepare the turkey while the potatoes simmer. Start frying when the potatoes have roughly 12 minutes remaining; allow more time if frying in batches.'});
    edit(id,1,{instructions:'On a separate board, slice the breast into one steak per person, about 1.5 cm thick. Season both sides. '+clean+' Heat oil in a large frying pan on medium-high. Fry steaks in a single layer for 10–12 minutes, turning halfway; use two pans or fry in batches if needed. Near the end, lower heat, add butter, garlic and thyme and spoon over the steaks. '+probe('the thickest steak')+' Place fully cooked steaks on warm clean plates and cover briefly while the peas cook.',handoff:'Start the peas during the last few minutes of frying if you have a spare pan; complete the turkey temperature check before serving.',tools:[...stage(id,1).tools,'Plates']});
    family(id).time=40;
  }
  {
    const id='honey-bbq-turkey-wraps';
    getReady(id,'carrots','Scrub, trim and coarsely grate.');
    edit(id,1,{instructions:'Slice turkey into strips about 2 cm thick on a separate raw-meat board. '+clean+' Heat oil over medium-high. Fry strips in uncrowded batches for 8–10 minutes, turning halfway. Season. '+probe('the thickest strip')+' Reduce heat, return all the cooked strips, stir in barbecue sauce and honey, and gently bubble for 2 minutes until sticky.'});
    edit(id,2,{uses:['tortillas','turkey-breast','cabbage','carrots','mayonnaise'],ingredientStates:{'turkey-breast':'Cooked glazed turkey',cabbage:'Prepared slaw',carrots:'Prepared slaw',mayonnaise:'Mayonnaise already in slaw'}});
    family(id).time=35;
  }
  // Fish: use explicit independent oven/packet timers and final checks before serving.
  {
    const id='salmon-broccoli-pasta';
    edit(id,0,{instructions:'Heat the oven to 190°C fan / 210°C conventional. Pat the chilled, boneless fillets dry, check for stray bones and place on a lightly oiled tray. Season. '+clean+' Bake for 12–18 minutes depending on thickness.',check:'The salmon is in the oven; check it before flaking.',tools:['Oven','Baking tray','Oven gloves','Kitchen paper'],handoff:'Once the salmon is in the oven, start the pasta. Boil broccoli for its own timed period before draining.'});
    const pasta=task('Cook pasta and broccoli','pasta broccoli','Bring a large pan of water to the boil and add pasta. Check the pasta packet and follow its cooking time. When the pasta has only a few minutes left, add the small broccoli florets and boil for 4 minutes; if the pasta packet time is shorter, start broccoli first or cook it separately. Reserve a mug of cooking water and drain.', 'Pasta and broccoli are both tender.',pot+'|Mug');
    const finish=task('Check the salmon and finish the sauce','salmon pasta broccoli cream-cheese garlic lemon-juice','When the salmon timer ends, '+fishCheck.charAt(0).toLowerCase()+fishCheck.slice(1)+' Put the drained pasta and broccoli back in the saucepan over low heat. Stir in crushed garlic, cream cheese and a splash of reserved pasta water. Heat gently for 2–3 minutes, stirring often. Stir in lemon juice. Flake the fully cooked salmon into large pieces, fold through and serve immediately.','The fish is cooked through and the pasta and sauce are piping hot.','Oven gloves|Fork|Saucepan|Heatproof spoon',{ingredientStates:{salmon:'Baked salmon to check',pasta:'Drained pasta',broccoli:'Cooked broccoli'}});
    set(id,[stage(id,0),pasta,finish],35);
  }
  {
    const id='cod-parsley-mash';
    const [potato,fish,sauce,last]=family(id).beginnerTasks;
    potato.instructions='Heat the oven to 190°C fan / 210°C conventional. Cover the peeled, even potato chunks with cold water. Bring to a boil and simmer for 15–20 minutes until fork-tender.';
    potato.title='Start boiling the potatoes';potato.uses=['potatoes'];delete potato.ingredientNotes;potato.tools=['Oven','Saucepan','Colander'];
    potato.check='The potatoes are simmering.';
    potato.handoff='When the potatoes have the oven fish cooking time remaining, start the cod; the oven should already be hot. Drain and mash potatoes when tender.';
    fish.instructions='Check the chilled cod fillets for stray bones, pat dry and place on a lightly oiled tray. Season. '+clean+' Bake for 12–18 minutes depending on thickness.';
    fish.check='The cod is in the oven; check it before serving.';
    fish.tools=['Oven','Baking tray','Oven gloves','Kitchen paper'];fish.handoff='As soon as the fish is in the oven, make the parsley sauce.';
    sauce.ingredientNotes={butter:'Half the measured butter',milk:'Four-fifths of the milk'};sauce.instructions='Melt half the measured butter over medium-low heat. Stir in flour for 1 minute. Gradually whisk in four-fifths of the measured milk until smooth. Simmer gently for 3–5 minutes, stirring often, until it coats a spoon. Stir in chopped parsley.';
    sauce.handoff='Once the sauce is smooth and the potatoes are tender, finish the mash and cook the peas while the fish finishes.';
    const mash=task('Finish the mash','potatoes butter milk','Drain potatoes when tender. Mash with the remaining half of the butter and remaining fifth of the milk until smooth. Cover and keep hot.','The mash is smooth and hot.','Colander|Saucepan|Potato masher',{ingredientNotes:{butter:'Remaining half of butter',milk:'Remaining fifth of milk'},ingredientStates:{potatoes:'Boiled potatoes'}});
    last.instructions='Cook the peas according to the packet and drain. When the cod timer ends, '+fishCheck.charAt(0).toLowerCase()+fishCheck.slice(1)+' Make sure the parsley sauce is hot and spoon it over the cooked cod. Serve with the hot mash and peas.';
    last.tools=['Saucepan','Colander','Oven gloves','Fork','Serving spoon','Plates'];last.ingredientStates.cod='Baked cod to check';
    set(id,[potato,fish,sauce,mash,last],40);
  }
  {
    const id='tomato-cheddar-fish',potatoes=stage(id,0),sauce=stage(id,1),fish=stage(id,2),last=stage(id,3);
    potatoes.instructions='Heat the oven to 200°C fan / 220°C conventional. Cut scrubbed potatoes into even 2–3 cm chunks, toss with half the oil and spread in one layer on a large tray. Roast for 35–40 minutes, turning halfway. Use two trays if crowded.';
    potatoes.check='The potatoes are roasting and spaced out evenly.';
    sauce.handoff='When the sauce is ready and the potatoes have about 20 minutes remaining, start the fish bake.';
    fish.instructions='Check chilled fish for stray bones and pat dry. Place fillets in a single layer in the shallow ovenproof dish suggested in Get Ready. Spoon hot tomato sauce over and sprinkle with grated cheddar. '+clean+' Bake for 15–20 minutes. '+fishCheck;
    fish.tools=['Oven','Ovenproof dish','Oven gloves','Kitchen paper','Fork'];fish.check='The fish is cooked through and sauce piping hot; cheese has melted.';
    last.instructions='Check potatoes are golden and soft inside; if needed roast a little longer. Make sure the cooked fish and sauce are hot and divide between plates with the potatoes. '+keepHot;
    family(id).time=50;getReady(id,'potatoes','Scrub and dry, then cut into even 2–3 cm chunks.');
  }
  // Cheese bakes: dish headroom and potatoes timed alongside the last bake.
  {
    const id='cauliflower-broccoli-cheese',veg=stage(id,1),sauce=stage(id,2),bake=stage(id,3);
    veg.instructions='Heat the oven to 200°C fan / 220°C conventional. Bring water to a boil in a large pan. Add cauliflower florets and boil for 5 minutes. Add broccoli florets and boil for another 3 minutes. Drain very thoroughly.';
    veg.tools=['Oven','Saucepan','Colander'];veg.handoff='Once the vegetables are drained, make the cheese sauce.';
    sauce.handoff='Once the sauce is smooth, start roasting the potatoes; the cheese bake will go into the oven shortly afterwards.';
    const roast=stage(id,0);roast.instructions='Toss the prepared 2–3 cm potato chunks with oil, salt and pepper. Spread in one layer on a large tray. Roast for 35–40 minutes, turning halfway; use two trays if crowded.';roast.check='The potatoes are roasting in one layer.';roast.handoff='Once the potatoes are roasting, assemble the cheese bake. Put it in the oven when the potatoes have about 20 minutes remaining; keep the sauce and vegetables hot until then.';
    bake.instructions='Tip drained florets into the ovenproof dish suggested in Get Ready. Pour over the hot cheese sauce and top with the remaining grated cheese. Bake for 20–25 minutes until golden and the centre is piping hot. Check the potatoes are golden and fully tender, then serve together. '+keepHot;
    // Start the potatoes before the vegetables so roast and bake finish together with independent timers.
    roast.instructions='Heat the oven to 200°C fan / 220°C conventional. '+roast.instructions;
    roast.handoff='Once the potatoes go in, cook the cauliflower and broccoli and make the sauce.';
    veg.instructions=veg.instructions.replace('Heat the oven to 200°C fan / 220°C conventional. ','');
    veg.tools=veg.tools.filter(x=>x!=='Oven');
    sauce.handoff='As soon as sauce is ready, assemble and bake. Aim for the cheese bake to finish with the potatoes; keep checking both timers.';
    set(id,[roast,veg,sauce,bake],55);
    getReady(id,'potatoes','Scrub and dry, then cut into even 2–3 cm chunks.');
  }
  {
    const id='garlic-mushroom-pasta',mush=stage(id,1),pasta=stage(id,0),finish=stage(id,2);
    mush.instructions='Heat oil and butter in a wide frying pan over medium-high heat. Fry mushrooms in a single layer for 6–8 minutes, stirring occasionally; use batches if crowded. Lower heat, add diced onion and fry for 5 minutes, stirring frequently. Stir in garlic, thyme and seasoning for 30 seconds.';
    mush.handoff='When the mushrooms are almost cooked and the onion is softening, cook the pasta; lower the heat once vegetables are ready so they do not burn.';
    pasta.instructions='Bring water to a boil and cook pasta for its packet cooking time. Reserve a mug of cooking water and drain.';
    delete pasta.handoff;
    finish.instructions='Pour stock into the mushroom pan and simmer for 3 minutes. Lower the heat, stir in cream cheese until smooth and toss through drained pasta. Add a little reserved pasta water if needed. Sprinkle with grated vegetarian hard cheese and serve piping hot.';
    set(id,[mush,pasta,finish],35);
  }
  {
    const id='cheese-potato-onion-pie';
    edit(id,0,{instructions:'Cover the peeled, even potato chunks with cold water. Bring to the boil and simmer for 15–20 minutes until fork-tender. Drain when the timer sounds.',check:'The potatoes are boiling; check they are tender before mashing.',handoff:'Once the potatoes are simmering, fry the onions and preheat the oven.'});
    edit(id,1,{instructions:'Heat the oven to 190°C fan / 210°C conventional. Melt butter in a frying pan over medium-low heat. Fry the sliced onions for 8–10 minutes, stirring frequently until soft and lightly golden. Wait until the potatoes are fully tender and drained. Mash with the milk, then fold in the buttery onion, grated vegetarian cheddar, salt and pepper.',tools:['Oven','Frying pan','Heatproof spoon','Saucepan','Potato masher','Colander']});
    edit(id,2,{instructions:'Spoon the filling into the pie dish suggested in Get Ready. Let steam escape for 5 minutes. Unroll the chilled pastry, cover the dish, trim edges, press to seal and cut two small steam vents. Brush a thin layer of the measured beaten egg over the top; discard leftover raw egg wash. Bake for 25–30 minutes until risen and golden and the filling is piping hot in the centre.',check:'The assembled pie is baking; check the centre before serving.'});
    edit(id,3,{instructions:'When the pie has its final packet pea cooking time remaining, cook peas according to their packet and drain. Check the pastry is golden and the pie is piping hot in the middle. Rest briefly, divide and serve with hot peas.',tools:['Saucepan','Colander','Oven gloves','Knife','Serving spoon','Plates']});
    family(id).time=70;
    getReady(id,'puff-pastry','Keep chilled until topping the pie. Use enough to cover the dish suggested in Get Ready; roll gently a little thinner if necessary.');
  }
  {
    const id='roast-veg-mozzarella-pasta';
    getReady(id,'red-onion','Peel and cut into wedges.');
    edit(id,0,{instructions:'Heat the oven to 200°C fan / 220°C conventional. Spread prepared 2 cm vegetables and onion wedges on a tray in one layer, tossing with oil, salt and pepper. Roast for 20–25 minutes, turning halfway. Use two trays if crowded.',check:'The vegetables are roasting; check they are tender before adding to pasta.'});
    edit(id,1,{instructions:'Put passata, crushed garlic and oregano in a saucepan. Bring to a gentle bubble. Simmer for 8–10 minutes, stirring regularly.',handoff:'As soon as the sauce simmers, start the pasta in a separate pan.'});
    edit(id,2,{instructions:'Bring water to the boil and cook pasta for the packet cooking time minus two minutes. Drain. When the vegetable timer sounds, check the vegetables are tender and lightly browned; roast longer if needed.'});
    edit(id,3,{instructions:'Mix the hot roasted vegetables, tomato sauce and drained pasta in the ovenproof dish suggested in Get Ready. Tear mozzarella over the top. Bake for 20–25 minutes until golden and piping hot in the centre. Serve hot.'});
    family(id).time=60;
  }
  {
    const id='chickpea-potato-curry';
    edit(id,1,{instructions:'Add the prepared 2–3 cm potato chunks and drained, rinsed chickpeas to the curry sauce. Cover and simmer for 20–25 minutes, stirring gently and regularly. Add a splash of water if the sauce dries.',check:'The potatoes and chickpeas are simmering; check tenderness and heat before serving.'});
    edit(id,2,{instructions:'Cook the rice according to its packet water quantity and cooking time and drain if needed. Check the curry is steaming hot throughout, chickpeas hot, and potatoes soft all the way through; simmer longer if needed. Serve promptly with hot rice.'});
    family(id).time=50;
  }
  // All burgers: one coherent set of wedge, patty and side timings. Split oil
  // and seasoning at prep, use tray/pan batches, and check each patty/fillet.
  const burgerIds=['bacon-cheeseburgers','pork-apple-burgers','mint-lamb-burgers','turkey-cheeseburgers','bbq-onion-burgers','southern-chicken-burgers','peri-peri-chicken-burgers','crispy-cod-tartare-burgers','halloumi-burgers','mushroom-lentil-burgers','black-bean-sweetcorn-burgers','chickpea-carrot-burgers','portobello-garlic-burgers'];
  for(const id of [...burgerIds,'loaded-beef-chilli-wedges']){
    const r=family(id),w=r.beginnerTasks[0],halloumi=id==='halloumi-burgers';
    getReady(id,'potatoes','Scrub and dry the potatoes; cut into even wedges about 2 cm thick.');
    w.uses=['potatoes','vegetable-oil','salt','black-pepper'];
    w.instructions='Heat oven to 200°C fan / 220°C conventional. Toss prepared potato wedges with half the oil, '+(halloumi?'the measured salt and half the pepper':'half the salt and half the pepper')+'. Spread in a single layer on a large tray, using two trays if crowded. Roast for 35–40 minutes, turning halfway through. Check they are golden and soft inside; roast longer if needed.';
    w.ingredientNotes={'vegetable-oil':'Half the measured oil',salt:halloumi?'All the measured salt':'Half the measured salt','black-pepper':'Half the measured pepper'};
    w.check='The wedges are in the oven with space to crisp up.';
    w.handoff=id==='loaded-beef-chilli-wedges'?'Once the wedges are roasting, start the chilli.':'Once the wedges are roasting, prepare the burgers and toppings. Keep the wedge timer running.';
    delete w.whileCooking;
    r.time=Math.max(r.time,50);
    if(id==='loaded-beef-chilli-wedges'){
      stage(id,1).instructions=stage(id,1).instructions.replace('and seasoning.','and the remaining salt and pepper.');
      stage(id,1).ingredientNotes={...stage(id,1).ingredientNotes,salt:'Remaining half of salt','black-pepper':'Remaining half of pepper'};
      continue;
    }
    const seasoningStage=r.beginnerTasks.find((t,i)=>i>0&&t.uses.includes('salt')&&t.uses.includes('black-pepper'));
    if(seasoningStage){
      seasoningStage.ingredientNotes={...seasoningStage.ingredientNotes,salt:'Remaining half of salt','black-pepper':'Remaining half of pepper'};
      if(halloumi){seasoningStage.uses=seasoningStage.uses.filter(k=>k!=='salt');delete seasoningStage.ingredientNotes.salt;seasoningStage.instructions=seasoningStage.instructions.replace('Season lightly with pepper and only a little salt if needed; halloumi is already salty.','Season with the remaining pepper; halloumi is already salty.');}
      else if(id==='portobello-garlic-burgers')seasoningStage.instructions=seasoningStage.instructions.replace('garlic, salt and pepper','garlic and the remaining salt and pepper');
      else if(/southern|peri-peri|crispy-cod/.test(id))seasoningStage.instructions=seasoningStage.instructions.replace(/and seasoning/g,'and the remaining salt and pepper');
    }
  }
  // Minced patties: explicit fully-cooked checks and separate topping actions.
  for(const id of ['bacon-cheeseburgers','pork-apple-burgers','mint-lamb-burgers','turkey-cheeseburgers','bbq-onion-burgers']){
    const r=family(id),shape=stage(id,1),fry=stage(id,2),finish=stage(id,3);
    shape.instructions=shape.instructions.replace('10 cm wide and 1.5–2 cm thick','10–11 cm wide and no more than 2 cm thick').replace('mix the mince with the remaining salt and pepper','mix the mince with the remaining salt and pepper').replace('the breadcrumbs, egg and thyme','the breadcrumbs, measured beaten egg and thyme');
    shape.handoff='Keep the shaped patties chilled. Start frying with about 15 minutes remaining on the wedge timer; if using several batches, start earlier and keep earlier cooked patties piping hot.';
    fry.instructions=fry.instructions.replace('Work in batches if necessary.','Use two pans or work in batches if necessary. Check each batch and use a clean plate for cooked patties.');
    fry.check='Every patty has passed the temperature check and is browned on both sides.';
    if(id==='bacon-cheeseburgers'||id==='bbq-onion-burgers'){
      const bacon=id==='bacon-cheeseburgers';
      const topping=bacon?task('Cook the bacon','back-bacon','In a separate clean frying pan over medium heat, fry bacon rashers for 5–8 minutes depending on thickness, turning halfway with tongs. Follow the packet if it specifies different cooking guidance and check the bacon is fully cooked. Move cooked bacon to a clean plate.','The bacon is fully cooked.','Second frying pan|Tongs|Plate',{handoff:'When the bacon is nearly ready, fry the patties in the other pan; keep cooked bacon hot.'}):
        task('Soften the barbecue onions','onion','Heat a non-stick frying pan over medium-low heat. Add the sliced onions and a splash of water, then fry for 10–15 minutes, stirring frequently. Add a little more water if the onions catch.','The onions are soft and golden.','Second frying pan|Heatproof spoon',{handoff:'As the onions start to soften, fry the patties in the other pan so both finish with the wedges.'});
      fry.uses=fry.uses.filter(k=>k!==(bacon?'back-bacon':'onion'));
      fry.instructions=fry.instructions.split(bacon?' While the patties cook, fry bacon':' While the patties cook, in a separate non-stick pan')[0]+(bacon?' When the patties are fully cooked, top each with a slice of cheddar and cover over low heat until melted.':'');
      fry.tools=fry.tools.filter(k=>k!=='Second frying pan');
      set(id,[stage(id,0),shape,topping,fry,finish],55);
      finish.ingredientStates[bacon?'back-bacon':'onion']=bacon?'Cooked bacon':'Cooked golden onions';
    }
    if(id==='mint-lamb-burgers'){shape.ingredientNotes['fresh-mint']='Half the chopped mint';finish.ingredientNotes['fresh-mint']='Remaining half of mint';}
  }
  // Fillet burgers: no knife/pan actions in a topping-only step; raw food
  // preparation occurs on a separate board, not beside salad.
  for(const id of ['southern-chicken-burgers','peri-peri-chicken-burgers','crispy-cod-tartare-burgers']){
    const fish=id==='crispy-cod-tartare-burgers',coated=id!=='peri-peri-chicken-burgers',before=stage(id,1),cook=stage(id,2),finish=stage(id,3);
    before.handoff='Once the salad and sauce are ready, move on to preparing the raw '+(fish?'fish':'chicken')+'. Put the fillets in the oven when wedges have roughly '+(fish?'20':'22')+' minutes left.';
    if(id==='southern-chicken-burgers')cook.instructions=cook.instructions.replace('mix paprika, crushed garlic and thyme and the remaining salt and pepper into the crumbs.','rub the crushed garlic onto the chicken; mix paprika, thyme and the remaining salt and pepper into the crumbs.');
    cook.instructions=cook.instructions.replace('pat dry. Use one piece per burger.','pat dry with kitchen paper. Use one piece per burger.');
    cook.tools=Array.from(new Set([...cook.tools,'Kitchen paper',...(!fish?['Baking parchment','Rolling pin']:[])]));
    cook.handoff='After the fillets are thoroughly cooked, check the wedges are tender. If the wedges require a little longer, keep the cooked fillets hot and check again.';
    finish.ingredientStates={...finish.ingredientStates,[fish?'cod':'chicken-breast']:'Cooked burger fillets'};
    if(fish)getReady(id,'cod','Choose similar-sized skinless boneless fillets of about 140–160g each. Defrost frozen fish fully in the fridge; check for stray bones before coating.');
  }
  // Halloumi and portobello toppings.
  edit('halloumi-burgers',2,{instructions:'Pat the prepared 1 cm thick halloumi slices dry. Season with the remaining pepper; halloumi is already salty. Heat remaining oil over medium-high heat. Fry in one layer for 4–6 minutes, turning halfway, until both sides are golden. Use a second pan or batches for larger quantities.',tools:['Large frying pan','Turner','Kitchen paper']});
  edit('portobello-garlic-burgers',2,{instructions:'Rub the mushrooms with the remaining oil, garlic and the remaining salt and pepper. Put cap-side down on a separate baking tray. Roast for 12–15 minutes. Top each with cheddar and roast for 3–5 minutes more until soft and steaming hot.',check:'The mushrooms are tender and hot and the cheddar has melted.'});
  // Bean patties: make a cohesive filling with fully cooked tinned pulses;
  // use a measured egg fraction and a realistic patty thickness.
  for(const id of ['mushroom-lentil-burgers','black-bean-sweetcorn-burgers','chickpea-carrot-burgers']){
    const r=family(id),fry=stage(id,2),finish=stage(id,3);
    const pulse=id.startsWith('mushroom')?'lentils':id.startsWith('black')?'black-beans':'chickpeas';
    const extras=id.startsWith('mushroom')?'mushrooms':id.startsWith('black')?'sweetcorn':'carrots ground-cumin';
    const prepTop=task('Prepare the burger toppings','lettuce greek-yoghurt lemon-juice','Wash and dry lettuce. Mix the measured yoghurt and lemon juice in a clean bowl and refrigerate until serving.','The salad and sauce are ready and chilled.','Bowl|Spoon');
    const extraPrep=id.startsWith('mushroom')?'Finely chop the mushrooms. Dry-fry in a wide non-stick frying pan over medium-high heat for 6–8 minutes, stirring frequently, until their liquid evaporates. Add finely diced onion for the final few minutes of cooking. Cool briefly.':id.startsWith('black')?'Pat drained sweetcorn dry with kitchen paper. Dry-fry finely diced onion in a non-stick pan over medium heat for 4–5 minutes with a splash of water until soft; cool briefly.':'Squeeze excess moisture from the grated carrot with clean kitchen paper. Dry-fry the carrot and finely diced onion in a non-stick pan over medium heat for 4–5 minutes, stirring frequently; cool briefly.';
    const mix=task('Make and chill the veggie patties',use(pulse,extras,'onion','garlic','smoked-paprika','breadcrumbs','eggs','salt','black-pepper'),
      extraPrep+' Pat the drained, ready-cooked '+(pulse==='lentils'?'lentils':pulse==='black-beans'?'black beans':'chickpeas')+' very dry with kitchen paper. Mash thoroughly in a bowl, leaving just a little texture. Mix in the prepared vegetables, crushed garlic, paprika'+(pulse==='chickpeas'?', cumin':'')+', three-quarters of the breadcrumbs, measured beaten egg and remaining salt and pepper. The mix should hold together when squeezed. Add some or all of the reserved crumbs if too wet. Divide into one even patty per person, about 10–11 cm across and no more than 2 cm thick. Chill on a covered plate for 10 minutes. Wash hands after handling egg.',
      'The patties hold their shape and are chilled and firm.','Non-stick frying pan|Heatproof spoon|Bowl|Fork|Kitchen paper|Plate',{ingredientNotes:{breadcrumbs:'Three-quarters of the measured crumbs, with the remaining quarter reserved to adjust texture if needed.',salt:'Remaining half of salt','black-pepper':'Remaining half of pepper'},handoff:'Start frying when the wedges have about 12 minutes left; allow extra time if cooking in batches.'});
    fry.uses=[pulse,'vegetable-oil'];
    fry.instructions='Heat the remaining oil in a non-stick frying pan over medium heat. Fry patties in a single layer for 10–12 minutes, turning gently halfway with a wide spatula; work in batches if needed. '+probe('the centre of each patty')+' If the outside browns too fast, lower the heat.';
    fry.tools=['Non-stick frying pan','Wide turner','Food thermometer'];fry.ingredientStates={[pulse]:'Chilled shaped veggie patties'};
    finish.ingredientStates={[pulse]:'Cooked veggie patties',potatoes:'Roasted wedges',lettuce:'Prepared lettuce','greek-yoghurt':'Prepared lemon yoghurt'};
    set(id,[stage(id,0),prepTop,mix,fry,finish],60);
    getReady(id,pulse,pulse==='lentils'?'Use commercially canned, ready-cooked lentils. Drain and rinse the measured tins (a standard 400g tin usually yields about 240g drained); pat very dry.':'Use commercially canned, ready-cooked beans or chickpeas. Drain, rinse and weigh the drained amount; pat very dry.');
  }

  // The user's normal pantry identities and step amounts are retained.
  // Every reused cooked component is clearly labelled; only truly divided
  // ingredients have a second scaled measure, rather than a repeated total.
  const splitQuantity=(r,key,note)=>{
    const i=r.ingredients.find(i=>i[0]===key);if(!i)return null;
    const s=note.toLowerCase();
    if(/three.quarters/.test(s)&&/if too wet|adjust texture/.test(s))return i[2]; // both allocations are used or reserved within this one step
    if(/three.quarters/.test(s))return i[2]*.75;
    if(/remaining quarter/.test(s))return i[2]*.25;
    if(/four.fifths/.test(s))return i[2]*.8;
    if(/remaining fifth|one.fifth/.test(s))return i[2]*.2;
    if(/\bhalf\b/.test(s))return i[2]*.5;
    if(/remaining (?:salt|pepper)/.test(s))return i[2]*.5;
    if(/all the measured/.test(s))return i[2];
    return null;
  };
  for(const r of catalogue.filter(r=>r.id.startsWith('family-'))){
    if(r.ingredients.some(i=>i[0]==='diced-lamb'))r.prep['diced-lamb']='Buy boneless diced lamb shoulder, around 3 cm pieces. Keep chilled until cooking; use separate raw-meat utensils.';
    if(r.ingredients.some(i=>i[0]==='eggs'))r.prep.eggs=prep.eggs;
    if(r.ingredients.some(i=>i[0]==='bacon'))r.prep.bacon=prep.bacon;
    const seen = new Set();
    for(const [index,t] of r.beginnerTasks.entries()){
      t.sourceStage=index;
      t.uses=[...new Set(t.uses)];t.tools=[...new Set(t.tools)];
      const notes={...t.ingredientNotes},amounts={...t.ingredientAmounts},states={...t.ingredientStates};
      for(const key of t.uses){
        const n=notes[key];
        if(n){
          const qty=splitQuantity(r,key,n);
          if(qty!==null){amounts[key]=qty;delete notes[key];states[key]=(states[key]||r.ingredients.find(i=>i[0]===key)[1])+' — '+n.toLowerCase();}
          else if(/use the portion or prepared component already described/.test(n))delete notes[key];
        }
        if(seen.has(key)&&!Object.hasOwn(amounts,key)&&!notes[key])notes[key]=states[key]?'Already prepared; no extra amount.':'Use the prepared component from the earlier step; no extra amount.';
        if(Object.hasOwn(amounts,key)&&notes[key])delete notes[key];
        seen.add(key);
      }
      t.ingredientNotes=Object.fromEntries(Object.entries(notes).filter(([k])=>t.uses.includes(k)));
      t.ingredientAmounts=Object.fromEntries(Object.entries(amounts).filter(([k])=>t.uses.includes(k)));
      t.ingredientStates=Object.fromEntries(Object.entries(states).filter(([k])=>t.uses.includes(k)));
      if(!Object.keys(t.ingredientNotes).length)delete t.ingredientNotes;
      if(!Object.keys(t.ingredientAmounts).length)delete t.ingredientAmounts;
      if(!Object.keys(t.ingredientStates).length)delete t.ingredientStates;
    }
    // Prep notes show how to divide ingredients; the actual step quantities
    // are computed from these amounts at the selected portion size.
    for(const ingredient of r.ingredients){
      const k=ingredient[0],used=r.beginnerTasks.filter(t=>Object.hasOwn(t.ingredientAmounts||{},k));
      r.prep[k]=(r.prep[k]||prep[k]||'Measure the amount shown.').split(' Divide as stated')[0];
      if(used.length>1){
        r.prep[k]=(r.prep[k]||prep[k]||'Measure the amount shown.').split(' Divide as stated')[0]+' Divide the measured amount between '+used.length+' cooking steps; the exact quantity for each is shown in Cook Along.';
      }
    }
    const ids=new Set(r.ingredients.map(i=>i[0]));
    const allergenChecks=[];
    if(ids.has('mustard'))allergenChecks.push('Mustard');
    if(ids.has('mayonnaise'))allergenChecks.push('Egg; check mayonnaise for mustard');
    if(ids.has('hard-cheese'))allergenChecks.push('Milk; check hard cheese for egg-derived lysozyme');
    if(['beef-stock','chicken-stock','veg-stock'].some(k=>ids.has(k)))allergenChecks.push('Check stock for celery, gluten, milk or soya');
    if(ids.has('pork-sausages'))allergenChecks.push('Check sausage label for gluten and sulphites');
    if(ids.has('bbq-sauce')||ids.has('ketchup'))allergenChecks.push('Check bottled sauce labels for mustard, soya and gluten');
    if(ids.has('burger-buns')||ids.has('tortillas'))allergenChecks.push('Check buns or wraps for sesame, milk, egg and soya');
    if(ids.has('chorizo')||ids.has('bacon')||ids.has('back-bacon'))allergenChecks.push('Check cured-meat labels for allergens');
    if(ids.has('puff-pastry'))allergenChecks.push('Check pastry label for milk and soya');
    r.allergens=[...new Set([...r.allergens,...allergenChecks])];
    r.steps=r.beginnerTasks.map(t=>t.instructions);
    r.tags=r.tags.filter(tag=>tag!=='Quick'||r.time<=30);
  }

})();
