/* Reviewed task placements for actions whose subject is in a preceding sentence.
 * Match recipe AND the complete authored instruction, never a fragile step number.
 * Keep the original instruction here: portion scaling is presentation-only.
 * Do not copy every prep guide into each task that merely uses that ingredient.
 */
(() => {
  const illustrations = window.CookIllustrations;
  const reviewed = [
  {
    "recipeId": "chicken-katsu-rice",
    "instruction": "Once the chicken is cooked through, transfer it to a clean board and slice it into strips with a clean knife. Serve over rice with the hot curry sauce alongside to keep the coating crisp.",
    "keys": [
      "chicken-slice-cooked"
    ]
  },
  {
    "recipeId": "chicken-roast",
    "instruction": "Chop potatoes into 2 cm chunks and carrots into slim batons.",
    "keys": [
      "potato-prep",
      "carrot-batons"
    ]
  },
  {
    "recipeId": "chicken-fajitas",
    "instruction": "Slice peppers and onion.",
    "keys": [
      "slice-onion",
      "pepper-strips"
    ]
  },
  {
    "recipeId": "beef-pepper-skillet",
    "instruction": "While they cook, wash and deseed the peppers, slice them and the red onion into thin strips, peel and finely grate the ginger, and peel and crush the garlic.",
    "keys": [
      "pepper-strips",
      "slice-onion",
      "ginger-grate",
      "garlic"
    ]
  },
  {
    "recipeId": "pesto-chicken",
    "instruction": "On a separate board, cut it into even bite-size pieces and wash your hands and equipment afterwards—do not wash raw chicken.",
    "keys": [
      "chicken-cube"
    ]
  },
  {
    "recipeId": "halloumi-couscous",
    "actionKeys": {"1":["courgette-half-moons"],"2":["pepper-prep"],"3":["pepper-dice"]},
    "instruction": "Chop courgettes and peppers into bite-size pieces. Trim the washed courgettes, cut them in half lengthways, then cut across into pieces about 2 cm thick. Halve the washed peppers and lift out the stalks and seeds. Lay the pepper halves flat, cut them into strips and then cut across the strips into pieces of a similar size.",
    "keys": [
      "courgette-half-moons",
      "pepper-prep",
      "pepper-dice"
    ]
  },
  {
    "recipeId": "halloumi-couscous",
    "instruction": "Pat halloumi dry and slice into 8 pieces.",
    "keys": [
      "halloumi-slice"
    ]
  },
  {
    "recipeId": "lamb-aubergine-rice",
    "instruction": "Rinse the aubergine, dice into 2cm pieces and salt lightly.",
    "keys": [
      "aubergine-cube"
    ]
  },
  {
    "recipeId": "beef-pepper-skillet",
    "instruction": "Pat the beef dry with kitchen paper; if starting with a whole steak, cut into even thin strips with a separate clean board and knife.",
    "keys": [
      "beef-strips"
    ]
  },
  {
    "recipeId": "sweet-potato-enchiladas",
    "instruction": "Peel and dice sweet potato into small even cubes.",
    "keys": ["sweet-potato-dice"]
  },
  {
    "recipeId": "spinach-mushroom-gnocchi",
    "instruction": "Wipe mushrooms clean and slice.",
    "keys": [
      "mushroom-slice"
    ]
  },
  {
    "recipeId": "pork-apple-meatballs",
    "instruction": "Cut the apple reserved for the gravy into roughly 1 cm cubes. When the first 11-minute meatball simmer ends, stir in the apple, cover the pan and simmer for 4 minutes.",
    "keys": [
      "apple-dice"
    ]
  },
  {
    "recipeId": "smoky-tofu-peanut-noodles",
    "instruction": "Press firm tofu gently between clean kitchen towels to remove excess moisture; cut into even cubes.",
    "keys": [
      "tofu-cube"
    ]
  },
  {
    "recipeId": "lunch-chicken-pepper-wraps",
    "instruction": "On a separate board, use a clean knife to cut it into even strips about 1 cm thick.",
    "keys": [
      "chicken-strips"
    ]
  },
  {
    "recipeId": "lunch-cheddar-tomato-toasties",
    "instruction": "Grate 160g cheddar.",
    "keys": [
      "grate"
    ]
  },
  {
    "recipeId": "lunch-cheddar-tomato-toasties",
    "instruction": "Wash and dry both tomatoes, remove the tough stalk ends and cut into thin 3–4 mm slices; pat with kitchen paper so the toasties do not become soggy.",
    "keys": [
      "tomato-slice"
    ]
  },
  {
    "recipeId": "lunch-hummus-crunch-pittas",
    "instruction": "Cut it lengthways into quarters and slice each quarter into thin pieces about 3 mm thick.",
    "keys": [
      "cucumber-quarter"
    ]
  },
  {
    "recipeId": "lunch-egg-cress-sandwiches",
    "instruction": "Crack and peel all six eggs, checking for pieces of shell.",
    "keys": [
      "boiled-egg-peel"
    ]
  },
  {
    "recipeId": "lunch-jackets-beans-cheese",
    "instruction": "During the last 10 minutes of baking, grate 120g cheddar and return it to the fridge until needed.",
    "keys": [
      "grate"
    ]
  }
];

  // On a raw-meat prep step the actual cut is sometimes called "the meat",
  // "the breasts", or simply "cut into...". Resolve only a unique meat from
  // that task's ingredient list, and require a cutting action and size/shape.
  function meatCutKey(action,instruction,context){
    const s=String(action).toLowerCase(), full=String(instruction).toLowerCase();
    if(!/^\s*(?:on a (?:separate|clean) board,\s*)?(?:then\s+)?(?:cut|dice|cube|slice|shred)\b/.test(s))return '';
    const unique=new Set();
    for(const id of context.taskIngredients||[]){
      if(/^(?:chicken-(?:breast|thigh|fillet)|whole-roast-chicken)/.test(id))unique.add('chicken');
      if(/^(?:beef-(?:steak|brisket|braising)|diced-beef)/.test(id))unique.add('beef');
      if(/^pork-(?:shoulder|tenderloin|loin|steak|fillet|leg)/.test(id))unique.add('pork');
      if(/^lamb-(?:leg-steak|steak|loin|shoulder)/.test(id))unique.add('lamb');
      if(/^turkey-(?:breast|thigh|fillet)/.test(id))unique.add('turkey');
    }
    const explicit=s.match(/\b(chicken|beef|pork|lamb|turkey)\b/);
    const generic=/\b(?:the meat|the breasts?|each thigh|the thighs?|thighs?|breasts?|braising steak|the steak|brisket)\b/.test(s)||/^(?:on a separate board, )?(?:cut|slice) (?:into|it into|them into)\b/.test(s);
    const rawContext=/\b(?:separate board|raw meat|take the meat out of the fridge|wash your hands, knife and board)\b/.test(full)||/\bprepare the meat\b/i.test(context.taskTitle||'');
    const meat=explicit?.[1]||((generic&&rawContext&&unique.size===1)?[...unique][0]:'');
    if(!meat)return '';
    const cooked=/\b(?:cooked|leftover|braised) (?:chicken|beef|pork|lamb|turkey)\b|\byou just cooked\b/.test(s);
    if(cooked){
      if(meat==='chicken'&&/\b(?:dice|cubes?|small pieces|chunks?|bite.size)\b/.test(s))return 'cooked-chicken-dice';
      if(meat==='beef'&&/\bshred\b/.test(s))return 'beef-shred-cooked';
      return '';
    }
    if(meat==='chicken'&&/\bhorizontally\b/.test(s)&&/\b(?:cutlets?|thin|thick)\b/.test(s))return 'chicken-cutlets';
    if(meat==='chicken'&&/\bcrosswise\b/.test(s)&&/\b(?:slice|cut)\b/.test(s))return 'chicken-crosswise';
    if(meat==='pork'&&/\bslice\b/.test(s)&&/\bthin pieces\b/.test(s))return 'pork-cutlets';
    if(meat==='lamb'&&/\bslice\b/.test(s)&&/\bthin pieces\b/.test(s))return 'lamb-cutlets';
    if(meat==='pork'&&/\bmedallions?\b/.test(s))return 'pork-medallions';
    if(meat==='turkey'&&/\b(?:cutlets?|thin pieces|pieces about 1\s*cm thick)\b/.test(s))return 'turkey-cutlets';
    if(/\bstrips?\b/.test(s)||meat==='chicken'&&/\bslice\b/.test(s)&&/\bthickest strip\b/.test(full))return ({chicken:'chicken-strips',beef:'beef-strips',pork:'pork-strips',lamb:'lamb-strips',turkey:'turkey-strips'})[meat];
    if(/\b(?:dice|cube|cubes|chunks|bite.size|pieces)\b/.test(s)&&!/\b(?:slice|crosswise|thin pieces|medallions?|cutlets?)\b/.test(s))return ({chicken:'chicken-cube',beef:'beef-cubes',pork:'pork-cubes',lamb:'lamb-cubes',turkey:'turkey-cubes'})[meat];
    return '';
  }
  const exactActions={
  "slow-chicken-apricot\nPeel the garlic and crush it with the flat side of the knife, keeping fingers clear of the blade, or finely chop it.": "garlic",
  "pork-apple-meatballs\nFinely grate half for the meatball mixture and set the rest aside for the gravy.": "apple-grate",
  "breakfast-apple-overnight-oats\nGrate the flesh into a bowl, keeping fingers clear of the grater.": "apple-grate",
  "breakfast-fruit-yoghurt-bowl\nCut large berries into quarters.": "strawberry-quarters",
  "bakery-cheddar-chive-scones\nCut six rounds with a roughly 7–8cm cutter, gathering scraps gently.": "scone-rounds",
  "mushroom-spinach-wellingtons\nCut pastry into two squares per mushroom, making the lids slightly larger.": "pastry-squares",
  "mushroom-spinach-wellingtons\nCut a steam slit and brush with egg.": "pastry-vent",
  "beef-baked-empanadas\nCut into large equal squares, sharing the pastry evenly for two parcels per person.": "pastry-squares",
  "ham-potato-gratin\nSlice the prepared potato chunks into pieces about 5mm thick.": "potato-slices",
  "slow-chicken-apricot\nHalve the apricots.": "apricot-halves",
  "chicken-mustard-leek-skillet\nSlice the breasts crosswise into pieces about 2 cm thick.": "chicken-crosswise",
  "chicken-chorizo-gnocchi-bake\nDice the chorizo on a clean board and put it in a deep frying pan over medium heat for 3 minutes.": "chorizo-dice",
  "pork-chorizo-pepper-skewers\nCut the chorizo into thick rounds and set it beside the prepared peppers and onion.": "chorizo-slice",
  "turkey-chorizo-pepper-rice\nSlice the chorizo on a clean board and fry it over medium heat for 3 minutes.": "chorizo-slice",
  "beef-tomato-cabbage-rolls\nCut around the cabbage core and peel off the largest intact leaves.": "cabbage-leaves",
  "smoky-beef-corn-taco-salad\nCut the tortillas into thin strips, toss with half the oil and spread onto a tray.": "tortilla-strips",
  "turkey-broccoli-cheddar-turnovers\nCut a small vent and brush with beaten egg.": "pastry-vent",
  "turkey-sweet-potato-cottage-pie\nPeel and cut the sweet potatoes into chunks.": "sweet-potato-dice",
  "pork-parsley-crumb-broccoli-potatoes\nSlice the meat into thin pieces, about 1 cm thick.": "pork-cutlets",
  "lamb-thyme-crumbed-cutlets-carrots\nSlice the meat into thin pieces, about 1 cm thick.": "lamb-cutlets",
  "paprika-chicken-chips-beans\nCut them into chips about 1 cm thick.": "potato-sticks",
  "avocado-fried-egg-toast\nCut around the stone, rotate the halves to separate them, then scoop the stone and flesh out with a spoon.": "avocado-prep"
};
  Object.assign(exactActions,{
  "pork-stuffed-courgettes\nChop the scooped flesh and keep it for the filling.": [
    "courgette-flesh-chop"
  ],
  "turkey-orzo-courgette-boats\nChop and keep the scooped flesh.": [
    "courgette-flesh-chop"
  ],
  "pork-feta-stuffed-aubergines\nCut the aubergines lengthways and score the cut faces without breaking through the skin.": [
    "aubergine-halves",
    "aubergine-score"
  ],
  "ham-potato-gratin\nSlice the prepared potato chunks into pieces about 5mm thick.": [
    "potato-chunk-slices"
  ],
  "lemon-crumbed-chicken-peas-potatoes\nSlice the meat into thin pieces, about 1 cm thick.": [
    "chicken-cutlets"
  ],
  "crispy-fish-finger-rolls\nPat dry with kitchen paper and cut into strips about 2 cm thick.": [
    "cod-fingers"
  ],
  "dinner-sausage-veg-traybake\nScrub the potatoes and halve them, cutting any large ones into quarters so all pieces are roughly 3cm across.": [
    "baby-potato-halves",
    "baby-potato-quarters"
  ]
});
  // These photographs illustrate cooking techniques, not every mention of a
  // simmer, mash, softening or wilting elsewhere in the same step.
  const cookingPictures=new Set(['simmer','soften','mash','spinach','potato-boil','brown-mince','brown-pieces','drain','roast','probe','reduce','pasta','rice','noodles','mushrooms','roux','milk-sauce']);
  function cookingPictureKeys(action,instruction,context){
    const s=String(action).toLowerCase(),full=String(instruction).toLowerCase();
    const out=[];
    const veggiePatty=/^family-(?:mushroom-lentil|black-bean-sweetcorn|chickpea-carrot)-burgers$/.test(context.recipeId||'');
    const timingOnly=/^(?:aim to finish|move on|start .* when|during |while |when .*timer|once .* (?:finished|ends?)\b)/;
    const referenceOnly=timingOnly.test(s)||/\b(?:simmer timer|simmering stew|simmer is finished|simmer ends)\b/.test(s)&&!/(?:bring|keep) [^.;]*\bsimmer\b/.test(s);
    if(!referenceOnly){
    if(!/\b(?:do not|don't|avoid) simmer\b/.test(s)&&
      (/\b(?:bring|return|keep|reduce|lower|turn)\b[^.;]{0,90}\b(?:gentle |steady |low )?simmer\b/.test(s)||
       /(?:^|[,;]|\band\s+|\bthen\s+|\b(?:uncover|cover)\s+and\s+)(?:\s*|\s*then\s+)(?:gently\s+)?simmer\b/.test(s)))out.push('simmer');
    if(/\bonions?\b/.test(s)&&/\b(?:cook|fry|soften)\b/.test(s)&&
      !/\b(?:golden|brown|carameli[sz]\w*|crisp|raw meat|beef|chicken|pork|lamb|stir[- ]fry|edges? (?:begin|start) to colour|little bite)\b/.test(s)&&
      !/^(?:keep|serve|add .* softened)\b/.test(s))out.push('soften');
    const potatoes=/\bpotato(?:es)?\b/.test(full)|| (context.taskIngredients||[]).some(id=>/^(?:potato(?:es)?|floury-potatoes|baby-potatoes|new-potatoes)$/.test(id));
    if(potatoes&&!veggiePatty&&!/\bsweet[- ]potato(?:es)?\b/.test(full)&&
      !/\b(?:mash the flesh|mash it with a fork|spoon over|serve over|mash ridges|mash with a fork|check the potatoes at the bell)\b/.test(s)&&
      /(?:^|[,;]|\band\s+|\bthen\s+)(?:\s*)mash\b/.test(s))out.push('mash');
    if(/\bspinach\b/.test(s)&&
      (/\bwilt (?:the )?(?:washed )?spinach\b/.test(s)||/\b(?:add|stir|fold|cook)\b[^.;]{0,90}\bspinach\b[^.;]{0,90}\bwilt(?:s|ed)?\b/.test(s)))out.push('spinach');
    }
    // Remove timing introductions, not the main instruction that follows one.
    const main=s.replace(/^(?:while |when |once |during |with about )[^,]+,\s*/,'').replace(/^meanwhile\s*,?\s*/,'');
    if(/^(?:aim to finish|move on|start .* when|during |while |when |once |with about )/.test(main))return out;
    const ids=context.taskIngredients||[],title=String(context.taskTitle||'').toLowerCase();
    const hasId=re=>ids.some(id=>re.test(id));
    const potato=hasId(/^(?:potatoes|baby-potatoes|new-potatoes|floury-potatoes)$/);
    const starch=hasId(/^(?:potatoes|baby-potatoes|new-potatoes|floury-potatoes|pasta|spaghetti|.*noodles)$/);
    const mince=hasId(/mince/);
    const meatPieces=hasId(/^(?:diced-(?:beef|lamb|pork)|(?:beef|lamb|pork)-(?:steak|strips|cubes|braising|fillet|tenderloin)|chicken-(?:breast|thighs?|strips))/);
    const act=(re)=>re.test(main);
    if(!/\bsweet[- ]potato/.test(main)&&(
      act(/\b(?:boil|parboil|simmer)\s+(?:the |prepared |halved |sliced |new |evenly cut )*potatoes?\b/)||
      act(/\b(?:cut|cover|put|place)\b[^.;]*\bpotatoes?\b[^.;]*\b(?:bring to (?:the |a )?boil|boil for|simmer for|boil in (?:salted )?water)\b/)||
      potato&&act(/^(?:lower|reduce|turn)\b[^.;]*\bsimmer\b[^.;]*\bcook for\b/)&&/\bpotato/.test(title+' '+full)
    ))out.push('potato-boil');
    const browning=act(/(?:^|[,;]|\b(?:and|then)\s+)\s*(?:use tongs to |gently )?(?:brown|sear)\s+(?:the |remaining |diced )*(?:beef|lamb|pork|chicken|meat|mince)\b/)||
      act(/\badd\s+(?:half |the |remaining |rest of )*(?:beef |lamb |pork |turkey )?mince\b[^.;]*\b(?:break|press|clumps|brown)\b/);
    if(browning){
      if(mince||act(/\bmince\b|\bclumps\b/))out.push('brown-mince');
      else if(meatPieces||act(/\b(?:meat|beef|lamb|pork|chicken)\s+(?:pieces|cubes|strips)\b/))out.push('brown-pieces');
    }
    const drainAct=act(/(?:^|[,;]|\b(?:and|then)\s+)\s*(?:carefully\s+)?drain\b(?!ed|ing)/);
    if(drainAct&&!act(/\bdrain\s+(?:off\s+)?(?:the\s+)?(?:fat|oil|grease|beans|chickpeas|tinned|canned)\b/)&&(
      act(/\bdrain\s+(?:the |cooked |hot )*(?:pasta|spaghetti|potatoes|noodles)\b/)||
      starch&&act(/\b(?:drain|colander)\b/)&&(/\b(?:colander|tender|steam.dry|mash|boil|cook|noodles|pasta|potatoes)\b/.test(main+' '+title))||
      act(/\bdrain\b[^.;]*\b(?:mash|colander|steam.dry)\b/)&&/\bpotato/.test(title+' '+full)
    ))out.push('drain');
    if(act(/(?:^|[,;]|\b(?:and|then)\s+)\s*(?:bake|roast)\b(?!d|ing)\s+(?:the |at |for |until |another |\d|[a-z])/)
      ||act(/^(?:put|place|transfer|return|slide)\b[^.;]*\b(?:tray|dish|tin)\b[^.;]*\b(?:into|in|to) the (?:preheated |hot )?oven\b/))out.push('roast');
    if(!veggiePatty&&!act(/\b(?:without|no|don't use|do not use)\s+(?:a |the )?(?:clean |food )?(?:thermometer|probe)\b/)&&
      act(/\b(?:thermometer|probe)\b/)&&act(/\b(?:insert|check|test|measure|hold)\b/)&&
      act(/\b(?:centre|center|middle|thickest|\d+\s*°c|away from the pan)\b/))out.push('probe');
    if(act(/\b(?:reduce|reduces|reduced)(?!-)\b[^.;]*\b(?:sauce|glaze|liquid|spoon.coating|thick|half)\b/)&&
      !act(/\breduce\s+(?:the\s+)?(?:heat|flame|to a (?:gentle |low )?simmer)\b/))out.push('reduce');
    if(act(/\b(?:cook|boil)\s+(?:the |dried |weighed )*(?:pasta|spaghetti|penne|fusilli|macaroni)\b/)||
      act(/\badd\s+(?:the |weighed |dried )*(?:pasta|spaghetti|penne|fusilli|macaroni)\b[^.;]*\bcook for\b/)||
      act(/\bboil\b[^.;]*\bcook\s+(?:the )?(?:pasta|spaghetti|penne)\b/))out.push('pasta');
    if(act(/\b(?:cook|boil)\s+(?:the |plain |basmati |long.grain )*rice\b[^.;]*\b(?:packet|pack|separate saucepan)\b/)&&
      !act(/\b(?:cooked rice|risotto|paella|biryani|into (?:the )?sauce)\b/))out.push('rice');
    // Soaking is one packet method, not the method for every type of noodle.
    if(!act(/\b(?:boil|stir.fry)\b/)&&(
      act(/\bsoak\b[^.;]*\brice noodles\b/)||
      (hasId(/^rice-noodles$/)||act(/\brice noodles\b/))&&act(/\b(?:cook|prepare|soak)\s+(?:the |rice )*noodles\b[^.;]*\b(?:pack|packet|directed)\b/)
    ))out.push('noodles');
    if(act(/\b(?:fry|brown|sauté|saute|cook)\s+(?:the |sliced )*mushrooms\b[^.;]*\b(?:brown|golden|evaporat|colour)/))out.push('mushrooms');
    const rouxContext=/\b(?:roux|white sauce|sauce base|chowder|whisk in (?:the )?milk|flour.*paste)\b/.test(title+' '+full)||
      hasId(/^plain-flour$/)&&hasId(/^butter$/);
    if(act(/\b(?:stir|mix|whisk)\s+in\s+(?:the |plain )?flour\b[^.;]*\b(?:minute|paste|roux)\b/)&&
      (rouxContext||['broccoli-cheddar-pasta-bake','chicken-leek-puff-pie'].includes(context.recipeId)&&hasId(/^plain-flour$/)&&/^stir in flour for 1 minute/i.test(main))&&!hasId(/^(?:eggs|baking-powder)$/))out.push('roux');
    if(!/\b(?:pancakes?|batter|yorkshire|eggs?)\b/.test(title+' '+main)&&!hasId(/^eggs?$/)&&
      (rouxContext||hasId(/^milk$/)&&/\b(?:gradually|small splash|a little at a time)\b/.test(main))&&
      act(/\b(?:whisk|add|pour)\b[^.;]*\bmilk\b/)&&act(/\b(?:gradually|whisk|splash)\b/))out.push('milk-sauce');
    return out;
  }
  const placements = new Map(reviewed.map(row => [row.recipeId + '\n' + row.instruction, row]));
  illustrations.selectTask = function(instruction, context = {}) {
    const placement = placements.get(context.recipeId + '\n' + instruction);
    return placement ? [...placement.keys] : illustrations.select(instruction, context);
  };
  illustrations.selectTaskActions = function(instruction, actions, context = {}) {
    const placement = placements.get(context.recipeId + '\n' + instruction);
    if (placement) {
      const shown=new Set();
      return actions.map((action,index)=>[...(placement.actionKeys?placement.actionKeys[index]||[]:index===(placement.actionIndex??0)?placement.keys:[]),...cookingPictureKeys(action,instruction,context).filter(key=>!['simmer','soften','mash','spinach'].includes(key))].filter(key=>{if(shown.has(key))return false;shown.add(key);return true;}));
    }
    const shown = new Set();
    let precedingSubject = '';
    return actions.map(action => {
      const lower=action.toLowerCase();
      let keys=illustrations.select(action,context);
      const exactKey=exactActions[context.recipeId+'\n'+action];
      if(exactKey)keys=(Array.isArray(exactKey)?exactKey:[exactKey]).filter(k=>illustrations.catalog[k]);
      const meatKey=meatCutKey(action,instruction,context);
      if(meatKey&&illustrations.catalog[meatKey]){
        const meatCuts=['chicken-cube','chicken-strips','beef-strips','beef-cubes','pork-strips','lamb-strips','pork-cubes','lamb-cubes','turkey-cubes','turkey-strips','turkey-cutlets','chicken-cutlets','pork-medallions','cooked-chicken-dice','beef-shred-cooked','chicken-crosswise','pork-cutlets','lamb-cutlets'];
        keys=[...keys.filter(k=>!meatCuts.includes(k)),meatKey];
      }
      // A following imperative can omit the food just named: "Peel the
      // carrots. Cut into batons." Do not use this for unrelated instructions.
      if(!keys.length&&precedingSubject&&/^(?:then\s+)?(?:cut|slice|dice|chop|baton|grate|halve)\s+(?:them\s+|it\s+)?(?:into|in|lengthways|across|finely|thinly|roughly)\b/.test(lower)){
        keys=illustrations.select(action,{...context,ingredient:precedingSubject});
      }
      const named=lower.match(/\b(?:peel|wash|rinse|trim|halve|cut|slice|chop|dice|baton|grate)\s+(?:the\s+)?((?:red |brown |white )?onions?|carrots?)\b/);
      if(named)precedingSubject=named[1];else if(!/^(?:then\s+)?(?:cut|slice|dice|chop|baton|grate|halve)\b/.test(lower))precedingSubject='';
      // Suppress timing/ingredient references and add the guide only under
      // the actual cooking instruction (not a neighbouring sentence).
      keys=[...keys.filter(key=>!cookingPictures.has(key)),...cookingPictureKeys(action,instruction,context)];
      return keys.filter(key=>{if(shown.has(key))return false;shown.add(key);return true;});
    });
  };
})();
