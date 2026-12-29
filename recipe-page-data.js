(() => {
  'use strict';
  const recipeQuantity = window.cookRecipeQuantity;
  const count=n=>Number(n).toLocaleString('en-GB',{maximumFractionDigits:2});
  const onionWeights = new Map([['onion',180],['red-onion',180],['spring-onion',15],['spring-onions',15]]);
  const isWeight = unit => unit === 'g' || unit === 'kg';
  const inGrams = (qty,unit) => unit === 'kg' ? qty * 1000 : qty;
  function recipeItemMeasure(recipe,ingredient,portions){
    const [id,,qty,unit]=ingredient;
    const gramsPerOnion=onionWeights.get(id);
    if(!gramsPerOnion||!isWeight(unit))return {unit,qty:recipeQuantity(recipe,id,qty,portions)};
    // Retain the recipe's source weights for nutrition. Give cooks a practical onion size.
    const grams=inGrams(qty,unit);
    const size=gramsPerOnion===180&&({150:'medium',180:'large',200:'large'})[grams];
    const onions=size?1:grams/gramsPerOnion;
    return {unit:'whole',qty:recipeQuantity(recipe,id,onions,portions),size};
  }
  const kitchenFractions=[[1/8,'⅛'],[1/4,'¼'],[1/3,'⅓'],[3/8,'⅜'],[1/2,'½'],[5/8,'⅝'],[2/3,'⅔'],[3/4,'¾'],[7/8,'⅞']];
  // Round only after scaling. Keep small measures and stored quantities precise.
  function kitchenQuantity(value,unit,practical=true){
    if(unit!=='g'&&unit!=='ml')return value;
    // Keep usable multiples of five, and never move a measure by more than 2%.
    if(practical&&value>=50&&value%5!==0){
      for(const step of value>=250?[10,5]:[5]){
        const candidate=Math.round(value/step)*step;
        if(Math.abs(candidate-value)<=value*.02)return candidate;
      }
    }
    const nearest=Math.round(value);
    return value>0&&Math.abs(nearest-value)<=value*0.02?nearest:value;
  }
  function ingredientAmount(qty,unit){
    const amount=kitchenQuantity(Number(qty||0),unit,false),whole=Math.floor(amount);
    const fraction=['g','kg','ml','litre'].includes(unit)?null:kitchenFractions.find(([value])=>Math.abs(amount-whole-value)<0.005);
    const formatted=fraction?(whole?count(whole)+' ':'')+fraction[1]:count(amount);
    return unit==='whole'?formatted:formatted+(['g','ml'].includes(unit)?'':' ')+unit;
  }
  function recipeItemAmount(recipe,ingredient,portions){
    return formatRecipeItemAmount(ingredient,recipeItemMeasure(recipe,ingredient,portions));
  }
  // The per-person reference is an estimate, not a second recipe to multiply.
  // Never feed this display-only rounding into stock, shopping or Cook Along.
  function personIngredientReference(recipe,ingredient,measure){
    const {qty,unit}=measure;
    const name=ingredient[0]+' '+ingredient[1];
    const isStock=/(^|-)stock$/.test(ingredient[0]);
    const delicate=recipe.mealType==='Bakery'||
      /bakery|baked-oats|pancakes|waffles|muffins|cakes|biscuits|cookies|bread-rolls|scones|pastry|dough/i.test(recipe.id||'')||
      !isStock&&/salt|pepper|spice|seasoning|herb|yeast|baking|bicarb|flour|cornflour|gelatin|gelatine|agar|extract|essence|cinnamon|nutmeg|cumin|paprika|chilli|turmeric|coriander|parsley|thyme|oregano|rosemary|basil|mint|dill|sage|tarragon|cardamom|clove|ginger|saffron|egg/i.test(name);
    const normalized=unit==='litre'&&isStock?{...measure,qty:qty*1000,unit:'ml'}:measure;
    const n=normalized.qty,u=normalized.unit;
    if(delicate&&['g','ml'].includes(u))return {amount:count(n)+u,approx:false};
    if(delicate||!['g','ml'].includes(u)||!(n>=20))
      return {amount:formatRecipeItemAmount(ingredient,normalized),approx:kitchenQuantity(n,u)!==n};
    // Round a fractional guide upward to a useful 5 g/ml only if the change
    // is at most 5%; otherwise round to the next whole unit.
    const five=Math.ceil((n-1e-9)/5)*5;
    const rounded=five-n<=n*.05?five:Math.ceil(n-1e-9);
    const amount=isStock?ingredientAmount(rounded,u):formatRecipeItemAmount(ingredient,{...normalized,qty:rounded});
    return {amount,approx:Math.abs(rounded-n)>1e-9||kitchenQuantity(rounded,u)!==rounded};
  }
  // Write quantities as a natural phrase, not a count plus the internal unit "whole".
  function personIngredientText(recipe,ingredient,measure,portionLabel='person'){
    const reference=personIngredientReference(recipe,ingredient,measure);
    const {qty,unit,size}=measure;
    const plainCount=ingredientAmount(qty,'whole');
    let amount=reference.amount;
    const name=ingredient[1].toLowerCase().replace(/\s*\([^)]*\)\s*$/,'').trim();
    const isOnion=onionWeights.has(ingredient[0]);
    if(unit==='whole'&&(amount===plainCount||isOnion)&&qty>0){
      const singular=name.replace(/^mixed peppers$/,'pepper').replace(/\bleaves$/,'leaf').replace(/\bpotatoes$/,'potato').replace(/\btomatoes$/,'tomato').replace(/\b([^ ]+?)s$/,'$1');
      const noun=[size,singular].filter(Boolean).join(' ');
      const plural=[size,name===singular?singular.replace(/([^ ]+)$/,(word)=>word==='leaf'?'leaves':/^(potato|tomato)$/.test(word)?word+'es':word+'s'):name].filter(Boolean).join(' ');
      const article=/^[aeiou]/i.test(noun)?'an':'a';
      const fractions=[[1/2,'half'],[1/4,'a quarter of'],[3/4,'three quarters of'],[1/3,'a third of'],[2/3,'two thirds of'],[1/8,'an eighth of'],[3/8,'three eighths of'],[5/8,'five eighths of'],[7/8,'seven eighths of'],[1/5,'a fifth of'],[2/5,'two fifths of'],[3/5,'three fifths of'],[4/5,'four fifths of'],[1/6,'a sixth of'],[1/12,'a twelfth of']];
      const fraction=fractions.find(([value])=>Math.abs(qty-value)<.005);
      if(fraction)amount=fraction[1]+' '+article+' '+noun;
      else if(qty===1)amount='1 '+noun;
      else if(qty<1)amount=plainCount+' of '+article+' '+noun;
      else amount=plainCount+' '+plural;
    }
    // Converted packs and prep tips already contain the unit; do not append "whole".
    // Put the label up front for detailed notes to keep the amount tied to the portion.
    const prefix=reference.approx&&!/^(?:about|approx\.?|approximately)\b/i.test(amount)?'about ':'';
    const label='per '+portionLabel;
    if(/[.;()]|^use /i.test(amount))return 'Per '+portionLabel+': '+(prefix?'approximately ':'')+amount;
    return prefix+amount.replace(/^About /,'about ')+' '+label;
  }
  // UK kitchen measures. Produce sizes and spoon weights are estimates, never exact baking weights.
  // Reference equivalents: medium carrot 80g (Sainsbury's); medium peeled banana 110g
  // (DfE example recipe); broccoli head 350g (Tesco recipe); parsley pack 30g (Sainsbury's);
  // smooth peanut butter 16g per level tablespoon (USDA FNDDS).
  // Approximate reference sizes for buying and stock accounting. Source recipe quantities stay intact.
  // Health Canada CNF household measures, UK Metric Association, UK grocery labels, and manufacturer directions.
  const wholeReferenceGrams={apples:160,avocado:150,celery:40,cod:150,courgette:196,cucumber:301,peppers:119,tomatoes:123,sausages:67,'pork-sausages':67,'red-cabbage':839,'back-bacon':30};
  const tinReferenceGrams={'baked-beans':400,'baked-beans-tins':400,'sweetcorn':260,'black-beans':240,'cannellini-beans':240,chickpeas:240,'kidney-beans':240,tuna:102};
  const spoonReferenceGrams={'dijon-mustard':15,mayonnaise:15,'gravy-granules':15,tahini:15.2,ketchup:15,'tomato-puree':14.5,'american-mustard':15};
  function preferredIngredientMeasure(id,unit,qty){
    const n=Number(qty)||0;
    if(unit==='kg')return preferredIngredientMeasure(id,'g',n*1000);
    if(id==='carrots'&&unit==='g')return {unit:'whole',qty:n/80,approx:true};
    if(['banana','bananas'].includes(id)&&unit==='g')return {unit:'whole',qty:n/110,approx:true};
    if(id==='broccoli'&&unit==='heads')return {unit:'g',qty:n*350,approx:true};
    if(id==='peanut-butter'&&unit==='g')return {unit:'tbsp',qty:n/16,approx:true};
    if(['fresh-parsley','fresh-coriander','fresh-mint'].includes(id)&&unit==='g')return {unit:'bunch',qty:n/30,approx:true};
    if(wholeReferenceGrams[id]&&unit==='g')return {unit:id==='red-cabbage'?'heads':id==='back-bacon'?'slices':'whole',qty:n/wholeReferenceGrams[id],approx:true};
    if(tinReferenceGrams[id]&&unit==='g')return {unit:'tins',qty:n/tinReferenceGrams[id],approx:true};
    if(tinReferenceGrams[id]&&['tin','tins','whole'].includes(unit))return {unit:'tins',qty:n};
    if(spoonReferenceGrams[id]&&unit==='g')return {unit:'tbsp',qty:n/spoonReferenceGrams[id],approx:true};
    if(['brown-sugar','cornflour'].includes(id)&&['tbsp','tsp'].includes(unit))return {unit:'g',qty:n*(unit==='tsp'?1/3:1)*(id==='brown-sugar'?13.3:7),approx:true};
    if(id==='fajita-spice'&&unit==='pack')return {unit:'tbsp',qty:n*4,approx:true};
    if(id==='passata'&&unit==='ml')return {unit:'g',qty:n*1.04,approx:true};
    if(['spring-onions','spring-onion'].includes(id)&&unit==='bunch')return {unit:'whole',qty:n*6,approx:true};
    if(id==='chopped-tomatoes'&&['whole','tin','tins'].includes(unit))return {unit:'g',qty:n*400};
    if(id==='coconut-milk'&&['tin','tins'].includes(unit))return {unit:'ml',qty:n*400};
    if(id==='steel-cut-oats'&&['cup','cups'].includes(unit))return {unit:'g',qty:n*160,approx:true};
    return {unit,qty:n};
  }
  function recipeTinNote(id,qty,unit){
    const reference=tinReferenceGrams[id],drained=id!=='baked-beans'&&id!=='baked-beans-tins';
    const suffix=drained?' drained':'';
    if(isWeight(unit))return ingredientAmount(inGrams(qty,unit),'g')+suffix;
    const weight=ingredientAmount(qty*reference,'g')+suffix;
    if(!Number.isInteger(qty))return 'About '+weight;
    return ingredientAmount(qty,qty===1?'tin':'tins')+' (about '+weight+' total)';
  }
  function recipeSpoonAmount(qty,unit){
    if(unit==='tbsp'&&qty<1)return ingredientAmount(qty*3,'tsp');
    return ingredientAmount(qty,unit);
  }
  // Give an alternative for jugs marked every 100 ml. Keep the recipe total intact.
  function stockJugTip(qty){
    const ml=Math.round(qty/5)*5;
    if(!(ml>0)||Math.abs(ml-qty)>qty*.02||ml%100===0)return '';
    if(ml%100===50&&ml>=150)return ' ('+(ml===qty?'':'about ')+'halfway between '+(ml-50)+' and '+(ml+50)+' ml)';
    const mark=ml<100?0:Math.round(ml/100)*100;
    const delta=Math.abs(ml-mark);
    const tbsp=Math.floor(delta/15),tsp=(delta%15)/5;
    const spoons=[tbsp&&tbsp+' tbsp',tsp&&tsp+' tsp'].filter(Boolean).join(' and ');
    const action=mark?mark+' ml, then '+(ml<mark?'remove ':'add '):'';
    return ' ('+(ml===qty?'':'approx. ')+action+spoons+')';
  }
  function formatRecipeItemAmount(ingredient,{qty,unit,size}){
    const id=ingredient[0];
    if(!/(?:salt|yeast|baking-powder|bicarbonate|spice|seasoning)/.test(id))qty=kitchenQuantity(qty,unit);
    const preferred=preferredIngredientMeasure(id,unit,qty);
    if(unit==='ml'&&/(^|-)stock$/.test(id))return ingredientAmount(qty,unit)+stockJugTip(qty);
    if(id==='fresh-mint'){
      const grams=unit==='g'?qty:qty*6;
      const leaves=Math.max(1,Math.round(grams/.3));
      return 'Use about '+leaves+' leaves ('+ingredientAmount(grams,'g')+'; leaf sizes vary). Do not use the whole bunch.';
    }
    if(id==='sweetcorn'&&/frozen|fresh/i.test(ingredient[1]))return ingredientAmount(qty,unit);
    if(tinReferenceGrams[id])return recipeTinNote(id,qty,unit);
    if(['brown-sugar','cornflour'].includes(id))return recipeSpoonAmount(qty,unit);
    if(['ketchup','tomato-puree','american-mustard'].includes(id)&&unit==='g'&&qty>=60)return ingredientAmount(qty,unit);
    if(spoonReferenceGrams[id]||id==='fajita-spice'){
      const amount=recipeSpoonAmount(preferred.qty,preferred.unit);
      return amount+(preferred.approx?' (approx.; '+(unit==='pack'?'about 4 level tbsp per 30g reference packet; check yours and add gradually':ingredientAmount(qty,unit))+')':'');
    }
    if(wholeReferenceGrams[id]&&unit==='g'){
      const pieces=Math.max(.25,Math.round(preferred.qty*4)/4);
      return ingredientAmount(pieces,preferred.unit)+' (approx.; use '+ingredientAmount(qty,unit)+' for accuracy)';
    }
    if(id==='passata'&&unit==='ml')return ingredientAmount(preferred.qty,'g')+' (approx.; original '+ingredientAmount(qty,unit)+')';
    if(['spring-onions','spring-onion'].includes(id)&&unit==='bunch')return ingredientAmount(preferred.qty,'whole')+' individual (approx.; check your bunch)';
    if(id==='fresh-coriander'&&preferred.unit==='bunch')return ingredientAmount(preferred.qty,'bunch')+(preferred.approx?' (approx.; use '+ingredientAmount(qty,unit)+')':'');
    if(id==='carrots'&&preferred.unit==='whole'){
      const pieces=preferred.approx?Math.ceil(preferred.qty):preferred.qty;
      return ingredientAmount(pieces,'whole')+(preferred.approx?' medium (approx.; use '+ingredientAmount(qty,unit)+')':'');
    }
    if(['banana','bananas'].includes(id)&&preferred.unit==='whole'){
      const pieces=preferred.qty>0?Math.max(.25,Math.round(preferred.qty*4)/4):0;
      return ingredientAmount(pieces,'whole')+(preferred.approx||Math.abs(pieces-preferred.qty)>.005?' (approx.;'+(preferred.approx?' use '+ingredientAmount(qty,unit)+' peeled': ' sizes vary')+')':'');
    }
    if(id==='broccoli'&&preferred.unit==='g'){
      const grams=preferred.qty;
      return ingredientAmount(grams,'g')+(preferred.approx?' (about '+ingredientAmount(qty,'whole')+' head'+(qty===1?'':'s')+'; trim as directed)':' (roughly '+Math.max(1,Math.round(grams/10))+' small florets; sizes vary, weigh for accuracy)');
    }
    if(id==='peanut-butter'&&preferred.unit==='tbsp')return ingredientAmount(preferred.qty,'tbsp')+(preferred.approx?' (approx.; '+ingredientAmount(qty,unit)+')':'');
    if(id==='fresh-parsley'&&preferred.unit==='bunch')return ingredientAmount(preferred.qty,'bunch')+(preferred.approx?' (approx.; based on a 30g bunch)':'');
    if(id==='chopped-tomatoes'&&preferred.unit==='g')return ingredientAmount(preferred.qty,'g')+(preferred.qty>=400&&Math.abs(preferred.qty/400-Math.round(preferred.qty/400))<.005?' ('+Math.round(preferred.qty/400)+' × 400g tin'+(preferred.qty===400?'':'s')+')':'');
    if(preferred.unit!==unit)return ingredientAmount(preferred.qty,preferred.unit);
    const amount=ingredientAmount(qty,unit);
    if(unit!=='whole'||!onionWeights.has(id))return amount;
    const onion=ingredient[1].toLowerCase().replace(/onions?\b/,qty>0&&qty<=1?'onion':'onions');
    return [amount,size,onion].filter(Boolean).join(' ');
  }
  const homePhotos={'ginger-chicken-rice':'ginger-chicken-rice.webp','chicken-roast':'chicken-roast.webp'};
  const generatedPhotoIds = new Set([
    'aubergine-caponata-bread',
    'avocado-fried-egg-toast',
    'bacon-leek-creamy-spaghetti',
    'bacon-mushroom-pea-frittata',
    'bakery-apple-crumble',
    'bakery-banana-muffins',
    'bakery-cheddar-chive-scones',
    'bakery-chocolate-brownies',
    'bakery-chocolate-chip-cookies',
    'bakery-golden-flapjack',
    'bakery-lemon-drizzle',
    'bakery-plain-scones',
    'bakery-rosemary-focaccia',
    'bakery-soda-bread',
    'bakery-victoria-sponge',
    'barbecue-turkey-loaded-wedges',
    'basil-pesto-pasta',
    'beef-ale-puff-pie',
    'beef-aubergine-yoghurt-moussaka',
    'beef-baked-empanadas',
    'beef-bolognese',
    'beef-broccoli-black-bean',
    'beef-burgers-wedges',
    'beef-cabbage-mustard-pan-juices',
    'beef-cabbage-potato-halves',
    'beef-carrot-cheddar-cottage-pie',
    'beef-carrot-potato-hash',
    'beef-chilli',
    'beef-coconut-lemongrass',
    'beef-cumin-patties-tomato-rice',
    'beef-japanese-style-curry',
    'beef-kidney-bean-enchiladas',
    'beef-lasagne',
    'beef-leek-potato-broth',
    'beef-lemon-orzo-soup',
    'beef-meatballs-spaghetti',
    'beef-mince-carrots-new-potatoes',
    'beef-mince-leek-hotpot',
    'beef-mushroom-barley-soup',
    'beef-mushroom-picado-potatoes',
    'beef-mushroom-spoon-dumplings',
    'beef-mushroom-thyme-pasties',
    'beef-mushroom-worcester-gravy-mash',
    'beef-mushroom-yorkshire-pudding-dinner',
    'beef-paprika-goulash',
    'beef-parsley-rissoles-mash',
    'beef-pea-thyme-crisp-potato-tray',
    'beef-pepper-peanut-satay-rice',
    'beef-pepper-skillet',
    'beef-picadillo-rice',
    'beef-potato-parsnip-pasties',
    'beef-ricotta-cannelloni',
    'beef-rump-carrot-potato-stew',
    'beef-sesame-rice',
    'beef-sloppy-joe-rolls',
    'beef-spinach-potato-egg-bake',
    'beef-stew',
    'beef-stroganoff-rice',
    'beef-sweet-potato-pie',
    'beef-sweetcorn-pasta-bake',
    'beef-sweetcorn-quesadillas',
    'beef-tomato-cabbage-rolls',
    'beef-tomato-skillet-eggs',
    'black-bean-salsa-nachos',
    'braised-beef-red-wine-pasta',
    'breakfast-apple-oat-pancakes',
    'breakfast-apple-overnight-oats',
    'breakfast-apple-peanut-pittas',
    'breakfast-avocado-burritos',
    'breakfast-bacon-egg-muffin',
    'breakfast-bacon-sandwich',
    'breakfast-banana-peanut-toast',
    'breakfast-banana-porridge',
    'breakfast-berry-overnight-oats',
    'breakfast-carrot-cinnamon-overnight-oats',
    'breakfast-cheddar-sweetcorn-fritters',
    'breakfast-cheesy-beans-toast',
    'breakfast-chocolate-orange-porridge',
    'breakfast-cinnamon-french-toast',
    'breakfast-creamy-mushroom-toast',
    'breakfast-crispy-rosti-eggs',
    'breakfast-eggs-toast',
    'breakfast-fruit-yoghurt-bowl',
    'breakfast-full-english',
    'breakfast-granola-yoghurt-pots',
    'breakfast-ham-cheddar-egg-wraps',
    'breakfast-leek-cheddar-baked-eggs',
    'breakfast-lemon-pancakes',
    'breakfast-lemon-pea-feta-toast',
    'breakfast-pepper-potato-hash',
    'breakfast-potato-spinach-frittata',
    'breakfast-sausage-bap',
    'breakfast-sausage-egg-muffin',
    'breakfast-smoky-pepper-shakshuka',
    'breakfast-spinach-cheese-omelette',
    'breakfast-steel-cut-oats',
    'breakfast-strawberry-lemon-baked-oats',
    'breakfast-tofu-scramble-toast',
    'breakfast-veggie-cooked',
    'broccoli-cheddar-pasta-bake',
    'buttery-chicken-broccoli-new-potatoes',
    'cajun-chicken-corn-potato-skillet',
    'cheddar-sweetcorn-fritters',
    'cheeseburger-jacket-potatoes',
    'chicken-adobo-rice',
    'chicken-apple-sage-traybake',
    'chicken-artichoke-pepper-pan',
    'chicken-biryani-one-pan',
    'chicken-black-bean-burrito-bowls',
    'chicken-black-bean-enchiladas',
    'chicken-broccoli-mustard-potato-tray',
    'chicken-cabbage-potato-soup',
    'chicken-cabbage-sage-mash-pie',
    'chicken-caesar-salad',
    'chicken-carrot-parsley-puff-pie',
    'chicken-carrot-thyme-hotpot',
    'chicken-carrot-yorkshire-dinner',
    'chicken-cashew-lettuce-cups',
    'chicken-cheddar-quesadillas',
    'chicken-chorizo-gnocchi-bake',
    'chicken-chorizo-jambalaya',
    'chicken-coconut-lime-soup',
    'chicken-fajita-rice-bowls',
    'chicken-fajitas',
    'chicken-harissa-chickpea-stew',
    'chicken-katsu-rice',
    'chicken-leek-dumpling-supper',
    'chicken-leek-new-potatoes',
    'chicken-leek-potato-egg-bake',
    'chicken-leek-puff-pie',
    'chicken-lemon-caper-piccata',
    'chicken-lentil-spinach-dhal',
    'chicken-mushroom-mustard-rolls',
    'chicken-mushroom-risotto',
    'chicken-mustard-leek-skillet',
    'chicken-olive-cacciatore',
    'chicken-onion-gravy-peas-mash',
    'chicken-parmesan-spaghetti',
    'chicken-pea-parsley-pasta-bake',
    'chicken-pesto-tomato-melts',
    'chicken-poondu-milagu-kuzhambu',
    'chicken-roast',
    'chicken-root-veg-dumpling-stew',
    'chicken-satay-cucumber-rice',
    'chicken-souvlaki-pittas',
    'chicken-spinach-cheddar-potato-halves',
    'chicken-spinach-potato-egg-hash',
    'chicken-spinach-savoury-pancakes',
    'chicken-spinach-white-lasagne',
    'chicken-sweetcorn-cheddar-pasties',
    'chicken-sweetcorn-chowder',
    'chicken-sweetcorn-fritters',
    'chicken-sweetcorn-mustard-mash',
    'chicken-sweetcorn-potato-stew',
    'chicken-tikka-masala-rice',
    'chickpea-curry',
    'chilli-cheddar-jacket-potatoes',
    'coconut-lamb-spinach-curry',
    'coconut-lime-turkey-rice',
    'cod-parcels',
    'corned-beef-potato-bean-hash',
    'cottage-cheese-chive-jackets',
    'creamy-beef-leeks-mash',
    'creamy-chicken-mushroom',
    'creamy-sausage-leek-macaroni',
    'creamy-turkey-leek-pea-pasta',
    'crispy-chicken-goujon-wraps',
    'crispy-fish-finger-rolls',
    'crispy-garlic-chicken-crushed-potatoes',
    'crispy-gnocchi-veg-traybake',
    'crispy-lamb-cutlets-mustard-lemon',
    'crunchy-fish-tacos',
    'cumin-lamb-carrot-pilaf',
    'dinner-red-lentil-soup',
    'dinner-sausage-veg-traybake',
    'easy-egg-fried-rice',
    'easy-peanut-butter-noodles',
    'falafel-hummus-wraps',
    'feta-tomato-olive-couscous',
    'fish-pie-cheddar-mash',
    'frankfurter-fried-onion-hot-dogs',
    'garlic-butter-spaghetti',
    'garlic-mayo-chicken-salad-wraps',
    'ginger-chicken-rice',
    'ginger-chicken-rice-congee',
    'ginger-pork-noodles',
    'ginger-pork-patties-cucumber',
    'greek-lamb-traybake',
    'halloumi-couscous',
    'halloumi-pepper-mushroom-skewers',
    'ham-cheddar-omelette-toast',
    'ham-cheddar-pickle-baguettes',
    'ham-potato-gratin',
    'harissa-beef-chickpea-pittas',
    'harissa-lamb-steaks-roast-squash',
    'hob-macaroni-cheese',
    'instant-ramen-egg-peas',
    'jerk-chicken-rice-beans',
    'lamb-aubergine-rice',
    'lamb-black-bean-nachos',
    'lamb-broccoli-parsley-pan-potatoes',
    'lamb-broccoli-sesame-noodles',
    'lamb-cabbage-potato-hash-eggs',
    'lamb-carrot-parsnip-dumpling-stew',
    'lamb-carrot-potato-broth',
    'lamb-carrot-rosemary-pasties',
    'lamb-feta-oregano-pasta-bake',
    'lamb-feta-roasted-pepper-burgers',
    'lamb-keema-peas',
    'lamb-koftas',
    'lamb-lancashire-hotpot',
    'lamb-leek-cheddar-pasta-bake',
    'lamb-leek-mint-hot-rolls',
    'lamb-leek-spoon-dumpling-stew',
    'lamb-leek-thyme-puff-pie',
    'lamb-leek-yorkshire-dinner',
    'lamb-mince-mushrooms-new-potatoes',
    'lamb-mint-pea-potato-halves',
    'lamb-mint-rissoles-carrots-mash',
    'lamb-mushroom-thyme-gravy-mash',
    'lamb-orzo-lemon-pot',
    'lamb-pea-mint-hand-pies',
    'lamb-pepper-skewers-mint-yoghurt',
    'lamb-raisin-rice-stuffed-peppers',
    'lamb-red-lentil-chickpea-soup',
    'lamb-rogan-josh-rice',
    'lamb-shepherds-pie-cabbage-thyme',
    'lamb-spinach-crisp-potato-tray',
    'lamb-spinach-mustard-cream-mash',
    'lamb-steak-chickpea-tomato-ragout',
    'lamb-steak-rosemary-roast-carrots',
    'lamb-tagine',
    'lamb-thyme-crumbed-cutlets-carrots',
    'lamb-white-bean-herb-casserole',
    'lemon-butter-pork-rice-peas',
    'lemon-butterbeans-kale',
    'lemon-chicken-orzo',
    'lemon-chickpea-orzo',
    'lemon-crumbed-chicken-peas-potatoes',
    'lentil-aubergine-moussaka',
    'lentil-bolognese',
    'lentil-cottage-pie',
    'lime-beef-lettuce-cups',
    'lunch-apple-cheddar-mustard-toasties',
    'lunch-bacon-sweetcorn-cheddar-toasties',
    'lunch-beetroot-lentil-salad',
    'lunch-black-bean-quesadillas',
    'lunch-carrot-coriander-soup',
    'lunch-cheddar-tomato-toasties',
    'lunch-chicken-pepper-wraps',
    'lunch-chicken-pesto-spinach-toasties',
    'lunch-coronation-chicken-sandwiches',
    'lunch-courgette-feta-fritters',
    'lunch-egg-cress-sandwiches',
    'lunch-egg-cucumber-herb-bagels',
    'lunch-falafel-pittas',
    'lunch-ginger-chicken-noodle-soup',
    'lunch-greek-salad-flatbread',
    'lunch-hummus-crunch-pittas',
    'lunch-jackets-beans-cheese',
    'lunch-leek-potato-soup',
    'lunch-lemon-chickpea-couscous',
    'lunch-lemon-chickpea-crunch-pittas',
    'lunch-lime-black-bean-sweetcorn-bowls',
    'lunch-mozzarella-pesto-ciabatta',
    'lunch-mozzarella-pizza-toasties',
    'lunch-mushroom-thyme-cheddar-toasties',
    'lunch-peanut-crunch-noodle-salad',
    'lunch-tomato-pea-feta-orzo',
    'lunch-tuna-white-bean-salad',
    'lunch-vegetable-minestrone',
    'microwave-mug-omelette',
    'mild-butter-chicken-rice',
    'mince-pea-gravy-puff-pie',
    'mint-lamb-meatballs',
    'miso-beef-cabbage-noodle-soup',
    'miso-salmon-rice',
    'mushroom-risotto',
    'mushroom-spinach-wellingtons',
    'one-pot-cheesy-broccoli-pasta',
    'orange-soy-chicken-noodles',
    'oven-crispy-turkey-cutlets',
    'oven-fish-chips-peas',
    'paneer-pea-masala',
    'paprika-beef-pea-macaroni',
    'paprika-beef-pepper-skewers',
    'paprika-chicken-cauliflower-tray',
    'paprika-chicken-chips-beans',
    'paprika-cod-beans',
    'paprika-pork-pepper-rice',
    'peppercorn-steak-rosemary-chips',
    'peppered-beef-mushroom-mini-roast',
    'pepperoni-pizza-bagels',
    'peri-peri-chicken-wedges',
    'pesto-chicken',
    'pork-and-leek-mash-pie',
    'pork-apple-cabbage-hot-rolls',
    'pork-apple-carrot-puff-pie',
    'pork-apple-meatballs',
    'pork-apple-mushroom-pan-potatoes',
    'pork-balsamic-roast',
    'pork-cabbage-pan-dumplings',
    'pork-cabbage-potato-soup',
    'pork-cabbage-rice-pan',
    'pork-cabbage-sage-cream-mash',
    'pork-cabbage-sesame-fried-rice',
    'pork-carrot-crisp-potato-tray',
    'pork-carrot-mustard-gravy-mash',
    'pork-carrot-sage-dumpling-stew',
    'pork-chipotle-kidney-bean-chilli',
    'pork-chops',
    'pork-chops-stilton-leek-sauce',
    'pork-chorizo-pepper-skewers',
    'pork-cider-apple-casserole',
    'pork-feta-stuffed-aubergines',
    'pork-leek-mushroom-puff-pie',
    'pork-leek-mustard-pasties',
    'pork-leek-potato-mustard-stew',
    'pork-lime-tacos',
    'pork-mince-leek-cheddar-pasta-bake',
    'pork-mince-mushroom-hash-eggs',
    'pork-mushroom-potato-halves',
    'pork-onion-gravy-yorkshire-wraps',
    'pork-parsley-crumb-broccoli-potatoes',
    'pork-pea-potato-egg-bake',
    'pork-pea-yorkshire-dinner',
    'pork-peanut-noodles',
    'pork-pulled-sliders',
    'pork-sage-ham-saltimbocca',
    'pork-sage-rissoles-peas-mash',
    'pork-schnitzel-potatoes',
    'pork-stirfry',
    'pork-stuffed-courgettes',
    'pork-sweet-potato-coconut-curry',
    'pork-sweet-sour-pineapple',
    'pork-tenderloin-caper-tomato',
    'pork-toad-hole',
    'pork-white-bean-braise',
    'potato-waffles-beans-sausages',
    'prawn-pea-paella',
    'quick-lamb-pea-potato-stew',
    'quick-lamb-peas-lancashire-style-hotpot',
    'quick-teriyaki-veg-noodles',
    'rice-chickpea-stuffed-peppers',
    'roasted-cauliflower-lentils',
    'rosemary-chicken-carrot-roast',
    'rosemary-lamb-steaks-mash',
    'sage-pork-chops-roast-leeks',
    'salmon-traybake',
    'salt-pepper-chicken-wedges',
    'sausage-apple-sage-pastry-rolls',
    'sausage-gnocchi',
    'sausage-green-lentil-stew',
    'sausage-mash-beans',
    'sausage-minestrone-pasta',
    'sausage-mushroom-risotto',
    'sausage-pepper-buns',
    'sausage-tomato-pasta',
    'savoury-pork-mince-sweetcorn-potatoes',
    'shepherds-pie',
    'slow-beef-black-bean',
    'slow-beef-brisket',
    'slow-beef-massaman-style',
    'slow-beef-stout-roots',
    'slow-beef-wine-olive',
    'slow-chicken-apricot',
    'slow-chicken-honey-garlic',
    'slow-chicken-white-bean',
    'slow-lamb-rosemary-potatoes',
    'slow-pork-mushroom-mustard',
    'slow-pork-orange-cumin',
    'slow-pork-pear',
    'slow-root-lentil',
    'slow-sausage-bean',
    'slow-smoky-three-bean',
    'slow-sweet-potato-chickpea',
    'smoky-beef-corn-taco-salad',
    'smoky-tofu-peanut-noodles',
    'spinach-mushroom-gnocchi',
    'spinach-ricotta-cannelloni',
    'squash-red-lentil-dhal',
    'steak-balsamic-onion-toasties',
    'steak-chimichurri-couscous',
    'steak-leek-cheddar-rolls',
    'sticky-honey-soy-pork-shoulder',
    'stovetop-tomato-spinach-pasta',
    'sunday-roast-beef',
    'sunday-roast-chicken',
    'sweet-potato-enchiladas',
    'sweet-potato-peanut-stew',
    'sweetcorn-pepper-pitta-pizzas',
    'three-bean-chilli',
    'tofu-vegetable-fried-rice',
    'tomato-pasta',
    'tomato-soup-cheese-toasties',
    'tuna-cucumber-rice-bowl',
    'tuna-melt-toasties',
    'tuna-pasta',
    'tuna-pea-fishcakes',
    'tuna-sweetcorn-microwave-jackets',
    'tuna-sweetcorn-pasta-salad',
    'turkey-apple-burgers-slaw',
    'turkey-basil-tomato-skillet',
    'turkey-bbq-meatloaf',
    'turkey-black-bean-stuffed-peppers',
    'turkey-broccoli-cheddar-turnovers',
    'turkey-cashew-black-bean-stir-fry',
    'turkey-chorizo-pepper-rice',
    'turkey-ginger-peanut-lettuce-cups',
    'turkey-green-pepper-bean-chilli',
    'turkey-lemon-cannellini-soup',
    'turkey-mushroom-stroganoff',
    'turkey-orzo-courgette-boats',
    'turkey-red-lentil-ragu',
    'turkey-sage-meatballs-tomato-orzo',
    'turkey-sweet-potato-cottage-pie',
    'turkey-sweetcorn-potato-hash',
    'turkey-tikka-patties-pittas',
    'turkish-style-lamb-flatbreads',
    'veggie-fajitas',
  ]);
  const generatedPhotoNote = 'AI-generated serving illustration';
  const generatedRecipePhoto = id => generatedPhotoIds.has(id) ? 'assets/recipes/'+id+'.webp?v=20261211-photo-refresh' : '';
  const localRecipePhoto = id => generatedRecipePhoto(id) || (homePhotos[id] ? 'assets/home/'+homePhotos[id] : '');
  const cookingSafetyUrl = 'https://www.gov.uk/government/publications/cooking-your-food/cooking-your-food';
  const thermometerCheck = /\b(?:thermometer|probe)\b|\b(?:60|65|70|71|72|74|75|80)\s*°C(?!\w)/i;
  const noThermometer = /\b(?:without|if you don['’]t have|if you have no)\s+(?:a\s+)?(?:food\s+)?(?:probe|thermometer)\b/i;
  const doneness = {
    bird: 'With a clean knife, cut into the thickest part of the leg between the drumstick and breast. Look for steam in the middle, fully cooked meat with no pink patches, and clear juices. Roast longer and check again if any check fails.',
    poultryOrPork: 'Use a clean knife to cut through the thickest piece. Check that steam comes from the centre, the meat has no pink patches and the juices are clear. Cook longer and check again if any check fails.',
    formed: 'Cut into the centre of the thickest piece with a clean knife. It should be steaming hot with no pink meat, and any juices should be clear. Cook longer and check again if needed.',
    mince: 'Break open the largest clumps of mince. Check that they are browned and steaming in the middle. Keep cooking and stir before checking again if any clumps are still pink or cool.',
    bacon: 'Follow the packet’s cooking directions. Check the thickest rasher is steaming through the centre before serving. Cook longer and check again if needed.',
    stew: 'With a clean knife, open one of the largest pieces of meat and check the middle is steaming hot. Check more than one piece if their sizes differ. Keep cooking if the middle is cool or the meat still needs time to become tender.',
    wholeRed: 'Sear every exposed outside surface. For the fully cooked result in this recipe, cut into the thickest part with a clean knife and check that the centre is steaming hot. Cook longer and check again if needed.',
    pinkRed: 'Sear every exposed outside surface of the intact, unrolled cut. Use a thermometer if you need to confirm a particular centre temperature.',
    dish: 'Use a clean knife or spoon to open up the thickest part of the dish. Check that steam comes out of the centre as well as the edges. For a large dish, check several places and cook longer if any part is still cool.',
    fish: 'Open the thickest part with a clean fork. The flesh should be opaque and separate easily into flakes. Cook longer and check again if needed.',
    shellfish: 'Check the thickest pieces are firm and opaque in the centre. Cook longer and check again if needed.'
  };
  function meatKind(id){
    if(id==='back-bacon')return 'bacon';
    if(/^(?:cooked-|corned-|bacon|ham|tinned-|tuna$|chorizo$|pepperoni$|frankfurter)/i.test(id))return '';
    if(/mince/.test(id))return 'mince';
    if(/sausages?|pigs-in-blankets/.test(id))return 'formed';
    if(/whole-roast-chicken|whole-turkey/.test(id))return 'bird';
    if(/chicken|turkey|duck|pork/.test(id)&&!/(?:stock|gravy)/.test(id))return 'poultryOrPork';
    if(/beef|lamb/.test(id)&&!/(?:stock|gravy)/.test(id))return 'wholeRed';
    if(/prawns?|scallops?|crab|lobster/.test(id))return 'shellfish';
    if(/^(?:cod|salmon|white-fish|fish-pie-mix|breaded-fish-fillets)/.test(id))return 'fish';
    return '';
  }
  function thermometerAlternative(recipe, text, uses){
    if(!thermometerCheck.test(text)||noThermometer.test(text))return '';
    // Explicit references take priority in mixed dishes, such as sausages served with a beef roast.
    if(/\ba mound of mince\b/i.test(text))return doneness.mince;
    const ingredients=recipe.ingredients||[];
    const targets=uses?.length?ingredients.filter(([id])=>uses.includes(id)):[];
    const kinds=list=>list.map(([id])=>meatKind(id)).filter(Boolean);
    const available=kinds(targets);
    const recipeKinds=available.length?available:kinds(ingredients);
    if(!recipeKinds.length)return doneness.dish;
    if(/\b(?:pigs in blankets|sausages?|burgers?|patties|koftas?|meatballs?|rissoles?|meatloaf|kebabs?|rolled joint|dumpling filling)\b/i.test(text)){
      if(recipeKinds.every(kind=>kind==='fish'||kind==='shellfish'))return doneness[recipeKinds[0]];
      return doneness.formed;
    }
    if(/\b(?:frittata|lasagne|pastry|filling|batter)\b/i.test(text)&&/\b(?:centre of (?:the )?(?:dish|frittata|filling|pie|batter)|pastry|the dish is)\b/i.test(text))return doneness.dish;
    if(recipeKinds.includes('bird'))return doneness.bird;
    if(recipeKinds.includes('poultryOrPork'))return doneness.poultryOrPork;
    if(recipeKinds.includes('formed')||recipeKinds.includes('mince')&&/\b(?:shape|skewers?|liver|rolled|dough|fritter|loaf)\b/i.test(text))return doneness.formed;
    if(recipeKinds.includes('mince'))return doneness.mince;
    if(recipeKinds.includes('wholeRed')){
      if(/\b(?:skewers?|kebabs?|rolled|stuffed|offal|liver|kidney)\b/i.test(recipe.title+' '+text))return doneness.formed;
      if(/\b(?:simmer|stew|slow[- ]cook|braise|casserole)\w*\b/i.test(text))return doneness.stew;
      const pinkAllowed=/\bmedium[- ]rare\b|\b(?:serve|prefer|want)\b[^.]{0,35}\b(?:rare|pink in the middle)\b/i.test(text);
      return pinkAllowed?doneness.pinkRed:doneness.wholeRed;
    }
    return doneness[recipeKinds[0]];
  }
  window.CookRecipePageData = {kitchenQuantity, count, onionWeights, isWeight, inGrams, recipeItemMeasure,
    ingredientAmount, recipeItemAmount, formatRecipeItemAmount, personIngredientReference, personIngredientText, preferredIngredientMeasure, localRecipePhoto, generatedRecipePhoto, generatedPhotoNote, cookingSafetyUrl,
    thermometerCheck, thermometerAlternative};
})();

/* Estimated ingredient costs from typical UK grocery pack prices.
 * Baseline checked December 2026 against Tesco's non-loyalty listings.
 * Other products use rounded shelf-price assumptions for equivalent packs.
 * https://www.tesco.com/shop/en-GB/landing/groceries
 * https://www.tesco.com/shop/en-GB/search?query=tesco+chicken+breast+fillets
 * https://www.tesco.com/shop/en-GB/search?query=mature+cheddar
 */
(() => {
  'use strict';

  // Pounds per kilogram of the listed ingredient, using drained weight where specified.
  const byWeight = {
    'american-mustard': 4.5, artichokes: 15, aubergine: 3.5, avocado: 5,
    'back-bacon': 7.5, banana: 1.1, 'bbq-sauce': 4.8, 'baby-potatoes': 1.73, 'baby-spinach': 7,
    'baked-beans': 0.38 / 0.42, 'baking-powder': 6, 'bay-leaves': 210,
    'beef-brisket': 12, 'beef-mince': 10.4, 'beef-roasting-joint': 14, 'beef-steak': 19,
    'beef-strips': 15, berries: 8, blueberries: 8, raspberries: 8, bicarb: 6, 'black-bean-sauce': 4.8, 'black-beans': 2.5, 'black-pepper': 35,
    bread: 1.75, 'bread-flour': 1.25, breadcrumbs: 5, 'breaded-fish-fillets': 8,
    broccoli: 2.3, 'brown-sugar': 2, butter: 7.8, 'butternut-squash': 1.7, cabbage: 1.25,
    'cajun-spice': 45, 'cannellini-beans': 2.5, cannelloni: 5.6, capers: 14,
    caraway: 75, cardamom: 105, carrots: 0.7, cashews: 11, 'caster-sugar': 1.85,
    cauliflower: 1.95, 'cauliflower-cheese': 4.6, celery: 1.85, cheddar: 2.95 / 0.4, 'cherry-tomatoes': 4.4,
    'chicken-breast': 4.95 / 0.65, 'chicken-goujons': 7.75, 'chicken-thighs': 7.1,
    chickpeas: 0.55 / 0.24, 'chilli-flakes': 38, 'chilli-powder': 26, chipotle: 19,
    'chocolate-chips': 15, 'chopped-tomatoes': 0.47 / 0.4, chorizo: 12,
    'cinnamon-stick': 80, cinnamon: 26, cocoa: 15, cod: 18,
    // Raw beetroot and dry quinoa: Tesco non-promotional pack prices, checked 2026-12-17.
    // https://www.tesco.com/shop/en-GB/products/281055891 (450g) and /292010305 (300g).
    beetroot: 2.20 / 0.45, quinoa: 3.10 / 0.30,
    'cooked-beetroot': 2.8, 'cooked-chicken': 15, 'cooked-ham': 10,
    'cooked-pork-sausages': 7, 'cooked-quinoa': 7, 'cooked-rice': 3.2, 'corned-beef': 10.5,
    cornflour: 6, 'cottage-cheese': 5, courgette: 3, couscous: 2.2, 'cream-cheese': 6,
    'creme-fraiche': 4.7, cress: 25, cucumber: 2.7, cumin: 28, 'curry-leaves': 90,
    'curry-paste': 9, 'curry-powder': 24, 'dark-chocolate': 12, 'diced-beef': 13, 'diced-lamb': 17,
    'dijon-mustard': 7, 'dried-apricots': 8.25, 'dried-basil': 57, 'dried-dill': 76,
    'dried-oregano': 67, 'dried-rosemary': 48, 'dried-sage': 77, 'dried-thyme': 58,
    edamame: 6, 'egg-noodles': 3.2, 'fajita-spice': 22, falafel: 8, 'fast-yeast': 24,
    feta: 10, 'firm-tofu': 5.7, 'fish-pie-mix': 13, 'fresh-chives': 45,
    'fresh-coriander': 28, 'fresh-ginger': 5.5, 'fresh-mint': 32, 'fresh-parsley': 28,
    'garam-masala': 34, gherkins: 5.5, gnocchi: 3, 'golden-syrup': 3.4, 'gravy-granules': 6.5,
    'greek-yoghurt': 3.6, 'green-lentils': 3.4, 'ground-coriander': 33,
    halloumi: 10, 'hard-cheese': 17, 'harissa-paste': 16, honey: 1.19 / 0.34,
    hummus: 5.5, 'icing-sugar': 2.2, 'italian-herbs': 63, jam: 3.3, 'jerk-paste': 13,
    kale: 4.6, ketchup: 2.1, 'kidney-beans': 0.55 / 0.24, 'lamb-leg-steak': 19,
    'lamb-mince': 13.75, 'lemongrass-paste': 15, 'lasagne-sheets': 3.1, leeks: 2.55, lettuce: 2.8,
    'long-grain-rice': 1.25, 'mango-chutney': 5.2, mascarpone: 8.5, mayonnaise: 2.5,
    mozzarella: 7, mushrooms: 1.29 / 0.4, 'mustard-powder': 50, mustard: 4.5,
    noodles: 3.4, nutmeg: 42, olives: 9, onion: 1.1, orzo: 3.8, 'oven-chips': 2.5,
    'paella-rice': 4.5, paneer: 11.5, paprika: 25, parmesan: 19, parsnips: 2,
    passata: 0.60 / 0.5, pasta: 1.5, 'peanut-butter': 4.45, peanuts: 6.4,
    'pearl-barley': 2.5, pears: 2.2, peas: 1.8, pepperoni: 13, peppers: 3.7, pesto: 8,
    pineapple: 3, 'plain-flour': 0.8, 'plain-yoghurt': 2.6, 'pork-chops': 7,
    'pork-mince': 6.6, 'pork-sausages': 5.5, 'pork-shoulder': 5.5, 'pork-strips': 8,
    'pork-tenderloin': 9, 'porridge-oats': 1.35, portobello: 8, 'potato-waffles': 3,
    potatoes: 1.85 / 2, 'puff-pastry': 4.5, 'pumpkin-seeds': 11, raisins: 5,
    'ras-el-hanout': 62, 'raw-prawns': 14, 'red-cabbage': 1.5, 'red-lentils': 3,
    'rice-noodles': 5.5, rice: 1.8, ricotta: 6, 'risotto-rice': 3.6,
    'roasted-peppers': 9, 'sage-onion-stuffing': 0.39 / 0.17, 'salad-leaves': 12, salmon: 5.15 / 0.26,
    salt: 0.85, 'sandwich-pickle': 5, 'self-raising-flour': 0.8, 'sesame-seeds': 24,
    'shortcrust-pastry': 4.4, 'smoked-paprika': 1 / 0.048, 'sour-cream': 5.2, spaghetti: 1.4,
    spinach: 6.5, 'spring-onions': 6.5, 'steel-cut-oats': 4.5, stilton: 14,
    'stirfry-veg': 3.5, strawberries: 7.5, 'sweet-potatoes': 1.75,
    sweetcorn: 0.65 / 0.285, tahini: 10, 'tamarind-paste': 15, 'tinned-chilli': 4.5,
    'tomato-puree': 0.59 / 0.2, 'tomato-salsa': 5, 'tomato-soup': 2,
    'tortilla-chips': 5, tuna: 0.85 / 0.112, 'turkey-breast': 10, 'turkey-mince': 8,
    turmeric: 27, 'vegetarian-cheese': 8, 'vegetarian-sausages': 8, 'white-fish': 13,
    'white-miso': 19, 'wholemeal-flour': 1.13, 'wok-noodles': 4.2
  };

  // Pounds per litre, or per prepared litre for stock made with stock cubes.
  const byVolume = {
    ale: 3.6, 'balsamic-vinegar': 6.4, 'beef-stock': 0.19, buttermilk: 3.8,
    'chicken-stock': 0.19, 'cider-vinegar': 4.2, 'coconut-milk': 2.5, custard: 2.6,
    'double-cream': 5.8, 'fish-sauce': 13, 'lemon-juice': 4.5, 'lime-juice': 5.5,
    'maple-syrup': 21, milk: 1.30 / 1.13, 'olive-oil': 7.8, orange: 1.65,
    'rapeseed-oil': 3.6, 'red-wine': 7.6, 'red-wine-vinegar': 5.6, 'rice-vinegar': 7.2,
    'sesame-oil': 16, 'soy-sauce': 6.8, stout: 3.5, 'sunflower-oil': 2,
    'sweet-chilli': 5.8, teriyaki: 9.5, vanilla: 78, 'veg-stock': 0.19,
    'vegetable-oil': 1.85, water: 0, 'worcestershire-sauce': 9
  };

  // Pounds per commonly sold item, serving-sized piece or tin.
  const byItem = {
    apples: 0.30, avocado: 0.85, 'back-bacon': 2.25 / 8, bagels: 1.50 / 5,
    'baked-beans-tins': 0.38, 'baking-potatoes': 0.30, banana: 0.19,
    'bread-rolls': 1.15 / 6, 'bread-slices': 1.40 / 20, 'burger-buns': 1.10 / 4,
    'butter-beans': 0.60, ciabatta: 0.48, 'coconut-milk': 1, 'cooked-rice': 0.80,
    eggs: 2.95 / 12, 'english-muffins': 1.25 / 4, flatbread: 0.40,
    frankfurters: 0.25, garlic: 0.045, 'hot-dog-rolls': 1.25 / 6, 'instant-ramen': 0.50,
    'large-eggs': 3.35 / 12, lemon: 0.30, lentils: 0.65, lime: 0.28, pears: 0.37,
    'pigs-in-blankets': 0.33, 'pitta-breads': 0.95 / 6, 'red-onion': 0.28, 'red-pepper': 0.60, tomatoes: 0.21,
    tortillas: 1.20 / 8, 'whole-roast-chicken': 5.60, 'yorkshire-puddings': 1.35 / 12
  };

  const aliases = {
    bacon: 'back-bacon', bananas: 'banana', 'balti-paste': 'curry-paste',
    chicken: 'chicken-breast', flatbreads: 'flatbread', 'frozen-peas': 'peas',
    'ground-black-pepper': 'black-pepper', ginger: 'fresh-ginger', 'ground-cinnamon': 'cinnamon', 'ground-cumin': 'cumin',
    'less-salt-soy': 'soy-sauce', 'mature-cheddar': 'cheddar', 'orange-juice': 'orange', sausages: 'pork-sausages',
    'spring-onion': 'spring-onions', 'sweet-paprika': 'paprika', 'tikka-paste': 'curry-paste',
    'unsalted-butter': 'butter', 'vegetable-stock': 'veg-stock', yoghurt: 'plain-yoghurt'
  };

  const weightOverrides = {onion: {whole: 180}};

  function ingredientCost(id, name, quantity, unit) {
    const key = aliases[id] || id;
    if (key === 'eggs' && /\blarge\b/i.test(name)) return byItem['large-eggs'] * quantity;
    if (key === 'sweetcorn' && /frozen/i.test(name) && unit === 'g') return 1.95 * quantity / 1000;
    if (key === 'rice' && /long.grain/i.test(name)) return byWeight['long-grain-rice'] * quantity / 1000;
    const each = byItem[key];
    if (each !== undefined && ['whole', 'slices', 'cloves', 'tin', 'tins'].includes(unit)) return each * quantity;
    const litres = {ml: 0.001, litre: 1, tsp: 0.005, tbsp: 0.015};
    if (Object.hasOwn(byVolume, key) && Object.hasOwn(litres, unit)) {
      return byVolume[key] * litres[unit] * quantity;
    }
    const units = window.CookNutritionData?.units;
    const grams = {g: 1, kg: 1000}[unit] ?? weightOverrides[key]?.[unit] ?? units?.[id]?.[unit] ?? units?.[key]?.[unit];
    return Object.hasOwn(byWeight, key) && Number.isFinite(grams) ? byWeight[key] * grams * quantity / 1000 : null;
  }

  function sumCosts(items) {
    let total = 0;
    for (const [id, name, quantity, unit] of items) {
      const price = ingredientCost(id, name, quantity, unit);
      if (price === null) return null;
      total += price;
    }
    return total;
  }

  function ingredientTotal(recipe, portions) {
    return sumCosts(recipe.ingredients.filter(item => item[2] > 0 && !item[5])
      .map(([id, name, amount, unit]) => [id, name, window.cookRecipeQuantity(recipe, id, amount, portions), unit]));
  }

  function recipeCost(recipe, portions, sauce) {
    if (!recipe || recipe.withdrawn) return null;
    const count = recipe.fixedBatch ? recipe.servings : portions;
    let base = recipe.cost > 0 ? recipe.cost * count / recipe.servings : ingredientTotal(recipe, count);
    if (recipe.cost > 0 && recipe.cookingMethod?.base && recipe.id !== recipe.cookingMethod.base) {
      const original = window.COOK_RECIPES.find(item => item.id === recipe.cookingMethod.base);
      const originalCost = original ? ingredientTotal(original, count) : null;
      const variantCost = ingredientTotal(recipe, count);
      if (originalCost !== null && variantCost !== null) base += variantCost - originalCost;
    }
    if (base === null || !sauce) return base;
    const keys = window.CookNutritionData?.sauceKeys;
    const extras = sumCosts(sauce.ingredients.map(([name, amount, unit]) => [
      keys?.[name.replace(/ \((?:extra|vegetarian)\)$/i, '').toLowerCase()],
      name, amount * count / 4, unit
    ]));
    return extras === null ? null : base + extras;
  }

  window.CookRecipeCosts = {recipeCost};
})();
