import http from 'node:http';
import {isIP} from 'node:net';
import {createHmac, createHash, timingSafeEqual} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const load = name => readFileSync(new URL(name, import.meta.url));
const dataDir=process.env.ROLL_DATA_DIR || fileURLToPath(new URL('private/',import.meta.url));
const readData=name=>readFileSync(join(dataDir,name));
const rowSize = 22;
const pages = new Map([
  ['/', ['text/html; charset=utf-8',load('public/index.html')]],
  ['/app.js', ['text/javascript; charset=utf-8',load('public/app.js')]],
  ['/chat.js', ['text/javascript; charset=utf-8',load('public/chat.js')]],
  ['/faq.js', ['text/javascript; charset=utf-8',load('public/faq.js')]],
  ['/app.css', ['text/css; charset=utf-8',load('public/app.css')]],
  ['/valley.svg', ['image/svg+xml',load('public/valley.svg')]],
  ['/mark.svg', ['image/svg+xml',load('public/mark.svg')]]
]);
const stationBytes=readData('stations.json');
const stations=JSON.parse(stationBytes);
const manifest=JSON.parse(readData('manifest.json'));
const table=readData('roll.bin');
const hex=process.env.ROLL_KEY || readFileSync(process.env.ROLL_KEY_FILE || join(dataDir,'roll.key'),'utf8').trim();
if(!/^[0-9a-f]{64}$/i.test(hex))throw Error('Set ROLL_KEY to the private key for this index.');
const key=Buffer.from(hex,'hex');
const digest=value=>createHmac('sha256', key).update('JH-SIR-2026|'+value,'ascii').digest().subarray(0,16);
const sha=data=>createHash('sha256').update(data).digest('hex');
if(!timingSafeEqual(digest('check'),Buffer.from(manifest.check,'hex')) || sha(table)!==manifest.sha256 || table.length!==rowSize*manifest.rows || sha(stationBytes)!==manifest.stationsSha256 || stations.length!==787) throw Error('The local files or key do not match the roll manifest.');
export function search(code) {
  const k=digest(code);
  let lo=0, hi=manifest.rows;
  while(lo<hi) {
    const mid=(lo+hi)>>>1;
    if(table.compare(k,0,16,mid*rowSize,mid*rowSize+16)<0)lo=mid+1;
    else hi=mid;
  }
  const results=[];
  for(let i=lo*rowSize;i<table.length && table.compare(k,0,16,i,i+16)===0;i+=rowSize){
    const index=table.readUInt16BE(i+16);
    const flags=table[i+21];
    if(flags&2) results.push({review:true});
    else results.push({ac:index<421?49:50,part:index<421?index+1:index-420,booth:stations[index],serial:table.readUInt16BE(i+18),page:table[i+20],deleted:!!(flags&1),review:false});
  }
  return results.sort((a,b)=>(a.review?2:+a.deleted)-(b.review?2:+b.deleted));
}
const limits=new Map();
const render=process.env.RENDER==='true';
const forwarded=process.env.TRUST_PROXY==='1';
function client(req) {
  let ip=req.socket.remoteAddress;
  if(render && isIP(req.headers['cf-connecting-ip'])){
    ip=req.headers['cf-connecting-ip'];
  }else if(render || (forwarded && ['127.0.0.1','::1','::ffff:127.0.0.1'].includes(ip))){
    const last=req.headers['x-forwarded-for']?.split(',').at(-1).trim();
    if(isIP(last))ip=last;
  }
  if(ip.startsWith('::ffff:'))ip=ip.slice(7);
  if(isIP(ip)===6)ip=new URL('http://['+ip+']/').hostname.split(':').slice(0,4).join(':');
  return digest('limit|'+ip).toString('hex');
}
function allowed(req) {
  const id=client(req),now=Date.now();
  if(limits.size>=50000&&!limits.has(id))return false;
  const state=limits.get(id) || {burst:[],hour:[]};
  state.burst=state.burst.filter(t=>now-t<60000);
  state.hour=state.hour.filter(t=>now-t<3600000);
  if(state.burst.length>=8 || state.hour.length>=45)return false;
  state.burst.push(now);state.hour.push(now);
  limits.set(id,state);
  return true;
}
setInterval(()=>{for(const [id,item] of limits)if(Date.now()-item.hour.at(-1)>3600000)limits.delete(id)},120000).unref();
export function makeServer(){
  return http.createServer({maxHeaderSize:8192,requestTimeout:10000,headersTimeout:9000},async(req,res)=>{
    const send=(status,data,type='application/json; charset=utf-8')=>{
      res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',
        'Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','X-Robots-Tag':'noindex, nofollow',
        'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
        'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"});
      res.end(Buffer.isBuffer(data)?data:JSON.stringify(data));
    };
    try {
      if(req.method==='GET' && pages.has(req.url)){
        const [type,data]=pages.get(req.url);return send(200,data,type);
      }
      if(req.method==='GET'&&req.url==='/healthz')return send(200,{ready:true});
      if(req.url!=='/api/check'||req.method!=='POST')return send(404,{});
      if(req.headers['sec-fetch-site'] && req.headers['sec-fetch-site']!=='same-origin')return send(403,{});
      if(!allowed(req))return send(429,{});
      if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||''))return send(415,{});
      if(Number(req.headers['content-length'])>128)return send(413,{});
      let bytes=0,body='';
      for await (const b of req){bytes+=b.length;if(bytes>128)return send(413,{});body+=b.toString('utf8')}
      const value=JSON.parse(body);
      if(typeof value?.epic!=='string'||Object.keys(value).length!==1)return send(400,{});
      const code=value.epic.replace(/[\s-]/g,'').toUpperCase();
      if(!/^[A-Z]{3}[0-9]{7}$/.test(code))return send(400,{});
      return send(200,{matches:search(code)});
    }catch{if(!res.headersSent)send(400,{})}
  });
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const port=Number(process.env.PORT||3000);
  const host=process.env.HOST||(render?'0.0.0.0':'127.0.0.1');
  makeServer().listen(port,host,()=>console.log('RollCheck listening on '+host+':'+port));
}
