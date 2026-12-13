/* Cook the main components from scratch; applied after all catalogue extensions. */
(() => {
  'use strict';
  const recipes=window.COOK_RECIPES;
  const meat='Meat & fish', chilled='Chilled', cupboard='Cupboard', produce='Fresh produce';
  const row=(id,name,qty,unit,aisle)=>[id,name,qty,unit,aisle];
  const oil=(q=1)=>row('vegetable-oil','Vegetable oil',q,'tbsp',cupboard);
  const chicken=q=>row('chicken-breast','Boneless skinless chicken breast',q,'g',meat);
  const task=(title,uses,instructions,check,tools,whileCooking)=>({title,uses:uses.split(' ').filter(Boolean),instructions,check,tools,skills:[],...(whileCooking?{whileCooking}:{})});
  const get=id=>recipes.find(r=>r.id===id);
  function replace(r,key,rows){
    const i=r.ingredients.findIndex(x=>x[0]===key);
    if(i<0)throw Error(r.id+' missing '+key);
    r.ingredients.splice(i,1,...rows);
    delete r.prep?.[key];
  }
  function add(r,...rows){for(const i of rows){const old=r.ingredients.find(x=>x[0]===i[0]);if(old){if(old[3]!==i[3])throw Error(r.id+' incompatible '+i[0]);old[2]+=i[2]}else r.ingredients.push(i);}}
  function finish(r,tasks,time,appliances,prep={},firstPrep=[]){
    r.beginnerTasks=tasks.map((t,sourceStage)=>({...t,sourceStage}));
    r.steps=tasks.map(t=>t.instructions);
    r.methodBeforeBeginner=[...r.steps];
    r.time=time;r.requiredAppliances=appliances;r.fromScratch=true;
    r.tags=(r.tags||[]).filter(t=>t!=='Quick'||time<=30);
    r.prep={...r.prep,...prep};
    r.firstPrep=firstPrep;
    r.reviewStatus='From-scratch method updated · Kitchen test pending';
    if(r.safety)r.safety={...r.safety,cooking:'Follow the method and its doneness checks. Keep raw meat and fish separate from food that is ready to eat.'};
  }
  const rawPrep='Keep chilled until cooking. Cut on a separate board; wash hands, board and knife afterwards.';
  const safeChicken='Check the thickest piece with a clean thermometer: 75°C for 30 seconds. Without a thermometer, cut the thickest piece: it must be steaming hot, with no pink meat and any juices clear. Cook longer and check again if needed.';
  const chickenTask=(oilKey='vegetable-oil',oilText='the measured oil',cut='2 cm strips')=>task('Prepare and pan-fry the chicken','chicken-breast '+oilKey,
    'Cut the raw chicken into '+cut+' on a separate board. Wash your hands, knife and board before touching other food. Heat '+oilText+' in a frying pan over medium-high heat. Fry in one uncrowded layer for 8–10 minutes, turning frequently with tongs; repeat in batches if needed. '+safeChicken+' Transfer with clean tongs to a clean plate.',
    'Chicken is golden and fully cooked through.', ['Separate board','Knife','Frying pan','Tongs','Clean plate','Food thermometer (optional)']);
  function chickenRecipe(id,qty,time,{oilRow=oil(),oilKey='vegetable-oil',oilText='the measured oil',cut='2 cm strips',cool=false,steps=null,desc=null}={}){
    const r=get(id);if(!r)return;
    const previous=r.beginnerTasks.map(t=>({...t,uses:t.uses.map(k=>k==='cooked-chicken'?'chicken-breast':k),instructions:t.instructions.replace(/Use ready-to-eat chicken, not raw meat\./g,'').replace(/Shred the ready-to-eat chicken\./g,'Cut the cooked chicken into small pieces.').replace(/Dice the ready-to-eat chicken on a clean board\./g,'Dice the chicken you just cooked on a clean board.')}));
    replace(r,'cooked-chicken',[chicken(qty)]);add(r,oilRow);
    let tasks=[chickenTask(oilKey,oilText,cut)];
    if(cool)tasks.push(task('Cool the cooked chicken','chicken-breast','Spread the cooked chicken on a clean plate in a single layer. Let the steam escape briefly, then cover and chill promptly in the fridge until cool. Do not leave it at room temperature for more than two hours. Prepare the dressing and salad using clean utensils.','Chicken is cool and ready to mix with the cold ingredients.',['Clean plate','Cover','Fridge']));
    tasks.push(...(steps||previous));
    finish(r,tasks,time,['hob',...(id==='chicken-spinach-white-lasagne'?['oven']:[])],{'chicken-breast':rawPrep,[oilKey]:'Measure for frying the chicken.'},r.ingredients.filter(i=>i[0]!=='chicken-breast').map(i=>i[0]));
    if(desc)r.description=desc;
  }
  chickenRecipe('garlic-mayo-chicken-salad-wraps',240,30,{desc:'Soft wraps filled with freshly pan-cooked chicken, crisp lettuce, cucumber and garlic mayo.',steps:[
    task('Make the garlic mayo and ready the salad','garlic mayonnaise lemon-juice lettuce cucumber','Wash and dry the lettuce and cucumber. Tear the lettuce and thinly slice the cucumber. Peel and crush or finely chop the garlic. Mix it with the mayo and lemon juice in a bowl.','Salad is ready and mayo is evenly mixed.',['Clean board','Knife','Bowl','Spoon']),
    task('Fill and roll the wraps','tortillas chicken-breast lettuce cucumber mayonnaise','Spread the garlic mayo down the middle of each wrap. Add lettuce, cucumber and the chicken you cooked. Fold the bottom up, fold the sides in and roll. Serve immediately. If packing for later, first cool the chicken promptly in the fridge and keep the assembled wrap chilled.','Wraps are snug and ready to serve.',['Spoon'])
  ]});
  chickenRecipe('chicken-cheddar-quesadillas',220,35);
  chickenRecipe('lunch-chicken-pesto-spinach-toasties',160,30);
  chickenRecipe('lunch-coronation-chicken-sandwiches',540,40,{cool:true,steps:[
    task('Make the coronation dressing','mayonnaise curry-powder mango-chutney','Mix mayonnaise, mild curry powder and mango chutney in a bowl. Taste with a clean spoon.','The dressing is smooth and balanced.',['Bowl','Spoon']),
    task('Mix the filling','chicken-breast raisins mayonnaise curry-powder mango-chutney','Cut the chilled cooked chicken into small pieces using a clean knife and board. Fold it and the raisins into the dressing.','The chicken is evenly coated.',['Clean knife','Clean board','Bowl','Spoon']),
    task('Build the sandwiches','bread-slices salad-leaves chicken-breast','Wash and dry the salad, then divide it and the chicken filling among half the bread slices. Top with the remaining slices. Serve or refrigerate promptly; keep a packed lunch chilled with an ice pack.','Sandwiches are filled and kept chilled if not eaten now.',['Clean board','Spoon'])
  ]});
  chickenRecipe('chicken-sweetcorn-fritters',470,45,{oilRow:oil(1),desc:'Little golden fritters made with freshly pan-cooked chicken, sweetcorn and spring onion.',oilText:'one third of the measured oil',cut:'small 2 cm pieces'});
  {const r=get('chicken-sweetcorn-fritters');if(r){r.prep['vegetable-oil']='Use one third to cook the chicken and the rest for frying the fritters.';const t=r.beginnerTasks.find(t=>t.title==='Fry the fritters in batches');if(t){t.instructions=t.instructions.replace('Heat some of the oil','Heat some of the remaining oil');r.steps[t.sourceStage]=t.instructions;r.methodBeforeBeginner=[...r.steps];}}}
  chickenRecipe('chicken-spinach-white-lasagne',600,85,{oilRow:oil(1),cut:'small 2 cm pieces'});
  {const r=get('crispy-chicken-goujon-wraps');if(r){
    replace(r,'chicken-goujons',[chicken(260),row('plain-flour','Plain flour',30,'g',cupboard),row('eggs','Eggs',1,'whole',chilled),row('breadcrumbs','Dried breadcrumbs',60,'g',cupboard),oil(1)]);
    finish(r,[
      task('Prepare the coating and oven','plain-flour eggs breadcrumbs vegetable-oil','Heat the oven to 200°C fan / 220°C conventional. Line a baking tray with baking paper and lightly brush with some of the oil. Set out three shallow bowls: flour, beaten egg and breadcrumbs.','Oven is heating and the three coating bowls are ready.',['Oven','Baking tray','Baking paper','Pastry brush','3 shallow bowls','Fork']),
      task('Make the goujons','chicken-breast plain-flour eggs breadcrumbs vegetable-oil','Cut the chicken into evenly sized strips about 2 cm thick on a separate board. Dip each strip in flour, then beaten egg, then breadcrumbs, pressing gently to coat. Space on the tray and drizzle or brush with the remaining oil. Discard coating leftovers that touched raw chicken. Wash hands, utensils and board.','Each strip is coated evenly with space around it.',['Separate board','Knife','Tongs','Baking tray']),
      task('Bake and turn the goujons','chicken-breast','Bake for 18–22 minutes, turning halfway through with tongs. '+safeChicken,'Golden coating and fully cooked chicken.',['Oven','Oven gloves','Tongs','Food thermometer (optional)']),
      task('Fill and roll the wraps','tortillas lettuce mayonnaise lemon-juice chicken-breast','Wash and dry the lettuce. Mix the mayonnaise and lemon juice, spread over the wraps and add lettuce and the hot goujons. Fold the sides in, then roll up and serve.','Wraps are filled with your homemade goujons.',['Clean bowl','Spoon'])
    ],35,['oven'],{'chicken-breast':rawPrep,eggs:'Beat in a shallow bowl when ready to coat.',breadcrumbs:'Measure into a separate shallow bowl.','plain-flour':'Measure into a separate shallow bowl.','vegetable-oil':'Use some for the tray, the remainder for the coating.'},['lettuce','plain-flour','breadcrumbs','eggs','mayonnaise','lemon-juice']);
    r.description='Homemade crispy breaded chicken goujons with lettuce and lemon mayo in soft wraps.';
    r.allergens=['Wheat (wraps, flour, breadcrumbs)','Egg (coating and mayonnaise)'];
  }}
  const sausageCheck='Check the centre reaches 75°C for 30 seconds with a clean thermometer, or cut the thickest one and check it is steaming hot, with no pink meat and any juices clear. Cook longer if needed.';
  {const r=get('sausage-tomato-pasta');if(r){
    replace(r,'cooked-pork-sausages',[row('pork-sausages','Raw pork sausages',220,'g',meat)]);
    finish(r,[
      task('Start the pasta','pasta','Cook the penne according to the packet in boiling water; start the timer. Move straight on to the sausages while the pasta cooks.','The pasta is cooking.',['Saucepan','Colander'],'Start frying the sausages while the pasta cooks.'),
      task('Cook the sausages','pork-sausages olive-oil','Heat half the oil in a frying pan over medium heat. Fry whole sausages for 12–15 minutes, turning regularly. '+sausageCheck+' Transfer to a clean board and slice into rounds.','Sausages are safely cooked.',['Frying pan','Tongs','Clean board','Knife','Food thermometer (optional)']),
      task('Make the tomato sauce','passata garlic dried-oregano olive-oil pork-sausages','Add the remaining oil and crushed garlic to the pan. Stir for 30 seconds, then add passata, oregano and cooked sausage slices. Simmer for 8–10 minutes, stirring occasionally.','Sauce is thick and piping hot.',['Frying pan','Spoon']),
      task('Toss the pasta through','pasta passata pork-sausages','Drain the pasta, saving a little cooking water. Stir into the hot sauce, adding a splash of reserved water if needed. Taste and serve.','Pasta is evenly coated and steaming hot.',['Colander','Heatproof mug','Spoon'])
    ],35,['hob'],{'pork-sausages':rawPrep,'olive-oil':'Use half for sausages and half for the sauce.'},['pasta','garlic','passata','dried-oregano']);
  }}
  {const r=get('oven-fish-chips-peas');if(r){
    replace(r,'breaded-fish-fillets',[row('white-fish','Skinless boneless cod fillets',280,'g',meat),row('plain-flour','Plain flour',30,'g',cupboard),row('eggs','Eggs',1,'whole',chilled),row('breadcrumbs','Dried breadcrumbs',60,'g',cupboard)]);
    replace(r,'oven-chips',[row('potatoes','Potatoes',450,'g',produce)]);add(r,oil(2));
    finish(r,[
      task('Make and roast the chips','potatoes vegetable-oil','Heat oven to 200°C fan / 220°C conventional. Scrub and dry the potatoes, then cut into 1 cm chips. Toss with half the oil and spread on a lined tray. Roast for 30–35 minutes; turn after 15 minutes. Start preparing the fish while the chips cook.','Chips are spread in one layer.',['Knife','Board','Baking tray','Baking paper','Oven'],'Start coating the fish now; put it in the oven when the chips have about 18 minutes left.'),
      task('Bread the fish','white-fish plain-flour eggs breadcrumbs vegetable-oil','Set out flour, beaten egg and breadcrumbs in separate shallow bowls. Check fish for bones and pat dry with kitchen paper. Dip in flour, egg, then breadcrumbs; press to coat. Place on a separate lined tray and brush with the remaining oil. Discard coating leftovers and wash hands and equipment.','Fish is evenly coated.',['Separate board','3 bowls','Fork','Baking tray','Baking paper']),
      task('Bake the fish and turn the chips','white-fish potatoes','When the chips have about 18 minutes remaining, put the fish tray in the oven. Bake the fish for 15–18 minutes, checking the thickest part is steaming hot, opaque and flakes easily; if using a clean thermometer, check 75°C for 30 seconds. Cook longer if needed. Check the chips are golden and soft inside.','Fish is cooked through and chips are crisp.',['Oven','Oven gloves','Turner','Fork','Food thermometer (optional)']),
      task('Cook the peas and serve','frozen-peas lemon','When the fish is nearly done, cook the peas according to the packet and drain. Cut lemon into wedges. Serve hot with fish and chips.','Everything is ready together.',['Saucepan','Colander','Knife','Board'])
    ],45,['oven','hob'],{'white-fish':'Keep chilled; check for bones and pat dry just before coating.','vegetable-oil':'Use half for chips, half for fish.'},['potatoes','plain-flour','eggs','breadcrumbs','lemon']);
    r.description='Homemade oven-breaded fish, hand-cut chips and peas.';r.allergens=['Fish','Wheat','Egg'];
  }}
  {const r=get('potato-waffles-beans-sausages');if(r){
    replace(r,'cooked-pork-sausages',[row('pork-sausages','Raw pork sausages',200,'g',meat)]);
    const first=r.beginnerTasks[0];const last=task('Cook sausages and warm beans','pork-sausages baked-beans black-pepper','Cook the sausages in a frying pan over medium heat for 12–15 minutes, turning regularly. '+sausageCheck+' Slice on a clean board. Heat the beans in a separate saucepan, stirring until steaming hot. Add the cooked sausage slices and pepper. Serve over the waffles.','Sausages are cooked through and beans are steaming hot.',['Frying pan','Tongs','Food thermometer (optional)','Clean board','Knife','Saucepan','Spoon']);
    finish(r,[{...first,instructions:first.instructions.replace('Start heating the beans and sausage when the waffles are close to done.','Start cooking the sausages while the waffles bake.')},last],30,['oven','hob'],{'pork-sausages':rawPrep},['potato-waffles','baked-beans','black-pepper']);
  }}

  // Cook dry grains rather than rely on microwave pouches.
  const riceTask=task('Cook the rice from dry','rice','Rinse the measured dry rice in a sieve under cold water. Cook in a saucepan following the rice packet’s water quantity and cooking time. Start a timer when the rice begins cooking. Drain if needed and fluff with a fork. Keep hot until the next task; do not leave cooked rice sitting at room temperature.','Rice is tender and steaming hot.',['Saucepan with lid','Sieve','Fork'],'Prepare the other ingredients while the rice cooks, checking the rice timer when it sounds.');
  for(const r of recipes.filter(r=>r.ingredients.some(i=>i[0]==='cooked-rice'))){
    const old=r.ingredients.find(i=>i[0]==='cooked-rice');
    const dry=old[3]==='whole'?old[2]*85:Math.round(old[2]/3/5)*5;
    replace(r,'cooked-rice',[row('rice','Dry long-grain rice',dry,'g',cupboard)]);
    const tasks=r.beginnerTasks.map(t=>({...t,uses:t.uses.map(k=>k==='cooked-rice'?'rice':k),
      title:t.title.replace(/Heat the rice/g,'Finish the rice'),
      instructions:t.instructions
      .replace(/Heat a fresh pouch of rice according to its packet, opening or venting it first as directed\. (?:Open carefully, pointing the steam away from you\. )?/g,'Check that the rice you cooked is ready. ')
      .replace('Tip the rice straight from its pouch into the pan and break up clumps with a spatula. Stir-fry for the packet time','Add the freshly cooked, well-drained rice to the pan and separate the grains with a spatula. Stir-fry for 3–4 minutes')
      .replace('Break up the rice pouches and add the rice to the pan. Fry according to the pack until steaming hot throughout.','Add the freshly cooked rice to the pan and stir-fry for 3–4 minutes until steaming hot throughout.')
      .replace(/, following any longer pouch heating instruction/g,'')
      .replace(/; follow any longer pouch heating instruction/g,'')
    }));
    const appliances=[...new Set([...(r.requiredAppliances||[]).filter(x=>x!=='microwave'),'hob',...(r.id==='rice-chickpea-stuffed-peppers'?['oven']:[])])];
    finish(r,[riceTask,...tasks],r.time+15,appliances,{rice:'Measure the dry rice. Rinse and cook as directed in the first task.'},['rice',...(r.firstPrep||[]).filter(k=>k!=='cooked-rice')]);
    r.safety={...r.safety,cooking:'Cook rice from dry and serve hot. If saving leftovers, chill quickly, ideally within one hour, refrigerate and use within 24 hours. Do not reheat more than once.'};
  }
  {const r=get('lunch-beetroot-lentil-salad');if(r){
    replace(r,'cooked-beetroot',[row('beetroot','Raw beetroot',350,'g',produce)]);replace(r,'cooked-quinoa',[row('quinoa','Dry quinoa',85,'g',cupboard)]);
    const tasks=r.beginnerTasks.map(t=>({...t,uses:t.uses.map(k=>k==='cooked-beetroot'?'beetroot':k==='cooked-quinoa'?'quinoa':k),instructions:t.instructions.replace(/; follow the cooked grain pouch storage instructions/g,'')}));
    finish(r,[
      task('Cook the beetroot','beetroot','Scrub the beetroot and trim the leaves without cutting into the root. Cover with water in a saucepan. Bring to a boil, then simmer for 30–45 minutes depending on size; check a knife slides easily into the centre. Drain, cool until safe to handle, peel and dice. Cool promptly in the fridge before mixing.','Beetroot is tender, diced and cooled.',['Saucepan','Colander','Knife','Board','Fridge']),
      task('Cook the quinoa','quinoa','Rinse the dry quinoa in a fine sieve. Cook according to the packet, usually 12–15 minutes, until the grains are tender. Drain if needed and spread on a clean plate to cool promptly; refrigerate until assembling.','Quinoa is tender and cool.',['Fine sieve','Saucepan','Fork','Clean plate','Fridge']),
      ...tasks
    ],65,['hob'],{beetroot:'Scrub and trim before boiling.',quinoa:'Measure dry quinoa and rinse before cooking.'},['beetroot','quinoa','cucumber','fresh-parsley','fresh-mint','lemon']);
  }}
  {const r=get('lunch-hummus-crunch-pittas');if(r){
    replace(r,'hummus',[row('chickpeas','Tinned chickpeas, drained',200,'g','Tins & jars'),row('tahini','Tahini',25,'g',cupboard),row('lemon-juice','Lemon juice',20,'ml',produce),row('garlic','Garlic clove',1,'cloves',produce),row('olive-oil','Olive oil',1,'tbsp',cupboard)]);
    const make=task('Make the hummus','chickpeas tahini lemon-juice garlic olive-oil','Drain and rinse the chickpeas. Peel the garlic. Blend chickpeas, tahini, lemon juice, garlic and oil in a food processor until smooth, adding cold water a spoonful at a time to loosen. Taste and add a small pinch of salt if needed.','Hummus is creamy and spreadable.',['Sieve','Food processor','Spoon']);
    const tasks=r.beginnerTasks.map(t=>({...t,uses:t.uses.flatMap(k=>k==='hummus'?['chickpeas','tahini','lemon-juice','garlic','olive-oil']:[k]),instructions:t.instructions.replace(/Divide 240g hummus evenly across the four pockets/g,'Divide your homemade hummus evenly between the pittas').replace(/; follow the hummus pack’s storage directions/g,'').replace(/follow the hummus pack’s storage directions\.?/g,'keep chilled until eaten.')})); 
    finish(r,[make,...tasks],25,[],{chickpeas:'Drain and rinse, then weigh the drained chickpeas.',tahini:'Stir and measure.',garlic:'Peel.'},['chickpeas','tahini','lemon-juice','garlic','carrots','cucumber']);r.allergens=[...new Set([...(r.allergens||[]),'Sesame (tahini)'])];
  }}
  {const r=get('falafel-hummus-wraps');if(r){
    replace(r,'falafel',[row('chickpeas','Tinned chickpeas, drained',240,'g','Tins & jars'),row('onion','Onion',0.5,'whole',produce),row('garlic','Garlic clove',1,'cloves',produce),row('ground-cumin','Ground cumin',0.5,'tsp',cupboard),row('plain-flour','Plain flour',25,'g',cupboard),row('fresh-parsley','Fresh parsley',10,'g',produce),oil(1)]);
    replace(r,'hummus',[row('tahini','Tahini',15,'g',cupboard),row('olive-oil','Olive oil',1,'tsp',cupboard)]); add(r,row('chickpeas','Tinned chickpeas, drained',80,'g','Tins & jars'));
    finish(r,[
      task('Prepare chickpeas and make hummus','chickpeas tahini olive-oil lemon-juice','Drain and rinse all chickpeas. Set one quarter aside for hummus; dry the rest well with kitchen paper. Blend the reserved chickpeas, tahini, olive oil and lemon juice in a food processor until smooth, adding a spoonful of water as needed.','Hummus is smooth, and the remaining chickpeas are dry.',['Sieve','Kitchen paper','Food processor','Bowl','Spoon']),
      task('Make the falafel mixture','chickpeas onion garlic ground-cumin plain-flour fresh-parsley','Peel and roughly chop the onion and garlic. Rinse and dry the parsley. Pulse the remaining dry chickpeas with onion, garlic, cumin, flour and parsley in the processor until a thick coarse paste forms. Shape into three small flattened patties per person. If the mix is too wet to shape, add a little flour.','Patties hold together when pressed.',['Knife','Board','Food processor','Bowl']),
      task('Fry the falafel','vegetable-oil chickpeas plain-flour','Heat the vegetable oil in a non-stick frying pan over medium heat. Fry the patties for 4–5 minutes per side until golden and steaming hot throughout; turn carefully with a spatula. Cook in batches if necessary.','The falafel are crisp outside and hot inside.',['Frying pan','Spatula']),
      task('Fill and roll the wraps','tortillas cucumber baby-spinach chickpeas tahini','Wash and slice cucumber and wash spinach if needed. Spread homemade hummus on the wraps, add falafel and salad, fold the sides and roll. Serve immediately.','The wraps are snug and filled.',['Knife','Clean board','Spoon'])
    ],35,['hob'],{chickpeas:'Drain and rinse. Use one quarter for hummus and three quarters for falafel; pat the latter dry.',tahini:'Measure for hummus.',onion:'Peel and roughly chop.',garlic:'Peel.', 'fresh-parsley':'Wash and dry.'},['chickpeas','onion','garlic','fresh-parsley','plain-flour','tahini','lemon-juice']);
    r.description='Homemade chickpea falafel and hummus with crunchy salad in flour tortillas.';r.allergens=['Wheat','Sesame (tahini)'];
  }}

  {const r=get('potato-waffles-beans-sausages');if(r){
    replace(r,'potato-waffles',[row('potatoes','Potatoes',350,'g',produce),row('eggs','Eggs',1,'whole',chilled),row('plain-flour','Plain flour',25,'g',cupboard),oil(1)]);
    const sausage=r.beginnerTasks[1];
    finish(r,[
      task('Cook and mash the potatoes','potatoes','Peel and cut potatoes into 2 cm chunks. Boil for 12–15 minutes until a fork slides easily through. Drain thoroughly and mash until smooth. Allow steam to escape for a few minutes.','Potatoes are tender and mash is fairly dry.',['Saucepan','Colander','Knife','Board','Masher']),
      task('Make and bake the potato waffles','potatoes eggs plain-flour vegetable-oil','Preheat oven to 200°C fan / 220°C conventional. Beat the egg, then mix into the slightly cooled mash with the flour. Brush an oven-safe waffle mould with oil and press in the mixture without overfilling. If you do not have a mould, shape into shallow potato patties on a lined baking tray instead. Bake for 20–25 minutes until golden, fully set and steaming hot in the centre. Turn patties halfway through if using a tray.','Potato waffles or patties are golden and set.',['Oven','Bowl','Fork','Oven-safe waffle mould or lined baking tray','Oven gloves'],'Cook the sausages and heat the beans once the waffles have about 15 minutes left.'),
      {...sausage, uses:sausage.uses.filter(k=>k!=='potato-waffles'),instructions:sausage.instructions.replace('over the waffles','over your homemade waffles or potato patties')}
    ],50,['oven','hob'],{potatoes:'Peel and cut before boiling.',eggs:'Beat just before mixing.', 'plain-flour':'Measure for the waffle mixture.','vegetable-oil':'Brush the mould or tray.','pork-sausages':rawPrep},['potatoes','plain-flour','eggs','baked-beans']);
    r.description='Homemade potato waffles or potato patties with beans and freshly cooked pork sausages.';
    r.allergens=[...new Set([...(r.allergens||[]),'Egg','Wheat (flour)'])];
  }}
  for(const r of recipes.filter(r=>r.fromScratch)){
    if(r.safety)r.safety={...r.safety,recipeAllergens:r.allergens};
    if(r.id==='chicken-sweetcorn-fritters'||r.id==='chicken-spinach-white-lasagne'||r.id==='chicken-cheddar-quesadillas'||r.id==='lunch-chicken-pesto-spinach-toasties')r.description=r.description.replace(/ready-to-eat chicken/g,'freshly pan-cooked chicken').replace(/with cooked chicken/g,'with freshly pan-cooked chicken');
  }
})();
