// Render the real recipe functions with DOM stubs; this does not replace browser layout testing.
const fs=require('fs'),vm=require('vm');
const noop=()=>{};const element={innerHTML:'',style:{},classList:{add:noop,remove:noop,toggle:noop},addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,append:noop,setAttribute:noop};
const s={console,window:{addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop})},document:{addEventListener:noop,querySelectorAll:()=>[],querySelector:()=>null,getElementById:()=>element,body:element,createElement:()=>element},localStorage:{getItem:()=>null,setItem:noop},setInterval:noop,setTimeout:noop,clearInterval:noop,clearTimeout:noop, navigator:{},location:{},URL,Date};s.window.window=s.window;vm.createContext(s);
for(const n of ['assets/techniques/catalog.js','assets/techniques/catalog-extra.js','illustration-ui.js','illustration-action-matching.js','illustration-task-matching.js'])vm.runInContext(fs.readFileSync(n,'utf8'),s);
s.CookIllustrations=s.window.CookIllustrations;
for(const file of Array.from(fs.readFileSync('index.html','utf8').matchAll(/<script src="([^?"]+)/g),m=>m[1]).filter(n=>!n.includes('illustration')&&!n.includes('assets/techniques'))) {
 vm.runInContext(fs.readFileSync(file,'utf8').replace('const initial=location.hash.slice(1);', `window.testApi={recipes:RECIPES,tasks:guideTasks,prepNote:prepNoteForStart,prepKeys:recipePrepIllustrationKeys,hints:recipeIllustrationHints,split:t=>t.trim().split(GUIDE_ACTION_BREAK),render:renderBeginnerTask,renderPrep:prepDisplay,school:schoolResults,tonight:renderTonight,setPortions:n=>guideServings=n}; return; const initial=location.hash.slice(1);`),s);
}

const api=s.window.testApi, ill=s.window.CookIllustrations;

const assert = require('node:assert/strict');
const techniques = Object.keys(ill.catalog).filter(key=>ill.imageSrc(key));
const missing = Object.create(null);
let steps=0,actions=0,prep=0,shown=0;
const inspect = html => {
 for(const match of html.matchAll(/<img src="(assets\/techniques\/[^" ]+)"/g)){assert(fs.existsSync(match[1]),match[1]);shown++;}
};
for(const r of api.recipes){
 api.setPortions(4);
 inspect(api.renderPrep(r,4,[]));
 for(const i of r.ingredients){prep++;for(const k of api.prepKeys(r,i))if(!ill.imageSrc(k))missing[k]=(missing[k]||0)+1;}
 for(const [index,task] of api.tasks(r).entries()){
  steps++;const a=api.split(task.instructions);actions+=a.length;
  const sets=ill.selectTaskActions(task.instructions,a,{recipeId:r.id,taskIndex:index,skills:task.skills,prepHints:api.hints(r),taskIngredients:task.uses||[],taskTitle:task.title,taskCheck:task.check});
  assert.equal(sets.length,a.length);
  for(const k of sets.flat())if(!ill.imageSrc(k))missing[k]=(missing[k]||0)+1;
  const html=api.render(r,index);assert(!html.includes('data-illustration="undefined"'),r.id);inspect(html);
 }
}
console.log(JSON.stringify({recipes:api.recipes.length,steps,actions,prep,shown,approved:techniques.length,missing},null,2));
