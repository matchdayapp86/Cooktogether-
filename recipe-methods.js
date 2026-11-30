(() => {
  'use strict';

  const sausageDinnerId = 'sausage-mash-beans';
  const sausageMethods = {
    oven: {
      label: 'Oven',
      tools: ['Oven', 'Rimmed baking tray', 'Oven gloves', 'Tongs'],
      instructions: 'Space out the sausages on a rimmed tray and put it in the preheated oven at 180°C fan / 200°C conventional. Roast for about 25–30 minutes, turning the sausages halfway through. Follow the packet if it gives a different time or setting.'
    },
    air: {
      label: 'Air fryer',
      tools: ['Air fryer', 'Tongs'],
      instructions: 'Put the sausages in the air fryer basket in one layer with gaps between them. Cook at 180°C for about 10–15 minutes, turning every 5 minutes. Follow the packet if it gives a different time or setting. Cook in batches if the basket is crowded and allow extra time.'
    },
    hob: {
      label: 'Hob',
      tools: ['Non-stick frying pan', 'Tongs'],
      instructions: 'Arrange the sausages in a single layer in a non-stick frying pan over medium heat. Fry for about 15–20 minutes, turning every few minutes. Lower the heat if they brown too quickly. Follow the packet if it gives different instructions. Cook in batches if the pan is crowded.'
    }
  };
  const ingredients = [
    ['pork-sausages', 'Pork sausages', 8, 'whole', 'Meat & fish'],
    ['potatoes', 'Floury potatoes', 800, 'g', 'Fresh produce'],
    ['butter', 'Butter', 40, 'g', 'Dairy & eggs'],
    ['milk', 'Semi-skimmed milk', 60, 'ml', 'Dairy & eggs'],
    ['baked-beans', 'Baked beans in tomato sauce', 400, 'g', 'Tins & jars']
  ];
  const sausageCheck = 'Use a clean food thermometer in the middle of the thickest sausage. Check for at least 75°C held for 30 seconds. If you have no thermometer, cut through the thickest sausage with a clean knife and check that it is steaming hot throughout with no pink meat and clear juices. If it needs longer, cook it further and check again.';
  const task = (title, uses, instructions, check, tools) => ({title, uses, instructions, check, tools, skills:[]});

  function sausageDinner(method) {
    const oven = method === 'oven';
    const selected = sausageMethods[method];
    const prepare = task('Peel and chop the potatoes', ['potatoes'],
      `${oven ? 'Preheat the oven to 180°C fan / 200°C conventional, unless the sausage packet gives another setting. ' : ''}Peel the potatoes and cut them into roughly 4 cm chunks on a stable board. Put them in a saucepan and add enough cold water to cover them.`,
      'The potato chunks are roughly the same size and are covered with water.',
      ['Peeler', 'Chopping board', 'Knife', 'Saucepan', ...(oven ? ['Oven'] : [])]);
    const startSausages = task('Start cooking the sausages', ['pork-sausages'],
      `${selected.instructions} Wash your hands after handling raw sausages. Once they’re cooking, keep the sausage timer running ${oven ? 'and start the potatoes' : 'while you finish the potatoes and heat the beans'}. If the sausages are ready first, check they’re steaming hot throughout and cover them on a clean warm plate while you finish the sides.`,
      'The sausages are cooking. Keep an eye on their timer as you go through the next steps.', selected.tools);
    const boil = task('Boil the potatoes', ['potatoes'],
      'Put the saucepan on high heat until the water boils. Turn the heat down so the water bubbles gently. Cook for about 15–20 minutes from that point. Keep the pan on the hob and keep its timer running while you get on with the meal.',
      'The potatoes are bubbling gently. Check them with a fork when the timer sounds.', ['Saucepan', 'Fork']);
    const beans = task('Warm the baked beans', ['baked-beans'],
      'When the potatoes are nearly tender, empty the beans and their tomato sauce into a second saucepan. Warm over low heat for about 4–5 minutes, stirring often, until steaming hot. Follow the packet if it gives a different time. Switch off the heat and cover the pan until serving.',
      'The beans and their sauce are steaming hot.', ['Saucepan with lid', 'Spoon']);
    const mash = task('Drain and mash the potatoes', ['potatoes', 'butter', 'milk'],
      'Push a fork into the largest potato chunk. Let it cook a little longer if it still feels firm. When the fork slides in easily, turn off the heat and drain the potatoes in a colander in the sink. Tip them back into the empty pan. Add the butter and mash, then stir in the milk a little at a time until the mash is smooth.',
      'The potato is soft and the mash is smooth.', ['Colander', 'Saucepan', 'Potato masher', 'Spoon']);
    const serve = task('Check the sausages and serve', ['pork-sausages', 'potatoes', 'baked-beans'],
      `${sausageCheck} Share the mash, beans and sausages between plates and serve straight away.`,
      'The sausages are fully cooked and the sides are hot.', ['Food thermometer if available', 'Tongs', 'Serving spoon', 'Plates']);
    const tasks = [prepare, ...(oven ? [startSausages, boil] : [boil, startSausages]), beans, mash, serve];
    const references = ['https://www.bbcgoodfood.com/howto/guide/how-cook-sausages', 'https://www.bbcgoodfood.com/recipes/best-ever-creamy-mashed-potatoes'];
    const allergens = ['Milk', 'Check sausages and baked beans for allergens'];
    return {
      id: oven ? sausageDinnerId : `${sausageDinnerId}~${method}`,
      title: 'Sausages, mash and baked beans', mealType: 'Dinner', category: 'Pork', emoji: '🍽️', theme: 'earth',
      description: 'Pork sausages with buttery mash and baked beans. Choose how to cook the sausages to suit the space you have on the hob.',
      time: oven ? 45 : 35, servings: 4, cost: 0, tags: ['Dinner', 'Pork'], ingredients, allergens,
      prep: {
        'pork-sausages': 'Keep refrigerated until it’s time to cook them. Check the packet for cooking instructions and allergens.',
        potatoes: 'Peel and cut into even chunks about 4 cm across.',
        butter: 'Measure the butter for the mash.',
        milk: 'Measure the milk for the mash.',
        'baked-beans': 'Keep the beans in their tomato sauce and heat them together.'
      },
      steps: tasks.map(t => t.instructions),
      beginnerTasks: tasks.map((t, sourceStage) => ({...t, sourceStage})),
      cookingMethod: {base: sausageDinnerId, selected: method},
      flavour: 'Butter adds richness to the mash and the tomato sauce from the beans goes over the plate.',
      family: 'Leave space between the sausages and allow extra time if you’re cooking in batches.',
      safety: {recipeAllergens: allergens, cooking: sausageCheck},
      reviewStatus: 'Development recipe — not kitchen-tested by Cook Together',
      instructionVersion: 30, reference: references[0], references
    };
  }

  const recipes = {[sausageDinnerId]: {part: 'sausages', sides: 'The mash and baked beans cook on the hob.', methods: sausageMethods, build: sausageDinner}};
  function change(recipe, method) {
    const spec = recipes[recipe?.cookingMethod?.base];
    return spec && Object.hasOwn(spec.methods, method) ? spec.build(method) : null;
  }
  function resolve(id) {
    if (typeof id !== 'string') return null;
    const [base, method, ...extra] = id.split('~');
    if (extra.length || !Object.hasOwn(recipes, base) || !Object.hasOwn(recipes[base].methods, method)) return null;
    const recipe = recipes[base].build(method);
    return recipe.id === id ? recipe : null;
  }
  function controls(recipe) {
    const choice = recipe.cookingMethod;
    if (!choice) return '';
    const {part, sides, methods} = recipes[choice.base];
    return `<section class="breakfast-options"><div class="breakfast-fields"><label>How are you cooking the ${part}?<select class="select-field" data-cooking-method="true">${Object.entries(methods).map(([id, method]) => `<option value="${id}"${id === choice.selected ? ' selected' : ''}>${method.label}</option>`).join('')}</select></label></div><p>${sides}</p></section>`;
  }
  window.COOK_RECIPES.push(sausageDinner('oven'));
  window.CookMethods = {resolve, controls, change};
})();
