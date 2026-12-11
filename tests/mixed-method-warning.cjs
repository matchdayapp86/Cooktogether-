// Structural regression: generic two-recipe household variants must never claim a
// synchronized finish until recipe-specific timings have been validated.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{};
const element=()=>({innerHTML:'',value:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop,focus:noop});
const sandbox={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},
 document:{addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,getElementById:()=>element(),body:element(),createElement:element},
 localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop,navigator:{},location:{hash:''},URL,Date};
vm.createContext(sandbox);
for(const match of fs.readFileSync('index.html','utf8').matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)){
 const code=(match[1]?fs.readFileSync(match[1].split('?')[0],'utf8'):match[2])
  .replace('const initial=location.hash.slice(1);',
   'window.testApi={recipes:RECIPES,resolve:recipeById,handoff:nextTaskTiming};return;const initial=location.hash.slice(1);');
 vm.runInContext(code,sandbox);
 sandbox.CookIllustrations=sandbox.window.CookIllustrations;
}
const {recipes,resolve,handoff}=sandbox.window.testApi;
let checked=0,missing=0,reason=[];
for(const base of recipes){
 if(['Vegetarian','Vegan'].includes(base.category)||base.breakfast||base.sundayRoast||
    sandbox.window.CookHouseholdMeals.supports(base))continue;
 for(const [meat,vegetarian] of [[3,1],[1,3],[6,6]]){
  const recipe=resolve(base.id+'~table-'+meat+'-'+vegetarian);
  if(!recipe){missing++;reason.push(base.id+' '+meat+'/'+vegetarian+' unresolved');continue;}
  if(!recipe.household?.separate)continue;
  assert.match(recipe.household.note,/Timing audit pending/,recipe.id+' must show scheduling limit');
  assert.equal(recipe.reviewStatus,'Mixed-method timing audit pending',recipe.id);
  assert.doesNotMatch(recipe.household.note,/Cook and serve the vegetarian meal first/,recipe.id);
  const cut=recipe.beginnerTasks.findIndex((t,i)=>i>0&&t.part?.recipe!==recipe.beginnerTasks[i-1].part?.recipe);
  assert(cut>0,recipe.id+' has no transition between methods');
  const transition=handoff(recipe,cut-1);
  assert.match(transition,/not a synchronised finish/,recipe.id+' misleading transition');
  checked++;
 }
}
console.log('PASS: '+checked+' generic mixed-method variants clearly marked as unsynchronised.'+
 (missing?' '+missing+' variants not resolved for independent review.':''));
if(missing)console.log('Unresolved sample: '+reason.slice(0,15).join('; '));
