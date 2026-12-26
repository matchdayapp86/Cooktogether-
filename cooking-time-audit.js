
/* Research-backed timing and doneness revisions, 13 December 2026. No kitchen testing implied. */
(() => {
  'use strict';
  const recipes=window.COOK_RECIPES;
  const get=id=>{const r=recipes.find(r=>r.id===id);if(!r)throw Error('Timing audit recipe missing: '+id);return r;};
  function replace(r,from,to){
    let count=0;
    const edit=s=>{if(typeof s!=='string'||!s.includes(from))return s;count++;return s.replaceAll(from,to);};
    r.steps=r.steps.map(edit);
    if(r.methodBeforeBeginner)r.methodBeforeBeginner=r.methodBeforeBeginner.map(edit);
    for(const task of r.beginnerTasks||[])task.instructions=edit(task.instructions);
    if(!count)throw Error(r.id+' did not contain audited wording: '+from);
  }
  function evidence(r,...urls){r.timingAudit={date:'2026-12-13',sources:urls};}
  const fsa='https://www.food.gov.uk/safety-hygiene/cooking-your-food';
  {
    const r=get('crunchy-fish-tacos');
    replace(r,'Check fish for bones and pat dry.','Check fish for bones, pat dry and cut into even strips about 2 cm thick on a separate board. Wash your hands, knife and board before handling salad ingredients.');
    const old='Bake following packet and fish thickness guidance until crisp and cooked through; turn carefully halfway.';
    const next='Bake at 200°C fan for 15 minutes, turning carefully halfway. Check the thickest strip is steaming hot inside, opaque and flakes easily with a clean fork. If it is not cooked through, bake for another 2–3 minutes and check again; thicker strips may take longer.';
    replace(r,old,next);
    const t=r.beginnerTasks.find(t=>t.instructions===next);
    t.title='Bake the fish strips — 15 minutes';t.check='Coating is golden and crisp; the thickest strip is steaming hot, opaque and flakes easily.';
    t.tools=[...new Set([...t.tools,'Oven gloves','Turner','Clean fork'])];
    evidence(r,'https://www.oldelpaso.co.uk/recipes/crunchy-fish-tacos','https://www.tesco.com/recipes/en-GB/recipe/herb-crusted-baked-cod/cooking','https://www.bbcgoodfood.com/recipes/crunchy-fish-fingers',fsa);
  }
  {
    const r=get('miso-salmon-rice');
    replace(r,'Heat the oven to 190°C fan.','Heat the oven to 180°C fan / 200°C conventional.');
    const next='Brush the glaze over the salmon and roast for 15 minutes. Check the thickest part is steaming hot, opaque and flakes easily with a clean fork. If it needs longer, continue for 2–3 minutes and check again. Follow any specific cooking guidance on the fish pack; thicker fillets may need longer.';
    replace(r,'Brush glaze over fish and roast following package instructions, checking the thickest part is safely cooked and flakes easily.',next);
    const t=r.beginnerTasks.find(t=>t.instructions===next);
    t.title='Roast and check the glazed salmon — 15 minutes';t.uses=['salmon','white-miso','honey','soy-sauce'].filter(key=>r.ingredients.some(i=>i[0]===key));
    t.check='Salmon is steaming hot and opaque at the thickest part, and flakes easily.';t.tools=[...new Set([...t.tools,'Oven gloves','Clean fork'])];
    evidence(r,'https://www.bbcgoodfood.com/recipes/4759/misomarinated-salmon','https://www.sainsburysmagazine.co.uk/recipes/mains/miso-salmon-and-vegetable-traybake','https://www.tesco.com/recipes/en-GB/recipe/miso-fish-with-sesame-noodles-and-greens/cooking',fsa);
  }
  for(const [id,hours] of [['breakfast-apple-overnight-oats',8],['breakfast-carrot-cinnamon-overnight-oats',6]]){
    const r=get(id);r.time=10+hours*60;r.durationLabel='10 min prep + '+hours+' hr minimum chilling';
    r.tags=(r.tags||[]).filter(x=>x!=='Quick');
    evidence(r,'https://www.bbcgoodfood.com/recipes/carrot-cake-overnight-oats','https://www.tesco.com/recipes/en-GB/recipe/carrot-cake-overnight-oats','https://www.tesco.com/recipes/en-GB/recipe/tahini-and-apple-chia-breakfast-bowls');
  }
  {
    const r=get('pork-pulled-sliders');r.time=330;r.durationLabel='4 hr 30–5 hr 30 min';
    evidence(r,'https://www.bbcgoodfood.com/recipes/mexican-pulled-pork-tacos','https://www.tesco.com/recipes/en-GB/recipe/pork-with-warm-apple-sauce-and-fennel-coleslaw');
  }
  {
    const r=get('beef-bolognese');
    const from='The sauce should be thick, not watery.';
    const next='The sauce should be thick, not watery. Stir well and scoop some mince into a mound. With a clean food thermometer, check the minced meat reaches 75°C for 30 seconds, keeping the probe away from the pan. Without one, check the sauce and mince are steaming hot throughout with no uncooked pink meat. Simmer longer and check again if needed.';
    replace(r,from,next);
    const t=r.beginnerTasks.find(t=>t.instructions.includes(next));t.check='Sauce is thick and steaming hot throughout; mince has passed the doneness check.';t.tools=[...new Set([...t.tools,'Clean food thermometer (optional)'])];
    r.safety.cooking='Cook minced beef thoroughly. Use the doneness check after simmering; the sauce and mince must be steaming hot throughout.';
    evidence(r,fsa);
  }
  {
    const r=get('beef-lasagne');
    const from='Bake for 40–45 minutes, or the pasta pack time, until pasta is tender when pierced and the centre is bubbling hot.';
    const next='Bake for 40–45 minutes, or the pasta pack time, until pasta is tender when pierced and the centre is bubbling hot. Check the thickest centre with a clean thermometer: 75°C for 30 seconds, without touching the dish. Without a thermometer, check a small opening in the centre with a clean knife: it must be steaming hot throughout. If needed, bake longer and check again.';
    replace(r,from,next);
    const t=r.beginnerTasks.find(t=>t.instructions.includes(next));t.check='Pasta is tender, and the thickest centre has passed the doneness check.';t.tools=[...new Set([...t.tools,'Clean food thermometer (optional)','Clean knife'])];
    r.safety.cooking='Cook the mince thoroughly and check the centre of the baked lasagne is steaming hot throughout. A timer is a reminder, not proof of doneness.';
    evidence(r,fsa);
  }
  {
    const r=get('crispy-chicken-goujon-wraps');
    replace(r,'Heat the oven to 200°C fan / 220°C conventional.','Heat the oven to 180°C fan / 200°C conventional.');
    replace(r,'Bake for 18–22 minutes, turning halfway through with tongs.','Bake for 20–25 minutes, turning halfway through with tongs.');
    r.time=40;
    evidence(r,'https://www.tesco.com/recipes/en-GB/recipe/crunchy-chicken-goujons-with-carrot-fries','https://www.rte.ie/lifestyle/recipes/2024/0927/1472295-sarah-butlers-chicken-goujons-today/','https://www.jamieoliver.com/recipes/chicken/chicken-goujons/',fsa);
  }
})();

