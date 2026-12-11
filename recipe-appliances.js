(() => {
  'use strict';

  const options = [
    ['hob', 'Hob'], ['oven', 'Oven'], ['air', 'Air fryer'], ['microwave', 'Microwave'],
    ['grill', 'Grill'], ['toaster', 'Toaster'], ['slow', 'Slow cooker'],
    ['pressure', 'Instant Pot (electric pressure cooker)'], ['kettle', 'Kettle']
  ];

  // These groups describe the published methods, including their sides.
  // Optional serving suggestions and tools like oven gloves don't add appliance requirements.
  const requirements = new Map();
  for (const id of [
    'lunch-hummus-crunch-pittas', 'breakfast-berry-overnight-oats',
    'lunch-coronation-chicken-sandwiches', 'lunch-tuna-white-bean-salad', 'lunch-beetroot-lentil-salad',
    'breakfast-apple-overnight-oats', 'breakfast-fruit-yoghurt-bowl'
  ]) requirements.set(id, []);

  for (const id of [
    'lamb-koftas', 'lamb-tagine', 'chicken-fajitas', 'pesto-chicken', 'beef-chilli', 'beef-bolognese',
    'beef-stew', 'tomato-pasta', 'mushroom-risotto', 'sausage-gnocchi', 'pork-chops', 'pork-stirfry',
    'chickpea-curry', 'lentil-bolognese', 'three-bean-chilli', 'veggie-fajitas', 'mint-lamb-meatballs',
    'lamb-aubergine-rice', 'ginger-chicken-rice', 'lemon-chicken-orzo', 'creamy-chicken-mushroom',
    'beef-sesame-rice', 'beef-pepper-skillet', 'paneer-pea-masala', 'spinach-mushroom-gnocchi',
    'paprika-cod-beans', 'ginger-pork-noodles', 'pork-apple-meatballs', 'paprika-pork-pepper-rice',
    'lemon-chickpea-orzo', 'smoky-tofu-peanut-noodles', 'breakfast-banana-porridge',
    'breakfast-lemon-pancakes', 'dinner-red-lentil-soup', 'lunch-chicken-pepper-wraps',
    'lunch-cheddar-tomato-toasties', 'lunch-lemon-chickpea-couscous', 'lunch-egg-cress-sandwiches',
    'breakfast-smoky-pepper-shakshuka', 'lunch-ginger-chicken-noodle-soup',
    'breakfast-avocado-burritos', 'breakfast-creamy-mushroom-toast', 'lunch-vegetable-minestrone',
    'lunch-leek-potato-soup', 'lunch-black-bean-quesadillas', 'lunch-falafel-pittas',
    'lunch-mozzarella-pesto-ciabatta', 'lunch-carrot-coriander-soup', 'lunch-courgette-feta-fritters',
    'chicken-tikka-masala-rice', 'chicken-satay-cucumber-rice', 'chicken-chorizo-jambalaya',
    'chicken-biryani-one-pan', 'beef-stroganoff-rice', 'lamb-keema-peas', 'prawn-pea-paella',
    'sausage-green-lentil-stew', 'tuna-pea-fishcakes', 'aubergine-caponata-bread',
    'squash-red-lentil-dhal', 'lemon-butterbeans-kale', 'tofu-vegetable-fried-rice',
    'sweet-potato-peanut-stew', 'chicken-poondu-milagu-kuzhambu', 'breakfast-spinach-cheese-omelette',
    'chicken-olive-cacciatore', 'chicken-adobo-rice', 'chicken-coconut-lime-soup',
    'chicken-harissa-chickpea-stew', 'chicken-sweetcorn-chowder', 'chicken-mushroom-risotto',
    'chicken-cashew-lettuce-cups', 'pork-peanut-noodles', 'pork-sweet-sour-pineapple',
    'pork-white-bean-braise', 'bacon-leek-creamy-spaghetti', 'pork-cabbage-rice-pan',
    'beef-paprika-goulash', 'beef-coconut-lemongrass', 'beef-japanese-style-curry',
    'beef-mushroom-barley-soup', 'steak-chimichurri-couscous', 'beef-sloppy-joe-rolls',
    'beef-broccoli-black-bean', 'beef-lemon-orzo-soup', 'beef-picadillo-rice'
  ]) requirements.set(id, ['hob']);

  for (const id of [
    'chicken-roast', 'salmon-traybake', 'greek-lamb-traybake', 'sweet-potato-enchiladas',
    'crunchy-fish-tacos', 'dinner-sausage-veg-traybake', 'bakery-plain-scones', 'bakery-banana-muffins',
    'bakery-soda-bread', 'bakery-cheddar-chive-scones', 'breakfast-granola-yoghurt-pots',
    'chicken-souvlaki-pittas', 'bakery-lemon-drizzle', 'bakery-chocolate-chip-cookies',
    'bakery-rosemary-focaccia', 'bakery-victoria-sponge', 'bakery-apple-crumble', 'pork-pulled-sliders'
  ]) requirements.set(id, ['oven']);

  for (const id of [
    'shepherds-pie', 'halloumi-couscous', 'tuna-pasta', 'beef-sweet-potato-pie', 'miso-salmon-rice',
    'roasted-cauliflower-lentils', 'bakery-golden-flapjack', 'lunch-jackets-beans-cheese',
    'breakfast-cinnamon-french-toast', 'breakfast-pepper-potato-hash',
    'breakfast-potato-spinach-frittata', 'chicken-katsu-rice', 'chicken-leek-puff-pie',
    'turkey-bbq-meatloaf', 'chicken-parmesan-spaghetti', 'beef-burgers-wedges', 'beef-lasagne',
    'lamb-lancashire-hotpot', 'beef-ale-puff-pie', 'beef-meatballs-spaghetti', 'fish-pie-cheddar-mash',
    'pork-schnitzel-potatoes', 'spinach-ricotta-cannelloni', 'lentil-cottage-pie',
    'lentil-aubergine-moussaka', 'mushroom-spinach-wellingtons', 'rice-chickpea-stuffed-peppers',
    'broccoli-cheddar-pasta-bake', 'bakery-chocolate-brownies', 'chicken-black-bean-enchiladas',
    'chicken-caesar-salad', 'jerk-chicken-rice-beans', 'pork-toad-hole', 'pork-balsamic-roast',
    'ham-potato-gratin', 'pork-stuffed-courgettes', 'beef-baked-empanadas'
  ]) requirements.set(id, ['oven', 'hob']);

  for (const id of [
    'slow-chicken-white-bean', 'slow-chicken-honey-garlic', 'slow-chicken-lemon-olive',
    'slow-beef-black-bean',
    'slow-sweet-potato-chickpea', 'slow-smoky-three-bean'
  ]) requirements.set(id, ['slow', 'hob']);
  for (const id of ['slow-beef-brisket', 'slow-pork-pear', 'slow-pork-orange-cumin', 'slow-pork-mushroom-mustard', 'slow-sausage-bean', 'slow-beef-stout-roots', 'slow-beef-wine-olive', 'slow-root-lentil']) requirements.set(id, ['slow']);

  for (const id of [
    'breakfast-eggs-toast', 'breakfast-cheesy-beans-toast', 'breakfast-tofu-scramble-toast'
  ]) requirements.set(id, ['hob', 'toaster']);

  requirements.set('breakfast-banana-peanut-toast', ['toaster']);

  const alternatives = new Map([
    ['cod-parcels', [['oven', 'kettle'], ['oven', 'hob']]],
    ['slow-chicken-apricot', [['slow', 'hob'], ['slow', 'oven']]],
    ['lunch-greek-salad-flatbread', [['hob'], ['oven'], ['microwave']]]
  ]);

  function normalise(value) {
    if (value === 'all') return value;
    if (!Array.isArray(value)) return null;
    return options.map(([id]) => id).filter(id => value.includes(id));
  }

  function needsFor(recipe) {
    if (recipe.requiredAppliances) return [recipe.requiredAppliances];
    const method = recipe.cookingMethod;
    if (method?.base === 'sausage-mash-beans') {
      const appliances = ['hob'];
      if (method.selected !== 'hob') appliances.push(method.selected);
      if (method.side === 'gravy') appliances.push('kettle');
      return [appliances];
    }
    if (recipe.breakfast) {
      // The established breakfast variants each declare their actual tools.
      const requiredTools = {Oven: 'oven', Hob: 'hob', 'Air fryer': 'air', Grill: 'grill',
        Toaster: 'toaster', Saucepan: 'hob', 'Instant Pot': 'pressure'};
      const appliances = recipe.beginnerTasks.flatMap(task => task.tools)
        .map(tool => requiredTools[tool]).filter(Boolean);
      return [[...new Set(appliances)]];
    }
    const base = recipe.chickenCut?.base || recipe.id;
    if (alternatives.has(base)) return alternatives.get(base);
    if (requirements.has(base)) return [requirements.get(base)];
    return [];
  }

  function supports(recipe, appliances) {
    return needsFor(recipe).some(method => method.every(id => appliances.includes(id)));
  }

  function match(recipe, appliances) {
    if (!Array.isArray(appliances)) return recipe;
    const method = recipe.cookingMethod;
    if (method?.base === 'sausage-mash-beans') {
      // Prefer the quicker air-fryer route for a new meal when the hob is free for the sides.
      const preferred = recipe.id === method.base ? 'air' : method.selected;
      for (const choice of new Set([preferred, method.selected, 'hob', 'oven', 'air'])) {
        const candidate = choice === method.selected ? recipe : window.CookMethods.change(recipe, choice);
        if (candidate && supports(candidate, appliances)) return candidate;
      }
      return null;
    }
    // Suggest the most useful combination only for a new full English.
    // Never overwrite an explicitly selected method on a saved variant.
    if (recipe.id === 'breakfast-full-english' && appliances.includes('air') && appliances.includes('hob')) {
      const method = appliances.includes('oven') ? 'oven-air' : 'air';
      const candidate = window.CookBreakfast.changed(recipe, 'method', method);
      if (candidate && supports(candidate, appliances)) return candidate;
    }
    if (supports(recipe, appliances)) return recipe;
    const cookbook = window.CookMethods;
    for (const choice of cookbook?.jacketChoices(recipe) || []) {
      if (choice === cookbook.selectedMethod(recipe)) continue;
      const candidate = cookbook.change(recipe, choice);
      if (candidate && supports(candidate, appliances)) return candidate;
    }
    if (!recipe.breakfast) return null;
    const methods = recipe.breakfast.base === 'breakfast-steel-cut-oats'
      ? ['pressure'] : ['oven-air', 'hob', 'bacon-oven', 'air', 'oven'];
    for (const choice of methods) {
      const candidate = window.CookBreakfast.changed(recipe, 'method', choice);
      if (candidate && supports(candidate, appliances)) return candidate;
    }
    return null;
  }

  window.CookAppliances = {options, normalise, match, needsFor, supports};
})();
