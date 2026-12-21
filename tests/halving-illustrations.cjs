// Semantic regression: halving, slicing, dicing, wedges and quarters must stay distinct.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const sandbox={window:{},document:{addEventListener(){}}};
vm.createContext(sandbox);
for(const name of ['assets/techniques/catalog.js','assets/techniques/catalog-extra.js','illustration-ui.js','illustration-action-matching.js']) vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),sandbox);
const {select,render,imageSrc}=sandbox.window.CookIllustrations;
const cases=[
 ['Halve the mushrooms.','mushroom-halves'],
 ['Cut the mushrooms in half.','mushroom-halves'],
 ['Slice the mushrooms.','mushroom-slice'],
 ['Dice the mushrooms.','dice-mushrooms'],
 ['Halve the aubergine lengthways.','aubergine-halves'],
 ['Cut the aubergine into cubes.','aubergine-cube'],
 ['Cut the courgette lengthways into two halves.','courgette-halves'],
 ['Slice courgette into half-moons.','courgette-half-moons'],
 ['Halve the large tomatoes.','tomato-halves'],
 ['Cut the tomatoes in half.','tomato-halves'],
 ['Cut the tomato into wedges.','tomato-wedges'],
 ['Quarter the cherry tomatoes.','cherry-tomato-quarters'],
 ['Baton the carrots.','carrot-batons'],
 ['Halve the tomato.','tomato-halves'],
 ['Halve the cherry tomato.','cherry-tomatoes-halved'],
 ['Dice the tomato.','tomato-dice'],
 ['Slice the tomato.','tomato-slice'],
 ['Quarter the cherry tomato.','cherry-tomato-quarters']
];
for(const [phrase,key] of cases) assert.deepEqual(Array.from(select(phrase)),[key],phrase);
for(const [key,asset] of Object.entries({'mushroom-halves':'mushroom-halves-realistic','aubergine-halves':'aubergine-halves-realistic','courgette-halves':'courgette-halves-realistic','tomato-halves':'tomato-halves-action'})){
 assert(imageSrc(key),key+' result exists in catalogue');
 assert(render([key]).includes('assets/techniques/'+asset+'.webp'),key+' uses the correct guide');
 const data=fs.readFileSync(path.join(root,'assets/techniques',asset+'.webp'));
 assert.equal(data.subarray(0,4).toString(),'RIFF');
 assert.equal(data.subarray(8,12).toString(),'WEBP');
}
console.log('18 precise action matching checks and 4 halving asset checks passed.');

// The quarter lesson must show both cuts and a separate finished-result asset.
const quarterMarkup=render(['baby-potato-quarters']);
const halfStage=quarterMarkup.indexOf('baby-potato-halves-action.webp');
const quarterStage=quarterMarkup.indexOf('baby-potato-quarter-action.webp');
assert(halfStage>=0&&quarterStage>halfStage,'quartering follows the whole-potato halving stage');
assert(fs.existsSync(path.join(root,'assets/techniques/baby-potato-quarter-action.webp')));
assert(fs.existsSync(path.join(root,'assets/techniques/parsnip-half-moons-v2-action.webp')));
assert(render(['parsnip-half-moons']).includes('parsnip-half-moons-v2-action.webp'));
assert.equal(imageSrc('baby-potato-quarters'),'assets/techniques/baby-potato-quarters-v2-realistic.webp');
assert.equal(imageSrc('parsnip-half-moons'),'assets/techniques/parsnip-half-moons-v2-realistic.webp');
