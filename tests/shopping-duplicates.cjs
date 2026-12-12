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
 if(file==='app.js')source=source.slice(0,source.indexOf('  schedulePlanDateRefresh();'))+`window.test={RECIPES,shopIngredients,cleanInventory,cleanPurchases,recipeStock,shoppingByMeal,toBuyIngredients,stockAmount,pantryKey,catalogByKey,ingredientAmount,save,getState:()=>state,sauceItemsForPlan,renderShopping,orderedSlots,cleanCooked};})();`;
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
