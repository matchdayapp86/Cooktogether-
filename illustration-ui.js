/* Shared action diagrams for preparation, cooking tasks and Cooking School.
 * Match a performed action, never an ingredient or a legacy skill tag alone.
 * Past participles (diced onion, crushed garlic) describe an already-prepared item.
 */
(() => {
  const catalog = window.COOK_ILLUSTRATIONS;
  // Only approved full-colour guides can appear; legacy SVG diagrams are intentionally hidden.
  const approvedImages = Object.freeze(Object.assign({"dice":"dice","garlic":"garlic-knife","pepper-dice":"pepper-dice","potato-prep":"potato-prep","carrot-slice":"carrot-slice","mushroom-slice":"mushroom-slice","chicken-cube":"chicken-cube","beef-strips":"beef-strips","potato-wedges":"potato-wedges","broccoli-florets":"broccoli-florets"}, window.COOK_ILLUSTRATION_IMAGES||{}));
  const actionImages = Object.freeze(window.COOK_ILLUSTRATION_ACTION_IMAGES || {});
  const stageLabels = window.COOK_ILLUSTRATION_STAGE_LABELS || {};
  const graterKeys = new Set(['grate','ginger-grate','carrot-grate','cucumber-grate','courgette-grate','garlic-grate','onion-grate','apple-grate','citrus-zest']);
  const otherKeys = new Set(['garlic','pepper-prep','whisk','fold','knead','avocado-prep','chicken-shred-cooked','cucumber-ribbons','boiled-egg-peel','cream-butter-sugar','line-baking-tin','rub-butter-into-flour','peel-carrot','citrus-juice','rice-rinse','garlic-press','garlic-peel','courgette-boats','mozzarella-tear','banana-mash','meatball-shape','apricot-halves']);
  const isKnifeCut = key => !graterKeys.has(key) && !otherKeys.has(key);
  const toolGuidance = key => graterKeys.has(key) ? 'Keep the grater steady and stop before your fingers approach the holes.' : isKnifeCut(key) ? 'Keep the board steady. Curl the thumb and fingertips of your guiding hand back behind your knuckles. Keep the blade away from your fingertips.' : '';

  const imageSrc = key => key !== 'beans-drain-rinse' && approvedImages[key] ? `assets/techniques/${approvedImages[key]}.webp` : null;
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function select(instruction, context = {}) {
    const text = String(instruction || '').toLowerCase().replace(/[’']/g, "'");
    // Split into local clauses so "dice cucumber; add onion" cannot imply dicing onion.
    const clauses = text.split(/[.;]|\bthen\b/).map(s => s.trim());
    const found = [];
    const add = key => { if (catalog[key] && !found.includes(key)) found.push(key); };
    for (const clause of clauses) {
      const ingredient = context.ingredient || '';
      const onion = /\bonions?\b/.test(clause) || /onion/.test(ingredient);
      const spring = /spring[- ]onions?/.test(clause + ' ' + ingredient);
      // A prep note can omit the ingredient name because it labels that ingredient.
      const near = (verb, food) => new RegExp('\\b(?:' + verb + ')\\b(?:\\s+(?:the|a|an|each|both|red|white|brown|peeled|washed|raw|sweet|finely|thinly|evenly|half|of|two|one|eight|diced|sliced|chopped|into|small|even|bite-size|chunks|pieces|and|or|crush|dice|slice|cut|grate|peel|trim|halve|quarters?))*\\s+(?:' + food + ')\\b').test(clause);
      const prepVerb = /\b(?:dice|chop|slice|cut|grate|quarter)\b/.test(clause);
      if (onion && prepVerb) {
        const direct = verb => near(verb, '(?:spring[- ]|red |white |brown )?onions?') || (/onion/.test(ingredient) && new RegExp('\\b(?:'+verb+')\\b').test(clause));
        if (spring && (direct('slice|chop|trim') || /\bslice\b[^.;]{0,50}\band spring onions/.test(clause))) add('spring-onion');
        else if (!spring) {
          if (direct('grate') || /\bgrate (?:or finely mince )?(?:the )?(?:red )?onion/.test(clause)) add('grate');
          else if ((direct('quarter') || /\b(?:cut|slice)\b[^.;]{0,35}\bwedges\b/.test(clause)) && onion) add('onion-wedges');
          else if (direct('dice|chop|mince')) add('dice');
          else if (direct('slice') || /\bslice (?:peppers|them) and (?:the )?(?:red )?onion/.test(clause)) add('slice-onion');
          // "Peel the red onions and cut into eight wedges each."
          else if (/onion/.test(ingredient) && /\bwedges\b/.test(clause)) add('onion-wedges');
        }
      }
      if ((near('crush', 'garlic') || (/garlic/.test(ingredient) && /\bcrush\b/.test(clause))) && !/\bgarlic press\b|\bpress(?:ed|ing)?\b/.test(clause)) add('garlic');
      else if (near('chop|mince', 'garlic') || (/garlic/.test(ingredient) && /\b(?:chop|mince)\b/.test(clause))) add('garlic-chop');
      if (near('grate', '(?:fresh )?ginger|cheddar|cheese|apple') || (!onion && !/garlic/.test(ingredient) && ingredient && /\bgrate\b/.test(clause))) add('grate');
      const pepper = /\bpeppers?\b/.test(clause) || /pepper/.test(ingredient) && !/black|white|ground/.test(ingredient);
      const pepperAction=near('halve|deseed|de-seed|slice|dice|cut|chop', 'peppers?') || /pepper/.test(ingredient) && /\b(?:halve|deseed|de-seed|slice|dice|cut|chop)\b/.test(clause);
      if (pepper && pepperAction && !/jarred|in a jar|roasted peppers/.test(clause+' '+ingredient) && /\b(?:deseed|de-seed|slice|dice|cut)\b/.test(clause) && !/\b(?:peppercorn|season)\b/.test(clause)) {
        if (near('dice', 'peppers?') || /pepper/.test(ingredient) && /\bdice\b/.test(clause)) add('pepper-dice');
        else if (/\b(?:slice|strips)\b/.test(clause) && (near('slice|deseed|de-seed|cut', 'peppers?') || /pepper/.test(ingredient))) add('pepper-strips');
        else if (/\b(?:dice|chop|chunks|cubes)\b/.test(clause)) add('pepper-dice');
        else add('pepper-prep');
      }

      // Newly illustrated prep actions. Only match a performed action, never "add sliced carrot".
      if (near('slice', 'carrots?') || (near('cut', 'carrots?') && /\b(?:rounds?|slices?)\b/.test(clause)) || (/carrots?/.test(ingredient) && /\bslice\b|\bcut\b[^.;]{0,35}\brounds?\b/.test(clause))) add('carrot-slice');
      if (near('slice', 'mushrooms?') || (/mushrooms?/.test(ingredient) && /\bslice\b/.test(clause))) add('mushroom-slice');
      const chickenIngredient = /\bchicken\b/.test(ingredient) && !/stock|powder|gravy|sauce/.test(ingredient);
      const chickenPieces = /\b(?:cubes?|chunks?|pieces?|bite.size)\b/.test(clause);
      const rawChicken = /\bchicken\b/.test(clause) || chickenIngredient;
      if (rawChicken && !/\b(?:cooked|pre-cooked|leftover|shredded)\b/.test(clause+' '+ingredient) &&
        (near('cube|dice', 'chicken(?: breasts?| fillets?| thighs?)?') ||
        (near('cut|chop', 'chicken(?: breasts?| fillets?| thighs?)?') && chickenPieces) ||
        (chickenIngredient && (/\b(?:cube|dice)\b/.test(clause) || /\bcut\b[^.;]{0,45}\binto\b/.test(clause) && chickenPieces)))) add('chicken-cube');
      const beef = /\b(?:beef|steaks?|sirloin)\b/.test(clause+' '+ingredient);
      if (beef && !/\b(?:cooked|leftover|pre-cooked)\b/.test(clause+' '+ingredient) &&
        ((near('slice|cut', '(?:beef|steaks?|sirloin)(?: steaks?)?') && /\b(?:strips?|thinly|grain)\b/.test(clause)) ||
        (/(?:beef|steak|sirloin)/.test(ingredient) && /\b(?:slice|cut)\b/.test(clause) && /\b(?:strips?|grain|thinly)\b/.test(clause)))) add('beef-strips');
      if ((near('cut|separate', 'broccoli') && /\bflorets?\b/.test(clause)) ||
        (/broccoli/.test(ingredient) && /\b(?:cut|separate)\b[^.;]{0,45}\bflorets?\b/.test(clause))) add('broccoli-florets');
      const potato = /\bpotatoes\b/.test(clause) || /potato/.test(ingredient);
      const potatoCut=near('cube|cut|chop', 'potatoes') || /potato/.test(ingredient) && /\b(?:cube|cut|chop)\b/.test(clause) || /\bpotatoes(?: and|,)? cut (?:them |into |evenly)/.test(clause);
      if (potato && potatoCut && !/\b(?:slice|slices|wedges|batons|rounds)\b/.test(clause)) add('potato-prep');
      if (potato && /\bwedges?\b/.test(clause) && (near('cut|slice', 'potatoes?') || (/potato/.test(ingredient) && /\b(?:cut|slice)\b/.test(clause)))) add('potato-wedges');
      if (near('boil', '(?:sliced )?potatoes') || potato && /\bboil\b/.test(clause) && !/\bdo not boil\b/.test(clause)) add('potato-boil');
      if (/\b(?:cook|boil) (?:the )?(?:dried |dry )?(?:pasta|spaghetti|penne|tagliatelle|linguine)\b|\badd (?:the )?(?:weighed )?(?:dried|dry) pasta\b/.test(clause) && !/\b(?:cooked|drained) (?:pasta|spaghetti)\b/.test(clause)) add('pasta');
      if (/\b(?:cook|soak|boil|prepare)\b[^.;]{0,35}\bnoodles\b/.test(clause) && !/\bcooked noodles\b/.test(clause)) add('noodles');
      if (/\bcook (?:the )?(?:plain |basmati |brown |white )?rice\b/.test(clause) && /pack/.test(clause) && !/noodles|risotto|paella|biryani/.test(clause)) add('rice');
      if (/\bdrain\b/.test(clause) && !/\b(?:beans|chickpeas|tinned|canned|lentils|tuna|tofu|jarred|mushroom|mushrooms|peppers)\b/.test(clause) && (/hot water|colander|pasta|spaghetti|noodles|potato|steam-dry|broccoli/.test(clause) || context.skills?.includes('drain'))) add('drain');
      if (/(?:^|,|\band\b)\s*(?:then\s+)?mash\b/.test(clause) && !/banana|chickpea|beans/.test(text)) add('mash');
      if (near('soften|fry|cook', 'onions?|carrots?|peppers?|vegetables?') && !/stir-fry|deeply golden/.test(clause) && !/\b(?:raw|chicken|beef|pork|lamb)\b/.test(clause)) add('soften');
      if (/\bbrown\b[^.;]{0,30}\b(?:mince|beef|lamb|meat)\b/.test(clause) && !/\bbrown (?:rice|sugar)\b/.test(clause)) add(/mince/.test(clause) ? 'brown-mince' : 'brown-pieces');
      if (near('brown|fry', 'mushrooms') && /brown|golden|evaporat/.test(clause)) add('mushrooms');
      if (/\b(?:bring|keep|lower|reduce|simmer)\b/.test(clause) && /\bsimmer\b/.test(clause) && !/\b(?:if|extra time)\b/.test(clause)) add('simmer');
      if (/\breduce\b/.test(clause) && /sauce|liquid|glossy|thicken|uncovered/.test(clause) && !/reduce (?:the )?heat/.test(clause)) add('reduce');
      if (/\b(?:stir|cook|add)\b/.test(clause) && /\bflour\b/.test(clause) && /\b(?:butter|roux|paste)\b/.test(clause)) add('roux');
      if (/\b(?:whisk|add|pour)\b/.test(clause) && /\b(?:milk|stock)\b/.test(clause) && /\b(?:gradually|splash|roux|little at a time)\b/.test(clause) && /\bwhisk\b/.test(text) && !/eggs|dough|batter/.test(text)) add('milk-sauce');
      if (/\b(?:add|stir|wilt)\b/.test(clause) && /\bspinach\b/.test(clause) && /\bwilt(?:s|ed)?\b/.test(clause)) add('spinach');
      if (/\bwhisk\b/.test(clause) && !found.includes('milk-sauce') && !/cream cheese|electric whisk|roux|sauce portion|saucepan/.test(clause)) add('whisk');
      if (/\bfold\b/.test(clause) && /flour|mixture|batter|egg whites/.test(clause) && !/pastry|wrap|tortilla/.test(clause)) add('fold');
      if (/\bknead\b/.test(clause) && !/\b(?:not|avoid|don't) knead\b/.test(clause) && !/scone|soda/.test(clause)) add('knead');
      if (/\b(?:probe|thermometer)\b/.test(clause) && /\b(?:use|insert|check)\b/.test(clause)) add('probe');
      if (/\b(?:bake|roast)\b/.test(clause) && !/\b(?:before|if|until ready to) (?:you )?(?:bake|roast)\b/.test(clause)) add('roast');
    }
    // Reviewed continuations: the food or performed action is named in the preceding task.
    const continuations={
      'shepherds-pie:5':['brown-mince'],'shepherds-pie:6':['brown-mince'],'shepherds-pie:8':['mash'],'shepherds-pie:9':['soften'],
      'creamy-chicken-mushroom:0':['potato-prep','potato-boil'],
      'mushroom-risotto:2':['soften'],'sausage-gnocchi:2':['soften'],
      'beef-sesame-rice:4':['brown-mince'],
      'broccoli-cheddar-pasta-bake:4':['roux'],
      'fish-pie-cheddar-mash:5':['roux','milk-sauce'],
      'broccoli-cheddar-pasta-bake:5':['milk-sauce'],
      'breakfast-lemon-pancakes:1':['whisk']
    };
    const explicit=continuations[context.recipeId+':'+context.taskIndex];
    if(explicit)return explicit;
    // Authored continuation: this task manages the potato pan started immediately before it.
    if (context.recipeId === 'shepherds-pie' && context.taskIndex === 3) return ['potato-boil'];
    return found;
  }
  // Original atlas panel numbers are unrelated to recipe task numbers.
  // Cover only their measured corner badges in the UI, preserving source artwork.
  // Coordinates are percentages of each 512px square asset, so zoom stays aligned.
  const atlasBadges = {
  "apple-slice": [
    3.3203,
    3.7109,
    16.0156,
    15.625,
    "#fdf7e7"
  ],
  "avocado-prep": [
    4.4922,
    3.7109,
    16.2109,
    15.8203,
    "#fdf7e7"
  ],
  "banana-slice": [
    3.9062,
    2.9297,
    16.0156,
    15.2344,
    "#fdf7e7"
  ],
  "butternut-squash": [
    3.7109,
    3.7109,
    15.4297,
    15.2344,
    "#fdf7e7"
  ],
  "cauliflower-florets": [
    4.1016,
    2.7344,
    16.0156,
    15.0391,
    "#fdf7e7"
  ],
  "celery-prep": [
    5.2734,
    4.1016,
    15.4297,
    14.8438,
    "#fdf7e7"
  ],
  "chicken-shred-cooked": [
    2.3438,
    2.7344,
    15.8203,
    15.2344,
    "#fdf7e7"
  ],
  "courgette-dice": [
    3.3203,
    3.9062,
    15.8203,
    15.0391,
    "#fdf7e7"
  ],
  "dice-mushrooms": [
    4.1016,
    4.2969,
    15.4297,
    15.4297,
    "#fdf6e7"
  ],
  "herbs-chop": [
    3.9062,
    3.7109,
    15.625,
    15.8203,
    "#fdf7e7"
  ],
  "leafy-greens-shred": [
    3.7109,
    3.7109,
    15.4297,
    15.0391,
    "#fdf7e7"
  ],
  "leeks-prep": [
    3.9062,
    3.7109,
    15.8203,
    15.8203,
    "#fdf7e7"
  ],
  "onion-wedges": [
    3.7109,
    4.2969,
    15.625,
    15.4297,
    "#fdf7e7"
  ],
  "potato-slices": [
    3.9062,
    3.7109,
    15.8203,
    15.8203,
    "#fdf7e7"
  ],
  "slice-carrot-rounds": [
    4.1016,
    4.2969,
    15.625,
    15.4297,
    "#fdf7e6"
  ]
};
  function renderImage(key, lazy = false, resultOnly = false, actionOverride = null) {
    const info = catalog[key], sequence = actionImages[key] || [], action = !resultOnly && (actionOverride || sequence[sequence.length - 1]), badge = action ? null : atlasBadges[approvedImages[key]];
    const style = badge ? ` style="--badge-left:${badge[0]}%;--badge-top:${badge[1]}%;--badge-width:${badge[2]}%;--badge-height:${badge[3]}%;--badge-paper:${badge[4]}"` : '';
    return `<span class="illustration-art${badge ? ' illustration-art-no-number' : ''}"${style}><img src="${action ? `assets/techniques/${action}.webp` : imageSrc(key)}" width="900" height="900" alt="${escape(action ? (stageLabels[action] || info.title + ': illustrated preparation technique') : approvedImages[key]?.endsWith('-realistic') ? info.title + ': preparation reference and finished result' : info.steps.join('. '))}"${lazy ? ' loading="lazy"' : ''}></span>`;
  }
  function render(keys) {
    const valid = [...new Set(keys)].filter(k => catalog[k] && imageSrc(k));
    if (!valid.length) return '';
    return `<aside class="action-illustrations" aria-label="Illustrated actions">${valid.map(key => {
      const info = catalog[key];
      const stages=actionImages[key]||[];
      if(stages.length>1) return `<button type="button" class="action-illustration action-sequence" data-illustration="${key}" aria-label="Enlarge: ${escape(info.title)}" aria-haspopup="dialog"><span class="action-sequence-title">${escape(info.title)}</span><span class="action-sequence-grid">${stages.map((asset,i)=>`<span class="action-sequence-stage">${renderImage(key,true,false,asset)}<span>${i+1}. ${escape(stageLabels[asset]||info.steps[Math.min(i,info.steps.length-1)])}</span></span>`).join('')}</span><small>Tap for full guide and finished result ↗</small></button>`;
      return `<button type="button" class="action-illustration" data-illustration="${key}" aria-label="Enlarge: ${escape(info.title)}" aria-haspopup="dialog">${renderImage(key, true)}<span>${escape(info.title)}</span><small>Tap for full guide ↗</small></button>`;
    }).join('')}</aside>`;
  }
  let opener;
  function enlarge(key, button) {
    const info = catalog[key];
    if (!info || !imageSrc(key)) return;
    let dialog = document.getElementById('illustration-dialog');
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = 'illustration-dialog';
      dialog.className = 'illustration-dialog';
      dialog.setAttribute('aria-labelledby', 'illustration-title');
      document.body.append(dialog);
      dialog.addEventListener('click', event => { if (event.target === dialog || event.target.closest('[data-close-illustration]')) dialog.close(); });
      dialog.addEventListener('close', () => { opener?.focus({preventScroll: true}); });
      dialog.addEventListener('keydown', event => {
        if (event.key === 'Tab') {
          event.preventDefault();
          dialog.querySelector('[data-close-illustration]').focus();
        }
      });
    }
    opener = button;
    dialog.innerHTML = `<header><h2 id="illustration-title">${escape(info.title)}</h2><button type="button" data-close-illustration aria-label="Close illustration" autofocus>×</button></header>${actionImages[key]?.length && toolGuidance(key) ? `<p>${toolGuidance(key)}</p>` : ''}${actionImages[key]?.length ? actionImages[key].map((asset,i)=>`${actionImages[key].length > 1 ? `<h3>${escape(stageLabels[asset] || (key === 'ginger-grate' ? (i === 0 ? 'Peel with a teaspoon' : 'Grate the ginger') : (i === 0 ? 'Make the first cuts' : 'Continue the cut')))}</h3>` : ''}${renderImage(key,false,false,asset)}`).join('') : renderImage(key)}<ol>${info.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol><p>${escape(info.note)}</p>${actionImages[key]?.length ? `<h3>${isKnifeCut(key) ? 'Finished cut' : 'Finished result'}</h3>${renderImage(key,false,true)}` : ""}<small>Visual guide. Follow the recipe’s exact instructions, quantities and doneness checks.</small>`;
    dialog.showModal();
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-illustration]');
    if (button) enlarge(button.dataset.illustration, button);
  });
  window.CookIllustrations = {select, render, catalog, imageSrc};
})();
