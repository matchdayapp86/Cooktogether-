import assert from 'node:assert/strict';
import handler from '../api/creator-studio.mjs';
const password = 'test-only-' + 'A'.repeat(32);
const run = (method='GET',auth) => {const headers={};const res={setHeader:(k,v)=>headers[k.toLowerCase()]=v,end:b=>res.body=b};handler({method,headers:{authorization:auth}},res);return {...res,headers};};
const basic = v => 'Basic '+Buffer.from(v).toString('base64');
delete process.env.CREATOR_STUDIO_PASSWORD;
assert.equal(run().statusCode,503);
process.env.CREATOR_STUDIO_PASSWORD='short'; assert.equal(run().statusCode,503);
process.env.CREATOR_STUDIO_PASSWORD=password;
for (const auth of [undefined,'invalid',basic('owner:wrong'),basic('visitor:'+password)]) {const r=run('GET',auth);assert.equal(r.statusCode,401);assert.match(r.headers['www-authenticate'],/^Basic/);assert.doesNotMatch(r.body,/makeScenes|Creator Studio ·/);assert.match(r.headers['cache-control'],/no-store/);}
const ok=run('GET',basic('owner:'+password));assert.equal(ok.statusCode,200);assert.match(ok.body,/<h1>Creator Studio<\/h1>/);assert.match(ok.body,/function makeScenes/);assert.ok(!ok.body.includes(password));assert.match(ok.headers['cache-control'],/no-store/);assert.equal(run('HEAD',basic('owner:'+password)).body,undefined);assert.equal(run('POST',basic('owner:'+password)).statusCode,405);console.log('Creator Studio: 12+ authorization, fail-closed, leakage and HTTP checks passed');
