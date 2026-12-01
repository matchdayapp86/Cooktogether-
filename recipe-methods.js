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

  function change(recipe, method, side = recipe?.cookingMethod?.side) {
    if (recipe?.cookingMethod?.base !== sausageDinnerId || !Object.hasOwn(sausageMethods, method) || !Object.hasOwn(sides, side)) return null;
    return sausageDinner(method, side);
  }
  function resolve(id) {
    if (typeof id !== 'string') return null;
    const [base, method, side = 'beans', ...extra] = id.split('~');
    if (extra.length || base !== sausageDinnerId || !Object.hasOwn(sausageMethods, method) || !Object.hasOwn(sides, side)) return null;
    const recipe = sausageDinner(method, side);
    return recipe.id === id ? recipe : null;
  }
  function controls(recipe) {
    const choice = recipe.cookingMethod;
    if (choice?.base !== sausageDinnerId) return '';
    const methodOptions = Object.entries(sausageMethods).map(([id, method]) => `<option value="${id}"${id === choice.selected ? ' selected' : ''}>${method.label} (about ${method.time} min)</option>`).join('');
    const sideOptions = Object.entries(sides).map(([id, side]) => `<option value="${id}"${id === choice.side ? ' selected' : ''}>${side.label}</option>`).join('');
    const sidesNote = choice.side === 'gravy' ? 'Make the mash on the hob while the sausages cook. The gravy only needs a kettle and a jug.' : 'The mash and baked beans cook on the hob.';
    return `<section class="breakfast-options"><div class="breakfast-fields"><label>How are you cooking the sausages?<select class="select-field" data-cooking-method="true">${methodOptions}</select></label><label>Serve the mash with<select class="select-field" data-recipe-side="true">${sideOptions}</select></label></div><p>${sidesNote}</p></section>`;
  }
  window.COOK_RECIPES.push(sausageDinner('oven'));
  window.CookMethods = {resolve, controls, change};
})();
