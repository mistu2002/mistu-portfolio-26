{
const $=s=>document.querySelector(s);
const track=$('#track'),slides=[...document.querySelectorAll('.slide')];
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let at=0,settle;
const mark=i=>{at=i;$('#where').textContent=`${i+1} of ${slides.length}`;$('#bar').style.setProperty('--p',(i+1)/slides.length);$('#prev').disabled=!i;$('#next').disabled=i===slides.length-1;slides.forEach((s,n)=>{s.classList.toggle('now',n===i);if(n===i)s.classList.add('seen');s.inert=n!==i})};
const go=i=>{i=Math.max(0,Math.min(slides.length-1,i));if(i===at)return;track.scrollTo({left:i*track.clientWidth,behavior:calm.matches||Math.abs(i-at)>1?'auto':'smooth'});mark(i)};
track.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(()=>{const i=Math.round(track.scrollLeft/track.clientWidth);if(i!==at)mark(i)},120)});
new ResizeObserver(()=>track.scrollTo({left:at*track.clientWidth,behavior:'auto'})).observe(track);
$('#prev').onclick=()=>go(at-1);$('#next').onclick=()=>go(at+1);
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const d={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];if(d){e.preventDefault();go(at+d)}});
const full=$('#full');full.hidden=!document.fullscreenEnabled;
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#deck').requestFullscreen().catch(()=>{});
document.addEventListener('fullscreenchange',()=>{const on=!!document.fullscreenElement;full.setAttribute('aria-pressed',on);full.setAttribute('aria-label',on?'Leave full screen':'Full screen')});

// six sets of five cards; each card has a front (f), a back (b) and a small back for the ring (bt)
const SETS=[
['m','Mindfulness','#a24a2b',['Mindful Pause Technique','Metta Meditation','60 Seconds of Presence','Mindfulness in Motion','Three Good Things']],
['a','Anxiety SOS','#9a6229',['3-3-3 Anxiety Anchor','Rapid Nervous System Reset','Anxiety Mantras','Anxiety Action Plan','Contain the Spiral']],
['s','Somatic exercises','#1b9367',['Sitting or Standing','Self-Soothing Embrace','Shavasana','Somatic Stress Release','Sensory Anchor']],
['l','Self-love','#1c6a9b',['Core Truth Affirmation','Releasing Perfectionism','Self Compassion','Healthy Boundaries','Celebrating Progress']],
['g','Guided meditations','#5c2496',['Body Scan Meditation','Safe Space Meditation','Inner Child Healing','Mountain Meditation','Inner Light Meditation']],
['b','Breathing','#8b2263',['Sama Vritti','Ujjayi Pranayama','The Natural Tranquiliser','Diaphragmatic Breath','5-5 Rhythm']]];
const src=n=>`/experiences/nirva-cards/assets/${n}.webp`;
const named=n=>{const s=SETS.find(x=>x[0]===n[0]);return `${s[3][n[1]-1]}, ${n[2]==='f'?'front':'back'}`};
const img=(n,style='',alt=named(n))=>`<img class="tile" src="${src(n)}" alt="${alt}" style="${style}">`;

// opening hand and closing row
$('#fan').innerHTML=['s1f','m5f','b2f','l3f','a4f','g4f','b4f'].map((n,i)=>img(n,`--i:${i-3}`)).join('');
$('#row').innerHTML=['g2f','m2f','s5f','a1f','b5f','l2f','s2f','g5f','m4f','a2f','l4f'].map((n,i)=>img(n,`--i:${i-5};--a:${Math.abs(i-5)}`,'')).join('');

// cards left lying about: name, then x, y, turn on wide screens, then on tall ones (centre points, %)
$('#spread').innerHTML=[
['l3b',39,21,-13, 17,51,-12],['b2f',50.5,29,4, 47,54,5],
['m5b',66,12,11],['s1f',78,28,-6, 87,49,-7],
['a4b',98,17,14],['g4f',94,71,-9, 20,87,8],
['s5f',42,79,-8, 86,83,-5],['g1b',54.5,84,9, 53,92,-9],
['a2f',68,73,5],['b1b',81,88,-12]].map((c,i)=>img(c[0],`--x:${c[1]};--y:${c[2]};--r:${c[3]};--x2:${c[4]??0};--y2:${c[5]??0};--r2:${c[6]??0};--n:${i}`).replace('tile',c[4]===undefined?'tile wide':'tile')).join('');

