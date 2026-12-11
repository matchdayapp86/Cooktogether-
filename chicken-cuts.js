(() => {
  'use strict';

  const thighs = 'chicken-thighs';
  const breast = 'chicken-breast';
  const fsa = 'https://www.food.gov.uk/safety-hygiene/cooking-your-food';
  const ovenReference = 'https://www.bbcgoodfood.com/recipes/baked-chicken-lemon';
  const simmerReference = 'https://www.bbcgoodfood.com/recipes/thai-chicken-curry';
  const slowReference = 'https://www.bbcgoodfood.com/recipes/slow-cooker-chicken-korma';
  const checkBreast = 'With a clean food thermometer, check the centre of the thickest pieces reaches at least 75°C for 30 seconds. Cook longer and check again if needed.';
  const cookedCheck = 'The thickest part of the breast has reached at least 75°C for 30 seconds.';
  const chilled = 'Use a separate board for raw chicken. Keep the chicken chilled until needed and wash your hands, knife and board after handling it.';
  const whole = 'Leave the breasts whole. ' + chilled;
  const diced = size => `Cut the breasts into even ${size} pieces. ${chilled}`;
  const task = (title, instructions, check, probe = false) => ({title, instructions, check, probe});
  const brown = (pan, duration) => task('Brown the breast pieces',
    `Heat the measured oil in ${pan} over medium-high heat. Brown the chicken in a single layer for ${duration} minutes, turning regularly. Cook in batches if crowded. Move the pieces to a plate while you make the sauce. They will finish cooking in the sauce.`,
    'The outside has started to colour. The chicken still needs to finish cooking.');
  const slowCheck = vegetables => task('Cook the breast on LOW',
    'Fit the lid and set the slow cooker to LOW as soon as it is loaded. Cook on LOW with the lid closed for 5 hours. Do not use WARM to cook raw chicken. ' +
      'Then check the chicken and the centre of the dish. ' + checkBreast +
      (vegetables ? ' Check that the vegetables are tender too. If they need longer, replace the lid and continue on LOW.' : ''),
    cookedCheck + (vegetables ? ' The vegetables are tender.' : ''), true);

  // Each entry adapts the preparation and the cooking stages for boneless, skinless breast.
  // The original thigh method stays in the catalogue and remains the default.
  const adaptations = {
    'chicken-roast': {
      prep: whole + ' Keep the finishing glaze in its own clean bowl before handling the chicken.',
      reference: ovenReference,
      edits: {
        8: task('Roast the chicken breasts',
          'Roast the breasts and vegetables for 15 minutes. Turn the vegetables once during this time. Then go straight to the clean glaze step.',
          'The breasts have had their first 15 minutes in the oven. They still need the final roast and temperature check.'),
        9: task('Brush on clean glaze and finish roasting',
          'Use a clean brush to apply the reserved honey-mustard glaze. Keep the brush and clean glaze away from utensils used on raw chicken. Roast for another 5 minutes. ' + checkBreast,
          cookedCheck, true)
      }
    },
    'lemon-chicken-orzo': {
      prepBeforeHeat: true,
      prep: diced('3 cm'),
      reference: simmerReference,
      edits: {
        2: brown('the deep pan', '3–4'),
        5: task('Simmer the breast pieces with the orzo',
          'Return the chicken and its juices to the pan. Cover and simmer gently for 12–15 minutes, stirring regularly so the orzo doesn’t stick. Add a splash of water if the pan looks dry. ' + checkBreast,
          cookedCheck + ' The orzo is tender.', true)
      }
    },
    'chicken-leek-puff-pie': {
      prepBeforeHeat: true,
      time: 85,
      prep: diced('2 cm'),
      reference: simmerReference,
      edits: {
        1: task('Fry the chicken breast pieces',
          'Add the pieces to the softened leeks and fry for 4–5 minutes, stirring.',
          'The outside of the chicken is opaque. It still needs to finish cooking in the stock.'),
        3: task('Simmer the chicken and thicken the filling',
          'Stir in the stock a little at a time. Bring to a gentle simmer and cook for 8–10 minutes, stirring regularly, until the filling thickens. ' + checkBreast,
          'The filling has thickened. ' + cookedCheck, true)
      }
    },
    'chicken-souvlaki-pittas': {
      time: 75,
      reviewStatus: 'Kitchen-tested with chicken breast. The home tester cooked it for 18 minutes.',
      prep: diced('2 cm'),
      reference: ovenReference,
      edits: {
        1: task('Cut and marinate the chicken breast',
          diced('2 cm') + ' Coat with the marinade, cover and refrigerate for at least 30 minutes.',
          'The chicken is marinated and has stayed chilled. Keep it separate from the serving sauce.'),
        7: task('Bake the marinated chicken breast pieces',
          'Bake the pieces in a single layer for about 12–18 minutes, turning once. Start the timer when the tray goes into the oven. Check the chicken at the next task when the timer goes off.',
          'The chicken is in the oven and the timer is running.')
      }
    },
    'chicken-poondu-milagu-kuzhambu': {
      prepBeforeHeat: true,
      time: 50,
      prep: diced('3 cm'),
      reference: simmerReference,
      edits: {
        3: task('Simmer the chicken breast in the tamarind gravy',
          'Mix the tamarind paste with the measured curry water. Pour it into the pan with the salt. Add the chicken breast pieces in one layer and bring to a gentle simmer. Partly cover and simmer for about 15–20 minutes, stirring occasionally. Start the timer when it starts bubbling gently, then put the rice on. Check the chicken at the next temperature-check step.',
          'The gravy is bubbling gently. Keep the simmer going while you put the rice on.')
      }
    },
    'chicken-olive-cacciatore': {
      time: 55,
      prep: diced('3 cm'),
      reference: simmerReference,
      edits: {
        1: task('Cut the chicken breasts', diced('3 cm'), 'The pieces are an even size.'),
        2: brown('a large heavy pan', '3–4'),
        4: task('Simmer the chicken breast in the tomato sauce',
          'Return the chicken breast and its juices. Cover and simmer gently for about 15–20 minutes, stirring occasionally. Put the potatoes on as the sauce starts to simmer. ' + checkBreast,
          cookedCheck, true)
      }
    },
    'chicken-adobo-rice': {
      time: 55,
      prep: diced('3 cm'),
      reference: simmerReference,
      edits: {
        1: task('Cut the chicken breasts', diced('3 cm'), 'The pieces are an even size.'),
        2: task('Brown the breast pieces',
          'Heat the measured oil in a deep frying pan over medium-high heat. Brown the breast pieces for 3–4 minutes, turning regularly. Use batches if needed and return all pieces to the pan for the next stage.',
          'The outside has started to colour. The chicken still needs to finish cooking in the sauce.'),
        4: task('Simmer the chicken breast and reduce the sauce',
          'Cover and gently simmer for about 15–20 minutes, stirring occasionally. Put the rice on while the chicken simmers. ' + checkBreast +
          ' If the chicken is cooked and the sauce needs thickening, lift the chicken to a clean plate. Bubble the sauce uncovered for a few minutes until it coats a spoon, then return the chicken and serve it hot.',
          cookedCheck + ' The sauce coats a spoon.', true)
      }
    },
    'chicken-harissa-chickpea-stew': {
      time: 50,
      prep: diced('3 cm'),
      reference: simmerReference,
      edits: {
        1: task('Cut the chicken breasts', diced('3 cm'), 'The pieces are an even size.'),
        2: brown('a large heavy pan', '3–4'),
        4: task('Simmer the chicken breast and chickpeas',
          'Return the chicken breast and its juices. Add the tomatoes, stock and drained, rinsed chickpeas. Cover and simmer gently for about 15–20 minutes, stirring occasionally. ' + checkBreast +
          ' Check that a carrot cube is tender before serving.',
          cookedCheck + ' The carrots are tender.', true)
      }
    },
    'jerk-chicken-rice-beans': {
      time: 55,
      prep: whole,
      reference: ovenReference,
      edits: {
        1: task('Get the whole chicken breasts ready', whole, 'The breasts are ready to coat.'),
        2: task('Coat and roast the chicken breasts',
          'Heat the oven to 190°C fan / 210°C conventional. Mix the jerk paste with the measured oil. Coat both sides of the breasts and spread them on a lined tray. Discard any coating left in the raw-chicken bowl and wash the utensils. Roast for about 20–30 minutes, turning halfway. Start the rice as soon as the chicken goes into the oven. Return to this task to turn and check the chicken. ' + checkBreast,
          cookedCheck, true)
      }
    },
    'slow-chicken-apricot': {
      prep: whole,
      reference: slowReference,
      edits: {
        5: {...slowCheck(true), whileCooking: 'Read the sides step now. Start the mash or wedges so they finish around the first chicken check.'}
      }
    }
  };

  for (const id of ['slow-chicken-white-bean', 'slow-chicken-honey-garlic', 'slow-chicken-lemon-olive']) {
    adaptations[id] = {
      prep: diced('4 cm'),
      reference: slowReference,
      edits: {
        2: task('Cut the chicken breasts', diced('4 cm'), 'The pieces are an even size.'),
        ...(id === 'slow-chicken-lemon-olive' ? {3: brown('a large heavy pan', '3–4')} : {}),
        5: slowCheck(id !== 'slow-chicken-white-bean')
      }
    };
  }

  // Carry through recipe-specific wording such as the clean glaze and optional browning.
  const breastText = value => typeof value === 'string' ? value.replace(/\bthighs?\b/gi, word => {
    const replacement = word.length === 6 ? 'breasts' : 'breast';
    return /^[A-Z]/.test(word) ? replacement[0].toUpperCase() + replacement.slice(1) : replacement;
  }) : value;
  const originals = new Map();
  const variants = new Map();
  for (const original of [...window.COOK_RECIPES,...(window.COOK_LEGACY_RECIPES||[])]) {
    const data = adaptations[original.id];
    if (!data || !original.ingredients.some(item => item[0] === thighs)) continue;
    originals.set(original.id, original);
    const id = original.id + '~breast';
    const prep = {...original.prep};
    delete prep[thighs];
    const beginnerTasks = original.beginnerTasks.map((entry, index) => {
      const {probe, ...edit} = data.edits[index] || {};
      const uses = entry.uses.map(key => key === thighs ? breast : key);
      const tools = [...entry.tools];
      const prepareFirst = data.prepBeforeHeat && index === 0;
      if (prepareFirst) {
        if (!uses.includes(breast)) uses.push(breast);
        tools.push('Separate raw-chicken board', 'Knife');
      }
      if (probe && !tools.includes('Food thermometer')) tools.push('Food thermometer');
      return {
        ...entry,
        title: breastText(entry.title),
        instructions: (prepareFirst ? data.prep + ' ' : '') + breastText(entry.instructions),
        check: breastText(entry.check),
        ...edit,
        uses, tools
      };
    });
    variants.set(id, {
      ...original, id, chickenCut: {base: original.id, selected: 'breast'},
      description: breastText(original.description).replace('Slow cooker: LOW for 6 hours, plus preparation and finishing.',
        'Check the chicken after 5 hours on LOW. Allow extra time for preparation and finishing.'),
      time: data.time ?? (original.id.startsWith('slow-chicken-') && !original.withdrawn ? original.time - 60 : original.time),
      cost: 0,
      ingredients: original.ingredients.map(([key, name, ...amount]) =>
        key === thighs ? [breast, 'Boneless skinless chicken breast', ...amount] : [key, name, ...amount]),
      prep: {...prep, [breast]: data.prep},
      beginnerTasks,
      steps: beginnerTasks.map(t => t.instructions),
      safety: {...original.safety, cooking: breastText(original.safety?.cooking) || checkBreast},
      reviewStatus: original.withdrawn ? original.reviewStatus
        : data.reviewStatus ?? 'Breast method adapted from published guidance. Kitchen test pending.',
      references: [...new Set([...(original.references || []), data.reference, fsa])]
    });
  }

  const baseId = recipe => recipe.chickenCut?.base || recipe.id;
  const supports = recipe => Boolean(recipe && originals.has(baseId(recipe)));
  const resolve = id => variants.get(id);
  function change(recipe, cut) {
    if (!supports(recipe)) return null;
    if (cut === 'thighs') return originals.get(baseId(recipe));
    return cut === 'breast' ? resolve(baseId(recipe) + '~breast') : null;
  }

  function controls(recipe, disabled) {
    if (!supports(recipe)) return '';
    const isBreast = recipe.chickenCut?.selected === 'breast';
    return `<section class="breakfast-options chicken-cut-options">
      <div class="breakfast-fields"><label>Which chicken are you using?
        <select class="select-field" data-chicken-cut="true"${disabled ? ' disabled' : ''}>
          <option value="thighs"${isBreast ? '' : ' selected'}>Chicken thighs</option>
          <option value="breast"${isBreast ? ' selected' : ''}>Chicken breast</option>
        </select>
      </label></div>
      <p>${isBreast ? 'Use boneless, skinless breast. The method and nutrition below use breast. Cooking times are estimates.' : 'Choose breast to see the amounts, preparation and cooking steps for that cut.'}</p>
    </section>`;
  }

  window.CookChickenCuts = {supports, resolve, change, controls};
})();
