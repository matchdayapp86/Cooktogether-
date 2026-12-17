const fs=require('fs'),assert=require('node:assert/strict');
function inspect(source,volume,state='running'){
 const start=source.indexOf('function stopBeginnerAlarm('),end=source.indexOf('function removeLinkedTurns(',start);
 if(start<0||end<0)throw Error('Audio source missing');
 const notes=[],events=[],nodes=[];
 const audio={state,currentTime:10,destination:{},createOscillator(){const osc={frequency:{setValueAtTime:(v,t)=>notes.push(v)},connect(){},disconnect(){},start:t=>events.push(['start',t]),stop:t=>events.push(['stop',t])};nodes.push(osc);return osc;},createGain(){return {gain:{setValueAtTime:(v,t)=>events.push(['set',v,t]),linearRampToValueAtTime:(v,t)=>events.push(['linear',v,t]),exponentialRampToValueAtTime:(v,t)=>events.push(['decay',v,t])},connect(){},disconnect(){}};}};
 const fn=new Function('beginnerAudio','beginnerAlarmVolume', 'const beginnerAlarmNodes=new Map();'+source.slice(start,end)+';return {play:playBeginnerAlarm,stop:stopBeginnerAlarm};')(audio,volume);
 const played=fn.play('test');
 const scheduled=events.slice();fn.stop('test');
 return {played,notes,scheduled,stops:events.filter(e=>e[0]==='stop'&&e[1]===undefined).length};
}
const source=fs.readFileSync('app.js','utf8');
const full=inspect(source,100),half=inspect(source,50),mute=inspect(source,0);
assert.equal(full.played,true);assert.deepEqual(full.notes,[880,1046.5,1318.5]);
assert.equal(full.scheduled.filter(e=>e[0]==='start').length,3);
assert(full.scheduled.filter(e=>e[0]==='linear').every(e=>e[1]<=0.95));
assert.equal(full.scheduled.filter(e=>e[0]==='linear')[0][1],0.95);
assert.equal(full.scheduled.filter(e=>e[0]==='linear')[1][1],0.95*0.85);
assert.equal(half.scheduled.filter(e=>e[0]==='linear')[0][1],0.475);
assert.equal(full.stops,3);assert.equal(mute.played,false);assert.equal(mute.notes.length,0);
assert.equal(inspect(source,100,'suspended').played,false);
assert.match(source,/let beginnerAlarmVolume=100;/);
console.log('PASS: louder envelope, three original tones, adjustable volume, mute, cancellation and suspended audio.');
