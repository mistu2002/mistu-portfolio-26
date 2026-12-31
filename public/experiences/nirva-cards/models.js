// Three packs built to the proportions in the product photos, wearing the printed labels.
import * as T from './three.module.min.js';
export {T};
export function studio(r,scene){
  r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1;
  // a small light studio for the metal and glass to reflect
  const s=new T.Scene();s.background=new T.Color(.1,.07,.13);
  const panel=(w,h,x,y,z,v,c='#fff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(v),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  panel(2.6,9,-7,2,3,7,'#fff3e0');panel(1.6,9,6.5,1,4,6);panel(8,3,0,8,1,4);panel(14,6,0,-.5,9,1.5,'#f3d9ae');panel(4,8,5,0,-7,4,'#d9b4ff');panel(4,8,-5,0,-7,3,'#ffcf9a');
  scene.environment=new T.PMREMGenerator(r).fromScene(s,.03).texture;
}
export function build(r,scene){
  const load=new T.TextureLoader();
  const tex=n=>{const t=load.load(`/experiences/nirva-cards/assets/${n}.webp`);t.colorSpace=T.SRGBColorSpace;t.anisotropy=r.capabilities.getMaxAnisotropy();return t};
  const gold=new T.MeshStandardMaterial({color:'#d9a441',metalness:1,roughness:.2});
  const amber=new T.MeshPhysicalMaterial({color:'#4a1a04',roughness:.1,clearcoat:1});
  const cobalt=new T.MeshPhysicalMaterial({color:'#07108a',roughness:.08,clearcoat:1});
  const rubber=new T.MeshStandardMaterial({color:'#2a2622',roughness:.4});
  // the labels skip the studio lights, so the print is never washed out; they only fall off at the edge
  const paper=t=>new T.ShaderMaterial({uniforms:{map:{value:t}},toneMapped:false,
    vertexShader:'varying vec2 u;varying vec3 n,e;void main(){u=uv;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
    fragmentShader:'uniform sampler2D map;varying vec2 u;varying vec3 n,e;void main(){float d=max(dot(normalize(n),normalize(e)),0.);vec3 c=texture2D(map,u).rgb;gl_FragColor=vec4(pow(c,vec3(1.25))*vec3(.93,.91,.88)*mix(.3,1.,smoothstep(0.,.75,d)),1.);\n#include <colorspace_fragment>\n}'});
  const lathe=(pts,mat)=>new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),128),mat);
  const solid=(rad,y0,y1,b=.05)=>[[0,y0],[rad-b,y0],[rad-b*.3,y0+b*.3],[rad,y0+b],[rad,y1-b],[rad-b*.3,y1-b*.3],[rad-b,y1],[0,y1]];
  // label wrapped round a cylinder; `face` is the point along the strip that starts out facing you
  const wrap=(name,rad,ratio,y,face)=>{const arc=Math.PI*2*.985,h=rad*arc/ratio;const m=new T.Mesh(new T.CylinderGeometry(rad,rad,h,128,1,true,0,arc),paper(tex(name)));m.position.y=y;m.rotation.y=-arc*face;return m};
  const lid=(name,rad,y)=>{const m=new T.Mesh(new T.CircleGeometry(rad,96),paper(tex(name)));m.rotation.x=-Math.PI/2;m.position.y=y;return m};
  const pack=(id,parts,phase,mid)=>{const turn=new T.Group();turn.add(...parts);turn.position.y=-mid;const lean=new T.Group();lean.add(turn);scene.add(lean);return{id,turn,lean,phase}};
  const drop=[[.15,.56],...new T.SplineCurve([[.16,.6],[.167,.7],[.155,.92],[.135,1.06],[.085,1.14],[0,1.17]].map(p=>new T.Vector2(...p))).getPoints(40).map(p=>[Math.max(0,p.x),p.y])];
  return{
    pearl:pack('pearl',[lathe(solid(1,.12,.72),gold),lathe(solid(.955,-.86,.14,.09),amber),wrap('pearl-wrap',.962,2209/281,-.37,.49),lid('pearl-lid',.75,.723)],0,-.07),
    glow:pack('glow',[lathe([...solid(.37,-1.2,-.1,.05).slice(0,5),[.365,-.12],[.34,-.02],[.27,.05],[.21,.09],[.21,.2],[0,.2]],cobalt),wrap('glow-wrap',.374,2209/945,-.68,.15),lathe(solid(.305,.13,.58,.03),gold),lathe(drop,rubber)],.33,0),
    deep:pack('deep',[lathe(solid(.93,.06,.46),gold),lathe(solid(.885,-.46,.1,.08),amber),wrap('deep-wrap',.891,2209/122,-.17,.49),lid('deep-lid',.745,.463)],.66,0)};
}
