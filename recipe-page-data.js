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
  function ingredientAmount(qty,unit){
    const amount=Number(qty||0),whole=Math.floor(amount);
    const fraction=['g','kg','ml','litre'].includes(unit)?null:kitchenFractions.find(([value])=>Math.abs(amount-whole-value)<0.005);
    const formatted=fraction?(whole?count(whole)+' ':'')+fraction[1]:count(amount);
    return unit==='whole'?formatted:formatted+(['g','ml'].includes(unit)?'':' ')+unit;
  }
  function recipeItemAmount(recipe,ingredient,portions){
    return formatRecipeItemAmount(ingredient,recipeItemMeasure(recipe,ingredient,portions));
  }
  function formatRecipeItemAmount(ingredient,{qty,unit,size}){
    const amount=ingredientAmount(qty,unit);
    if(unit!=='whole'||!onionWeights.has(ingredient[0]))return amount;
    const onion=ingredient[1].toLowerCase().replace(/onions?\b/,qty>0&&qty<=1?'onion':'onions');
    return [amount,size,onion].filter(Boolean).join(' ');
  }
  const homePhotos={'ginger-chicken-rice':'ginger-chicken-rice.webp','chicken-roast':'chicken-roast.webp'};
  window.CookRecipePageData = {count, onionWeights, isWeight, inGrams, recipeItemMeasure,
    ingredientAmount, recipeItemAmount, formatRecipeItemAmount, homePhotos};
})();
