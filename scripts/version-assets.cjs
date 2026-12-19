// Version local JS and CSS by their contents so a new release requests a new URL.
// Unchanged files keep the same URL, and user storage/timers are not touched.
const fs=require('node:fs');
const path=require('node:path');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..');
const digest=value=>createHash('sha256').update(value).digest('hex');
function versionAssets(html,read){
 const entries=[];
 let updated=html.replace(/(<script\s+src="|<link\s+rel="stylesheet"\s+href=")([a-zA-Z0-9_./-]+\.(?:js|css))(?:\?([^"#]*))?(")/g,
  (match,prefix,file,query,suffix)=>{
   if(file.startsWith('/')||file.split('/').includes('..'))throw Error('Unexpected local asset path: '+file);
   const version=digest(read(file)).slice(0,16);
   entries.push(file+':'+version);
   const params=new URLSearchParams(query||'');
   params.set('v',version);
   return prefix+file+'?'+params.toString()+suffix;
  });
 if(!entries.some(item=>item.startsWith('app.js:')))throw Error('Missing local app.js script tag');
 const build=digest(entries.join('\n')).slice(0,12);
 // Existing footer version remains the product version; report the actual asset build separately.
 updated=updated.replace(/(<div class="version">[^<]*?)(?: · build [a-f0-9]{12})?(<\/div>)/,(_all,start,end)=>start+' · build '+build+end);
 return updated;
}
function syncAssets({check=false}={}){
 const file=path.join(root,'index.html'),original=fs.readFileSync(file,'utf8');
 const updated=versionAssets(original,file=>fs.readFileSync(path.join(root,file)));
 if(check&&updated!==original)throw Error('Stale release asset URLs. Run node scripts/version-assets.cjs and regenerate recipe pages before publishing.');
 if(updated!==original)fs.writeFileSync(file,updated);
 return updated;
}
module.exports={versionAssets,syncAssets};
if(require.main===module){
 syncAssets({check:process.argv.includes('--check')});
 console.log('Release asset versions '+(process.argv.includes('--check')?'verified.':'updated.'));
}
