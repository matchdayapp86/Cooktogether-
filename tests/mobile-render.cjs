// Exercise the production renderers in the system Chrome on GitHub's Linux runner.
const fs=require('node:fs'),cp=require('node:child_process'),os=require('node:os'),path=require('node:path');
const chrome=['/usr/bin/google-chrome','/usr/bin/chromium-browser'].find(p=>fs.existsSync(p));
if(!chrome){
 if(process.env.GITHUB_ACTIONS)throw Error('Chrome required for the mobile rendering check');
 console.log('Mobile rendering pending (Chrome unavailable locally).');
}else{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'cookalong-'));
 try{
 const html=fs.readFileSync('index.html','utf8').replace(/<script src="([^"?]+)[^"]*"><\/script>/g,(_,f)=>{
 let source=fs.readFileSync(f,'utf8');
 if(f==='app.js')source=source.replace('const initial=location.hash.slice(1);','window.runAudit='+run.toString()+'; return;');
 return '<script>'+source.replace(/<\/script/gi,'<\\/script')+'</script>';
 }).replace('</body>',"<script>try{runAudit()}catch(e){document.body.textContent='FAILED '+e.stack}</script></body>");
 for(const [,css] of html.matchAll(/href="([\w.-]+\.css)/g))fs.copyFileSync(css,path.join(tmp,css));
 fs.writeFileSync(path.join(tmp,'index.html'),html);
 const res=cp.spawnSync(chrome,['--headless','--disable-gpu','--no-sandbox','--disable-background-networking','--user-data-dir='+tmp+'/profile','--window-size=390,844','--dump-dom','file://'+tmp+'/index.html'],{encoding:'utf8',timeout:420000,maxBuffer:16000000});
 const report=res.stdout?.match(/<body[^>]*>(PASS [^<]+)<\/body>/);
 if(!report)throw Error(res.stdout?.slice(-600)||res.stderr?.slice(-500)||'Chrome failed');
 console.log(report[1]);
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
}
function run(){
 const box=document.getElementById('modal-root'),seen=new Set();
 let steps=0,preps=0,sauces=0,finished=0;
 box.style.width='390px';
 for(const base of RECIPES){
 const group=[base,CookChickenCuts.change(base,'breast'),addYorkshires(base)];
 if(canOfferSharedMeal(base))group.push(withCounts(base,{meat:2,vegetarian:2,root:servingCounts(base,4).root}));
 for(const m of CookMethods.jacketChoices(base))group.push(CookMethods.change(base,m));
 for(const m of ['oven','air','hob','bacon-oven','oven-air','pressure']){
 if(base.breakfast)group.push(CookBreakfast.changed(base,'method',m));
 for(const side of ['beans','gravy'])group.push(CookMethods.change(base,m,side));
 }
 if(base.sundayRoast)for(const roast of CookSunday.allTrimmings.filter(r=>r.sundayRoast.base===base.id)){
 for(const method of ['a','m','am',''])group.push(CookSunday.resolve(base.id+'~'+roast.sundayRoast.mask.toString(36)+(method?'~'+method:'')));
 }
 for(const r of group.filter(Boolean)){
 if(seen.has(r.id))continue;
 seen.add(r.id);
 guideId=r.id;
 for(const n of r.fixedBatch?[r.servings]:[2,4]){
 guideServings=n;
 state.cookAlong={};
 const progress=guideProgress();
 progress.sauceEnabled=!!sauceFor(r);
 renderCookAlong();
 const tools=[...box.querySelectorAll('.ready-equipment li')].map(li=>li.textContent);
 if(!tools.length||new Set(tools).size!==tools.length)throw Error(r.id+' equipment');
 preps++;
 let counted=0;
 for(let i=0;i<guideFinalStep(r,progress)-1;i++){
 if(!box.querySelector('[data-action="guide-next"]'))throw Error(r.id+' missing Next');
 guideMove(1);
 if(!box.querySelector('#guide-handoff'))throw Error(r.id+' missing handoff '+i);
 if(box.querySelector('.optional-sauce-steps')){sauces++;continue}
 counted++;
 if(!box.querySelector('.beginner-do')||/\b(NaN|undefined|Infinity)\b/.test(box.textContent))throw Error(r.id+' step '+(i+1));
 steps++;
 }
 if(counted!==guideTasks(r).length)throw Error(r.id+' missing task');
 guideMove(1);
 if(!box.querySelector('.guide-finish-actions'))throw Error(r.id+' missing finish');
 finished++;
 }
 }
 }
 document.body.textContent='PASS '+RECIPES.length+' recipes, '+seen.size+' configurations, '+preps+' prep screens, '+steps+' steps in Chrome at 390px, '+sauces+' sauce stages, '+finished+' finish screens';
}
