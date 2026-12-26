// Mobile layout regression. Start a static server and run with Playwright + Chromium:
// node tests/ingredient-layout.cjs http://127.0.0.1:8000
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const base=process.argv[2]||'http://127.0.0.1:8000';
const source=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
const marker='  const initial=location.hash.slice(1);';
assert(source.includes(marker));
const hook=`
window.layoutTest={
  catalogue:CATALOGUE, ingredientAmount, getState:()=>state, render,
  fixture(){
    const slot=orderedSlots()[2];
    state.plan={[slot]:{id:'crunchy-fish-tacos',servings:4,date:planDate(slot)}};
    state.inventory={};
    state.manual=[{id:'test-long',name:'Extra long organic wholemeal sourdough bread with sunflower seeds',qty:'One extra large family-sized pack',checked:false}];
    state.purchased=[];
    render();
  },
  allShopping(){
    const group=document.querySelector('.shopping-all-list .shopping-group');
    const rows=CATALOGUE.map((item,index)=>({...item,qty:1,need:.5,have:.25}));
    group.innerHTML='<h3>Catalogue stress test</h3>'+rows.map(item=>shoppingBuyRow(item)).join('');
    return rows.length;
  },
  allPantry(){
    state.inventory=Object.fromEntries(CATALOGUE.map(item=>[item.key,{...item,qty:1}]));
    state.inventory['manual-long::whole']={id:'manual-long',key:'manual-long::whole',name:'Extra long organic wholemeal sourdough bread with sunflower seeds',qty:1,unit:'whole',aisle:'Cupboard'};
    render();
    return Object.keys(state.inventory).length;
  }
};
`;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||['/usr/bin/chromium','/usr/bin/google-chrome','/usr/bin/chromium-browser'].find(p=>fs.existsSync(p)),headless:true,args:['--no-sandbox']});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route(/\/app\.js(?:\?.*)?$/,route=>route.fulfill({contentType:'application/javascript',body:source.replace(marker,hook+marker)}));
 await page.goto(base+'/#shopping');
 await page.evaluate(()=>layoutTest.fixture());
 const cabbage=page.locator('.shopping-all-list .shopping-item:has([data-key="red-cabbage::heads"])');
 assert.equal(await cabbage.locator('label').innerText(),'Red cabbage');
 assert.equal(await cabbage.locator('.item-qty').innerText(),'1 head');
 assert.match(await cabbage.locator('.shopping-item-notes').innerText(),/Need .*head · rounded to pack size/);
 // Verify the displayed countable units without altering stock math or identity.
 assert.deepEqual(await page.evaluate(()=>[[.5,'heads'],[1,'heads'],[2,'heads'],[.5,'cloves'],[1,'tins'],[2,'bunch'],[.25,'tsp'],[125,'g']].map(([q,u])=>layoutTest.ingredientAmount(q,u))),
   ['½ head','1 head','2 heads','½ clove','1 tin','2 bunches','¼ tsp','125g']);
 // Test the actual checkbox association and the new bought-row layout.
 await cabbage.locator('label').click();
 await page.locator('[data-action="shopping-view"][data-view="bought"]').click();
 const bought=page.locator('.bought-item').filter({hasText:'Red cabbage'});
 assert(await bought.isVisible());assert.match(await bought.innerText(),/1 head/);
 const widthChecks=async(selector,copySelector)=>{
   for(const width of [320,360,390,430,768,1280]){
     await page.setViewportSize({width,height:844});
     const problems=await page.locator(selector).evaluateAll((rows,copySelector)=>{
       const bad=[];
       for(const row of rows){
         if(!row.getClientRects().length)continue;
         const box=row.getBoundingClientRect();
         const copy=row.querySelector(copySelector);
         if(!copy)continue;
         const rect=copy.getBoundingClientRect();
         if(rect.width<Math.min(box.width*.42,96))bad.push('crushed name: '+copy.textContent+' ('+rect.width+'px)');
         for(const child of row.children){
           if(!child.getClientRects().length)continue;
           const r=child.getBoundingClientRect();
           if(r.left<box.left-1||r.right>box.right+1||child.scrollWidth>child.clientWidth+2)bad.push('overflow: '+child.textContent);
         }
         const note=row.querySelector('.shopping-item-notes'),qty=row.querySelector('.item-qty');
         if(note&&qty&&note.getBoundingClientRect().top<qty.getBoundingClientRect().bottom-1)bad.push('note overlaps quantity: '+copy.textContent);
       }
       return bad;
     },copySelector);
     assert.deepEqual(problems,[],selector+' at '+width+'px: '+problems.slice(0,4).join('; '));
   }
 };
 await widthChecks('.bought-item','.bought-copy');
 await page.locator('[data-action="shopping-view"][data-view="buy"]').click();
 const count=await page.evaluate(()=>layoutTest.allShopping());
 assert(count>100);
 assert.equal(await page.locator('.shopping-all-list .shopping-group').first().locator('.shopping-item').count(),count);
 await widthChecks('.shopping-all-list .shopping-item','label');
 await page.goto(base+'/#pantry');
 await page.locator('#pantry-stock-section').waitFor();
 const pantryCount=await page.evaluate(()=>layoutTest.allPantry());
 assert(pantryCount>100);
 await widthChecks('.pantry-line','.pantry-line-copy');
 assert.deepEqual(errors,[]);
 console.log('PASS: '+count+' catalogue shopping rows and '+pantryCount+' pantry stock items, bought and manual rows, six viewport widths (320–1280px), countable units and checkbox association.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
