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
      task('Get the chips in the oven', 'potatoes vegetable-oil',
        'Heat the oven to 210°C fan / 230°C conventional. Scrub and dry the potatoes. Cut them into chips about 1 cm thick. Toss with half the oil and spread on a large baking tray in one layer. Roast for 25–30 minutes, turning after 15 minutes.',
        'The chips are spaced out so they can crisp up.', ['Oven', 'Baking tray', 'Knife', 'Board', 'Turner'],
        'Once the chips are in and the timer is running, open the beans and get the frying pan and separate board ready for the chicken.'),
      task('Season and fry the chicken', 'chicken-breast smoked-paprika vegetable-oil',
        'After turning the chips, cut the chicken into strips about 2 cm thick on a separate board. Coat with the paprika and a small pinch of salt. '+rawCleanup+' Heat the remaining oil in a frying pan over medium-high heat. Fry in one layer for 8–10 minutes, turning the strips halfway through. '+probe('the thickest strip'),
        'The chicken is browned and cooked through.', ['Knife', 'Separate board', 'Frying pan', 'Tongs', 'Food thermometer']),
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
        'Stir in the tomatoes and paprika. Bring to a simmer and cook for 10 minutes. Look for a light bubble, and stir every 3 minutes to keep it from sticking. Add the peas for the final 4 minutes, or earlier if the packet calls for longer. The mince must be cooked through and steaming hot throughout before you stir in the drained pasta.',
        'The sauce clings to the macaroni and the mince and peas are fully cooked and hot.', ['Wide frying pan', 'Wooden spoon'])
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
})();
