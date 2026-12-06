// Run with a localhost static server: node tests/browser.cjs [base URL]
// Playwright must be installed in the environment. No production test hooks are added.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const base = (process.argv[2] || 'http://127.0.0.1:8000').replace(/\/$/,'');
const artifacts = process.env.COOK_TEST_ARTIFACTS || '/tmp/cooktogether-tests';
fs.mkdirSync(artifacts,{recursive:true});
const source=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
// Instrument a browser-only response to inspect exhaustive data and state, while
// the interaction checks below still use the actual buttons and event handlers.
const hooks=`window.cookTest={
 recipes:RECIPES,prepNoteForStart,renderBeginnerTask,categoryMatch,recipeStock,schoolLessons:COOKING_SCHOOL_LESSONS,
 estimatedRecipeCost:(recipe,portions=recipe.servings)=>recipeCost(recipe,portions),recipeById,getState:()=>state,getTimers:()=>beginnerTimers,getProgress:()=>guideProgress(),
 expireTimers:()=>{beginnerTimers.forEach(t=>t.deadline=Date.now()-1000);tickBeginnerTimers();},
 open:(id,index)=>{openCookAlong(id);guideProgress().step=index+1;save();renderCookAlong();},
 renderAll:()=>{guideServings=4;return RECIPES.flatMap(r=>guideTasks(r).map((t,i)=>({recipe:r.id,index:i,html:renderBeginnerTask(r,i),keys:CookIllustrations.selectTask(t.instructions,{recipeId:r.id,taskIndex:i,skills:t.skills})})));}
};`;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try {
 const context=await browser.newContext({viewport:{width:390,height:844}});
 const shopContext=await browser.newContext({viewport:{width:390,height:844},timezoneId:'Europe/London'});
 const shopPage=await shopContext.newPage();
 await shopPage.clock.install({time:new Date('2026-12-05T23:58:00Z')});
 await shopPage.clock.pauseAt(new Date('2026-12-05T23:59:00Z'));
 await shopPage.addInitScript(()=>{
   const key='cook-together-demo-v1';
   if(localStorage.getItem(key))return;
   localStorage.setItem(key,JSON.stringify({version:1,
     plan:{Friday:{id:'tomato-pasta',servings:4,date:'2026-12-04'},
       Saturday:{id:'chicken-satay-cucumber-rice',servings:4,date:'2026-12-05'},
       Sunday:{id:'chicken-tikka-masala-rice',servings:4,date:'2026-12-06'}},
     cooked:{Friday:{id:'tomato-pasta',servings:4,when:'2026-12-04T18:00:00Z'}},
     inventory:{'rice::g':{id:'rice',name:'Basmati rice',qty:150,unit:'g',aisle:'Cupboard'}}
   }));
 });
 await shopPage.goto(base+'/#shopping');
 const shopLists=shopPage.locator('.shopping-list-choice');
 assert.deepEqual(await shopLists.evaluateAll(lists=>lists.map(list=>list.dataset.shoppingList)),['all','Saturday','Sunday']);
 const fullList=shopLists.first();
 const satay=shopPage.locator('[data-shopping-list="Saturday"]');
 const tikka=shopPage.locator('[data-shopping-list="Sunday"]');
 const rice=list=>list.locator('.shopping-item:has([data-key="rice::g"])');
 await fullList.locator('summary').click();
 assert.match(await rice(fullList).innerText(),/450g/);
 await fullList.locator('summary').click();
 await satay.locator('summary').click();
 const pantryCheck=satay.locator('.shopping-pantry-check');
 assert.match(await pantryCheck.innerText(),/Basmati rice\s+150g from Pantry/);
 await pantryCheck.getByRole('button',{name:'Edit pantry amount for Basmati rice'}).click();
 await shopPage.getByLabel('Amount in stock (g)').fill('100');
 await shopPage.getByRole('button',{name:'Save amount'}).click();
 assert.match(await pantryCheck.innerText(),/100g from Pantry/);
 assert.match(await rice(satay).innerText(),/200g/);
 await tikka.locator('summary').click();
 assert.match(await rice(tikka).innerText(),/300g/);
 await rice(tikka).getByRole('checkbox').click();
 assert.equal(await rice(tikka).count(),0);
 assert.match(await rice(satay).innerText(),/200g/);
 await shopPage.reload();
 assert.equal(await rice(tikka).count(),0);
 await shopPage.clock.fastForward(61000);
 assert.equal(await satay.count(),0);
 assert.equal(await tikka.count(),1);
 await shopPage.goto(base+'/#planner');
 assert.equal(await shopPage.getByText('Peanut satay chicken with cucumber rice',{exact:true}).count(),0);
 await shopPage.clock.fastForward(86400000);
 assert.equal(await shopPage.getByText('Chicken tikka masala with basmati rice',{exact:true}).count(),0);
 await shopContext.close();
 console.log('Per-meal purchases, pantry corrections, shared stock and expiry at local midnight passed.');
 const page=await context.newPage(); page.setDefaultTimeout(7000); const errors=[]; const broken=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)broken.push(r.status()+' '+r.url());});
 await context.route('**/app.js?*',route=>route.fulfill({contentType:'text/javascript',body:source.replace('const initial=location.hash.slice(1);',hooks+'\nconst initial=location.hash.slice(1);')}));
 await context.addInitScript(()=>localStorage.setItem('cook-together-home-layout','classic'));
 await page.goto(base+'/');
 const mobileNav=page.getByRole('navigation',{name:'Mobile navigation'});
 const carousel=page.locator('#home-feature');
 assert(await carousel.locator('img').evaluate(img=>img.complete&&img.naturalWidth>0));
 assert.equal(await page.locator('main').getByText('Cooking School',{exact:false}).count(),0);
 const mobileLabels=['Home','Recipes','Meal Planning','Shopping','Pantry','Settings'];
 for(const [label,route] of [['Recipes','recipes'],['Meal Planning','planner'],['Shopping','shopping'],['Pantry','pantry'],['Settings','settings'],['Home','home']]){
   const tab=mobileNav.getByRole('button',{name:label,exact:true});
   await tab.click();
   assert.equal(new URL(page.url()).hash,'#'+route);
   assert.equal(await tab.getAttribute('aria-current'),'page');
   assert.deepEqual(await mobileNav.getByRole('button').allTextContents(),mobileLabels);
 }
 const welcome=page.locator('.home-welcome');
 assert(await welcome.getByRole('heading',{name:'Welcome to It’s Cooking Simple'}).isVisible());
 assert.equal(await welcome.getByRole('heading').count(),1);
 assert.match(await welcome.innerText(),/See what I can cook[\s\S]*three peppers and you already have two, the list shows one to buy[\s\S]*Cook Along/);
 assert.match(await page.locator('.home-food-waste').innerText(),/1\.05 billion tonnes of food waste/);
 assert.equal(await page.locator('main nav, main .beginner-home-choice, main .home-today').count(),0);
 assert(await carousel.evaluate(el=>Boolean(el.compareDocumentPosition(document.querySelector('.home-welcome'))&Node.DOCUMENT_POSITION_FOLLOWING)));
 const counter=carousel.locator('.home-slide-count');
 const startingTitle=await carousel.locator('h2').innerText();
 assert(await page.getByRole('heading',{name:'Fancy some inspiration?'}).isVisible());
 assert.match(await counter.innerText(),/^1 of /);
 await page.waitForFunction(()=>document.querySelector('.home-slide-count')?.textContent.startsWith('2 of '));
 assert.notEqual(await carousel.locator('h2').innerText(),startingTitle);
 await carousel.getByRole('button',{name:'Pause'}).click();
 await carousel.getByRole('button',{name:'Previous recipe'}).click();
 assert.equal(await carousel.locator('h2').innerText(),startingTitle);
 await carousel.getByRole('button',{name:'Next recipe'}).click();
 assert.match(await counter.innerText(),/^2 of /);
 const imageBox=await carousel.locator('.home-slide').boundingBox();
 await page.mouse.move(imageBox.x+imageBox.width*.75,imageBox.y+imageBox.height*.5);
 await page.mouse.down();
 await page.mouse.move(imageBox.x+imageBox.width*.25,imageBox.y+imageBox.height*.5,{steps:5});
 await page.mouse.up();
 assert.match(await counter.innerText(),/^3 of /);
 const readCarousel=async()=>{
   const ids=[];
   const mealTypes=new Set();
   for(let index=0;index<10;index++){
     const id=await carousel.getByRole('link',{name:'View recipe'}).getAttribute('data-id');
     ids.push(id);
     mealTypes.add((await carousel.locator('.home-preview-label').innerText()).split(' · ')[0]);
     await carousel.getByRole('button',{name:'Next recipe'}).click();
   }
   assert.equal(new Set(ids).size,10);
   assert.deepEqual([...mealTypes].sort(),['Breakfast','Dinner','Lunch']);
   assert.equal(await carousel.getByRole('link',{name:'View recipe'}).getAttribute('data-id'),ids[0]);
   return ids;
 };
 const firstBatch=await readCarousel();
 await mobileNav.getByRole('button',{name:'Shopping',exact:true}).click();
 await page.goBack();
 assert.equal(await counter.innerText(),'1 of 10');
 const secondBatch=await readCarousel();
 assert(secondBatch.every(id=>!firstBatch.includes(id)));
 await page.reload();
 assert.equal(await counter.innerText(),'1 of 10');
 await carousel.getByRole('button',{name:'Pause'}).click();
 const thirdBatch=await readCarousel();
 assert(thirdBatch.every(id=>!secondBatch.includes(id)));
 const rendered=await page.evaluate(()=>cookTest.renderAll());
 assert(rendered.length>1000);
 for(const t of rendered){
   assert(!t.html.includes('undefined'),t.recipe+' '+t.index);
   for(const key of t.keys)assert(fs.existsSync(path.join(__dirname,'../assets/techniques',key+'.svg'))||fs.existsSync(path.join(__dirname,'../assets/techniques',key+'.webp')),'Missing illustration for '+key);
 }
 const prep=await page.evaluate(()=>cookTest.recipes.flatMap(r=>r.ingredients.map(i=>({recipe:r.id,ingredient:i[1],freshOnion:window.CookRecipePageData.onionWeights.has(i[0]),note:cookTest.prepNoteForStart(r,i),keys:CookIllustrations.select(cookTest.prepNoteForStart(r,i),{ingredient:i[1].toLowerCase()})}))));
 const onions=prep.filter(r=>r.freshOnion);
 for(const row of onions){
  if (/\bgrate\b/.test(row.note)) {
   assert(!row.keys.includes('grate'),'Cheese grating picture appeared on onion prep');
  } else {
   assert(row.keys.length>0,'Missing onion action: '+JSON.stringify(row));
  }
  assert(/root/.test(row.note),'Missing root instruction: '+row.recipe);
 }
 fs.writeFileSync(path.join(artifacts,'illustration-audit.json'),JSON.stringify({tasks:rendered.map(({html,...t})=>t),prep},null,2));
 console.log(`Rendered ${rendered.length} cooking tasks; checked ${prep.length} prep notes, including ${onions.length} onions.`);
 // Normal recipe/portion/guide interaction.
 await mobileNav.getByRole('button',{name:'Recipes',exact:true}).click();
 assert(await page.getByRole('heading',{name:'What can you cook with?'}).isVisible());
 await page.getByRole('button',{name:'Skip for now'}).click();
 const tab=name=>page.locator(`[data-action="filter"][data-filter="${name}"]`);
 const recipeIds=()=>page.locator('#recipe-results .recipe-open').evaluateAll(cards=>cards.map(card=>card.dataset.id));
 const allRecipeIds=await recipeIds();
 const browserToggle=page.locator('.recipe-category-browser summary');
 assert(!await tab('Slow Cooker').isVisible());
 assert(await tab('Breakfast').isVisible());
 await browserToggle.focus();
 await page.keyboard.press('Enter');
 assert(await tab('Slow Cooker').isVisible());
 assert(await tab('Favourites').isVisible());
 assert(await page.locator('.recipe-category-groups').evaluate(panel=>panel.scrollWidth<=panel.clientWidth));
 assert.equal(await page.locator('#recipe-results .recipe-card .recipe-meta strong').getByText(/^Estimated cost £/).count(),allRecipeIds.length);
 const costs=await page.evaluate(()=>{
   const get=cookTest.recipeById,cost=cookTest.estimatedRecipeCost;
   return {
     catalogue:cookTest.recipes.every(r=>cost(r)>0),
     unpriced:cookTest.recipes.filter(r=>!(r.cost>0)).length,
     four:cost(get('chilli-cheddar-jacket-potatoes'),4),
     two:cost(get('chilli-cheddar-jacket-potatoes'),2),
     roast:cost(get('sunday-roast-chicken'),4),
     roastFive:cost(get('sunday-roast-chicken'),5),
     basicRoast:cost(get('sunday-roast-chicken~0'),4),
     oldCost:cost(get('chicken-fajitas')),sourceCost:get('chicken-fajitas').cost
   };
 });
 assert(costs.catalogue&&costs.unpriced>0);
 assert(Math.abs(costs.four/2-costs.two)<0.001,'Jacket potato ingredients should scale with portions');
 assert(costs.roast>costs.basicRoast,'Selected roast trimmings should change the estimate');
 assert(costs.roastFive>costs.roast+4.95,'The five-portion roast needs a second whole chicken');
 assert.equal(costs.oldCost,costs.sourceCost);
 const idsByTab=new Map();
 for(const name of ['Beef','Fish','Vegetarian','Chicken','Dinner']){
   await tab(name).click();
   idsByTab.set(name,await recipeIds());
   assert(idsByTab.get(name).length>0);
   await tab(name).click();
 }
 assert.equal(await tab('All').getAttribute('aria-pressed'),'true');
 const selected=['Beef','Fish','Vegetarian'];
 for(const name of selected)await tab(name).click();
 for(const name of selected){
   assert.equal(await tab(name).getAttribute('aria-pressed'),'true');
   assert(await tab(name).locator('.recipe-category-check').isVisible());
 }
 const combined=await recipeIds();
 assert.deepEqual(new Set(combined),new Set(selected.flatMap(name=>idsByTab.get(name))));
 assert.equal(await tab('All').getAttribute('aria-pressed'),'false');
 await tab('Dinner').click();
 const dinnerIds=new Set(idsByTab.get('Dinner'));
 assert.deepEqual(new Set(await recipeIds()),new Set(combined.filter(id=>dinnerIds.has(id))));
 await tab('Dinner').click();
 await page.locator('#recipe-results .recipe-open').first().click();
 await page.goBack();
 for(const name of selected)assert.equal(await tab(name).getAttribute('aria-pressed'),'true');
 await page.getByRole('button',{name:'Remove Fish filter'}).click();
 assert.equal(await tab('Fish').getAttribute('aria-pressed'),'false');
 assert.deepEqual(new Set(await recipeIds()),new Set([...idsByTab.get('Beef'),...idsByTab.get('Vegetarian')]));
 await tab('All').click();
 assert.deepEqual(await recipeIds(),allRecipeIds);
 await tab('Dinner').click();
 await tab('Chicken').click();
 const chickenDinners=idsByTab.get('Chicken').filter(id=>dinnerIds.has(id));
 assert(chickenDinners.length>0&&chickenDinners.length<dinnerIds.size);
 assert.deepEqual(await recipeIds(),chickenDinners);
 await browserToggle.click();
 assert(await page.getByRole('button',{name:'Remove Chicken filter'}).isVisible());
 assert(await page.getByRole('button',{name:'Remove Dinner filter'}).isVisible());
 await page.getByRole('button',{name:'Remove Chicken filter'}).click();
 assert.deepEqual(await recipeIds(),idsByTab.get('Dinner'));
 await tab('All').click();
 const dinnerTab=page.locator('[data-action="filter"][data-filter="Dinner"]');
 await dinnerTab.click();
 const recipeSearch=page.locator('#recipe-search');
 await recipeSearch.fill('potato d');
 assert(await page.getByRole('option',{name:/^Potatoes Ingredient$/i}).isVisible());
 await recipeSearch.press('Escape');
 assert.equal(await recipeSearch.getAttribute('aria-expanded'),'false');
 await recipeSearch.fill('chicken');
 const recipeSort=page.getByLabel('Sort by nutrition');
 assert.deepEqual(await recipeSort.locator('option').allTextContents(),['Default order','Least calories','Least salt','Most fibre','Most protein']);
 assert.equal(await page.getByRole('group',{name:'Recipe categories'}).getByRole('button',{name:'Nutrition',exact:true}).count(),0);
 const defaultChickenOrder=await page.locator('#recipe-results .recipe-open').evaluateAll(cards=>cards.map(card=>card.dataset.id));
 await recipeSort.selectOption('calories');
 assert.equal(await dinnerTab.getAttribute('aria-pressed'),'true');
 const calories=await page.locator('#recipe-results .recipe-nutrition-metric').evaluateAll(labels=>labels.map(label=>parseFloat(label.textContent)).filter(Number.isFinite));
 assert(calories.length>1);
 assert.deepEqual(calories,[...calories].sort((a,b)=>a-b));
 await recipeSort.selectOption('');
 assert.deepEqual(await page.locator('#recipe-results .recipe-open').evaluateAll(cards=>cards.map(card=>card.dataset.id)),defaultChickenOrder);
 const scrolledRecipe=page.locator('#recipe-results .recipe-open').nth(10);
 await scrolledRecipe.scrollIntoViewIfNeeded();
 const listScroll=await page.evaluate(()=>window.scrollY);
 assert(listScroll>0,'The recipe must be below the top of the list');
 const recipeDetail=page.locator('.recipe-detail');
 await scrolledRecipe.click();
 await recipeDetail.waitFor();
 assert.match(new URL(page.url()).pathname,/\/recipes\/[a-z0-9-]+\/$/);
 assert.equal(await recipeDetail.getAttribute('role'),null);
 await page.goBack();
 await recipeDetail.waitFor({state:'detached'});
 assert(new URL(page.url()).hash==='#recipes');
 assert.equal(await recipeSearch.inputValue(),'chicken');
 assert.equal(await dinnerTab.getAttribute('aria-pressed'),'true');
 assert(await scrolledRecipe.evaluate(button=>button===document.activeElement));
 assert(Math.abs(await page.evaluate(()=>window.scrollY)-listScroll)<=1,'Back must restore the list scroll position');
 await page.goForward();
 await recipeDetail.waitFor();
 await recipeDetail.getByRole('link',{name:'Back to recipes'}).click();
 await recipeDetail.waitFor({state:'detached'});
 assert.equal(await dinnerTab.getAttribute('aria-pressed'),'true');
 await page.locator('[data-action="filter"][data-filter="All"]').click();
 await recipeSearch.fill('potato fritata');
 assert.match(await page.locator('#recipe-suggestion-0').innerText(),/Potato, spinach and cheddar frittata/);
 await recipeSearch.press('ArrowDown');
 await recipeSearch.press('Enter');
 await recipeDetail.waitFor();
 assert.match(new URL(page.url()).pathname,/\/recipes\/breakfast-potato-spinach-frittata\/$/);
 await page.goBack();
 assert.equal(await recipeSearch.inputValue(),'potato fritata');
 assert(await recipeSearch.evaluate(field=>document.activeElement===field));
 await dinnerTab.click();
 await recipeSearch.fill('shepherd');
 const shepherdDetails=page.locator('#recipe-results .recipe-open[data-id="shepherds-pie"]');
 await shepherdDetails.click();
 await page.keyboard.press('Escape');
 await recipeDetail.waitFor({state:'detached'});
 await shepherdDetails.click();
 await page.locator('#recipe-view-portions').selectOption('2');
 await page.locator('[data-action="guide-start"]').click();
 assert((await page.locator('.guide-meta').innerText()).includes('2 portions'));
 const onion=page.locator('.beginner-ready-item').filter({hasText:'Onion'}).first();
 assert((await onion.innerText()).includes('flat-side down'));
 await onion.locator('input').check();
 const prepButton=onion.locator('[data-illustration="dice"]');await prepButton.click();
 assert(await page.locator('#illustration-dialog').evaluate(d=>d.open));
 await page.keyboard.press('Tab');
 assert(await page.evaluate(()=>document.getElementById('illustration-dialog').contains(document.activeElement)));
 await page.keyboard.press('Escape');
 assert(!await page.locator('#illustration-dialog').evaluate(d=>d.open));
 assert(await prepButton.evaluate(b=>b===document.activeElement));
 assert(await onion.locator('input').isChecked());
 await page.locator('[data-action="guide-next"]').click();
 for(let i=0;i<4;i++)await page.locator('[data-action="guide-next"]').click();
 assert((await page.locator('.beginner-task-heading h3').innerText()).includes('onion'));
 await page.locator('.beginner-task [data-illustration="dice"]').click();
 await page.locator('[data-close-illustration]').click();
 assert.equal(await page.evaluate(()=>cookTest.getProgress().step),5);
 await page.locator('[data-action="guide-prep"]').click();
 assert(await page.locator('[data-action="guide-resume-prep"]').first().isVisible());
 assert(await page.locator('.beginner-ready-item').filter({hasText:'Onion'}).first().locator('input').isChecked());
 await page.goBack();
 await page.locator('[data-action="guide-resume-prep"]').first().waitFor({state:'detached'});
 assert.equal(await page.evaluate(()=>cookTest.getProgress().step),5);
 await page.goBack();
 await recipeDetail.waitFor();
 await page.goForward();
 await page.locator('#guide-backdrop').waitFor();
 await page.reload();
 await page.locator('#guide-backdrop').waitFor();
 assert.equal(await page.evaluate(()=>cookTest.getProgress().step),5);
 // The vegetable-cooking continuation shows softening, without a repeated chopping lesson.
 await page.evaluate(()=>cookTest.open('shepherds-pie',9));
 assert.equal(await page.locator('.beginner-task [data-illustration="soften"]').count(),0); // SVGs deliberately no longer appear
 assert.equal(await page.locator('.beginner-task [data-illustration="dice"]').count(),0);
 // The timing cue sits by Next Task, and advancing preserves the cooking timer.
 await page.evaluate(()=>cookTest.open('paprika-chicken-chips-beans',0));
 const handoff=page.locator('.guide-footer #guide-handoff');
 assert.match(await handoff.innerText(),/After 15 minutes, turn the chips/);
 const nextCookTask=page.locator('.guide-footer [data-action="guide-next"]');
 assert.equal(await nextCookTask.getAttribute('aria-describedby'),'guide-handoff');
 await page.locator('[data-action="beginner-start-timer"][data-seconds="1500"]').click();
 await nextCookTask.click();
 assert.match(await page.locator('.beginner-task-heading h3').innerText(),/Season and fry the chicken/);
 assert.equal(await page.evaluate(()=>cookTest.getTimers().length),2);
 await page.locator('[data-action="beginner-toggle-timers"]').click();
 assert.match(await page.locator('#guide-timer-rack').innerText(),/Turn the food/);
 for(let i=0;i<2;i++)await page.locator('[data-action="beginner-stop-timer"]').first().click();
 // Named timers, compact bar, expiry, extensions, and stop.
 await page.setViewportSize({width:390,height:640});
 await page.evaluate(()=>cookTest.open('shepherds-pie',3));
 const startTimer=page.locator('[data-action="beginner-start-timer"]').first();
 const volumeHint=page.locator('#guide-timer-volume-hint');
 await startTimer.click();
 const layout=await page.locator('#guide-scroller').evaluate(scroller=>{
   const scrollerTop=scroller.getBoundingClientRect().top;
   const header=scroller.querySelector('.guide-header');
   const shell=scroller.closest('.guide-shell');
   const rack=shell.querySelector('#guide-timer-rack');
   const footer=shell.querySelector('.guide-footer');
   const initialTop=header.getBoundingClientRect().top+scroller.scrollTop;
   const timerTop=rack.getBoundingClientRect().top,footerTop=footer.getBoundingClientRect().top;
   scroller.scrollTop=scroller.scrollHeight;
   const withinViewport=element=>element.getBoundingClientRect().top>=0&&element.getBoundingClientRect().bottom<=window.innerHeight;
   return {
     moved:header.getBoundingClientRect().top<initialTop&&scroller.scrollTop>0,
     headerOutOfView:header.getBoundingClientRect().bottom<=scrollerTop+1,
     controlsStayed:rack.getBoundingClientRect().top===timerTop&&footer.getBoundingClientRect().top===footerTop,
     controlsVisible:withinViewport(rack)&&withinViewport(footer)
   };
 });
 assert.deepEqual(layout,{moved:true,headerOutOfView:true,controlsStayed:true,controlsVisible:true});
 assert.match(await volumeHint.innerText(),/Timer started.*phone’s media volume/);
 assert(await startTimer.evaluate(button=>button===document.activeElement),'Volume reminder moved focus');
 assert.equal(await page.locator('.beginner-timer-bar').count(),1);
 assert.equal(await page.locator('#beginner-timer-details').count(),0);
 await page.locator('[data-action="beginner-toggle-timers"]').click();
 assert.equal(await page.locator('.beginner-running-timer').count(),1);
 const slider=page.locator('#beginner-alarm-volume');
 assert.equal(await slider.count(),1,'timer volume slider unavailable');
 await slider.evaluate(el=>{el.value='90';el.dispatchEvent(new Event('input',{bubbles:true}));});
 assert.equal(await page.locator('#beginner-alarm-volume-value').innerText(),'90%');
 assert.equal(await page.evaluate(()=>localStorage.getItem('cookTogetherBeginnerAlarmVolume1')),'90');
 const firstDeadline=await page.evaluate(()=>cookTest.getTimers()[0].deadline);
 await page.locator('[data-action="beginner-extend-timer"][data-minutes="2"]').click();
 assert.equal(await page.evaluate(()=>cookTest.getTimers()[0].deadline),firstDeadline+120000);
 assert.equal(await page.locator('#beginner-alarm-volume').inputValue(),'90');
 await page.evaluate(()=>cookTest.expireTimers());
 assert((await page.locator('.beginner-timer-bar').innerText()).includes('Time to check'));
 await page.locator('[data-action="beginner-stop-timer"]').click();
 assert.equal(await page.locator('.beginner-timer-bar').count(),0);
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>cookTest.open('chicken-katsu-rice',8));
 await page.locator('#beginner-packet-minutes').fill('5');
 await page.locator('[data-action="beginner-packet-timer"]').click();
 assert.match(await volumeHint.innerText(),/Timer started.*phone’s media volume/);
 await page.locator('[data-action="beginner-toggle-timers"]').click();
 await page.locator('[data-action="beginner-toggle-alarm-settings"]').click();
 await slider.evaluate(el=>{el.value='0';el.dispatchEvent(new Event('input',{bubbles:true}));});
 await page.locator('[data-action="beginner-packet-timer"]').click();
 assert.match(await volumeHint.innerText(),/Raise Alarm volume in Alarm settings/);
 await page.locator('[data-action="beginner-stop-timer"]').click();
 // Recipe favourites and weekly plan still feed shopping and pantry.
 await page.locator('[data-action="guide-close"]').click();
 await recipeDetail.waitFor();
 await page.locator('[data-action="close-modal"]').click();
 await page.locator('#recipe-search').fill('shepherd');
 const favorite=page.locator('[data-action="favorite"][data-id="shepherds-pie"]');
 await favorite.click();
 assert((await page.evaluate(()=>cookTest.getState().favorites)).includes('shepherds-pie'));
 await page.locator('[data-action="recipe"][data-id="shepherds-pie"]').first().click();
 await page.locator('#meal-day').selectOption('Monday');
 await page.locator('#meal-portions').selectOption('2');
 await page.locator('[data-action="add-meal"]').click();
 assert.equal(await page.evaluate(()=>cookTest.getState().plan.Monday.servings),2);
 // Back closes the weekly picker and restores the day control without saving draft changes.
 const changeMonday=page.locator('[data-action="change-day"][data-day="Monday"]');
 const mealPicker=page.getByRole('dialog',{name:"What's for Monday?"});
 const plannedRecipe=page.locator('.plan-meal-trigger[data-day="Monday"]');
 await plannedRecipe.click();
 await page.goBack();
 await recipeDetail.waitFor({state:'detached'});
 assert.equal(new URL(page.url()).hash,'#planner');
 assert(await plannedRecipe.evaluate(button=>button===document.activeElement));
 const plannedGuide=page.locator('.plan-cook-button[data-day="Monday"]');
 await plannedGuide.click();
 await page.locator('#guide-backdrop').waitFor();
 await page.goBack();
 await page.locator('#guide-backdrop').waitFor({state:'detached'});
 assert.equal(new URL(page.url()).hash,'#planner');
 assert(await plannedGuide.evaluate(button=>button===document.activeElement));
 await page.locator('[data-action="cook-day"][data-day="Monday"]').click();
 await page.goBack();
 await page.locator('#cook-review-backdrop').waitFor({state:'detached'});
 assert.equal(new URL(page.url()).hash,'#planner');
 await changeMonday.click();
 const pickerPanel=mealPicker.locator('#picker-scroll');
 const pickerTitle=mealPicker.getByRole('heading',{name:"What's for Monday?"});
 const pickerBack=mealPicker.getByRole('button',{name:'Back to my week'});
 const startTitleTop=await pickerTitle.evaluate(heading=>heading.getBoundingClientRect().top);
 const startBackTop=await pickerBack.evaluate(button=>button.getBoundingClientRect().top);
 await pickerTitle.hover();
 await page.mouse.wheel(0,650);
 await page.waitForFunction(()=>document.getElementById('picker-scroll').scrollTop>500);
 assert((await pickerTitle.evaluate(heading=>heading.getBoundingClientRect().top))<startTitleTop-500);
 assert.equal(await pickerBack.evaluate(button=>button.getBoundingClientRect().top),startBackTop);
 const firstVisibleCard=await pickerPanel.locator('.picker-card').evaluateAll(cards=>cards.findIndex(card=>card.getBoundingClientRect().bottom>0));
 assert(firstVisibleCard>0,'Scrolling the picker should reveal additional recipes');
 await page.mouse.wheel(0,-850);
 await page.waitForFunction(()=>document.getElementById('picker-scroll').scrollTop===0);
 assert.equal(await pickerTitle.evaluate(heading=>heading.getBoundingClientRect().top),startTitleTop);
 const pickerDinner=mealPicker.locator('[data-action="picker-filter"][data-filter="Dinner"]');
 const pickerBrowse=mealPicker.locator('.recipe-category-browser summary');
 const pickerSlowCooker=mealPicker.locator('[data-action="picker-filter"][data-filter="Slow Cooker"]');
 assert(!await pickerSlowCooker.isVisible());
 await pickerBrowse.click();
 assert(await pickerSlowCooker.isVisible());
 await pickerSlowCooker.click();
 assert(await pickerSlowCooker.isVisible());
 assert(await mealPicker.getByRole('button',{name:'Remove Slow Cooker filter'}).isVisible());
 assert.match(await mealPicker.locator('.picker-card-meta').first().innerText(),/Estimated cost £/);
 await mealPicker.getByRole('button',{name:'Remove Slow Cooker filter'}).click();
 assert(await pickerBrowse.evaluate(el=>el===document.activeElement));
 await pickerDinner.click();
 const pickerCount=await mealPicker.locator('.picker-card').count();
 const pickerChicken=mealPicker.locator('[data-action="picker-filter"][data-filter="Chicken"]');
 await pickerChicken.click();
 assert.equal(await pickerDinner.getAttribute('aria-pressed'),'true');
 assert.equal(await pickerChicken.getAttribute('aria-pressed'),'true');
 const pickerIds=()=>mealPicker.locator('[data-action="picker-add"]').evaluateAll(buttons=>buttons.map(button=>button.dataset.id));
 assert.deepEqual(await pickerIds(),chickenDinners);
 await pickerBrowse.click();
 assert(await mealPicker.getByRole('button',{name:'Remove Dinner filter'}).isVisible());
 await mealPicker.getByRole('button',{name:'Remove Chicken filter'}).click();
 assert.deepEqual(await pickerIds(),idsByTab.get('Dinner'));
 await mealPicker.getByLabel('Sort by nutrition').selectOption('salt');
 assert.equal(await pickerDinner.getAttribute('aria-pressed'),'true');
 assert.equal(await mealPicker.locator('.picker-card').count(),pickerCount);
 const salt=await mealPicker.locator('.recipe-nutrition-metric').evaluateAll(labels=>labels.map(label=>parseFloat(label.textContent)).filter(Number.isFinite));
 assert(salt.length>1);
 assert.deepEqual(salt,[...salt].sort((a,b)=>a-b));
 await mealPicker.getByLabel('Number of portions').selectOption('3');
 await page.goBack();
 await mealPicker.waitFor({state:'detached'});
 assert.equal(new URL(page.url()).hash,'#planner');
 assert(await changeMonday.evaluate(button=>button===document.activeElement));
 assert.equal(await page.evaluate(()=>cookTest.getState().plan.Monday.servings),2);
 await page.goForward();
 await mealPicker.waitFor();
 assert.equal(await mealPicker.getByLabel('Number of portions').inputValue(),'2');
 await mealPicker.getByRole('button',{name:'Back to my week'}).click();
 await mealPicker.waitFor({state:'detached'});
 await changeMonday.click();
 await mealPicker.getByRole('button',{name:'Close meal picker'}).click();
 await mealPicker.waitFor({state:'detached'});
 await changeMonday.click();
 await page.keyboard.press('Escape');
 await mealPicker.waitFor({state:'detached'});
 assert(await changeMonday.evaluate(button=>button===document.activeElement));
 await changeMonday.click();
 await mealPicker.getByLabel('Number of portions').selectOption('3');
 await mealPicker.locator('[data-action="picker-add"][data-id="shepherds-pie"]').click();
 await mealPicker.waitFor({state:'detached'});
 await page.waitForFunction(()=>cookTest.getState().plan.Monday.servings===3);
 assert.equal(await page.evaluate(()=>history.state?.cookTogetherMealPicker),undefined);
 await page.locator('[data-page="shopping"]:visible').first().click();
 const combinedShopping=page.locator('.shopping-all-list');
 if(!await combinedShopping.evaluate(list=>list.open))await combinedShopping.locator('summary').click();
 assert(await combinedShopping.locator('.shopping-item').count()>0);
 const shoppingCount=await combinedShopping.locator('.shopping-item').count();
 const buyKey=await combinedShopping.locator('[data-action="tick-ingredient"]').first().getAttribute('data-key');
 const stockBefore=await page.evaluate(key=>cookTest.getState().inventory[key]?.qty||0,buyKey);
 await combinedShopping.locator('[data-action="tick-ingredient"]').first().click();
 assert(await page.evaluate(key=>cookTest.getState().purchased.some(p=>p.key===key),buyKey));
 await page.locator('[data-action="purchased-to-pantry"]').first().click();
 assert(await page.evaluate(({key,before})=>(cookTest.getState().inventory[key]?.qty||0)>before,{key:buyKey,before:stockBefore}));
 assert(await page.evaluate(()=>Object.keys(cookTest.getState().inventory).length)>0);
 assert((await combinedShopping.locator('.shopping-item').count())>=shoppingCount-1);
 await page.locator('[data-page="pantry"]:visible').first().click();
 assert(await page.locator('.pantry-stock-row').count()>0);
 console.log('Portions, prep checkboxes, zoom/focus/Escape, saved progress, prep review, timers, planning, shopping and pantry passed.');
 // Every screen and a four-illustration task at phone, tablet and desktop widths.
 for(const width of [320,360,390,768,1280]){
   await page.setViewportSize({width,height:844});
   for(const screen of ['home','recipes','school','planner','shopping','pantry','household','settings']){
     await page.goto(base+'/#'+screen);
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),screen+' overflow at '+width);
     if(screen==='recipes'){
       const panel=page.locator('.recipe-category-browser');
       if(!(await panel.evaluate(el=>el.open)))await panel.locator('summary').click();
       assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'open categories overflow at '+width);
     }
   }
   await page.evaluate(()=>cookTest.open('beef-pepper-skillet',2));
   assert((await page.locator('.beginner-task [data-illustration]').count())===4,'Approved prep art missing');
   assert(await page.locator('.guide-shell').evaluate(e=>e.scrollWidth<=e.clientWidth+1),'guide overflow at '+width);
   assert(await page.locator('.guide-scroller').evaluate(e=>e.scrollWidth<=e.clientWidth+1),'scroller overflow at '+width);
   for(const box of await page.locator('.beginner-task .action-illustration').evaluateAll(es=>es.map(e=>({width:e.offsetWidth,height:e.offsetHeight}))))assert(box.width<=210&&box.height<=290,'preview too large');
   await page.screenshot({path:path.join(artifacts,'task-'+width+'.png'),fullPage:true});
   await page.locator('[data-illustration]').first().click();
   assert(await page.locator('#illustration-dialog').evaluate(e=>e.scrollWidth<=e.clientWidth+1),'zoom overflow at '+width);
   await page.screenshot({path:path.join(artifacts,'zoom-'+width+'.png')});
   await page.keyboard.press('Escape');
   await page.locator('[data-action="guide-close"]').click();
   await page.locator('[data-action="close-modal"]').click();
 }
 // School category and search include all new lessons; same asset as task and prep.
 await page.goto(base+'/#recipes');
 await page.locator('main').getByRole('button',{name:'Cooking School',exact:true}).click();
 assert.equal(new URL(page.url()).hash,'#school');
 assert(await page.getByRole('heading',{name:'Cooking School',exact:true}).isVisible());
 const lessonCount=await page.evaluate(()=>cookTest.schoolLessons.length);
 assert.equal(await page.locator('.school-lesson').count(),lessonCount);
 await page.locator('#school-search').fill('spring onion');
 assert.equal(await page.locator('.school-lesson').count(),1);
 await page.locator('.school-lesson>summary').click();
 assert.equal(await page.locator('.school-lesson [data-illustration="spring-onion"]').count(),1);
 await page.locator('.school-lesson [data-illustration]').click();
 assert.equal(await page.locator('#illustration-title').innerText(),'Slice spring onions');
 await page.keyboard.press('Escape');
 await page.locator('#school-search').fill('');
 await page.locator('[data-action="school-filter"][data-filter="Knife & prep skills"]').click();
 assert((await page.locator('.school-lesson').count())>=45,'Prep School lessons missing');
 const potatoLessons=page.locator('.school-potato-cuts .school-lesson');
 assert.deepEqual(await potatoLessons.locator('.school-summary-main strong').allTextContents(),
   ['Cut potato wedges','Cut potato sticks','Dice potatoes into cubes']);
 const positions=await potatoLessons.evaluateAll(lessons=>lessons.map(lesson=>lesson.getBoundingClientRect().top));
 assert(positions[0]<positions[1] && positions[1]<positions[2],'Potato cuts must be stacked in lesson order');
 await page.goto(base+'/#tonight');
 assert.match(await page.locator('.tonight-stats').evaluate(e=>e.previousElementSibling.textContent),/saved in your pantry/);
 await page.setViewportSize({width:390,height:844});
 await mobileNav.getByRole('button',{name:'Pantry',exact:true}).click();
 const pantryIdeas=page.getByRole('button',{name:'See what I can cook'});
 assert(await pantryIdeas.evaluate(button=>Boolean(button.closest('.page-head'))));
 const stockFixture=await page.evaluate(()=>{
   const current=cookTest.getState();
   const recipe=cookTest.recipeById('chicken-fajitas');
   const items=cookTest.recipeStock(recipe).details;
   const original=current.inventory;
   current.inventory=Object.fromEntries(items.map(item=>[item.key,{...item,qty:item.need}]));
   const first=recipe.ingredients.find(ingredient=>!ingredient[5]);
   const duplicate=cookTest.recipeStock({...recipe,ingredients:[first,first]});
   return {original,items,summed:duplicate.details.length===1&&duplicate.missing.length===1};
 });
 assert(stockFixture.summed);
 for(const missing of [0,1,2,3]){
   await page.evaluate(({items,missing})=>{
     cookTest.getState().inventory=Object.fromEntries(items.slice(missing).map(item=>[item.key,{...item,qty:item.need}]));
   },{items:stockFixture.items,missing});
   await pantryIdeas.click();
   const ready=page.getByRole('region',{name:'Ready to cook'}).locator('.suggest-card[data-id="chicken-fajitas"]');
   const near=page.getByRole('region',{name:'One or two ingredients away'}).locator('.suggest-card[data-id="chicken-fajitas"]');
   assert.equal(await ready.count(),missing===0?1:0);
   assert.equal(await near.count(),missing===1||missing===2?1:0);
   if(missing===1||missing===2){
     assert.match(await near.locator('.suggest-status').innerText(),new RegExp('^'+missing+' items? missing$'));
     assert((await near.locator('.suggest-missing').innerText()).includes(stockFixture.items[0].name));
   }
   await page.getByRole('button',{name:'Back to pantry'}).click();
 }
 await page.evaluate(original=>{cookTest.getState().inventory=original;},stockFixture.original);
 const vegetarian=await page.evaluate(()=>cookTest.recipes.filter(r=>cookTest.categoryMatch(r,'Vegetarian')).map(r=>r.mealType));
 assert(!vegetarian.includes('Bakery'));
 // A fresh weekly picker also asks for equipment. Save, edit and reload without disturbing plans.
 const kitchen=await browser.newContext({viewport:{width:390,height:844}});
 const cookPage=await kitchen.newPage();
 cookPage.on('pageerror',e=>errors.push(e.message));
 await cookPage.goto(base+'/#planner');
 await cookPage.locator('[data-action="fill-day"]').first().click();
 assert(await cookPage.getByRole('heading',{name:'What can you cook with?'}).isVisible());
 await cookPage.getByRole('checkbox',{name:'Air fryer',exact:true}).check();
 await cookPage.getByRole('button',{name:'Save appliances'}).click();
 const picker=cookPage.getByRole('dialog');
 assert.equal(await picker.locator('[data-action="picker-add"][data-id^="sausage-mash-beans"]').count(),0);
 assert.equal(await picker.locator('[data-action="picker-add"][data-id="breakfast-bacon-sandwich~0~2~0~air"]').count(),1);
 await picker.getByRole('button',{name:'Back to my week'}).click();
 await cookPage.locator('.mobile-nav').getByRole('button',{name:'Home',exact:true}).click();
 await cookPage.locator('.mobile-nav').getByRole('button',{name:'Settings'}).click();
 await cookPage.locator('#settings-appliances summary').click();
 assert(await cookPage.getByRole('checkbox',{name:'Air fryer',exact:true}).isChecked());
 await cookPage.getByRole('checkbox',{name:'Hob',exact:true}).check();
 await cookPage.getByRole('button',{name:'Save appliances'}).click();
 await cookPage.reload();
 await cookPage.locator('#settings-appliances summary').click();
 assert(await cookPage.getByRole('checkbox',{name:'Hob',exact:true}).isChecked());
 await cookPage.goto(base+'/#recipes');
 await cookPage.locator('#recipe-search').fill('sausages, potatoes');
 assert.equal(await cookPage.locator('.recipe-open[data-id="sausage-mash-beans~air"]').count(),1);
 await cookPage.getByRole('button',{name:'Show all recipes',exact:true}).click();
 assert.equal(await cookPage.locator('.recipe-open[data-id="sausage-mash-beans"]').count(),1);
 await cookPage.getByRole('button',{name:'Show recipes for my appliances'}).click();
 assert.equal(await cookPage.locator('.recipe-open[data-id="sausage-mash-beans~air"]').count(),1);
 const shared=base+'/recipes/breakfast-potato-spinach-frittata/';
 await cookPage.goto(shared);
 assert.equal(await cookPage.locator('main h1').innerText(),'Potato, spinach and cheddar frittata');
 assert.equal(await cookPage.locator('link[rel=canonical]').getAttribute('href'),
   'https://matchdayapp86.github.io/Cooktogether-/recipes/breakfast-potato-spinach-frittata/');
 await cookPage.locator('#recipe-view-portions').selectOption('3');
 await cookPage.locator('[data-action="guide-start"]').click();
 assert.match(await cookPage.locator('.ready-hero').innerText(),/3 people/);
 await cookPage.goBack();
 assert.equal(cookPage.url(),shared);
 assert(await cookPage.locator('#recipe-view-portions').isVisible());
 await cookPage.getByRole('link',{name:'Back to recipes'}).click();
 assert.equal(new URL(cookPage.url()).hash,'#recipes');
 await cookPage.setViewportSize({width:320,height:568});
 await cookPage.goto(base+'/recipes/three-bean-chilli/');
 await cookPage.locator('#recipe-view-portions').selectOption('2');
 await cookPage.locator('[data-action="guide-start"]').click();
 assert.match(await cookPage.locator('.ready-guide').innerText(),/⅛ tsp for Task 6 and ⅛ tsp for Task 13/);
 await cookPage.locator('[data-action="guide-next"]').click();
 await cookPage.locator('[data-action="guide-next"]').click();
 const rinseCard=cookPage.locator('.beginner-do [data-illustration="beans-drain-rinse"]');
 assert(await rinseCard.isVisible());
 assert.match(await rinseCard.locator('xpath=ancestor::li').innerText(),/^Drain and rinse the canned beans/);
 for(let task=2;task<10;task++)await cookPage.locator('[data-action="guide-next"]').click();
 assert.match(await cookPage.locator('.beginner-packet-timer').locator('xpath=ancestor::li').innerText(),/^If the rice is still dry, cook the rice/);
 assert.equal(await cookPage.locator('.beginner-task [data-illustration="beans-drain-rinse"]').count(),0);
 assert(await cookPage.locator('.guide-footer').evaluate(footer=>{
   const boxes=[...footer.querySelectorAll('button')].map(button=>button.getBoundingClientRect());
   return boxes.every(box=>box.width>=44&&box.height>=44&&box.top>=0&&box.bottom<=innerHeight);
 }));
 assert(await cookPage.locator('#guide-scroller').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
 await cookPage.goto(base+'/recipes/sausage-mash-beans/');
 await cookPage.locator('[data-cooking-method]').selectOption('air');
 await cookPage.locator('[data-recipe-side]').selectOption('gravy');
 await cookPage.locator('#recipe-view-portions').selectOption('3');
 await cookPage.locator('[data-action="guide-start"]').click();
 const sausagePrep=await cookPage.locator('.ready-guide').innerText();
 assert.match(sausagePrep,/Air fryer/);
 assert.match(sausagePrep,/Onion gravy granules/);
 assert.doesNotMatch(sausagePrep,/Baked beans in tomato sauce|Rimmed baking tray/);
 assert.match(sausagePrep,/Pork sausages[\s\S]*?\b6\b/);
 await cookPage.locator('[data-action="guide-next"]').click();
 await cookPage.locator('[data-action="guide-next"]').click();
 await cookPage.locator('[data-action="guide-next"]').click();
 assert.match(await cookPage.locator('.beginner-task').innerText(),/air fryer basket/);
 assert.match(await cookPage.locator('.beginner-reminder-buttons').innerText(),/Check at 10 minutes/);
 await kitchen.close();
 const staticView=await browser.newContext({javaScriptEnabled:false});
 const staticPage=await staticView.newPage();
 assert.equal((await staticPage.goto(shared)).status(),200);
 assert.equal(await staticPage.locator('h1').innerText(),'Potato, spinach and cheddar frittata');
 assert((await staticPage.locator('.ingredients-list li').count())>0);
 assert((await staticPage.locator('.steps-list li').count())>0);
 await staticView.close();
 // Decode every authored asset in the actual browser.
 const images=await page.evaluate(async()=>{
  return await Promise.all(Object.keys(CookIllustrations.catalog).filter(key=>CookIllustrations.imageSrc(key)).map(async key=>{const image=new Image();image.src=CookIllustrations.imageSrc(key);try{await image.decode();return {key,ok:image.naturalWidth>0};}catch{return {key,ok:false};}}));
 });
 assert.equal(images.length,58,'Approved WebP count changed');assert(images.every(i=>i.ok),'WebP decode failed');
 assert.deepEqual(errors,[]);assert.deepEqual(broken,[]);
 console.log(`All ${lessonCount} School lessons, search/category filters, 5 viewport widths, ${images.length} image decodes, and vegetarian filter passed. No page errors or failed requests.`);
 console.log('Screenshots and full mapping audit: '+artifacts);
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
