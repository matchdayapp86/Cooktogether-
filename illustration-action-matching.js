/* Action-specific CookTogether illustrations, 2026-11-17.
 * Called after the original matcher so existing tested recipes keep working.
 * Never infer that an already-prepared ingredient needs another prep lesson.
 */
(() => {
  'use strict';
  const illustrations = window.CookIllustrations;
  if (!illustrations) throw new Error('CookIllustrations must be loaded first');
  const original = illustrations.select;
  const has = (t, pattern) => new RegExp('\\b(?:' + pattern + ')\\b').test(t);
  const prepared = /\b(?:already|pre[- ]?cut|pre[- ]?diced|pre[- ]?sliced|ready[- ]?chopped)\b/;
  const connectors = '(?:the|a|an|each|both|fresh|finely|thinly|evenly|peeled|washed|raw|firm|extra-firm|cooked|red|white|brown|large|small|whole|two|one|some|the|more|of|into|in|our|your|your prepared)';
  const perform = (clause, ingredient, verb, food) => {
    const named = new RegExp('\\b(?:' + verb + ')\\b(?:\\s+' + connectors + ')*\\s+(?:' + food + ')\\b').test(clause);
    const scoped = ingredient && has(ingredient,food) && has(clause,verb);
    return Boolean(named || scoped);
  };
  illustrations.select = function selectApproved(instruction, context={}) {
    const text = String(instruction || '').toLowerCase().replace(/[’']/g,"'");
    const ingredient = String(context.ingredient || '').toLowerCase();
    const old = [...original(instruction,context)];
    const remove = key => {const i=old.indexOf(key);if(i>=0)old.splice(i,1);};
    // The newly-approved 'grate' card shows cheese on a box grater, NOT ginger, apple or onion.
    if (!has(text+' '+ingredient,'cheddar|cheese|parmesan|mozzarella')) remove('grate');
    const keys = [...old];
    const add = key => {if(illustrations.catalog[key]&&!keys.includes(key))keys.push(key);};
    const drop = key => {const i=keys.indexOf(key);if(i>=0)keys.splice(i,1);};
    for(const clause of text.split(/[.;]|\bthen\b/).map(x=>x.trim())) {
      if (!clause || prepared.test(clause.slice(0,12))) continue;
      const act=(verb,food)=>perform(clause,ingredient,verb,food);
      const named=food=>has(clause+' '+ingredient,food);
      const fmt=pattern=>has(clause,pattern);
      // Carrot: choose ONE picture for dice, batons, rounds or simply peeling.
      if (act('baton','carrots?') && !/\b(?:add|use|serve|mix|toss)\b/.test(clause.slice(0,12))) {add('carrot-batons');drop('carrot-slice');}
      if (act('dice|cube','carrots?') || (act('cut|chop','carrots?')&&fmt('dice|diced|cubes?'))) {add('carrot-dice');drop('carrot-slice');}
      else if(act('cut|slice|make','carrots?')&&fmt('batons?|sticks|matchsticks')) {add('carrot-batons');drop('carrot-slice');}
      else if(act('peel','carrots?')&&!fmt('dice|diced|cube|cubes|slice|batons?|sticks|matchsticks')) add('peel-carrot');
      if (act('grate','(?:fresh )?ginger')&&!fmt('ginger paste|ground ginger')) add('ginger-grate');
      if(act('chop|slice','(?:fresh )?(?:herbs?|parsley|coriander|cilantro|mint|basil|dill|chives)') && !has(clause+' '+ingredient,'dried|powdered')) add('herbs-chop');
      if(act('slice|chop|cut|prepare','leeks?') && !has(clause+' '+ingredient,'already cooked')) add('leeks-prep');
      if (act('cut|slice|chop','potato(?:es)?') && fmt('sticks?|batons?|chips')) {
        drop('potato-prep');
        add('potato-sticks');
      }
      if (act('dice|cube','potato(?:es)?')) add('potato-prep');
      if (act('cut','mushrooms?') && fmt('slices?|rounds?')) add('mushroom-slice');
      if (act('break|divide','broccoli') && fmt('florets?')) add('broccoli-florets');
      if(act('slice|cut','potato(?:es)?') && fmt('slices?|rounds?')&&!fmt('wedges?|cubes?|batons?')) add('potato-slices');
      if(act('dice|cube','aubergines?|eggplants?')||(act('cut','aubergines?|eggplants?')&&fmt('cubes?|chunks?'))) add('aubergine-cube');
      if (act('drain|rinse','(?:canned |tinned )?(?:beans?|chickpeas?|cannellini|kidney beans?|black beans?)') && !fmt('dried|uncooked|raw')) add('beans-drain-rinse');
      if(act('peel|cube|dice|cut|prepare','(?:butternut )?squash') && !fmt('roasted|cooked')) add('butternut-squash');
      if(act('cut|separate|break','cauliflower')&&fmt('florets?')) add('cauliflower-florets');
      const chickenCut = act('slice|cut','chicken(?: breasts?| fillets?| thighs?)?');
      const cookedChicken = has(clause+' '+ingredient,'cooked|leftover|pre-cooked') && !fmt('uncooked|raw');
      if (chickenCut && fmt('strips?') && !fmt('cubes?|dice|diced') && !cookedChicken) add('chicken-strips');
      if(act('cut|slice','courgettes?|zucchinis?')&&fmt('half.moons?|semi.circles?')) add('courgette-half-moons');
      else if(act('dice|cube','courgettes?|zucchinis?')||(act('cut|chop','courgettes?|zucchinis?')&&fmt('cubes?|diced'))) add('courgette-dice');
      if(act('slice|cut','halloumi')) add('halloumi-slice');
      if((act('dice|cube','(?:firm |extra.firm )?tofu')||(act('cut','(?:firm |extra.firm )?tofu')&&fmt('cubes?|chunks?')))&&!has(clause+' '+ingredient,'silken'))add('tofu-cube');
      if((act('dice|chop','(?:fresh |large |cherry )?tomato(?:es)?')||(act('cut','tomato(?:es)?')&&fmt('cubes?|dice')))&&!has(clause+' '+ingredient,'tinned|canned|passata')) add('tomato-dice');
      else if(act('halve|cut','cherry tomato(?:es)?')&&fmt('half|halves|halve')) add('cherry-tomatoes-halved');
      else if(act('cut|slice','(?:fresh |large )?tomato(?:es)?')&&fmt('wedges?'))add('tomato-wedges');
      else if(act('slice|cut','tomato(?:es)?')&&fmt('slice|slices?|rounds?')&&!fmt('wedges?|cubes?|diced|cherry'))add('tomato-slice');
      if(act('dice|cube','apples?')||(act('cut','apples?')&&fmt('cubes?|dice')))add('apple-dice');
      else if(act('slice|cut','apples?')&&fmt('slices?|wedges?')) add('apple-slice');
      if(act('prepare|halve|slice|cut|peel','avocados?')&&!prepared.test(clause))add('avocado-prep');
      if(act('slice|cut','bananas?')&&fmt('slice|slices?|rounds?'))add('banana-slice');
      if(act('dice|chop|slice|cut|trim|prepare','celery')&&!has(clause+' '+ingredient,'celery seed|celery salt|celery powder'))add('celery-prep');
      if(act('shred|slice|cut','(?:leafy )?(?:greens?|cabbage|kale|collards?)')&&fmt('shred|thin strips?|finely slice'))add('leafy-greens-shred');
      if(act('shred|pull','(?:fully )?(?:cooked |roast |poached )?chicken')&&!has(clause+' '+ingredient,'raw|uncooked'))add('chicken-shred-cooked');
      if(act('make|peel|slice|cut|shave','cucumbers?')&&fmt('ribbons?'))add('cucumber-ribbons');
      else if(act('dice|cube','cucumbers?')||(act('cut','cucumbers?')&&fmt('cubes?|diced')))add('cucumber-dice');
      else if(act('quarter|cut','cucumbers?')&&fmt('quarter|quarters?|quarter.circles?'))add('cucumber-quarter');
      if(act('peel','(?:boiled |hard.boiled )?eggs?')&&has(clause+' '+ingredient,'boiled|hard.boiled'))add('boiled-egg-peel');
      if(/\bcream\b[^.;]{0,35}\b(?:butter|sugar)\b/.test(clause)||/\bbeat\b[^.;]{0,35}\bbutter\b[^.;]{0,35}\bsugar\b/.test(clause)&&fmt('pale|fluffy'))add('cream-butter-sugar');
      if(/\brub\b[^.;]{0,25}\bbutter\b[^.;]{0,35}\b(?:into|with)\b[^.;]{0,12}\bflour\b/.test(clause))add('rub-butter-into-flour');
      if(/\bline\b[^.;]{0,32}\b(?:baking |cake |loaf |muffin )?tins?\b/.test(clause)||/\bline\b[^.;]{0,25}\b(?:tray|tin|pan)\b[^.;]{0,25}\b(?:parchment|baking paper|greaseproof)\b/.test(clause))add('line-baking-tin');
      if(act('dice|chop','mushrooms?')||(act('cut','mushrooms?')&&fmt('dice|cubes?|small pieces'))){add('dice-mushrooms');drop('mushroom-slice');}
      if(act('cube|dice','paneer|feta')||(act('cut','paneer|feta')&&fmt('cubes?|dice')))add('cube-paneer-or-feta');
    }
    // Final shape checks use the complete instruction because "deseed; cut into
    // squares" and "slice lengthways; cut into matchsticks" span clauses.
    const isPepper = /\b(?:bell |mixed |red |green |yellow )?peppers?\b/.test(text+' '+ingredient)
      && !/\b(?:black pepper|white pepper|peppercorn|jarred|roasted peppers|chilli peppers?)\b/.test(ingredient);
    const pepperShape = /\b(?:dice|diced|cubes?|squares?|chunks?|pieces)\b/;
    if (isPepper && (has(ingredient,'peppers?') || /\b(?:dice|chop|cut|deseed|halve)\b[^.;]{0,45}\bpeppers?\b/.test(text))
        && /\b(?:dice|chop|cut|slice)\b/.test(text) && !/\b(?:jarred|roasted peppers|season with pepper|salt and pepper)\b/.test(text)) {
      // Require the shape in the same pepper clause (or a scoped prep note).
      const pepperClause = ingredient && has(ingredient,'peppers?') ? text :
        text.split(/[.;]|, (?=(?:finely |thinly |peel |crush |dice |slice |chop ))/).find(c=>has(c,'peppers?'))||'';
      if (pepperShape.test(pepperClause) && !/\b(?:half|halves|quarters?|wedges?|strips?)\b/.test(pepperClause.replace(/\bhalve\b/g,''))) {
        drop('pepper-prep');drop('pepper-strips');add('pepper-dice');
      }
    }
    const carrot = has(text+' '+ingredient,'carrots?');
    if (carrot && /\b(?:slice|cut|chop)\b/.test(text) && /\b(?:matchsticks|batons|sticks)\b/.test(text)
        && (has(ingredient,'carrots?') || /\b(?:slice|cut|chop)\b[^.;]{0,35}\bcarrots?\b/.test(text))) {
      drop('carrot-slice');drop('peel-carrot');add('carrot-batons');
    }
    if(keys.includes('carrot-slice')||keys.includes('carrot-dice')||keys.includes('carrot-batons'))drop('peel-carrot');
    if(has(text+' '+ingredient,'halloumi') && /\b(?:cubes?|dice|diced)\b/.test(text))drop('halloumi-slice');
    // A tin lined with individual paper cases is not lined with parchment.
    if(/\b(?:paper|muffin|cupcake) cases\b/.test(text))drop('line-baking-tin');
    if(/\b(?:have|need|get) (?:a |the )?whisk\b/.test(text) && !/\bwhisk (?:the|together|until|in|eggs)\b/.test(text))drop('whisk');
    if(/\b(?:until|when) you are ready to whisk\b/.test(text))drop('whisk');
    // Past action / prepared food is not a new cutting instruction.
    if(/^if you already cut the potatoes\b/.test(text))drop('potato-prep');
    if(/^toss the cut squash and thick onion wedges\b/.test(text)){drop('butternut-squash');drop('onion-wedges');}
    // Do not show a rinsing guide when the recipe explicitly reserves canned liquid.
    if(/\b(?:keep|reserve|save)\b[^.;]{0,35}\b(?:liquid|aquafaba)\b/.test(text)&&!/\brinse\b/.test(text))drop('beans-drain-rinse');
    // A warning to keep the sauce is not a request to rinse the beans.
    if (/\bbaked[- ]beans?\b/.test(ingredient) ||
        (/\bbaked beans?\b/.test(text) && !/\b(?:kidney|black|cannellini|butter) beans?\b|\bchickpeas?\b/.test(text))) {
      drop('beans-drain-rinse');
    }
    // Get Ready cards belong to the ingredient on that row, not another
    // ingredient mentioned in a shared note. Keep task matching independent.
    if (ingredient) {
      if (!has(ingredient,'cheddar|cheese|parmesan|mozzarella')) drop('grate');
      if (!has(ingredient,'onions?')) for (const key of ['dice','slice-onion','onion-wedges','spring-onion']) drop(key);
      if (!has(ingredient,'peppers?') || /\b(?:roasted|jar|jarred|black|white|ground|chilli)\b/.test(ingredient))
        for (const key of ['pepper-dice','pepper-prep','pepper-strips']) drop(key);
      if (!/\bbeef\b/.test(ingredient) && /\b(?:lamb|pork|chicken|turkey)\b/.test(ingredient)) drop('beef-strips');
      if (has(ingredient,'carrots?')) {
        if (/\b(?:dice|cubes?)\b/.test(text)) {
          add('carrot-dice'); drop('carrot-batons'); drop('carrot-slice'); drop('peel-carrot');
        } else if (/\b(?:cut|slice)\b/.test(text) && /\b(?:slices?|rounds?)\b/.test(text) && !/\b(?:sticks?|batons?|matchsticks)\b/.test(text)) {
          add('carrot-slice'); drop('peel-carrot');
        }
      }
      // A fully grated product only needs weighing, not grating again.
      if (/^grated\b/.test(ingredient) && !/\bgrate\b/.test(text)) drop('grate');
    }
    // New illustrated techniques. For unscoped cooking actions require the
    // actual food name near the verb, rather than guessing from a skill tag.
    const scope=(food,verb)=>ingredient ? has(ingredient,food) && has(text,verb) :
      text.split(/[.;]|\bthen\b/).some(c=>perform(c,'',verb,food));
    const citrus=has(ingredient,'lemons?|limes?') || (!ingredient && /\b(?:lemons?|limes?)\b/.test(text));
    if(citrus && !/^add\b/.test(text) && !/\b(?:bottled|juice)\b/.test(ingredient) &&
      !/\bleave (?:the )?(?:lemon|lime) whole\b/.test(text)) {
      if(scope('lemons?|limes?','zest|grate') && !/\b(?:add|stir in) (?:the )?zest\b/.test(text)) add('citrus-zest');
      if(scope('lemons?|limes?','squeeze') || /\b(?:halve|zest)\b[^.;]{0,20}\band juice\b/.test(text)) add('citrus-juice');
    }
    if(scope('(?:baby|new|small) potatoes?','halve|cut') && /\b(?:halve|half|halves)\b/.test(text) &&
      !/\b(?:wedges?|cubes?|quarters?|slices?)\b/.test(text)) {add('baby-potato-halves');drop('potato-prep');}
    if(scope('cucumbers?','slice|cut') && /\b(?:slices?|rounds?|slice)\b/.test(text) &&
      !/\b(?:lengthways|half.moons?|quarters?|ribbons?|dice|cubes?|sticks?|batons?)\b/.test(text) &&
      !/^(?:add|mix|toss)\b/.test(text)) add('cucumber-rounds');
    if(scope('carrots?','grate') && !/^(?:add|mix|toss)\b/.test(text)) add('carrot-grate');
    if(scope('cucumbers?','grate') && !/^(?:add|mix|toss)\b/.test(text)) add('cucumber-grate');
    if(scope('halloumi','cube|dice|cut') && /\b(?:cubes?|dice|diced)\b/.test(text)) {add('halloumi-cubes');drop('halloumi-slice');}
    if(scope('rice','rinse|wash') && !/\b(?:cooked rice|ready.cooked|do not rinse|do not wash)\b/.test(text+' '+ingredient)) add('rice-rinse');
    // Additional illustrated preparations: require a performed action with an explicit food
    // or a prep note scoped to that single ingredient. Never illustrate a ready-to-use item.
    for (const clause of text.split(/[.;]|\bthen\b/).map(s=>s.trim())) {
      if (!clause || prepared.test(clause) || /^(?:add|stir|mix|toss|serve|use|sprinkle|scatter|fold|pour|place|transfer)\b/.test(clause) || /\b(?:do not|don't|no need to|avoid)\b/.test(clause)) continue;
      const act=(verb,food)=>perform(clause, '', verb, food) ||
        (has(ingredient,food) && new RegExp('(?:^|,\\s*|\\band\\s+|\\bthen\\s+|\\byou\\s+)(?:finely |thinly |roughly |carefully |gently |coarsely |first )*(?:'+verb+')\\b').test(clause));
      const fmt=pattern=>has(clause,pattern);
      if (act('grate','garlic(?: cloves?)?')) {add('garlic-grate');drop('garlic');drop('garlic-chop');}
      else if (act('slice','garlic(?: cloves?)?')) {add('garlic-slice');drop('garlic-chop');}
      else if (act('press|crush','garlic(?: cloves?)?') && fmt('press|garlic press')) {add('garlic-press');drop('garlic');}
      else if (act('peel','garlic(?: cloves?)?') && !fmt('crush|chop|mince|slice|grate|press')) add('garlic-peel');
      if (act('grate','(?:red |white |brown )?onions?') && !has(ingredient+' '+clause,'spring onions?')) {add('onion-grate');drop('grate');}
      if (act('grate','apples?')) {add('apple-grate');drop('grate');}
      if (act('grate','courgettes?|zucchinis?')) {add('courgette-grate');drop('grate');}
      if (act('cut|slice','(?:pork|lamb)(?: steaks?| fillets?| loin)?') && fmt('strips?') && !fmt('cooked|leftover')) {
        if (has(ingredient+' '+clause,'pork')) add('pork-strips');
        if (has(ingredient+' '+clause,'lamb')) add('lamb-strips');
        drop('beef-strips');
      }
      if (act('cut|slice','lemons?|limes?') && fmt('wedges?')) add('citrus-wedges');
      if (act('quarter|cut','strawberr(?:y|ies)') && fmt('quarter|quarters?')) add('strawberry-quarters');
      else if (act('halve|cut|slice','strawberr(?:y|ies)') && fmt('halve|half|halves')) add('strawberry-halves');
      if (act('cube|dice|cut','bread') && fmt('cube|cubes?|dice') && !fmt('slices? or cubes?|cubes? or slices?|when instructed')) add('bread-cubes');
      if (act('dice|cube|cut','parsnips?') && fmt('dice|cube|cubes?')) add('parsnip-dice');
      if (act('hollow|scoop|halve|cut','courgettes?|zucchinis?') && fmt('hollow|scoop|boats?')) add('courgette-boats');
      if (act('halve|cut','(?:large |fresh )?tomato(?:es)?') && fmt('halve|half|halves') && !has(ingredient+' '+clause,'cherry|tinned|canned|wedges?|dice|strips?')) {add('tomato-halves');drop('tomato-slice');}
      if (act('tear','mozzarella')) add('mozzarella-tear');
      else if (act('slice','mozzarella')) add('mozzarella-slice');
      if (act('halve|cut','(?:baking|jacket) potatoes?') && fmt('halve|half|halves') && !fmt('cooked|baked|wedges?')) {add('baking-potato-halves');drop('potato-prep');}
      if (act('mash','bananas?')) {add('banana-mash');drop('mash');}
      if (act('cube|dice|cut','butter') && fmt('cube|cubes?|dice') && !fmt('when instructed|dice ham|dice bacon')) add('butter-cubes');
      if (act('slice|cut','cucumbers?') && fmt('half.moons?|semi.circles?')) {add('cucumber-half-moons');drop('cucumber-rounds');}
      if (act('slice|cut','aubergines?|eggplants?') && (fmt('rounds?|discs?|slices?|slice')) && !fmt('cubes?|dice|wedges?|sticks?')) {add('aubergine-rounds');drop('aubergine-cube');}
      if (act('shred|slice|cut','(?:white |green |red |savoy )?cabbage') && fmt('shred|thinly|thin|finely|strips?') && !has(ingredient+' '+clause,'red cabbage')) {add('cabbage-shred');drop('leafy-greens-shred');}
      if (act('shred|slice|cut','kale') && fmt('shred|thinly|thin|finely|strips?')) {add('kale-shred');drop('leafy-greens-shred');}
      if (act('shred|slice|cut','romaine lettuce') && fmt('shred|thinly|thin|finely|strips?')) {add('romaine-shred');drop('leafy-greens-shred');}
      if (act('dice|cube|cut','sweet[- ]potato(?:es)?') && fmt('dice|cube|cubes?')) add('sweet-potato-dice');
      if (act('cut|slice','parsnips?') && fmt('half.moons?')) {add('parsnip-half-moons');drop('parsnip-dice');}
      if (act('halve|cut','(?:pitted |green |black )?olives?') && fmt('halve|half|halves') && !fmt('slices?|dice')) add('olive-halves');
      if (act('halve|cut','dried apricots?') && fmt('halve|half|halves')) add('apricot-halves');
      if (act('quarter|cut','cherry tomato(?:es)?') && fmt('quarter|quarters?')) {add('cherry-tomato-quarters');drop('cherry-tomatoes-halved');}
      else if (act('halve|slice|cut','cherry tomato(?:es)?') && fmt('halve|half|halves') && !fmt('dice|quarters?')) {add('cherry-tomatoes-halved');drop('tomato-halves');drop('tomato-slice');}
      if (act('dice|cube|cut','chorizo') && fmt('dice|cube|cubes?') && has(text+' '+ingredient,'ready.to.eat|cured')) add('chorizo-dice');
      else if (act('slice','chorizo') && has(text+' '+ingredient,'ready.to.eat|cured')) add('chorizo-slice');
      if (act('slice|cut','(?:ripe )?peaches?|peach') && fmt('thinly|slices?|slice|wedges?') && !fmt('dice|cubes?')) add('peach-slice');
      if (act('slice|cut','(?:raw |pork )?sausages?') && fmt('bite.size|pieces|rounds?|coins?') && !has(text+' '+ingredient,'cooked|ready.to.eat')) add('sausage-pieces');
      if (act('cut|dice|cube','pears?') && fmt('chunks?|pieces|cubes?|dice')) add('pear-cubes');
      if (has(ingredient+' '+clause,'jarred|roasted red peppers|peppers in a jar') && has(ingredient+' '+clause,'peppers?')) {
        if (act('cut|dice|chop','(?:roasted red )?peppers?') && fmt('pieces|cube|cubes?|dice')) add('jarred-pepper-dice');
        else if (act('slice|cut','(?:roasted red )?peppers?') && !fmt('pieces|cube|cubes?|dice')) add('jarred-pepper-strips');
      }
      if (has(ingredient+' '+clause,'jarred|artichoke hearts') && act('slice','(?:jarred )?artichokes?(?: hearts?)?')) add('artichoke-slice');
      if (act('dice|cube|cut','(?:diced |raw |stewing )?beef(?: steak)?') && fmt('dice|cubes?|pieces') && !fmt('cooked|leftover|strips?|mince') && !has(ingredient,'mince|ground beef')) add('beef-cubes');
      if (/\b(?:roll|shape|form)\b[^.;]{0,55}\b(?:meatballs?|balls)\b/.test(clause) && /\b(?:mince|meatballs?|meat mixture)\b/.test(text+' '+ingredient) && !fmt('cooked|ready.made')) add('meatball-shape');
    }
    // A white-potato illustration must not represent a sweet potato.
    if (/\bsweet[- ]potato(?:es)?\b/.test(ingredient || text)) {
      drop('potato-prep');drop('potato-sticks');drop('potato-slices');drop('potato-wedges');
    }
    // Canned draining is text-only, even when an older rule identifies it.
    drop('beans-drain-rinse');
    return keys;
  };
})();
// Resolve natural-language prep actions and their exact shapes; never draw an
// already-prepared ingredient merely because a recipe lists or adds it.
(() => {
 const api=window.CookIllustrations, previous=api.select;
 const normalize=s=>String(s||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[–—]/g,'-');
 const directions=/\b(?:cut|chop|dice|mince|slice|baton|halve|quarter|peel|grate|trim)\b/;
 const startAction=/^(?:(?:first|carefully|finely|roughly|thinly|evenly|coarsely|gently|now)\s+)*(?:cut|chop|dice|mince|slice|baton|halve|quarter|peel|grate|trim|wash|rinse)\b/;
 const foodPatterns={onion:'(?:red |brown |white |yellow )?onions?',carrot:'carrots?',pepper:'(?:red |yellow |green |bell |mixed )?peppers?',potato:'(?:(?:baby|new|baking|jacket|sweet) )?potato(?:es)?',cucumber:'cucumbers?',tomato:'(?:cherry |fresh |large )?tomato(?:es)?',mushroom:'mushrooms?',garlic:'garlic(?: cloves?)?',courgette:'courgettes?',apple:'apples?',parsnip:'parsnips?',chicken:'chicken(?: breasts?| thighs?| fillets?)?',leek:'leeks?'};
 const onionKeys=['onion-halves','dice','slice-onion','onion-wedges','onion-grate'];
 const carrotKeys=['peel-carrot','carrot-slice','carrot-batons','carrot-dice','carrot-grate'];
 const excluded=/\b(?:already|pre[- ]?(?:cut|chopped|diced|sliced)|ready[- ]?(?:cut|chopped|diced|sliced)|do not|don't|no need to)\b/;
 const foodName=(s,p)=>new RegExp('\\b'+p+'\\b').test(s);
 const direct=(s,p)=>new RegExp('\\b(?:cut|chop|dice|mince|slice|baton|halve|quarter|peel|grate|trim|wash|rinse)\\b\\s+(?:(?:the|a|an|each|both|all|one|two|three|four|half|of|whole|fresh|peeled|washed|large|small|finely|roughly|thinly|evenly|and|to|into|\\d+(?:\\.\\d+)?(?:\\s*(?:g|kg))?)\\s+)*'+p+'\\b').test(s);
 const namedCut=(s,p)=>new RegExp('\\b(?:cut|chop|dice|mince|slice|baton|halve|quarter|peel|grate|trim)\\b\\s+(?:(?:the|a|an|each|both|all|one|two|three|four|half|of|whole|fresh|peeled|washed|large|small|finely|roughly|thinly|evenly|and|to|into|\\d+(?:\\.\\d+)?(?:\\s*(?:g|kg))?)\\s+)*'+p+'\\b').test(s);
 function onionShape(s){
   if(/\b(?:grate|grating)\b/.test(s))return 'onion-grate';
   if(/\b(?:dice|diced|mince|minced|chop|chopped|small (?:even )?(?:pieces|cubes)|fine pieces)\b/.test(s))return 'dice';
   if(/\b(?:wedges?|quarter|quarters?)\b/.test(s))return 'onion-wedges';
   if(/\b(?:rings?)\b/.test(s)&&!/\bhalf[- ]?rings?\b/.test(s))return null; // do not substitute half-moons for whole rings
   if(/\b(?:slice|slices|half[- ]?moons?|half[- ]?rings?|thin strips)\b/.test(s))return 'slice-onion';
   if(/\b(?:halve|halves|half|peel)\b/.test(s))return 'onion-halves';
   return null;
 }
 function carrotShape(s){
   if(/\bgrate\b/.test(s))return 'carrot-grate';
   if(/\b(?:dice|diced|cube|cubes|small (?:even )?pieces)\b/.test(s))return 'carrot-dice';
   if(/\b(?:baton|batons|sticks|matchsticks)\b/.test(s))return 'carrot-batons';
   if(/\b(?:rounds?|coins?|discs?|slice|slices)\b/.test(s)&&!/\b(?:lengthways|lengthwise|half[- ]moons?)\b/.test(s))return 'carrot-slice';
   if(/\bpeel\b/.test(s))return 'peel-carrot';
   return null;
 }
 function subjectText(text,ingredient,p,kind){
   if(kind==='onion'&&/\bspring[- ]onions?\b/.test(ingredient||text))return '';
   if(ingredient) {
     if(!foodName(ingredient,p)||/\b(?:powder|paste|stock|frozen|pre[- ]?cut|canned|tinned)\b/.test(ingredient))return '';
     if(!directions.test(text)||excluded.test(text)||/\b(?:no specific cutting action|when instructed|ready to be|as directed|in the next stage|at the cooking step)\b/.test(text)&&!startAction.test(text))return '';
     // The primary instruction precedes explanatory technique text. Do not
     // confuse a preliminary halving or slicing movement with the final cut.
     return text;
   }
   // Local clauses and coordinated ingredients (e.g. "chop potatoes into
   // chunks and carrots into batons"). Avoid a shape leaking from another food.
   const chunks=text.split(/[.;!?]|\bthen\b|,\s*(?=(?:finely |thinly |roughly )?(?:cut|chop|dice|mince|slice|baton|halve|quarter|peel|grate|trim|wash|rinse|add|stir|mix|toss)\b)|\band\s+(?=(?:(?:the|a|an|finely|thinly|roughly)\s+)*(?:cut|chop|dice|mince|slice|baton|halve|quarter|peel|grate|trim|wash|rinse|add|stir|mix|toss)\b)/);
   let found=[], active=false;
   for(let c of chunks){
     c=c.trim();
     if(excluded.test(c)||/^(?:add|use|serve|mix|stir|toss|sprinkle|scatter|fold|pour|transfer|place)\b/.test(c)){active=false;continue;}
     if(namedCut(c,p)){active=true;found.push(c);continue;}
     if(direct(c,p)){active=true;continue;}
     const coordinated=c.match(new RegExp('\\band\\s+(?:the\\s+)?('+p+')\\b\\s+(?:into|in)\\s+(.+)$'));
     if(coordinated&&directions.test(c)){found.push('cut '+coordinated[1]+' into '+coordinated[2]);active=true;continue;}
     const another=Object.entries(foodPatterns).some(([k,v])=>k!==kind&&foodName(c,v));
     if(active&&!another&&startAction.test(c)&&!foodName(c,p))found.push(c);
     else if(another)active=false;
   }
   return found.join('. ');
 }
 api.select=function(instruction,context={}){
   let text=normalize(instruction), ingredient=normalize(context.ingredient);
   const coordinated=text.match(/^(cut|chop|slice)\s+(.+?\binto\b.+?)\s+and\s+(?:the\s+)?((?:red |brown |white |yellow )?onions?|carrots?|potato(?:es)?|peppers?|cucumbers?|courgettes?)\s+(into|in)\s+(.+)$/);
   let keys=(coordinated&&!ingredient
      ? [...previous(coordinated[1]+' '+coordinated[2],context),...previous(coordinated[1]+' '+coordinated[3]+' '+coordinated[4]+' '+coordinated[5],context)]
      : previous(instruction,context)).filter(k=>k!=='beans-drain-rinse');
   const set=(family,key)=>{keys=keys.filter(k=>!family.includes(k));if(key&&api.catalog[key])keys.push(key);};
   for(const [kind,p,shaper,family] of [['onion',foodPatterns.onion,onionShape,onionKeys],['carrot',foodPatterns.carrot,carrotShape,carrotKeys]]){
     const phrase=subjectText(text,ingredient,p,kind);
     if(phrase){
       let shape=shaper(phrase);
       // Generic cuts may use the explicit preparation note for this recipe,
       // but never assume diced when the recipe gives no shape.
       const vague=/\b(?:cut|chop)\b/.test(phrase)&&!/\b(?:wedges?|rings?|dice|diced|mince|slices?|rounds?|half|halves|batons?|sticks|cubes?|pieces|grate|peel|chop|chopped)\b/.test(phrase);
       if(vague){
         const hint=context.prepHints?.[kind];
         if(hint)shape=shaper(normalize(hint));
         if(!shape&&kind==='onion')shape='onion-halves';
       }
       if(kind==='onion'&&/\b(?:whole |full )?rings?\b/.test(phrase)&&!/\bhalf[- ]?rings?\b/.test(phrase))shape=null;
       set(family,shape);
     }else if(ingredient&&foodName(ingredient,p)||!ingredient&&foodName(text,p)&&/^(?:add|use|serve|mix|stir|toss|sprinkle|scatter|fold|pour|transfer)\b/.test(text)&&!namedCut(text,p))set(family,null);
   }
   
   // Scoped prep notes may say "halve lengthways" or "cut into cubes"
   // without naming the ingredient. These are existing exact-shape guides.
   if(ingredient && startAction.test(text) && !excluded.test(text)){
     const add=k=>{if(api.catalog[k]&&!keys.includes(k))keys.push(k);};
     if(/\b(?:red |yellow |green |bell )?peppers?\b/.test(ingredient)&&!/\b(?:black|white|ground|jarred|roasted)\b/.test(ingredient)&&/\b(?:halve|half|halves)\b/.test(text)&&/\b(?:seeds?|deseed)\b/.test(text)&&!/\b(?:dice|strips?|pieces)\b/.test(text))add('pepper-prep');
     if(/\bchicken (?:breasts?|thighs?|fillets?)\b/.test(ingredient)&&!/\b(?:cooked|leftover)\b/.test(ingredient)&&/\bcut\b/.test(text)&&/\bcubes?\b/.test(text))add('chicken-cube');
     if(/\bsweet[- ]potato(?:es)?\b/.test(ingredient)&&/\bcut\b/.test(text)&&/\b(?:chunks?|cubes?|pieces)\b/.test(text))add('sweet-potato-dice');
   }
   return [...new Set(keys)];
 };
})();
(() => {
  const api=window.CookIllustrations,previous=api.select;
  api.select=function(instruction,context={}){
    const text=String(instruction||'').toLowerCase().replace(/[’‘]/g,"'");
    const ingredient=String(context.ingredient||'').toLowerCase();
    let keys=previous(instruction,context);
    const scoped=Boolean(ingredient);
    const has=(s,p)=>new RegExp('\\b(?:'+p+')\\b').test(s);
    const active=/\b(?:cut|chop|dice|cube|slice|halve|grate|shred|baton|quarter)\b/;
    const invalid=/\b(?:already|pre[- ]?(?:cut|sliced|grated|chopped)|do not|don't|no need to)\b/;
    // Never re-prep an ingredient described as sliced/chopped/etc.
    const valid=s=>active.test(s)&&!invalid.test(s)&&! /^(?:add|stir|mix|toss|serve|use|sprinkle|fold|pour|place|transfer)\b/.test(s.trim());
    const scope=(food,verb,shape)=>{
      if(scoped)return has(ingredient,food)&&valid(text)&&has(text,verb)&&(!shape||has(text,shape));
      return text.split(/[.;!?]|\bthen\b|,\s*(?=(?:finely |thinly |roughly )?(?:cut|chop|dice|cube|slice|halve|grate|shred|baton|quarter|add|stir|mix|toss)\b)/).some(c=>{
        if(!valid(c)||!has(c,verb)||shape&&!has(c,shape))return false;
        const direct=new RegExp('\\b(?:'+verb+')\\b(?:\\s+(?:the|a|an|each|both|all|fresh|raw|cooked|pitted|peeled|thinly|finely|roughly|large|small|prepared|red|white|brown|green|yellow|one|two|\\d+(?:\\.\\d+)?(?:g|kg)?))*\\s+(?:'+food+')\\b').test(c);
        return direct||new RegExp('\\b(?:'+food+')\\b(?:\\s+(?:and|then|to|them|it|lengthways|lengthwise))*\\s+(?:'+verb+')\\b').test(c);
      });
    };
    const set=(key,drop=[])=>{keys=keys.filter(k=>!drop.includes(k));if(api.catalog[key]&&!keys.includes(key))keys.push(key);};
    if(scope('parsnips?','cut|slice|baton','baton|batons|sticks'))set('parsnip-batons',['parsnip-dice','parsnip-half-moons']);
    if(scope('potato(?:es)?','grate',null)&&!has(ingredient||text,'sweet potato(?:es)?'))set('potato-grate',['grate','potato-prep']);
    if(scope('mango(?:es|s)?','dice|cube|cut','dice|cube|cubes|pieces'))set('mango-dice');
    if(scope('kiwis?|kiwifruit','slice|cut',null))set('kiwi-slice');
    if(scope('mushrooms?','halve|cut','halve|half|halves')&&!has(text,'dice|slices?|strips?|pieces'))set('mushroom-halves',['mushroom-slice','dice-mushrooms']);
    if(scope('cheddar','slice|cut','slice|slices|thinly')&&!has(text,'grate|cubes?'))set('cheddar-slice',['grate']);
    if(scope('(?:cooked |deli )?ham','slice|cut','strips?')&&!has(ingredient||text,'raw|gammon'))set('ham-strips');
    if(scope('aubergines?|eggplants?','halve|cut','halve|half|halves')&&!has(text,'cubes?|diced|rounds?|slices?|scoop|hollow'))set('aubergine-halves',['aubergine-rounds','aubergine-cube']);
    if(scope('cucumbers?','cut|slice','sticks?|batons?')&&!has(text,'dice|cube|cubes'))set('cucumber-sticks',['cucumber-rounds','cucumber-quarter','cucumber-half-moons']);
    if(scope('red cabbage','shred|slice|cut','thinly|thin|finely|shred|strips?'))set('red-cabbage-shred',['leafy-greens-shred','cabbage-shred']);
    if(scope('spinach','chop|cut','chop|pieces|roughly'))set('spinach-chop');
    if(scope('(?:pitted |green |black )?olives?','chop|dice','chop|dice|pieces'))set('olive-chop',['olive-halves']);
    if(scope('(?:artichoke hearts?|artichokes?)','chop|dice|cut','chop|dice|pieces')&&!has(ingredient||text,'whole fresh|raw'))set('artichoke-chop',['artichoke-slice']);
    if(scope('courgettes?|zucchinis?','cut|chop','bite[- ]size|chunks?')&&!has(text,'dice|cubes?|boats?|wedges?'))set('courgette-chunks',['courgette-dice','courgette-half-moons']);
    if(scope('(?:red |yellow |green |bell |mixed )?peppers?','halve|cut','halve|half|halves')&&has(text,'stalks? attached|for stuffing|leaving the stalk|leave the stalk')&&!has(text,'dice|strips?|pieces'))set('pepper-stuffed-halves',['pepper-prep','pepper-dice','pepper-strips']);
    if(scope('(?:white |green |savoy )?cabbage','chop|dice','finely|small pieces|dice')&&!has(ingredient||text,'red cabbage'))set('cabbage-chop',['leafy-greens-shred','cabbage-shred']);
    return [...new Set(keys)];
  };
})();
(() => {
 const api=window.CookIllustrations,previous=api.select;
 api.select=function(instruction,context={}){
   const text=String(instruction||'').toLowerCase().replace(/[’‘]/g,"'");
   const ingredient=String(context.ingredient||'').toLowerCase();
   let keys=previous(instruction,context);
   const add=(k,drop=[])=>{keys=keys.filter(v=>!drop.includes(v));if(api.catalog[k]&&!keys.includes(k))keys.push(k);};
   const has=(s,p)=>new RegExp('\\b(?:'+p+')\\b').test(s);
   const doPrep=s=>! /^(?:add|stir|mix|toss|serve|use|sprinkle|fold|pour|transfer)\b/.test(s.trim())&&!/\b(?:already prepared|do not|don't|no need to|pre[- ]?cut)\b/.test(s);
   const action=(food,verb,shape)=>{
     if(ingredient)return has(ingredient,food)&&doPrep(text)&&has(text,verb)&&(!shape||has(text,shape));
     return text.split(/[.;!?]|\bthen\b/).some(s=>doPrep(s)&&(!shape||has(s,shape))&&new RegExp('\\b(?:'+verb+')\\b(?:\\s+(?:the|a|an|each|both|all|fresh|raw|cooked|chilled|peeled|thinly|finely|roughly|cold|large|small|same|ripe|\\d+(?:\\.\\d+)?(?:g|kg)?))*\\s+(?:'+food+')\\b').test(s));
   };
   if(action('pork(?: tenderloin| loin| shoulder| fillet)?','cut|dice|cube','dice|cubes?|chunks?|pieces')&&!has(text,'cooked|medallions?|strips?|thin|slice'))add('pork-cubes',['pork-strips']);
   if(action('lamb(?: leg steak)?','cut|dice|cube','dice|cubes?|chunks?|pieces')&&!has(text,'cooked|strips?|thin|slice'))add('lamb-cubes',['lamb-strips']);
   if(action('turkey(?: breast)?','cut|dice|cube','dice|cubes?|chunks?|pieces')&&!has(text,'cooked|strips?|thin|slice'))add('turkey-cubes');
   if(action('turkey(?: breast)?','slice|cut','cutlets?|thin pieces|pieces about 1 cm thick'))add('turkey-cutlets',['turkey-cubes']);
   if(action('chicken(?: breast)?','slice|cut','horizontally|cutlets?')&&!has(text,'cooked|leftover'))add('chicken-cutlets',['chicken-cube','chicken-strips']);
   if(action('(?:fully )?(?:cooked )?chicken','cut|dice|chop','dice|cubes?|chunks?|small pieces')&&has(text+' '+ingredient,'cooked|just cooked|leftover'))add('cooked-chicken-dice',['chicken-cube','chicken-strips']);
   if(action('(?:cooked |ready.to.eat )?ham','dice|cut|cube','dice|cubes?|chunks?|small pieces')&&!has(text+' '+ingredient,'raw|gammon'))add('ham-dice',['ham-strips']);
   if(action('sweet[- ]potato(?:es)?','cut|slice','wedges?'))add('sweet-potato-wedges',['potato-wedges','sweet-potato-dice','potato-prep']);
   if(action('pork(?: tenderloin)?','cut|slice','medallions?')&&!has(text,'cooked'))add('pork-medallions',['pork-cubes','pork-strips']);
   if(action('(?:peeled |boiled |hard.boiled )?eggs?','chop|cut|dice','chunks?|pieces|dice')&&has(text+' '+ingredient,'peeled|boiled|cooked|hard.boiled'))add('boiled-egg-chop',['boiled-egg-peel']);
   if(action('(?:crusty |sourdough |wholemeal )?bread(?: loaf)?','slice|cut','slice|slices')&&!has(text,'cubes?|chunks?|dice|when instructed|slices or cubes'))add('bread-slice');
   if(action('bananas?','peel',null)&&!has(text,'slice|mash|cut'))add('banana-peel');
   if(action('bananas?','slice|cut','coins?|rounds?|slice|slices')||action('bananas?','peel','coins?|rounds?|slice|slices'))add('banana-slice',['banana-peel']);
   if(action('bacon(?: rashers?)?','cut|slice','strips?')&&!has(text,'cooked'))add('bacon-strips');
   if(action('(?:cooked |braised )?beef','shred|pull','shred|forks?')&&has(text+' '+ingredient,'cooked|braised'))add('beef-shred-cooked');
   if(action('(?:puff |shortcrust )?pastry','cut|slice','rectangles?'))add('pastry-rectangles');
   if(action('courgettes?|zucchinis?','halve|cut','lengthways|lengthwise')&&!has(text,'scoop|hollow|boats?|chunks?|pieces|half.moons?|cubes?'))add('courgette-halves',['courgette-boats','courgette-chunks']);
   // Existing guides: accept exact everyday synonyms and quantified food names.
   if(action('parmesan|cheddar|cheese','grate',null))add('grate');
   if(action('cherry tomato(?:es)?','halve|cut','halve|half|halves'))add('cherry-tomatoes-halved',['tomato-halves','tomato-dice']);
   if(action('(?:cold )?butter','cut|dice|cube','cubes?|dice'))add('butter-cubes');
   if(action('(?:fresh )?ginger','peel|grate','grate'))add('ginger-grate',['grate']);
   if(action('lemons?|limes?|(?:green |yellow )?(?:lemon|lime) skin','grate|zest','grate|zest|skin'))add('citrus-zest');
   if(action('lemons?|limes?','halve|cut|squeeze','squeeze|juice')||action('lemons?|limes?','halve|cut',null)&&has(text,'squeeze|juice'))add('citrus-juice');
   if(action('(?:red |yellow |green |bell )?peppers?','halve|cut','halve|half|halves')&&has(text,'stalk to tip|scoop out the seeds')&&!has(text,'dice|strips?'))add('pepper-stuffed-halves',['pepper-prep']);
   if(action('sausages?','cut|slice','bite.size|pieces|rounds?|coins?')&&!/\b(?:cooked|ready.to.eat) sausages?\b/.test(text+' '+ingredient))add('sausage-pieces');
   // Bare steak is ambiguous; explicit lamb leg steak, pork steak and turkey
   // steak must never acquire a beef illustration.
   if(action('(?:braising |rump |sirloin )?steak|(?:fully thawed )?brisket','cut|dice','cubes?|pieces|chunks?')&&!has(text,'cooked|strips?')&&!has(ingredient||text,'lamb|pork|turkey|chicken'))add('beef-cubes',['beef-strips']);
   return [...new Set(keys)];
 };
})();
(() => {
  const api=window.CookIllustrations,previous=api.select;
  api.select=function(instruction,context={}){
    const text=String(instruction||'').toLowerCase().replace(/[’‘]/g,"'"), ingredient=String(context.ingredient||'').toLowerCase();
    let keys=previous(instruction,context);
    const has=(s,p)=>new RegExp('\\b(?:'+p+')\\b').test(s);
    const doPrep=s=>! /^(?:add|stir|mix|toss|serve|use|sprinkle|fold|pour|place|transfer)\b/.test(s.trim())&&!/\b(?:already prepared|do not|don't|no need to|pre[- ]?cut)\b/.test(s);
    const action=(food,verb,shape)=>{
      if(ingredient)return has(ingredient,food)&&doPrep(text)&&has(text,verb)&&(!shape||has(text,shape));
      return text.split(/[.;!?]|\bthen\b/).some(s=>doPrep(s)&&(!shape||has(s,shape))&&new RegExp('\\b(?:'+verb+')\\b(?:\\s+(?:the|a|an|each|both|fresh|raw|peeled|thinly|finely|roughly|large|small|chilled))*\\s+(?:'+food+')\\b').test(s));
    };
    const add=(key,drop=[])=>{keys=keys.filter(v=>!drop.includes(v));if(api.catalog[key]&&!keys.includes(key))keys.push(key);};
    if(action('turkey(?: breast)?','cut|slice','strips?')&&!has(text+' '+ingredient,'cooked|leftover'))add('turkey-strips',['turkey-cubes','turkey-cutlets']);
    if(action('chicken(?: breasts?)?','cut|slice','crosswise')&&!has(text+' '+ingredient,'cooked|leftover|strips?'))add('chicken-crosswise',['chicken-cube','chicken-strips','chicken-cutlets']);
    if(action('pork(?: tenderloin| loin)?','cut|slice','cutlets?|thin pieces')&&!has(text,'cooked'))add('pork-cutlets',['pork-cubes','pork-strips']);
    if(action('lamb(?: leg steaks?)?','cut|slice','cutlets?|thin pieces')&&!has(text,'cooked'))add('lamb-cutlets',['lamb-cubes','lamb-strips']);
    if(action('tortillas?','cut|slice','strips?'))add('tortilla-strips');
    if(action('(?:puff |shortcrust )?pastry','cut|slice','squares?'))add('pastry-squares',['pastry-rectangles']);
    if(doPrep(text)&&/^\s*cut (?:a |one )?(?:small |short )?(?:steam )?(?:vent|slit)\b/.test(text)&&/steam|pastry|egg/.test(text+' '+ingredient))add('pastry-vent');
    if(doPrep(text)&&/^\s*cut around the cabbage core\b/.test(text)&&/\b(?:leaves|leaf)\b/.test(text))add('cabbage-leaves',['cabbage-chop','cabbage-shred']);
    if(keys.some(k=>['carrot-batons','carrot-dice','carrot-slice','carrot-grate'].includes(k))&&action('carrots?','peel',null)&&!keys.includes('peel-carrot'))keys.unshift('peel-carrot');
    return [...new Set(keys)].filter(k=>k!=='beans-drain-rinse');
  };
})();

(() => {
  const api=window.CookIllustrations,previous=api.select;
  api.select=function(instruction,context={}){
    const s=String(instruction||'').toLowerCase(),i=String(context.ingredient||'').toLowerCase();
    let keys=previous(instruction,context);
    const add=(k,drop=[])=>{keys=keys.filter(v=>!drop.includes(v));if(api.catalog[k]&&!keys.includes(k))keys.push(k);};
    const valid=!/\b(?:do not|don't|no need to|already cut|when instructed|as instructed)\b/.test(s);
    if(valid){
      if(/\b(?:cut|slice|chop)\b/.test(s)&&/\bscooped (?:courgette )?flesh\b/.test(s)&&(/\bcourgette/.test(i)||/^\s*chop\b/.test(s)&&/\bcourgette/.test(s)))add('courgette-flesh-chop',['courgette-dice']);
      if(/\b(?:aubergines?|eggplants?)\b/.test(i+' '+s)&&/\bscore\b/.test(s)&&/\b(?:face|faces|flesh|halves|lengthways|lengthwise)\b/.test(s)&&/\b(?:cut|halve|score)\b/.test(s))add('aubergine-score');
      if(/\b(?:potatoes?|potato chunks)\b/.test(i+' '+s)&&/\bslice\b/.test(s)&&/\b(?:prepared potato chunks|potato chunks)\b/.test(s))add('potato-chunk-slices',['potato-slices']);
      if(/\b(?:cod|white fish)\b/.test(i+' '+s)&&/\b(?:cut|slice)\b/.test(s)&&/\b(?:fingers|strips)\b/.test(s)&&!/\b(?:cooked|ready.to.eat)\b/.test(i+' '+s))add('cod-fingers');
      if(/\bpeanuts?\b/.test(i)&&/\b(?:chop|pulse)\b/.test(s)&&!/\b(?:add|stir in|sprinkle)\b/.test(s))add('peanuts-chop');
      if(/\b(?:cooked |tinned )?corned beef\b/.test(i)&&/\b(?:cut|dice|cube)\b/.test(s)&&/\b(?:cubes?|dice)\b/.test(s))add('corned-beef-cubes',['beef-cubes']);
      if(/\bbaby potatoes?\b/.test(i)&&/\b(?:quarter|quarters)\b/.test(s)){if(/\bhalve\b/.test(s))add('baby-potato-halves');add('baby-potato-quarters',['potato-wedges','potato-prep']);}
      if(/\bdiced lamb\b/.test(i)&&/\bcut into\b/.test(s)&&/\bpieces\b/.test(s))add('lamb-cubes');
      if(/\bsweet potatoes?\b/.test(i)&&/\bcut into\b/.test(s)&&/\bchunks?\b/.test(s))add('sweet-potato-dice',['potato-prep']);
      if(/\bbutter\b/.test(i)&&/\bcut into (?:small )?(?:pieces|cubes)\b/.test(s))add('butter-cubes');
    }
    return [...new Set(keys)].filter(k=>k!=='beans-drain-rinse');
  };
})();


// Get Ready shows ingredient preparation, not pictures for later pan actions.
(() => {
  const api=window.CookIllustrations,previous=api.select;
  const cooking=new Set(['simmer','soften','mash','spinach','potato-boil','brown-mince','brown-pieces','drain','roast','probe','reduce','pasta','rice','noodles','mushrooms','roux','milk-sauce']);
  api.select=function(instruction,context={}){
    const keys=previous(instruction,context);
    return context.ingredient?keys.filter(key=>!cooking.has(key)):keys;
  };
})();

// Re-enable only the replacement photo on an explicitly scoped bean-rinsing action.
// The old broad matcher stays suppressed, especially on rice and other grains.
(() => {
  const api=window.CookIllustrations,previous=api.select;
  const pulseIds=/^(?:chickpeas|kidney-beans|black-beans|cannellini-beans|butter-beans|mixed-beans|pinto-beans)$/;
  const pulse='(?:chickpeas|kidney beans|black beans|cannellini beans|butter beans|mixed beans|pinto beans|(?:canned|tinned) beans)';
  const named=new RegExp('^(?:drain (?:and |then )rinse|rinse|drain) (?:the |your |ready-cooked |canned |tinned )*'+pulse+'\\b');
  api.select=function(instruction,context={}){
    const keys=previous(instruction,context).filter(key=>key!=='beans-drain-rinse');
    const s=String(instruction||'').toLowerCase();
    const subject=String(context.ingredient||'').toLowerCase();
    // No rinsing step if it is already done, forbidden, or its tin liquid is retained.
    const first=s.split(/[.!?]/)[0];
    if(!/\brinse\b/.test(first)||/\b(?:already|do not|don't|without|reserve|retain|keep|baked beans|green beans|uncooked|dried|raw|aquafaba)\b/.test(first))return keys;
    const scopedPrep=!!context.ingredient&&
      (pulseIds.test(context.ingredientId||'')&&/^(?:tin|tins)$/.test(context.ingredientUnit||'')||
        new RegExp('(?:canned|tinned|ready-cooked)\\s+'+pulse+'\\b').test(subject))&&
      /^(?:if commercially canned and ready-cooked, )?(?:drain (?:and |then )rinse|rinse)\b/.test(first);
    const direct=!context.ingredient&&named.test(first);
    if((direct||scopedPrep)&&!/\b(?:rice|noodles|pasta|couscous)\b/.test(first))keys.push('beans-drain-rinse');
    return keys;
  };
})();