// Coordinate sides without changing source-stage numbers, portion data or cooking checks.
(() => {
 const find=id=>window.COOK_RECIPES.find(r=>r.id===id);
 function revise(r,i,text,fields={}){
   const t=r.beginnerTasks[i],stage=t.sourceStage;
   if(r.steps[stage].includes(t.instructions))r.steps[stage]=r.steps[stage].replace(t.instructions,text);
   else if(r.steps.length===r.beginnerTasks.length)r.steps[stage]=text;
   else if(fields.handoff)r.steps[stage]+=' '+fields.handoff;
   Object.assign(t,fields,{instructions:text});
 }
 // The start point is an example for ordinary ten-minute rice, never a replacement for the pack.
 const ricePlans=[
 ['pork-cabbage-rice-pan',1,4,'the 15-minute pork and cabbage simmer','Start 10-minute rice when the simmer timer shows 5:00 remaining.'],
 ['beef-picadillo-rice',1,4,'the final beef simmer','Start 10-minute rice with 5:00 left on the initial 15-minute timer if the sauce is starting to thicken.'],
 ['chickpea-curry',0,6,'the chickpea simmer and the final spinach wilt','Start 10-minute rice with 8:00 left on the first chickpea timer. Allow for the spinach at the end.'],
 ['lamb-aubergine-rice',2,7,'the final lamb and aubergine simmer','Start 10-minute rice as the sauce starts simmering. Mix the yoghurt while both cook.'],
 ['paneer-pea-masala',0,6,'the tomato simmer followed by the paneer and peas','Start 10-minute rice with 4:00 left on the tomato timer. It will keep cooking with the paneer and peas.'],
 ['miso-salmon-rice',1,4,'the salmon roast','Start 10-minute rice with 10:00 left on the salmon timer. Keep an eye on the glaze.'],
 ['beef-stroganoff-rice',0,2,'the mushrooms, beef and sauce','For one batch of beef, start 10-minute rice when the mushrooms have about 4:00 left on their timer. Allow extra time for more batches.'],
 ['chicken-cashew-lettuce-cups',2,3,'the chicken and its glaze','Start 10-minute rice when the chicken goes in after the carrots.'],
 ['pork-sweet-sour-pineapple',2,4,'the vegetables and final sauce','Start 10-minute rice when the last batch of pork is out and the onion and peppers go in.'],
 ['beef-broccoli-black-bean',2,5,'the last batch of beef and the vegetables','Start 10-minute rice as you start frying the last batch of beef.'],
 ['ginger-chicken-rice',0,5,'the chicken, broccoli and glaze','Finish the prep first. For 10-minute rice, start it just before frying the final batch of chicken.'],
 ['beef-sesame-rice',0,4,'the mince, carrot and sauce','Finish the prep first. Start 10-minute rice as the mince starts to brown.']
 ];
 for(const [id,i,k,finish,cue] of ricePlans){
   const r=find(id),t=r.beginnerTasks[i],main=r.beginnerTasks[k];
   const plan='Check the rice packet for cooking and resting times. Aim to finish alongside '+finish+'. '+cue+' For longer times start earlier, and for shorter times start later. Allow time to heat the water in a separate saucepan. Follow the packet for water, heat and draining.';
   revise(r,i,plan,{title:'Plan when to start the rice',check:'You know when to start the rice and have a separate pan ready.',handoff:'Continue with the main dish. Start the rice timer only when cooking the rice. Include any resting time before serving.'});
   const reminder='Check the rice packet timing. '+cue+' If you started the rice earlier, keep the existing timer running.';
   revise(r,k,reminder+' '+main.instructions,{handoff:'Keep track of both pans. Check the rice at its packet time and let it rest as directed. Continue when the main step passes its checks.'});
   main.uses=[...new Set([...main.uses,...t.uses])];
   main.tools=[...new Set([...main.tools,...t.tools])];
   main.riceCountdown=true;
 }
 const salmon=find('miso-salmon-rice');
 salmon.beginnerTasks[0].title='Heat the oven to 180°C fan / 200°C conventional';
 salmon.beginnerTasks[4].handoff='While the salmon roasts, move on to watch the glaze and dress the cucumber. Return to the fish when its timer sounds.';
 salmon.beginnerTasks[4].check='The salmon is roasting and the timer is running.';
 salmon.beginnerTasks[5].handoff='Dress the cucumber now, keeping an eye on the glaze.';
 salmon.beginnerTasks[6].handoff='When the timer sounds, check that the salmon is steaming hot, opaque and flakes easily. Cook longer if needed.';
 const pasta=find('bacon-leek-creamy-spaghetti'),p=pasta.beginnerTasks;
 revise(pasta,1,'Read the spaghetti and pea packets first. Allow for the water to boil. For 10-minute spaghetti, start it when the leeks go in. Start earlier for longer pasta times or later for shorter ones.',{title:'Plan the spaghetti and peas',handoff:'Start the bacon now. Have a separate pan of boiling water ready for the spaghetti.',check:'You know the cooking times for both spaghetti and peas.'});

 revise(pasta,3,'Cook the spaghetti in a separate pan according to its packet, aiming to finish with the sauce. '+p[3].instructions+' Add the frozen peas to the pasta for their full packet time. Before draining, scoop out a mug of cooking water with a heatproof ladle. Drain once the pasta is tender and the peas are hot.',{handoff:'Start the cream sauce as soon as the leeks are soft. Keep the pasta timer running and drain at the packet time.'});
 p[3].uses=[...new Set([...p[3].uses,...p[1].uses])];p[3].tools=[...new Set([...p[3].tools,...p[1].tools])];
 const overlap=[
 ['beef-mushroom-picado-potatoes','Start preparing the beef when you turn the potatoes, aiming to fry it with about 15 minutes left on the roast timer.','The potatoes are roasting in a single layer.','Check the potatoes are golden and tender before serving.'],
 ['barbecue-turkey-loaded-wedges','Start the turkey as soon as you turn the wedges. Keep the oven timer running.','The wedges are roasting and the timer is running.','Check the wedges are crisp outside and tender inside before topping.'],
 ['chicken-lemon-caper-piccata','Start preparing the chicken as soon as the potatoes simmer. Add the broccoli with 4:00 left on the potato timer.','The potatoes are simmering and the timer is running.','Check the potatoes and broccoli are tender before serving.'],
 ['pork-tenderloin-caper-tomato','Prepare and sear the pork while the potatoes cook. Check the potatoes when their timer rings.','The potato timer is running.','Check the potatoes are tender and drained.'],
 ['pork-sage-ham-saltimbocca','Start wrapping the pork as soon as the potatoes boil. Crush the tender potatoes while the sauce finishes.','The potato timer is running.','Check the potatoes are tender and crushed with butter.'],
 ['crispy-lamb-cutlets-mustard-lemon','Coat the lamb while the potatoes cook. Aim to start frying with about 10 minutes left, allowing extra time for batches.','The potato timer is running.','Check the potatoes are tender and drained.'],
 ['pork-chops-stilton-leek-sauce','Start the pork while the potato water heats. Mash the tender potatoes while the leeks soften.','The potato pan is on the heat.','Check the mash is smooth and hot.'],
 ['rosemary-lamb-steaks-mash','Start the lamb when the potatoes simmer. Leave the broccoli until the lamb rests and the sauce is cooking.','The potatoes are simmering.','Check the mash is hot and the broccoli is tender.'],
 ['chicken-black-bean-burrito-bowls','Prepare the chicken and start cooking it with about 10 minutes left on the rice timer. For quick rice, prepare the chicken first.','You have allowed time for the rice and chicken to cook together.','Check the rice is tender before filling the bowls.'],
 ['lime-beef-lettuce-cups','Prepare the salad before starting the rice. Start frying the beef with about 11 minutes left on the rice timer, or start the beef first for quicker rice.','The lettuce and cucumber are ready.','Check the rice is tender before serving.'],
 ['beef-pepper-peanut-satay-rice','Mix the sauce before starting the rice. Start the beef with about 9 minutes left on the rice timer, allowing extra time for batches.','The sauce is smooth and the rice timing is planned.','Check the rice is tender before serving.']
 ];
 for(const [id,handoff,check,finish] of overlap){
   const r=find(id),tasks=r.beginnerTasks,last=tasks.length-1;
   let s=tasks[0].instructions;
   if(id==='rosemary-lamb-steaks-mash')s=s.replace('Put the broccoli','When the lamb is resting, put the broccoli');
   if(id==='lime-beef-lettuce-cups'||id==='beef-pepper-peanut-satay-rice')s=s.replace(/^Cook the rice [^.]+\. /,'')+' Cook the rice according to its packet.';
   const at=s.match(/^(.*?(?:12–15 minutes|12–15 minutes until tender|35–40 minutes, turning halfway|35 minutes, turning halfway)[^.]*\.)(.*)$/);
   if(at)s=at[1]+' '+handoff+at[2];
   else s='Timing guide: '+handoff+' '+s;
   if(id==='chicken-lemon-caper-piccata')s=s.replace('Add the broccoli with 4:00 left on the potato timer. Add the broccoli for the final 4 minutes, then drain both.','With 4:00 left on the potato timer, add the broccoli. Cook it for the final 4 minutes, then drain both when tender.');
   revise(r,0,s,{handoff,check});
   const finalText=tasks[last].instructions;
   const pos=finalText.search(/(?:Serve |Divide |Crush the potatoes|Spoon over the chicken|Spoon over the pork|Spoon the turkey|Scatter in the parsley|Once the lamb|Stir until melted|Squeeze the lime|Fill the )/);
   if(/^(?:chicken-black-bean-burrito-bowls|lime-beef-lettuce-cups|beef-pepper-peanut-satay-rice)$/.test(id))tasks[last].uses=[...new Set([...tasks[last].uses,...tasks[0].uses.filter(k=>k.includes('rice'))])];
   revise(r,last,pos<0?finalText+' '+finish:finalText.slice(0,pos)+finish+' '+finalText.slice(pos));
 }

 // Coordinate packet rice with the existing pan timers. Keep examples out of the fixed timer list.
 {
   const r=find('turkey-mushroom-stroganoff'),[brown,sauce,finish]=r.beginnerTasks;
   const plan='Check the rice packet timing, including any rest. Allow time to heat the water in a separate saucepan. Follow the rice packet directions. For a 25-minute total, start the rice as you begin frying the turkey. For a longer total, start it earlier. For a shorter total, count back from serving. The onion, mushrooms, simmer and cream together take roughly a further twenty minutes';
   revise(r,0,plan+' '+brown.instructions.replace('Cook the rice as directed on the packet. ',''),
     {title:'Plan the rice and brown the turkey',riceCountdown:true,tools:[...brown.tools,'Plate'],
      check:'The turkey is browned and set aside to finish cooking in the sauce.',
      handoff:'Start the onion straight away. For a 20-minute rice total, start the rice with the onion. If your rice is already cooking, keep its timer running.'});
   const cue='Check the rice packet timing. If the rice is already cooking, keep its timer running. Otherwise, count cooking and resting time together. For a 20-minute total, start with the onion. For a 15-minute total, start with the mushrooms. For a 10-minute total, start with 2:00 left on the mushroom timer. Follow the packet directions and time any rest separately.';
   revise(r,1,cue+' '+sauce.instructions,{riceCountdown:true,uses:[...sauce.uses,'rice'],tools:[...sauce.tools,'Saucepan'],
     handoff:'Check the rice when its timer rings. Once the turkey passes the temperature check, lower the heat for the cream.'});
   revise(r,2,finish.instructions.replace('Serve over the drained rice.','Check the rice is tender and has rested as directed. Drain if needed, then serve the stroganoff over the rice.'),{uses:[...finish.uses,'rice'],tools:[...finish.tools,'Fork'],check:'The sauce is smooth and hot and the rice is tender.'});
 }
 {
   const r=find('beef-pepper-peanut-satay-rice'),[prep,fry]=r.beginnerTasks;
   const mix=prep.instructions.match(/In a jug,.*?until smooth\./)?.[0]||prep.instructions;
   const cue='Plan on a 9–11-minute cooking time for one batch of beef including the peppers and sauce. Add a 4–5-minute allowance per extra batch.';
   revise(r,0,mix+' Check the rice packet timing, including any rest. Follow the packet directions in a separate saucepan. '+cue+' Start whichever takes longer first. For 10-minute rice and one batch, start both together. For 10-minute rice and two batches, start the rice as the second batch goes in.',
     {title:'Mix the sauce and plan the rice',riceCountdown:true,handoff:'If the rice takes longer, start frying when the time left on the rice matches your estimate for the beef, peppers and sauce. Otherwise, move on to frying now.'});
   revise(r,1,fry.instructions.replace('Add the peppers','Check the rice packet timing as you fry. If you delayed the rice, start it when its cooking and resting time matches the time left for the beef, peppers and sauce. Keep any existing rice timer running. After the last batch, add the peppers'),{riceCountdown:true,uses:[...fry.uses,'rice'],tools:[...fry.tools,'Saucepan']});
 }
 // Keep the potato timer next to the action that starts it in these shared methods.
 for(const r of window.COOK_RECIPES){
   const [side,main,end]=r.beginnerTasks||[];
   if(!side||!main||!end||!/(?:Start the next task while the potatoes simmer|Start the filling while they cook)\./.test(side.instructions))continue;
   const mash=side.uses.includes('milk'),patty=main.title==='Shape and fry the patties';
   const merge=(t,other)=>{for(const key of ['uses','tools'])t[key]=[...new Set([...t[key],...other[key]])];};
   if(patty){
     const cue='As soon as the potatoes simmer, start shaping the patties. Check the potatoes at the bell and mash them when tender.';
     revise(r,0,'Cover the potato chunks with water. Bring to the boil and simmer for 12–15 minutes. '+cue,{title:'Start the potatoes',check:'The potatoes are simmering gently.',handoff:cue});
     const veg=end.uses.includes('carrots')?'Start the carrots as soon as the last batch goes into the frying pan.':'Start the vegetables when you turn the final batch of patties.';
     revise(r,1,main.instructions.replace('Fry in the oil',veg+' Fry in the oil'),{handoff:veg+' Keep frying and check the centre of each batch before serving.',check:'The patties are frying and you know when to start the vegetables.'});
     revise(r,2,end.instructions.replace('Serve with','When a fork slides easily into the potatoes, drain and mash with the butter and milk. Check that the patties have passed the previous cooking check. Serve with'),{});
     merge(end,side);end.tools.push('Second saucepan for the vegetables','Fork');side.uses=['potatoes'];side.tools=['Saucepan'];
   }else{
     const frying=main.title==='Fry the meat';
     const cue=frying?'Put the potato pan on to heat as soon as you start frying the meat.':'Put the potato pan on to heat when you add the meat to the softened onion.';
     const boil=cue+' Once the water boils, turn down the heat and simmer the potatoes for 12–15 minutes. Start the potato timer at the first simmer and keep cooking the meat alongside.';
     const ready=mash?'When a fork slides easily into the largest potato, drain and mash with the butter and milk.':'Check the largest potato is tender before draining.';
     const potato=side.uses[0];
     revise(r,0,'Cover the prepared potatoes with cold water in a saucepan. Leave the heat off for now. '+cue,{title:'Get the potatoes ready',check:'The potatoes are covered with water.',handoff:'Move straight on to the meat.',uses:[potato],tools:['Saucepan']});
     const mark=frying?'turning often.':'Add the meat.';
     const words=main.instructions.includes(mark)?main.instructions.replace(mark,mark+' '+boil):boil+' '+main.instructions;
     revise(r,1,words+(frying?'':' '+ready),{handoff:frying?'Once the meat passes its checks, make the sauce while the potatoes continue to simmer.':'Check the filling and potatoes are both ready before moving on.'});
     main.tools.push('Saucepan','Fork');main.uses.push(potato);
     const finish=frying?end:main;
     if(mash){finish.uses.push('milk','butter');finish.tools.push('Masher','Colander');}
     if(frying){finish.tools.push('Fork');revise(r,2,end.instructions.replace('Return the cooked meat',ready+' Return the cooked meat'));}
   }
 }
})();