// the shuffle: thirty cards on springs, turning in a ring round the one you drew
const slide=$('#cards'),table=$('#table'),said=$('#said'),sets=$('#sets');
const cards=SETS.flatMap(([k,set,c,names])=>names.map((name,i)=>({k:k+(i+1),set,c,name})));
table.innerHTML=cards.map(c=>`<button class="card" type="button" tabindex="-1"><img src="${src(c.k+'bt')}" alt=""><img alt=""></button>`).join('');
cards.forEach((c,i)=>{c.el=table.children[i];[c.b,c.f]=c.el.children;c.p={x:0,y:0,r:0,s:.5,f:0};c.v={x:0,y:0,r:0,s:0,f:0};c.t={...c.p};c.face=0;c.wait=0});
let order=[...cards],drawn=null,phase='stack',turn=0,busy=true,begun=false,over=null,G={};
const measure=()=>{const w=table.clientWidth,h=table.clientHeight;if(!w||!h)return;const tall=w/h<1;
  const top=tall?$('#cards .say').offsetHeight+6:0,foot=tall?Math.min(150,h*.2):0;
  const cw=tall?Math.min(w*.82,(h-top-foot)/1.4286):Math.min(w*.295,h*.86/1.4286);
  G=tall?{w,h,cw,cx:w/2,cy:top+cw*.7143,ox:w/2,oy:h+w*.8,R:w*.95,s:.46,tall}:{w,h,cw,cx:w*.675,cy:h/2,ox:w*.675,oy:h/2,R:cw*.9,s:.5,tall};
  table.style.setProperty('--cw',cw+'px')};
const norm=(a,b)=>{let d=(b-a)%360;if(d>180)d-=360;if(d<-180)d+=360;return a+d};
const aim=(c,i,now)=>{const t=c.t;
  if(c===drawn&&phase==='ring'){t.x=G.cx;t.y=G.cy;t.r=norm(c.p.r,0);t.s=1;t.f=c.face;return}
  t.f=Math.round(c.face/360)*360;
  if(phase==='stack'){t.x=G.cx+Math.sin(i*7)*5;t.y=G.cy-i*.6;t.r=norm(c.p.r,Math.sin(i*5)*5);t.s=.62}
  else if(phase==='split'){const l=i<15;t.x=G.cx+(l?-1:1)*G.cw*.42;t.y=G.cy+(i%15-7)*-1.4;t.r=norm(c.p.r,l?-9:9);t.s=.62}
  else if(phase==='riffle'){t.x=G.cx+Math.sin(i*9)*3;t.y=G.cy-i*.6;t.r=norm(c.p.r,Math.sin(i*4)*3);t.s=.62}
  else{const a=i*12+turn,q=a*Math.PI/180,lift=c===over?G.cw*.09:0;t.x=G.ox+Math.sin(q)*(G.R+lift);t.y=G.oy-Math.cos(q)*(G.R+lift);t.r=norm(c.p.r,a);t.s=G.s}};
const paint=()=>cards.forEach(c=>{const {x,y,r,s,f}=c.p;c.el.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;const back=Math.abs(((f%360)+360)%360-180)>90;const q=Math.cos(f*Math.PI/180);c.b.style.transform=c.f.style.transform=`perspective(1400px) rotateY(${back?Math.asin(Math.sin(f*Math.PI/180))*57.3:-Math.asin(Math.sin(f*Math.PI/180))*57.3}deg)`;c.b.style.visibility=back?'visible':'hidden';c.f.style.visibility=back?'hidden':'visible'});
const stackZ=()=>order.forEach((c,i)=>c.el.style.zIndex=c===drawn?99:i+1);
const step=(dt,now)=>{if(phase==='ring'&&!calm.matches)turn+=dt*(G.tall?2.6:3.4);
  order.forEach((c,i)=>{if(now<c.wait)return;aim(c,i,now);const hero=c===drawn&&phase==='ring';
    const k=phase==='riffle'?300:hero?85:phase==='ring'?60:170,d=2*Math.sqrt(k)*(hero?.78:.82);
    for(const a in c.p){c.v[a]+=((c.t[a]-c.p[a])*k-c.v[a]*d)*dt;c.p[a]+=c.v[a]*dt}})};
