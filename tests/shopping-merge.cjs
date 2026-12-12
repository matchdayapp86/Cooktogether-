const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const noop=()=>{},listeners={},elements={};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:(k,f)=>listeners[k]=f,querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>elements[id]||(elements[id]=element()),body:element(),createElement:element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{},URL,Date};
vm.createContext(sandbox);
const html=fs.readFileSync('index.html','utf8');
for(const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 let code=m[1]?fs.readFileSync(m[1].split('?')[0],'utf8'):m[2];
 code=code.replace('const initial=location.hash.slice(1);',`window.testApi={canOfferSharedMeal,withCounts,servingCounts,recipes:RECIPES,resolve:recipeById,tasks:guideTasks,render:renderBeginnerTask,shop:shopIngredients,rows:stockRows,stockRow,cleanInventory,cleanPurchases,recipeStock,needsForPlan,toBuyIngredients,shoppingByMeal,renderShopping,pantryKey,stockNameKey,purchaseIngredient,orderedDays,getState:()=>state,show:showRecipe,validate:validateImport,defaults:defaultState,favourites:()=>{selectedRecipeTabs.clear();selectedRecipeTabs.add('Favourites');return recipeResults()},setPortions:n=>guideServings=n};return;const initial=location.hash.slice(1);`);
 vm.runInContext(code,sandbox);sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}

const a=sandbox.window.testApi, state=a.getState();
const meals=[{id:'lamb-koftas',servings:4},{id:'breakfast-smoky-pepper-shakshuka',servings:4}];
const item=(items,key)=>items.find(x=>x.key===key);
const merged=a.shop(meals);
assert.equal(item(merged,'flatbread::whole').qty,8);
assert.equal(item(merged,'garlic::cloves').qty,5);
assert.equal(merged.filter(x=>x.name==='Flatbreads').length,1);
assert.equal(merged.filter(x=>x.name==='Garlic').length,1);
assert.equal(item(a.shop(meals.map(m=>({...m,servings:2}))),'flatbread::whole').qty,4);
const dates=Array.from(a.orderedDays());
state.plan={[dates[0]]:meals[0],[dates[1]]:meals[1]};
state.inventory=a.cleanInventory({
 'flatbread::whole':{id:'flatbread',name:'Flatbreads',qty:2,unit:'whole'},
 'flatbreads::whole':{id:'flatbreads',name:'Flatbreads',qty:1,unit:'whole'},
 'garlic::whole':{id:'garlic',name:'Garlic cloves',qty:1,unit:'whole'},
 'garlic::cloves':{id:'garlic',name:'Garlic clove',qty:1,unit:'cloves'}
});
assert.equal(state.inventory['flatbread::whole'].qty,3);
assert.equal(state.inventory['garlic::cloves'].qty,2);
assert.equal(Object.keys(state.inventory).length,2);
assert.equal(item(a.toBuyIngredients(),'flatbread::whole').qty,5);
assert.equal(item(a.toBuyIngredients(),'garlic::cloves').qty,3);
assert.equal(item(a.recipeStock(a.resolve(meals[1].id),4).details,'garlic::cloves').have,2);
state.purchased=a.cleanPurchases([
 {key:'flatbread::whole',name:'Flatbreads',qty:1,mealAmounts:{'2026-12-12|lamb-koftas':1}},
 {key:'flatbreads::whole',name:'Flatbreads',qty:2,mealAmounts:{'2026-12-13|breakfast-smoky-pepper-shakshuka':2}},
 {key:'garlic::whole',name:'Garlic cloves',qty:1},
 {key:'garlic::cloves',name:'Garlic clove',qty:1}
]);
assert.equal(state.purchased.length,2);
assert.equal(item(state.purchased,'flatbread::whole').qty,3);
assert.equal(item(state.purchased,'flatbread::whole').mealAmounts['2026-12-12|lamb-koftas'],1);
assert.equal(item(state.purchased,'flatbread::whole').mealAmounts['2026-12-13|breakfast-smoky-pepper-shakshuka'],2);
assert.equal(item(a.toBuyIngredients(),'flatbread::whole').qty,2);
assert.equal(item(a.toBuyIngredients(),'garlic::cloves').qty,1);
assert.equal(a.shoppingByMeal().flatMap(x=>x.items).filter(x=>x.key==='flatbread::whole').reduce((sum,x)=>sum+x.qty,0),2);
// Catalogue audit: a matching display name and compatible unit should have one shopping key.
const byName=new Map();
for(const r of a.recipes)for(const i of a.rows(r)){
 if(i[4]==='Kitchen'||i[5])continue;
 const row=a.stockRow(r,i,r.servings), k=a.stockNameKey(row.name)+'|'+row.unit;
 if(byName.has(k))assert.equal(row.key,byName.get(k),r.id+': '+k);
 byName.set(k,row.key);
}
assert.notEqual(a.stockRow(a.resolve('lamb-koftas'),['flatbreads','Flatbreads',4,'whole','Bakery'],4).key,a.pantryKey('tortilla-wraps','whole'));
console.log('PASS: combined shopping totals, portions, migrated pantry and purchased quantities, individual meals and compatible duplicate names across '+a.recipes.length+' recipes.');