// Apply the same chicken centre check in the short method and Cook Along.
// UK Food Standards Agency, Cooking your food (time and temperature combinations).
(() => {
 const r=window.COOK_RECIPES.find(x=>x.id==='lunch-ginger-chicken-noodle-soup');
 if(!r)return;
 const old='75°C in the thickest part with a food thermometer';
 const probe='75°C for 30 seconds in the thickest part, checked with a clean food thermometer';
 const edit=s=>s.replace(old,probe).replace('Slice the mushrooms and spring onions while the chicken cooks.','If needed, thinly slice the mushrooms and spring onions now on a clean board.');
 for(const key of ['steps','methodBeforeBeginner'])if(r[key])r[key]=r[key].map(edit);
 const tasks=r.beginnerTasks;
 tasks[2].instructions=edit(tasks[2].instructions)+' If it is below that, keep simmering and check again with a clean probe before shredding.';
 tasks[2].check='The thickest part has stayed at 75°C or above for 30 seconds.';
 tasks[2].tools=['Large saucepan','Clean food thermometer'];
 tasks[2].handoff='Only lift out the chicken once it passes the temperature check.';
 tasks[3].instructions='Lift the cooked chicken onto a clean plate with clean tongs.';
 tasks[3].tools=['Clean tongs','Clean plate'];
 tasks[3].check='The chicken is on a clean plate ready to shred.';
 tasks[4].tools=['Clean plate','Two forks'];
 tasks[5].title='Check the mushrooms and spring onions';
 tasks[5].instructions=edit(tasks[5].instructions);
 tasks[5].uses=['mushrooms','spring-onion'];
 tasks[5].tools=['Clean chopping board','Sharp knife'];
 r.steps[1]=r.steps[1].replace('Lift the chicken onto a clean board, using clean utensils.',tasks[3].instructions);
 r.prep.garlic='Peel and crush the measured garlic.';
 r.prep['spring-onion']='Trim and thinly slice the spring onions.';
})();

