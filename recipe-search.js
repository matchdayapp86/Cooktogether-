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

  window.CookRecipeSearch = {suggest};
})();
