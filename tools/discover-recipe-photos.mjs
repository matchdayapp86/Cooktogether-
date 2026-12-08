#!/usr/bin/env node
// Candidate discovery only. Never imports or publishes an image.
import fs from 'node:fs';
import vm from 'node:vm';
const source = file => fs.readFileSync(file,'utf8');
const window = {COOK_LEGACY_RECIPES:[]};
const ctx=vm.createContext({window,console});
const scripts=['recipe-catalogue.js','breakfast-options.js','recipe-methods.js','recipes-november.js','meat-recipes.js','sunday-roasts.js','everyday-meals.js','chicken-cuts.js','recipe-appliances.js'];
for(const file of scripts) vm.runInContext(source(file),ctx,{filename:file,timeout:15000});
const map=source('app.js').match(/const stockRecipePhotos=Object\.freeze\(([\s\S]*?)\);/);
const existing=new Set([...Object.keys(JSON.parse(map[1])), 'ginger-chicken-rice','chicken-roast']);
const catalogue=[...new Map(window.COOK_RECIPES.filter(r=>!r.withdrawn).map(r=>[r.id,r])).values()];
const pending=catalogue.filter(r=>!existing.has(r.id));
const clean=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const query=r=>r.title.replace(/\s*[—–]\s*.*$/,'').replace(/\b(deeply|savoury|silky|sizzling|rich|golden|sticky|smoky|creamy|easy|simple|quick|homemade|one-pan|slow-cooker|everyday|build-your-own)\b/gi,'').replace(/\s+/g,' ').trim();
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const agent='ItsCookingSimplePhotoDiscovery/1.0 (https://github.com/matchdayapp86/Cooktogether-)';
const allowed=/^(CC BY(?:-SA)? [234]\.0|CC0(?: 1\.0)?|Public domain)$/i;
const openverseAllowed=new Set(['by','by-sa','cc0','pdm']);
async function get(endpoint, params){
  const url=new URL(endpoint);for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
  const res=await fetch(url,{headers:{'User-Agent':agent,'Accept':'application/json'},signal:AbortSignal.timeout(25000)});
  if(!res.ok)throw Error('HTTP '+res.status);
  const body=await res.json();if(body.error)throw Error(JSON.stringify(body.error));return body;
}
async function commons(q){
  const body=await get('https://commons.wikimedia.org/w/api.php',{action:'query',generator:'search',gsrsearch:q+' filetype:bitmap',gsrnamespace:'6',gsrlimit:'8',prop:'imageinfo',iiprop:'url|mime|size|extmetadata',iiurlwidth:'640',iiextmetadatafilter:'LicenseShortName|LicenseUrl|Artist|ImageDescription|Credit|Restrictions',format:'json',formatversion:'2',maxlag:'5'});
  return (body.query?.pages||[]).sort((a,b)=>(a.index||99)-(b.index||99)).flatMap(p=>{
    const i=p.imageinfo?.[0],m=i?.extmetadata||{},v=k=>clean(m[k]?.value||'');
    if(!i||!['image/jpeg','image/png','image/webp'].includes(i.mime)||!allowed.test(v('LicenseShortName'))||v('Restrictions')||!v('Artist'))return [];
    return [{provider:'Wikimedia Commons',title:p.title,source:i.descriptionurl,image:i.thumburl||i.url,original:i.url,creator:v('Artist'),license:v('LicenseShortName'),licenseUrl:v('LicenseUrl'),description:v('ImageDescription'),credit:v('Credit'),status:'PENDING_VISUAL_AND_SOURCE_REVIEW'}];
  });
}
async function openverse(q){
  const body=await get('https://api.openverse.org/v1/images/',{q,license_type:'commercial,modification',category:'photograph',page_size:'10',mature:'false'});
  return (body.results||[]).filter(i=>openverseAllowed.has(i.license)&&i.creator&&i.foreign_landing_url).map(i=>({provider:'Openverse / '+i.source,title:i.title,source:i.foreign_landing_url,image:i.thumbnail,original:i.url,creator:i.creator,license:i.license+' '+i.license_version,licenseUrl:i.license_url,status:'PENDING_VISUAL_AND_SOURCE_REVIEW'}));
}
const out='photo-discovery-results.json';
const report={generatedAt:new Date().toISOString(),catalogueCount:catalogue.length,existingCount:catalogue.length-pending.length,pendingCount:pending.length,processed:0,notes:'Discovery metadata is not proof of permission. Review original source, real-photo provenance, dish accuracy and license conditions before adding. Openverse: https://openverse.org/',recipes:[]};
const save=()=>fs.writeFileSync(out,JSON.stringify(report,null,2));
save();
let ovBudget=80, commonsBlocked=false;
for(const r of pending){
  const q=query(r), row={id:r.id,title:r.title,query:q,candidates:[],errors:[]};
  if(!commonsBlocked)try{row.candidates=await commons(q)}catch(e){row.errors.push('Commons: '+e.message);if(/HTTP (429|403|503)/.test(e.message))commonsBlocked=true;}
  else row.errors.push('Commons stopped after service refusal/rate limit');
  if(row.candidates.length<3 && ovBudget>0){ovBudget--;try{row.candidates.push(...await openverse(q));}catch(e){row.errors.push('Openverse: '+e.message);if(/HTTP (429|403|503)/.test(e.message))ovBudget=0;}await delay(4000);}
  row.status=row.candidates.length?'PENDING_REVIEW':row.errors.length?'SEARCH_INCOMPLETE':'NO_CANDIDATES';
  report.recipes.push(row);report.processed++;save();
  console.log(report.processed+'/'+pending.length,r.id,row.status,row.candidates.length);
  await delay(1200);
}
console.log('Catalogue:',catalogue.length,'existing:',report.existingCount,'searched:',report.processed,'with candidates:',report.recipes.filter(r=>r.candidates.length).length);