let last=0;
const tick=now=>{requestAnimationFrame(tick);let dt=Math.min(.05,(now-last)/1000);last=now;if(!slide.classList.contains('now'))return;for(;dt>0;dt-=.008)step(Math.min(dt,.008),now);paint()};
const wait=ms=>new Promise(r=>setTimeout(r,calm.matches?0:ms));
const stagger=ms=>{const n=performance.now();order.forEach((c,i)=>c.wait=calm.matches?0:n+i*ms)};
const speak=()=>{const c=drawn;if(!c)return;const how=(c.face/180)%2===0;said.textContent=how?`${c.name}. Tap to turn it back, or pick another colour.`:`${c.set}: ${c.name}. Tap the card for the how-to, or pick another colour.`;c.el.setAttribute('aria-label',`${c.name}, ${how?'the practice. Turn back':'the picture. Turn over'}`)};
const draw=c=>{if(drawn){drawn.face=Math.round(drawn.face/360)*360;drawn.el.tabIndex=-1;drawn.el.classList.remove('up')}
  drawn=c;over=null;c.f.src=src(c.k+'f');c.b.src=src(c.k+'b');c.face=Math.floor(c.face/360)*360+180;c.el.tabIndex=0;c.el.classList.add('up');slide.style.setProperty('--c',c.c);stackZ();speak();
  [...sets.children].forEach((b,i)=>b.setAttribute('aria-pressed',SETS[i][1]===c.set))};
const mixUp=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
async function shuffle(times=1){if(busy&&begun)return;busy=true;begun=true;slide.classList.add('mixing');said.textContent='Shuffling…';
  if(drawn){drawn.face=Math.round(drawn.face/360)*360;drawn.el.classList.remove('up');drawn=null}
  phase='stack';stagger(5);stackZ();await wait(620);
  for(let n=0;n<times;n++){phase='split';stagger(0);await wait(330);
    const l=order.slice(0,15),r=order.slice(15);order=l.flatMap((c,i)=>[c,r[i]]);phase='riffle';stagger(20);stackZ();await wait(780)}
  mixUp(order);stackZ();phase='ring';stagger(16);await wait(820);draw(order[order.length-1]);busy=false;slide.classList.remove('mixing')}
const pick=c=>{if(busy)return;if(c===drawn){c.face+=180;speak()}else draw(c)};
cards.forEach(c=>{c.el.onclick=()=>pick(c);c.el.onpointerenter=e=>{if(e.pointerType==='mouse'&&c!==drawn)over=c};c.el.onpointerleave=()=>{if(over===c)over=null}});
sets.innerHTML=SETS.map(([,n,c])=>`<button type="button" style="--s:${c}"><i></i>${n}</button>`).join('');
[...sets.children].forEach((b,i)=>b.onclick=()=>{if(busy)return;const own=order.filter(c=>c.set===SETS[i][1]&&c!==drawn);draw(own[Math.floor(Math.random()*own.length)])});
$('#shuffle').onclick=()=>shuffle(2);
// first visit: the deck opens in colour order, then deals you a card
const begin=async()=>{if(begun||!slide.classList.contains('now'))return;begun=true;measure();if(G.tall)order=cards.map((_,i)=>cards[i%6*5+Math.floor(i/6)]);cards.forEach((c,i)=>{Object.assign(c.p,{x:G.cx,y:G.cy+(G.tall?0:G.h*.1),r:0,s:.62})});phase='stack';stackZ();await wait(350);phase='ring';stagger(28);await wait(1250);draw(cards[25]);busy=false};
new MutationObserver(begin).observe(slide,{attributes:true,attributeFilter:['class']});
new ResizeObserver(measure).observe(table);
requestAnimationFrame(tick);
mark(0);
}
