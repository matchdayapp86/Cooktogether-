const vm=require('node:vm'), fs=require('node:fs'), assert=require('node:assert/strict'), path=require('node:path');
process.chdir(process.argv[2] || path.resolve(__dirname,'..'));
const storage=new Map();
const ctx=vm.createContext({console,Date,Intl,URL,URLSearchParams,Math,structuredClone,
 localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},
 document:{addEventListener(){},getElementById(){return null},querySelector(){return null}},
 location:{hash:'#shopping',search:''}, navigator:{}, addEventListener(){},setInterval(){},clearInterval(){},setTimeout(){},clearTimeout(){},queueMicrotask(){}});
ctx.window=ctx;
const paths=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^?"]+)/g)].map(m=>m[1]);
for(const file of paths){
 let source=fs.readFileSync(file,'utf8');
 if(file==='app.js')source=source.slice(0,source.indexOf('  schedulePlanDateRefresh();'))+`window.test={RECIPES,CATALOGUE,shoppingBuyRow,shopIngredients,cleanInventory,cleanPurchases,recipeStock,shoppingByMeal,toBuyIngredients,stockAmount,pantryKey,catalogByKey,ingredientAmount,save,getState:()=>state,sauceItemsForPlan,renderShopping,orderedSlots,cleanCooked,commitKitchenFields,validateImport,replaceSavedKitchen,load};})();`;
 vm.runInContext(source,ctx,{filename:file});
}
const t=ctx.test;
const rows=t.RECIPES.flatMap(r=>r.ingredients.filter(i=>['flatbread','flatbreads','garlic'].includes(i[0])).map(i=>({id:r.id,title:r.title,row:i.slice(0,5),servings:r.servings})));
const a=rows.find(x=>x.row[0]==='flatbread'&&x.row[2]===4);
const b=rows.find(x=>x.row[0]==='flatbreads'&&x.row[2]===4);
const c=rows.find(x=>x.row[0]==='garlic'&&x.row[3]==='whole');
const d=rows.find(x=>x.row[0]==='garlic'&&x.row[3]==='cloves');
const totals=t.shopIngredients([a,b].map(x=>({id:x.id,servings:x.servings})));
assert.equal(totals.find(x=>x.id==='flatbread').qty,8);
assert.equal(totals.find(x=>x.id==='garlic').qty,5);
assert.equal(t.shopIngredients([a,b].map(x=>({id:x.id,servings:2}))).find(x=>x.id==='flatbread').qty,4);
console.log('actual catalogue recipes', t.RECIPES.length,a,b,c,d);
console.log('merged totals', totals.filter(x=>['flatbread','garlic'].includes(x.id)));
const inventory=t.cleanInventory({'flatbread::whole':{id:'flatbread',name:'Flatbreads',qty:2,unit:'whole',aisle:'Bakery'},'flatbreads::whole':{id:'flatbreads',name:'Flatbreads',qty:1,unit:'whole',aisle:'Bakery'},'garlic::whole':{id:'garlic',name:'Garlic cloves',qty:2,unit:'whole',aisle:'Fresh produce'},'garlic::cloves':{id:'garlic',name:'Garlic clove',qty:1,unit:'cloves',aisle:'Fresh produce'}});
const bought=t.cleanPurchases([{key:'flatbread::whole',qty:2,mealAmounts:{'2026-12-12|abc':2}},{key:'flatbreads::whole',qty:4,mealAmounts:{'2026-12-13|abc':3}},{key:'garlic::whole',qty:2},{key:'garlic::cloves',qty:1}]);
assert.equal(inventory['flatbread::whole'].qty,3);
assert.equal(inventory['garlic::cloves'].qty,3);
assert.equal(bought.find(x=>x.id==='flatbread').qty,6);
assert.equal(Object.keys(bought.find(x=>x.id==='flatbread').mealAmounts).length,2);
assert.equal(totals.filter(x=>x.id==='flatbread').length,1);
assert.equal(totals.filter(x=>x.id==='garlic').length,1);
assert.equal(t.ingredientAmount(1,'cloves'),'1 clove');
assert.equal(t.ingredientAmount(.5,'cloves'),'½ clove');
assert.equal(t.ingredientAmount(1,'heads'),'1 head');
assert.equal(t.ingredientAmount(.5,'heads'),'½ head');
assert.equal(t.ingredientAmount(2,'heads'),'2 heads');
assert.equal(t.ingredientAmount(2,'bunch'),'2 bunches');
assert.equal(t.ingredientAmount(1,'tins'),'1 tin');
const cabbageRow=t.shoppingBuyRow({id:'red-cabbage',key:'red-cabbage::heads',name:'Red cabbage',unit:'heads',qty:1,need:.5,have:0});
assert.match(cabbageRow,/<label[^>]*>Red cabbage<\/label><span class="item-qty">1 head<\/span><div class="shopping-item-notes"><small>Need ½ head · rounded to pack size<\/small>/);
for(const ingredient of t.CATALOGUE){
 const row=t.shoppingBuyRow({...ingredient,qty:1,need:.5,have:.25});
 assert.match(row,/<span class="item-qty">[^<]+<\/span><div class="shopping-item-notes">/);
 assert.match(row,/<small>Need [^<]+rounded to pack size<\/small>/);
}
console.log('PASS: Pack-size and stock notes are separated from the primary amount for all '+t.CATALOGUE.length+' catalogue stock entries; countable unit labels are readable.');

