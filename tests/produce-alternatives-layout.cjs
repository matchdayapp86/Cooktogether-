const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=(process.argv[2]||'http://127.0.0.1:8765').replace(/\/$/,'');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 try{
  for(const width of [320,360,390,430,768]){
   const context=await browser.newContext({viewport:{width,height:844}});
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(10000);
   await page.addInitScript(()=>{const key='cook-together-demo-v1';if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify({version:1,appliances:['hob','oven','microwave','air-fryer','blender','slow-cooker'],useApplianceFilter:false}));});
   const slug='everyday-breakfast-pear-ginger-porridge';
   await page.goto(base+'/recipes/'+slug+'/');
   const options=page.locator('.produce-options');
   await options.waitFor();
   assert.equal(await options.evaluate(el=>el.open),false);
   await options.locator('summary').click();
   const select=options.locator('[data-produce-choice="pears"]');
   await select.selectOption('alternative');
   await page.waitForURL(/variant=produce-pears/);
   assert.equal(await options.locator('select').inputValue(),'alternative');
   assert.match(await options.innerText(),/Tinned pears in juice/);
   async function noOverflow(locator){
    const box=await locator.boundingBox();assert(box&&box.x>=-1&&box.x+box.width<=width+1,JSON.stringify({width,box}));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' page overflows');
   }
   await noOverflow(options);await noOverflow(select);
   await page.locator('#recipe-view-portions').selectOption('2');
   assert.match(await options.innerText(),/160g/);
   // Reload selected variant from URL, not transient option state.
   await page.reload();await options.waitFor();assert.equal(await options.locator('select').inputValue(),'alternative');
   await page.locator('#recipe-view-portions').selectOption('2');
   const plan=page.locator('.recipe-quick-plan');
   if(!await plan.evaluate(x=>x.open))await plan.locator('summary').click();
   const day=await plan.locator('#meal-day-top option').first().getAttribute('value');
   await plan.locator('#meal-day-top').selectOption(day);
   await plan.locator('#meal-portions-top').selectOption('2');
   await plan.getByRole('button',{name:'Add to my week'}).click();
   await page.waitForFunction(({day,slug})=>JSON.parse(localStorage.getItem('cook-together-demo-v1')).plan?.[day]?.id===slug+'~produce-pears',{day,slug});
   await page.goto(base+'/#shopping');const row=page.locator('[data-key="tinned-pears::g"]').first();await row.waitFor();
   assert.match(await row.locator('..').innerText(),/Tinned pears|160g/i);
   await noOverflow(row);
   await page.goto(base+'/recipes/'+slug+'/?variant=produce-pears');await options.waitFor();await options.locator('select').selectOption('original');
   assert.equal(await options.locator('select').inputValue(),'original');
   assert.equal(errors.length,0,errors.join('\n'));
   console.log('PASS',width,'px: collapsed alternatives, selected quantity, reload, add-to-plan, shopping row, revert');
   await context.close();
  }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
