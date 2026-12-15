/* Client feedback: the quote slider (5 seconds per slide) and the Supabase-powered Feedback page.
   - Every .qs element on a page becomes a slider.
   - On feedback.html the slides are loaded from Supabase and visitors can add their own.
   - Visitor text is always inserted with textContent, never as HTML, so nobody can inject code. */
(function(){
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Quote slider ---------- */
function QS(root){
const stage=root.querySelector('.qs-stage'),bar=root.querySelector('.qs-bar i'),ct=root.querySelector('.qc'),pz=root.querySelector('.qz');
let slides=[],i=0,hover=false,userPaused=reduce;   /* people who prefer reduced motion start paused */
function sync(){root.classList.toggle('paused',hover||userPaused||document.hidden);pz.textContent=userPaused?'Play':'Pause';pz.setAttribute('aria-label',userPaused?'Play automatic slides':'Pause automatic slides')}
function restart(){bar.classList.remove('run');void bar.offsetWidth;if(slides.length>1)bar.classList.add('run');sync()}
function go(n){if(!slides.length)return;i=(n+slides.length)%slides.length;slides.forEach((s,k)=>{s.classList.toggle('on',k===i);s.setAttribute('aria-hidden',k!==i)});ct.textContent=(i+1)+' / '+slides.length;restart()}
function collect(){slides=[...stage.querySelectorAll('.qs-slide')];go(0)}
function set(items){stage.textContent='';items.forEach(it=>{const f=document.createElement('figure');f.className='qs-slide'+(it.message.length>140?' long':'');const b=document.createElement('blockquote');b.textContent=it.message;const c=document.createElement('figcaption');c.textContent=it.name;f.append(b,c);stage.append(f)});collect()}
bar.addEventListener('animationend',()=>go(i+1));          /* the 5-second progress bar finishing moves to the next slide */
root.querySelector('.qp').onclick=()=>go(i-1);root.querySelector('.qn').onclick=()=>go(i+1);
pz.onclick=()=>{userPaused=!userPaused;sync()};
root.addEventListener('pointerenter',()=>{hover=true;sync()});root.addEventListener('pointerleave',()=>{hover=false;sync()});
document.addEventListener('visibilitychange',sync);
root.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
let x0=0;stage.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
stage.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(i+(d<0?1:-1))});
collect();
return{set,go};
}
const sliders=[...document.querySelectorAll('.qs')].map(QS);

/* ---------- Feedback page (feedback.html only) ---------- */
const page=document.getElementById('fbpage');
if(!page)return;
const qs=sliders[0],cfg=window.SB_CONFIG||{},KEY=cfg.SUPABASE_KEY||'';
const ready=/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.SUPABASE_URL||'')&&KEY.length>20&&!/PASTE/.test(KEY);
const base=(cfg.SUPABASE_URL||'').replace(/\/$/,'');
function headers(json){const h={apikey:KEY};if(!KEY.startsWith('sb_'))h.Authorization='Bearer '+KEY;if(json)h['Content-Type']='application/json';return h}
let items=[];

/* Load everyone's feedback. If it fails, the five quotes already in the HTML stay on screen. */
if(ready){
fetch(base+'/rest/v1/feedback?select=id,name,message&order=id.desc&limit=100',{headers:headers()})
.then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
.then(rows=>{if(rows.length){items=rows;qs.set(items)}})
.catch(err=>console.warn('Feedback could not be loaded:',err));
}

/* The form */
const form=document.getElementById('fbform'),nameEl=document.getElementById('fb-name'),msgEl=document.getElementById('fb-msg'),hp=document.getElementById('fb-site'),cnt=document.getElementById('fb-cnt'),out=document.getElementById('fb-out'),btn=form.querySelector('button[type=submit]');
const COOL=60000;
function say(t,k){out.textContent=t;out.className='fbs-msg '+(k||'')}
msgEl.addEventListener('input',()=>{cnt.textContent=msgEl.value.length+' / 300'});
form.addEventListener('submit',async e=>{
e.preventDefault();
if(hp.value){say('Thank you! Your feedback is now on the wall.','ok');form.reset();return}   /* hidden field filled = a bot; pretend it worked */
const name=nameEl.value.trim().replace(/\s+/g,' '),message=msgEl.value.trim();
if(name.length<2||name.length>40)return say('Please enter your name (2 to 40 characters).','err');
if(message.length<5||message.length>300)return say('Please write 5 to 300 characters of feedback.','err');
if(/https?:\/\/|www\./i.test(message+' '+name))return say('Please leave out links. Just tell me what you think.','err');
if(!ready)return say('Feedback sending is not switched on yet. Please check back soon.','err');
try{const last=+localStorage.getItem('sb_fb_last')||0;if(Date.now()-last<COOL)return say('You just sent feedback. Please wait a minute before sending another.','err')}catch(_){}
btn.disabled=true;say('Sending...');
try{
const r=await fetch(base+'/rest/v1/feedback',{method:'POST',headers:Object.assign(headers(true),{Prefer:'return=representation'}),body:JSON.stringify({name,message})});
if(!r.ok)throw new Error(r.status);
const row=(await r.json())[0]||{name,message};
items.unshift(row);qs.set(items);                          /* the new feedback joins the slides, shown first */
try{localStorage.setItem('sb_fb_last',Date.now())}catch(_){}
form.reset();cnt.textContent='0 / 300';say('Thank you! Your feedback is now on the wall.','ok');
}catch(err){say('Sorry, that did not send. Please try again in a moment.','err')}
btn.disabled=false;
});
})();