const state=t.getState(), slots=t.orderedSlots();
state.plan={[slots[0]]:{id:a.id,servings:a.servings},[slots[1]]:{id:b.id,servings:b.servings}};
state.inventory=inventory;
const shopping=t.toBuyIngredients().filter(x=>x.id==='flatbread');
console.log('actual merged shopping',shopping);
assert.equal(shopping.length,1);
assert.equal(shopping[0].qty,5);
assert.equal(t.shoppingByMeal().flatMap(x=>x.items.filter(i=>i.id==='flatbread')).reduce((s,i)=>s+i.qty,0),5);
state.purchased=[{...shopping[0],qty:5}];
assert.equal(t.toBuyIngredients().filter(x=>x.id==='flatbread').length,0);
const sauceGarlic=t.RECIPES.flatMap(r=>t.sauceItemsForPlan({id:r.id,servings:4})).filter(x=>x.name==='Garlic');
assert(sauceGarlic.length>0);assert(sauceGarlic.every(x=>x.key==='garlic::cloves'));
assert.notEqual(t.pantryKey('garlic','heads'),t.pantryKey('garlic','cloves'));
assert.notEqual(t.pantryKey('rice','g'),t.pantryKey('long-grain-rice','g'));
assert.notEqual(t.pantryKey('flatbread','whole'),t.pantryKey('tortilla-wraps','whole'));
const html=t.renderShopping();
assert(html.includes('All ingredients for all meals'));
// Old alias IDs and quantities are preserved on reload.
assert.equal(t.cleanInventory(inventory)['flatbread::whole'].qty,3);
assert.equal(t.cleanPurchases(bought).find(x=>x.id==='flatbread').qty,6);
console.log('PASS: real catalogue, combined list, portion scaling, pantry migration, per-meal stock, purchases, sauces, distinct items');

const kitchenKey='cook-together-demo-v1';
const realSet=ctx.localStorage.setItem;
const retained=JSON.stringify(t.getState());
const priorBudget=t.getState().budget;
ctx.localStorage.setItem=()=>{throw Error('storage full');};
assert.equal(t.commitKitchenFields({budget:111,manual:[{id:'new',name:'Milk',qty:'1',checked:false}]}),false);
assert.equal(JSON.stringify(t.getState()),retained);
ctx.localStorage.setItem=realSet;
assert.equal(t.commitKitchenFields({budget:111,manual:[{id:'new',name:'Milk',qty:'1',checked:false}]}),true);
assert.equal(t.getState().budget,111);
const downloaded=JSON.parse(storage.get(kitchenKey));
assert.equal(downloaded.budget,111);
assert.equal(downloaded.manual[0].name,'Milk');
assert.equal(t.load().budget,111);
assert.equal(t.load().manual[0].name,'Milk');
const imported=t.validateImport(downloaded);
assert.equal(imported.budget,111);
assert.equal(imported.manual[0].name,'Milk');
assert.equal(imported.inventory['flatbread::whole'].qty,3);
assert.equal(imported.purchased.find(x=>x.id==='flatbread').qty,5);
const beforeRestore=JSON.stringify(t.getState());
ctx.localStorage.setItem=()=>{throw Error('storage full');};
assert.equal(t.replaceSavedKitchen({...imported,budget:135}),false);
assert.equal(JSON.stringify(t.getState()),beforeRestore);
ctx.localStorage.setItem=realSet;
assert.equal(t.replaceSavedKitchen({...imported,budget:135}),true);
assert.equal(t.load().budget,135);
assert.throws(()=>t.validateImport({version:1,plan:[]}));
console.log('PASS: settings rollback, persisted reload, backup round trip, failed restore rollback and malformed backup rejection');
