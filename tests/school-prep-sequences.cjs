const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
let click,dialog;
const doc={addEventListener(type,fn){if(type==='click')click=fn},getElementById(){return dialog},createElement(){return {setAttribute(){},addEventListener(){},showModal(){}}},body:{append(d){dialog=d}}};
const context={window:{},document:doc};vm.createContext(context);
for(const file of ['assets/techniques/catalog.js','assets/techniques/catalog-extra.js','illustration-ui.js','illustration-action-matching.js'])vm.runInContext(read(file),context);
const lib=context.window.CookIllustrations;
for(const [text,key] of [['Baton the carrots.','carrot-batons'],['Cut the carrots into batons.','carrot-batons'],['Dice the carrot.','carrot-dice'],['Finely dice the onion.','dice'],['Slice the onion.','slice-onion'],['Cut the red onion into wedges.','onion-wedges']])assert(lib.select(text).includes(key),text);
for(const text of ['Add the carrot batons to the pan.','Add the diced onion.','Add sliced carrots.'])assert(!lib.select(text).some(key=>['carrot-batons','dice','carrot-slice'].includes(key)),text);
for(const [key,stages] of Object.entries({dice:['onion-halve-action','onion-peel-action','onion-lengthwise-action','dice-action'],'carrot-batons':['carrot-planks-action','carrot-batons-action'],'carrot-dice':['carrot-planks-action','carrot-batons-action','carrot-dice-action']})){
 const inline=lib.render([key]);assert(inline.includes('Tap for full guide and finished result'));
 for(const stage of stages)assert(inline.includes(stage+'.webp'),'Missing inline stage: '+stage);
 click({target:{closest(){return {dataset:{illustration:key}}}}});
 let previous=-1;
 for(const stage of stages){
  const pos=dialog.innerHTML.indexOf(stage+'.webp');assert(pos>previous,stage+' order');previous=pos;
  assert(dialog.innerHTML.includes(context.window.COOK_ILLUSTRATION_STAGE_LABELS[stage]));
 }
}
for(const stage of ['onion-halve-action','onion-peel-action','onion-lengthwise-action','carrot-planks-action']){
 const b=fs.readFileSync(path.join(root,'assets/techniques',stage+'.webp'));assert.equal(b.subarray(8,12).toString(),'WEBP');
}
const app=read('app.js'),start=app.indexOf('  const COOKING_SCHOOL_LESSONS = '),end=app.indexOf('  const recipePreferenceCategories=',start);
const school={CHOPPING_BOARD_TIP:'Board tip',BEGINNER_TECHNIQUES:{},CookIllustrations:lib,esc:String,pageHead:()=>'',ic:()=>''};
vm.createContext(school);vm.runInContext(app.slice(start,end)+'\nthis.test={category:schoolCategory,lessons:COOKING_SCHOOL_LESSONS,render:renderSchool,results:schoolResults,chooser:schoolCategoryChooser,set:(f,q)=>{schoolFilter=f;schoolSearch=q}}',school);
const t=school.test;
const count=html=>(html.match(/class="school-lesson"/g)||[]).length;
assert.equal(count(t.render()),0,'category-first landing');
t.set('All','');assert.equal(count(t.results()),t.lessons.length,'no lessons lost');
t.set('Browse','spring onion');assert.equal(count(t.results()),1,'global search');
t.set('Knife & prep skills','');const prep=t.results();assert(prep.includes('>Onions<')&&prep.includes('>Garlic<')&&prep.includes('>Carrots<'));
assert(!prep.includes('class="school-group-heading"'),'selected category is not repeated above the results');
assert(!t.chooser().includes('id="school-category-chooser" open'),'selected category should collapse the chooser');
t.set('Browse','');assert(t.chooser().includes('id="school-category-chooser" open'),'categories open on the landing screen');
t.set('Browse','carrot');assert(!t.chooser().includes('id="school-category-chooser" open'),'search results should hide the large category grid');
t.set('Knife & prep skills','');
assert.equal(count(prep),t.lessons.filter(l=>t.category(l)==='Knife & prep skills').length,'all prep skills retained');
console.log('Passed cutting stage labels, matching guards and compact school navigation ('+t.lessons.length+' lessons retained).');
