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
      task('Soften and brown the onions', 'onion vegetable-oil', 'Heat the oil in a frying pan over medium heat. Add the sliced onion and cook for 10–12 minutes, stirring every 3 minutes. Reduce the heat if the edges colour before the slices soften. If the pan looks dry, stir in a spoonful of water.', 'The onions are soft and golden with no burnt edges.', ['Frying pan', 'Spoon']),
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
})();
