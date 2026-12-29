const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const app = read('index.html');
const site = 'https://matchdayapp86.github.io/Cooktogether-/';
const brand = 'It’s Cooking Simple';
const escape = value => String(value ?? '').replace(/[&<>"']/g, character =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[character]));
const scriptJson = value => JSON.stringify(value).replace(/</g, '\\u003c');
const cookbook = vm.createContext({window:{}});
for (const file of ['recipe-catalogue.js', 'breakfast-options.js', 'recipe-methods.js', 'recipes-november.js', 'meat-recipes.js', 'sunday-roasts.js', 'accompaniments.js', 'everyday-meals.js', 'from-scratch-recipes.js', 'breakfast-lunch-options.js', 'cooking-time-audit.js', 'recipe-page-data.js']) {
  vm.runInContext(read(file), cookbook, {filename:file});
}

const {COOK_RECIPES:recipes, COOK_LEGACY_RECIPES:legacy, CookRecipePageData:data} = cookbook.window;
const cookbookUrl = site + 'recipes/';
const recipeUrl = recipe => cookbookUrl + recipe.id + '/';
const check = process.argv.includes('--check');
const stale = [];

function output(name, markup) {
  const destination = path.join(root, name);
  if (check) {
    if (!fs.existsSync(destination) || fs.readFileSync(destination, 'utf8') !== markup) stale.push(name);
    return;
  }
  fs.mkdirSync(path.dirname(destination), {recursive:true});
  fs.writeFileSync(destination, markup);
}

function page({title, description, canonical, base, body, main, photo, schema, noindex}) {
  const metadata = [
    '<link rel="canonical" href="'+escape(canonical)+'">',
    '<meta property="og:type" content="'+(body.startsWith('data-recipe-id')?'article':'website')+'">',
    '<meta property="og:site_name" content="'+escape(brand)+'">',
    '<meta property="og:title" content="'+escape(title)+'">',
    '<meta property="og:description" content="'+escape(description)+'">',
    '<meta property="og:url" content="'+escape(canonical)+'">'
  ];
  if (photo) metadata.push('<meta property="og:image" content="'+escape(site+photo)+'">');
  if (schema) metadata.push('<script type="application/ld+json">'+scriptJson(schema)+'</script>');
  if (noindex) metadata.push('<meta name="robots" content="noindex">');

  return app
    .replace('<base href="./">', '<base href="'+base+'">')
    .replace(/<title>[^<]*<\/title>/, () => '<title>'+escape(title)+'</title>')
    .replace(/<meta name="description"[^>]*>/, () => '<meta name="description" content="'+escape(description)+'">')
    .replace('</head>', () => metadata.join('\n')+'\n</head>')
    .replace('<body>', '<body '+body+'>')
    .replace('<main id="app" tabindex="-1"></main>', () => '<main id="app" tabindex="-1">\n'+main+'\n</main>');
}

function recipePage(recipe, savedOnly) {
  const photo = data.localRecipePhoto(recipe.id);
  const generated = data.generatedRecipePhoto(recipe.id);
  if (photo && !fs.existsSync(path.join(root, photo.split(/[?#]/, 1)[0]))) throw new Error('Missing recipe photo: '+photo);
  const ingredients = recipe.ingredients.map(i => {
    const amount = data.recipeItemAmount(recipe,i,recipe.servings);
    return data.onionWeights.has(i[0]) && /onions?$/.test(amount) ? amount : amount+' '+i[1];
  });
  const ingredientMarkup = recipe.ingredients.map(i =>
    '<li><strong>'+escape(i[1])+'</strong> · '+escape(data.recipeItemAmount(recipe,i,recipe.servings))+'</li>').join('\n');
  const method = recipe.steps.map(step => {
    const alternative = data.thermometerAlternative(recipe,step);
    const note = alternative
      ? '<div class="beginner-check thermometer-alternative"><strong>No food thermometer?</strong><p>'+escape(alternative)+'</p><a href="'+escape(data.cookingSafetyUrl)+'">Food Standards Agency cooking guidance</a></div>'
      : '';
    return '<li>'+escape(step)+note+'</li>';
  }).join('\n');
  const description = recipe.title+'. '+recipe.description;
  const schema = photo && !savedOnly ? {
    '@context':'https://schema.org',
    '@type':'Recipe',
    'name':recipe.title,
    'description':recipe.description,
    'image':[site+photo],
    'totalTime':'PT'+recipe.time+'M',
    'recipeYield':recipe.servings+' portions',
    'recipeCategory':recipe.mealType,
    'recipeIngredient':ingredients,
    'recipeInstructions':recipe.steps.map(text => ({'@type':'HowToStep',text}))
  } : null;

  return page({
    title:recipe.title+' recipe | '+brand, description, canonical:recipeUrl(recipe),
    base:'../../', body:'data-recipe-id="'+escape(recipe.id)+'"', photo, schema, noindex:savedOnly,
    main:`<article class="recipe-detail" aria-labelledby="recipe-title">
<a class="recipe-back" href="recipes/">← Back to recipes</a>
<header class="recipe-detail-header">
<p class="eyebrow">${escape(recipe.mealType)} · ${escape(recipe.category)}</p>
<h1 id="recipe-title">${escape(recipe.title)}</h1>
${recipe.withdrawn?'<p class="notice">This recipe has been withdrawn from the catalogue.</p>':''}
<p>${escape(recipe.description)}</p>
${photo ? (generated ? '<figure style="margin:0">' : '') +
  '<img class="recipe-detail-photo" src="'+escape(photo)+'" alt="'+escape(recipe.title)+'" '+
  (generated ? 'width="768" height="512">' : 'width="465" height="260">')+
  (generated ? '<figcaption><small>'+escape(data.generatedPhotoNote)+'</small></figcaption></figure>' : '') : ''}
</header>
<p>${escape(recipe.durationLabel || recipe.time+' minutes')} · ${recipe.servings} portions</p>
${recipe.batchNote?'<p>'+escape(recipe.batchNote)+'</p>':''}
<div class="modal-cols recipe-detail-cols">
<section><h2>Ingredients</h2><ul class="ingredients-list">
${ingredientMarkup}
</ul></section>
<section><h2>How to make it</h2><ol class="steps-list">
${method}
</ol></section>
</div>
</article>`
  });
}

const ids = new Set();
for (const recipe of [...recipes, ...legacy]) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(recipe.id) || ids.has(recipe.id)) throw new Error('Invalid recipe id: '+recipe.id);
  ids.add(recipe.id);
  output('recipes/'+recipe.id+'/index.html', recipePage(recipe, !recipes.includes(recipe)));
}

const links = [...recipes].sort((a,b) => a.title.localeCompare(b.title,'en-GB')).map(recipe =>
  '<li><a href="recipes/'+escape(recipe.id)+'/">'+escape(recipe.title)+'</a></li>').join('\n');
output('recipes/index.html', page({
  title:'Easy recipes and cooking guides | '+brand,
  description:'Browse '+recipes.length+' family recipes with ingredients and step-by-step cooking instructions.',
  canonical:cookbookUrl, base:'../', body:'data-app-page="recipes"',
  main:'<h1>Find a recipe</h1>\n<ul class="recipe-index-list">\n'+links+'\n</ul>'
}));
const sitemapUrls = [site, cookbookUrl, ...recipes.map(recipeUrl)];
output('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  sitemapUrls.map(url=>'<url><loc>'+escape(url)+'</loc></url>').join('\n')+'\n</urlset>\n');
if (stale.length) {
  console.error('Run node scripts/build-recipe-pages.cjs to update '+stale.length+' generated files.');
  process.exitCode = 1;
} else {
  console.log((check?'Checked ':'Built ')+recipes.length+' public recipe pages and '+legacy.length+' saved-only pages.');
}
