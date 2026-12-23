(() => {
  'use strict';

  const meats = {
    'sunday-roast-chicken': ['Chicken', '🍗', 'whole-roast-chicken', 'Whole chicken (about 1.5kg each)', 1, 'whole', 110],
    'sunday-roast-beef': ['Beef', '🥩', 'beef-roasting-joint', 'Beef topside roasting joint', 720, 'g', 100]
  };

  // Keep the order stable. The bits in a saved recipe ID represent these choices.
  const sides = [
    ['roastPotatoes', 'Crispy roast potatoes'],
    ['mash', 'Buttery mash'],
    ['carrots', 'Roast carrots'],
    ['parsnips', 'Roast parsnips'],
    ['peas', 'Garden peas'],
    ['broccoli', 'Broccoli'],
    ['yorkshires', 'Yorkshire puddings'],
    ['stuffing', 'Sage and onion stuffing'],
    ['pigs', 'Pigs in blankets'],
    ['cheese', 'Cauliflower cheese'],
    ['gravy', 'Onion gravy']
  ];
  const limit = 2 ** sides.length;
  const defaults = {
    'sunday-roast-chicken': ['roastPotatoes', 'carrots', 'peas', 'yorkshires', 'stuffing', 'gravy'],
    'sunday-roast-beef': ['roastPotatoes', 'carrots', 'parsnips', 'peas', 'yorkshires', 'gravy']
  };
  const defaultMask = Object.fromEntries(Object.entries(defaults).map(([id, keys]) => [
    id, sides.reduce((mask, [key], index) => keys.includes(key) ? mask | (1 << index) : mask, 0)
  ]));

  function build(base, mask, methods = {}) {
    const [category, emoji, meatId, meatName, meatAmount, meatUnit, time] = meats[base];
    const chicken = category === 'Chicken';
    const selected = new Set(sides.filter((_, index) => mask & (1 << index)).map(([key]) => key));
    const picked = key => selected.has(key);
    const airPotatoes = picked('roastPotatoes') && !!methods.airPotatoes;
    const microwaveGreens = (picked('peas') || picked('broccoli')) && !!methods.microwaveGreens;
    const methodCode = (airPotatoes ? 'a' : '') + (microwaveGreens ? 'm' : '');
    const ingredients = new Map();
    const prep = {};
    const beginnerTasks = [];
    const allergens = new Set();

    function ingredient(id, name, quantity, unit, aisle, note) {
      const existing = ingredients.get(id);
      if (existing) existing[2] += quantity;
      else ingredients.set(id, [id, name, quantity, unit, aisle]);
      prep[id] = note;
    }

    function task(title, uses, instructions, check, tools, extra = {}) {
      beginnerTasks.push({title, uses, instructions, check, tools, skills: [], sourceStage: beginnerTasks.length, ...extra});
    }

    const meatPrep = chicken
      ? 'Keep the whole bird chilled. Check its label for oven temperature, timing and whether there is a giblet bag to remove. Leave the cavity empty. For fewer than four people, plan on leftovers from a whole bird.'
      : 'Keep the joint chilled. Read its label for the oven temperature and the fully cooked timing for the weight on the pack. Use the actual weight even if you buy a larger joint than shown.';
    ingredient(meatId, meatName, meatAmount, meatUnit, 'Meat & fish', meatPrep);
    ingredient('dried-rosemary', 'Dried rosemary', 1, 'tsp', 'Herbs & spices', 'Measure the amount shown for the roast.');
    ingredient('salt', 'Salt', 0.5, 'tsp', 'Kitchen basics', 'Measure the amount shown to season the roast.');
    ingredient('black-pepper', 'Ground black pepper', 0.25, 'tsp', 'Herbs & spices', 'Measure the amount shown to season the roast.');

    const trimmings = mask !== 0;
    const hob = ['roastPotatoes', 'mash', 'gravy', 'stuffing'].some(picked) ||
      (!microwaveGreens && ['peas', 'broccoli'].some(picked));
    task('Set up for the roast', [],
      'Read the meat pack and preheat the oven to its stated temperature. Use the cooking time for the actual weight. ' +
      (chicken ? 'If cooking more than one bird, use similar-sized birds in separate trays with room for hot air to circulate. Plan for separate batches if they won’t fit comfortably.' :
        'For larger portions, use two smaller joints if they fit with space around them, and check each joint separately.') +
      (trimmings ? ' Read the cooking times on your chosen sides now so you know when each needs to go in. The oven sides here are based on 180°C fan or 200°C conventional. Choose packs that can cook at the same temperature as the meat, or make room to finish them in a separate batch. Count the oven shelves, trays and hob rings needed for all selected sides; if they will not fit, choose fewer sides or allow extra batches rather than assuming all components will finish together. Set out a timer, clean plate and food thermometer.' :
        ' Set out a timer, clean plate and food thermometer.'),
      'The oven is heating and you know when to first check the meat.',
      ['Oven', 'Roasting tin', 'Oven gloves', 'Timer', 'Food thermometer']);
    task('Get the ' + category.toLowerCase() + ' roasting', [meatId, 'dried-rosemary', 'salt', 'black-pepper'],
      (chicken
        ? 'Remove the packaging and any giblet bag. Put the chicken breast-side up in a roasting tin. Leave the cavity empty and do not wash the bird.'
        : 'Remove the packaging. Put the beef in a roasting tin fat-side up if it has a fat layer. Leave any oven-safe butcher’s string on if the pack directs.') +
      ' Sprinkle over the measured rosemary, salt and pepper. Put the tin in the oven and roast for the cooking time on the pack for the weight you’re using.' +
      (chicken ? '' : ' Use the timing given for fully cooked beef.') +
      ' Wash your hands and clean anything that touched the raw meat.',
      'The roast is in the oven, the timer is running and the raw-meat area is clean.',
      ['Roasting tin', 'Oven gloves', 'Timer'], trimmings ? {whileCooking:'Start the next task at the point it gives on the roast timer. Check the timings on your packs first.'} : {});

    if (picked('roastPotatoes') || picked('mash')) {
      const both = picked('roastPotatoes') && picked('mash');
      ingredient('potatoes', 'Floury potatoes', (picked('roastPotatoes') ? 650 : 0) + (picked('mash') ? 600 : 0), 'g', 'Produce',
        both ? 'Peel and split into two batches. Cut 650g for roasting into '+(airPotatoes?'3cm':'4–5cm')+' chunks. Cut the remaining 600g for mash into 3cm chunks. Keep them in separate pans of cold water until needed.' :
          picked('roastPotatoes') ? 'Peel and cut into '+(airPotatoes?'3cm':'4–5cm')+' chunks. Keep in a pan of cold water until needed.' :
            'Peel and cut into 3cm chunks. Keep in a pan of cold water until needed.');
    }
    if (picked('roastPotatoes')) {
      ingredient('rapeseed-oil', 'Rapeseed oil', 2, 'tbsp', 'Oils & condiments', 'Measure 2 tbsp for the potatoes if roasting them.');
      task('Part-boil the roast potatoes', ['potatoes'],
        (airPotatoes
          ? 'Start about 40 minutes before the meat is due out. Allow extra time if the air fryer needs more than one batch. '
          : 'Start about 55 minutes before the meat is due out. ') +
        'Cover the roast potatoes with cold water and bring to a boil. Once boiling, cook for 8 minutes. ' +
        'Drain, let the steam escape for a minute, then shake the colander gently to roughen the edges.',
        'The potatoes are soft on the outside and still firm in the middle.',
        ['Saucepan', 'Colander'], {ingredientAmounts:{potatoes:650},ingredientStates:{potatoes:'Peeled and cut potatoes for roasting'}});
      if (airPotatoes) task('Air-fry the roast potatoes', ['potatoes', 'rapeseed-oil'],
        'Coat the drained potatoes with their measured oil. Set the air fryer to 200°C. Spread in one layer and cook for 18–20 minutes, shaking the basket after 10 minutes. Work in batches if needed. Move on while they cook and check each batch is crisp outside and tender inside before serving.',
        'The potatoes are crisp and a fork slides through the centre.', ['Air fryer', 'Mixing bowl'],
        {ingredientAmounts:{potatoes:650,'rapeseed-oil':2},ingredientStates:{potatoes:'Par-boiled, drained potatoes (from the previous step)'},whileCooking:'Move on once the first batch is cooking. Shake the basket halfway through and start any remaining batches promptly.'});
      else task('Roast the potatoes', ['potatoes', 'rapeseed-oil'],
        'Toss the drained potatoes with their measured oil in a shallow roasting tray. Spread in one layer. ' +
        'Roast for 40–50 minutes at 180°C fan or 200°C conventional. Turn halfway with a clean spatula. Keep the timer running and move on to the other sides at their stated start times.',
        'The potatoes are in one layer with room to crisp up.',
        ['Roasting tray', 'Oven gloves', 'Spatula'], {ingredientAmounts:{potatoes:650,'rapeseed-oil':2},ingredientStates:{potatoes:'Par-boiled, drained potatoes (from the previous step)'},whileCooking:'Continue while the potatoes roast, keeping their timer running. Start the next selected side at its scheduled time; turn the potatoes halfway and check they are crisp before serving.'});
    }

    if (picked('cheese')) {
      ingredient('cauliflower-cheese', 'Frozen cauliflower cheese', 400, 'g', 'Frozen', 'Keep frozen. Use the time on the pack to work out when it needs to go in.');
      allergens.add('Milk (cauliflower cheese)');
      task('Bake the cauliflower cheese', ['cauliflower-cheese'],
        'Start about 35–40 minutes before the meat is due out, or use the time on your pack to finish it during the resting time. Put the frozen cauliflower cheese in a shallow ovenproof dish and bake according to the pack. Look for bubbling sauce and check that the middle is steaming hot before serving.',
        'The cauliflower cheese is in the oven. Check the middle is hot before serving.',
        ['Ovenproof dish', 'Oven gloves'], {whileCooking:'Continue with the next selected side while the cauliflower cheese bakes. Check the centre is hot at its packet time.'});
    }

    const roots = ['carrots', 'parsnips'].filter(picked);
    if (roots.length) {
      for (const id of roots) ingredient(id, id === 'carrots' ? 'Carrots' : 'Parsnips', roots.length === 2 ? 240 : 400, 'g', 'Produce',
        'Peel, trim the ends and cut into batons about 5cm long and 2cm thick. Cut each piece flat-side down on the board.');
      ingredient('rapeseed-oil', 'Rapeseed oil', 1, 'tbsp', 'Oils & condiments', picked('roastPotatoes')
        ? 'Measure 2 tbsp for the roast potatoes and 1 tbsp for the root vegetables. Keep them separate.'
        : 'Measure 1 tbsp for the root vegetables.');
      const rootName = roots.join(' and ');
      task('Roast the ' + rootName, [...roots, 'rapeseed-oil'],
        'Start about 30 minutes before the meat is due out. Toss the prepared ' + rootName +
        ' with their measured oil on a separate tray. Roast in one layer for 30–35 minutes at 180°C fan or 200°C conventional. Turn them halfway. Move on while they roast.',
        'The batons are spaced out so they roast evenly.',
        ['Roasting tray', 'Oven gloves', 'Spatula'], {ingredientAmounts:{'rapeseed-oil':1},whileCooking:'Move on while the roots roast; keep the timer running and turn them halfway. Start the next selected side at its scheduled time.'});
    }
    if (picked('stuffing')) {
      ingredient('sage-onion-stuffing', 'Sage and onion stuffing mix (dry)', 85, 'g', 'Tins & jars', 'Measure the dry mix. Read the pack for the amount of boiling water it needs.');
      allergens.add('Wheat (stuffing)');
      task('Bake the stuffing separately', ['sage-onion-stuffing'],
        'Aim to finish the stuffing shortly after the meat comes out. Use the pack to work backwards from that time. Mix with the amount of boiling water the pack gives for the dry mix you measured. Let it stand as directed. Shape or spread it in a separate ovenproof dish and bake following the pack.',
        'The stuffing is baking in its own dish. Check it is steaming hot in the middle at the end.',
        ['Mixing bowl', 'Measuring jug', 'Ovenproof dish', 'Oven gloves'], {whileCooking:'Continue the next selected side while stuffing bakes. Follow the packet, and check the centre is hot before serving.'});
    }
    if (picked('pigs')) {
      ingredient('pigs-in-blankets', 'Pigs in blankets (chilled)', 8, 'whole', 'Meat & fish', 'Keep chilled and count them out just before roasting.');
      allergens.add('Check pigs in blankets for sulphites and other allergens');
      task('Roast the pigs in blankets', ['pigs-in-blankets'],
        'Cook on a separate rimmed tray following the pack. Start them so they finish as the meat rests. Turn them halfway if the pack directs. Wash your hands and utensils after touching the raw sausages. Before serving, probe a thick sausage in the centre. It should reach 75°C and stay there for 30 seconds.',
        'The sausages are in the oven on their own tray. Check them before serving.',
        ['Rimmed tray', 'Oven gloves', 'Tongs', 'Food thermometer'], {whileCooking:'Move on to the next selected side while the pigs in blankets roast, keeping their own timer running. Check their centres are safely cooked before serving.'});
    }
    if (picked('mash')) {
      ingredient('butter', 'Butter', 25, 'g', 'Dairy & eggs', 'Measure the amount for the mash.');
      ingredient('milk', 'Semi-skimmed milk', 60, 'ml', 'Dairy & eggs', 'Measure the amount and keep chilled until mashing.');
      allergens.add('Milk (mash)');
      task('Put the mash potatoes on', ['potatoes'],
        'Start about 30 minutes before the meat is due out; allow longer for bigger batches or a slow hob. Bring the mash potatoes to a boil in fresh water, then cook for 15–20 minutes after boiling until a fork slides through the largest piece. Move on while they cook, and mash them during the meat’s resting time.',
        'The mash potatoes are simmering in their own pan.', ['Saucepan'], {ingredientAmounts:{potatoes:600},ingredientStates:{potatoes:'Peeled and cut potatoes for mash'}});
    }

    task('Check and rest the ' + category.toLowerCase(), [meatId],
      'When the roast timer ends, use a clean food thermometer to check ' +
      (chicken ? 'the thickest part of the breast and the inner thigh, away from bone.' : 'the centre of the thickest part of the joint, away from fat.') +
      ' The meat should reach 75°C and stay there for 30 seconds. If it is below that, return it to the oven and check again after 5 minutes with a clean probe. ' +
      'When it is cooked through, move it onto a clean carving board with a groove or onto a warm plate. Cover loosely with foil and leave it for 15–20 minutes before carving.' +
      (trimmings ? ' Use that time to finish the trimmings.' : ''),
      'The roast has passed its temperature check and is resting loosely covered.',
      ['Food thermometer', 'Oven gloves', 'Clean carving board', 'Foil']);

    if (picked('yorkshires')) {
      ingredient('yorkshire-puddings', 'Frozen Yorkshire puddings', 4, 'whole', 'Frozen', 'Count one per person and keep frozen until the final few minutes.');
      allergens.add('Wheat, egg and milk (Yorkshire puddings)');
    }
    if (picked('broccoli')) {
      ingredient('broccoli', 'Broccoli', 300, 'g', 'Produce', 'Cut into evenly sized florets and rinse in a colander.');
      if (microwaveGreens) task('Microwave the broccoli', ['broccoli'],
        'While the meat rests, put the florets in a microwave-safe bowl with a splash of water and a vented microwave-safe lid. Microwave on high for 3–5 minutes, checking from 3 minutes. Lift the lid away from you and check a stalk with a fork. Cook in short bursts if it still feels firm. Drain any remaining water.',
        'The florets are steaming hot and a fork goes through a stalk.', ['Microwave', 'Microwave-safe bowl with vented lid', 'Colander']);
      else task('Boil the broccoli', ['broccoli'], 'Add the florets to boiling water for 4–5 minutes, until a fork goes through a stalk. Drain well.',
        'The florets are hot and tender.', ['Saucepan', 'Colander']);
    }
    if (picked('peas')) {
      ingredient('frozen-peas', 'Frozen garden peas', 240, 'g', 'Frozen', 'Measure and keep frozen until the last few minutes.');
      if (microwaveGreens) task('Microwave the peas', ['frozen-peas'],
        'While the meat rests, cook the peas from frozen in a microwave-safe bowl. Follow the pack for the water, timing and amount for your microwave wattage. Cook in batches if the pack specifies a smaller amount. Lift the cover away from you and drain once the peas are steaming hot throughout.',
        'The peas are steaming hot and drained.', ['Microwave', 'Microwave-safe bowl with vented lid', 'Colander']);
      else task('Boil the peas', ['frozen-peas'], 'Boil the frozen peas following the pack, usually for 3–4 minutes. Drain well.',
        'The peas are steaming hot and drained.', ['Saucepan', 'Colander']);
    }
    if (picked('mash')) task('Mash the potatoes', ['potatoes', 'butter', 'milk'],
      'When the potatoes are tender, drain them and return them to the warm pan off the heat. Let them steam dry for a minute. Mash in the butter, then add the measured milk a little at a time until smooth. Put the lid on to keep the mash hot.',
      'The mash is smooth, hot and covered.', ['Colander', 'Saucepan', 'Masher'], {ingredientAmounts:{potatoes:600},ingredientStates:{potatoes:'Potatoes for mash already cooking (from the earlier step)'}});
    if (picked('gravy')) {
      ingredient('gravy-granules', 'Onion gravy granules', 20, 'g', 'Tins & jars', 'Check the packet for how much boiling water to add to the measured granules.');
      allergens.add('Check gravy granules for wheat and other allergens');
      task('Make the gravy', ['gravy-granules'],
        'Put the measured granules into a heatproof jug. Check the pack for the amount of boiling water, then pour it in gradually while stirring. If you want it thinner, stir in a tablespoon of extra hot water and check the consistency again.',
        'The gravy is smooth and pours easily from a spoon.', ['Kettle or saucepan', 'Heatproof jug', 'Spoon']);
    }
    if (picked('yorkshires')) {
      task('Warm the Yorkshire puddings', ['yorkshire-puddings'],
        'In the last few minutes before serving, bake the Yorkshire puddings from frozen according to the pack. They usually need about 6 minutes at 180°C fan or 200°C conventional. Move on while they are in the oven.',
        'The Yorkshire puddings are crisp and hot when they come out.', ['Baking tray', 'Oven gloves']);
    }
    task('Carve and serve', [meatId],
      (trimmings ? 'Check each of your chosen sides is hot and ready before carving. ' : '') +
      (chicken ? 'On a clean board, slice down between the breast and each leg. Pull each leg away at the joint, then slice the breast meat off the bone and across into thick slices.' :
        'Remove any string and slice the beef across the grain. Look for the lines in the meat and cut across them so the slices are easier to chew.') +
      ' Divide the meat' + (trimmings ? ' and the trimmings' : '') + ' between plates and serve straight away. Switch off the appliances you used.',
      'The roast is carved and ready to eat.', ['Clean carving board', 'Sharp knife', 'Plates']);

    const title = 'Build your Sunday roast ' + category.toLowerCase();
    return {
      id: mask === defaultMask[base] && !methodCode ? base : base + '~' + mask.toString(36) + (methodCode ? '~' + methodCode : ''),
      title, category, emoji, theme:'golden', mealType:'Dinner', servings:4, time, cost:0,
      description:'Choose the trimmings for your Sunday roast ' + category.toLowerCase() + ', then go straight to Get Ready. Allow extra time for a larger roast or if the sides need a separate batch.',
      tags:['Sunday Roasts', category, 'Dinner'],
      sundayRoast:{base, mask, airPotatoes, microwaveGreens},
      ingredients:[...ingredients.values()], prep,
      firstPrep:['potatoes', ...roots, 'broccoli'].filter(id => ingredients.has(id)),
      nutritionUnrounded: chicken ? ['whole-roast-chicken'] : undefined,
      ingredientRoundUp: chicken ? {'whole-roast-chicken':1} : undefined,
      requiredAppliances:['oven', ...(hob ? ['hob'] : []), ...(airPotatoes ? ['air'] : []), ...(microwaveGreens ? ['microwave'] : [])],
      beginnerTasks, steps:beginnerTasks.map(({instructions}) => instructions),
      flavour: chicken ? 'Rosemary seasons the chicken while the skin browns in the oven.' : 'A little rosemary and black pepper season the beef as it roasts.',
      family:'Tick any trimmings you want. When cooking a large batch, give the trays room and allow time to cook in batches if needed.',
      reviewStatus:'Kitchen test pending',
      reference:'https://www.food.gov.uk/safety-hygiene/cooking-your-food',
      references:[
        ...(airPotatoes?['https://www.tesco.com/recipes/en-GB/recipe/air-fryer-roast-potatoes']:[]),
        ...(microwaveGreens&&picked('peas')?['https://www.birdseye.co.uk/our-brands/birds-eye-peas']:[]),
        ...(microwaveGreens&&picked('broccoli')?['https://www.bbcgoodfood.com/howto/guide/how-steam-vegetables']:[])
      ],
      allergens:[...allergens],
      safety:{
        cooking:'Keep the roast chilled until it goes into the oven. Follow the cooking instructions for its weight and check the centre with a food thermometer.',
        recipeAllergens:[...allergens],
        checkLabels: allergens.size ? ['Check the labels on your trimmings for allergens.'] : []
      }
    };
  }

  function resolve(id) {
    const [base, encoded, code = '', ...rest] = String(id).split('~');
    if (!Object.hasOwn(meats, base) || rest.length || !['','a','m','am'].includes(code)) return null;
    if (encoded === undefined) return build(base, defaultMask[base]);
    if (!/^(?:0|[1-9a-z][0-9a-z]{0,2})$/.test(encoded)) return null;
    const mask = parseInt(encoded, 36);
    return mask < limit ? build(base, mask, {airPotatoes:code.includes('a'),microwaveGreens:code.includes('m')}) : null;
  }

  function changed(recipe, key, checked) {
    const index = sides.findIndex(([id]) => id === key);
    if (!recipe?.sundayRoast || index < 0) return null;
    const {base, mask} = recipe.sundayRoast;
    const bit = 1 << index;
    return build(base, checked ? mask | bit : mask & ~bit, recipe.sundayRoast);
  }

  function changeMethod(recipe, key, value) {
    if (!recipe?.sundayRoast || !['airPotatoes', 'microwaveGreens'].includes(key)) return null;
    const {base, mask} = recipe.sundayRoast;
    return build(base, mask, {...recipe.sundayRoast, [key]:value === 'on'});
  }

  function forKitchen(recipe, appliances) {
    const {base, mask} = recipe.sundayRoast;
    return build(base, mask, {airPotatoes:appliances.includes('air'), microwaveGreens:appliances.includes('microwave')});
  }

  function controls(recipe, disabled) {
    if (!recipe.sundayRoast) return '';
    const {mask, airPotatoes, microwaveGreens} = recipe.sundayRoast;
    const picked = key => Boolean(mask & (1 << sides.findIndex(([id]) => id === key)));
    const select = (name,label,active,defaultLabel,alternateLabel) =>
      '<label>'+label+'<select class="select-field" data-sunday-method="'+name+'">'+
      '<option value="off"'+(!active?' selected':'')+'>'+defaultLabel+'</option>'+
      '<option value="on"'+(active?' selected':'')+'>'+alternateLabel+'</option></select></label>';
    const methods = [
      picked('roastPotatoes')?select('airPotatoes','Roast potatoes',airPotatoes,'Oven',microwaveGreens?'Air fryer (+ hob, oven & microwave)':'Air fryer (+ hob & oven)'):'',
      picked('peas')||picked('broccoli')?select('microwaveGreens','Peas and broccoli',microwaveGreens,'Hob','Microwave'):''
    ].join('');
    return '<fieldset class="sunday-choices" ' + (disabled ? 'disabled' : '') + '><legend>Choose your trimmings</legend>' +
      '<p>Tick the sides you want with your roast.</p><div class="appliance-choices">' +
      sides.map(([key, label], index) =>
        '<label><input type="checkbox" data-sunday-choice="' + key + '" ' + (mask & (1 << index) ? 'checked' : '') + '> ' + label + '</label>'
      ).join('') + '</div>' + (methods?'<div class="breakfast-fields roast-method-fields">'+methods+'</div>':'') + '</fieldset>';
  }

  const allTrimmings = Object.keys(meats).map(base => build(base, limit - 1));
  window.CookSunday = {resolve, changed, changeMethod, forKitchen, controls, allTrimmings};
  window.COOK_RECIPES.push(...Object.keys(meats).map(resolve));
})();
