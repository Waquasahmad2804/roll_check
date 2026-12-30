'use strict';
const $=id=>document.getElementById(id);
const copy={
 en:{clear:'Clear EPIC number',invalid:'Enter 3 English letters and 7 digits, e.g. ABC1234567.',wait:'Searching…',limited:'Too many searches. Please wait and try again later.',failed:'Search is unavailable. Please try again or use the ECI link below.',found:'Listed in the final roll',absent:'No exact match in these two constituencies',absentHelp:'Check the number on your card. Scan errors are possible. A missing result here does not establish that your name was removed.',deleted:'Marked deleted in this roll',review:'Possible match · Verify with ECI',check:'This entry needs verification. Check the official roll before relying on it.',multi:'Multiple entries found. Verify the details with ECI.',area:'Constituency',booth:'Booth',position:'Roll location',part:'Part',page:'Page',serial:'Serial',name49:'Jamshedpur West',name50:'Ichagarh',notice:'This search uses scanned records from 29 December 2026. Check the official voter list for confirmation.',status:'Recorded in the 2026 final roll. This is not proof of current eligibility.',doc:'RollCheck · Jharkhand SIR 2026'},
 hi:{region:'झारखंड',roll:'एसआईआर 2026',title:'क्या मेरा नाम',title2:'मतदाता सूची में है?',sub:'यह खोज झारखंड के केवल दो विधानसभा क्षेत्रों के लिए है — ईचागढ़ और जमशेदपुर पश्चिम।',lookup:'मतदाता की खोज',hint:'अपने मतदाता पहचान पत्र पर लिखा EPIC नंबर दर्ज करें।',label:'EPIC नंबर',help:'यह कहाँ मिलेगा?',guide:'कार्ड पर आम तौर पर ऊपर की ओर अंग्रेज़ी के 3 अक्षरों और 7 अंकों वाला नंबर देखें।',search:'मतदाता सूची में खोजें',ind:'स्वतंत्र खोज सेवा',date:'29 दिसंबर 2026 को प्रकाशित अंतिम सूची पर आधारित।',download:'ECI से मतदाता सूची डाउनलोड करें',clear:'EPIC नंबर हटाएँ',invalid:'अंग्रेज़ी के 3 अक्षर और 7 अंक दर्ज करें। उदाहरण ABC1234567',wait:'खोज जारी है…',limited:'बहुत अधिक अनुरोध आए हैं। कुछ समय बाद फिर कोशिश करें।',failed:'खोज उपलब्ध नहीं है। फिर प्रयास करें या नीचे दिए गए ECI लिंक पर जाएँ।',found:'अंतिम सूची में दर्ज है',absent:'इन दोनों क्षेत्रों में यह नंबर नहीं मिला',absentHelp:'कार्ड पर नंबर फिर से जाँचें। स्कैन में गलती हो सकती है। यहाँ न मिलना नाम हटने की पुष्टि नहीं है।',deleted:'इस सूची में नाम हटाया गया है',review:'संभावित मिलान · ECI पर जाँचें',check:'इस प्रविष्टि की पुष्टि आवश्यक है। कृपया आधिकारिक सूची में जाँचें।',multi:'एक से अधिक प्रविष्टियाँ मिली हैं। कृपया ECI पर पुष्टि करें।',area:'विधानसभा क्षेत्र',booth:'मतदान केंद्र',position:'सूची में स्थान',part:'भाग',page:'पृष्ठ',serial:'क्रमांक',name49:'जमशेदपुर पश्चिम',name50:'ईचागढ़',notice:'यह खोज 29 दिसंबर 2026 की स्कैन की गई सूची पर आधारित है। पुष्टि के लिए आधिकारिक मतदाता सूची देखें।',status:'2026 की अंतिम सूची में दर्ज है। यह वर्तमान पात्रता का प्रमाण नहीं है।',doc:'RollCheck · झारखंड एसआईआर 2026'}
};
copy.hi.chat='मतदाता सहायता';
const ui=document.querySelectorAll('[data-t]');
for(const el of ui)copy.en[el.dataset.t]=el.textContent;
let lang='en',matches=null,error='',pending=null;
const t=key=>copy[lang][key];
const input=$('epic'),form=$('form'),results=$('results'),submit=form.querySelector('[type=submit]');
function make(tag,text,cls=''){
 const node=document.createElement(tag);
 if(text)node.textContent=text;
 node.className=cls;
 return node;
}
function render(){
 document.documentElement.lang=lang;
 document.title=t('doc');
 for(const el of ui)el.textContent=t(el.dataset.t);
 for(const k of ['en','hi'])$(k).setAttribute('aria-pressed',String(k===lang));
 $('clear').setAttribute('aria-label',t('clear'));
 $('clear').hidden=!input.value;
 submit.disabled=Boolean(pending);
 if(pending)submit.querySelector('span').textContent=t('wait');
 $('error').hidden=!error;
 $('error').textContent=error?t(error):'';
 input.setAttribute('aria-invalid',String(error==='invalid'));
 results.replaceChildren();
 results.hidden=matches===null;
 if(matches===null)return;
 if(!matches.length)results.append(make('h3',t('absent'),'warn'),make('p',t('absentHelp')));
 const multiple=matches.some(m=>m.deleted)&&matches.some(m=>!m.deleted&&!m.review);
 if(multiple)results.append(make('p',lang==='hi'?'इस नंबर की एक प्रविष्टि सूची में है और दूसरी हटाई गई है। वर्तमान विवरण ECI पर जाँचें।':'This number has a listed entry and a separate deleted entry. Confirm your current details with ECI.'));
 else if(matches.length>1)results.append(make('p',t('multi')));
 for(const r of matches){
   const row=make('article');
   row.append(make('h3',t(r.review?'review':r.deleted?'deleted':'found'),r.review||r.deleted?'warn':''));
   if(!r.review){
     const list=make('dl');
     for(const [key,val] of [['area',t('name'+r.ac)+' (AC '+r.ac+')'],['booth',r.booth],['position',t('part')+' '+r.part+' · '+t('page')+' '+r.page+' · '+t('serial')+' '+r.serial]])list.append(make('dt',t(key)),make('dd',val));
     row.append(list);
   }else row.append(make('p',t('check')));
   results.append(row);
 }
 if(matches.length)results.append(make('p',t('notice')));
 const a=make('a',t('download')+' ↗');a.href=$('eci').href;a.target='_blank';a.rel='noopener noreferrer';
 results.append(a);
 if(matches.every(m=>m.deleted) && !$('chat-open').parentElement.hidden){
   const help=make('button',lang==='hi'?'नाम नहीं मिला तो क्या करें?':'What if my name is missing?','help');
   help.type='button';
   help.setAttribute('aria-haspopup','dialog');
   help.setAttribute('aria-controls','chat');
   help.onclick=()=>$('chat').dispatchEvent(new CustomEvent('voterhelp',{detail:matches.length?'deleted':'missing'}));
   results.append(help);
 }
}
function reset(){
 if(pending)pending.abort();
 pending=null;error='';matches=null;render();
}
for(const k of ['en','hi'])$(k).onclick=()=>{lang=k;render()};
$('help').onclick=()=>{
 $('guide').hidden=!$('guide').hidden;
 $('help').setAttribute('aria-expanded',String(!$('guide').hidden));
};
$('clear').onclick=()=>{input.value='';reset();input.focus()};
input.oninput=reset;
window.addEventListener('pagehide',()=>{input.value='';reset()});
form.onsubmit=async e=>{
 e.preventDefault();
 if(pending)return;
 const epic=input.value.trim().replace(/[\s-]/g,'').replace(/[०-९]/g,d=>d.charCodeAt(0)-2406).toUpperCase();
 matches=null;error='';
 if(!/^[A-Z]{3}[0-9]{7}$/.test(epic)){error='invalid';render();input.focus();return}
 $('guide').hidden=true;$('help').setAttribute('aria-expanded','false');
 const controller=new AbortController();
 pending=controller;render();
 const timer=setTimeout(()=>controller.abort(),12000);
 try{
   const response=await fetch('/api/check',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({epic}),cache:'no-store',signal:controller.signal});
   if(!response.ok)throw new Error(String(response.status));
   const body=await response.json();
   if(pending===controller)matches=body.matches;
 }catch(ex){
   if(pending===controller)error=ex.message==='429'?'limited':'failed';
 }finally{
   clearTimeout(timer);
   if(pending===controller){
     pending=null;render();
     if(matches!==null){results.focus({preventScroll:true});results.scrollIntoView({block:'nearest'})}
   }
 }
};
if(navigator.language.startsWith('hi'))lang='hi';
render();
