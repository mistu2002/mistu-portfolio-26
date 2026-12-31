{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const track=$('#track'),slides=$$('.slide');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const how=()=>calm.matches?'auto':'smooth';
let at=0,held=null,clock;
const mark=i=>{at=i;$('#where').textContent=`${i+1} of ${slides.length}`;$('#bar').style.setProperty('--p',(i+1)/slides.length);$('#prev').disabled=!i;$('#next').disabled=i===slides.length-1;slides.forEach((s,n)=>{s.classList.toggle('now',n===i);s.inert=n!==i});slides[i].classList.add('seen');tick()};
const go=i=>{i=Math.max(0,Math.min(slides.length-1,i));if(i===at)return;mark(i);held=i;track.scrollTo({left:i*track.clientWidth,behavior:how()})};
track.addEventListener('scroll',()=>{const i=Math.round(track.scrollLeft/track.clientWidth);if(held!==null){if(i===held)held=null;return}if(i!==at)mark(i)},{passive:true});
new ResizeObserver(()=>track.scrollTo({left:at*track.clientWidth,behavior:'auto'})).observe(track);
$('#prev').onclick=()=>go(at-1);$('#next').onclick=()=>go(at+1);
addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('[role=tab]'))return;const d={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];if(d){e.preventDefault();go(at+d)}});

// each slide's cards are dealt in the first time it comes into view
const deal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');deal.unobserve(e.target)}}),{root:track,threshold:.3});
slides.forEach(s=>deal.observe(s));

const full=$('#full');full.hidden=!document.fullscreenEnabled;
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():$('#deck').requestFullscreen().catch(()=>{});
document.addEventListener('fullscreenchange',()=>{const on=!!document.fullscreenElement;full.setAttribute('aria-pressed',on);full.setAttribute('aria-label',on?'Leave full screen':'Full screen')});

// the carousel goes round: the last frame sits to the left of the first
const frames=$$('.frame');let f=0;
const turn=d=>{f=(f+d+4)%4;frames.forEach((el,i)=>{const o=(i-f+5)%4-1;el.style.setProperty('--o',o===2?0:o);el.style.setProperty('--s',o===0?1:o===2?.6:.8);el.style.opacity=o===2?0:1;el.style.zIndex=o===0?3:o===2?0:2;el.setAttribute('aria-hidden',o!==0)})};
frames.forEach((el,i)=>el.onclick=()=>{const o=(i-f+5)%4-1;turn(o===0?1:o)});
$('#cprev').onclick=()=>turn(-1);$('#cnext').onclick=()=>turn(1);turn(0);

const duel=$('#duel');
[...duel.children].forEach((b,i)=>b.onclick=()=>{duel.classList.add('done');$('#verdict').textContent=i?'Most people stopped for the other one, The Graveyard Shelf.':'So did most people. The Graveyard Shelf won.';[...duel.children].forEach((c,n)=>c.setAttribute('aria-label',n?'The Shelf, 3 of the first 10 sign-ups':'The Graveyard Shelf, 7 of the first 10 sign-ups'))});

const tabs=$$('[role=tab]');
const show=t=>tabs.forEach(x=>{const on=x===t,p=document.getElementById(x.getAttribute('aria-controls'));x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;p.hidden=!on;p.classList.toggle('play',on)});
tabs.forEach((t,i)=>{t.onclick=()=>show(t);t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const n=tabs[(i+d+3)%3];show(n);n.focus()}});
// on phones the two or three cards of a slide take turns at the front
const stacks=$$('.stack'),phone=()=>track.clientWidth<=track.clientHeight*1.15;
const lay=st=>{const n=st.children.length;st.style.setProperty('--n',n);[...st.children].forEach(c=>{const p=+c.dataset.p;c.style.setProperty('--p',p);c.style.setProperty('--t',[-1.5,2.5,-2.5][p]+'deg')})};
const next=st=>{const n=st.children.length;[...st.children].forEach(c=>{const was=+c.dataset.p;c.dataset.p=(was+n-1)%n;c.classList.toggle('tuck',was===0)});lay(st)};
function tick(){clearInterval(clock);if(calm.matches)return;clock=setInterval(()=>{const st=stacks.find(s=>slides[at].contains(s)&&!s.hidden);if(st&&!st.dataset.held&&phone()&&!document.hidden)next(st)},3600)}
stacks.forEach(st=>{[...st.children].forEach((c,i)=>c.dataset.p=i);lay(st);st.onclick=()=>{if(phone()){st.dataset.held=1;next(st)}}});
mark(0);tick();
}