// Cook Along continuity: distinguish the start of a component's cooking time
// from its end-of-cooking checks. Preserve the original cooking times and
// temperatures; these are sequence corrections, not kitchen-tested recipes.
(() => {
  const get=id=>{const r=window.COOK_RECIPES.find(r=>r.id===id);if(!r)throw Error('Cooking continuity: '+id);return r;};
  const unique=(a,b)=>[...new Set([...a,...b])];
  function revise(r,i,instructions,meta={}){
    const t=r.beginnerTasks[i],old=t.instructions;
    for(const key of ['steps','methodBeforeBeginner']){
      if(!r[key])continue;
      if(r[key][t.sourceStage]?.includes(old))r[key][t.sourceStage]=r[key][t.sourceStage].replace(old,instructions);
      else if(r[key].length===r.beginnerTasks.length)r[key][i]=instructions;
      else throw Error(r.id+' cannot synchronise '+key+' task '+i);
    }
    Object.assign(t,meta,{instructions});
  }
  function splitCheck(t,phrase){
    const i=t.instructions.indexOf(phrase);
    if(i<0)throw Error('Cooking check not found: '+t.title);
    return [t.instructions.slice(0,i).trim(),t.instructions.slice(i)];
  }
  {
    const r=get('turkey-sage-meatballs-tomato-orzo'),ts=r.beginnerTasks;
    const [start,check]=splitCheck(ts[1],'Probe the centre');
    revise(r,0,ts[0].instructions.replace('in batches for 5 minutes','in batches for 5 minutes per batch').replace('Lift onto a plate.','Lift each browned batch onto a plate. The meatballs still need to finish cooking in the sauce.'));
    revise(r,1,start+' Start the simmer timer when the sauce is gently bubbling. Move on to start the orzo so it finishes with the meatballs.',{check:'The meatballs are simmering in the sauce and the timer is running.',handoff:'Read the orzo packet now. Allow time to bring the water to a boil and aim for the orzo to finish at the end of the simmer. Turn the meatballs halfway.'});
    revise(r,2,ts[2].instructions.replace('While the meatballs simmer, cook the orzo in a saucepan following the packet instructions.','Read the orzo packet and allow time to boil water. Start cooking the orzo in a separate saucepan when its packet cooking time remains on the meatball simmer. Keep the meatballs simmering and turn them halfway.').replace('Serve with the meatballs and tomato sauce.',check+' Only serve the orzo once the meatballs have passed this check and the sauce is ready.'),{check:'The courgette and orzo are tender, the meatballs have passed the temperature check and the sauce is hot.',uses:unique(ts[2].uses,['turkey-mince']),ingredientStates:{'turkey-mince':'Meatballs in the tomato sauce'},ingredientNotes:{'turkey-mince':'Already simmering — do not add more'},tools:unique(ts[2].tools,['Food thermometer','Tongs'])});
  }
  {
    const r=get('cajun-chicken-corn-potato-skillet'),ts=r.beginnerTasks;
    const [start,end]=splitCheck(ts[1],'Probe the centre');
    const check=end.replace('Move the cooked chicken to a clean plate.','').trim();
    revise(r,1,start.replace('Fry for 7–9 minutes, turning often with tongs. Start the vegetable skillet as soon as the chicken is frying. Return to this pan to turn and check the chicken.','Keep the chicken in a single layer; cook in batches if your pan is crowded. Fry for 7–9 minutes per batch, turning often with tongs. Before removing any earlier batch, '+check.replace(/^Probe/,'probe')+' Keep those batches hot on a clean covered plate. When the last batch starts frying, move straight on to the vegetable skillet.'),{check:'The last batch of chicken is frying in a single layer; all earlier batches, if any, have passed the temperature check.',whileCooking:undefined,handoff:'Start the vegetable skillet when the last chicken batch goes into the pan. Keep its timer running and turn the chicken frequently.'});
    revise(r,2,ts[2].instructions.replace('Keep an eye on the chicken while the vegetables cook. Once the chicken has passed the doneness check from the previous task, serve it with the hot vegetables and sliced spring onions.','Turn the chicken often and check it as soon as its timer sounds. '+check+' Return any cooked earlier batches to the pan briefly to heat through if needed. Serve only when the chicken has passed its checks and the vegetables are hot. Scatter over the sliced spring onions.'),{check:'The corn and potatoes are hot, and all batches of chicken have passed the temperature check.',uses:unique(ts[2].uses,['chicken-breast']),ingredientStates:{'chicken-breast':'Cajun chicken from the previous step','baby-potatoes':'Boiled potatoes'},ingredientNotes:{'chicken-breast':'Already frying — do not add more','baby-potatoes':'From the first cooking step'},tools:unique(ts[2].tools,['Tongs','Food thermometer'])});
  }
  {
    const r=get('chicken-olive-cacciatore'),ts=r.beginnerTasks;
    const i=ts.findIndex(t=>t.title==='Simmer the chicken');
    const [start,check]=splitCheck(ts[i],'Check the thickest centre');
    revise(r,i,start+' Start the chicken simmer timer. Get the potatoes on so the mash can finish with the chicken.',{check:'The chicken is simmering gently and its timer is running.',handoff:'Move on to the potatoes when the chicken starts simmering. Allow time for their water to boil and stir the chicken occasionally.'});
    revise(r,i+1,ts[i+1].instructions.replace('Meanwhile cover','While the chicken simmers, cover')+' When the chicken simmer timer sounds, check the chicken as directed in the final step.',{handoff:'When the mash is ready and the chicken timer sounds, move on to the final chicken check. Keep the mash covered.'});
    revise(r,i+2,check+' '+ts[i+2].instructions,{check:'The chicken has passed its temperature check and the mash and sauce are hot.',tools:unique(ts[i+2].tools,['Food thermometer'])});
  }
  {
    const r=get('pork-schnitzel-potatoes'),ts=r.beginnerTasks;
    const i=ts.findIndex(t=>t.title.startsWith('Bake for 20–25 minutes'));
    const last=ts.at(-1);
    const start='Bake for 20–25 minutes, turning halfway. Start the potatoes as soon as the schnitzels go in. Keep the oven timer running.';
    const finish='When the oven timer sounds, check the schnitzels are crisp and thoroughly cooked: use a clean probe to check the thickest parts reach 75°C for 30 seconds. If not, bake longer and check again. ';
    revise(r,i,start,{title:'Bake the schnitzels',check:'The schnitzels are in the oven and the timer is running.',handoff:'Start the potatoes now. Return to the oven to turn the schnitzels halfway and check them at the end.'});
    revise(r,i+1,'Cover the potatoes with cold water, bring to the boil and simmer for 15–20 minutes. Start the potato timer and move on to plan the peas.' ,{check:'The potatoes are simmering and their timer is running.',handoff:'Start cooking the peas so they finish near the end of the potato and oven timers. Check the potatoes with a fork before draining.'});
    revise(r,i+2,'Read the pea packet. Start the peas when their packet cooking time remains on the potato or oven timer, whichever is due to finish later. Cook following the packet. Check the potatoes when their timer sounds; if a fork slides through the largest piece, drain them, otherwise continue simmering and check again.',{uses:unique(ts[i+2].uses,['baby-potatoes']),ingredientStates:{'baby-potatoes':'Potatoes simmering in the other pan'},ingredientNotes:{'baby-potatoes':'Already cooking — do not add more'},tools:unique(ts[i+2].tools,['Fork','Colander']),check:'The potatoes are tender and drained, and the peas are cooked and hot.',handoff:'Move on to the final oven check when the schnitzel timer sounds. Make sure the potatoes and peas are hot.'});
    revise(r,ts.length-1,finish+last.instructions,{check:'The schnitzels have passed the temperature check and the potatoes and peas are hot.',tools:unique(last.tools,['Food thermometer','Oven gloves'])});
  }
  {
    const r=get('pork-toad-hole'),ts=r.beginnerTasks;
    const i=ts.findIndex(t=>t.title==='Add batter and bake');
    const [start,check]=splitCheck(ts[i],'Check the thickest centre');
    revise(r,i,start,{check:'The tin is back in the preheated oven, the oven timer is running and the door is shut.'});
    const last=ts.at(-1);
    revise(r,ts.length-1,'Wait for the oven timer, then check the batter is well risen and set, not wet underneath. '+check.replace('the thickest centre','the centre of the thickest sausage')+' '+last.instructions,{check:'The batter is set, the sausages have passed the temperature check, and the gravy and peas are hot.',tools:unique(last.tools,['Food thermometer','Oven gloves'])});
  }
  // A long braise/slow cook is less predictable than its side. Use the
  // tenderness check before starting the rice rather than promising that
  // both timers will necessarily end together.
  for(const id of ['beef-paprika-goulash','beef-coconut-lemongrass','beef-japanese-style-curry','slow-beef-black-bean','slow-smoky-three-bean']){
    const r=get(id),ts=r.beginnerTasks;
    const i=ts.findIndex(t=>t.title==='Cook the rice'),main=ts[i-1];
    revise(r,i-1,main.instructions+' Read the rice packet before the main cooking time ends. Start the rice only once the main dish passes its cooking and tenderness checks.',{handoff:'Check the rice packet now. Once the main dish is hot and fully tender, cook the rice and keep the main dish hot until serving.'});
    const rice=ts[i];
    const keep=id.startsWith('slow-')?'Keep the finished slow-cooker dish covered on LOW while the rice cooks.':'Keep the tender beef and sauce covered over low heat while the rice cooks. If the sauce needs reducing, uncover it during the rice cooking time and stir occasionally.';
    revise(r,i,'Read the packet for the rice cooking and resting times. '+keep+' Cook the measured rice in a separate saucepan using the water amount, heat and time on its packet. Start the packet reminder when cooking begins. Drain only if the packet method requires it.',{handoff:'Serve once the rice is tender and the main dish is hot and ready.'});
    if(!id.startsWith('slow-')&&ts.at(-1).instructions.includes('If the sauce is thin once the meat is tender, uncover and simmer for 5–10 minutes.')){
      revise(r,ts.length-1,ts.at(-1).instructions.replace('If the sauce is thin once the meat is tender, uncover and simmer for 5–10 minutes.','If the sauce needed reducing, check it has thickened. Make sure it is hot before serving.'));
    }
  }
  {
    const r=get('chicken-adobo-rice'),ts=r.beginnerTasks;
    const i=ts.findIndex(t=>t.title==='Simmer and reduce');
    const [,check]=splitCheck(ts[i],'Check the thickest centre');
    // Let the covered stage finish before moving on to the shorter reduction.
    revise(r,i,'Cover and simmer for 25 minutes, stirring occasionally. Read the rice packet now and allow time to heat its water. Start rice early enough to finish alongside the 5–10-minute uncovered reduction that follows.',{check:'The chicken is simmering and the covered-stage timer is running.',handoff:'Move on to plan the rice while the covered simmer runs. Only uncover the chicken after its full 25-minute covered stage.'});
    revise(r,i+1,'Read the rice packet for the cooking and resting times. Start the rice so it finishes alongside the 5–10-minute uncovered reduction, allowing for any remaining covered cooking time and time to boil the water. Cook the rice in a separate saucepan using its packet directions. When the chicken has completed its full 25-minute covered simmer, uncover and simmer for a further 5–10 minutes until the sauce lightly coats a spoon. Start the reduction timer and move on to the broccoli. Add a splash of water if drying before the chicken is cooked.',{check:'The covered chicken stage is complete, the sauce is reducing and the rice is planned or cooking.',handoff:'Start the broccoli during the uncovered reduction. Keep both the reduction and rice timers running.',tools:unique(ts[i+1].tools,['Wooden spoon'])});
    revise(r,i+2,'Boil the broccoli in a separate pan for 4–6 minutes until tender. Aim for it to finish with the rice and uncovered chicken reduction. Check the rice at its packet time and drain only if required. Drain the broccoli carefully when a fork pierces the stems. When the reduction timer sounds, '+check.replace(/^Check/,'check')+' Only serve when all three components are ready.',{check:'Broccoli and rice are tender, and the chicken has passed the temperature check.',uses:unique(ts[i+2].uses,['rice']),ingredientStates:{rice:'Rice from the previous cooking step'},ingredientNotes:{rice:'Already cooking — do not add more'},tools:unique(ts[i+2].tools,['Food thermometer','Colander','Fork'])});
  }
  // The dough must not be added just because the first timer has sounded.
  for(const id of ['chicken-leek-dumpling-supper','beef-mushroom-spoon-dumplings','pork-carrot-sage-dumpling-stew','lamb-leek-spoon-dumpling-stew']){
    const r=get(id),ts=r.beginnerTasks;
    const [start,check]=splitCheck(ts[0],'When the timer finishes,');
    const meatKey=ts[0].uses[0],flavourKey=ts[0].uses[4];
    revise(r,0,start,{uses:ts[0].uses.filter((_,i)=>i!==4),tools:ts[0].tools.filter(tool=>tool!=='Food thermometer'),check:'The stew is simmering gently and the first timer is running.',handoff:'Move on as soon as the first simmer timer starts. Do not add the dumpling dough yet.'});
    revise(r,1,ts[1].instructions.replace('Leave the dough in its bowl. Wait until the stew has finished its initial simmer and the meat is cooked before adding the dumplings.','Leave the dough in its bowl until the first simmer timer sounds. The next step checks the meat and vegetables before any dumplings are added.'),{handoff:'Wait for the first simmer timer. Then go to the next step to check the stew before dropping in the dumplings.'});
    const original=ts[2].instructions;
    const prefix=original.match(/^Once the initial 10-minute simmer is finished,? (?:and the meat is safely cooked, |check that the meat is cooked through\. )/);
    if(!prefix)throw Error(id+' dumpling start mismatch');
    revise(r,2,check.replace('When the timer finishes, Probe','When the first simmer timer finishes, probe')+' '+original.slice(prefix[0].length).replace(/^use two spoons/,'Use two spoons'),{uses:unique(ts[2].uses,[meatKey,flavourKey]),ingredientStates:{'self-raising-flour':'Prepared dumpling dough',[meatKey]:'Meat in the simmering stew'},ingredientNotes:{'self-raising-flour':'Use the dough from the previous step',[meatKey]:'Already in the stew — do not add more'},tools:unique(ts[2].tools,['Food thermometer','Wooden spoon']),check:'The stew has passed its meat and vegetable checks and the dumplings are fluffy all the way through.'});
  }
})();

