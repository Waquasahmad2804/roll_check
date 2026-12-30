import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {makeServer, search} from './server.mjs';
import {seal, unseal} from './index-bundle.mjs';
import {topics, links, answerFor} from './public/faq.js';

for(const [id, topic] of Object.entries(topics)){
  for(const lang of ['en','hi']){
    const [prompt,answer]=topic[lang];
    assert.equal(answerFor(prompt),id,prompt);
    assert.ok(answer.length>40);
  }
  for(const next of topic.next)assert.ok(Object.hasOwn(topics,next),next);
  for(const key of topic.links){
    const [url,en,hi]=links[key];
    assert.ok(en && hi && (url==='tel:1950'||/^https:\/\/(www|voters|electoralsearch)\.eci\.gov\.in\//.test(url)));
  }
}
for(const [id,questions] of Object.entries({
  missing:['my name is not there','मेरा नाम वोटर लिस्ट में नहीं है','mera naam list me nhi hai','I can’t find my name','No exact match'],
  deleted:['marked deleted','मेरा नाम कट गया','sir me naam hat gaya'],
  register:['how can i register myslef','वोटर आईडी कैसे बनाएं','voter id kaise banaye','फ़ॉर्म ६','add my name to the electoral roll'],
  search:['am I registered?','नाम कैसे खोजें'],
  correct:['my father’s name is wrong','जन्मतिथि कैसे सुधारें','नाम सही नहीं है'],
  move:['I moved to a different state','पता कैसे बदलें','address change kaise kare'],
  mobile:['OTP not received','मोबाइल नंबर कैसे जोड़ें'],
  lost:['I lost my EPIC','कार्ड खो गया'],
  remove:['my name is listed twice','मृत मतदाता का नाम कैसे हटाएँ'],
  booth:['Where can I vote?','मेरा बूथ कहाँ है'],
  status:['track form 6','आवेदन की स्थिति क्या है'],
  eligible:['I am १७ years old'],
  download:['e-EPIC download','वोटर कार्ड डाउनलोड'],
  roll:['download the electoral roll','वोटर लिस्ट की पीडीएफ'],
  unknown:['weather today','how to make tea','आज मौसम कैसा है']
})){
  for(const question of questions)assert.equal(answerFor(question),id,question);
}
assert.equal(answerFor('which documents?', 'register'),'documents');
assert.equal(answerFor('which documents?', 'move'),'move');
console.log('Passed bilingual voter help checks for '+Object.keys(topics).length+' topics.');

const parts=['stations', 'metadata', 'index'].map(s=>Buffer.from(s));
const bundle=seal(parts,'ab'.repeat(32));
assert.deepEqual(unseal(bundle,'ab'.repeat(32)),parts);
assert.throws(()=>unseal(bundle,'cd'.repeat(32)));
bundle[50]^=1;
assert.throws(()=>unseal(bundle,'ab'.repeat(32)));
const dataDir=process.env.ROLL_DATA_DIR || fileURLToPath(new URL('private/',import.meta.url));
const read=n=>readFileSync(join(dataDir,n));
const bytes=read('roll.bin'),meta=JSON.parse(read('manifest.json'));
let distinct=0,deleted=0,review=0,active=0;
const booths=new Set();
for(let i=0;i<bytes.length;i+=22){
  if(i){
    const c=bytes.compare(bytes,i,i+16,i-22,i-6);
    assert.ok(c<=0);
    if(c<0) distinct++;
  }else distinct++;
  const booth=bytes.readUInt16BE(i+16);
  assert.ok(booth<787&&bytes.readUInt16BE(i+18)>0&&bytes[i+20]>=3&&bytes[i+21]<4);
  booths.add(booth);
  if(bytes[i+21]&1)deleted++;else active++;
  if(bytes[i+21]&2)review++;
}
assert.equal(distinct,meta.unique);
assert.equal(deleted,meta.deleted);
assert.equal(review,meta.review);
assert.equal(active,meta.active);
assert.equal(booths.size,787);
const server=makeServer();
await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
const get=(url,options)=>fetch('http://127.0.0.1:'+server.address().port+url,options);
const post=(epic,headers={})=>get('/api/check',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify({epic})});
try {
  for(const url of ['/','/app.css','/app.js','/chat.js','/faq.js','/valley.svg','/mark.svg','/healthz'])assert.equal((await get(url)).status,200);
  for(const url of ['/api/check','/private/roll.bin','/private/roll.key','/.env','/server.mjs','/api/check?epic=ABC1234567'])assert.equal((await get(url)).status,404);
  assert.equal((await post('bad')).status,400);
  assert.equal((await post(['ABC1234567'])).status,400);
  assert.equal((await post('A'.repeat(200))).status,413);
  assert.equal((await post('ABC1234567',{'Content-Type':'text/plain'})).status,415);
  const res=await post(' abc-1234567 ');
  assert.equal(res.status,200);
  assert.equal(res.headers.get('cache-control'),'no-store');
  assert.deepEqual(await res.json(),{matches:search('ABC1234567')});
  for(let i=0;i<3;i++)assert.equal((await post('XYZ0000000')).status,200);
  assert.equal((await post('XYZ0000000')).status,429);
  const other=await post('XYZ0000000',{'cf-connecting-ip':'192.0.2.1'});
  assert.equal(other.status,process.env.RENDER==='true'?200:429);
  console.log('Passed index, route, input and rate-limit checks for '+meta.rows+' entries in '+booths.size+' booths.');
}finally{server.close()}
