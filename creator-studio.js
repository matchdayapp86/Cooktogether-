/* Creator Studio — original illustrated recipe and technique videos. No external media or audio. */
(function(root){
'use strict';
const splitCopy=(text,limit=245)=>{
  const words=String(text||'').trim().split(/\s+/).filter(Boolean), out=[];let part='';
  for(const word of words){if(part && (part+' '+word).length>limit){out.push(part);part='';}part+=(part?' ':'')+word;}
  if(part)out.push(part);return out;
};
function makeScenes(item,mode,options={}){
  const brand=options.brand||'It’s Cooking Simple', title=options.title||item.title, pace={fast:1.25,normal:1,slow:.75}[options.pace]||1;
  const scenes=[], add=(heading,body,image='',kind='text')=>{
    const chunks=splitCopy(body,kind==='list'?280:245);
    (chunks.length?chunks:['']).forEach((copy,i)=>scenes.push({heading:heading+(i?' (continued)':''),body:copy,image,kind,seconds:Math.max(kind==='intro'?5:4,Math.ceil((heading+' '+copy).split(/\s+/).length/(2.4*pace)+1))}));
  };
  if(mode==='technique'){
    const guide=item.guide;add(title,'A quick illustrated kitchen guide',item.image,'intro');
    (guide.steps||[]).forEach((step,i)=>add('Step '+(i+1),step,item.image,'technique'));
    if(guide.note)add('Remember',guide.note,item.image,'technique');
  }else{
    const portion=item.servings||4, photo=item.image||'';
    add(title,portion+' portions · '+(Number.isFinite(item.time)?item.time+' min · ':'')+'Illustrated recipe guide',photo,'intro');
    const ingredients=(item.ingredients||[]).filter(x=>Array.isArray(x)&&x[2]>0).map(x=>(options.amount?options.amount(item,x,portion):x[2]+' '+(x[3]==='whole'?'':x[3]||''))+' '+x[1]+(x[5]===true?' (optional)':''));
    for(let i=0;i<ingredients.length;i+=5)add('Ingredients · '+portion+' portions',ingredients.slice(i,i+5).join('  •  '),'','list');
    (item.steps||[]).forEach((step,i)=>{const copy=typeof step==='string'?step:step.instructions||step.text||'';if(copy)add('Step '+(i+1),copy,'','text')});
    if(item.safety?.cooking)add('Food safety',item.safety.cooking,'','text');
    const allergens=item.allergens||item.safety?.recipeAllergens;if(Array.isArray(allergens)&&allergens.length)add('Allergen guidance',allergens.join(' · ') + '. Always check ingredient labels.','','text');
    add('Ready to serve','Follow the recipe’s doneness checks before serving.',photo,'intro');
  }
  if(options.outro)add('Enjoyed this guide?','Like & subscribe for more useful cooking tips.','','outro');
  return scenes.map(s=>({...s,brand}));
}
function supportedMime(MR){return ['video/mp4;codecs=avc1.42001f','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(x=>MR.isTypeSupported(x))||'';}
if(typeof module!=='undefined'&&module.exports){module.exports={splitCopy,makeScenes,supportedMime};return;}
const $=id=>document.getElementById(id), canvas=$('canvas'), ctx=canvas.getContext('2d');
let scenes=[],cursor=0,previewTimer=null,recording=null,downloadUrl='',generation=0,loadedImages=new Map(),activeItem=null,building=false;
const data=()=> $('mode').value==='recipe'?(root.COOK_RECIPES||[]).filter(r=>!r.withdrawn&&Array.isArray(r.steps)&&r.steps.length&&Array.isArray(r.ingredients)).map(r=>({...r,image:root.CookRecipePageData?.localRecipePhoto?.(r.id)||''})):Object.entries(root.CookIllustrations?.catalog||{}).map(([id,guide])=>({id,title:guide.title,guide,image:root.CookIllustrations.imageSrc(id)||''})).filter(r=>r.image);
function populate(reset=true){const old=$('item').value, term=$('search').value.trim().toLowerCase(), results=data().filter(r=>r.title.toLowerCase().includes(term)).sort((a,b)=>a.title.localeCompare(b.title));$('item').replaceChildren(...results.map(r=>new Option(r.title,r.id)));if(results.some(x=>x.id===old))$('item').value=old;if(reset)selectItem();}
function selectItem(){activeItem=data().find(r=>r.id===$('item').value)||null;$('title').value=activeItem?.title||'';invalidate();if(activeItem)build();else {scenes=[];ctx.clearRect(0,0,canvas.width,canvas.height);$('duration').textContent='No matching content.';$('scenes').replaceChildren();$('counter').textContent='–';}}
function stopPreview(){clearInterval(previewTimer);previewTimer=null;$('play').textContent='Play preview';}
function invalidate(){stopPreview();$('review').checked=false;$('export').disabled=true;$('download').hidden=true;generation++;if(downloadUrl){URL.revokeObjectURL(downloadUrl);downloadUrl='';}}
function image(url){if(!url)return Promise.resolve(null);if(loadedImages.has(url))return loadedImages.get(url);const p=new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=url;});loadedImages.set(url,p);return p;}
function lines(copy,maxWidth){let result=[],line='';for(const word of copy.split(/\s+/)){if(line&&ctx.measureText(line+' '+word).width>maxWidth){result.push(line);line=word;}else line+=(line?' ':'')+word;}if(line)result.push(line);return result;}
function write(copy,x,y,w,h,maxSize,weight,color,align='left'){
  let size=maxSize,ls=[];ctx.textAlign=align;ctx.fillStyle=color;do{ctx.font=weight+' '+size+'px system-ui, sans-serif';ls=lines(copy,w);if(ls.length*size*1.2<=h&&ls.every(l=>ctx.measureText(l).width<=w))break;size-=2;}while(size>18);
  ctx.textBaseline='top';ls.forEach((line,i)=>ctx.fillText(line,x,y+i*size*1.2,w));
}
function drawImage(img,x,y,w,h){const scale=Math.min(w/img.width,h/img.height),iw=img.width*scale,ih=img.height*scale;ctx.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih);}
async function draw(index){const scene=scenes[index];if(!scene)return;const tag=generation,img=await image(scene.image);if(tag!==generation)return;const W=canvas.width,H=canvas.height,portrait=H>W,pad=Math.round(W*.064), usable=W-2*pad, red=scene.brand==='The Kitchen Cheat Sheet', dark=red?'#842213':'#174a36', accent=red?'#f4d392':'#c9e5a0';
  ctx.fillStyle=dark;ctx.fillRect(0,0,W,H);ctx.fillStyle=accent;ctx.fillRect(pad,pad,usable,5);
  if(scene.brand!=='Unbranded')write(scene.brand,pad,pad+19,usable,50,portrait?30:26,700,accent);
  const start=pad+64, bottom=H-pad-38;let titleW=usable,bodyY=start+(portrait?122:112),bodyH=bottom-bodyY;
  if(img&&portrait){const imageH=Math.round((H-start)*.39);drawImage(img,pad,start+102,usable,imageH);bodyY=start+112+imageH;bodyH=bottom-bodyY;}
  else if(img){const iw=usable*.43;drawImage(img,W-pad-iw,start+10,iw,bottom-start-20);titleW=usable-iw-34;}
  write(scene.heading,pad,start,titleW,portrait?105:100,portrait?47:50,800,'#fff9e9');
  write(scene.body,pad,bodyY,titleW,bodyH,portrait?39:42,500,'#fff9e9');
  ctx.fillStyle=accent;ctx.fillRect(pad,H-pad-12,usable*(index+1)/scenes.length,5);write((index+1)+' / '+scenes.length,W-pad,H-pad-35,110,30,22,600,accent,'right');
}
async function show(index){cursor=Math.max(0,Math.min(scenes.length-1,index));await draw(cursor);$('counter').textContent=(cursor+1)+' / '+scenes.length;$('prev').disabled=Boolean(recording)||cursor===0;$('next').disabled=Boolean(recording)||cursor===scenes.length-1;Array.from($('scenes').children).forEach((b,i)=>b.classList.toggle('active',i===cursor));}
function updateMetadata(){const title=$('title').value.trim()||activeItem?.title||'';$('yt-title').value=title;const type=$('mode').value==='recipe'?'recipe guide':'cooking technique';const brand=$('brand').value;$('description').value=title+' — an illustrated '+type+'.\n'+(brand==='Unbranded'?'':brand+'\n')+'Follow the instructions and ingredient labels; illustrations are guides, not live cooking footage.\n#CookingTips #KitchenHacks #HomeCooking';}
async function build(){if(!activeItem||recording)return;invalidate();const version=generation;building=true;const portrait=$('format').value==='portrait';canvas.width=portrait?720:1280;canvas.height=portrait?1280:720;scenes=makeScenes(activeItem,$('mode').value,{brand:$('brand').value,title:$('title').value.trim()||activeItem.title,pace:$('pace').value,outro:$('outro').checked,amount:root.CookRecipePageData?.recipeItemAmount});$('scenes').replaceChildren(...scenes.map((s,i)=>{const button=document.createElement('button');button.textContent=(i+1)+'. '+s.heading;button.title=s.heading;button.onclick=()=>{stopPreview();show(i);};return button;}));$('duration').textContent=scenes.length+' scenes · '+scenes.reduce((a,s)=>a+s.seconds,0)+' seconds · silent';updateMetadata();await Promise.all(scenes.map(s=>image(s.image)));if(version!==generation)return;await show(0);building=false;$('status').textContent='Review each scene before rendering.';}
function play(){if(previewTimer){stopPreview();return;}if(!scenes.length||building)return;if(cursor>=scenes.length-1)show(0);$('play').textContent='Pause preview';let start=performance.now();previewTimer=setInterval(()=>{if(performance.now()-start>=scenes[cursor].seconds*1000){if(cursor>=scenes.length-1){stopPreview();return;}show(cursor+1);start=performance.now();}},100);}
function lock(on){document.querySelectorAll('.settings input,.settings select,.settings button,.controls button,.scenes button,#review').forEach(x=>x.disabled=on);$('export').disabled=on||!$('review').checked;$('cancel').hidden=!on;$('progress').hidden=!on;}
async function render(){if(recording||building||!scenes.length||!$('review').checked)return;stopPreview();const MR=root.MediaRecorder;if(!MR||!canvas.captureStream){$('status').textContent='Video recording is not supported in this browser. Try Chrome on desktop.';return;}const mime=supportedMime(MR);if(!mime){$('status').textContent='No supported video format. Try Chrome.';return;}const run={cancel:false,recorder:null,stream:null};recording=run;lock(true);$('download').hidden=true;$('progress').value=0;$('status').textContent='Rendering in real time. Keep this tab visible and your screen awake.';const total=scenes.reduce((a,s)=>a+s.seconds,0),chunks=[];try{await show(0);run.stream=canvas.captureStream(25);run.recorder=new MR(run.stream,{mimeType:mime,videoBitsPerSecond:3300000});const result=new Promise((resolve,reject)=>{run.recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};run.recorder.onstop=()=>resolve(new Blob(chunks,{type:run.recorder.mimeType||mime}));run.recorder.onerror=e=>reject(e.error||new Error('Recording failed'));});result.catch(()=>{});run.recorder.start(1000);let elapsed=0;for(let i=0;i<scenes.length&&!run.cancel;i++){await show(i);const end=performance.now()+scenes[i].seconds*1000;while(performance.now()<end&&!run.cancel){$('progress').value=Math.min(1,(elapsed+scenes[i].seconds-(end-performance.now())/1000)/total);await new Promise(r=>setTimeout(r,100));}elapsed+=scenes[i].seconds;}if(run.recorder.state!=='inactive')run.recorder.stop();const blob=await result;if(run.cancel){$('status').textContent='Rendering cancelled.';return;}if(!blob.size)throw Error('Empty video');if(downloadUrl)URL.revokeObjectURL(downloadUrl);downloadUrl=URL.createObjectURL(blob);const ext=blob.type.includes('mp4')?'mp4':'webm';$('download').href=downloadUrl;$('download').download=($('yt-title').value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'cooking-guide')+'.'+ext;$('download').textContent='Download '+ext.toUpperCase()+' video';$('download').hidden=false;$('status').textContent='Video ready. '+(ext==='webm'?'YouTube supports WebM; convert to MP4 for apps which require it.':'MP4 ready to upload.');}catch(err){$('status').textContent='Rendering failed: '+err.message;}finally{if(run.recorder?.state==='recording')run.recorder.stop();run.stream?.getTracks().forEach(t=>t.stop());recording=null;lock(false);$('prev').disabled=cursor===0;$('next').disabled=cursor===scenes.length-1;}}
$('mode').onchange=()=>{$('search').value='';populate();};$('search').oninput=()=>populate();$('item').onchange=selectItem;for(const key of ['format','pace','brand','title','outro'])$(key).onchange=build;$('build').onclick=build;$('prev').onclick=()=>{stopPreview();show(cursor-1);};$('next').onclick=()=>{stopPreview();show(cursor+1);};$('play').onclick=play;$('review').onchange=()=>{$('export').disabled=!$('review').checked||building||!scenes.length;};$('export').onclick=render;$('cancel').onclick=()=>{if(recording)recording.cancel=true;};$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('yt-title').value+'\n\n'+$('description').value);$('copy-status').textContent='Copied.';}catch{$('copy-status').textContent='Select the title and description to copy manually.';}};populate();
})(typeof window==='undefined'?globalThis:window);
