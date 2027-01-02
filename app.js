/* It’s Cooking Simple — browser-only demonstration. No backend, purchases or real household sync. */
(() => {
  'use strict';
  const RECIPES = window.COOK_RECIPES;
  const {count,onionWeights,isWeight,inGrams,recipeItemMeasure,ingredientAmount:formatIngredientAmount,
    recipeItemAmount,formatRecipeItemAmount,preferredIngredientMeasure,localRecipePhoto,generatedRecipePhoto,generatedPhotoNote,
    cookingSafetyUrl='https://www.food.gov.uk/safety-hygiene/cooking-your-food',
    thermometerCheck=/\b(?:thermometer|probe)\b/i,
    thermometerAlternative=()=>''} = window.CookRecipePageData;
  // Format countable units for display without changing the canonical stock unit.
  const countableUnitLabels={cloves:['clove','cloves'],heads:['head','heads'],tins:['tin','tins'],
    slices:['slice','slices'],pack:['pack','packs'],bunch:['bunch','bunches'],cups:['cup','cups'],
    handful:['handful','handfuls'],pinch:['pinch','pinches'],litre:['litre','litres']};
  const ingredientAmount=(qty,unit)=>{
    const text=formatIngredientAmount(qty,unit), labels=countableUnitLabels[unit];
    return labels?text.slice(0,-unit.length)+labels[Number(qty)>0&&Number(qty)<=1?0:1]:text;
  };
  // Third-party photographs, verified on their individual Commons file pages.
  const stockRecipePhotos=Object.freeze({
  "bakery-chocolate-chip-cookies": {
    "title": "Chocolate chip cookies on cutting board.jpg",
    "author": "Mshuang2",
    "licence": "CC0 1.0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Chocolate_chip_cookies_on_cutting_board.jpg/960px-Chocolate_chip_cookies_on_cutting_board.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chocolate_chip_cookies_on_cutting_board.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "bakery-apple-crumble": {
    "title": "Apple Crumble & Custard.jpg",
    "author": "Andy Li",
    "licence": "CC0 1.0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Apple_Crumble_%26_Custard.jpg/500px-Apple_Crumble_%26_Custard.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Apple_Crumble_%26_Custard.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "chicken-tikka-masala-rice": {
    "title": "Chicken Tikka Masala KellySue.JPG",
    "author": "Kelly Sue",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0/",
    "url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Chicken_Tikka_Masala_KellySue.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Chicken_Tikka_Masala_KellySue.JPG",
    "checked": "2026-12-08",
    "changes": "Previously cropped on Wikimedia Commons"
  },
  "shepherds-pie": {
    "title": "ShepherdsPieAndPeas.JPG",
    "author": "Simon Speed",
    "licence": "CC0 1.0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/ShepherdsPieAndPeas.JPG/960px-ShepherdsPieAndPeas.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:ShepherdsPieAndPeas.JPG",
    "checked": "2026-12-08",
    "changes": "Colour adjusted on Wikimedia Commons"
  },
  "bakery-chocolate-brownies": {
    "title": "Rie's brownies.jpg",
    "author": "Vacant0 (Rie)",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Rie%27s_brownies.jpg/960px-Rie%27s_brownies.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Rie's_brownies.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "breakfast-smoky-pepper-shakshuka": {
    "title": "Liat Portal for Foodie Disorder - Shakshuka cooked at home.jpg",
    "author": "Liat Portal (HaJunkiyada)",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Liat_Portal_for_Foodie_Disorder_-_Shakshuka_cooked_at_home.jpg/500px-Liat_Portal_for_Foodie_Disorder_-_Shakshuka_cooked_at_home.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Shakshuka_cooked_at_home.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "chicken-katsu-rice": {
    "title": "Chicken katsu curry.jpg",
    "author": "DraftSaturn15",
    "licence": "CC0 1.0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Chicken_katsu_curry.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chicken_katsu_curry.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "chicken-biryani-one-pan": {
    "title": "Chicken biryani rice.jpg",
    "author": "Karan Jagdale",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Chicken_biryani_rice.jpg/500px-Chicken_biryani_rice.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chicken_biryani_rice.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "beef-lasagne": {
    "title": "Beef Lasagna - The Mad Hatter.jpg",
    "author": "Andy Li",
    "licence": "CC0 1.0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Beef_Lasagna_-_The_Mad_Hatter.jpg/960px-Beef_Lasagna_-_The_Mad_Hatter.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Beef_Lasagna_-_The_Mad_Hatter.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "pork-toad-hole": {
    "title": "Toad in the hole.jpg",
    "author": "Robert Gibert",
    "licence": "Public domain (author release)",
    "licenceUrl": "https://commons.wikimedia.org/wiki/File:Toad_in_the_hole.jpg",
    "url": "https://upload.wikimedia.org/wikipedia/commons/0/01/Toad_in_the_hole.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Toad_in_the_hole.jpg",
    "checked": "2026-12-08",
    "changes": "Previously colour-adjusted, sharpened and resized on Wikimedia Commons"
  },
  "mushroom-risotto": {
    "title": "-2019-12-22 Mushroom Risotto with onion and herbs finished with Parmesan and Mushroom, Trimingham.JPG",
    "author": "Kolforn (Wikimedia)",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/-2019-12-22_Mushroom_Risotto_with_onion_and_herbs_finished_with_Parmesan_and_Mushroom%2C_Trimingham.JPG/960px--2019-12-22_Mushroom_Risotto_with_onion_and_herbs_finished_with_Parmesan_and_Mushroom%2C_Trimingham.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:-2019-12-22_Mushroom_Risotto_with_onion_and_herbs_finished_with_Parmesan_and_Mushroom%2C_Trimingham.JPG",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "lunch-jackets-beans-cheese": {
    "title": "Baked potato with baked beans and cheese - The Verandah 2026-08-25.jpg",
    "author": "Andy Li",
    "licence": "CC0 1.0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Baked_potato_with_baked_beans_and_cheese_-_The_Verandah_2026-08-25.jpg/960px-Baked_potato_with_baked_beans_and_cheese_-_The_Verandah_2026-08-25.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Baked_potato_with_baked_beans_and_cheese_-_The_Verandah_2026-08-25.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "beef-bolognese": {
    "title": "Bolognese spaghetti.jpg",
    "author": "Linason Blessing",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Bolognese_spaghetti.jpg/500px-Bolognese_spaghetti.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Bolognese_spaghetti.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "jacket-potatoes": {
    "title": "Baked potato with baked beans and cheese - The Verandah 2026-08-25.jpg",
    "author": "Andy Li",
    "licence": "CC0 1.0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Baked_potato_with_baked_beans_and_cheese_-_The_Verandah_2026-08-25.jpg/960px-Baked_potato_with_baked_beans_and_cheese_-_The_Verandah_2026-08-25.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Baked_potato_with_baked_beans_and_cheese_-_The_Verandah_2026-08-25.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "chicken-adobo-rice": {
    "title": "Chicken Adobo with Rice.jpg",
    "author": "Rica Rentutar",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0/",
    "url": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Chicken_Adobo_with_Rice.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chicken_Adobo_with_Rice.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "beef-meatballs-spaghetti": {
    "title": "Pasta with meatballs.jpg",
    "author": "SPoposki",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://upload.wikimedia.org/wikipedia/commons/0/00/Pasta_with_meatballs.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pasta_with_meatballs.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "fish-pie-cheddar-mash": {
    "title": "Fish Pie.jpg",
    "author": "Atelier Joly",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "url": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Fish_Pie.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Fish_Pie.jpg",
    "checked": "2026-12-08",
    "changes": "Levels and sharpening adjusted on Commons"
  },
  "bakery-victoria-sponge": {
    "title": "-2016-10-16 Victoria sponge cake, Trimingham, Norfolk.JPG",
    "author": "Kolforn",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://upload.wikimedia.org/wikipedia/commons/d/da/-2016-10-16_Victoria_sponge_cake%2C_Trimingham%2C_Norfolk.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:-2016-10-16_Victoria_sponge_cake%2C_Trimingham%2C_Norfolk.JPG",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "breakfast-eggs-toast": {
    "title": "Scrambled eggs on toast - Floral Cafe 2026-02-25.jpg",
    "author": "Andy Li",
    "licence": "CC0 1.0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "url": "https://upload.wikimedia.org/wikipedia/commons/4/40/Scrambled_eggs_on_toast_-_Floral_Cafe_2026-02-25.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Scrambled_eggs_on_toast_-_Floral_Cafe_2026-02-25.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "lunch-leek-potato-soup": {
    "title": "Potato Leek Soup (4258747258).jpg",
    "author": "Vegan Feast Catering",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0/",
    "url": "https://upload.wikimedia.org/wikipedia/commons/2/26/Potato_Leek_Soup_%284258747258%29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Potato_Leek_Soup_(4258747258).jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "bakery-rosemary-focaccia": {
    "title": "A homemade rosemary focaccia baked in the United States.jpg",
    "author": "Gatorfan252525",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/A_homemade_rosemary_focaccia_baked_in_the_United_States.jpg/960px-A_homemade_rosemary_focaccia_baked_in_the_United_States.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:A_homemade_rosemary_focaccia_baked_in_the_United_States.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "bakery-soda-bread": {
    "title": "Soda bread.jpg",
    "author": "Heather \"Moria\"",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Soda_bread.jpg/960px-Soda_bread.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Soda_bread.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "bakery-lemon-drizzle": {
    "title": "-2010-01-31 Lemon drizzel cake, Trimingham, Norfolk (1).JPG",
    "author": "Kolforn (Wikimedia)",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/-2010-01-31_Lemon_drizzel_cake%2C_Trimingham%2C_Norfolk_%281%29.JPG/960px--2010-01-31_Lemon_drizzel_cake%2C_Trimingham%2C_Norfolk_%281%29.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:-2010-01-31_Lemon_drizzel_cake%2C_Trimingham%2C_Norfolk_(1).JPG",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  },
  "lamb-lancashire-hotpot": {
    "title": "Lancashire Hotpot square.jpg",
    "author": "Mike Fleming",
    "licence": "CC BY-SA 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "url": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Lancashire_Hotpot_square.jpg/500px-Lancashire_Hotpot_square.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lancashire_Hotpot_square.jpg",
    "checked": "2026-12-08",
    "changes": "No edits by this app"
  }
});
  function drinkPhoto(recipe,detail=false){
    const i=recipe.drinkIndex,asset=i<15?'smooth':'fizz';
    const position=(i%3)*50+'% '+Math.floor(i%15/3)*25+'%';
    const photo='<span role="img" aria-label="'+esc(recipe.title)+'" class="drink-image '+(detail?'drink-detail':'recipe-card-photo')+'" style="background-image:url(assets/'+asset+'.webp);background-position:'+position+'"></span>';
    return detail?'<figure class="recipe-photo-figure">'+photo+'<figcaption>AI serving suggestion. Garnishes are optional.</figcaption></figure>':photo;
  }
  function recipeCardPhoto(id){
    if(id.startsWith('drink-'))return drinkPhoto(recipeById(id));
    const selected=typeof id==='string'&&id.includes('~')?recipeById(id):null;
    if(selected?.household?.vegetarian&&!selected.household.meat)return '';
    const local = localRecipePhoto(selected?.sip&&baseMeal(selected).id||selected?.main?.id||selected?.household?.base||selected?.yorkshireBase||selected?.produceBase||id);
    return local ? `<img data-recipe-photo class="recipe-card-photo" src="${esc(local)}" alt="" loading="lazy" decoding="async" >` : stockPhoto(id,true);
  }
  function recipeDetailPhoto(recipe){
    if(recipe.drink)return drinkPhoto(recipe,true);
    if(recipe.main)return recipeDetailPhoto(recipe.main);
    if(recipe.household?.vegetarian&&!recipe.household.meat)return '';
    const generated = generatedRecipePhoto(recipe.household?.base||recipe.yorkshireBase||recipe.sundayRoast?.base||recipe.breakfast?.base||recipe.produceBase||recipe.id);
    if(generated)return `<figure class="recipe-photo-figure"><img data-recipe-photo class="recipe-detail-photo" src="${esc(generated)}" alt="${esc(recipe.household?'Serving suggestion for the base recipe':recipe.title)}" width="768" height="512"><figcaption><small>${esc(recipe.household?'Serving suggestion for the base recipe. '+generatedPhotoNote:generatedPhotoNote)}</small></figcaption></figure>`;
    if(stockRecipePhotos[recipe.id])return stockPhoto(recipe.id)+stockPhotoCredit(recipe.id);
    const local = localRecipePhoto(recipe.id);
    return local ? `<img data-recipe-photo class="recipe-detail-photo" src="${esc(local)}" alt="${esc(recipe.title)}" width="465" height="260">` : '';
  }
  function stockPhoto(id,card=false){
    const p=stockRecipePhotos[id];
    if(!p)return '';
    return `<img data-stock-photo="${esc(id)}" src="${esc(p.url)}" alt="${esc(p.title)} — serving suggestion" referrerpolicy="no-referrer" loading="lazy" decoding="async" style="${card?'position:absolute;inset:0;width:100%;height:100%;object-fit:contain':'display:block;max-width:100%;width:465px;height:auto;max-height:320px;object-fit:contain'}">`;
  }
  function stockPhotoCredit(id){
    const p=stockRecipePhotos[id];
    if(!p)return '';
    return `<small style="display:block;font-size:.75rem;line-height:1.4;margin:5px 0">Serving suggestion · <a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">${esc(p.author)} (photo source)</a> · <a href="${esc(p.licenceUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.licence)}</a>${p.changes==='No edits by this app'?'':' · '+esc(p.changes)}</small>`;
  }
  document.addEventListener('error',event=>{
    const image=event.target;
    if(image instanceof HTMLImageElement&&image.matches('[data-stock-photo],[data-recipe-photo]')){
      const figure=image.closest('figure');
      (figure||image).hidden=true;
      image.style.display='none';
    }
  },true);
  const recipeQuantity = window.cookRecipeQuantity;
  const recipeCost = window.CookRecipeCosts?.recipeCost ??
    ((recipe, portions) => recipe?.cost > 0 ? recipe.cost * portions / recipe.servings : null);
  const applianceProfile = window.CookAppliances;
  const householdMeals = window.CookHouseholdMeals;
  const chickenCuts = window.CookChickenCuts;
  const sundayRoasts = window.CookSunday;
  const cleanAppliances = value => applianceProfile?.normalise(value) ?? null;

  // Research-informed sauce add-ons never alter base ingredients, timed cooking tasks, or recipe status.
  const OPTIONAL_SAUCES=window.COOK_OPTIONAL_SAUCES||{};
  function sauceFor(r){return r&&OPTIONAL_SAUCES[r.chickenCut?.base||r.yorkshireBase||r.produceBase||r.id]||null;}
  function sauceIngredientsHtml(s,portions){
    return '<ul class="optional-sauce-ingredients">'+s.ingredients.map(i=>'<li><span>'+esc(i[0])+'</span><strong>'+ingredientAmount(i[1]*portions/4,i[2])+'</strong></li>').join('')+'</ul>';
  }
  function sauceShopButton(r,portions){
    return '<button class="btn btn-sm" type="button" data-action="sauce-add-shopping" data-id="'+esc(r.id)+'" data-portions="'+portions+'">Add sauce extras to shopping list</button>';
  }
  function renderRecipeSauceCard(r,portions){
    const s=sauceFor(r);if(!s)return '';
    return '<section class="optional-sauce-card"><h3>🍋 Fancy a sauce with that?</h3><strong>'+esc(s.name)+'</strong><p>'+esc(s.why)+'</p><p class="optional-sauce-small">Optional · About '+s.minutes+' minutes extra · Ingredients below are ADDITIONAL to the original recipe.</p><details><summary>Show sauce ingredients and steps</summary>'+sauceIngredientsHtml(s,portions)+'<ol class="optional-sauce-steps">'+s.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol><p><strong>Check:</strong> '+esc(s.check)+'</p><p class="optional-sauce-small">'+esc(s.safety)+'</p></details>'+'<p class="optional-sauce-status">Research-informed, awaiting kitchen test. Original recipe and cooking times are unchanged. Choose this option when adding the recipe to your planner so extras go on the shopping list.</p></section>';
  }
  function sauceEquipmentHtml(s){
    return s.equipment?.length?'<h4>Extra equipment for the sauce</h4><ul>'+s.equipment.map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul>':'';
  }
  function renderGuideSauceChoice(r,p){
    const s=sauceFor(r);if(!s)return '';
    return '<section class="optional-sauce-prompt"><h3>🍋 Fancy a sauce with that?</h3><p>'+esc(s.name)+' — '+esc(s.why)+'</p><label class="optional-sauce-label"><input type="checkbox" data-action="guide-sauce-toggle" '+(p.sauceEnabled?'checked':'')+'> Yes, show an extra guided sauce stage</label><p class="optional-sauce-small">The existing cooking times are unchanged. When part of a planned meal, sauce ingredients are included in your shopping list.</p>'+(p.sauceEnabled?sauceIngredientsHtml(s,guideServings)+sauceEquipmentHtml(s)+(guideDay?'<p class="optional-sauce-small">These extras are included in your planned shopping list.</p>':sauceShopButton(r,guideServings)):'')+'<p class="optional-sauce-status">Optional development add-on, not yet kitchen-tested. Planned sauce extras are recorded when you review what you used after cooking.</p></section>';
  }
  function renderGuideSauceStage(r,portions){
    const s=sauceFor(r);if(!s)return '';
    return '<section class="optional-sauce-card" id="guide-current-instruction"><div class="eyebrow">OPTIONAL SAUCE · EXTRA STAGE</div><h3>Make '+esc(s.name)+'</h3><h4>Ingredients needed for this step</h4>'+sauceIngredientsHtml(s,portions)+sauceEquipmentHtml(s)+'<p>'+esc(s.why)+'</p><p class="optional-sauce-small">About '+s.minutes+' minutes extra. Make this sauce at the indicated point, following the original recipe timers and doneness checks. Continue with the main cooking steps afterwards.</p><p class="optional-sauce-small"><strong>When to make it:</strong> '+esc(s.timingCue||'Prepare the sauce separately before the next main task.')+'</p>'+(guideDay?'':sauceShopButton(r,portions))+'<h4>Do this, in order</h4><ol class="optional-sauce-steps">'+s.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol><h4>Ingredients needed for this step</h4>'+sauceIngredientsHtml(s,portions)+'<div class="beginner-check"><strong>Check before serving</strong><p>'+esc(s.check)+'</p></div><p class="optional-sauce-small"><strong>Safety and allergens:</strong> '+esc(s.safety)+'</p><details><summary>Research references</summary>'+s.sources.map(url=>'<p><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">View pairing reference</a></p>').join('')+'</details><p class="optional-sauce-status">Research-informed, not kitchen-tested. Planned sauce ingredients are included in your final Pantry usage review.</p></section>';
  }
  const BEGINNER_TECHNIQUES={"dice": {"title": "Finely dice an onion", "actions": ["Trim the pointed top, halve through the root and peel. Put a half flat-side down on a stable board.", "Keep the root end intact. Cut lengthways towards it, stopping short, with fingertips tucked back.", "Cut across those strips into small cubes, about 5mm for a fine dice. Stop before the root and discard it."], "check": "Pieces are small and fairly even; the hard root and papery skin are removed.", "tools": ["Non-slip board", "Sharp knife"], "source": "https://www.bbcgoodfood.com/howto/guide/how-cut-onion"}, "slice-onion": {"title": "Slice an onion", "actions": ["Trim the pointed top, halve through the root and remove the skin.", "Rest each half on its flat side. Slice across into thin half-moons, keeping fingers curled away from the blade.", "Discard the root. Use the thickness in the recipe if it specifies one."], "check": "Slices are similar in thickness so they soften together.", "tools": ["Non-slip board", "Sharp knife"], "source": "https://www.bbcgoodfood.com/howto/guide/how-cut-onion"}, "garlic": {"title": "Peel and crush garlic", "actions": ["Separate the cloves and peel off the papery skin.", "Put peeled cloves into a garlic press and squeeze into a small bowl. Scrape the crushed garlic off with a spoon.", "Without a press, hold a peeled clove on a board and chop into very small pieces, keeping fingers away from the blade."], "check": "No skin remains; the garlic is a soft paste or very fine pieces.", "tools": ["Garlic press or knife", "Board", "Small bowl"], "source": null}, "pepper": {"title": "Deseed a pepper", "actions": ["Wash the pepper and place it on a stable board.", "Cut it into quarters around the centre. Remove the stalk, seeds and pale inner ribs.", "Lay each piece flat. Cut into the strips or cubes stated in the recipe."], "check": "No stalk or seeds remain; pieces are evenly cut.", "tools": ["Non-slip board", "Knife"], "source": null}, "potato-prep": {"title": "Prepare potato pieces", "actions": ["Wash the potatoes. Remove peel with a vegetable peeler if the recipe says to peel.", "Cut a small flat face so each potato rests securely on the board.", "Cut into the size stated in this action. Similar-size pieces cook more evenly; keep fingers tucked back."], "check": "Pieces match the stated size, without large chunks mixed with tiny ones.", "tools": ["Peeler", "Board", "Knife"], "source": "https://www.bbcgoodfood.com/recipes/best-ever-creamy-mashed-potatoes"}, "potato-boil": {"title": "Boil potatoes", "actions": ["Use a saucepan large enough for the potatoes and water without filling it to the rim.", "For raw potato chunks, start in cold water covering them by about 2cm. Bring to a boil, then lower the heat to a steady, gentle bubble.", "Start the cooking reminder when the water is simmering. At the stated time, lift out a piece with a spoon and test it with a fork."], "check": "For mash, a fork should slide into the centre easily. If it meets firm resistance, cook longer and check again.", "tools": ["Saucepan", "Spoon", "Fork"], "source": "https://www.bbcgoodfood.com/recipes/best-ever-creamy-mashed-potatoes"}, "mash": {"title": "Mash cooked potatoes", "actions": ["Drain fully and return potatoes to the warm pan off the heat. Let excess steam escape for the time stated.", "Press down repeatedly with a potato masher, moving around the pan until lumps break up.", "Work in the butter or milk specified by this recipe. Do not use a blade blender, which can make potatoes gluey."], "check": "There are no firm potato lumps and no pool of cooking water.", "tools": ["Colander", "Potato masher", "Heatproof spoon"], "source": "https://www.bbcgoodfood.com/recipes/best-ever-creamy-mashed-potatoes"}, "drain": {"title": "Drain hot food", "actions": ["Put a heat-safe colander securely in the sink and clear the area first.", "Use dry oven gloves if handles are hot. Carry the pan with both hands and pour slowly, keeping your face and hands away from the steam.", "Let excess water drain. If this action asks for cooking water to be saved, scoop it into a heatproof jug before draining."], "check": "The food is drained; any cooking water needed later has been saved.", "tools": ["Heat-safe colander", "Dry oven gloves", "Heatproof jug if needed"], "source": null}, "pasta": {"title": "Boil pasta", "actions": ["Use a large saucepan with enough water for the pasta to move freely and space below the rim. Bring water to a full boil before adding dry pasta.", "Stir after adding it so the pieces separate. Start the cooking time on the packet; use a shorter time only where this recipe says so.", "Lift out one piece carefully, cool it before tasting and check the centre. Save water before draining if the recipe needs it."], "check": "The pasta has the texture asked for and no hard, chalky centre.", "tools": ["Large saucepan", "Spoon", "Colander"], "source": "https://www.bbcgoodfood.com/howto/guide/how-cook-pasta"}, "rice": {"title": "Cook plain rice from its packet", "actions": ["Read the packet for the rice type you have: measure the listed water for your scaled dry rice amount. Do not guess the water from the number of people.", "Use the lid position and heat in those instructions. If it says absorption method, bring to the boil, cover and reduce heat as directed.", "At the packet time, test a cooled grain. Drain or rest exactly as the packet says. This plain-rice method is not for rice already cooking in this recipe’s sauce."], "check": "A grain is tender with no hard centre; any required resting time is complete.", "tools": ["Saucepan and lid", "Measuring jug", "Fork"], "source": "https://www.bbcgoodfood.com/howto/guide/how-make-sticky-rice"}, "soften": {"title": "Soften vegetables in a pan", "actions": ["After adding the vegetables, spread them across the pan with a heatproof spoon.", "Stir across the bottom regularly so the same pieces do not stay against the hot surface.", "Onions soften when the pieces look more see-through and bend easily. If the edges darken before the pieces soften, lower the heat a little."], "check": "Onion looks more translucent and bends easily; other vegetables have softened as this action describes.", "tools": ["Pan named in the action", "Heatproof spoon"], "source": null}, "brown-mince": {"title": "Brown mince", "actions": ["Spread mince across the pan and break big clumps with a wooden spoon or spatula.", "Leave it briefly against the pan to colour, then turn and break it up again. Repeat until no large raw clumps remain.", "Browning develops flavour; continue with the full recipe and its final cooking check."], "check": "There are browned patches and small separated pieces. Colour alone does not establish safe cooking.", "tools": ["Frying pan or casserole", "Wooden spoon or spatula"], "source": null}, "brown-pieces": {"title": "Brown meat in batches", "actions": ["Place meat carefully in the heated pan in a single layer. If pieces overlap heavily, cook in batches.", "Let the underside colour before turning with tongs. Do not continually shuffle the pieces or crowd the pan.", "Transfer only where this action directs. A browned outside does not mean the centre is cooked."], "check": "Pieces have browned surfaces. They still need the recipe’s remaining cooking and doneness check.", "tools": ["Pan named in the action", "Tongs", "Plate"], "source": null}, "mushrooms": {"title": "Brown mushrooms", "actions": ["Spread mushrooms in a wide pan in one layer; use batches if crowded.", "Let released moisture evaporate. Turn the mushrooms so another side touches the pan.", "If they are swimming in liquid, keep cooking until it reduces before expecting browning."], "check": "Mushrooms have golden edges rather than sitting in a puddle.", "tools": ["Wide frying pan", "Heatproof spoon"], "source": null}, "simmer": {"title": "Keep a gentle simmer", "actions": ["Once the liquid starts bubbling, lower the hob heat.", "Look for small bubbles breaking the surface slowly, rather than a violent rolling boil.", "Keep the lid on or off as this action states. Stir along the bottom when asked so thick sauce does not stick."], "check": "The liquid bubbles gently. It is not spitting vigorously or catching on the pan base.", "tools": ["Saucepan or casserole", "Heatproof spoon"], "source": null}, "reduce": {"title": "Thicken by reducing", "actions": ["Leave the lid off when the action says to reduce uncovered.", "Keep a gentle bubble and stir across the base and corners as liquid evaporates.", "Stop at the consistency described; lower heat if the sauce starts sticking before it thickens evenly."], "check": "The sauce is thicker and clings as the recipe describes, without burnt patches.", "tools": ["Pan named in the action", "Heatproof spoon"], "source": null}, "roux": {"title": "Cook flour into a sauce base", "actions": ["Stir the flour into the melted butter or fat with a spoon, reaching the edges of the pan.", "Keep stirring for the stated time until the flour is moistened and forms a smooth paste.", "For a white sauce, keep it pale: lower heat if it starts to brown. Add liquid only at the next instructed stage."], "check": "There are no patches of dry flour in the paste.", "tools": ["Saucepan", "Heatproof spoon"], "source": "https://www.bbcgoodfood.com/recipes/white-sauce"}, "milk-sauce": {"title": "Add liquid without lumps", "actions": ["Add a small splash of the measured milk or stock first.", "Whisk that splash into the mixture until smooth before pouring in more. Keep adding small splashes until you have used the amount given in the step.", "Sweep the whisk around the base and sides to catch any dry flour or lumps."], "check": "The sauce is smooth, with no visible flour lumps.", "tools": ["Saucepan", "Whisk", "Measuring jug"], "source": "https://www.bbcgoodfood.com/recipes/white-sauce"}, "spinach": {"title": "Wilt spinach", "actions": ["Add washed, drained leaves in handfuls if they do not fit at once.", "Turn the leaves through the hot sauce or pan with a spoon until they shrink, then add the next handful.", "Wilted leaves look soft and take up much less room in the pan. Follow the time and other checks in the task before moving on."], "check": "Leaves have collapsed and are tender, with no stiff raw clumps.", "tools": ["Pan named in the action", "Spoon"], "source": null}, "scramble": {"title": "Fold eggs gently as they set", "actions": ["Keep the heat low enough that the eggs do not sizzle hard.", "Use a spatula to sweep the pan base and fold the setting egg from the edges towards the middle.", "Repeat slowly. For the fully set result in this recipe, stop once no liquid egg remains; serve promptly."], "check": "Soft curds have formed and there is no pool of liquid egg.", "tools": ["Non-stick frying pan", "Silicone spatula"], "source": "https://www.bbcgoodfood.com/howto/guide/how-make-scrambled-eggs"}, "whisk": {"title": "Whisk together", "actions": ["Hold the bowl steady on a non-slip surface.", "Move a fork or whisk briskly through the mixture, reaching the edges of the bowl.", "Pause to check for unmixed streaks, then continue until the consistency stated in the action is reached."], "check": "Ingredients are evenly combined, without separate streaks.", "tools": ["Bowl or jug", "Whisk or fork"], "source": null}, "fold": {"title": "Fold without knocking out the air", "actions": ["Use a large spoon or flexible spatula and keep the bowl steady.", "Cut down through the middle, sweep along the bottom and lift the mixture over itself.", "Turn the bowl slightly and repeat just until the dry streaks disappear. Avoid vigorous beating."], "check": "The mixture is combined without pockets of dry flour.", "tools": ["Mixing bowl", "Large spoon or spatula"], "source": "https://www.bbcgoodfood.com/howto/guide/guide-successful-cakes"}, "cream": {"title": "Cream butter and sugar", "actions": ["Use softened butter, not melted butter, in a deep bowl.", "Beat with sugar using an electric whisk, starting slowly to avoid scattering it.", "Stop and scrape the bowl sides with a spatula, then beat again until paler and fluffier."], "check": "The mixture is lighter in colour and texture, rather than dense lumps of butter.", "tools": ["Deep bowl", "Electric whisk or wooden spoon", "Spatula"], "source": "https://www.bbcgoodfood.com/technique/how-cream-butter-and-sugar"}, "rub": {"title": "Rub cold butter into flour", "actions": ["Put cold butter cubes into the flour in a wide bowl.", "Lift small amounts between your fingertips and rub gently, letting the mixture fall back into the bowl.", "Continue until the large butter pieces disappear. Do not squeeze into a dough unless the next action asks you to."], "check": "The mixture resembles the crumb texture stated in the recipe.", "tools": ["Mixing bowl", "Clean, dry hands"], "source": null}, "knead": {"title": "Knead yeast dough", "actions": ["Put the dough on the work surface prepared as the recipe states.", "Hold one end, stretch the other away with the heel of your hand, then fold it back over itself.", "Turn and repeat for the time stated. Keep the dough workable rather than adding lots of extra flour."], "check": "Dough feels smoother and more elastic. Use this for yeast bread, not scone or soda-bread dough.", "tools": ["Clean work surface", "Mixing bowl"], "source": "https://www.bbcgoodfood.com/videos/knead-dough"}, "prove": {"title": "Let yeast dough rise", "actions": ["Cover the bowl or tin as directed so the dough surface does not dry out.", "Leave it in a comfortably warm place, away from direct heat. A hot oven can damage the yeast.", "Check its size as well as the time: a cool kitchen can make the rise slower."], "check": "The dough has expanded to the size described, usually about doubled for its first rise.", "tools": ["Bowl or tin", "Clean cover"], "source": "https://www.bbcgoodfood.com/howto/guide/how-knead-dough"}, "coat": {"title": "Coat with flour, egg and crumbs", "actions": ["Set the coating bowls side by side in the order named in the action.", "Lift each piece through the coatings, allowing loose flour or extra egg to fall back before the next coating.", "Press crumbs gently onto the surface. Keep raw-food utensils separate and discard coatings that have touched raw meat."], "check": "The pieces are evenly coated; coatings used on raw food are not reused.", "tools": ["Shallow bowls", "Tongs", "Separate raw-food area"], "source": null}, "shape": {"title": "Shape evenly sized pieces", "actions": ["Divide the mixture into equal portions so one piece is not much thicker than another.", "Shape with clean hands or utensils as the action describes; keep the stated thickness.", "If the recipe asks for chilling, complete that stage before cooking rather than adding extra flour by guesswork."], "check": "Pieces are a similar size and thickness.", "tools": ["Board or tray", "Clean hands or utensils"], "source": null}, "roast": {"title": "Use the oven safely", "actions": ["Use the oven setting printed in this action. Let it finish preheating before the food goes in.", "Arrange the dish or tray on a suitable shelf with space around it for hot air.", "Use dry oven gloves to turn or remove hot cookware. Check the centre as instructed; a brown surface alone is insufficient."], "check": "The specific texture and doneness checks in this action are satisfied.", "tools": ["Oven-safe tray or dish", "Dry oven gloves"], "source": null}, "blend": {"title": "Blend hot soup carefully", "actions": ["Take the pan off the heat and set it on a stable surface.", "For a stick blender, keep the blade head submerged before switching on. Move slowly; switch off before lifting it out.", "If using a jug blender instead, follow its hot-liquid instructions and capacity limit; do not seal hot soup in an unsuitable closed blender."], "check": "The soup has the smoothness described, without large unblended pieces.", "tools": ["Stick blender or suitable jug blender", "Stable pan"], "source": null}, "probe": {"title": "Check the centre with a thermometer", "actions": ["Insert a clean food probe into the thickest part or centre, avoiding the pan and any bone.", "For food requiring thorough cooking, check the temperature-and-time combination stated here, such as 75°C maintained for 30 seconds.", "If it is below the requirement, cook longer. Clean the probe before checking again."], "check": "The required centre temperature has been maintained for the full stated time.", "tools": ["Clean food thermometer"], "source": "https://www.food.gov.uk/safety-hygiene/cooking-your-food"}, "marinate": {"title": "Keep raw marinade separate", "actions": ["Coat the raw food in the measured marinade and cover it.", "Keep it refrigerated during the stated standing time. Use clean utensils for salad and cooked food.", "A sauce portion meant for serving must be reserved before raw meat touches the marinade. Discard raw marinade unless the recipe explicitly cooks it safely."], "check": "The marinade time is complete and serving sauce has not contacted raw food.", "tools": ["Covered container", "Fridge", "Separate utensils"], "source": "https://www.food.gov.uk/safety-hygiene/cooking-your-food"}, "mix": {"title": "Combine without crushing", "actions": ["Use a bowl or pan large enough for the ingredients to move without spilling.", "Lift the mixture from the bottom and turn it over gently with a spoon.", "Repeat until evenly distributed; avoid pressing soft beans, fish or cooked vegetables into a paste unless instructed."], "check": "Ingredients are evenly distributed or coated.", "tools": ["Bowl or pan", "Large spoon"], "source": null}, "chill": {"title": "Chill until the stated stage", "actions": ["Cover the food or container as this action specifies.", "Put it in the fridge for the stated time, leaving it there until needed.", "For dough or patties, check that they have firmed enough to handle; keep chilled foods refrigerated rather than on the counter."], "check": "The stated chilling time and texture check are complete.", "tools": ["Covered container or tray", "Fridge"], "source": null}, "taste": {"title": "Adjust seasoning at the end", "actions": ["Only taste when the food is cooked and safe to eat; use a clean spoon.", "Start with one small pinch of salt or ground black pepper. If the step calls for lemon or lime, start with a small squeeze.", "Stir and taste again after each addition. It’s easy to add a little more and hard to take out once it’s mixed in.", "If a sauce is thin, let it thicken as the recipe directs before adjusting the flavour."], "check": "The flavour is balanced to your taste and the food is safely cooked.", "tools": ["Clean tasting spoon"], "source": null}, "cool": {"title": "Cool before the next action", "actions": ["Put the tin, tray or food on a heat-safe surface or rack as directed.", "Wait for the stated time and texture; a warm cake may melt its filling, and hot mash can be difficult to shape.", "Do not rush by handling a hot tin or sealing a steaming bake in a storage container."], "check": "The food is cool enough for the next action, not merely cool on the surface.", "tools": ["Cooling rack or heat-safe surface"], "source": null}, "grate": {"title": "Grate safely", "actions": ["Put the grater on a stable board and hold its handle firmly.", "Use the fine or coarse face specified in the ingredient note.", "Move the food against the grater with fingers clear of its teeth; stop before the remaining piece becomes too small to hold."], "check": "The grated pieces match the texture requested.", "tools": ["Grater", "Board", "Bowl"], "source": null}, "canned-beans": {"title": "Drain and rinse canned beans", "actions": ["Put a sieve over the sink and open the listed commercially canned, ready-cooked beans.", "Tip them into the sieve, let the liquid drain and rinse with cold running water.", "Shake gently until most water has drained. Keep any liquid only if this recipe explicitly asks for it."], "check": "The beans are rinsed and drained, without changing the listed number of tins.", "tools": ["Sieve", "Can opener"], "source": null}, "couscous": {"title": "Hydrate instant couscous", "actions": ["Weigh the couscous into a heatproof bowl. Read its packet for the liquid-to-couscous ratio and standing time.", "Measure that amount of freshly boiled water or the stock this recipe specifies. Pour carefully over the grains and cover the bowl.", "When the standing time ends, lift the cover away from your face and use a fork to separate the grains."], "check": "Grains are fluffy and tender, without a hard centre or a pool of unabsorbed liquid.", "tools": ["Heatproof bowl", "Measuring jug", "Cover", "Fork"], "source": "https://www.bbcgoodfood.com/videos/techniques/how-cook-couscous-video"}, "peas": {"title": "Cook frozen peas", "actions": ["Read the pea packet for its cooking method and time.", "If boiling, bring water to the boil first, add the measured peas and cook for the packet time; if this recipe cooks them in sauce, keep them in that sauce for the required time.", "Check peas are hot through. Drain separately boiled peas using a colander before serving or adding to the dish."], "check": "The peas have completed their packet cooking time and are hot through.", "tools": ["Saucepan or sauce pan already in use", "Colander if boiling separately"], "source": null}, "noodles": {"title": "Cook noodles using their own packet", "actions": ["Read the packet: some noodles need boiling, others soaking, and ready-to-wok types are different.", "Use the water temperature, method and time printed for your type. Separate gently with a fork or tongs as they soften.", "Check a cooled strand for the requested texture and drain if the packet says to. Reserve water first if this recipe needs it."], "check": "Noodles are tender with no hard middle and are not breaking into mush.", "tools": ["Saucepan or heatproof bowl", "Tongs", "Colander if required"], "source": null}, "gnocchi": {"title": "Cook gnocchi", "actions": ["Use the packet method for the gnocchi you have; do not assume chilled, dried and frozen types behave the same.", "For boiled gnocchi, add them carefully to simmering water and use the packet time and floating cue together.", "Save cooking water first if required, then lift out or drain gently so the dumplings keep their shape."], "check": "Gnocchi have completed their pack method and are tender at the centre.", "tools": ["Saucepan", "Slotted spoon or colander", "Heatproof jug"], "source": null}, "line-tin": {"title": "Grease or line a baking tin", "actions": ["Use the size and type of tin stated in the recipe.", "Where greasing is requested, wipe a thin coating of the measured butter or oil over the base and sides.", "Cut baking paper to fit the base or to cover the tin as directed. Use baking parchment, not ordinary writing paper."], "check": "The tin matches the stated dimensions and the required surfaces are lined or greased.", "tools": ["Baking tin", "Baking parchment", "Scissors"], "source": null}, "pat-dry": {"title": "Blot the surface dry", "actions": ["Keep raw food on its separate preparation surface.", "Press clean kitchen paper lightly against the wet surface, lifting it away rather than rubbing aggressively.", "Discard used paper and wash hands before touching ready-to-eat foods. Do not wash raw meat or poultry."], "check": "Visible surface moisture has been blotted away without contaminating clean food or equipment.", "tools": ["Kitchen paper", "Separate raw-food surface"], "source": "https://www.food.gov.uk/safety-hygiene/avoiding-cross-contamination"}, "seal-pastry": {"title": "Seal a pastry edge", "actions": ["Leave the pastry border clear of filling.", "Brush the border with the egg wash listed in the recipe, then lay the lid over it without trapping a large pocket of air.", "Press the edges together with a fork. Make a steam slit only where the recipe requests one."], "check": "Pastry edges are joined, the filling is enclosed and the stated steam vent is open.", "tools": ["Pastry brush", "Fork", "Baking tray"], "source": null}, "shred": {"title": "Shred cooked chicken", "actions": ["Use a clean board and two clean forks after the chicken has been cooked through.", "Hold a piece steady with one fork and pull with the other along the grain to separate thin strands.", "Keep fingers clear of hot meat. Return it to the hot broth or dish when the next action says to."], "check": "Chicken is in bite-size shreds; clean utensils have been used.", "tools": ["Clean board", "Two forks"], "source": null}};
Object.assign(BEGINNER_TECHNIQUES,{
 'garlic-chop':{title:'Finely chop garlic',actions:['Peel the cloves and put them on a stable board.','Keep fingertips tucked back. Slice the clove, cut across the slices and chop into fine even pieces.','Scrape the pieces into a small bowl with a spoon, ready for the recipe.'],tools:['Stable board','Sharp knife'],source:null},
 'onion-wedges':{title:'Cut onion wedges',actions:['Trim the dry top, halve through the root and peel away the papery skin. Keep a small, clean root section attached.','Rest each half flat-side down on a stable board. Cut through the root into the number of wedges in the recipe, keeping fingers tucked back.','Remove any dirty or tough root fragments while leaving enough to hold the layers together for roasting.'],check:'Even wedges stay together at the root.',tools:['Stable board','Sharp knife'],source:'https://www.bbcgoodfood.com/howto/guide/how-cut-onion'},
 'spring-onion':{title:'Prepare spring onions',actions:['Wash under running water, removing any grit between the leaves. Remove tired outer leaves and tops.','Trim off the roots. Lay the onions on a stable board and slice across into even rings with fingertips tucked back.','Keep the white and green parts separate if the recipe uses them at different times.'],check:'Clean, even rings with roots removed.',tools:['Stable board','Sharp knife'],source:null}
});
// The beginner guide uses explicit task records. Original recipe methods remain available.
function guideTasks(r){
 // The optional sauce is a separate opt-in stage; never rewrite or insert into original tasks.
 return r.beginnerTasks||r.steps.map((instructions,sourceStage)=>({instructions,sourceStage,title:'Cooking task',uses:[],skills:[],tools:[],check:null}));
}
function guideTaskCount(r){return guideTasks(r).length;}
function currentBeginnerTask(r,index){return guideTasks(r)[index];}
// Timing exceptions describe a transition, not an extra cooking duration.
// Keep these tied to the selected method. Do not infer parallel work from a timer alone.
const cookingTransitions = {
 'beef-cumin-patties-tomato-rice':{
  0:'Chill the shaped patties and clean up before starting the rice.',
  1:'Move on as soon as you start the 15-minute rice timer. Leave it running. Start frying when it shows 6 minutes left.',
  2:'Keep both timers running. Serve only after the rice has rested and is tender and every patty has passed the cooking check.'
 },
 'sweet-potato-peanut-stew':{
  6:'Move on now to check the rice packet. The stew has about 23–25 minutes left, including the kale. Time the rice to finish alongside it.',
  7:'When the second 15-minute stew timer ends, add the kale even if the rice is still cooking. Keep the rice timer running.'
 },
 'shepherds-pie':{6:'Switch off the frying pan. Check the potatoes at the reminder and drain once tender.',7:'Wait for the 2-minute steam-drying timer before mashing.',12:'Move on now to top the filling with mash. Bake after adding the topping.'},
 'lamb-tagine':{6:'Move on as soon as the 75–90 minute simmer starts. The next task shows how to stop the sauce sticking.',7:'Keep checking and stirring during the 75–90 minute simmer. Add chickpeas only when the lamb is very tender.'},
 'pesto-chicken':{2:'Check the pasta at its packet time. Once tender, move on to save some water before draining.'},
 'chicken-roast':{5:'Move on now. Keep the clean glaze separate for the last 5 minutes of roasting.',6:'Quarter the onions now. Wait for the first 20-minute roast to finish before adding the chicken and onions.',9:'Finish the remaining roast time. Start resting only after the chicken passes the cooking checks.'},
 'salmon-traybake':{5:'Wait for the fish timer. Check the salmon and potatoes after 12 minutes of roasting together. Allow longer if needed.'},
 'beef-pepper-skillet':{1:'Move on now while the noodles cook. Pause the prep to check the noodles at their packet time.',2:'Drain at the packet time, once the noodles are tender. Finish any remaining prep before frying.'},
 'mushroom-risotto':{2:'Move on with 30 seconds left in the 6–7 minute onion cooking time. The garlic cooks within that time.',6:'Read the next task now in case the stock runs out. Keep adding liquid and stirring for 18–22 minutes.',7:'Move on when the rice is creamy with a slight bite, about 18–22 minutes in total.'},
 'ginger-pork-noodles':{4:'Move on after 3–4 minutes of stir-frying. Add ginger and garlic for the last minute of the 4–5 minutes.'},
 'lentil-cottage-pie':{2:'Move on now while the potatoes simmer. Check them with a fork after 15 minutes.',5:'Start the mash as soon as the potatoes are tender. Stir the filling while it simmers for 10–12 minutes.',6:'Wait until the carrots are tender and the filling is thick enough to leave a trail. Then assemble the pie.'},
 'lentil-bolognese':{5:'Move on now for the stirring instructions. Keep the sauce simmering for 20–25 minutes.',6:'Read the spaghetti packet now. Start cooking it when that much time remains on the sauce, allowing time to boil the water.'},
 'three-bean-chilli':{8:'Simmer for 12 minutes before adding beans. Check the rice packet now so the rice can finish with the next 10–12 minute simmer.',9:'Cook the beans for 10–12 minutes until piping hot. Time the rice to finish alongside them, then season the chilli.',10:'If the rice is already cooking, check its timer now. Otherwise start it straight away and keep the chilli hot.'},
 'broccoli-cheddar-pasta-bake':{1:'Set the pasta time to the packet time minus 2 minutes. Move on when 4 minutes remain on that shortened timer.',2:'Start the sauce while the broccoli cooks if you have a separate pan. Drain the pasta and broccoli when the 4 minutes are up.'},
 'chicken-chorizo-jambalaya':{7:'Move on once the chicken passes the check and the rice is tender. Only give firm rice the extra 5 minutes.'},
 'chicken-souvlaki-pittas':{1:'Start the salad now while the chicken marinates in the fridge for at least 30 minutes.',5:'Wait until the oven is hot and the chicken has marinated for at least 30 minutes before transferring it to the tray.',7:'Turn once as directed. Move on at 20 minutes to check the chicken. Cook longer if needed before resting.',9:'Warm the pittas now while the chicken rests. Give it the full 5 minutes before serving.'},
 'lunch-jackets-beans-cheese':{4:'Move on when about 10 minutes remain on the 60–75 minute bake. Larger potatoes may need longer.',5:'Once the cheese is grated, start heating the beans with about 5–8 minutes left on the potatoes.',6:'After 5–8 minutes, check the beans are steaming hot. Check the potatoes at the end of the bake before splitting them.'},
 'dinner-sausage-veg-traybake':{5:'Wait until the potatoes have had their full 15-minute head start before taking the tray out.'},
 'breakfast-berry-overnight-oats':{1:'Move on now to refrigerate the covered oats. The 8-hour wait starts in the fridge.'},
 'beef-burgers-wedges':{1:'Move on as soon as the wedges go in. Make the burgers and allow their full 15-minute chill while the wedges roast.'},
 'sausage-mash-beans':{2:'Start the beans when the potatoes are nearly tender, about 4–5 minutes before you expect to mash. Keep the potatoes simmering.'},
 'lamb-keema-peas':{6:'Keep stirring the keema. Add the peas once the keema has simmered for 20 minutes. Check the rice separately at its packet time.'},
 'chicken-root-veg-dumpling-stew':{2:'Wait for the first 20-minute simmer to finish and check the chicken. Only then add the dumplings and start their separate timer.'},
 'pork-apple-meatballs':{7:'Move on now to dice the apple. Wait until the meatballs have simmered for 11 minutes before adding it.'},
 'jerk-chicken-rice-beans':{3:'Move on now to rinse the beans. Fold them in only after the 15-minute covered simmer, once the rice is nearly tender.',4:'Heat the beans for 5 minutes, then rest the rice covered for 5 minutes off the heat. Check the chicken before serving.'},
 'slow-chicken-apricot':{5:'Choose your side now. Start wedges with about 45 minutes left on LOW, or mash with 30 minutes left. Check the chicken at the end.'},
 'chicken-adobo-rice':{4:'Start the 25-minute covered simmer. Check the rice packet now and time it to finish after the extra 5–10 minutes uncovered. Check the chicken too.'},
 'lamb-rogan-josh-rice':{1:'Move on with about 15 minutes left on the lamb simmer. Start earlier if your rice packet needs longer. Check the lamb is tender.'},
 'chicken-mustard-leek-skillet':{0:'Start the chicken as soon as the potatoes are boiling. Come back after 12 minutes to check the potatoes before mashing.'},
 'peri-peri-chicken-wedges':{0:'Prepare the chicken now. Put its tray in about 10 minutes after the wedges so both can finish together. Turn the wedges halfway.'},
 'chicken-pesto-tomato-melts':{0:'Prepare the chicken now. Put it in with about 25–28 minutes left on the potatoes, allowing for the topping stage.'},
 'salt-pepper-chicken-wedges':{0:'Move on now to prepare the chicken. Turn the wedges halfway through the 35–40 minute bake.'},
 'peppercorn-steak-rosemary-chips':{0:'Turn the chips halfway through the bake. Move on when about 12 minutes remain on the chips timer.'},
 'cheeseburger-jacket-potatoes':{0:'Move on with about 20 minutes left on the potatoes. Check the centres are soft before filling them.',1:'Once the topping is cooked, check the potatoes. Fill only when they are soft through the centre.'},
 'lamb-carrot-parsnip-dumpling-stew':{0:'Move on with about 10–15 minutes left on the 75–85 minute simmer to prepare the dough.',1:'Wait until the lamb is tender and its simmer is complete. Only then put the dumplings in.'},
 'pork-cabbage-pan-dumplings':{1:'Move on once the dough has rested for 20 minutes in total and the filling is ready.'},
 'creamy-sausage-leek-macaroni':{0:'Start the pasta while the sausages cook. Keep turning the sausages and check them before slicing.'},
 'hob-macaroni-cheese':{0:'Start the sauce in a second pan as soon as the macaroni is cooking. Return to drain it at the packet time.'},
 'pork-pulled-sliders':{2:'Make the slaw while the pork roasts and chill it. Check the liquid at 2 hours. Leave 4–5 hours for the roast and check it pulls apart.'}
};

function plannedHandoff(recipe,index,task,next){
 const id=recipe.chickenCut?.base||recipe.produceBase||recipe.id;
 if(task.handoff)return task.handoff;
 const custom=cookingTransitions[id]?.[index];
 if(custom)return custom;
 const a=task.title,b=next.title,s=task.instructions;
 if(/^Prepare the dumpling dough during the simmer/.test(a))return 'Wait for the 10-minute simmer to finish. Check the meat before adding the dough.';
 if(/^Prepare the dumplings/.test(a)&&/^Add and steam/.test(b))return 'Leave the dough in the bowl until the first 20-minute simmer ends and the stew passes its checks.';
 if(recipe.sundayRoast){
  if(/^Set up/.test(a))return 'Check the pack timings for the meat and sides now. Start roasting once the oven reaches the pack temperature.';
  if(/^Part-boil/.test(a))return 'After 8 minutes of boiling, check the edges are soft. Drain and let the steam escape before roasting.';
  if(/^Check and rest/.test(b))return 'Go to the meat check when the roast timer ends. Keep tracking the sides separately.';
  if(/^Carve/.test(b))return 'Wait for the full meat rest and check all the sides are hot and ready before carving.';
  if(/^Warm the Yorkshire/.test(b))return 'Once the meat passes its checks, start its rest. Put the puddings in when their packet baking time remains before serving.';
  if(/^Check and rest/.test(a))return 'Once the meat passes its checks, start its rest. Use the resting time to finish the sides before carving.';
  if(/^Bake the stuffing|pigs in blankets/i.test(b))return 'Check the pack now. Count back its cooking time from serving and start then, keeping the roast timer running.';
  if(/^Warm the Yorkshire/.test(a)&&/^Boil/.test(b))return 'Boil the water now. Start the veg when its cooking time remains before serving. Check the puddings at their pack time.';
 }
 if(id.startsWith('breakfast-full-english')||id.startsWith('breakfast-veggie-cooked')){
  if(/^Check your quantities/.test(a))return /^Slice the mushrooms/.test(b)?'Prepare and slice the vegetables now, before handling raw meats. The oven can preheat while you do this. Wait until it reaches the required setting before loading meat.':'Get the equipment ready now. Wait for any required preheating before putting food in.';
  if(/^Cook the sausages/.test(a)&&/preheated oven/.test(s)&&/^Cook the bacon/.test(b)&&/frying pan/.test(next.instructions))return 'Keep the sausages cooking and turn them halfway. Start bacon with about 10–12 minutes left on the sausage timer, allowing extra time for batches. Once the bacon is cooking, move to vegetables in a separate clean pan if space allows; keep both meat timers running.';
  if(/^Slice the mushrooms/.test(a)&&currentBeginnerTask(recipe,index-1)?.whileCooking?.includes('10 minutes remain'))return 'Start frying the vegetables with about 10 minutes left on the sausage timer.';
  if(/^Fry the eggs/.test(a))return 'Check the whites are set after 3–5 minutes. For firm yolks, allow the extra 1–2 minutes after flipping. Then move on.';
 }
 if(task.whileCooking)return '';
 if(/^Cook (?:the )?(?:rice|spaghetti|pasta)\b/i.test(b)&&/\b(?:simmer|braise|LOW|switch to HIGH)\b/i.test(s)&&!/^Bring a large pan/.test(a)){
  return 'Check the '+(/rice/i.test(b)?'rice':'pasta')+' packet now. Start it when that much cooking time remains on the main dish. Allow time to boil the water first.';
 }
 if(a==='Cook the rice'&&/^Finish and serve/.test(b))return 'Wait for the packet time and check the rice is tender. Serve once the main dish also passes its checks.';
 if(a==='Cook the rice'&&index<=2)return 'Start the rice timer using the packet time. Begin the next task straight away and return when the timer sounds.';
 if(b==='Boil potatoes'&&/^(Cook on LOW|Finish the sauce)$/.test(a))return 'Get the water heating now if you are finishing the sauce. Aim to have the potatoes boiling with about 20 minutes left on the cooker timer.';
 if(a==='Cook on LOW'&&b==='Prepare the bread')return 'Prepare the bread near the end of the slow cook. Check the dish when the LOW timer ends before serving.';
 if(a==='Start the broth')return 'Bring the broth to a simmer. Give it 8 minutes at a gentle bubble before moving on.';
 if(a==='Cook the filling'&&/final minute/.test(s))return 'Add the garlic during the last minute, then check the filling as directed before moving on.';
 return '';
}

function stageAdvice(recipe,task,next){
 const s=task.instructions||'',a=task.title||'', check=(task.check||'').split(/[.;]/)[0].trim();
 const finish=!next;
 const go=finish?'Finish':'Move on';
 if(/^Add and steam the dumplings/.test(a))return 'Start timing when the lid goes on. Steam for '+(a.match(/\d+–\d+ minutes/)?.[0]||'the stated time')+'. Split one open and check the centre is cooked before serving.';
 if(/^Carve and serve/.test(a))return 'Carve after the meat has rested and all the sides are ready. Serve straight away.';
 if(/^Cool and store|^Store /i.test(a))return 'Follow the cooling and storage instructions now. Finish once the leftovers are put away.';
 if(/^Check the slow cooker/.test(a))return 'Start preparing the vegetables as soon as you’ve checked the cooker size and portions.';
 if(a==='Prepare the vegetables first')return 'Move on as soon as the vegetables are cut and set aside. Use a separate board for raw meat.';
 if(a==='Prepare the meat')return 'Move on once the meat is prepared and your hands, knife and board are clean.';
 if(a==='Load the cooker')return 'Once everything is in the cooker, put the lid on and start the next step straight away.';
 if(/^Heat (?:the )?oven|^Set up the oven|^Preheat/i.test(a)&&!/\b(?:bake|roast) for/i.test(s))return /^Put .*oven|^Bake |^Roast /i.test(next?.title||'')?'Wait until the oven reaches the temperature shown before putting the food in.':'Start the next task while the oven heats. Wait for the set temperature before putting food in.';
 if(/^Bring .* (?:boil|boiling)/i.test(a)&&!/\d+ minutes/.test(s))return 'Wait until the water is bubbling steadily, then move on straight away.';
 if(/^(Warm|Heat|Put) .*oil\b/i.test(a)&&!/\d+ minutes|\b(?:fry|soften|cook|butter)\b/i.test(s))return 'Move on as soon as the oil is hot and flows easily when you tilt the pan. Don’t let it smoke.';
 const times=guideTimerOptions(recipe,task,s).map(o=>o.rangeLabel||o.label).filter(x=>/^\d/.test(x)&&!/\b(?:24 hours|days?)\b/.test(x));
 const clean=check.length<92&&/^(?:The |A |Onion |Potatoes |Beef |Chicken |Pasta |Rice |Egg |Vegetables |Pieces |Surfaces |Ingredients |Meat |Sauce |There )/.test(check)&&!/(?:stated|action|as directed|described|this task|checks|temperature|time|ingredients are added|food is arranged|next |shown|safely|^\w+ liquid bubbles|:|°|your taste)/i.test(check);
 const condition=clean?check[0].toLowerCase()+check.slice(1):'';
 const ready=condition?go+' once '+condition+'.':'';
 if(times.length===1&&!/\b(?:last|final|extra|another|remaining|further|optional|if needed|if necessary|before serving|left on|up to|at a time|every)\b[^.]{0,35}\d+[\d–-]* (?:minute|second|hour)|\b(?:cool leftovers|store in|refrigerate leftovers)/i.test(s)){
  const unit=/\b(?:seconds?|minutes?|secs?|mins?)\s+(?:each|per|on each) side\b/i.test(s)?' per side':/\b(?:each|per) batch\b/i.test(s)?' per batch':'';
  const pack=/\bpack(?:et)?\b/i.test(s)?' Follow the pack if different.':'';
  const cue=ready||go+' after the checks in this step.';
  return 'Allow '+times[0]+unit+' for this stage.'+pack+' '+cue;
 }
 if(times.length>0){
  if(/microwave/i.test(a))return 'Check after each burst. Only repeat if needed. '+(ready||go+' when the centre passes the check.');
  return (times.length>1?'Follow each timing above in order. ':'Use the timing above only as directed. ')+(ready||go+' once the cooking checks are met.');
 }
 if(/^Cook .*?(rice|pasta|noodles|spaghetti)|^Cook rice/i.test(a)&&/packet|pack |spaghetti/i.test(s))return 'Use the packet cooking time. Check the texture when the timer sounds before moving on.';
 if(/cool for 10 minutes/i.test(s))return 'Allow 10 minutes for cooling before you move on.';
 if(/simmer uncovered 12 minutes/i.test(s))return 'Simmer uncovered for 12 minutes. Check the sauce has thickened before moving on.';
 if(/For softer oats/.test(s))return 'For softer oats, chill for 30 minutes. Otherwise move on now.';
 if(ready)return ready;
 if(/\b(?:pack|packet)\b/i.test(s)&&/cook|boil|warm|heat|hydrate|bake|soak/i.test(a))return 'Use the time on your pack. '+go+' once the food passes the checks in this step.';
 if(/^(?:Fry|Brown|Simmer|Stir-fry|Cook|Poach|Roast|Bake|Grill|Sear)\b/i.test(a)&&/thermometer|cooked through/i.test(s))return go+' only when the centre passes the cooking check. If it doesn’t, keep cooking and check again.';
 if(/until (?:the )?(?:water |stock )?(?:is )?(?:boiling|bubbling)|bring .*?to (?:a |the )?boil/i.test(s)&&!/\b(?:reduce|simmer)\b/i.test(s))return 'Wait until the liquid comes to a boil, then move on.';
 if(/\buntil wilted/i.test(s))return go+' as soon as the leaves have wilted.';
 if(/\buntil cool enough to handle/i.test(s))return go+' when it’s cool enough to handle.';
 if(/^Warm the stock/.test(a))return 'Once the stock is steaming, keep it hot and start the next task.';
 if(/^(?:Serve|Finish with|Share|Plate)/i.test(a)&&next)return 'Once all cooking checks are complete, serve straight away. Then move on.';
 if(/^(?:On a separate board|Wipe|Scrub|Rub|Squeeze|Prick|Flake|Set out|Shape|Make a hollow|Break|Fill the tortillas|Turn up the edges|Handle raw|Fold|Dry|Coat|Meanwhile, wash|Carefully slice|Lift|Gather|Brush|Turn the heat off)/i.test(a)&&!/\b(wait|until|rest|cool|simmer)\b/i.test(s))return 'Move straight on after this action. No waiting time is needed.';
 if(finish)return /\bserve\b/i.test(s)?'Serve as soon as the final checks are met and all parts of the meal are ready.':'Finish once you’ve checked the result against this step.';
 if(/^Taste|^Season|^Adjust/.test(a))return 'Taste again after each adjustment. Move on as soon as you’re happy with the flavour.';
 if(/^(?:Pour|Add|Put|Place|Transfer|Arrange|Return|Scatter|Spread|Lay|Spoon|Tip|Divide|Sprinkle|Top|Line|Set aside|Take |Remove)/i.test(a)&&!/\b(?:until|wait|simmer|boil|cook for|rest for|cool for)\b/i.test(s))return 'Move straight on. No waiting time is needed here.';
 if(/^(?:Mix|Whisk|Stir|Fold|Toss|Combine)/i.test(a)&&!/\b(?:heat|simmer|boil|cook|rest|cool)\b/i.test(s))return 'Move straight on once everything is evenly combined.';
 if(/^Check/.test(a))return 'Move on only when the check passes. If it doesn’t, follow the instructions above and check again.';
 if(/^(?:Chop|Cut|Grate|Wash|Peel|Slice|Crush|Dice|Finely|Drain|Measure|Rinse|Pat |Trim|Zest|Halve|Prepare)/i.test(a))return 'Go straight to the next step once the prep is done.';
 if(/overnight/i.test(s))return 'Wait overnight. Move on once the chilled oats have softened.';
 if(/bring .*?to a (?:gentle )?simmer/i.test(s))return 'Move on when small bubbles start breaking the surface gently.';
 if(/packet|pack time/i.test(s))return 'Follow the packet timing. Check the next step now for anything to add before the timer finishes.';
 if(/until (?:piping hot|smooth and warm|moistened|mostly absorbed|evenly yellow)/i.test(s))return 'Move on once '+(/mostly absorbed/i.test(s)?'the rice has absorbed most of this ladle of stock':/evenly yellow/i.test(s)?'the egg is evenly beaten':/moistened/i.test(s)?'the bread is damp but holds together':/smooth and warm/i.test(s)?'the sauce is smooth and warm':'everything is piping hot')+'.';
 const result=s.match(/\buntil ((?:the |all |it |their |no |lentils )[^.;,]{4,90})/i);
 if(result)return 'Move on once '+result[1]+'.';
 if(/cool until safe/i.test(s))return 'Wait until cool enough to handle, then squeeze and chop before continuing.';
 if(/rest a few minutes/i.test(s))return 'Rest for a few minutes, then add the topping and move on.';
 if(/simmer briefly/i.test(s))return 'If too thin, simmer until thickened. Otherwise move on now.';
 if(/melt .*butter|^melt butter/i.test(s))return 'Move on as soon as the butter has melted.';
 if(/heat .*pan|heat oil/i.test(s))return 'Move on once the pan reaches the heat shown.';
 if(/toast .*while/i.test(s))return 'Toast now while the pan is on. Check both before moving on.';
 if(/lentils should be/i.test(s))return 'Wait until the lentils are soft enough to break down.';
 if(/oats are tender/i.test(s))return 'Move on when the oats are tender and the porridge drops slowly from a spoon.';
 if(/wilt spinach/i.test(s))return 'Wait for the leaves to soften and collapse, then move on.';
 if(/garlic briefly/i.test(s))return 'Move on when you can smell the garlic, before it browns.';
 if(/sausages are safely cooked/i.test(s))return 'Check the sausages are cooked through before moving on.';
 if(/cover loosely|swap trays/i.test(s))return 'Keep the original baking timer running. Check the bake at the end of that time before moving on.';
 if(/mince|cooked pork/i.test(s))return 'Check the meat as instructed before continuing.';
 if(/heat oven/i.test(s))return 'Wait until the oven is at the temperature shown and the dish is prepared.';
 return 'Move straight on after this action. Keep any earlier timers running.';
}
function nextTaskTiming(recipe,index,nextIsSauce=false){
 if(recipe.sip){
  const a=taskOrigin(recipe,index),b=taskOrigin(recipe,index+1);
  if(index+1<guideTaskCount(recipe)&&b.recipe===recipe.sip&&a.recipe!==recipe.sip)return 'Finish the drink now, then serve your meal.';
  if(a.recipe===recipe.sip&&index+1===recipe.leadCount)return 'Chill the drink as directed and start the food now.';
  if(a.recipe===recipe.sip)return nextTaskTiming(a.recipe,a.index);
  return nextTaskTiming(recipe.main,index-recipe.leadCount);
 }
 if(recipe.side){
  const count=guideTaskCount(recipe.side);
  if(index===count-1)return 'Set the extra aside as directed. Start the main meal now.';
  return index<count?nextTaskTiming(recipe.side,index):nextTaskTiming(recipe.main,index-count);
 }
 const task=currentBeginnerTask(recipe,index),next=currentBeginnerTask(recipe,index+1);
 if(!task)return '';
 if(task.yorkshireBake)return 'Wait until the puddings are hot and crisp. Serve with the hot main dish.';
 if(next?.yorkshireBake)return 'Open the next step when the oven is hot and the main dish has the baking time on the bag left to cook. Return here to finish the checks before serving.';
 if(nextIsSauce)return sauceFor(recipe)?.timingCue||'Read the optional sauce task for when to start it. Keep following this task’s timers and checks.';
 if(task.part&&next){
  if(task.part.recipe!==next.part?.recipe)return 'Timing audit pending: this mixed meal currently shows two complete recipe methods in sequence, not a synchronised finish. Do not assume both dishes will be ready together. Check the timings for both versions before you start, and keep vegetarian food and utensils separate from raw meat.';
  if(next.part.index===0)return 'Finish this batch before starting another full batch.';
  return nextTaskTiming(task.part.recipe,task.part.index);
 }
 if(!next)return stageAdvice(recipe,task,null);
 const planned=plannedHandoff(recipe,index,task,next);
 if(planned)return planned;

 // Use timing written in the recipe. A cooking duration alone never authorises a handoff.
 const text=task.instructions,nextText=next.instructions;
 const glaze=nextText.match(/^During the last (\d+) minutes before the roasting timer ends\b/i);
 if(glaze)return 'Wait until '+glaze[1]+' minutes are left on the roast timer, then move on to brush on the glaze.';
 const chipTurn=/^After turning the chips\b/i.test(nextText)&&text.match(/\bturning after (\d+) minutes/i);
 if(chipTurn)return 'After '+chipTurn[1]+' minutes, turn the chips, then move on to start the chicken. Keep the chips roasting.';
 const roastSide=recipe.sundayRoast&&nextText.match(/^Start about (\d+(?:[–-]\d+)?) minutes before the meat is due out\b/i);
 if(roastSide)return 'Start the next task when the meat has about '+roastSide[1]+' minutes left on its timer.';
 const timerCheck=nextText.match(/^When the ([a-z]+(?: [a-z]+)?) timer (?:ends|goes off|sounds)\b/i);
 if(timerCheck)return 'Wait for the '+timerCheck[1]+' timer, then use the cooking checks in the next task.';

 if(task.title==='Start the meat and vegetable stew — 10 minutes')return 'As soon as the 10-minute simmer timer starts, move on to make the dough. Wait for the timer and check the meat before adding dumplings.';
 if(recipe.id==='chicken-satay-cucumber-rice'){
  if(task.title==='Marinate the chicken for 20 minutes'&&/^Add coconut milk to the serving sauce/.test(next.title)){
   return 'Once the chicken is in the fridge, you can prep the reserved sauce with clean utensils. Give the chicken its full 20 minutes to marinate before frying.';
  }
  if(task.title==='Cook rice following pack instructions'&&next.title==='Fry the chicken strips in batches'){
   return 'Allow 8–12 minutes per chicken batch and 5 minutes for the sauce. If the rice takes less time, start frying first and return here to start the rice when its packet time remains. Finish the full marinade time before frying.';
  }
  if(task.title==='Fry the chicken strips in batches'&&next.title==='Check each batch of chicken is cooked'){
   return 'After frying this batch, move on to check it’s cooked through before lifting it out of the pan.';
  }
  if(task.title==='Check each batch of chicken is cooked'){
   return 'If any strips are still waiting to be fried, go back to the frying task. Move on once you’ve cooked and checked every batch.';
  }
 }
 if(task.whileCooking)return task.whileCooking+' Keep an eye on anything that’s still cooking.';

 const cool=text.match(/\bCool for (\d+) minutes?\. Add it to the chilled turkey mince in the next task\./i);
 if(cool)return 'Wait '+cool[1]+' minutes, then move on once the onion mixture is cool enough to mix into the turkey.';
 const rest=text.match(/\bRest (?:chicken )?(?:for )?(\d+) minutes?\./i);
 if(rest&&/\bResting means leaving it undisturbed\b/i.test(text))return 'Let it rest for '+rest[1]+' minutes before moving on.';

 // These instructions already tell the cook to start both jobs together.
 const overlap=text.split(GUIDE_ACTION_BREAK).find(action=>
   /^(?:(?:Continue with the next tasks?|Move on|Start the next task|Start the filling|Begin the meat filling|Prepare the sauce|Cook the meat) while\b|Move straight on once\b|While it bakes, start the bean mixture\b|Start (?:the timer|the reminder) .*? then go straight to (?:the rice step|the next task)\b)/i.test(action));
 if(overlap)return overlap+' Keep any cooking timers running.';
 if(/^(?:Meanwhile\b|While .*? (?:is cooking|is in the oven|bakes?|cooks?|simmers?|roasts?|rests?|boils?|soaks?),)/i.test(nextText)
    && /\b(?:cook|roast|simmer|bake|boil|rest|soak)\b/i.test(text)){
   return 'You can open the next task while this is cooking. Follow its timing and come back for any checks still due in this task.';
 }
 return stageAdvice(recipe,task,next);
}
function scaledInstruction(text,r,portions){
 let s=String(text||'');if(r.fixedBatch||portions===r.servings)return s;
 const dish=ovenDishSize(r,portions);
 if(dish){const size=dish.dishes>1?'appropriately sized':dish.litres+'-litre';s=s.replace(/\b\d+(?:\.\d+)?-litre(?=\s+(?:baking|pie|ovenproof|casserole) dish)/gi,size).replace(/For four portions, a dish of about 2 litres is a good fit\./g,'Use the dish capacity shown in Get Ready.');}
 const ratio=portions/r.servings,words={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12,both:2};
 s=s.replace(/([¼½¾])(?=\s*(?:tsp|tbsp|g|ml)\b)/g,(_,x)=>({'¼':'0.25','½':'0.5','¾':'0.75'}[x]));
 const packageTokens=[];
 // Preserve individual pack sizes while allowing the number of packs to change.
 s=s.replace(/\b(one|two|three|four|five|six|seven|eight|both|\d+)\s+(\d+(?:\.\d+)?)\s*(g|ml)\s+(tins?|cans?|pouches?|packs?)\b/gi,(all,count,size,unit,noun)=>{
  const n=Number(words[count.toLowerCase()]||count)*ratio;const token='__PACK'+packageTokens.length+'__';packageTokens.push(Number(n.toFixed(2))+' × '+size+unit+' '+noun);return token;
 });
 s=s.replace(/\b(\d+(?:\.\d+)?)(?:\s*([–-])\s*(\d+(?:\.\d+)?))?\s*(g|ml|tsp|tbsp|tablespoons?|teaspoons?|litres?|liters?)\b/g,(all,lo,dash,hi,unit,offset)=>{
  const after=s.slice(offset+all.length,offset+all.length+50),before=s.slice(Math.max(0,offset-25),offset);
  // A per-unit amount or an incremental addition is already a rate, not a recipe total.
  if(/^\s*(?:tin|can|pouch|pack)\b/i.test(after)||/^\s*(?:(?:of\s+)?[a-z-]+\s+){0,4}(?:each|per\s+(?:person|portion|serving|potato|pancake|batch|piece))\b/i.test(after)||/^\s*(?:(?:of\s+)?(?:water|stock|milk|juice)\s+)?at a time\b/i.test(after)||/^\s*batter/i.test(after)||/(?:per|each)\s*$/i.test(before))return all;
  const scaleMeasure=n=>Number((window.CookRecipePageData.kitchenQuantity?.(Number(n)*ratio,unit)??Number(n)*ratio).toFixed(2));
  const first=scaleMeasure(lo),last=hi?scaleMeasure(hi):null;
  return `${first}${hi?dash+last:''}${['g','ml'].includes(unit.toLowerCase())?'':' '}${unit}`;
 });
 s=s.replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|twelve|\d+)\s+(eggs?|bread slices?|slices|baking potatoes|tortillas?|wraps?|pancakes?|pittas?|flatbreads?|sandwiches|pockets|sausages|wells|koftas|meatballs|fishcakes|patties)\b/gi,(all,num,noun,offset)=>{
  const after=s.slice(offset+all.length,offset+all.length+20),before=s.slice(Math.max(0,offset-20),offset);
  // Counts per plate, well or other individual item do not change with servings.
  if(/^\s*(?:per|each|at a time|(?:into|on|for|in|to|over)\s+each)\b/i.test(after)||/(?:each|per|one by|one or|per person with|per portion with|per serving with)\s*$/i.test(before))return all;
  return `${Number((Number(words[num.toLowerCase()]||num)*ratio).toFixed(2))} ${noun}`;
 });
 s=s.replace(/\bin two batches\b/gi,'in uncrowded batches');
 s=s.replace(/__PACK(\d+)__/g,(_,n)=>packageTokens[Number(n)]);
 return s;
}

const GUIDE_ACTION_BREAK=/(?<=[.!?])\s+(?=[A-Z])/;
function taskHeat(text){
 const s=String(text);
 const fan=s.match(/\b\d{2,3}\s*°C\s+fan\b(?:\s*(?:\/|\()\s*\d{2,3}\s*°C\s*conventional\)?)?/i);
 if(fan)return fan[0];
 const appliance=s.match(/\b(?:(?:oven|air[- ]fryer|set)\s+(?:to|at)|(?:bake|roast|cook)\s+at)\s+(\d{2,3}\s*°C)/i);
 if(appliance)return appliance[1];
 const hob=s.match(/\b(?:medium[-– ](?:high|low)|very low|low[-– ]medium|high|medium|low)\s+heat\b/i);
 if(hob)return hob[0];
 return /\bgentle simmer\b/i.test(s)?'Gentle simmer':null;
}
function taskInternalTemperature(text){
 for(const action of text.split(GUIDE_ACTION_BREAK)){
   if(!/\b(?:probe|thermometer|centre|thickest|reach(?:es)?|internal)\b/i.test(action))continue;
   const heat=taskHeat(action);
   for(const read of action.matchAll(/\b(\d{2,3}\s*°C)\s+(?:(?:held|maintained)\s+)?for\s+(\d+\s+(?:seconds?|minutes?))\b/gi)){
     if(read[1]!==heat)return read[1]+' for '+read[2];
   }
 }
 return null;
}
// Name the exact timed clause, not the heading shared by every timer in a step.
function timedClauseName(prefix){
 const sentence=String(prefix).split(/(?<=[.!?])\s+(?=[A-Z])/).at(-1)||'';
 const clauses=sentence.split(/;\s*|,\s*(?:and\s+)?then\s+|\bthen\s+|\b(?:minutes?|mins?|seconds?|secs?|hours?|hrs?)\s*,?\s*(?:and\s+)?(?=(?:add|cook|fry|stir|simmer|rest|bake|roast|turn|cover|leave|chill|cool|boil|wait|grill|toast|heat|mix|pour|toss)\b)/i);
 return (clauses.at(-1)||'').trim()
  .replace(/^(?:meanwhile|next|afterwards),?\s+/i,'')
  .replace(/(?:\b(?:for|about|around|approximately|another|a further|at least|up to|roughly|after|in|at)\s*)+$/i,'')
  .replace(/[,;:\s]+$/,'').trim();
}
function reminderOptions(text,allowRepeatedDuration=false){
 const s=String(text).replace(/(\d+)½/g,(_,n)=>String(Number(n)+.5)).replace(/½/g,'0.5');const out=[];
 const re=/\b(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?\s*(minutes?|mins?|seconds?|secs?|hours?|hrs?)\b/gi;
 for(const m of s.matchAll(re)){
  const before=s.slice(Math.max(0,m.index-28),m.index),after=s.slice(m.index+m[0].length,m.index+m[0].length+24);
  if(/\buse within\s*$/i.test(before)||/^\s+left\b/i.test(after))continue;
  if(/\b(?:short(?:er)?|before)\b|^\s+less\b/i.test(after)||/°C\s*(?:for|held for|maintained for)?\s*$/i.test(before))continue;
  const seconds=Number(m[1])*(/^h/i.test(m[3])?3600:/^s/i.test(m[3])?1:60);
  if(!Number.isFinite(seconds)||seconds<=0||seconds>86400)continue;
  const actionIndex=s.slice(0,m.index+1).split(GUIDE_ACTION_BREAK).length-1;
  const clause=timedClauseName(s.slice(0,m.index));
  const timerName=clause?m[0]+' · '+clause:m[0]+' · action '+(actionIndex+1);
  // Equal durations of distinct instructions must not overwrite each other.
  const sameDuration=out.filter(x=>x.seconds===seconds);
  const distinctClause=clause&&sameDuration.every(x=>x.timerName!==timerName)
    && (allowRepeatedDuration||(!/^(?:after|when|once|check|at|during)\b/i.test(clause)
      && /^(?:add|cook|fry|stir|simmer|rest|bake|roast|turn|cover|leave|chill|cool|boil|wait|grill|toast|heat|mix|pour|toss|soften|brown|steam|marinate|soak|knead|prove|microwave|air.fry|return|put|place|spread|brush|transfer)\b/i.test(clause)
      && (sameDuration.every(x=>x.actionIndex!==actionIndex)||/\bthen\b|;/.test(s.slice(0,m.index)))));
  if(!sameDuration.length||distinctClause){
   const repeatedDuration=out.some(x=>x.seconds===seconds);
   const sentences=s.slice(0,m.index).split(/[.!?](?!\d)/);
   const beforeTime=sentences.pop();
   const previous=sentences.at(-1)||'';
   const simmer=/\bsimmer\b/i.test(beforeTime)
     || (/^\s*(?:cook|cover and cook)\b/i.test(beforeTime)&&/\bsimmer\b/i.test(previous))
     || /^\s+of (?:a )?(?:gentle )?simmer\b/i.test(after);
   out.push({perSide:/^\s+(?:per|(?:on\s+)?each)\s+side\b/i.test(after),seconds,label:m[1]+' '+m[3],range:!!m[2],rangeLabel:m[0],simmer,actionIndex,timerName,
     ...(repeatedDuration?{idSuffix:'|action-'+actionIndex+'-'+sameDuration.length}:{})});
  }
 }return out;
}
// Do not turn a prerequisite ("after 20 minutes") into a second 20-minute
// timer. For the dumplings, offer only the new 15–18-minute steaming timer,
// directly below the instruction that puts the lid on.
const isDumplingStew = recipe => householdMeals?.isStew(recipe) || recipe.id==='chicken-root-veg-dumpling-stew';
function rawGuideTimerOptions(r,task,text){
 if(task?.part)return guideTimerOptions(task.part.recipe,guideTasks(task.part.recipe)[task.part.index],text);
 if(isDumplingStew(r)&&/^Start the (?:chicken|vegetarian) stew simmer/.test(task.title)){
  const actionIndex=text.split(GUIDE_ACTION_BREAK).findIndex(action=>/\bstart a 20-minute timer\b/i.test(action));
  if(actionIndex>=0)return [{seconds:1200,label:'20 minutes',simmer:true,actionIndex}];
 }
 if(/^Add and steam the dumplings/.test(task.title)){
  const actions=text.split(GUIDE_ACTION_BREAK);
  const actionIndex=actions.findIndex(action=>/\blid\b.*\bstart\b.*\btimer\b/i.test(action));
  const range=actions[actionIndex]?.match(/\b(\d+)[–-](\d+)(?:-minute| minutes)/i);
  if(range)return [{seconds:Number(range[1])*60,label:range[1]+' minutes',range:true,
    rangeLabel:range[1]+'–'+range[2]+' minutes',simmer:false,actionIndex}];
 }
 if((r.chickenCut?.base||r.id)==='jerk-chicken-rice-beans'&&task.title==='Warm the beans in the rice'){
  const actions=text.split(GUIDE_ACTION_BREAK);
  return [
   {seconds:300,label:'5 minutes · heat the beans',title:'Check the beans are steaming hot',actionIndex:actions.findIndex(action=>/^Fold the beans/.test(action))},
   {seconds:300,label:'5 minutes · rest the rice',title:'Finish resting the coconut rice',actionIndex:actions.findIndex(action=>/^Turn off the heat/.test(action)),idSuffix:'|rice-rest'}
  ];
 }
 return reminderOptions(text,r.id==='cajun-chicken-corn-potato-skillet'&&task.title==='Finish the corn and potato skillet');
}
// Supply the subject when recipe prose carries it in a preceding instruction.
function isTomatoRiceTiming(task){
 return ['Start the tomato rice','Fry the patties and rest the rice'].includes(task.title);
}
function contextualTimerName(r,task,text,option){
 if(option.title||!option.timerName)return option;
 if(isTomatoRiceTiming(task)){
  const title=({240:'Add the rice, passata and stock',900:'Take the rice off the heat and start its rest',600:'Check the patties with a thermometer',300:'Check the rested rice'})[option.seconds];
  if(title)return {...option,title,timerName:option.rangeLabel+' · '+({240:'Courgette',900:'Tomato rice',600:'Beef patties',300:'Rice rest'})[option.seconds]};
 }
 const separator=' · ',name=option.timerName.split(separator).slice(1).join(separator);
 const generic=/^(?:cook|fry|simmer|bake|rest|chill|roast|stir|boil|wait|heat|grill|turn|mix|leave|toast|microwave|warm|steam|cool|soak|prove)(?:\s+(?:gently|constantly|uncovered|covered|briefly|slowly|carefully|again|over .+))*$/i;
 if(!generic.test(name)&&!/^action \d+$/i.test(name))return option;
 const actions=text.trim().split(GUIDE_ACTION_BREAK);
 const action=actions[option.actionIndex]||'';
 // For "add peppers; cook for 4 minutes", prefer the ingredient action
 // immediately before the duration, not the first onion action in the step.
 const timerAt=option.rangeLabel?action.indexOf(option.rangeLabel):-1;
 const prefix=timerAt>=0?action.slice(0,timerAt):'';
 const chunks=prefix.split(/;\s*|\bthen\s+/i);
 const prior=(chunks.length>1?chunks.at(-2):actions[option.actionIndex-1])?.trim().replace(/[.!?;]+$/,'');
 const uses=(task.uses||[]).map(id=>r.ingredients?.find(i=>i[0]===id)?.[1]||id.replace(/-/g,' ')).join(', ');
 // A rest is a separate stage. Never append the previous cooking time.
 if(/^rest\b/i.test(name)){
  if(/\bcheck (?:that )?the rice\b/i.test(action))
   return {...option,timerName:option.rangeLabel+separator+name.replace(/^rest\b/i,'Rest the rice')};
  if(prior&&/\d\s*[-–]?\s*(?:minutes?|mins?|seconds?|secs?|hours?|hrs?)\b/i.test(prior))return option;
 }
 const subject=prior||uses||task.title;
 const timerName=option.rangeLabel+separator+name+' — '+subject;
 return {...option,timerName};
}
function guideTimerOptions(r,task,text){
 return rawGuideTimerOptions(r,task,text).map(option=>{
  if(!option.perSide||option.bothSides){
    const result=contextualTimerName(r,task,text,option);
    if(/^family-/.test(r.id)){
      const action=text.split(GUIDE_ACTION_BREAK)[option.actionIndex]||'';
      const duration=option.rangeLabel||option.label;
      const prefix=timedClauseName(action.slice(0,action.indexOf(duration)));
      const verb=prefix.match(/^(?:bake|roast|simmer|fry|boil|chill|rest|cook)$/i);
      if(verb){
        const named=verb[0]+' — '+task.title.replace(/ and serve$/i,'');
        return {...result,timerName:duration+' · '+named,title:'Check '+task.title.toLowerCase()};
      }
    }
    return result;
  }
  // A quoted duration is for one side. Check at the lower end of the range on each side.
  const seconds=2*option.seconds;
  return {...option,seconds,bothSides:true,simmer:false,idSuffix:(option.idSuffix||'')+'|both-'+option.actionIndex,
   label:option.rangeLabel+' per side',range:false,timerName:option.rangeLabel+' per side · turn alert halfway',
   title:'Check both sides — '+task.title};
 });
}
// The traybake has two roasting stages. Use the first doneness-check time
// for a range, rather than implying that the upper limit guarantees cooked food.
function vegetableTurnReminder(r,task,seconds){
 if((r.chickenCut?.base||r.id)!=='chicken-roast'||!/^Roast\b/i.test(task.instructions)||!/turn(?:ing)? (?:the )?(?:vegetables )?once/i.test(task.instructions))return null;
 const cooking=reminderOptions(task.instructions)[0];
 if(!cooking||seconds!==cooking.seconds)return null;
 return {seconds:Math.round(seconds/2),title:'Turn the vegetables',standalone:true};
}
function taskTurnReminders(r,task,seconds){
 if(isTomatoRiceTiming(task)){
  if(seconds===900)return [{seconds:540,title:'Start frying the patties now'}];
  if(seconds===600)return [{seconds:300,title:'Turn the beef patties now'}];
  return [];
 }
 const tray=vegetableTurnReminder(r,task,seconds);if(tray)return [tray];
 if(r.breakfast?.method==='bacon-oven'&&task.uses.includes('back-bacon')){
  const option=reminderOptions(task.instructions).find(option=>option.seconds===seconds);
  const action=task.instructions.split(GUIDE_ACTION_BREAK)[option?.actionIndex];
  return /\b(?:thinner|thicker) rashers\b/.test(action||'')?[{seconds:Math.round(seconds/2),title:'Turn the bacon'}]:[];
 }
 if(r.id==='lamb-koftas'&&/fry koftas in uncrowded batches/i.test(task.instructions)&&/turning every few minutes/i.test(task.instructions)){
  const first=reminderOptions(task.instructions)[0];
  if(first&&first.seconds===seconds)return [3,6,9].filter(min=>min*60<seconds).map(min=>({seconds:min*60,title:'Turn koftas ('+min+' minutes)'}));
 }
 // Only attach action reminders to the first full cooking duration, not a
 // second short time embedded in the same instruction (or a thermometer check).
 const first=reminderOptions(task.instructions)[0];
 if(!first||first.seconds!==seconds)return [];
 const text=task.instructions;
 if(/\b(?:turn(?:ing)?|stir(?:ring)?|shake|shaking|toss(?:ing)?)\b[^.!?]{0,35}\b(?:halfway|half.way|once)\b/i.test(text)){
   return [{seconds:Math.round(seconds/2),title:/\bstir/i.test(text)?(/\bturn/i.test(text)?'Stir and turn halfway through':'Stir halfway through'):/\bshak/i.test(text)?'Shake halfway through':'Turn halfway through'}];
 }
 const interval=text.match(/\b(turn(?:ing)?|stir(?:ring)?|shake|shaking)\b[^.!?]{0,25}\bevery\s+(\d+)\s+minutes?/i);
 if(interval){
   const gap=Number(interval[2])*60;
   if(gap>0)return Array.from({length:Math.min(8,Math.ceil(seconds/gap)-1)},(_,i)=>({seconds:gap*(i+1),title:(/^stir/i.test(interval[1])?'Stir the food':'Turn the food')+' — '+((i+1)*gap/60)+' minutes'}));
 }
 if(/\b(?:turn(?:ing)?|stir(?:ring)?)\s+(?:occasionally|every few minutes)\b/i.test(text)&&seconds>=240){
   const gap=/every few minutes/i.test(text)?180:Math.min(900,Math.max(180,Math.round(seconds/4)));
   return Array.from({length:Math.min(8,Math.ceil(seconds/gap)-1)},(_,i)=>({seconds:gap*(i+1),title:/stir(?:ring)?\s+(?:occasionally|every few)/i.test(text)?'Check and stir the food':'Check and turn the food'}));
 }
 return [];
}
const SIMMER_STIR_MS=3*60*1000;
function simmerStirAllowed(r,task,option){
 if(isTomatoRiceTiming(task))return false;
 if(!option?.simmer||option.seconds<600)return false;
 const text=task.instructions;
 // Plain potatoes, absorption rice and delicate poached meatballs have their own checks.
 return !isDumplingStew(r) && !/\b(?:boil potatoes|simmer (?:the )?potatoes|make the mash|choose mash|coconut rice)\b/i.test(task.title)
   && !/\bsimmer (?:the )?potatoes\b|\bpeel sweet potatoes, cut evenly and simmer\b|\bwithout frequent stirring\b|\bturning them gently once\b/i.test(text)
   && !['chicken-biryani-one-pan','chicken-chorizo-jambalaya'].includes(r.id);
}
function taskTimerActions(r,task,option){
 if(option.bothSides)return [{seconds:option.seconds/2,title:'Check and turn — '+task.title,standalone:true}];
 // This stock-based stew needs only two checks during its first simmer; never stir the dumplings.
 if(isDumplingStew(r)&&/^Start the (?:chicken|vegetarian) stew simmer/.test(task.title)&&option.seconds===1200){
  return [{seconds:7*60,title:'Gently stir the stew at 7 minutes'},{seconds:14*60,title:'Gently stir the stew at 14 minutes'}];
 }
 const actions=option.idSuffix?[]:taskTurnReminders(r,task,option.seconds);
 return simmerStirAllowed(r,task,option)?actions.filter(action=>!/^((check and )?stir)\b/i.test(action.title)):actions;
}
function renderTaskReminders(r,task,index,options){
 if(!options.length)return '';
 const buttons=options.map(option=>{
   const actions=taskTimerActions(r,task,option);
   const subject=option.timerName?.startsWith(option.rangeLabel+' · ')?option.timerName.slice(option.rangeLabel.length):option.timerName?' · '+option.timerName:'';
   const label=option.range?'Check at '+option.label+subject:'Start timer · '+(option.timerName||option.label);
   const turns=actions.length?' + '+actions.length+' action reminder'+(actions.length===1?'':'s'):'';
   const stir=simmerStirAllowed(r,task,option)?' + stir every 3 min':'';
   return `<button type="button" class="btn btn-sm beginner-timer-start" data-action="beginner-start-timer" data-seconds="${option.seconds}" data-task-index="${index}" data-action-index="${option.actionIndex}" data-timer-suffix="${esc(option.idSuffix||'')}">⏱ ${esc(label)}${option.range?' (range '+esc(option.rangeLabel)+')':''}${turns}${stir}</button>`;
 }).join('');
 const actions=taskTimerActions(r,task,options[0]);
 const timedActions=actions.length?`<p class="beginner-turn-help">Starting the cooking timer also sets: ${actions.map(a=>esc(a.title)+' at '+count(a.seconds/60)+' minutes').join('; ')}. Follow any other stirring or turning in the step. The main timer keeps running.</p>`:'';
 return `<div class="beginner-reminder-buttons" role="group" aria-label="Timers for this instruction">${buttons}<small>Start when this cooking or waiting period begins. A reminder does not mean the food is done.</small>${timedActions}</div>`;
}
function packetTimerActionIndex(text,actions){
 const packet=/pack(?:et)?|according to/i;
 if(!packet.test(text)||!/cook|boil|noodle|pasta|rice|pea|gnocchi/i.test(text))return -1;
 const timing=actions.findIndex(action=>packet.test(action)&&/\b(?:times?|minutes?|standing|cook(?:s|ing)?|boil(?:s|ing)?|simmer(?:s|ing)?)\b/i.test(action));
 return timing>=0?timing:actions.findIndex(action=>packet.test(action));
}
function renderPacketTimer(index,action,actionIndex){
 const rice=/\brice\b(?![\s-]+noodles?\b)/i.test(action);
 const yorkshire=/Yorkshire pudding/i.test(action);
 const label=yorkshire?'Yorkshire pudding time on pack (minutes)':rice?'Enter rice cooking time (minutes)':'Packet cooking time (minutes)';
 const button=yorkshire?'Start Yorkshire pudding timer':rice?'Start rice timer':'Start packet timer';
 const help=rice?'Use the time on your rice packet, with any adjustment shown in this step.':'Use your packet’s time, including any adjustment in this instruction.';
 return `<div class="beginner-packet-timer"><label for="beginner-packet-minutes">${label}</label><input type="number" id="beginner-packet-minutes" min="0.5" max="180" step="0.5" inputmode="decimal" aria-describedby="beginner-packet-help"${rice?'':' placeholder="Read packet"'}><button type="button" class="btn btn-sm beginner-timer-start" data-action="beginner-packet-timer" data-task-index="${index}" data-action-index="${actionIndex}">${button}</button><small id="beginner-packet-help">${help}</small></div>`;
}
const BEGINNER_TIMER_KEY='cookTogetherBeginnerReminders29';
let beginnerTimers=[];
try{const raw=JSON.parse(localStorage.getItem(BEGINNER_TIMER_KEY)||'[]');if(Array.isArray(raw))beginnerTimers=raw.filter(t=>t&&typeof t.id==='string'&&typeof t.recipeId==='string'&&typeof t.title==='string'&&Number.isFinite(t.deadline)&&t.deadline>Date.now()-86400000&&t.deadline<Date.now()+86400000&&!(t.recipeId==='chicken-root-veg-dumpling-stew'&&(t.simmerTimerId||t.title==='Stir the simmering dish')));}catch{}
for(const timer of beginnerTimers){
 if(timer.title!=='Soften onion for 10 minutes'||!/^chicken-tikka-masala-rice(?:~|$)/.test(timer.recipeId))continue;
 const label={'600':'10 minutes · Soften the onion','300':'5 minutes · Add the pepper and cook','60':'1 minute · Stir in the tikka paste and tomato purée and cook'}[timer.id.split('|')[2]];
 if(label)timer.title=label;
}
let beginnerAudio=null;
const BEGINNER_VOLUME_KEY='cookTogetherBeginnerAlarmVolume1';
let beginnerAlarmVolume=100;
try{
 const v=localStorage.getItem(BEGINNER_VOLUME_KEY);
 if(v!==null&&Number.isFinite(Number(v))) beginnerAlarmVolume=Math.max(0,Math.min(100,Number(v)));
}catch{}
let beginnerLastAlarmAt=0;
let beginnerTimersExpanded=false;
let beginnerAlarmSettingsExpanded=false;
let beginnerVolumeHintTimeout;
function setBeginnerTimersExpanded(expanded){
 beginnerTimersExpanded=expanded;
 if(!expanded)beginnerAlarmSettingsExpanded=false;
}
const beginnerAlarmNodes=new Map();
let announcedBeginnerTimers=new Set(beginnerTimers.filter(t=>t.alertedAt===t.deadline).map(t=>t.id));
function saveBeginnerTimers(){try{localStorage.setItem(BEGINNER_TIMER_KEY,JSON.stringify(beginnerTimers));}catch{toast('Timers are running but could not be saved. Keep this page open.');}}
// Browser-only screen wake lock: this is not a background alarm scheduler.
let beginnerScreenLock=null,beginnerScreenLockPending=false;
function beginnerScreenWakeWanted(){
 return !window.CookingNativeAlarms&&document.visibilityState==='visible'&&beginnerTimers.some(t=>t.deadline>Date.now());
}
function beginnerScreenWakeStatus(){
 if(window.CookingNativeAlarms)return '';
 const state=beginnerScreenLock&&!beginnerScreenLock.released?'Screen kept awake while timers run. ':navigator.wakeLock?'Keep this page open while cooking. ':'This browser cannot keep the screen awake. ';
 return state+'Browser alarms can be late or missed if you switch apps or lock the phone. Use your phone Clock as a backup.';
}
function updateBeginnerScreenWakeStatus(){
 (document.querySelectorAll?.('[data-beginner-screen-wake]')||[]).forEach(el=>{const status=beginnerScreenWakeStatus();if(el.textContent!==status)el.textContent=status;});
}
function releaseBeginnerScreenWake(){
 const lock=beginnerScreenLock;beginnerScreenLock=null;
 if(lock&&!lock.released){try{Promise.resolve(lock.release()).catch(()=>{});}catch{}}
 updateBeginnerScreenWakeStatus();
}
async function syncBeginnerScreenWake(){
 if(!beginnerScreenWakeWanted()){releaseBeginnerScreenWake();return;}
 if(!navigator.wakeLock||beginnerScreenLockPending||(beginnerScreenLock&&!beginnerScreenLock.released)){updateBeginnerScreenWakeStatus();return;}
 beginnerScreenLockPending=true;
 try{
  const lock=await navigator.wakeLock.request('screen');
  if(!beginnerScreenWakeWanted()){try{await lock.release();}catch{}return;}
  beginnerScreenLock=lock;
  lock.addEventListener('release',()=>{if(beginnerScreenLock===lock)beginnerScreenLock=null;updateBeginnerScreenWakeStatus();},{once:true});
 }catch{}finally{beginnerScreenLockPending=false;updateBeginnerScreenWakeStatus();}
}
function armBeginnerAudio(){
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
  if(!beginnerAudio||beginnerAudio.state==='closed')beginnerAudio=new Audio();
  if(beginnerAudio.state!=='running')beginnerAudio.resume().then(refreshBeginnerTimerPanels).catch(refreshBeginnerTimerPanels);
 }catch{}
}
function beginnerNotificationCapable(){
 return !!(window.isSecureContext&&'Notification' in window&&'serviceWorker' in navigator);
}
function enableBeginnerNotifications(){
 if(!beginnerNotificationCapable()){toast('Phone notifications need HTTPS and a compatible browser.');return;}
 // Permission is requested directly from this tap: never prompt when the page loads.
 const permission=window.Notification.permission==='granted'?Promise.resolve('granted'):window.Notification.requestPermission();
 Promise.resolve(permission).then(result=>{
   if(result!=='granted'){toast('Phone notifications were not enabled.');refreshBeginnerTimerPanels();return;}
   return navigator.serviceWorker.register('./timer-alert-sw.js').then(()=>{
     toast('Phone notifications enabled where supported. They may still be delayed when the phone is locked.');
     refreshBeginnerTimerPanels();
   });
 }).catch(()=>toast('Phone notification setup failed. Keep a system timer as a backup.'));
}
function notifyDueBeginnerTimers(due){
 if(!due.length||!beginnerNotificationCapable()||window.Notification.permission!=='granted')return;
 navigator.serviceWorker.register('./timer-alert-sw.js').then(reg=>{
   for(const t of due){
     // Registration can finish after the cook has stopped, restarted or extended a timer.
     // Do not show an outdated alert, including a halfway cue whose parent is now done.
     const now=Date.now(),turnIndex=t.id.lastIndexOf('|turn-');
     const parentId=t.simmerTimerId||(turnIndex>0?t.id.slice(0,turnIndex):null);
     if(!beginnerTimers.includes(t)||t.deadline>now||(parentId&&!beginnerTimers.some(parent=>parent.id===parentId&&parent.deadline>now)))continue;
     reg.showNotification('It’s Cooking Simple — Time to check!',{
       body:(t.recipeTitle||'Cooking timer')+': '+t.title,
       tag:'cooktogether-timer-'+t.id,
       renotify:true,
       data:{recipeId:t.recipeId},
       vibrate:[220,110,220]
     }).catch(()=>{});
   }
 }).catch(()=>{});
}
function closeBeginnerNotification(id){
 if(!beginnerNotificationCapable()||window.Notification.permission!=='granted')return;
 navigator.serviceWorker.getRegistration('./').then(reg=>reg?.getNotifications({tag:'cooktogether-timer-'+id})).then(list=>list?.forEach(n=>n.close())).catch(()=>{});
}
function stopDueAlarmIfAllStopped(){
 if(beginnerTimers.every(t=>t.deadline>Date.now())){
   stopBeginnerAlarm('__due-reminders');
   beginnerLastAlarmAt=0;
 }
}
function stopBeginnerAlarm(id){
 const nodes=beginnerAlarmNodes.get(id)||[];for(const node of nodes){try{node.stop();}catch{}try{node.disconnect();}catch{}}
 beginnerAlarmNodes.delete(id);
}
function playBeginnerAlarm(id){
 stopBeginnerAlarm(id);
 if(!beginnerAudio||beginnerAudio.state!=='running'||beginnerAlarmVolume<=0)return false;
 try{
  const nodes=[];beginnerAlarmNodes.set(id,nodes);
  for(let ding=0;ding<3;ding++){
   const at=beginnerAudio.currentTime+0.03+ding*0.8;
   const osc=beginnerAudio.createOscillator(),gain=beginnerAudio.createGain();
   osc.type='triangle';osc.frequency.setValueAtTime([880,1046.5,1318.5][ding],at);
   // Keep the same three-note timing, but hold the tone so it carries over kitchen noise.
   // The peak stays below full scale; the user's volume setting and mute still apply.
   const peak=0.95*beginnerAlarmVolume/100;
   gain.gain.setValueAtTime(0,at);
   gain.gain.linearRampToValueAtTime(peak,at+0.012);
   gain.gain.linearRampToValueAtTime(peak*0.85,at+0.38);
   gain.gain.exponentialRampToValueAtTime(0.001,at+0.65);
   osc.connect(gain);gain.connect(beginnerAudio.destination);nodes.push(osc);
   osc.onended=()=>{try{osc.disconnect();gain.disconnect();}catch{}if(beginnerAlarmNodes.get(id)===nodes&&osc===nodes[nodes.length-1])beginnerAlarmNodes.delete(id);};
   osc.start(at);osc.stop(at+0.7);
  }
  return true;
 }catch{stopBeginnerAlarm(id);return false;}
}
function removeLinkedTurns(id){
 // Only remove reminders owned by this exact timer. Other pans keep their alarms.
 for(const t of [...beginnerTimers])if(t.id.startsWith(id+'|turn-'))removeBeginnerTimer(t.id);
}
function removeBeginnerTimer(id){
 stopBeginnerAlarm(id);closeBeginnerNotification(id);announcedBeginnerTimers.delete(id);
 beginnerTimers=beginnerTimers.filter(t=>t.id!==id);
}
function scheduleSimmerStir(parent,now){
 const deadline=parent.simmerStartedAt+(Math.floor((now-parent.simmerStartedAt)/SIMMER_STIR_MS)+1)*SIMMER_STIR_MS;
 if(deadline>=parent.deadline)return;
 const id=parent.id+'|stir';
 if(beginnerTimers.some(t=>t.id===id))return;
 beginnerTimers.push({id,recipeId:parent.recipeId,recipeTitle:parent.recipeTitle,title:'Stir · '+parent.title,deadline,simmerTimerId:parent.id});
}
function startBeginnerTimer(r,task,index,seconds,option={seconds}){
 if(!Number.isFinite(seconds)||seconds<1||seconds>86400)return;
 if(/^Add and steam the dumplings/.test(task.title)){
  const simmer=beginnerTimers.find(t=>t.recipeId===r.id&&t.id===r.id+'|0|600'&&t.title==='Start the meat and vegetable stew — 10 minutes');
  if(simmer){
   if(simmer.deadline>Date.now()){
    toast('Finish the 10-minute simmer and check the meat before adding dumplings.');
    return;
   }
   removeBeginnerTimer(simmer.id+'|stir');
   removeBeginnerTimer(simmer.id);
  }
 }
 if(isDumplingStew(r)&&/^Add and steam the dumplings/.test(task.title)){
  // Never let a new steaming timer replace the 20-minute chicken simmer early.
  const initial=beginnerTimers.find(t=>t.recipeId===r.id&&/^Start the (?:chicken|vegetarian) stew simmer/.test(t.title));
  if(initial&&initial.deadline>Date.now()){
   toast('Finish the first 20-minute simmer and do the checks before adding dumplings.');
   return;
  }
  // When the dumplings go in, previous-stage prompts must not ask for stirring.
  for(const t of [...beginnerTimers]){
   if(t.recipeId===r.id&&(t.id.startsWith(r.id+'|1|1200')||t.simmerTimerId||t.title==='Stir the simmering dish'))removeBeginnerTimer(t.id);
  }
 }
 armBeginnerAudio();
 const now=Date.now(),turns=taskTimerActions(r,task,option),tray=r.id==='chicken-roast'&&turns.length;
 const id=r.id+'|'+index+'|'+seconds+(option.idSuffix||''),stir=simmerStirAllowed(r,task,option);
 removeLinkedTurns(id);
 removeBeginnerTimer(id+'|stir');
 const add=(id,title,duration)=>{
  removeBeginnerTimer(id);
  const timer={id,recipeId:r.id,recipeTitle:r.title.slice(0,100),title:title.slice(0,200),deadline:now+duration*1000};
  beginnerTimers.push(timer);
  return timer;
 };
 // The stew titles are also used by its prerequisite checks; leave those intact.
 const preserveStewTitle=/^Start the (?:meat and vegetable stew|(?:chicken|vegetarian) stew simmer)/.test(task.title);
 const main=add(id,tray?'Check the traybake — continue cooking if needed':r.id==='lamb-koftas'&&turns.length?'Check koftas are cooked through':option.title||(preserveStewTitle?task.title:option.timerName)||task.title,seconds);
 if(stir){
  main.simmerStartedAt=now;
  scheduleSimmerStir(main,now);
 }
 turns.forEach((turn,i)=>add(id+'|turn-'+i,(turn.standalone||isTomatoRiceTiming(task))?turn.title:turn.title+' · '+main.title,turn.seconds));
 saveBeginnerTimers();stopDueAlarmIfAllStopped();refreshBeginnerTimerPanels();

 const hint=document.getElementById('guide-timer-volume-hint');
 if(hint){
   hint.textContent=beginnerAlarmVolume===0
     ? 'Timer started. Raise Alarm volume in Alarm settings and turn up your phone’s media volume.'
     : 'Timer started. Turn up your phone’s media volume. Keep the page open; use your Clock as backup.';
   clearTimeout(beginnerVolumeHintTimeout);
   beginnerVolumeHintTimeout=setTimeout(()=>{hint.textContent='';},6500);
 }
}
function extendBeginnerTimer(id,minutes){
 // Never adjust a shared countdown or iterate over multiple timers. Each
 // "+ minutes" button targets exactly one timer by its own stable ID.
 if(typeof id!=='string'||![1,2,3].includes(minutes))return false;
 const target=beginnerTimers.find(timer=>timer.id===id);
 if(!target||target.simmerTimerId)return false;
 const now=Date.now();
 const updated={...target,deadline:Math.max(now,target.deadline)+minutes*60000};
 delete updated.alertedAt;
 // Replace only the selected timer. Every other timer keeps its original deadline,
 // even when several timers belong to the same recipe or end at similar times.
 beginnerTimers=beginnerTimers.map(timer=>timer.id===id?updated:timer);
 armBeginnerAudio();stopBeginnerAlarm(id);closeBeginnerNotification(id);
 if(Number.isFinite(updated.simmerStartedAt))scheduleSimmerStir(updated,now);
 announcedBeginnerTimers.delete(id);saveBeginnerTimers();stopDueAlarmIfAllStopped();refreshBeginnerTimerPanels();
 return true;
}
function dismissBeginnerTimer(id){
 const timer=beginnerTimers.find(t=>t.id===id),now=Date.now();
 const parent=beginnerTimers.find(t=>t.id===timer?.simmerTimerId);
 removeLinkedTurns(id);
 removeBeginnerTimer(id);
 if(Number.isFinite(timer?.simmerStartedAt))removeBeginnerTimer(id+'|stir');
 if(parent&&timer.deadline<=now)scheduleSimmerStir(parent,now);
 if(!beginnerTimers.length)setBeginnerTimersExpanded(false);
 saveBeginnerTimers();stopDueAlarmIfAllStopped();refreshBeginnerTimerPanels();
}
function timerText(t,now=Date.now()){
 const left=Math.max(0,Math.ceil((t.deadline-now)/1000));if(!left)return t.simmerTimerId?'Time to stir':'Time to check';
 const h=Math.floor(left/3600),m=Math.floor(left%3600/60),s=left%60;
 return h?`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`:`${m}:${String(s).padStart(2,'0')}`;
}
function nextBeginnerTimer(){
 return [...beginnerTimers].sort((a,b)=>a.deadline-b.deadline)[0];
}
function renderBeginnerTimers(){
 if(!beginnerTimers.length)return '';
 const next=nextBeginnerTimer(),now=Date.now(),due=beginnerTimers.filter(t=>t.deadline<=now).length;
 const soundReady=beginnerAudio&&beginnerAudio.state==='running';
 const count=due?`${due} due · ${beginnerTimers.length} timer${beginnerTimers.length===1?'':'s'}`:`${beginnerTimers.length} timer${beginnerTimers.length===1?'':'s'}`;
  const notifyControls=beginnerNotificationCapable()
    ? (window.Notification.permission==='granted' ? '<small>✓ Phone notifications enabled (best effort)</small>' :
       window.Notification.permission==='denied' ? '<small>Phone alerts blocked in browser settings</small>' :
       '<button type="button" class="btn btn-sm" data-action="beginner-enable-notifications">Enable phone notifications</button>')
    : '<small>Phone notifications unavailable in this browser</small>';
 const alarmSettings=`
   <div class="beginner-timer-heading">
     <strong>Cooking reminders</strong>
     <button type="button" class="btn btn-sm beginner-alarm-settings-toggle"
       data-action="beginner-toggle-alarm-settings" aria-expanded="${beginnerAlarmSettingsExpanded}" aria-controls="beginner-alarm-settings">Alarm settings</button>
   </div>
   <div id="beginner-alarm-settings" ${beginnerAlarmSettingsExpanded?'':'hidden'}>
     <div class="beginner-timer-settings">
       <label for="beginner-alarm-volume">Alarm volume <strong id="beginner-alarm-volume-value">${beginnerAlarmVolume}%</strong></label>
       <input type="range" id="beginner-alarm-volume" min="0" max="100" step="5" value="${beginnerAlarmVolume}" aria-label="Cooking alarm volume">
       <button type="button" class="btn btn-sm" data-action="beginner-test-alarm">Test alarm</button>
       <div class="beginner-phone-alerts">${notifyControls}</div>
       <p class="beginner-timer-sound-note">${soundReady?'Three-ding alarm enabled.':'Tap Test alarm to enable and check sound.'} Check your media volume. The alarm repeats until stopped while the browser allows it. If you switch apps, close this page or lock your phone, alerts can be late or missed. Set a backup in your Clock app.</p>
     </div>
   </div>`;
 return `<aside class="beginner-timers" aria-label="Your cooking reminders"><button type="button" class="beginner-timer-bar ${due?'timer-due':''}" data-action="beginner-toggle-timers" aria-expanded="${beginnerTimersExpanded}" aria-controls="beginner-timer-details" aria-label="${beginnerTimersExpanded?'Hide':'View'} cooking timers"><span class="beginner-timer-summary"><strong>⏱ ${count}</strong><span title="${esc(next.title)}">${esc(next.title)}</span></span><output data-beginner-timer="${esc(next.id)}" aria-label="Time remaining for ${esc(next.title)}">${timerText(next,now)}</output><span class="beginner-timer-view">${beginnerTimersExpanded?'Close ↑':'View ↓'}</span></button>${beginnerTimersExpanded?`<div id="beginner-timer-details" class="beginner-timer-details">${window.CookingNativeAlarms?'':'<small data-beginner-screen-wake>'+esc(beginnerScreenWakeStatus())+'</small>'}${alarmSettings}${[...beginnerTimers].sort((a,b)=>a.deadline-b.deadline).map(t=>`<section class="beginner-running-timer ${t.deadline<=now?'timer-due':''}" data-timer-card="${esc(t.id)}" aria-label="Timer: ${esc(t.title)}"><div class="beginner-timer-label"><strong>${esc(t.title)}</strong><small>${esc(t.recipeTitle||recipeById(t.recipeId)?.title||'Cooking timer')}</small></div><output data-beginner-timer="${esc(t.id)}" aria-label="Time remaining for ${esc(t.title)}">${timerText(t,now)}</output><div class="beginner-timer-controls">${t.simmerTimerId?(t.deadline<=now?`<button type="button" class="beginner-timer-stop" data-action="beginner-stop-timer" data-timer-id="${esc(t.id)}">Stirred</button>`:''):`${[1,2,3].map(m=>`<button type="button" data-action="beginner-extend-timer" data-timer-id="${esc(t.id)}" data-minutes="${m}" aria-label="Add ${m} ${m===1?'minute':'minutes'} to ${esc(t.title)}">+${m} min</button>`).join('')}<button type="button" class="beginner-timer-stop" data-action="beginner-stop-timer" data-timer-id="${esc(t.id)}" aria-label="Stop timer for ${esc(t.title)}">Stop</button>`}</div></section>`).join('')}</div>`:''}<span id="beginner-timer-announcement" class="sr-only" role="status" aria-live="assertive"></span></aside>`;
}
function refreshBeginnerTimerPanels(){
 syncBeginnerScreenWake();
 const active=document.activeElement,action=active?.dataset?.action,timerId=active?.dataset?.timerId,minutes=active?.dataset?.minutes;
 const details=document.getElementById('beginner-timer-details'),scrollTop=details?.scrollTop||0;
 const rack=document.getElementById('guide-timer-rack');if(rack)rack.innerHTML=renderBeginnerTimers();
 renderGlobalBeginnerTimers();
 const panel=document.getElementById('beginner-timer-details');if(panel)panel.scrollTop=scrollTop;
 if(active?.id==='beginner-alarm-volume'&&beginnerAlarmSettingsExpanded){
  document.getElementById('beginner-alarm-volume')?.focus({preventScroll:true});
 }else if(action&&action.startsWith('beginner-')){
  const buttons=[...document.querySelectorAll('[data-action]')];
  const same=buttons.find(b=>b.dataset.action===action&&b.dataset.timerId===timerId&&b.dataset.minutes===minutes);
  (same||buttons.find(b=>b.dataset.action==='beginner-toggle-timers'))?.focus({preventScroll:true});
 }
}
function tickBeginnerTimers(){
 if(!beginnerTimers.length)return;
 const now=Date.now(),due=[],newlyDue=[];
 // After suspension, a missed halfway cue must not override the final check.
 const endedTurns=beginnerTimers.filter(t=>{
   const i=t.id.lastIndexOf('|turn-');
   return i>0&&!beginnerTimers.some(main=>main.id===t.id.slice(0,i)&&main.deadline>now);
 });
 for(const t of endedTurns)removeBeginnerTimer(t.id);
 const endedStirs=beginnerTimers.filter(t=>t.simmerTimerId&&!beginnerTimers.some(main=>main.id===t.simmerTimerId&&main.deadline>now));
 for(const stir of endedStirs)removeBeginnerTimer(stir.id);
 for(const t of beginnerTimers){
  if(t.deadline<=now&&!announcedBeginnerTimers.has(t.id)){
   announcedBeginnerTimers.add(t.id);t.alertedAt=t.deadline;due.push(t.title);newlyDue.push(t);
  }
 }
 if(newlyDue.length&&document.visibilityState==='hidden')notifyDueBeginnerTimers(newlyDue);
 if(newlyDue.length||endedStirs.length||endedTurns.length){
   saveBeginnerTimers();refreshBeginnerTimerPanels();
   const a=document.getElementById('beginner-timer-announcement');
   if(a&&due.length)a.textContent=due.join('; ');
 }
 const overdue=beginnerTimers.filter(t=>t.deadline<=now);
 // A loud repeating local alarm works when browser audio is running. Background browsers can suspend this.
 if(overdue.length && now-beginnerLastAlarmAt>=15000){
   if(playBeginnerAlarm('__due-reminders')){
     beginnerLastAlarmAt=now;
     if(document.visibilityState!=='hidden'){try{navigator.vibrate?.([220,110,220]);}catch{}}
   }
 }else if(!overdue.length)stopDueAlarmIfAllStopped();
 document.querySelectorAll('[data-beginner-timer]').forEach(el=>{
  const t=beginnerTimers.find(t=>t.id===el.dataset.beginnerTimer);
  if(t){const label=timerText(t,now);if(el.textContent!==label)el.textContent=label;}
 });
}
setInterval(tickBeginnerTimers,500);
syncBeginnerScreenWake();
window.addEventListener('pagehide',releaseBeginnerScreenWake);
document.addEventListener('visibilitychange',()=>{
 syncBeginnerScreenWake();
 if(document.visibilityState==='visible'){
   // If the browser suspended audio while away, sound again for still-unacknowledged overdue reminders.
   if(Date.now()-beginnerLastAlarmAt>1500)beginnerLastAlarmAt=0;
   if(beginnerTimers.length)armBeginnerAudio();
   tickBeginnerTimers();
 }
});
window.addEventListener('pageshow',()=>{
 syncBeginnerScreenWake();
 if(document.visibilityState==='visible'&&beginnerTimers.some(t=>t.deadline<=Date.now()))tickBeginnerTimers();
});
function stepTools(tools,optionalThermometer){
 const list=new Set(tools.filter(Boolean).map(tool=>equipmentLabel(tool,optionalThermometer)));
 if(list.has('Non-slip board and knife')){
  for(const name of ['Board','Non-slip board','Knife','Sharp knife'])list.delete(name);
 }
 if(list.has('Large spoon')&&list.has('Heatproof spoon or spatula')&&!list.has('Heatproof spoon')){
  list.delete('Large spoon');
  list.delete('Heatproof spoon or spatula');
  list.add('Large heatproof spoon');
 }
 if(list.has('Heatproof spoon')||list.has('Large heatproof spoon')){
  list.delete('Large spoon');
  list.delete('Heatproof spoon or spatula');
  list.delete('Spoon or spatula');
 }
 if(list.has('Spatula'))list.delete('Heatproof spoon or spatula');
 return [...list];
}
// State on entry, in order of subsequent appearances of this ingredient.
const potatoStages={
  'shepherds-pie':['peeled and chopped', 'brought to the boil', 'simmering in the pan', 'boiled and drained', 'mashed'],
  'chicken-roast':['chopped', 'part-roasted', 'roasted'],
  'beef-stew':['in the stew', 'in the stew'],
  'salmon-traybake':['chopped', 'in the roasting tray'],
  'pork-chops':['boiled and drained', 'mashed'],
  'greek-lamb-traybake':['roasted'],
  'creamy-chicken-mushroom':['boiled, still in the pan', 'mashed'],
  'beef-sweet-potato-pie':['mashed'],
  'sweet-potato-enchiladas':['roasted'],
  'pork-apple-meatballs':['peeled and chopped in cold water', 'in the saucepan', 'simmering in the pan'],
  'dinner-sausage-veg-traybake':['scrubbed and cut', 'on the roasting tray', 'part-roasted', 'part-roasted', 'turned on the tray', 'on the tray'],
  'breakfast-pepper-potato-hash':['boiled, still in the pan', 'boiled and drained', 'pan-fried', 'pan-fried'],
  'breakfast-potato-spinach-frittata':['boiled and drained', 'boiled and drained', 'in the frying pan'],
  'lunch-leek-potato-soup':['in the soup', 'simmered in the soup'],
  'lunch-carrot-coriander-soup':['in the soup'],
  'lamb-lancashire-hotpot':['layered in the dish', 'baked under cover'],
  'fish-pie-cheddar-mash':['boiled, still in the pan', 'mashed'],
  'pork-schnitzel-potatoes':['boiled and drained'],
  'tuna-pea-fishcakes':['boiled, still in the pan', 'mashed', 'in the fishcake mixture'],
  'lentil-cottage-pie':['in the saucepan', 'simmering in the pan'],
  'sweet-potato-peanut-stew':['in the stew', 'in the stew', 'in the stew'],
  'sausage-mash-beans':['peeled and chopped in water', 'simmering in the pan', 'mashed'],
  'chicken-olive-cacciatore':['peeled and chopped'],
  'chicken-sweetcorn-chowder':['peeled and chopped'],
  'pork-balsamic-roast':['peeled and chopped'],
  'ham-potato-gratin':['peeled and chopped', 'sliced, simmered and drained'],
  'beef-japanese-style-curry':['peeled and chopped'],
  'slow-pork-pear':['peeled and chopped'],
  'slow-pork-mushroom-mustard':['peeled and chopped'],
  'slow-beef-wine-olive':['peeled and chopped'],
  'slow-sweet-potato-chickpea':['scrubbed and chopped'],
  'crispy-garlic-chicken-crushed-potatoes':['simmering in the pan'],
  'cheeseburger-jacket-potatoes':['baked'],
  'pork-tenderloin-caper-tomato':['boiled and drained'],
  'cajun-chicken-corn-potato-skillet':['boiled and drained'],
  'turkey-sweetcorn-potato-hash':['boiled and drained'],
  'chicken-cabbage-sage-mash-pie':['mashed'],
  'chicken-carrot-thyme-hotpot':['parboiled and drained'],
  'chicken-leek-new-potatoes':['boiled, still in the pan'],
  'chicken-spinach-cheddar-potato-halves':['baked'],
  'chicken-spinach-potato-egg-hash':['parboiled and drained'],
  'chicken-leek-potato-egg-bake':['parboiled and drained'],
  'chicken-broccoli-mustard-potato-tray':['roasted'],
  'beef-carrot-cheddar-cottage-pie':['mashed'],
  'beef-mince-leek-hotpot':['parboiled and drained'],
  'beef-mince-carrots-new-potatoes':['boiled, still in the pan'],
  'beef-cabbage-potato-halves':['baked'],
  'beef-carrot-potato-hash':['parboiled and drained'],
  'beef-spinach-potato-egg-bake':['parboiled and drained'],
  'beef-pea-thyme-crisp-potato-tray':['roasted'],
  'pork-and-leek-mash-pie':['mashed'],
  'savoury-pork-mince-sweetcorn-potatoes':['boiled, still in the pan'],
  'pork-mushroom-potato-halves':['baked'],
  'pork-mince-mushroom-hash-eggs':['parboiled and drained'],
  'pork-pea-potato-egg-bake':['parboiled and drained'],
  'pork-carrot-crisp-potato-tray':['roasted'],
  'lamb-shepherds-pie-cabbage-thyme':['mashed'],
  'quick-lamb-peas-lancashire-style-hotpot':['parboiled and drained'],
  'lamb-mince-mushrooms-new-potatoes':['boiled, still in the pan'],
  'lamb-mint-pea-potato-halves':['baked'],
  'lamb-cabbage-potato-hash-eggs':['parboiled and drained'],
  'lamb-spinach-crisp-potato-tray':['roasted'],
  'sunday-roast-chicken':['parboiled and drained'],
  'sunday-roast-beef':['parboiled and drained'],
  'paprika-chicken-chips-beans':['roasted as chips'],
  'tuna-sweetcorn-microwave-jackets':['heated in their skins'],
  'chilli-cheddar-jacket-potatoes':['heated in their skins'],
  'cottage-cheese-chive-jackets':['heated in their skins'],
  'corned-beef-potato-bean-hash':['boiled and drained'],
  'potato-waffles-beans-sausages':['mashed'],
  'breakfast-crispy-rosti-eggs':['fried as rösti'],
};
// Ingredient states at step entry, keyed by recipe ID, zero-based guide task and ingredient ID.
const guideEntryStates={
  "lamb-koftas":{"3":{"red-onion":"grated"},"4":{"lamb-mince":"in the kofta mixture","cumin":"in the kofta mixture","paprika":"in the kofta mixture","garlic":"in the kofta mixture","ground-coriander":"in the kofta mixture","red-onion":"in the kofta mixture"},"6":{"lamb-mince":"shaped into koftas"},"7":{"lemon":"juice from another quarter for the salad"},"9":{"flatbreads":"warmed","greek-yoghurt":"in the lemon yoghurt","lamb-mince":"fried koftas","cucumber":"in the diced salad","tomatoes":"in the diced salad"},"10":{"lamb-mince":"in the assembled koftas and flatbreads","greek-yoghurt":"in the assembled koftas and flatbreads"},"11":{"lemon":"remaining juice to taste"}},
  "lamb-tagine":{"1":{"diced-lamb":"patted dry"},"3":{"onion":"in the pan","carrots":"in the pan"},"5":{"diced-lamb":"browned in batches"},"6":{"diced-lamb":"in the tagine"},"7":{"diced-lamb":"in the tagine","chopped-tomatoes":"in the tagine","veg-stock":"in the tagine"},"11":{"couscous":"soaked and fluffed","lemon":"reserved wedges","diced-lamb":"in the simmered tagine"}},
  "chicken-fajitas":{"5":{"chicken":"sliced and coated"},"7":{"peppers":"seasoned in the pan","onion":"seasoned in the pan"},"8":{"chicken":"fried in batches"},"10":{"lime":"reserved juice, start with half","greek-yoghurt":"in the lime yoghurt","chicken":"in the fajita filling"}},
  "pesto-chicken":{"1":{"pasta":"weighed, still dry"},"2":{"pesto":"set aside for the sauce","cherry-tomatoes":"set aside for the sauce","spinach":"set aside for the sauce","cream-cheese":"set aside for the sauce"},"3":{"pasta":"in the boiling water"},"5":{"chicken":"chilled"},"7":{"chicken":"cut into pieces","olive-oil":"heated in the pan"},"8":{"chicken":"pan-fried","cherry-tomatoes":"halved"},"9":{"chicken":"in the frying pan","cherry-tomatoes":"in the frying pan"},"10":{"garlic":"crushed"},"11":{"spinach":"washed"},"12":{"pesto":"measured for the sauce","cream-cheese":"measured for the sauce"},"13":{"chicken":"in the sauce","pasta":"drained, use the saved cooking water here","cherry-tomatoes":"softened in the pan"},"14":{"chicken":"in the sauce","pasta":"drained, with cooking water saved","pesto":"in the pesto sauce","spinach":"in the pesto sauce","cream-cheese":"in the pesto sauce"},"15":{"olive-oil":"already in the pan"},"16":{"pesto":"in the loosened sauce"},"17":{"pasta":"tossed with the sauce","pesto":"tossed with the sauce","lemon":"tossed with the sauce","olive-oil":"tossed with the sauce"}},
  "chicken-roast":{"4":{"olive-oil":"remaining half"},"5":{"mustard":"in the honey-mustard glaze","honey":"in the honey-mustard glaze","garlic":"in the honey-mustard glaze","lemon":"in the honey-mustard glaze","olive-oil":"in the honey-mustard glaze"},"6":{"mustard":"glaze half for coating raw chicken","honey":"glaze for coating the chicken"},"7":{"chicken-thighs":"coated in glaze"},"8":{"chicken-thighs":"coated in glaze","carrots":"part-roasted","red-onion":"quartered"},"9":{"chicken-thighs":"roasting on the tray","mustard":"clean half of the glaze reserved earlier","honey":"clean glaze reserved earlier"},"10":{"chicken-thighs":"glazed and roasted"},"11":{"lemon":"remaining juice","chicken-thighs":"rested"}},
  "beef-chilli":{"4":{"onion":"in the pan with the spices","chilli-powder":"in the pan with the spices","peppers":"in the pan with the spices","garlic":"in the pan with the spices","tomato-puree":"in the pan with the spices","smoked-paprika":"in the pan with the spices","ground-cumin":"in the pan with the spices"},"5":{"beef-mince":"browned in batches"},"6":{"beef-mince":"in the chilli","kidney-beans":"in the chilli","chopped-tomatoes":"in the chilli"},"9":{"rice":"prepared following the packet","lime":"remaining half for serving","beef-mince":"simmered in the chilli"}},
  "beef-bolognese":{"1":{"olive-oil":"heated in the pan"},"5":{"beef-mince":"browned in the pan"},"8":{"spaghetti":"boiled"},"9":{"spaghetti":"boiled"},"10":{"spaghetti":"tossed with sauce"}},
  "beef-stew":{"1":{"diced-beef":"browned in batches","plain-flour":"on the browned beef","olive-oil":"in the pan"},"2":{"olive-oil":"left in the pan"},"5":{"diced-beef":"browned and set aside","beef-stock":"remaining stock"},"8":{"diced-beef":"in the stew"},"9":{"diced-beef":"in the stew"}},
  "tomato-pasta":{"1":{"pasta":"dry, ready to boil"}},
  "mushroom-risotto":{"1":{"veg-stock":"kept warm"},"5":{"veg-stock":"kept warm"},"6":{"risotto-rice":"in the risotto pan","veg-stock":"remaining warm stock"},"7":{"veg-stock":"remaining warm stock"},"8":{"mushrooms":"browned and set aside","butter":"remaining half"}},
  "halloumi-couscous":{"3":{"chickpeas":"drained and dried"},"4":{"olive-oil":"on the roasting tray","chickpeas":"on the roasting tray"},"6":{"couscous":"covered and soaking"},"8":{"halloumi":"dried and sliced"},"9":{"couscous":"rested"},"10":{"halloumi":"pan-fried","harissa-paste":"on the roasted vegetables"},"11":{"halloumi":"in the assembled bowls","couscous":"in the assembled bowls","lemon":"in the assembled bowls","fresh-parsley":"in the assembled bowls","greek-yoghurt":"in the assembled bowls","harissa-paste":"in the assembled bowls"}},
  "salmon-traybake":{"3":{"olive-oil":"remaining oil"},"6":{"salmon":"roasted, ready to check"},"7":{"lemon":"in the dressing"}},
  "tuna-pasta":{"3":{"passata":"in the tomato sauce","mustard":"in the tomato sauce","garlic":"in the tomato sauce","olive-oil":"in the tomato sauce"},"4":{"pasta":"boiled, cooking water reserved"},"6":{"pasta":"drained"},"7":{"cheddar":"grated for the topping"},"8":{"tuna":"in the assembled pasta bake","mustard":"in the assembled pasta bake"},"9":{"tuna":"in the baked dish","mustard":"in the baked dish"}},
  "cod-parcels":{"8":{"lemon":"juice for the couscous"},"9":{"cod":"in the parcels","couscous":"prepared to serve"},"10":{"cod":"in the opened parcels","couscous":"fluffed"}},
  "sausage-gnocchi":{"5":{"passata":"in the sauce"},"6":{"passata":"simmered in the sauce"}},
  "pork-chops":{"3":{"pork-chops":"dried and seasoned"},"4":{"pork-chops":"pan-fried, ready to check","olive-oil":"in the frying pan"},"5":{"pork-chops":"pan-fried"},"6":{"pork-chops":"resting, juices saved"},"10":{"pork-chops":"resting, juices saved","broccoli":"steamed"}},
  "pork-stirfry":{"4":{"pork-strips":"stir-fried in batches","vegetable-oil":"in the pan"},"5":{"pork-strips":"set aside"},"6":{"pork-strips":"set aside"},"7":{"lime":"in the sweet chilli sauce","vegetable-oil":"already in the pan"},"8":{"lime":"in the sauce"},"9":{"sesame-oil":"measured for finishing","vegetable-oil":"already in the pan","soy-sauce":"in the sauce"}},
  "chickpea-curry":{"4":{"curry-powder":"in the pan with the spices","garlic":"in the pan with the spices","fresh-ginger":"in the pan with the spices","tomato-puree":"in the pan with the spices"},"9":{"rice":"prepared following the packet"}},
  "lentil-bolognese":{"3":{"tomato-puree":"in the pan"},"5":{"lentils":"in the lentil ragù","chopped-tomatoes":"in the lentil ragù"},"6":{"lentils":"simmering in the ragù","chopped-tomatoes":"simmering in the ragù"},"9":{"balsamic-vinegar":"in the sauce"},"10":{"balsamic-vinegar":"in the dressed pasta"}},
  "three-bean-chilli":{"6":{"chilli-powder":"half in the pan, keep the rest for tasting later"},"8":{"chopped-tomatoes":"in the chilli base","veg-stock":"in the chilli base"},"9":{"kidney-beans":"drained and rinsed","black-beans":"drained and rinsed","cannellini-beans":"drained and rinsed"},"10":{"kidney-beans":"in the chilli","black-beans":"in the chilli","cannellini-beans":"in the chilli"},"12":{"rice":"prepared to serve"}},
  "veggie-fajitas":{"3":{"black-beans":"ready to drain and rinse"},"4":{"tomatoes":"ready to dice","fresh-coriander":"ready to chop"},"6":{"peppers":"coated in spices","mushrooms":"coated in spices","smoked-paprika":"on the vegetables","ground-cumin":"on the vegetables","rapeseed-oil":"first half on the vegetables"},"8":{"garlic":"in the vegetable filling"},"9":{"black-beans":"drained and rinsed","rapeseed-oil":"half reserved for the beans"},"10":{"lime":"juice for the salsa","tomatoes":"diced","fresh-coriander":"chopped"},"12":{"black-beans":"warmed"},"13":{"lime":"remaining wedges for serving","black-beans":"in the tortillas"}},
  "mint-lamb-meatballs":{"2":{"lamb-mince":"in the meatball mixture","red-onion":"in the meatball mixture","garlic":"in the meatball mixture","fresh-mint":"in the meatball mixture","ground-cumin":"in the meatball mixture"},"4":{"olive-oil":"heated in the pan"},"5":{"red-onion":"remaining diced onion"},"6":{"passata":"measured for the sauce","smoked-paprika":"remaining half for the sauce"},"7":{"passata":"in the sauce"},"9":{"couscous":"soaking in stock","veg-stock":"added to the couscous"},"10":{"lemon":"zest and juice for the couscous"},"11":{"fresh-mint":"in the meatballs","couscous":"prepared with lemon"},"12":{"fresh-mint":"in the meatballs","couscous":"prepared with lemon"}},
  "greek-lamb-traybake":{"5":{"garlic":"coating the vegetables","lemon":"coating the vegetables","olive-oil":"coating the vegetables"},"6":{"lamb-leg-steak":"diced","cherry-tomatoes":"ready for the tray"},"9":{"lamb-leg-steak":"roasted, ready to check"},"10":{"lemon":"remaining lemon","feta":"ready to crumble"},"11":{"lemon":"on the finished traybake","feta":"on the finished traybake"}},
  "lamb-aubergine-rice":{"4":{"aubergine":"rinsed and diced"},"5":{"olive-oil":"remaining half"},"7":{"aubergine":"fried in batches","lamb-mince":"browned"},"9":{"lamb-mince":"simmered with aubergine","rice":"prepared following the packet","plain-yoghurt":"in the lemon yoghurt","lemon":"in the lemon yoghurt"},"10":{"rice":"served with the lamb"}},
  "ginger-chicken-rice":{"3":{"chicken":"sliced"},"5":{"chicken":"sliced"},"6":{"chicken":"pan-fried","broccoli":"divided into florets"},"7":{"honey":"whisked into the sauce"},"8":{"rice":"prepared following the packet","lime":"juice for finishing"}},
  "lemon-chicken-orzo":{"2":{"chicken-thighs":"ready to brown"},"5":{"chicken-thighs":"browned","orzo":"in the pan"},"6":{"veg-stock":"in the orzo","baby-spinach":"ready to wilt"},"7":{"lemon":"ready to stir in","vegetarian-cheese":"ready to stir in"},"8":{"veg-stock":"in the orzo","vegetarian-cheese":"in the orzo"}},
  "creamy-chicken-mushroom":{"4":{"chicken":"cut into pieces"},"7":{"chicken":"browned and set aside"},"8":{"chicken":"in the mustard sauce"}},
  "beef-sesame-rice":{"5":{"fresh-ginger":"grated"},"6":{"carrots":"in the pan"},"8":{"beef-mince":"browned and broken up"},"9":{"soy-sauce":"in the honey and soy sauce"},"10":{"rice":"prepared following the packet","spring-onions":"washed and shredded"},"11":{"rice":"served with the beef"}},
  "beef-pepper-skillet":{"1":{"rice-noodles":"ready to boil"},"2":{"fresh-ginger":"ready to grate"},"3":{"rice-noodles":"ready to drain","peppers":"thinly sliced","red-onion":"thinly sliced","garlic":"crushed","fresh-ginger":"grated"},"5":{"beef-strips":"weighed"},"6":{"beef-strips":"ready to pat dry"},"7":{"rapeseed-oil":"first half for frying"},"8":{"beef-strips":"patted dry"},"9":{"beef-strips":"fried in batches","rapeseed-oil":"first portion in the pan"},"10":{"beef-strips":"set aside","rapeseed-oil":"first portion in the pan"},"11":{"rapeseed-oil":"remaining oil"},"12":{"peppers":"thinly sliced","red-onion":"thinly sliced"},"13":{"garlic":"crushed","fresh-ginger":"grated"},"14":{"beef-strips":"set aside","rapeseed-oil":"in the pan"},"15":{"soy-sauce":"measured","rapeseed-oil":"in the pan","sesame-oil":"measured"},"16":{"beef-strips":"set aside","soy-sauce":"tossed with the noodles","rapeseed-oil":"already in the pan","sesame-oil":"tossed with the noodles"},"17":{"beef-strips":"set aside","rapeseed-oil":"in the pan"},"18":{"soy-sauce":"in the noodle sauce"},"19":{"lime":"juice for finishing"},"20":{"soy-sauce":"in the sauce, adjust to taste","lime":"squeezed over the noodles"},"21":{"soy-sauce":"in the seasoned noodles","lime":"in the seasoned noodles"}},
  "sweet-potato-enchiladas":{"4":{"black-beans":"drained and rinsed"},"7":{"tortillas":"filled and rolled","passata":"remaining sauce"},"8":{"tortillas":"in the assembled dish","passata":"in the assembled dish","cheddar":"in the assembled dish"}},
  "paneer-pea-masala":{"4":{"fresh-ginger":"grated"},"7":{"paneer":"cubed"},"8":{"paneer":"in the sauce","frozen-peas":"in the sauce"},"10":{"rice":"prepared following the packet"},"11":{"rice":"prepared rice"}},
  "spinach-mushroom-gnocchi":{"7":{"spinach":"ready to wilt"},"8":{"gnocchi":"boiled"},"9":{"vegetarian-cheese":"ready for finishing"},"10":{"veg-stock":"in the sauce","vegetarian-cheese":"in the sauce"}},
  "paprika-cod-beans":{"2":{"butter-beans":"ready to drain"},"5":{"butter-beans":"drained and rinsed"},"6":{"butter-beans":"in the sauce","chopped-tomatoes":"in the sauce"},"8":{"cod":"in the sauce","baby-spinach":"ready to wilt"}},
  "miso-salmon-rice":{"4":{"white-miso":"mixed into the glaze","honey":"mixed into the glaze","soy-sauce":"mixed into the glaze"},"6":{"cucumber":"sliced"},"7":{"cucumber":"in the dressed cucumber","lime":"in the dressed cucumber","sesame-oil":"in the dressed cucumber","white-miso":"in the glaze","soy-sauce":"in the glaze"},"8":{"salmon":"roasted","rice":"prepared following the packet","cucumber":"dressed","spring-onions":"prepared for serving"},"9":{"rice":"on the plate"}},
  "crunchy-fish-tacos":{"1":{"carrots":"ready to shred","lime":"juice for the slaw"},"2":{"white-fish":"dried and cut into strips"},"3":{"white-fish":"dried and cut into strips","plain-flour":"in a separate coating bowl","eggs":"beaten in a separate bowl"},"5":{"white-fish":"coated"},"6":{"lime":"zest and juice for the yoghurt"},"7":{"white-fish":"baked strips"},"8":{"white-fish":"baked strips","tortillas":"warmed","plain-yoghurt":"mixed with lime"},"9":{"white-fish":"in the filled tortillas","tortillas":"in the filled tortillas","plain-yoghurt":"in the filled tortillas"}},
  "ginger-pork-noodles":{"2":{"pork-strips":"ready to stir-fry"},"3":{"pork-strips":"stir-fried","sesame-oil":"first portion in the pan"},"4":{"sesame-oil":"remaining oil"},"5":{"fresh-ginger":"grated"},"7":{"pork-strips":"stir-fried and set aside"},"8":{"pork-strips":"in the stir-fry"}},
  "pork-apple-meatballs":{"2":{"apples":"grated portion"},"3":{"pork-mince":"in the meatball mixture","onion":"in the meatball mixture","breadcrumbs":"in the meatball mixture"},"5":{"onion":"remaining onion"},"8":{"apples":"remaining apple"}},
  "paprika-pork-pepper-rice":{"4":{"pork-strips":"ready to fry"},"6":{"rice":"measured"},"8":{"rice":"in the pan"},"10":{"pork-strips":"fried in batches"},"12":{"rice":"simmered"}},
  "roasted-cauliflower-lentils":{"3":{"fresh-ginger":"grated","rapeseed-oil":"remaining oil"},"5":{"red-lentils":"in the lentil mixture","chopped-tomatoes":"in the lentil mixture","veg-stock":"in the lentil mixture"},"6":{"cauliflower":"prepared florets"},"7":{"cauliflower":"in the sauce","coconut-milk":"in the sauce"}},
  "lemon-chickpea-orzo":{"5":{"orzo":"in the pan"},"6":{"chickpeas":"drained and rinsed","baby-spinach":"ready to add"},"9":{"orzo":"simmered"}},
  "smoky-tofu-peanut-noodles":{"5":{"firm-tofu":"pressed"},"7":{"fresh-ginger":"grated"},"8":{"lime":"in the sauce, extra juice to taste"}},
  "breakfast-banana-porridge":{"1":{"porridge-oats":"measured for the porridge","milk":"measured for the porridge","ground-cinnamon":"measured for the porridge"},"2":{"porridge-oats":"mixed in the saucepan","milk":"mixed in the saucepan","ground-cinnamon":"mixed in the saucepan"},"3":{"porridge-oats":"heating in the pan"},"4":{"porridge-oats":"simmered"},"6":{"banana":"peeled and sliced"},"7":{"banana":"on the porridge"}},
  "breakfast-eggs-toast":{"2":{"eggs":"in the beaten egg mixture","milk":"in the beaten egg mixture"},"3":{"eggs":"scrambled"}},
  "breakfast-lemon-pancakes":{"2":{"sunflower-oil":"first spoonful in the batter"},"3":{"sunflower-oil":"remaining oil for the pan"},"8":{"lemon":"cut into wedges"}},
  "dinner-sausage-veg-traybake":{"6":{"olive-oil":"remaining oil"},"7":{"peppers":"prepared for the tray","olive-oil":"remaining oil for the tray","pork-sausages":"chilled"},"8":{"peppers":"on the roasting tray","olive-oil":"on the roasting tray"},"9":{"pork-sausages":"on the roasting tray"},"10":{"pork-sausages":"roasting, check before serving"},"11":{"pork-sausages":"roasting, check before serving"}},
  "dinner-red-lentil-soup":{"6":{"red-lentils":"rinsed and drained"},"7":{"chopped-tomatoes":"in the soup","veg-stock":"in the soup","smoked-paprika":"in the soup"},"8":{"red-lentils":"in the soup"},"9":{"red-lentils":"simmered in the soup"},"10":{"red-lentils":"simmered in the soup"},"11":{"veg-stock":"in the soup"},"12":{"veg-stock":"in the soup"}},
  "bakery-plain-scones":{"2":{"self-raising-flour":"measured for the dry mixture","baking-powder":"measured for the dry mixture","caster-sugar":"measured for the dry mixture"},"4":{"self-raising-flour":"in the dry mixture","butter":"cold and cubed"},"6":{"milk":"portion measured for the dough"},"10":{"milk":"remaining milk for brushing"}},
  "bakery-banana-muffins":{"3":{"butter":"melted and cooling"},"5":{"butter":"melted and cooled"},"6":{"self-raising-flour":"in the dry mixture"},"7":{"self-raising-flour":"in the batter"}},
  "bakery-soda-bread":{"2":{"plain-flour":"measured for the dry mixture","wholemeal-flour":"measured for the dry mixture","salt":"measured for the dry mixture"},"3":{"plain-flour":"in the flour mixture"},"4":{"plain-flour":"in the flour mixture"}},
  "bakery-golden-flapjack":{"3":{"butter":"weighed"},"5":{"porridge-oats":"measured"},"6":{"porridge-oats":"mixed with the syrup"}},
  "lunch-chicken-pepper-wraps":{"2":{"plain-yoghurt":"in the lemon yoghurt","lemon":"in the lemon yoghurt"},"5":{"peppers":"in the frying pan","olive-oil":"in the frying pan"},"6":{"peppers":"softened","olive-oil":"already in the pan"},"8":{"chicken":"chilled"},"9":{"chicken":"cut into strips"},"10":{"olive-oil":"remaining tablespoon"},"11":{"chicken":"cut into strips"},"12":{"chicken":"strips in the pan","olive-oil":"in the frying pan"},"13":{"chicken":"seasoned strips in the pan","olive-oil":"already in the pan"},"14":{"peppers":"softened and set aside","red-onion":"softened and set aside"},"16":{"chicken":"pan-fried strips","peppers":"reheated","tortillas":"warmed"},"17":{"plain-yoghurt":"in the chilled lemon yoghurt","lemon":"in the chilled lemon yoghurt"},"18":{"chicken":"in the filled wraps","peppers":"in the filled wraps","tortillas":"in the filled wraps","plain-yoghurt":"in the filled wraps","lemon":"in the filled wraps"}},
  "lunch-cheddar-tomato-toasties":{"3":{"mature-cheddar":"grated"},"4":{"bread-slices":"assembled sandwiches"},"5":{"bread-slices":"assembled sandwiches"},"6":{"bread-slices":"sandwiches in the pan"},"7":{"bread-slices":"toasted on one side","mature-cheddar":"inside the toasties"},"8":{"mature-cheddar":"inside the toasties"},"9":{"bread-slices":"in the pan","mature-cheddar":"inside the toasties"},"10":{"mature-cheddar":"inside the toasties"}},
  "lunch-hummus-crunch-pittas":{"4":{"cucumber":"washed"},"5":{"cucumber":"trimmed"},"6":{"cucumber":"quartered lengthways"},"8":{"pitta-breads":"warmed"},"9":{"chickpeas":"blended into the hummus","tahini":"blended into the hummus","lemon-juice":"blended into the hummus","garlic":"blended into the hummus","olive-oil":"blended into the hummus"},"10":{"cucumber":"cut and dried","baby-spinach":"ready for the filling"},"11":{"chickpeas":"in the hummus filling","tahini":"in the hummus filling","lemon-juice":"in the hummus filling","garlic":"in the hummus filling","olive-oil":"in the hummus filling"}},
  "lunch-lemon-chickpea-couscous":{"1":{"couscous":"weighed"},"2":{"couscous":"weighed","vegetable-stock":"measured for soaking"},"3":{"couscous":"soaking in the bowl","vegetable-stock":"poured over the couscous"},"4":{"couscous":"absorbing the stock","vegetable-stock":"in the couscous"},"8":{"couscous":"soaked","chickpeas":"drained and rinsed","roasted-peppers":"drained and chopped","lemon":"squeezed juice"},"9":{"chickpeas":"drained and rinsed","roasted-peppers":"drained and chopped","lemon":"juice for the dressing","olive-oil":"measured for the dressing","cherry-tomatoes":"washed and halved"},"10":{"couscous":"fluffed","chickpeas":"added to the couscous","roasted-peppers":"added to the couscous","lemon":"added to the couscous","olive-oil":"added to the couscous"},"11":{"lemon":"juice in the dressing"},"12":{"lemon":"in the dressed couscous"}},
  "lunch-egg-cress-sandwiches":{"1":{"eggs":"in the saucepan"},"2":{"eggs":"in the hot water"},"3":{"eggs":"boiled"},"4":{"eggs":"drained and cooled"},"5":{"eggs":"peeled"},"7":{"cress":"ready for the filling","eggs":"chopped"},"9":{"bread-slices":"laid out","eggs":"in the sandwich filling"},"10":{"bread-slices":"filled sandwiches"},"11":{"mayonnaise":"in the sandwich filling","eggs":"in the sandwich filling"}},
  "lunch-jackets-beans-cheese":{"6":{"mature-cheddar":"grated and chilled"},"9":{"baked-beans-tins":"heated in the saucepan"},"10":{"mature-cheddar":"grated"},"11":{"mature-cheddar":"on the potatoes"}},
  "breakfast-smoky-pepper-shakshuka":{"1":{"red-pepper":"thin strips"},"4":{"garlic":"in the tomato sauce","smoked-paprika":"in the tomato sauce","ground-cumin":"in the tomato sauce","chopped-tomatoes":"in the tomato sauce"},"6":{"eggs":"ready to crack"},"7":{"eggs":"in the sauce"},"8":{"eggs":"in the tomato sauce"}},
  "lunch-ginger-chicken-noodle-soup":{"2":{"chicken-breast":"whole breasts in the stock"},"3":{"chicken-breast":"poached and checked"},"4":{"chicken-breast":"lifted from the stock"},"5":{"mushrooms":"ready to slice"},"6":{"chicken-breast":"shredded","chicken-stock":"hot poaching stock"},"7":{"mushrooms":"sliced"},"8":{"spring-onion":"most of the sliced onions, save some to serve"},"9":{"chicken-stock":"in the broth","soy-sauce":"in the broth"},"10":{"chicken-stock":"in the broth","soy-sauce":"in the broth","spring-onion":"remaining sliced spring onion"}},
  "bakery-cheddar-chive-scones":{"2":{"self-raising-flour":"measured for the dry mix","baking-powder":"measured for the dry mix","mustard-powder":"measured for the dry mix"},"3":{"self-raising-flour":"in the dry mixture"},"6":{"mature-cheddar":"grated, some reserved for topping","milk":"mixed into the dough"},"7":{"mature-cheddar":"grated, some reserved for topping","milk":"in the dough"},"8":{"mature-cheddar":"remaining grated topping","milk":"optional extra for brushing"}},
  "breakfast-berry-overnight-oats":{"1":{"porridge-oats":"mixed together","milk":"mixed together","ground-cinnamon":"mixed together"},"2":{"porridge-oats":"portioned for chilling"},"3":{"milk":"in the chilled oats, extra if needed"}},
  "breakfast-cinnamon-french-toast":{"3":{"large-eggs":"in the egg coating"},"4":{"bread-slices":"remaining slices","butter":"remaining portion for frying","vegetable-oil":"remaining portion for frying"},"5":{"bread-slices":"pan-fried"}},
  "breakfast-pepper-potato-hash":{"8":{"feta":"crumbled over the potatoes","eggs":"in the pan"}},
  "breakfast-avocado-burritos":{"2":{"eggs":"beaten"},"3":{"eggs":"beaten"},"5":{"eggs":"scrambled"}},
  "breakfast-potato-spinach-frittata":{"6":{"cheddar":"remaining half","eggs":"in the pan"},"7":{"cheddar":"on the frittata"}},
  "breakfast-creamy-mushroom-toast":{"2":{"mushrooms":"fried in batches"},"5":{"fresh-parsley":"prepared for finishing"},"7":{"mushrooms":"in the creamy sauce","bread-slices":"toasted"}},
  "breakfast-granola-yoghurt-pots":{"2":{"porridge-oats":"in the granola mixture"},"3":{"porridge-oats":"spread on the tray"},"5":{"raisins":"ready to add after cooling"}},
  "lunch-vegetable-minestrone":{"5":{"pasta":"in the soup"},"6":{"pasta":"simmered in the soup","kale":"simmered in the soup"},"7":{"cannellini-beans":"simmered in the soup"},"8":{"cannellini-beans":"simmered in the soup"}},
  "lunch-coronation-chicken-sandwiches":{"1":{"chicken-breast":"pan-fried"},"3":{"chicken-breast":"cooled","mayonnaise":"in the coronation dressing","curry-powder":"in the coronation dressing","mango-chutney":"in the coronation dressing"},"4":{"chicken-breast":"mixed into the filling"}},
  "lunch-tuna-white-bean-salad":{"1":{"lemon":"in the dressing","olive-oil":"in the dressing"},"4":{"tuna":"flaked"},"5":{"salad-leaves":"divided between plates"}},
  "lunch-black-bean-quesadillas":{"1":{"black-beans":"mixed into the filling","cheddar":"mixed into the filling","spring-onions":"mixed into the filling","ground-cumin":"mixed into the filling"},"3":{"cheddar":"in the filling"},"4":{"cheddar":"in the folded tortillas","tortillas":"in the folded tortillas"},"5":{"cheddar":"in the pan","tortillas":"in the pan"}},
  "lunch-falafel-pittas":{"1":{"onion":"in the onion mixture","garlic":"in the onion mixture","vegetable-oil":"first half in the onion mixture"},"2":{"onion":"cooled with the garlic"},"3":{"chickpeas":"in the chickpea mixture","onion":"in the chickpea mixture","ground-cumin":"in the chickpea mixture","ground-coriander":"in the chickpea mixture","fresh-parsley":"in the chickpea mixture","plain-flour":"in the chickpea mixture"},"4":{"vegetable-oil":"remaining half"},"5":{"vegetable-oil":"heated in the pan"},"7":{"plain-yoghurt":"mixed with lemon"}},
  "lunch-greek-salad-flatbread":{"5":{"feta":"in the salad","olives":"in the salad"},"6":{"feta":"in the salad","olives":"in the salad","flatbread":"warmed"}},
  "lunch-mozzarella-pesto-ciabatta":{"4":{"salad-leaves":"in the sandwich"}},
  "lunch-carrot-coriander-soup":{"3":{"carrots":"in the soup","ground-coriander":"in the soup","veg-stock":"in the soup","fresh-coriander":"reserved for finishing"},"4":{"ground-coriander":"in the soup","fresh-coriander":"reserved for finishing"},"5":{"ground-coriander":"in the soup","fresh-coriander":"reserved for finishing"},"7":{"bread-slices":"ready to serve"}},
  "lunch-courgette-feta-fritters":{"3":{"vegetable-oil":"heated in the pan"}},
  "lunch-beetroot-lentil-salad":{"3":{"quinoa":"cooked"},"5":{"beetroot":"cooked"}},
  "chicken-tikka-masala-rice":{"4":{"chicken-breast":"in the sauce","chopped-tomatoes":"in the sauce"},"5":{"chicken-breast":"simmering in the sauce"},"7":{"chicken-breast":"simmered in the sauce"},"9":{"rice":"drained"}},
  "chicken-katsu-rice":{"4":{"carrots":"softened in the sauce"},"5":{"plain-flour":"three quarters reserved for coating"},"6":{"vegetable-oil":"remaining oil"},"7":{"chicken-breast":"breaded"},"8":{"chicken-breast":"baked","rice":"ready to boil"},"9":{"chicken-breast":"baked","rice":"prepared following the packet"}},
  "chicken-satay-cucumber-rice":{"2":{"chicken-breast":"sliced and coated in the marinade"},"6":{"chicken-breast":"marinated"},"9":{"chicken-breast":"pan-fried strips","cucumber":"dressed"}},
  "chicken-chorizo-jambalaya":{"3":{"chorizo":"prepared for the pan","onion":"prepared for the pan","red-pepper":"prepared for the pan","garlic":"prepared for the pan","cajun-spice":"prepared for the pan"},"4":{"chicken-breast":"browned and set aside"},"6":{"chicken-breast":"in the rice pan","long-grain-rice":"in the rice pan","chopped-tomatoes":"in the rice pan","chicken-stock":"in the rice pan"},"7":{"chicken-breast":"simmered, ready to check","long-grain-rice":"simmered, ready to check"}},
  "chicken-biryani-one-pan":{"5":{"chicken-breast":"in the pan","rice":"in the pan","raisins":"in the pan","chicken-stock":"in the pan"},"6":{"chicken-breast":"simmered, ready to check"},"7":{"chicken-breast":"in the covered pan","cardamom":"whole spices in the pan"},"8":{"cardamom":"whole spices in the pan","cinnamon-stick":"whole spices in the pan"}},
  "chicken-leek-puff-pie":{"3":{"chicken-thighs":"in the pan"},"4":{"chicken-thighs":"simmered in the filling"},"8":{"puff-pastry":"laid over the filling"},"9":{"puff-pastry":"vented and brushed"},"11":{"frozen-peas":"prepared following the packet"}},
  "turkey-bbq-meatloaf":{"3":{"onion":"in the onion mixture","garlic":"in the onion mixture","olive-oil":"in the onion mixture","tomato-puree":"in the onion mixture"},"4":{"onion":"cooled with the garlic"},"5":{"turkey-mince":"in the turkey mixture","onion":"in the turkey mixture","breadcrumbs":"in the turkey mixture"},"6":{"turkey-mince":"shaped into loaves"},"9":{"tomato-puree":"remaining portion for the beans","bbq-sauce":"remaining two thirds"},"10":{"cannellini-beans":"mixed with the sauce"}},
  "chicken-parmesan-spaghetti":{"3":{"olive-oil":"remaining half"},"7":{"spaghetti":"prepared following the packet"},"8":{"chicken-breast":"coated cutlets"}},
  "chicken-souvlaki-pittas":{"6":{"chicken-thighs":"coated and chilled"},"7":{"chicken-thighs":"spread on the tray"},"10":{"pitta-breads":"ready to warm"},"11":{"chicken-thighs":"baked and rested","greek-yoghurt":"in the cucumber yoghurt","pitta-breads":"warmed","salad-leaves":"prepared salad"}},
  "beef-burgers-wedges":{"3":{"beef-mince":"in the burger mixture","onion":"in the burger mixture"},"4":{"beef-mince":"shaped into patties","onion":"shaped into patties"},"5":{"vegetable-oil":"remaining half"},"6":{"vegetable-oil":"heated in the pan"},"8":{"ketchup":"ready for the buns"}},
  "beef-lasagne":{"3":{"beef-mince":"broken up in the pan"},"4":{"tomato-puree":"measured for the sauce","chopped-tomatoes":"measured for the sauce","beef-mince":"browned"},"7":{"hard-cheese":"half in the creamy sauce"},"8":{"mozzarella":"for the topping","hard-cheese":"remaining half"}},
  "beef-stroganoff-rice":{"3":{"mushrooms":"in the mushroom mixture","onion":"in the mushroom mixture","garlic":"in the mushroom mixture","olive-oil":"in the mushroom mixture","butter":"in the mushroom mixture","rice":"prepared following the packet"},"5":{"beef-strips":"dusted with flour"},"6":{"beef-strips":"seared"},"7":{"beef-strips":"in the pan with the vegetables","beef-stock":"ready for the sauce"}},
  "lamb-keema-peas":{"3":{"lamb-mince":"broken up"},"7":{"lamb-mince":"browned"},"8":{"rice":"prepared for serving"}},
  "lamb-lancashire-hotpot":{"5":{"diced-lamb":"browned in batches"},"6":{"diced-lamb":"in the hotpot"},"7":{"butter":"remaining melted half"},"8":{"diced-lamb":"under the potato layer","butter":"brushed over the potatoes"},"9":{"diced-lamb":"baked under cover"},"10":{"bay-leaves":"in the hotpot"}},
  "beef-ale-puff-pie":{"5":{"diced-beef":"browned in batches"},"6":{"diced-beef":"returned to the pan"},"7":{"bay-leaves":"in the filling"},"8":{"bay-leaves":"removed, do not add again"},"9":{"puff-pastry":"ready for the pie lid"},"11":{"puff-pastry":"ready for the pie lid"},"12":{"puff-pastry":"covering the pie"},"14":{"puff-pastry":"baked","frozen-peas":"prepared following the packet"}},
  "beef-meatballs-spaghetti":{"2":{"beef-mince":"in the meatball mixture","breadcrumbs":"in the meatball mixture","hard-cheese":"in the meatball mixture","onion":"in the meatball mixture"},"3":{"beef-mince":"shaped into meatballs"},"5":{"olive-oil":"remaining half"},"8":{"spaghetti":"boiled"}},
  "fish-pie-cheddar-mash":{"3":{"butter":"remaining half"},"5":{"milk":"remaining four fifths for the sauce"},"6":{"milk":"in the white sauce","butter":"in the white sauce","plain-flour":"in the white sauce","spring-onions":"in the white sauce"},"9":{"fish-pie-mix":"in the baking dish"}},
  "prawn-pea-paella":{"4":{"chopped-tomatoes":"in the paella pan","veg-stock":"in the paella pan"},"5":{"chopped-tomatoes":"simmering in the paella","veg-stock":"simmering in the paella","paella-rice":"simmering in the paella"},"6":{"paella-rice":"simmering in the paella"},"7":{"raw-prawns":"added to the rice","frozen-peas":"added to the rice"},"8":{"paella-rice":"simmered, ready to check"},"9":{"lemon":"ready to serve"}},
  "pork-schnitzel-potatoes":{"2":{"breadcrumbs":"mixed with sage"},"3":{"eggs":"coating the pork"},"7":{"frozen-peas":"prepared following the packet"}},
  "sausage-green-lentil-stew":{"1":{"olive-oil":"heated in the pan"},"4":{"pork-sausages":"browned"},"5":{"veg-stock":"in the lentil pan"},"6":{"veg-stock":"simmering with the lentils","green-lentils":"simmering with the lentils"},"7":{"pork-sausages":"simmering in the pan","green-lentils":"simmering in the pan"}},
  "tuna-pea-fishcakes":{"8":{"olive-oil":"final third reserved for the salad"}},
  "aubergine-caponata-bread":{"1":{"olive-oil":"two thirds heated in the pan"},"2":{"olive-oil":"remaining third"},"4":{"aubergine":"browned in batches"},"6":{"aubergine":"returned to the pan"},"7":{"aubergine":"simmered in the caponata","chopped-tomatoes":"simmered in the caponata","capers":"simmered in the caponata","raisins":"simmered in the caponata","olives":"simmered in the caponata"},"9":{"ciabatta":"ready to toast"}},
  "spinach-ricotta-cannelloni":{"4":{"spinach":"wilted"},"5":{"ricotta":"ready for the filling","vegetarian-cheese":"first half for the filling","nutmeg":"ready for the filling"},"6":{"spinach":"in the spinach filling"},"7":{"spinach":"in the spinach filling","cannelloni":"ready to fill"},"9":{"vegetarian-cheese":"remaining half"}},
  "squash-red-lentil-dhal":{"4":{"butternut-squash":"in the pan with the spices"}},
  "lemon-butterbeans-kale":{"3":{"butter-beans":"simmered in stock"},"5":{"kale":"simmered under cover"},"6":{"kale":"simmered"},"7":{"butter-beans":"in the pan, partly mashed","lemon":"juice for finishing","bread-slices":"toasted"}},
  "lentil-aubergine-moussaka":{"2":{"olive-oil":"remaining half"},"5":{"onion":"in the lentil sauce","garlic":"in the lentil sauce","olive-oil":"in the lentil sauce","chopped-tomatoes":"in the lentil sauce","veg-stock":"in the lentil sauce","ground-cinnamon":"in the lentil sauce"},"7":{"plain-yoghurt":"measured for the topping","eggs":"measured for the topping","plain-flour":"measured for the topping"},"8":{"aubergine":"roasted slices"},"9":{"plain-yoghurt":"in the yoghurt topping","cheddar":"in the yoghurt topping"}},
  "tofu-vegetable-fried-rice":{"2":{"vegetable-oil":"measured for frying"},"3":{"vegetable-oil":"heated in the pan"},"7":{"rice":"cooked from dry","firm-tofu":"fried"},"8":{"rice":"in the stir-fry"},"9":{"vegetable-oil":"already in the pan","spring-onions":"reserved green tops"},"10":{"rice":"stir-fried"}},
  "mushroom-spinach-wellingtons":{"2":{"olive-oil":"remaining oil"},"4":{"spinach":"in the spinach mixture","garlic":"in the spinach mixture","olive-oil":"in the spinach mixture"},"6":{"portobello":"brushed with oil"},"7":{"spinach":"cooled and squeezed","portobello":"prepared mushroom caps"},"9":{"eggs":"beaten for brushing"}},
  "rice-chickpea-stuffed-peppers":{"4":{"red-pepper":"halved","passata":"in the tomato sauce","garlic":"in the tomato sauce","olive-oil":"on the peppers"},"5":{"rice":"cooked from dry"},"6":{"garlic":"remaining half"},"7":{"red-pepper":"softened halves"},"8":{"red-pepper":"filled halves"},"9":{"red-pepper":"baked under foil","rice":"in the pepper filling"},"10":{"red-pepper":"baked and filled"}},
  "sweet-potato-peanut-stew":{"4":{"chopped-tomatoes":"in the stew","veg-stock":"in the stew"},"6":{"peanuts":"chopped and stirred into the stew"},"7":{"rice":"ready to cook"},"9":{"kale":"simmered in the stew"},"10":{"rice":"prepared following the packet"}},
  "broccoli-cheddar-pasta-bake":{"7":{"mustard":"ready to stir into the sauce","cheddar":"two thirds for the sauce"},"8":{"pasta":"boiled for the bake","broccoli":"boiled with the pasta"},"9":{"cheddar":"remaining third for topping"},"10":{"pasta":"mixed with sauce"},"11":{"pasta":"baked"}},
  "bakery-chocolate-brownies":{"3":{"butter":"melting together","dark-chocolate":"melting together"},"5":{"large-eggs":"beaten with sugar"}},
  "bakery-lemon-drizzle":{"4":{"self-raising-flour":"remaining flour"},"5":{"self-raising-flour":"folded into the batter","lemon":"folded into the batter"},"8":{"lemon":"juice for the drizzle","caster-sugar":"reserved for the drizzle"},"9":{"lemon":"mixed into the drizzle"},"10":{"lemon":"drizzled over the cake"}},
  "bakery-chocolate-chip-cookies":{"3":{"butter":"creamed with sugar"}},
  "bakery-rosemary-focaccia":{"2":{"bread-flour":"in the dough mixture","fast-yeast":"in the dough mixture","salt":"in the dough mixture","olive-oil":"in the dough mixture"},"4":{"olive-oil":"portion for the tin"},"5":{"olive-oil":"in the tin"},"7":{"olive-oil":"remaining oil"}},
  "bakery-victoria-sponge":{"8":{"butter":"portion for buttercream"},"10":{"butter":"in the assembled cake","icing-sugar":"in the assembled cake","vanilla":"in the assembled cake","jam":"in the assembled cake"}},
  "bakery-apple-crumble":{"2":{"apples":"in the baking dish","ground-cinnamon":"in the baking dish"},"4":{"plain-flour":"in the crumble mixture","butter":"in the crumble mixture","caster-sugar":"portion for the topping"},"5":{"apples":"coated with cinnamon"},"6":{"apples":"under the topping"},"7":{"apples":"under the topping"}},
  "chicken-poondu-milagu-kuzhambu":{"5":{"chicken-thighs":"simmered, ready to check"},"6":{"ground-black-pepper":"reserved half, add to taste","rice":"prepared for serving"}},
  "breakfast-full-english":{"4":{"mushrooms":"wiped and sliced","tomatoes":"halved"},"6":{"olive-oil":"remaining half"}},
  "breakfast-veggie-cooked":{"3":{"mushrooms":"wiped and sliced","tomatoes":"halved"},"5":{"olive-oil":"remaining half"}},
  "breakfast-spinach-cheese-omelette":{"2":{"eggs":"beaten","spinach":"washed and portioned"}},
  "breakfast-tofu-scramble-toast":{"1":{"firm-tofu":"drained and crumbled"}},
  "breakfast-banana-peanut-toast":{"2":{"bananas":"sliced"}},
  "breakfast-fruit-yoghurt-bowl":{"2":{"bananas":"peeled and sliced","strawberries":"washed and hulled"}},
  "breakfast-steel-cut-oats":{"1":{"steel-cut-oats":"weighed","water":"measured","butter":"measured"}},
  "sausage-mash-beans":{"5":{"pork-sausages":"roasting, ready to check","baked-beans":"warmed"}},
  "chicken-olive-cacciatore":{"2":{"chicken-thighs":"cut into 4 cm pieces"},"4":{"chicken-thighs":"browned"}},
  "chicken-adobo-rice":{"2":{"chicken-thighs":"cut into 4 cm pieces"},"4":{"chicken-thighs":"browned"},"6":{"broccoli":"washed florets"},"7":{"bay-leaves":"in the sauce, remove before serving"}},
  "chicken-coconut-lime-soup":{"2":{"fresh-ginger":"peeled and grated"},"3":{"chicken-breast":"cut into strips"},"5":{"spinach":"washed and drained"},"6":{"lime":"squeezed juice, start with half","fresh-coriander":"roughly chopped"}},
  "chicken-black-bean-enchiladas":{"2":{"chicken-breast":"cut into cubes"},"4":{"passata":"remaining half for the dish and topping"}},
  "chicken-caesar-salad":{"3":{"chicken-breast":"cut into thin cutlets","olive-oil":"remaining half"},"4":{"lemon":"half the squeezed juice for the dressing"},"5":{"lettuce":"washed and dried leaves","parmesan":"remaining grated half"}},
  "chicken-harissa-chickpea-stew":{"2":{"chicken-thighs":"cut into 3 cm pieces"},"4":{"chicken-thighs":"browned"}},
  "jerk-chicken-rice-beans":{"2":{"chicken-thighs":"opened out flat"},"3":{"spring-onions":"finely sliced"},"5":{"lime":"squeezed juice","cucumber":"washed and diced"}},
  "chicken-sweetcorn-chowder":{"4":{"chicken-breast":"cut into 2 cm cubes"}},
  "chicken-mushroom-risotto":{"2":{"chicken-breast":"cut into 2 cm cubes"},"4":{"risotto-rice":"toasted"},"5":{"chicken-breast":"pan-fried and set aside","mushrooms":"pan-fried and set aside"}},
  "chicken-cashew-lettuce-cups":{"3":{"chicken-breast":"cut into small cubes","spring-onions":"finely sliced","fresh-ginger":"peeled and grated"},"5":{"lettuce":"washed and dried leaves","lime":"squeezed juice"}},
  "pork-pulled-sliders":{"2":{"pork-shoulder":"in the covered roasting dish"},"3":{"cabbage":"finely shredded"},"4":{"pork-shoulder":"roasted until tender"}},
  "pork-toad-hole":{"3":{"plain-flour":"mixed into the batter","eggs":"mixed into the batter","milk":"mixed into the batter"},"4":{"vegetable-oil":"remaining half"}},
  "pork-peanut-noodles":{"2":{"fresh-ginger":"grated"},"3":{"cabbage":"shredded"},"5":{"lime":"squeezed juice"}},
  "pork-sweet-sour-pineapple":{"4":{"pork-tenderloin":"cubed"},"5":{"pork-tenderloin":"pan-fried with the vegetables"}},
  "pork-balsamic-roast":{"3":{"olive-oil":"remaining half"},"4":{"pork-tenderloin":"seared"}},
  "pork-white-bean-braise":{"2":{"pork-shoulder":"cubed"},"4":{"pork-shoulder":"browned"}},
  "pork-cabbage-rice-pan":{"3":{"cabbage":"shredded"},"4":{"pork-mince":"browned"}},
  "pork-stuffed-courgettes":{"1":{"courgette":"washed"},"3":{"courgette":"hollowed out"},"4":{"courgette":"filled"}},
  "beef-paprika-goulash":{"2":{"diced-beef":"cubed"},"4":{"diced-beef":"browned"}},
  "beef-coconut-lemongrass":{"2":{"diced-beef":"cubed"},"3":{"fresh-ginger":"peeled and grated"},"4":{"diced-beef":"browned"}},
  "beef-japanese-style-curry":{"2":{"diced-beef":"cubed"},"4":{"diced-beef":"browned"}},
  "beef-mushroom-barley-soup":{"2":{"diced-beef":"cubed"},"3":{"celery":"finely sliced"},"4":{"diced-beef":"browned"}},
  "steak-chimichurri-couscous":{"1":{"fresh-parsley":"finely chopped"},"2":{"cucumber":"diced","lemon":"squeezed juice"},"4":{"beef-steak":"cut into strips","olive-oil":"remaining third"}},
  "beef-baked-empanadas":{"2":{"beef-mince":"in the hot filling"},"5":{"lettuce":"washed and dried leaves","cucumber":"diced"}},
  "beef-sloppy-joe-rolls":{"2":{"beef-mince":"fried with the vegetables"},"3":{"cabbage":"shredded"}},
  "beef-broccoli-black-bean":{"3":{"broccoli":"washed florets"},"5":{"beef-steak":"thinly sliced across the grain"},"6":{"broccoli":"part-cooked florets","fresh-ginger":"grated","beef-steak":"pan-fried strips"}},
  "beef-lemon-orzo-soup":{"2":{"celery":"finely sliced"},"3":{"beef-mince":"shaped into small meatballs"},"5":{"spinach":"washed and drained","lemon":"squeezed juice"}},
  "beef-picadillo-rice":{"4":{"beef-mince":"in the mince mixture"}},
  "slow-chicken-white-bean":{"4":{"chicken-thighs":"cubed and chilled"},"5":{"chicken-thighs":"in the slow cooker"},"6":{"lime":"squeezed juice"}},
  "slow-chicken-honey-garlic":{"4":{"chicken-thighs":"cubed and chilled"},"5":{"chicken-thighs":"in the slow cooker"}},
  "slow-chicken-apricot":{"3":{"dried-apricots":"halved","chickpeas":"drained and rinsed"},"4":{"chicken-thighs":"whole and chilled"},"5":{"chicken-thighs":"in the slow cooker"}},
  "slow-pork-pear":{"3":{"pears":"cored and chopped"},"4":{"pork-shoulder":"cubed and chilled"},"5":{"pork-shoulder":"in the slow cooker"}},
  "slow-pork-orange-cumin":{"4":{"pork-shoulder":"cubed and chilled"},"5":{"pork-shoulder":"in the slow cooker"}},
  "slow-pork-mushroom-mustard":{"4":{"pork-shoulder":"cubed and chilled"},"5":{"pork-shoulder":"in the slow cooker"}},
  "slow-sausage-bean":{"4":{"pork-sausages":"cut into chunks"},"5":{"pork-sausages":"in the slow cooker"}},
  "slow-beef-brisket":{"4":{"beef-brisket":"cubed, on top of the vegetables"}},
  "slow-beef-stout-roots":{"3":{"parsnips":"peeled and cubed"},"4":{"diced-beef":"cubed and chilled"},"5":{"diced-beef":"in the slow cooker"}},
  "slow-beef-black-bean":{"4":{"diced-beef":"cubed and chilled"},"5":{"diced-beef":"in the slow cooker"}},
  "slow-beef-wine-olive":{"4":{"diced-beef":"cubed and chilled"},"5":{"diced-beef":"in the slow cooker"}},
  "slow-sweet-potato-chickpea":{"5":{"spinach":"washed and drained"}},
  "slow-root-lentil":{"2":{"parsnips":"peeled and cubed"}},
  "chicken-lemon-caper-piccata":{"2":{"chicken-breast":"sliced into cutlets"}},
  "peri-peri-chicken-wedges":{"1":{"olive-oil":"remaining oil"}},
  "chicken-artichoke-pepper-pan":{"1":{"chicken-breast":"seared"}},
  "crispy-garlic-chicken-crushed-potatoes":{"3":{"butter":"first reserved garlic butter portion, keep the other for halfway"},"4":{"chicken-breast":"coated and baking, ready to check"}},
  "steak-balsamic-onion-toasties":{"1":{"olive-oil":"remaining oil"}},
  "beef-aubergine-yoghurt-moussaka":{"1":{"olive-oil":"remaining oil"},"2":{"aubergine":"roasted slices","beef-mince":"in the reduced beef sauce"}},
  "cheeseburger-jacket-potatoes":{"1":{"olive-oil":"remaining oil"}},
  "miso-beef-cabbage-noodle-soup":{"1":{"beef-strips":"browned strips"}},
  "pork-cider-apple-casserole":{"1":{"pork-shoulder":"browned"}},
  "pork-tenderloin-caper-tomato":{"2":{"pork-tenderloin":"seared medallions"}},
  "pork-lime-tacos":{"1":{"lime":"reserved juice"}},
  "lamb-rogan-josh-rice":{"1":{"diced-lamb":"browned"}},
  "lamb-orzo-lemon-pot":{"1":{"lamb-mince":"browned"}},
  "turkey-black-bean-stuffed-peppers":{"1":{"olive-oil":"remaining oil"},"2":{"peppers":"part-roasted"}},
  "creamy-turkey-leek-pea-pasta":{"2":{"pasta":"boiled and drained, cooking water saved","frozen-peas":"boiled with the pasta and drained"}},
  "turkey-sage-meatballs-tomato-orzo":{"1":{"turkey-mince":"shaped and browned meatballs"}},
  "chicken-pesto-tomato-melts":{"2":{"chicken-breast":"partly baked, still to finish in the oven"}},
  "mild-butter-chicken-rice":{"2":{"butter":"remaining butter"}},
  "paprika-chicken-cauliflower-tray":{"1":{"olive-oil":"remaining oil","smoked-paprika":"remaining half for the chicken"}},
  "chicken-mustard-leek-skillet":{"2":{"chicken-breast":"seared"}},
  "chicken-chorizo-gnocchi-bake":{"1":{"chicken-breast":"browned"}},
  "salt-pepper-chicken-wedges":{"1":{"vegetable-oil":"remaining oil"}},
  "orange-soy-chicken-noodles":{"2":{"chicken-breast":"stir-fried"}},
  "chicken-spinach-savoury-pancakes":{"1":{"vegetable-oil":"remaining oil"}},
  "chicken-sweetcorn-fritters":{"1":{"chicken-breast":"pan-fried"},"2":{"vegetable-oil":"remaining oil for frying"}},
  "chicken-root-veg-dumpling-stew":{"3":{"self-raising-flour":"mixed into the dumplings"}},
  "chicken-spinach-white-lasagne":{"2":{"chicken-breast":"pan-fried"},"3":{"cheddar":"remaining cheese for topping"}},
  "chicken-apple-sage-traybake":{"1":{"olive-oil":"remaining oil"},"2":{"chicken-thighs":"roasting on the tray"}},
  "beef-kidney-bean-enchiladas":{"1":{"passata":"remaining passata for the dish and topping"}},
  "peppercorn-steak-rosemary-chips":{"1":{"olive-oil":"remaining oil"}},
  "beef-cumin-patties-tomato-rice":{"1":{"olive-oil":"half the oil"},"2":{"beef-mince":"shaped patties","olive-oil":"remaining oil","long-grain-rice":"covered tomato rice"},"3":{"long-grain-rice":"rested tomato rice","beef-mince":"fried patties"}},
  "harissa-beef-chickpea-pittas":{"1":{"beef-mince":"browned"}},
  "beef-pepper-peanut-satay-rice":{"2":{"beef-strips":"stir-fried strips"}},
  "beef-mushroom-picado-potatoes":{"1":{"olive-oil":"remaining oil"},"2":{"beef-steak":"seared"}},
  "braised-beef-red-wine-pasta":{"1":{"diced-beef":"browned"}},
  "beef-potato-parsnip-pasties":{"2":{"shortcrust-pastry":"filled and sealed"}},
  "smoky-beef-corn-taco-salad":{"1":{"olive-oil":"remaining oil"}},
  "beef-tomato-skillet-eggs":{"1":{"beef-mince":"browned"}},
  "paprika-beef-pepper-skewers":{"1":{"beef-steak":"threaded onto skewers"}},
  "pork-sage-ham-saltimbocca":{"2":{"butter":"remaining butter"}},
  "sticky-honey-soy-pork-shoulder":{"1":{"pork-shoulder":"browned"}},
  "pork-chorizo-pepper-skewers":{"1":{"pork-tenderloin":"threaded onto skewers"}},
  "sausage-mushroom-risotto":{"2":{"pork-sausages":"browned"}},
  "pork-cabbage-pan-dumplings":{"2":{"plain-flour":"in the rested dough","pork-mince":"in the prepared filling"},"3":{"soy-sauce":"remaining sauce for dipping"}},
  "pork-sweet-potato-coconut-curry":{"1":{"pork-shoulder":"browned"}},
  "pork-chipotle-kidney-bean-chilli":{"1":{"pork-mince":"browned"}},
  "sausage-apple-sage-pastry-rolls":{"2":{"pork-sausages":"mixed into the filling"}},
  "pork-feta-stuffed-aubergines":{"1":{"olive-oil":"remaining oil"},"2":{"aubergine":"roasted halves"}},
  "sausage-minestrone-pasta":{"1":{"pork-sausages":"browned"}},
  "pork-onion-gravy-yorkshire-wraps":{"1":{"vegetable-oil":"half of the remaining oil"},"2":{"vegetable-oil":"remaining oil for the onion"}},
  "bacon-mushroom-pea-frittata":{"2":{"eggs":"in the pan with the cheese"}},
  "pork-cabbage-sesame-fried-rice":{"2":{"vegetable-oil":"remaining oil"},"3":{"pork-strips":"pan-fried"}},
  "pork-leek-mushroom-puff-pie":{"2":{"puff-pastry":"covering the pie"}},
  "lamb-white-bean-herb-casserole":{"1":{"diced-lamb":"browned"}},
  "cumin-lamb-carrot-pilaf":{"1":{"diced-lamb":"browned"},"2":{"chicken-stock":"remaining stock for rice"}},
  "harissa-lamb-steaks-roast-squash":{"1":{"olive-oil":"remaining oil"}},
  "lamb-feta-roasted-pepper-burgers":{"1":{"lamb-mince":"shaped into burgers"}},
  "lamb-red-lentil-chickpea-soup":{"1":{"lamb-mince":"in the soup base"}},
  "lamb-pepper-skewers-mint-yoghurt":{"1":{"lemon":"remaining juice"}},
  "lamb-carrot-parsnip-dumpling-stew":{"2":{"self-raising-flour":"mixed into the dumplings"}},
  "coconut-lamb-spinach-curry":{"1":{"diced-lamb":"browned"}},
  "lamb-raisin-rice-stuffed-peppers":{"1":{"olive-oil":"remaining oil"},"2":{"peppers":"roasted halves"}},
  "lamb-steak-chickpea-tomato-ragout":{"1":{"olive-oil":"remaining oil"}},
  "crispy-lamb-cutlets-mustard-lemon":{"2":{"lamb-leg-steak":"coated"}},
  "turkey-basil-tomato-skillet":{"1":{"turkey-breast":"browned"}},
  "oven-crispy-turkey-cutlets":{"1":{"breadcrumbs":"ready for coating"},"2":{"turkey-breast":"coated cutlets"}},
  "turkey-cashew-black-bean-stir-fry":{"2":{"turkey-breast":"stir-fried","egg-noodles":"drained","cashews":"toasted and set aside"}},
  "turkey-mushroom-stroganoff":{"1":{"turkey-breast":"browned"}},
  "turkey-green-pepper-bean-chilli":{"1":{"turkey-mince":"browned with peppers"}},
  "turkey-red-lentil-ragu":{"1":{"turkey-mince":"in the vegetable mixture"}},
  "turkey-tikka-patties-pittas":{"1":{"turkey-mince":"shaped into patties"}},
  "turkey-orzo-courgette-boats":{"1":{"olive-oil":"remaining oil"},"2":{"courgette":"hollowed and roasted"}},
  "turkey-ginger-peanut-lettuce-cups":{"2":{"lettuce":"washed and dried leaves","rice-noodles":"drained","cucumber":"diced"}},
  "barbecue-turkey-loaded-wedges":{"1":{"olive-oil":"remaining oil"}},
  "turkey-chorizo-pepper-rice":{"1":{"turkey-breast":"browned","chorizo":"browned"},"2":{"turkey-breast":"simmered with the rice"}},
  "rosemary-chicken-carrot-roast":{"1":{"rapeseed-oil":"remaining half, save a little for the vegetables"}},
  "chicken-spinach-cheddar-potato-halves":{"1":{"rapeseed-oil":"half for the filling"}},
  "chicken-pea-parsley-pasta-bake":{"2":{"pasta":"boiled for the bake"}},
  "chicken-spinach-potato-egg-hash":{"2":{"rapeseed-oil":"remaining oil for frying"}},
  "chicken-carrot-yorkshire-dinner":{"1":{"rapeseed-oil":"half for the filling","plain-flour":"reserved for thickening the filling"},"2":{"eggs":"in the baked Yorkshire pudding"}},
  "chicken-leek-dumpling-supper":{"2":{"self-raising-flour":"in the dumpling dough"}},
  "chicken-broccoli-mustard-potato-tray":{"1":{"rapeseed-oil":"half for the filling"}},
  "peppered-beef-mushroom-mini-roast":{"1":{"rapeseed-oil":"remaining oil for meat and vegetables"}},
  "beef-cabbage-potato-halves":{"1":{"rapeseed-oil":"half for the filling"}},
  "beef-sweetcorn-pasta-bake":{"2":{"pasta":"boiled for the bake"}},
  "beef-carrot-potato-hash":{"2":{"rapeseed-oil":"remaining oil for frying"}},
  "beef-mushroom-yorkshire-pudding-dinner":{"1":{"rapeseed-oil":"half for the filling","plain-flour":"reserved for thickening the filling"},"2":{"eggs":"in the baked Yorkshire pudding"}},
  "beef-mushroom-spoon-dumplings":{"2":{"self-raising-flour":"in the dumpling dough"}},
  "beef-pea-thyme-crisp-potato-tray":{"1":{"rapeseed-oil":"half for the filling"}},
  "sage-pork-chops-roast-leeks":{"1":{"rapeseed-oil":"remaining oil for meat and vegetables"}},
  "pork-mushroom-potato-halves":{"1":{"rapeseed-oil":"half for the filling"}},
  "pork-mince-leek-cheddar-pasta-bake":{"2":{"pasta":"boiled for the bake"}},
  "pork-mince-mushroom-hash-eggs":{"2":{"rapeseed-oil":"remaining oil for frying"}},
  "pork-pea-yorkshire-dinner":{"1":{"rapeseed-oil":"half for the filling","plain-flour":"reserved for thickening the filling"},"2":{"eggs":"in the baked Yorkshire pudding"}},
  "pork-carrot-sage-dumpling-stew":{"2":{"self-raising-flour":"in the dumpling dough"}},
  "pork-carrot-crisp-potato-tray":{"1":{"rapeseed-oil":"half for the filling"}},
  "lamb-steak-rosemary-roast-carrots":{"1":{"rapeseed-oil":"remaining oil for meat and vegetables"}},
  "lamb-mint-pea-potato-halves":{"1":{"rapeseed-oil":"half for the filling"}},
  "lamb-leek-cheddar-pasta-bake":{"2":{"pasta":"boiled for the bake"}},
  "lamb-cabbage-potato-hash-eggs":{"2":{"rapeseed-oil":"remaining oil for frying"}},
  "lamb-leek-yorkshire-dinner":{"1":{"rapeseed-oil":"half for the filling","plain-flour":"reserved for thickening the filling"},"2":{"eggs":"in the baked Yorkshire pudding"}},
  "lamb-leek-spoon-dumpling-stew":{"2":{"self-raising-flour":"in the dumpling dough"}},
  "lamb-spinach-crisp-potato-tray":{"1":{"rapeseed-oil":"half for the filling"}},
  "sunday-roast-chicken":{"6":{"whole-roast-chicken":"roasting, ready to check"},"10":{"whole-roast-chicken":"rested after roasting"}},
  "sunday-roast-beef":{"5":{"beef-roasting-joint":"roasting, ready to check"},"9":{"beef-roasting-joint":"rested after roasting"}},
  "paprika-chicken-chips-beans":{"1":{"vegetable-oil":"remaining oil"},"2":{"chicken-breast":"pan-fried strips"}},
  "crispy-fish-finger-rolls":{"1":{"mayonnaise":"remaining plain mayo for coating"},"2":{"white-fish":"coated fish fingers","bread-rolls":"split rolls","cucumber":"washed and sliced","mayonnaise":"separate lemon mayo for serving"}},
  "ham-cheddar-omelette-toast":{"1":{"cooked-ham":"prepared for the filling"}},
  "lemon-butter-pork-rice-peas":{"2":{"pork-chops":"pan-fried","rice":"in the rice pan"}},
  "sausage-pepper-buns":{"2":{"vegetable-oil":"remaining oil","pork-sausages":"pan-fried","bread-rolls":"ready for filling"}},
  "paprika-beef-pea-macaroni":{"2":{"beef-mince":"browned"}},
  "garlic-mayo-chicken-salad-wraps":{"2":{"chicken-breast":"pan-fried","lettuce":"washed and torn leaves","cucumber":"thinly sliced","mayonnaise":"mixed with garlic"}},
  "cheddar-sweetcorn-fritters":{"2":{"sweetcorn":"in the fritter batter","cheddar":"in the fritter batter"}},
  "basil-pesto-pasta":{"1":{"pasta":"boiled penne","cherry-tomatoes":"washed and halved","hard-cheese":"finely grated"}},
  "tuna-sweetcorn-pasta-salad":{"1":{"pasta":"boiled and cooled"}},
  "garlic-butter-spaghetti":{"1":{"garlic":"peeled and finely chopped","spaghetti":"boiled","hard-cheese":"grated"}},
  "one-pot-cheesy-broccoli-pasta":{"1":{"pasta":"boiled together","broccoli":"boiled together"}},
  "instant-ramen-egg-peas":{"1":{"eggs":"boiled and peeled"}},
  "quick-teriyaki-veg-noodles":{"1":{"stirfry-veg":"heated"}},
  "sausage-tomato-pasta":{"2":{"olive-oil":"remaining oil","pork-sausages":"fried and sliced"},"3":{"pasta":"in the pasta pan","passata":"in the tomato sauce","pork-sausages":"in the sausage and tomato mixture"}},
  "hob-macaroni-cheese":{"2":{"pasta":"boiled macaroni"}},
  "easy-peanut-butter-noodles":{"1":{"noodles":"cooked together","edamame":"cooked together"}},
  "avocado-fried-egg-toast":{"1":{"avocado":"mashed"}},
  "microwave-mug-omelette":{"1":{"eggs":"in the prepared mugs","peppers":"in the prepared mugs","cheddar":"in the prepared mugs"}},
  "chicken-cheddar-quesadillas":{"1":{"chicken-breast":"pan-fried"},"2":{"tortillas":"in the folded wraps","chicken-breast":"in the folded wraps","cheddar":"in the folded wraps"}},
  "tuna-melt-toasties":{"1":{"bread-slices":"in the assembled toasties","tuna":"in the assembled toasties","cheddar":"in the assembled toasties","butter":"in the assembled toasties"}},
  "crispy-chicken-goujon-wraps":{"1":{"plain-flour":"set out for coating","eggs":"beaten for coating","breadcrumbs":"set out for coating","vegetable-oil":"remaining oil"},"2":{"chicken-breast":"coated strips"},"3":{"chicken-breast":"baked goujons"}},
  "falafel-hummus-wraps":{"1":{"chickpeas":"remaining three quarters, rinsed and dried"},"2":{"chickpeas":"in the falafel mixture","plain-flour":"in the falafel mixture"},"3":{"chickpeas":"fried falafel","tahini":"blended into the hummus"}},
  "pepperoni-pizza-bagels":{"1":{"bagels":"toasted halves","passata":"ready for the topping","dried-oregano":"ready for the topping"}},
  "sweetcorn-pepper-pitta-pizzas":{"1":{"pitta-breads":"in the topped pittas","mozzarella":"in the topped pittas"}},
  "easy-egg-fried-rice":{"2":{"vegetable-oil":"remaining oil","eggs":"scrambled","frozen-peas":"cooked and drained"}},
  "tuna-cucumber-rice-bowl":{"2":{"rice":"cooked from dry","tuna":"mixed for the topping","cucumber":"diced"}},
  "chicken-fajita-rice-bowls":{"2":{"vegetable-oil":"remaining oil","peppers":"fried and set aside","red-onion":"fried and set aside"},"3":{"rice":"cooked from dry","chicken-breast":"seasoned and fried","peppers":"fried and set aside","red-onion":"fried and set aside"}},
  "feta-tomato-olive-couscous":{"1":{"couscous":"soaked"}},
  "oven-fish-chips-peas":{"1":{"breaded-fish-fillets":"in the oven","oven-chips":"in the oven"}},
  "crispy-gnocchi-veg-traybake":{"1":{"gnocchi":"on the prepared tray","courgette":"on the prepared tray","peppers":"on the prepared tray","cherry-tomatoes":"on the prepared tray"}},
  "halloumi-pepper-mushroom-skewers":{"1":{"halloumi":"threaded onto skewers","peppers":"threaded onto skewers","mushrooms":"threaded onto skewers"}},
  "tomato-soup-cheese-toasties":{"1":{"bread-slices":"in the toasted sandwiches","cheddar":"in the toasted sandwiches"}},
  "black-bean-salsa-nachos":{"1":{"tortilla-chips":"layered in the baking dish","black-beans":"layered in the baking dish","cheddar":"layered in the baking dish"}},
  "frankfurter-fried-onion-hot-dogs":{"1":{"onion":"layered in the baking dish"}},
  "breakfast-strawberry-lemon-baked-oats":{"1":{"porridge-oats":"in the oat mixture","eggs":"in the oat mixture","strawberries":"in the mixture and scattered on top"},"2":{"porridge-oats":"in the baked oats","strawberries":"in the baked oats"}},
  "breakfast-carrot-cinnamon-overnight-oats":{"1":{"porridge-oats":"chilled overnight","greek-yoghurt":"remaining half for topping"}},
  "breakfast-chocolate-orange-porridge":{"1":{"banana":"slices reserved for topping"}},
  "breakfast-apple-oat-pancakes":{"1":{"eggs":"in the pancake batter","apples":"in the pancake batter"}},
  "breakfast-ham-cheddar-egg-wraps":{"1":{"eggs":"scrambled"}},
  "breakfast-cheddar-sweetcorn-fritters":{"1":{"eggs":"in the fritter mixture","cheddar":"in the fritter mixture","sweetcorn":"in the fritter mixture"}},
  "breakfast-crispy-rosti-eggs":{"1":{"vegetable-oil":"reserved for frying the eggs"}},
  "breakfast-lemon-pea-feta-toast":{"1":{"frozen-peas":"cooked and smashed","feta":"remaining feta for the topping"}},
  "breakfast-leek-cheddar-baked-eggs":{"1":{"leeks":"softened"}},
  "lunch-apple-cheddar-mustard-toasties":{"1":{"bread-slices":"in the assembled toasties","butter":"in the assembled toasties","cheddar":"in the assembled toasties","apples":"in the assembled toasties","dijon-mustard":"in the assembled toasties"}},
  "lunch-mozzarella-pizza-toasties":{"1":{"bread-slices":"in the assembled toasties","butter":"in the assembled toasties","mozzarella":"in the assembled toasties","tomato-puree":"in the assembled toasties","dried-oregano":"in the assembled toasties","garlic":"in the assembled toasties"}},
  "lunch-chicken-pesto-spinach-toasties":{"1":{"chicken-breast":"pan-fried"},"2":{"bread-slices":"in the assembled toasties","butter":"in the assembled toasties","chicken-breast":"in the assembled toasties","pesto":"in the assembled toasties","baby-spinach":"in the assembled toasties","cheddar":"in the assembled toasties"}},
  "lunch-mushroom-thyme-cheddar-toasties":{"1":{"mushrooms":"browned"},"2":{"bread-slices":"in the assembled toasties","butter":"in the assembled toasties","mushrooms":"in the assembled toasties","cheddar":"in the assembled toasties"}},
  "lunch-bacon-sweetcorn-cheddar-toasties":{"1":{"back-bacon":"cooked"},"2":{"bread-slices":"in the assembled toasties","butter":"in the assembled toasties","back-bacon":"in the assembled toasties","sweetcorn":"in the assembled toasties","cheddar":"in the assembled toasties"}},
  "lunch-egg-cucumber-herb-bagels":{"1":{"eggs":"hard-boiled"}},
  "lunch-peanut-crunch-noodle-salad":{"1":{"rice-noodles":"rinsed and drained","peanut-butter":"in the peanut dressing","less-salt-soy":"in the peanut dressing","lime-juice":"in the peanut dressing"}},
  "lunch-tomato-pea-feta-orzo":{"1":{"orzo":"simmered with tomatoes"}},
  "lunch-lime-black-bean-sweetcorn-bowls":{"2":{"rice":"cooked from dry","black-beans":"in the bean topping","sweetcorn":"in the bean topping","tomato-salsa":"in the bean topping","greek-yoghurt":"in the yoghurt dressing","lime-juice":"in the yoghurt dressing","spring-onions":"mixed into the bean topping"}},
};
// Use completed prep only. A mention of a future action is not evidence of doneness.
function stepIngredientLabel(r,task,item){
 const [key,name]=item, tasks=guideTasks(r), at=tasks.indexOf(task);
 if(at<0)return name;
 const prior=tasks.slice(0,at).filter(t=>t.uses?.includes(key));
 const id=r.id.split('~')[0];
 const label=state=>name+' · '+state;
 if(prior.length){
   const entry=guideEntryStates[id]?.[at]?.[key];
   if(entry){
     // Only reuse a base label for a variant with matching instructions.
     const base=RECIPES.find(recipe=>recipe.id===id);
     const source=base&&guideTasks(base);
     if(base===r||source?.[at]?.instructions===task.instructions&&
       source.slice(0,at).filter(t=>t.uses?.includes(key)).map(t=>t.instructions).join('\n')===prior.map(t=>t.instructions).join('\n'))return label(entry);
   }
   if(/^(?:baby-|sweet-|baking-)?potatoes$/.test(key)){
     const stages=potatoStages[id];
     if(stages?.length===tasks.filter(t=>t.uses?.includes(key)).length-1)return label(stages[prior.length-1]);
   }
   const current=task.instructions.toLowerCase();
   if(key==='rice'&&/\b(?:cooked|drained|cooled) rice\b/.test(current)&&!/uncooked|ready.cooked/.test(current))return label('rice from earlier');
   if(key==='pasta'&&/\bdrained pasta\b/.test(current))return label('drained');
   if(key==='breadcrumbs'&&id==='crispy-garlic-chicken-crushed-potatoes')return label('mixed into the garlic crumbs');
   if(id==='shepherds-pie'&&key==='lamb-mince'&&prior.length>1)return label(prior.length===2?'both browned batches':'in the filling');
   if(!/^(onion|red-onion|garlic|carrots|peppers|mushrooms|cheddar|leeks|ginger)$/.test(key)||
      prior.some(t=>/\b(?:fry|heat|simmer|roast|cook|mix|stir|bake|add|soften|melt|scatter|sprinkle|spread|put|pour|toss)\b/i.test(t.instructions))){
     return label('original amount, follow the step for the portion to use');
   }
 }
 if(!/^(?:(?:spring-|red-)?onions?|garlic|carrots|peppers|mushrooms|cheddar|leeks|ginger|(?:baby-|sweet-|baking-)?potatoes|courgette|fresh-parsley|fresh-coriander|cucumber|celery|broccoli|cabbage|parmesan|mozzarella|butter|chickpeas|kidney-beans)$/.test(key))return name;
 const prep=String(prepNoteForStart(r,item)||'').toLowerCase().split(/(?:\b(?:ready to|when|later|if|until|before|as directed|as needed)\b|;)/)[0];
 if(/\b(?:do not|don't|leave whole|optional|only if)\b/.test(prep))return name;
 if(key==='garlic'&&/crush/.test(prep)&&/chop/.test(prep))return label('crushed or finely chopped');
 if(/\bor\b.*\b(?:slice|chop|dice|grate|cut)\b/.test(prep)&&!prep.includes('wash or peel'))return name;
 const peeled=/\bpeel\b/.test(prep)&&!/\bor\b/.test(prep)?'peeled and ':'';
 if(/\bgrate\b/.test(prep))return label('grated');
 if(/\bcrush\b/.test(prep))return label('crushed');
 if(/\bdice\b/.test(prep))return label(peeled+'diced');
 if(/\bslice\b|into (?:thin )?slices/.test(prep))return label(peeled+'sliced');
 if(/\bchop\b|\bcut\b.*\b(?:cubes|pieces|chunks)\b/.test(prep))return label(peeled+'chopped');
 if(/\bdrain and rinse\b/.test(prep))return label('drained and rinsed');
 if(/\bscrub\b/.test(prep))return label('scrubbed');
 return name;
}
function beginnerIngredientRows(r,task,portions,tools=[],optionalThermometer=false){
 const keys=task.uses||[];
 const items=keys.map(k=>r.ingredients.find(i=>i[0]===k)).filter(Boolean);
 // Use only equipment explicitly attached to this task, not all recipe tools.
 const equipment=stepTools(tools,optionalThermometer);
 if(!items.length&&!equipment.length)return '';
 const notes=task.ingredientNotes;
 const amounts=task.ingredientAmounts;
 const heading=items.length&&equipment.length?'You’ll need for this step':
   items.length?'Ingredients needed for this step':'Equipment needed for this step';
 const explanation=notes||amounts?'Use the stated step amounts.':`Original amounts for ${portions} ${r.fixedBatch&&!r.batchNote?'pieces per batch':'portions'}. No need to weigh again. For divided ingredients, use only the portion named in this step.`;
 return `<section class="beginner-amounts beginner-step-needs" id="guide-task-amounts" tabindex="-1" aria-label="${esc(heading)}"><h4>${heading}</h4>${items.length?`<div class="beginner-step-ingredients"><h5>Ingredients</h5><p>${explanation}</p><ul>${items.map(i=>{
   const note=notes?.[i[0]];
   const stateLabel=task.ingredientStates?.[i[0]];
   const stepName=stateLabel||(note||Object.hasOwn(amounts||{},i[0])?i[1]:stepIngredientLabel(r,task,i));
   const measured=Object.hasOwn(amounts||{},i[0])?[i[0],i[1],amounts[i[0]],i[3]]:i;
   return `<li><strong>${esc(stepName)}</strong><span${note?' class="ingredient-usage"':''}>${note?esc(note):recipeItemAmount(r,measured,portions)}</span></li>`;
 }).join('')}</ul></div>`:''}${equipment.length?`<div class="beginner-step-equipment"><h5>Equipment</h5><ul>${equipment.map(tool=>`<li>${esc(tool)}</li>`).join('')}</ul></div>`:''}</section>`;
}
function renderGlobalBeginnerTimers(){const root=document.getElementById('beginner-global-timers');if(root)root.innerHTML=guideId?'':renderBeginnerTimers();}
// Choose technique help using the actual action, rather than a broad imported "mix" tag.
// This avoids showing ingredient-specific advice for unrelated recipes (e.g. fish parcels).
function relevantMixHelp(instruction){
 const s=String(instruction||'');
 if(/\bwhisk\b|\bbeat\b/i.test(s))return {title:'Whisk until combined',actions:[
   'Hold the bowl steady with one hand. Move a whisk briskly in small circles, working around the sides and across the bottom.',
   'For a simple mix, stop when the liquid is an even colour with no separate streaks. If the recipe calls for a thicker or foamier mixture, use that cue.'
 ]};
 if(/\bfold (?:in|through)\b(?!\s+the sides\b)|\bfold\b[^.!?]{0,70}\b(?:into|through)\b/i.test(s))return {title:'Fold the ingredients through gently',actions:[
   'Use a large spoon or spatula to lift some of the mixture from underneath and turn it over the ingredients being added.',
   'Repeat gently until distributed. Stop when the step says the ingredients are combined; avoid unnecessary stirring.'
 ]};
 if(/\b(?:toss|coat)\b/i.test(s))return {title:'Toss until evenly coated',actions:[
   'Use a bowl or tray large enough for the food to move without spilling. Add only the quantities named in this step.',
   'Use a spoon, spatula or clean tongs to lift and turn the pieces so the coating reaches their surfaces.',
   'Spread the food out again if the step calls for roasting or frying in a single layer.'
 ]};
 return null;
}
// These cues describe actions in the task, so a prepared ingredient alone never triggers a lesson.
const TASK_TECHNIQUES = {
 'heat-oil': {title:'Know when the oil is ready',actions:[
   'Add the measured oil and use the heat given in the recipe. Stay by the pan as it warms.',
   'Look for a slight ripple on the surface of the oil before adding the next ingredients.'
 ]},
 'preheat-oven': {title:'Get the oven up to temperature',actions:[
   'Set the oven to the temperature in the step. The fan setting is usually marked with a fan symbol. If you use an oven without a fan, use the conventional setting where the recipe gives one.',
   'Wait for the oven to indicate it has reached that setting before putting the food in.'
 ]},
 'bring-to-boil': {title:'Tell when the liquid is boiling',actions:[
   'Look for large bubbles breaking across the surface continuously. A few bubbles around the edge mean it is still heating.',
   'If the next instruction calls for a simmer, turn the heat down until only small bubbles break the surface gently.'
 ]},
 'loosen-sauce': {title:'Thin the sauce a splash at a time',actions:[
   'Stir in a small splash of the liquid named in the task. Sweep the spoon across the bottom so it mixes through.',
   'Check the texture before adding any more. For a sauce that coats food, stop when it clings lightly but still moves easily.'
 ]},
 'tender-crisp': {title:'Check that the vegetables still have a bite',actions:[
   'Pick up a piece with a clean utensil. It should be hot and a little flexible, with a fork still meeting some resistance.',
   'If it is too hard, give the vegetables a little longer and check again before they go soft.'
 ]},
 'warm-bread': {title:'Warm the breads so they are easy to fold',actions:[
   'Follow the packet for the pan heat or other method named in the task. If using a dry pan, heat one bread at a time and turn it with tongs.',
   'Take it off the heat once warm and flexible. Keep the warmed breads together under a clean tea towel while you finish the rest.'
 ]},
 'packet-rice': {title:'Find the cooking method for your rice',actions:[
   'Read the instructions before turning on the hob. Dry rice may simmer in a measured amount of water until it is absorbed, or boil in extra water and then be drained. Use the method on your packet.',
   'Use a measuring jug for any specified amount of water. Check a cooled grain at the end of the cooking time. It should be tender all the way through. If the packet calls for a covered rest, leave the lid on for that time.'
 ]},
 'save-pasta-water': {title:'Save the cooking water before draining',actions:[
   'Before you tip the pasta, noodles or gnocchi into the colander, use a heatproof ladle to scoop the stated amount into a heatproof jug.',
   'Keep the jug beside the hob. Use the reserved water only when the recipe calls for it. The starch in it helps the sauce cling.'
 ]},
 'scrape-pan': {title:'Lift the browned bits from the pan',actions:[
   'Once the liquid named in the step is in the pan, gently scrape the bottom with a wooden spoon or heatproof spatula.',
   'Stir the loosened browned bits into the liquid. They give the sauce flavour.'
 ]},
 'steam-dry': {title:'Steam-dry the drained potatoes',actions:[
   'Let the surface moisture escape as steam after draining. Leave the potatoes uncovered and off the heat for the time stated.',
   'If the step says to shake the pan or colander, give it a gentle shake. Move on once the surface looks drier.'
 ]},
 'fluff-grains': {title:'Separate the grains with a fork',actions:[
   'After the stated cooking or standing time, run the tines of a fork lightly through the grains.',
   'Lift from the bottom and tease apart any clumps. Avoid pressing the grains down or stirring vigorously.'
 ]},
 'rest-off-heat': {title:'Leave the food to rest',actions:[
   'Take the food off the heat and leave it undisturbed for the time in the step before cutting or serving.',
   'Follow the step if it says to cover the food while it rests.'
 ]},
 'flour-coating': {title:'Dust the pieces with flour',actions:[
   'Turn the pieces in the measured flour until there is a light coating on all sides.',
   'Gently shake off loose flour before moving on. A light dusting is enough.'
 ]},
 'make-well': {title:'Make a well in the dry ingredients',actions:[
   'Use the back of a spoon to make a hollow in the middle of the flour mixture. Leave a ring of flour around it.',
   'Add the wet ingredients to the hollow as directed. Stir from the centre, drawing in dry ingredients a little at a time.'
 ]},
 'melt-over-water': {title:'Melt the chocolate over simmering water',actions:[
   'Use a heatproof bowl that sits securely on the rim of the pan. The base of the bowl needs to stay above the water.',
   'Keep the water at a gentle simmer. Stir with a dry spoon as the chocolate melts, keeping steam and drops of water out of the bowl.'
 ]},
 'carrot-sticks': {title:'Cut the carrots into even sticks',actions:[
   'Trim the ends and cut a thin slice off one side so the carrot sits steady on the board. Cut it lengthways into flat slices.',
   'Lay each slice flat and cut lengthways into sticks. Aim for the thickness given in the step so they cook evenly.'
 ]},
 'half-moons': {title:'Cut half-moon slices',actions:[
   'Cut the vegetable in half lengthways. Lay each half flat-side down so it cannot roll.',
   'Slice across each half to make semicircles of an even thickness, keeping your fingertips tucked back.'
 ]},
 'spices-fragrant': {title:'Know when the spices are fragrant',actions:[
   'Stir across the base of the pan so the spices heat evenly. You should start to smell them as they loosen and warm.',
   'Once you can smell the spices clearly and the stated time is up, add the next ingredient as directed. Avoid letting the spice mixture scorch.'
 ]},
 'roll-wrap': {title:'Fold the wrap so the filling stays inside',actions:[
   'Keep a clear edge around the filling. Fold the left and right sides in over it.',
   'Lift the edge nearest you over the filling and roll it away from you. Set the wrap seam-side down.'
 ]}
};
const TASK_TECHNIQUE_MATCHES = [
 ['preheat-oven', /\b(?:preheat|heat)\s+(?:the\s+)?oven\s+(?:to|as directed)/i],
 ['bring-to-boil', /\b(?:bring\b[^.!?]{0,60}\bto (?:a|the) boil|bring to (?:a|the) boil)\b/i],
 ['simmer', /(?:^|[.!?]\s*|;\s*)\s*(?:simmer\b|bring\b[^.!?]{0,60}\bto a (?:gentle )?simmer\b)/i],
 ['loosen-sauce', /\b(?:loosen|thin) (?:the )?(?:sauce|gravy) with\b|\badd (?:a little|a small splash of) [^.!?]{0,45}\bif (?:the (?:sauce|gravy) is )?too thick\b/i],
 ['tender-crisp', /\b(?:vegetables?|peppers?|carrots?|broccoli)\b[^.!?]{0,65}\btender[- ]crisp\b/i],
 ['warm-bread', /(?:^|[.!?]\s*)\s*warm (?:the )?(?:tortillas?|flatbreads?|pittas?)\b[^.!?]{0,55}\b(?:dry pan|packet|pack)\b/i],
 ['heat-oil', /(?:^|[.!?]\s*)heat\s+(?:the\s+)?(?:(?:half|some|most|one third) of (?:the )?|\d+(?:\.\d+)?\s*(?:tbsp|tsp)\s+(?:of\s+)?)?(?:(?:measured|olive|vegetable|sesame|rapeseed|sunflower)\s+)*oil\b/i],
 ['soften', /\b(?:soften\s+(?:(?:the|finely|diced|sliced)\s+)*(?:onions?|leeks?)|(?:cook|fry)\s+(?:(?:the|finely|diced|chopped|sliced|red)\s+)*onions?\b[^.!?]{0,110}(?:soft|translucent|see-through))\b/i],
 ['brown-mince', /\b(?:brown\s+(?:the\s+)?(?:\w+\s+){0,2}mince|break\s+(?:the\s+)?(?:\w+\s+){0,2}mince\s+(?:up|into))\b/i],
 ['brown-pieces', /\bbrown(?:ing)?\b[^.!?]{0,76}\bbatches?\b/i],
 ['save-pasta-water', /\b(?:save|reserve|reserving|scoop(?: out)?)\b[^.!?]{0,68}\b(?:pasta water|starchy water|starchy pasta water|cooking water)\b/i],
 ['scrape-pan', /\b(?:deglaze|scrape (?:up |off )?(?:the )?brown(?:ed)? bits)\b/i],
 ['steam-dry', /\bsteam[ -]dry\b/i],
 ['reduce', /\b(?:reduce\s+(?:the\s+)?(?:sauce|liquid)|simmer\s+uncovered[^.!?]{0,65}(?:thicken(?:ed|s|ing)?|reduc(?:e|ed|es|ing))|simmer[^.!?]{0,55}until\s+(?:(?:lightly|slightly)\s+)?thickened)\b/i],
 ['spinach', /\b(?:add|stir|fold|cook)\b[^.!?]{0,65}\bspinach\b[^.!?]{0,60}\bwilt(?:s|ed)?\b/i],
 ['fluff-grains', /\bfluff(?:ing)?\b/i],
 ['rest-off-heat', /\b(?:rest\s+(?:for\s+)?(?:\d+\s*(?:minutes?|seconds?)|a few minutes|off the heat)|leave\b[^.!?]{0,45}\bto rest)\b/i],
 ['flour-coating', /\b(?:toss\b[^.!?]{0,45}\b(?:with|in)\s+(?:the\s+)?(?:plain\s+)?flour|dust\s+(?:the\s+)?(?:meat|beef|chicken|pieces)\b[^.!?]{0,24}\bflour)\b/i],
 ['milk-sauce', /\b(?:gradually\s+(?:whisk|pour|stir|add)(?:\s+in)?|add)\s+(?:(?:the|measured|remaining)\s+)*(?:milk|stock|ale and stock)\b[^.!?]{0,55}\b(?:gradually|whisking|until smooth)|\bgradually\s+(?:whisk|pour|stir|add)(?:\s+in)?\s+(?:(?:the|measured|remaining)\s+)*(?:milk|stock|ale and stock)\b/i],
 ['make-well', /\bmake a (?:hollow|well)\b/i],
 ['melt-over-water', /\bmelt\b[^.!?]{0,60}\bchocolate\b[^.!?]{0,70}\b(?:over|above)\b[^.!?]{0,45}\bwater\b/i],
 ['carrot-sticks', /\b(?:julienne\b[^.!?]{0,24}\bcarrots?|carrots?\b[^.!?]{0,45}\bbatons)\b/i],
 ['half-moons', /\b(?:courgettes?|onions?|leeks?|aubergines?)\b[^.!?]{0,45}\bhalf-moons?\b/i],
 ['spices-fragrant', /\b(?:stir|cook|fry)\b[^.!?]{0,68}\buntil fragrant\b/i],
 ['seal-pastry', /\b(?:lay|cover)\b[^.!?]{0,50}\bpastry\b[^.!?]{0,40}\bseal\b/i],
 ['roll-wrap', /\bfold in the sides\b[^.!?]{0,30}\broll\b/i],
 ['line-tin', /\bline\s+[^.!?]{0,37}\b(?:tin|trays?|sheet)\b\s+with\s+(?:baking (?:paper|parchment)|parchment|paper cases)\b/i]
];
function zestHelp(fruit) {
 const colour = fruit==='lime'?'green':'yellow';
 return {title:'How to zest the '+fruit,actions:[
   'Wash and dry the whole '+fruit+'. Hold a fine grater steady over a bowl, with your fingertips clear of the teeth.',
   'Use light strokes to take off only the '+colour+' outer skin. When a patch turns white, stop grating there and turn to a fresh patch. The white layer is the bitter pith.',
   'Tap the grated skin into the bowl. If the step needs juice too, cut and squeeze the '+fruit+' after zesting.'
 ]};
}
function taskTechniqueHelp(t,illustrationKeys) {
 const preparationSkills = ['dice','slice-onion','garlic','pepper','potato-prep','grate','rice'];
 // Some imported tags reflect ingredients present. Show the lesson only when its action is performed.
 const tagged = t.skills.filter(key=>{
   if(preparationSkills.includes(key))return illustrationKeys.includes(key)
     || (key==='pepper'&&illustrationKeys.some(value=>value.startsWith('pepper-')));
   if(key==='canned-beans')return /\b(?:drain|rinse)\b/i.test(t.instructions)&&!/\bdried\b/i.test(t.instructions);
   if(key==='whisk')return /\b(?:beat|whisk)\b/i.test(t.instructions);
   if(key==='brown-mince')return !/^stir peas into the mince\b/i.test(t.instructions);
   if(key==='milk-sauce')return /\b(?:whisk|gradually|a splash at a time|stir until smooth)\b/i.test(t.instructions);
   return true;
 });
 const matched = TASK_TECHNIQUE_MATCHES.filter(([,pattern])=>pattern.test(t.instructions)).map(([key])=>key);
 const text=t.instructions;
 const keys = new Set([...tagged,...matched]);
 if(/\b(?:small bubbles|light bubble|gentle bubbles)\b/i.test(text))keys.delete('simmer');
 if(/\b(?:a splash at a time|a little at a time|adding a little more only)\b/i.test(text))keys.delete('loosen-sauce');
 if(/\b(?:one at a time|seconds (?:per|on each) side|bends? easily)\b/i.test(text))keys.delete('warm-bread');
 if(keys.has('brown-mince')||keys.has('mushrooms')||/\bbrown (?:the )?aubergines?\b/i.test(text))keys.delete('brown-pieces');
 if(!/\b(?:pasta|spaghetti|gnocchi|noodles?|macaroni|penne|fusilli)\b/i.test(text))keys.delete('save-pasta-water');
 if(keys.has('slice-onion')&&/\b(?:onions?|leeks?)\b[^.!?]{0,22}\bhalf-moons?\b/i.test(text))keys.delete('half-moons');
 if(!/\b(?:spices?|cumin|garlic|ginger|paprika|curry|purée)\b/i.test(text)
     && !t.uses.some(id=>/cumin|garlic|ginger|paprika|curry|chilli|masala|coriander/.test(id)))keys.delete('spices-fragrant');
 if(/\b(?:couscous|rice|dough|pastry)\b/i.test(t.instructions)
     || /\bresting means\b/i.test(t.instructions))keys.delete('rest-off-heat');
 if(/\bsteam-dry means\b/i.test(t.instructions))keys.delete('steam-dry');
 if(/\b(?:separate|separating)\b[^.!?]{0,28}\b(?:grains|clumps)\b/i.test(t.instructions))keys.delete('fluff-grains');
 if(keys.has('roll-wrap')||keys.has('flour-coating'))keys.delete('mix');
 const authored = t.how?.length ? t.how : Array.from(keys,key=>{
   if(key==='mix')return relevantMixHelp(t.instructions);
   if(key==='cool')return {title:'Let the food cool for the next step',actions:[
     'Move the food to the heatproof surface, rack or container named in this step. Use oven gloves for hot cookware.',
     'Wait for the stated time and texture before handling or continuing. Follow the recipe storage instructions for leftovers.'
   ]};
   return TASK_TECHNIQUES[key]||BEGINNER_TECHNIQUES[key];
 }).filter(Boolean);
 const extra = t.how?.length
   ? matched.filter(key=>keys.has(key)&&!tagged.includes(key)).map(key=>TASK_TECHNIQUES[key]||BEGINNER_TECHNIQUES[key])
   : [];
 if(t.uses.includes('rice')
    && /\bcook (?:the |basmati |long-grain )*rice\b[^.!?]*\bpack(?:et)?\b/i.test(text)
    && !/\b(?:amount of water|water amount|litres|ml|drain only)\b/i.test(text)){
   extra.push(TASK_TECHNIQUES['packet-rice']);
 }
 const citrus = t.uses.find(id=>id==='lemon'||id==='lime');
 if(citrus && /\bzest\b/i.test(t.instructions) && !/\b(?:pith|fresh yellow patch)\b/i.test(t.instructions))extra.push(zestHelp(citrus));
 return [...authored,...extra];
}
const CHOPPING_BOARD_TIP = 'If your chopping board slips, lay a clean, damp tea towel flat underneath it. Check the board is steady before you start cutting.';
const GENERIC_TASK_CHECKS = new Set([
 'The ingredients are added or combined as stated here. Continue with the next cooking action; this is not a final doneness check.',
 'The food is arranged as this action describes; use the stated next action for any further cooking.',
 'The specific texture and doneness checks in this action are satisfied.',
 'Ingredients are evenly distributed or coated.',
 'Check that needed.',
 'Check that serving.',
 'Check that assembling.'
]);
function renderBeginnerTask(r,index){
 const t=currentBeginnerTask(r,index);if(!t)return '';
 const text=scaledInstruction(t.instructions,r,guideServings).replace(/^While the main dish finishes, cook the measured rice/, 'Cook the measured rice'),heat=taskHeat(text),internalTemperature=taskInternalTemperature(text),reminders=guideTimerOptions(r,t,text);
 const original=r.side&&taskOrigin(r,index);
 const illustrationContext={recipeId:original?.recipe.id||t.part?.recipe.id||r.chickenCut?.base||r.household?.base||r.id,taskIndex:original?.index??t.part?.index??index,skills:t.skills,prepHints:recipeIllustrationHints(r),taskIngredients:t.uses||[],taskTitle:t.title,taskCheck:t.check};
 const authoredActions=t.instructions.trim().split(GUIDE_ACTION_BREAK);
 const actions=text.trim().split(GUIDE_ACTION_BREAK);
 const actionIllustrations=CookIllustrations.selectTaskActions?.(t.instructions,authoredActions,illustrationContext)
   ||authoredActions.map(action=>CookIllustrations.selectTask(action,illustrationContext));
 const instructions=taskTechniqueHelp(t,actionIllustrations.flat());
 const packetAction=t.riceCountdown?actions.findIndex(action=>action.includes('rice packet timing')):packetTimerActionIndex(text,actions);
 const checkText=[t.instructions,t.check].filter(Boolean).join(' ');
 const alternative=thermometerAlternative(r,checkText,t.uses);
 const taskTools=t.tools||[];
 const amounts=t.part?beginnerIngredientRows(t.part.recipe,guideTasks(t.part.recipe)[t.part.index],t.part.yieldCount,taskTools,alternative||t.optionalTemperatureCheck):beginnerIngredientRows(r,t,guideServings,taskTools,alternative||t.optionalTemperatureCheck);
 const hasIngredientAmounts=Boolean(t.uses?.length);
 const hasTaskEquipment=Boolean(taskTools.length);
 const needsReminder=hasIngredientAmounts&&hasTaskEquipment?'Check ingredient quantities and equipment again below.':hasIngredientAmounts?'Check these quantities again below.':hasTaskEquipment?'Check the equipment again below.':'Need to check another recipe ingredient amount?';
 const needsButton=hasIngredientAmounts&&hasTaskEquipment?'View ingredients &amp; equipment ↓':hasIngredientAmounts?'View amounts ↓':hasTaskEquipment?'View equipment ↓':'View all ingredients ↓';
 const checkAction=actions.findIndex(action=>thermometerCheck.test(action));
 const actionMarkup=renderGuideActions(actions,actionIndex=>
   renderTaskReminders(r,t,index,reminders.filter(option=>option.actionIndex===actionIndex))+
   (actionIndex===packetAction?renderPacketTimer(index,actions[actionIndex],actionIndex):'')+
   CookIllustrations.render(actionIllustrations[actionIndex]||[])+
   renderBeginnerActionGuidance(actions[actionIndex],text)+
   (checkAction===actionIndex?renderThermometerAlternative(alternative,true):''));
 return `<section class="beginner-task" id="guide-current-instruction"><div class="beginner-task-heading"><span class="eyebrow">STEP ${index+1} OF ${guideTaskCount(r)}</span><h3>${esc(scaledInstruction(t.title,r,guideServings))}</h3></div>${amounts}${heat?`<p class="beginner-heat">Heat: <strong>${esc(heat)}</strong></p>`:''}${internalTemperature?`<p class="beginner-heat">Internal temperature <strong>${esc(internalTemperature)}</strong></p>`:''}
 ${reminders.some(o=>o.simmer&&o.seconds>=600)?`<p class="beginner-turn-help"><strong>Look for a gentle simmer.</strong> Lower the heat until small bubbles break the surface now and then. If the whole surface is bubbling hard, turn the heat down.</p>`:''}
 <div class="beginner-do"><h4>Do this</h4>${actionMarkup}</div>
 <div class="beginner-amounts-reminder"><button type="button" data-action="guide-jump-amounts">${needsButton.replace('↓','')}</button></div>
 ${instructions.length?`<details class="beginner-how simple-extra"><summary>Need help with this technique?</summary>${instructions.map(info=>`<section><strong>${esc(info.title)}</strong><ol>${info.actions.map(a=>`<li>${esc(a)}</li>`).join('')}</ol></section>`).join('')}</details>`:''}
 ${t.check&&!GENERIC_TASK_CHECKS.has(t.check)?`<div class="beginner-check"><strong>Check before moving on</strong><p>${esc(scaledInstruction(t.check,r,guideServings))}</p></div>`:''}
 ${checkAction<0?renderThermometerAlternative(alternative,true):''}
 ${reminders.some(o=>simmerStirAllowed(r,t,o))?`<p class="beginner-turn-help">When the stir reminder sounds, gently sweep a heatproof spoon along the bottom and edges of the pan so the food doesn’t catch. Tap <strong>Stirred</strong> to clear the alert. Follow the recipe if it calls for more frequent stirring.</p>`:''}
 ${t.optionalTemperatureCheck?`<details class="beginner-sources"><summary>Optional: check with a thermometer</summary><p>A clean food thermometer can confirm the centre is hot enough. Put the probe into the filling at the centre, avoiding the dish. One FSA combination is 75°C maintained for 30 seconds; another is 70°C for 2 minutes. This is the food’s centre temperature, not an oven setting. If it has not reached the target, continue baking and check again with a clean probe.</p><a href="https://www.food.gov.uk/safety-hygiene/cooking-your-food" target="_blank" rel="noopener noreferrer">FSA cooking advice ↗</a></details>`:''}
 ${instructions.some(i=>i.source)?`<details class="beginner-sources"><summary>Technique references</summary>${[...new Set(instructions.map(i=>i.source).filter(Boolean))].map(url=>`<p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Published technique ↗</a></p>`).join('')}</details>`:''}</section>`;
}
function recipeIllustrationHints(r){
 const hints={};
 for(const i of r.ingredients||[]){
   if(/^(?:red-|white-|brown-)?onions?$/.test(i[0]))hints.onion=prepNoteForStart(r,i);
   if(/^carrots?$/.test(i[0]))hints.carrot=prepNoteForStart(r,i);
 }
 return hints;
}
function recipePrepIllustrationKeys(r,i,note=prepNoteForStart(r,i)){
 if(r.produceChoices?.some(key=>ALTERNATIVE_FOODS[key]?.id===i[0]))return [];
 return CookIllustrations.select(note,{ingredient:i[1].toLowerCase(),ingredientId:i[0],ingredientUnit:i[3],prepHints:recipeIllustrationHints(r)});
}
function ingredientPreparationHelp(r,i,portions){
 const keys=recipePrepIllustrationKeys(r,i);
 const helpKeys=keys.map(k=>({'pepper-prep':'pepper','pepper-strips':'pepper','pepper-dice':'pepper'}[k]||k));
 const guides=[...new Set(helpKeys)].map(k=>k==='pepper'&&keys.includes('pepper-prep')?{title:'Deseed a pepper',actions:CookIllustrations.catalog['pepper-prep'].steps}:BEGINNER_TECHNIQUES[k]).filter(Boolean);
 return guides.length?`<details class="beginner-prep-help"><summary>Written instructions</summary>${guides.map(g=>`<strong>${esc(g.title)}</strong><ol>${g.actions.map(a=>`<li>${esc(a)}</li>`).join('')}</ol>`).join('')}</details>`:'';
}

  // Food safety and ingredient review is provisional. Never infer safe-to-eat from pantry stock.
  const SAFETY_FSA_URL=cookingSafetyUrl;
  const SAFETY_ALLERGEN_URL='https://www.food.gov.uk/business-guidance/allergen-guidance-for-food-businesses';
  const SAFETY_STORAGE_URL='https://www.food.gov.uk/safety-hygiene/cooking-your-food';
  function renderThermometerAlternative(text,collapsible=false){
    if(!text)return '';
    const body=`<p>${esc(text)}</p><a href="${esc(SAFETY_FSA_URL)}" target="_blank" rel="noopener noreferrer">Food Standards Agency cooking guidance</a>`;
    return collapsible?`<details class="beginner-check thermometer-alternative"><summary>No food thermometer?</summary><div class="thermometer-alternative-body">${body}</div></details>`:`<div class="beginner-check thermometer-alternative"><strong>No food thermometer?</strong>${body}</div>`;
  }
  const safelist=values=>values&&values.length?values.map(v=>`<li>${esc(v)}</li>`).join(''):'<li>No specific allergens identified from the generic ingredient names. This does NOT mean allergen-free.</li>';
  function safetyPanel(r,small=false){
    const v=r.safety||{};
    return `<details class="food-safety-panel"><summary>🛡️ Safety &amp; allergens <span class="safety-chip">Check before cooking</span></summary><div class="food-safety-body"><p><strong>For this recipe:</strong> ${esc(v.cooking||'Follow product cooking instructions and check the food is safely prepared.')}</p>${renderThermometerAlternative(thermometerAlternative(r,v.cooking||''))}<h4>Ingredients to check</h4><ul>${safelist(v.recipeAllergens)}${safelist(v.checkLabels)}</ul><p>Check your actual ingredient and substitute labels, allergy needs and use-by dates. Stock amounts cannot confirm freshness.</p><p class="safety-sources"><a target="_blank" rel="noopener noreferrer" href="${SAFETY_FSA_URL}">Full safe-cooking guidance — UK Food Standards Agency ↗</a> · <a target="_blank" rel="noopener noreferrer" href="${SAFETY_ALLERGEN_URL}">Allergen guidance ↗</a></p></div></details>`;
  }

  const DAYS = window.COOK_DAYS;
  const isoDay = day => typeof day==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(day);
  const extraMealSlot = day => typeof day==='string'&&/^\d{4}-\d{2}-\d{2}-(breakfast|lunch)$/.test(day);
  const slotType = day => extraMealSlot(day)?(day.endsWith('-breakfast')?'Breakfast':'Lunch'):'Dinner';
  const validPlanKey = day => DAYS.includes(day)||isoDay(day)||extraMealSlot(day);
  const slotsForDay = (day,now=new Date()) => {const date=planDate(day,now);return [date+'-breakfast',date+'-lunch',day];};
  const orderedSlots = (now=new Date()) => orderedDays(now).flatMap(day=>slotsForDay(day,now));
  const dayForSlot = slot => orderedDays().find(day=>planDate(day)===planDate(slot))||orderedDays()[0];
  // Present the current weekday first, without altering saved weekday keys.
  const currentDay=(date=new Date())=>['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][date.getDay()];
  function orderedDays(now=new Date()){
    return Array.from({length:14},(_,offset)=>{
      const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()+offset);
      const key=localDateKey(date);
      // Existing weekday slots stay valid. Second-week slots carry their date
      // as their key, including after they roll into the first week.
      return offset<7&&!state.plan[key]?currentDay(date):key;
    });
  }
  const localDateKey=(date=new Date())=>`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  function planDate(day,now=new Date()){
    if(extraMealSlot(day))return day.slice(0,10);
    if(isoDay(day))return day;
    const offset=(DAYS.indexOf(day)-DAYS.indexOf(currentDay(now))+7)%7;
    return localDateKey(new Date(now.getFullYear(),now.getMonth(),now.getDate()+offset));
  }
  const KEY = 'cook-together-demo-v1';
  const iconPaths = {
    home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
    book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.6 13.5a2 2 0 0 0 2 1.5h9.8a2 2 0 0 0 2-1.5L23 6H6"/>',
    pantry:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 11h18M9 11v10M15 11v10M7 7h2M15 7h2"/>',
    people:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M9.7 2.8h4.6l.6 2.3 1.8.8 2.1-1.2 3.2 3.2-1.2 2.1.8 1.8 2.3.6v4.6l-2.3.6-.8 1.8 1.2 2.1-3.2 3.2-2.1-1.2-1.8.8-.6 2.3H9.7l-.6-2.3-1.8-.8-2.1 1.2L2 21.5l1.2-2.1-.8-1.8L.1 17v-4.6l2.3-.6.8-1.8L2 7.9l3.2-3.2 2.1 1.2 1.8-.8z" transform="translate(2 2) scale(.83)"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    cash:'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9h.01M18 15h.01"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
    printer:'<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 15h12v7H6z"/>',
    search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
    leaf:'<path d="M20 4c-10 0-16 5-16 11a5 5 0 0 0 5 5c7 0 11-8 11-16zM5 19c3-5 7-8 12-11"/>',
    edit:'<path d="m16 4 4 4M3 21l4.5-1 12-12a2.8 2.8 0 0 0-4-4l-12 12L3 21z"/>',
    trash:'<path d="M3 6h18M8 6V4h8v2M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',
    sparkle:'<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>',
    external:'<path d="M13 5h6v6M19 5l-9 9"/><path d="M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/>'
  };
  const ic=(n)=>`<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${iconPaths[n]||iconPaths.sparkle}</svg>`;
  const navItems=[['home','Your kitchen','home'],['tonight','Cook tonight','sparkle'],['recipes','Find recipes','book'],['school','Cooking School','book'],['planner','Meal planner','calendar'],['shopping','Shopping list','cart'],['pantry','My pantry','pantry'],['household','Household','people'],['settings','Settings','settings']];
  const mobileLabels={home:'Home',recipes:'Recipes',planner:'Plan',shopping:'Shopping',pantry:'Pantry',settings:'Settings'};
  const esc=(v)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pounds=n=>'£'+Number(n||0).toFixed(2);
  const recipeDuration=r=>r.durationLabel||(r.time>=120?Math.floor(r.time/60)+' hr'+(r.time%60?' '+(r.time%60)+' min':''):r.time+' min');
  const BUDGET_LIMIT_PER_PERSON = 1.50;
  // Budget uses the same penny-rounded per-person estimate shown on recipe details.
  function isBudgetRecipe(recipe) {
    if(!recipe || recipe.accompanimentTools || recipe.withdrawn || !(recipe.servings > 0))return false;
    const cost=recipeCost(recipe,recipe.servings);
    return Number.isFinite(cost)&&cost>0&&Number((cost/recipe.servings).toFixed(2))<BUDGET_LIMIT_PER_PERSON;
  }
  function displayRecipeTags(recipe) {
    const tags=recipe.tags.filter(tag=>tag!=='Budget');
    return isBudgetRecipe(recipe)?['Budget',...tags]:tags;
  }
  const ESTIMATED_COST_NOTE = 'Estimated prices cover only the quantities of ingredients used in the recipe, not the full packs you may need to buy. Your actual shopping cost may be higher.';
  const estimatedCostNote = () => `<p class="recipe-portions-note">${ESTIMATED_COST_NOTE}</p>`;
  function recipePrice(recipe, portions = recipe.servings, sauce) {
    const cost = recipeCost(recipe, portions, sauce);
    return cost > 0 ? 'Estimated ingredient cost ' + pounds(cost) : 'Estimated cost unavailable';
  }

  function planPrice() {
    const costs = plannedEntries().map(meal => {
      const recipe = recipeById(meal.id);
      return recipeCost(recipe, meal.servings, meal.sauceEnabled ? sauceFor(recipe) : null);
    });
    return costs.some(cost => !(cost > 0))
      ? 'Estimate incomplete' : pounds(costs.reduce((total, cost) => total + cost, 0));
  }
  const recipeHref = id => {
    if(id.startsWith('drink-'))return '?drink='+encodeURIComponent(id);
    const [slug, ...options] = id.split('~');
    return 'recipes/'+slug+'/'+(options.length?'?variant='+encodeURIComponent(options.join('~')):'');
  };
  const pageHref = id => new URL('#'+id,document.baseURI).href;
  const PREP_NOTE_OVERRIDES = {
    'breakfast-full-english': {
      mushrooms: 'Wipe clean and slice about the thickness of a pound coin.',
      tomatoes: 'Rinse and cut in half through the middle.'
    },
    'breakfast-veggie-cooked': {
      mushrooms: 'Wipe clean and slice about the thickness of a pound coin.',
      tomatoes: 'Rinse and cut in half through the middle.'
    },
    'breakfast-sausage-egg-muffin': {cheddar: 'Slice or grate the cheddar for the muffins.'},
    'breakfast-apple-overnight-oats': {apples: 'Wash, quarter and remove the cores, then grate into a bowl.'},
    'breakfast-cheesy-beans-toast': {
      cheddar: 'Grate the cheddar onto a plate.',
      'bread-slices': 'Set out the bread ready to toast.'
    },
    'breakfast-spinach-cheese-omelette': {
      spinach: 'Wash and shake dry. Divide into one pile per omelette.',
      cheddar: 'Grate and divide into one pile per omelette.',
      eggs: 'Set out a bowl and fork to beat the eggs in the next stage.'
    },
    'breakfast-tofu-scramble-toast': {
      'firm-tofu': 'Drain, pat dry with kitchen paper and crumble into bite-size pieces.',
      spinach: 'Wash and drain before adding to the scramble.'
    },
    'breakfast-banana-peanut-toast': {
      bananas: 'Peel the bananas and slice into rounds.',
      'bread-slices': 'Set out the bread ready to toast.'
    },
    'breakfast-fruit-yoghurt-bowl': {
      bananas: 'Peel and slice the bananas.',
      strawberries: 'Rinse, cut away the green tops and quarter large berries.'
    },
    'pork-stuffed-courgettes': {
      courgette: 'Wash the courgettes. In the next stage, you’ll halve and scoop them to make the boats.'
    },
    'veggie-stirfry': {
      'stirfry-veg': 'Set out the stir-fry vegetables and check whether the packet says to wash them.',
      garlic: 'Peel and chop the cloves very finely.',
      ginger: 'Scrape off the skin with a teaspoon and chop the ginger very finely.'
    },
    'jacket-potatoes': {
      potatoes: 'Scrub the skins, dry the potatoes and prick them with a fork.'
    },
    'teriyaki-noodles': {
      'stirfry-veg': 'Set out the stir-fry vegetables and check whether the packet says to wash them.'
    },
    'tortilla-pizzas': {
      peppers: 'Wash, remove the stalk and seeds, then thinly slice.',
      mozzarella: 'Drain if packed in liquid, then slice or tear into small pieces.',
      sweetcorn: 'Drain the tin and set the sweetcorn aside for topping the pizzas.'
    }
  };
  function sharedVegetarian(r){
    return ['Vegetarian','Vegan'].includes(r.category);
  }
  // Only show meat/vegetarian splits for a real shared-base recipe.
  // Do not invent a second vegetarian dinner for an unrelated meat main.
  function canOfferSharedMeal(r){
    if(!r)return false;
    if(r.yorkshireBase)return canOfferSharedMeal(recipeById(r.yorkshireBase));
    if(r.household?.legacyUnsupported)return false;
    return !!(householdMeals.supports(r)||r.sundayRoast||r.breakfast?.base==='breakfast-full-english');
  }
  function servingCounts(r,n){
    if(r.household||householdMeals.supports(r))return householdMeals.counts(r,n);
    return sharedVegetarian(r)?{meat:0,vegetarian:n}:{meat:n,vegetarian:0};
  }
  function withCounts(r,counts){
    if(!r)return null;
    if(r.yorkshireBase){
      const changed=withCounts(recipeById(r.id.slice(0,-yorkshireSuffix.length)),counts);
      return addYorkshires(changed)||changed;
    }
    if(!canOfferSharedMeal(r))return null;
    const {meat:m,vegetarian:v}=counts;
    if(householdMeals.supports(r))return recipeById(householdMeals.idFor(r,counts));
    const source=r.household?.source||r;
    if(!m&&!v)return null;
    if(!source.fixedBatch&&(sharedVegetarian(source)?!m:!v))return source;
    const main=counts.main||r.household?.main;
    return recipeById(source.id+'~table-'+m+'-'+v+(v&&main?'~with-'+main:''));
  }

  // Use authored vegetarian recipes when there isn't a shared-base method.
  // Keep the two methods and their per-task quantities independent.
  const tableMains=()=>RECIPES.filter(r=>sharedVegetarian(r)&&!r.accompanimentTools&&!r.fixedBatch&&!r.breakfast&&!r.id.startsWith('bakery-'))
    .sort((a,b)=>a.title.localeCompare(b.title));
  function vegetarianMain(r){
    const rules=[
      [/breakfast|omelette|frittata|hash/,'breakfast-spinach-cheese-omelette'],
      [/risotto/,'mushroom-risotto'],[/gnocchi/,'spinach-mushroom-gnocchi'],
      [/dumpling|stew|casserole|braise|hotpot/,'sweet-potato-peanut-stew'],
      [/enchilada/,'sweet-potato-enchiladas'],[/quesadilla/,'lunch-black-bean-quesadillas'],
      [/chilli|taco|burrito|nacho|fajita/,'three-bean-chilli'],
      [/lasagne|moussaka/,'lentil-aubergine-moussaka'],[/cannelloni/,'spinach-ricotta-cannelloni'],
      [/soup|broth|chowder/,'lunch-vegetable-minestrone'],
      [/noodle|stir.?fr|chow-mein/,'quick-teriyaki-veg-noodles'],
      [/curry|korma|dhal|masala|tikka|katsu|keema|rogan|coconut|satay|butter-chicken/,'chickpea-curry'],
      [/jacket|potato-halves/,'lunch-jackets-beans-cheese'],
      [/toastie|melt|sandwich|baguette|bagel/,'lunch-cheddar-tomato-toasties'],
      [/wrap|pitta|flatbread|burger|roll|bun|slider|hot-dog/,'lunch-falafel-pittas'],
      [/stuffed|courgette-boat/,'rice-chickpea-stuffed-peppers'],
      [/macaroni|pasta-bake/,'broccoli-cheddar-pasta-bake'],
      [/orzo/,'lemon-chickpea-orzo'],[/pasta|spaghetti|ragu/,'lentil-bolognese'],
      [/rice|pilaf|paella|jambalaya|biryani/,'tofu-vegetable-fried-rice'],
      [/skewer|kofta|souvlaki/,'halloumi-pepper-mushroom-skewers'],
      [/salad|lunch-/,'lunch-beetroot-lentil-salad'],
      [/puff|pasties|roast|yorkshire/,'mushroom-spinach-wellingtons'],
      [/pie|mash|gravy/,'lentil-cottage-pie']
    ];
    return RECIPES.find(x=>x.id===(rules.find(([re])=>re.test(r.id))?.[1]||'crispy-gnocchi-veg-traybake'));
  }
  function tableRecipe(id){
    const parsed=/^([^~]+(?:~(?!table-)[^~]+)*)~table-(\d{1,2})-(\d{1,2})(?:~with-([a-z0-9-]+))?$/.exec(id);
    if(!parsed)return null;
    const [,original,m,v]=parsed, meat=+m,vegetarian=+v,total=meat+vegetarian;
    if(!total||meat>12||vegetarian>12)return null;
    const source=recipeById(original);
    if(!source||source.household||householdMeals.supports(source)||!RECIPES.some(r=>r.id===original.split('~')[0]))return null;
    const shared=sharedVegetarian(source);
    const unsupportedLegacy=!canOfferSharedMeal(source);
    const household={base:original.split('~')[0],source,meat,vegetarian,shared,...(unsupportedLegacy?{legacyUnsupported:true}:{})};
    const info=meat+' meat · '+vegetarian+' vegetarian. ';
    const finish=(base,ingredients,stages,extra={})=>{
      const beginnerTasks=stages.map((t,sourceStage)=>({...t,sourceStage}));
      return {...base,id,household,ingredients,beginnerTasks,steps:beginnerTasks.map(t=>(household.separate?t.title.split(' · ')[0]+' · ':'')+t.instructions),
        servings:total,fixedBatch:true,cost:0,batchNote:info+household.note,...extra};
    };
    if(vegetarian&&!shared&&(source.sundayRoast||source.breakfast)){
      return tableBuilder(source,household,finish);
    }
    const veggie=shared?source:vegetarian?(parsed[4]?tableMains().find(x=>x.id===parsed[4]):vegetarianMain(source)):null;
    if(vegetarian&&!veggie)return null;
    if(!shared&&vegetarian)household.main=veggie.id;
    const both=!shared&&meat&&vegetarian;
    const parts=shared?[[source,total,'Everyone']]:[
      ...(vegetarian?[[veggie,vegetarian,'Vegetarian']]:[]),...(meat?[[source,meat,'Meat']]:[])];
    const ingredients=[], stages=[], prep={}, batches=[],appliances=new Set(),allergens=new Set();
    let time=0;
    for(const [recipe,n,label] of parts){
      const batchesNeeded=recipe.fixedBatch?Math.ceil(n/recipe.servings):1;
      const yieldCount=recipe.fixedBatch?recipe.servings:n;
      if(recipe.fixedBatch)batches.push(label+' · '+batchesNeeded+' full '+(batchesNeeded===1?'batch':'batches')+' of '+yieldCount+'. Cook each batch separately. The list includes any extra portions.');
      time+=recipe.time*batchesNeeded;
      (applianceProfile.needsFor(recipe)[0]||[]).forEach(k=>appliances.add(k));
      (recipe.allergens||[]).forEach(k=>allergens.add(k));
      for(const i of recipe.ingredients){
        const [key,name,,,aisle,optional]=i;
        const measured=recipeItemMeasure(recipe,i,yieldCount);
        const {unit,qty}=both?normalUnit(measured.unit,measured.qty):measured;
        const existing=ingredients.find(x=>x[0]===key&&x[3]===unit);
        if(existing){existing[2]+=qty*batchesNeeded;existing[5]=existing[5]&&optional;}
        else ingredients.push([key,name,qty*batchesNeeded,unit,aisle,optional]);
        const note=(both?label+' · ':'')+recipeItemAmount(recipe,i,yieldCount)+(batchesNeeded>1?' per batch':'')+'. '+scaledInstruction(prepNoteForStart(recipe,i),recipe,yieldCount);
        prep[key+'::'+unit]=[prep[key+'::'+unit],note].filter(Boolean).join(' ');
      }
      for(let b=1;b<=batchesNeeded;b++){
        const prefix=(both?label+' · ':'')+(batchesNeeded>1?'Batch '+b+' of '+batchesNeeded+' · ':'');
        guideTasks(recipe).forEach((t,index)=>stages.push({...t,part:{recipe,index,yieldCount},
          title:prefix+scaledInstruction(t.title,recipe,yieldCount),
          check:t.check&&scaledInstruction(t.check,recipe,yieldCount),
          instructions:scaledInstruction(t.instructions,recipe,yieldCount)}));
      }
    }
    const base=shared||meat?source:veggie;
    household.note=(shared?'Everyone eats the same '+source.category.toLowerCase()+' dish. ':vegetarian?
      'Vegetarian main · '+veggie.title+'. '+(both?'Timing audit pending: these are two separate recipes listed in sequence, not a verified simultaneous cooking schedule. Check both recipe methods and start times before cooking. Keep vegetarian food, pans and utensils separate from raw meat. Do not plate either meal until both are safely cooked and ready to serve. ':''):'')+batches.join(' ');
    household.separate=!!both;
    const title=both?source.title+' + '+veggie.title:base.title;
    if(unsupportedLegacy){
      household.note='This old vegetarian option added a different recipe instead of sharing the main meal. This combination is no longer offered. Replace it in your meal plan with a supported shared-base recipe.';
    }
    return finish(base,ingredients,stages,{title,description:household.note,prep,time,
      ...(unsupportedLegacy?{withdrawn:true,reviewStatus:'Old mixed-meal option withdrawn: it added a separate vegetarian dinner. Remove this meal from your plan and choose an eligible shared-base meal.'}:{reviewStatus:both?'Mixed-method timing audit pending':base.reviewStatus}),firstPrep:[],
      ingredientRoundUp:undefined,requiredAppliances:[...appliances],allergens:[...allergens],
      safety:{...base.safety,recipeAllergens:[...allergens],cooking:parts.map(([r])=>r.safety?.cooking).filter(Boolean).join(' ')}});
  }
  function tableBuilder(r,h,finish){
    const {meat,vegetarian}=h,total=meat+vegetarian,roast=!!r.sundayRoast;
    const meatKeys=roast?['whole-roast-chicken','beef-roasting-joint','dried-rosemary','salt','black-pepper','pigs-in-blankets']:['pork-sausages','back-bacon'];
    const key=roast?'vegetarian-roast-portions':'vegetarian-sausages';
    const name=roast?'Individual vegetarian roasts (oven-ready)':'Vegetarian sausages (suitable for pan frying)';
    // Respect a deliberate choice of zero sausages: do not silently add a new main.
    const qty=roast?1:r.breakfast.sausage;
    h.meatIngredients=meatKeys;h.vegetarianIngredients=qty?[key]:[];
    h.note=(roast?'One individual vegetarian roast per vegetarian. ':qty?'Vegetarian sausages · '+qty+' per vegetarian. ':'No sausages selected; vegetarian plates use the shared meat-free sides and eggs, if chosen. ')+
      'Choose vegetarian-friendly sides and keep them away from meat juices. Use separate utensils and serve the vegetarian plates first.';
    const prep=qty?{[key]:'Check the pack for cooking time, storage instructions and allergens.'}:{};
    const ingredients=[];
    for(const i of r.ingredients){
      const n=meatKeys.includes(i[0])?meat:total;
      if(!n)continue;
      const item=[...i];item[2]=recipeQuantity(r,i[0],i[2],n);
      if(['gravy-granules','sage-onion-stuffing','yorkshire-puddings','cheddar','cauliflower-cheese'].includes(i[0]))item[1]+=' (suitable for vegetarians)';
      ingredients.push(item);prep[i[0]]=scaledInstruction(r.prep[i[0]],r,n);
    }
    if(qty)ingredients.push([key,name,vegetarian*qty,'whole','Chilled']);
    const stages=[];
    const add=(title,instructions,tools,uses=[])=>stages.push({title,uses,instructions,tools,skills:[],check:''});
    add('Plan the vegetarian portions',h.note+(qty?' Read the pack now. ':' ')+(roast?
      'Choose a vegetarian roast suitable for the same oven setting as the sides. Set a reminder to put it in on its own tray above the meat so it finishes with the sides. Allow space between trays.':
      (qty?'Use a clean frying pan for the vegetarian sausages. Check when to start them so they finish with the other breakfast items.':'No vegetarian sausage cooking step is needed because zero sausages were selected.'))+
      ' Cook in smaller batches if your equipment is too full.',roast?['Separate baking tray','Timer']:qty?['Separate frying pan','Timer']:[]);
    if(!meat&&roast)add('Preheat and plan the sides','Preheat to the setting on the vegetarian roast pack. Allow time for the longest side before the roast comes out. Work backwards from serving time, allowing 15 minutes to finish the sides after the main oven timer.',['Oven']);
    if(roast)add('Time the vegetarian roast','At the reminder, put the vegetarian roasts on a separate tray and cook according to their pack until steaming hot throughout. Use a separate timer. Continue with the other steps while waiting.',['Baking tray','Oven gloves'],[key]);
    let sausage=false;
    for(const t of guideTasks(r)){
      if(!meat&&(t.uses.some(k=>meatKeys.includes(k))||t.title==='Set up for the roast'||(!roast&&t===r.beginnerTasks[0])))continue;
      if(!roast&&qty&&!sausage&&t!==r.beginnerTasks[0]){
        add('Cook the vegetarian sausages','Use a separate clean frying pan and follow the pack for heat and timing. Turn regularly and check the centres are steaming hot. Use clean tongs to serve. Keep meat and its utensils out of this pan.',['Separate frying pan','Clean tongs'],[key]);sausage=true;
      }
      if(!roast&&t===r.beginnerTasks.at(-1)){
        add('Serve the breakfasts',(r.ingredients.some(i=>i[0]==='baked-beans')?'Toast the bread in a dry frying pan on the hob over medium heat, turning when golden. ':t.tools.includes('Grill')?'Split the rolls or muffins and toast the cut faces under the grill, watching constantly. ':'Toast the bread if needed. ')+'Share the sides and eggs you chose across all plates. '+(qty?'Serve the vegetarian sausages first.':'Plate the vegetarian portions first using clean utensils.')+(meat?' Use separate tongs to serve the cooked meat on the remaining plates.':'')+' Switch off the appliances. ',t.tools,t.uses);continue;
      }
      const n=t.uses.some(k=>meatKeys.includes(k))?meat:total;
      let instructions=scaledInstruction(t.instructions,r,n);
      if(!meat&&roast)instructions=instructions.replace(/the meat is due out/gi,'the main oven timer ends').replace(/(?:as|while) the meat rests/gi,'during the last 15 minutes').replace(/the meat/gi,'the vegetarian roast');
      if(t.title==='Carve and serve')instructions='Plate the vegetarian roasts and their sides first with clean utensils. '+instructions.replace('between plates','between the remaining plates');
      stages.push({...t,instructions,...(t.ingredientAmounts?{ingredientAmounts:Object.fromEntries(Object.entries(t.ingredientAmounts).map(([k,q])=>[k,recipeQuantity(r,k,q,n)]))}:{})});
    }
    if(roast&&!meat)add('Serve the roast','Check the vegetarian roasts and trimmings are steaming hot. Share between plates and switch off the appliances.',['Plates']);
    if(roast&&meat)stages.splice(3,0,stages.splice(1,1)[0]);
    const appliances=new Set(applianceProfile.needsFor(r)[0]);
    if(!roast){if(!meat){appliances.delete('air');appliances.delete('oven');}appliances.add('hob');}
    const allergens=[...r.allergens,'Check the vegetarian main and sides for allergens'];
    return finish(r,ingredients,stages,{prep,allergens,requiredAppliances:[...appliances],title:meat?r.title:roast?'Vegetarian Sunday roast':'Vegetarian breakfast',
      description:h.note,safety:{...r.safety,recipeAllergens:allergens,...(!meat?{cooking:'Follow the vegetarian product cooking instructions.'}:{})}});
  }
  // Explicit pairings only. Sunday roasts have their own trimmings builder.
  const yorkshireDinners = new Set([
    'beef-stew','slow-beef-brisket','slow-beef-wine-olive','slow-lamb-rosemary-potatoes',
    'slow-pork-pear','slow-pork-mushroom-mustard','beef-rump-carrot-potato-stew',
    'quick-lamb-pea-potato-stew','chicken-sweetcorn-potato-stew','pork-leek-potato-mustard-stew'
  ]);
  const yorkshireSuffix='~yorkshires';
  function yorkshireBase(r){
    if(!r||r.withdrawn||(r.household&&!r.household.meat))return null;
    const base=r.household?.base||r.yorkshireBase||r.id;
    return yorkshireDinners.has(base)?base:null;
  }
  function yorkshireChoice(r,portions,disabled){
    if(!yorkshireBase(r))return '';
    const n=r.household?.meat||portions;
    return '<fieldset class="sunday-choices" '+(disabled?'disabled':'')+'><legend>Optional side</legend>'+
      '<div class="appliance-choices"><label><input type="checkbox" data-yorkshires '+(r.yorkshireBase?'checked':'')+'> Add Yorkshire puddings</label></div>'+
      '<p>'+n+' frozen Yorkshire pudding'+(n===1?'':'s')+' · One per '+(r.household?.vegetarian?'meat portion':'person')+' · Oven needed</p></fieldset>';
  }
  function addYorkshires(r){
    const base=yorkshireBase(r);
    if(!base||r.yorkshireBase)return null;
    const key='yorkshire-puddings', n=r.household?.meat||r.servings;
    const side=[key,'Frozen Yorkshire puddings',n,'whole','Frozen'];
    const warning='Wheat, egg and milk (Yorkshire puddings, check the pack)';
    const tasks=guideTasks(r).map(t=>({...t}));
    const slow=base.startsWith('slow-');
    const insert=tasks.length-(slow?1:0);
    const cue=slow?guideTasks(recipeById(base)).findLastIndex(t=>/LOW/.test(t.title)):base==='beef-stew'?7:0;
    const preheat='Preheat the oven to the temperature on the Yorkshire pudding bag ';
    const when=slow?'as the slow cook nears its end.':base==='beef-stew'?'while the potatoes simmer.':'as you start the broth.';
    const note=preheat+when+' Allow time for the oven to heat up and for the baking time on the bag.';
    const cueIndex=r.household?tasks.findLastIndex(t=>t.part?.recipe.id===base&&t.part.index===cue):cue;
    const start=tasks[Math.max(0,cueIndex)];
    start.instructions+=' '+note;
    tasks.splice(insert,0,{
      title:'Bake the Yorkshire puddings',yorkshireBake:true,uses:[key],tools:['Baking tray','Oven gloves'],skills:[],
      instructions:'Once the oven is hot, space the frozen Yorkshire puddings on a baking tray. Put the tray of Yorkshire puddings in the oven and start the timer for the cooking time on the packet. Keep the main dish hot while they bake. Use oven gloves to remove the tray when the puddings are crisp and hot throughout.'+(slow?'':' Serve straight away with the stew.'),
      check:'The puddings are hot and crisp and the main dish has passed its cooking checks.'
    });
    tasks.forEach((task,index)=>{task.sourceStage=index;});
    return {...r,id:r.id+yorkshireSuffix,yorkshireBase:base,cost:0,
      title:r.title+' with Yorkshire puddings',
      ingredients:[...r.ingredients,side],
      prep:{...r.prep,[key]:'Keep frozen until baking. Check the oven temperature and cooking time on the bag before starting.'},
      requiredAppliances:[...new Set([...(applianceProfile.needsFor(r)[0]||[]),'oven'])],
      allergens:[...(r.allergens||[]),warning],
      safety:{...r.safety,recipeAllergens:[...(r.safety?.recipeAllergens||r.allergens||[]),warning]},
      beginnerTasks:tasks,steps:tasks.map(t=>t.instructions)};
  }
  function resolveYorkshires(id){
    const plain=id.slice(0,-yorkshireSuffix.length);
    if(!yorkshireDinners.has(plain.split('~')[0])||plain.includes(yorkshireSuffix))return null;
    return addYorkshires(recipeById(plain));
  }
  // Each option is reviewed against a specific meal. Never auto-select a side.
  const mayo='garlic-mayo-dip', bbq='smoky-barbecue-sauce', ketchup='homemade-tomato-ketchup',
    mintDip='mint-tzatziki', hummusDip='fork-mashed-hummus', tahiniDip='lemon-tahini-dressing',
    salsa='fresh-lime-salsa', guac='chunky-guacamole', honeyDressing='honey-mustard-dressing';
  const mealSides=new Map([
    ['oven-fish-chips-peas',[[mayo,'Lemon brightens the fish and creamy garlic goes well with crisp chips.'],[ketchup,'Tangy tomato cuts through the crunchy coating.']]],
    ['salt-pepper-chicken-wedges',[[mayo,'A cooling dip for peppery wedges.'],[bbq,'Sweet, smoky tomato balances the chilli.']]],
    ['paprika-chicken-chips-beans',[[bbq,'Smoky tomato builds on the paprika.'],[mayo,'A creamy lemon dip for the chips.']]],
    ['lemon-crumbed-chicken-peas-potatoes',[[mayo,'Echo the lemon in the crumb with a creamy dip.'],[honeyDressing,'Drizzle over the warm potatoes for a sweet mustard bite.']]],
    ['turkey-apple-burgers-slaw',[[bbq,'Smoky tomato works with sweet apple and sage.'],[honeyDressing,'Spoon a little over the burger to bring out the apple.']]],
    ['turkey-sweetcorn-potato-hash',[[ketchup,'Tangy tomato complements the egg and crispy potatoes.'],[salsa,'Lime and chilli wake up the sweetcorn.']]],
    ['pork-chorizo-pepper-skewers',[[mayo,'Lemon and garlic cut through rich chorizo.'],['balsamic-dressing','Drizzle over the peppers to bring out their sweetness.']]],
    ['lamb-feta-roasted-pepper-burgers',[[mintDip,'Cool cucumber balances salty feta.'],[hummusDip,'Spread on the bun under the roasted peppers.']]],
    ['turkish-style-lamb-flatbreads',[[mintDip,'Mint freshens the spiced lamb.'],[tahiniDip,'Drizzle nutty sesame and lemon over the cumin filling.']]],
    ['halloumi-pepper-mushroom-skewers',[[mintDip,'Cool cucumber balances salty halloumi.'],[hummusDip,'Spread inside the pitta before adding the grilled vegetables.']]],
    ['chicken-cheddar-quesadillas',[[salsa,'Sharp lime cuts through melted cheddar.'],[guac,'Creamy avocado softens the smoky paprika.']]],
    ['lunch-black-bean-quesadillas',[[salsa,'Fresh tomatoes lift the earthy beans.'],[guac,'A creamy dip for the crisp tortilla wedges.']]],
    ['beef-sweetcorn-quesadillas',[[salsa,'Sharp tomato and chilli balance the sweetcorn.'],[guac,'Cool avocado complements the spiced mince.']]],
    ['chicken-fajita-rice-bowls',[[salsa,'Spoon over the rice for a juicy tomato topping.'],[guac,'Cool avocado balances the fajita spices.']]],
    ['cajun-chicken-corn-potato-skillet',[[salsa,'Fresh lime and tomato balance the sweetcorn.'],[mayo,'Cool the Cajun heat with a creamy potato dip.']]],
    ['chicken-black-bean-burrito-bowls',[[salsa,'Bright tomato and lime lift the beans and rice.'],[guac,'Avocado adds a creamy contrast to the crunchy cucumber.']]]
  ]);
  // Small, explicit pairings. Keep a drink independent of any sauce choice.
  const drinkMatches=new Map([
    ['oven-fish-chips-peas',['cucumber','berry-lemon']],
    ['salt-pepper-chicken-wedges',['mint-lime','watermelon']],
    ['paprika-chicken-chips-beans',['apple-ginger','berry-lemon']],
    ['lemon-crumbed-chicken-peas-potatoes',['cucumber','peach-tea']],
    ['turkey-apple-burgers-slaw',['apple-ginger','cranberry']],
    ['turkey-sweetcorn-potato-hash',['mint-lime','cranberry']],
    ['pork-chorizo-pepper-skewers',['pomegranate','apple-ginger']],
    ['lamb-feta-roasted-pepper-burgers',['pomegranate','cucumber']],
    ['turkish-style-lamb-flatbreads',['mint-lime','pomegranate']],
    ['halloumi-pepper-mushroom-skewers',['watermelon','cucumber']],
    ['chicken-cheddar-quesadillas',['mint-lime','watermelon']],
    ['lunch-black-bean-quesadillas',['mint-lime','berry-lemon']],
    ['beef-sweetcorn-quesadillas',['watermelon','pomegranate']],
    ['chicken-fajita-rice-bowls',['mint-lime','coconut']],
    ['cajun-chicken-corn-potato-skillet',['peach-tea','coconut']],
    ['chicken-black-bean-burrito-bowls',['mint-lime','watermelon']],
    ['breakfast-eggs-toast',['strawberry-banana','apple-spinach']],
    ['breakfast-apple-oat-pancakes',['blackberry','blueberry-oat']],
    ['breakfast-spinach-cheese-omelette',['mango-pineapple','carrot-orange']],
    ['avocado-fried-egg-toast',['raspberry-lime','kiwi-pear']],
    ['lunch-egg-cress-sandwiches',['cucumber','peach']],
    ['lunch-cheddar-tomato-toasties',['apple-ginger','berry-lemon']],
    ['ham-cheddar-pickle-baguettes',['vanilla-shake','strawberry-shake']],
    ['lunch-hummus-crunch-pittas',['pomegranate','mint-lime']]
  ]);
  const baseMeal=r=>r.sip?r.main.main||r.main:r.main||r;
  function withDrink(id){
    const [meal,key,...more]=id.split('~sip-');
    if(more.length||!drinkMatches.get(meal.split('~')[0])?.includes(key))return;
    const main=recipeById(meal),sip=recipeById('drink-'+key);
    if(!main||!sip||(!main.side&&meal.includes('~')))return;
    const prefix=k=>'sip-'+k;
    const extra=sip.ingredients.map(([k,name,q,...tail])=>[prefix(k),name+' (drink)',q*main.servings,...tail]);
    const stages=guideTasks(sip).map(t=>({...t,title:sip.title+' · '+t.title,uses:t.uses.map(prefix)}));
    const mealTasks=guideTasks(main).slice();
    // Only suggest milkshakes with a cold sandwich. Make them last.
    const late=sip.mealType==='Milkshakes',split=sip.mealType==='Mocktails';
    if(split)stages[0].instructions+=' Cover the jug and chill it while you prepare the meal. Keep the final ingredient separate.';
    if(!split&&!late)stages[1].instructions+=' Cover and chill until the meal is ready. Stir before serving.';
    const lead=late?[]:split?stages.slice(0,1):stages;
    const tail=late?stages:split?stages.slice(1):[];
    if(tail.length){
      const last=mealTasks.length-1;
      mealTasks[last]={...mealTasks[last],instructions:mealTasks[last].instructions+' Finish the drink just before serving.'};
    }
    const tasks=[...lead,...mealTasks,...tail],cost=recipeCost(main,main.servings);
    const allergens=[...new Set([...(main.safety?.recipeAllergens||main.allergens||[]),...sip.allergens])];
    return {...main,id,main,sip,leadCount:lead.length,side:sip,title:main.title+' + '+sip.title,
      reviewStatus:'Kitchen test pending',ingredients:[...main.ingredients,...extra],
      time:main.time+sip.time,cost:cost==null?null:cost+sip.cost*main.servings,
      prep:{...main.prep,...Object.fromEntries(sip.ingredients.map(([k])=>[prefix(k),sip.prep[k]]))},
      get firstPrep(){return [...extra.map(i=>i[0]),...(main.firstPrep||FIRST_PREP_INGREDIENTS[meal]||[])];},
      requiredAppliances:applianceProfile.needsFor(main)[0]||[],beginnerTasks:tasks,steps:tasks.map(t=>t.instructions),
      allergens,safety:{...main.safety,recipeAllergens:allergens}};
  }
  function taskOrigin(r,index){
    if(!r.side)return {recipe:r,index};
    const lead=r.sip?r.leadCount:guideTaskCount(r.side);
    if(index<lead)return {recipe:r.side,index};
    const pos=index-lead,n=guideTaskCount(r.main);
    return pos<n?taskOrigin(r.main,pos):{recipe:r.side,index:index-n};
  }
  function drinkChoices(r,n,day){
    const meal=r.sip?r.main:r,choices=drinkMatches.get(baseMeal(r).id);
    if(!choices)return '';
    const option=(id,title,details)=>'<label class="side-option"><input type="radio" name="meal-drink" value="'+esc(id)+'" '+(r.id===id?'checked':'')+'><span><strong>'+esc(title)+'</strong><small>'+esc(details)+'</small></span></label>';
    return '<fieldset class="meal-sides" '+(day&&state.cooked[day]?'disabled':'')+'><legend>Fancy a drink with that?</legend>'+
      option(meal.id,'No drink','')+choices.map(key=>{
        const d=recipeById('drink-'+key);
        return option(meal.id+'~sip-'+key,d.title,d.flavour+' +'+d.time+' min · est. '+pounds(d.cost*n)+' extra · '+(d.blender?'Blender needed':'No blender'));
      }).join('')+(r.sip?'<div aria-live="polite"><strong>For '+n+(n===1?' glass':' glasses')+'</strong><ul>'+r.sip.ingredients.map(i=>'<li>'+esc(i[1])+' · '+esc(recipeItemAmount(r.sip,i,n))+'</li>').join('')+'</ul>'+esc(r.sip.allergens.join(', '))+'</div>':'')+'</fieldset>';
  }
  function pairedRecipe(id){
    const [base,key,...rest]=id.split('~side-');
    if(rest.length||!mealSides.get(base)?.some(([k])=>k===key))return;
    const main=recipeById(base),side=recipeById(key);
    if(!main||!side)return;
    const prefix=k=>'side-'+k, hot=side.requiredAppliances.includes('hob');
    const extra=side.ingredients.map(([k,name,q,...tail])=>[prefix(k),name+' (extra)',q*main.servings/side.servings,...tail]);
    const before=guideTasks(side).map((t,i,list)=>({...t,title:side.title+' · '+t.title,uses:t.uses.map(prefix),
      instructions:i!==list.length-1?t.instructions:hot?
        t.instructions.replace('Serve warm.','')+' Set aside in a heatproof bowl to cool while you make the meal.':
        t.instructions+' Cover and refrigerate until serving.'}));
    const tasks=[...before,...guideTasks(main).map((t,i,list)=>({...t,instructions:t.instructions+(i===list.length-1?' Serve with the '+side.title.toLowerCase()+' on the side.':'')}))];
    const allergens=[...new Set([...(main.safety?.recipeAllergens||main.allergens||[]),...side.allergens])];
    const cost=recipeCost(main,main.servings);
    return {...main,id,main,side,reviewStatus:'Kitchen test pending',title:main.title+' + '+side.title,time:main.time+side.time,
      cost:cost==null?null:cost+recipeCost(side,main.servings),ingredients:[...main.ingredients,...extra],
      prep:{...main.prep,...Object.fromEntries(side.ingredients.map(([k])=>[prefix(k),side.prep[k]]))},
      get firstPrep(){return [...extra.map(i=>i[0]),...(main.firstPrep||FIRST_PREP_INGREDIENTS[base]||[])];},
      beginnerTasks:tasks,steps:tasks.map(t=>t.instructions),allergens,safety:{...main.safety,recipeAllergens:allergens},
      requiredAppliances:[...new Set([...(applianceProfile.needsFor(main)[0]||[]),...side.requiredAppliances])]};
  }
  // Keep extra prep amounts distinct in Cook Along but use the original pantry keys for shopping.
  function stockRows(r){
    return r.side?[...stockRows(r.main),...r.side.ingredients.map(([k,name,q,...tail])=>[k,name,q*r.servings/r.side.servings,...tail])]:r.ingredients;
  }
  function sideChoices(r,n,day){
    const sip=r.sip;
    if(sip)r=r.main;
    const base=r.main?.id||r.id,options=mealSides.get(base);
    if(!options)return '';
    const picked=r.side;
    const row=(id,label,info)=>'<label class="side-option"><input type="radio" name="meal-side" value="'+esc(id+(sip?'~sip-'+sip.id.slice(6):''))+'" '+(id===r.id?'checked':'')+'><span><strong>'+esc(label)+'</strong><small>'+esc(info)+'</small></span></label>';
    return '<fieldset class="meal-sides" '+(day&&state.cooked[day]?'disabled':'')+'><legend>Fancy an extra?</legend>'+
      row(base,'Just the meal','')+options.map(([key,why])=>{
        const side=recipeById(key);
        return row(base+'~side-'+key,side.title,why+' +'+side.time+' min · est. '+pounds(recipeCost(side,n))+' extra'+(side.requiredAppliances.includes('hob')?' · Hob needed':''));
      }).join('')+'<div aria-live="polite">'+(picked?'<strong>Extra ingredients for '+n+'</strong><ul>'+picked.ingredients.filter(i=>i[4]!=='Kitchen').map(i=>'<li>'+esc(i[1])+' · '+esc(recipeItemAmount(picked,i,n))+'</li>').join('')+'</ul>'+(picked.allergens.length?'Check allergens including '+esc(picked.allergens.join(', '))+'. ':''):'')+
      (day?'Changes update this meal and your shopping list.':'Add the meal to your week to update your shopping list.')+'</div></fieldset>';
  }
  // Audited ingredient alternatives: retain the original form unless explicitly chosen.
  // Fruit weights are edible/drained weights, not the weight of the unopened tin.
  const PRODUCE_ALTERNATIVES={
    'everyday-breakfast-pear-ginger-porridge':['pears'],
    'breakfast-fruit-yoghurt-bowl':['strawberries'],
    'breakfast-granola-yoghurt-pots':['berries'],
    'drink-kiwi-pear':['pears'],
    'drink-peach':['peaches'],
    'drink-peach-tea':['peaches'],
    'drink-mango-pineapple':['mango','pineapple'],
    'drink-carrot-orange':['pineapple'],
    'pork-sweet-sour-pineapple':['pineapple'],
    'mushroom-risotto':['dried-thyme'],
    'shepherds-pie':['dried-rosemary'],
    'lunch-vegetable-minestrone':['dried-oregano'],
    'lemon-chickpea-orzo':['dried-oregano'],
    'crispy-garlic-chicken-crushed-potatoes':['fresh-parsley'],
    'falafel-hummus-wraps':['fresh-parsley'],
    'lamb-pea-mint-hand-pies':['fresh-mint'],
    'everyday-lunch-pea-mint-soup':['fresh-mint'],
    'family-cod-parsley-mash':['fresh-parsley']
  };
  const ALTERNATIVE_FOODS={
    strawberries:{id:'tinned-fruit-cocktail',name:'Tinned fruit cocktail in juice (drained)',unit:'g',aisle:'Cupboard',prep:'Drain in a sieve, weigh the drained fruit and cut any large pieces into bite-sized chunks.'},
    berries:{id:'tinned-fruit-cocktail',name:'Tinned fruit cocktail in juice (drained)',unit:'g',aisle:'Cupboard',prep:'Drain in a sieve. Weigh the drained fruit, not the liquid.'},
    pears:{id:'tinned-pears',name:'Tinned pears in juice (drained)',unit:'g',aisle:'Cupboard',prep:'Drain in a sieve. Weigh the drained fruit, not the liquid. Cut into the size specified in the recipe.'},
    peaches:{id:'tinned-peaches',name:'Tinned peaches in juice (drained)',unit:'g',aisle:'Cupboard',prep:'Drain in a sieve, weigh the drained fruit and slice if needed. Handle gently as the fruit is soft.'},
    mango:{id:'tinned-mango',name:'Tinned mango in juice (drained)',unit:'g',aisle:'Cupboard',prep:'Drain in a sieve, weigh the drained fruit and cut into 2 cm pieces if needed.'},
    pineapple:{id:'fresh-pineapple',name:'Fresh pineapple flesh',unit:'g',aisle:'Fresh produce',prep:'Remove the skin, eyes and tough core, then cut the flesh into small chunks. Weigh the prepared edible flesh.'},
    'dried-thyme':{id:'fresh-thyme',name:'Fresh thyme leaves',unit:'tbsp',aisle:'Fresh produce',prep:'Rinse and dry the thyme. Strip the leaves from the woody stems and measure loosely in level tablespoons.'},
    'dried-rosemary':{id:'fresh-rosemary',name:'Fresh rosemary leaves, finely chopped',unit:'tbsp',aisle:'Fresh produce',prep:'Rinse and dry. Strip the leaves from the woody stems, finely chop and measure in level tablespoons.'},
    'fresh-mint':{id:'dried-mint',name:'Dried mint',unit:'tsp',aisle:'Cupboard',prep:'Measure the dried mint with a level measuring spoon.'},
    'fresh-parsley':{id:'dried-parsley',name:'Dried parsley',unit:'tsp',aisle:'Cupboard',prep:'Measure the dried parsley with a level measuring spoon.'},
    'dried-oregano':{id:'fresh-oregano',name:'Fresh oregano leaves, chopped',unit:'tbsp',aisle:'Fresh produce',prep:'Rinse and dry. Pick the leaves, chop and measure in level tablespoons.'}
  };
  // Recipe-specific starting quantities for dried leaves, rather than converting
  // grams of fresh leaves as if they were teaspoons. Test seasoning in the kitchen.
  const DRIED_HERB_AMOUNTS={
    'crispy-garlic-chicken-crushed-potatoes':1.5,
    'falafel-hummus-wraps':1,
    'lamb-pea-mint-hand-pies':1,
    'everyday-lunch-pea-mint-soup':1,
    'family-cod-parsley-mash':1.5
  };
  const produceAmount=(base,key,quantity)=>key.startsWith('fresh-')?DRIED_HERB_AMOUNTS[base.id]*quantity/base.ingredients.find(i=>i[0]===key)[2]:quantity;
  const produceBase=id=>typeof id==='string'&&id.split('~')[0];
  const produceKeys=id=>{
    const match=typeof id==='string'&&id.match(/~produce-([a-z.-]+)$/);
    return match?match[1].split('.'):[];
  };
  function produceVariant(base,keys){
    const allowed=PRODUCE_ALTERNATIVES[base?.id];
    if(!allowed||!keys.length||new Set(keys).size!==keys.length||keys.some(key=>!allowed.includes(key)))return null;
    if(keys.some(key=>!base.ingredients.some(i=>i[0]===key&&i[3]===(key.startsWith('dried-')?'tsp':'g'))))return null;
    const chosen=allowed.filter(key=>keys.includes(key));
    const transforms=new Map(chosen.map(key=>[key,ALTERNATIVE_FOODS[key]]));
    const keyFor=key=>transforms.get(key)?.id||key;
    const mapFields=(fields,convert)=>Object.fromEntries(Object.entries(fields).map(([key,value])=>[keyFor(key),convert(key,value)]));
    // A level tablespoon of fresh leaves replaces one teaspoon of dried leaves;
    // the numeric quantity is the same because the unit is changing.
    function rewrite(text){
      if(typeof text!=='string')return text;
      for(const key of chosen){
        if(key==='strawberries'){
          text=text.replace(/Rinse the strawberries and cut away the green tops\. Cut large berries into quarters\./gi,'Drain the tinned fruit cocktail and cut any large pieces into bite-sized chunks.')
            .replace(/\bstrawberries\b/gi,'drained fruit cocktail');
        }else if(key==='berries'){
          text=text.replace(/\b(?:fresh )?berries\b/gi,'drained fruit cocktail');
        }else if(key==='pears'){
          text=text.replace(/Dice the washed and cored pears into 1 cm pieces\./gi,'Use the drained tinned pears cut into 1 cm pieces.')
            .replace(/the juice, pear and kiwi slices/gi,'the juice, drained pear and kiwi slices');
        }else if(key==='peaches'){
          text=text.replace(/add the peach/gi,'add the drained peach').replace(/Press the peach slices/gi,'Press the drained peach slices');
        }else if(key==='mango'){
          text=text.replace(/the juice, mango and/gi,'the juice, drained mango and');
        }else if(key==='pineapple'){
          text=text.replace(/Drain pineapple\./gi,'Use the prepared fresh pineapple chunks.').replace(/drained pineapple/gi,'fresh pineapple chunks');
        }else if(key==='fresh-parsley'){
          text=text.replace(/Rinse and dry the parsley\.\s*/gi,'')
            .replace(/Simmer gently for 3–5 minutes, stirring often, until it coats a spoon\. Stir in chopped parsley\./gi,'Stir in the measured dried parsley and simmer gently for 3–5 minutes, stirring often, until it coats a spoon.')
            .replace(/\b(?:(?:fresh|finely chopped|chopped) )?parsley\b/gi,'dried parsley')
            .replace(/dried dried parsley/gi,'dried parsley');
        }else if(key==='fresh-mint'){
          text=text.replace(/Simmer uncovered for 6 minutes\./gi,'Stir in the measured dried mint and simmer uncovered for 6 minutes.')
            .replace(/Stir in the mint and spread/gi,'Spread')
            .replace(/bring to the boil and gently simmer 7–10 minutes/gi,'stir in the measured dried mint, bring to the boil and gently simmer 7–10 minutes')
            .replace(/Stir in chopped mint and pepper/gi,'Stir in the pepper')
            .replace(/\b(?:(?:fresh|chopped) )?mint\b/gi,'dried mint')
            .replace(/dried dried mint/gi,'dried mint');
        }else{
          const herb=key.slice(6);
          text=text.replace(new RegExp('\\b(?:dried )?'+herb+'\\b','gi'),'fresh '+herb+' leaves');
        }
      }
      return text;
    }
    const prep={...base.prep};
    for(const [key,food] of transforms){delete prep[key];prep[food.id]=food.prep;}
    const ingredients=base.ingredients.map(i=>{const food=transforms.get(i[0]);return food?[food.id,food.name,produceAmount(base,i[0],i[2]),food.unit,food.aisle,...i.slice(5)]:i;});
    const tasks=guideTasks(base).map(task=>({...task,
      instructions:rewrite(task.instructions),title:rewrite(task.title),check:rewrite(task.check),
      ...(task.handoff?{handoff:rewrite(task.handoff)}:{}),
      uses:(task.uses||[]).map(keyFor),
      ...(task.ingredientAmounts?{ingredientAmounts:mapFields(task.ingredientAmounts,(key,value)=>transforms.has(key)?produceAmount(base,key,value):value)}:{}),
      ...(task.ingredientStates?{ingredientStates:mapFields(task.ingredientStates,(_,value)=>rewrite(value))}:{}),
      ...(task.ingredientNotes?{ingredientNotes:mapFields(task.ingredientNotes,(_,value)=>rewrite(value))}:{})
    }));
    const result={...base,id:base.id+'~produce-'+chosen.join('.'),produceBase:base.id,produceChoices:chosen,ingredients,prep,
      steps:base.steps.map(rewrite),beginnerTasks:tasks,firstPrep:base.firstPrep?.map(keyFor),
      reviewStatus:'Kitchen test pending',
      // Alternative-specific costs are not guessed from prices of the original foods.
      cost:0};
    return result;
  }
  function resolveProduceVariant(id){
    const slug=produceBase(id),keys=produceKeys(id);
    if(!keys.length||id!==slug+'~produce-'+keys.join('.'))return null;
    const base=RECIPES.find(r=>r.id===slug);
    const candidate=produceVariant(base,keys);
    return candidate?.id===id?candidate:null;
  }
  function produceVariantsFor(base){
    const keys=PRODUCE_ALTERNATIVES[base?.id]||[];
    return Array.from({length:2**keys.length-1},(_,i)=>produceVariant(base,keys.filter((_,j)=>(i+1)&(1<<j)))).filter(Boolean);
  }
  function produceChoices(recipe,portions,disabled=false){
    const base=RECIPES.find(r=>r.id===(recipe.produceBase||recipe.id));
    const keys=PRODUCE_ALTERNATIVES[base?.id]||[];
    if(!keys.length)return '';
    const selected=recipe.produceChoices||[];
    return '<details class="simple-extra produce-options"'+(selected.length?' open':'')+'><summary>Ingredient alternatives</summary><p>Keep the original ingredient unless you prefer an alternative. The amounts below are for '+portions+' '+(portions===1?'portion':'portions')+'.</p>'+
      keys.map(key=>{
        const original=base.ingredients.find(i=>i[0]===key),food=ALTERNATIVE_FOODS[key];
        if(!original)return '';
        const replacement=[food.id,food.name,produceAmount(base,key,original[2]),food.unit,food.aisle];
        const originalAmount=recipeItemAmount(base,original,portions),alternativeAmount=recipeItemAmount(base,replacement,portions);
        const tip=['berries','strawberries'].includes(key)?'Tinned mixed fruit replaces the berries in this recipe. Drain before weighing.':key.startsWith('fresh-')?'Dried leaves are more concentrated. Use the smaller amount shown; adjust seasoning to taste.':key.startsWith('dried-')?'Fresh leaves are less concentrated; one teaspoon dried is approximately one tablespoon fresh.':'Use the same edible weight. For tinned fruit in juice, drain before weighing.';
        return '<label class="field-label" style="display:block;min-width:0">'+esc(original[1])+'<select style="display:block;width:100%;min-width:0;max-width:100%" class="select-field" data-produce-choice="'+esc(key)+'"'+(disabled?' disabled':'')+'><option value="original"'+(!selected.includes(key)?' selected':'')+'>'+esc(originalAmount+' · '+original[1])+'</option><option value="alternative"'+(selected.includes(key)?' selected':'')+'>'+esc(alternativeAmount+' · '+food.name)+'</option></select></label><p class="recipe-portions-note"><strong>'+esc(selected.includes(key)?alternativeAmount+' '+food.name:originalAmount+' '+original[1])+'</strong> · '+esc(tip)+'</p>';
      }).join('')+'<p>Changing a planned meal updates its shopping list and Pantry ingredient quantities. Alternative nutrition and cost estimates may be incomplete.</p></details>';
  }
  const recipeById=id=>typeof id==='string'&&id.includes('~produce-')?resolveProduceVariant(id):typeof id==='string'&&id.includes('~sip-')?withDrink(id):typeof id==='string'&&id.includes('~side-')?pairedRecipe(id):typeof id==='string'&&id.endsWith(yorkshireSuffix)?resolveYorkshires(id):RECIPES.find(r=>r.id===id)||
    (typeof id==='string'&&id.includes('~table-')&&tableRecipe(id))||
    (typeof id==='string'&&id.includes('~')&&householdMeals?.resolve(id,RECIPES.find(r=>r.id===id.split('~')[0]),scaledInstruction))||
    chickenCuts?.resolve(id)||sundayRoasts?.resolve(id)||window.CookBreakfast?.resolve(id)||window.CookMethods?.resolve(id)||(window.COOK_LEGACY_RECIPES||[]).find(r=>r.id===id);
  // A pantry quantity is always stored in the recipe's matching unit.
  // Unknown legacy yes/no choices are kept for review rather than assumed to cover a recipe.
  const PANTRY_UNITS=['g','kg','ml','litre','tbsp','tsp','cloves','whole','heads','large','tins','pack','bunch','slices','cups','handful','pinch'];
  // Shopping and pantry identities are independent of recipe task ingredient IDs.
  // Only audited equivalents are aliased; different products and incompatible units stay separate.
  const STOCK_ALIASES=new Map(Object.entries({
    flatbreads:'flatbread','frozen-peas':'peas','ground-cumin':'cumin',
    'baby-spinach':'spinach','pork-sausages':'sausages',ginger:'fresh-ginger',
    'plain-yoghurt':'yoghurt',sesame:'sesame-seeds','spring-onion':'spring-onions',
    cinnamon:'ground-cinnamon','vegetable-stock':'veg-stock',
    'egg-noodles':'noodles','choc-chips':'chocolate-chips',bananas:'banana',
    'orange-juice':'orange','ground-black-pepper':'black-pepper',
    'sauce-garlic-clove':'garlic','sauce-garlic-cloves':'garlic','sauce-garlic':'garlic',
    chicken:'chicken-breast','baked-beans-tins':'baked-beans',
    'sauce-unsalted-butter':'butter','sauce-plain-greek-style-yoghurt':'greek-yoghurt',
    'sauce-american-mustard':'american-mustard','sauce-vegetable-stock-vegetarian':'veg-stock',
    'sauce-reduced-salt-soy-sauce':'less-salt-soy','sauce-tomato-ketchup':'ketchup','sauce-teriyaki-sauce':'teriyaki'
  }));
  // Canonical shopping/pantry labels, independent of how a recipe describes preparation.
  const STOCK_NAMES={
    "ginger-ale": "Alcohol-free ginger ale",
    "grenadine": "Alcohol-free grenadine syrup",
    "peach-tea": "Alcohol-free peach iced tea",
    "apples": "Apple",
    "apple-juice": "Apple juice",
    "aubergine": "Aubergine",
    "avocado": "Avocado",
    "baby-potatoes": "Baby potatoes",
    "back-bacon": "Back bacon rashers",
    "bacon": "Bacon rashers",
    "baked-beans": "Baked beans",
    "baking-powder": "Baking powder",
    "balsamic-vinegar": "Balsamic vinegar",
    "balti-paste": "Balti curry paste",
    "bbq-sauce": "Barbecue sauce",
    "pesto": "Basil pesto",
    "rice": "Basmati rice",
    "bay-leaves": "Bay leaves",
    "beef-mince": "Beef mince",
    "beef-steak": "Beef rump steak",
    "beef-strips": "Beef stir-fry strips",
    "beef-stock": "Beef stock",
    "beef-roasting-joint": "Beef topside roasting joint",
    "bicarb": "Bicarbonate of soda",
    "black-bean-sauce": "Black bean stir-fry sauce",
    "black-beans": "Tinned black beans",
    "beef-brisket": "Boneless beef brisket",
    "chicken-breast": "Chicken breast",
    "chicken-thighs": "Boneless chicken thighs",
    "fish-pie-mix": "Boneless fish pie mix, fully thawed",
    "pork-shoulder": "Boneless skinless pork shoulder",
    "turkey-breast": "Boneless skinless turkey breast",
    "bread-rolls": "Bread roll",
    "breadcrumbs": "Breadcrumbs",
    "broccoli": "Broccoli",
    "ale": "Brown ale",
    "brown-sugar": "Brown sugar",
    "burger-buns": "Burger bun",
    "butter": "Butter",
    "butter-beans": "Butter beans, canned",
    "buttermilk": "Buttermilk",
    "butternut-squash": "Butternut squash, prepared weight",
    "cajun-spice": "Cajun seasoning",
    "cannellini-beans": "Tinned cannellini beans",
    "coconut-milk": "Coconut milk",
    "kidney-beans": "Tinned kidney beans",
    "pineapple": "Tinned pineapple",
    "capers": "Capers, drained",
    "caramel": "Caramel sauce",
    "caraway": "Caraway seeds",
    "cardamom": "Cardamom pods",
    "carrots": "Carrot",
    "caster-sugar": "Caster sugar",
    "cauliflower": "Cauliflower",
    "celery": "Celery",
    "cheddar": "Cheddar",
    "cherry-tomatoes": "Cherry tomatoes",
    "chicken-stock": "Chicken stock",
    "chickpeas": "Tinned chickpeas",
    "decaf-coffee": "Chilled decaf black coffee",
    "chilli-flakes": "Chilli flakes",
    "chilli-powder": "Chilli powder",
    "chocolate-chips": "Chocolate chips",
    "choc-ice": "Chocolate ice cream",
    "chocolate-biscuits": "Chocolate sandwich biscuits",
    "chopped-tomatoes": "Chopped tomatoes",
    "ciabatta": "Ciabatta rolls",
    "cider-vinegar": "Cider vinegar",
    "cinnamon-stick": "Cinnamon stick",
    "cocoa": "Cocoa powder",
    "coconut-drink": "Coconut drink",
    "cod": "Cod fillet",
    "frankfurters": "Cooked frankfurters",
    "cornflour": "Cornflour",
    "courgette": "Courgette",
    "couscous": "Couscous",
    "cranberry-juice": "Cranberry juice drink",
    "cream-cheese": "Cream cheese",
    "creme-fraiche": "Crème fraîche",
    "bread": "Crusty bread",
    "cucumber": "Cucumber",
    "curry-powder": "Curry powder",
    "dark-chocolate": "Dark chocolate",
    "diced-lamb": "Diced lamb",
    "lamb-leg-steak": "Diced lamb leg steak",
    "diced-beef": "Diced stewing beef",
    "dijon-mustard": "Dijon mustard",
    "double-cream": "Double cream",
    "dried-apricots": "Dried apricots",
    "dried-basil": "Dried basil",
    "cannelloni": "Dried cannelloni tubes",
    "dried-dill": "Dried dill",
    "green-lentils": "Dried green lentils",
    "lasagne-sheets": "Dried lasagne sheets",
    "dried-oregano": "Dried oregano",
    "pasta": "Dried pasta",
    "red-lentils": "Dried red lentils",
    "dried-rosemary": "Dried rosemary",
    "dried-sage": "Dried sage",
    "dried-thyme": "Dried thyme",
    "quinoa": "Dry quinoa",
    "noodles": "Egg noodles",
    "eggs": "Eggs",
    "english-muffins": "English muffin",
    "mustard-powder": "English mustard powder",
    "fajita-spice": "Fajita seasoning",
    "fast-yeast": "Fast-action dried yeast",
    "feta": "Feta",
    "salt": "Salt",
    "firm-tofu": "Firm tofu",
    "fish-sauce": "Fish sauce",
    "flatbread": "Flatbread",
    "tortillas": "Flour tortillas",
    "berries": "Fresh berries",
    "blackberries": "Fresh blackberries",
    "blueberries": "Fresh blueberries",
    "fresh-chives": "Fresh chives",
    "fresh-coriander": "Fresh coriander",
    "curry-leaves": "Fresh curry leaves",
    "fresh-ginger": "Fresh ginger",
    "fresh-mint": "Fresh mint",
    "fresh-parsley": "Fresh parsley",
    "raspberries": "Fresh raspberries",
    "breaded-fish-fillets": "Frozen breaded fish fillets",
    "cauliflower-cheese": "Frozen cauliflower cheese",
    "oven-chips": "Frozen oven chips",
    "peas": "Frozen peas",
    "edamame": "Frozen shelled edamame",
    "yorkshire-puddings": "Frozen Yorkshire puddings",
    "garam-masala": "Garam masala",
    "garlic": "Garlic",
    "golden-syrup": "Golden syrup",
    "hard-cheese": "Grated hard cheese",
    "greek-yoghurt": "Greek yoghurt",
    "black-pepper": "Ground black pepper",
    "ground-cinnamon": "Ground cinnamon",
    "ground-coriander": "Ground coriander",
    "cumin": "Ground cumin",
    "nutmeg": "Ground nutmeg",
    "turmeric": "Ground turmeric",
    "halloumi": "Halloumi",
    "harissa-paste": "Harissa paste",
    "honey": "Honey",
    "icing-sugar": "Icing sugar",
    "italian-herbs": "Italian mixed herbs",
    "artichokes": "Jarred artichokes, drained",
    "jerk-paste": "Jerk paste",
    "kale": "Kale, tough stems removed",
    "kiwi": "Kiwi",
    "lamb-mince": "Lamb mince",
    "potatoes": "Potatoes",
    "baking-potatoes": "Baking potato",
    "large-eggs": "Large eggs",
    "portobello": "Large portobello mushrooms",
    "leeks": "Leeks, trimmed weight",
    "lemon": "Lemon",
    "lemon-juice": "Lemon juice",
    "lemongrass-paste": "Lemongrass paste",
    "lime": "Lime",
    "lime-juice": "Lime juice",
    "long-grain-rice": "Long-grain rice",
    "mango-chutney": "Mango chutney",
    "maple-syrup": "Maple syrup",
    "mascarpone": "Mascarpone",
    "mature-cheddar": "Mature cheddar",
    "mayonnaise": "Mayonnaise",
    "chipotle": "Mild chipotle paste",
    "curry-paste": "Mild curry paste",
    "tomato-salsa": "Mild tomato salsa",
    "milk": "Milk",
    "peppers": "Mixed peppers",
    "mushrooms": "Mushrooms",
    "olive-oil": "Olive oil",
    "onion": "Onion",
    "gravy-granules": "Onion gravy granules",
    "orange": "Orange juice",
    "orzo": "Orzo pasta",
    "paella-rice": "Paella rice",
    "paneer": "Paneer cheese",
    "paprika": "Paprika",
    "parmesan": "Parmesan",
    "parsnips": "Parsnips",
    "passata": "Passata",
    "pearl-barley": "Pearl barley",
    "pears": "Pear",
    "pigs-in-blankets": "Pigs in blankets (chilled)",
    "pineapple-juice": "Pineapple juice",
    "olives": "Pitted green olives",
    "bagels": "Bagel",
    "plain-flour": "Plain flour",
    "tortilla-chips": "Plain tortilla chips",
    "yoghurt": "Plain yoghurt",
    "pomegranate-juice": "Pomegranate juice",
    "pork-chops": "Pork chop",
    "pork-mince": "Pork mince",
    "sausages": "Pork sausages",
    "pork-strips": "Pork stir-fry strips",
    "pork-tenderloin": "Pork tenderloin",
    "porridge-oats": "Porridge oats",
    "gnocchi": "Potato gnocchi",
    "pumpkin-seeds": "Pumpkin seeds",
    "raisins": "Raisins",
    "rapeseed-oil": "Rapeseed oil",
    "ras-el-hanout": "Ras el hanout",
    "beetroot": "Raw beetroot",
    "raw-prawns": "Raw peeled prawns, fully thawed",
    "puff-pastry": "Ready-rolled puff pastry",
    "shortcrust-pastry": "Ready-rolled shortcrust pastry",
    "chorizo": "Ready-to-eat chorizo",
    "cooked-ham": "Ready-to-eat cooked ham",
    "pepperoni": "Ready-to-eat pepperoni slices",
    "red-cabbage": "Red cabbage",
    "red-onion": "Red onion",
    "red-pepper": "Red pepper",
    "red-wine": "Red wine",
    "red-wine-vinegar": "Red wine vinegar",
    "less-salt-soy": "Reduced-salt light soy sauce",
    "rice-noodles": "Rice noodles",
    "rice-vinegar": "Rice vinegar",
    "ricotta": "Ricotta",
    "banana": "Banana",
    "mango": "Mango",
    "peaches": "Peach",
    "tomatoes": "Tomato",
    "risotto-rice": "Risotto rice",
    "peanuts": "Roasted peanuts",
    "roasted-peppers": "Roasted red peppers in a jar, drained",
    "lettuce": "Romaine lettuce",
    "sage-onion-stuffing": "Sage and onion stuffing mix (dry)",
    "cress": "Salad cress",
    "salad-leaves": "Salad leaves",
    "salmon": "Salmon fillet",
    "self-raising-flour": "Self-raising flour",
    "sesame-oil": "Sesame oil",
    "sesame-seeds": "Sesame seeds",
    "bread-slices": "Sliced bread",
    "sandwich-pickle": "Small-chunk sandwich pickle",
    "smoked-paprika": "Smoked paprika",
    "peanut-butter": "Smooth peanut butter",
    "hot-dog-rolls": "Soft hot dog rolls",
    "sour-cream": "Sour cream",
    "soy-sauce": "Soy sauce",
    "spaghetti": "Spaghetti",
    "sparkling-water": "Sparkling water",
    "spinach": "Spinach",
    "spring-onions": "Spring onion",
    "steel-cut-oats": "Steel-cut oats",
    "stirfry-veg": "Stir-fry vegetables",
    "stout": "Stout beer",
    "wok-noodles": "Straight-to-wok wheat noodles",
    "strawberries": "Strawberries",
    "strawberry-ice": "Strawberry ice cream",
    "jam": "Strawberry jam",
    "bread-flour": "Strong white bread flour",
    "sunflower-oil": "Sunflower oil",
    "sweet-chilli": "Sweet chilli sauce",
    "sweet-paprika": "Sweet paprika",
    "sweet-potatoes": "Sweet potatoes",
    "sweetcorn": "Tinned sweetcorn",
    "frozen-sweetcorn": "Frozen sweetcorn",
    "fresh-sweetcorn": "Fresh sweetcorn",
    "tahini": "Tahini",
    "tamarind-paste": "Tamarind paste",
    "tikka-paste": "Tikka masala paste",
    "tinned-chilli": "Tinned beef chilli con carne",
    "corned-beef": "Tinned corned beef",
    "lentils": "Tinned lentils",
    "tuna": "Tinned tuna",
    "tomato-soup": "Tinned vegetarian tomato soup",
    "ketchup": "Tomato ketchup",
    "tomato-puree": "Tomato purée",
    "turkey-mince": "Turkey thigh mince",
    "cashews": "Unsalted cashews",
    "vanilla": "Vanilla extract",
    "vanilla-ice": "Vanilla ice cream",
    "vegetable-oil": "Vegetable oil",
    "veg-stock": "Vegetable stock",
    "instant-ramen": "Vegetable-flavour instant ramen",
    "stilton": "Vegetarian blue cheese",
    "cottage-cheese": "Vegetarian cottage cheese",
    "vegetarian-cheese": "Vegetarian hard cheese",
    "vegetarian-mature-cheddar": "Vegetarian mature cheddar",
    "mozzarella": "Vegetarian mozzarella",
    "vegetarian-sausages": "Vegetarian sausages",
    "teriyaki": "Vegetarian teriyaki marinade",
    "water": "Water",
    "melon-juice": "Watermelon juice",
    "cabbage": "White cabbage",
    "white-fish": "White fish fillets",
    "white-miso": "White miso paste",
    "whole-roast-chicken": "Whole chicken (about 1.5kg each)",
    "mustard": "Wholegrain mustard",
    "wholemeal-flour": "Wholemeal flour",
    "pitta-breads": "Pitta bread",
    "worcestershire-sauce": "Worcestershire sauce",
    "american-mustard": "Yellow mustard"
  };
  const stockNameKey=name=>String(name||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ').replace(/\s*\(optional\)$/,'');
  const stockId=(id,name='',unit='')=>{
    const label=stockNameKey(name);
    // A few older recipes reused generic IDs for a more specific product.
    if(id==='sweetcorn'&&/frozen/.test(label))return 'frozen-sweetcorn';
    if(id==='sweetcorn'&&/fresh|corn on the cob/.test(label))return 'fresh-sweetcorn';
    if(id==='potatoes'&&unit==='large')return 'baking-potatoes';
    if(id==='onion'&&/^red onions?$/.test(label))return 'red-onion';
    if(id==='rice'&&/^long[- ]grain rice$/.test(label))return 'long-grain-rice';
    if(id==='eggs'&&label==='large eggs')return 'large-eggs';
    if((id==='cheddar'||id==='mature-cheddar')&&/mature cheddar/.test(label)&&/vegetarian/.test(label))return 'vegetarian-mature-cheddar';
    if(id==='cheddar'&&label==='mature cheddar')return 'mature-cheddar';
    return STOCK_ALIASES.get(id)||id;
  };
  const stockNamesMatch=(a,b)=>stockNameKey(a)===stockNameKey(b)||[/^garlic(?: cloves?)?$/i,/^flatbreads?$/i,/^spring onions?$/i,/^red onions?$/i,/^bananas?$/i].some(re=>re.test(String(a).trim())&&re.test(String(b).trim()));
  const stockUnit=(id,unit)=>id==='garlic'&&['whole','clove','cloves'].includes(unit)?'cloves':(['chopped-tomatoes','chickpeas','baked-beans'].includes(id)&&['whole','tin','tins'].includes(unit))?'tins':id==='baking-potatoes'&&unit==='large'?'whole':unit;
  const pantryKey=(id,unit)=>{id=stockId(id);return id+'::'+stockUnit(id,unit)};
  const stockName=(id,name)=>STOCK_NAMES[stockId(id)]||name;
  const stockRow=(recipe,ingredient,portions)=>{
    const [rawId,name,,,aisle]=ingredient;
    const id=stockId(rawId,name,ingredient[3]),measure=recipeStockMeasure(recipe,ingredient,portions);
    return {id,key:pantryKey(id,measure.unit),name:stockName(id,name),qty:measure.qty,unit:measure.unit,aisle};
  };
  function savedPantryMeasure(key,qty,name=''){
    const [rawId,unit]=key.split('::');
    const label=stockNameKey(name);
    let id=stockId(rawId==='custom-garlic-clove'||rawId==='custom-garlic-cloves'?'garlic':
      /^custom-flatbreads?$/.test(rawId)&&/^flatbreads?$/.test(label)?'flatbreads':rawId,name,unit);
    // Recover manually-added aliases only when there is one exact product and a compatible unit.
    if(id?.startsWith('custom-')&&label){
      const matches=pantryProductMatches(name);
      if(matches.length===1){
        const product=matches[0],measure=canonicalStockMeasure(product.id,unit,qty);
        const target=onionWeights.has(product.id)&&isWeight(unit)?'whole':measure.unit;
        if(product.items.some(item=>item.unit===target))id=product.id;
      }
    }
    const gramsPerOnion=onionWeights.get(id);
    if(gramsPerOnion&&isWeight(unit))return {key:pantryKey(id,'whole'),unit:'whole',qty:inGrams(qty,unit)/gramsPerOnion};
    const mappedUnit=stockUnit(id,unit);
    const measure=id?.startsWith('custom-')?{unit:mappedUnit,qty}:canonicalStockMeasure(id,mappedUnit,qty);
    return {key:pantryKey(id,measure.unit),unit:measure.unit,qty:measure.qty};
  }
  function normalUnit(unit,qty){
    const n=Number(qty)||0;
    if(unit==='tin')return {unit:'tins',qty:n};
    if(unit==='litre'||unit==='litres')return {unit:'ml',qty:n*1000};
    if(unit==='kg')return {unit:'g',qty:n*1000};
    if(unit==='tsp')return {unit:'tbsp',qty:n/3};
    return {unit,qty:n};
  }
  // Exact metric volume and explicitly sized standard recipe packs.
  function canonicalStockMeasure(id,unit,qty){
    const measure=normalUnit(stockUnit(id,unit),qty);
    if(['less-salt-soy','teriyaki','sweet-chilli'].includes(id)&&measure.unit==='tbsp')return {unit:'ml',qty:measure.qty*15};
    if(id==='chopped-tomatoes'&&measure.unit==='tins')return {unit:'g',qty:measure.qty*400};
    if(id==='coconut-milk'&&measure.unit==='tins')return {unit:'ml',qty:measure.qty*400};
    if(id==='steel-cut-oats'&&measure.unit==='cups')return {unit:'g',qty:measure.qty*160};
    return preferredIngredientMeasure(id,measure.unit,measure.qty);
  }
  function recipeStockMeasure(recipe,ingredient,portions){
    const {unit,qty}=recipeItemMeasure(recipe,ingredient,portions);
    const id=stockId(ingredient[0],ingredient[1],ingredient[3]);
    if(id==='fresh-mint'&&unit==='bunch')return {unit:'bunch',qty:qty*6/30};
    return canonicalStockMeasure(id,unit,qty);
  }
  // Ingredient rows may set a sixth value of true for an optional ingredient.
  function ingredientCatalogue(){
    const map=new Map();
    for(const r of [...RECIPES,...(sundayRoasts?.allTrimmings||[]),...(window.COOK_LEGACY_RECIPES||[])])for(const ingredient of stockRows(r)){
      const [id,name,,,aisle,optional]=ingredient;
      if(aisle==='Kitchen')continue;
      const row=stockRow(r,ingredient,r.servings);
      if(!map.has(row.key))map.set(row.key,{key:row.key,id:row.id,name:optional?row.name.replace(/ \(optional\)$/, ''):row.name,unit:row.unit,aisle});
    }
    for(const food of Object.values(ALTERNATIVE_FOODS)){
      const key=pantryKey(food.id,food.unit);
      if(!map.has(key))map.set(key,{key,id:food.id,name:food.name,unit:food.unit,aisle:food.aisle});
    }
    for(const [id,name] of [['tinned-apricots','Tinned apricots in juice (drained)'],['tinned-mandarins','Tinned mandarin segments in juice (drained)'],['tinned-fruit-cocktail','Tinned fruit cocktail in juice (drained)']]){
      const key=pantryKey(id,'g');if(!map.has(key))map.set(key,{key,id,name,unit:'g',aisle:'Cupboard'});
    }
    return [...map.values()].sort((a,b)=>a.name.localeCompare(b.name));
  }
  const CATALOGUE=ingredientCatalogue();
  // One search result per stock identity, with recipe spellings retained only as search aliases.
  function pantrySearchCatalogue(catalogue,recipeRows){
    const groups=new Map();
    for(const item of catalogue){
      let group=groups.get(item.id);
      if(!group){group={id:item.id,name:STOCK_NAMES[item.id]||item.name,items:[],aliases:new Set()};groups.set(item.id,group)}
      group.items.push(item);group.aliases.add(stockNameKey(item.name));
    }
    for(const [rawId,name,,unit] of recipeRows){
      const group=groups.get(stockId(rawId,name,unit));
      if(group)group.aliases.add(stockNameKey(name));
    }
    return [...groups.values()].sort((a,b)=>a.name.localeCompare(b.name));
  }
  const pantryRecipeRows=[...RECIPES,...(sundayRoasts?.allTrimmings||[]),...(window.COOK_LEGACY_RECIPES||[])].flatMap(stockRows);
  let PANTRY_PRODUCTS=pantrySearchCatalogue(CATALOGUE,pantryRecipeRows);
  function pantryProductMatches(name){
    const key=stockNameKey(name);
    if(!key)return [];
    const canonical=PANTRY_PRODUCTS.filter(p=>stockNamesMatch(p.name,name));
    return canonical.length?canonical:PANTRY_PRODUCTS.filter(p=>p.aliases.has(key));
  }
  function pantryProductSuggestions(query){
    const key=stockNameKey(query);
    if(key.length<2)return [];
    const score=p=>{
      const canonical=stockNameKey(p.name),names=[canonical,...p.aliases];
      if(stockNamesMatch(p.name,query))return 0;
      if(names.includes(key))return 1;
      if(canonical.startsWith(key))return 2;
      if(names.some(n=>n.startsWith(key)))return 3;
      if(names.some(n=>n.split(/\s+/).some(word=>word.startsWith(key))))return 4;
      if(key.length>=3&&names.some(n=>n.includes(key)))return 5;
      return 6;
    };
    return PANTRY_PRODUCTS.map(p=>({p,score:score(p)})).filter(x=>x.score<6).sort((a,b)=>a.score-b.score||a.p.name.localeCompare(b.p.name)).slice(0,8).map(x=>x.p);
  }
  const sauceCatalogue=new Map(Object.keys(OPTIONAL_SAUCES).flatMap(id=>sauceItemsForPlan({id,servings:4})).map(item=>[item.key,item]));
  const catalogByKey=key=>CATALOGUE.find(c=>c.key===key)||sauceCatalogue.get(key);
  PANTRY_PRODUCTS=pantrySearchCatalogue([...CATALOGUE,...[...sauceCatalogue.values()].filter(item=>!CATALOGUE.some(p=>p.key===item.key))],pantryRecipeRows);
  const defaultState=()=>({version:1,budget:85,servings:4,plan:{},favorites:[],pantry:[],inventory:{},checked:{},purchased:[],manual:[],members:['You'],name:'Our kitchen',retailer:'tesco',feedback:{},votes:{},cooked:{},cookAlong:{},standaloneCooked:{},votePerson:'You',appliances:null,useApplianceFilter:true});
  function cleanInventory(raw){
    const result=Object.create(null);
    if(!raw||typeof raw!=='object'||Array.isArray(raw))return result;
    for(const [key,entry] of Object.entries(raw)){
      if(!/^[a-z0-9-]{1,75}::[a-z]{1,12}$/.test(key)||!entry||typeof entry!=='object')continue;
      const qty=Number(entry.qty),unit=String(entry.unit||'');
      if(!Number.isFinite(qty)||qty<=0||qty>100000||(!PANTRY_UNITS.includes(unit)&&unit!=='clove')||!key.endsWith('::'+unit))continue;
      const measure=savedPantryMeasure(key,qty,entry.name);
      const item=catalogByKey(measure.key);
      const total=(result[measure.key]?.qty||0)+measure.qty;
      result[measure.key]={id:String(item?.id||measure.key.split('::')[0]).slice(0,75),name:String(STOCK_NAMES[measure.key.split('::')[0]]||item?.name||entry.name||'Food').slice(0,70),qty:Math.round(total*100)/100,unit:measure.unit,aisle:String(item?.aisle||entry.aisle||'Other').slice(0,35)};
    }
    return result;
  }
  // Purchased groceries are tracked separately from pantry stock until the household puts them away.
  // Quantities are captured at tick time so changing portions doesn't change what was purchased.
  function cleanMealPurchaseAmounts(value,limit){
    const amounts={};
    if(!value||typeof value!=='object'||Array.isArray(value))return amounts;
    for(const [meal,raw] of Object.entries(value)){
      if(!/^\d{4}-\d{2}-\d{2}(?:-(?:breakfast|lunch))?\|[a-z0-9~-]{1,100}$/.test(meal))continue;
      const amount=Number(raw);
      if(!Number.isFinite(amount)||amount<=0)continue;
      const qty=Math.round(Math.min(amount,limit)*100)/100;
      if(qty>0){amounts[meal]=qty;limit-=qty}
      if(limit<.005)break;
    }
    return amounts;
  }
  function cleanPurchases(value){
    if(!Array.isArray(value))return [];
    const seen=new Set(),result=new Map();
    for(const x of value){
      if(!x||typeof x!=='object')continue;
      const key=String(x.key||''),qty=Number(x.qty);
      if(seen.has(key)||!Number.isFinite(qty)||qty<=0||qty>100000)continue;
      const measure=savedPantryMeasure(key,qty,x.name),item=catalogByKey(measure.key);
      if(!item)continue;
      const previous=result.get(measure.key);
      const total=(previous?.qty||0)+measure.qty;
      const factor=measure.qty/qty;
      const converted=Object.fromEntries(Object.entries(cleanMealPurchaseAmounts(x.mealAmounts,qty)).map(([meal,n])=>[meal,n*factor]));
      const mealAmounts={...(previous?.mealAmounts||{})};
      for(const [meal,n] of Object.entries(converted))mealAmounts[meal]=(mealAmounts[meal]||0)+n;
      result.set(measure.key,{...item,qty:Math.round(total*100)/100,...(mealAmounts&&Object.keys(mealAmounts).length?{mealAmounts}:{})});seen.add(key);
    }
    return [...result.values()];
  }
  function cleanVotes(v){
    const res={};if(!v||typeof v!=='object'||Array.isArray(v))return res;
    for(const [id,people] of Object.entries(v).slice(0,80)){
      if(!recipeById(id)||!people||typeof people!=='object'||Array.isArray(people))continue;
      res[id]={};for(const [person,liked] of Object.entries(people).slice(0,15))if(typeof person==='string'&&person.length<=40&&liked===true)res[id][person]=true;
    }return res;
  }
  // Only restart in-progress guides whose task order has changed.
  const guideRevision=r=>r.fromScratch?31:r.id.split('~')[0]==='chicken-satay-cucumber-rice'?30:29;
  function cleanCookAlong(raw){
    const out={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
    for(const [key,val] of Object.entries(raw).slice(0,80)){
      const [day,id,extra]=key.split('|');
      if(extra!==undefined||!(day==='recipe'||validPlanKey(day))||!id||!val||typeof val!=='object')continue;
      const r=recipeById(id);if(!r)continue;
      out[key]={instructionsVersion:guideRevision(r),updatedInstructions:val.instructionsVersion!==guideRevision(r),step:val.instructionsVersion===guideRevision(r)?Math.min(guideTaskCount(r)+2,Math.max(0,Math.floor(Number(val.step)||0))):0,portions:r.fixedBatch?r.servings:Math.min(12,Math.max(1,Math.floor(Number(val.portions)||r.servings))),checked:Array.isArray(val.checked)?val.checked.filter(i=>Number.isInteger(i)&&i>=0&&i<r.ingredients.length).slice(0,100):[],prepVisitedV22:!!val.prepVisitedV22,sauceEnabled:!!val.sauceEnabled,sauceTimelineVersion:Number(val.sauceTimelineVersion)===1?1:0,sessionId:/^[0-9]{13}-[a-z0-9]{4,10}$/.test(String(val.sessionId||''))?val.sessionId:null};
    }return out;
  }
  function cleanCooked(v,plan){
    const res={};if(!v||typeof v!=='object'||Array.isArray(v))return res;
    for(const day of Object.keys(plan||{}).filter(validPlanKey)){
      const row=v[day],planned=plan?.[day];
      if(!row||!planned||row.id!==planned.id||Number(row.servings)!==Number(planned.servings))continue;
      const entry={id:row.id,servings:Number(row.servings),when:String(row.when||'').slice(0,35)};
      // Old cooked markers have no itemised stock record; never re-deduct them on upgrade.
      if(Array.isArray(row.used)){
        const recipe=recipeById(row.id);
        const recipeRows=stockRows(recipe);
        const allowed=new Set([...recipeRows.map(i=>stockRow(recipe,i,recipe.servings).key),...(planned.sauceEnabled?sauceItemsForPlan(planned).map(x=>x.key):[])]);
        const oldKeys=new Map();
        for(const i of recipeRows){
          const measure=recipeStockMeasure(recipe,i,recipe.servings);
          const oldKey=pantryKey(i[0],measure.unit),newKey=stockRow(recipe,i,recipe.servings).key;
          if(!oldKeys.has(oldKey))oldKeys.set(oldKey,newKey);
          else if(oldKeys.get(oldKey)!==newKey)oldKeys.set(oldKey,null);
        }
        const cookedMeasure=(key,qty)=>{
          const measure=savedPantryMeasure(key,qty),mapped=oldKeys.get(measure.key);
          return mapped&&!allowed.has(measure.key)?{...measure,key:mapped}:measure;
        };
        const used=[],seenRaw=new Set();
        for(const part of row.used.slice(0,80)){
          if(typeof part?.key!=='string'||seenRaw.has(part.key))continue;
          seenRaw.add(part.key);
          const qty=Number(part.qty),deducted=Number(part.deducted);
          if(!Number.isFinite(qty)||qty<0||qty>100000||!Number.isFinite(deducted)||deducted<0||deducted>100000)continue;
          const measure=cookedMeasure(part.key,qty);
          if(!allowed.has(measure.key))continue;
          const prior=used.find(x=>x.key===measure.key),ded=savedPantryMeasure(part.key,deducted).qty;
          if(prior){prior.qty=Math.round((prior.qty+measure.qty)*100)/100;prior.deducted=Math.round((prior.deducted+ded)*100)/100;}
          else used.push({key:measure.key,qty:Math.round(measure.qty*100)/100,deducted:Math.round(ded*100)/100});
        }
        if(used.length===allowed.size){
          entry.used=used;
          entry.extras=[];
          if(Array.isArray(row.extras))for(const part of row.extras.slice(0,80)){
            if(typeof part?.sourceKey!=='string'||typeof part.key!=='string'|| !/^[a-z0-9-]{1,75}::[a-z]{1,12}$/.test(part.key))continue;
            const qty=Number(part.qty),deducted=Number(part.deducted),unit=part.key.split('::')[1];
            const sourceKey=cookedMeasure(part.sourceKey,0).key;
            if(!allowed.has(sourceKey)||!PANTRY_UNITS.includes(unit)||!Number.isFinite(qty)||qty<0||qty>100000||!Number.isFinite(deducted)||deducted<0||deducted>100000)continue;
            const measure=savedPantryMeasure(part.key,qty,part.name);
            entry.extras.push({sourceKey,key:measure.key,name:String(part.name||'Substitute').slice(0,70),unit:measure.unit,aisle:String(part.aisle||'Other').slice(0,35),qty:Math.round(measure.qty*100)/100,deducted:Math.round(savedPantryMeasure(part.key,deducted,part.name).qty*100)/100});
          }
        }
      }
      res[day]=entry;
    }
    return res;
  }
  function cleanStandaloneCooked(raw){
    const out={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
    for(const [session,entry] of Object.entries(raw).slice(-120)){
      if(!/^[0-9]{13}-[a-z0-9]{4,10}$/.test(session)||!recipeById(entry?.id))continue;
      const dayPlan={Monday:{id:entry.id,servings:Number(entry.servings)}};
      const record=cleanCooked({Monday:entry},dayPlan).Monday;
      if(record?.used)out[session]=record;
    }
    return out;
  }
  const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(!s||s.version!==1)return defaultState();return {...defaultState(),...s,appliances:cleanAppliances(s.appliances),useApplianceFilter:s.useApplianceFilter!==false,plan:s.plan&&typeof s.plan==='object'?s.plan:{},favorites:Array.isArray(s.favorites)?s.favorites:[],pantry:Array.isArray(s.pantry)?[...new Set(s.pantry.map(id=>stockId(id)))]:[],inventory:cleanInventory(s.inventory),purchased:cleanPurchases(s.purchased),manual:Array.isArray(s.manual)?s.manual:[],members:Array.isArray(s.members)?s.members:[],checked:s.checked&&typeof s.checked==='object'?s.checked:{},feedback:s.feedback&&typeof s.feedback==='object'?s.feedback:{},votes:cleanVotes(s.votes),cooked:cleanCooked(s.cooked,s.plan),cookAlong:cleanCookAlong(s.cookAlong),standaloneCooked:cleanStandaloneCooked(s.standaloneCooked),votePerson:String(s.votePerson||'You').slice(0,40)}}catch{return defaultState()}};
  let state=load(),page='home',search='',pendingDay=null,visibleRecipeId=null,toastTimer=null;
  const selectedRecipeTabs=new Set();
  const ingredientExclusionChoices=window.CookRecipeSearch?.exclusionOptions?.([...RECIPES,{ingredients:Object.values(ALTERNATIVE_FOODS).map(food=>[food.id,food.name])}])||[];
  const exclusionChoiceLabels=new Map(ingredientExclusionChoices);
  const EXCLUSION_KEY='itsCookingSimple.excludedRecipeIngredients';
  const excludedRecipeIngredients=new Set();
  try {
    const savedExclusions=JSON.parse(localStorage.getItem(EXCLUSION_KEY)||'[]');
    if(Array.isArray(savedExclusions))for(const savedId of savedExclusions){const id=window.CookRecipeSearch?.canonicalExclusion(savedId)||savedId;if(exclusionChoiceLabels.has(id))excludedRecipeIngredients.add(id);}
  } catch {}
  function recipeAllowedByExclusions(recipe){
    return !excludedRecipeIngredients.size||window.CookRecipeSearch.allowsRecipe(recipe,excludedRecipeIngredients);
  }
  function setIngredientExclusion(id,operation='add'){
    id=window.CookRecipeSearch?.canonicalExclusion(id)||id;
    if(operation==='clear')excludedRecipeIngredients.clear();
    else if(exclusionChoiceLabels.has(id)){
      if(operation==='remove')excludedRecipeIngredients.delete(id);
      else excludedRecipeIngredients.add(id);
    }
    try{localStorage.setItem(EXCLUSION_KEY,JSON.stringify([...excludedRecipeIngredients]));}catch{}
  }
  function exclusionSummary(){return excludedRecipeIngredients.size?' · '+excludedRecipeIngredients.size+' excluded':'';}
  function ingredientExclusionBody(picker=false){
    const id=picker?'picker-exclude-ingredient':'recipe-exclude-ingredient';
    const options=ingredientExclusionChoices.filter(([value])=>!excludedRecipeIngredients.has(value));
    const optionList=values=>values.map(([value,label])=>`<option value="${esc(value)}">${esc(label)}</option>`).join('');
    const chips=[...excludedRecipeIngredients].map(value=>`<button type="button" class="recipe-selected-category" data-action="remove-ingredient-exclusion" data-value="${esc(value)}" aria-label="Remove exclusion: ${esc(exclusionChoiceLabels.get(value))}">${esc(exclusionChoiceLabels.get(value))} <span aria-hidden="true">×</span></button>`).join('');
    return `<label for="${id}">Choose ingredients to leave out</label><select id="${id}" class="select-field ingredient-exclude-select" aria-describedby="${id}-note"><option value="">Select an ingredient…</option><optgroup label="Ingredient groups">${optionList(options.filter(([v])=>v.startsWith('group:')))}</optgroup><optgroup label="Individual ingredients">${optionList(options.filter(([v])=>v.startsWith('ingredient:')))}</optgroup></select><div class="ingredient-exclusion-chips" aria-label="Excluded ingredients" aria-live="polite">${chips}${chips?`<button type="button" class="recipe-selected-category clear-categories" data-action="clear-ingredient-exclusions">Clear excluded ingredients</button>`:''}</div><p id="${id}-note">Hides recipes with listed ingredients (including common cheese-containing pesto). Not an allergy check; check labels and optional extras.</p>`;
  }
  function renderIngredientExclusions(picker=false){
    return `<details class="ingredient-exclusions" data-picker="${picker?'yes':'no'}"><summary>Exclude ingredients<span class="ingredient-exclusion-count">${exclusionSummary()}</span></summary><div class="ingredient-exclusion-body">${ingredientExclusionBody(picker)}</div></details>`;
  }
  function refreshIngredientExclusionControls(){
    for(const panel of document.querySelectorAll('.ingredient-exclusions')){
      panel.querySelector('.ingredient-exclusion-count').textContent=exclusionSummary();
      panel.querySelector('.ingredient-exclusion-body').innerHTML=ingredientExclusionBody(panel.dataset.picker==='yes');
    }
    for(const count of document.querySelectorAll('.recipe-exclusions-summary'))count.textContent=exclusionSummary();
  }
  function refreshExclusionResults(){
    refreshIngredientExclusionControls();
    if(document.getElementById('recipe-results')){updateRecipeFilters();closeSearchSuggestions();}
    if(document.getElementById('picker-results'))updatePickerResults();
  }

  let nutritionSort='';
  let recipePreviewKey=null, recipePreviewPortions=null;
  let recipePage=null,guideClosing=false,guideOpener=null,guideAfterClose=null,finishedCookHomePending=false;
  let guideId=null,guideDay=null,guideServings=4,guideShowIngredients=false;
  let cookReviewDay=null,cookReviewSource='planner',cookReviewItems=[],cookReviewRecipeId=null,cookReviewSession=null,cookReviewPrior=null,cookReviewPlanDate=null,cookReviewPortions=4;
  const selectedPickerTabs=new Set();
  let pickerDay=null,pickerQuery='',pickerServings=4,pickerPreviousFocus=null,pickerClosing=null;
  let pickerNutritionSort='';
  let pantryShowAll=false,pantryShowCovered=false,pantryShowLegacy=false,pantrySearch='',pantryReturnFocus=null,boughtShowAll=false,tonightFilter='all';
  let openShoppingLists=null;
  let plannerDay=null,shoppingDay=null,shoppingView='buy';
  let removedMeal=null;
  const sectionScroll=new Map();
  let renderedSection=null;
  const shortPlanDate=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short'});
  const planDayName=day=>currentDay(new Date(planDate(day)+'T12:00:00'));
  const calendarDayLabel=day=>planDayName(day)+' '+shortPlanDate.format(new Date(planDate(day)+'T12:00:00'));
  const planDayLabel=day=>calendarDayLabel(day)+' · '+slotType(day);
  const save=(next=state)=>{try{localStorage.setItem(KEY,JSON.stringify(next));return true}catch{queueMicrotask(()=>toast('Changes could not be saved. Check your browser storage before leaving.'));return false}};
  // Commit settings and related records only after the storage write succeeds.
  function commitKitchenFields(changes){
    if(!save({...state,...changes}))return false;
    Object.assign(state,changes);
    return true;
  }
  function reconcilePlanDates(data,now=new Date()){
    const today=localDateKey(now);
    let changed=false;
    for(const day of Object.keys(data.plan).filter(validPlanKey)){
      const meal=data.plan[day];
      if(!meal||typeof meal!=='object')continue;
      if((isoDay(day)||extraMealSlot(day))&&meal.date!==planDate(day)){meal.date=planDate(day);changed=true}
      if(typeof meal.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(meal.date)){
        // Day-only plans are dated to the slot the user can currently see.
        const cookedOn=new Date(data.cooked[day]?.when||'');
        meal.date=planDate(day,Number.isFinite(cookedOn.getTime())?cookedOn:now);changed=true;
      }
      if(meal.date>=today)continue;
      delete data.plan[day];
      delete data.cooked[day];
      if(data!==state||day!==guideDay||meal.id!==guideId)delete data.cookAlong[`${day}|${meal.id}`];
      changed=true;
    }
    return changed;
  }
  let lastPlanDate=localDateKey();
  if(reconcilePlanDates(state))save();
  function refreshPlanDate(){
    const now=new Date(),today=localDateKey(now);
    if(today===lastPlanDate)return false;
    if(plannerDay&&planDate(plannerDay,new Date(lastPlanDate+'T12:00:00'))<today)plannerDay=null;
    lastPlanDate=today;
    if(reconcilePlanDates(state,now))save();
    return true;
  }
  const plannedEntries=()=>orderedSlots().map(d=>({day:d,...(state.plan[d]||{})})).filter(p=>recipeById(p.id));
  // Optional sauce extras are calculated from each planned meal and its portions.
  function sauceItemsForPlan(p){
    const sauce=sauceFor(recipeById(p?.id));
    if(!sauce)return [];
    return sauce.ingredients.map(([label,qty,unit])=>{
      const name=label.replace(/\s*\(extra\)\s*$/i,'').trim();
      const measure=normalUnit(unit,qty*(Number(p.servings)||4)/4);
      const fallback='sauce-'+name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,58);
      const aliased=stockId(fallback,name);
      const products=pantryProductMatches(name);
      const product=PANTRY_PRODUCTS.find(x=>x.id===aliased)||(products.length===1?products[0]:null);
      const id=product?.id||aliased;
      const normalized=canonicalStockMeasure(id,measure.unit,measure.qty),canonicalUnit=normalized.unit;
      const match=product?.items.find(x=>x.unit===canonicalUnit)||product?.items[0];
      const aisle=match?.aisle||(/yog(h)?urt|custard|butter|cheese/i.test(name)?'Dairy':/onion|garlic|lemon|lime|tomato/i.test(name)?'Fresh produce':'Cupboard');
      return {id,key:pantryKey(id,canonicalUnit),name:stockName(id,product?.name||name),qty:normalized.qty,unit:canonicalUnit,aisle};
    });
  }
  const mealsToShop=()=>plannedEntries().filter(meal=>!state.cooked?.[meal.day]);
  function shopIngredients(meals=mealsToShop()){
    const items=new Map();
    const add=item=>{const existing=items.get(item.key);if(existing)existing.qty+=item.qty;else{const product=PANTRY_PRODUCTS.find(p=>p.id===item.id);items.set(item.key,{...item,name:product?.name||item.name,aisle:product?.items[0]?.aisle||item.aisle})}};
    meals.forEach(p=>{
      const r=recipeById(p.id);
      stockRows(r).forEach(ingredient=>{
        const [id,name,,,aisle,optional]=ingredient;
        if(optional||aisle==='Kitchen')return;
        add(stockRow(r,ingredient,p.servings));
      });
      if(p.sauceEnabled&&sauceFor(r))sauceItemsForPlan(p).forEach(add);
    });
    return [...items.values()].sort((a,b)=>a.aisle.localeCompare(b.aisle)||a.name.localeCompare(b.name));
  }
  const stockAmount=key=>Number(state.inventory?.[key]?.qty)||0;
  function needsForPlan(){return shopIngredients().map(i=>{
    const have=stockAmount(i.key);return {...i,have,missing:Math.max(0,Math.round((i.qty-have)*100)/100),covered:Math.min(have,i.qty)};
  });}
  const stocked=()=>needsForPlan().filter(i=>i.missing<.001);
  const partialStock=()=>needsForPlan().filter(i=>i.have>0&&i.missing>.001);
  const required=()=>needsForPlan().filter(i=>i.missing>.001).map(i=>({...i,qty:i.missing}));
  const purchasedQty=key=>Number(state.purchased.find(p=>p.key===key)?.qty)||0;
  function buyQuantity(item,remaining){
    const qty=Math.max(0,Math.round(remaining*100)/100);
    if(['tins','bunch','heads','slices'].includes(item.unit))return Math.ceil(qty);
    if((item.id==='chopped-tomatoes'&&item.unit==='g')||(item.id==='coconut-milk'&&item.unit==='ml'))return Math.ceil(qty/400)*400;
    if(item.unit==='whole'&&(onionWeights.has(item.id)||['carrots','banana','apples','avocado','celery','cod','courgette','cucumber','peppers','tomatoes','sausages'].includes(item.id)))return Math.ceil(qty);
    return qty;
  }
  function toBuyIngredients(){
    const remaining=new Map();
    for(const {items} of shoppingByMeal())for(const item of items){
      remaining.set(item.key,Math.round(((remaining.get(item.key)||0)+item.qty)*100)/100);
    }
    return needsForPlan().map(i=>{
      const missing=remaining.get(i.key)||0;
      return {...i,need:missing,qty:buyQuantity(i,missing)};
    }).filter(i=>i.qty>.001);
  }
  const shoppingMealKey=meal=>`${meal.date||planDate(meal.day)}${extraMealSlot(meal.day)?'-'+slotType(meal.day).toLowerCase():''}|${meal.id}`;
  function shoppingByMeal(){
    const dayOrder=orderedSlots();
    const meals=mealsToShop().sort((a,b)=>dayOrder.indexOf(a.day)-dayOrder.indexOf(b.day));
    const purchases=new Map(state.purchased.map(item=>[item.key,item]));
    const reserved=new Map();
    const round=amount=>Math.max(0,Math.round(amount*100)/100);
    const lists=meals.map(meal=>({meal,items:shopIngredients([meal]).map(item=>{
      const purchase=purchases.get(item.key);
      const boughtForMeal=round(Math.min(round(item.qty),purchase?.mealAmounts?.[shoppingMealKey(meal)]||0,
        Math.max(0,(purchase?.qty||0)-(reserved.get(item.key)||0))));
      reserved.set(item.key,round((reserved.get(item.key)||0)+boughtForMeal));
      return {...item,boughtForMeal};
    })}));
    // Apply purchases ticked for a specific meal before sharing the remaining stock in planner order.
    const available=new Map();
    return lists.map(({meal,items})=>({meal,items:items.map(item=>{
      const {key,boughtForMeal}=item,qty=round(item.qty);
      if(!available.has(key))available.set(key,{pantry:stockAmount(key),bought:Math.max(0,(purchases.get(key)?.qty||0)-reserved.get(key))});
      const stock=available.get(key);
      const fromPantry=round(Math.min(stock.pantry,qty-boughtForMeal));
      const fromBought=round(Math.min(stock.bought,qty-boughtForMeal-fromPantry));
      stock.pantry=round(stock.pantry-fromPantry);
      stock.bought=round(stock.bought-fromBought);
      const missing=round(qty-boughtForMeal-fromPantry-fromBought);
      return {...item,qty:missing,need:qty,buyQty:buyQuantity(item,missing),fromPantry,fromBought:round(boughtForMeal+fromBought)};
    })}));
  }
  const shoppingTotal=()=>toBuyIngredients().length+state.manual.filter(m=>!m.checked).length;
  const shoppingDone=()=>state.purchased.length+state.manual.filter(m=>m.checked).length;
  function migrateOldShoppingTicks(persist=true){
    const old=state.checked||{};
    if(!Object.keys(old).length)return;
    const originals=Object.keys(old).filter(key=>old[key]);
    const checkedKeys=new Set(originals.map(key=>savedPantryMeasure(key,0).key));
    const rawTotals=new Map();
    for(const p of mealsToShop())for(const i of stockRows(recipeById(p.id))){
      if(i[4]==='Kitchen'||i[5])continue;
      const measured=recipeItemMeasure(recipeById(p.id),i,p.servings),before=normalUnit(measured.unit,measured.qty);
      const rawKey=i[0]+'::'+before.unit;
      const stock=stockRow(recipeById(p.id),i,p.servings),key=stock.key;
      if(!rawTotals.has(key))rawTotals.set(key,new Map());
      const totals=rawTotals.get(key);totals.set(rawKey,(totals.get(rawKey)||0)+stock.qty);
    }
    const list=required();let changed=false;
    for(const i of list){
      if(checkedKeys.has(i.key)&&!state.purchased.some(p=>p.key===i.key)){
        const totals=rawTotals.get(i.key);
        const qty=!totals||[...totals.keys()].every(k=>old[k])?i.qty:
          Math.min(i.qty,Math.max(0,[...totals].filter(([key])=>old[key]).reduce((sum,[,qty])=>sum+qty,0)-stockAmount(i.key)));
        if(qty>.001){state.purchased.push({key:i.key,id:i.id,name:i.name,qty,unit:i.unit,aisle:i.aisle});changed=true;}
      }
    }
    if(Object.keys(old).length){state.checked={};changed=true}
    if(changed&&persist)save();
  }
  migrateOldShoppingTicks();
  const legacyUnconfirmed=()=>[...new Set(state.pantry.map(stockId))].filter(id=>!Object.keys(state.inventory||{}).some(k=>k.startsWith(id+'::'))).map(id=>CATALOGUE.find(c=>c.id===id)).filter(Boolean);
  function pageHead(eye,title,sub,action='',art=page){return `<div class="page-head"><div>${eye?`<div class="eyebrow">${esc(eye)}</div>`:''}<h1 class="garden-title garden-${esc(art)}">${esc(title)}</h1>${sub?`<p>${esc(sub)}</p>`:''}</div>${action}</div>`}
  const btn=(text,action,extra='',cls='btn')=>`<button type="button" class="${cls}" data-action="${action}" ${extra}>${text}</button>`;
  const isKitchenTested = recipe => Boolean(recipe.reviewStatus?.startsWith('Kitchen-tested'));
  function kitchenTestFor(recipe){
    if(recipe.produceChoices?.length)return null;
    if(isKitchenTested(recipe))return recipe;
    const breastMethod=chickenCuts?.resolve(recipe.id+'~breast');
    return breastMethod&&isKitchenTested(breastMethod)?breastMethod:null;
  }
  function recipeCardPicture(r,favouriteButton){
    const method = r.cookingMethod;
    const photoId = localRecipePhoto(r.id) || !method || (method.side && method.side !== 'beans')
      ? r.id : method.base;
    return `<div class="recipe-picture theme-${r.theme}">
      <span class="food" aria-hidden="true">${r.emoji}</span>
      ${recipeCardPhoto(photoId)}
      ${favouriteButton}
    </div>`;
  }
  function recipeCardMeta(r,portions,extraClass=''){
    const cost = recipeCost(r,portions) / portions;
    const costUnit = r.fixedBatch ? 'per portion' : 'per person';
    return `<div class="recipe-meta ${extraClass}">
      <span class="recipe-card-time">${ic('clock')} ${recipeDuration(r)}</span>
      <strong class="recipe-card-cost">${cost > 0 ? `<span><span class="sr-only">Estimated ingredient cost </span>${pounds(cost)}</span><span class="recipe-cost-qualifier"><span aria-hidden="true">est. </span>${costUnit}</span>` : 'Estimated cost unavailable'}</strong>
    </div>`;
  }
  function recipeCardTags(r,extraTags=''){
    const tested = kitchenTestFor(r);
    const category = r.mealType || r.category || 'Recipe';
    const tag = displayRecipeTags(r).find(label => label !== category);
    return `<div class="recipe-tags">
      <span class="pill category-pill">${esc(category)}</span>
      ${tag?`<span class="pill ${tag==='Budget'?'peach':''}">${esc(tag)}</span>`:''}
      ${tested?`<span class="pill kitchen-tested-pill">Kitchen-tested${tested.id!==r.id?' (breast)':''}</span>`:''}
      ${extraTags}
    </div>`;
  }
  // Reuse static catalogue cards across searches. Rebuild on favourite changes.
  const browseCardCache=new WeakMap();
  function recipeCard(r,nutritionLabel=''){
    if(nutritionLabel||r.id.includes('~'))return buildRecipeCard(r,nutritionLabel);
    const fav=state.favorites.includes(r.id),cached=browseCardCache.get(r);
    if(cached&&cached.fav===fav)return cached.html;
    const html=buildRecipeCard(r,'');
    browseCardCache.set(r,{fav,html});
    return html;
  }
  function buildRecipeCard(r,nutritionLabel=''){
    const fav = state.favorites.includes(r.id);
    const heart = `<button type="button" class="icon-btn heart ${fav?'is-favourite':''}" data-action="favorite" data-id="${esc(r.id)}" aria-pressed="${fav}" aria-label="${fav?'Remove':'Save'} ${esc(r.title)} ${fav?'from':'to'} favourites">${ic('heart')}</button>`;
    return `<article class="recipe-card" data-action="recipe" data-id="${esc(r.id)}" tabindex="0" role="group" aria-label="${esc(r.title)} recipe, tap to open">
      ${recipeCardPicture(r,heart)}
      <div class="recipe-content">
        ${localRecipePhoto(r.id)?'':stockPhotoCredit(r.id)}
        <a class="recipe-open" href="${esc(recipeHref(r.id))}" data-action="recipe" data-id="${esc(r.id)}"><h3>${esc(r.title)}</h3></a>
        ${recipeCardMeta(r,r.servings)}
        ${recipeCardTags(r)}
        ${nutritionLabel?`<p class="recipe-nutrition-metric">${esc(nutritionLabel)}</p>`:''}
        <div class="simple-recipe-actions">${btn('View recipe','recipe',`data-id="${esc(r.id)}"`,'btn btn-sm')}${btn('Add to plan','recipe-plan-preview',`data-id="${esc(r.id)}"`,'btn btn-primary btn-sm')}</div>
      </div>
    </article>`;
  }
  function renderNav(){
    document.getElementById('desktop-nav').innerHTML=navItems.map(([id,label,icon])=>`<button type="button" class="nav-button ${page===id?'active':''}" data-page="${id}" ${page===id?'aria-current="page"':''}>${ic(icon)}${esc(label)}</button>`).join('');
    document.getElementById('mobile-nav').innerHTML=navItems.filter(([id])=>mobileLabels[id]).map(([id,,icon])=>`<button type="button" class="${page===id?'active':''}" data-page="${id}" ${page===id?'aria-current="page"':''}>${ic(icon)}<span>${mobileLabels[id]}</span></button>`).join('');
    document.getElementById('breadcrumb').textContent=(navItems.find(n=>n[0]===page)||navItems[0])[1];
  }
  const votedCount=id=>Object.values(state.votes?.[id]||{}).filter(Boolean).length;
  const liked=id=>!!state.votes?.[id]?.[state.votePerson||'You'];
  function recipeStock(r,portions=state.servings){
    portions=r.fixedBatch?r.servings:portions;
    const requiredItems=new Map();
    for(const ingredient of stockRows(r)){
      const [id,name,,,aisle,optional]=ingredient;
      if(optional||aisle==='Kitchen')continue;
      const row=stockRow(r,ingredient,portions);
      const existing=requiredItems.get(row.key);
      if(existing)existing.need+=row.qty;
      else requiredItems.set(row.key,{...row,need:row.qty});
    }
    const details=Array.from(requiredItems.values(),item=>{
      const have=stockAmount(item.key),missing=Math.max(0,Math.round((item.need-have)*100)/100);
      return {...item,have,missing};
    });
    const missing=details.filter(i=>i.missing>.001);
    // Allocate the recipe estimate approximately by ingredient type and amount missing.
    const weight=(i)=>/lamb|beef|chicken|salmon|cod|pork|sausage|halloumi|cheese|mince|fillet/i.test(i.name)?4:/rice|pasta|gnocchi|potato|beans|chickpeas|lentil/i.test(i.name)?2:1;
    const allWeight=details.reduce((a,i)=>a+weight(i),0)||1;
    const missingWeight=missing.reduce((a,i)=>a+weight(i)*Math.min(1,i.missing/i.need),0);
    const roughGap=recipeCost(r,portions)*missingWeight/allWeight;
    const faves=state.favorites.includes(r.id)?1:0,positive=state.feedback?.[r.id]?.verdict==='yes'?1:0;
    const score=(missing.length===0?100:missing.length<=2?60:0)+(faves*11)+(positive*14)+(votedCount(r.id)*12)-Math.min(50,r.time/4);
    return {recipe:r,portions,details,missing,roughGap,score,ready:missing.length===0,near:missing.length>0&&missing.length<=2};
  }
  function suggestedRecipes(){return recipesForKitchen(RECIPES).map(r=>[r,...produceVariantsFor(r)].filter(recipe=>recipeAllowedByExclusions(recipe)).map(recipe=>recipeStock(recipe)).reduce((best,info)=>!best||info.missing.length<best.missing.length?info:best,null)).filter(Boolean).sort((a,b)=>recipeBrowseRank(a.recipe)-recipeBrowseRank(b.recipe)||b.score-a.score||a.recipe.time-b.recipe.time)}
  function dinnerRank(recipe){return recipeBrowseRank(recipe)>0?3:mealSection(recipe)==='Dinner'?0:mealSection(recipe)==='Lunch'?1:2;}
  function dinnerIdeas(options){return options.slice().sort((a,b)=>dinnerRank(a.recipe)-dinnerRank(b.recipe)||b.score-a.score||a.recipe.time-b.recipe.time);}
  function suggestionCard(info){
    const r=info.recipe,ms=info.missing,people=votedCount(r.id),positive=state.feedback?.[r.id]?.verdict==='yes';
    const status=info.ready?'Ready to cook':info.near?`${ms.length} item${ms.length===1?'':'s'} missing`:`${ms.length} items missing`;
    const missingText=ms.length?'Still need '+ms.slice(0,3).map(i=>ingredientAmount(i.missing,i.unit)+' '+i.name).join(' · '):'Your recorded stock covers this recipe';
    return `<article class="suggest-card ${info.ready?'suggest-ready':''}" data-action="recipe" data-id="${esc(r.id)}" tabindex="0" role="group" aria-label="${esc(r.title)} recipe, tap to open">
      <div class="suggest-top"><div class="suggest-art theme-${r.theme}" aria-hidden="true">${r.emoji}${recipeCardPhoto(r.id)}</div><div class="suggest-meta"><span class="suggest-status ${info.ready?'status-ready':info.near?'status-near':''}">${esc(status)}</span><h3>${esc(r.title)}</h3><div class="suggest-sub">⏱ ${recipeDuration(r)} · ${info.portions} ${info.portions===1?'portion':'portions'} · ${esc(r.category)}</div></div></div>
      <p class="suggest-missing">${esc(missingText)}</p><button type="button" class="stock-check-link" data-action="stock-check" data-id="${esc(r.id)}">Check ingredient quantities →</button>
      ${!info.ready&&info.roughGap>0?`<p class="suggest-price">Estimated cost for missing ingredients ${pounds(info.roughGap)}</p>`:''}
      <div class="suggest-bottom"><div class="suggest-vote"><button type="button" data-action="vote" data-id="${esc(r.id)}" class="vote-btn ${liked(r.id)?'vote-liked':''}" aria-pressed="${liked(r.id)}" aria-label="${liked(r.id)?'Remove vote for':'Vote for'} ${esc(r.title)}">${liked(r.id)?'♥':'♡'} ${liked(r.id)?'Your pick':'I’d eat this'}</button><span>${people} family pick${people===1?'':'s'}${positive?' · Cook again ✓':''}</span></div><button class="btn btn-primary btn-sm" data-action="recipe" data-id="${esc(r.id)}">Recipe & plan →</button></div>
    </article>`;
  }
  function renderTonight(){
    const options=suggestedRecipes(),ready=dinnerIdeas(options.filter(o=>o.ready)),near=dinnerIdeas(options.filter(o=>o.near&&o.details.some(i=>i.have>0)));
    const someStock=Object.values(state.inventory||{}).some(i=>i.qty>0);
    const filters=[['pantry','Ready & nearly there'],['ready','Ready now'],['near','1–2 missing'],['all','All ideas'],['family','Family picks']];
    const matches={
      ready,near,all:dinnerIdeas(options),
      family:options.filter(o=>votedCount(o.recipe.id)>0||state.feedback?.[o.recipe.id]?.verdict==='yes'||state.favorites.includes(o.recipe.id))
    };
    const grid=(items,empty)=>items.length
      ? `<div class="suggest-grid">${items.map(info=>suggestionCard(info)).join('')}</div>`
      : `<p class="surface">${empty}</p>`;
    const readyEmpty='Your recorded pantry stock doesn’t cover a full recipe yet.';
    const nearEmpty='No recipes are one or two ingredients away with your current pantry amounts.';
    // Show both meal groups before any stand-alone extras, even if an extra is ready now.
    const mainReady=ready.filter(o=>recipeBrowseRank(o.recipe)===0);
    const mainNear=near.filter(o=>recipeBrowseRank(o.recipe)===0);
    const extras=[...ready,...near].filter(o=>recipeBrowseRank(o.recipe)>0);
    const pantryResults=someStock?`
      <section class="pantry-meal-group" aria-labelledby="pantry-ready-title">
        <h2 id="pantry-ready-title">Ready to cook</h2>
        ${grid(mainReady,'Your recorded pantry stock doesn’t cover a full meal yet.')}
      </section>
      <section class="pantry-meal-group" aria-labelledby="pantry-near-title">
        <h2 id="pantry-near-title">One or two ingredients away</h2>
        ${grid(mainNear,'No meals are one or two ingredients away with your current pantry amounts.')}
      </section>
      ${extras.length?`<section class="pantry-meal-group" aria-labelledby="pantry-extras-title"><h2 id="pantry-extras-title">Sauces, dips, dressings &amp; drinks</h2>${grid(extras,'')}</section>`:''}`:'';
    return `${pageHead('FROM YOUR PANTRY','What can I cook?','Find recipes that match what you’ve got at home.',btn(ic('pantry')+' Back to pantry','go-pantry','','btn'))}
     <p class="tonight-pantry-note">These suggestions are based on the quantities saved in your pantry. Keep them accurate and choose meals using food you already have to help reduce food waste and shopping costs. Check freshness and use-by dates before cooking.</p>
     <div class="tonight-stats"><button type="button" data-action="tonight-stat" data-filter="ready" aria-label="Show ${ready.length} recipes ready with stock"><strong>${ready.length}</strong><span>Ready with stock</span></button><button type="button" data-action="tonight-stat" data-filter="near" aria-label="Show ${near.length} recipes nearly there"><strong>${near.length}</strong><span>Nearly there</span></button><button type="button" data-action="tonight-stat" data-filter="family" aria-label="Show family picks"><strong>${matches.family.length}</strong><span>Family picks</span></button></div>
     ${!someStock?`<div class="notice" role="status">Add ingredients and amounts to your pantry to see what you can cook. ${btn('Add pantry food','go-pantry','','btn btn-sm')}</div>`:''}
     <section class="suggest-controls"><div><strong>Find a meal</strong><p>Uses your default of ${state.servings} ${state.servings===1?'portion':'portions'} or the recipe’s portions for a fixed batch.</p></div><label class="suggest-person">Who's choosing? <select id="vote-person" aria-label="Household member voting">${state.members.map(m=>`<option value="${esc(m)}" ${state.votePerson===m?'selected':''}>${esc(m)}</option>`).join('')}</select></label></section>
     ${renderApplianceFilter()}
     <div class="suggest-filters" role="group" aria-label="Filter meal ideas">${filters.map(([id,label])=>`<button data-action="tonight-filter" data-filter="${id}" class="filter-btn ${tonightFilter===id?'active':''}" aria-pressed="${tonightFilter===id}">${label}</button>`).join('')}</div>
     ${tonightFilter==='pantry'?pantryResults:grid(matches[tonightFilter],({ready:readyEmpty,near:nearEmpty,family:'Tap “I’d eat this” on a recipe to save a family pick.'})[tonightFilter]||'No recipes match your current appliances.')}
     <div class="notice" style="margin-top:18px"><strong>Important:</strong> Check ingredient freshness, allergens and use-by dates before cooking. Prices for missing ingredients are rough estimates for the quantities needed, not the cost of buying full packs.</div>`;
  }
  function openStockCheck(id){
    const r=recipeById(id);if(!r)return;
    const info=recipeStock(r),have=info.details.length-info.missing.length;
    document.getElementById('modal-root').innerHTML=`<div class="modal-overlay" id="stock-check-backdrop"><section class="pantry-edit-modal stock-check-modal" role="dialog" aria-modal="true" aria-labelledby="stock-title">
      <div class="flex-between" style="gap:12px"><div><div class="eyebrow">QUICK PANTRY CHECK</div><h2 id="stock-title">${esc(r.title)}</h2></div><button class="icon-btn" type="button" data-action="stock-close" aria-label="Close stock check">×</button></div>
      <p>Check what you really have. Mark enough only when you've confirmed the quantity in your kitchen.</p>
      <div class="pantry-insight">${have} of ${info.details.length} ingredients covered for ${info.portions} ${info.portions===1?'portion':'portions'}.</div>
      <div class="stock-check-items">${info.details.map(i=>`<div class="stock-check-row"><div><strong>${esc(i.name)}</strong><small>Need ${ingredientAmount(i.need,i.unit)} · At home ${ingredientAmount(i.have,i.unit)}</small><small class="${i.missing>.001?'stock-warning':'stock-good'}">${i.missing>.001?'Still short '+ingredientAmount(i.missing,i.unit):'✓ Enough'}</small></div><div class="stock-check-actions"><button type="button" class="pantry-tap" data-action="stock-edit" data-key="${esc(i.key)}">Edit</button>${i.missing>.001?`<button type="button" class="pantry-tap pantry-tap-strong" data-action="stock-enough" data-key="${esc(i.key)}" data-id="${esc(r.id)}">I have it</button>`:''}</div></div>`).join('')}</div>
      <div class="pantry-edit-footer">${btn('Back to meal ideas','stock-close','','btn')}${btn('View recipe & plan →','stock-recipe',`data-id="${esc(r.id)}"`,'btn btn-primary')}</div>
      <p class="footer-note" style="margin:12px 0 0">Changes update Pantry and the shopping list. Always check ingredient condition and safety yourself.</p>
     </section></div>`;
    document.querySelector('[data-action="stock-close"]')?.focus();
  }
  // A completed guide never changes stock without a separate, editable review.
  function cookPlannedDay(day,source='planner'){
    openCookReview(day,source);
    return false; // stock changes only through the explicit review form
  }
  function newCookSessionId(){return Date.now()+'-'+Math.random().toString(36).slice(2,8);}
  function getGuideCookSession(){
    const progress=guideProgress();
    if(!progress.sessionId){progress.sessionId=newCookSessionId();save();}
    return progress.sessionId;
  }
  function cookRecord(){
    return cookReviewDay?state.cooked?.[cookReviewDay]:state.standaloneCooked?.[cookReviewSession];
  }
  function cookReviewRecipe(){return recipeById(cookReviewRecipeId);}
  function reviewAllOldRecords(){
    return [...(cookReviewPrior?.used||[]),...(cookReviewPrior?.extras||[])];
  }
  function previousDeducted(key){return Math.round(reviewAllOldRecords().filter(x=>x.key===key).reduce((sum,x)=>sum+(Number(x.deducted)||0),0)*100)/100;}
  function resolveReplacement(name,unit){
    const exact=String(name||'').trim().toLocaleLowerCase('en-GB');
    if(!exact)return null;
    const found=[...Object.values(state.inventory||{}),...CATALOGUE].find(x=>stockNamesMatch(x.name,exact)&&x.unit===stockUnit(x.id,unit));
    if(found)return {id:found.id,key:found.key||pantryKey(found.id,unit),name:found.name,unit:found.unit,aisle:found.aisle||'Other'};
    const slug=exact.replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'item';
    const id='custom-'+slug;return {id,key:pantryKey(id,unit),name:String(name).trim().slice(0,70),unit,aisle:'Other'};
  }
  function recipePantryAction(recipe,day,portions){
    if(recipe.withdrawn||!recipe.ingredients.length)return '';
    const matches=day?[]:plannedEntries().filter(p=>p.id===recipe.id&&p.servings===portions);
    const correcting=day&&state.cooked?.[day];
    return `<div class="recipe-pantry-action">
      <p class="ingredient-note">${correcting?'Already cooked? Correct the amounts you recorded.':'Cooked without Cook Along? Check what you used before updating your pantry.'}</p>
      ${matches.length?`<label class="field-label">Which meal did you cook?
        <select class="select-field" data-review-plan>
          <option value="">Choose a meal</option>
          ${matches.map(p=>`<option value="${esc(p.day)}">${esc(planDayLabel(p.day))}${state.cooked?.[p.day]?' (correct record)':''}</option>`).join('')}
          <option value="extra">A separate meal</option>
        </select></label>`:''}
      <button type="button" class="btn btn-sm" data-action="recipe-review" data-id="${esc(recipe.id)}" data-day="${esc(day||'')}" data-portions="${portions}">${correcting?'Correct pantry record':'Review ingredients used'}</button>
    </div>`;
  }
  function openCookReview(day,source='planner',id=null,recipePortions=null,sessionId=null){
    const plan=day?state.plan[day]:null;
    const recipe=recipeById(plan?.id||id||guideId);
    if(!recipe)return;
    if(!plan)day=null;
    const session=day?null:(source==='guide'?getGuideCookSession():sessionId||newCookSessionId());
    const prior=day?state.cooked?.[day]:state.standaloneCooked?.[session];
    const portions=plan?.servings||(source==='guide'?guideServings:recipePortions||state.servings);
    cookReviewDay=day;cookReviewSource=source;cookReviewRecipeId=recipe.id;cookReviewSession=session;cookReviewPrior=prior||null;
    cookReviewPlanDate=plan?.date;cookReviewPortions=portions;
    const prev=new Map((prior?.used||[]).map(i=>[i.key,i]));
    const priorExtras=new Map((prior?.extras||[]).map(i=>[i.sourceKey,i]));
    const baseReview=new Map();
    for(const ingredient of baseMeal(recipe).ingredients){
      const [ingredientId,name,,,aisle,optional]=ingredient;
      const normal=stockRow(recipe,ingredient,portions),key=normal.key,previous=prev.get(key),extra=priorExtras.get(key);
      const existing=baseReview.get(key);
      if(existing){
        existing.recipeQty=Math.round((existing.recipeQty+normal.qty)*100)/100;
        if(!previous&&!optional)existing.used=Math.round((existing.used+normal.qty)*100)/100;
      }else baseReview.set(key,{id:normal.id,key,name:normal.name,unit:normal.unit,aisle,recipeQty:Math.round(normal.qty*100)/100,
        used:previous?previous.qty:optional?0:Math.round(normal.qty*100)/100,
        substitute:extra?{name:extra.name,unit:extra.unit,qty:extra.qty}:null});
    }
    cookReviewItems=[...baseReview.values()];
    if(recipe.side||(day&&plan?.sauceEnabled)){
      const extras=recipe.side?shopIngredients([recipe.side,recipe.sip&&recipe.main.side].filter(Boolean).map(x=>({id:x.id,servings:portions}))):sauceItemsForPlan(plan);
      for(const extra of extras){
        const existing=cookReviewItems.find(x=>x.key===extra.key);
        const previous=prev.get(extra.key),replaced=priorExtras.get(extra.key);
        if(existing){
          existing.recipeQty=Math.round((existing.recipeQty+extra.qty)*100)/100;
          if(!previous)existing.used=existing.recipeQty;
        }else cookReviewItems.push({...extra,recipeQty:Math.round(extra.qty*100)/100,
          used:previous?previous.qty:Math.round(extra.qty*100)/100,
          substitute:replaced?{name:replaced.name,unit:replaced.unit,qty:replaced.qty}:null});
      }
    }
    if(!window.history.state?.cookTogetherCookReview){
      window.history.pushState({...window.history.state,cookTogetherCookReview:{day,source,id:recipe.id,portions,session}},'');
    }
    renderCookReview();
  }
  function cookReviewEffectiveStock(item){return Math.round((stockAmount(item.key)+previousDeducted(item.key))*100)/100;}
  function gatherCookReviewUsage(){
    const usage=[];
    for(const item of cookReviewItems){
      usage.push({sourceKey:item.key,key:item.key,id:item.id,name:item.name,unit:item.unit,aisle:item.aisle,qty:item.used,isExtra:false});
      if(item.substitute){
        const match=resolveReplacement(item.substitute.name,item.substitute.unit);
        if(!match)return null;
        usage.push({...match,sourceKey:item.key,qty:item.substitute.qty,isExtra:true});
      }
    }
    return usage;
  }
  function cookReviewTotals(){
    const totals=new Map();
    for(const row of (gatherCookReviewUsage()||[]))totals.set(row.key,(totals.get(row.key)||0)+row.qty);
    return totals;
  }
  function renderCookReview(){
    const recipe=cookReviewRecipe();if(!recipe)return;
    const portions=cookReviewPortions;
    const completed=!!cookReviewPrior,legacy=completed&&!Array.isArray(cookReviewPrior.used);
    document.getElementById('modal-root').innerHTML=`<div class="modal-overlay cook-review-overlay" id="cook-review-backdrop"><section class="cook-review-shell" role="dialog" aria-modal="true" aria-labelledby="cook-review-title">
      <header class="cook-review-head"><div class="cook-review-headline"><div><div class="eyebrow">${completed?'CORRECT COOKING RECORD':'FINISH COOKING'} · ${esc(cookReviewDay?planDayLabel(cookReviewDay):'Recipe')}</div><h2 id="cook-review-title">What did you actually use?</h2><p>${esc(recipe.title)} · ${portions} portions</p></div><button type="button" class="icon-btn" data-action="cook-review-close" aria-label="Close ingredient review">×</button></div><div class="cook-review-intro">${legacy?'An older cooked record does not contain exact ingredient amounts. To avoid accidentally deducting twice, correct your Pantry manually.':completed?'Correct amounts or substitutions. The app will reverse the recorded deduction before calculating the correction.':'Recipe quantities are filled in. Change anything you used more of, less of or swapped. <strong>Nothing leaves Pantry until you confirm.</strong>'+ (cookReviewDay?' When you confirm, this planned meal is marked cooked and its shopping list is updated. You’ll return straight to Home.':' Once confirmed, you’ll return straight to Home.')}</div></header>
      <div class="cook-review-scroll">${cookReviewItems.map((item,i)=>`<div class="cook-review-item" data-review-index="${i}"><div class="cook-review-item-head"><strong>${esc(item.name)}</strong><small>Recipe: ${ingredientAmount(item.recipeQty,item.unit)}</small></div>
        ${legacy?'':`<div class="cook-review-quantity"><button type="button" class="cook-adjust" data-action="cook-review-minus" data-index="${i}" aria-label="Use less ${esc(item.name)}">−</button><label class="cook-actual-label"><span>Actually used</span><div class="cook-input-wrap"><input type="number" data-cook-actual="${i}" min="0" max="100000" step="any" inputmode="decimal" value="${item.used}" aria-label="Amount of ${esc(item.name)} used"><span>${esc(item.unit)}</span></div></label><button type="button" class="cook-adjust" data-action="cook-review-plus" data-index="${i}" aria-label="Use more ${esc(item.name)}">+</button></div><div class="cook-review-shortcuts"><button type="button" data-action="cook-review-none" data-index="${i}">Didn't use</button><button type="button" data-action="cook-review-reset" data-index="${i}">Recipe amount</button></div><button type="button" class="cook-sub-trigger" data-action="cook-review-sub-toggle" data-index="${i}" aria-expanded="${!!item.substitute}">${item.substitute?'− Remove substitute':'＋ I used something else'}</button>${item.substitute?`<div class="cook-sub-panel"><p>What did you use instead of, or as well as, ${esc(item.name)}? Type a Pantry ingredient or a new food.</p><div class="cook-sub-fields"><label>Ingredient<input type="text" maxlength="70" list="cook-sub-catalogue" data-cook-sub-name="${i}" placeholder="e.g. Tofu" autocomplete="off" value="${esc(item.substitute.name)}"></label><label>Amount<input type="number" min="0" max="100000" step="any" inputmode="decimal" data-cook-sub-qty="${i}" value="${item.substitute.qty}"></label><label>Unit<select data-cook-sub-unit="${i}">${PANTRY_UNITS.map(u=>`<option value="${u}" ${u===item.substitute.unit?'selected':''}>${esc(u)}</option>`).join('')}</select></label></div><div class="cook-sub-note" data-cook-sub-stock="${i}"></div></div>`:''}`}
        <div class="cook-stock-result" data-cook-stock="${i}"></div></div>`).join('')}
        <datalist id="cook-sub-catalogue">${[...new Map([...CATALOGUE,...Object.values(state.inventory||{})].map(x=>[x.name.toLocaleLowerCase('en-GB'),x.name])).values()].map(n=>`<option value="${esc(n)}"></option>`).join('')}</datalist>
        <div class="cook-review-safety"><strong>Stock accuracy:</strong> Unrecorded ingredients cannot be deducted accurately. If an item was used but wasn't entered into Pantry, the amount is recorded as used but available Pantry stock stays at zero. A substitute can introduce a NEW allergen, including from sauces or spice blends. Always check the actual product labels and cross-contact warnings before cooking. Pantry stock is not proof that food is within its use-by date.</div>
      </div>
      <footer class="cook-review-foot"><div id="cook-review-summary" class="cook-review-summary" aria-live="polite"></div><div class="cook-review-buttons"><button type="button" class="btn" data-action="cook-review-close">${legacy?'Close':'Not yet'}</button>${legacy?'':`<button type="button" class="btn btn-primary" data-action="cook-review-save">${completed?'Save correction':'✓ Confirm ingredients & update Pantry'}</button>`}</div></footer>
      </section></div>`;
    updateCookReviewPreview();
    document.getElementById('cook-review-title')?.setAttribute('tabindex','-1');
    document.getElementById('cook-review-title')?.focus({preventScroll:true});
  }
  function updateCookReviewPreview(){
    const totals=cookReviewTotals();let short=0,changed=0;
    for(const [key,used] of totals){if(used>stockAmount(key)+previousDeducted(key)+.001)short++;}
    cookReviewItems.forEach((item,i)=>{
      const original=cookReviewEffectiveStock(item),used=Number(item.used),actual=Math.max(0,original-(totals.get(item.key)||0));
      if(Math.abs(used-item.recipeQty)>.001||item.substitute)changed++;
      const target=document.querySelector(`[data-cook-stock="${i}"]`);
      if(target)target.innerHTML=`<span>Original in Pantry: ${ingredientAmount(original,item.unit)}</span><span class="${(totals.get(item.key)||0)>original+.001?'cook-review-warning':'cook-review-positive'}">Expected remaining: ${ingredientAmount(actual,item.unit)}</span>`;
      const subNote=document.querySelector(`[data-cook-sub-stock="${i}"]`);
      if(subNote&&item.substitute){const match=resolveReplacement(item.substitute.name,item.substitute.unit);
        if(!match){subNote.textContent='Enter the replacement ingredient to see its Pantry stock.';}
        else{const available=stockAmount(match.key)+previousDeducted(match.key),used=totals.get(match.key)||0;
          subNote.textContent=`${ingredientAmount(available,match.unit)} recorded · ${ingredientAmount(Math.max(0,available-used),match.unit)} expected left${used>available+.001?' · check Pantry stock':''}`;
        }
      }
    });
    const summary=document.getElementById('cook-review-summary');
    if(summary)summary.textContent=`${changed?changed+' changed · ':''}${short?short+' stock warning'+(short===1?'':'s')+' · ':''}Confirm to update Pantry once`;
  }
  function cookReviewChange(index,value){
    const item=cookReviewItems[index];if(!item)return;
    const amount=Number(value);
    if(!Number.isFinite(amount)||amount<0||amount>100000)return;
    item.used=Math.round(amount*100)/100;
    const input=document.querySelector(`[data-cook-actual="${index}"]`);if(input)input.value=String(item.used);
    updateCookReviewPreview();
  }
  function clearCookReview(){
    cookReviewDay=null;cookReviewRecipeId=null;cookReviewSession=null;cookReviewPrior=null;cookReviewItems=[];
  }
  function closeCookReview(){
    clearCookReview();
    if(cookReviewSource==='guide'&&guideId){renderCookAlong();return;}
    document.getElementById('modal-root').innerHTML='';
  }
  function dismissCookReview(){
    if(window.history.state?.cookTogetherCookReview){
      if(!guideClosing){guideClosing=true;window.history.back();}
    }else closeCookReview();
  }
  // Complete the entire cooking flow, not just the last review dialog.
  function showHomeAfterCooking(){
    finishedCookHomePending=false;guideClosing=false;
    if(pickerDay)closeMealPicker(false);
    pickerClosing=null;pendingDay=null;
    closeModal();
    const {cookTogetherRecipe,cookTogetherGuide,cookTogetherPrep,cookTogetherCookReview,cookTogetherMealPicker,cookTogetherPickerSnapshot,...pageState}=window.history.state||{};
    // A directly opened recipe is a real page, not a pushed overlay. Replace it
    // with Home so Back won't take the user into the recipe they just finished.
    if(cookTogetherRecipe||cookTogetherGuide||cookTogetherPrep||cookTogetherCookReview||cookTogetherMealPicker){
      window.history.replaceState(pageState,'',pageHref('home'));
    }
    // Clear the forward overlay entries by creating a clean Home history entry.
    window.history.pushState(pageState,'',pageHref('home'));
    page='home';render();window.scrollTo({top:0,behavior:'instant'});
    document.getElementById('app').focus({preventScroll:true});
    toast('Meal completed · Pantry and shopping list updated');
  }
  function finishCookAtHome(){
    const h=window.history.state||{};
    const depth=Number(!!h.cookTogetherCookReview)+Number(!!h.cookTogetherGuide)+Number(!!h.cookTogetherPrep)+Number(!!h.cookTogetherMealPicker)+Number(!!h.cookTogetherRecipe&&!h.cookTogetherRecipe.direct);
    if(depth&&window.history.length>depth){
      finishedCookHomePending=true;guideClosing=true;
      window.history.go(-depth); // Unwind nested overlays before showing Home.
    }else showHomeAfterCooking();
  }
  function saveCookReview(){
    if(guideClosing)return;
    const recipe=cookReviewRecipe();if(!recipe||!cookReviewItems.length)return;
    if(cookReviewPrior&&!Array.isArray(cookReviewPrior.used)){toast('Old cooking records must be corrected in Pantry');return;}
    for(const input of document.querySelectorAll('[data-cook-actual]')){
      const item=cookReviewItems[Number(input.dataset.cookActual)],n=Number(input.value);
      if(!item||!input.value.trim()||!Number.isFinite(n)||n<0||n>100000){input.focus();toast('Check the ingredient amount');return;}
      item.used=Math.round(n*100)/100;
    }
    for(const [idx,item] of cookReviewItems.entries()){
      if(!item.substitute)continue;
      const input=document.querySelector(`[data-cook-sub-qty="${idx}"]`);
      if(!input||!input.value.trim()||!Number.isFinite(Number(input.value))||Number(input.value)<0||Number(input.value)>100000){input?.focus();toast('Enter a valid amount for the replacement ingredient');return;}
      item.substitute.qty=Math.round(Number(input.value)*100)/100;
      const match=resolveReplacement(item.substitute.name,item.substitute.unit);
      if(!match){document.querySelector(`[data-cook-sub-name="${cookReviewItems.indexOf(item)}"]`)?.focus();toast('Enter the name of your substituted ingredient');return;}
      if(!Number.isFinite(item.substitute.qty)||item.substitute.qty<0||item.substitute.qty>100000){toast('Check the substitute quantity');return;}
    }
    const rows=gatherCookReviewUsage();if(!rows)return;
    const grouped=new Map();for(const row of rows){if(!grouped.has(row.key))grouped.set(row.key,[]);grouped.get(row.key).push(row);}
    const old=reviewAllOldRecords();for(const part of old)if(!grouped.has(part.key))grouped.set(part.key,[]);
    const warnings=[...grouped].filter(([key,rs])=>rs.reduce((s,r)=>s+r.qty,0)>stockAmount(key)+previousDeducted(key)+.001);
    if(warnings.length&&!confirm(`${warnings.length} ingredient(s) have less stock recorded than you used. Their quantities will stop at zero, so the exact balance cannot be verified. Record anyway?`))return;
    const returnHome=cookReviewSource==='guide'||!cookReviewPrior;
    const before={inventory:state.inventory?{...state.inventory}:state.inventory,cooked:state.cooked?{...state.cooked}:state.cooked,standaloneCooked:state.standaloneCooked?{...state.standaloneCooked}:state.standaloneCooked};
    const used=[],extras=[];
    if(!state.inventory||typeof state.inventory!=='object')state.inventory={};
    for(const [key,entries] of grouped){
      const available=Math.max(0,Math.round((stockAmount(key)+previousDeducted(key))*100)/100),total=entries.reduce((sum,row)=>sum+row.qty,0);
      const removed=Math.min(available,total),next=Math.max(0,Math.round((available-removed)*100)/100);
      const info=entries[0]||state.inventory[key]||catalogByKey(key)||old.find(x=>x.key===key);
      if(next>.001)state.inventory[key]={id:info.id||key.split('::')[0],name:info.name||catalogByKey(key)?.name||'Ingredient',unit:info.unit||key.split('::')[1],aisle:info.aisle||'Other',qty:next};
      else delete state.inventory[key];
      let left=removed;
      for(const row of entries){const take=Math.min(left,row.qty);left=Math.max(0,left-take);
        const record={key:row.key,qty:Math.round(row.qty*100)/100,deducted:Math.round(take*100)/100};
        if(row.isExtra)extras.push({...record,sourceKey:row.sourceKey,name:row.name,unit:row.unit,aisle:row.aisle});
        else used.push(record);
      }
    }
    // The original recipe's ingredient list remains complete even when a replacement was used.
    used.sort((a,b)=>cookReviewItems.findIndex(x=>x.key===a.key)-cookReviewItems.findIndex(x=>x.key===b.key));
    const record={id:recipe.id,servings:cookReviewPortions,when:cookReviewPrior?.when||new Date().toISOString(),used,extras};
    const plan=state.plan[cookReviewDay];
    if(plan?.id===recipe.id&&plan.date===cookReviewPlanDate){state.cooked=state.cooked||{};state.cooked[cookReviewDay]=record;}
    else{state.standaloneCooked=state.standaloneCooked||{};state.standaloneCooked[cookReviewSession||newCookSessionId()]=record;}
    if(!save()){
      // Stay in the review on a storage failure; retry must not deduct twice.
      Object.assign(state,before);return;
    }
    if(returnHome){finishCookAtHome();return;}
    dismissCookReview();
    render();toast('Ingredients confirmed · Pantry and shopping list updated');
  }

  // v0.14.0: Source-linked Cooking School; editorial lessons, NOT a food-safety certification.
  const COOKING_SCHOOL_LESSONS = [{"id":"before-you-cook","category":"Getting started","icon":"🧺","title":"Get everything ready","duration":"3-minute read","intro":"Prepare ingredients and equipment before turning on the hob.","steps":["Read the whole recipe and check you have the ingredients, pans and utensils it needs.","Measure ingredients and prepare vegetables before you start the cooking steps.","Clear the work surface and keep a bowl nearby for peelings and packaging."],"result":"Ingredients and equipment are ready so you can follow the method without hunting for items.","source":"Good Food · Batch cooking for beginners","url":"https://www.bbcgoodfood.com/howto/guide/batch-cooking-beginners"},{"id":"knife-basics","category":"Getting started","icon":"🔪","title":"Use a knife and board safely","duration":"3-minute read","intro":"Learn the basic setup before chopping.","steps":["Place your chopping board on a flat work surface. "+CHOPPING_BOARD_TIP,"Use a suitable sharp knife and keep the hand holding the ingredient away from the blade.","Cut slowly and deliberately. Keep the blade pointed down when you put it down."],"result":"The board stays steady and you can work with control rather than speed.","source":"Cardiff University · Knife safety","url":"https://www.cardiff.ac.uk/cufoods/article/knife-safety"},{"id":"chop-onions","category":"Getting started","icon":"🧅","title":"Chop an onion","duration":"3-minute read","intro":"Make even pieces for sauces, soups and stews.","steps":["Remove the stem end, halve the onion from top to root and peel the skin.","Place each half cut-side down. Make controlled cuts towards the root without cutting through it.","Cut across to make pieces of a similar size; discard the root."],"result":"The onion pieces are fairly even in size, helping them cook at a similar rate.","source":"Good Food · How to chop an onion","url":"https://www.bbcgoodfood.com/howto/guide/how-cut-onion"},{"id":"pasta","category":"Cooking techniques","icon":"🍝","title":"Cook pasta without guesswork","duration":"3-minute read","intro":"Understand boiling, testing and mixing with sauce.","steps":["Boil water in a roomy saucepan. Follow the pasta packet for recommended time and salt if desired.","Stir after adding the pasta so the pieces separate. Test a piece near the recommended time, letting it cool before tasting.","Drain when it has the texture you want. Reserve a little cooking water if you need to loosen the sauce."],"result":"The pasta is tender but not mushy; it can still have a slight bite if you prefer it al dente.","source":"Good Food · How to cook pasta","url":"https://www.bbcgoodfood.com/howto/guide/how-cook-pasta"},{"id":"white-sauce","category":"Cooking techniques","icon":"🥛","title":"Make a simple white sauce","duration":"4-minute read","intro":"Learn the roux method used in pasta bakes and pies.","steps":["Melt butter over gentle heat, then stir in an equal weight of plain flour to form a paste.","Cook the paste gently for about two minutes, stirring, without scorching it.","Whisk in warm milk a little at a time. Keep stirring and gently cook until the sauce thickens."],"result":"A smooth, spoon-coating sauce with no pockets of dry flour.","source":"Good Food · How to make a roux","url":"https://www.bbcgoodfood.com/howto/guide/how-make-roux"},{"id":"rice","category":"Cooking techniques","icon":"🍚","title":"Cook basmati rice","duration":"3-minute read","intro":"A simple absorption method for long-grain rice.","steps":["Rinse basmati rice in a sieve until the water is much clearer, then drain.","Follow the packet water ratio or a tested recipe for the kind of rice you are cooking. Bring to the boil, cover and turn down to a gentle simmer.","Keep the lid on for the recommended time, check a grain is tender, then fluff with a fork."],"result":"The grains are cooked through and the water has been absorbed; other rice varieties need different ratios or times.","source":"Good Food · How to cook rice","url":"https://www.bbcgoodfood.com/howto/guide/how-make-sticky-rice"},{"id":"raw-food","category":"Food safety","icon":"🧼","title":"Avoid cross-contamination","duration":"3-minute read","intro":"Separate raw meat from ready-to-eat food.","steps":["Wash your hands with soap and warm water before cooking and after handling raw meat, fish or poultry.","Use separate boards and utensils for raw meat and ready-to-eat food, or clean them thoroughly between tasks.","Do not wash raw poultry, meat or fish: splashes can spread harmful bacteria around the sink."],"result":"Raw-food juices and utensils have not touched salad, cooked food or other ready-to-eat ingredients.","source":"Food Standards Agency · Cross-contamination","url":"https://www.food.gov.uk/safety-hygiene/avoiding-cross-contamination"},{"id":"temperatures","category":"Food safety","icon":"🌡️","title":"Know when food is safely cooked","duration":"4-minute read","intro":"Cooking time alone does not prove the centre is safe.","steps":["If you have a clean food thermometer, use it in the thickest part or centre.","The FSA lists 75°C for 30 seconds or 70°C for 2 minutes as equivalent safe centre-temperature combinations.","Follow the packet or recipe. With no thermometer, use the visual checks for that type of food. For poultry and pork, cut into the thickest part and look for steam in the centre, clear juices and no pink flesh. Cut burgers through the middle to check they are fully cooked and steaming, without pink, and that any juices are clear. Sear all outside surfaces of intact beef or lamb steaks and joints."],"result":"Check doneness using the right cues for the dish, and the centre temperature and holding time if you have a thermometer.","source":"Food Standards Agency · Cooking your food","url":"https://www.food.gov.uk/safety-hygiene/cooking-your-food"},{"id":"poultry","category":"Food safety","icon":"🍗","title":"Cook chicken thoroughly","duration":"3-minute read","intro":"Chicken needs cooking all the way through.","steps":["Keep raw chicken and its packaging separate from cooked or ready-to-eat foods; do not wash it.","Follow the recipe and pack. If you have a thermometer, check the centre of the thickest part using the safe time and temperature guidance. Keep the probe away from bone.","With no thermometer, use a clean knife to cut into the thickest piece, or the thickest part of the leg for a whole bird. Check that steam comes from the middle, there is no pink flesh and the juices are clear. Keep cooking and check again if needed."],"result":"The chicken has been verified as cooked through before it is served.","source":"Food Standards Agency · Cooking your food","url":"https://www.food.gov.uk/safety-hygiene/cooking-your-food"},{"id":"leftovers","category":"Food safety","icon":"🧊","title":"Store and reheat leftovers safely","duration":"3-minute read","intro":"Cooked food still needs safe cooling and storage.","steps":["Cool and refrigerate leftovers promptly, generally within two hours; divide large amounts into smaller portions so they cool faster.","Keep the fridge at 5°C or below. Eat leftovers within 48 hours or freeze them if suitable, following pack guidance.","Reheat leftovers only once until steaming hot throughout. For rice, chill ideally within one hour, keep refrigerated for no more than 24 hours and reheat only once."],"result":"Leftovers are labelled, chilled and reheated according to food-safety guidance.","source":"Food Standards Agency · Chilling and cooking","url":"https://www.food.gov.uk/safety-hygiene/chilling"},{"id":"date-labels","category":"Food safety","icon":"📅","title":"Use-by vs best-before","duration":"2-minute read","intro":"These labels mean different things.","steps":["Treat a use-by date as a food-safety limit. Do not eat food after its use-by date, even if it looks or smells fine.","Best-before dates mainly refer to food quality; follow the storage instructions and inspect the food appropriately.","Follow the product’s instructions for storage, opening, freezing and defrosting."],"result":"You decide whether food can be used based on the right date label—not smell alone.","source":"Food Standards Agency · Understanding food labelling","url":"https://www.gov.uk/understanding-food-labelling"},{"id":"allergens","category":"Food safety","icon":"🏷️","title":"Check allergens when changing ingredients","duration":"3-minute read","intro":"A substitute can change a dish’s allergen profile.","steps":["Check the actual label of every packaged ingredient, including sauces, stock cubes, spice blends and garnishes.","When substituting, check the replacement’s ingredient and allergen label again—even if the original recipe was suitable.","Avoid allergen cross-contact by cleaning surfaces and equipment. If a label is unclear for someone with an allergy, do not guess."],"result":"You have checked the real products and preparation process for the specific person eating the meal.","source":"Food Standards Agency · Allergen guidance","url":"https://www.food.gov.uk/business-guidance/allergen-guidance-for-food-businesses"},{"id": "choosing-oils", "category": "Cooking techniques", "icon": "🫒", "title": "Which cooking oil should I use?", "duration": "4-minute read", "intro": "Learn what makes everyday oils useful for frying, roasting and dressings.", "steps": ["For everyday frying and roasting, refined rapeseed or refined olive oil are practical options; use moderate amounts and follow the oil's packaging instructions.", "For dressings, drizzling and gentle cooking, extra-virgin olive oil adds flavour. Different oils and refinements tolerate heat differently; avoid letting any oil smoke.", "Measure the amount requested by the recipe rather than pouring directly from the bottle. Never leave a hot pan of oil unattended.", "From a nutrition perspective, NHS guidance favours unsaturated oils such as olive, rapeseed and sunflower over fats high in saturated fat; all fats are energy-dense, so use modest amounts."], "result": "You can choose an oil for a cooking method and know when to lower the heat.", "source": "British Heart Foundation · Using oils in cooking", "url": "https://www.bhf.org.uk/informationsupport/heart-matters-magazine/nutrition/ask-the-expert/oils-in-cooking"}];
  const SCHOOL_ILLUSTRATIONS={
    'chop-onions':['dice'],
    'pasta':['pasta','drain'],'rice':['rice'],'white-sauce':['roux','milk-sauce'],
    'temperatures':['probe'],'poultry':['probe']
  };
  const potatoCutKeys=['potato-wedges','potato-sticks','potato-prep'];
  const schoolTechniqueGroups={
    'Knife & prep skills':[...potatoCutKeys,'courgette-flesh-chop','aubergine-score','potato-chunk-slices','cod-fingers','peanuts-chop','corned-beef-cubes','baby-potato-quarters','turkey-strips','chicken-crosswise','pork-cutlets','lamb-cutlets','tortilla-strips','cabbage-leaves',"pork-cubes","chicken-cutlets","cooked-chicken-dice","ham-dice","sweet-potato-wedges","pork-medallions","boiled-egg-chop","bread-slice","banana-peel","lamb-cubes","turkey-cubes","turkey-cutlets","bacon-strips","beef-shred-cooked","courgette-halves","parsnip-batons","potato-grate","mango-dice","kiwi-slice","mushroom-halves","cheddar-slice","ham-strips","aubergine-halves","cucumber-sticks","red-cabbage-shred","spinach-chop","olive-chop","artichoke-chop","courgette-chunks","pepper-stuffed-halves","cabbage-chop","onion-halves","slice-onion","onion-wedges","spring-onion","grate","garlic","garlic-chop","pepper-prep","pepper-strips","pepper-dice","carrot-slice","mushroom-slice","chicken-cube","beef-strips","broccoli-florets","carrot-batons","carrot-dice","ginger-grate","herbs-chop","leeks-prep","potato-slices","aubergine-cube","butternut-squash","cauliflower-florets","chicken-strips","chicken-slice-cooked","courgette-half-moons","halloumi-slice","tofu-cube","tomato-dice","tomato-slice","apple-slice","avocado-prep","banana-slice","celery-prep","cherry-tomatoes-halved","chicken-shred-cooked","courgette-dice","cucumber-dice","cucumber-ribbons","leafy-greens-shred","apple-dice","cucumber-quarter","tomato-wedges","dice-mushrooms","peel-carrot","cube-paneer-or-feta","citrus-juice","citrus-zest","baby-potato-halves","cucumber-rounds","carrot-grate","cucumber-grate","halloumi-cubes","garlic-press","garlic-slice","garlic-peel","pork-strips","lamb-strips","courgette-grate","garlic-grate","citrus-wedges","onion-grate","apple-grate","strawberry-halves","bread-cubes","parsnip-dice","courgette-boats","strawberry-quarters","tomato-halves","mozzarella-tear","mozzarella-slice","baking-potato-halves","banana-mash","butter-cubes","cucumber-half-moons","aubergine-rounds","meatball-shape","cabbage-shred","sweet-potato-dice","parsnip-half-moons","olive-halves","apricot-halves","cherry-tomato-quarters","chorizo-dice","chorizo-slice","peach-slice","sausage-pieces","pear-cubes","jarred-pepper-strips","jarred-pepper-dice","artichoke-slice","kale-shred","romaine-shred","beef-cubes"],
    'Hob & timings':['potato-boil','noodles','mash','soften','brown-mince','brown-pieces','mushrooms','spinach','roast'],
    'Sauces & oils':['simmer','reduce'],
    'Baking & mixing':['pastry-squares','pastry-vent','scone-rounds','pastry-rectangles','whisk','fold','knead','line-baking-tin','rub-butter-into-flour','cream-butter-sugar'],
    'Food preparation':['boiled-egg-peel','beans-drain-rinse','rice-rinse']
  };
  for(const [category,keys] of Object.entries(schoolTechniqueGroups))for(const key of keys){
    const info=CookIllustrations.catalog[key],technique=BEGINNER_TECHNIQUES[key]||BEGINNER_TECHNIQUES[{'garlic-chop':'garlic','pepper-prep':'pepper','pepper-strips':'pepper','pepper-dice':'pepper'}[key]];
    const id='action-'+key;
    COOKING_SCHOOL_LESSONS.push({id,category,icon:'👩‍🍳',title:info.title,duration:'2-minute read',intro:info.steps.join(' · '),steps:CookIllustrations.imageSrc(key)?info.steps:(technique?.actions||info.steps),result:info.note,source:technique?.source?'Published technique reference':category==='Knife & prep skills'?'BDA · Peeling and chopping':'',url:technique?.source||(category==='Knife & prep skills'?'https://www.bda.uk.com/food-health/cooking-at-home/top-tips/correct-peeling-and-chopping-techniques.html':'')});
    SCHOOL_ILLUSTRATIONS[id]=[key];
  }
  let schoolFilter='Browse', schoolSearch='';
  // v0.16: groups reflect what a learner is trying to do. Published lesson texts and source URLs remain unchanged.
  const SCHOOL_GROUPS=[
    {name:'Getting started',icon:'🧺',description:'Get organised before turning on the hob.',ids:['before-you-cook']},
    {name:'Knife & prep skills',icon:'🔪',description:'Prepare vegetables and use basic tools safely.',ids:['knife-basics','chop-onions']},
    {name:'Hob & timings',icon:'🍝',description:'Understand pasta, rice and cooking times.',ids:['pasta','rice']},
    {name:'Baking & mixing',icon:'🥣',description:'Whisk, fold, knead and prepare baking tins.',ids:[]},
    {name:'Food preparation',icon:'🥚',description:'Simple food handling and preparation techniques.',ids:[]},
    {name:'Sauces & oils',icon:'🫒',description:'Make a sauce and choose oils for cooking.',ids:['white-sauce','choosing-oils']},
    {name:'Food safety & storage',icon:'🛡️',description:'Cook, store and handle food safely.',ids:['raw-food','temperatures','poultry','leftovers','date-labels','allergens']}
  ];
  const SCHOOL_FILTERS=['All',...SCHOOL_GROUPS.map(g=>g.name)];
  function schoolCategory(l){return SCHOOL_GROUPS.find(g=>g.ids.includes(l.id))?.name||l.category||'Getting started';}
  function matchedSchoolLessons(){
    const q=schoolSearch.trim().toLocaleLowerCase('en-GB');
    return COOKING_SCHOOL_LESSONS.filter(l=>(schoolFilter==='Browse'||schoolFilter==='All'||schoolCategory(l)===schoolFilter)&&(!q||[l.title,l.intro,schoolCategory(l),l.steps.join(' ')].join(' ').toLocaleLowerCase('en-GB').includes(q)));
  }
  function schoolLessonCard(l){return `<details class="school-lesson" id="lesson-${esc(l.id)}"><summary><span class="school-icon" aria-hidden="true">${l.icon}</span><span class="school-summary-main"><strong>${esc(l.title)}</strong><small>${esc(l.duration)}</small></span><span class="school-chevron" aria-hidden="true">⌄</span></summary><div class="school-lesson-body">${l.id.startsWith('action-')?'':'<p>'+esc(l.intro)+'</p>'}${CookIllustrations.render(SCHOOL_ILLUSTRATIONS[l.id]||[])}<h3>Try it step by step</h3><ol>${l.steps.map(v=>`<li>${esc(v)}</li>`).join('')}</ol><div class="school-outcome"><strong>What to look for</strong><p>${esc(l.result)}</p></div>${l.url?`<a class="school-source" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">Read the source: ${esc(l.source)} ↗</a>`:""}</div></details>`;}
  // Ingredient families make the large prep catalogue scannable on a phone.
  const SCHOOL_PREP_FAMILIES=[
    ['Knife basics',['knife-basics']],
    ['Onions',['onion-halves','onion-wedges','slice-onion','chop-onions','onion-grate']],
    ['Spring onions',['spring-onion']],
    ['Garlic',['garlic-peel','garlic-slice','garlic-chop','garlic','garlic-press','garlic-grate']],
    ['Potato cuts',['baking-potato-halves','baby-potato-halves','baby-potato-quarters','potato-wedges','potato-slices','potato-chunk-slices','potato-sticks','potato-prep','potato-grate']],
    ['Sweet potatoes',['sweet-potato-wedges','sweet-potato-dice']],
    ['Carrots',['peel-carrot','carrot-batons','carrot-slice','carrot-dice','carrot-grate']],
    ['Parsnips',['parsnip-batons','parsnip-half-moons','parsnip-dice']],
    ['Ginger',['ginger-grate']],
    ['Peppers',['pepper-stuffed-halves','pepper-prep','pepper-strips','pepper-dice','jarred-pepper-strips','jarred-pepper-dice']],
    ['Tomatoes',['tomato-halves','tomato-wedges','tomato-slice','tomato-dice','cherry-tomatoes-halved','cherry-tomato-quarters']],
    ['Cucumbers',['cucumber-sticks','cucumber-ribbons','cucumber-rounds','cucumber-half-moons','cucumber-quarter','cucumber-dice','cucumber-grate']],
    ['Courgettes',['courgette-halves','courgette-boats','courgette-flesh-chop','courgette-chunks','courgette-half-moons','courgette-dice','courgette-grate']],
    ['Aubergines',['aubergine-halves','aubergine-score','aubergine-rounds','aubergine-cube']],
    ['Mushrooms',['mushroom-halves','mushroom-slice','dice-mushrooms']],
    ['Chicken',['chicken-cutlets','chicken-crosswise','chicken-strips','chicken-cube','chicken-slice-cooked','cooked-chicken-dice','chicken-shred-cooked']],
    ['Beef',['beef-strips','beef-cubes','beef-shred-cooked','corned-beef-cubes']],
    ['Fish',['cod-fingers']],
    ['Pork',['pork-medallions','pork-cutlets','pork-strips','pork-cubes']],
    ['Lamb',['lamb-cutlets','lamb-strips','lamb-cubes']],
    ['Turkey',['turkey-cutlets','turkey-strips','turkey-cubes']],
    ['Bacon',['bacon-strips']],
    ['Ham',['ham-strips','ham-dice']],
    ['Mince',['meatball-shape']],
    ['Chorizo',['chorizo-slice','chorizo-dice']],
    ['Sausages',['sausage-pieces']],
    ['Apples',['apple-slice','apple-dice','apple-grate']],
    ['Bananas',['banana-peel','banana-slice','banana-mash']],
    ['Avocados',['avocado-prep']],
    ['Lemons & limes',['citrus-wedges','citrus-zest','citrus-juice']],
    ['Strawberries',['strawberry-halves','strawberry-quarters']],
    ['Peaches',['peach-slice']],
    ['Pears',['pear-cubes']],
    ['Apricots',['apricot-halves']],
    ['Mangoes',['mango-dice']],
    ['Peanuts',['peanuts-chop']],
    ['Kiwis',['kiwi-slice']],
    ['Olives',['olive-halves','olive-chop']],
    ['Artichokes',['artichoke-slice','artichoke-chop']],
    ['Cabbage',['cabbage-leaves','cabbage-shred','cabbage-chop','red-cabbage-shred']],
    ['Spinach',['spinach-chop']],
    ['Cheddar & hard cheese',['cheddar-slice','grate']],
    ['Halloumi',['halloumi-slice','halloumi-cubes']],
    ['Tofu',['tofu-cube']],
    ['Paneer & feta',['cube-paneer-or-feta']],
    ['Mozzarella',['mozzarella-slice','mozzarella-tear']],
    ['Butter',['butter-cubes']],
    ['Bread',['bread-slice','bread-cubes']],
    ['Tortillas',['tortilla-strips']],
    ['Boiled eggs',['boiled-egg-chop']],
    ['Broccoli',['broccoli-florets']],
    ['Cauliflower',['cauliflower-florets']],
    ['Butternut squash',['butternut-squash']],
    ['Leeks',['leeks-prep']],
    ['Celery',['celery-prep']],
    ['Kale',['kale-shred']],
    ['Lettuce',['romaine-shred']],
    ['Herbs',['herbs-chop']],
    ['Other leafy greens',['leafy-greens-shred']]
  ];
  function schoolPrepGroups(lessons){
    const remaining=new Set(lessons);
    const groups=SCHOOL_PREP_FAMILIES.map(([name,keys])=>{
      const matching=keys.map(key=>lessons.find(l=>l.id===key||l.id==='action-'+key)).filter(l=>l&&remaining.delete(l));
      return [name,matching];
    });
    groups.push(['Other vegetables & herbs',[...remaining]]);
    return groups.filter(([,items])=>items.length).map(([name,items])=>
      `<details class="school-subgroup${name==='Potato cuts'?' school-potato-cuts':''}"${schoolSearch.trim()?' open':''}><summary><strong>${esc(name)}</strong><small>${items.length} ${items.length===1?'skill':'skills'}</small><span aria-hidden="true">⌄</span></summary><div class="school-lessons">${items.map(schoolLessonCard).join('')}</div></details>`).join('');
  }
  function schoolResults(){
    if(schoolFilter==='Browse'&&!schoolSearch.trim()) return '';
    const lessons=matchedSchoolLessons();
    if(!lessons.length)return '<div class="empty-state"><h3>No lessons found</h3><p>Try another search or select All skills.</p></div>';
    return SCHOOL_GROUPS.map(group=>{
      const matching=lessons.filter(l=>schoolCategory(l)===group.name);
      if(!matching.length)return '';
      return `<section class="school-group" aria-label="${esc(group.name)}">${schoolFilter==='Browse'||schoolFilter==='All'?`<div class="school-group-heading"><h2>${esc(group.name)}</h2><span class="school-group-count">${matching.length} ${matching.length===1?'lesson':'lessons'}</span></div>`:''}${group.name==='Knife & prep skills'?schoolPrepGroups(matching):`<div class="school-lessons">${matching.map(schoolLessonCard).join('')}</div>`}</section>`;
    }).join('');
  }
  function schoolCountText(){
    if(schoolFilter==='Browse'&&!schoolSearch.trim())return 'Choose a category or search for a skill.';
    const n=matchedSchoolLessons().length;
    return n+' '+(n===1?'lesson':'lessons');
  }
  function schoolCategories(){return `<div class="school-category-grid"><button class="school-category ${schoolFilter==='All'?'active':''}" type="button" data-action="school-filter" data-filter="All" aria-pressed="${schoolFilter==='All'}"><span class="school-category-icon">📚</span><strong>All skills</strong><small>${COOKING_SCHOOL_LESSONS.length} lessons</small></button>${SCHOOL_GROUPS.map(group=>{const count=COOKING_SCHOOL_LESSONS.filter(l=>schoolCategory(l)===group.name).length;return `<button type="button" class="school-category ${schoolFilter===group.name?'active':''}" data-action="school-filter" data-filter="${esc(group.name)}" aria-pressed="${schoolFilter===group.name}"><span class="school-category-icon">${group.icon}</span><strong>${esc(group.name)}</strong><small>${count} ${count===1?'lesson':'lessons'}</small></button>`}).join('')}</div>`;}
  function schoolCategoryChooser(){
    const initial=schoolFilter==='Browse'&&!schoolSearch.trim();
    const name=schoolFilter==='All'?'All skills':schoolFilter==='Browse'?'All categories':schoolFilter;
    return `<details class="school-category-chooser" id="school-category-chooser"${initial?' open':''}><summary><strong>${initial?'Browse skills':esc(name)}</strong><span>${initial?'Choose a category':'Change category'}</span></summary>${schoolCategories()}</details>`;
  }
  function renderSchool(){
    return `${pageHead('','Cooking School','Find a skill and follow the illustrated guidance.')}
      <div class="school-controls"><label class="search-box">${ic('search')}<input id="school-search" aria-label="Search Cooking School lessons" type="search" placeholder="${schoolFilter==='Browse'||schoolFilter==='All'?'Search skills or ingredients':'Search this category'}" value="${esc(schoolSearch)}"></label></div>
      <div id="school-category-controls">${schoolCategoryChooser()}</div>
      <div class="school-count" id="school-count" aria-live="polite">${schoolCountText()}</div>
      <div id="school-results">${schoolResults()}</div>
      <div class="school-disclaimer"><strong>Sources, not guesses.</strong> Lessons link to published guidance where available. Follow the recipe’s food-safety checks. Cooking results vary by equipment and ingredients. Check the food packaging and any allergy advice relevant to your household. This library does not certify food as safe or replace in-person tuition.</div>`;
  }
  function updateSchoolResults(){
    const el=document.getElementById('school-results');if(!el)return;
    el.innerHTML=schoolResults();
    const c=document.getElementById('school-count');if(c)c.textContent=schoolCountText();
  }
  const recipePreferenceCategories=['Chicken','Lamb','Beef','Pork','Fish','Vegetarian','Vegan'];
  const personPrefs=name=>Object.hasOwn(state.foodPreferences||{},name)?state.foodPreferences[name]||{}:{};
  let homeDiners=state.members.slice(0,1), homeDinersChosen=false;
  const chosenDiners=()=>state.members.filter(name=>homeDiners.includes(name));
  function homeTodayDashboard(today,todayMeals,findRecipe){
    const slots=slotsForDay(today);
    const lists=shoppingByMeal();
    const todayKeys=new Set(lists.filter(entry=>slots.includes(entry.meal.day)).flatMap(entry=>entry.items.filter(item=>item.qty>.001).map(item=>item.key)));
    const pending=shoppingTotal(),bought=shoppingDone();
    // Keep completed meals in the planner for pantry corrections, but not on Home's active meal list.
    const remainingMeals=todayMeals.filter(({day})=>!state.cooked?.[day]);
    const mealRows=remainingMeals.map(({day,meal,recipe:r})=>{
      const progress=state.cookAlong?.[day+'|'+r.id];
      const missing=lists.find(entry=>entry.meal.day===day)?.items.filter(item=>item.qty>.001).length||0;
      const resume=progress?.step>0&&Number(progress.portions)===meal.servings;
      return `<article class="home-today-meal"><button type="button" class="home-today-recipe" data-action="plan-open" data-id="${esc(r.id)}" data-day="${esc(day)}"><span class="mini-art theme-${r.theme}" aria-hidden="true">${r.emoji}${recipeCardPhoto(r.id)}</span><span class="home-today-copy"><small>${slotType(day)}</small><strong>${esc(r.title)}</strong><span>${recipeDuration(r)} · ${meal.servings} portion${meal.servings===1?'':'s'}</span></span>${ic('arrow')}</button>
      ${missing?btn(missing+' shopping item'+(missing===1?'':'s')+' still needed →','plan-shopping',`data-day="${esc(day)}"`,'btn btn-sm'):''}
      ${r.withdrawn?'<p class="home-missing">Recipe withdrawn. Choose another meal in your plan.</p>':btn(resume?'Resume Cook Along':'Start Cook Along','guide-start',`data-id="${esc(r.id)}" data-day="${esc(day)}"`,'btn btn-primary home-cook-button')}</article>`;
    }).join('');
    return `<section class="home-dashboard" aria-labelledby="home-today-title"><div class="home-dashboard-title"><h1 class="garden-title garden-home" id="home-today-title">Your kitchen today</h1><p>${esc(calendarDayLabel(today))}</p></div>
      <div class="home-today-panel"><div class="home-today-heading"><h2>Today’s meals</h2>${todayMeals.length?btn('View plan','home-today-plan','','btn btn-sm'):''}</div>
      ${remainingMeals.length?mealRows:todayMeals.length?`<p>✓ All planned meals for today are cooked.</p>`: `<p>No meals planned for today.</p>${findRecipe}${btn(ic('calendar')+' Plan today’s meals','home-today-plan')}`}</div>
      <section class="home-tasks" aria-label="Shopping and pantry tasks"><h2>Shopping</h2>${pending?`<button class="home-task" type="button" data-action="home-shopping" data-view="buy"><span class="home-task-icon">${ic('cart')}</span><span><strong>Shopping still to do</strong><small>${pending} item${pending===1?'':'s'} left to buy for your list${todayKeys.size?' · '+todayKeys.size+' for today’s meals':''}</small></span>${ic('arrow')}</button>`:`<button class="home-task" type="button" data-action="home-shopping" data-view="buy"><span class="home-task-icon">${ic('cart')}</span><span><strong>No items to buy</strong><small>Open your shopping list</small></span>${ic('arrow')}</button>`}
      ${bought?`<button class="home-task" type="button" data-action="home-put-away"><span class="home-task-icon">${ic('pantry')}</span><span><strong>Put shopping away</strong><small>${bought} bought item${bought===1?'':'s'} to review and add to Pantry</small></span>${ic('arrow')}</button>`:''}</section>
    </section>`;
  }
  function homeDinnerIdeas(){
    const planned=new Set(Object.values(state.plan||{}).map(meal=>meal.id));
    const candidates=dinnerIdeas(suggestedRecipes()).filter(info=>dinnerRank(info.recipe)===0&&!planned.has(info.recipe.id));
    const picks=candidates.slice(0,3);
    return `<section class="home-dinner-ideas" aria-labelledby="home-dinner-title"><div class="home-today-heading"><h2 id="home-dinner-title">Dinner ideas</h2>${btn('See more','home-dinner-more','','btn btn-sm')}</div>${picks.length?picks.map(({recipe:r,missing,portions})=>`<button type="button" class="home-dinner-card" data-action="recipe" data-id="${esc(r.id)}"><span class="mini-art theme-${r.theme}" aria-hidden="true">${r.emoji}${recipeCardPhoto(r.id)}</span><span><strong>${esc(r.title)}</strong><small>${recipeDuration(r)} · ${missing.length?missing.length+' ingredient'+(missing.length===1?'':'s')+' to buy':'Recorded stock covers this'}</small></span>${ic('arrow')}</button>`).join(''):'<p>No dinner ideas match your current restrictions. Check your recipe filters and appliance settings.</p>'}<p class="home-ideas-note">Based on your recorded pantry, ingredient exclusions and enabled appliance filter. Check freshness before cooking.</p></section>`;
  }
  function renderHome(){
    const today=orderedDays()[0];
    const todayMeals=slotsForDay(today).map(day=>({day,meal:state.plan[day],recipe:recipeById(state.plan[day]?.id)})).filter(entry=>entry.meal&&entry.recipe);
    const findRecipe=btn(ic('search')+' Find a recipe '+ic('arrow'),'go-recipes','','btn btn-primary');
    return `<div class="home-preview simple-home">
      ${homeTodayDashboard(today,todayMeals,findRecipe)}
      ${homeDinnerIdeas()}
      <section aria-label="Kitchen shortcuts">
        <div class="home-start-actions">
          ${btn(ic('book')+' Browse recipes '+ic('arrow'),'go-recipes')}
          ${btn(ic('pantry')+' Use my pantry '+ic('arrow'),'go-pantry')}
        </div>
        <details class="home-diners"><summary>Who’s eating? <strong>${esc(chosenDiners().length===1&&chosenDiners()[0]===state.members[0]?'Just me':chosenDiners().length+' people')}</strong></summary>
          <div class="home-diner-options">${btn('Just me','home-diners-me','','btn btn-sm')}${btn('Everyone','home-diners-all','','btn btn-sm')}
            ${state.members.map((name,index)=>`<label><input type="checkbox" data-home-diner="${index}" ${homeDiners.includes(name)?'checked':''}> ${esc(name)}</label>`).join('')}
            ${btn('Edit food preferences','home-food-preferences','','btn btn-plain btn-sm')}
          </div></details>
      </section>
      <section class="home-welcome" aria-labelledby="home-preview-title">
        <h2 id="home-preview-title">New to the kitchen?</h2>
        <details class="simple-extra home-help"><summary>How the app works &amp; food waste tips</summary><p>Browse breakfast, lunch and dinner ideas, or search for an ingredient you want to use up. Keep your <strong>Pantry</strong> up to date and tap <strong>Cook with what’s in my pantry</strong> to find meals you can make now or with one or two more ingredients.</p>
        <p>Plan a meal or a whole week and choose your portions. Your <strong>Shopping List</strong> checks the amounts saved in Pantry. If dinner needs three peppers and you already have two, the list shows one to buy. Estimated recipe costs cover the ingredients used, rather than the full packs you may need to buy.</p>
        <img class="home-welcome-illustration" src="assets/techniques/slice-onion.webp" alt="Illustrated Cook Along tip for slicing an onion. Halve a peeled onion, flat side down. Use a claw grip to slice thin half moons." width="512" height="512" loading="lazy">
        <p>When you’re ready, choose <strong>Start Cook Along</strong> from a recipe. <strong>Get Ready</strong> shows what to prep and which equipment to get out. <strong>Cook Along</strong> takes you through each task, with illustrations, timers and tips on what to look for as you cook.</p>
        <p class="home-food-waste"><strong>Less waste, lower shopping bills.</strong> Keeping the quantities in your Pantry accurate and up to date helps you plan meals around food you already have, buy only what you need and use up food before it goes to waste. This can help reduce your grocery bills as well as food waste. In 2022, households accounted for 60% of the estimated 1.05 billion tonnes of food waste from homes, food service and retail worldwide, according to the <a href="https://www.unep.org/resources/publication/food-waste-index-report-2024" target="_blank" rel="noopener noreferrer">UNEP Food Waste Index</a>.</p></details>
      </section>
    </div>`;
  }
  function updateHomeDiners(names){
    homeDiners=names.length?names:state.members.slice(0,1);
    homeDinersChosen=true;
    render();
    document.querySelector('.home-diners')?.setAttribute('open','');
  }
  function renderFoodPreferences(){
    return `<div class="setting-block"><h3 id="food-preferences-title">Food preferences</h3>
      <p>Save recipe preferences for each person on this device.</p>
      ${state.members.map((name,index)=>{
        const preferences=personPrefs(name);
        return `<details class="food-preferences"><summary>${esc(name)}</summary>
          <form class="food-preferences-form" data-person="${index}">
            <label>Diet <select name="diet">${['Any','Vegetarian','Vegan'].map(diet=>`<option ${preferences.diet===diet?'selected':''}>${diet}</option>`).join('')}</select></label>
            <fieldset><legend>Favourite recipe types</legend>${recipePreferenceCategories.map(category=>`<label><input type="checkbox" name="likes" value="${category}" ${Array.isArray(preferences.likes)&&preferences.likes.includes(category)?'checked':''}> ${category}</label>`).join('')}</fieldset>
            <label>Ingredients to avoid <input class="text-field" name="avoid" value="${esc(preferences.avoid)}" placeholder="e.g. mushrooms, prawns" maxlength="160"></label>
            <button class="btn btn-primary" type="submit">Save preferences</button>
          </form></details>`;
      }).join('')}</div>`;
  }
  const RECIPE_MEAL_TABS=['Breakfast','Lunch','Dinner'];
  const RECIPE_PROTEIN_TABS=['Chicken','Beef','Pork','Lamb','Turkey','Fish','Vegetarian','Vegan'];
  const RECIPE_SHORTCUTS=['All',...RECIPE_MEAL_TABS,'Drinks'];
  const DRINK_TABS=['Smoothies','Milkshakes','Mocktails'];
  const RECIPE_COLLECTION_TABS=['Everyday Meals','English Favourites','Sunday Roasts','Curry','Slow Cooker','Bakery'];
  const ACCOMPANIMENT_TABS=['Sauces','Dips','Dressings'];
  const RECIPE_GROUPS=[
    ['Main ingredient or diet',RECIPE_PROTEIN_TABS],
    ['Collections',RECIPE_COLLECTION_TABS],
    ['Quick filters',['Quick','Budget','New to test','Favourites']],
    ['Sauces, dips and dressings',ACCOMPANIMENT_TABS],
    ['Drinks',DRINK_TABS]
  ];
  const RECIPE_ALTERNATIVE_TABS=[[...RECIPE_MEAL_TABS,...ACCOMPANIMENT_TABS,'Drinks',...DRINK_TABS],RECIPE_PROTEIN_TABS,RECIPE_COLLECTION_TABS];
  function recipeTabLabel(tab){
    return {Curry:'Curries',Family:'Family picks',Budget:`Budget (under £${BUDGET_LIMIT_PER_PERSON.toFixed(2)} per person)`}[tab]||tab;
  }
  function mealSection(r){return r.mealType||'Dinner';}
  function categoryMatch(r,category){
    if(category==='Vegetarian')return mealSection(r)!=='Bakery'&&(r.category==='Vegetarian'||r.category==='Vegan'||r.tags.includes('Vegan'));
    if(category==='Turkey')return r.category==='Turkey'||r.tags.includes('Turkey');
    if(category==='Vegan')return r.category==='Vegan'||r.tags.includes('Vegan');
    return r.category===category;
  }
  // Ingredient handling is guidance for preparation, not a separate shopping item.
  function preparationHint(r,i){
    const key=i[0],name=i[1].toLowerCase();
    if(r.prep?.[key])return r.prep[key];
    if(key==='onion'||name.includes('onion'))return 'Peel; dice finely for sauces, or slice for roasting and stir-fries as the method describes.';
    if(name.includes('garlic'))return 'Peel and crush or finely chop; add when the recipe says to avoid burning.';
    if(name.includes('halloumi'))return 'Take out of the pack, pat dry with clean kitchen paper and cut into even slices or cubes as the method directs.';
    if(name.includes('couscous'))return 'Measure into a heatproof bowl, then follow the packet for the amount of freshly boiled liquid and standing time. Fluff with a fork.';
    if(name.includes('courgette'))return 'Wash, trim the ends, then slice into even half-moons or chunks of the size in the recipe.';
    if(name.includes('aubergine'))return 'Wash, trim the stalk and dice into similar-sized cubes so they cook evenly.';
    if(name.includes('cauliflower'))return 'Remove outer leaves; separate into even florets, then wash and drain.';
    if(name.includes('tofu'))return 'Drain the tofu, pat it dry and cut into even cubes or strips as the method directs.';
    if(name.includes('paneer'))return 'Remove from the pack and cut into similar-sized cubes; check the pack for storage instructions.';
    if(name.includes('fresh parsley')||name.includes('fresh coriander')||name.includes('fresh mint'))return 'Rinse, dry gently, then pick the leaves and chop as the method describes.';
    if(name.includes('pepper')&&!name.includes('paprika'))return 'Wash; remove core and seeds; slice or dice as directed.';
    if(name.includes('carrot'))return 'Wash or peel and cut into small even pieces.';
    if(name.includes('potato'))return 'Wash or peel, then cut to the size described in the method.';
    if(name.includes('mushroom'))return 'Wipe clean and slice into even pieces.';
    if(name.includes('ginger'))return 'Peel and finely grate or chop.';
    if(name.includes('spinach'))return 'Check for grit, wash if needed and drain.';
    if(name.includes('lime')||name.includes('lemon'))return 'Wash; zest or juice as directed in the method.';
    if(name.includes('bean')||name.includes('chickpea'))return 'If canned and ready-cooked, drain and rinse unless the recipe states otherwise.';
    if(name.includes('rice'))return 'Measure dry rice; follow the packet for rinsing and cooking.';
    if(name.includes('pasta')||name.includes('noodle'))return 'Measure dry; cook according to its packet unless the method specifies a shorter time.';
    if(name.includes('chicken'))return 'Keep refrigerated while you prepare the other ingredients; take it out when ready to cut and cook. Never wash raw chicken.';
    if(name.includes('mince'))return 'Prepare vegetables first; take mince from the fridge when the pan is ready. Break it up as it browns and cook thoroughly.';
    if(name.includes('tomato')&&!name.includes('purée')&&!name.includes('passata')&&!name.includes('tinned')&&!name.includes('canned'))return 'Wash and dice or halve as required by the method.';
    if(name.includes('oil'))return 'Measure before adding to the pan; heat as directed.';
    if(name.includes('spice')||name.includes('cumin')||name.includes('paprika')||name.includes('basil')||name.includes('oregano')||name.includes('herb'))return 'Measure into a small dish before starting.';
    if(name.includes('stock'))return 'Prepare to the amount and strength on the stock product label.';
    if(name.includes('cheese'))return 'Grate or dice if the cooking method calls for it.';
    return 'Measure and check the pack; follow the recipe method for preparation.';
  }
  // Keep buying advice separate from stock keys, quantities and recipe search.
  const meatCuts = new Map([
    ['pork-strips', ['Pork stir-fry strips or boneless pork loin steaks', 'Ready-cut pork stir-fry strips save prep. If buying boneless pork loin steaks, slice across the muscle fibres into strips about 5 mm thick.']],
    ['beef-strips', ['Beef stir-fry strips or rump steak', 'Choose ready-cut beef stir-fry strips or slice rump steak thinly across the muscle fibres. Stewing beef needs longer to soften.']],
    ['diced-beef', ['Diced stewing beef or braising steak (chuck)', 'Look for diced stewing beef or ask the butcher for chuck steak to cut up at home.']],
    ['diced-lamb', ['Diced boneless lamb shoulder', 'Choose diced lamb shoulder or buy boneless shoulder to dice at home. The weight shown is for meat off the bone.']],
    ['pork-chops', ['Boneless pork loin chops', 'Look for boneless pork loin chops of a similar thickness so they cook evenly.']],
    ['pork-tenderloin', ['Pork fillet (tenderloin)', 'UK packs often say “pork fillet”. This is the long, narrow tenderloin. A pork loin roasting joint is a different cut.']],
    ['chicken-thighs', ['Boneless skinless chicken thigh fillets', 'Choose chicken thigh fillets with the skin and bones removed.']],
    ['chicken', ['Boneless skinless chicken breasts', 'Choose boneless, skinless chicken breast fillets.']],
    ['chicken-breast', ['Boneless skinless chicken breasts', 'Choose boneless, skinless chicken breast fillets.']],
    ['lamb-leg-steak', ['Boneless lamb leg steaks', 'Choose boneless lamb leg steaks for this recipe.']],
  ]);
  function meatBuyingTip(i){
    const cut=meatCuts.get(i[0]);
    if(!cut || /boneless.*skinless|skinless.*boneless|boneless.*(?:leg steak|loin chop)/i.test(i[1]))return '';
    return '<div class="prepared-tip"><strong>What to buy</strong> '+esc(cut[1])+'</div>';
  }
  function meatShopName(id,name){
    if(id==='lamb-leg-steak' && /^diced/i.test(name))return 'Boneless lamb leg steaks for dicing';
    return meatCuts.get(id)?.[0] || name;
  }
  function preparedIngredient(r,i,portions){
    const amount=recipeItemAmount(r,i,portions);
    const {household}=r;
    const forMeat=household?.meatIngredients?.includes(i[0]);
    const forVegetarian=household?.vegetarianIngredients?.includes(i[0]);
    const perPerson=recipeItemMeasure(r,i,forMeat?portions/household.meat:forVegetarian?portions/household.vegetarian:1);
    const label=forMeat?'meat portion':forVegetarian?'vegetarian portion':'person';
    const reference=window.CookRecipePageData.personIngredientText(r,i,perPerson,label);
    const per=Number(portions)===1||household?.separate||household?.source?.fixedBatch||r.ingredientRoundUp?.[i[0]]?'':`<div class="prepared-person">${esc(reference)}</div>`;
    return `<li class="prepared-ingredient"><div class="prepared-name"><strong>${esc(i[1])}</strong><span>${amount}</span></div>${per}${meatBuyingTip(i)}<div class="prepared-tip">Prep: ${esc(scaledInstruction(prepNoteForStart(r,i),r,portions))}</div>${CookIllustrations.render(recipePrepIllustrationKeys(r,i))}</li>`;
  }
  function matchesRecipeTab(recipe,tab,picker){
    if(tab==='All')return true;
    if(tab==='Budget')return isBudgetRecipe(recipe);
    if(RECIPE_MEAL_TABS.includes(tab)||tab==='Bakery')return mealSection(recipe)===tab;
    if(RECIPE_PROTEIN_TABS.includes(tab))return categoryMatch(recipe,tab);
    if(tab==='Quick'&&(picker||(state.useApplianceFilter&&Array.isArray(state.appliances))))return recipe.time<=30;
    if(tab==='Family')return [recipe.id,recipe.id.split('~')[0]].some(id=>votedCount(id)>0||state.feedback?.[id]?.verdict==='yes');
    return recipe.tags.includes(tab);
  }
  function recipesForKitchen(recipes){
    if(!state.useApplianceFilter||!Array.isArray(state.appliances))return recipes;
    return recipes.map(recipe=>applianceProfile.match(recipe,state.appliances)).filter(Boolean);
  }
  function recipesInTab(tab,picker=false,kitchen){
    if(tab==='Favourites'){
      const saved=state.favorites.map(recipeById).filter(recipe=>recipe&&!recipe.withdrawn);
      return state.useApplianceFilter&&Array.isArray(state.appliances)
        ?saved.filter(recipe=>applianceProfile.supports(recipe,state.appliances)):saved;
    }
    const recipes=kitchen??recipesForKitchen(RECIPES);
    return tab==='All'?recipes:recipes.filter(recipe=>matchesRecipeTab(recipe,tab,picker));
  }
  function recipesInSelectedTabs(tabs=selectedRecipeTabs,picker=false){
    const source=tabs.has('Favourites')?'Favourites':'All';
    // Options in a group are alternatives. A recipe must match every selected group.
    const alternatives=new Map();
    for(const tab of tabs){
      if(tab===source)continue;
      const group=RECIPE_ALTERNATIVE_TABS.find(options=>options.includes(tab))||tab;
      if(!alternatives.has(group))alternatives.set(group,[]);
      alternatives.get(group).push(tab);
    }
    const groups=[...alternatives.values()];
    const matches=recipesInTab(source,picker).filter(recipe=>{
      return recipeAllowedByExclusions(recipe)&&groups.every(group=>group.some(tab=>matchesRecipeTab(recipe,tab,picker)));
    });
    // Prioritise dinners in Budget's default order, keeping catalogue order within each group.
    if(tabs.has('Budget')){
      const order=['Dinner','Lunch','Breakfast','Bakery'];
      const rank=recipe=>{const index=order.indexOf(mealSection(recipe));return index===-1?order.length:index;};
      matches.sort((a,b)=>rank(a)-rank(b));
    }
    return matches;
  }
  function isRecipeTabSelected(tabs,tab){
    return tab==='All'?tabs.size===0:tabs.has(tab);
  }
  function toggleRecipeTab(tabs,tab){
    if(DRINK_TABS.includes(tab))tabs.delete('Drinks');
    if(tab==='Drinks')for(const key of DRINK_TABS)tabs.delete(key);
    if(tab==='All')tabs.clear();
    else if(tabs.has(tab))tabs.delete(tab);
    else tabs.add(tab);
  }
  function updateCategoryControls(id,tabs,action){
    const region=document.getElementById(id);
    for(const button of region.closest('.recipe-categories').querySelectorAll('[data-filter].recipe-category-button')){
      const active=isRecipeTabSelected(tabs,button.dataset.filter);
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
      const check=button.querySelector('.recipe-category-check');
      if(check)check.hidden=!active;
      const label=recipeTabLabel(button.dataset.filter);
      const count=recipesInTab(button.dataset.filter,action==='picker-filter').filter(recipeAllowedByExclusions).length;
      const text=button.querySelector('.recipe-category-label');
      if(text)text.textContent=label+' · '+count;
      button.setAttribute('aria-label',label+', '+count+' '+(count===1?'recipe':'recipes'));
    }
    region.innerHTML=selectedCategoryButtons(tabs,action);
  }
  function drinkTabs(){
    if(!['Drinks',...DRINK_TABS].some(k=>selectedRecipeTabs.has(k)))return '';
    return '<div class="drink-tabs" role="group" aria-label="Choose a drink category">'+['Drinks',...DRINK_TABS].map(k=>'<button type="button" class="recipe-category-button '+(selectedRecipeTabs.has(k)?'active':'')+'" data-action="drink-tab" data-tab="'+k+'" aria-pressed="'+selectedRecipeTabs.has(k)+'">'+(k==='Drinks'?'All drinks':k)+' · '+recipesInTab(k).filter(recipeAllowedByExclusions).length+'</button>').join('')+'</div>';
  }
  function updateRecipeFilters(){
    const tabs=document.getElementById('drink-menu');
    if(tabs)tabs.innerHTML=drinkTabs();
    updateCategoryControls('recipe-active-categories',selectedRecipeTabs,'filter');
    document.getElementById('recipe-results').innerHTML=recipeResults();
  }
  function recipeStencil(r){
    const ids=r.ingredients.map(i=>i[0]).join(' ');
    return /lemon|lime|orange/.test(ids)?'lemon':/tomato/.test(ids)?'tomato':'home';
  }
  function applianceCount(n){return n+' appliance'+(n===1?'':'s')+' selected';}
  function kitchenIcon(key){
    const paths={
      hob:'M3 4H29V28H3Z M11 11a2.5 2.5 0 1 0 0 .1M24 11a3 3 0 1 0 0 .1M13 21a3.5 3.5 0 1 0 0 .1M25 21a2.5 2.5 0 1 0 0 .1',
      oven:'M4 3H28V29H4ZM4 10H28M9 14H23V24H9ZM9 6h1m5 0h1m5 0h1',
      air:'M5 15Q5 3 12 3H20Q27 3 27 15L25 26Q25 29 21 29H11Q7 29 7 26ZM5 15H27M18 9a2 2 0 1 0 0 .1M14 16H18V24H14Z',
      microwave:'M2 6H30V26H2ZM6 10H21V22H6ZM25 11h1m-1 5h1m-1 5h1',
      toaster:'M4 28V15Q4 11 9 11H23Q28 11 28 15V28ZM9 11V8C4 2 28 2 23 8V11M9 17H23M10 22h1',
      kettle:'M8 27L12 9H22L26 27ZM10 14L3 9L9 21M22 10Q34 8 25 22M12 5H21M16 13V21',
      grill:'M3 4H29V28H3ZM7 9l3 4 3-4 3 4 3-4 3 4 3-4M7 21H25',
      pressure:'M5 9H27V24Q27 29 22 29H10Q5 29 5 24ZM3 9H29M8 5H24M12 14H20V21H12Z',
      slow:'M5 13H27V22Q27 28 20 28H12Q5 28 5 22ZM1 15H5M27 15H31M6 12Q16 2 26 12M14 5H18M18 20a2 2 0 1 0 0 .1'
    };
    return '<svg class="kitchen-icon" aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="'+(paths[key]||paths.oven)+'"/></svg>';
  }
  function applianceCards(recipe,required){
    const jobs={};
    const add=(key,item)=>{if(item)(jobs[key]??=[]).push(item);};
    const has=id=>recipe.ingredients.some(i=>i[0]===id);
    const b=recipe.breakfast, roast=recipe.sundayRoast;
    if(recipe.yorkshireBase)add('oven','Yorkshire puddings');
    if(roast){
      if(has('whole-roast-chicken'))add('oven','chicken');
      if(has('beef-roasting-joint'))add('oven','beef');
      if(has('vegetarian-roast-portions'))add('oven','vegetarian roast');
      for(const [id,label] of [['carrots','carrots'],['parsnips','parsnips'],['yorkshire-puddings','Yorkshires'],['pigs-in-blankets','pigs in blankets'],['cauliflower-cheese','cauliflower cheese'],['sage-onion-stuffing','stuffing']])if(has(id))add('oven',label);
      if(roast.mask&1){add('hob','parboil potatoes');add(roast.airPotatoes?'air':'oven','crisp roast potatoes');}
      if(roast.mask&2)add('hob','mash');
      if(has('gravy-granules'))add('hob','gravy');
      for(const [id,label] of [['frozen-peas','peas'],['broccoli','broccoli']])if(has(id))add(roast.microwaveGreens?'microwave':'hob',label);
    }else if(b&&b.base!=='breakfast-steel-cut-oats'){
      if(has('pork-sausages'))add(b.method==='air'?'air':b.method==='hob'?'hob':'oven','sausages');
      if(has('vegetarian-sausages'))add(recipe.household?.vegetarian?'hob':b.method==='air'?'air':'oven','vegetarian sausages');
      if(has('back-bacon'))add(['air','oven-air'].includes(b.method)?'air':b.method==='bacon-oven'?'oven':'hob','bacon');
      for(const id of ['eggs','mushrooms','tomatoes','baked-beans'])if(has(id))add('hob',id==='baked-beans'?'beans':id);
      if(has('baked-beans'))add('hob','toast');
      if(has('bread-rolls')||has('english-muffins'))add('grill',has('bread-rolls')?'rolls':'muffins');
    }
    return '<ul class="cook-appliances">'+required.map(key=>{
      const detail=jobs[key]?.join(', ')||'';
      const missing=Array.isArray(state.appliances)&&!state.appliances.includes(key);
      return '<li>'+kitchenIcon(key)+'<div><strong>'+esc(applianceNames([key]))+'</strong>'+(detail?'<span>'+esc(detail[0].toUpperCase()+detail.slice(1))+'</span>':'')+'</div>'+(missing?'<span class="kitchen-warning" aria-label="Missing">!</span>':Array.isArray(state.appliances)?'<span class="kitchen-check" aria-hidden="true">✓</span>':'')+'</li>';
    }).join('')+'</ul>';
  }
  function renderApplianceSetup(isSettings=false,inRecipe=false){
    const selected=Array.isArray(state.appliances)?state.appliances:[];
    const illustrated=['hob','oven','air','microwave','slow'];
    const input=key=>`<input type="checkbox" name="appliance" value="${key}" ${selected.includes(key)?'checked':''}>`;
    const fields=`<p>${inRecipe?'Select all you can use together. You can pick the hob, oven and air fryer at the same time.':'Tap the appliances you have. If your cooker has an oven and a hob, select both.'}</p>
      <fieldset><legend>Appliances in your kitchen</legend>
        <div class="kitchen-scene">
          <img src="kitchen.webp" width="1536" height="1024" alt="">
          ${applianceProfile.options.filter(([key])=>illustrated.includes(key)).map(([key,label])=>`<label class="kitchen-spot spot-${key}">${input(key)}<span>${label}</span></label>`).join('')}
        </div>
        <div class="kitchen-appliance-grid">${applianceProfile.options.filter(([key])=>!illustrated.includes(key)).map(([key,label])=>`<label class="kitchen-appliance-tile">
          ${kitchenIcon(key)}
          <span>${label}</span>${input(key)}
        </label>`).join('')}</div>
      </fieldset>
      <output class="appliance-count" aria-live="polite">${applianceCount(selected.length)}</output>
       ${inRecipe?'':'<p>Leave every box unticked to see meals you can make without cooking.</p>'}
      <div class="appliance-actions">
        ${btn('Save appliances','appliance-save','','btn btn-primary')}
        ${isSettings||inRecipe?'':btn('Skip for now','appliance-skip')}
      </div>`;
    if(isSettings||inRecipe)return `<div class="appliance-setup">${fields}</div>`;
    return `<section class="setting-block appliance-setup" aria-labelledby="appliance-title">
      <h2 class="garden-title garden-settings" id="appliance-title" tabindex="-1">What’s in your kitchen?</h2>
      ${fields}
      <p>You can change your choices in Settings at any time.</p>
    </section>`;
  }
  function renderApplianceFilter(){
    if(!Array.isArray(state.appliances))return '';
    const label=state.useApplianceFilter?'Show all recipes':'Show recipes for my appliances';
    return `<div class="appliance-filter"><span>${state.useApplianceFilter?'Showing recipes for your appliances':'Showing all recipes'}</span>${btn(label,'appliance-toggle','','btn btn-sm')}</div>`;
  }
  function renderRecipeCategories(picker=false) {
    const selected=picker?selectedPickerTabs:selectedRecipeTabs;
    const action=picker?'picker-filter':'filter';
    const kitchen=recipesForKitchen(RECIPES);
    const categoryButton=tab=>{
      const label=recipeTabLabel(tab);
      const count=recipesInTab(tab,picker,kitchen).filter(recipeAllowedByExclusions).length;
      const active=isRecipeTabSelected(selected,tab);
      const check=tab==='All'?'':`<span class="recipe-category-check" aria-hidden="true" ${active?'':'hidden'}>✓ </span>`;
      return `<button type="button" class="recipe-category-button ${active?'active':''}" data-action="${action}" data-filter="${esc(tab)}" aria-pressed="${active}" aria-label="${esc(label)}, ${count} ${count===1?'recipe':'recipes'}"> ${check}<span class="recipe-category-label">${esc(label)} · ${count}</span></button>`;
    };
    const shortcuts=`<div class="recipe-category-shortcuts">${RECIPE_SHORTCUTS.map(categoryButton).join('')}</div>`;
    return `<div class="recipe-categories" role="group" aria-label="${picker?'Filter meals':'Recipe categories'}">
      ${shortcuts}
      <div id="${picker?'picker':'recipe'}-active-categories" class="recipe-selected-categories" role="group" aria-label="Selected categories">${selectedCategoryButtons(selected,action)}</div>
      <details class="recipe-category-browser">
        <summary>${picker?'Browse categories':'Filter and sort recipes'}<span class="recipe-exclusions-summary">${exclusionSummary()}</span></summary>
        ${renderIngredientExclusions(picker)}
        <div class="recipe-category-groups">${RECIPE_GROUPS.map(([title,tabs])=>{
          const options=picker&&title==='Quick filters'?[...tabs,'Family']:tabs;
          return `<fieldset><legend>${title}</legend><div class="recipe-category-options">${options.map(categoryButton).join('')}</div></fieldset>`;
        }).join('')}</div>
        ${picker?'':renderApplianceFilter()+renderNutritionSort()+`<details class="simple-extra recipe-cost-info"><summary>About estimated costs</summary>${estimatedCostNote()}</details>`}
      </details>
    </div>`;
  }
  function selectedCategoryButtons(tabs,action) {
    return [...tabs].map(tab=>{
      const label=recipeTabLabel(tab);
      return `<button type="button" class="recipe-selected-category" data-action="remove-${action}" data-filter="${esc(tab)}" aria-label="Remove ${esc(label)} filter">${esc(label)} <span aria-hidden="true">×</span></button>`;
    }).join('')+(tabs.size>1?`<button type="button" class="recipe-selected-category clear-categories" data-action="clear-${action}-categories">Clear categories</button>`:'');
  }
  function focusCategoryAfterRemoval(region) {
    const scope=region.closest('.recipe-categories');
    const focusTarget=region.querySelector('button')||scope.querySelector('.recipe-category-browser summary');
    focusTarget?.focus({preventScroll:true});
  }
  function recipeMatchesSearch(recipe,query){
    if(!query)return true;
    return [recipe.title,recipe.description,recipe.category,...displayRecipeTags(recipe),...recipe.ingredients.map(ingredient=>ingredient[1])]
      .join(' ').toLocaleLowerCase('en-GB').includes(query);
  }
  function recipeHasIngredient(recipe,term){
    // A search for chicken or beef should match meat, while still allowing an explicit search for its stock.
    return recipe.ingredients.some(([key,name])=>key!==term+'-stock'&&name.toLocaleLowerCase('en-GB').includes(term));
  }
  function recipeIngredientTerms(query){
    const terms=query.split(/[,+&]|\s+and\s+/).map(term=>term.trim()).filter(Boolean);
    if(terms.length<2)return [];
    if(terms.every(term=>RECIPES.some(recipe=>recipeHasIngredient(recipe,term))))return terms;
    // A phrase with "and" may be a recipe name. Commas and plus signs can also mark an explicit list.
    const exactTitle=RECIPES.some(recipe=>recipe.title.toLocaleLowerCase('en-GB')===query);
    return /[,+]/.test(query)&&!exactTitle?terms:[];
  }
  // Meals always precede stand-alone extras in mixed results. Category-only filters
  // still show their chosen category; nutrition, price and stock rankings stay within each group.
  function recipeBrowseRank(recipe){
    const section=mealSection(recipe);
    return recipe.drink||recipe.category==='Drinks'||DRINK_TABS.includes(section)||ACCOMPANIMENT_TABS.includes(section)?1:0;
  }
  // One shuffle per app load, shared across all visits to Recipes.
  let browseOrder=null;
  function shuffledBrowseList(list){
    if(!browseOrder){
      const meals=[],extras=[];
      for(const recipe of list){
        (recipeBrowseRank(recipe)===0?meals:extras).push(recipe.id);
      }
      for(const group of [meals,extras]){
        for(let i=group.length-1;i>0;i--){
          const j=Math.floor(Math.random()*(i+1));
          [group[i],group[j]]=[group[j],group[i]];
        }
      }
      const ids=meals.length?meals:extras;
      if(ids.length){
        const key='itsCookingSimple.lastFirstRecipe';
        let previous=null;
        try{previous=sessionStorage.getItem(key);}catch{}
        if(ids.length>1&&ids[0]===previous){
          const j=1+Math.floor(Math.random()*(ids.length-1));
          [ids[0],ids[j]]=[ids[j],ids[0]];
        }
        try{sessionStorage.setItem(key,ids[0]);}catch{}
      }
      browseOrder=new Map(meals.concat(extras).map((id,i)=>[id,i]));
    }
    return list.slice().sort((a,b)=>recipeBrowseRank(a)-recipeBrowseRank(b)||((browseOrder.get(a.id)??Infinity)-(browseOrder.get(b.id)??Infinity)));
  }
  function recipeResults(){
    const query=search.trim().toLocaleLowerCase('en-GB');
    const {matches:list,related,avoidance}=window.CookRecipeSearch.searchRecipes(recipesInSelectedTabs(),query);
    if(!list.length)return `<div class="empty-state"><div class="big">🍽️</div><h3>No recipes found</h3><p>${avoidance?'Use the ingredient exclusion filter to search without an ingredient.':'Try another search or filter to see more ideas.'}</p>${btn('Clear search and filters','clear-filter')}</div>`;
    const relatedNote=related?'<p class="search-related-note" role="status">No exact match. These related recipes match some of your search words; check the ingredients.</p>':'';
    if(nutritionSort)return relatedNote+window.CookNutrition.sortRecipes(list,nutritionSort).sort((a,b)=>recipeBrowseRank(a.recipe)-recipeBrowseRank(b.recipe)).map(({recipe,nutritionLabel})=>recipeCard(recipe,nutritionLabel)).join('');
    const results=!query&&!selectedRecipeTabs.size?shuffledBrowseList(list):list.sort((a,b)=>recipeBrowseRank(a)-recipeBrowseRank(b));
    return relatedNote+results.map(r=>recipeCard(r)).join('');
  }
  function renderNutritionSort(id='recipe-nutrition-sort',selection=nutritionSort){
    return `<div class="recipe-nutrition-sort"><label for="${id}">Sort by nutrition</label><select id="${id}" class="select-field" aria-describedby="${id}-description"><option value="">Default order</option>${Object.entries(window.CookNutrition.sortOptions).map(([key,[label]])=>`<option value="${key}" ${key===selection?'selected':''}>${label}</option>`).join('')}</select><p id="${id}-description">Estimated per serving, before optional extras.</p></div>`;
  }
  function renderRecipeSearch(){
    return `<div class="recipe-search"><p class="recipe-search-hint" id="recipe-search-hint">Search by recipe name or ingredients, e.g. “broccoli and chicken”.</p><div class="search-box">${ic('search')}<input id="recipe-search" role="combobox" aria-label="Search recipes" aria-describedby="recipe-search-hint" aria-autocomplete="list" aria-controls="recipe-suggestions" aria-expanded="false" autocomplete="off" placeholder="Search meals or ingredients" value="${esc(search)}"></div><ul id="recipe-suggestions" class="recipe-suggestions" role="listbox" aria-label="Recipe and ingredient suggestions" hidden></ul></div>`;
  }
  let searchSuggestions=[], activeSuggestion=-1;
  function updateSearchSuggestions(){
    const input=document.getElementById('recipe-search');
    const list=document.getElementById('recipe-suggestions');
    if(!input||!list)return;
    searchSuggestions=window.CookRecipeSearch.suggest(input.value,recipesInSelectedTabs());
    activeSuggestion=-1;
    input.removeAttribute('aria-activedescendant');
    input.setAttribute('aria-expanded',String(searchSuggestions.length>0));
    list.hidden=!searchSuggestions.length;
    list.innerHTML=searchSuggestions.map(({kind,label},i)=>`<li id="recipe-suggestion-${i}" role="option" aria-selected="false" data-action="search-suggestion" data-index="${i}"><span>${esc(label)}</span><small>${kind==='recipe'?'Recipe':'Ingredient'}</small></li>`).join('');
  }
  function closeSearchSuggestions(){
    const list=document.getElementById('recipe-suggestions');
    if(!list)return;
    list.hidden=true;
    activeSuggestion=-1;
    const input=document.getElementById('recipe-search');
    input.setAttribute('aria-expanded','false');
    input.removeAttribute('aria-activedescendant');
  }
  function selectSearchSuggestion(index){
    const item=searchSuggestions[index];
    if(!item)return;
    const input=document.getElementById('recipe-search');
    closeSearchSuggestions();
    if(item.kind==='recipe'){openRecipeDetails(item.value,input);return;}
    search=item.value;
    input.value=search;
    document.getElementById('recipe-results').innerHTML=recipeResults();
    input.focus();
  }
  function renderRecipes(){
    return `${pageHead('','Recipes',`${RECIPES.length} recipes with step-by-step cooking guides.`)}
      <div class="recipe-browse-tools">
        <div class="filters-row">${renderRecipeSearch()}${renderRecipeCategories()}</div>
        <div class="recipe-browse-links">${btn('Cooking School '+ic('arrow'),'go-school','','btn btn-plain')}</div>
      </div>
      <div id="drink-menu">${drinkTabs()}</div><div id="recipe-results" class="recipes-grid">${recipeResults()}</div>
      <div class="notice" style="margin-top:24px"><strong>Kitchen testing:</strong> The Kitchen-tested badge marks recipes cooked by a home tester. Open the recipe to see what was tested. Check food labels and dietary needs.</div>`;
  }
  // A sauce belongs to the day/recipe, not to a detached manually entered shopping item.
  let saucePromptDay=null;
  function closePlanSaucePrompt(){saucePromptDay=null;document.getElementById('modal-root').innerHTML=''}
  // Commit the plan and dependent records together, including when storage is full.
  function saveMealChange(day,meal,clearCooked=true,related={}){
    const plan={...state.plan},cooked={...state.cooked};
    if(meal)plan[day]=meal;else delete plan[day];
    if(clearCooked)delete cooked[day];
    const changes={...related,plan,cooked};
    if(!save({...state,...changes}))return false;
    Object.assign(state,changes);
    if(removedMeal?.day===day)removedMeal=null;
    return true;
  }
  function setPlannedSauce(day,enabled){
    const p=state.plan[day],r=recipeById(p?.id);
    if(!p||!sauceFor(r)||state.cooked?.[day])return false;
    const related={},key=day+'|'+r.id;
    if(enabled)related.manual=state.manual.filter(m=>m.checked||!String(m.sauceKey||'').startsWith(r.id+'|'));
    if(state.cookAlong?.[key]){
      const guide={...state.cookAlong[key]};
      setGuideSauceFlag(r,guide,!!enabled);
      related.cookAlong={...state.cookAlong,[key]:guide};
    }
    return saveMealChange(day,{...p,sauceEnabled:!!enabled},false,related);
  }
  function openPlanSaucePrompt(day){
    const p=state.plan[day],r=recipeById(p?.id),s=sauceFor(r);
    if(!p||!s)return;
    saucePromptDay=day;
    document.getElementById('modal-root').innerHTML=`<div class="modal-overlay" id="plan-sauce-backdrop"><section class="modal plan-sauce-modal" role="dialog" aria-modal="true" aria-labelledby="plan-sauce-title">
      <div class="modal-body"><div class="eyebrow">MEAL ADDED · OPTIONAL EXTRA</div><h2 id="plan-sauce-title">Fancy a sauce with that?</h2>
      <p><strong>${esc(r.title)}</strong> is planned for ${esc(planDayLabel(day))}. Add ${esc(s.name)} too?</p>
      <p>${esc(s.why)}</p><p class="optional-sauce-small">About ${s.minutes} extra minutes · ${p.servings} portions · Research-informed, not yet kitchen-tested.</p>
      <details><summary>See sauce ingredients and steps</summary>${sauceIngredientsHtml(s,p.servings)}<ol class="optional-sauce-steps">${s.steps.map(t=>'<li>'+esc(t)+'</li>').join('')}</ol><p class="optional-sauce-small">${esc(s.safety)}</p></details>
      <p class="optional-sauce-status">Yes adds the sauce ingredients to your shopping list and pantry requirements. The original meal stays unchanged.</p>
      <div class="plan-sauce-buttons"><button type="button" class="btn" data-action="plan-sauce-no">No thanks</button><button type="button" class="btn btn-primary" data-action="plan-sauce-yes">Yes, add sauce</button></div>
      </div></section></div>`;
    document.querySelector('[data-action="plan-sauce-yes"]')?.focus();
  }
  function plannedExtras(recipe,meal,compact=false){
    const extra=recipe.sip?recipe.main.side:recipe.side;
    const rows=[];
    if(extra)rows.push([({Dips:'Added dip',Dressings:'Added dressing'})[extra.mealType]||'Added sauce',extra.title]);
    if(recipe.sip)rows.push(['Added drink',recipe.sip.title]);
    if(compact&&meal.sauceEnabled&&sauceFor(recipe))rows.push(['Added sauce',sauceFor(recipe).name]);
    if(!rows.length)return '';
    return '<span class="planned-extras">'+rows.map(([label,name])=>'<span><b>'+label+'</b> '+esc(name)+'</span>').join('')+'</span>';
  }
  // Preview-only weekly planning. No shopping, stock or plan writes occur until Apply.
  let weeklyOptions=null,weeklyDraft=null;
  const weekPreferenceText=value=>String(value||'').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
  const weekWords=value=>weekPreferenceText(value).split(' ').filter(Boolean).map(w=>w.length>3?w.replace(/ies$/,'y').replace(/s$/,''):w);
  function weekContainsTerm(value,term){
    const words=weekWords(value),needle=weekWords(term);
    return needle.length>0&&words.some((_,i)=>needle.every((word,j)=>words[i+j]===word));
  }
  function weekMatchesPreferences(recipe,prefs,diet){
    const ingredientText=(recipe.ingredients||[]).map(([id,name])=>id+' '+name);
    const isVegan=categoryMatch(recipe,'Vegan'),isVeg=categoryMatch(recipe,'Vegetarian');
    if(diet==='Vegan'&&!isVegan||diet==='Vegetarian'&&!isVeg)return false;
    // Conservative declared-ingredient check as well as the catalogue classification.
    const meat=/\b(?:chicken|beef|lamb|pork|turkey|duck|bacon|ham|chorizo|sausage|fish|tuna|salmon|cod|haddock|prawn|prawns|shrimp|anchovy|anchovies|gelatine|gelatin)\b/i;
    const animal=/\b(?:egg|eggs|milk|butter|cheese|cheddar|feta|parmesan|mozzarella|yoghurt|yogurt|cream|honey|mayonnaise|whey|paneer|halloumi)\b/i;
    // Do not mistake clearly identified plant-based ingredients for their animal equivalents.
    const plantQualified=text=>weekPreferenceText(text).replace(/\b(?:peanut butter|plant based milk|coconut milk|coconut cream|oat milk|almond milk|soy milk|soya milk|vegan cheese|vegan butter|veggie sausage|vegetarian sausage)\b/g,'');
    if(diet!=='Any'&&ingredientText.some(t=>meat.test(plantQualified(t))))return false;
    if(diet==='Vegan'&&ingredientText.some(t=>animal.test(plantQualified(t))))return false;
    const avoid=prefs.flatMap(p=>String(p.avoid||'').split(/[,;\n]+|\s+and\s+/i)).map(x=>x.trim()).filter(Boolean);
    return avoid.every(term=>{
      const group=({'cheese':'cheese','onion':'onion','onions':'onion','mushroom':'mushroom','mushrooms':'mushroom','tomato':'tomato','tomatoes':'tomato','chicken':'chicken','egg':'egg','eggs':'egg','fish':'fish'})[weekPreferenceText(term)];
      if(group&& !window.CookRecipeSearch.allowsRecipe(recipe,new Set(['group:'+group])))return false;
      return !ingredientText.some(text=>weekContainsTerm(text,term));
    });
  }
  function weeklyDiet(requested,prefs){
    return requested==='Vegan'||prefs.some(p=>p.diet==='Vegan')?'Vegan':requested==='Vegetarian'||prefs.some(p=>p.diet==='Vegetarian')?'Vegetarian':'Any';
  }
  function weeklySignature(){
    return JSON.stringify([localDateKey(),state.plan,state.cooked,state.inventory,state.purchased,state.appliances,state.members,state.foodPreferences,state.favorites,state.votes,state.feedback,[...excludedRecipeIngredients]]);
  }
  function buildWeeklyPlan(options){
    const days=orderedDays().slice(options.week===2?7:0,options.week===2?14:7),dates=new Set(days.map(d=>planDate(d)));
    const prefs=state.members.map(personPrefs),diet=weeklyDiet(options.diet,prefs);
    const selected=new Set(options.meals),slots=days.flatMap(day=>slotsForDay(day)).filter(slot=>selected.has(slotType(slot)));
    const empty=slots.filter(slot=>!state.plan[slot]&&!state.cooked?.[slot]);
    const existing=plannedEntries().filter(meal=>dates.has(planDate(meal.day)));
    const existingCosts=existing.map(meal=>recipeCost(recipeById(meal.id),meal.servings,meal.sauceEnabled?sauceFor(recipeById(meal.id)):null));
    const base={rows:[],skipped:[],existing:existing.length,diet,cost:0,existingCost:0,stockKinds:0,signature:weeklySignature()};
    if(!empty.length)return {...base,message:'All selected meal slots already have meals. Nothing was changed.'};
    if(!Array.isArray(state.appliances))return {...base,message:'Choose your available appliances in Settings before generating a plan.'};
    if(existingCosts.some(c=>!(c>0)))return {...base,message:'An existing meal has no cost estimate. A budget-safe plan cannot be calculated without it.'};
    const existingCents=existingCosts.reduce((sum,c)=>sum+Math.round(c*100),0),budgetCents=Math.round(options.budget*100);
    base.existingCost=existingCents/100;
    if(existingCents>=budgetCents)return {...base,message:'Existing meals already use this weekly ingredient budget. Increase the budget or change the existing meals manually.'};
    // Reserve stock already allocated to every un-cooked planned meal, including the other week.
    const remaining=new Map(Object.entries(state.inventory||{}).map(([key,row])=>[key,Math.max(0,Number(row.qty)||0)]));
    for(const entry of shoppingByMeal())for(const item of entry.items)remaining.set(item.key,Math.max(0,(remaining.get(item.key)||0)-item.fromPantry));
    const likedTypes=new Set(prefs.flatMap(p=>Array.isArray(p.likes)?p.likes:[]));
    const eligible=new Map();
    for(const baseRecipe of RECIPES){
      if(baseRecipe.withdrawn||!selected.has(mealSection(baseRecipe)))continue;
      const recipe=applianceProfile.match(baseRecipe,state.appliances);
      if(!recipe||recipe.withdrawn||recipe.time>options.maxMinutes||!recipeAllowedByExclusions(recipe)||!weekMatchesPreferences(recipe,prefs,diet))continue;
      if(recipe.fixedBatch&&recipe.servings!==options.portions)continue;
      if(!recipeById(recipe.id)||!applianceProfile.supports(recipe,state.appliances))continue;
      const cost=recipeCost(recipe,options.portions);
      if(!(cost>0))continue;
      const items=shopIngredients([{id:recipe.id,servings:options.portions,sauceEnabled:false}]);
      if(!items.length)continue;
      const liked=likedTypes.has(recipe.category)||likedTypes.has('Vegetarian')&&categoryMatch(recipe,'Vegetarian')||likedTypes.has('Vegan')&&categoryMatch(recipe,'Vegan');
      const score=(liked?6:0)+(state.favorites.includes(recipe.id)?5:0)+(state.feedback?.[recipe.id]?.verdict==='yes'?7:0)+Math.min(8,votedCount(recipe.id)*3)+(kitchenTestFor(recipe)?5:0);
      const section=mealSection(recipe),list=eligible.get(section)||[];
      list.push({recipe,items,cents:Math.round(cost*100),score});
      eligible.set(section,list);
    }
    for(const list of eligible.values())list.sort((a,b)=>a.cents-b.cents||a.recipe.id.localeCompare(b.recipe.id));
    let budgetLeft=budgetCents-existingCents;
    const seen=new Set(existing.map(p=>p.id.split('~')[0])),lastCategories=[];
    for(const [idx,slot] of empty.entries()){
      const list=eligible.get(slotType(slot))||[];
      if(!list.length){base.skipped.push({slot,reason:'No matching recipes'});continue;}
      // Reserve enough budget for the cheapest remaining meals when possible; never overspend.
      const reserve=empty.slice(idx+1).reduce((sum,s)=>sum+(eligible.get(slotType(s))?.[0]?.cents||0),0);
      const max=budgetLeft>=list[0].cents+reserve?budgetLeft-reserve:budgetLeft;
      const choices=list.filter(c=>c.cents<=max).map(c=>{
        const coverage=c.items.reduce((sum,item)=>sum+Math.min(1,(remaining.get(item.key)||0)/item.qty),0)/c.items.length;
        const root=c.recipe.id.split('~')[0];
        const repeat=seen.has(root),sameCategory=lastCategories.at(-1)===c.recipe.category;
        return {...c,coverage,rank:coverage*30+c.score-(repeat?45:0)-(sameCategory?5:0)-c.cents/750-c.recipe.time/120};
      }).sort((a,b)=>b.rank-a.rank||a.cents-b.cents||a.recipe.id.localeCompare(b.recipe.id));
      const best=choices[0];
      if(!best){base.skipped.push({slot,reason:'Remaining budget too low'});continue;}
      let covered=0;
      for(const item of best.items){const have=remaining.get(item.key)||0,use=Math.min(have,item.qty);if(use>0)covered++;remaining.set(item.key,Math.max(0,have-use));}
      base.rows.push({slot,id:best.recipe.id,title:best.recipe.title,servings:options.portions,cost:best.cents/100,minutes:best.recipe.time,covered,items:best.items.length});
      base.stockKinds+=covered;budgetLeft-=best.cents;seen.add(best.recipe.id.split('~')[0]);lastCategories.push(best.recipe.category);
    }
    base.cost=(budgetCents-existingCents-budgetLeft)/100;
    return base;
  }
  function renderWeeklyPlanner(){
    const o=weeklyOptions||{week:1,budget:state.budget,portions:state.servings,maxMinutes:60,diet:'Any',meals:['Dinner']};
    const d=weeklyDraft;
    return `<details class="simple-extra weekly-planner" ${d?'open':''}><summary>Plan a week automatically</summary>
      <form id="weekly-plan-form" class="weekly-plan-form">
        <p>Fill empty slots only. Existing meals and pantry stock are kept unchanged until you apply a preview.</p>
        <div class="weekly-plan-fields"><label>Week <select class="select-field" name="week"><option value="1" ${o.week===1?'selected':''}>Next 7 days</option><option value="2" ${o.week===2?'selected':''}>Following 7 days</option></select></label>
        <label>Ingredient budget (£) <input class="text-field" name="budget" type="number" min="1" max="2000" step="0.01" value="${esc(o.budget)}" required></label>
        <label>People eating <input class="text-field" name="portions" type="number" min="1" max="12" step="1" value="${o.portions}" required></label>
        <label>Maximum recipe time <select class="select-field" name="maxMinutes">${[15,30,45,60,90,120,480].map(n=>`<option value="${n}" ${n===o.maxMinutes?'selected':''}>${n===480?'8 hours':n+' min'}</option>`).join('')}</select></label>
        <label>Diet <select class="select-field" name="diet">${['Any','Vegetarian','Vegan'].map(x=>`<option ${o.diet===x?'selected':''}>${x}</option>`).join('')}</select></label></div>
        <fieldset><legend>Meals to plan</legend>${['Breakfast','Lunch','Dinner'].map(x=>`<label><input type="checkbox" name="meals" value="${x}" ${o.meals.includes(x)?'checked':''}> ${x}</label>`).join('')}</fieldset>
        <p class="recipe-portions-note">Uses everyone's saved dietary preferences (the strictest diet applies), ingredient exclusions, recorded appliances and remaining Pantry quantities. Check labels, allergies and freshness. Estimated ingredient-use costs are not full shopping-pack prices.</p>
        ${!Array.isArray(state.appliances)?btn('Set appliances in Settings','go-settings','','btn btn-sm'):''}
        <button type="submit" class="btn btn-primary">Preview weekly plan</button>
      </form>
      ${d?`<section class="weekly-plan-preview" aria-live="polite" aria-label="Weekly plan preview"><h3>Preview · ${d.diet==='Any'?'Household preferences':esc(d.diet)}</h3>
      ${d.message?`<p role="status">${esc(d.message)}</p>`:''}
      <p>${d.existing} existing meal${d.existing===1?'':'s'} kept · ${d.rows.length} new · ${d.skipped.length} unfilled</p>
      <p><strong>${pounds(d.existingCost+d.cost)}</strong> total estimated ingredient cost (${pounds(d.cost)} new). Target: ${pounds(o.budget)}.</p>
      ${d.rows.length?`<ul>${d.rows.map(r=>`<li><small>${esc(planDayLabel(r.slot))}</small><strong>${esc(r.title)}</strong><span>${r.servings} portions · ${r.minutes} min · ${pounds(r.cost)} · ${r.covered}/${r.items} ingredient types have some recorded stock</span></li>`).join('')}</ul>`:''}
      ${d.skipped.length?`<p>Unfilled slots:</p><ul>${d.skipped.map(s=>`<li><strong>${esc(planDayLabel(s.slot))}</strong><span>${esc(s.reason)}</span></li>`).join('')}</ul>`:''}
      ${d.rows.length?btn('Apply '+d.rows.length+' new meals','weekly-plan-apply','','btn btn-primary'):''} ${btn('Discard preview','weekly-plan-discard','','btn btn-sm')}
      </section>`:''}</details>`;
  }

  function renderPlanSlot(day){
    const p=state.plan[day],r=p&&recipeById(p.id),mealId=r?esc(r.id):'';
    const mealLabel=r?.household?.vegetarian?`${r.household.meat} meat · ${r.household.vegetarian} vegetarian`:r?mealSection(r):'';
    const portionLabel=servings=>servings+(servings===1?' portion':' portions');
    const cooked=!!(r&&state.cooked?.[day]);
    return `      <article class="day-card${cooked?' is-cooked':''}">
        <div class="day-title"><h3>${slotType(day)}</h3>${cooked?'<span class="plan-cooked-badge">✓ Cooked</span>':r&&mealLabel&&mealLabel!==slotType(day)?`<span>${esc(mealLabel)}</span>`:''}</div>
        ${r?`
        <button type="button" class="plan-meal-trigger" data-action="plan-open" data-id="${mealId}" data-day="${day}" aria-label="Open ${esc(r.title)} recipe for ${planDayLabel(day)}">
          <span class="mini-art theme-${r.theme}" aria-hidden="true">${r.emoji}${recipeCardPhoto(r.id)}</span>
          <span class="plan-meal-copy"><strong>${esc(baseMeal(r).title)}</strong><small>${r.chickenCut?'Chicken breast · ':''}${r.produceChoices?.length?'Ingredient alternatives · ':''}${portionLabel(p.servings)} · ${recipeDuration(r)} · ${recipePrice(r,p.servings,p.sauceEnabled?sauceFor(r):null)}</small>${r.withdrawn?'<span class="plan-card-hint">Recipe withdrawn · choose another meal</span>':''}</span>
          <span class="plan-open-indicator" aria-hidden="true">→</span>
        </button>
        ${plannedExtras(r,p)}
        <div class="simple-plan-cook">${!cooked?btn((state.cookAlong?.[day+'|'+r.id]?.step>0&&Number(state.cookAlong[day+'|'+r.id].portions)===p.servings?'Resume Cook Along ':'Start Cook Along ')+ic('arrow'),'guide-start',`data-id="${mealId}" data-day="${day}" ${r.withdrawn?'disabled':''}`,'btn btn-primary'):''}
          ${!state.cooked?.[day]?btn(ic('cart')+' Shopping list for this meal','plan-shopping',`data-day="${day}"`,'btn'):''}
          <div class="day-actions">
            ${!state.cooked?.[day]?`<button type="button" class="btn btn-sm btn-cooked" data-action="cook-day" data-day="${day}">✓ Cooked · check ingredients</button>`:`<button type="button" class="btn btn-sm btn-cooked" data-action="cook-day" data-day="${day}">✓ Cooked · ${Array.isArray(state.cooked[day].used)?'Adjust amounts':'View stock note'}</button>`}
          </div>
        </div>
        ${sauceFor(r)?`<div class="plan-sauce-setting"><span><strong>${p.sauceEnabled?'Added sauce':'Optional sauce'}</strong> ${esc(sauceFor(r).name)}</span><button type="button" class="btn btn-sm" data-action="plan-sauce-toggle" data-day="${day}" ${state.cooked?.[day]?'disabled':''}>${p.sauceEnabled?'Remove sauce':'+ Add sauce'}</button></div>`:''}
        ${!cooked?btn('Swap meal','change-day',`data-day="${day}"`,'btn btn-sm plan-recipe-button'):''}
        <details class="simple-extra simple-meal-options" data-slot="${day}"><summary>Meal options · portions &amp; more</summary>

        <div class="plan-primary-actions">
          <div class="plan-edit-actions">
            ${cooked?btn('Plan a different meal','change-day',`data-day="${day}"`,'btn plan-recipe-button'):''}
            ${btn('Remove meal','remove-day',`data-day="${day}" aria-label="Remove ${planDayLabel(day)} meal"`,'btn btn-plain plan-remove-button')}
          </div>
        </div>
        <div class="plan-management-row">
          <div class="servings-control"><span>${r?.fixedBatch&&!r.household?'Fixed batch':'Portions'}</span><button type="button" data-action="portion-minus" data-day="${day}" aria-label="Reduce ${planDayLabel(day)} portions" ${p.servings<=1||r?.fixedBatch?'disabled':''}>−</button><strong>${p.servings}</strong><button type="button" data-action="portion-plus" data-day="${day}" aria-label="Increase ${planDayLabel(day)} portions" ${p.servings>=12||r?.fixedBatch?'disabled':''}>+</button></div>

        </div>
        </details>`:`<div class="meal-empty">${btn(ic('plus')+' Add '+slotType(day).toLowerCase(),'fill-day',`data-day="${day}"`,'btn btn-primary')}${removedMeal?.day===day?`<p role="status">${esc(recipeById(removedMeal.meal.id)?.title||'Meal')} removed. ${btn('Undo removal','undo-remove-day',`data-day="${day}"`,'btn btn-sm')}</p>`:''}</div>`}
      </article>
`;
  }
  function renderPlanner(){
    const days=orderedDays();
    const day=days.includes(plannerDay)?plannerDay:
      (plannerDay&&days.find(d=>planDate(d)===planDate(plannerDay)))||days[0];
    const planned=plannedEntries();
    const index=days.indexOf(day);
    const dateCards=days.map(d=>{
      const active=d===day,count=slotsForDay(d).filter(slot=>state.plan[slot]&&recipeById(state.plan[slot].id)).length;
      return `<button type="button" class="planner-date simple-date-tile" data-action="planner-day" data-day="${d}" aria-pressed="${active}" aria-label="${calendarDayLabel(d)}${d===days[0]?', today':''}, ${count} of 3 meals planned"><span>${d===days[0]?'Today':planDayName(d).slice(0,3)}</span><strong>${Number(planDate(d).slice(-2))}</strong><small>${shortPlanDate.format(new Date(planDate(d)+'T12:00:00')).replace(/^\d+\s*/, '')}</small><span class="simple-date-count">${count}/3</span></button>`;
    }).join('');
    return `${pageHead('','Meal plan','Choose breakfast, lunch or dinner for any day.')}
    ${renderWeeklyPlanner()}
    <section class="simple-planner-calendar" aria-label="Choose a date">
      <div class="simple-calendar-heading"><h2>Your next 14 days</h2><span>Swipe dates ↔</span></div>
      <div class="simple-calendar-row">
        <button type="button" class="simple-calendar-arrow" data-action="planner-day" data-day="${days[index-1]||''}" aria-label="Previous day" ${index===0?'disabled':''}>‹</button>
        <div class="planner-dates simple-date-strip" role="group" aria-label="Select a day in the next two weeks">${dateCards}</div>
        <button type="button" class="simple-calendar-arrow" data-action="planner-day" data-day="${days[index+1]||''}" aria-label="Next day" ${index===days.length-1?'disabled':''}>›</button>
      </div>
    </section>
    <section class="simple-plan-day is-open" aria-labelledby="planner-selected-heading">
      <div class="simple-selected-date"><h2 id="planner-selected-heading">${day===days[0]?'Today · ':''}${calendarDayLabel(day)}</h2><span>${slotsForDay(day).filter(slot=>state.plan[slot]&&recipeById(state.plan[slot].id)).length}/3 meals</span></div>
      <div class="simple-day-content" id="planner-selected-day" tabindex="-1">${slotsForDay(day).map(renderPlanSlot).join('')}</div>
    </section>
    <div class="planner-week simple-plan-summary"><div class="planner-week-summary"><span><strong>${planned.length} meal${planned.length===1?'':'s'}</strong> planned</span><span><strong>${planPrice()}</strong> estimated · ${pounds(state.budget*2)} two-week target</span></div>
    <div class="planner-shopping-actions">${btn(ic('cart')+' View shopping list','plan-shopping','','btn btn-primary')}</div>
    <p class="simple-plan-note">Meals drop off after their day has passed, even if not marked cooked. They won’t roll into the next week.</p></div>
    <details class="simple-extra"><summary>About estimated costs</summary>${estimatedCostNote()}</details>`;
  }
  function shoppingBuyRow(item,day='',grouped=false){
    const id=`shop-${day?day+'-':''}${item.key}`;
    const needed=day?item.qty:item.need, amount=day?item.buyQty:item.qty;
    const notes=`${needed<amount-.001?`<small>Need ${ingredientAmount(needed,item.unit)} · rounded to pack size</small>`:''}${item.have>0?`<small>${ingredientAmount(item.have,item.unit)} at home</small>`:''}${item.id==='chopped-tomatoes'||item.id==='coconut-milk'?`<small>${Math.ceil(amount/400)} × 400${item.unit} tin${amount>400?'s':''}; check pack size</small>`:item.id==='spring-onions'?`<small>Buy about ${Math.ceil(amount/6)} bunch${amount>6?'es':''}; check it contains ${Math.ceil(amount)} individual onions</small>`:item.id==='fresh-mint'?`<small>Buy whole bunches; recipes specify leaves to use</small>`:item.id==='broccoli'?`<small>About ${Math.max(1,Math.round(amount/10))} small florets; sizes vary</small>`:''}`;
    return `<div class="shopping-item"><input class="check-round" id="${esc(id)}" type="checkbox" data-action="tick-ingredient" data-key="${esc(item.key)}"${day?` data-day="${esc(day)}"`:''} aria-label="Mark ${esc(meatShopName(item.id,item.name))} ${esc(ingredientAmount(amount,item.unit))} bought"><label for="${esc(id)}">${grouped?`<span class="sr-only">${esc(meatShopName(item.id,item.name))}</span><span>Amount to buy</span>`:esc(meatShopName(item.id,item.name))}</label><span class="item-qty">${ingredientAmount(amount,item.unit)}</span>${notes?`<div class="shopping-item-notes">${notes}</div>`:''}</div>`;
  }
  function shoppingGroups(items,day){
    const groups=[...new Set(items.map(item=>item.aisle))].sort();
    return groups.map(group=>{
      const rows=items.filter(item=>item.aisle===group);
      const products=new Map();
      for(const row of rows){const product=products.get(row.id)||[];product.push(row);products.set(row.id,product)}
      return `<section class="shopping-group"><h3>${esc(group)} <span>${rows.length} ${rows.length===1?'item':'items'}</span></h3>${[...products.values()].map(rows=>rows.length===1?shoppingBuyRow(rows[0],day):`<div style="padding-top:10px"><strong>${esc(meatShopName(rows[0].id,rows[0].name))}</strong><small style="display:block">Different measuring units — check each amount.</small>${rows.map(item=>shoppingBuyRow(item,day,true)).join('')}</div>`).join('')}</section>`;
    }).join('');
  }
  function renderShoppingMeal({meal,items}){
    const {day,id}=meal;
    const toBuy=items.filter(item=>item.qty>0);
    const pantry=items.filter(item=>item.fromPantry>0);
    const selected=day===shoppingDay;
    return `<details class="shopping-list-choice shopping-meal-list" id="shopping-meal-${day}" data-shopping-list="${day}"${selected||openShoppingLists?.has(day)?' open':''}${shoppingDay&&!selected?' hidden':''}>
      <summary><span>${planDayLabel(day)} <strong>${esc(recipeById(id).title)}</strong></span><span class="shopping-list-count">${toBuy.length} to buy</span></summary>
      <div class="shopping-list-body">
        ${batchControl(toBuy.length,day)}
        <div class="meal-buy-items">${toBuy.length?shoppingGroups(toBuy,day):'<p class="shopping-list-empty">Nothing left to buy for this meal.</p>'}</div>
        ${selected||pantry.length?`<div class="shopping-pantry-check" id="shopping-meal-pantry-${day}"><h3>From pantry for this meal</h3><p>${pantry.length?'Check you still have these amounts before you shop.':'No ingredients have been allocated from Pantry for this meal.'}</p>
          <ul>${pantry.map(item=>`<li><span><strong>${esc(item.name)}</strong><small>${ingredientAmount(item.fromPantry,item.unit)} from Pantry</small></span>${btn('Edit amount','pantry-edit',`data-key="${esc(item.key)}" aria-label="Edit pantry amount for ${esc(item.name)}"`,'btn btn-sm')}</li>`).join('')}</ul></div>`:''}
      </div></details>`;
  }

  // Offer the existing quantity review once the visible shopping list is complete.
  const dismissedShoppingCompletion=new Set();
  const shoppingCompletionKey=()=>shoppingDay||'all';
  function shoppingCompletionNotice(remaining,bought,manual,selected){
    const count=bought+manual;
    if(remaining||!count||shoppingView!=='buy'||dismissedShoppingCompletion.has(shoppingCompletionKey()))return '';
    return `<section class="notice shopping-completion" aria-labelledby="shopping-completion-title" style="margin:0 0 16px;padding:16px"><h2 id="shopping-completion-title" tabindex="-1" style="margin:0 0 8px;font-size:1.2rem">✓ ${selected?'Shopping for this meal complete':'Shopping list complete'}</h2><p style="margin:0 0 12px">${selected?'Would you like to add bought items from your whole plan to Pantry now?':'Would you like to add your bought items to Pantry now?'} When you are home, review the actual amounts you bought before adding them. Nothing is added automatically.${manual?' Extra items you added yourself need their amounts confirmed separately.':''}</p><div style="display:flex;flex-wrap:wrap;gap:10px">${btn(bought?'Review &amp; add to Pantry':'Review bought items','shopping-completion-add','','btn btn-primary')}${btn('Not now','shopping-completion-later','','btn')}</div></section>`;
  }
  function focusShoppingCompletion(){
    const heading=document.getElementById('shopping-completion-title');
    if(!heading)return false;
    heading.focus({preventScroll:true});
    heading.scrollIntoView({block:'nearest',behavior:'instant'});
    return true;
  }

  function renderShopping(){
    const items=toBuyIngredients(), bought=[...state.purchased].reverse(), manualToBuy=state.manual.filter(m=>!m.checked),manualBought=state.manual.filter(m=>m.checked).reverse();
    const pending=items.length+manualToBuy.length,complete=shoppingDone(),meals=shoppingByMeal();
    const pantryAmounts=new Map();
    for(const {items} of meals)for(const item of items)pantryAmounts.set(item.key,Math.round(((pantryAmounts.get(item.key)||0)+item.fromPantry)*100)/100);
    const covered=needsForPlan().map(item=>({...item,covered:pantryAmounts.get(item.key)||0})).filter(i=>i.covered>.001);
    const selected=meals.find(entry=>entry.meal.day===shoppingDay);
    const mealBought=selected?.items.filter(item=>item.fromBought>.001)||[];
    if(!selected)shoppingDay=null;
    const toBuyCount=selected?selected.items.filter(item=>item.qty>0).length:pending;
    const pantryCount=selected?selected.items.filter(item=>item.fromPantry>0).length:covered.length;
    const days=orderedDays(),range=shortPlanDate.format(new Date(planDate(days[0])+'T12:00:00'))+' – '+shortPlanDate.format(new Date(planDate(days.at(-1))+'T12:00:00'));
    const all=pending+complete;
    const boughtRow=i=>`<div class="bought-item"><span class="bought-done-icon" aria-hidden="true">✓</span><div class="bought-copy"><strong>${esc(i.name)}</strong><small>${ingredientAmount(i.qty,i.unit)} · bought</small></div><div class="bought-actions"><button type="button" class="bought-stock-btn" data-action="purchased-to-pantry" data-key="${esc(i.key)}">+ Pantry</button><button type="button" class="bought-undo-btn" data-action="undo-purchase" data-key="${esc(i.key)}">Undo</button></div></div>`;
    const boughtManualRow=m=>`<div class="bought-item"><span class="bought-done-icon" aria-hidden="true">✓</span><div class="bought-copy"><strong>${esc(m.name)}</strong><small>${esc(m.qty||'Amount to confirm')} · bought</small></div><div class="bought-actions"><button type="button" class="bought-stock-btn" data-action="manual-to-pantry" data-id="${esc(m.id)}">+ Pantry</button><button type="button" class="bought-undo-btn" data-action="undo-manual" data-id="${esc(m.id)}">Undo</button></div></div>`;
    return `${pageHead('','Shopping list','Tick items as you shop, then add them to Pantry when you get home.','',!pending&&complete?'bags':selected?'basket':'trolley')}
    <div class="shopping-scope">
      <label for="shopping-day">List for</label>
      <select class="select-field" id="shopping-day">
        <option value="">Whole plan · ${range}</option>
        ${meals.map(({meal})=>`<option value="${meal.day}" ${meal.day===shoppingDay?'selected':''}>${planDayLabel(meal.day)} · ${esc(recipeById(meal.id).title)}</option>`).join('')}
      </select>
    </div>
    <div class="shopping-top simple-shop-tabs" role="group" aria-label="Shopping list view">${[['buy','Still to buy',toBuyCount],['bought','Bought',selected?mealBought.length:complete],['covered','From pantry',pantryCount]].map(([view,label,count])=>`<button type="button" class="shop-metric" data-action="shopping-view" data-view="${view}" aria-pressed="${shoppingView===view}"><strong>${count}</strong><small>${label}</small></button>`).join('')}</div>
    ${shoppingCompletionNotice(toBuyCount,selected?mealBought.length:bought.length,selected?0:manualBought.length,selected)}
    <div class="shopping-grid simple-shopping" data-view="${shoppingView}" data-scope="${selected?'meal':'all'}"><div>
    <details class="simple-extra shopping-tools"><summary>More shopping options</summary><div class="shopping-side-actions">${btn(ic('printer')+' Print list','print','','btn btn-sm')}${btn('Copy whole plan','copy-shopping','','btn btn-sm')}${btn('Edit meal plan','go-planner','','btn btn-sm')}</div></details>
    <details id="shopping-to-buy" class="shopping-list-choice shopping-all-list" data-shopping-list="all"${(openShoppingLists===null||openShoppingLists.has('all'))?' open':''}${selected?' hidden':''}>
      <summary><strong>All ingredients for all meals</strong><span class="shopping-list-count">${pending} to buy</span></summary>
      <div class="shopping-list-body">
        <p class="hint">Shared ingredients are combined here; individual meal lists may repeat the same ingredient.</p>
        ${batchControl(items.length)}
        ${pending?'':complete?'<p class="shopping-list-empty">Nothing left to buy. Your purchases are under Bought.</p>':meals.length?'<p class="shopping-list-empty">Your Pantry covers the ingredients for your planned meals.</p>':'<p class="shopping-list-empty">Your shopping list is empty. Plan a meal to add its ingredients, or add an item yourself.</p>'}
        ${shoppingGroups(items)}
        ${manualToBuy.length?`<section class="shopping-group"><h3>Added by you <span>${manualToBuy.length} item${manualToBuy.length===1?'':'s'}</span></h3>${manualToBuy.map(m=>`<div class="shopping-item shopping-item-manual"><input class="check-round" id="manual-${esc(m.id)}" type="checkbox" data-action="tick-manual" data-id="${esc(m.id)}"><label for="manual-${esc(m.id)}">${esc(m.name)}</label><span class="item-qty">${esc(m.qty)}</span><button class="icon-btn" data-action="delete-manual" data-id="${esc(m.id)}" aria-label="Remove ${esc(m.name)}" style="width:27px;height:27px">${ic('trash')}</button></div>`).join('')}</section>`:''}
        ${stocked().length||partialStock().length?`<div class="notice" style="margin-top:14px"><strong>Check your pantry:</strong> The list subtracts the amounts saved in Pantry. Confirm you still have them before you shop. ${btn('Update pantry','go-pantry','','btn btn-sm')}</div>`:''}
      </div></details>
    ${selected?renderShoppingMeal(selected):`<details class="simple-extra shopping-individual" data-shopping-list="individual"${openShoppingLists?.has('individual')?' open':''}><summary>Shopping lists by meal</summary>${meals.map(renderShoppingMeal).join('')}</details>`}
    ${selected?`<section id="shopping-bought" class="bought-section" aria-labelledby="bought-heading"><div class="bought-section-header"><div><h2 id="bought-heading">Bought for this meal <span>${mealBought.length}</span></h2><p>These amounts are allocated from your purchases for this meal. Review or undo the actual purchases in the whole-plan basket.</p></div></div>
      ${mealBought.length?mealBought.map(item=>`<div class="bought-item"><span class="bought-done-icon" aria-hidden="true">✓</span><div class="bought-copy"><strong>${esc(item.name)}</strong><small>${ingredientAmount(item.fromBought,item.unit)} allocated</small></div></div>`).join(''):'<p class="shopping-list-empty">No bought ingredients allocated to this meal yet.</p>'}
      ${btn('View whole-plan basket','home-shopping','data-view="bought"','btn btn-primary')}</section>`:`<section id="shopping-bought" class="bought-section" aria-labelledby="bought-heading"><div class="bought-section-header"><div><div class="shop-section-kicker" style="margin:0">BOUGHT · READY TO PUT AWAY</div><h2 id="bought-heading">Your basket <span>${complete}</span></h2><p>Ticked items move here. When your shopping is home, review the actual quantities and add them together.</p></div></div>
      ${bought.length?btn(ic('pantry')+' Add bought items to Pantry','bulk-pantry-open','','btn btn-primary bulk-pantry-button'):''}
      ${complete?(boughtShowAll?[...bought.map(boughtRow),...manualBought.map(boughtManualRow)]:[...bought.map(boughtRow),...manualBought.map(boughtManualRow)].slice(0,3)).join(''):'<p class="shopping-list-empty">Nothing bought yet. Tick items on your shopping list to move them here.</p>'}
      ${complete>3?`<button class="bought-more" type="button" data-action="bought-toggle">${boughtShowAll?'Show fewer':'Show all '+complete+' bought items'}</button>`:''}
      ${complete?`<div class="bought-section-foot"><button class="btn btn-sm" type="button" data-action="clear-checks">Put all back on list</button></div>`:''}
    </section>`}
    <details id="shopping-covered" class="shopping-list-choice" data-shopping-list="covered"${openShoppingLists?.has('covered')?' open':''}${selected?' hidden':''}>
      <summary><strong>From pantry</strong><span class="shopping-list-count">${covered.length} from pantry</span></summary>
      <div class="shopping-list-body"><div class="shopping-pantry-check"><h3>Already at home</h3><p>These are the amounts allocated from your Pantry, including partially covered ingredients. Double-check you still have them before you shop.</p>
        ${covered.length?`<ul>${covered.map(item=>`<li><span><strong>${esc(item.name)}</strong><small>${ingredientAmount(item.covered,item.unit)} allocated · Need ${ingredientAmount(item.qty,item.unit)} · Have ${ingredientAmount(item.have,item.unit)}</small></span>${btn('Edit amount','pantry-edit',`data-key="${esc(item.key)}" aria-label="Edit pantry amount for ${esc(item.name)}"`,'btn btn-sm')}</li>`).join('')}</ul>`:'<p>No planned ingredients are covered by your recorded pantry yet.</p>'}
        <div style="margin-top:12px">${btn('View pantry','go-pantry','','btn btn-sm')}</div></div></div>
    </details>
    ${!selected&&all?`<div class="progress-track" style="margin-bottom:18px"><div class="progress-fill" style="width:${(complete/all*100).toFixed(1)}%"></div></div>`:''}
    </div><aside class="shopping-aside"><details class="retailer-card simple-extra"><summary>Shop online</summary><p>Open your chosen supermarket to do your shopping and arrange delivery there.</p><label class="field-label" for="retailer">Preferred retailer</label><select class="select-field" id="retailer"><option value="tesco" ${state.retailer==='tesco'?'selected':''}>Tesco</option><option value="sainsburys" ${state.retailer==='sainsburys'?'selected':''}>Sainsbury’s</option><option value="asda" ${state.retailer==='asda'?'selected':''}>Asda</option><option value="morrisons" ${state.retailer==='morrisons'?'selected':''}>Morrisons</option></select><button class="btn btn-primary" style="width:100%;margin-top:12px" data-action="open-retailer">Open supermarket ${ic('external')}</button><p class="hint" style="margin:11px 0 0"><strong>Demo limitation:</strong> Your basket does not transfer automatically. Copy your list and add products on the retailer's site. Orders and delivery are not processed by this app.</p></details>
    <details class="surface simple-extra"><summary>Add something extra</summary><p style="font-size:12px">Milk, snacks or anything not part of a recipe.</p><form id="add-item-form"><label class="field-label" for="extra-name">Item</label><input class="text-field" id="extra-name" name="name" required maxlength="65" placeholder="e.g. Milk"><label class="field-label" for="extra-qty" style="margin-top:10px">Quantity (optional)</label><input class="text-field" id="extra-qty" name="qty" maxlength="30" placeholder="e.g. 2 litres"><button class="btn btn-primary" style="margin-top:12px;width:100%" type="submit">${ic('plus')} Add to list</button></form></details></aside></div>`;
  }
  function renderPantryNearIdeas(hasStock){
    if(!hasStock)return '';
    const options=suggestedRecipes().filter(info=>info.ready||(info.near&&info.details.some(i=>i.have>0))).slice(0,3);
    if(!options.length)return '';
    return `<section class="pantry-panel simple-pantry-ideas"><h2>Ready &amp; nearly there</h2><p>Meals that match your recorded stock.</p>${options.map(({recipe:r,missing})=>`<button type="button" class="simple-pantry-recipe" data-action="recipe" data-id="${esc(r.id)}"><span class="mini-art theme-${r.theme}" aria-hidden="true">${r.emoji}${recipeCardPhoto(r.id)}</span><span><strong>${esc(r.title)}</strong><small>${missing.length?missing.length+' ingredient'+(missing.length===1?'':'s')+' missing':'Ready to cook'} · ${recipeDuration(r)}</small></span>${ic('arrow')}</button>`).join('')}${btn('See all pantry meal ideas','pantry-recipes','','btn') }</section>`;
  }
  function renderPantry(){
    const planned=needsForPlan(),missing=planned.filter(i=>i.missing>.001),covered=planned.filter(i=>i.missing<.001),inventory=Object.entries(state.inventory||{}).filter(([k,i])=>i&&i.qty>0).map(([key,item])=>({...item,key})).sort((a,b)=>a.aisle.localeCompare(b.aisle)||a.name.localeCompare(b.name));
    const old=legacyUnconfirmed(),visible=pantryShowAll?missing:missing.slice(0,5);
    const needRow=i=>`<div class="pantry-line ${i.have>0?'is-low':''}"><div class="pantry-line-copy"><strong>${esc(i.name)}</strong><small>For your plan: ${ingredientAmount(i.qty,i.unit)}${i.have>0?' · At home: '+ingredientAmount(i.have,i.unit):''}</small><span class="pantry-balance">Still need ${ingredientAmount(i.missing,i.unit)}</span></div><div class="pantry-line-actions"><button class="pantry-tap" type="button" data-action="pantry-edit" data-key="${esc(i.key)}">Set amount</button><button class="pantry-tap pantry-tap-strong" type="button" data-action="pantry-enough" data-key="${esc(i.key)}" aria-label="Confirm enough ${esc(i.name)} for the meal plan">Have enough</button></div></div>`;
    const stockRows=inventory.map(i=>{
      const name = i.name.toLocaleLowerCase('en-GB');
      const need = planned.find(p=>p.key===i.key);
      return `<div class="pantry-line is-covered pantry-stock-row" data-search-name="${esc(name)}"${name.includes(pantrySearch)?'':' hidden'}>
        <div class="pantry-line-copy">
          <strong>${esc(i.name)}</strong><span class="pantry-stock-qty">${ingredientAmount(i.qty,i.unit)} in stock</span>
          <small>${need ? (need.missing>0?'Your meal plan needs a little more':'Enough for this week’s meals') : 'Not currently needed for the meal plan'}</small>
        </div>
        <div class="pantry-line-actions">
          <button class="pantry-tap" type="button" data-action="pantry-edit" data-key="${esc(i.key)}" aria-label="Edit ${esc(i.name)}">Edit</button>
          <button class="pantry-tap pantry-remove" type="button" data-action="pantry-remove" data-key="${esc(i.key)}" aria-label="Remove ${esc(i.name)} from pantry">Remove</button>
        </div>
      </div>`;
    }).join('');
    const pantryActions=`<div class="pantry-heading-actions">
      ${btn('Cook with what’s in my pantry '+ic('arrow'),'pantry-recipes','','btn btn-primary')}
      ${btn(ic('plus')+' Add food','pantry-add','','btn')}
    </div>`;
    return `${pageHead('','My pantry','See what you have and what your meal plan still needs.',pantryActions)}
      <p class="simple-pantry-intro">Keep your stock up to date so you only buy what you need.</p>
      <div class="pantry-snapshot" aria-label="Pantry overview">
        <button type="button" class="pantry-stat pantry-stat-link" data-action="pantry-jump" data-target="pantry-stock-section" aria-controls="pantry-stock-section"><span>In stock</span><strong>${inventory.length}</strong><small>Tracked items</small><span class="pantry-stat-arrow" aria-hidden="true">↓</span></button>
        <button type="button" class="pantry-stat pantry-stat-link" data-action="pantry-jump" data-target="pantry-covered-section" aria-controls="pantry-covered-section" aria-expanded="${pantryShowCovered}"><span>Already covered</span><strong>${covered.length}</strong><small>Recipe ingredients</small><span class="pantry-stat-arrow" aria-hidden="true">↓</span></button>
        <button type="button" class="pantry-stat pantry-stat-link" data-action="pantry-jump" data-target="pantry-needed-section" aria-controls="pantry-needed-section"><span>Still to buy</span><strong>${missing.length}</strong><small>Recipe ingredients</small><span class="pantry-stat-arrow" aria-hidden="true">↓</span></button>
      </div>
      ${old.length?`<div class="pantry-insight warning" role="status"><strong>${old.length} old pantry item${old.length===1?'':'s'} need checking.</strong> The old app didn't save amounts, so these are not deducted yet. <button class="pantry-more" style="padding:0 4px" data-action="pantry-legacy-toggle">${pantryShowLegacy?'Hide':'Review amounts'}</button>${pantryShowLegacy?`<div class="pantry-legacy-check">${old.map(i=>`<button class="pantry-tap" style="margin:0 6px 6px 0" data-action="pantry-edit" data-key="${esc(i.key)}">${esc(i.name)} · Check amount</button>`).join('')}</div>`:''}</div>`:''}
      <section class="pantry-panel" id="pantry-stock-section" aria-labelledby="pantry-stock-title"><div class="pantry-panel-head"><div><h2 id="pantry-stock-title">What’s in your kitchen</h2><p>Keep track of the amounts you actually have. <strong>Check use-by dates and storage separately.</strong></p></div><span class="pantry-count">${inventory.length} stocked</span></div>
      <div class="pantry-stock-tools"><label style="width:100%"><span class="sr-only">Find pantry stock</span><input id="pantry-search" class="pantry-search" type="search" placeholder="Search your pantry" value="${esc(pantrySearch)}" aria-label="Search pantry items"></label></div>
      <div id="pantry-stock-rows">${inventory.length?stockRows:`<div class="pantry-empty">Your pantry is ready to fill. Add what you have at home so It’s Cooking Simple can avoid unnecessary shopping.</div>`}</div>
      <div style="margin-top:14px">${btn(ic('plus')+' Add something to the pantry','pantry-add','','btn')}</div>
      </section>
      ${renderPantryNearIdeas(inventory.length)}
      <section class="pantry-panel" id="pantry-needed-section" aria-labelledby="pantry-week-title"><div class="pantry-panel-head"><div><h2 id="pantry-week-title">Needed for your meal plan</h2><p>Calculated from the meals and portions you've chosen.</p></div><span class="pantry-count">${missing.length} to buy</span></div>
      ${missing.length?`<div class="pantry-insight">💡 Got an ingredient already? Choose <strong>Set amount</strong> to count what you have, or <strong>Have enough</strong> if you have the full amount for this week's meals.</div>${visible.map(needRow).join('')}${missing.length>5?`<button class="pantry-more" data-action="pantry-toggle-all">${pantryShowAll?'Show fewer':'Show all '+missing.length+' needed ingredients'} ${ic('arrow')}</button>`:''}`:`<div class="pantry-empty">${planned.length?'✓ Your confirmed pantry quantities cover every ingredient in your current meal plan.':'Plan a meal to see which ingredients you’ll need.'}</div>`}
      <section id="pantry-covered-section" aria-labelledby="pantry-covered-title"><div class="pantry-compact-heading"><strong id="pantry-covered-title">✓ ${covered.length} ingredients covered</strong><button type="button" class="pantry-more" data-action="pantry-covered" aria-expanded="${pantryShowCovered}" aria-controls="pantry-covered-rows">${pantryShowCovered?'Hide':'Show'} covered</button></div><div id="pantry-covered-rows"${pantryShowCovered?'':' hidden'}>${pantryShowCovered?(covered.length?covered.map(i=>`<div class="pantry-line is-covered"><div class="pantry-line-copy"><strong>${esc(i.name)}</strong><small>Need ${ingredientAmount(i.qty,i.unit)} · Have ${ingredientAmount(i.have,i.unit)}</small></div><button class="pantry-tap" data-action="pantry-edit" data-key="${esc(i.key)}">Edit</button></div>`).join(''):'<p class="pantry-empty">No planned ingredients are fully covered by your recorded pantry yet.</p>'):''}</div></section>
      <div style="margin-top:18px">${btn(ic('cart')+' See shopping list','go-shopping','','btn btn-primary')}</div></section>
<p class="footer-note">Quantities are saved only in this browser. After cooking, use “✓ Cooked” on the meal plan to deduct recorded stock once. Add your bought groceries together using “Add bought items to Pantry” on the shopping list, or add individual items. Update amounts when your supplies change.</p>`;
  }
  function openPantryEditor(key){
    const item=(state.inventory||{})[key]||catalogByKey(key)||needsForPlan().find(i=>i.key===key);
    if(!item)return;
    pantryReturnFocus=document.activeElement;
    const existing=stockAmount(key),planned=needsForPlan().find(i=>i.key===key);
    document.getElementById('modal-root').innerHTML=`<div class="modal-overlay" id="pantry-backdrop"><section class="pantry-edit-modal" role="dialog" aria-modal="true" aria-labelledby="pantry-edit-title"><div style="display:flex;justify-content:space-between;align-items:start;gap:12px"><div><div class="eyebrow">KITCHEN STOCK</div><h2 id="pantry-edit-title">${esc(item.name)}</h2></div><button class="icon-btn" data-action="pantry-close" aria-label="Close pantry editor">×</button></div><p>Enter what you have at home. Your shopping list will update automatically.</p>${planned?`<div class="pantry-detail">Your planned meals require <strong>${ingredientAmount(planned.qty,planned.unit)}</strong>.</div>`:''}<form id="pantry-stock-form" data-key="${esc(key)}"><label class="field-label" for="pantry-quantity">Amount in stock (${esc(item.unit)})</label><input class="text-field" id="pantry-quantity" name="quantity" inputmode="decimal" type="number" min="0" max="100000" step="any" required value="${existing||0}"><div class="pantry-edit-footer"><button class="btn" type="button" data-action="pantry-close">Cancel</button><button class="btn btn-primary" type="submit">Save amount</button></div></form>${existing?`<button class="btn btn-danger btn-sm" style="margin-top:10px" data-action="pantry-remove" data-key="${esc(key)}">Remove from pantry</button>`:''}</section></div>`;
    document.querySelector('#pantry-quantity')?.focus();document.querySelector('#pantry-quantity')?.select();
  }
  function openPantryAdd(manual=null){
    // Extra purchases may have free-form amounts. Ask the user to confirm the stock amount before saving.
    const raw=String(manual?.qty||'').trim();
    const parsed=raw.match(/^(\d+(?:[.,]\d+)?)\s*(g|kg|ml|litre|litres|tbsp|tsp|cloves|whole|tin|tins|pack|bunch|slices|cups|handful|pinch)?$/i);
    const preQty=parsed?Number(parsed[1].replace(',','.')):1;
    const preUnit=parsed?(parsed[2]||'whole').toLowerCase().replace('litres','litre').replace(/^tin$/,'tins'):'whole';
    pantryReturnFocus=document.activeElement;
    document.getElementById('modal-root').innerHTML=`<div class="modal-overlay" id="pantry-backdrop"><section class="pantry-edit-modal" role="dialog" aria-modal="true" aria-labelledby="pantry-add-title"><div style="display:flex;justify-content:space-between;gap:12px"><div><div class="eyebrow">YOUR PANTRY</div><h2 id="pantry-add-title">Add food</h2></div><button class="icon-btn" data-action="pantry-close" aria-label="Close">×</button></div><p>Start typing an ingredient from our recipes, or enter something else you keep at home.</p><form id="pantry-add-form" ${manual?`data-manual-id="${esc(manual.id)}"`:``}><label for="pantry-product" class="field-label">Food</label><input id="pantry-product" name="name" class="text-field" required maxlength="70" autocomplete="off" aria-describedby="pantry-match-hint" placeholder="e.g. Basmati rice" value="${esc(manual?.name||'')}"><div id="pantry-suggestions" aria-label="Matching ingredients" hidden style="margin-top:6px"></div><div class="pantry-edit-grid" style="margin-top:12px"><label><span class="field-label">Amount you have</span><input id="pantry-add-quantity" name="quantity" type="number" min="0.01" max="100000" step="any" class="text-field" inputmode="decimal" value="${preQty}" required></label><label><span class="field-label">Unit</span><select id="pantry-add-unit" name="unit" class="select-field">${PANTRY_UNITS.filter(u=>u!=='cups').map(u=>`<option value="${u}" ${u===preUnit?'selected':''}>${u}</option>`).join('')}</select></label></div><p id="pantry-match-hint" style="margin-top:9px;margin-bottom:0">${manual?'Confirm the amount before saving. This will move the item out of Bought.':'Tip: choose a matching recipe ingredient for automatic deductions.'}</p><div class="pantry-edit-footer"><button class="btn" type="button" data-action="pantry-close">Cancel</button><button class="btn btn-primary" type="submit">Add to pantry</button></div></form></section></div>`;
    if(manual?.name)updatePantryProductSearch(false);
    document.getElementById('pantry-product')?.focus();
  }
  function updatePantryProductSearch(show=true){
    const field=document.getElementById('pantry-product'),list=document.getElementById('pantry-suggestions'),unit=document.getElementById('pantry-add-unit'),hint=document.getElementById('pantry-match-hint');
    if(!field||!list||!unit||!hint)return;
    const selected=PANTRY_PRODUCTS.find(p=>p.id===field.dataset.productId&&stockNameKey(p.name)===stockNameKey(field.value));
    const matches=selected?[selected]:pantryProductMatches(field.value),products=show?pantryProductSuggestions(field.value):[];
    list.hidden=!products.length;
    list.innerHTML=products.map(p=>`<button type="button" class="pantry-tap" style="display:flex;width:100%;justify-content:space-between;align-items:center;gap:8px;text-align:left;margin-bottom:4px" data-action="pantry-suggest" data-product-id="${esc(p.id)}"><strong>${esc(p.name)}</strong><small>${esc([...new Set(p.items.map(i=>i.unit))].join(' / '))}</small></button>`).join('');
    if(matches.length===1){
      const p=matches[0],units=[...new Set(p.items.map(i=>i.unit))];
      const current=savedPantryMeasure(pantryKey(p.id,unit.value),1);
      if(!units.includes(normalUnit(current.unit,current.qty).unit)||(p.id==='garlic'&&unit.value==='whole'))unit.value=units[0];
      hint.textContent='✓ Matches a recipe ingredient — this stock will count towards your planned meals.'+(p.id==='chopped-tomatoes'?' Use grams; a standard recipe tin is 400g. Check your tin’s label.':p.id==='coconut-milk'?' Use millilitres; a standard recipe tin is 400ml. Check your tin’s label.':p.id==='carrots'?' Count medium carrots; an 80g equivalent is approximate.':p.id==='banana'?' Count bananas or fractions; 110g peeled is a medium-size estimate.':p.id==='broccoli'?' Use grams; floret sizes vary.':p.id==='peanut-butter'?' Use level tablespoons; 16g per tablespoon is approximate.':p.id==='fresh-parsley'?' Count bunches, with 30g as the reference pack.':'');
    }else if(matches.length>1){
      hint.textContent='Choose the matching ingredient above so your stock is counted correctly.';
    }else{
      hint.textContent=field.value.trim().length<2?'Type at least 2 letters to find ingredients.':'Choose a suggestion, or enter your own item if it is not listed.';
    }
  }
  function selectPantryProduct(id){
    const product=PANTRY_PRODUCTS.find(p=>p.id===id),field=document.getElementById('pantry-product');
    if(!product||!field)return;
    field.value=product.name;field.dataset.productId=id;
    const unit=document.getElementById('pantry-add-unit');
    if(unit&&!field.form?.dataset.manualId&&product.items.length===1)unit.value=product.items[0].unit;
    updatePantryProductSearch(false);
    document.getElementById('pantry-add-quantity')?.focus();
  }
  function closePantryModal(){const modal=document.getElementById('pantry-backdrop');if(modal)modal.remove();pantryReturnFocus?.focus?.();pantryReturnFocus=null;}
  // Keep shopping and pantry changes atomic when browser storage is unavailable.
  function shoppingStockSnapshot(){return JSON.stringify({inventory:state.inventory,pantry:state.pantry,purchased:state.purchased,manual:state.manual});}
  function saveShoppingStock(before){if(save())return true;Object.assign(state,JSON.parse(before));return false;}
  function updatePantryStock(key,qty,purchase){
    const item=(state.inventory||{})[key]||purchase||catalogByKey(key)||needsForPlan().find(i=>i.key===key);
    if(!item)return false;
    const before=shoppingStockSnapshot();
    if(!state.inventory||typeof state.inventory!=='object')state.inventory={};
    if(qty>0)state.inventory[key]={id:item.id,name:item.name,unit:item.unit,aisle:item.aisle,qty:Math.round(qty*100)/100};
    else delete state.inventory[key];
    // Once the user has explicitly reviewed an old yes/no item, stop asking to verify it.
    state.pantry=state.pantry.filter(id=>stockId(id)!==item.id);
    if(purchase)state.purchased=state.purchased.filter(i=>i!==purchase);
    if(!saveShoppingStock(before))return false;
    render();return true;
  }
  function recordPurchase(item,list){
    const {key}=item;
    const amount=list?item.buyQty:item.qty;
    let bought=state.purchased.find(p=>p.key===key);
    if(!bought){
      bought={key,id:item.id,name:item.name,qty:0,unit:item.unit,aisle:item.aisle};
      state.purchased.push(bought);
    }
    bought.qty=Math.round((bought.qty+amount)*100)/100;
    if(list){
      const meal=shoppingMealKey(list.meal);
      bought.mealAmounts??={};
      bought.mealAmounts[meal]=Math.round(((bought.mealAmounts[meal]||0)+item.qty)*100)/100;
    }
  }
  let lastIngredientBatch=null;
  function canUndoBatch(scope){
    return lastIngredientBatch?.scope===scope && lastIngredientBatch.after===JSON.stringify(state.purchased);
  }
  function batchControl(count,day=''){
    const attr='data-day="'+esc(day)+'"';
    if(canUndoBatch(day||'all'))return btn('Undo · Got all ingredients','undo-ingredients',attr,'btn secondary');
    return count?btn('Got all ingredients','buy-ingredients',attr):'';
  }
  function buyIngredients(day){
    const list=day?shoppingByMeal().find(entry=>entry.meal.day===day):null;
    const items=day?list?.items.filter(i=>i.qty>0):toBuyIngredients();
    if(!items?.length)return;
    const snapshot=shoppingStockSnapshot(),before=JSON.stringify(state.purchased);
    for(const item of items)recordPurchase(item,list);
    if(!saveShoppingStock(snapshot))return;
    lastIngredientBatch={scope:day||'all',before,after:JSON.stringify(state.purchased)};
    dismissedShoppingCompletion.delete(shoppingCompletionKey());
    render();
    toast(day?'Remaining ingredients for this meal moved to Bought':'Remaining ingredients for all meals moved to Bought');
  }
  function undoIngredients(day){
    if(!canUndoBatch(day||'all'))return;
    const before=shoppingStockSnapshot();
    state.purchased=JSON.parse(lastIngredientBatch.before);
    if(!saveShoppingStock(before))return;
    lastIngredientBatch=null;
    render();toast('Ingredients back on your shopping list');
  }
  function purchaseIngredient(key,day){
    const list=day?shoppingByMeal().find(entry=>entry.meal.day===day):null;
    const item=(day?list?.items:toBuyIngredients())?.find(i=>i.key===key&&i.qty>0);
    if(!item)return;
    const before=shoppingStockSnapshot();
    recordPurchase(item,list);
    if(!saveShoppingStock(before)){render();return;}
    const fromCheckbox=document.activeElement?.dataset.action==='tick-ingredient';
    dismissedShoppingCompletion.delete(shoppingCompletionKey());
    render();
    if(!focusShoppingCompletion()&&fromCheckbox)document.querySelector(`[data-shopping-list="${day||'all'}"] summary`)?.focus({preventScroll:true});
    toast(item.name+' moved to Bought · add to Pantry when home');
  }
  function undoPurchase(key){const before=shoppingStockSnapshot();state.purchased=state.purchased.filter(p=>p.key!==key);if(!saveShoppingStock(before))return;render();toast('Back on your shopping list')}
  let bulkPantrySnapshot=null;
  function openBulkPantryReview(){
    if(!state.purchased.length)return;
    bulkPantrySnapshot=state.purchased.map(p=>({...p}));
    document.getElementById('modal-root').innerHTML=`<div class="modal-overlay" id="bulk-pantry-backdrop"><section class="pantry-edit-modal" role="dialog" aria-modal="true" aria-labelledby="bulk-pantry-title"><h2 id="bulk-pantry-title">Add your shopping to Pantry</h2><p>Check the actual amounts you brought home. The defaults are recipe-list amounts, not necessarily full pack sizes. Enter 0 to leave an item in Bought.</p><form id="bulk-pantry-form"><div class="bulk-pantry-list">${bulkPantrySnapshot.map((p,index)=>`<label class="bulk-pantry-row"><span><strong>${esc(p.name)}</strong><small>List amount: ${ingredientAmount(p.qty,p.unit)}</small></span><span><input type="number" min="0" max="100000" step="0.01" required name="qty-${index}" value="${p.qty}" aria-label="Actual amount of ${esc(p.name)} received in ${esc(p.unit)}"> ${esc(p.unit==='whole'?'items':p.unit)}</span></label>`).join('')}</div><p class="hint">Extra items you typed yourself still need their quantity and unit confirmed separately.</p><div class="pantry-edit-footer"><button type="button" class="btn" data-action="bulk-pantry-close">Cancel</button><button class="btn btn-primary" type="submit">Confirm &amp; add to Pantry</button></div></form></section></div>`;
    document.querySelector('[data-action="bulk-pantry-close"]')?.focus();
  }
  function closeBulkPantryReview(){
    bulkPantrySnapshot=null;document.getElementById('bulk-pantry-backdrop')?.remove();document.querySelector('[data-action="bulk-pantry-open"]')?.focus();
  }
  function applyBulkPantry(purchases,amounts){
    const rows=purchases.map((p,index)=>({p,qty:amounts[index]}));
    if(rows.some(({p,qty})=>!Number.isFinite(qty)||qty<0||qty>100000||!state.purchased.some(x=>x.key===p.key&&x.qty===p.qty)))return -1;
    const confirmed=rows.filter(({qty})=>qty>0);
    if(!confirmed.length)return 0;
    state.inventory??={};
    for(const {p,qty} of confirmed){
      state.inventory[p.key]={id:p.id,name:p.name,unit:p.unit,aisle:p.aisle,qty:Math.round((stockAmount(p.key)+qty)*100)/100};
      state.pantry=state.pantry.filter(id=>stockId(id)!==p.id);
    }
    const keys=new Set(confirmed.map(({p})=>p.key));
    state.purchased=state.purchased.filter(p=>!keys.has(p.key));
    return confirmed.length;
  }
  function purchasedToPantry(key){
    const p=state.purchased.find(i=>i.key===key);if(!p)return;
    // We add exactly the amount ticked as bought, not the whole original recipe requirement.
    const total=stockAmount(key)+p.qty;
    if(updatePantryStock(key,total,p))toast(p.name+' added to pantry');
  }
  function renderHousehold(){return `${pageHead('BETTER TOGETHER','Your household','The people you plan and cook with.',btn(ic('settings')+' Settings','go-settings','','btn'))}<div class="setting-block"><div class="section-heading"><h2>${esc(state.name)}</h2><span class="badge-soft">Local demo</span></div><p>You can add names here to personalise this demo. You can vote for meals under “Cook tonight” by selecting a household name. Votes are saved on this phone only. Real invitations, accounts and automatic synchronisation across phones require a future backend.</p><div class="members">${state.members.map((name,i)=>`<div class="member"><div class="member-avatar">${esc(name.trim().slice(0,1).toUpperCase()||'?')}</div><span>${esc(name)}<small>${i===0?'This device':'Demo member'}</small></span>${i>0?`<button class="icon-btn" data-action="remove-member" data-index="${i}" aria-label="Remove ${esc(name)}" style="width:28px;height:28px">${ic('trash')}</button>`:''}</div>`).join('')}</div><form id="add-member-form" style="margin-top:18px;max-width:440px"><label class="field-label" for="member-name">Add a household member (demo)</label><div class="form-row"><input class="text-field" name="name" id="member-name" maxlength="40" required placeholder="First name"> <button class="btn btn-primary" type="submit">${ic('plus')} Add</button></div></form></div><div class="setting-block"><h3>Share your meal plan</h3><p>Copy a plain-text summary and send it in your family's usual messaging app. Edits will not sync automatically between devices.</p>${btn(ic('download')+' Copy meal plan','copy-plan','','btn btn-primary')} ${btn('♥ Family meal choices','go-tonight','','btn')}</div>${renderFoodPreferences()}`}
  function renderSettings(){
    const expanded=new Set(Array.from(document.querySelectorAll('#app .settings-section[open]'),item=>item.id));
    const section=(id,title,body)=>`<details class="setting-block settings-section" id="settings-${id}"${expanded.has('settings-'+id)?' open':''}>
      <summary id="settings-${id}-summary">${title}</summary>
      <div class="settings-section-body">${body}</div>
    </details>`;
    return `${pageHead('','Settings','')}
      ${section('appliances','Cooking appliances',renderApplianceSetup(true))}
      ${section('budget','Weekly dinner budget',`
        <p>Set an indicative budget for dinners on your plan. This does not track all groceries or actual receipts.</p>
        <div class="settings-control">
          <label class="field-label" for="budget">Weekly target (£)</label>
          <input class="text-field" id="budget" inputmode="decimal" type="number" min="1" max="2000" step="1" value="${esc(state.budget)}">
        </div>`)}
      ${section('portions','Default portions',`
        <p>New meals will use this number of portions unless you choose something different.</p>
        <div class="settings-control">
          <label class="field-label" for="servings">Portions per meal</label>
          <select id="servings" class="select-field">${Array.from({length:12},(_,i)=>i+1).map(n=>`<option ${n===state.servings?'selected':''} value="${n}">${n} ${n===1?'portion':'portions'}</option>`).join('')}</select>
        </div>`)}
      ${section('kitchen','Kitchen name',`
        <div class="settings-control">
          <label class="field-label" for="kitchen-name">Household name</label>
          <input class="text-field" id="kitchen-name" maxlength="48" value="${esc(state.name)}">
        </div>`)}
      ${section('backup','Back up or restore your kitchen',`
        <p>Your meal plan, shopping list, pantry, favourites and household details are saved on this device. There is no account or cloud recovery. Download a backup as JSON and keep a private copy somewhere separate from this device. Restoring a backup replaces your current kitchen data; it does not merge two kitchens. Do not store secrets or personal medical information here.</p>
        <div class="settings-actions">
          ${btn(ic('download')+' Download backup','export','','btn')}
          ${btn('Restore backup','restore-backup','','btn')}
          <input id="import-file" type="file" accept="application/json,.json" hidden>
        </div>`)}
      ${section('feedback','Feedback email',`
        <p>Tell us what works, suggest improvements or report a problem with the app.</p>
        <p><strong>${esc(feedbackEmail)}</strong></p>
        ${btn('Open email draft','general-feedback-email','','btn btn-primary')}
        <p class="hint">Your email app opens a draft for you to review and send. Please leave out sensitive personal information.</p>`)}
      ${section('reset','Start fresh',`
        <p>This clears your plans, favourites, shopping, pantry, cooking records and household details. Active timers, alarm settings and downloaded backups stay as they are.</p>
        ${btn(ic('trash')+' Clear kitchen data','reset','','btn btn-danger')}`)}
      ${section('privacy','Privacy','<p>Your kitchen is saved in this browser without an account or automatic sync. Anyone using the same browser profile can see it. Clearing site data can erase it.</p><p>Backups include household details and cooking records in a readable file. Keep them private. Optional notifications can show recipe names on the lock screen. External sites have their own privacy policies.</p>')}`;
  }
  function render(){
    refreshPlanDate();
    const expandedMealOptions=[...document.querySelectorAll('.simple-meal-options[open]')].map(el=>el.dataset.slot);
    const previousDateStrip=document.querySelector('.planner-dates');
    const dateScrollLeft=previousDateStrip?.scrollLeft||0;
    const shoppingLists=document.querySelectorAll('#app details[data-shopping-list]');
    if(shoppingLists.length&&renderedSection===page)openShoppingLists=new Set([...shoppingLists].filter(list=>list.open).map(list=>list.dataset.shoppingList));
    if(recipePage&&visibleRecipeId){renderNav();showRecipe(visibleRecipeId,recipePage?.day);return;}
    renderedSection=page;
    const categoriesOpen=document.querySelector('.filters-row .recipe-category-browser')?.open;renderNav();document.getElementById('app').innerHTML=state.appliances===null&&page==='recipes'?renderApplianceSetup():({home:renderHome,tonight:renderTonight,recipes:renderRecipes,school:renderSchool,planner:renderPlanner,shopping:renderShopping,pantry:renderPantry,household:renderHousehold,settings:renderSettings}[page]||renderHome)();const categoryBrowser=document.querySelector('.filters-row .recipe-category-browser');if(categoryBrowser)categoryBrowser.open=!!categoriesOpen;renderGlobalBeginnerTimers();document.title='It’s Cooking Simple · '+(navItems.find(n=>n[0]===page)||navItems[0])[1];
    for(const el of document.querySelectorAll('.simple-meal-options'))if(expandedMealOptions.includes(el.dataset.slot))el.open=true;
    const dateStrip=document.querySelector('.planner-dates');
    if(dateStrip){
      dateStrip.scrollLeft=dateScrollLeft;
      const activeDate=dateStrip.querySelector('[aria-pressed="true"]');
      if(activeDate){
        const stripRect=dateStrip.getBoundingClientRect(),dateRect=activeDate.getBoundingClientRect();
        if(dateRect.left<stripRect.left)dateStrip.scrollLeft+=dateRect.left-stripRect.left;
        else if(dateRect.right>stripRect.right)dateStrip.scrollLeft+=dateRect.right-stripRect.right;
      }
    }
  }
  function navigate(next,{fresh=false}={}){
    if(!navItems.some(n=>n[0]===next))next='home';
    if(next!==page)document.getElementById('toast').classList.remove('show');
    if(window.history.state?.cookTogetherRecipe||(next!==page&&window.history.state?.cookTogetherGuide)){
      // Replace the detail history entry when choosing another section directly.
      const {cookTogetherRecipe,cookTogetherGuide,cookTogetherPrep,cookTogetherCookReview,cookTogetherMealPicker,cookTogetherPickerSnapshot,...pageState}=window.history.state;
      closeModal();
      window.history.replaceState(pageState,'',pageHref(next));
    }else if(location.hash!=='#'+next)location.hash=next;
    if(renderedSection===page&&!recipePage&&!guideId&&!pickerDay) sectionScroll.set(page,window.scrollY||0);
    if(fresh){sectionScroll.set(next,0);renderedSection=null;}
    page=next;render();window.scrollTo({top:sectionScroll.get(next)||0,behavior:'instant'});
    document.getElementById('app').focus({preventScroll:true});
  }
  function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3200)}
  // v0.10: Hand-authored technique help for every currently featured recipe step.
  // Not a claim of kitchen testing. The guide is descriptive and does not change ingredients or stock.
  const COOK_TECHNIQUE_HELP = {"shepherds-pie":[["Cut the potatoes into similar-sized cubes so they cook together. After draining, shake the colander, let steam escape, then mash while hot.","A knife should pass through a potato without resistance. The mash should be fluffy, not watery."],["Spread half the mince in a hot pan and leave it for a minute before stirring. Repeat with the rest; pour away excess fat only if needed.","You want brown, slightly crisp patches on the meat, not pale mince swimming in liquid."],["Dice the carrots small so they soften in time. Stir the tomato purée against the hot pan for a minute to remove its raw taste.","The onion is soft, the carrots have started to yield, and the purée looks a deeper brick red."],["Keep the pan at a gentle bubble without the lid. Drag a spoon through the filling; if watery, simmer longer, and if dry, add water a splash at a time.","The gravy clings to the meat and vegetables instead of pooling like soup."],["Make small fork ridges in the mash; they turn crisp in the oven. Put the dish on a tray in case it bubbles over, and rest briefly before serving.","The filling bubbles around the edges and the potato peaks are golden. Confirm the minced lamb is fully cooked."]],"lamb-koftas":[["Grate only the yellow lemon zest, not the bitter white pith. Mix the yoghurt, garlic and lemon, then taste and adjust with a little juice.","The sauce tastes fresh and garlicky without sharpness overwhelming the yoghurt."],["Use your hands to mix the spices evenly into the lamb without squeezing it into a paste. Dampen your hands slightly to shape eight even pieces.","The koftas hold their shape and are similar thickness so they cook evenly."],["Give each kofta room in the pan. Turn with tongs every few minutes so all sides brown without breaking.","The outside has browned all around; verify minced lamb is thoroughly cooked in the centre, using a food thermometer where possible."],["Dice the salad small enough to fit inside a folded flatbread. Warm breads briefly one at a time—do not let them turn brittle.","The vegetables stay crisp and the bread bends without cracking."],["Start with a smear of yoghurt, then lamb and salad. Fold the bottom edge up first to catch the filling.","You get warm, savoury lamb, cool yoghurt and a bright lemon finish in each bite."]],"lamb-tagine":[["Dry the lamb with kitchen paper before browning, and cook it in batches. Steam stops good browning, so leave space between pieces.","The lamb picks up a golden-brown crust and the pan has tasty browned bits on its base."],["Keep the heat moderate so the onion sweetens rather than burns. Stir spices for about a minute after the vegetables soften.","The kitchen smells aromatic and the tomato purée deepens in colour without sticking black."],["Turn the heat down as soon as the liquid bubbles. Cover and check every 20 minutes, adding a splash of water if the base looks dry.","The liquid barely trembles rather than boiling hard. The lamb begins to soften when prodded with a fork."],["Drain and rinse the chickpeas. Leave the lid off so steam can escape and the sauce can thicken around the meat.","The sauce is glossy and coats a spoon. The lamb should be tender rather than chewy; cook longer if needed."],["Measure couscous and water using the packet directions, cover without stirring, then fluff with a fork instead of packing it down.","The couscous grains separate easily and the tagine tastes both warmly spiced and lightly tangy."]],"chicken-fajitas":[["Cut chicken into similarly sized strips on a separate board. Mix with the spice oil, then wash hands, boards and knives before touching salad or cooked food.","Every strip is evenly coated, and raw chicken has stayed away from ready-to-eat ingredients."],["Cut the onion and peppers into strips roughly as thick as the chicken. Stir the lime into the yoghurt a little at a time.","The vegetables will cook evenly, and the sauce tastes cool and bright rather than sour."],["Get the pan properly hot before adding chicken. Cook in batches; moving it too often stops golden edges forming.","The chicken has browned edges and is thoroughly cooked through; use a thermometer if possible rather than relying only on colour."],["Leave the vegetables untouched for 30–60 seconds between stirs so they char. Return only fully cooked chicken to the hot vegetables.","The peppers have browned spots but still have a little bite."],["Warm tortillas briefly so they fold easily. Add lime to the finished filling, then put the sauce in each wrap.","The filling tastes smoky and lively, and the tortillas are soft rather than dry."]],"pesto-chicken":[["Stir pasta shortly after adding it to boiling water. Before draining, scoop out starchy cooking water with a mug.","Pasta is tender with slight bite, and you have cloudy pasta water ready to loosen the sauce."],["Pat the chicken dry and spread it in a single layer. Flip it once golden; keep cooking until fully done.","The outside is lightly golden and the thickest pieces are fully cooked, checked with a food thermometer where possible."],["Put tomatoes cut-side down so they blister. Add garlic only at the end, because minced garlic burns quickly.","Tomatoes soften and release juices while the garlic smells fragrant, never bitter."],["Turn off the heat before adding pesto and cream cheese; high heat can make the sauce split. Add a spoonful of pasta water at a time.","The sauce looks smooth and creamy, and spinach is wilted but still green."],["Use tongs or two spoons to toss pasta through the sauce. Add water in small splashes rather than pouring in the whole mug.","The sauce clings to each piece with a light gloss and no thick clumps."]],"chicken-roast":[["Cut potatoes into equal 2 cm chunks so they finish together. Spread them across the tray rather than piling them up.","The potatoes and carrots have room to roast, not steam."],["Turn potatoes once with a spatula. Mix the honey-mustard glaze in a separate bowl so raw chicken never contaminates the unused portion.","The potatoes start to colour and the glaze is smooth with no clumps of mustard."],["Dry chicken with kitchen paper before glazing. Lay each thigh with space around it and add onion wedges between pieces.","Chicken is spread out, not stacked; heat can circulate around the pieces."],["Roast until the chicken is thoroughly cooked; a thermometer is the most reliable check. Brush with the clean reserved glaze only near the end to prevent burning.","The chicken is safely cooked and vegetables have browned edges. The glaze is shiny, not black."],["Rest chicken briefly on a clean plate, then spoon over roasting juices. If needed, leave the vegetables in the oven to crisp a little longer.","The potatoes are crisp at the edges and the chicken is juicy when sliced."]],"beef-chilli":[["Flatten a portion of mince against the hot pan, leave briefly, then break it into smaller pieces. Work in batches to avoid steaming.","Dark brown edges develop on the beef; cook minced beef thoroughly."],["Dice onion and pepper small so they disappear into the chilli. Add dry spices and purée after they soften, then stir constantly for one minute.","The onion is translucent and the spices smell toasted without scorching."],["Rinse kidney beans under running water, then add with tomatoes. Keep bubbles small, not a violent boil.","The sauce begins to thicken and the beans stay whole rather than breaking apart."],["Follow your rice packet’s liquid and timing. If chilli is too thin, cook it without a lid while rice finishes.","Rice is tender and fluffy; a spoon drawn through the chilli leaves a trail for a moment."],["Add lime in stages and taste after each squeeze. Salt little by little because seasoning is easier to add than remove.","The chilli tastes rich, gently smoky and balanced rather than flat or too sour."]],"beef-bolognese":[["Heat the pan before adding mince. Leave it undisturbed briefly to form a crust, then break it up and finish cooking it through.","There are dark brown patches and very little liquid left in the pan."],["Cut onion and carrot finely so they soften into the sauce. Stir them gently over medium heat; add garlic last.","Vegetables are soft and slightly golden; garlic smells pleasant, not burnt."],["Push the vegetables aside and stir tomato purée directly against the hot pan, then mix in the herbs and liquids.","Tomato purée turns darker red and loses its sharp raw smell."],["Let the ragù gently bubble with the lid slightly ajar. Scrape the bottom now and then and use a splash of water if it catches.","The sauce is thick enough to sit on pasta rather than run off into the bowl."],["Taste a spaghetti strand a minute before the packet time. Save starchy water before draining so you can finish the sauce.","Spaghetti has a little bite and the saved water looks cloudy."],["Toss pasta and ragù in the warm pan, adding a spoonful of pasta water at a time to help it cling.","Every strand has an even glossy coating; cheese melts into the warm pasta."]],"beef-stew":[["Pat beef dry before dusting lightly with flour. Brown one batch at a time so the pot remains hot.","Beef has a caramel-brown crust; the base of the pot has brown bits, not black burnt bits."],["Slice onions evenly and give them time over medium heat. Stir more frequently as they turn golden to avoid scorching.","Onions become soft, sweet-smelling and deep golden."],["Add a little stock first and scrape the pot base with a wooden spoon. Those browned bits carry flavour into the sauce.","The bottom comes clean and the liquid turns a deep savoury brown."],["Keep heat low and the lid on. Check every so often; if bubbling hard, turn the heat down.","Only occasional small bubbles break the surface, and beef gradually softens."],["Cut potatoes into similar pieces and test with a fork. If beef is still chewy, continue gentle cooking rather than raising the heat.","Beef pulls apart easily and potatoes can be pierced without effort."]],"tomato-pasta":[["Use enough boiling water for pasta to move freely. Take it out just before fully tender because it will finish in the sauce.","Pasta bends easily but has a little bite; save a mug of cloudy cooking water."],["Keep the heat low and stir the onion so it becomes sweet without browning deeply. Add garlic near the end.","Onion is translucent and soft; garlic smells fragrant, not bitter."],["Fry tomato purée for one minute, then simmer passata steadily while stirring now and then.","Sauce darkens slightly and thickens so it coats the spoon."],["Reduce heat before mixing in cream cheese. Stir until smooth, then fold spinach gently until wilted.","The sauce is smooth and glossy; spinach has softened without going grey."],["Toss pasta with small spoonfuls of pasta water. Add lemon only after tasting the sauce first.","The sauce hugs every pasta shape instead of collecting in a puddle."]],"mushroom-risotto":[["Brown mushrooms in batches and avoid salting heavily at the start, which can draw out moisture. Keep the stock warm on a low heat.","Mushrooms are golden at the edges and stock stays warm without boiling away."],["Cook diced onion slowly in butter so it softens without browning. Add garlic and thyme briefly at the end.","Onion is tender and sweet; there is no burnt garlic smell."],["Coat the grains in butter until glossy. Add one ladle of stock, stir gently, and wait until mostly absorbed before adding more.","Rice looks shiny and you can briefly see the pan bottom when stirring."],["Keep adding warm stock gradually. Taste a grain near the end rather than relying only on the timer.","Rice is creamy but holds a tiny bite at its centre; it should still spread gently on a plate."],["Turn the heat off before folding in cheese and butter. Let it settle covered for two minutes, then loosen with stock if too stiff.","The risotto flows softly off a spoon rather than sitting like a solid mound."]],"halloumi-couscous":[["Cut courgette and peppers to similar sizes. Drain chickpeas thoroughly so they roast rather than steam.","Vegetables are roughly even and chickpeas feel mostly dry."],["Use two trays if everything is crowded. Stir halfway through roasting to expose fresh surfaces to the heat.","Vegetable edges brown and the chickpeas get a little crisp."],["Pour over the exact amount of boiling water shown on your couscous packet. Keep covered for the full resting time.","Couscous is fluffy with no hard centre or wet pool underneath."],["Pat halloumi slices dry and put them in a hot, dry non-stick pan. Leave until golden before flipping.","Both faces have a crisp golden crust but the centre stays soft."],["Mix lemon through couscous first, then top with vegetables and halloumi. Add yoghurt little by little if the harissa is hot.","The bowl balances tangy, spicy and salty flavours rather than tasting too fiery."]],"salmon-traybake":[["Cut potatoes into similar chunks. Keep them spaced apart and turn halfway through for even colour.","They begin to develop golden edges rather than staying pale and soft."],["Cut broccoli florets into similar-sized pieces. Coat lightly in oil and tuck them between—not under—the potatoes.","Broccoli stays bright green with a few roasted tips."],["Position salmon skin-side down if it has skin, leaving space around each fillet. Check the thickest part for safe doneness.","The fish is opaque and flakes easily at its thickest part; use a thermometer when uncertain."],["Grate only the coloured lemon zest. Crush garlic finely and whisk the ingredients until mixed.","The dressing tastes fresh with gentle mustard and no overpowering raw garlic bite."],["Check the potatoes with a knife and the fish independently; one may be ready before the other. Add dressing right before eating.","Potatoes are tender and crisp, fish safely cooked, and the dressing smells bright."]],"tuna-pasta":[["Undercook pasta slightly because it will soften more in the oven. Save cooking water before draining.","Pasta is still a little firm in the middle and will not collapse after baking."],["Cook garlic only briefly in warm oil. Add tomatoes and mustard promptly and stir while the sauce reduces.","Garlic is fragrant, and sauce thickens without burning on the base."],["Lower the heat before adding cream cheese. Drain the cans thoroughly so the sauce stays rich rather than watery.","Sauce is creamy and tuna is in small flakes throughout."],["Stir until every pasta shape is coated. Sprinkle the cheese right to the edges of the dish for a golden top.","The dish is moist, not soupy, with an even cheese layer."],["Rest the bake for a few minutes so it sets slightly. Check the centre is hot before serving.","The top is golden and bubbling, and the centre is thoroughly heated."]],"cod-parcels":[["Use baking parchment, not ordinary writing paper. Place each sheet on a tray and raise its edges like a shallow bowl.","The paper holds the ingredients without juices running onto the tray."],["Spread vegetables beside the cod, not all piled on top. Add only a little lemon juice so the parcels do not flood.","Each portion has a neat bed of vegetables and fish with a little seasoned oil."],["Fold the paper several times along each edge to seal but leave a pocket of air for steam. Check fish doneness carefully.","Steam stays inside while cooking; the thickest part of the cod becomes opaque and flakes easily."],["Measure couscous and boiling water exactly as the packet suggests; cover, wait, then fluff with a fork.","Grains are tender and separate, without a wet clump at the bottom."],["Open the far edge of each parcel first and keep your face and hands away from escaping steam.","Juices stay in the parcel so you can pour them over the couscous."]],"sausage-gnocchi":[["Cut sausages with a clean knife and give each piece space to brown in the pan. Continue cooking until fully cooked inside.","The pieces have deep browned edges and are safely cooked through."],["Dice onion finely so it softens quickly. Stir the garlic, paprika and purée constantly for the final minute.","Onion is tender, and the spice mixture smells smoky without burning."],["Simmer without the lid and stir the base so tomato sauce does not catch. Taste before adding extra salt.","Sauce coats a spoon and tastes savoury rather than watery."],["Check your gnocchi packet for whether it needs boiling first; some kinds can cook directly in sauce. Stir gently to avoid breaking them.","Gnocchi becomes tender, with no floury centre or dry sauce."],["Wilt spinach at the end, then cover briefly for cheese to melt. Serve while piping hot.","Spinach stays green and cheese forms soft melted strands."]],"pork-chops":[["Cut potatoes evenly and boil until a knife slides through. Drain well and mash while still hot.","Mash is smooth and fluffy, without watery lumps."],["Dry chops with kitchen paper so they sear. Brown both sides, then reduce the heat to finish safely; thickness changes cooking time.","Chops have a golden crust and are properly cooked inside—check with a food thermometer where possible."],["Slice apples thinly so they soften quickly in the warm pan. Do not burn the pan juices; add a tiny splash of water if needed.","Apple edges soften and brown, and the pan smells sweet rather than scorched."],["Pour stock into the warm pan and use a wooden spoon to scrape up the tasty brown bits. Simmer rather than boiling hard.","Sauce slightly thickens and clings to the spoon."],["Steam broccoli with a lid and only a little water; check with a fork. Add resting juices to the sauce just before serving.","Broccoli is vibrant and tender; sauce tastes sweet-tangy and pork is fully cooked."]],"pork-stirfry":[["Stir cornflour into the cool liquids first to prevent lumps. Taste the sauce before adding it to raw ingredients.","The sauce is smooth and pourable with no white clumps."],["Follow the noodle packet rather than guessing. Rinse briefly and loosen with a fork or tongs.","The noodles are flexible and separate without turning mushy."],["Preheat your pan until hot, add a thin layer of pork, and work in batches. Keep raw pork away from the cooked portion.","Pork browns at the edges and is fully cooked before you put it aside."],["Keep vegetables moving over a high heat. Add cooked pork back only after vegetables have started to soften.","Vegetables are bright and still slightly crisp."],["Stir the sauce just before pouring because cornflour settles. Toss until glossy, then briefly fold through noodles.","Sauce turns shiny and coats everything, with no chalky taste."]],"chickpea-curry":[["Rinse rice until water runs clearer if your packet recommends it, then follow the packet’s water ratio and timing.","Grains are tender and fluffy, rather than wet or clumped."],["Chop onion small and cook at medium heat, stirring occasionally. Be patient: softened golden onions give the curry depth.","Onion is lightly golden and sweet-smelling, not raw and sharp."],["Keep spices moving for a minute. If the pan looks dry, add a spoonful of water rather than turning up the heat.","Spices become aromatic but do not blacken or taste bitter."],["Leave the sauce uncovered so steam can escape. Stir occasionally along the base to prevent sticking.","Curry is creamy and thick enough to coat a spoon, not watery."],["Fold spinach in gradually; it shrinks fast. Taste only once the curry has finished simmering, then adjust lime and salt.","Spinach is wilted and bright, and the finished curry tastes creamy with a fresh tang."]],"lentil-bolognese":[["Chop vegetables into small even pieces so they soften into the sauce. Cook mushrooms long enough to lose their water.","Mushrooms shrink and lightly brown; onion and carrot are tender."],["Stir paprika and tomato purée against the hot pan for a minute, lowering heat if it catches.","Purée looks darker and spices smell warm, not burnt."],["Rinse lentils if canned, then simmer the sauce uncovered. Stir the bottom occasionally and add water only if it looks dry.","The sauce is thick and glossy with distinct lentils, not a thin soup."],["Salt the boiling pasta water lightly and taste a strand near the end. Save a mug of water before draining.","Pasta is tender with some bite; cloudy water can loosen your sauce."],["Toss pasta and ragù with a little reserved water. Add balsamic in small amounts and taste after each addition.","Sauce clings to the pasta and tastes savoury with a subtle tang."]],"mint-lamb-meatballs":[["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."]],"greek-lamb-traybake":[["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Use a gentle simmer rather than a hard boil; add liquid a tablespoon at a time if drying out.","Sauce should bubble softly and coat a spoon; follow pack and safe-cooking guidance."],["Taste a small spoonful after the food is safely cooked; add citrus or salt gradually.","The food should be safely cooked, balanced in flavour and ready to serve without further cooking."]],"lamb-aubergine-rice":[["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."],["Leave space between pieces in the pan or on the tray so moisture can evaporate.","Look for golden colour developing, not just ingredients turning grey."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."]],"ginger-chicken-rice":[["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."]],"lemon-chicken-orzo":[["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."]],"creamy-chicken-mushroom":[["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."]],"beef-sesame-rice":[["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."]],"beef-pepper-skillet":[["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."],["Leave space between pieces in the pan or on the tray so moisture can evaporate.","Look for golden colour developing, not just ingredients turning grey."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Taste a small spoonful after the food is safely cooked; add citrus or salt gradually.","The food should be safely cooked, balanced in flavour and ready to serve without further cooking."]],"beef-sweet-potato-pie":[["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."]],"sweet-potato-enchiladas":[["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Taste a small spoonful after the food is safely cooked; add citrus or salt gradually.","The food should be safely cooked, balanced in flavour and ready to serve without further cooking."]],"paneer-pea-masala":[["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."]],"spinach-mushroom-gnocchi":[["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Leave space between pieces in the pan or on the tray so moisture can evaporate.","Look for golden colour developing, not just ingredients turning grey."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Use a gentle simmer rather than a hard boil; add liquid a tablespoon at a time if drying out.","Sauce should bubble softly and coat a spoon; follow pack and safe-cooking guidance."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."]],"paprika-cod-beans":[["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."]],"miso-salmon-rice":[["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Taste a small spoonful after the food is safely cooked; add citrus or salt gradually.","The food should be safely cooked, balanced in flavour and ready to serve without further cooking."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."]],"crunchy-fish-tacos":[["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."]],"ginger-pork-noodles":[["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."]],"pork-apple-meatballs":[["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."]],"paprika-pork-pepper-rice":[["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."],["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."],["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."],["Handle raw food on a separate clean board; wash hands and equipment, and follow pack instructions.","Check the centre is safely cooked as required for the food; appearance alone may be misleading."]],"roasted-cauliflower-lentils":[["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Use the oven setting named in the method and spread pieces in a single layer; check more than the clock.","Look for the described tender or browned texture, and verify safe cooking where needed."],["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."]],"lemon-chickpea-orzo":[["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."],["Use a gentle simmer rather than a hard boil; add liquid a tablespoon at a time if drying out.","Sauce should bubble softly and coat a spoon; follow pack and safe-cooking guidance."],["Taste a small spoonful after the food is safely cooked; add citrus or salt gradually.","The food should be safely cooked, balanced in flavour and ready to serve without further cooking."]],"smoky-tofu-peanut-noodles":[["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Follow the rice packaging for rinsing, water and timing; drain or fluff carefully away from hot steam.","Cooked grains should be tender with no hard centre; cool any leftover rice quickly."],["Stir spices briefly over moderate heat; lower heat if they start catching.","The smell should be fragrant, never burnt or acrid."],["Use a stable chopping board for prep and cook aromatics on moderate heat, stirring to avoid burning.","Onions soften and turn translucent or golden; garlic should smell fragrant, not bitter."],["Keep the liquid bubbling gently, not vigorously. Stir often enough to prevent sticking.","A sauce is reduced when it coats the ingredients and no longer seems watery."]]};
  let guideShowHelp=true;
  function stepTechniqueHelp(r,zeroBasedIndex){
    const note=COOK_TECHNIQUE_HELP[r.id]?.[zeroBasedIndex];
    if(!note)return {how:'Work through this instruction one action at a time. Take your time and refer to the full recipe if unsure.',look:'Check the dish carefully before proceeding, especially for safe cooking.'};
    return {how:note[0],look:note[1]};
  }
  // Cook-along is a reading guide. It NEVER consumes pantry stock automatically.
  const guideStorageKey=()=>`${guideDay||'recipe'}|${guideId}`;
  function sauceInsertStep(r){
    const n=guideTaskCount(r),s=sauceFor(r),after=Number.isInteger(s?.afterTask)?s.afterTask:n-1;
    return Math.min(n+1,Math.max(1,after+1));
  }
  const guideHasSauce=(r,p)=>!!(p?.sauceEnabled&&sauceFor(r));
  const guideFinalStep=(r,p)=>guideTaskCount(r)+(guideHasSauce(r,p)?2:1);
  function guideTaskIndexForStep(r,p){
    const step=Number(p.step),n=guideTaskCount(r),slot=sauceInsertStep(r),extra=guideHasSauce(r,p);
    if(step<1||step>n+(extra?1:0)||(extra&&step===slot))return -1;
    return step-1-(extra&&step>slot?1:0);
  }
  function setGuideSauceFlag(r,p,enabled){
    const old=guideHasSauce(r,p),next=!!(enabled&&sauceFor(r)),slot=sauceInsertStep(r);
    if(old!==next&&p.sauceTimelineVersion===1){
      if(next&&p.step>=slot)p.step++;
      else if(!next&&p.step>=slot)p.step=p.step===slot?Math.max(0,slot-1):p.step-1;
    }
    p.sauceEnabled=next;
  }
  function guideProgress(){
    if(!state.cookAlong||typeof state.cookAlong!=='object')state.cookAlong={};
    const key=guideStorageKey(),r=recipeById(guideId),n=guideTaskCount(r);
    if(!state.cookAlong[key])state.cookAlong[key]={step:0,checked:[],portions:guideServings,instructionsVersion:guideRevision(r),sauceEnabled:!!(guideDay&&state.plan[guideDay]?.sauceEnabled),sauceTimelineVersion:1};
    const p=state.cookAlong[key];
    if(typeof p.sauceEnabled!=='boolean')p.sauceEnabled=false;
    if(p.sauceTimelineVersion!==1){
      const old=Math.max(0,Math.floor(Number(p.step)||0)),slot=sauceInsertStep(r);
      if(guideHasSauce(r,p)){
        if(old===n)p.step=slot;
        else if(old===n+1)p.step=n+1;
        else if(old===n+2)p.step=n+2;
        else if(old>=slot&&old<n)p.step=old+1;
      }
      p.sauceTimelineVersion=1;save();
    }
    p.step=Math.min(guideFinalStep(r,p),Math.max(0,Math.floor(Number(p.step)||0)));
    if(!Array.isArray(p.checked))p.checked=[];
    return p;
  }
  function openCookAlong(id,day,restoredPortions,opener){
    guidePrepReviewKey=null;guidePrepScrollTop=0;
    const r=recipeById(id);if(!r)return;
    const planned=day&&state.plan[day]?.id===id?day:null;
    guideId=id;guideDay=planned;
    // Recipe popup portions are used when cooking outside a planned day.
    guideServings=r.fixedBatch?r.servings:(planned?state.plan[planned].servings:(restoredPortions??Math.max(1,Math.min(12,Number(document.getElementById('meal-portions')?.value)||state.servings))));
    if(!window.history.state?.cookTogetherGuide){
      guideOpener=opener;
      window.history.pushState({...window.history.state,cookTogetherGuide:{id,day:planned,page,portions:guideServings}},'');
    }
    const stored=state.cookAlong?.[`${planned||'recipe'}|${id}`];
    if(planned&&stored)setGuideSauceFlag(r,stored,!!state.plan[planned].sauceEnabled);
    if(stored&&Number(stored.portions)!==guideServings){stored.portions=guideServings;stored.checked=[];stored.step=0;save()}if(stored&&stored.step===1&&!stored.prepVisitedV22){stored.step=0;save()}
    guideShowIngredients=false;guideShowHelp=true;visibleRecipeId=id;
    document.body.classList.add('guide-open');renderCookAlong();
  }

  // v0.16: Ingredients are shown again only at their relevant cooking step, not as a giant block.
  const GUIDE_STEP_PREP = {"shepherds-pie":{"0":["potatoes"],"1":["lamb-mince"],"2":["onion","carrots"],"3":["veg-stock"],"4":["butter"]},"lamb-koftas":{"0":["garlic","lemon"],"1":["red-onion","lamb-mince"],"3":["cucumber","tomatoes"]},"lamb-tagine":{"0":["diced-lamb"],"1":["onion","carrots"],"2":["dried-apricots"],"3":["chickpeas"],"4":["couscous","lemon"]},"chicken-fajitas":{"0":["chicken"],"1":["peppers","onion","lime"],"4":["tortillas"]},"pesto-chicken":{"0":["pasta"],"1":["chicken"],"2":["cherry-tomatoes","garlic"],"3":["spinach"],"4":["lemon"]},"chicken-roast":{"0":["potatoes","carrots","red-onion"],"1":["garlic","lemon"],"2":["chicken-thighs"]},"beef-chilli":{"0":["beef-mince"],"1":["onion","peppers","garlic"],"2":["kidney-beans"],"3":["rice"],"4":["lime"]},"beef-bolognese":{"0":["beef-mince"],"1":["onion","carrots"],"2":["garlic"],"4":["spaghetti"],"5":["hard-cheese"]},"beef-stew":{"0":["diced-beef","plain-flour"],"1":["onion","garlic","carrots"],"4":["potatoes"]},"tomato-pasta":{"0":["pasta"],"1":["onion","garlic"],"3":["spinach"],"4":["lemon"]},"mushroom-risotto":{"0":["mushrooms","veg-stock"],"1":["onion","garlic"],"2":["risotto-rice"],"4":["lemon"]},"halloumi-couscous":{"0":["courgette","peppers","chickpeas"],"2":["couscous"],"3":["halloumi"],"4":["lemon","fresh-parsley"]},"salmon-traybake":{"0":["potatoes"],"1":["broccoli"],"2":["salmon"],"3":["garlic","lemon"]},"tuna-pasta":{"0":["pasta"],"1":["garlic"],"2":["tuna","sweetcorn"],"3":["cheddar"]},"cod-parcels":{"0":["cod","cherry-tomatoes","garlic"],"3":["couscous","fresh-parsley"]},"sausage-gnocchi":{"0":["sausages"],"1":["onion","garlic"],"3":["gnocchi"],"4":["spinach","cheddar"]},"pork-chops":{"0":["potatoes"],"1":["pork-chops"],"2":["apples"],"4":["broccoli"]},"pork-stirfry":{"0":["fresh-ginger","garlic"],"1":["rice-noodles"],"2":["pork-strips"],"3":["stirfry-veg"],"4":["lime"]},"chickpea-curry":{"0":["rice"],"1":["onion"],"2":["garlic","fresh-ginger"],"3":["chickpeas"],"4":["spinach","lime"]},"lentil-bolognese":{"0":["onion","carrots","mushrooms"],"1":["garlic"],"2":["lentils"],"3":["spaghetti"]},"three-bean-chilli":{"0":["onion","peppers","garlic","kidney-beans","black-beans","cannellini-beans"],"5":["rice","lime"]},"veggie-fajitas":{"0":["peppers","onion","mushrooms"],"1":["rapeseed-oil"],"2":["garlic"],"3":["black-beans"],"4":["tomatoes","fresh-coriander","lime","tortillas"]},"mint-lamb-meatballs":{"0":["red-onion","garlic","fresh-mint","lamb-mince"],"1":["olive-oil"],"2":["passata"],"3":["couscous","veg-stock","lemon"]},"greek-lamb-traybake":{"0":["potatoes","red-onion","courgette"],"1":["garlic","lemon"],"2":["lamb-leg-steak","cherry-tomatoes"],"4":["feta"]},"lamb-aubergine-rice":{"0":["aubergine","onion","garlic","rice"],"2":["lamb-mince"],"4":["lemon","plain-yoghurt"]},"ginger-chicken-rice":{"0":["chicken","rice","broccoli"],"1":["fresh-ginger","garlic","lime"],"3":["broccoli"]},"lemon-chicken-orzo":{"0":["onion","garlic","baby-spinach"],"1":["chicken-thighs"],"2":["orzo","veg-stock"],"4":["lemon","vegetarian-cheese"]},"creamy-chicken-mushroom":{"0":["potatoes","mushrooms","onion","garlic"],"1":["chicken"],"3":["dijon-mustard"],"4":["cream-cheese"]},"beef-sesame-rice":{"0":["rice","carrots","spring-onions","fresh-ginger"],"1":["beef-mince"],"3":["soy-sauce","honey"]},"beef-pepper-skillet":{"0":["rice-noodles","peppers","red-onion","garlic"],"1":["beef-strips"],"4":["lime"]},"beef-sweet-potato-pie":{"0":["sweet-potatoes"],"1":["beef-mince"],"2":["onion","carrots","garlic"],"3":["frozen-peas"],"4":["butter"]},"sweet-potato-enchiladas":{"0":["sweet-potatoes"],"1":["black-beans","red-onion","lime"],"2":["tortillas","passata"],"3":["cheddar"]},"paneer-pea-masala":{"0":["rice","onion","garlic","fresh-ginger","paneer"],"2":["chopped-tomatoes","garam-masala"],"3":["frozen-peas"]},"spinach-mushroom-gnocchi":{"0":["mushrooms","garlic","spinach","gnocchi"],"3":["spinach"],"4":["lemon","vegetarian-cheese"]},"paprika-cod-beans":{"0":["cod","butter-beans","onion","garlic"],"2":["chopped-tomatoes"],"4":["baby-spinach","lemon","fresh-parsley"]},"miso-salmon-rice":{"0":["rice","cucumber","spring-onions"],"1":["salmon","white-miso"],"3":["lime","sesame-oil"]},"crunchy-fish-tacos":{"0":["white-fish","red-cabbage","carrots"],"1":["plain-flour","eggs","breadcrumbs"],"2":["rapeseed-oil"],"3":["plain-yoghurt","tortillas"]},"ginger-pork-noodles":{"0":["rice-noodles","fresh-ginger","garlic"],"1":["pork-strips"],"2":["stirfry-veg"],"4":["sesame-seeds"]},"pork-apple-meatballs":{"0":["potatoes","apples","onion"],"1":["pork-mince","breadcrumbs"],"3":["veg-stock","dijon-mustard"]},"paprika-pork-pepper-rice":{"0":["onion","peppers","garlic","rice"],"1":["pork-strips"],"3":["chopped-tomatoes","veg-stock"],"4":["frozen-peas","lemon"]},"roasted-cauliflower-lentils":{"0":["cauliflower"],"1":["onion","garlic","fresh-ginger"],"2":["red-lentils","veg-stock"],"3":["coconut-milk"],"4":["lime"]},"lemon-chickpea-orzo":{"0":["onion","garlic","chickpeas","baby-spinach"],"2":["orzo","veg-stock"],"4":["lemon","fresh-parsley"]},"smoky-tofu-peanut-noodles":{"0":["firm-tofu","carrots","peppers"],"1":["rice-noodles","peanut-butter","soy-sauce"],"2":["firm-tofu"],"3":["garlic","fresh-ginger"]}};
  // v0.19: Stage-specific teaching, not generic stock advice or a copied prep checklist.
  // Explicit overrides are authored against the actual cooking steps shown to a novice.
  const STEP_PREP_OVERRIDES = {
    'beef-pepper-skillet': {
      0:['rice-noodles','peppers','red-onion','fresh-ginger','garlic'],
      1:['beef-strips'],
      2:[],
      3:['soy-sauce','sesame-oil'],
      4:['lime']
    },
    'pesto-chicken':{
      0:['pasta','cherry-tomatoes','garlic','spinach','pesto','cream-cheese'],
      1:['chicken'],
      2:[],3:[],4:['lemon']
    }
  };
  const STEP_TEACHING_OVERRIDES = {
    'beef-pepper-skillet':[
      {how:'Start the noodles first. While the water heats or the noodles cook, prepare the peppers, onion, ginger and garlic in that order. The vegetables are already cut when the wok needs them. Keep noodle cooking time and any rinsing specific to the noodles you are using.',look:'Noodles are flexible and tender but not falling apart. Peppers and onion are thin strips; garlic and ginger are ready to add later.'},
      {how:'Ask your butcher for the required weight shown above, or weigh loose meat on kitchen scales. Dry the strips before searing. Leave space between pieces and cook in batches so liquid evaporates and the surface browns. Use separate clean equipment for cooked meat, and check the food is cooked safely.',look:'Strips have browned surfaces and are hot and safely cooked throughout, rather than grey and steaming in pooled liquid.'},
      {how:'Add peppers and onion first; give them their full 4–5 minutes to soften and colour. Only then add garlic and ginger for about 30 seconds. Stir continually at that point and lower heat if you see the garlic darkening.',look:'Vegetables have a few caramelised edges and a little crunch. Garlic and ginger smell fragrant, not scorched.'},
      {how:'Keep the heat at medium while combining. Add soy sauce and sesame oil with a little water, then lift noodles from underneath using tongs until the liquid coats them. Return beef last and warm all ingredients through. Add water a spoonful at a time if sticking.',look:'The noodles are glossy and loosened, not clumped or oily; beef is thoroughly heated before serving.'},
      {how:'Turn the hob off before adding lime. Squeeze just a little at first; toss and taste a small portion once the dish is safely cooked. Soy sauce provides saltiness, so adjust acidity before adding seasoning.',look:'The noodles are coated, peppers retain some bite and the dish tastes savoury with a fresh lime finish.'}
    ],
    'pesto-chicken':[
      {how:'Start pasta first. While it boils, halve the tomatoes, crush garlic and measure the sauce ingredients on a clean board. Set the pasta timer a minute short of the packet time; save a mug of water before draining.',look:'Pasta is cooked but still slightly firm, and all the vegetables and sauce ingredients are ready for their steps.'},
      {how:'Use the displayed weight of chicken, even if it came from a butcher without a packet. Cut pieces to similar sizes on a separate board, cook in a single layer, and turn to brown. Check the thickest piece with a clean thermometer before continuing.',look:'Golden exterior, fully cooked centre: 75°C for 30 seconds or 70°C for 2 minutes for chicken, as per FSA guidance.'},
      {how:'Stir tomatoes in the hot pan until skins begin to split. Garlic only needs around 30 seconds at the end; reduce the heat to keep it from burning.',look:'Tomatoes release some juice and soften; garlic smells fragrant and remains pale golden, not dark brown.'},
      {how:'Spinach wilts quickly; stir it until reduced in volume. Turn off the heat to mix pesto, cream cheese and water; high heat can make a cream-cheese sauce split.',look:'Spinach is wilted and the sauce is smooth and coats the back of a spoon.'},
      {how:'Fold pasta into the sauce with tongs. Loosen with a little starchy cooking water until it coats everything; taste a cooked portion before deciding whether salt or lemon is needed.',look:'The sauce clings to the pasta with a silky sheen and doesn’t sit in an oily puddle.'}
    ]
  };
  function clearPrepNote(recipe, ingredient, stepIndex){
    const [key,name,qty,unit]=ingredient;
    const method=String(recipe.steps[stepIndex]||'').toLowerCase();
    const specific=recipe.prep?.[key];
    if(specific)return specific;
    const n=String(name).toLowerCase();
    if(/beef|lamb|pork|chicken|turkey/.test(n)){
      if(/mince/.test(n))return 'Weigh the amount using kitchen scales or ask the butcher to weigh it. Prepare other ingredients first; take mince from the fridge when ready to mix or cook. Use separate equipment and cook through.';
      return 'Weigh the amount using kitchen scales or ask the butcher to weigh it. Take meat from the fridge near its preparation or cooking step; cut only as the recipe requires and use a separate raw-meat board.';
    }
    if(/pepper/.test(n)&&!(/paprika|ground|black pepper|chilli pepper/.test(n)))return 'Wash, cut around the stem, remove seeds and white ribs, then '+(/slice|strip/.test(method)?'slice into thin strips.':'cut into similar-sized pieces.');
    if(/onion/.test(n))return 'Peel and halve the onion, then '+(/slice|strip/.test(method)?'slice into thin strips.':'dice evenly so the pieces cook at the same rate.');
    if(/garlic/.test(n))return 'Separate the cloves, peel off the papery skin and crush with a garlic press or chop finely; only add to the hot pan when instructed.';
    if(/ginger/.test(n))return 'Weigh the piece, scrape off the skin with a spoon and grate finely; keep ready to add with the aromatics.';
    if(/bean|chickpea/.test(n))return 'For ready-cooked canned beans, open, drain in a colander and rinse under cold running water. Do not use uncooked dried kidney beans without proper preparation.';
    if(/tomato/.test(n)&&!/passata|purée|canned|tinned/.test(n))return 'Wash; '+(/halve|burst/.test(method)?'slice each tomato in half.':'cut into even pieces as directed.');
    if(/pasta|noodle/.test(n))return 'Weigh the dry quantity, follow the instructions for your type and start testing near the suggested time. Drain carefully away from hot steam.';
    if(/oil/.test(n))return 'Measure the specified amount into a spoon or small dish so you do not pour in more by accident.';
    if(/sauce|passata|stock|milk|cream/.test(n))return 'Measure the amount with a jug, scale or spoon as indicated. Check ingredient labels for allergens if needed.';
    return preparationHint(recipe,ingredient).replace('Measure and check the pack; follow the recipe method for preparation.','Measure the stated quantity using kitchen scales, a jug or measuring spoons as appropriate.');
  }
  function matchedTechniqueHelp(recipe,index){
    const explicit=STEP_TEACHING_OVERRIDES[recipe.id]?.[index];
    if(explicit)return explicit;
    const original=stepTechniqueHelp(recipe,index);
    // Older matching tips have been hand-authored. The newly added recipes used category
    // templates; replace those where the template is inappropriate for the actual step.
    const method=String(recipe.steps[index]||'').toLowerCase();
    const mismatched=/stable chopping board for prep and cook aromatics|handle raw food on a separate clean board|follow the rice packaging|use the oven setting named in the method|stir spices briefly over moderate heat/.test(original.how);
    if(!mismatched)return original;
    if(/cook (?:the )?(?:rice )?noodles|cook (?:the )?pasta|boil.*pasta|boil.*noodles/.test(method))return {how:'Start the water and time the pasta or noodles using the instructions for the variety you have. While it cooks, get the next vegetables or sauce ingredients ready, if the method allows.',look:'Tender noodles or pasta with a slight bite, not mushy or sticking together.'};
    if(/(?:sear|brown|fry|stir-fry).*?(?:beef|chicken|lamb|pork|strips|mince)|(?:beef|chicken|lamb|pork).*?(?:sear|brown|fry|stir-fry)/.test(method))return {how:'Preheat the pan and cook meat in small batches for even browning. Keep raw-meat utensils separate; follow the recipe’s safe-cooking checks for the cut.',look:'Even browning without pools of moisture; meat is safely cooked for the preparation used.'};
    if(/pepper|onion|mushroom|courgette|aubergine|vegetable|garlic|ginger/.test(method)&&/cook|stir|fry|add|saut|soften/.test(method))return {how:'Add the vegetables in the order the method gives. Let firmer vegetables soften before briefly stirring in garlic or ginger; if the pan is too hot, reduce the heat rather than adding oil.',look:'The vegetables soften or char as described, while garlic smells fragrant and never burns.'};
    if(/simmer|bubble|reduce|thicken|stock|passata|sauce/.test(method))return {how:'Watch the pan for small gentle bubbles. Stir along the bottom to prevent sticking; if the mixture thickens too quickly, add a splash of water.',look:'The sauce reaches the thickness described and coats the ingredients without scorching.'};
    if(/roast|oven|bake/.test(method))return {how:'Spread ingredients into an even layer in a suitable oven dish, use the stated temperature and turn when instructed. Check for tenderness and safe doneness rather than relying on the timer alone.',look:'The food has the intended browning and texture and is safely cooked where required.'};
    if(/rice|grain|couscous|orzo/.test(method))return {how:'Measure the dry grains and liquid accurately. Keep the heat and lid position described by this recipe; check texture before serving and handle steam carefully.',look:'Grains are tender with no hard centre and excess liquid is absorbed or drained as the method requires.'};
    if(/taste|serve|finish|lemon|lime/.test(method))return {how:'Once everything is safely cooked, taste a small portion. Use one small pinch of any salt or pepper called for, or a small squeeze of the lemon or lime named in the step. Mix and taste again before adding more.',look:'The finished dish is safely cooked, evenly coated and balanced rather than too salty or acidic.'};
    if(/chop|slice|dice|grate|peel|trim|drain|rinse/.test(method))return {how:'Prepare the foods named in this step before turning to the hob. Follow the cut size and sequence described, using a clean stable board and washing produce.',look:'Prepared pieces are roughly the same size and arranged ready for the cooking stage.'};
    return {how:'Follow the actions in the written order. Pause between actions to check texture, heat and quantities before moving on.',look:'The ingredients have the texture and level of cooking described in this step.'};
  }
  function guideStepPrep(recipe,stepIndex){
    const stage=STEP_PREP_OVERRIDES[recipe.id];
    const keys=stage?stage[stepIndex]||[]:GUIDE_STEP_PREP[recipe.id]?.[stepIndex]||[];
    if(!keys.length)return '';
    const rows=keys.map(key=>recipe.ingredients.find(i=>i[0]===key)).filter(Boolean);
    if(!rows.length)return '';
    const rowHTML=i=>`<div class="guide-prep-row"><div class="guide-prep-item"><strong>${esc(i[1])}</strong><span>${recipeItemAmount(recipe,i,guideServings)}</span></div><p>${esc(clearPrepNote(recipe,i,stepIndex))}</p></div>`;
    const first=rows.slice(0,2).map(rowHTML).join('');
    const more=rows.length>2?`<details class="guide-prep-more"><summary>See ${rows.length-2} more ingredient ${rows.length-2===1?'prep note':'prep notes'}</summary>${rows.slice(2).map(rowHTML).join('')}</details>`:'';
    return `<details class="guide-step-prep" aria-label="Ingredient preparation for this step"><summary class="guide-prep-summary"><span aria-hidden="true">🥕</span> Ingredients needed for this step · ${rows.length}<span class="guide-prep-caret">⌄</span></summary><p class="guide-prep-preview">${rows.slice(0,3).map(i=>`${esc(i[1])} ${recipeItemAmount(recipe,i,guideServings)}`).join(' · ')}${rows.length>3?' · …':''}</p><div class="guide-prep-expanded"><p class="guide-prep-intro">Use these quantities for the people eating. Detailed technique help is available below if you need it.</p>${first}${more}</div></details>`;
  }


  // v0.20: Optional detailed technique lessons, deliberately kept separate from the main recipe.
  // These are teaching references, not kitchen-test results for our development recipes.
  const SKILL_LIBRARY = {
    'onion-dice':{name:'Finely dice an onion',icon:'🧅',steps:[
      'Place a non-slip chopping board on a level surface. Cut away the onion’s stem end, halve it from top to root and peel away the papery skin.',
      'Place a half flat-side down. Make controlled lengthways cuts towards the root, leaving the root end intact so the layers stay together.',
      'Cut across the strips to make small, similar-sized pieces. Stop before the root; discard it. Repeat with the other half.'
    ],cue:'A neat pile of similarly sized pieces that will soften at a similar rate.',care:'Keep fingertips tucked back and work slowly; there is no need to chop quickly.',source:'Good Food · How to chop an onion',url:'https://www.bbcgoodfood.com/howto/guide/how-cut-onion'},
    'onion-slice':{name:'Slice an onion into strips',icon:'🧅',steps:[
      'Remove the pointed stem end and papery skin; halve the onion from root to top.',
      'Put each half cut-side down so it cannot roll. Hold it securely with curled fingertips.',
      'Slice across in even strokes to create thin half-moons; discard the hard root end.'
    ],cue:'Even onion slices that will cook at a similar rate.',care:'Keep your knife in contact with the board as you control each cut.',source:'Good Food · Onion cutting methods',url:'https://www.bbcgoodfood.com/howto/guide/how-cut-onion'},
    'peppers':{name:'Prepare and slice peppers',icon:'🫑',steps:[
      'Rinse the pepper under running water and place it on a steady board.',
      'Cut around the stem, remove the core and pale internal ribs, and shake or scrape out the seeds.',
      'Flatten the sections skin-side down and slice into strips or dice as the recipe asks.'
    ],cue:'Mostly even-sized slices or dice without seeds or tough stem pieces.',care:'Cut slowly on a stable board; do not wash prepared vegetables in a bowl used for raw meat.',source:'Good Food · Core kitchen skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'garlic':{name:'Peel, crush or chop garlic',icon:'🧄',steps:[
      'Separate the number of cloves needed from the bulb and remove the loose outer skin.',
      'Press a clove gently under the flat side of a knife with your palm well away from the cutting edge, or use a garlic press.',
      'Peel away the remaining skin. Chop finely if asked, or press the peeled clove through the garlic press.'
    ],cue:'Fine pieces or a soft crushed paste, with no papery skin.',care:'Garlic burns quickly in a hot pan. Add it at the stage the recipe specifies.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'ginger':{name:'Peel and grate fresh ginger',icon:'🫚',steps:[
      'Cut or break off the amount needed and rinse off any visible dirt.',
      'Scrape off the thin skin with the edge of a teaspoon, working away from your fingers.',
      'Grate on the fine side of a grater over a bowl, keeping your fingertips away from the sharp surface.'
    ],cue:'Finely grated ginger ready to stir into the dish.',care:'A small piece is easier to hold if you leave one end unpeeled while grating.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'weigh-meat':{name:'Measure and handle butcher’s meat',icon:'🥩',steps:[
      'Check the quantity shown for the number of people eating. Ask the butcher to weigh that amount or use digital kitchen scales at home.',
      'If weighing at home, place a clean container on the scale, set it to zero, then add the meat until the required weight appears.',
      'Prepare the rest of the recipe first; take the meat from the fridge near its cooking step. Use separate utensils for raw meat and ready-to-eat foods; wash hands after handling.'
    ],cue:'The correct quantity is measured, and raw-meat juices have not touched ready-to-eat ingredients.',care:'Do not wash raw meat. Check safe cooking requirements for the type and cut of meat.',source:'FSA · Avoiding cross-contamination',url:'https://www.food.gov.uk/safety-hygiene/avoiding-cross-contamination'},
    'cook-pasta':{name:'Cook pasta or noodles',icon:'🍝',steps:[
      'Bring enough water to a rolling boil in a suitably large saucepan. Check the cooking time for your particular pasta or noodles.',
      'Add the measured amount carefully and stir so pieces do not stick. Start a timer for the recommended time, adjusting to the recipe if needed.',
      'Test a piece after it has cooled enough to taste. Before draining, save cooking water if the recipe needs it; tip the pan away from your face to avoid steam.'
    ],cue:'Tender pasta or noodles with the texture the recipe calls for, without a hard middle.',care:'Hot water and steam can scald. Do not assume every noodle type cooks for the same time.',source:'Good Food · How to cook pasta',url:'https://www.bbcgoodfood.com/howto/guide/how-cook-pasta'},
    'rice':{name:'Cook rice confidently',icon:'🍚',steps:[
      'Measure the uncooked rice and the water using the specific packet or recipe directions; different types need different amounts.',
      'Bring to a boil, then reduce to the gentle heat and lid position required by the method. Avoid repeated stirring if using the absorption method.',
      'At the recommended time, check a grain for tenderness and follow the recipe’s draining or resting directions.'
    ],cue:'Rice is tender and has no hard, chalky centre.',care:'For leftovers, follow Food Standards Agency rice cooling and storage guidance.',source:'FSA · Chilling food',url:'https://www.food.gov.uk/safety-hygiene/chilling'},
    'sear-meat':{name:'Brown meat in a frying pan',icon:'🍳',steps:[
      'Prepare and measure the meat. Heat the pan as the recipe directs and add the measured oil.',
      'Add meat in a single layer with space between pieces. Work in batches if necessary and leave briefly undisturbed to form brown patches.',
      'Turn with clean tongs and continue as the recipe directs. Browned does not necessarily mean safely cooked inside.'
    ],cue:'Look for browned surfaces. For meat that needs to cook through, follow the thermometer or visual checks in the recipe.',care:'Chicken, minced meat, pork and other foods that require thorough cooking need appropriate centre-temperature checks. Use a clean probe.',source:'FSA · Cooking your food',url:'https://www.food.gov.uk/safety-hygiene/cooking-your-food'},
    'fry-veg':{name:'Soften or stir-fry vegetables',icon:'🥕',steps:[
      'Cut the vegetables to roughly the size given in the recipe before heating the pan.',
      'Heat the pan and oil as instructed. Add the vegetables in the specified order and stir or turn with a heatproof spoon.',
      'Lower the heat if the edges are burning before the centres soften. Add delicate garlic or ginger only when the method calls for them.'
    ],cue:'Vegetables are tender, lightly coloured or still crisp as described by the recipe.',care:'Steam and spitting oil can burn. Keep the pan handle turned away from the edge.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'simmer':{name:'Recognise a gentle simmer',icon:'🥘',steps:[
      'After adding the cooking liquid, bring it just up to the small bubbles described in the recipe.',
      'Reduce the heat so bubbles rise gently rather than rolling violently across the surface.',
      'Stir and check the bottom of the pan periodically. If it thickens too early, add the small amount of liquid the method allows.'
    ],cue:'Small, gentle bubbles and a sauce that thickens gradually without catching on the bottom.',care:'Keep hands clear of rising steam; simmering is not proof that meat is safe to serve.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'make-sauce':{name:'Thicken a sauce without burning it',icon:'🥄',steps:[
      'Follow the recipe’s heat setting and stir the sauce along the bottom of the pan with a heatproof spoon.',
      'If the recipe says reduce, leave the pan uncovered so moisture can escape and check regularly.',
      'If it becomes too thick, add the liquid named in the recipe a small amount at a time; if too thin, continue a gentle simmer.'
    ],cue:'The sauce coats a spoon or clings to the food, matching the recipe’s stated texture.',care:'Avoid tasting food that still contains undercooked raw meat or poultry.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'roast':{name:'Roast safely in the oven',icon:'♨️',steps:[
      'Set the oven to the temperature specified, checking whether the recipe means fan or conventional heat.',
      'Spread the prepared food across an ovenproof tray in the layer directed by the recipe and use oven gloves to put it on the correct shelf.',
      'Turn food when instructed and test for tenderness or safe internal cooking, as relevant, before removing it.'
    ],cue:'Expected colouring and texture, plus safe cooking confirmed for ingredients that require it.',care:'Open the oven from the side to avoid escaping steam and use heatproof gloves.',source:'FSA · Cooking your food',url:'https://www.food.gov.uk/safety-hygiene/cooking-your-food'},
    'beans':{name:'Prepare canned beans',icon:'🫘',steps:[
      'Confirm the recipe specifies ready-cooked canned beans, not uncooked dried kidney beans.',
      'Open the can carefully, tip the contents into a sieve over the sink and let the liquid drain.',
      'Rinse under cold running water if directed, allow to drain, and add at the stage in the recipe.'
    ],cue:'Beans are drained and ready to heat through or use as instructed.',care:'Dried kidney beans have separate preparation requirements; never substitute them directly for canned ready-cooked beans.',source:'FSA · Food safety at home',url:'https://www.food.gov.uk/safety-hygiene'},
    'season':{name:'Taste and adjust seasoning',icon:'🍋',steps:[
      'Wait until the food is safely cooked before tasting. Take a small portion with a clean spoon and allow it to cool.',
      'Start with one small pinch of salt or ground black pepper. If the recipe calls for lemon or lime, start with a small squeeze.',
      'Stir and taste again with a clean spoon after each addition. Add more only if needed, as it’s hard to take out once mixed in.'
    ],cue:'Flavours are balanced to your preference without overpowering the dish.',care:'If serving someone with allergies, use only ingredients and garnishes whose labels have been checked.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'couscous':{name:'Prepare fluffy couscous',icon:'🌾',steps:[
      'Measure the dry couscous into a heatproof bowl and use the amount of freshly boiled water or stock stated on its packet or in your tested recipe.',
      'Cover the bowl and leave it undisturbed for the resting time specified.',
      'Carefully remove the cover away from your face. Separate the grains gently with a fork.'
    ],cue:'Tender grains that separate rather than form a solid clump.',care:'Protect your hands from hot water and steam. Cooking directions vary by type.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'risotto':{name:'Cook risotto by adding stock gradually',icon:'🍚',steps:[
      'Keep the measured stock hot in a separate saucepan while the risotto rice warms in the main pan as directed.',
      'Add a ladle of hot stock and stir, letting much of that liquid absorb before the next ladle.',
      'Keep the pan at a gentle heat and taste a grain near the recipe’s finish time. Add a little more stock if the centre is still too firm.'
    ],cue:'Creamy rice that is tender with a slight bite, with no hard dry centre.',care:'Hot stock and steam can burn; move slowly when ladling.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'halloumi':{name:'Slice and brown halloumi',icon:'🧀',steps:[
      'Drain liquid from the pack and blot the halloumi lightly with clean kitchen paper.',
      'Slice the cheese evenly using a clean board. Heat a non-stick pan according to the recipe.',
      'Cook until the underside is golden, turn carefully, and colour the other side before serving.'
    ],cue:'Warm pieces with golden patches on both sides, not burnt black surfaces.',care:'Halloumi contains milk; check the actual product’s allergen label.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'mix-glaze':{name:'Mix a sauce or glaze safely',icon:'🥣',steps:[
      'Measure the ingredients into a clean bowl and stir or whisk until evenly combined.',
      'Taste only if the mixture contains no raw meat, poultry or other ingredients requiring cooking.',
      'If a glaze will touch raw meat, keep a separate clean portion for any later brushing or serving.'
    ],cue:'An even mixture with no separated pockets of seasoning.',care:'Never dip a used raw-meat brush back into sauce that will be served without cooking.',source:'FSA · Avoiding cross-contamination',url:'https://www.food.gov.uk/safety-hygiene/avoiding-cross-contamination'},
    'meatballs':{name:'Shape and cook meatballs',icon:'🍖',steps:[
      'Measure the minced meat and other ingredients, keeping raw meat separate from ready-to-eat foods.',
      'Mix gently until combined and divide into evenly sized portions. Roll into balls with clean hands or utensils.',
      'Brown as the method directs, then finish thoroughly cooking through. Check the centre of the largest one with a clean thermometer.'
    ],cue:'Evenly sized meatballs that hold together and are fully cooked inside.',care:'Minced meat must be thoroughly cooked; wash hands and equipment after shaping.',source:'FSA · Cooking your food',url:'https://www.food.gov.uk/safety-hygiene/cooking-your-food'},
    'potato-mash':{name:'Boil and mash potatoes',icon:'🥔',steps:[
      'Peel if the recipe requests it, then cut potatoes into similar-sized pieces.',
      'Put the pieces into the cooking water and bring to a simmer. Test the largest piece with a knife or fork near the recipe’s suggested time.',
      'Drain cautiously and let excess steam escape. Mash while warm, adding the milk or butter stated in the recipe in small amounts.'
    ],cue:'Pieces are soft all the way through and the mash is smooth rather than watery.',care:'Drain hot water and steam away from your body.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'fish-coating':{name:'Coat fish in flour, egg and crumbs',icon:'🐟',steps:[
      'Put flour, beaten egg and breadcrumbs into separate shallow bowls. Keep raw fish away from ready-to-eat foods.',
      'Using one hand for dry ingredients and the other for egg, cover each fish piece lightly in flour, then egg, then breadcrumbs.',
      'Put coated pieces onto a clean plate or baking tray and cook according to the recipe, checking the fish is safely done.'
    ],cue:'An even crumb coating that stays attached to the fish.',care:'Raw fish and raw egg can contaminate hands and worktops. Wash and clean thoroughly after preparation.',source:'FSA · Avoiding cross-contamination',url:'https://www.food.gov.uk/safety-hygiene/avoiding-cross-contamination'},
    'finish-fish':{name:'Check cooked fish and remove bones',icon:'🐟',steps:[
      'Once cooked according to the recipe and appropriate safety guidance, let the fish cool slightly for handling.',
      'Gently separate the flesh with a fork and inspect for bones, removing any you find.',
      'Serve with clean utensils and do not return cooked fish to a plate used for raw fish.'
    ],cue:'Fish is properly cooked for its type and no visible bones remain, though checking cannot guarantee there are none.',care:'Take extra care with children and anyone at risk of choking on fish bones.',source:'FSA · Cooking fish and seafood',url:'https://www.food.gov.uk/safety-hygiene/cooking-your-food'},
    'wraps':{name:'Warm and fill wraps',icon:'🌮',steps:[
      'Warm the tortillas or wraps using the method and time on the packet or in the recipe.',
      'Place the cooked filling across the centre, leaving room at the edges.',
      'Fold the bottom over the filling and tuck in the sides, or serve open if the recipe calls for tacos.'
    ],cue:'Soft wraps that fold without cracking and hold the filling.',care:'Ensure meat, fish and other ingredients that need thorough cooking are safe before filling.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'plate':{name:'Finish and serve the dish',icon:'🍽️',steps:[
      'Make sure every part that needs cooking is properly cooked and use clean serving utensils.',
      'Add the recipe’s garnishes, citrus or sauce in the order given, checking allergen labels if serving someone with allergies.',
      'Serve promptly; refrigerate perishable leftovers within the recommended food-safety timeframe.'
    ],cue:'A finished plate with properly cooked food and the garnish or dressing stated by the recipe.',care:'A food thermometer is preferable to judging meat doneness by time or appearance alone.',source:'FSA · Cooking your food',url:'https://www.food.gov.uk/safety-hygiene/cooking-your-food'},
    'tofu':{name:'Prepare and fry tofu',icon:'🍲',steps:[
      'Drain the tofu. For firm tofu, gently blot the surface with kitchen paper and cut into equally sized cubes or strips.',
      'Heat the measured oil in a non-stick pan and arrange tofu in a single layer, leaving it undisturbed briefly to develop a golden surface.',
      'Turn the pieces carefully and continue as the recipe directs. Add sauces when instructed.'
    ],cue:'Firm tofu with golden edges that holds its shape.',care:'Tofu contains soya, a UK-regulated allergen; check packaging and sauces.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'combine':{name:'Combine food without making it soggy',icon:'🥄',steps:[
      'Check that individual ingredients have reached the texture the recipe asks for before combining them.',
      'Use a large enough pan or bowl to mix without spilling. Fold or toss gently to coat rather than crushing soft ingredients.',
      'If the sauce needs loosening, add only a small amount of the recipe’s permitted cooking liquid and check again.'
    ],cue:'Ingredients are evenly coated and still hold their intended texture.',care:'Combine cooked and ready-to-eat ingredients using clean utensils.',source:'Good Food · Essential cooking skills',url:'https://www.bbcgoodfood.com/howto/guide/25-skills-every-cook-should-know'},
    'food-safe':{name:'Check food is thoroughly cooked',icon:'🌡️',steps:[
      'If this dish includes food that must be thoroughly cooked, check the thickest part or centre with a clean food thermometer.',
      'Follow the correct safe temperature-and-time combination: FSA examples include 75°C for 30 seconds or 70°C for 2 minutes in the centre.',
      'If it has not reached an appropriate safe temperature, cook it longer and check again; clean the thermometer before reuse.'
    ],cue:'The food reaches an appropriate centre temperature and holding time, not just a chosen number of minutes.',care:'These combinations apply to foods that need thorough cooking; whole intact beef/lamb cuts can follow different rules.',source:'FSA · Cooking your food',url:'https://www.food.gov.uk/safety-hygiene/cooking-your-food'}
  };
  const STEP_SKILL_OVERRIDES={
    'beef-pepper-skillet':[
      ['cook-pasta','peppers','onion-slice','garlic','ginger'],['weigh-meat','sear-meat'],['fry-veg','garlic','ginger'],['make-sauce'],['season']
    ],
    'pesto-chicken':[
      ['cook-pasta'],['weigh-meat','sear-meat','food-safe'],['fry-veg','garlic'],['make-sauce'],['season']
    ]
  };
  function skillsForStep(recipe,index){
    const predefined=STEP_SKILL_OVERRIDES[recipe.id]?.[index];
    if(predefined)return predefined.slice(0,4);
    const t=String(recipe.steps[index]||'').toLowerCase();
    const found=[];const add=k=>{if(!found.includes(k))found.push(k)};
    // Match only an action explicitly present in this step. Do not infer techniques from the dish name.
    if(/\b(?:dice|diced|finely chop|finely chopped|chop.*onion)\b/.test(t)&&/onion/.test(t))add('onion-dice');
    else if(/\b(?:slice|sliced|strips|wedges)\b/.test(t)&&/onion/.test(t))add('onion-slice');
    if(/\b(?:slice|sliced|chop|diced|dice|strips|cut|prepare)\b/.test(t)&&/pepper/.test(t))add('peppers');
    if(/\b(?:crush|crushed|chop|chopped|mince|prepare)\b/.test(t)&&/garlic/.test(t))add('garlic');
    if(/\b(?:grate|grated|peel|peeled|prepare)\b/.test(t)&&/ginger/.test(t))add('ginger');
    if(/\b(?:weigh|slice|cut|dice|prepare)\b/.test(t)&&/\b(?:beef|lamb|chicken|pork|turkey|meat)\b/.test(t))add('weigh-meat');
    if(/\b(?:boil|cook|drain|simmer)\b/.test(t)&&/\b(?:pasta|noodles|spaghetti|tagliatelle|penne|linguine)\b/.test(t))add('cook-pasta');
    if(/\b(?:cook|simmer|boil|fluff|steam)\b/.test(t)&&/\brice\b/.test(t))add('rice');
    if(/\b(?:sear|brown|browning|fry|stir-fry)\b/.test(t)&&/\b(?:beef|lamb|chicken|pork|turkey|mince|meat|strips|kofta)\b/.test(t))add('sear-meat');
    if(/\b(?:stir-fry|fry|soften|cook|sauté|saute|char)\b/.test(t)&&/\b(?:pepper|onion|carrot|mushroom|courgette|vegetable|aubergine|spinach)\b/.test(t))add('fry-veg');
    if(/\b(?:simmer|reduce|reducing|gently bubble)\b/.test(t))add('simmer');
    if(/\b(?:thicken|reduce|sauce|gravy|ragù|ragu)\b/.test(t)&&/\b(?:stir|heat|simmer|cook|add|reduce|thicken|make)\b/.test(t))add('make-sauce');
    if(/\b(?:oven|bake|roast)\b/.test(t))add('roast');
    if(/\b(?:kidney beans|black beans|cannellini|chickpeas|beans)\b/.test(t)&&/\b(?:drain|rinse|add|stir)\b/.test(t))add('beans');
    if(/\b(?:taste|season|finish with|squeeze of (?:lemon|lime))\b/.test(t))add('season');
    if(/\b(?:chicken|pork|mince|kofta|sausage|burger)\b/.test(t)&&/\b(?:cook|fry|roast|bake|done|serve|cooked)\b/.test(t))add('food-safe');

    if(/\b(?:couscous)\b/.test(t)&&/\b(?:cover|fluff|boil|prepare|pour|rest|mix|stock)\b/.test(t))add('couscous');
    if(/\b(?:risotto rice|risotto|ladle|stock)\b/.test(t)&&/\b(?:add|stir|ladle|heat|rice|risotto)\b/.test(t)&&/\b(?:risotto|rice|ladle|stock)\b/.test(t)){
      if(recipe.id.includes('risotto'))add('risotto');
    }
    if(/\bhalloumi\b/.test(t)&&/\b(?:fry|slice|brown|pat|cook|serve)\b/.test(t))add('halloumi');
    if(/\b(?:mix|whisk|combine)\b/.test(t)&&/\b(?:glaze|dressing|yoghurt|miso|soy|sauce|mustard|honey|marinade|seasoning)\b/.test(t))add('mix-glaze');
    if(/\b(?:meatball|meatballs|shape|roll)\b/.test(t)&&/\b(?:meat|pork|lamb|mince|meatball|meatballs)\b/.test(t))add('meatballs');
    if(/\b(?:potatoes|potato)\b/.test(t)&&/\b(?:boil|drain|mash|soften|peel)\b/.test(t))add('potato-mash');
    if(/\b(?:fish|cod|fillet)\b/.test(t)&&/\b(?:flour|egg|breadcrumbs|coat|crumb)\b/.test(t))add('fish-coating');
    if(/\b(?:fish|cod|salmon|fillet)\b/.test(t)&&/\b(?:flake|bones|serve|check|open parcels)\b/.test(t))add('finish-fish');
    if(/\b(?:tortillas|wrap|flatbread|tacos|enchiladas)\b/.test(t)&&/\b(?:warm|fill|roll|fold|serve|spoon|wrap)\b/.test(t))add('wraps');
    if(/\btofu\b/.test(t)&&/\b(?:fry|cut|press|pat|cook|brown)\b/.test(t))add('tofu');
    if(/\b(?:mix|toss|fold|stir|add|combine)\b/.test(t)&&/\b(?:pasta|gnocchi|rice|noodles|spinach|cheese|orzo|sauce|filling|salad)\b/.test(t))add('combine');
    if(/\b(?:serve|plate|rest|finish)\b/.test(t))add('plate');

    return found.slice(0,3);
  }
const FOCUS_VISUALS = {"peppers":{"src":"data:image/webp;base64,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","alt":"Photo-style illustration of peppers cut into strips; shows the finished shape, not safe knife technique"},"onion-slice":{"src":"data:image/webp;base64,UklGRr4eAABXRUJQVlA4ILIeAADwbACdASoOAXYAPnUukUYkoqGhMfQ9MJAOiWYAt7ZT2X6EfwfNy5F7dfgH3Dh++q8lj3fvb/8f9jPdL+lfYJ/Vn1Df9z15f3T0OfuH64/p1/13pD9T5vQVoxchcWXPv8h/gOOhEg8K8ZP2V8i/zD+B9Av8e/nH+y9CqILzk+w9A72q+zekROS/J9QT/JenfgIf0+d40mfn/+3/bD4FP5z/fU+Ke5h9RVId4zXF3jSexV3r9elQUgFzpzo/zSWaBMcPWr0Myl3Pp696F90Jxt90yxUwfmlKOPecZVQ8xB9ox6H4fI31niUQRr/osjTVY276nMNFlb764Kwvj0fzLTsgW5gIetIH7FKd7UA+mDNBU7PiF7VnCPT8kB7bJy4cBizKal6Br/5qgcki0VX7MyEuKWlK439PtKh/oLv7KMftkyJhR6wTejMd+FrVqjFB8BJCUCI+Dw0BttfPgFxImSdcqOiqdOyYwgE1Nzq610sMgG9bqwUCRz0WlJ/jblDhGwpUGhT8nZjWoGrCpEWf+3qi+XmmF4Tb/vf1pr+AtZm2/+9t/UyMngDdXfnvl4wc1d4u9pACyiICb8V5kYjswAkZIkb2EPk55RaLgv6+6ZEeOte0qHZe5vtyU8LXTD0L5XrkH+74GS9L7tkbTkcvCCT1fU/OSlC/39mfxHnlr4H3BPbQS4SiilJXCAg/M/kGjUoFet49oavdo4+TJA/qR28fIqbtSFXLuntC1d9fySr6Frm00O5d87ZJwInmJlaV4T3OjX6lNbSj2ykVET5dn0ji4HBzdUazZsXuD/qx8b+wvgLYojdhh0VPpv1FXyCF749gqlvE0hx566gzxy7wXf9I6Fv8utGUfb03l1h8MyGA+UJj960pv8x2rjSUNi2vbpd1R3TyC8xhCT0l0hl3Kj44tKa0+TwpbC9HBFBNpWjmP4v59OHy4fBeJk/jJS1QaYdJ3ZUzu9PT3oK34u7a815iBO3yqwtqpfM3P8/8JAbXMKtR8phntRrjPQF/DfT7CpzNTo82JmOwAKuauJ/lounnomB164z3ox8ddVcLBogPG4B9ib3vlZT/NTcqFtP/Vi1aKAlcAr9h0+cLu5kVYav+3WOF4Wl3ajb40dtMGBE12x5IHqt3Aq724GFM+0rtBpvtBHOsQQyz/px7qxNII6ycAP7wTCNziz0Juu8bXvNSakmv/iaxeMzOiYU3TFwR3JFt8J6Q7gapUG8ofM4uewaPCZzgK7+0jxDaRSvRn8NJ00eu/oFy6nk+5BhO6gXxVPj8I/Ryiq/uOSGlypzF+6XTvccON9eMiXo53tu4CILlUsM2U4UDd54gPqh1qYzAV0jCpNjJ5r7ebvzL7TVDVJhk6n+6LvXZGaQ4Hmymkw6jbXqQOGYrOVXd6FDMSIdkvrvQyhnWUI04bMDZA1Mrm+BG+69FNwR8A88eyaYB+b/q2MDBoK4T90Iampez7wDfkv9zaWftPY2zx98ykgQFrToa7LZddec34z3TfHDArEX1fqgS0Oyo32Lny6ho7kEH8Lu+8PYhQqRKmqH/wR47hVXzIsSiszksloNAgWFZzqtIAMHmdHYNjANHyCw4ytwacGY0Sq6wa0UeKUFvD9CflQeEVe9OFYn0P0Pp4uHHOkXri5j29dDssf7ySrzk1UepfaHDKaCF9cYExveqk0xpfxsS5fdHkAs0PTTit6XzzD5/XiO/46hR0JNQue3tdkrzQEFikdexiTt2tbBiG1qgCcmTWIEr4f1Cv6QVKa9zGFv/r2DGyWNWRPY9sKMMJsrekDu6rhYXPj5SbPl7cKeKw/qXhRvjlCct7lW7DHNzBHDPoY+o1nkpVmEl47zP4kyIQ86iL5jSWc7hP7rZZi65nLg2Lbg9h+wx9gwOLwWmw/390jbQZ8vfZg/RqmVqezXGGOy2745SYlhVHdIugO8dBLemyjtFM37JfTIrRo5m4dx0jSimwLW5rfhaneoWXldkczDP36i2wZ0HsS7J3skgvCeIOjOX2QPCMKIj0dTIhwLfzGhkDkbxPaY/Dt9GRjBxOJmSmEQjtbAn0BDaMe2suxrLKEp6JxfwLBVj2BO1GIYpxHEk9nIYm04leKe5/kvQbEbgttZfscSkG8UXCjSjUNkPWcINzKwDLkA3Pxhe1EuMTwoDxuf129/vRiyu+RxAPCNXyhvlODylmJFzPkO0/HZCD8tQI+Gx09XrEHgJv979yk6RNShjUk9Z1qNLykgAHwGJxXQ45fHaBVVoW3qLq8QFZBogtkLyufqrvQ5B+LAgPYayvVci3rcwdYLtH9jv5QGeFmW9QcgLXzkSYGfBl6wRfESgFbMh4hlkfv0kW9AaEiy8bJ0VKQQ3uW/TrrWtxWOR6KvmK5gyFbvOIUS2lkVC4QelMlQFqxGyx0ET+qD3hg49adF6spQY+vTNazdrjb0mlM8wDuYSIV7WTlqk3DFXfOqgmURv3EYumFaYy5BMzfFCOLEBZ49xQxOF7ap4aOH0mTCJs0cg3Q5eF5cDJgccnRwFZVo37/9A154qGupGjO5lTarmTr0rENnEA5kZWMZKAyfzsfXUxqsE2huzmH9+FQ+pfoSPU+UuOwe+MW7G+mfTFzzUE7fSdTz/tPzL6XbWr7LAqoqPXVe3FO3/ys2h9k9N0qsQgrNL5SStDX9d8XCJAemL/16uNBuNnHIvMfXJzxcevt7JUY9gDjra6KD4XEdVoQfV0XZs4I0senG+RG67ZEON6FGUDtngwppqutw9iW9fzA+jbfnNIqSGHlAJILc+g+3sFI1B0uVSX6roPBhMkMd8IFHHDRTUhO8ob8+7bCq9R57suahTnEZeBt/1UTTv/8PybzNqXv6+/hlJxWV/C4hr+C2xx3xDpwVuJIT2icQrdImcpJnjIpavSzxdVR8gZ0o2WznvBwEcc45aKmu8GJAUjyLhBwpGOEpNZkG6xiVp/7noQnuKNp0+l648h52TnmrapzEDYoUocPFfTrDb/8owZcQweEqpSUYIXicFRCBbatsmeLvc7EqJWzeFWze15DT0dRC/kFM95pxxrFt/alK6x8/wpTQSdrwMosBTaLh6hmw9jfiHbJscNBb62Lli8+RxcmnLNMJlWvE2Subdv0uqrBtE5mKISftvO+Xpo8HSi6ZpR39PM5MGsLcuN3MDidZ4aMx2moVQ79J/cY28/RvKrf9FHZRGJiZQtzU4srPV247zWY4tF2W1pIclUTCmzmM7ot0OGgTN714fO/3fw3LejwK8EnhBEtJu8NZ+RN+shbNphAOjSpJs7ORT1xTMOueVMc/1k2URYj4P2EQ0Lug28XEpf97TQq/vQWnr5ZHw49RA61HxxoO4ki/6QbGu4TJA8NV4UvreHqXDMA8ypuU5fb0/Dqs5UvbnmqAiLRf87j3SDZaAD2Qrkms4EK7cM8MPcewLzgWfrxwMzaPV5mWaSb2MYg9jlwaRggQL4t20IqoNgI+1KupserKWY4Q5i10f5poVpFNGF/X+WiQb8jPTlB5S8K9m8dIha6LoFAg9pRA+q9HA4uNz9wNjURmD9n+lnaqrYlPWb4xSJxe0fmUDjtNpcr2guMcYzom21FEkZog4ivj/DTJNEOwy4MW/oyGd3XHu8phrvLM+H4gJ4DveNQoi/8prEE9OSf5BAwKTZutKyghcEagLLrp6ZSBwAqdZ/A58D80nzq1rSMo2VgZDArQP0Cg+DP73+R10Glq5B5xWk6uxF86HAVzUkGy+pmtnaZ5X1/2l3nBcNTvBjaM/4IHH077Qi02idtcS/xVLZxJGfSwmvdgT8e3F5gb+ynAdebKt6cyuVmjMzJM5wt7J7DaT9o9z+E/uvTczBeb/vPPfocjzpYoVpTlMYvfMpq54IEoZ2dspQc/dOdJ7hsuslpy9KOO4dhckCtX7uz4Xlc6el1I6CA3HbM9dD5KZdaxd2pNx9Xs7Xke5/rhgyuVCyZ1NJRt591MdT6Jj6upgAPbtkGZnR77p8Bb2N9OG6pPO7HmUciC6fOnVUArDs2Cpjk4an3frxW4XBhMdSUAGToSmc4hI7RntkJDdfV9q8u/xFvFRdEU/rInM3K3DdWvQmNjur1oiDmrFl1FhYPfBw+QsI0FHVfrb8aBS5Z0tQdDmOMFsak5dGVM4BTt2o6/awGdSk+tJMk+9y195SGUOX44iq1RM35ANB8AHprBXooL+v34rbPpRl+VbGWMXsQ0bn+ZaGbQz5z4HkWv9N/gX3BkzUSh75a+fsBuAO4rFaz8CSdGUWWEuFQYBY9jmpGcSqkEJRJ4SMlWHb70s2eXcbifImys7IIxMAsKnsM9TdiTS7xtr28waSOAx15wcAnWP5QIRQgMyeCBqWS4FCxS4FDSSAfVlzGhoTQsQhfRlSEiowLcsMvXEW4UB4BAjXp3y32OMlyogifLEO5rWQs/y4fnb5qgODUW2HhPIlkDfzpPtgjwDBtkhb4a8kpaQeNSEsHwMrVskkkVbJDlbIGfKPLxzM17EFTaw+Us7vuq2s8E4OzYNJKLdX5pIpm99AAyK9AtJRmT7R0q9H9zbB9wLiT21OcH3otVTtTVNWyGnBOy+MnzKLDErQVGUoJ58JeS9CaGE3sIkWR1ChDdGokxv09gNNbz0jyAg5nH0ATtRBptpV4FtjrUVI+PzhOE3AkMxowm5tt3nt2eLQ9452V/kiaivzrDUsQFKTATJ4v9hVRtHDcGkGaLQjWVkrk4LGNL6j428U3AI+ejsiEhzIrAl83wsWUS50usX3qSIKJLRQ88jhzRmeweQzD313CXSfQSkNyVeLVHBQrmKdI1Y+pj/uR7h6FklS/Hxwf56/PO+o8giHx8I+X7ThrsjzgSoiayKTmwTLLJaVylatTFiIu/ydIUPQJLpCb6bnks8wjbwyt+UDLt4mnhEUKwWIA3Z+HVSWrrdXZp9SL2Lazj0ohmlV7WlUEe0h5SKILqP+8Rt9HhT8eZK8oqi7/CrYT40f5kzBa9hIQuJHoLjeogSZiRl4qEAf+S6vFkp+JAliemOx9ys/6CGnUiSaO2/0yjkxdCkrwDsEWHW9hQPS83fV3lV5nJyvbfUCkzjFpnxfbIcot8fw2L3SJxZNZyZghtozrEdJoJfG3VKjWjSgyPJLgfgcvRr/VoPj+x4W9aEvV/eZ5cO2SM/pdrfvXfHid2IS5bBkwdMs9BvGp2FNwscBiBLI9DeAqBJkie6BITwlKgp+C4C8rGM2RN51zHaxiQUDPotEAqe+yrZVuvzekyrjWVEvsg0pOTqMuk/58B6d2fLbb0RkUlr3KsPnX4RgCIpPb+/uOqvlXCiegUUjTefW75wFHMotVXdp0FRZnutMLOdNKDgezi6h1d5jupZusyotL1Kiph1wfzMDGVM5KTC6scWVPaFEefoZwbioD52tqkhWfoib0hzLPSq2SBldJRexJozpOL+9i5an6QEBNKVnijQtVcSuxuzrSI2R45Dofqii1zEb4tlZQw2JEY47RzmZyyJ6bw0HfFMo6spQgpltPKQsJLgosKIDOZJq1eHg0x9RxuMhIxpOPKqyOAC34B6pzdZ9MYvl3KbfuD6a+GaVG3KNngqmzcvbs7nFx13Jark+ObIxYqMRbB0MFMnQDIkvVKESpg/8Nvnlr1i6umjqLwpX48GtsKYkZBy+khPVU1e3TvGphLEwgtKtDWvLAPpbd6kzH+23JaDL8/W18heR3q2rvWpA8+zmF5JU1VdYdDSZ7FgXEHv8SYkNJavgHYFqk4/Vp/H/E8pZmbgqW3Yz0qgi2QF8vbuypWFIlQTy0MW6LnpVOc2qNDBYUuu+ROo34YdOtrfoGLfpw73Z3w1EkukzT2viiXhY6/aVE+J4lLKBrYPhiJpofnpeikt0B+lJyaCjMKbgcq7ley2Uy/toEMhpMAxzN38oh1Ab+N0Ryx2j/cRlR9AinKC0kdXdmn2G7mFLDcJctkU4tuDbJT4BpQJBrXnzHpMDvnhzhoe5DOgf5gSeos1M1/4srtvx/u9hVC0srlgtFcVHar9kWImEM4QaFZ7AvmttPmUpt8tRU7dDTnCrBJW4fEB7gft4fz+gh7YskWjHIacAI3wcv91cBj5QvrJfL/RUOcx6GmXkwAbaLpwITFZ1s/VXu4VmPN5Zv8Yseup6Zsah7C8G+ArOeOHHMODnnn1Fuq3pn/lygxBjPWnH4p4rYomDSSA1e0WqYFaAdbuR6RoOpd/2qBuqV6881XUWDZtxgI8jalqVA0sE3H8AQx4BYbYOdLrulwkXEaWJ8OBQbAVxxmOikSGLRHJrSt6hG0fmNoO3/cQBlTFT2lTSPlJZt1R9IspfTlthwJ/NZ4hKMS/CjSc8Sln7mv6mkeroPQktXrlY9AFPeyHiJ+iCATFkKIFdKUHs5lNpKl0UOY1aw/33An3TkZvAI+9bxU+hpStHvmOYg96mxodvykXaXaynaSrqNS7vtqtSbmbK2lM9pa76YpV6XTjhFuHU1nmNAE269Oi/xeZabtS4gR/I5NkbqWpv5W4J39Pa9lmlZdivO7gZSxPK5+U6YV+Z5SEQfe1Vn5WV/XsFnQ1MKWjADx43DZh2dVLS0IsrTVIcrt/ClfFIQfHMURstetbIFpSvakP5n8APRHZTcDrTOmIJUgyt6QUKaqyn4FlmcFylxAgfXK1m/XIFxIn14IvRWl1LxZoaaLMQslMg05bUqiEFFwm3loQIDY+LYNZS33lcHt0qvBXU+9FIfq1tlGn5bis3MgLHNz/Nlrr7NO1okYZX7lGhrWYdAggjL8Yef1KhXY3uZNRSr4cMUTlQT6kbZ1G+IfqioWICJKnWXZYqYYlnji2wVA3609MNjcnK77IEmh3uRzn8xqmcQbYqMwM9Tvu4ZKDSWijojEQA4KjajC0cCDwGNGzb5vNVtbVFrMrvkTRHI1rFghuURH7A9rZxWQH/naambwKEY/c0LO/a4rvNGxqvWUZiGSK7v/aw0f1K0YYLhS1RnjktryArh04b8mRjQPdidk/xcmxyygpHYw+sQrX0aDpGKScjo6lDAn63h5kU5slqKkI4TJIHYkICbdiH64fceoFkVJAnN0JXaGOzfyCDc4+sgro+EKi86rJI13V7HIEH5Y5lY7QM3RKOawdrdZZjxQi4YWCRRqMaGUIHh+wpH2rO+mq3AA5gkICwH8GH/IK1KZcHb39VwLpov1BiCzkj8VJWZSZFYUGsayERUFKL4mexU6kg6Cyw58ebAf4pw9lXVZe6SJGNqNEZWNcONvYwJ//X0B0cc0sFhR8vyvN4y0eicU0hB7oavyeaFjxdvtB28l9+mSNQ9CbCSlzwfOAskeg0l759yCzOUglyg2V6FdUJvOXbDX2NqLTTgOpbkitJzbrituG+bX5cK5yBuz8Xf90VYZbJnJpdrR3wmaGOlx274d46ZGyEbGUn/fee53AY6x72mZUCEWO/ZxG45GtHqcH9dlD8lEtFCphF1EvvrjXfjsX0Y5pYUf8c7dpYuKDHRLCb2yhDj7K+WPyd5TycBLy3gx5SVyvRNQDtWFnANZ5f+Tfh1QPHYLRt5WXmhB5hAuNlJ6ple0H4P5vtxlKE5MNdTxr6MDETErx2GE9jTUmXnQt2zSlUqEYxddbZ+onJKkCPbfsH6FAnhttfsTJwZg95tOEuQlbUV53D5JWaLj/XPZLcR+om/H8snRxGyWD39LTPC3uB1f2GcfGUrg7jdVYjnaN4yaf8rs9HtKZxrof30fu/TTEMzM8lMp1hh4FI5X8maC4pWSgHuCr67APFBVU/DurtiOQH3xmX2tsBtUDcuSjgEubNUhBdLAnvrGTblLDkF7cxVgtQR+EMSDTXslO36OWQc1x/r6MVr2hv7VspcvJ5qKjEo6dSpIZOR9+epRDevzA6TjbJJqvXF88M02l7vUJ7rlOjDVlR3j9r+7yJgrA5i4z8IZPJ46dghG1/eg7s3UckXuZ2ftn3KYAPPQI+BDb+PvYAa9P8+Z6Hl+UzM0qnnOCHoZBFoGumobltLwGbVD+DvkQo+ZP+VckFPSdow622YzJg1NVFuam6Z+LtZItkPoyjAkkefuUzEiuXiB5r65zPQYJuK15fyNMgzVsiLCfaHnXIEDWA2xPxFX6hf15t71+pZ+8RwUIG897Uq7ZweHaMkDdfoMrp5YF93fFN2eV8vTNeU7kv11BA5s2KonUIX7aYJXwzl+K93yFBFo9QcXVF1PttLatJ2GWTJFsGn975xhwRb80KzytlKycK8ljEza/F6wkN2Detyc5zZARQzfWeGVPNtSClsD6PudoTR5teW259hY91EGgBGWNLaXfBuvhb5MXF1Og9JWZLtIze6TxAfmZ0s8xaMlUP0K+iRzYg3sufqTyl0wJ3ZKaq2iyIBidhWtuiOViwyy6DszPMKWUtdUbH1rNZIiHi2PI+56HWhJClL4HXs4/8qd63NmOALwYGMX+PxI/9ypFxDhc4lWZMMqC7hv6NwO4GnDg1YsQJTQdM1XvCEftli9lruVfZaiCJtHfNcXb28TjrZRWrv/kQszTfFBaSJ5CRm5Be+fjIn2VkgUFoTJBlQWX+fcxokAhGE2ADlghSy0CF5VSRha1bdxiRSzUUViJaYbNbZgQ4Nhq8l0AOf8Wuwu9KKc9XaL1ASlLmvrM+7b5FyzSwFddn1LAHjIlZLYr//L3gz2k5+CmBNcRm6k/h7we2T8WqxNUoHBRpSptcMOlDT8VhdmnPG8EHz6enz4NNXejLJVAK+YPSoXz7el5unkXDHQM0tnNdq0sqKXIwA1L/S211x/84KHRjuWSickp9wLLl5dFzlzjvLVjH21tNwE+AVQAL6+7XDiK6Gnm9yjJRyTadcH6G772yWJQkATyMJUu+6w0TYg+lj0CU/LChceH3sxxn27bb4Zp8xUT+r7c2bpDuJfN1fm9C7W0dEUefZKxVGN8yfCQrC10rYrrijXiz3duPsjwG5WdDsSapJesnYryK3vONb8G0WKTrRcj03/JohbBdrGh0cJMtMCw/zt0GAJetaJUEpHciMChVAVDXY88MSnhjfE+vlX7kPVeM57Li+ewobKvYZETmJ7LePZUFoVqoQVxIuFimWFQ+8SyYrE3+GLhs+Qn2w9QOUv1dDsSh+sTGG4i52LOs0XRZRsj7uGyPrOGiEMbEu0YgqEg51Cf7donT1NbkoYH07+uinAxjMDltnxRunKrwGClntPlqz6Q7FFIEv26iNRyfnquxUwJ0J5g3nCUlL5RyGpG8a8lC39RNIPkyGJu4mFLX5VfquqNcTz5m7Ax6oyrFP5q4TnAdT9r+K4LqKO4Ka3WSh+69L2IpFPH/N2TGqJhVI8kHet24ycLpnwhd5ML5BZlpGDofxxhtf1MkN47l1jWd0SmmS3Z8id645tNfIYaby/xNuRCSvpGSmD3IhISs1DexqpT4G2zOSMhWdgNg7FSUAilK7AFyteZrSI+kQDU+ZxMjz8lDldIM3XMXbxmJF/bIRypHIHSnu0Teirrkhk8GPbJLfdymEM7h3i9sInvWWs9t92KL+NkTt5zIxR3RUWe50XWPCx6qiu1MmtByLXJJt80ZTxvTtwCf5+XwcQTkP/2Z4KzMl7r6KIm7oPL7F1lOsoDJb7YWVL5mP6oGhZ1weBAPuxS4pZekrTrN4R/bA3HaHHlogsL3jfG589c3lcUaEz7xunGKOVnd7EKVzOz9fb0PXjUQbcwmW2u6XXVMSBuiWq+xm9zwxwEWMwelu+KcReW/BdhJGigF5PdqP+T59UiF/DHM+s9J7IwsO6IdDyDW/OHk35xXc4GWVYt93yc6mqHG8OQ2naHk5DQQIjhXZvd8pisRJjmHAwUBkjsNAuxwsOVSepXg7KHA9DnRWACkAwdMYaiFLYqqzYgy90pbPsRCmu4RC6EsBTtJXOlVMu6/7t9UfAhGdzDFsKroQFiR5YsiGC3Maa+a+nHcBbrLnRTM7KA0RclBhWjLHaADMrpJXJig5IZ4ylRFqJmJccPvNQwr1YJv8+ahMnVeqIDAFAE2SQj/qO5DEF1pfc1/NWs2wBZ0pKxrQYGmd2uhPWK4B/Y/0roSkJv+O6wbz7A/l3PD71PPFQCasOh12+MgbbwyTsV0awGiiV4psl44DUK3VNHRaHJgfetGDSWkAC/AFyH39P8hmpkMtSYs9kHZHXEtjwq65b5eZFt+Yga493vQ3Q/lm9f9VoMu65D9mE0EYHOFrO9ZZVgHAx7u3HgDY1ukpifm90UFhA5Kg25ocl+xWLDB+2SeO2pfozXqBpu6HXsqjAD3NTchL9BcJS8BrlMS8bG4eSVc91/rNPygFOGp1CisKsGBwSl6MRVPihuNqcGDZSTm0bmZET8D1QLU6O6h3nptIgAMM3RXJ9SiOJXx7HDkB6Q37GWNAPWjma3hAsf1M/1VK5pPKJzgIQXV4RkNKLzDixhIWEfFMr8SK1S07He34IUaKBpDzD7BWXjtOKTLqw7quVYY99j+rLscP5AACO6kAAA","alt":"Photo-style illustration of sliced red onion; do not use the hand position as a knife-safety demonstration"},"cook-pasta":{"src":"data:image/webp;base64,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","alt":"Photo-style illustration of noodles in a pan; check the actual packet for timing and preparation"},"garlic":{"src":"data:image/webp;base64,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","alt":"Photo-style illustration of garlic prepared in small pieces"}};

  // v0.21 – focus-first help: no auto-open tips and only one technique can be expanded.
  // Illustrations show simplified visual outcomes, not knife grip or a food-safety test.
  const PASSIVE_SKILLS=new Set(['plate','combine','season']);

  // Additional step-specific guides for high-friction tasks found in the 43-recipe audit.
  Object.assign(SKILL_LIBRARY,{
    'veg-prep':{name:'Cut vegetables into even pieces',icon:'🥕',steps:[
      'Wash the vegetables, and peel them only where the recipe requires it. Place a non-slip board on a flat surface.',
      'Cut each vegetable in half or make a flat base first if it rolls. With the flat side on the board, cut steadily to the size written in the recipe.',
      'Keep pieces similar-sized so they cook together. Move prepared food into a clean bowl before starting the next action.'
    ],cue:'Pieces have a similar thickness, with a stable flat surface used for cutting.',care:'Keep your holding hand well clear of the blade and do not rush.',source:'British Dietetic Association · Peeling and chopping',url:'https://www.bda.uk.com/food-health/cooking-at-home/top-tips/correct-peeling-and-chopping-techniques.html'},
    'glaze-safe':{name:'Keep raw-meat glaze separate',icon:'🧼',steps:[
      'Make the glaze in a clean bowl before adding any of it to raw chicken.',
      'Put the portion needed later in a different clean bowl and use a clean brush or spoon for it.',
      'Any marinade, spoon or brush that touched raw chicken must not touch cooked food unless cleaned appropriately; never return a raw-meat marinade directly to cooked food.'
    ],cue:'The reserved glaze and its utensils have never contacted raw meat.',care:'Wash hands, boards and utensils after handling raw poultry, and cook the chicken thoroughly.',source:'Food Standards Agency · Cross-contamination',url:'https://www.food.gov.uk/safety-hygiene/avoiding-cross-contamination'},
    'cook-sausages':{name:'Cook sausages or pieces safely',icon:'🌡️',steps:[
      'Use a wide pan over moderate heat; turn the pieces so the outer surfaces brown without burning before the middle is done.',
      'If the outside darkens too fast, lower the heat and continue cooking. Cooking time depends on thickness and the type of sausage.',
      'Because sausages are made from minced meat, check the centre is cooked thoroughly using a clean food thermometer and appropriate FSA temperature-and-time guidance.'
    ],cue:'Outside is browned, but doneness is verified at the centre rather than by colour alone.',care:'Use clean utensils for cooked food and wash equipment that contacted raw sausage.',source:'Food Standards Agency · Cooking your food',url:'https://www.food.gov.uk/safety-hygiene/cooking-your-food'},
    'cook-pork':{name:'Brown and check pork chops',icon:'🌡️',steps:[
      'Pat the pork dry using kitchen paper and place it in a hot pan without crowding.',
      'Brown both sides as the recipe directs, then reduce heat if needed so the centre cooks without burning the outside.',
      'Use a clean food thermometer in the thickest part away from bone to verify the centre is thoroughly cooked using the appropriate FSA time-and-temperature advice.'
    ],cue:'Pork is browned outside and has a verified safe centre temperature and holding time.',care:'Pork requires thorough cooking and raw-meat equipment must not contact cooked food.',source:'Food Standards Agency · Cooking your food',url:'https://www.food.gov.uk/safety-hygiene/cooking-your-food'},
    'brown-mushrooms':{name:'Brown mushrooms without steaming',icon:'🍄',steps:[
      'Brush off visible dirt, trim tough stem ends and slice the mushrooms as the recipe states.',
      'Heat a wide pan over medium-high heat. Add mushrooms in one layer; cook in batches if they would crowd.',
      'Let some moisture evaporate before stirring, then keep cooking until the mushrooms soften and develop golden-brown edges.'
    ],cue:'Most liquid has evaporated and the mushrooms have browned edges, not a watery pool.',care:'Watch the hot pan and reduce heat if the contents start to scorch.',source:'Good Food · How to cook mushrooms',url:'https://www.bbcgoodfood.com/howto/guide/how-to-cook-mushrooms'},
    'wilt-spinach':{name:'Add spinach and make a smooth sauce',icon:'🥬',steps:[
      'Turn the heat to low before adding soft cheese or cream cheese to a hot sauce, and stir gently until smooth.',
      'Add spinach a handful at a time. Stir until leaves collapse in volume and are heated through.',
      'If needed, add a little reserved pasta cooking water so the sauce coats the food without becoming stiff.'
    ],cue:'Spinach has wilted, and the sauce coats the food smoothly.',care:'Stir gently over low heat; very high heat can make dairy sauces split or catch.',source:'Good Food · Cheesy leek and spinach pasta',url:'https://www.bbcgoodfood.com/recipes/1064/cheesy-leek-and-spinach-pasta'},
    'spices-pan':{name:'Heat spices without burning them',icon:'🌶️',steps:[
      'Measure the spices before starting so the pan is not left unattended while you search for a jar.',
      'Stir the spices through the onion or tomato-puree mixture over moderate to low heat for the brief time stated in the recipe.',
      'Keep the spices moving and add the next wet ingredient when the mixture smells aromatic; turn the heat down immediately if it begins to darken or catch.'
    ],cue:'Spices smell fragrant and have mixed into the sauce without blackening.',care:'Spices can scorch quickly; stay at the pan and do not inhale smoke from burnt spices.',source:'Good Food · Rajasthani achari paneer',url:'https://www.bbcgoodfood.com/premium/rajasthani-achari-paneer'}
  });
  const FOCUS_SPECIALISED={
    'chicken-roast':{0:['veg-prep'],2:['glaze-safe']},
    'sausage-gnocchi':{0:['cook-sausages']},
    'pork-chops':{1:['cook-pork'],2:['fry-veg']},
    'tomato-pasta':{3:['wilt-spinach']},
    'spinach-mushroom-gnocchi':{1:['brown-mushrooms']},
    'three-bean-chilli':{2:['spices-pan']},
    'veggie-fajitas':{1:['mix-glaze'],2:['garlic','fry-veg'],3:['beans']},
    'ginger-pork-noodles':{2:['fry-veg','ginger','garlic']},
    'lamb-koftas':{3:['wraps']},
    'salmon-traybake':{0:['veg-prep']},
    'lemon-chicken-orzo':{4:['wilt-spinach']}
  };

  function focusedSkills(recipe,index){
    const instruction=String(recipe.steps[index]||'').toLowerCase();
    const preferred=FOCUS_SPECIALISED[recipe.id]?.[index];
    const matched=(preferred||skillsForStep(recipe,index)).filter(key=>{
      if(!SKILL_LIBRARY[key]||PASSIVE_SKILLS.has(key))return false;
      // Merely preheating an oven does not warrant an oven-roasting lesson.
      if(key==='roast'&&!/\b(?:bake|roast|grill|put .* in(?:to)? (?:the )?oven|place .* in(?:to)? (?:the )?oven)\b/.test(instruction))return false;
      // Meat weighing belongs to preparation, not a step that only cooks already-cut meat.
      if(key==='weigh-meat'&&!/\b(?:weigh|slice|cut|dice|prepare|trim|portion)\b/.test(instruction))return false;
      // Don't suggest meat safety checks for a step that only mixes raw ingredients.
      if(key==='food-safe'&&!/\b(?:cook|fry|sear|roast|bake|simmer|done|serve|cooked|check)\b/.test(instruction))return false;
      return true;
    });
    return matched.slice(0,4);
  }
  function stepRiskNote(recipe,index){
    const s=String(recipe.steps[index]||'').toLowerCase();
    if(/\b(?:raw|chicken|poultry|mince|meat|pork|beef|lamb)\b/.test(s)&&/\b(?:cook|fry|sear|brown|handle|slice|cut|roast|bake)\b/.test(s))
      return {icon:'🧼',text:'Raw meat: keep it separate from ready-to-eat food. Check thorough cooking where required; browning alone does not show it is safe.'};
    if(/\b(?:drain|boiling water|hot water|colander)\b/.test(s))
      return {icon:'♨️',text:'Hot liquid or steam: move the pan carefully and keep hands away from escaping steam.'};
    if(/\b(?:oven|grill|bake|roast)\b/.test(s))
      return {icon:'♨️',text:'Hot oven or tray: use dry oven gloves and make space to set hot cookware down.'};
    if(/\b(?:slice|chop|dice|cut|grate)\b/.test(s)&&/\b(?:onion|garlic|ginger|pepper|carrot|courgette)\b/.test(s))
      return {icon:'🔪',text:'Prepare on a stable board and keep your holding hand away from the blade. There is no need to rush.'};
    return null;
  }
  function focusHelpGuide(recipe,index){
    const matches=focusedSkills(recipe,index);
    if(!matches.length)return '';
    const cards=matches.map(key=>{
      const g=SKILL_LIBRARY[key],image=FOCUS_VISUALS[key];
      const outcome=image?`<figure class="focus-visual photo-guide"><img src="${image.src}" alt="${esc(image.alt)}" loading="lazy"/><figcaption><strong>Illustrative appearance only.</strong> This is an illustrative example, not a verified technique demonstration. Follow the numbered instructions and linked source.</figcaption></figure>`:'';
      return `<details class="focus-technique"><summary><span class="focus-tech-icon" aria-hidden="true">${g.icon}</span><span class="focus-tech-name">${esc(g.name)}</span><span class="focus-tech-arrow" aria-hidden="true">⌄</span></summary><div class="focus-tech-content">${outcome}<ol class="skill-steps">${g.steps.map(st=>`<li><span>${esc(st)}</span></li>`).join('')}</ol><div class="skill-cue"><strong>What to look for:</strong> ${esc(g.cue)}</div>${g.care?`<div class="skill-warning"><strong>Take care:</strong> ${esc(g.care)}</div>`:''}<a class="skill-source" href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">Source: ${esc(g.source)} ↗</a></div></details>`;
    }).join('');
    return `<details class="focus-help" id="focus-help"><summary><span class="focus-help-icon" aria-hidden="true">💡</span><span class="focus-help-head"><strong>Show me how</strong><small>Optional help · ${matches.length} relevant ${matches.length===1?'technique':'techniques'}</small></span><span class="focus-help-arrow" aria-hidden="true">⌄</span></summary><div class="focus-help-content"><p class="focus-help-intro">If the pan is cooking or food needs watching, turn the heat down or pause safely before reading. Open only the technique you need. Any pictures are illustrative, not checked safety demonstrations.</p>${cards}<button class="focus-help-done" type="button" data-action="focus-help-done">Got it — back to this step ↑</button></div></details>`;
  }

  function renderStepSkills(recipe,index){
    const matches=skillsForStep(recipe,index);
    // If no step-appropriate, verified technique is available, show the existing written instruction only.
    if(!matches.length){
      const sentences=String(recipe.steps[index]||'').trim().split(/(?<=[.!?])\s+(?=[A-Z])/).filter(Boolean);
      return `<section class="skill-help"><h4 class="skill-help-title">👩‍🍳 New to this? Show me how</h4><details class="skill-detail"><summary><span class="skill-icon">📋</span><span class="skill-label">Break down this recipe step</span></summary><div class="skill-body"><ol class="skill-steps">${sentences.map(text=>`<li><span>${esc(text)}</span></li>`).join('')}</ol><p class="skill-summary-note">This is a breakdown of this development recipe, not independently verified technique guidance. For foundational techniques, see Cooking School.</p></div></details></section>`;
    }
    return `<section class="skill-help" aria-label="Extra technique guidance for this step"><h4 class="skill-help-title">👩‍🍳 New to this? Show me how</h4><p class="skill-help-sub">Open only the technique you need. These guides give practical actions and checks, without interrupting your recipe.</p>${matches.map(key=>{
      const g=SKILL_LIBRARY[key];if(!g)return '';
      return `<details class="skill-detail"><summary><span class="skill-icon" aria-hidden="true">${g.icon}</span><span class="skill-label">${esc(g.name)}</span></summary><div class="skill-body"><ol class="skill-steps">${g.steps.map(st=>`<li><span>${esc(st)}</span></li>`).join('')}</ol><div class="skill-cue"><strong>✓ What to look for:</strong> ${esc(g.cue)}</div>${g.care?`<div class="skill-warning"><strong>Important:</strong> ${esc(g.care)}</div>`:''}<a class="skill-source" href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">Further reading: ${esc(g.source)} ↗</a></div></details>`;
    }).join('')}</section>`;
  }

  // Short, action-specific guidance is displayed immediately below the action.
  // Never change cooking times, ingredient quantities, or recipe-specific instructions here.
  function beginnerActionGuidance(action,taskText=''){
    const notes=[];
    if(/^(?:heat|preheat) (?:the )?oven\b/i.test(action)&&!/\b(?:empty|preheated|reached|temperature indicator)\b/i.test(action))
      notes.push('Set the oven now, with the food still outside it. The fan setting is normally marked with a fan symbol. Wait until it reaches the stated temperature before putting food in.');
    if(/\bline (?:a |the |two |both |an? )?(?:large |small |deep |round |baking |loaf |cake )*(?:trays?|tins?)\b/i.test(action)&&!/\b(?:with|parchment|paper|foil|greaseproof|cases)\b/i.test(action))
      notes.push('Cut baking parchment to fit the tray or tin. Do not use ordinary paper or let the parchment hang over the edges.');
    if(/\b(?:bring|return)\b[^.!?]{0,65}\bto (?:the |a )?boil\b/i.test(action)&&!/\b(?:large bubbles|rolling boil|bubbling vigorously)\b/i.test(action))
      notes.push('A boil means large bubbles are breaking across the liquid continuously, not just small bubbles around the edge.');
    if(/\b(?:simmer|simmering)\b/i.test(action)&&/\b(?:bring|lower|reduce|cook|leave|simmer for|simmer gently|simmer uncovered|simmer covered|simmer until|gentle simmer)\b/i.test(action)&&!/\b(?:small bubbles|gentle bubbles|light bubble|simmer means)\b/i.test(taskText))
      notes.push('Turn the hob down until small bubbles break the surface gently. Follow the recipe’s lid and stirring instructions; do not let it boil hard.');
    if(/\b(?:soften|cook)\b[^.!?]{0,45}\bonions?\b/i.test(action)&&/\bsoften\b/i.test(action)&&!/\b(?:translucent|see-through|without browning|until (?:soft|golden))\b/i.test(action))
      notes.push('Stir across the bottom so the onion cooks evenly. Move on when the pieces look a little see-through and bend easily. Turn the heat down if the edges brown before the onion softens.');
    if(/\b(?:simmer|boil|cook)\b[^.!?]{0,60}\bto reduce\b/i.test(action)&&!/\b(?:stock by|thicken|glossy|coats? (?:the back of )?a spoon|until|by half)\b/i.test(action))
      notes.push('As liquid evaporates, it will look less watery. Check for the consistency the recipe asks for. Stir across the base so it does not catch.');
    if(/^(?:drain|carefully drain)\b[^.!?]{0,65}\b(?:pasta|noodles?|potatoes|rice|gnocchi|spaghetti|macaroni|vegetables|broccoli|peas)\b/i.test(action)&&!/\b(?:tinned|canned|cold|rinse|steam|sink)\b/i.test(action))
      notes.push('If draining hot food, place a heatproof colander securely in the sink. Use oven gloves for hot handles, pour slowly and keep your face and hands away from the steam.');
    if(/\bsteam[- ]dry\b/i.test(action)&&!/\bsteam[- ]dry means\b/i.test(taskText)&&!/\b(?:off the heat|uncovered|colander)\b/i.test(action))
      notes.push('After draining, return the food to the warm pan off the hob, leaving the lid off so surface moisture can evaporate.');
    if(/\b(?:beat|whisk) (?:the |both |two |an? )?eggs?\b/i.test(action)&&!/\b(?:electric whisk|ribbon|stiff peaks|soft peaks|until foamy)\b/i.test(action))
      notes.push('Crack the eggs into a separate small bowl first so you can remove any shell. Use a fork or whisk to mix the yolks and whites before adding them as directed.');
    if(/\bfold (?:in|through)\b(?!\s+the sides\b)/i.test(action)&&!/\b(?:fold in the sides|roll|tortilla|wrap|lift|spatula|gently)\b/i.test(action))
      notes.push('Use a large spoon or spatula to lift the mixture from the bottom and turn it over the new ingredient. Repeat gently until evenly combined.');
    if(/\b(?:reserve|save|scoop out)\b[^.!?]{0,60}\b(?:pasta water|starchy water|starchy pasta water|cooking water)\b/i.test(action)&&!/\b(?:heatproof (?:jug|mug|cup)|ladle)\b/i.test(action))
      notes.push('Before draining, use a heatproof mug or jug to scoop out the amount of cooking water requested. Keep it safely to one side for the next step.');
    if(/\bsoftened\b(?: \([^)]*\))? butter\b/i.test(action)&&!/\b(?:not melted|room.temperature|do not melt)\b/i.test(action))
      notes.push('Use butter that has softened at room temperature and can be pressed with a spoon. Do not put it in a hot pan or melt it unless a different step explicitly asks you to.');
    return notes;
  }
  function renderBeginnerActionGuidance(action,taskText){
    return beginnerActionGuidance(action,taskText).map(note=>'<div class="beginner-action-guidance"><strong>How:</strong> '+esc(note)+'</div>').join('');
  }
  function renderGuideActions(actions,renderControls){
    if(actions.length===1)return `<p class="guide-step-text">${esc(actions[0])}</p>${renderControls(0)}`;
    return `<ol class="guide-action-list">${actions.map((action,index)=>`<li>${esc(action)}${renderControls(index)}</li>`).join('')}</ol>`;
  }
  // Keep the first prep jobs in recipe order while preserving ingredient indices for saved checkboxes.
  const FIRST_PREP_INGREDIENTS = {
    'shepherds-pie': ["potatoes", "onion", "carrots", "veg-stock"],
    'lamb-koftas': ["garlic", "lemon", "greek-yoghurt", "red-onion"],
    'lamb-tagine': ["onion", "carrots", "veg-stock"],
    'chicken-fajitas': ["fajita-spice", "smoked-paprika", "ground-cumin", "peppers", "onion"],
    'pesto-chicken': ["pasta", "cherry-tomatoes", "garlic"],
    'chicken-roast': ["potatoes", "carrots", "red-onion", "garlic"],
    'beef-chilli': ["onion", "peppers", "garlic", "kidney-beans"],
    'beef-bolognese': ["onion", "carrots", "garlic"],
    'beef-stew': ["onion", "plain-flour", "beef-stock", "garlic"],
    'tomato-pasta': ["pasta", "onion", "garlic"],
    'mushroom-risotto': ["veg-stock", "mushrooms", "onion", "garlic", "risotto-rice"],
    'halloumi-couscous': ["courgette", "peppers", "chickpeas", "harissa-paste"],
    'salmon-traybake': ["potatoes", "broccoli", "garlic", "lemon"],
    'tuna-pasta': ["pasta", "garlic", "passata"],
    'cod-parcels': ["cherry-tomatoes", "garlic", "lemon"],
    'sausage-gnocchi': ["onion", "garlic", "smoked-paprika", "tomato-puree"],
    'pork-chops': ["potatoes", "broccoli", "apples"],
    'pork-stirfry': ["fresh-ginger", "garlic", "sweet-chilli", "soy-sauce", "rice-noodles"],
    'chickpea-curry': ["rice", "onion", "garlic", "fresh-ginger"],
    'lentil-bolognese': ["onion", "carrots", "mushrooms", "garlic"],
    'three-bean-chilli': ["onion", "peppers", "garlic", "kidney-beans", "black-beans", "cannellini-beans"],
    'veggie-fajitas': ["peppers", "onion", "mushrooms", "garlic"],
    'mint-lamb-meatballs': ["red-onion", "garlic", "fresh-mint"],
    'greek-lamb-traybake': ["potatoes", "red-onion", "courgette", "garlic"],
    'lamb-aubergine-rice': ["aubergine", "onion", "garlic", "rice"],
    'ginger-chicken-rice': ["rice", "broccoli", "fresh-ginger", "garlic"],
    'lemon-chicken-orzo': ["onion", "garlic", "baby-spinach", "veg-stock"],
    'creamy-chicken-mushroom': ["potatoes", "mushrooms", "onion", "garlic"],
    'beef-sesame-rice': ["rice", "carrots", "fresh-ginger", "garlic", "spring-onions"],
    'beef-pepper-skillet': ["rice-noodles", "peppers", "red-onion", "garlic", "fresh-ginger"],
    'beef-sweet-potato-pie': ["sweet-potatoes", "onion", "carrots", "garlic"],
    'sweet-potato-enchiladas': ["sweet-potatoes", "smoked-paprika", "ground-cumin", "red-onion"],
    'paneer-pea-masala': ["rice", "onion", "garlic", "fresh-ginger", "paneer"],
    'spinach-mushroom-gnocchi': ["mushrooms", "garlic", "gnocchi"],
    'paprika-cod-beans': ["onion", "garlic", "butter-beans"],
    'miso-salmon-rice': ["rice", "cucumber", "spring-onions", "white-miso", "honey", "soy-sauce"],
    'crunchy-fish-tacos': ["red-cabbage", "carrots", "plain-flour", "eggs", "breadcrumbs", "smoked-paprika"],
    'ginger-pork-noodles': ["rice-noodles", "fresh-ginger", "garlic", "stirfry-veg"],
    'pork-apple-meatballs': ["apples", "onion", "dried-sage", "breadcrumbs", "potatoes"],
    'paprika-pork-pepper-rice': ["onion", "peppers", "garlic", "rice"],
    'roasted-cauliflower-lentils': ["cauliflower", "onion", "garlic", "fresh-ginger"],
    'lemon-chickpea-orzo': ["onion", "garlic", "chickpeas", "veg-stock"],
    'smoky-tofu-peanut-noodles': ["firm-tofu", "carrots", "peppers", "fresh-ginger", "garlic"],
    'breakfast-banana-porridge': ["porridge-oats", "milk", "ground-cinnamon"],
    'breakfast-eggs-toast': ["eggs", "milk", "bread-slices"],
    'breakfast-lemon-pancakes': ["plain-flour", "eggs", "milk"],
    'dinner-sausage-veg-traybake': ["baby-potatoes", "peppers", "red-onion"],
    'dinner-red-lentil-soup': ["onion", "carrots", "red-lentils", "veg-stock"],
    'bakery-plain-scones': ["self-raising-flour", "baking-powder", "caster-sugar", "butter", "milk"],
    'bakery-banana-muffins': ["self-raising-flour", "baking-powder", "bicarb", "caster-sugar", "butter", "banana"],
    'bakery-soda-bread': ["plain-flour", "wholemeal-flour", "bicarb", "salt", "buttermilk"],
    'bakery-golden-flapjack': ["butter", "golden-syrup", "brown-sugar", "porridge-oats"],
    'lunch-chicken-pepper-wraps': ["peppers", "red-onion", "lemon", "plain-yoghurt"],
    'lunch-cheddar-tomato-toasties': ["butter", "mature-cheddar", "tomatoes", "bread-slices"],
    'lunch-hummus-crunch-pittas': ["carrots", "cucumber", "baby-spinach"],
    'lunch-lemon-chickpea-couscous': ["couscous", "vegetable-stock", "chickpeas"],
    'lunch-egg-cress-sandwiches': ["eggs", "cress"],
    'lunch-jackets-beans-cheese': ["baking-potatoes"],
    'breakfast-smoky-pepper-shakshuka': ["red-pepper", "red-onion", "garlic", "smoked-paprika", "ground-cumin"],
    'lunch-ginger-chicken-noodle-soup': ["chicken-stock", "fresh-ginger", "garlic"],
    'bakery-cheddar-chive-scones': ["self-raising-flour", "baking-powder", "mustard-powder", "butter", "mature-cheddar", "fresh-chives"],
    'breakfast-berry-overnight-oats': ["porridge-oats", "milk", "ground-cinnamon"],
    'breakfast-cinnamon-french-toast': ["large-eggs", "milk", "vanilla", "ground-cinnamon", "bread-slices"],
    'breakfast-pepper-potato-hash': ["potatoes", "red-pepper", "onion"],
    'breakfast-avocado-burritos': ["eggs", "chipotle", "spinach", "cherry-tomatoes"],
    'breakfast-potato-spinach-frittata': ["potatoes", "spring-onions", "spinach", "cheddar"],
    'breakfast-creamy-mushroom-toast': ["mushrooms", "garlic"],
    'breakfast-granola-yoghurt-pots': ["porridge-oats", "pumpkin-seeds", "maple-syrup", "vegetable-oil", "vanilla"],
    'lunch-vegetable-minestrone': ["onion", "carrots", "celery", "courgette", "garlic"],
    'lunch-leek-potato-soup': ["leeks", "onion", "potatoes", "veg-stock"],
    'lunch-coronation-chicken-sandwiches': ["mayonnaise", "curry-powder", "mango-chutney"],
    'lunch-tuna-white-bean-salad': ["lemon", "cannellini-beans", "red-pepper", "carrots"],
    'lunch-black-bean-quesadillas': ["black-beans", "cheddar", "spring-onions", "ground-cumin", "smoked-paprika"],
    'lunch-falafel-pittas': ["onion", "garlic", "chickpeas", "fresh-parsley"],
    'lunch-greek-salad-flatbread': ["tomatoes", "cucumber", "red-onion"],
    'lunch-mozzarella-pesto-ciabatta': ["ciabatta", "mozzarella", "roasted-peppers", "artichokes"],
    'lunch-carrot-coriander-soup': ["onion", "carrots", "potatoes", "veg-stock"],
    'lunch-courgette-feta-fritters': ["courgette", "spring-onions", "feta"],
    'lunch-beetroot-lentil-salad': ["lemon", "lentils", "cucumber", "fresh-parsley", "fresh-mint"],
    'chicken-tikka-masala-rice': ["onion", "red-pepper", "tikka-paste"],
    'chicken-katsu-rice': ["onion", "carrots", "garlic", "fresh-ginger", "curry-powder"],
    'chicken-satay-cucumber-rice': ["garlic", "fresh-ginger", "lime", "peanut-butter", "soy-sauce", "honey", "curry-powder"],
    'chicken-chorizo-jambalaya': ["onion", "red-pepper", "garlic", "chicken-stock", "long-grain-rice"],
    'chicken-biryani-one-pan': ["onion", "cardamom", "cinnamon-stick", "turmeric", "balti-paste", "rice"],
    'chicken-leek-puff-pie': ["leeks", "plain-flour", "chicken-stock"],
    'turkey-bbq-meatloaf': ["onion", "garlic", "worcestershire-sauce", "tomato-puree"],
    'chicken-parmesan-spaghetti': ["plain-flour", "eggs", "breadcrumbs"],
    'chicken-souvlaki-pittas': ["garlic", "lemon", "olive-oil", "dried-oregano", "ground-cumin"],
    'beef-burgers-wedges': ["potatoes", "smoked-paprika", "onion"],
    'beef-lasagne': ["onion", "carrots", "celery", "garlic"],
    'beef-stroganoff-rice': ["rice", "onion", "garlic", "mushrooms"],
    'lamb-keema-peas': ["onion", "garlic", "fresh-ginger", "garam-masala", "turmeric", "ground-cumin", "chilli-powder"],
    'lamb-lancashire-hotpot': ["onion", "carrots", "potatoes", "beef-stock"],
    'beef-ale-puff-pie': ["onion", "carrots", "plain-flour", "beef-stock"],
    'beef-meatballs-spaghetti': ["onion", "breadcrumbs", "eggs", "hard-cheese"],
    'fish-pie-cheddar-mash': ["potatoes", "spring-onions", "butter", "milk"],
    'prawn-pea-paella': ["onion", "red-pepper", "garlic", "paella-rice", "veg-stock"],
    'pork-schnitzel-potatoes': ["breadcrumbs", "dried-sage", "eggs", "baby-potatoes"],
    'sausage-green-lentil-stew': ["onion", "red-pepper", "garlic", "green-lentils"],
    'tuna-pea-fishcakes': ["potatoes", "spring-onions", "tuna"],
    'aubergine-caponata-bread': ["aubergine", "onion", "celery", "garlic"],
    'spinach-ricotta-cannelloni': ["garlic", "chopped-tomatoes", "spinach"],
    'squash-red-lentil-dhal': ["onion", "butternut-squash", "red-lentils", "ground-cumin", "ground-coriander", "turmeric"],
    'lemon-butterbeans-kale': ["garlic", "kale", "butter-beans", "veg-stock"],
    'lentil-cottage-pie': ["onion", "carrots", "potatoes", "mushrooms"],
    'lentil-aubergine-moussaka': ["aubergine", "onion", "garlic", "green-lentils"],
    'tofu-vegetable-fried-rice': ["firm-tofu", "carrots", "spring-onions", "garlic"],
    'mushroom-spinach-wellingtons': ["portobello", "garlic", "spinach"],
    'rice-chickpea-stuffed-peppers': ["red-pepper", "garlic", "passata"],
    'sweet-potato-peanut-stew': ["onion", "sweet-potatoes", "ground-cumin", "chilli-powder", "veg-stock"],
    'broccoli-cheddar-pasta-bake': ["pasta", "broccoli", "cheddar"],
    'bakery-chocolate-brownies': ["dark-chocolate", "butter", "plain-flour", "cocoa"],
    'bakery-lemon-drizzle': ["butter", "caster-sugar", "large-eggs", "lemon"],
    'bakery-chocolate-chip-cookies': ["butter", "brown-sugar", "caster-sugar", "vanilla", "large-eggs"],
    'bakery-rosemary-focaccia': ["bread-flour", "fast-yeast", "salt", "olive-oil"],
    'bakery-victoria-sponge': ["butter", "caster-sugar", "eggs", "self-raising-flour", "baking-powder"],
    'bakery-apple-crumble': ["apples", "caster-sugar", "ground-cinnamon", "plain-flour", "butter"],
    'chicken-poondu-milagu-kuzhambu': ["onion", "garlic", "curry-leaves", "ground-black-pepper", "ground-coriander", "ground-cumin", "turmeric"],
    'breakfast-full-english': ["mushrooms", "tomatoes", "bread-slices"],
    'breakfast-bacon-sandwich': ["bread-slices"],
    'breakfast-sausage-bap': ["bread-rolls"],
    'breakfast-bacon-egg-muffin': ["english-muffins", "eggs"],
    'breakfast-sausage-egg-muffin': ["english-muffins", "cheddar", "eggs"],
    'breakfast-veggie-cooked': ["mushrooms", "tomatoes", "bread-slices"],
    'breakfast-apple-overnight-oats': ["apples", "porridge-oats", "milk", "cinnamon"],
    'breakfast-cheesy-beans-toast': ["cheddar", "bread-slices"],
    'breakfast-spinach-cheese-omelette': ["spinach", "cheddar", "eggs"],
    'breakfast-tofu-scramble-toast': ["firm-tofu", "smoked-paprika", "turmeric", "spinach"],
    'breakfast-banana-peanut-toast': ["bananas", "bread-slices", "peanut-butter"],
    'breakfast-fruit-yoghurt-bowl': ["bananas", "strawberries", "yoghurt"],
    'breakfast-steel-cut-oats': ["steel-cut-oats", "water"],
    'sausage-mash-beans': ["potatoes"],
    'chicken-olive-cacciatore': ["onion", "garlic", "mushrooms", "potatoes"],
    'chicken-adobo-rice': ["garlic", "broccoli", "soy-sauce", "cider-vinegar"],
    'chicken-coconut-lime-soup': ["mushrooms", "fresh-ginger", "garlic", "chicken-stock", "coconut-milk"],
    'chicken-black-bean-enchiladas': ["onion", "peppers", "garlic", "black-beans"],
    'chicken-caesar-salad': ["lettuce", "bread", "lemon"],
    'chicken-harissa-chickpea-stew': ["onion", "carrots", "garlic"],
    'jerk-chicken-rice-beans': ["jerk-paste", "rice", "spring-onions"],
    'chicken-sweetcorn-chowder': ["leeks", "potatoes", "chicken-stock"],
    'chicken-mushroom-risotto': ["mushrooms", "onion", "garlic", "risotto-rice", "chicken-stock"],
    'chicken-cashew-lettuce-cups': ["carrots", "spring-onions", "garlic", "fresh-ginger", "lettuce"],
    'pork-pulled-sliders': ["onion", "smoked-paprika", "brown-sugar", "cider-vinegar"],
    'pork-toad-hole': ["plain-flour", "eggs", "milk", "onion"],
    'pork-peanut-noodles': ["cabbage", "garlic", "fresh-ginger", "peanut-butter", "soy-sauce"],
    'pork-sweet-sour-pineapple': ["peppers", "onion", "pineapple", "rice"],
    'pork-balsamic-roast': ["potatoes", "carrots", "onion"],
    'pork-white-bean-braise': ["onion", "carrots", "garlic"],
    'bacon-leek-creamy-spaghetti': ["leeks", "garlic", "spaghetti"],
    'ham-potato-gratin': ["potatoes", "leeks"],
    'pork-cabbage-rice-pan': ["cabbage", "onion", "garlic", "rice"],
    'pork-stuffed-courgettes': ["courgette", "onion", "garlic"],
    'beef-paprika-goulash': ["onion", "garlic", "peppers"],
    'beef-coconut-lemongrass': ["onion", "garlic", "fresh-ginger"],
    'beef-japanese-style-curry': ["onion", "garlic", "carrots", "potatoes"],
    'beef-mushroom-barley-soup': ["onion", "garlic", "carrots", "celery", "mushrooms"],
    'steak-chimichurri-couscous': ["fresh-parsley", "garlic", "couscous"],
    'beef-baked-empanadas': ["onion", "peppers", "ground-cumin", "smoked-paprika"],
    'beef-sloppy-joe-rolls': ["onion", "peppers"],
    'beef-broccoli-black-bean': ["broccoli", "peppers", "garlic", "fresh-ginger", "rice"],
    'beef-lemon-orzo-soup': ["carrots", "celery", "onion", "breadcrumbs", "eggs", "dried-oregano"],
    'beef-picadillo-rice': ["onion", "peppers", "garlic", "rice"],
    'slow-chicken-white-bean': ["onion", "garlic", "peppers", "cannellini-beans"],
    'slow-chicken-honey-garlic': ["onion", "garlic", "carrots", "soy-sauce", "honey", "cider-vinegar"],
    'slow-chicken-lemon-olive': ["onion", "garlic", "potatoes", "carrots"],
    'slow-chicken-apricot': ["onion", "garlic", "carrots", "dried-apricots", "chickpeas"],
    'slow-pork-pear': ["onion", "garlic", "pears", "carrots"],
    'slow-pork-orange-cumin': ["onion", "garlic", "peppers", "orange"],
    'slow-pork-mushroom-mustard': ["onion", "garlic", "mushrooms", "carrots"],
    'slow-sausage-bean': ["onion", "garlic", "peppers", "cannellini-beans"],
    'slow-beef-brisket': ["onion", "garlic", "carrots", "beef-stock"],
    'slow-beef-stout-roots': ["onion", "garlic", "carrots", "parsnips"],
    'slow-beef-black-bean': ["onion", "garlic", "peppers", "black-beans"],
    'slow-beef-wine-olive': ["onion", "garlic", "carrots", "mushrooms"],
    'slow-sweet-potato-chickpea': ["onion", "garlic", "sweet-potatoes", "chickpeas"],
    'slow-root-lentil': ["onion", "garlic", "carrots", "parsnips", "red-lentils"],
    'slow-smoky-three-bean': ["onion", "garlic", "peppers", "carrots", "kidney-beans", "black-beans", "cannellini-beans"],
    'veggie-stirfry': ["noodles", "stirfry-veg", "garlic", "ginger"],
    'jacket-potatoes': ["potatoes"],
    'teriyaki-noodles': ["noodles", "stirfry-veg", "teriyaki"],
    'tortilla-pizzas': ["passata", "peppers", "mozzarella", "sweetcorn"],
  };
  function prepNoteForStart(recipe,i){
    const baseId = recipe.id.split('~')[0];
    if(recipe.produceChoices?.some(key=>ALTERNATIVE_FOODS[key]?.id===i[0]))return recipe.prep[i[0]];
    if(i[0]==='fresh-mint')return 'Wash and pick only the leaves indicated in the ingredient amount. Chop or tear them as directed. Do not use the whole bunch; keep the remaining mint for another meal.';
    if(recipe.household?.source&&recipe.prep?.[i[0]+'::'+i[3]])return recipe.prep[i[0]+'::'+i[3]];
    if(recipe.household?.source&&recipe.prep?.[i[0]])return recipe.prep[i[0]];
    const explicit=(recipe.fromScratch?recipe.prep?.[i[0]]:PREP_NOTE_OVERRIDES[baseId]?.[i[0]]) ?? recipe.prep?.[i[0]];
    if(explicit){
      if(/^(?:veg|vegetable|chicken|beef|fish|lamb|pork)-stock$/.test(i[0])&&/^(?:ml|l)$/.test(i[3])&&!/\b(?:cubes?|concentrate|dilut\w*|packet|product instructions|prepared stock)\b/i.test(explicit))return explicit+' If using a stock cube or concentrate, make the stock with water according to its packet, then measure the required liquid amount.';
      if(/onion/.test(i[0])){
        const onionNote=explicit.replace(/\b(?:one|two|three|four|\d+)\s+(?=(?:red |spring )?onions?\b)/gi,'the ').replace(/\bslice (?:one|two|three|four|\d+)(?=[.,]|$)/gi,'slice the amount shown');
        if(/spring/.test(i[0]))return 'Wash the spring onions, trim the roots and any tired tops. '+onionNote;
        if(/grate/.test(explicit))return onionNote+' Trim the dry top, halve through the root and peel first. Hold a stable grater over a bowl; stop before your fingers reach the teeth and discard the hard root and last small piece. Keep the grated onion and juices for this recipe.';
        if(/wedges|quarters/.test(explicit))return onionNote+' Halve through the root and place each half flat-side down before cutting through the root into wedges.';
        if(/dice|chop|mince/.test(explicit))return onionNote+' Trim the top, halve through the root and peel. Rest flat-side down; cut lengthways, stopping short of the root, then across into small even pieces. Keep fingertips tucked back and discard the hard root.';
        if(/slice/.test(explicit))return onionNote+' Trim the top, halve through the root and peel. Rest each half flat-side down and slice across into even half-moons with fingertips tucked back. Discard the hard root.';
      }
      if((i[0]==='lemon'||i[0]==='lime')&&/\bzest\b/i.test(explicit)){
        const colour=i[0]==='lime'?'green':'yellow';
        return explicit+' Use the fine side of a grater with light strokes. When you see white, turn to a fresh '+colour+' patch. Leave the bitter white layer on the fruit.';
      }
      return explicit;
    }
    const name=String(i[1]||'').toLowerCase();
    if(/\b(?:chicken|beef|lamb|pork|fish|salmon|cod|turkey|sausage)\b/.test(name)&&!/stock|sauce|seasoning|powder|paste/.test(name))return 'Weigh the amount shown. Take meat or fish from the fridge close to its preparation or cooking step; use separate equipment from ready-to-eat foods.';
    if(/pasta|noodle|rice|orzo|couscous|gnocchi/.test(name))return 'Weigh the dry amount now; prepare at the cooking step using the stated recipe and packet directions.';
    if(/stock/.test(name))return 'Measure the prepared stock amount shown. If using a cube or concentrate, dilute according to its packet before measuring; keep ready for the cooking step.';
    if(/frozen.*peas|peas.*frozen/.test(name))return 'Measure the frozen peas and keep frozen until their cooking step; follow the packet cooking time.';
    if(/chopped tomatoes|passata|coconut milk|sauce|vinegar|paste|purée|seasoning/.test(name))return 'Measure the amount shown into a clean container. Keep ready for the step that adds it; do not drain sauces or canned tomatoes.';
    if(/flatbread|tortilla|wrap/.test(name))return 'Count out the amount shown; keep covered and warm at the cooking step as directed by the recipe or packet.';
    if(/\bbaked beans\b/.test(name)||/^baked-beans/.test(i[0]))return 'Keep the beans and their tomato sauce together. Measure the amount shown and heat at the cooking step; do not rinse or drain.';
    if(/\b(?:green|runner|fine) beans\b/.test(name))return /frozen/.test(name)?'Keep frozen until needed; cook as the packet directs.':'Wash and trim the ends, then cut only if the recipe calls for it.';
    if(/^(?:chickpeas|kidney-beans|black-beans|cannellini-beans|butter-beans|mixed-beans|pinto-beans)$/.test(i[0]))return 'If commercially canned and ready-cooked, drain and rinse as directed. Keep any tin liquid the recipe asks you to reserve. Dried beans require separate preparation and thorough cooking according to their packet.';
    if(/\b(?:tuna|tinned fish|canned fish)\b/.test(name))return 'Open at the step that uses it. Drain the oil or brine if the recipe directs; do not rinse the fish.';
    if(/\b(?:canned|tinned)\b/.test(name))return 'Check the recipe and packet before opening. Measure the amount shown; drain only when the instruction specifically asks you to.';
    if (/^(?:dried-(?:thyme|basil|dill|oregano|sage)|ground-(?:coriander|black-pepper)|(?:mild-)?chilli-powder|curry-powder|ras-el-hanout|garam-masala|italian-herbs|turmeric|salt|sesame-seeds|cornflour)$/.test(i[0])) {
      return 'Measure the amount shown. Use level measuring spoons for teaspoon or tablespoon quantities; keep separate until the step that adds them. If the recipe uses the ingredient in more than one step, divide it as directed.';
    }
    if(/\b(?:butter|oil|honey|mustard|stock|purée|passata|paprika|cumin|spice|herb|flour|breadcrumbs|cheese|yoghurt|cream|milk)\b/.test(name))return 'Measure the quantity shown into a clean container; follow the recipe for when it goes into the dish.';
    return 'Measure the stated amount. Check the recipe method for when it is added; no specific cutting action is recorded for this item.';
  }
  const PREP_TOOL_NAMES = new Map([
    ['board', 'Chopping board'],
    ['non-slip board', 'Chopping board'],
    ['clean board', 'Chopping board'],
    ['clean chopping board', 'Chopping board'],
    ['separate board', 'Separate chopping board for raw meat or fish'],
    ['separate raw-chicken board', 'Separate chopping board for raw meat or fish'],
    ['garlic press or knife', 'Knife'],
    ['wooden spoon', 'Heatproof spoon'],
    ['oven-safe baking dish', 'Baking dish'],
    ['ovenproof dish', 'Baking dish'],
    ['slow cooker and its manual', 'Slow cooker'],
    ['slow cooker and manual', 'Slow cooker'],
    ['large measuring jug', 'Measuring jug'],
    ['baking paper', 'Baking parchment'],
    ['kitchen foil', 'Foil'],
    ['knife and stable board', 'Chopping board and knife'],
    ['knife and chopping board', 'Chopping board and knife'],
    ['sharp knife', 'Knife'],
    ['clean knife', 'Knife'],
    ['clean bowl', 'Bowl'],
    ['clean mixing bowl', 'Mixing bowl'],
    ['clean plate', 'Plate'],
    ['turner', 'Spatula (turner)'],
    ['dry oven gloves', 'Oven gloves'],
    ['dry oven gloves for hot cookware', 'Oven gloves'],
    ['dry oven gloves if hot', 'Oven gloves'],
    ['saucepan with lid', 'Saucepan and lid'],
    ['clean food thermometer', 'Food thermometer'],
    ['thermometer', 'Food thermometer'],
    ['food thermometer if available', 'Food thermometer'],
    ['potato masher', 'Masher'],
    ['heat-safe colander', 'Colander'],
    ['clean spoon', 'Spoon'],
    ['clean tasting spoon', 'Spoon'],
    ['clean serving spoon', 'Serving spoon'],
    ['clean spoon or spatula', 'Spoon or spatula'],
    ['clean tongs', 'Tongs (clean before handling cooked food)']
  ]);
  const PREP_TOOL_PLACEHOLDERS = /^(?:fridge|cookware already in use|pan from the previous step|clean utensils for the action described|clean hands or utensils|soap and running water)$|\balready in use$/i;
  const PREP_EQUIPMENT_OVERRIDES = {
    'lamb-tagine': {tools:['Scales, measuring spoons and jug','Chopping board and knife','Kitchen paper and a separate plate for raw lamb','Heavy casserole with lid','Tongs','Plate for browned lamb','Wooden spoon','Can opener (if needed)','Sieve','Clean tasting spoon','Kettle','Heatproof bowl and plate to cover it','Fork','Serving spoon and bowls']},
    'chicken-fajitas': {tools:['Scales and measuring spoons','Knife and 2 boards (one for raw chicken)','Mixing bowl for chicken and small bowl for yoghurt, both with covers','Fine grater','Spoon and clean tasting spoon','Tongs','Large frying pan with lid for the filling','Second dry frying pan for the tortillas','Heatproof spoon','Clean plate for cooked chicken','Plate and clean tea towel for tortillas','Food thermometer','Serving spoon and plates']},
    'sweet-potato-peanut-stew': {tools:['Knife and chopping board','Peeler','Kitchen scales, measuring spoons and jug','Can opener (if needed)','Large saucepan with lid for the stew','Separate saucepan with lid for the rice','Heatproof spoon','Fork','Clean tasting spoon','Serving spoon']},

    "chicken-roast": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Large baking tray","2 bowls for separate glaze portions","Kitchen paper","Heatproof spatula","Pastry brush and spoon","Oven gloves","Heatproof mat","Food thermometer","Serving plates"],note:"Toss the vegetables directly on the tray. Use the spoon for the raw chicken glaze only and keep the reserved glaze and clean brush separate. Wash equipment that touches raw chicken before reusing it."},
    "beef-stew": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Heavy casserole or saucepan with lid","Bowl for flouring beef","Kitchen paper","Tongs","Plate for browned beef","Heatproof spoon","Fork","Serving bowls"]},
    "tomato-pasta": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Large saucepan for pasta","Second saucepan for sauce","Colander","Heatproof mug","Heatproof spoon","Clean tasting spoon","Serving bowls"]},
    "halloumi-couscous": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Grater","Sieve","Can opener (if needed)","Plate and kitchen paper","Large baking tray","Heatproof bowl and cover for couscous","Fork","Non-stick frying pan","Heatproof spatula","Oven gloves","Serving bowls"]},
    "salmon-traybake": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Large baking tray","Grater","Small bowl for dressing","Spoon","Heatproof spatula","Fork","Oven gloves","Serving plates"]},
    "tuna-pasta": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Large saucepan for pasta","Second saucepan for sauce","Colander","Sieve for tuna and sweetcorn","Can opener (if needed)","Heatproof mug","Heatproof spoon","Grater","Ovenproof baking dish","Oven gloves","Heatproof mat","Serving spoon"]},
    "cod-parcels": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Grater","Baking parchment","Large baking tray","Heatproof bowl and cover","Fork","Oven gloves","Serving plates"]},
    "pork-stirfry": {tools:["Kitchen scales and measuring spoons","Knife and chopping board (separate raw-meat board if cutting pork)","Grater","Measuring jug for sauce","Saucepan or heatproof bowl for noodles (follow packet)","Colander","Wok or large frying pan","Tongs","Clean plate for cooked pork","Heatproof spatula","Food thermometer","Clean tasting spoon","Serving bowls"]},
    "lentil-bolognese": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Wide saucepan for sauce","Large saucepan for spaghetti","Colander","Sieve for lentils","Can opener (if needed)","Heatproof mug","Heatproof spoon","Clean tasting spoon","Serving bowls"]},
    "mint-lamb-meatballs": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Grater","Mixing bowl for raw lamb","Covered plate or tray for raw meatballs","Deep frying pan with lid","Tongs","Separate plate for browned meatballs","Heatproof spoon","Heatproof bowl and cover for couscous","Fork","Food thermometer","Clean tasting spoon","Serving plates"]},
    "greek-lamb-traybake": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Grater","Large baking tray (second only if crowded)","Tongs","Heatproof spatula","Oven gloves","Heatproof mat","Food thermometer","Serving plates"]},
    "sweet-potato-enchiladas": {tools:["Kitchen scales, measuring spoons and jug","Peeler","Knife and chopping board","Baking tray","Sieve","Can opener (if needed)","Mixing bowl","Grater","Ovenproof baking dish","Spoon","Oven gloves","Heatproof mat"]},
    "miso-salmon-rice": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Peeler (optional, for cucumber ribbons)","Saucepan and lid","Baking tray and baking parchment","2 bowls (glaze and cucumber)","Pastry brush","Spoon","Fork","Oven gloves","Serving bowls","Shallow containers (if storing leftover rice)"]},
    "crunchy-fish-tacos": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Grater","Kitchen paper","Baking tray and parchment","3 shallow bowls for coating","2 bowls for slaw and yoghurt","Fork","Tongs or spatula","Oven gloves","Serving plates"]},
    "bakery-plain-scones": {tools:["Kitchen scales, measuring spoons and jug","Mixing bowl","Knife and chopping board","Blunt table knife","6cm round cutter","Baking tray and parchment","Pastry brush","Oven gloves","Wire cooling rack"]},
    "bakery-banana-muffins": {tools:["Kitchen scales, measuring spoons and jug","12-hole muffin tin and paper cases","3 mixing bowls","Small saucepan or microwave-safe bowl for melting butter","Fork","Spoon or spatula","Skewer","Oven gloves","Wire cooling rack"]},
    "bakery-soda-bread": {tools:["Kitchen scales, measuring spoons and jug","Large mixing bowl","Blunt table knife","Chopping board","Sharp knife","Baking tray and parchment","Skewer","Oven gloves","Wire cooling rack","Bread knife"]},
    "bakery-cheddar-chive-scones": {tools:["Kitchen scales, measuring spoons and jug","Mixing bowl","Knife and chopping board","Grater","Kitchen scissors","Spoon","7–8cm round cutter","Baking tray and parchment","Pastry brush (if brushing with milk)","Oven gloves","Wire cooling rack"]},
    "breakfast-berry-overnight-oats": {tools:["Kitchen scales, measuring spoons and jug","Mixing bowl","Spoon","Individual covered containers"]},
    "breakfast-avocado-burritos": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Bowl","Fork","Large non-stick frying pan","Heatproof spatula","Serving plates"]},
    "breakfast-potato-spinach-frittata": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Grater","Saucepan","Colander","24cm ovenproof non-stick frying pan","Mixing bowl and fork","Heatproof spatula","Oven gloves","Heatproof mat"]},
    "breakfast-creamy-mushroom-toast": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Wide frying pan","Heatproof spoon","Plate for first batch of mushrooms","Clean tasting spoon","Toaster or clean dry frying pan","Serving plates"]},
    "breakfast-granola-yoghurt-pots": {tools:["Kitchen scales and measuring spoons","Mixing bowl","Spoon","Large baking tray and parchment","Oven gloves","Serving bowls","Airtight container (if storing extra granola)"]},
    "lunch-coronation-chicken-sandwiches": {tools:["Kitchen scales and measuring spoons","Mixing bowl","Spoon","Clean tasting spoon","Knife and chopping board (if cutting chicken or sandwiches)","Cover or lunch container (if storing)","Ice pack (for packed lunch)"]},
    "lunch-tuna-white-bean-salad": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Grater","Large salad bowl","Fork (for dressing and tuna)","Sieve","Can opener (if needed)","Spoon","Serving plates"]},
    "lunch-black-bean-quesadillas": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Grater","Mixing bowl","Fork or masher","Sieve","Can opener (if needed)","Spoon","Non-stick frying pan","Wide spatula","Serving plates"]},
    "lunch-falafel-pittas": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Grater","Non-stick frying pan","Mixing bowl for falafel","Fork or masher","Sieve","Can opener (if needed)","Covered plate or tray","Small bowl for yoghurt","Spoon","Heatproof spatula"]},
    "lunch-courgette-feta-fritters": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Grater","Clean tea towel","Mixing bowl","Spoon","Non-stick frying pan","Wide spatula","Serving plates"]},
    "lunch-beetroot-lentil-salad": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Large salad bowl","Fork","Sieve","Can opener (if needed)","Spoon","Serving bowls","Cover (if preparing ahead)"]},
    "turkey-bbq-meatloaf": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Frying pan","Heatproof spoon","Clean plate for cooled onion","Mixing bowl for raw mince","Roasting dish","Separate bowl for beans","Can opener (if needed)","Food thermometer","Oven gloves","Heatproof mat","Serving knife"]},
    "beef-burgers-wedges": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Baking tray","Mixing bowl for raw mince","Covered plate for raw patties","Frying pan","Wide spatula","Food thermometer","Oven gloves","Clean plate and utensils for cooked burgers"]},
    "beef-lasagne": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Grater","Deep frying pan or saucepan","Wooden or heatproof spoon","Mixing bowl for creamy topping","2.5-litre baking dish","Foil (if browning too quickly)","Oven gloves","Heatproof mat","Serving spatula"]},
    "beef-stroganoff-rice": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board (separate raw-meat board if slicing beef)","Saucepan and lid for rice","Colander (if draining rice)","Deep frying pan","Heatproof spatula","Clean plate for cooked vegetables","Mixing bowl for flouring beef","Tongs","Clean tasting spoon","Serving plates"]},
    "beef-meatballs-spaghetti": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Grater","Mixing bowl for raw mince","Baking tray and parchment","Oven gloves","Saucepan for sauce","Large saucepan for spaghetti","Colander","Heatproof spoon","Tongs","Food thermometer","Serving bowls"]},
    "pork-schnitzel-potatoes": {tools:["Kitchen scales and measuring spoons","Knife and chopping board","Rolling pin or meat mallet for flattening pork","2 shallow dishes for egg and crumbs","Fork","Baking tray and parchment","Small heatproof bowl for melted butter","Pastry brush","Tongs","Food thermometer","2 saucepans (potatoes and peas)","Colander","Oven gloves","Serving plates"]},
    "tuna-pea-fishcakes": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Saucepan for potatoes","Second saucepan for peas","Colander or sieve","Masher","2 shallow dishes for egg and crumbs","Fork","Covered tray for fishcakes (if chilling)","Non-stick frying pan","Wide spatula","Plate for cooked batches","Bowl for salad","Serving plates"]},
    "spinach-ricotta-cannelloni": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Grater","Saucepan for sauce","Large pan for spinach","Colander","2 mixing bowls (filling and topping)","Teaspoon or piping bag","2-litre baking dish","Heatproof spoon","Foil","Oven gloves","Heatproof mat"]},
    "lemon-butterbeans-kale": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Grater","Sieve","Can opener (if needed)","Large lidded frying pan","Heatproof spoon or masher","Toaster or dry frying pan","Clean tasting spoon","Serving plates"]},
    "rice-chickpea-stuffed-peppers": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Large roasting dish","Mixing bowl","Sieve","Can opener (if needed)","Fork","Spoon","Pastry brush","Foil","Oven gloves","Serving plates"]},
    "broccoli-cheddar-pasta-bake": {tools:["Kitchen scales, measuring spoons and jug","Knife and chopping board","Grater","Large saucepan for pasta and broccoli","Second saucepan for sauce","Colander","Whisk","Heatproof spoon","2-litre baking dish","Oven gloves","Heatproof mat"]},
    "bakery-lemon-drizzle": {tools:["Kitchen scales and measuring jug","Grater","Knife and chopping board","900g/2lb loaf tin and parchment","Mixing bowl","Electric whisk or wooden spoon","Small bowl for beaten eggs (reuse washed for drizzle)","Fork","Spatula","Skewer","Foil (if browning early)","Oven gloves"]},
    "bakery-rosemary-focaccia": {tools:["Kitchen scales, measuring spoons and jug","Large mixing bowl and cover","Spoon","25 × 35cm shallow metal tin","Oven gloves","Wire cooling rack","Knife and chopping board for slicing"]},
    "bakery-apple-crumble": {tools:["Kitchen scales and measuring spoons","Peeler","Knife and chopping board","20 × 25cm baking dish","Mixing bowl for topping","Large spoon","Baking tray","Foil (if browning early)","Oven gloves","Heatproof mat","Serving spoon"]},
    'shepherds-pie': {tools:['Large saucepan with lid','Large frying pan','Ovenproof baking dish','Baking tray','Peeler','Chopping board','Knife','Kitchen scales, measuring spoons and jug','Bowl for the vegetables','Plate for the browned mince','Wooden spoon','Clean spoon','Fork','Colander','Masher','Oven gloves','Heatproof mat','Serving spoon and plates'],note:'Use the same saucepan for boiling and mashing the potatoes. Use the same frying pan for browning the mince and making the filling. Wash utensils that touched raw mince before using them for cooked food.'},
    'lamb-koftas': {tools:['Kitchen scales and measuring spoons','Knife and chopping board','Box grater (fine and coarse sides)','3 bowls (yoghurt, raw lamb and salad)','Cover for the yoghurt bowl','Spoon','Large non-stick frying pan','Tongs','Clean plate for cooked koftas','Serving plates','Food thermometer','Skewers (optional)'],note:'Grate the onion into the bowl you will use for the mince, or finely dice it. Keep the yoghurt and salad away from raw mince; wash your hands and utensils after handling it. Clean and dry the frying pan before warming the flatbreads.'},
    'pesto-chicken': {tools:['Kitchen scales and measuring spoons','Large saucepan','Large frying pan with lid (lid only if needed to wilt spinach)','Knife and 2 chopping boards (one for raw chicken)','Small bowl or dish','Colander','Heatproof mug for pasta water','Oven gloves for draining','Heatproof spatula','Tongs','Spoon','Serving bowls','Food thermometer'],note:'Cook the pasta in the saucepan while preparing the chicken and vegetables. Keep the raw chicken board separate and wash the knife and tongs before using them for cooked food.'},
    'beef-bolognese': {tools:['Kitchen scales, measuring spoons and jug','Chopping board and knife','Grater','Deep frying pan or casserole with lid','Large saucepan for spaghetti','Heatproof spoon','Clean plate for browned mince','Colander','Heatproof mug for pasta water','Clean tasting spoon','Serving plates'],note:'Use one deep pan for browning the mince and cooking the sauce, plus a separate saucepan for the spaghetti. Wash utensils after raw mince contact.'},
    'lunch-cheddar-tomato-toasties': {tools:['Kitchen scales','Grater','Chopping board and knife','Kitchen paper','Bowl for the grated cheese','Table knife','Large non-stick frying pan','Wide spatula'],note:'Soften the butter before assembling the sandwiches.'},
    'chicken-satay-cucumber-rice': {
      tools: [
        '2 bowls (one with a cover for the chicken)',
        '2 saucepans (one with a lid for the rice, one for the satay sauce)',
        'Frying pan',
        'Knife and 2 chopping boards (one for raw chicken)',
        'Kitchen scales, measuring spoons and jug',
        'Grater',
        'Heatproof spoon or spatula, fork and tongs',
        'Clean plate for the cooked chicken',
        'Food thermometer'
      ],
      note: 'Wash the bowl you mixed the sauce in before using it for the cucumber. Keep the covered chicken bowl separate. Wash the knife and tongs thoroughly after they touch raw chicken, before using them for cooked or ready-to-eat food.'
    }
  };
  function equipmentLabel(tool,optionalThermometer){
    return optionalThermometer&&/^(?:clean )?(?:food )?thermometer$/i.test(tool)?
      'Food thermometer (optional)':tool;
  }
  function prepEquipmentSection(tools,note='',optionalThermometer=false){
    // Distinct source labels can become identical after optional-thermometer formatting.
    // Keep counted and explicitly separate equipment intact; remove only identical display names.
    const labels=[...new Map(tools.map(tool=>{const label=equipmentLabel(tool,optionalThermometer);return [label.trim().toLowerCase(),label];})).values()];
    return `<section class="beginner-equipment ready-equipment" aria-labelledby="prep-equipment-title">
      <h4 id="prep-equipment-title">Equipment for this recipe</h4>
      <ul>${labels.map(label=>`<li>${esc(label)}</li>`).join('')}</ul>
      ${tools.some(tool=>/thermometer|probe/i.test(tool))?'<p>Use a food thermometer if you have one. The cooking steps also explain what to check without one.</p>':''}
      ${note?`<p>${esc(note)}</p>`:''}
    </section>`;
  }
  function renderPrepEquipment(recipe,tasks,prepNotes,needsChoppingBoard){
    if(recipe.accompanimentTools)return prepEquipmentSection(recipe.accompanimentTools);
    // Breast and thigh versions of this traybake use identical equipment; other variants keep their own task-derived list.
    const override=PREP_EQUIPMENT_OVERRIDES[recipe.id==='chicken-roast~breast'?'chicken-roast':recipe.id];
    if(override&&!recipe.fromScratch)return prepEquipmentSection(override.tools,override.note,hasOptionalThermometer(recipe,tasks));
    const equipment = new Map();
    const add = value => {
      const key = value.trim().toLowerCase();
      if(!key||PREP_TOOL_PLACEHOLDERS.test(key))return;
      const name = PREP_TOOL_NAMES.get(key)||value.trim();
      const nameKey = name.toLowerCase();
      if(!equipment.has(nameKey))equipment.set(nameKey,name);
    };
    if(recipe.sip&&recipe.main.side){
      recipe.main.side.accompanimentTools.filter(x=>x!=='Knife and chopping board'&&x!=='Measuring jug or measuring spoons').forEach(add);
      if(recipe.main.side.requiredAppliances.includes('hob'))add('Heatproof serving bowl');
    }
    if(recipe.side){
      recipe.side.accompanimentTools.filter(x=>!['Knife and chopping board','Measuring jug or measuring spoons'].includes(x)).forEach(add);
      if(recipe.side.requiredAppliances.includes('hob'))add('Heatproof serving bowl');
    }
    if(needsChoppingBoard||recipe.side?.accompanimentTools.includes('Knife and chopping board')){
      add('Chopping board');
      add('Knife');
    }
    if(recipe.ingredients.some(([, , , unit])=>unit==='g'||unit==='kg'))add('Kitchen scales');
    if(recipe.ingredients.some(([, , , unit])=>unit==='tsp'||unit==='tbsp'))add('Measuring spoons');
    if(recipe.ingredients.some(([, , , unit])=>['ml','l','litre'].includes(unit)))add('Measuring jug');
    if(prepNotes.some(note=>/\b(?:grate|grater|grating)\b/i.test(note)))add('Grater');

    for(const task of tasks){
      for(const tool of task.tools){
        if(/^(?:non-slip board and knife|knife and stable board|knife and chopping board|chopping board and knife)$/i.test(tool)){
          add('Chopping board');
          add('Knife');
          continue;
        }
        if(/^clean food thermometer$/i.test(tool)&&/^\s*(?:heat|preheat) (?:the )?oven\b/i.test(task.instructions)
           && !/\b(?:probe|thermometer)\b/i.test(task.instructions))continue;
        // A generic mixing tool is not a second vessel when the action explicitly returns food to existing cookware.
        if(/^bowl or pan$/i.test(tool)&&/^(?:return|fold|stir|toss|add|mix|combine)\b/i.test(task.instructions.trim())&&/\b(?:back|already|return|cooked|drained|off the heat|through|with (?:the )?sauce|in (?:the |a )?(?:baking dish|pan|wok|tray))\b/i.test(task.instructions)&&! /\b(?:in|into|using) (?:a |another |a clean |a separate )?bowl\b/i.test(task.instructions))continue;
        add(tool);
      }
    }
    if(equipment.has('saucepan and lid'))equipment.delete('saucepan');
    if([...equipment.keys()].some(name=>/\bsaucepan (?:and|with) lid$/.test(name)))equipment.delete('saucepan lid');
    if(equipment.has('tongs (clean before handling cooked food)'))equipment.delete('tongs');
    if(equipment.has('kitchen scales')||equipment.has('measuring jug'))equipment.delete('kitchen scales or measuring jug');
    // An ordinary large heatproof spoon can do the same stirring and mixing jobs.
    if(equipment.has('heatproof spoon')||equipment.has('heatproof spoon or spatula'))equipment.delete('large spoon');
    if(equipment.has('heatproof spoon')||equipment.has('spatula'))equipment.delete('heatproof spoon or spatula');
    if(equipment.has('heatproof spoon')||equipment.has('spoon')||equipment.has('spatula'))equipment.delete('spoon or spatula');
    // Keep explicitly separate vessels, raw-food boards and counted utensils intact.
    if(equipment.has('mixing bowl')||equipment.has('bowl')||equipment.has('small bowl')){
      const hasPan=[...equipment.keys()].some(name=>/\b(?:saucepan|frying pan|wok|casserole)\b/.test(name));
      if(hasPan)equipment.delete('bowl or pan');
    }
    if(equipment.has('mixing bowl'))equipment.delete('bowl');
    if(equipment.has('heatproof spoon or spatula'))equipment.delete('spoon or spatula');
    if(!equipment.size)return '';
    return prepEquipmentSection([...equipment.values()],'',hasOptionalThermometer(recipe,tasks));
  }
  function hasOptionalThermometer(recipe,tasks){
    return tasks.some(task=>task.optionalTemperatureCheck||
      thermometerAlternative(recipe,[task.instructions,task.check].filter(Boolean).join(' '),task.uses));
  }

  // Baking guidance reflects the recipe's existing scaling policy, never an assumed leavener reduction.
  function bakingBatchNotice(recipe,portions){
    const id=recipe.id.split('~')[0];
    const bakedOats=id==='breakfast-strawberry-lemon-baked-oats';
    const pancakes=['breakfast-lemon-pancakes','breakfast-apple-oat-pancakes','everyday-breakfast-blueberry-lemon-pancakes'].includes(id);
    const breakfastBakes=['everyday-breakfast-banana-blueberry-oat-cups','everyday-breakfast-apple-oat-breakfast-squares','everyday-breakfast-ham-egg-cups','everyday-breakfast-sweetcorn-egg-muffins','everyday-breakfast-banana-raisin-bread-pudding','everyday-breakfast-cheddar-chive-savoury-muffins'].includes(id);
    if(!id.startsWith('bakery-')&&!bakedOats&&!pancakes&&!breakfastBakes)return '';
    const eggs=recipe.ingredients.filter(i=>/^(?:large-|medium-|small-)?eggs?$/.test(i[0]));
    const raising=recipe.ingredients.filter(i=>/baking-powder|bicarb|yeast|baking-soda/.test(i[0]));
    const base=Number(recipe.servings);
    const batch=recipe.fixedBatch;
    const exact=[...eggs,...raising].map(i=>esc(i[1])+': '+esc(recipeItemAmount(recipe,i,batch?base:portions))).join(' · ');
    const lead=batch?'This recipe makes a fixed batch of '+base+'. For double or triple the yield, make two or three separate original batches, each using every ingredient listed. The app’s shopping quantities are for one batch.':'The ingredients below are already adjusted for '+portions+' portions. If you change portions, use the new amounts shown; do not multiply them again.';
    const eggTip=eggs.length?' Eggs help the mixture set and hold together. Use the full amount listed; if a fraction is needed, beat an egg and measure the fraction.':'';
    const riseTip=raising.length?' Measure the listed raising agent accurately using level measures where specified. Do not automatically reduce, increase or substitute baking powder, bicarbonate of soda or yeast; keep the recipe’s balance.':'';
    const equipment=bakedOats?' Use separate small oven dishes or a larger shallow oven dish so the mixture stays about 3 cm deep. Start with the stated baking time and check the centre is fully set, not wet or gummy.':pancakes?' Cook the same-size pancakes in batches; do not multiply the cooking time per pancake.':' Use the stated tin or tray for each batch; do not put double or triple the mixture into one tin or multiply the baking time. Follow the recipe’s doneness checks.';
    return `<div class="ready-important"><strong>Baking tip: making more or less</strong><p>${esc(lead)} Keep the proportions of measured ingredients, including flour or oats, liquids and measured flavourings, as shown.${esc(eggTip+riseTip)} Use only enough extra oil or flour for greasing or dusting if needed; do not scale oven temperature or cooking time per batch.</p>${exact?`<p><strong>${batch?'Per original batch':'For your selected portions'}:</strong> ${exact}</p>`:''}<p>${esc(equipment)}</p></div>`;
  }


  // Estimated oven-dish capacity based on the original recipe yield.
  const OVEN_DISH_LITRES={"everyday-breakfast-banana-raisin-bread-pudding":1.5,"family-chicken-bacon-pasta-bake":3,"family-sausage-bacon-pasta-bake":3,"family-chicken-broccoli-cheese-bake":2.5,"family-turkey-bacon-leek-pie":2,"family-turkey-meatball-mozzarella-bake":3,"family-tomato-cheddar-fish":1.5,"family-cauliflower-broccoli-cheese":2.5,"family-cheese-potato-onion-pie":2,"family-roast-veg-mozzarella-pasta":3,"shepherds-pie":3,"tuna-pasta":3,"beef-sweet-potato-pie":3,"sweet-potato-enchiladas":3,"chicken-leek-puff-pie":2,"beef-lasagne":2.5,"beef-ale-puff-pie":2,"fish-pie-cheddar-mash":2,"spinach-ricotta-cannelloni":2,"lentil-cottage-pie":2,"lentil-aubergine-moussaka":2,"rice-chickpea-stuffed-peppers":3,"broccoli-cheddar-pasta-bake":2,"chicken-black-bean-enchiladas":3,"ham-potato-gratin":3,"pork-stuffed-courgettes":3,"beef-aubergine-yoghurt-moussaka":3,"chicken-chorizo-gnocchi-bake":3,"chicken-spinach-white-lasagne":3,"beef-kidney-bean-enchiladas":3,"beef-tomato-cabbage-rolls":3,"beef-ricotta-cannelloni":3,"pork-leek-mushroom-puff-pie":2.5,"lamb-black-bean-nachos":2.5,"lamb-feta-oregano-pasta-bake":3,"turkey-sweet-potato-cottage-pie":3,"chicken-carrot-parsley-puff-pie":2,"chicken-cabbage-sage-mash-pie":2.5,"chicken-carrot-thyme-hotpot":2.5,"chicken-pea-parsley-pasta-bake":3,"chicken-leek-potato-egg-bake":2.5,"mince-pea-gravy-puff-pie":2,"beef-carrot-cheddar-cottage-pie":2.5,"beef-mince-leek-hotpot":2.5,"beef-sweetcorn-pasta-bake":3,"beef-spinach-potato-egg-bake":2.5,"pork-apple-carrot-puff-pie":2,"pork-and-leek-mash-pie":2.5,"pork-mince-leek-cheddar-pasta-bake":3,"pork-pea-potato-egg-bake":2.5,"lamb-leek-thyme-puff-pie":2,"lamb-shepherds-pie-cabbage-thyme":2.5,"quick-lamb-peas-lancashire-style-hotpot":2.5,"lamb-leek-cheddar-pasta-bake":3,"black-bean-salsa-nachos":1.5};
  function ovenDishSize(recipe,portions){
    const id=recipe.id.split('~')[0],base=OVEN_DISH_LITRES[id];
    if(!base)return null;
    const count=recipe.fixedBatch?recipe.servings:Number(portions)||recipe.servings;
    const factor=count/recipe.servings,dishes=Math.max(1,Math.ceil(factor));
    const litres=Math.max(1,Math.ceil(base*factor/dishes*2)/2);
    return {count,dishes,litres,base};
  }
  function ovenDishNotice(recipe,portions){
    const id=recipe.id.split('~')[0],size=ovenDishSize(recipe,portions);
    if(id==='breakfast-strawberry-lemon-baked-oats'){
      const count=Number(portions)||recipe.servings,dishes=Math.ceil(count/4),width=Math.max(10,Math.ceil(Math.sqrt(200*count/2/dishes)/5)*5);
      return `<div class="ready-important"><strong>Oven dish for ${count} portions</strong><p>Suggested size: ${dishes>1?dishes+' dishes, each ':''}about ${width} × ${width} cm internally, or similar individual ramekins. Keep the mixture about 3 cm deep; use a wider dish if needed. Dish measurements are estimates.</p></div>`;
    }
    const muffinCount={'everyday-breakfast-banana-blueberry-oat-cups':2,'everyday-breakfast-ham-egg-cups':1,'everyday-breakfast-sweetcorn-egg-muffins':2,'everyday-breakfast-cheddar-chive-savoury-muffins':2}[id];
    if(muffinCount){
      const count=Number(portions)||recipe.servings,holes=muffinCount*count;
      return `<div class="ready-important"><strong>Muffin tin for ${count} portions</strong><p>Use ${holes} muffin tin ${holes===1?'hole':'holes'}. Use additional tins or bake separate batches if needed. Keep each hole no more than three-quarters full (except whole egg cups, which must fit without overflowing).</p></div>`;
    }
    if(id==='everyday-breakfast-apple-oat-breakfast-squares'){
      const count=Number(portions)||recipe.servings,dishes=Math.ceil(count/4),width=Math.max(10,Math.ceil(Math.sqrt(400*count/4/dishes)/5)*5);
      return `<div class="ready-important"><strong>Baking tin for ${count} portions</strong><p>Use ${dishes>1?dishes+' tins, each ':''}roughly ${width} × ${width} cm. Keep the mixture around 2–3 cm deep; check the centre is set.</p></div>`;
    }
    if(!size)return '';
    const {count,dishes,litres}=size;
    const dish=/enchilada|cannelloni|stuffed|nachos|hotpot|egg-bake|cabbage-roll/.test(id)?'wide, shallow ovenproof dish':'ovenproof casserole or baking dish';
    return `<div class="ready-important"><strong>Oven dish for ${count} portions</strong><p>Suggested capacity: ${dishes>1?dishes+' × ':''}about ${litres} litre${litres===1?'':'s'} ${dishes>1?'each':'total'} (${dish}). Leave space for bubbling and toppings. If the food is too deep or the dish is nearly full, use another dish. Do not multiply oven time; check doneness. This is a planning estimate, not a kitchen-tested measurement for every size.</p></div>`;
  }

  function prepDisplay(recipe,portions,checked){
    const prepNotes = recipe.ingredients.map(i=>prepNoteForStart(recipe,i));
    const tasks = guideTasks(recipe);
    const needsChoppingBoard = prepNotes.some(note=>/\b(?:chop|cut|dice|halve|quarter|slice|trim)\b/i.test(note)) ||
      tasks.some(({instructions,tools}) =>
      /\b(?:chopping|cutting|stable|non-slip) board\b/i.test(instructions) ||
      tools.some(tool=>/\bboard\b/i.test(tool)));
    const meatFoods=recipe.ingredients.filter(i=>i[4]==='Meat & fish');
    const fishOnly=meatFoods.length>0&&meatFoods.every(i=>/fish|salmon|cod/i.test(i[1]));
    const meatHelpTitle=fishOnly?'Should fish be left out to warm up before cooking?':'Should this meat be brought to room temperature before cooking?';
    const meatHelpText=fishOnly?'No. Prepare the other ingredients first and keep fish refrigerated until the pan, sauce or tray is ready. Check for bones and cook as directed; do not leave fish out to warm to room temperature. Keep raw fish separate from ready-to-eat foods.':'No room-temperature rest is needed for the meat in this particular recipe. Prepare the other ingredients first and take meat from the fridge near its preparation or cooking step. Some whole-steak and roasting methods suggest a brief stand, but it is not a universal requirement. Do not leave raw meat out unnecessarily. Mince, poultry, pork and processed strips must be cooked as directed for their type.';
    const ingredients = new Map(recipe.ingredients.map((ingredient,index)=>[ingredient[0],index]));
    const firstPrep = (recipe.firstPrep || FIRST_PREP_INGREDIENTS[recipe.id.split('~')[0]] || [])
      .map(key=>ingredients.get(recipe.produceChoices?.includes(key)?ALTERNATIVE_FOODS[key].id:key)).filter(index=>index!==undefined);
    const renderItem = (i,k)=>{
      const yes = checked.includes(k);
      const note = prepNotes[k];
      const name=meatShopName(i[0],i[1]);
      const pictures=CookIllustrations.render(recipePrepIllustrationKeys(recipe,i,note));
      const help=ingredientPreparationHelp(recipe,i,portions);
      return `<div class="beginner-ready-item ${yes?'is-done':''}"><label class="ready-ingredient ${yes?'is-done':''}"><input type="checkbox" data-action="guide-check" data-index="${k}" ${yes?'checked':''}><span class="ready-item-main"><span class="ready-item-heading"><strong>${esc(name)}</strong><span class="ready-item-qty">${recipeItemAmount(recipe,i,portions)}</span></span><small>${esc(scaledInstruction(note,recipe,portions))}</small></span></label>${pictures||help?`<details class="ready-technique"><summary>How to prepare ${esc(name.toLowerCase())}</summary>${pictures}${help}</details>`:''}</div>`;
    };
    const items = recipe.ingredients.map(renderItem);
    const otherItems = items.filter((_,index)=>!firstPrep.includes(index));
    const completed=recipe.ingredients.filter((_,i)=>checked.includes(i)).length;
    const appliances=activeKitchenNeeds(recipe);
    return `<div class="ready-guide">
      <section class="ready-hero"><div><h3>Get ready before cooking</h3><p>This is where you get everything ready <strong>before you start cooking.</strong> Get your equipment out, measure your ingredients and follow the prep instructions below.</p><p class="ready-portion-note">Amounts for <strong>${portions} ${portions===1?'person':'people'}</strong></p></div></section>
      ${recipe.household?.vegetarian?`<p class="ready-important">${esc(recipe.household.meat+' meat · '+recipe.household.vegetarian+' vegetarian')}${recipe.household.note?' · '+esc(recipe.household.note):recipe.household.meat?' · Use a separate pan and utensils for each version.':''}</p>`:''}
      <div class="ready-setup">
        <details class="ready-disclosure ready-setup-details">
          <summary><span><strong>Equipment &amp; appliances</strong><small>Get everything you need out first</small></span></summary>
          <div class="ready-disclosure-body">
            ${appliances.length?`<div class="ready-appliance-list"><strong>Appliances for this cook</strong>${applianceCards(recipe,appliances)}${btn('Change cooking setup','guide-back-recipe','','btn btn-sm')}</div>`:''}
            ${renderPrepEquipment(recipe,tasks,prepNotes,needsChoppingBoard)}
            ${needsChoppingBoard?`<p class="ready-board-tip">${esc(CHOPPING_BOARD_TIP)}</p>`:''}
          </div>
        </details>
        <div class="ready-safety"><strong>Before you begin</strong><p>Clear your workspace, wash your hands and wash produce where needed. Check allergens, use-by dates and storage instructions.${meatFoods.length?' Keep raw meat and fish chilled until needed, separate them from ready-to-eat food, and do not wash raw meat or poultry.':''}</p>
          <details><summary>Food safety guidance</summary><p>Use clean utensils and work surfaces. Wash your hands after handling raw meat or fish.</p><a href="https://www.food.gov.uk/safety-hygiene/avoiding-cross-contamination" target="_blank" rel="noopener noreferrer">FSA hygiene guidance ↗</a>${meatFoods.length?`<p><strong>${meatHelpTitle}</strong></p><p>${meatHelpText}</p><a href="https://www.food.gov.uk/safety-hygiene/chilling" target="_blank" rel="noopener noreferrer">FSA chilling advice ↗</a>`:''}</details>
        </div>
      </div>
      ${bakingBatchNotice(recipe,portions)}
      ${ovenDishNotice(recipe,portions)}
      <section class="ready-prep-list" aria-labelledby="ready-ingredients-title">
        <div class="ready-list-header"><h4 id="ready-ingredients-title">Prepare your ingredients</h4><span id="ready-check-count" aria-live="polite">${completed} of ${items.length} checked</span></div>
        <progress id="ready-check-progress" value="${completed}" max="${items.length}" aria-label="Ingredients prepared"></progress>
        <p class="ready-prep-intro">Tick off each ingredient when it’s ready. Only prepare what the instructions ask for; some ingredients are prepared during cooking.</p>
        ${firstPrep.length?`<h5>Get these ready first</h5><div class="ready-ingredients">${firstPrep.map(index=>items[index]).join('')}</div>`:''}
        ${otherItems.length?`${firstPrep.length?'<h5>Other ingredients</h5>':''}<div class="ready-ingredients">${otherItems.join('')}</div>`:''}
      </section>
      <p class="ready-final-note">You can come back to Get Ready at any time, even while cooking. Tick boxes are just to help you keep track.</p>
    </div>`;

  }

  let guidePrepReviewKey=null,guidePrepScrollTop=0;
  function isReviewingGuidePrep(){return !!guideId&&guidePrepReviewKey===guideStorageKey();}
  function reviewGuidePrep(fromHistory=false){
    if(!guideId||guideProgress().step<1||isReviewingGuidePrep())return;
    if(!fromHistory&&window.history.state?.cookTogetherGuide){
      window.history.pushState({...window.history.state,cookTogetherPrep:true},'');
    }
    guidePrepScrollTop=document.getElementById('guide-scroller')?.scrollTop||0;
    guidePrepReviewKey=guideStorageKey();renderCookAlong();
  }
  function resumeGuideFromPrep(){
    if(!isReviewingGuidePrep())return;
    const scrollTop=guidePrepScrollTop;guidePrepReviewKey=null;guidePrepScrollTop=0;renderCookAlong();
    const scroller=document.getElementById('guide-scroller');if(scroller)scroller.scrollTop=scrollTop;
  }
  function backFromGuidePrep(){
    if(window.history.state?.cookTogetherPrep){
      if(!guideClosing){guideClosing=true;window.history.back();}
    }else resumeGuideFromPrep();
  }
  const feedbackEmail='itscookingsimple@gmail.com';
  function shareFeedback(r,screen='recipe'){
    if(!feedbackEmail)return '';
    const fieldStyle='display:block;width:100%;box-sizing:border-box;font:inherit;padding:10px;border:1px solid #8daa97;border-radius:12px;margin-bottom:12px';
    return [false,true].map(variation=>`<details data-variation="${variation}" class="share-recipe-feedback" style="width:100%;min-width:0;margin:12px 0">
      <summary class="btn" style="cursor:pointer">${variation?'Share a variation':'Email feedback'}</summary>
      <p>Feedback for <strong>${esc(r.title)}</strong></p>
      ${variation?`<label class="field-label" for="change-${screen}">What did you do differently?</label>
      <textarea id="change-${screen}" maxlength="350" rows="3" style="${fieldStyle}" placeholder="I added two splashes of water."></textarea>
      <label class="field-label" for="when-${screen}">When did you do it?</label>
      <textarea id="when-${screen}" maxlength="150" rows="2" style="${fieldStyle}" placeholder="Give a step number or stage, e.g. just before adding the spinach."></textarea>`:
      `<label class="field-label" for="share-${screen}">What worked or what could be clearer?</label>
      <textarea id="share-${screen}" maxlength="500" rows="4" style="${fieldStyle}"></textarea>`}
      <p>Only the recipe name and this message go into your draft. Review the draft and tap Send to share it with It’s Cooking Simple. Your email address will be visible to the recipient. Leave out personal details.</p>
      ${btn('Open email draft','share-email','','btn btn-sm')}
    </details>`).join('');
  }
  function leftoverStoragePanel(){
    return `<details class="focus-fine-print"><summary>Saving cooked leftovers?</summary><p>Divide hot food into smaller clean containers so it cools quickly. Once cooled, refrigerate or freeze within two hours. Keep the fridge at 0–5°C and eat refrigerated leftovers within 48 hours, or freeze them. Follow any stricter recipe or packet advice.</p><p><strong>Cooked rice:</strong> Cool it promptly, ideally within one hour, and use refrigerated rice within 24 hours. Do not leave it cooling in the cooking pan or rice cooker. Reheat rice only once, until hot throughout.</p><p><a href="https://www.gov.uk/government/publications/how-to-chill-freeze-and-defrost-food-safely/how-to-chill-freeze-and-defrost-food-safely" target="_blank" rel="noopener noreferrer">FSA cooling and storage guidance</a> · <a href="https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker#rice" target="_blank" rel="noopener noreferrer">FSA rice guidance</a></p></details>`;
  }
  function renderCookAlong(){
    renderGlobalBeginnerTimers();
    const r=recipeById(guideId);if(!r)return;
    const p=guideProgress(),n=guideTaskCount(r),reviewing=isReviewingGuidePrep(),hasSauce=guideHasSauce(r,p),sauceSlot=sauceInsertStep(r),lastStep=n+(hasSauce?1:0);const step=reviewing?0:p.step,sauceStage=!reviewing&&hasSauce&&step===sauceSlot,finished=!reviewing&&step===guideFinalStep(r,p),taskIndex=guideTaskIndexForStep(r,{...p,step}),currentSauce=sauceFor(r);
    const handoff=step>0&&!reviewing&&!finished
      ? (sauceStage?'Once the sauce is ready, check the main dish’s timer and cooking checks before continuing.':nextTaskTiming(r,taskIndex,hasSauce&&step+1===sauceSlot))
      : '';
    const progress=finished?100:Math.min(99,Math.round(Math.max(0,p.step-1)/lastStep*100));
    const completed=p.checked.filter(i=>i>=0&&i<r.ingredients.length).length;
    const checklist=`<section class="guide-ingredients" aria-labelledby="guide-ingredients-title"><h4 id="guide-ingredients-title" tabindex="-1">Ingredient quantities (${completed}/${r.ingredients.length} checked)</h4><p>Check amounts whenever needed. Tick items to keep track; Pantry stock will not change.</p><div class="guide-checklist">${r.ingredients.map((i,k)=>{const yes=p.checked.includes(k);return `<label class="guide-check ${yes?'is-done':''}"><input type="checkbox" data-action="guide-check" data-index="${k}" ${yes?'checked':''}><span><b>${esc(i[1])}</b><small>${recipeItemAmount(r,i,guideServings)}</small></span></label>`}).join('')}</div></section>`;
    const content=step===0?prepDisplay(r,guideServings,p.checked)+renderGuideSauceChoice(r,p):sauceStage?renderGuideSauceStage(r,guideServings):finished?`<div class="guide-stage-label">YOU'VE REACHED THE FINAL STEP</div><div class="guide-step-card"><span class="guide-step-icon" aria-hidden="true">🎉</span><h3>Your recipe is ready to check!</h3><p class="guide-step-text">Review your dish, check it's fully cooked and safe to serve, and enjoy it together.</p><p class="guide-step-hint">You've completed the instructions. Now review what you really used so Pantry can update accurately.</p></div>${leftoverStoragePanel()}<div class="guide-finish-actions">${shareFeedback(r,'finish')}<button type="button" class="guide-soft-button" data-action="guide-restart">Cook it again from the start</button></div>`
      :`${renderBeginnerTask(r,taskIndex)}${step===lastStep?`<div class="guide-safety-final"><strong>Before serving:</strong> ${esc(r.safety?.cooking||'Check this food is cooked through before serving.')}${renderThermometerAlternative(thermometerAlternative(r,r.safety?.cooking||''),true)}</div>`:''}${hasSauce&&step+1===sauceSlot?`<div class="guide-sauce-timing"><strong>🍋 Up next: ${esc(currentSauce.name)}</strong><p>${esc(currentSauce.timingCue||'Make this optional sauce now, before the next main task.')}</p></div>`:''}<div class="guide-tools"><button type="button" class="guide-soft-button" data-action="guide-toggle-ingredients" aria-expanded="${guideShowIngredients}">${guideShowIngredients?'Hide':'Show'} all ingredients &amp; amounts</button></div>${guideShowIngredients?checklist:''}`;
    document.getElementById('modal-root').innerHTML=`<div class="modal-overlay guide-overlay" id="guide-backdrop"><section class="guide-shell${step===0?' guide-prep-shell':''}" role="dialog" aria-modal="true" aria-labelledby="guide-title">
      <div class="guide-scroller" id="guide-scroller">
        <header class="guide-header"><div class="guide-header-main"><button class="guide-back" type="button" data-action="guide-back-recipe">← Recipe</button><button class="guide-close" type="button" data-action="guide-close" aria-label="Close cooking guide">×</button></div><h2 class="garden-title garden-school" id="guide-title">${esc(r.title)}</h2><div class="guide-meta"><span>⏱ About ${recipeDuration(r)} total</span><span>${guideServings} ${r.fixedBatch&&!r.batchNote?'pieces per batch':'portions'}</span>${guideDay?`<span>${esc(planDayLabel(guideDay))}</span>`:''}</div><div class="guide-track" role="progressbar" aria-label="Recipe progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><div class="guide-fill" style="width:${progress}%"></div></div><div class="guide-progress-label" aria-live="polite">${reviewing?`Reviewing prep · task ${p.step} saved`:finished?'All steps viewed':step===0?'Before cooking':sauceStage?'Optional sauce · extra stage':`Step ${taskIndex+1} of ${n}`}${reviewing?` <button type="button" class="guide-prep-shortcut" data-action="guide-resume-prep">Return to task ${p.step}</button>`:step>=1&&!finished?' <button type="button" class="guide-prep-shortcut" data-action="guide-prep">Review prep</button>':''}</div></header>
        <div class="guide-content">${p.updatedInstructions&&step===0?'<p class="beginner-update-note">This guide has been rewritten. Review Get Ready before continuing; your meal plan and cooked records are unchanged.</p>':''}${content}<details class="focus-fine-print"><summary>Recipe notes &amp; limitations</summary><p>Measure loose ingredients with kitchen scales or ask the butcher or shop to weigh them. Check allergens with the seller and follow UK food-safety guidance. These recipes remain development recipes and require physical testing.</p></details></div>
      </div>
      <div id="guide-timer-rack">${renderBeginnerTimers()}</div>
      <p id="guide-timer-volume-hint" class="guide-timer-volume-hint" role="status" aria-atomic="true"></p>
      <footer class="guide-footer">${handoff?`<p class="guide-handoff" id="guide-handoff"><strong>When to move on</strong>${esc(handoff)}</p>`:''}${reviewing?`<button type="button" class="btn btn-primary" style="width:100%;grid-column:1 / -1" data-action="guide-resume-prep">← Return to task ${p.step}</button>`:`${step!==0?'<button type="button" class="btn" data-action="guide-previous">← Back</button>':''}${finished?`<button type="button" class="btn btn-primary" data-action="guide-mark-cooked">✓ ${(guideDay&&state.cooked?.[guideDay])||(!guideDay&&state.standaloneCooked?.[guideProgress().sessionId])?'Review or correct amounts':'Finish &amp; update Pantry'}</button>`:`<button type="button" class="btn btn-primary" data-action="guide-next" ${handoff?'aria-describedby="guide-handoff"':''}>${step===0?'Start cooking →':sauceStage?'Back to main recipe →':hasSauce&&step+1===sauceSlot?'Make optional sauce →':step===lastStep?'Finish guide →':'Next step →'}</button>`}`}</footer></section></div>`;
    document.getElementById('guide-title')?.setAttribute('tabindex','-1');document.getElementById('guide-title')?.focus({preventScroll:true});
  }
  function guideMove(offset){
    if(!guideId)return;
    if(isReviewingGuidePrep()){backFromGuidePrep();return;}
    const r=recipeById(guideId),p=guideProgress(),step=Math.max(0,Math.min(guideFinalStep(r,p),p.step+offset));
    if(step===p.step)return;if(p.step===0&&step===1)p.prepVisitedV22=true;p.step=step;save();renderCookAlong();
  }
  function exitGuide(){
    guidePrepReviewKey=null;guidePrepScrollTop=0;
    const id=guideId,day=guideDay;guideId=null;guideDay=null;document.body.classList.remove('guide-open');
    document.getElementById('modal-root').innerHTML='';
    if(id&&recipePage)showRecipe(id,day);else closeModal();
  }
  function dismissGuide(toRecipe=false){
    if(window.history.state?.cookTogetherGuide){
      if(guideClosing)return;
      if(toRecipe&&!recipePage){
        const id=guideId,day=guideDay,opener=guideOpener;
        guideAfterClose=()=>openRecipeDetails(id,opener,day);
      }
      guideClosing=true;
      window.history.go(window.history.state.cookTogetherPrep?-2:-1);
    }else exitGuide();
  }
  function renderRecipeNutrition(recipe, portions, day){
    if(recipe.drink&&window.CookNutrition.calculate(recipe,portions).batch[0]===null)return '<p class="recipe-portions-note">Full nutrition estimates aren’t available for this drink yet.</p>'+window.CookNutrition.render(recipe,portions,null,false,false);
    if(recipe.side)return '<p class="recipe-portions-note">Nutrition covers the main meal only. Extras are excluded.</p>'+renderRecipeNutrition(baseMeal(recipe),portions,null);
    const previous=document.querySelector('.recipe-nutrition');
    const keepOpen=previous?.open&&previous.dataset.nutritionRecipe===(recipe.breakfast?.base||recipe.id);
    return window.CookNutrition.render(recipe,portions,sauceFor(recipe),Boolean(day&&state.plan[day]?.sauceEnabled),keepOpen);
  }
  // Recipe overview normally shows written instructions; this baked-oats recipe also
  // exposes timed actions here, without requiring the separate Cook Along screen.
  function renderOverviewIngredientChips(recipe,stepIndex,portions){
    const tasks=guideTasks(recipe),stage=tasks.filter(t=>t.sourceStage===stepIndex);
    const keys=[...new Set(stage.flatMap(t=>t.uses||[]))];
    if(!keys.length)return '';
    const chips=keys.map(key=>{
      const item=recipe.ingredients.find(i=>i[0]===key);if(!item)return '';
      const otherStages=tasks.some(t=>t.sourceStage!==stepIndex&&t.uses?.includes(key));
      const using=stage.filter(t=>t.uses?.includes(key));
      const explicit=using.length===1&&Object.hasOwn(using[0].ingredientAmounts||{},key);
      const note=using.length===1&&using[0].ingredientNotes?.[key];
      const split=otherStages||using.some(t=>Object.hasOwn(t.ingredientAmounts||{},key)||t.ingredientNotes?.[key]);
      const measured=explicit?[item[0],item[1],using[0].ingredientAmounts[key],item[3]]:item;
      return `<li><strong>${note?esc(note):recipeItemAmount(recipe,measured,portions)}</strong> ${esc(using.length&&!explicit&&!note?stepIngredientLabel(recipe,using[0],item):item[1])}${split&&!explicit&&!note?' <small>recipe total · use as directed</small>':''}</li>`;
    }).filter(Boolean);
    return chips.length?`<ul class="overview-ingredient-chips" aria-label="Ingredients referenced in this step">${chips.join('')}</ul>`:'';
  }
  function renderRecipeOverviewTimers(recipe,stepIndex){
    const button=(seconds,label)=>'<button type="button" class="btn btn-sm beginner-timer-start" data-action="recipe-overview-timer" data-id="'+esc(recipe.id)+'" data-step-index="'+stepIndex+'" data-seconds="'+seconds+'">⏱ '+label+'</button>';
    if(isDumplingStew(recipe)){
      if(stepIndex===1)return '<div class="beginner-reminder-buttons" role="group" aria-label="Stew simmer timer">'+button(1200,recipe.household?.vegetarian?'Start 20-minute stew simmer':'Start 20-minute chicken simmer')+'<small>Start when the stew is simmering. If you’re cooking both versions, wait until both pans are simmering. Then prepare the dumplings.</small></div>';
      if(stepIndex===3)return '<div class="beginner-reminder-buttons" role="group" aria-label="Dumpling steaming timer">'+button(900,'Check dumplings at 15 minutes (allow up to 18)')+'<small>Start only after the initial simmer has finished and you have added the dumplings. Keep the lid on. Check a dumpling at 15 minutes; allow up to 18 minutes or longer if needed to cook through.</small></div>';
      return '';
    }
    if((recipe.household?.source?.id||recipe.id)!=='breakfast-strawberry-lemon-baked-oats')return '';
    if(stepIndex===1)return '<div class="beginner-reminder-buttons" role="group" aria-label="Baked oats cooking timers">'+button(1500,'Check bake at 25 min')+button(1800,'Check bake at 30 min')+'<small>Start when the dish goes into the oven. Choose one timer. Check that the centre is set; cook a little longer if needed.</small></div>';
    if(stepIndex===2)return '<div class="beginner-reminder-buttons" role="group" aria-label="Baked oats resting timer">'+button(180,'Start 3-minute rest')+'<small>Start only after the baked oats are fully cooked and out of the oven.</small></div>';
    return '';
  }
  function renderHouseholdMealChoices(recipe,portions,disabled){
    const {meat,vegetarian,root}=servingCounts(recipe,portions);
    const counts=(value,other)=>Array.from({length:householdMeals.portionLimit+1},(_,n)=>
      `<option value="${n}"${n===value?' selected':''}${n===0&&other===0?' disabled':''}>${n}</option>`).join('');
    return `<fieldset class="household-meal-choices" ${disabled?'disabled':''}>
      <legend>Who’s eating?</legend>
      <label>Meat portions <select class="select-field" ${meat?'id="recipe-view-portions"':''} data-household-choice="meat">${counts(meat,vegetarian)}</select></label>
      <label>Vegetarian portions <select class="select-field" ${!meat?'id="recipe-view-portions"':''} data-household-choice="vegetarian">${counts(vegetarian,meat)}</select></label>
      ${root?`<label class="household-root-choice">Parsnip swap <select class="select-field" data-household-choice="root">${Object.entries(householdMeals.roots).map(([id,{label}])=>
        `<option value="${id}"${root===id?' selected':''}>${esc(label)}</option>`).join('')}</select></label>`:''}
      <p>${portions} ${portions===1?'portion':'portions'} total</p>
      <p>${esc(recipe.household?.note||(meat&&vegetarian?'Keep the shared vegetarian base separate from the cooked meat.':'Choose how many people will have each version of this same meal.'))}</p>
    </fieldset>`;
  }
  function kitchenSuggestion(recipe){
    const appliances=state.appliances;
    if(!recipe||!Array.isArray(appliances))return null;
    if(recipe.household?.source){
      const adapted=kitchenSuggestion(recipe.household.source);
      const candidate=adapted&&withCounts(adapted,recipe.household);
      return candidate&&applianceProfile.supports(candidate,appliances)?candidate:null;
    }
    if(recipe.sundayRoast){
      const suggested=sundayRoasts.forKitchen(recipe,appliances);
      return applianceProfile.supports(suggested,appliances)?suggested:null;
    }
    if(!recipe.breakfast)return applianceProfile.match(recipe,appliances);
    if(['hob','oven','air'].every(key=>appliances.includes(key))){
      const split=window.CookBreakfast.changed(recipe,'method','oven-air');
      if(split&&applianceProfile.supports(split,appliances))return split;
    }
    const air=appliances.includes('air')&&window.CookBreakfast.changed(recipe,'method','air');
    if(air&&applianceProfile.supports(air,appliances))return air;
    return applianceProfile.match(recipe,appliances);
  }
  function applianceNames(keys){
    return new Intl.ListFormat('en-GB').format(keys.map(key=>applianceProfile.options.find(([id])=>id===key)?.[1]||key));
  }
  function activeKitchenNeeds(recipe){
    const methods=applianceProfile.needsFor(recipe);
    return methods.find(a=>a.every(k=>state.appliances?.includes(k)))||methods[0]||[];
  }
  function renderRecipeKitchen(recipe,disabled){
    if(!applianceProfile.needsFor(recipe).some(a=>a.length))return '';
    const required=activeKitchenNeeds(recipe);
    const saved=Array.isArray(state.appliances);
    const missing=saved?required.filter(id=>!state.appliances.includes(id)):[];
    const suggested=disabled?null:kitchenSuggestion(recipe);
    const sameSetup=suggested&&(suggested.id===recipe.id||
      (recipe.breakfast&&suggested.breakfast?.method===recipe.breakfast.method));
    const changes=suggested?.sundayRoast;
    const suggestion=suggested?.breakfast?.method==='oven-air'?'oven for sausages, air fryer for bacon and hob for the rest':changes?[
      changes.airPotatoes?'air fryer for roast potatoes':'',
      changes.microwaveGreens?'microwave for the peas or broccoli':''
    ].filter(Boolean).join(' and '):applianceNames(applianceProfile.needsFor(suggested||recipe)[0]||[]);
    return `<section class="recipe-kitchen">
      <details class="recipe-kitchen-profile"${saved?'':' open'}>
        <summary id="recipe-kitchen-heading">What’s in your kitchen?</summary>
        ${renderApplianceSetup(false,true)}
      </details>
      <h3>Your cooking setup</h3>${applianceCards(recipe,required)}
      ${recipe.sundayRoast&& !disabled ? '<p>'+(recipe.sundayRoast.airPotatoes?'The meat roasts in the oven. Part-boil the potatoes on the hob, then crisp them in the air fryer.':'To use the hob, oven and air fryer together, tick Crispy roast potatoes below and choose Air fryer under Roast potatoes.')+'</p>':''}
      ${missing.length?`<p class="recipe-kitchen-missing">Your saved kitchen is missing ${esc(applianceNames(missing))} for this setup.</p>`:''}
      ${suggested&&!sameSetup?`<div class="recipe-kitchen-suggestion"><p>${esc(changes&&suggestion?'Use the '+suggestion+'.':'Suggested setup: '+(suggestion||'use your saved appliances')+'.')}</p>
        ${btn('Use suggested setup','apply-kitchen-method',`data-id="${esc(suggested.id)}"`,'btn btn-sm')}</div>`:''}
    </section>`;
  }
  function applyRecipeChoice(next,portions,focusSelector){
    const day=recipePreviewKey?.split('|')[1];
    const planned=day&&day!=='recipe'&&state.plan[day]?.id===visibleRecipeId;
    if(planned&&state.cooked?.[day]){
      toast('This meal is already recorded as cooked. Add it again to change your choices.');
      return false;
    }
    const chosenDay=document.getElementById('meal-day-top')?.value;
    recipePreviewPortions=portions;
    if(planned){
      if(!saveMealChange(day,{...state.plan[day],id:next.id,servings:portions,sauceEnabled:!!(state.plan[day].sauceEnabled&&sauceFor(next))},false))return false;
    }
    if(recipePage){
      recipePage.id=next.id;
      const entry=window.history.state?.cookTogetherRecipe;
      if(entry)window.history.replaceState({...window.history.state,cookTogetherRecipe:{...entry,id:next.id,...(entry.pickerSlot?{pickerPortions:portions}:{})}},'',recipeHref(next.id));
    }
    const scroll=window.scrollY;
    recipePreviewKey=next.id+'|'+(planned?day:'recipe');
    showRecipe(next.id,planned?day:null);
    keepMealDay(chosenDay);
    window.scrollTo?.({top:scroll,behavior:'instant'});
    document.querySelector(focusSelector)?.focus({preventScroll:true});
    return true;
  }
  function keepMealDay(day){
    if(day&&(recipePage?.pickerSlot||document.querySelector('.meal-sides')||visibleRecipeId?.startsWith('drink-')))document.querySelectorAll('[data-plan-sync="day"]').forEach(el=>el.value=day);
  }
  function overviewIllustrations(r,s){
    const keys=CookIllustrations.select(s,{prepHints:recipeIllustrationHints(r)});
    const pulsePatties=/^family-(?:mushroom-lentil|black-bean-sweetcorn|chickpea-carrot)-burgers$/.test(r.id);
    return pulsePatties?keys.filter(k=>k!=='mash'&&k!=='probe'):keys;
  }
  function showRecipe(id,day){renderGlobalBeginnerTimers();const r=recipeById(id);if(!r)return;const tested=kitchenTestFor(r);visibleRecipeId=id;const activeDay=day&&state.plan[day]?.id===id?day:null;const previewKey=id+'|'+(activeDay||'recipe');if(previewKey!==recipePreviewKey){recipePreviewKey=previewKey;recipePreviewPortions=activeDay?state.plan[activeDay].servings:r.servings;}if(r.fixedBatch)recipePreviewPortions=r.servings;const recipePortions=recipePreviewPortions;const preferredSlots=orderedSlots().filter(d=>slotType(d)===(['Breakfast','Lunch'].includes(mealSection(r))?mealSection(r):'Dinner'));const defaultDay=activeDay||pendingDay||recipePage?.pickerSlot||preferredSlots.find(d=>!state.plan[d])||preferredSlots[0];const origin=recipePage?.page||'recipes';const priorPlan=document.querySelector('.recipe-quick-plan');const priorOptions=document.querySelector('.simple-recipe-options');const planOpen=Boolean(priorPlan?.open||pendingDay||recipePage?.pickerSlot),optionsOpen=Boolean(priorOptions?.open);
    const sauce = activeDay && state.plan[activeDay].sauceEnabled ? sauceFor(r) : null;
    const cost = recipeCost(r, recipePortions, sauce);
    const photo = recipeDetailPhoto(r);
    const backLabel=recipePage?.pickerSlot?'meal choices':({home:'home',planner:'meal planner',pantry:'pantry',tonight:'pantry matches'}[origin]||'recipes');
    document.getElementById('app').innerHTML=`<article class="recipe-detail" aria-labelledby="recipe-title">
    <div class="recipe-page-links"><a class="recipe-back" href="${origin==='recipes'?'recipes/':'#'+origin}" data-action="close-modal">← Back to ${backLabel}</a><button type="button" class="btn btn-sm" data-action="copy-recipe-link" data-id="${esc(r.id)}">Copy recipe link</button></div>
    <div class="recipe-overview ${photo?'has-photo':''}">
      <header class="recipe-detail-header">
        <h1 class="garden-title garden-${recipeStencil(r)}" id="recipe-title" tabindex="-1">${esc(r.title)}</h1>
        <span class="recipe-detail-time">${ic('clock')} ${recipeDuration(r)}</span>
        <p>${esc(r.description)}</p>
      </header>
      ${photo?`<div class="recipe-overview-photo">${photo}${r.produceChoices?.length?'<p class="recipe-portions-note">Photo shows the original recipe.</p>':''}</div>`:''}
      <div class="recipe-overview-setup">

        ${r.withdrawn?`<p class="notice">This recipe has been withdrawn from the catalogue. ${esc(r.reviewStatus)}</p>`: ''}
        ${canOfferSharedMeal(r)?renderHouseholdMealChoices(r,recipePortions,!!(activeDay&&state.cooked?.[activeDay])):`<label class="recipe-serving-control">${r.fixedBatch?'Batch yield':'People eating'} <select id="recipe-view-portions" aria-label="${r.fixedBatch?'Fixed batch yield':'Number of people eating'}" ${r.fixedBatch?'disabled':''}>${(r.fixedBatch?[r.servings]:Array.from({length:12},(_,i)=>i+1)).map(n=>`<option value="${n}" ${n===recipePortions?'selected':''}>${n}</option>`).join('')}</select></label>`}
        <details class="simple-extra simple-recipe-options" ${optionsOpen||pendingDay||recipePage?.configurePicker?'open':''}><summary>Cooking methods &amp; options</summary>${yorkshireChoice(r,recipePortions,!!(activeDay&&state.cooked?.[activeDay]))}
        ${renderRecipeKitchen(r,!!(activeDay&&state.cooked?.[activeDay]))}
        ${window.CookBreakfast?.controls(r,recipePortions)||''}${window.CookMethods?.controls(r)||''}${chickenCuts?.controls(r,activeDay&&state.cooked?.[activeDay])||''}${sundayRoasts?.controls(r,activeDay&&state.cooked?.[activeDay])||''}</details>
         ${produceChoices(r,recipePortions,!!(activeDay&&state.cooked?.[activeDay]))}
        <div class="recipe-cook-cta" style="flex-direction:column;align-items:stretch"><button type="button" class="btn btn-primary" data-action="guide-start" data-id="${esc(r.id)}" ${activeDay?`data-day="${activeDay}"`:``}>${state.cookAlong?.[(activeDay||'recipe')+'|'+r.id]?.step?'Resume Cook Along':r.sundayRoast?'Continue to Get Ready':'Start Cook Along'} ${ic('arrow')}</button><button type="button" class="btn" data-action="simple-instructions" aria-controls="simple-instructions" style="width:100%;white-space:normal;line-height:1.35;min-height:44px;padding:10px 12px">Don’t want to use Cook Along? Show simple cooking instructions</button>${(r.sundayRoast||householdMeals?.supports(r))&&pendingDay?`<button type="button" class="btn" data-action="add-meal" data-id="${esc(r.id)}" data-day="${esc(pendingDay)}">Add to ${esc(planDayLabel(pendingDay))}</button>`:''}</div>
    <details class="recipe-quick-plan simple-extra" aria-label="Add this recipe to your meal planner" ${planOpen?'open':''}><summary class="recipe-quick-plan-title">Add to meal plan</summary><div class="modal-control"><div><label class="field-label" for="meal-day-top">Choose day &amp; meal</label><select class="select-field" id="meal-day-top" data-plan-sync="day">${orderedSlots().map(d=>`<option value="${d}" ${d===defaultDay?'selected':''}>${planDayLabel(d)}</option>`).join('')}</select></div><div><label class="field-label" for="meal-portions-top">Portions</label><select class="select-field" id="meal-portions-top" data-plan-sync="portions" ${r.fixedBatch?'disabled':''}>${(r.fixedBatch?[r.servings]:Array.from({length:12},(_,i)=>i+1)).map(n=>`<option value="${n}" ${n===recipePortions?'selected':''}>${n}</option>`).join('')}</select></div></div>${sideChoices(r,recipePortions,activeDay)}${drinkChoices(r,recipePortions,activeDay)}<button class="btn" type="button" data-action="add-meal" data-id="${r.id}" ${r.withdrawn?'disabled':''}>${ic('plus')} Add to my week</button></details>
      </div>
    </div>
    <div class="summary-strip"><span class="badge-soft">${cost > 0 ? 'Estimated ingredient cost ' + pounds(cost) + ' total' : 'Estimated cost unavailable'}</span>${cost > 0 ? `<span class="badge-soft">${pounds(cost / recipePortions)} per ${r.fixedBatch ? 'portion' : 'person'}</span>` : ''}</div>${cost > 0 ? estimatedCostNote() : ''}
    <p class="recipe-portions-note">${r.fixedBatch?(r.batchNote||'This is a fixed baking batch. Ingredient quantities are not automatically scaled down, because small fractions can make the bake unreliable.') :'Amounts below update for the number of people eating.'} ${activeDay?(state.cooked?.[activeDay]?'This meal is already recorded as cooked.':'Changing portions also updates your meal plan and shopping list.'):'Add to your weekly plan to include these amounts in shopping.'}</p>
    ${bakingBatchNotice(r,recipePortions)}
    ${ovenDishNotice(r,recipePortions)}
    ${tested?`<p class="recipe-test-note">${esc(tested.reviewStatus)}</p>`:""}
    ${renderRecipeSauceCard(r,recipePortions)}${renderRecipeNutrition(r,recipePortions,activeDay)}${safetyPanel(r)}<div class="modal-cols recipe-detail-cols"><div><h2>Ingredients</h2><p class="ingredient-note">Amounts update for people eating tonight. Use the total shown; per-person guides may be rounded. Preparation notes show how to get ingredients ready. Basic salt, pepper and water are not always automatically shopped; check labels and use-by dates.</p><ul class="ingredients-list prepared-list">${r.ingredients.map(i=>preparedIngredient(r,i,recipePortions)).join('')}</ul></div><div><h2 id="simple-instructions" tabindex="-1" style="scroll-margin-top:16px">Simple cooking instructions</h2><p class="ingredient-note">Amounts are shown under each mapped step. Where ingredients are shared across steps, use the amount stated in the instruction. For guided quantities, timers and equipment, start Cook Along.</p><ol class="steps-list">${r.steps.map((s,stepIndex)=>`<li>${esc(scaledInstruction(s,r,recipePortions))}${CookIllustrations.render(overviewIllustrations(r,s))}${renderOverviewIngredientChips(r,stepIndex,recipePortions)}${renderThermometerAlternative(thermometerAlternative(r,s))}${renderRecipeOverviewTimers(r,stepIndex)}</li>`).join('')}</ol>${recipePantryAction(r,activeDay,recipePortions)}</div></div><div class="recipe-quality-box"><div class="quality-eyebrow">FLAVOUR FIRST</div><h3>Why this tastes better</h3><p>${esc(r.flavour||'')}</p>${r.family?`<h3>Make it work for your family</h3><p>${esc(r.family)}</p>`:''}<p class="quality-warning">${isKitchenTested(r)?'':esc(r.reviewStatus || 'Kitchen test pending')+' · '}Cooking times are guides; check doneness and quantities for your equipment.</p>${r.reference?`<p class="quality-reference"><strong>Published method reference:</strong> <a href="${r.reference}" target="_blank" rel="noopener noreferrer">View source ↗</a>. Link for checking technique, not a copy or endorsement.</p>${(r.references||[]).slice(1).map(url=>`<p class="quality-reference"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">Additional method comparison ↗</a></p>`).join('')}`:''}</div><div class="recipe-feedback"><h3>Cooked it? Would you make it again?</h3><p>Your rating and notes stay on this device.</p><div class="feedback-actions"><button type="button" class="feedback-btn ${state.feedback?.[r.id]?.verdict==='yes'?'feedback-active':''}" data-action="feedback-yes" data-id="${r.id}" aria-pressed="${state.feedback?.[r.id]?.verdict==='yes'}">👍 Yes, again</button><button type="button" class="feedback-btn ${state.feedback?.[r.id]?.verdict==='no'?'feedback-active':''}" data-action="feedback-no" data-id="${r.id}" aria-pressed="${state.feedback?.[r.id]?.verdict==='no'}">👎 Needs work</button></div><label class="field-label" for="feedback-notes">What would you change?</label><textarea id="feedback-notes" rows="2" maxlength="500" placeholder="More sauce, less spice, family loved it…">${esc(state.feedback?.[r.id]?.notes||'')}</textarea><button type="button" class="btn btn-sm" data-action="feedback-save" data-id="${r.id}">Save private notes</button>${shareFeedback(r)}</div><div class="modal-footer"><div class="modal-control"><div><label for="meal-day" class="field-label">Choose day &amp; meal</label><select class="select-field" id="meal-day">${orderedSlots().map(d=>`<option value="${d}" ${d===defaultDay?'selected':''}>${planDayLabel(d)}</option>`).join('')}</select></div><div><label for="meal-portions" class="field-label">Portions</label><select class="select-field" id="meal-portions" ${r.fixedBatch?'disabled':''}>${(r.fixedBatch?[r.servings]:Array.from({length:12},(_,i)=>i+1)).map(n=>`<option value="${n}" ${n===recipePortions?'selected':''}>${n}</option>`).join('')}</select></div></div><button class="btn" data-action="add-meal" data-id="${r.id}" ${r.withdrawn?'disabled':''}>${ic('plus')} Add to my week</button></div></article>`;
    document.title=r.title+' | It’s Cooking Simple';
    const breadcrumb=document.getElementById('breadcrumb');if(breadcrumb)breadcrumb.textContent='Recipe';
  }
  document.addEventListener('change',event=>{const source=event.target;if(!['meal-day','meal-day-top','meal-portions','meal-portions-top'].includes(source?.id))return;const other=document.getElementById(({ 'meal-day':'meal-day-top','meal-day-top':'meal-day','meal-portions':'meal-portions-top','meal-portions-top':'meal-portions'})[source.id]);if(other)other.value=source.value;
    if(source.id.startsWith('meal-portions')&&(document.querySelector('.meal-sides')||visibleRecipeId?.startsWith('drink-'))){
      const view=document.getElementById('recipe-view-portions');
      view.value=source.value;view.dispatchEvent(new Event('change',{bubbles:true}));
      document.getElementById(source.id)?.focus({preventScroll:true});
    }
  });
  // Accessible, mobile-first meal picker for a particular day. It reuses the existing recipe catalogue.
  function filteredPickerRecipes(){
    const q=pickerQuery.trim().toLocaleLowerCase('en-GB');
    const {matches,related}=window.CookRecipeSearch.searchRecipes(recipesInSelectedTabs(selectedPickerTabs,true),q);
    return (related?[]:matches).sort((a,b)=>recipeBrowseRank(a)-recipeBrowseRank(b));
  }
  function pickerNeedsOptions(r){
    return Boolean(PRODUCE_ALTERNATIVES[r.produceBase||r.id]||r.drink||drinkMatches.has(r.id)||mealSides.has(r.id)||yorkshireBase(r)||r.breakfast||r.sundayRoast||chickenCuts?.supports(r)||householdMeals?.supports(r));
  }
  function pickerCard(r,nutritionLabel=''){
    const planned=recipeById(state.plan[pickerDay]?.id);
    const current=planned?.id===r.id;
    const configure=pickerNeedsOptions(r)&&(!current||(!r.fixedBatch&&pickerServings!==state.plan[pickerDay].servings));
    const favourite=state.favorites.includes(r.id);
    const portions = r.fixedBatch ? r.servings : pickerServings;
    const heart = `<button type="button" class="icon-btn heart ${favourite?'is-favourite':''}" data-action="picker-favourite" data-id="${esc(r.id)}" aria-pressed="${favourite}" aria-label="${favourite?'Remove':'Save'} ${esc(r.title)} ${favourite?'from':'to'} favourites">${ic('heart')}</button>`;
    const currentTag = current ? '<span class="pill picker-current-tag">On your plan</span>' : '';
    return `<article class="recipe-card picker-card ${current?'picker-card-current':''}" data-action="picker-preview" data-id="${esc(r.id)}">
      ${recipeCardPicture(r,heart)}
      <div class="recipe-content">
        ${localRecipePhoto(r.id)?'':stockPhotoCredit(r.id)}
        <h3><button type="button" class="picker-recipe-link" data-action="picker-preview" data-id="${esc(r.id)}" aria-label="View full recipe for ${esc(r.title)}">${esc(r.title)}</button></h3>
        ${recipeCardMeta(r,portions,'picker-card-meta')}
        ${recipeCardTags(r,currentTag)}
        ${nutritionLabel?`<p class="recipe-nutrition-metric">${esc(nutritionLabel)}</p>`:''}
        <div class="picker-card-actions">
          <button type="button" class="picker-details-btn" data-action="picker-details" data-id="${esc(r.id)}" aria-haspopup="dialog">Ingredients ${ic('arrow')}</button>
          <button type="button" class="picker-choose-btn" data-action="picker-add" data-id="${esc(r.id)}" aria-label="${configure?'Choose options for':current?'Keep':'Choose'} ${esc(r.title)} for ${esc(pickerDay)}">${ic(current?'check':'plus')} ${configure?'Choose options':current?'Keep meal':'Choose meal'}</button>
        </div>
      </div>
    </article>`;
  }
  function showPickerIngredients(r){
    const picker=document.querySelector('.meal-picker');
    if(!r||!picker||picker.querySelector('.picker-ingredients-dialog'))return;
    const portions=r.fixedBatch?r.servings:pickerServings;
    const panel=document.createElement('dialog');
    panel.className='picker-ingredients-dialog';
    panel.setAttribute('aria-labelledby','picker-ingredients-title');
    panel.innerHTML=`<header><strong>Ingredients for ${portions} ${portions===1?'portion':'portions'}</strong>
      <button type="button" class="btn btn-sm" autofocus>Close</button></header>
      <div class="picker-ingredients-body" tabindex="0">
        <h3 id="picker-ingredients-title">${esc(r.title)} · Ingredients</h3>
        <ul>${r.ingredients.map(i=>'<li><span>'+esc(meatShopName(i[0],i[1]))+'</span><strong>'+recipeItemAmount(r,i,portions)+'</strong></li>').join('')}</ul>
        <p>${r.allergens.length?'Example allergens: '+r.allergens.map(esc).join(', ')+'. ':''}Always check actual packaging and substitutions.</p>
        <details><summary>Recipe notes</summary><p>${esc(r.description)}</p><p><strong>Why it tastes good:</strong> ${esc(r.flavour||'')}</p><p><strong>Family-friendly:</strong> ${esc(r.family||'')}</p></details>
      </div>`;
    panel.querySelector('button').onclick=()=>panel.close();
    panel.addEventListener('close',()=>panel.remove(),{once:true});
    picker.append(panel);
    panel.showModal();
  }
  function pickerResults(list){
    if(!list.length)return `<div class="picker-empty"><span aria-hidden="true">🥗</span><h3>No matching meals yet</h3><p>Try another search or remove a filter.</p><button class="picker-reset" type="button" data-action="picker-reset">Clear search and filters</button></div>`;
    if(pickerNutritionSort)return window.CookNutrition.sortRecipes(list,pickerNutritionSort).sort((a,b)=>recipeBrowseRank(a.recipe)-recipeBrowseRank(b.recipe)).map(({recipe,nutritionLabel})=>pickerCard(recipe,nutritionLabel)).join('');
    return list.map(recipe=>pickerCard(recipe)).join('');
  }
  function updatePickerResults(scrollTop=false){
    const resultEl=document.getElementById('picker-results');
    if(!resultEl)return;
    const list=filteredPickerRecipes();
    resultEl.innerHTML=pickerResults(list);
    const counter=document.getElementById('picker-count');
    if(counter)counter.textContent=`${list.length} ${list.length===1?'meal':'meals'} to choose from`;
    updateCategoryControls('picker-active-categories',selectedPickerTabs,'picker-filter');
    const reset=document.getElementById('picker-clear-search');
    if(reset)reset.hidden=!pickerQuery;
    if(scrollTop)document.getElementById('picker-scroll')?.scrollTo({top:0});
  }
  function openMealPicker(day,opener){
    if(pickerDay||!orderedSlots().includes(day))return;
    window.history.pushState({...window.history.state,cookTogetherMealPicker:day},'');
    showMealPicker(day,opener);
  }
  function showMealPicker(day,opener,snapshot=null){
    pickerDay=day;pickerQuery=snapshot?.query||'';selectedPickerTabs.clear();for(const tab of snapshot?.tabs||[slotType(day)])selectedPickerTabs.add(tab);pickerNutritionSort=snapshot?.sort||'';
    pickerServings=snapshot?.servings||state.plan[day]?.servings||(homeDinersChosen?chosenDiners().length:state.servings)||state.servings;
    pickerPreviousFocus=opener;
    const root=document.getElementById('modal-root');
    root.innerHTML=`<div class="picker-backdrop" id="picker-backdrop"><section class="meal-picker" role="dialog" aria-modal="true" aria-labelledby="picker-title" aria-describedby="picker-description">
      <div class="picker-scroll" id="picker-scroll" tabindex="-1">
        <div class="picker-top">
          <div class="picker-handle" aria-hidden="true"></div>
          <div class="picker-heading-row"><h2 class="garden-title garden-planner" id="picker-title"><span>What’s for ${esc(planDayLabel(day))}?</span></h2><button class="picker-close" type="button" data-action="close-picker" aria-label="Close meal picker">×</button></div>
          <p id="picker-description" class="picker-subtitle">Tap a meal to view the full recipe, or choose it to add its ingredients to your shopping list.</p>
          ${state.appliances===null?renderApplianceSetup():`<div class="picker-toolbar"><label class="picker-search">${ic('search')}<input type="search" id="picker-search" placeholder="Search meals…" autocomplete="off" aria-label="Search recipes, ingredients or dietary tags"><button id="picker-clear-search" type="button" data-action="picker-clear-search" aria-label="Clear search" hidden>×</button></label><label class="picker-portions"><span>Portions</span><select id="picker-portions" aria-label="Number of portions">${Array.from({length:12},(_,i)=>i+1).map(n=>`<option value="${n}" ${n===pickerServings?'selected':''}>${n}</option>`).join('')}</select></label></div>
          <div id="picker-appliance-filter">${renderApplianceFilter()}</div>
          <div id="picker-categories">${renderRecipeCategories(true)}</div>
          ${renderNutritionSort('picker-nutrition-sort',pickerNutritionSort)}
          ${estimatedCostNote()}
          <div class="picker-results-heading"><strong id="picker-count" aria-live="polite"></strong></div>`}
        </div>
        ${state.appliances===null?'':'<div class="picker-results" id="picker-results"></div>'}
      </div>
      <div class="picker-foot"><span>${ic('check')} Your plan is saved on this device</span><button type="button" class="picker-foot-close" data-action="close-picker">Back to my week</button></div>
    </section></div>`;
    document.body.classList.add('picker-open');
    const searchField=document.getElementById('picker-search');if(searchField)searchField.value=pickerQuery;
    updatePickerResults();
    if(snapshot){
      const categories=document.querySelector('#picker-categories details');if(categories)categories.open=!!snapshot.categoriesOpen;
      const scroll=document.getElementById('picker-scroll'),top=Math.max(0,Number(snapshot.scrollTop)||0);
      const target=[...document.querySelectorAll('.picker-recipe-link')].find(el=>el.dataset.id===snapshot.id);
      (target||scroll)?.focus({preventScroll:true});
      if(scroll){
        scroll.scrollTop=top;
        window.requestAnimationFrame?.(()=>{
          if(scroll.isConnected&&pickerDay===day&&Math.abs(scroll.scrollTop-top)>1)scroll.scrollTop=top;
        });
      }
      return;
    }
    document.getElementById('picker-title')?.setAttribute('tabindex','-1');
    document.getElementById('picker-title')?.focus({preventScroll:true});
  }
  function previewPickerRecipe(id,configure=false){
    if(!pickerDay||pickerClosing||!recipeById(id))return;
    const slot=pickerDay,servings=pickerServings;
    const snapshot={id,query:pickerQuery,tabs:[...selectedPickerTabs],sort:pickerNutritionSort,servings,scrollTop:document.getElementById('picker-scroll')?.scrollTop||0,categoriesOpen:!!document.querySelector('#picker-categories details')?.open};
    window.history.replaceState({...window.history.state,cookTogetherPickerSnapshot:snapshot},'');
    closeMealPicker(false);
    recipePreviewKey=id+'|recipe';recipePreviewPortions=servings;
    openRecipeDetails(id,null,null,slot,configure);
  }
  function closeMealPicker(restoreFocus=true){
    if(!pickerDay)return;
    pickerDay=null;pendingDay=null;document.getElementById('modal-root').innerHTML='';document.body.classList.remove('picker-open');
    if(restoreFocus&&pickerPreviousFocus?.isConnected)pickerPreviousFocus.focus({preventScroll:true});
    pickerPreviousFocus=null;
  }
  function dismissMealPicker(afterClose=null){
    if(!pickerDay||pickerClosing)return;
    pickerClosing={afterClose};
    window.history.back();
  }
  function closeModal(){
    guidePrepReviewKey=null;guidePrepScrollTop=0;guideId=null;guideDay=null;
    guideOpener=null;guideAfterClose=null;
    recipePage=null;visibleRecipeId=null;clearCookReview();
    document.body.classList.remove('guide-open');
    document.getElementById('modal-root').innerHTML='';
    renderGlobalBeginnerTimers();
  }
  function openRecipeDetails(id,opener,day=null,pickerSlot=null,configurePicker=false){
    if(!recipeById(id))return;
    if(!recipePage) sectionScroll.set(page,window.scrollY||0);
    renderedSection=null;
    const entry={id,day,page,pickerSlot,configurePicker,...(pickerSlot?{pickerPortions:recipePreviewPortions}:{}),scrollTop:window.scrollY,categoriesOpen:!!document.querySelector('.filters-row .recipe-category-browser')?.open};
    window.history.pushState({...window.history.state,cookTogetherRecipe:entry},'',recipeHref(id));
    recipePage={...entry,opener};
    document.getElementById('modal-root').innerHTML='';
    showRecipe(id,day);
    window.scrollTo({top:0,behavior:'instant'});
    document.getElementById('recipe-title')?.focus({preventScroll:true});
  }
  function dismissRecipeDetails(afterClose=null){
    if(recipePage&&window.history.state?.cookTogetherRecipe){
      if(recipePage.direct){
        navigate(recipePage.page);
        afterClose?.();
      }else if(!recipePage.closing){
        recipePage.closing=true;
        recipePage.afterClose=afterClose;
        if(recipePage.pickerSlot&&afterClose)window.history.go(-2);else window.history.back();
      }
      return;
    }
    closeModal();
    if(page==='planner')render();
    afterClose?.();
  }
  function syncRecipeHistory(){
    const {cookTogetherRecipe:entry,cookTogetherGuide:guide,cookTogetherPrep:prep}=window.history.state||{};
    const currentPage=entry?.page || location.hash.slice(1) || 'home';
    guideClosing=false;
    if(entry&&recipeById(entry.id)){
      if(!recipePage||recipePage.id!==entry.id){
        page=currentPage;
        recipePage={...entry};
        if(entry.pickerSlot){recipePreviewKey=entry.id+'|recipe';recipePreviewPortions=entry.pickerPortions||recipeById(entry.id).servings;}
        renderNav();
        showRecipe(entry.id,entry.day);
      }
      if(!guide&&guideId)exitGuide();
    }else if(recipePage){
      const previous=recipePage;
      closeModal();
      page=currentPage;
      render();
      if(currentPage===previous.page){
        if(previous.afterClose){previous.afterClose();return;}
        const categoryBrowser=document.querySelector('.filters-row .recipe-category-browser');if(categoryBrowser)categoryBrowser.open=!!previous.categoriesOpen;
        const card=Array.from(document.querySelectorAll('.recipe-open,.plan-meal-trigger,.home-today-recipe')).find(el=>el.dataset.id===previous.id);
        const searchField=document.getElementById('recipe-search');
        const target=previous.opener?.isConnected?previous.opener:
          (previous.opener?.id==='recipe-search'?searchField:card)||searchField||document.getElementById('app');
        target?.focus({preventScroll:true});
        const top=Math.max(0,Number(previous.scrollTop)||0);
        window.scrollTo({top,behavior:'instant'});
        // Browser history restoration can run after popstate on mobile.
        if(typeof window.requestAnimationFrame==='function')window.requestAnimationFrame(()=>{
          if(page===currentPage&&!recipePage&&!pickerDay&&!guideId&&target?.isConnected&&Math.abs(window.scrollY-top)>1)
            window.scrollTo({top,behavior:'instant'});
        });
      }
    }
    if(guide&&guide.page===currentPage&&recipeById(guide.id)){
      if(page!==currentPage){page=currentPage;render();}
      if(!guideId)openCookAlong(guide.id,guide.day,guide.portions);
      if(prep)reviewGuidePrep(true);else resumeGuideFromPrep();
    }else if(guideId){
      const opener=guideOpener,afterClose=guideAfterClose;
      closeModal();
      if(page==='home')render();
      if(afterClose)afterClose();else opener?.focus({preventScroll:true});
    }
  }
  function syncModalHistory(){
    if(finishedCookHomePending){showHomeAfterCooking();return;}
    const review=window.history.state?.cookTogetherCookReview;
    if(!review&&cookReviewRecipeId)closeCookReview();
    const onPlanner=location.hash==='#planner';
    const day=onPlanner&&!window.history.state?.cookTogetherRecipe?window.history.state?.cookTogetherMealPicker:null;
    if(pickerDay&&pickerDay!==day){
      const afterClose=pickerClosing?.afterClose;
      pickerClosing=null;
      closeMealPicker(onPlanner&&!afterClose);
      if(onPlanner)afterClose?.();
    }
    syncRecipeHistory();
    if(!pickerDay&&orderedSlots().includes(day)){
      if(page!=='planner'||plannerDay!==dayForSlot(day)){page='planner';plannerDay=dayForSlot(day);render();}
      const opener=document.querySelector(`[data-action="fill-day"][data-day="${day}"],[data-action="change-day"][data-day="${day}"]`);
      showMealPicker(day,opener,window.history.state?.cookTogetherPickerSnapshot||null);
    }
    if(review&&!cookReviewRecipeId)openCookReview(review.day,review.source,review.id,review.portions,review.session);
  }
  function toggleFav(id,inPicker=false){
    if(!recipeById(id))return;
    const previous=state.favorites.slice(),wasSaved=previous.includes(id);
    state.favorites=wasSaved?previous.filter(saved=>saved!==id):[...previous,id];
    if(!save()){state.favorites=previous;return;}
    if(inPicker)updatePickerResults();else render();
    toast(wasSaved?'Removed from favourites':'Saved to favourites');
  }
  function shoppingText(){const list=['It’s Cooking Simple — Still to buy',''];const items=toBuyIngredients();for(const aisle of [...new Set(items.map(x=>x.aisle))].sort()){list.push(aisle+':');items.filter(x=>x.aisle===aisle).forEach(i=>list.push('[ ] '+meatShopName(i.id,i.name)+' — '+ingredientAmount(i.qty,i.unit)));list.push('')}const extras=state.manual.filter(m=>!m.checked);if(extras.length){list.push('Extras:');extras.forEach(m=>list.push('[ ] '+m.name+(m.qty?' — '+m.qty:'')));}if(!items.length&&!extras.length)list.push('Nothing left to buy.');list.push('','Review product amounts, dietary suitability and prices on the retailer website.');return list.join('\n')}
  function planText(){return ['It’s Cooking Simple — Our two-week meal plan','',...orderedSlots().map(d=>{const p=state.plan[d];const r=p&&recipeById(p.id);return planDayLabel(d)+': '+(r?r.title+' ('+p.servings+' portions)':'Not planned')}),'','Estimated ingredient cost '+planPrice(),ESTIMATED_COST_NOTE,'Two-week budget: '+pounds(state.budget*2)].join('\n')}
  async function copy(text){try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);toast('Copied to clipboard');return;}const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok)throw Error('Copy unsupported');toast('Copied to clipboard')}catch{toast('Copy unavailable. Try using HTTPS or print instead.')}}
  function backup(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='its-cooking-simple-backup-'+localDateKey(new Date())+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Backup download requested')}
  function validateImport(data){if(!data||data.version!==1||!data.plan||typeof data.plan!=='object'||Array.isArray(data.plan)||!Array.isArray(data.favorites)||!Array.isArray(data.pantry)||!Array.isArray(data.manual)||!Array.isArray(data.members))throw Error('Invalid backup');const out={...defaultState(),...data};out.appliances=cleanAppliances(out.appliances);out.useApplianceFilter=out.useApplianceFilter!==false;out.budget=Math.min(2000,Math.max(1,Number(out.budget)||85));out.servings=Math.min(12,Math.max(1,Number(out.servings)||4));out.name=String(out.name||'Our kitchen').slice(0,48);out.members=out.members.slice(0,12).map(x=>String(x).slice(0,40));out.favorites=out.favorites.filter(x=>recipeById(x));out.pantry=[...new Set(out.pantry.filter(x=>typeof x==='string').map(id=>stockId(id)))];out.inventory=cleanInventory(out.inventory);out.manual=out.manual.slice(0,200).map(m=>{const row={id:String(m.id||''),name:String(m.name||'').slice(0,65),qty:String(m.qty||'').slice(0,30),checked:!!m.checked};if(typeof m.sauceKey==='string'&&m.sauceKey.length<=250){const separator=m.sauceKey.indexOf('|');if(separator>0){const recipe=recipeById(m.sauceKey.slice(0,separator)),ingredient=m.sauceKey.slice(separator+1);if(sauceFor(recipe)?.ingredients.some(i=>i[0]===ingredient))row.sauceKey=m.sauceKey;}}return row;});out.plan=Object.fromEntries(Object.keys(out.plan).filter(d=>validPlanKey(d)&&out.plan[d]&&recipeById(out.plan[d].id)).map(d=>[d,{id:out.plan[d].id,servings:recipeById(out.plan[d].id).fixedBatch?recipeById(out.plan[d].id).servings:Math.min(12,Math.max(1,Number(out.plan[d].servings)||4)),sauceEnabled:!!out.plan[d].sauceEnabled,date:out.plan[d].date}]));out.checked=(out.checked&&typeof out.checked==='object')?out.checked:{};out.purchased=cleanPurchases(out.purchased);out.feedback=(out.feedback&&typeof out.feedback==='object')?out.feedback:{};out.votes=cleanVotes(out.votes);out.cooked=cleanCooked(out.cooked,out.plan);out.cookAlong=cleanCookAlong(out.cookAlong);out.standaloneCooked=cleanStandaloneCooked(out.standaloneCooked);out.votePerson=out.members.includes(out.votePerson)?out.votePerson:(out.members[0]||'You');out.retailer=['tesco','sainsburys','asda','morrisons'].includes(out.retailer)?out.retailer:'tesco';reconcilePlanDates(out);return out}
  function replaceSavedKitchen(next){
    const previous=state;
    try{
      state=next;
      migrateOldShoppingTicks(false);
      if(save()){removedMeal=null;return true;}
    }catch(error){state=previous;throw error;}
    state=previous;
    return false;
  }
  const retailerLinks={tesco:'https://www.tesco.com/groceries/',sainsburys:'https://www.sainsburys.co.uk/gol-ui/groceries',asda:'https://groceries.asda.com/',morrisons:'https://groceries.morrisons.com/'};
  document.addEventListener('toggle',(ev)=>{const current=ev.target;if(current.matches?.('details.focus-technique')&&current.open){current.closest('.focus-help')?.querySelectorAll('details.focus-technique[open]').forEach(other=>{if(other!==current)other.open=false})}},true);
  document.addEventListener('input',(ev)=>{
    if(ev.target?.id==='beginner-alarm-volume'){
      beginnerAlarmVolume=Math.min(100,Math.max(0,Number(ev.target.value)||0));
      try{localStorage.setItem(BEGINNER_VOLUME_KEY,String(beginnerAlarmVolume));}catch{}
      const value=document.getElementById('beginner-alarm-volume-value');
      if(value)value.textContent=beginnerAlarmVolume+'%';
    }
  });
  document.addEventListener('click',(ev)=>{
    if(ev.target.closest('a[href^="https://commons.wikimedia.org/wiki/File:"], a[href^="https://creativecommons.org/"]'))return;
    if(!ev.target.closest('.recipe-search'))closeSearchSuggestions();
    const pb=ev.target.closest('[data-page]');if(pb){if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();navigate(pb.dataset.page);return}
    if(ev.target.id==='guide-backdrop'){dismissGuide(true);return}
    if(ev.target.id==='modal-backdrop'){dismissRecipeDetails();return}
    if(ev.target.id==='plan-sauce-backdrop'){closePlanSaucePrompt();return}
    if(ev.target.id==='picker-backdrop'){dismissMealPicker();return}
    if(ev.target.id==='bulk-pantry-backdrop'){closeBulkPantryReview();return}
    if(ev.target.id==='pantry-backdrop'){closePantryModal();return}
    if(ev.target.id==='stock-check-backdrop'){document.getElementById('modal-root').innerHTML='';return}
    if(ev.target.id==='cook-review-backdrop'){dismissCookReview();return}
    const el=ev.target.closest('[data-action]');if(!el)return;
    const act=el.dataset.action,id=el.dataset.id,day=el.dataset.day;
    if(act==='search-suggestion'){selectSearchSuggestion(Number(el.dataset.index));return;}
    if(act==='appliance-save'||act==='appliance-skip'){
      if(act==='appliance-save'){
        const setup=el.closest('.appliance-setup');
        if(!setup)return;
        const selected=Array.from(setup.querySelectorAll('input[name="appliance"]:checked'),input=>input.value);
        state.appliances=cleanAppliances(selected);
      }else state.appliances='all';
      state.useApplianceFilter=true;
      save();
      if(el.closest('.recipe-kitchen')&&visibleRecipeId){
        showRecipe(visibleRecipeId,recipePage?.day);
        document.getElementById('recipe-kitchen-heading')?.focus();
      }else if(pickerDay)showMealPicker(pickerDay,pickerPreviousFocus);
      else if(page==='recipes')navigate('recipes');
      else{render();document.getElementById(page==='settings'?'settings-appliances-summary':'app')?.focus({preventScroll:true});}
      if(act==='appliance-save')toast('Appliances saved');
      return;
    }
    if(act==='apply-kitchen-method'){
      const next=kitchenSuggestion(recipeById(visibleRecipeId));
      if(next?.id===id)applyRecipeChoice(next,recipePreviewPortions,'#recipe-kitchen-heading');
      return;
    }
    if(act==='appliance-toggle'){
      state.useApplianceFilter=!state.useApplianceFilter;
      save();
      if(pickerDay){
        const controls=document.getElementById('picker-appliance-filter');
        const categories=document.getElementById('picker-categories');
        const categoriesOpen=categories.querySelector('details').open;
        if(controls)controls.innerHTML=renderApplianceFilter();
        categories.innerHTML=renderRecipeCategories(true);
        categories.querySelector('details').open=categoriesOpen;
        updatePickerResults();
      }else render();
      document.querySelector('[data-action="appliance-toggle"]')?.focus({preventScroll:true});
      return;
    }
    if(act==='home-diners-me'||act==='home-diners-all'){updateHomeDiners(act.endsWith('all')?state.members:state.members.slice(0,1));return}
    if(act==='home-food-preferences'){navigate('household');document.getElementById('food-preferences-title')?.scrollIntoView();return}
    if(act.startsWith('go-')){closeModal();navigate(({ 'go-planner':'planner','go-recipes':'recipes','go-shopping':'shopping','go-settings':'settings','go-pantry':'pantry','go-tonight':'tonight','go-school':'school' })[act]||'home');return}
    if(act==='recipe-overview-timer'){
      const r=recipeById(el.dataset.id),index=Number(el.dataset.stepIndex),seconds=Number(el.dataset.seconds);
      if(!r||!recipePage||recipePage.id!==r.id)return;
      const bakedOats=r.id==='breakfast-strawberry-lemon-baked-oats';
      const dumplingStew=isDumplingStew(r);
      const allowed=(bakedOats&&((index===1&&(seconds===1500||seconds===1800))||(index===2&&seconds===180)))
        ||(dumplingStew&&((index===1&&seconds===1200)||(index===3&&seconds===900)));
      if(!allowed)return;
      const task=r.beginnerTasks?.[index];if(!task)return;
      // Switching between timer choices must not leave duplicate alarms for the same step.
      for(const t of beginnerTimers.filter(t=>t.recipeId===r.id&&t.id.startsWith(r.id+'|'+index+'|')&&!t.simmerTimerId))dismissBeginnerTimer(t.id);
      const option={...(reminderOptions(task.instructions).find(o=>o.seconds===seconds)||{seconds,simmer:dumplingStew&&index===1}),title:dumplingStew?task.title:(seconds/60)+' min · '+(index===1?'Bake the oats':'Rest the baked oats')};
      startBeginnerTimer(r,task,index,seconds,option);
      toast(dumplingStew?'Timer started for '+(index===1?'the 20-minute stew simmer.':'the dumplings. Check at 15 minutes and allow up to 18 if needed.'):'Timer started. Check how the oats look when it sounds.');
      return;
    }
    if(act==='beginner-start-timer'){if(!guideId)return;const r=recipeById(guideId),index=Number(el.dataset.taskIndex),task=currentBeginnerTask(r,index),seconds=Number(el.dataset.seconds);if(task&&index===guideTaskIndexForStep(r,guideProgress())){const option=guideTimerOptions(r,task,scaledInstruction(task.instructions,r,guideServings)).find(o=>o.seconds===seconds&&o.actionIndex===Number(el.dataset.actionIndex)&&(o.idSuffix||'')===(el.dataset.timerSuffix||''));if(option)startBeginnerTimer(r,task,index,seconds,option);}return}
    if(act==='beginner-packet-timer'){if(!guideId)return;const r=recipeById(guideId),index=Number(el.dataset.taskIndex),task=currentBeginnerTask(r,index),minutes=Number(document.getElementById('beginner-packet-minutes')?.value);if(!task||index!==guideTaskIndexForStep(r,guideProgress()))return;if(!Number.isFinite(minutes)||minutes<0.5||minutes>180){toast('Enter your packet time between 0.5 and 180 minutes');return}const actionIndex=Number(el.dataset.actionIndex),action=scaledInstruction(task.instructions,r,guideServings).trim().split(GUIDE_ACTION_BREAK)[actionIndex];if(!action)return;const subject=task.riceCountdown||task.title==='Plan when to start the rice'?'Rice':action.split(/[,;]|\b(?:following|according to|as directed|using)\b/i)[0].trim();startBeginnerTimer(r,task,index,minutes*60,{seconds:minutes*60,title:minutes+' min · '+(subject||action),idSuffix:'|packet-'+actionIndex});return}
    if(act==='beginner-toggle-timers'){setBeginnerTimersExpanded(!beginnerTimersExpanded);refreshBeginnerTimerPanels();return}
    if(act==='beginner-toggle-alarm-settings'){beginnerAlarmSettingsExpanded=!beginnerAlarmSettingsExpanded;refreshBeginnerTimerPanels();return}
    if(act==='beginner-stop-timer'){dismissBeginnerTimer(el.dataset.timerId);return}
    if(act==='beginner-extend-timer'){
      // Use the enclosing timer card as the source of truth; a moving/re-rendered
      // list must never redirect the tap to a different countdown.
      const card=el.closest('[data-timer-card]'),timerId=el.dataset.timerId,minutes=Number(el.dataset.minutes);
      if(!card||card.dataset.timerCard!==timerId)return;
      if(extendBeginnerTimer(timerId,minutes)){
        const title=beginnerTimers.find(t=>t.id===timerId)?.title||'selected timer';
        toast('Added '+minutes+' minute'+(minutes===1?'':'s')+' to '+title+' only.');
      }
      return;
    }
    if(act==='beginner-enable-notifications'){enableBeginnerNotifications();return}
    if(act==='beginner-test-alarm'){armBeginnerAudio();if(beginnerAudio){Promise.resolve(beginnerAudio.state==='running'?null:beginnerAudio.resume()).then(()=>{playBeginnerAlarm('test-alarm');refreshBeginnerTimerPanels();}).catch(()=>toast('Sound is blocked. Check your browser sound settings.'));}else toast('Sound is unavailable in this browser');return}
    if(act==='simple-instructions'){
      const heading=document.getElementById('simple-instructions');
      heading?.focus({preventScroll:true});
      heading?.scrollIntoView({block:'start',behavior:'instant'});
      return;
    }
    if(act==='guide-start'){openCookAlong(id,day,undefined,el);return}
    if(act==='guide-close'||act==='guide-back-recipe'){dismissGuide(true);return}
    if(act==='guide-prep'){reviewGuidePrep();return}
    if(act==='guide-resume-prep'){backFromGuidePrep();return}

    if(act==='guide-sauce-toggle'){
      if(!guideId)return;const p=guideProgress();if(!sauceFor(recipeById(guideId)))return;
      const r=recipeById(guideId),enabled=!p.sauceEnabled;setGuideSauceFlag(r,p,enabled);if(guideDay&&state.plan[guideDay]?.id===guideId)setPlannedSauce(guideDay,enabled);else save();renderCookAlong();return;
    }
    if(act==='sauce-add-shopping'){
      const r=recipeById(id),s=sauceFor(r);if(!s)return;
      const displayed=Number(document.getElementById('recipe-view-portions')?.value);
      const portions=Math.max(1,Math.min(12,Number.isFinite(displayed)&&displayed>0?displayed:Number(el.dataset.portions)||r.servings));
      let added=0,updated=0;
      const manual=state.manual.map(m=>({...m}));
      s.ingredients.forEach((i,index)=>{
        const key=r.id+'|'+i[0],qty=ingredientAmount(i[1]*portions/4,i[2]);
        const existing=manual.find(m=>m.sauceKey===key);
        if(existing){if(!existing.checked){existing.qty=qty;updated++;}}
        else {manual.push({id:'m-sauce-'+Date.now()+'-'+index,name:i[0].slice(0,65),qty,checked:false,sauceKey:key});added++;}
      });
      if(!commitKitchenFields({manual}))return;toast(added?added+' sauce extras added to Shopping':updated?'Sauce extras already listed; quantities checked':'Sauce extras already on your shopping list');return;
    }
    if(act==='guide-next'){guideMove(1);return}
    if(act==='guide-previous'){guideMove(-1);return}
    if(act==='focus-help-done'){const root=ev.target.closest('.guide-scroller');const help=ev.target.closest('.focus-help');if(help)help.open=false;root?.querySelector('#guide-current-instruction')?.scrollIntoView({behavior:'smooth',block:'start'});return}
    if(act==='guide-toggle-help'){guideShowHelp=!guideShowHelp;renderCookAlong();return}
    if(act==='guide-jump-amounts'){
      if(!guideId||isReviewingGuidePrep())return;
      let target=document.getElementById('guide-task-amounts');
      if(!target){guideShowIngredients=true;renderCookAlong();target=document.getElementById('guide-ingredients-title');}
      if(target){target.focus({preventScroll:true});target.scrollIntoView({behavior:'auto',block:'start'});}return;
    }
    if(act==='guide-toggle-ingredients'){guideShowIngredients=!guideShowIngredients;renderCookAlong();return}
    if(act==='guide-restart'){if(!confirm('Start this cooking guide again from the beginning?'))return;const p=guideProgress();if(!guideDay&&p.sessionId&&state.standaloneCooked?.[p.sessionId])p.sessionId=newCookSessionId();p.step=0;p.checked=[];save();renderCookAlong();return}
    if(act==='recipe-review'){
      if(id!==visibleRecipeId||cookReviewRecipeId)return;
      const choice=el.closest('.recipe-pantry-action').querySelector('[data-review-plan]');
      if(choice&&!choice.value){choice.focus();toast('Choose a planned meal or a separate meal');return;}
      const slot=day||(choice?.value==='extra'?null:choice?.value);
      if(slot&&state.plan[slot]?.id!==id){toast('This plan has changed. Reopen the recipe.');return;}
      if(!slot&&[...Object.values(state.cooked||{}),...Object.values(state.standaloneCooked||{})]
        .some(record=>record?.id===id&&localDateKey(new Date(record.when))===localDateKey())
        &&!confirm('You already recorded this recipe today. Did you cook it again? Only continue for a separate meal.'))return;
      openCookReview(slot||null,'recipe',id,Number(el.dataset.portions));return;
    }
    if(act==='guide-mark-cooked'){
      if(guideDay&&state.plan[guideDay]?.id===guideId){openCookReview(guideDay,'guide');return;}
      const candidates=state.standaloneCooked?.[getGuideCookSession()]?[]:plannedEntries().filter(p=>p.id===guideId&&p.servings===guideServings&&!state.cooked?.[p.day]);
      if(candidates.length===1&&confirm(`This meal is on your ${candidates[0].day} plan. Record it as that dinner? Choose Cancel to record an extra meal instead.`)){
        openCookReview(candidates[0].day,'guide');return;
      }
      openCookReview(null,'guide',guideId);return;
    }
    if(act==='cook-review-close'){dismissCookReview();return}
    if(act==='cook-review-save'){saveCookReview();return}
    if(act==='cook-review-sub-toggle'){
      const index=Number(el.dataset.index),item=cookReviewItems[index];if(!item)return;
      if(item.substitute)item.substitute=null;
      else{item.substitute={name:'',unit:item.unit,qty:item.recipeQty};item.used=0;}
      renderCookReview();return;
    }
    if(act==='cook-review-plus'||act==='cook-review-minus'||act==='cook-review-none'||act==='cook-review-reset'){
      const index=Number(el.dataset.index),item=cookReviewItems[index];if(!item)return;
      const fractionalOnion=item.unit==='whole'&&onionWeights.has(item.id);
      const increment=['g','ml'].includes(item.unit)?25:fractionalOnion||['tbsp','tsp','tins'].includes(item.unit)?.25:1;
      const next=act==='cook-review-none'?0:act==='cook-review-reset'?item.recipeQty:Math.max(0,item.used+(act==='cook-review-plus'?increment:-increment));
      cookReviewChange(index,next);return;
    }
    if(act==='tonight-stat'){tonightFilter=el.dataset.filter;render();requestAnimationFrame(()=>{const target=document.querySelector('.suggest-filters');if(target){target.scrollIntoView({behavior:'smooth',block:'start'});const chosen=target.querySelector('[data-filter="'+tonightFilter+'"]');if(chosen)chosen.focus({preventScroll:true});}});return}
    if(act==='tonight-filter'){tonightFilter=el.dataset.filter;render();return}
    if(act==='pantry-recipes'){tonightFilter='pantry';navigate('tonight');return}
    if(act==='vote'){
      if(!recipeById(id))return;
      const person=state.members.includes(state.votePerson)?state.votePerson:state.members[0];
      const votes={...state.votes,[id]:{...state.votes?.[id]}};
      if(votes[id][person])delete votes[id][person];else votes[id][person]=true;
      if(!commitKitchenFields({votes}))return;render();toast('Saved '+person+'’s meal choice on this device');return;
    }
    if(act==='stock-check'){openStockCheck(id);return}
    if(act==='stock-close'){document.getElementById('modal-root').innerHTML='';return}
    if(act==='stock-recipe'){openRecipeDetails(id,el);return}
    if(act==='stock-edit'){openPantryEditor(el.dataset.key);return}
    if(act==='stock-enough'){const info=recipeStock(recipeById(id));const ing=info.details.find(i=>i.key===el.dataset.key);if(ing&&updatePantryStock(ing.key,Math.max(ing.need,ing.have))){openStockCheck(id);toast('Stock amount confirmed')}return}
    if(act==='cook-day'){openCookReview(day,'planner');return}
    if(act==='general-feedback-email'&&feedbackEmail){
      window.location.href='mailto:'+feedbackEmail+'?subject='+encodeURIComponent('It’s Cooking Simple – app feedback');return;
    }
    if(act==='share-email'&&feedbackEmail){
      const panel=el.closest('.share-recipe-feedback'),field=panel.querySelector('textarea');
      let message=field.value.trim();
      if(!message){field.focus();toast('Write your feedback first');return}
      const variation=panel.dataset.variation==='true';
      if(variation){
        const when=panel.querySelector('textarea[id^="when-"]');
        if(!when.value.trim()){when.focus();toast('Add the step or stage when you made the change');return}
        message='What I changed: '+message+'\nWhen I changed it: '+when.value.trim();
      }
      const subject=(variation?'It’s Cooking Simple variation – ':'It’s Cooking Simple feedback – ')+panel.querySelector('strong').textContent;
      const body=encodeURIComponent((subject+'\n\n'+message).toWellFormed());
      window.location.href='mailto:'+feedbackEmail+'?subject='+encodeURIComponent(subject)+'&body='+body;
      return;
    }
    if(act==='feedback-yes'||act==='feedback-no'||act==='feedback-save'){
      if(!recipeById(id))return;
      const previous=state.feedback[id]||{};
      const verdict=act==='feedback-yes'?'yes':act==='feedback-no'?'no':(previous.verdict||null);
      const notes=String(document.getElementById('feedback-notes')?.value||'').slice(0,500);
      state.feedback[id]={verdict,notes,updated:new Date().toISOString()};save();
      document.querySelectorAll('.feedback-btn').forEach(b=>{const active=b.dataset.action==='feedback-'+verdict;b.classList.toggle('feedback-active',active);b.setAttribute('aria-pressed',String(active));});
      toast('Your recipe feedback saved on this device');return;
    }
    if(act==='favorite'){toggleFav(id);return}
    if(act==='plan-open'){openRecipeDetails(id,el.querySelector('.plan-meal-trigger')||el,day);return}
    if(act==='recipe-plan-preview'){openRecipeDetails(id,el);const target=document.querySelector('.recipe-quick-plan');if(target){target.open=true;target.scrollIntoView({block:'start'});document.getElementById('meal-day-top')?.focus({preventScroll:true});}return}
    if(act==='recipe'){if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();openRecipeDetails(id,el);return}
    if(act==='close-modal'){ev.preventDefault();dismissRecipeDetails();return}
    if(act==='close-picker'){dismissMealPicker();return}
    if(act==='picker-preview'){previewPickerRecipe(id);return}
    if(act==='picker-filter'){
      toggleRecipeTab(selectedPickerTabs,el.dataset.filter);updatePickerResults();
      return;
    }
    if(act==='clear-picker-filter-categories'){selectedPickerTabs.clear();updatePickerResults();focusCategoryAfterRemoval(document.getElementById('picker-active-categories'));return}
    if(act==='remove-picker-filter'){
      selectedPickerTabs.delete(el.dataset.filter);updatePickerResults();
      focusCategoryAfterRemoval(document.getElementById('picker-active-categories'));
      return;
    }
    if(act==='picker-clear-search'){pickerQuery='';const field=document.getElementById('picker-search');if(field){field.value='';field.focus()}updatePickerResults(true);return}
    if(act==='picker-reset'){selectedPickerTabs.clear();pickerQuery='';setIngredientExclusion(null,'clear');refreshIngredientExclusionControls();const field=document.getElementById('picker-search');if(field){field.value='';field.focus({preventScroll:true})}updatePickerResults(true);return}
    if(act==='picker-favourite'){toggleFav(id,true);return}
    if(act==='picker-details'){showPickerIngredients(recipeById(id));return}
    if(act==='picker-add'){
      const recipe=recipeById(id),day=pickerDay,servings=Math.min(12,pickerServings);
      if(!day||!recipe||recipe.withdrawn||!orderedSlots().includes(day))return;
      const same=state.plan[day]?.id===id;
      const portions=recipe.fixedBatch?recipe.servings:servings;
      if(same&&state.cooked?.[day]&&state.plan[day].servings!==portions){toast('This meal is already cooked. Keep its recorded portions or choose another meal.');return;}
      if(pickerNeedsOptions(recipe)&&(!same||state.plan[day].servings!==portions)){previewPickerRecipe(id,true);return;}
      dismissMealPicker(()=>{
        const previous=state.plan[day];
        if((!same||previous.servings!==portions)&&!saveMealChange(day,{id,servings:portions,sauceEnabled:same&&!!previous.sauceEnabled,date:planDate(day)}))return;
        plannerDay=dayForSlot(day);
        navigate('planner');
        toast('Added '+recipe.title+' for '+planDayLabel(day));
      });
      return;
    }
    if(act==='school-filter'){schoolFilter=schoolFilter===el.dataset.filter?'Browse':el.dataset.filter;render();document.querySelector('#school-category-chooser>summary')?.focus();return}
    if(act==='browse-drinks'){
      selectedRecipeTabs.clear();selectedRecipeTabs.add('Drinks');search='';nutritionSort='';render();
      document.querySelector('.drink-tabs button')?.focus({preventScroll:true});return;
    }
    if(act==='drink-tab'){
      selectedRecipeTabs.clear();selectedRecipeTabs.add(el.dataset.tab);updateRecipeFilters();return;
    }
    if(act==='filter'){toggleRecipeTab(selectedRecipeTabs,el.dataset.filter);updateRecipeFilters();return}
    if(act==='clear-filter-categories'){selectedRecipeTabs.clear();updateRecipeFilters();focusCategoryAfterRemoval(document.getElementById('recipe-active-categories'));return}
    if(act==='remove-filter'){
      selectedRecipeTabs.delete(el.dataset.filter);updateRecipeFilters();
      focusCategoryAfterRemoval(document.getElementById('recipe-active-categories'));
      return;
    }
    if(act==='remove-ingredient-exclusion'||act==='clear-ingredient-exclusions'){const picker=el.closest('.ingredient-exclusions')?.dataset.picker==='yes';setIngredientExclusion(el.dataset.value,act==='clear-ingredient-exclusions'?'clear':'remove');refreshExclusionResults();document.getElementById(picker?'picker-exclude-ingredient':'recipe-exclude-ingredient')?.focus({preventScroll:true});return}
    if(act==='clear-filter'){selectedRecipeTabs.clear();search='';nutritionSort='';setIngredientExclusion(null,'clear');render();return}
    if(act==='weekly-plan-discard'){weeklyDraft=null;render();document.querySelector('.weekly-planner')?.setAttribute('open','');return;}
    if(act==='weekly-plan-apply'){
      if(!weeklyDraft?.rows.length)return;
      if(weeklyDraft.signature!==weeklySignature()||weeklyDraft.rows.some(row=>!orderedSlots().includes(row.slot)||state.plan[row.slot]||state.cooked?.[row.slot])){weeklyDraft=null;render();toast('Your kitchen changed. Preview the plan again.');return;}
      const plan={...state.plan};
      for(const row of weeklyDraft.rows)plan[row.slot]={id:row.id,servings:row.servings,sauceEnabled:false,date:planDate(row.slot)};
      const count=weeklyDraft.rows.length,first=weeklyDraft.rows[0].slot;
      if(!commitKitchenFields({plan}))return;
      weeklyDraft=null;plannerDay=dayForSlot(first);render();toast(count+' meals added; existing meals kept.');return;
    }
    if(act==='planner-day'&&orderedDays().includes(day)){
      plannerDay=dayForSlot(day);render();
      if(el.classList.contains('planner-overview-meal')){
        const title=document.getElementById('planner-selected-day');
        title?.focus({preventScroll:true});
        title?.scrollIntoView({block:'start'});
      }else document.querySelector('.planner-date[aria-pressed="true"]')?.focus({preventScroll:true});
      return;
    }
    if(act==='plan-shopping'){
      shoppingView='buy';shoppingDay=orderedSlots().includes(day)?day:null;
      openShoppingLists=new Set([shoppingDay||'all']);
      navigate('shopping',{fresh:true});return;
    }
    if(act==='fill-day'||act==='change-day'){openMealPicker(day,el);return}
    if(act==='add-meal'){
      if(recipePage?.closing)return;
      const quick=el.closest('.recipe-quick-plan');const day=el.dataset.day||document.getElementById(quick?'meal-day-top':'meal-day').value,recipe=recipeById(id);
      if(!orderedSlots().includes(day)||!recipe||recipe.withdrawn)return;
      const portions=recipe.fixedBatch?recipe.servings:Number(document.getElementById(quick?'meal-portions-top':'meal-portions').value);
      const previous=state.plan[day],same=previous?.id===id;
      if(recipe.drink&&previous&&!same&&!window.confirm('Replace '+recipeById(previous.id).title+' on '+planDayLabel(day)+' with just this drink? Choose Cancel to keep your meal.'))return;
      if(!saveMealChange(day,{id,servings:portions,sauceEnabled:same&&!!previous.sauceEnabled,date:planDate(day)}))return;
      pendingDay=null;
      const showPlan=()=>{
        plannerDay=dayForSlot(day);
        navigate('planner');
        toast('Added for '+planDayLabel(day));
      };
      if(page==='planner')dismissRecipeDetails(showPlan);else showPlan();
      return;
    }
    if(act==='plan-sauce-no'){closePlanSaucePrompt();toast('Meal planned without extra sauce');return}
    if(act==='plan-sauce-yes'){const d=saucePromptDay;if(d&&setPlannedSauce(d,true)){closePlanSaucePrompt();render();toast('Sauce included in shopping list')}return}
    if(act==='plan-sauce-toggle'){const p=state.plan[day];if(p&&setPlannedSauce(day,!p.sauceEnabled)){render();toast(p.sauceEnabled?'Sauce included in shopping list':'Sauce removed from shopping list')}return}
    if(act==='remove-day'){const meal=state.plan[day],cooked=state.cooked?.[day];if(!meal||!saveMealChange(day,null))return;removedMeal={day,meal,cooked};render();document.querySelector(`[data-action="undo-remove-day"][data-day="${day}"]`)?.focus({preventScroll:true});toast('Meal removed for '+planDayLabel(day));return}
    if(act==='undo-remove-day'){const removed=removedMeal;if(!removed||removed.day!==day||state.plan[day]||!orderedSlots().includes(day))return;const plan={...state.plan,[day]:removed.meal},cooked={...state.cooked};if(removed.cooked)cooked[day]=removed.cooked;if(!save({...state,plan,cooked}))return;Object.assign(state,{plan,cooked});removedMeal=null;render();toast('Meal restored');return}
    if(act==='portion-minus'||act==='portion-plus'){const p=state.plan[day];if(p){if(state.cooked?.[day]){toast('This meal is marked cooked; change it to plan another meal.');return}if(recipeById(p.id)?.fixedBatch){toast('This recipe is a fixed batch. Choose the recipe again to make another batch.');return}const servings=Math.max(1,Math.min(12,p.servings+(act==='portion-plus'?1:-1)));if(saveMealChange(day,{...p,servings},false)){render();const next=document.querySelector(`[data-action="${act}"][data-day="${day}"]`);(next?.disabled?next.closest('.servings-control')?.querySelector('button:not([disabled])'):next)?.focus({preventScroll:true});}}return}
    if(act==='pantry-add'){openPantryAdd();return}
    if(act==='pantry-suggest'){selectPantryProduct(el.dataset.productId);return}
    if(act==='shopping-completion-add'){
      shoppingView='bought';boughtShowAll=true;render();
      if(state.purchased.length)openBulkPantryReview();
      else {const heading=document.getElementById('bought-heading');heading?.setAttribute('tabindex','-1');heading?.focus({preventScroll:true});heading?.scrollIntoView({block:'nearest',behavior:'instant'});}
      return;
    }
    if(act==='shopping-completion-later'){
      dismissedShoppingCompletion.add(shoppingCompletionKey());render();document.querySelector('[data-action="shopping-view"][aria-pressed="true"]')?.focus({preventScroll:true});toast('Bought items will stay here until you add them to Pantry.');return;
    }
    if(act==='bulk-pantry-open'){openBulkPantryReview();return}
    if(act==='bulk-pantry-close'){closeBulkPantryReview();return}
    if(act==='purchased-to-pantry'){purchasedToPantry(el.dataset.key);return}
    if(act==='buy-ingredients'){buyIngredients(day);return}
    if(act==='undo-ingredients'){undoIngredients(day);return}
    if(act==='undo-purchase'){undoPurchase(el.dataset.key);return}
    if(act==='manual-to-pantry'){const m=state.manual.find(x=>x.id===id&&x.checked);if(m)openPantryAdd(m);return}
    if(act==='home-dinner-more'){tonightFilter='all';navigate('tonight',{fresh:true});return}
    if(act==='home-today-plan'){plannerDay=orderedDays()[0];navigate('planner',{fresh:true});return}
    if(act==='home-put-away'){
      shoppingDay=null;shoppingView='bought';boughtShowAll=true;openShoppingLists=new Set(['all']);
      navigate('shopping',{fresh:true});
      if(state.purchased.length)openBulkPantryReview();
      return;
    }
    if(act==='home-shopping'){
      shoppingDay=null;shoppingView=el.dataset.view==='bought'?'bought':'buy';
      boughtShowAll=shoppingView==='bought';openShoppingLists=new Set(['all']);
      navigate('shopping',{fresh:true});return;
    }
    if(act==='shopping-view'){
      const view=el.dataset.view;if(!['buy','bought','covered'].includes(view))return;
      shoppingView=view;if(view==='bought')boughtShowAll=true;
      if(view==='covered')openShoppingLists?.add('covered');
      render();
      if(view==='covered')document.getElementById(shoppingDay?'shopping-meal-'+shoppingDay:'shopping-covered')?.setAttribute('open','');
      document.querySelector('[data-action="shopping-view"][aria-pressed="true"]')?.focus({preventScroll:true});return;
    }
    if(act==='shopping-jump'){
      const targetId=el.dataset.target;
      const targets=shoppingDay?['shopping-meal-'+shoppingDay,'shopping-bought','shopping-meal-pantry-'+shoppingDay]:['shopping-to-buy','shopping-bought','shopping-covered'];
      if(!targets.includes(targetId))return;
      if(targetId==='shopping-bought'&&!boughtShowAll){boughtShowAll=true;render();}
      const target=document.getElementById(targetId);if(!target)return;
      if(target.tagName==='DETAILS')target.open=true;
      const focus=target.querySelector('summary, h2, h3')||target;
      if(focus.tagName!=='SUMMARY')focus.setAttribute('tabindex','-1');
      focus.focus({preventScroll:true});
      target.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
      return;
    }
    if(act==='bought-toggle'){boughtShowAll=!boughtShowAll;render();return}
    if(act==='undo-manual'){const m=state.manual.find(x=>x.id===id);if(m&&commitKitchenFields({manual:state.manual.map(x=>x===m?{...x,checked:false}:x)})){render();toast('Back on your shopping list')}return}
    if(act==='pantry-edit'){openPantryEditor(el.dataset.key);return}
    if(act==='pantry-close'){closePantryModal();return}
    if(act==='pantry-enough'){const i=needsForPlan().find(x=>x.key===el.dataset.key);if(i&&updatePantryStock(i.key,Math.max(i.qty,i.have))){toast('Confirmed: '+i.name+' covered')}return}
    if(act==='pantry-remove'){
      const item=state.inventory[el.dataset.key];
      if(!item)return;
      const fromStockRow=Boolean(el.closest('.pantry-stock-row'));
      if(!updatePantryStock(el.dataset.key,0))return;
      closePantryModal();
      if(fromStockRow){
        const heading=document.getElementById('pantry-stock-title');
        heading?.setAttribute('tabindex','-1');
        heading?.focus({preventScroll:true});
      }
      toast(item.name+' removed from pantry');
      return;
    }
    if(act==='pantry-legacy-toggle'){pantryShowLegacy=!pantryShowLegacy;render();return}
    if(act==='pantry-toggle-all'){pantryShowAll=!pantryShowAll;render();return}
    if(act==='pantry-jump'){
      const targetId=el.dataset.target;
      if(!['pantry-stock-section','pantry-covered-section','pantry-needed-section'].includes(targetId))return;
      if(targetId==='pantry-stock-section'){pantrySearch='';render();}
      if(targetId==='pantry-covered-section'){pantryShowCovered=true;render();}
      if(targetId==='pantry-needed-section'){pantryShowAll=true;render();}
      const target=document.getElementById(targetId);if(!target)return;
      const focus=target.querySelector('h2, #pantry-covered-title')||target;
      focus.setAttribute('tabindex','-1');focus.focus({preventScroll:true});
      target.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
      return;
    }
    if(act==='pantry-covered'){pantryShowCovered=!pantryShowCovered;render();return}
    if(act==='delete-manual'){if(commitKitchenFields({manual:state.manual.filter(x=>x.id!==id)}))render();return}
    if(act==='remove-member'){const i=Number(el.dataset.index);if(i>0&&i<state.members.length){const removed=state.members.splice(i,1)[0];if(personPrefs(removed)===state.foodPreferences?.[removed])delete state.foodPreferences[removed];homeDiners=chosenDiners().length?chosenDiners():state.members.slice(0,1);for(const votes of Object.values(state.votes||{}))delete votes[removed];if(state.votePerson===removed)state.votePerson=state.members[0]||'You';save();render()}return}
    if(act==='copy-recipe-link'&&recipeById(id)){copy(new URL(recipeHref(id),document.baseURI).href);return;}
    if(act==='copy-shopping'){copy(shoppingText());return}
    if(act==='copy-plan'){copy(planText());return}
    if(act==='clear-checks'){if(!confirm('Put all items marked Bought back on your shopping list? Nothing already in Pantry will be changed.'))return;if(!commitKitchenFields({purchased:[],checked:{},manual:state.manual.map(m=>({...m,checked:false}))}))return;render();toast('Bought items returned to shopping list');return}
    if(act==='print'){window.print();return}
    if(act==='export'){backup();return}
    if(act==='restore-backup'){document.getElementById('import-file')?.click();return}
    if(act==='open-retailer'){window.open(retailerLinks[state.retailer]||retailerLinks.tesco,'_blank','noopener,noreferrer');return}
    if(act==='reset'){if(confirm('Clear saved kitchen data on this browser? Active timers and alarm settings will stay as they are.')&&replaceSavedKitchen(defaultState())){pendingDay=null;selectedRecipeTabs.clear();search='';navigate('home');toast('Kitchen data cleared')}return}
  });
  document.addEventListener('input',e=>{
    if(e.target.id==='school-search'){
      const hadQuery=!!schoolSearch.trim();schoolSearch=e.target.value;
      if(schoolFilter==='Browse'&&hadQuery!==!!schoolSearch.trim()){
        const picker=document.getElementById('school-category-controls');if(picker)picker.innerHTML=schoolCategoryChooser();
      }
      updateSchoolResults();return;
    }
    if(e.target.matches('[data-cook-actual]')){
      const index=Number(e.target.dataset.cookActual),item=cookReviewItems[index];
      if(item&&e.target.value.trim()&&Number.isFinite(Number(e.target.value))&&Number(e.target.value)>=0){item.used=Math.round(Number(e.target.value)*100)/100;updateCookReviewPreview()}
      return;
    }
    if(e.target.matches('[data-cook-sub-name],[data-cook-sub-qty]')){
      const idx=Number(e.target.dataset.cookSubName??e.target.dataset.cookSubQty),item=cookReviewItems[idx];
      if(!item?.substitute)return;
      if(e.target.matches('[data-cook-sub-name]')){
        item.substitute.name=e.target.value.slice(0,70);
        const available=[...Object.values(state.inventory||{}),...CATALOGUE].find(c=>c.name.toLocaleLowerCase('en-GB')===item.substitute.name.trim().toLocaleLowerCase('en-GB'));
        if(available&&available.unit!==item.substitute.unit){item.substitute.unit=available.unit;const sel=document.querySelector(`[data-cook-sub-unit="${idx}"]`);if(sel)sel.value=available.unit;}
      }else if(e.target.value.trim()&&Number.isFinite(Number(e.target.value))&&Number(e.target.value)>=0){item.substitute.qty=Math.round(Number(e.target.value)*100)/100;}
      updateCookReviewPreview();return;
    }
    if(e.target.id==='pantry-search'){
      pantrySearch=e.target.value.toLocaleLowerCase('en-GB');
      document.querySelectorAll('.pantry-stock-row').forEach(row=>{row.hidden=!row.dataset.searchName.includes(pantrySearch)});
      return;
    }
    if(e.target.id==='pantry-product'){
      delete e.target.dataset.productId;
      updatePantryProductSearch();
      return;
    }
    if(e.target.id==='picker-search'){pickerQuery=e.target.value;updatePickerResults(true);return}
    if(e.target.id==='recipe-search'){
      search=e.target.value;
      document.getElementById('recipe-results').innerHTML=recipeResults();
      updateSearchSuggestions();
    }
  });
  document.addEventListener('change',async(e)=>{
    const el=e.target;
    if(el.closest?.('#weekly-plan-form')&&weeklyDraft){weeklyDraft=null;document.querySelector('.weekly-plan-preview')?.remove();return;}
    if(el.id==='recipe-exclude-ingredient'||el.id==='picker-exclude-ingredient'){
      if(el.value){setIngredientExclusion(el.value);refreshExclusionResults();document.getElementById(el.id)?.focus({preventScroll:true});}
      return;
    }

    if(el.name==='appliance'){
      const root=el.closest('.appliance-setup');
      if(root)root.querySelector('.appliance-count').textContent=applianceCount(root.querySelectorAll('input[name="appliance"]:checked').length);
      return;
    }
    if(el.id==='shopping-day'){
      shoppingView='buy';shoppingDay=orderedSlots().includes(el.value)?el.value:null;
      render();
      document.getElementById('shopping-day')?.focus({preventScroll:true});
      if(!shoppingDay)document.getElementById('shopping-to-buy').open=true;
      return;
    }
    if(el.id==='recipe-nutrition-sort'&&(el.value===''||Object.hasOwn(window.CookNutrition.sortOptions,el.value))){
      closeSearchSuggestions();
      nutritionSort=el.value;
      document.getElementById('recipe-results').innerHTML=recipeResults();
      return;
    }
    if(el.id==='picker-nutrition-sort'&&(el.value===''||Object.hasOwn(window.CookNutrition.sortOptions,el.value))){
      pickerNutritionSort=el.value;
      updatePickerResults(true);
      return;
    }
    if(['meal-side','meal-drink'].includes(el.name)&&visibleRecipeId){
      const next=recipeById(el.value);
      if(next)applyRecipeChoice(next,recipePreviewPortions,'[name="'+el.name+'"]:checked');
      return;
    }
    if(el.hasAttribute('data-produce-choice')&&visibleRecipeId){
      const current=recipeById(visibleRecipeId),key=el.dataset.produceChoice;
      const base=RECIPES.find(r=>r.id===(current?.produceBase||current?.id));
      if(!base||!PRODUCE_ALTERNATIVES[base.id]?.includes(key))return;
      const chosen=new Set(current.produceChoices||[]);
      if(el.value==='alternative')chosen.add(key);else chosen.delete(key);
      const next=chosen.size?produceVariant(base,[...chosen]):base;
      if(!next||!recipeAllowedByExclusions(next)||!applyRecipeChoice(next,recipePreviewPortions,'[data-produce-choice="'+key+'"]')){
        el.value=current.produceChoices?.includes(key)?'alternative':'original';
        if(next&&!recipeAllowedByExclusions(next))toast('This alternative matches an excluded ingredient.');
      }
      return;
    }
    if(el.hasAttribute('data-yorkshires')&&visibleRecipeId){
      const r=recipeById(visibleRecipeId);
      const next=el.checked?addYorkshires(r):recipeById(r.id.slice(0,-yorkshireSuffix.length));
      if(!next||!applyRecipeChoice(next,recipePreviewPortions,'[data-yorkshires]'))el.checked=!!r.yorkshireBase;
      return;
    }
    const {breakfastChoice,cookingMethod,recipeSide,chickenCut,sundayChoice,sundayMethod,householdChoice}=el.dataset;
    if((breakfastChoice||cookingMethod||recipeSide||chickenCut||sundayChoice||sundayMethod||householdChoice)&&visibleRecipeId){
      const r=recipeById(visibleRecipeId);
      const counts=householdChoice?servingCounts(r,recipePreviewPortions):{};
      const currentHouseholdValue=counts[householdChoice];
      if(householdChoice)counts[householdChoice]=['root','main'].includes(householdChoice)?el.value:Number(el.value);
      let next=householdChoice?withCounts(r,counts):
        sundayChoice?sundayRoasts.changed(r,sundayChoice,el.checked):sundayMethod?sundayRoasts.changeMethod(r,sundayMethod,el.value):
        chickenCut?chickenCuts?.change(r,el.value):
        breakfastChoice?window.CookBreakfast?.changed(r,breakfastChoice,el.value):
        recipeSide?window.CookMethods?.change(r,r.cookingMethod.selected,el.value):window.CookMethods?.change(r,el.value);
      if(!householdChoice&&r.household?.source)next=withCounts(next,r.household);
      const currentValue=householdChoice?currentHouseholdValue:sundayChoice?!el.checked:sundayMethod?(r.sundayRoast[sundayMethod]?'on':'off'):chickenCut?(r.chickenCut?.selected||'thighs'):
        breakfastChoice?r.breakfast[breakfastChoice]:recipeSide?r.cookingMethod.side:window.CookMethods?.selectedMethod?.(r);
      if(!next){toast(breakfastChoice?'Keep at least one filling in your sandwich.':'Choose an available option.');if(sundayChoice)el.checked=currentValue;else el.value=String(currentValue);return;}
      const changedField=householdChoice?'[data-household-choice="'+householdChoice+'"]':sundayChoice?'[data-sunday-choice="'+sundayChoice+'"]':
        sundayMethod?'[data-sunday-method="'+sundayMethod+'"]':chickenCut?'[data-chicken-cut]':breakfastChoice?'[data-breakfast-choice="'+breakfastChoice+'"]':
        recipeSide?'[data-recipe-side]':'[data-cooking-method]';
      const portions=householdChoice?counts.meat+counts.vegetarian:recipePreviewPortions;
      if(!applyRecipeChoice(next,portions,changedField)){
        if(sundayChoice)el.checked=currentValue;
        else el.value=String(currentValue);
      }
      return;
    }
    if(el.matches('[data-cook-sub-unit]')){
      const idx=Number(el.dataset.cookSubUnit),item=cookReviewItems[idx];if(item?.substitute){item.substitute.unit=el.value;updateCookReviewPreview()}return;
    }
    if(el.dataset.action==='guide-check'){const i=Number(el.dataset.index);const r=recipeById(guideId);if(!r||!Number.isInteger(i)||i<0||i>=r.ingredients.length)return;const p=guideProgress();if(el.checked&&!p.checked.includes(i))p.checked.push(i);if(!el.checked)p.checked=p.checked.filter(x=>x!==i);save();el.closest('.guide-check')?.classList.toggle('is-done',el.checked);el.closest('.ready-ingredient')?.classList.toggle('is-done',el.checked);el.closest('.beginner-ready-item')?.classList.toggle('is-done',el.checked);const checkedCount=r.ingredients.filter((_,k)=>p.checked.includes(k)).length;const readyCount=document.getElementById('ready-check-count');if(readyCount)readyCount.textContent=`${checkedCount} of ${r.ingredients.length} checked`;const readyProgress=document.getElementById('ready-check-progress');if(readyProgress)readyProgress.value=checkedCount;const h=document.querySelector('#guide-ingredients-title');if(h)h.textContent=`Your ingredients (${p.checked.length}/${r.ingredients.length} gathered)`;return}
    if(el.id==='recipe-view-portions'&&visibleRecipeId){
      const r=recipeById(visibleRecipeId);
      const n=r?.fixedBatch?r.servings:Math.max(1,Math.min(12,Number(el.value)||4));
      const day=recipePreviewKey?.split('|')[1];
      recipePreviewPortions=n;
      if(day&&day!=='recipe'&&state.plan[day]?.id===visibleRecipeId&&!state.cooked?.[day]){
        if(!saveMealChange(day,{...state.plan[day],servings:n},false)){recipePreviewPortions=state.plan[day].servings;}
      }
      const scroll=window.scrollY;
      const chosenDay=document.getElementById('meal-day-top')?.value;
      showRecipe(visibleRecipeId,day!=='recipe'?day:null);
      keepMealDay(chosenDay);
      window.scrollTo?.({top:scroll,behavior:'instant'});
      document.getElementById('recipe-view-portions')?.focus({preventScroll:true});
      return;
    }
    if(el.hasAttribute('data-home-diner')){
      const name=state.members[Number(el.dataset.homeDiner)];
      updateHomeDiners(el.checked?[...homeDiners,name]:homeDiners.filter(x=>x!==name));
      document.querySelector('[data-home-diner="'+el.dataset.homeDiner+'"]')?.focus();
      return;
    }
    if(el.id==='picker-portions'){pickerServings=Math.max(1,Math.min(12,Number(el.value)||4));updatePickerResults();return}
    if(el.dataset.action==='tick-ingredient'){if(el.checked)purchaseIngredient(el.dataset.key,el.dataset.day);return}
    if(el.dataset.action==='tick-manual'){const m=state.manual.find(x=>x.id===el.dataset.id);if(m){const before=shoppingStockSnapshot();m.checked=el.checked;if(!saveShoppingStock(before)){render();return;}if(m.checked)dismissedShoppingCompletion.delete(shoppingCompletionKey());render();if(m.checked)focusShoppingCompletion();toast(m.checked?'Moved to Bought':'Back on your shopping list')}return}
    if(el.id==='vote-person'){if(commitKitchenFields({votePerson:state.members.includes(el.value)?el.value:state.members[0]}))render();else el.value=state.votePerson;return}
    if(el.id==='retailer'){if(!commitKitchenFields({retailer:el.value}))el.value=state.retailer;return}
    if(el.id==='budget'){
      const val=Number(el.value);
      if(!Number.isFinite(val)||val<1||val>2000){
        el.value=state.budget;
        toast('Enter a budget between £1 and £2,000');
        return;
      }
      const saved=commitKitchenFields({budget:Math.round(val)});
      el.value=state.budget;
      if(saved)toast('Budget updated');
      return;
    }
    if(el.id==='servings'){if(commitKitchenFields({servings:Math.max(1,Math.min(12,Number(el.value)||4))}))toast('Default portions updated');else el.value=state.servings;return}
    if(el.id==='kitchen-name'){
      const name=el.value.trim();
      if(name){
        if(commitKitchenFields({name:name.slice(0,48)}))toast('Kitchen name updated');
      }
      el.value=state.name;
      return;
    }
    if(el.id==='import-file'&&el.files[0]){
      const file=el.files[0];el.value='';
      if(file.size>1024*1024){toast('Backup too large. Choose a file up to 1 MB.');return;}
      try{
        const next=validateImport(JSON.parse(await file.text()));
        if(!confirm('Restore backup? This replaces the kitchen data saved in this browser. Active timers stay running.'))return;
        if(!replaceSavedKitchen(next))return;
      }catch(err){toast('Could not restore. Check the file is an It’s Cooking Simple backup.');return;}
      navigate('home');toast('Backup restored');return;
    }
  });
  document.addEventListener('submit',(e)=>{
    if(e.target.id==='weekly-plan-form'){
      e.preventDefault();const data=new FormData(e.target),week=Number(data.get('week')),budget=Number(data.get('budget')),portions=Number(data.get('portions')),maxMinutes=Number(data.get('maxMinutes')),diet=String(data.get('diet')),meals=data.getAll('meals').filter(x=>['Breakfast','Lunch','Dinner'].includes(x));
      if(![1,2].includes(week)||!Number.isFinite(budget)||budget<1||budget>2000||!Number.isInteger(portions)||portions<1||portions>12||![15,30,45,60,90,120,480].includes(maxMinutes)||!['Any','Vegetarian','Vegan'].includes(diet)||!meals.length){toast('Check the budget, portions and meal choices');return;}
      weeklyOptions={week,budget,portions,maxMinutes,diet,meals};weeklyDraft=buildWeeklyPlan(weeklyOptions);render();document.querySelector('.weekly-plan-preview h3')?.scrollIntoView({block:'nearest'});return;
    }
    if(e.target.matches('.food-preferences-form')){
      e.preventDefault();
      const name=state.members[Number(e.target.dataset.person)];
      if(!name)return;
      const form=new FormData(e.target);
      const foodPreferences={...state.foodPreferences,[name]:{diet:form.get('diet'),likes:form.getAll('likes'),avoid:form.get('avoid').trim()}};
      if(commitKitchenFields({foodPreferences}))toast('Food preferences saved');return;
    }
    if(e.target.id==='bulk-pantry-form'){
      e.preventDefault();if(!bulkPantrySnapshot)return;
      const form=new FormData(e.target),amounts=bulkPantrySnapshot.map((p,index)=>Number(form.get('qty-'+index)));
      const before=shoppingStockSnapshot();
      const count=applyBulkPantry(bulkPantrySnapshot,amounts);
      if(count<0){toast('Shopping changed or an amount is invalid. Close and review again.');return;}
      if(!count){toast('Enter an amount for at least one item');return;}
      if(!saveShoppingStock(before))return;closeBulkPantryReview();render();toast(count+' bought item'+(count===1?'':'s')+' added to Pantry');return;
    }
    if(e.target.id==='pantry-stock-form'){
      e.preventDefault();const n=Number(new FormData(e.target).get('quantity'));if(!Number.isFinite(n)||n<0||n>100000){toast('Enter a valid quantity');return}
      if(updatePantryStock(e.target.dataset.key,n)){closePantryModal();toast('Pantry quantity saved');}return;
    }
    if(e.target.id==='pantry-add-form'){
      e.preventDefault();const data=new FormData(e.target),name=String(data.get('name')||'').trim(),qty=Number(data.get('quantity')),requestedUnit=String(data.get('unit')||'whole');
      if(!name||!Number.isFinite(qty)||qty<=0||qty>100000||!PANTRY_UNITS.includes(requestedUnit)){toast('Check the food and amount');return}
      const field=document.getElementById('pantry-product'),selected=PANTRY_PRODUCTS.find(p=>p.id===field?.dataset.productId&&stockNameKey(p.name)===stockNameKey(name));
      const products=selected?[selected]:pantryProductMatches(name);
      if(products.length>1){toast('Choose the matching ingredient from the suggestions');return}
      const matches=products[0]?.items||[];
      const measure=savedPantryMeasure(pantryKey(matches[0]?.id,requestedUnit),qty);
      const norm=normalUnit(measure.unit,measure.qty);
      let match=matches.find(x=>x.unit===norm.unit);
      if(matches.length&&!match){toast('Select the recipe unit: '+matches.map(x=>x.unit).join(' or '));return}
      if(!match){const id='custom-'+name.toLocaleLowerCase('en-GB').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)||'custom-item';const key=pantryKey(id,requestedUnit);match={key,id,name:name.slice(0,70),unit:requestedUnit,aisle:'Other'};}
      if(products.length===1)match={...match,name:products[0].name};
      const before=shoppingStockSnapshot();
      const total=stockAmount(match.key)+(match.unit===norm.unit?norm.qty:qty);
      if(!state.inventory)state.inventory={};
      state.inventory[match.key]={id:match.id,name:match.name,unit:match.unit,aisle:match.aisle,qty:Math.round(total*100)/100};
      state.pantry=state.pantry.filter(id=>stockId(id)!==match.id);
      if(e.target.dataset.manualId)state.manual=state.manual.filter(m=>m.id!==e.target.dataset.manualId);
      if(!saveShoppingStock(before))return;closePantryModal();render();toast('Added to pantry');return;
    }

    if(e.target.id==='add-item-form'){e.preventDefault();const form=new FormData(e.target),name=String(form.get('name')||'').trim(),qty=String(form.get('qty')||'').trim();if(!name)return;const before=shoppingStockSnapshot();state.manual.push({id:'m-'+Date.now()+'-'+Math.random().toString(36).slice(2,8),name:name.slice(0,65),qty:qty.slice(0,30),checked:false});if(!saveShoppingStock(before))return;render();toast('Extra item added')}
    if(e.target.id==='add-member-form'){e.preventDefault();const name=String(new FormData(e.target).get('name')||'').trim();if(!name)return;if(state.members.some(member=>member.toLowerCase()===name.toLowerCase())){toast('Use a different name or nickname');return}if(state.members.length>=12){toast('Maximum 12 demo members');return}if(!commitKitchenFields({members:[...state.members,name.slice(0,40)]}))return;render();toast('Demo member added')}
  });
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&bulkPantrySnapshot){e.preventDefault();closeBulkPantryReview();return;}
    if(document.querySelector('.picker-ingredients-dialog[open]')||document.getElementById('illustration-dialog')?.open)return; // Native dialog owns Escape and focus while enlarged.
    if(e.target.id==='recipe-search'){
      const list=document.getElementById('recipe-suggestions');
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        if(list.hidden)updateSearchSuggestions();
        if(!searchSuggestions.length)return;
        e.preventDefault();
        const last=searchSuggestions.length-1;
        activeSuggestion=e.key==='ArrowDown'?(activeSuggestion>=last?0:activeSuggestion+1):(activeSuggestion<=0?last:activeSuggestion-1);
        for(const [index,option] of Array.from(list.children).entries())option.setAttribute('aria-selected',String(index===activeSuggestion));
        e.target.setAttribute('aria-activedescendant','recipe-suggestion-'+activeSuggestion);
        return;
      }
      if(e.key==='Enter'&&!list.hidden&&activeSuggestion>=0){e.preventDefault();selectSearchSuggestion(activeSuggestion);return;}
      if(e.key==='Escape'&&!list.hidden){e.preventDefault();closeSearchSuggestions();return;}
      if(e.key==='Tab')closeSearchSuggestions();
    }
    if((e.key==='Enter'||e.key===' ')&&e.target.matches('.recipe-card[data-action=recipe],.suggest-card[data-action=recipe],.compact-day[data-action=recipe]')){e.preventDefault();openRecipeDetails(e.target.dataset.id,e.target);return;}

    if(e.key==='Escape'&&beginnerAlarmSettingsExpanded){beginnerAlarmSettingsExpanded=false;refreshBeginnerTimerPanels();document.querySelector('[data-action=beginner-toggle-alarm-settings]')?.focus({preventScroll:true});e.preventDefault();return}
    if(e.key==='Escape'&&beginnerTimersExpanded){setBeginnerTimersExpanded(false);refreshBeginnerTimerPanels();document.querySelector('[data-action=beginner-toggle-timers]')?.focus({preventScroll:true});e.preventDefault();return}
    if(e.key==='Escape'&&cookReviewRecipeId){dismissCookReview();e.preventDefault();return}
    if(e.key==='Escape'&&guideId){if(isReviewingGuidePrep())backFromGuidePrep();else dismissGuide(true);e.preventDefault();return}
    if(e.key==='Escape'){if(document.getElementById('stock-check-backdrop')){document.getElementById('modal-root').innerHTML='';e.preventDefault()}else if(document.getElementById('pantry-backdrop')){closePantryModal();e.preventDefault()}else if(pickerDay){dismissMealPicker();e.preventDefault()}else if(visibleRecipeId){dismissRecipeDetails();e.preventDefault()}return}
    if(e.key==='Tab'&&guideId){
      const dialog=document.querySelector('.guide-shell');if(!dialog)return;
      const focusables=[...dialog.querySelectorAll('button:not([disabled]),input:not([disabled])')].filter(el=>el.getClientRects().length);
      if(!focusables.length)return;
      const first=focusables[0],last=focusables.at(-1);
      if(e.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){e.preventDefault();first.focus()}
      return;
    }
    if(e.key==='Tab'&&pickerDay){
      const dialog=document.querySelector('.meal-picker');if(!dialog)return;
      const focusables=[...dialog.querySelectorAll('button:not([disabled]):not([hidden]),input:not([disabled]),select:not([disabled]),summary')].filter(el=>el.getClientRects().length);
      if(!focusables.length)return;
      const first=focusables[0],last=focusables.at(-1);
      if(e.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){e.preventDefault();first.focus()}
    }
  });
  window.addEventListener('popstate',syncModalHistory);
  window.addEventListener('beforeprint',()=>{
    const list=document.querySelector(shoppingDay?'.shopping-meal-list:not([hidden])':'.shopping-all-list');
    if(list&&!list.open){list.dataset.openedForPrint='true';list.open=true;}
  });
  window.addEventListener('afterprint',()=>{
    const list=document.querySelector('.shopping-list-choice[data-opened-for-print]');
    if(list){list.open=false;delete list.dataset.openedForPrint;}
  });
  const refreshOpenPlan=()=>{if(!document.hidden&&refreshPlanDate()&&['home','planner','shopping','pantry','tonight'].includes(page)&&!recipePage&&!guideId)render();};
  document.addEventListener('visibilitychange',refreshOpenPlan);
  window.addEventListener('pageshow',refreshOpenPlan);
  function schedulePlanDateRefresh(){
    const now=new Date();
    const midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
    setTimeout(()=>{refreshOpenPlan();schedulePlanDateRefresh();},midnight-now+10);
  }
  schedulePlanDateRefresh();
  window.addEventListener('hashchange',()=>{const id=location.hash.slice(1)||document.body.dataset.appPage||'home';if(id!==page&&navItems.some(n=>n[0]===id)){page=id;render();window.scrollTo({top:sectionScroll.get(id)||0,behavior:'instant'})}});
  const initial=location.hash.slice(1);
  if(initial==='recipes'&&new URLSearchParams(location.search).get('menu')==='drinks')selectedRecipeTabs.add('Drinks');
  const base=document.querySelector('base');
  if(base)base.href=base.href; // Keep assets and links rooted on same-document recipe navigation.
  page=navItems.some(n=>n[0]===initial)?initial:(document.body.dataset.appPage||'home');
  const requestedDrink=!initial&&new URLSearchParams(location.search).get('drink');
  const recipeSlug=(requestedDrink&&recipeById(requestedDrink)?.drink?requestedDrink:null)||document.body.dataset.recipeId;
  if(recipeSlug&&!window.history.state?.cookTogetherRecipe){
    const variant=new URLSearchParams(location.search).get('variant');
    const candidate=variant?recipeSlug+'~'+variant:recipeSlug;
    const id=recipeById(candidate)?candidate:recipeSlug;
    window.history.replaceState({...window.history.state,cookTogetherRecipe:{id,day:null,page:'recipes',direct:true}},'');
  }
  if(!window.history.state?.cookTogetherRecipe)render();else renderNav();
  syncModalHistory();
  // Optional user-initiated notification service worker is registered only after permission.
})();
