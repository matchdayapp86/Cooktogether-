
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
