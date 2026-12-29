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
        7: {...task('Bake the marinated chicken breast pieces',
          'Bake the pieces in a single layer for about 12–18 minutes, turning once. Start the timer when the tray goes into the oven. Check the chicken at the next task when the timer goes off.',
          'The chicken is in the oven and the timer is running.'), handoff:'Turn once as directed. Move on when the first breast timer sounds to check the chicken. Cook longer if needed before resting.'}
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
        4: {...task('Simmer the chicken breast',
          'Cover and gently simmer for about 15–20 minutes, stirring occasionally. Start the rice while the chicken simmers so it finishes with the sauce. ' + checkBreast,
          cookedCheck, true), handoff:'Put the rice on while the breast simmers. When the chicken timer sounds, check before reducing the sauce.'},
        5: {...task('Cook the rice and reduce the sauce',
          'Read the rice packet and cook it in a separate saucepan while the covered chicken simmers. After the breast timer ends, check the largest pieces with a clean thermometer. If needed, keep cooking until they reach 75°C for 30 seconds. Transfer the fully cooked breast pieces to a clean bowl and cover. Uncover the pan and simmer the sauce for 5–10 minutes until it coats a spoon. Start the reduction timer, then cook the broccoli.',
          'The rice is cooking, the chicken has passed its check and the sauce is reducing.', true),
          extraUses:[breast], extraTools:['Clean bowl','Clean slotted spoon','Cover for bowl'], handoff:'Cook broccoli during the reduction, then return the breast to the sauce.'},
        6: {...task('Cook broccoli and finish the chicken',
          'Boil the broccoli in a separate pan for 4–6 minutes until tender. Check the rice at its packet time and drain only if required. When the sauce has reduced, return the breast pieces to the pan and heat until steaming hot throughout. ' + checkBreast + ' Drain the broccoli once a fork pierces the stems.',
          'The chicken is hot and safely cooked; the rice and broccoli are ready.', true), extraUses:[breast], extraTools:['Clean slotted spoon']}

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
    'peri-peri-chicken-wedges': {
      prep: whole,
      reference: ovenReference,
      edits: {
        0: {handoff:'Prepare the chicken now. Put its tray in when the wedges have about 25 minutes left. Turn the wedges halfway through their bake.'},
        1: {...task('Coat and roast the chicken breasts',
          'Mix the remaining oil with the paprika, oregano, chilli flakes, crushed garlic and lemon juice. Add the chilled breasts and turn to coat. Spread in a single layer on a separate lined baking tray. Wash your hands, raw-chicken bowl and tongs. Put the chicken in when the wedges have about 25 minutes left. Roast for 20–25 minutes. ' + checkBreast,
          cookedCheck, true), extraTools:['Tongs'], handoff:'Start the chicken timer and prepare the dip in a clean bowl while the chicken roasts. Return to check the chicken at the timer.'},
        2: {...task('Mix the cucumber yoghurt and serve',
          'While the chicken roasts, mix the diced cucumber and yoghurt in a clean bowl. Wait for the chicken and wedges to finish. Check the wedges are soft in the centre and browned at the edges. ' + checkBreast + ' Serve the cooked chicken and wedges with the cool yoghurt.',
          'The wedges are tender, the dip is ready and the chicken has passed its cooking check.', true), extraUses:[breast,'sweet-potatoes']}
      }
    },
    'chicken-lentil-spinach-dhal': {
      prep: diced('3 cm'),
      reference: simmerReference,
      edits: {
        1: {...task('Simmer the lentils, then add the breast pieces',
          'Rinse the lentils in a sieve. Add the lentils and stock to the saucepan and bring to a gentle simmer. Simmer for 8 minutes, stirring. During the simmer, cut the chilled breasts into even 3 cm pieces on a separate board. Once the first timer sounds, add the pieces to the pan. Wash your hands, knife and board. Return to a gentle simmer and cook for 15–18 minutes, stirring every 3 minutes. Check the lentils are soft. ' + checkBreast,
          'The lentils mash easily and the chicken has passed its cooking check.', true), extraTools:['Wooden spoon']}
      }
    },
    'mild-butter-chicken-rice': {
      prep: diced('3 cm'),
      reference: simmerReference,
      edits: {
        1: {...task('Simmer the chicken breast in tomato',
          'Cut the chilled breasts into even 3 cm pieces on a separate board. Add them to the pan with the passata. Wash your hands, knife and board. Bring to a gentle simmer and cook for 15–18 minutes, stirring regularly. ' + checkBreast,
          'The chicken has passed its cooking check and the sauce is thick.', true), handoff:'Start the simmer timer, then put the rice on following its packet timing so it finishes with the sauce.'},
        2: {...task('Cook the rice and finish the sauce',
          'Start the rice following its packet instructions while the chicken simmers. When the sauce timer ends, check the chicken with a clean thermometer. If the chicken has reached 75°C for 30 seconds, turn the heat to low. Otherwise continue simmering and check again. Stir in the cream and remaining butter and heat gently for 2 minutes. Serve with the rice.',
          'The chicken is safely cooked, the sauce is smooth and hot and the rice is tender.', true), extraUses:[breast]}
      }
    },
    'paprika-chicken-cauliflower-tray': {
      prep: whole,
      reference: ovenReference,
      edits: {
        0: {...task('Start the vegetable tray',
          'Heat the oven to 200°C fan. Toss the prepared cauliflower florets and onion wedges on a baking tray with half the oil and half the paprika. Roast for 15 minutes before adding the chicken.',
          'The vegetables are spaced out and have had their head start.'), handoff:'Prepare the chicken while the vegetables roast. Add the chicken to the tray after the vegetable head start.'},
        1: {...task('Roast the chicken breasts and vegetables',
          'Coat the chilled breasts with the remaining oil, paprika and garlic. Use tongs to set them in gaps on the vegetable tray. Wash your hands and any utensils that touched the raw chicken. Roast for 20–25 minutes. Check the vegetables are tender. ' + checkBreast,
          'The cauliflower is tender and the chicken has passed its cooking check.', true), extraTools:['Mixing bowl','Baking tray','Oven gloves'], handoff:'Prepare the yoghurt now in a clean bowl. Warm the pittas near serving time. Come back for the chicken check.'},
        2: {...task('Prepare the yoghurt and warm the pittas',
          'While the tray roasts, squeeze the lemon into a clean cup and remove the pips. Mix 1 tsp of juice into the yoghurt. Taste, then adjust with half a teaspoon at a time. Warm the pittas as directed on the pack near the end of roasting. Wait for the tray timer and check the vegetables and chicken before serving.',
          'The yoghurt and pittas are ready and the chicken has passed its cooking check.'), extraUses:[breast,'cauliflower','red-onion'], extraTools:['Food thermometer','Oven gloves']}
      }
    },
    'ginger-chicken-rice-congee': {
      prep: whole,
      reference: 'https://www.bbcgoodfood.com/recipes/poached-chicken-breast',
      edits: {
        1: task('Poach and shred the chicken breasts',
          'Add the whole chilled boneless breasts. Return to a gentle simmer and poach for 15–20 minutes, stirring the rice gently along the bottom. ' + checkBreast + ' Lift the cooked breasts into a clean bowl and pull them apart with two clean forks. If the rice still needs softening, continue simmering it before returning the chicken.',
          'The rice is soft and the fully cooked chicken is shredded.', true)
      }
    },
    'chicken-root-veg-dumpling-stew': {
      prep: diced('3 cm'),
      reference: simmerReference,
      edits: {
        1: {...task('Start the chicken stew simmer — 20 minutes',
          'Cut the chilled breasts into even 3 cm pieces on a separate board. Add to the saucepan with the stock. Wash your hands, knife and board. Bring to a gentle simmer and start a 20-minute timer. Move straight on to make the dumplings while the stew simmers. Stir gently at about 7 and 14 minutes. When the first timer ends, check the roots are nearly tender. ' + checkBreast + ' When the chicken passes the check, lift it into a clean bowl with a clean slotted spoon and cover while the dumplings steam.',
          'The first simmer is finished, the roots are nearly tender and the cooked chicken is covered in a clean bowl.', true), extraTools:['Clean bowl','Clean slotted spoon','Cover for bowl'], whileCooking:'Start the simmer timer, then make the dumplings. Check the chicken and remove it only after it is fully cooked.', handoff:'Move on now to prepare the dumplings. Return for the temperature check and lift the cooked breast into a clean covered bowl before adding dumplings.'},
        2: {handoff:'Wait for the first simmer to finish. Check the roots and chicken, then lift the safely cooked breast into a clean covered bowl before adding dumplings.'},
        3: {...task('Add and steam the dumplings — 15–18 minutes',
          'After the first simmer and chicken check, lift the fully cooked breast into a clean bowl if you have not already done so. Cover it. Taste the broth with a clean spoon and add a little salt if needed. Drop two spoonfuls of dough per person onto the surface with two spoons. Put on the lid and start a NEW timer for 15–18 minutes. Keep the stew gently simmering without stirring. Split one dumpling to check it is fluffy, with no wet dough. Lift the cooked dumplings into warm serving bowls. Return the breast to the stew and heat gently until steaming hot throughout. ' + checkBreast + ' Serve with the dumplings immediately.',
          'The dumplings are fluffy and the chicken and stew are piping hot.', true), extraTools:['Clean bowl','Clean slotted spoon','Serving bowls','Cover for bowl'], extraUses:[breast]}
      }
    },
    'chicken-apple-sage-traybake': {
      prep: whole,
      reference: ovenReference,
      edits: {
        0: {...task('Start roasting the potatoes and onions',
          'Heat the oven to 200°C fan. Toss 2 cm potato chunks and thick onion wedges with half the oil and the sage. Roast for 15 minutes.',
          'The vegetables are spaced out and have had their head start.'), handoff:'Wait until the potatoes and onions have had their full head start before adding the chicken.'},
        1: {...task('Add the chicken breasts',
          'Turn the vegetables and make gaps for the chilled breasts. Rub the breasts with the remaining oil and place in the gaps. Wash hands and utensils. Roast for 10 minutes before adding the apples.',
          'The chicken has started roasting and will finish with the apples.'), handoff:'Wait for the first chicken roasting timer to finish before adding the apples.'},
        2: task('Roast the apples and check the chicken',
          'Core the apples and cut into thick wedges on a clean board. Add to the tray and drizzle the cider vinegar over the vegetables. Roast for another 12–15 minutes. Check the potatoes and apples are tender. ' + checkBreast,
          'The potatoes and apples are tender and the chicken has passed its cooking check.', true)
      }
    },
    'rosemary-chicken-carrot-roast': {
      prep: whole,
      reference: ovenReference,
      edits: {
        0: {handoff:'Wait until the potatoes have had their 15-minute head start before adding the carrots and chicken.'},
        1: task('Roast the chicken breasts and vegetables',
          'Turn the potatoes after their head start. Toss the carrots with a little of the remaining oil and add to the potato tray. Put the chilled breasts on a separate lined tray, rub with the rest of the oil and sprinkle with rosemary. Wash your hands and any utensils that touched raw chicken. Roast the breasts for 20–25 minutes. Check the carrots and potatoes are tender. ' + checkBreast,
          'The potatoes and carrots are tender and the chicken has passed its cooking check.', true)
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
  const familyStewId = 'chicken-root-veg-dumpling-stew';
  function buildVariant(original, data) {
    const id = original.id + '~breast';
    const prep = {...original.prep};
    delete prep[thighs];
    const beginnerTasks = original.beginnerTasks.map((entry, index) => {
      const {probe, extraTools = [], extraUses = [], ...edit} = data.edits[index] || {};
      const uses = [...new Set([...entry.uses.map(key => key === thighs ? breast : key), ...extraUses])];
      const tools = [...new Set([...entry.tools, ...extraTools])];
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
    return {
      ...original, id, chickenCut: {base: original.household?.base || original.id, originalId: original.id, selected: 'breast'},
      ...(original.household ? {household:{...original.household, ...(original.household.meatIngredients ? {meatIngredients:original.household.meatIngredients.map(k=>k===thighs?breast:k)} : {})}} : {}),
      ...(original.firstPrep ? {firstPrep:original.firstPrep.map(k=>k===thighs?breast:k)} : {}),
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
    };
  }
  for (const original of [...window.COOK_RECIPES,...(window.COOK_LEGACY_RECIPES||[])]) {
    const data = adaptations[original.id];
    if (!data || !original.ingredients.some(item => item[0] === thighs)) continue;
    originals.set(original.id, original);
    variants.set(original.id+'~breast', buildVariant(original,data));
  }
  // The dumpling stew can have a root swap and/or vegetarian diners.
  // Resolve the saved household configuration first, then adapt the chicken pan only.
  function originalFor(id) {
    if (originals.has(id)) return originals.get(id);
    if (!id.startsWith(familyStewId+'~')) return null;
    const recipe = window.CookHouseholdMeals?.resolve(id, originals.get(familyStewId));
    return recipe?.ingredients.some(row=>row[0]===thighs) ? recipe : null;
  }
  const mixedStewData = original => ({
    ...adaptations[familyStewId],
    edits: {
      1: {
        instructions: breastText(original.beginnerTasks[1].instructions) + ' Once the chicken passes its temperature check, lift it into a clean bowl using a clean slotted spoon. Cover it while the dumplings cook.',
        check:'Both stews have simmered for at least 20 minutes, the roots are nearly tender and the fully cooked chicken is covered in a clean bowl.',
        probe:true, extraTools:['Clean bowl','Clean slotted spoon','Cover for bowl'],
        handoff:'Make the dumplings now. At the end of the simmer, check both stews and lift the cooked breast out of the chicken pan before adding dumplings.'
      },
      2: {handoff:'Wait for the first simmer and checks. Lift the cooked breast into a clean covered bowl before adding the dumplings.'},
      3: {instructions:'Make sure the cooked chicken has been lifted into a clean covered bowl. ' + original.beginnerTasks[3].instructions},
      4: {
        instructions:'Serve the vegetarian stew first, with its own ladle and bowls. Lift the cooked dumplings from the chicken pan into warm serving bowls. Return the chicken breast to its own pan and simmer gently until steaming hot throughout. '+checkBreast+' Serve immediately using a separate ladle.',
        check:'Both stews and dumplings are ready and the chicken is piping hot.',
        probe:true, extraTools:['Clean slotted spoon'], extraUses:[breast]
      }
    }
  });
  const supports = recipe => Boolean(recipe && (originals.has(recipe.id) ||
    recipe.chickenCut?.selected==='breast' && originals.has(recipe.chickenCut.base) ||
    recipe.household?.base===familyStewId && recipe.ingredients.some(row=>row[0]===thighs)));
  function resolve(id) {
    if (variants.has(id)) return variants.get(id);
    if (typeof id !== 'string' || !id.endsWith('~breast')) return null;
    const original = originalFor(id.slice(0,-7));
    if (!original) return null;
    const data = original.household?.vegetarian ? mixedStewData(original) : adaptations[familyStewId];
    if (!original.household) return null;
    const variant = buildVariant(original,data);
    variants.set(id,variant);
    return variant;
  }
  function change(recipe, cut) {
    if (!supports(recipe)) return null;
    const originalId = recipe.chickenCut?.originalId || recipe.chickenCut?.base || recipe.id;
    if (cut === 'thighs') return originalFor(originalId);
    return cut === 'breast' ? resolve(originalId + '~breast') : null;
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