// Portion scaling: a pan's capacity and unit-by-unit instructions are not
// ingredient totals. Review comparisons (original instructions below):
// https://www.bbcgoodfood.com/recipes/french-toast
// https://www.bbcgoodfood.com/recipes/shakshuka
// https://www.bbcgoodfood.com/recipes/one-pot-tomato-orzo
// https://realfood.tesco.com/videos/one-pan-orzo-and-prawns.html
// https://www.bbcgoodfood.com/recipes/yorkshire-puddings-for-two
(() => {
  const get=id=>{const r=window.COOK_RECIPES.find(x=>x.id===id);if(!r)throw Error(id);return r;};
  function replace(r,from,to){
    let edited=0;
    for(const key of ['steps','methodBeforeBeginner'])if(r[key])r[key]=r[key].map(s=>s.replaceAll(from,to));
    for(const t of r.beginnerTasks){
      if(t.instructions.includes(from)){t.instructions=t.instructions.replaceAll(from,to);edited++;}
      if(t.title.includes(from))t.title=t.title.replaceAll(from,to);
    }
    if(!edited)throw Error(r.id+' portion wording not found: '+from);
  }
  const french=get('breakfast-cinnamon-french-toast');
  replace(french,'Cook two slices for 3–4 minutes each side','Fry only as many slices as fit in one layer without touching, up to two slices at a time, for 3–4 minutes each side');
  french.beginnerTasks.find(t=>t.instructions.startsWith('Fry only as many slices')).title='Fry the French toast in batches';
  const toasties=get('lunch-cheddar-tomato-toasties');
  replace(toasties,'Place in one or two sandwiches, depending on pan size.','Cook as many sandwiches as fit comfortably in a single layer, up to two at a time.');
  toasties.beginnerTasks.find(t=>t.instructions.startsWith('Cook as many sandwiches')).title='Cook the toasties in batches';
  const shakshuka=get('breakfast-smoky-pepper-shakshuka');
  replace(shakshuka,'Warm flatbreads according to the pack instructions and serve one per person with two eggs and tomato sauce.','Warm the flatbreads following their packet directions. Serve two eggs per person with tomato sauce and a flatbread.');
  replace(shakshuka,'Make eight wells in the sauce.','Make a separate well for every egg. If needed, divide the sauce between lidded pans so all the eggs fit without crowding.');
  shakshuka.beginnerTasks.find(t=>t.instructions.startsWith('Make a separate well')).title='Make room for the eggs';
  const fajitas=get('veggie-fajitas');
  replace(fajitas,'Heat a large frying pan over medium-high heat and cook the vegetables in two batches for 6–8 minutes each, turning occasionally, until tender with golden edges. Put the first batch back in the mixing bowl while you fry the second.','Heat a large frying pan over medium-high heat. Fry the vegetables in uncrowded batches for 6–8 minutes per batch, turning occasionally until tender and lightly browned. Transfer each cooked batch to a clean bowl. Return all the vegetables briefly to the pan to heat through if needed.');
  const satay=get('beef-pepper-peanut-satay-rice');
  replace(satay,'For 10-minute rice and two batches, start the rice as the second batch goes in.','For 10-minute rice and multiple beef batches, start the rice as the last batch goes into the pan.');
  const eggMayo=get('lunch-egg-cress-sandwiches');
  replace(eggMayo,'Put six eggs in a saucepan in a single layer and cover them with cool water by about 2 cm.','Put the measured eggs in a saucepan in a single layer. If the quantity includes a half egg, boil the next whole egg and use only the required half after peeling. Cover the eggs with cool water by about 2 cm.');
  replace(eggMayo,'Crack and peel all six eggs, checking for pieces of shell.','Crack and peel the boiled eggs, checking for pieces of shell. Use the measured quantity of egg in the filling and promptly refrigerate any unused half in a covered container.');
  eggMayo.beginnerTasks.find(t=>t.instructions.startsWith('Put the measured eggs')).title='Put the eggs on to boil';
  eggMayo.beginnerTasks.find(t=>t.instructions.startsWith('Crack and peel the boiled eggs')).title='Peel and measure the boiled eggs';
  for(const id of ['chicken-carrot-yorkshire-dinner','beef-mushroom-yorkshire-pudding-dinner','pork-pea-yorkshire-dinner','lamb-leek-yorkshire-dinner']){
    const r=get(id),bake=r.beginnerTasks[0],fill=r.beginnerTasks[1],serve=r.beginnerTasks[2];
    replace(r,'Put 105g of the flour into a bowl and reserve 15g for the gravy.','Set aside 15g of the measured flour for the gravy. Put all the remaining flour into the batter bowl.');
    replace(r,'Put half the oil in a small metal roasting tin and heat it in the oven for 5 minutes.','Use enough metal roasting tin space to keep the batter shallow; for larger portions, divide it between tins rather than making one deeper pudding. Put half the measured oil into the tin or tins and heat in the oven for 5 minutes.');
    replace(r,'Start the filling while it bakes.','Start the filling as soon as the batter goes into the oven. Check the pudding when its timer sounds and take it out when puffed and set.');
    replace(r,'Sprinkle the reserved 15g of flour over the filling','Sprinkle the flour reserved for the gravy over the filling');
    bake.ingredientNotes={...bake.ingredientNotes,'plain-flour':'All the measured flour except the reserved gravy amount','rapeseed-oil':'Half the measured oil'};
    fill.ingredientNotes={...fill.ingredientNotes,'plain-flour':'Reserved gravy flour from the first step','rapeseed-oil':'Remaining half'};
    bake.check='The batter is in its hot tin and the baking timer is running.';
    bake.handoff='Start the filling straight away. Check the pudding when the oven timer sounds; remove it when puffed and set, even if the filling is not yet ready.';
    fill.handoff='Check that the filling passes the meat and vegetable checks and that the Yorkshire pudding is fully baked before serving.';
    replace(r,'Use oven gloves to lift the tin out.','If the pudding has not yet been removed, use oven gloves to lift the tin out once it is puffed and set. Check that the filling has passed its cooking checks.');
    r.prep.eggs='Use the egg quantity shown. If it includes part of an egg, beat one egg in a separate bowl and measure the required fraction before adding it to the batter.';
  }
})();
