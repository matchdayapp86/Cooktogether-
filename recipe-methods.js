(() => {
  'use strict';

  const sausageDinnerId = 'sausage-mash-beans';
  const sausageMethods = {
    oven: {
      label: 'Oven',
      time: 45,
      tools: ['Oven', 'Rimmed baking tray', 'Oven gloves', 'Tongs'],
      instructions: 'Space out the sausages on a rimmed tray and put it in the preheated oven at 180°C fan / 200°C conventional. Roast for about 25–30 minutes, turning the sausages halfway through. Follow the packet if it gives a different time or setting.'
    },
    air: {
      label: 'Air fryer',
      time: 30,
      tools: ['Air fryer', 'Tongs'],
      instructions: 'Put the sausages in the air fryer basket in one layer with gaps between them. Cook at 180°C for about 10–15 minutes, turning every 5 minutes. Follow the packet if it gives a different time or setting. Cook in batches if the basket is crowded and allow extra time.'
    },
    hob: {
      label: 'Hob',
      time: 35,
      tools: ['Non-stick frying pan', 'Tongs'],
      instructions: 'Arrange the sausages in a single layer in a non-stick frying pan over medium heat. Fry for about 15–20 minutes, turning every few minutes. Lower the heat if they brown too quickly. Follow the packet if it gives different instructions. Cook in batches if the pan is crowded.'
    }
  };
  const baseIngredients = [
    ['pork-sausages', 'Pork sausages', 8, 'whole', 'Meat & fish'],
    ['potatoes', 'Floury potatoes', 800, 'g', 'Fresh produce'],
    ['butter', 'Butter', 40, 'g', 'Dairy & eggs'],
    ['milk', 'Semi-skimmed milk', 60, 'ml', 'Dairy & eggs']
  ];
  const sides = {
    beans: {
      label: 'Baked beans',
      name: 'baked beans',
      ingredient: ['baked-beans', 'Baked beans in tomato sauce', 400, 'g', 'Tins & jars'],
      prep: 'Keep the beans in their tomato sauce and heat them together.'
    },
    gravy: {
      label: 'Onion gravy',
      name: 'onion gravy',
      ingredient: ['gravy-granules', 'Onion gravy granules', 20, 'g', 'Cupboard'],
      prep: 'Measure the gravy granules and get a heatproof measuring jug ready.'
    }
  };
  const sausageCheck = 'Use a clean food thermometer in the middle of the thickest sausage. Check for at least 75°C held for 30 seconds. If you have no thermometer, cut through the thickest sausage with a clean knife and check that it is steaming hot throughout with no pink meat and clear juices. If it needs longer, cook it further and check again.';
  const task = (title, uses, instructions, check, tools) => ({title, uses, instructions, check, tools, skills:[]});

  function sausageDinner(method, side = 'beans') {
    const oven = method === 'oven';
    const gravy = side === 'gravy';
    const selected = sausageMethods[method];
    const topping = sides[side];
    const toppingId = topping.ingredient[0];
    const prepare = task('Peel and chop the potatoes', ['potatoes'],
      `${oven ? 'Preheat the oven to 180°C fan / 200°C conventional, unless the sausage packet gives another setting. ' : ''}Peel the potatoes and cut them into roughly 2 cm chunks on a stable board. Put them in a saucepan and add just enough cold water to cover them.`,
      'The potato chunks are roughly the same size and are covered with water.',
      ['Peeler', 'Chopping board', 'Knife', 'Saucepan', ...(oven ? ['Oven'] : [])]);
    const startSausages = task('Start cooking the sausages', ['pork-sausages'],
      `${selected.instructions} Wash your hands after handling raw sausages. Once they’re cooking, keep the sausage timer running ${oven ? 'and start the potatoes' : 'while you finish the potatoes and prepare the ' + topping.name}. If the sausages are ready first, check they’re steaming hot throughout and cover them on a clean warm plate while you finish the sides.`,
      'The sausages are cooking. Keep an eye on their timer as you go through the next steps.', selected.tools);
    const boil = task('Boil the potatoes', ['potatoes'],
      'Put the lid on the saucepan and heat it on high until the water boils. Take the lid off and turn the heat down so the water bubbles gently. Cook for about 12–15 minutes from that point. Keep the pan on the hob and keep its timer running while you get on with the meal.',
      'The potatoes are bubbling gently. Check them with a fork when the timer sounds.', ['Saucepan with lid', 'Fork']);
    if (oven) {
      startSausages.whileCooking = 'Once the sausages are in the oven and the timer is running, you can tap Next task to put the potatoes on. Turn and check the sausages as directed.';
    } else {
      boil.whileCooking = 'Once the potatoes are bubbling gently and the timer is running, you can tap Next task to start the sausages. Check the potatoes with a fork when reminded.';
      if (method === 'air') {
        startSausages.whileCooking = `Once the air fryer is running, you can tap Next task to see what to get ready for the ${topping.name}. Start that side when the potatoes are nearly tender.`;
      }
    }
    const makeSide = gravy
      ? task('Make the onion gravy', [toppingId],
        'When the potatoes are nearly tender, put the measured gravy granules in a heatproof jug on the worktop. Carefully pour in 280ml of freshly boiled water and stir until smooth. If your packet gives a different amount of water, follow the packet.',
        'The gravy is smooth and hot.', ['Kettle', 'Heatproof measuring jug', 'Spoon'])
      : task('Warm the baked beans', [toppingId],
      'When the potatoes are nearly tender, empty the beans and their tomato sauce into a second saucepan. Warm over low heat for about 4–5 minutes, stirring often, until steaming hot. Follow the packet if it gives a different time. Switch off the heat and cover the pan until serving.',
      'The beans and their sauce are steaming hot.', ['Saucepan with lid', 'Spoon']);
    const mash = task('Drain and mash the potatoes', ['potatoes', 'butter', 'milk'],
      'Push a fork into the largest potato chunk. Let it cook a little longer if it still feels firm. When the fork slides in easily, turn off the heat and drain the potatoes in a colander in the sink. Tip them back into the empty pan. Add the butter and mash, then stir in the milk a little at a time until the mash is smooth.',
      'The potato is soft and the mash is smooth.', ['Colander', 'Saucepan', 'Potato masher', 'Spoon']);
    const serve = task('Check the sausages and serve', ['pork-sausages', 'potatoes', toppingId],
      `${sausageCheck} Share the mash and sausages between plates, spoon over the ${topping.name} and serve straight away.`,
      'The sausages are fully cooked and the sides are hot.', ['Food thermometer if available', 'Tongs', 'Serving spoon', 'Plates']);
    const tasks = [prepare, ...(oven ? [startSausages, boil] : [boil, startSausages]), makeSide, mash, serve];
    const references = ['https://www.bbcgoodfood.com/howto/guide/how-cook-sausages', 'https://www.tesco.com/recipes/en-GB/recipe/sausage-and-mash'];
    if (gravy) references.push('https://www.bisto.co.uk/products/bisto-onion-gravy-granules-190g/');
    const allergens = ['Milk', 'Check the sausage packet for allergens', gravy ? 'Wheat and soya (check gravy granules)' : 'Check the baked beans tin for allergens'];
    const methodId = oven && !gravy ? sausageDinnerId : `${sausageDinnerId}~${method}`;
    return {
      id: gravy ? `${methodId}~gravy` : methodId,
      title: `Sausages, mash and ${gravy ? 'gravy' : topping.name}`, mealType: 'Dinner', category: 'Pork', emoji: '🍽️', theme: 'earth',
      description: 'Pork sausages and buttery mash. Pick baked beans or quick onion gravy, then choose how to cook the sausages.',
      time: selected.time, servings: 4, cost: 0, tags: ['Dinner', 'Pork'],
      ingredients: [...baseIngredients, topping.ingredient], allergens,
      ...(gravy ? {} : {prepSaucepans:'2 saucepans with lids (one for the potatoes and one for the beans)'}),
      prep: {
        'pork-sausages': 'Keep refrigerated until it’s time to cook them. Check the packet for cooking instructions and allergens.',
        potatoes: 'Peel and cut into even chunks about 2 cm across.',
        butter: 'Measure the butter for the mash.',
        milk: 'Measure the milk for the mash.',
        [toppingId]: topping.prep
      },
      steps: tasks.map(t => t.instructions),
      beginnerTasks: tasks.map((t, sourceStage) => ({...t, sourceStage})),
      cookingMethod: {base: sausageDinnerId, selected: method, side},
      flavour: gravy ? 'Spoon savoury onion gravy over the buttery mash and sausages.' : 'The tomato sauce from the beans goes well with buttery mash.',
      family: 'The time is for one batch of sausages. Leave space between them and allow extra time if you’re cooking in batches.',
      safety: {recipeAllergens: allergens, cooking: sausageCheck},
      reviewStatus: 'Development recipe — not kitchen-tested by Cook Together',
      instructionVersion: 30, reference: references[0], references
    };
  }

  const jacketMethods = {
    microwave: 'Microwave',
    'slow-oven': 'Slow oven',
    oven: 'Standard oven'
  };
  // Each entry describes the potato stage and any appliances needed for the filling.
  const jacketRecipes = {
    'tuna-sweetcorn-microwave-jackets': {start: 'microwave', potato: 'potatoes', filling: []},
    'chilli-cheddar-jacket-potatoes': {start: 'microwave', filling: ['hob'], finish: 'chilli'},
    'cottage-cheese-chive-jackets': {start: 'microwave', filling: []},
    'lunch-jackets-beans-cheese': {start: 'oven', beforeFilling: 5, oil: 'olive-oil', filling: ['hob'], finish: 'beans'},
    'cheeseburger-jacket-potatoes': {start: 'oven', oil: 'olive-oil', shareOil: true, filling: ['hob'], finish: 'cheeseburger'},
    'chicken-spinach-cheddar-potato-halves': {start: 'oven', oil: 'rapeseed-oil', shareOil: true, filling: ['hob'], halves: true},
    'beef-cabbage-potato-halves': {start: 'oven', oil: 'rapeseed-oil', shareOil: true, filling: ['hob'], halves: true},
    'pork-mushroom-potato-halves': {start: 'oven', oil: 'rapeseed-oil', shareOil: true, filling: ['hob'], halves: true},
    'lamb-mint-pea-potato-halves': {start: 'oven', oil: 'rapeseed-oil', shareOil: true, filling: ['hob'], halves: true}
  };
  const slowJacketReference = 'https://www.deliaonline.com/recipes/type-of-dish/vegetarian-recipes/jacket-potatoes';

  function jacketSpec(recipe) {
    const id = recipe?.cookingMethod?.base || recipe?.id;
    return Object.hasOwn(jacketRecipes, id) ? jacketRecipes[id] : null;
  }

  function selectedMethod(recipe) {
    return recipe?.cookingMethod?.selected || jacketSpec(recipe)?.start;
  }

  function jacketTime(base, method, spec) {
    if (method === spec.start) return base.time;
    if (method === 'slow-oven') return 130;
    return Math.max(25, 10 * base.servings + (spec.halves || spec.finish === 'cheeseburger' ? 10 : 5));
  }

  function jacketPotatoes(base, method, spec) {
    if (method === spec.start) return base;
    const slow = method === 'slow-oven';
    const potato = spec.potato || 'baking-potatoes';
    const oil = base.ingredients.find(([key]) => key === spec.oil);
    const extraOil = slow && !oil ? ['olive-oil', 'Olive oil', base.servings / 2, 'tsp', 'Cupboard'] : null;
    const potatoOil = slow ? oil || extraOil : null;
    const wash = 'Scrub and dry the potatoes. Prick the skins all over with a fork.';
    const bake = slow
      ? task('Slow-bake the jacket potatoes', [potato, ...(potatoOil ? [potatoOil[0]] : [])],
        'Heat the oven to 170°C fan / 190°C conventional. '+wash+
        (potatoOil ? (spec.shareOil ? ' Rub half the measured oil over the skins.' : ' Rub the measured oil lightly over the skins.') : '')+
        ' Space the whole potatoes apart on a baking tray and bake uncovered for 105–120 minutes. Check the biggest one with a small knife at 105 minutes. It should slide easily to the centre, with crisp skin outside. If the centre is firm, leave the potatoes in and check again in 10 minutes.',
        'The skins are crisp and the centres are soft all the way through.', ['Oven', 'Baking tray', 'Fork', 'Knife', 'Oven gloves'])
      : task('Microwave the jacket potatoes', [potato],
        wash+' Put a potato on a microwave-safe plate. Microwave for 5 minutes at 800 W. Turn the potato with tongs and microwave for 3 more minutes at the same power. Check the middle with a small knife. Continue in short bursts if the middle is firm. Let it stand for 2 minutes and repeat in batches of one for the other potatoes. Use oven gloves to lift the hot plate.',
        'A knife slides into the centre easily.', ['Microwave', 'Microwave-safe plate', 'Fork', 'Knife', 'Tongs', 'Oven gloves']);
    if (slow) bake.whileCooking = 'Keep the oven timer running. Start the filling close to serving and keep chilled ingredients in the fridge until needed.';
    else bake.whileCooking = 'If you are cooking several portions, prepare the filling during the last batches. Keep cooked potatoes on a warm plate while the later batches cook.';

    let filling = base.beginnerTasks.slice(spec.beforeFilling || 1);
    if (spec.finish === 'chilli' && slow) {
      filling = [task('Heat the chilli and fill the potatoes', filling[0].uses,
        'When the potatoes are nearly ready, tip the chilli into a small saucepan. Heat according to the tin, stirring often, until steaming hot throughout. Use oven gloves to take out the potatoes. Cut a cross in each top, open gently with a fork and spoon in the chilli. Scatter over the grated cheddar and spring onion.',
        'The chilli is steaming hot and the cheddar is starting to melt.', ['Saucepan', 'Spoon', 'Oven gloves', 'Knife', 'Fork'])];
    } else if (spec.finish === 'cheeseburger' && !slow) {
      filling = [
        {...filling[0], instructions: filling[0].instructions.replace('When the potatoes have about 20 minutes left, heat the remaining oil', 'While the potatoes are cooking, heat the measured oil')},
        task('Fill the potatoes and serve', [...filling[1].uses, 'beef-mince'],
          'Use oven gloves to move the potatoes to plates. Cut a cross in each top and gently open with a fork. Spoon in the steaming-hot beef, scatter over the cheddar and cover with an upturned plate briefly to help it melt. Serve with the shredded lettuce and diced cucumber.',
          'The potatoes and filling are hot and the cheese is starting to melt.', ['Oven gloves', 'Knife', 'Fork', 'Plates'])
      ];
    } else if (spec.halves) {
      filling = [
        {...filling[0], instructions: slow
          ? 'When the potatoes have about 15 minutes left, start the filling. '+filling[0].instructions
          : filling[0].instructions.replace('half the measured oil', 'the measured oil')},
        task('Fill the potato halves', filling[1].uses,
          'Set the hot potatoes on a stable board using oven gloves. Cut each one in half lengthways, taking care as steam escapes. Gently press a hollow into each half with a fork and spoon over the hot filling.',
          'The potato centres are tender and the filling is steaming hot.', ['Oven gloves', 'Knife', 'Board', 'Fork', 'Spoon'])
      ];
    } else if (spec.finish === 'beans' && !slow) {
      filling = [{...filling[0], instructions: 'While the potatoes cook, grate the cheddar and keep it chilled until needed.'}, ...filling.slice(1)];
    }

    const beginnerTasks = [bake, ...filling].map((stage, sourceStage) => ({...stage, sourceStage}));
    const prep = {...base.prep, [potato]: 'Choose similarly sized baking potatoes, scrub and dry them, then prick the skins all over with a fork.'};
    let ingredients = extraOil ? [...base.ingredients, extraOil] : base.ingredients;
    if (potatoOil) prep[potatoOil[0]] = 'Measure the oil for rubbing a light coat over the potato skins.';
    if (slow && spec.shareOil && potatoOil) {
      bake.ingredientShares = {[potatoOil[0]]:[1,2]};
      filling[0] = {...filling[0],ingredientShares:{...filling[0].ingredientShares,[potatoOil[0]]:[1,2]}};
    }
    if (oil && !slow && !spec.shareOil) {
      ingredients = ingredients.filter(([key]) => key !== oil[0]);
      delete prep[oil[0]];
    }
    if (oil && spec.shareOil) prep[oil[0]] = slow
      ? 'Measure the oil. Use half for the potato skins and half for the filling.'
      : 'Measure the oil for the filling.';
    return {
      ...base,
      id: base.id+'~'+method,
      description: slow
        ? base.description.replace('Fluffy microwave jacket potatoes', 'Slow-baked jacket potatoes').replace('Microwaved jacket potatoes', 'Slow-baked jacket potatoes')
        : base.description.replace(/Crisp-skinned jacket potatoes/, 'Fluffy jacket potatoes').replace(/Crisp-edged potato halves|Golden potato halves|Crisp potato halves|Golden jacket potato halves/, 'Fluffy potato halves'),
      time: jacketTime(base, method, spec),
      tags: base.tags.filter(tag => tag !== 'Quick'),
      ingredients, prep,
      ...(slow ? {firstPrep: [potato, potatoOil[0]]} : {}),
      requiredAppliances: [slow ? 'oven' : 'microwave', ...spec.filling],
      cookingMethod: {base: base.id, selected: method},
      steps: beginnerTasks.map(stage => stage.instructions),
      beginnerTasks,
      ...(slow ? {reference: slowJacketReference} : {}),
      ...(!slow && spec.finish === 'beans' ? {flavour: 'Mature cheddar melts over the hot beans and fluffy potato.'} : {}),
      reviewStatus: 'Kitchen test pending'
    };
  }

  function jacketChoices(recipe) {
    const spec = jacketSpec(recipe);
    return spec ? [...new Set([spec.start, 'microwave', 'slow-oven'])] : [];
  }

  function jacketChange(id, method) {
    if (!Object.hasOwn(jacketRecipes, id) || !Object.hasOwn(jacketMethods, method)) return null;
    const spec = jacketRecipes[id];
    if (method === 'oven' && spec.start !== 'oven') return null;
    const base = window.COOK_RECIPES.find(recipe => recipe.id === id);
    return base ? jacketPotatoes(base, method, spec) : null;
  }

  function jacketControls(recipe, spec) {
    const base = window.COOK_RECIPES.find(r => r.id === (recipe.cookingMethod?.base || recipe.id));
    const options = jacketChoices(recipe).map(method => {
      const time = method === 'slow-oven' ? 'about 2 hr' : 'about '+jacketTime(base, method, spec)+' min';
      return `<option value="${method}"${method === selectedMethod(recipe) ? ' selected' : ''}>${jacketMethods[method]} (${time})</option>`;
    }).join('');
    return `<section class="breakfast-options"><div class="breakfast-fields"><label>How are you cooking the potatoes?<select class="select-field" data-cooking-method="true">${options}</select></label></div><p>Choose slow oven for crisp skins. Microwave timings depend on potato size and how many batches you cook.</p></section>`;
  }

  function change(recipe, method, side = recipe?.cookingMethod?.side) {
    if (jacketSpec(recipe)) return jacketChange(recipe.cookingMethod?.base || recipe.id, method);
    if (recipe?.cookingMethod?.base !== sausageDinnerId || !Object.hasOwn(sausageMethods, method) || !Object.hasOwn(sides, side)) return null;
    return sausageDinner(method, side);
  }
  function resolve(id) {
    if (typeof id !== 'string') return null;
    const [base, method, side = 'beans', ...extra] = id.split('~');
    if (!extra.length && side === 'beans' && id === base+'~'+method && Object.hasOwn(jacketRecipes, base)) {
      const recipe = jacketChange(base, method);
      return recipe?.id === id ? recipe : null;
    }
    if (extra.length || base !== sausageDinnerId || !Object.hasOwn(sausageMethods, method) || !Object.hasOwn(sides, side)) return null;
    const recipe = sausageDinner(method, side);
    return recipe.id === id ? recipe : null;
  }
  function controls(recipe) {
    const spec = jacketSpec(recipe);
    if (spec) return jacketControls(recipe, spec);
    const choice = recipe.cookingMethod;
    if (choice?.base !== sausageDinnerId) return '';
    const methodOptions = Object.entries(sausageMethods).map(([id, method]) => `<option value="${id}"${id === choice.selected ? ' selected' : ''}>${method.label} (about ${method.time} min)</option>`).join('');
    const sideOptions = Object.entries(sides).map(([id, side]) => `<option value="${id}"${id === choice.side ? ' selected' : ''}>${side.label}</option>`).join('');
    const sidesNote = choice.side === 'gravy' ? 'Make the mash on the hob while the sausages cook. The gravy only needs a kettle and a jug.' : 'The mash and baked beans cook on the hob.';
    return `<section class="breakfast-options"><div class="breakfast-fields"><label>How are you cooking the sausages?<select class="select-field" data-cooking-method="true">${methodOptions}</select></label><label>Serve the mash with<select class="select-field" data-recipe-side="true">${sideOptions}</select></label></div><p>${sidesNote}</p></section>`;
  }
  window.COOK_RECIPES.push(sausageDinner('oven'));
  window.CookMethods = {resolve, controls, change, selectedMethod, jacketChoices};
})();
