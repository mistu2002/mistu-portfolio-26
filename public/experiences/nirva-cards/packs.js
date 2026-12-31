const slide=document.querySelector('#spin'),canvas=document.querySelector('#gl'),hint=document.querySelector('#hint');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
try{
const {T,studio,build}=await import('./models.js');
const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.1,60);
studio(r,scene);
const {pearl,glow,deep}=build(r,scene),packs=[pearl,glow,deep];
for(const p of packs){p.pull=0;p.push=0;p.zoom=0}
let tall=false,z=10,near=null,grab=null,moved=0,last=0,time=0;
const home=p=>tall?{pearl:[-.3,1.36,0],glow:[.98,-.2,.2],deep:[-.42,-1.42,0]}[p.id]:{pearl:[-1.78,0,0],glow:[0,0,.2],deep:[1.76,0,0]}[p.id];
const T2=()=>Math.tan(cam.fov*Math.PI/360);
function fit(){
  const w=slide.clientWidth,h=slide.clientHeight;if(!w||!h)return;
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h,false);
  cam.aspect=w/h;tall=cam.aspect<1;
  // leave room for the heading above and the hint below
  const needW=tall?2.85:5.6,needH=tall?5.45:3.1;
  z=Math.max(needH/2/T2(),needW/2/T2()/cam.aspect)+1;
  cam.position.set(0,tall?.3:.12,z);cam.lookAt(0,tall?.3:.12,0);cam.updateProjectionMatrix();draw();
}
// each pack rests with its front to you, then makes one turn; every other rest it tips to show the lid
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
function draw(){
  for(const p of packs){
    const t=time/9+p.phase,n=Math.floor(t),f=t-n,turning=ease(Math.min(1,Math.max(0,(f-.6)/.4)));
    const tip=p===glow?0:(n%2?1-turning:turning);
    p.turn.rotation.y=-(n+turning)*Math.PI*2+p.pull;
    p.lean.rotation.x=.1+tip*(p===deep?1.12:.95);
    p.lean.rotation.z=.035*Math.sin(time*.5+p.phase*9);
    const [x,y,d]=home(p),k=ease(p.zoom),away=near&&near!==p?1:0;p.away=(p.away||0)+((away-(p.away||0))*.12);
    const close=tall?(p===glow?4.6:z-2.45/T2()/cam.aspect/2-1):(p===glow?z-2.75/T2()/2:z-2.2/T2()/2-.7);
    p.lean.position.set(x*(1-k)*(1+p.away*(tall?.9:.55)),y*(1-k)+(tall?.3:.05)*k*0+k*cam.position.y+.04*Math.sin(time*.9+p.phase*7),d*(1-k)+Math.max(0,close)*k-p.away*2.2);
  }
  r.render(scene,cam)
}
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000);last=now;if(!slide.classList.contains('now')||document.hidden)return;
  for(const p of packs){if(grab?.p!==p){p.pull+=p.push;p.push*=.94}p.zoom+=((near===p?1:0)-p.zoom)*Math.min(1,dt*6)}
  if(!calm.matches&&!grab&&!near)time+=dt;draw()}
const ray=new T.Raycaster();
const hit=e=>{const b=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);const o=ray.intersectObjects(packs.map(p=>p.lean),true)[0]?.object;return packs.find(p=>{let q=o;while(q){if(q===p.lean)return true;q=q.parent}})};
canvas.onpointerdown=e=>{grab={x:e.clientX,p:near||hit(e)};moved=0;canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(!grab){canvas.style.cursor=hit(e)?'pointer':'grab';return}const d=e.clientX-grab.x;moved+=Math.abs(d);grab.x=e.clientX;for(const p of grab.p?[grab.p]:packs){p.push=d*.009;p.pull+=p.push}};
const say=()=>{hint.textContent=near?'Drag to read round the label. Tap again to put it back.':'Drag to turn. Tap one to bring it closer.'};
canvas.onpointerup=e=>{if(grab&&moved<8){near=near?null:grab.p||null;say()}grab=null};
canvas.onpointercancel=()=>{grab=null};say();
new ResizeObserver(fit).observe(slide);
T.DefaultLoadingManager.onLoad=draw;
requestAnimationFrame(tick);
}catch(e){canvas.hidden=true;hint.hidden=true;document.querySelector('.still').hidden=false;console.warn('3D view unavailable',e)}
