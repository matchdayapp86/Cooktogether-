// Mobile browser regression: actual native-select, category and meal-picker controls.
// Run: node tests/ingredient-exclusion-layout.cjs [http://127.0.0.1:8000]
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'app.js'),'utf8');
const marker='  const initial=location.hash.slice(1);';
assert(source.includes(marker));
const hook=`
window.exclusionTest={
  recipeIds:()=>recipesInSelectedTabs().map(r=>r.id),
  isAllowed:id=>recipeAllowedByExclusions(recipeById(id)),
  choices:()=>[...excludedRecipeIngredients],
  openPicker(){state.appliances='all';showMealPicker(orderedSlots().find(s=>slotType(s)==='Lunch'),null);}
};
`;
const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png'};
let server;
async function start(){
 if(process.argv[2])return process.argv[2];
 server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');let file=path.join(root,decodeURIComponent(url.pathname));
  if(!file.startsWith(root+path.sep)&&file!==root){res.writeHead(403);return res.end();}
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file)){res.writeHead(404);return res.end();}
  res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));return 'http://127.0.0.1:'+server.address().port;
}
(async()=>{
 const base=await start();
 const executablePath=process.env.CHROMIUM_PATH||['/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(p=>fs.existsSync(p));
 const browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox']});
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error('Browser page error:',e.message);});
  await page.route(/\/app\.js(?:\?.*)?$/,route=>route.fulfill({contentType:'application/javascript',body:source.replace(marker,hook+marker)}));
  await page.goto(base+'/#recipes');
  // A fresh device must first complete or skip the appliance setup.
  await page.getByRole('button',{name:'Skip for now',exact:true}).click();
  await page.locator('#recipe-results').waitFor();
  const outer=page.locator('main .recipe-category-browser'),inner=outer.locator('.ingredient-exclusions');
  assert.equal(await outer.evaluate(e=>e.open),false);
  assert.equal(await inner.isVisible(),false);
  await outer.locator(':scope > summary').click();
  await inner.locator(':scope > summary').click();
  const individualNames=await page.locator('#recipe-exclude-ingredient optgroup[label="Individual ingredients"] option').allTextContents();
  assert.equal(new Set(individualNames.map(s=>s.toLowerCase())).size,individualNames.length);
  await page.locator('#recipe-exclude-ingredient').selectOption('group:cheese');
  assert.deepEqual(await page.evaluate(()=>exclusionTest.choices()),['group:cheese']);
  assert.equal(await outer.evaluate(e=>e.open),true);assert.equal(await inner.evaluate(e=>e.open),true);
  assert.match(await outer.locator(':scope > summary').innerText(),/1 excluded/);
  await page.locator('#recipe-exclude-ingredient').selectOption('ingredient:eggs');
  assert.deepEqual(await page.evaluate(()=>exclusionTest.choices()),['group:cheese','ingredient:eggs']);
  assert(await page.locator('#recipe-results .recipe-card').count()>0);
  assert(await page.locator('#recipe-results [data-id].recipe-card').evaluateAll(cards=>cards.every(c=>exclusionTest.isAllowed(c.dataset.id))));
  for(const width of [320,360,390,430,768,1280]){
   await page.setViewportSize({width,height:844});
   const geometry=await inner.evaluate(panel=>{
    const bounds=panel.getBoundingClientRect();
    const children=[...panel.querySelectorAll('select,button,summary')].filter(e=>e.getClientRects().length);
    return {visible:bounds.width>0,bodyOverflow:document.documentElement.scrollWidth>innerWidth+2,
     overflow:children.filter(e=>{const b=e.getBoundingClientRect();return b.left<bounds.left-2||b.right>bounds.right+2;}).map(e=>e.textContent.trim().slice(0,50)),
     selectHeight:panel.querySelector('select').getBoundingClientRect().height};
   });
   assert(geometry.visible&&geometry.selectHeight>=40&&!geometry.bodyOverflow&&!geometry.overflow.length,JSON.stringify({width,geometry}));
  }
  await page.setViewportSize({width:390,height:844});
  await outer.locator(':scope > summary').click();
  assert.equal(await inner.isVisible(),false);assert.match(await outer.locator(':scope > summary').innerText(),/2 excluded/);
  await page.reload();await page.locator('#recipe-results').waitFor();
  assert.deepEqual(await page.evaluate(()=>exclusionTest.choices()),['group:cheese','ingredient:eggs']);
  assert.match(await outer.locator(':scope > summary').innerText(),/2 excluded/);
  await page.evaluate(()=>exclusionTest.openPicker());
  const picker=page.locator('#picker-categories .recipe-category-browser');
  await picker.locator(':scope > summary').click();await picker.locator('.ingredient-exclusions > summary').click();
  await page.locator('#picker-exclude-ingredient').selectOption('group:mushroom');
  assert.deepEqual(await page.evaluate(()=>exclusionTest.choices()),['group:cheese','ingredient:eggs','group:mushroom']);
  assert(await page.locator('#picker-results .picker-card').count()>0);
  assert(await page.locator('#picker-results .picker-card').evaluateAll(cards=>cards.every(c=>exclusionTest.isAllowed(c.dataset.id))));
  await picker.getByRole('button',{name:'Remove exclusion: Cheese (all types)',exact:true}).click();
  assert.deepEqual(await page.evaluate(()=>exclusionTest.choices()),['ingredient:eggs','group:mushroom']);
  await picker.getByRole('button',{name:'Clear excluded ingredients',exact:true}).click();
  assert.deepEqual(await page.evaluate(()=>exclusionTest.choices()),[]);
  assert.deepEqual(errors,[]);
  console.log('PASS: native exclusion controls at 320, 360, 390, 430, 768, 1280px; collapse, multi-select, persistence, recipe cards and picker.');
 } finally {await browser.close();if(server)server.close();}
})().catch(e=>{console.error(e);if(server)server.close();process.exitCode=1;});
