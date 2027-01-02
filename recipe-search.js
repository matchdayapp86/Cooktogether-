(() => {
  'use strict';
  const normalise = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();

  // One typo, including a swapped pair of adjacent letters.
  function nearWord(query, word) {
    if (query.length < 4 || Math.abs(query.length - word.length) > 1) return false;
    const [short, long] = query.length <= word.length ? [query, word] : [word, query];
    let first = 0;
    while (first < short.length && short[first] === long[first]) first++;
    if (short.length !== long.length) return short.slice(first) === long.slice(first + 1);
    if (short.slice(first + 1) === long.slice(first + 1)) return true;
    return short[first] === long[first + 1] && short[first + 1] === long[first] &&
      short.slice(first + 2) === long.slice(first + 2);
  }

  function rank(label, query) {
    if (label === query) return 0;
    if (label.startsWith(query)) return 1;
    if (label.includes(query)) return 2;
    const words = label.split(' ');
    const scores = query.split(' ').map(term => {
      if (words.includes(term)) return 0;
      if (words.some(word => word.startsWith(term))) return 1;
      if (words.some(word => nearWord(term, word))) return 3;
      return Infinity;
    });
    return 3 + scores.reduce((sum, score) => sum + score, 0);
  }

  function suggest(input, recipes) {
    const prefix = input.match(/.*(?:[,+&]\s*|\s+and\s+)/i)?.[0] || '';
    const earlierIngredients = prefix.split(/[,+&]|\s+and\s+/i).map(normalise).filter(Boolean);
    const tail = normalise(input.slice(prefix.length));
    if (tail.length < 2) return [];
    const query = normalise(input);
    const ingredients = new Map();
    for (const recipe of recipes) {
      if (!earlierIngredients.every(term => recipe.ingredients.some(([, name]) => normalise(name).includes(term)))) continue;
      for (const [, name] of recipe.ingredients) {
        const label = name.replace(/\s*\(optional\)\s*$/i, '').trim();
        const value = normalise(label);
        if (value && !ingredients.has(value)) ingredients.set(value, label);
      }
    }
    const items = [
      ...recipes.map(recipe => ({kind:'recipe', label:recipe.title, value:recipe.id, score:rank(normalise(recipe.title), query)})),
      ...Array.from(ingredients, ([value, label]) => ({
        kind:'ingredient', label, value:prefix + label.toLowerCase(), score:rank(value, tail)
      }))
    ];
    let matches = items.filter(item => Number.isFinite(item.score));
    if (!matches.length && !prefix && / \w{1,2}$/.test(tail)) {
      // Recover an ingredient when someone starts an unknown second word, such as "potato d".
      const ingredient = tail.replace(/ \w{1,2}$/, '');
      matches = items.filter(item => item.kind === 'ingredient' && normalise(item.label).startsWith(ingredient))
        .map(item => ({...item, score:rank(normalise(item.label), ingredient)}));
    }
    return matches.sort((a, b) => a.score - b.score || a.label.localeCompare(b.label, 'en-GB'))
      .slice(0, 6);
  }

  // Match meaningful words independently, across the title, ingredients and tags.
  // Full matches are preferred. Related matches are used only when no full match
  // exists; the UI labels them explicitly instead of presenting them as exact.
  const stopWords=new Set(['a','an','the','and','with','for','of','please','recipe','recipes','meal','meals','i','want','to','make','cook','some','using']);
  const singular=w=>w.length>4&&w.endsWith('ies')?w.slice(0,-3)+'y':w.length>3&&w.endsWith('s')?w.slice(0,-1):w;
  const words=value=>normalise(String(value||'')).split(' ').filter(Boolean);
  const wordMatch=(term,word)=>singular(term)===singular(word)||(term.length>=3&&word.startsWith(term));
  function searchRecipes(recipes,input){
    const query=normalise(String(input||''));
    if(!query)return {matches:recipes.slice(),related:false};
    // Do not interpret an avoidance query as a positive ingredient search.
    // Explicit ingredient exclusions have their own persistent filter.
    if(/\b(?:without|excluding|avoid|no)\b/.test(query))return {matches:[],related:false,avoidance:true};
    const terms=[...new Set(words(query).filter(w=>!stopWords.has(w)))];
    if(!terms.length)return {matches:recipes.slice(),related:false};
    const ranked=[];
    for(const recipe of recipes){
      const title=words(recipe.title), context=words([recipe.category,recipe.mealType,...(recipe.tags||[])].join(' '));
      const ingredientRows=(recipe.ingredients||[]).map(([id,name])=>({id,words:words(id+' '+name)}));
      const desc=words(recipe.description);
      let found=0,score=0;
      for(const term of terms){
        const titleHit=title.some(w=>wordMatch(term,w));
        const ingredientHit=ingredientRows.some(row=>!(row.id===term+'-stock'&&!terms.includes('stock'))&&row.words.some(w=>wordMatch(term,w)));
        const contextHit=context.some(w=>wordMatch(term,w));
        const descriptionHit=desc.some(w=>wordMatch(term,w));
        if(titleHit||ingredientHit||contextHit||descriptionHit){found++;score+=titleHit?8:ingredientHit?5:contextHit?3:1;}
      }
      if(found)ranked.push({recipe,found,score:score+(normalise(recipe.title)===query?12:normalise(recipe.title).includes(query)?6:0)});
    }
    const all=ranked.filter(r=>r.found===terms.length);
    // At least two relevant words are required before offering partial results.
    const related=all.length===0&&terms.length>=2;
    const candidates=all.length?all:related?ranked.filter(r=>r.found>=Math.max(2,terms.length-1)):[];
    return {matches:candidates.sort((a,b)=>b.found-a.found||b.score-a.score).map(r=>r.recipe),related:related&&candidates.length>0};
  }

  // A dislike filter checks declared ingredients, not incidental mentions in
  // descriptions. Known compound foods such as standard pesto may contain
  // cheese, so they are conservatively excluded with the cheese group.
  const exclusionGroups = [
    ['group:cheese','Cheese (all types)', /\b(?:cheese|cheeses|cheddar|parmesan|feta|mozzarella|ricotta|halloumi|paneer|mascarpone|stilton|brie|camembert|gouda|edam|pecorino|gruyere|gorgonzola|wensleydale|leicester|pesto)\b/],
    ['group:onion','Onions (all types)', /\b(?:onion|onions|shallot|shallots)\b/],
    ['group:mushroom','Mushrooms (all types)', /\b(?:mushroom|mushrooms|portobello|shiitake)\b/],
    ['group:tomato','Tomatoes (all types)', /\b(?:tomato|tomatoes|passata|ketchup)\b/],
    ['group:chicken','Chicken (including stock)', /\bchicken\b/],
    ['group:egg','Eggs and egg products', /\b(?:egg|eggs|mayonnaise|mayo)\b/],
    ['group:fish','Fish (including fish sauce)', /\b(?:fish|cod|salmon|tuna|haddock|mackerel|anchovy|anchovies|sardine|sardines|trout|tilapia|pollock)\b/]
  ];
  const exclusionAlias = new Map();
  const canonicalExclusion = value => exclusionAlias.get(value) || value;
  const exclusionMatch = (recipe, exclusion) => {
    const group = exclusionGroups.find(([id]) => id === exclusion);
    if(group)return recipe.ingredients.some(([key,name])=>group[2].test(normalise(key+' '+name)));
    if(!exclusion.startsWith('ingredient:'))return false;
    const key=canonicalExclusion(exclusion);
    return recipe.ingredients.some(([id])=>canonicalExclusion('ingredient:'+id)===key);
  };
  function exclusionOptions(recipes){
    const ingredients=new Map();
    for(const recipe of recipes)for(const [id,name] of recipe.ingredients){
      if(!ingredients.has(id))ingredients.set(id, String(name).replace(/\s*\(optional\)\s*$/i,'').trim());
    }
    // Different stock IDs can display exactly the same ingredient name.
    // Retain one choice and match every ID behind that label.
    const byLabel=new Map();
    exclusionAlias.clear();
    for(const [id,label] of ingredients){
      const value='ingredient:'+id, key=normalise(label);
      if(!byLabel.has(key))byLabel.set(key,[value,label]);
      exclusionAlias.set(value,byLabel.get(key)[0]);
    }
    const specific=[...byLabel.values()].sort((a,b)=>a[1].localeCompare(b[1],'en-GB'));
    return [...exclusionGroups.map(([id,label])=>[id,label]),...specific];
  }
  function allowsRecipe(recipe,exclusions){
    return ![...exclusions].some(exclusion=>exclusionMatch(recipe,exclusion));
  }

  window.CookRecipeSearch = {searchRecipes,suggest,exclusionOptions,allowsRecipe,exclusionMatch,canonicalExclusion};
})();
