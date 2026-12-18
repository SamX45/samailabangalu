/* Samaila Bangalu portfolio: shared behaviour for every page.
   Each block checks that its elements exist first, so one file works on all pages. */

/* ---------- 1. MOBILE MENU: the "Menu" button opens a full-screen link list ---------- */
(function(){
const mb=document.getElementById('mb'),mn=document.getElementById('menu');
if(!mb||!mn)return;
function menu(open){mn.classList.toggle('open',open);mb.setAttribute('aria-expanded',open);mb.textContent=open?'Close':'Menu';document.body.style.overflow=open?'hidden':''}
mb.onclick=()=>menu(!mn.classList.contains('open'));
})();

/* ---------- 2. SERVICES ACCORDION: tapping a row opens it and closes the others ---------- */
document.querySelectorAll('.acc button').forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')==='true';document.querySelectorAll('.acc button').forEach(x=>{x.setAttribute('aria-expanded','false');document.getElementById(x.getAttribute('aria-controls')).classList.remove('open')});if(!o){b.setAttribute('aria-expanded','true');document.getElementById(b.getAttribute('aria-controls')).classList.add('open')}});

/* ---------- 3. HOME LOGO: the small gold square follows your finger/cursor; tapping the gold block scatters pixels ---------- */
(function(){
if(!document.getElementById('dot'))return;
const chip=document.getElementById('chip'),dot=document.getElementById('dot'),hero=document.getElementById('top');
hero.addEventListener('pointermove',e=>{chip.style.transform=`translate(${(e.clientX/innerWidth-.5)*18}px,${(e.clientY/innerHeight-.5)*12}px)`});
function scatter(){const r=dot.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)for(let i=0;i<18;i++){const s=document.createElement('i');s.className='burst';s.style.left=cx-5+'px';s.style.top=cy-5+'px';s.style.width=s.style.height=(4+Math.random()*10)+'px';document.body.append(s);const a=Math.random()*6.28,d=60+Math.random()*180;s.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+60}px) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:900+Math.random()*500,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=()=>s.remove()}
dot.animate([{transform:'scale(.3)'},{transform:'scale(1.25)'},{transform:'none'}],{duration:600,easing:'ease-out'})}
dot.addEventListener('click',scatter);dot.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();scatter()}});
})();

/* ---------- 4. SCROLL REVEAL: cards and photos fade up as they come into view ---------- */
(function(){
const items=document.querySelectorAll('.card,.ph');
if(!('IntersectionObserver' in window)){items.forEach(e=>e.classList.add('in'));return}
const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),i*90);io.unobserve(e.target)}}),{threshold:.1});
items.forEach(e=>io.observe(e));
})();

/* ---------- 5. PHOTO VIEWER: tap a photo for full-screen; swipe or use arrow keys to move ---------- */
(function(){
const lb=document.getElementById('lb'),li=document.getElementById('li'),shots=[...document.querySelectorAll('.ph')];
if(!lb||!shots.length)return;
let pi=0;
function show(i){pi=(i+shots.length)%shots.length;const im=shots[pi].querySelector('img');li.src=im.src;li.alt=im.alt;lb.classList.add('open');document.body.style.overflow='hidden'}
function close(){lb.classList.remove('open');document.body.style.overflow=''}
shots.forEach((b,i)=>b.onclick=()=>show(i));
document.getElementById('lc').onclick=close;document.getElementById('lp').onclick=()=>show(pi-1);document.getElementById('ln').onclick=()=>show(pi+1);
lb.onclick=e=>{if(e.target===lb)close()};
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(pi+1);if(e.key==='ArrowLeft')show(pi-1)});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(pi+(d<0?1:-1))});
})();

/* PHOTO SLIDER: fade slideshow with arrows, dots, swipe and gentle autoplay (pauses on hover/touch). */
function initSlider(el){
if(!el)return;
const sl=[...el.querySelectorAll('.slide')],dots=el.querySelector('.sdots'),ct=el.querySelector('.scount');let i=0,t;
sl.forEach((_,k)=>{const d=document.createElement('button');d.setAttribute('aria-label','Photo '+(k+1));d.onclick=()=>{go(k);play()};dots.append(d)});
function go(n){i=(n+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle('on',k===i));[...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));ct.textContent=(i+1)+' / '+sl.length}
function play(){clearInterval(t);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(()=>go(i+1),4500)}
el.querySelector('.sp').onclick=()=>{go(i-1);play()};el.querySelector('.sn').onclick=()=>{go(i+1);play()};
el.addEventListener('pointerenter',()=>clearInterval(t));el.addEventListener('pointerleave',play);
let x0=0;el.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
el.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40){go(i+(d<0?1:-1));play()}});
go(0);play();
}

initSlider(document.getElementById('slider'));

/* ---------- 6. ANIMATED BACKGROUND: gold neon waves + a network of dots that reacts to the pointer ---------- */
(function(){const c=document.getElementById('bg'),x=c.getContext('2d'),G='254,202,67';let W,H,D,pts=[],mx=-999,my=-999,T=0;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);
const n=Math.round(Math.min(60,W*H/16000));pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:1+Math.random()*1.6}))}
addEventListener('resize',size);addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});addEventListener('pointerleave',()=>{mx=my=-999});
function wave(base,amp,f,s,ph,a,w){x.beginPath();for(let i=0;i<=W;i+=8){const y=base+Math.sin(i*f+T*s+ph)*amp+Math.sin(i*f*2.3-T*s*.7)*amp*.4;i?x.lineTo(i,y):x.moveTo(i,y)}
x.strokeStyle=`rgba(${G},${a})`;x.lineWidth=w;x.shadowColor=`rgba(${G},.9)`;x.shadowBlur=14;x.stroke();x.shadowBlur=0}
function draw(){x.clearRect(0,0,W,H);
wave(H*.3,H*.05,.006,.012,0,.28,1.6);wave(H*.55,H*.07,.004,.009,2,.22,1.3);wave(H*.8,H*.05,.007,.014,4,.2,1.2);
for(const p of pts){if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<130&&d>1){p.x+=dx/d*.6;p.y+=dy/d*.6}}
for(let i=0;i<pts.length;i++){const a=pts[i];for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){x.strokeStyle=`rgba(${G},${.22*(1-d/120)})`;x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
const m=Math.hypot(a.x-mx,a.y-my);if(m<150){x.strokeStyle=`rgba(255,255,255,${.35*(1-m/150)})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(mx,my);x.stroke()}
x.fillStyle=`rgba(${G},.8)`;x.beginPath();x.arc(a.x,a.y,a.r,0,6.283);x.fill()}}
function loop(){T++;if(!document.hidden)draw();still||requestAnimationFrame(loop)}
size();still?draw():loop()})();

/* About portrait: tap to switch hoodie */
(function(){const b=document.querySelector('.pc-photo');if(!b)return;b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Show the black hoodie photo':'Show the white hoodie photo')})})();
