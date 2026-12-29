// Efeitos de imagem: ruído e rugosidade procedurais, luz HDR gerada, sombras suaves, oclusão ambiental no ecrã, dispersão no tecido e partículas
window.EFEITOS=function(ren,cena,cam,ctl,palco,calmo){'use strict';
const movel=matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<760;
// RE = modo realista; RD = modo realista num computador ou tablet
const RE=!!(window.REALISTA&&REALISTA.on),RD=RE&&!movel;
// ---------- textura de tecido (repete sem costura): RG = inclinação do relevo, B = rugosidade, A = manchas
const N=256,perm=new Uint32Array(4096);{let s=7;for(let i=0;i<4096;i++){s=(s*1664525+1013904223)>>>0;perm[i]=s>>>8}}
const hv=(x,y,k)=>perm[(x*73+y*179+k*601)&4095]/16777216;
const vn=(u,v,f,k)=>{const x=u*f,y=v*f,i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const q=(m,n)=>hv(((m%f)+f)%f,((n%f)+f)%f,k);return (q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b};
const cel=(u,v,f,k)=>{const x=u*f,y=v*f,i=Math.floor(x),j=Math.floor(y);let d=9;for(let m=-1;m<2;m++)for(let n=-1;n<2;n++){const a=((i+m)%f+f)%f,b=((j+n)%f+f)%f,p=i+m+hv(a,b,k)-x,q=j+n+hv(a,b,k+1)-y;d=Math.min(d,p*p+q*q)}return Math.sqrt(d)};
const fb=(u,v,f,k,o)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*vn(u,v,f<<i,k+i);t+=a;a*=.5}return s/t};
const H=new Float32Array(N*N),tx=new Uint8Array(N*N*4);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u=i/N,v=j/N;H[j*N+i]=.62*fb(u,v,10,1,4)+.38*Math.min(1,cel(u,v,22,9))}
const b8=x=>Math.max(0,Math.min(255,Math.round(x)));for(let j=0;j<N;j++)for(let i=0;i<N;i++){const g=(a,b)=>H[((b+N)%N)*N+(a+N)%N],q=4*(j*N+i),u=i/N,v=j/N;tx[q]=b8(127.5+(g(i+1,j)-g(i-1,j))*620);tx[q+1]=b8(127.5+(g(i,j+1)-g(i,j-1))*620);tx[q+2]=b8(255*(.5+1.5*(.55*fb(u,v,6,20,4)+.45*H[j*N+i]-.5)));tx[q+3]=b8(255*(.5+1.9*(fb(u,v,4,30,4)-.5)))}
const tRu=new THREE.DataTexture(tx,N,N,THREE.RGBAFormat);tRu.wrapS=tRu.wrapT=THREE.RepeatWrapping;tRu.magFilter=THREE.LinearFilter;tRu.minFilter=THREE.LinearMipmapLinearFilter;tRu.generateMipmaps=true;tRu.anisotropy=Math.min(4,ren.capabilities.getMaxAnisotropy());tRu.needsUpdate=true;
// ---------- textura de detalhe, desenhada pela placa gráfica (repete sem costura): R = rede de vasos, G = manchas em 7 escalas, B = fibras ao longo de v, A = distância a pontos soltos
const tDt=(()=>{const L=RD?2048:movel&&!RE?512:1024,al=new THREE.WebGLRenderTarget(L,L,{format:THREE.RGBAFormat,type:THREE.UnsignedByteType,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,magFilter:THREE.LinearFilter,minFilter:THREE.LinearMipmapLinearFilter,generateMipmaps:true,depthBuffer:false,stencilBuffer:false});al.texture.anisotropy=Math.min(RD?16:4,ren.capabilities.getMaxAnisotropy());
 const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,blending:THREE.NoBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`precision highp float;varying vec2 u;
 float h(vec2 p,vec2 P,float k){p=mod(p,P)+k*17.;vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n(vec2 x,vec2 P,float k){x*=P;vec2 i=floor(x),f=x-i;f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i,P,k),h(i+vec2(1.,0.),P,k),f.x),mix(h(i+vec2(0.,1.),P,k),h(i+1.,P,k),f.x),f.y);}
 float fb(vec2 x,vec2 P,float k){float s=0.,a=.5,t=0.;for(int i=0;i<7;i++){s+=a*n(x,P,k+float(i));t+=a;a*=.55;P*=2.;}return s/t;}
 float cel(vec2 x,float P,float k){x*=P;vec2 i=floor(x);float d=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 c=i+vec2(float(a),float(b));d=min(d,length(c+vec2(h(c,vec2(P),k),h(c,vec2(P),k+1.))-x));}return d;}
 float cri(float v,float w){return 1.-smoothstep(0.,w,abs(v-.5));}
 void main(){vec2 w=vec2(fb(u,vec2(5.),40.),fb(u,vec2(5.),50.))-.5,x=u+w*.16;
 float f=fb(u,vec2(5.),1.),v=max(cri(n(x,vec2(4.),60.),.030)*smoothstep(.30,.55,f),max(.75*cri(n(x+w*.05,vec2(9.),62.),.045)*smoothstep(.62,.42,f),.45*cri(n(x,vec2(19.),64.),.075)));
 vec2 y=u+vec2(.030*(n(u,vec2(3.,2.),70.)-.5)+.010*(n(u,vec2(9.,5.),71.)-.5),0.);
 float b=.40*n(y,vec2(28.,2.),80.)+.32*n(y,vec2(71.,4.),81.)+.18*n(y,vec2(163.,9.),82.)+.10*n(y,vec2(331.,23.),83.);
 gl_FragColor=vec4(v,clamp(.5+(f-.5)*2.1,0.,1.),clamp(.5+(b-.5)*1.7,0.,1.),min(1.,cel(u+w*.02,36.,90.)));}`});
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;const c=new THREE.Scene();c.add(q);const a=ren.getRenderTarget();ren.setRenderTarget(al);ren.render(c,new THREE.Camera());ren.setRenderTarget(a);m.dispose();q.geometry.dispose();return al.texture})();
// ---------- ambiente HDR: estúdio calculado em vírgula flutuante, com fontes muito acima do branco
{const W=RD?1024:256,A=W/2,d=new Uint16Array(W*A*4),h=THREE.DataUtils.toHalfFloat,ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 const P=[[[0,1,.25],.42,.30,9,[1,.985,.96]],[[-.86,.34,.5],.20,.46,11,[1,.90,.78]],[[.9,.25,-.45],.17,.46,8,[.78,.88,1]],[[.2,.3,1],.34,.10,4.5,[1,.97,.94]],[[-.3,.42,-1],.36,.12,5.5,[1,.95,.9]]].map(p=>{const n=new THREE.Vector3(...p[0]).normalize(),x=new THREE.Vector3(0,1,0).cross(n).normalize(),y=n.clone().cross(x);return {n,x,y,w:p[1],a:p[2],i:p[3],c:p[4]}});
 for(let j=0;j<A;j++)for(let i=0;i<W;i++){const f=(j+.5)/A*Math.PI-Math.PI/2,t=(i+.5)/W*2*Math.PI-Math.PI,v=new THREE.Vector3(Math.cos(f)*Math.cos(t),Math.sin(f),Math.cos(f)*Math.sin(t)),k=ss(-.7,.8,v.y),c=[.20+.30*k,.165+.29*k,.165+.31*k];
  for(const p of P){const z=v.dot(p.n);if(z<=.05)continue;const a=Math.abs(v.dot(p.x)/z),b=Math.abs(v.dot(p.y)/z),s=(1-ss(p.w*.8,p.w*1.2,a))*(1-ss(p.a*.8,p.a*1.2,b))*p.i;for(let q=0;q<3;q++)c[q]+=s*p.c[q]}
  const q=4*(j*W+i);for(let e=0;e<3;e++)d[q+e]=h(c[e]*.72);d[q+3]=h(1)}
 const t=new THREE.DataTexture(d,W,A,THREE.RGBAFormat,THREE.HalfFloatType,THREE.EquirectangularReflectionMapping);t.magFilter=t.minFilter=THREE.LinearFilter;t.wrapS=THREE.RepeatWrapping;t.needsUpdate=true;const pm=new THREE.PMREMGenerator(ren);cena.environment=pm.fromEquirectangular(t).texture;pm.dispose();t.dispose()}
// ---------- sombras suaves: a penumbra cresce com a distância entre quem tapa e quem recebe
THREE.ShaderChunk.shadowmap_pars_fragment=THREE.ShaderChunk.shadowmap_pars_fragment.replace('float getShadow(',`uniform float sem;
float sombraSuave(sampler2D m,float raio,vec3 c){
 float g=6.28318*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+sem),s=0.,n=0.;
 for(int i=0;i<${RD?16:8};i++){float r=sqrt((float(i)+.5)/${RD?16:8}.),a=float(i)*2.39996+g;float d=unpackRGBAToDepth(texture2D(m,c.xy+vec2(cos(a),sin(a))*r*raio*.045));if(d<c.z){s+=d;n+=1.;}}
 if(n<.5)return 1.;float p=clamp((c.z-s/n)*raio,.0012,raio*.045),k=0.;
 for(int i=0;i<${RD?32:16};i++){float r=sqrt((float(i)+.5)/${RD?32:16}.),a=float(i)*2.39996+g;k+=step(c.z,unpackRGBAToDepth(texture2D(m,c.xy+vec2(cos(a),sin(a))*r*p)));}
 return k/${RD?32:16}.;}
float getShadow(`).replace('#if defined( SHADOWMAP_TYPE_PCF )','#if 1\n shadow=sombraSuave(shadowMap,shadowRadius,shadowCoord.xyz);\n#elif defined( SHADOWMAP_TYPE_PCF )');
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFShadowMap;ren.shadowMap.autoUpdate=false;
const FUNDO=80;function poeLuz(luz,alvo,L){const c=luz.shadow.camera,t=Math.max(5,Math.min(25,L*.36*Math.max(1,cam.aspect*.8)));if(Math.abs(c.right-t)>.01){c.left=c.bottom=-t;c.right=c.top=t;c.near=1;c.far=FUNDO;c.updateProjectionMatrix()}
 luz.shadow.normalBias=.06*Math.max(1,t/9-.8);luz.shadow.bias=-.0006*Math.max(1,t/9-.8);luz.shadow.radius=.11*FUNDO/(2*t);luz.position.sub(alvo).setLength(40).add(alvo)}
function preparaLuz(luz){luz.castShadow=true;luz.shadow.mapSize.setScalar(RD?4096:movel&&!RE?1024:2048);luz.shadow.normalBias=.06;luz.shadow.bias=-.0006}
// ---------- oclusão ambiental no ecrã: profundidade das peças opacas a meia resolução
const U={hdr:{value:0},traA:{value:1.5},sem:{value:0},tRu:{value:tRu},tDt:{value:tDt},tAO:{value:null},aoRes:{value:new THREE.Vector2(1,1)},aoOn:{value:0},ruG:{value:1},cL:{value:0},tCe:{value:null},tCb:{value:null},ceL:{value:new THREE.Vector4()},cbL:{value:new THREE.Vector4()},ceD:{value:new THREE.Vector3(1,1,1)},cbD:{value:new THREE.Vector3(1,1,1)},corteQ:{value:new THREE.Vector3(0,1,1)}};
const op={minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,stencilBuffer:false,generateMipmaps:false};
const rZ=new THREE.WebGLRenderTarget(4,4,op),rA=new THREE.WebGLRenderTarget(4,4,{...op,depthBuffer:false}),rB=new THREE.WebGLRenderTarget(4,4,{...op,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});U.tAO.value=rB.texture;
const mZ=new THREE.ShaderMaterial({side:2,clipping:true,vertexShader:'varying float z;\n#include <clipping_planes_pars_vertex>\nvoid main(){vec4 mvPosition=modelViewMatrix*vec4(position,1.);z=-mvPosition.z;gl_Position=projectionMatrix*mvPosition;\n#include <clipping_planes_vertex>\n}',fragmentShader:'#include <packing>\nvarying float z;\n#include <clipping_planes_pars_fragment>\nvoid main(){\n#include <clipping_planes_fragment>\ngl_FragColor=packDepthToRGBA(z/250.);}'});
const cQ=new THREE.OrthographicCamera(-1,1,1,-1,0,1),sQ=new THREE.Scene(),qu=new THREE.Mesh(new THREE.PlaneGeometry(2,2));qu.frustumCulled=false;sQ.add(qu);
const vQ='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',cab='#include <packing>\nvarying vec2 u;uniform sampler2D tZ;uniform vec2 px;float Z(vec2 p){return unpackRGBAToDepth(texture2D(tZ,p))*250.;}\n';
const uA={tZ:{value:rZ.texture},px:{value:new THREE.Vector2()},inv:{value:new THREE.Matrix4()},esc:{value:1},raio:{value:1.3},sem:U.sem};
const NA=RE?26:14;const mA=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,blending:THREE.NoBlending,uniforms:uA,vertexShader:vQ,fragmentShader:cab+`uniform mat4 inv;uniform float esc,raio,sem;
vec3 P(vec2 p,float z){vec4 r=inv*vec4(p*2.-1.,1.,1.);vec3 v=r.xyz/r.w;return v/-v.z*z;}
vec3 dif(vec3 c,vec2 e){float a=Z(u+e),b=Z(u-e);vec3 A=P(u+e,a)-c,B=c-P(u-e,b);return a<.01||(b>.01&&abs(B.z)<abs(A.z))?B:A;}
void main(){float z=Z(u);if(z<.01){gl_FragColor=vec4(1.);return;}vec3 c=P(u,z);vec3 n=normalize(cross(dif(c,vec2(px.x,0.)),dif(c,vec2(0.,px.y))));
 vec2 q=mod(floor(gl_FragCoord.xy),4.);float g=(q.x*4.+q.y+.5)/16.;g=fract(g*7.+q.y*.25+sem);float R=min(raio*esc/z,90.*px.y),s=0.;
 for(int i=0;i<${NA};i++){float k=(float(i)+g)/${NA}.,a=k*${RE?"56.5487":"31.4159"}+g*6.28318;vec2 p=u+vec2(cos(a)*px.x/px.y,sin(a))*R*k;p=(floor(p/px)+.5)*px;float w=Z(p);if(w<.01)continue;vec3 v=P(p,w)-c;float d=dot(v,v),f=max(0.,raio*raio-d);s+=f*f*f*max(0.,(dot(v,n)-.004*z)/(d+.02));}
 float o=max(0.,1.-s*5./(${NA}.*pow(raio,6.))*1.15*raio);
${RE?`// segunda volta, muito mais perto: poros, sulcos pequenos e encontros entre peças
 {float r2=raio*.22,R2=min(r2*esc/z,40.*px.y),s2=0.;for(int i=0;i<12;i++){float k=(float(i)+g)/12.,a=k*31.4159+g*6.28318+1.;vec2 p=u+vec2(cos(a)*px.x/px.y,sin(a))*R2*k;p=(floor(p/px)+.5)*px;float w=Z(p);if(w<.01)continue;vec3 v=P(p,w)-c;float d=dot(v,v),f=max(0.,r2*r2-d);s2+=f*f*f*max(0.,(dot(v,n)-.003*z)/(d+.004));}o*=mix(1.,max(0.,1.-s2*5./(12.*pow(r2,6.))*1.15*r2),.6);}`:''}gl_FragColor=vec4(vec3(o),1.);}`});
const uB={tZ:uA.tZ,px:uA.px,t:{value:rA.texture}};
const mB=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,blending:THREE.NoBlending,uniforms:uB,vertexShader:vQ,fragmentShader:cab+'uniform sampler2D t;void main(){float z=Z(u),s=0.,w=0.;for(int i=0;i<4;i++)for(int j=0;j<4;j++){vec2 p=u+(vec2(float(i),float(j))-1.5)*px;float k=max(.001,1.-abs(Z(p)-z)*1.5);s+=k*texture2D(t,p).r;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}'});
const tv=new THREE.Vector2();
function ao(corte){ren.getDrawingBufferSize(tv);U.aoRes.value.copy(tv);const k=RD?ren.getPixelRatio()>1.3?.75:1:ren.getPixelRatio()>1.3?.5:.75,w=Math.max(4,tv.x*k|0),h=Math.max(4,tv.y*k|0);if(rZ.width!=w||rZ.height!=h){rZ.setSize(w,h);rA.setSize(w,h);rB.setSize(w,h);uA.px.value.set(1/w,1/h)}
 cam.updateMatrixWorld();uA.inv.value.copy(cam.projectionMatrixInverse);uA.esc.value=cam.projectionMatrix.elements[5]/2;
 mZ.clippingPlanes=corte;const env=cena.environment;cena.environment=null;cena.overrideMaterial=mZ;cam.layers.set(1);ren.setRenderTarget(rZ);ren.clear();ren.render(cena,cam);cam.layers.set(0);cena.overrideMaterial=null;cena.environment=env;
 qu.material=mA;ren.setRenderTarget(rA);ren.render(sQ,cQ);qu.material=mB;ren.setRenderTarget(rB);ren.render(sQ,cQ);ren.setRenderTarget(null)}
// peças opacas fazem e recebem sombra; as fantasma não
function marcaPecas(){cena.traverseVisible(m=>{if(!m.isMesh||!m.material.u)return;if(m.chapa){m.castShadow=m.receiveShadow=false;m.layers.disable(1);return}const o=m.material.u.vidro.value<.5&&!(m.material.u.dis.value>0)&&(!m.material.transparent||m.material.opacity>.9)&&m.material.depthWrite;m.castShadow=m.receiveShadow=o;m.material.clipShadows=!!m.material.clippingPlanes;o?m.layers.enable(1):m.layers.disable(1)})}
// ---------- partículas do fundo: ficam numa tela própria atrás do modelo, por isso não obrigam a redesenhá-lo
const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.style.pointerEvents='none';palco.prepend(cv);const cx=cv.getContext('2d');const NP=movel?34:80,po=[];for(let i=0;i<NP;i++){const v=new THREE.Vector3().randomDirection?new THREE.Vector3().randomDirection():new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();v.multiplyScalar(.25+.75*Math.cbrt(Math.random()));po.push({v,f:Math.random()*6.28,s:.5+Math.random(),q:Math.random()<.16})}
let cor='',spr=null;function sprite(){const c=getComputedStyle(document.body).getPropertyValue('color')+getComputedStyle(document.documentElement).colorScheme+matchMedia('(prefers-color-scheme:dark)').matches;if(c==cor)return;cor=c;const m=c.match(/\d+/g).map(Number),esc=m[0]>140;spr=document.createElement('canvas');spr.width=spr.height=64;const x=spr.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32),k=esc?'255,214,226':'140,40,84';g.addColorStop(0,`rgba(${k},.95)`);g.addColorStop(.25,`rgba(${k},.5)`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(0,0,64,64);cv.dataset.a=esc?.5:.34}
let uP=-1e9;const w3=new THREE.Vector3();function po2(t,on,mexeu){if(!on){if(cv.width>1)cv.width=1;return}if(document.hidden||(calmo?!mexeu&&uP>0:t-uP<(mexeu?15:32)))return;uP=t;sprite();const W=palco.clientWidth,A=palco.clientHeight,r=Math.min(1.5,devicePixelRatio||1),w=W*r|0,h=A*r|0;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;cv.style.width=W+'px';cv.style.height=A+'px'}cx.clearRect(0,0,w,h);const L=cam.position.distanceTo(ctl.target),R=L*.62,a0=+cv.dataset.a,T=calmo?0:t/1000;
 for(const p of po){w3.copy(p.v);w3.x+=.05*Math.sin(T*.11*p.s+p.f);w3.y+=.07*Math.sin(T*.09*p.s+p.f*2);w3.z+=.05*Math.cos(T*.1*p.s+p.f);w3.multiplyScalar(R).add(ctl.target).project(cam);if(w3.z>1||Math.abs(w3.x)>1.1||Math.abs(w3.y)>1.1)continue;const z=(1-p.v.dot(tmpD()))*.5,s=(p.q?26:5+5*p.s)*r*(1.3-.6*z);cx.globalAlpha=a0*(p.q?.28:.8)*(.65+.35*Math.sin(T*.6*p.s+p.f));cx.drawImage(spr,(w3.x*.5+.5)*w-s/2,(.5-w3.y*.5)*h-s/2,s,s)}}
const dd=new THREE.Vector3();const tmpD=()=>dd.copy(cam.position).sub(ctl.target).normalize();
// ---------- partículas do impulso nas vias
const mP=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{e:{value:1},hdr:U.hdr},vertexShader:'attribute float k;attribute vec3 cr;varying vec3 vC;varying float vK;uniform float e;void main(){vC=cr;vK=k;vec4 q=modelViewMatrix*vec4(position,1.);q.z+=.25;gl_PointSize=e*(.16+.30*k)/-q.z;gl_Position=projectionMatrix*q;}',fragmentShader:'uniform float hdr;varying vec3 vC;varying float vK;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,d)*(.25+.75*vK);if(a<.01)discard;vec3 c=mix(vC,vec3(1.),.75*smoothstep(.55,0.,d));if(hdr>.5)c=pow(c,vec3(2.2))*3.2;gl_FragColor=vec4(c,a);}'});
const RAS=18;function impulsos(tubos){const n=tubos.length*RAS,g=new THREE.BufferGeometry(),P=new Float32Array(n*3),K=new Float32Array(n),C=new Float32Array(n*3),J=[];tubos.forEach((m,i)=>{const c=m.material.color,pts=m.curva.getPoints(120);for(let j=0;j<RAS;j++){const q=i*RAS+j;C.set([c.r,c.g,c.b],3*q);K[q]=1-j/RAS;const a=Math.random()*6.28,r=j?(.12+.22*Math.random())*(.5+j/RAS):0;J.push([Math.cos(a)*r,(Math.random()-.5)*.1,Math.sin(a)*r])}m.pts=pts});
 g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('k',new THREE.BufferAttribute(K,1));g.setAttribute('cr',new THREE.BufferAttribute(C,3));const o=new THREE.Points(g,mP);o.frustumCulled=false;o.renderOrder=7;o.raycast=()=>{};
 o.anda=t=>{ren.getDrawingBufferSize(tv);mP.uniforms.e.value=tv.y*cam.projectionMatrix.elements[5]*.75;tubos.forEach((m,i)=>{const f=(t/2600+i*.13)%1;for(let j=0;j<RAS;j++){const q=i*RAS+j,k=f-j*.009;if(k<0){K[q]=0;continue}K[q]=1-j/RAS;const x=k*120,a=Math.min(119,x|0),A=m.pts[a],B=m.pts[a+1],u=x-a,s=J[q];P[3*q]=A.x+(B.x-A.x)*u+s[0];P[3*q+1]=A.y+(B.y-A.y)*u+s[1];P[3*q+2]=A.z+(B.z-A.z)*u+s[2]}});g.attributes.position.needsUpdate=g.attributes.k.needsUpdate=true};return o}
// ---------- tecido
const vs=s=>'attribute vec4 tg;varying vec4 vTg;varying vec3 vPm;varying vec3 vNm;\n'+s.replace('#include <begin_vertex>','#include <begin_vertex>\n vPm=(modelMatrix*vec4(transformed,1.)).xyz;vNm=mat3(modelMatrix)*objectNormal;vTg=vec4(mat3(modelMatrix)*tg.xyz,tg.w);');
const fs=s=>'uniform float anF,hdr;varying vec4 vTg;varying vec3 vPm;varying vec3 vNm;uniform sampler2D tRu,tAO;uniform vec2 aoRes;uniform float semAO,aoOn,ruF,sssF,ruG;\n'+s
 .replace('#include <color_fragment>',`#include <color_fragment>
 vec3 wT=pow(abs(normalize(vNm)),vec3(4.));wT/=wT.x+wT.y+wT.z;vec3 pT=vPm*.42;vec4 rX=texture2D(tRu,pT.zy),rY=texture2D(tRu,pT.xz),rZ=texture2D(tRu,pT.xy);
 float rug=rX.b*wT.x+rY.b*wT.y+rZ.b*wT.z;vec3 pL=vPm*.11+.37;float man=texture2D(tRu,pL.zy).a*wT.x+texture2D(tRu,pL.xz).a*wT.y+texture2D(tRu,pL.xy).a*wT.z;
 // detalhe fino: só aparece ao aproximar, para não cintilar ao longe
 vec3 pD=vPm*2.3+.19;float dt=ruF*ruG*(1.-smoothstep(.010,.034,length(fwidth(vPm))));vec4 dX=texture2D(tRu,pD.zy),dY=texture2D(tRu,pD.xz),dZ=texture2D(tRu,pD.xy);float dtl=dX.b*wT.x+dY.b*wT.y+dZ.b*wT.z;
 float fib=anF*step(.25,dot(vTg.xyz,vTg.xyz));vec3 tW=fib>.5?normalize(vTg.xyz):vec3(0.,1.,0.);vec4 fT=texture2D(tRu,vec2(vTg.w*3.,dot(vPm,tW)*.045));fib*=1.-.8*smoothstep(.02,.09,length(fwidth(vPm)));
 dt*=1.-.75*fib;
 diffuseColor.rgb*=1.+ruF*ruG*((man-.5)*.34+(rug-.5)*.16)+dt*(dtl-.5)*.20+fib*(fT.b-.5)*.30;`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+ruF*ruG*((rug-.5)*.55+(man-.5)*.18)+dt*(dtl-.5)*.30,.16,1.);')
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 gT=wT.x*vec3(0.,rX.g-.5,rX.r-.5)+wT.y*vec3(rY.r-.5,0.,rY.g-.5)+wT.z*vec3(rZ.r-.5,rZ.g-.5,0.);gT+=.55*dt/max(ruF*ruG,.01)*(wT.x*vec3(0.,dX.g-.5,dX.r-.5)+wT.y*vec3(dY.r-.5,0.,dY.g-.5)+wT.z*vec3(dZ.r-.5,dZ.g-.5,0.));gT+=1.3*fib*(fT.r-.5)*cross(normalize(vNm),tW);gT=mat3(viewMatrix)*gT;normal=normalize(normal-ruF*ruG*.24*(gT-dot(gT,normal)*normal));}`)
 .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 #if NUM_DIR_LIGHTS > 0
 // reflexo anisotrópico: estreito ao longo da fibra, largo à volta dela
 if(fib>.05&&vidro<.5){vec3 aT=mat3(viewMatrix)*tW;aT=normalize(aT-dot(aT,geometry.normal)*geometry.normal+geometry.normal*(fT.b-.5)*.28);vec3 aB=normalize(cross(geometry.normal,aT)),sA=vec3(0.);float nv=max(.05,dot(geometry.normal,geometry.viewDir));DirectionalLight aL;
 #pragma unroll_loop_start
 for(int i=0;i<NUM_DIR_LIGHTS;i++){aL=directionalLights[i];{vec3 h=normalize(aL.direction+geometry.viewDir);float nl=saturate(dot(geometry.normal,aL.direction)),nh=saturate(dot(geometry.normal,h)),x=dot(aT,h)/.15,y=dot(aB,h)/.62,k=x*x+y*y+nh*nh;sA+=aL.color*nl*(.05+.95*pow(1.-saturate(dot(h,geometry.viewDir)),5.))/(max(k*k,1e-4)*.15*.62*4.*3.14159*(nl+nv)*.5+1e-3);}}
 #pragma unroll_loop_end
 reflectedLight.directSpecular+=min(sA,vec3(4.))*fib*(1.-.8*oK)*mix(vec3(1.),diffuseColor.rgb,.35);}
 #endif`)
 .replace('#include <aomap_fragment>','#include <aomap_fragment>\n if(aoOn>.5&&vidro<.5&&semAO<.5){float aE=texture2D(tAO,gl_FragCoord.xy/aoRes).r;'+(RE?'vec3 aL=clamp(diffuseColor.rgb,0.,1.);vec3 aC=max(vec3(aE),((aE*(2.0404*aL-.3324)-4.7951*aL+.6417)*aE+2.7552*aL+.6903)*aE);':'vec3 aC=mix(vec3(aE),vec3(1.),vec3(.16,.04,.03)*(1.-aE));')+'reflectedLight.indirectDiffuse*=aC;reflectedLight.indirectSpecular*=aE*aE;reflectedLight.directDiffuse*=mix(vec3(1.),aC,.5);reflectedLight.directSpecular*=aE;}');
// ---------- superfície do corte: lê o interior do encéfalo em volume e pinta pia, córtex e substância branca
function volumes(w){const T={};for(const n in w){const v=w[n],[X,Y,Z]=v.d,u=v.u.slice(),N=X*Y*Z;for(let r=0;r<u.length;r+=X){let a=0;for(let k=r;k<r+X;k++)u[k]=a=(a+u[k])&255}const t=new Uint8Array(N*2);for(let i=0;i<N;i++){t[2*i]=u[i];t[2*i+1]=u[N+i]}const x=new THREE.DataTexture3D(t,X,Y,Z);x.format=THREE.RGFormat;x.type=THREE.UnsignedByteType;x.internalFormat='RG8';x.minFilter=x.magFilter=THREE.LinearFilter;x.unpackAlignment=1;x.needsUpdate=true;T[n]={x,t,X,Y,Z,o:v.o,s:v.s};const c=n=='cerebro'?'ce':'cb';U[c=='ce'?'tCe':'tCb'].value=x;U[c+'L'].value.set(...v.o,v.s);U[c+'D'].value.set(X,Y,Z)}return T}
const lerV=(v,x,y,z)=>{let i=(x-v.o[0])/v.s,j=(y-v.o[1])/v.s,k=(z-v.o[2])/v.s;if(i<0||j<0||k<0||i>=v.X-1||j>=v.Y-1||k>=v.Z-1)return [9,0];const a=i|0,b=j|0,c=k|0;i-=a;j-=b;k-=c;let A=0,B=0;for(let q=0;q<8;q++){const o=2*(a+(q&1)+v.X*(b+(q>>1&1)+v.Y*(c+(q>>2)))),w=(q&1?i:1-i)*(q&2?j:1-j)*(q&4?k:1-k);A+=w*v.t[o];B+=w*v.t[o+1]}return [(A-128)/20,B/32]};
const fsCorte=s=>`precision highp sampler3D;uniform sampler3D tCe,tCb;uniform vec4 ceL,cbL;uniform vec3 ceD,cbD,corteQ;
vec2 cub(sampler3D t,vec3 p,vec3 d){p-=.5;vec3 f=fract(p);p-=f;vec3 f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,h0=(p-.5+w1/g0+0.)/d,h1=(p+1.5+w3/g1)/d;
 return g0.z*(g0.y*(g0.x*texture(t,vec3(h0.x,h0.y,h0.z)).rg+g1.x*texture(t,vec3(h1.x,h0.y,h0.z)).rg)+g1.y*(g0.x*texture(t,vec3(h0.x,h1.y,h0.z)).rg+g1.x*texture(t,vec3(h1.x,h1.y,h0.z)).rg))
 +g1.z*(g0.y*(g0.x*texture(t,vec3(h0.x,h0.y,h1.z)).rg+g1.x*texture(t,vec3(h1.x,h0.y,h1.z)).rg)+g1.y*(g0.x*texture(t,vec3(h0.x,h1.y,h1.z)).rg+g1.x*texture(t,vec3(h1.x,h1.y,h1.z)).rg));}
vec3 hsh(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
`+s.replace(' diffuseColor.rgb*=1.+ruF*ruG*',`
 vec3 mm=vec3(-vPm.x,vPm.z,vPm.y)*10.;if(corteQ.x*mm.x<-.01)discard;vec2 aa=vec2(9.,0.),bb=vec2(9.,0.);
 if(corteQ.y>.5){vec3 q=(vec3(abs(mm.x),mm.yz)-ceL.xyz)/ceL.w+.5;if(all(greaterThan(q,vec3(0.)))&&all(lessThan(q,ceD)))aa=cub(tCe,q,ceD);else aa=vec2(1.);}else aa=vec2(1.);
 if(corteQ.z>.5){vec3 q=(mm-cbL.xyz)/cbL.w+.5;if(all(greaterThan(q,vec3(0.)))&&all(lessThan(q,cbD)))bb=cub(tCb,q,cbD);else bb=vec2(1.);}else bb=vec2(1.);
 vec2 dA=(vec2(aa.x,bb.x)*255.-128.)/20.;float dc=min(dA.x,dA.y),eCb=step(dA.y,dA.x),dp=mix(aa.y,bb.y,eCb)*255./32.;
 float px=length(vec2(length(dFdx(mm)),length(dFdy(mm))))*.7,cob=clamp(1.3-dc/px,0.,1.);if(cob<.02)discard;
 float esp=mix(2.55+.9*(man-.5)+.5*(rug-.5),1.05,eCb),bw=max(px,mix(.34,.2,eCb)),wb=smoothstep(esp-bw,esp+bw,dp);
 vec3 cz=mix(vec3(.80,.645,.585),vec3(.735,.56,.505),smoothstep(0.,1.,dp/esp));cz=mix(cz,vec3(.70,.52,.47),eCb*.5);
 vec3 br=mix(vec3(.945,.895,.815),vec3(.905,.85,.765),smoothstep(3.,5.,dp));br*=1.+.09*(man-.5)+.07*(rug-.5);
 diffuseColor.rgb=mix(cz,br,wb);diffuseColor.rgb*=1.-.13*(1.-smoothstep(0.,bw+.25,abs(dp-esp)))*(1.-.5*eCb);
 float pi=1.-smoothstep(.14,.14+max(.22,px),dp);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.20,.19),pi*mix(.82,.6,eCb));
 vec3 ce=floor(mm/8.),h3=hsh(ce+17.);float rv=.22+.26*h3.x,dv=length(mm-(ce+.2+.6*hsh(ce+3.))*8.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.17,.16),.7*step(.35,h3.y)*wb*(1.-smoothstep(rv,rv+max(px,.15),dv)));
 diffuseColor.rgb=pow(clamp(diffuseColor.rgb,0.,1.),vec3(2.1))*diffuse;diffuseColor.a=cob;
 diffuseColor.rgb*=1.+ruF*ruG*`);
// ---------- ACABAMENTO: a cena é desenhada em HDR e só no fim passa a imagem (luz volumétrica, dispersão atmosférica, bloom, nitidez, cor)
const gl=ren.getContext(),pronto=!!(ren.capabilities.isWebGL2&&(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')));
const oH={type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false},oS={...oH,depthBuffer:false,stencilBuffer:false};
let rH=null,rC,rV,rL,rU,W0=0,H0=0,fr=0,iC=0,mostra=null,nevoa=null;const NFR=RD?48:RE?20:calmo?6:10;
const tela=(fragmentShader,uniforms,mais)=>new THREE.ShaderMaterial({depthTest:false,depthWrite:false,blending:THREE.NoBlending,vertexShader:vQ,fragmentShader,uniforms,...mais});
const RT=n=>Array.from({length:n},()=>new THREE.WebGLRenderTarget(4,4,oS));
function alvos(w,h){if(!rH){rH=new THREE.WebGLMultisampleRenderTarget(4,4,{...oH,stencilBuffer:true});rH.samples=4;rC=RT(2);rV=RT(3);rL=RT(6);rU=RT(5)}if(w==W0&&h==H0)return;W0=w;H0=h;fr=0;rH.samples=w*h>1.7e6&&!RD?2:4;rH.setSize(w,h);rC.forEach(r=>r.setSize(w,h));const a=Math.max(4,rZ.width/2|0),b=Math.max(4,rZ.height/2|0);rV.forEach(r=>r.setSize(a,b));rL.forEach((r,i)=>{const s=[Math.max(2,w>>i+1),Math.max(2,h>>i+1)];r.setSize(...s);if(rU[i])rU[i].setSize(...s)})}
const uAc={a:{value:null},b:{value:null},k:{value:1}},mAc=tela('varying vec2 u;uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,u),texture2D(b,u),k);}',uAc);
// luz volumétrica: percorre o ar entre a câmara e a peça, com a sombra da luz principal e feixes desiguais; g = distância para a dispersão atmosférica
const FEIXE='float feixe(vec2 p){return smoothstep(.42,.78,texture2D(tRu,p*.85+.13).a);}\n';
const uV={tZ:uA.tZ,inv:uA.inv,px:uA.px,tRu:U.tRu,tS:{value:null},mS:{value:new THREE.Matrix4()},mw:{value:new THREE.Matrix4()},alvo:{value:new THREE.Vector3()},R:{value:1},L:{value:1},so:{value:0},sem:U.sem};
const mV=tela(cab+FEIXE.replace('float feixe','uniform sampler2D tRu,tS;float feixe')+`uniform mat4 inv,mS,mw;uniform vec3 alvo;uniform float R,L,so,sem;
void main(){float z=Z(u);vec4 r=inv*vec4(u*2.-1.,1.,1.);vec3 d=r.xyz/r.w;d/=-d.z;d=mat3(mw)*d;vec3 o=mw[3].xyz,q=o-alvo;float a=dot(d,d),b=dot(q,d),e=b*b-a*(dot(q,q)-R*R),s=0.;
 if(e>0.&&so>.5){e=sqrt(e);float t0=max(.3,(-b-e)/a),t1=(-b+e)/a;if(z>.01)t1=min(t1,z);if(t1>t0){float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+sem),dt=(t1-t0)/${RD?36:18}.;
  for(int i=0;i<${RD?36:18};i++){vec3 p=o+d*(t0+dt*(float(i)+g));vec3 c=(mS*vec4(p,1.)).xyz;float f=1.-smoothstep(.25,1.,length(p-alvo)/R);float v=1.;if(c.x>0.&&c.y>0.&&c.x<1.&&c.y<1.)v=step(c.z-.004,unpackRGBAToDepth(texture2D(tS,c.xy)));s+=f*v*(.10+.90*feixe(c.xy));}
  s*=dt*sqrt(a)/(2.*R);}}
 gl_FragColor=vec4(s,z>.01?smoothstep(L-R*.45,L+R*.95,z):0.,0.,1.);}`,uV);
const uBl={t:{value:null},p:{value:new THREE.Vector2()},t2:{value:null},k:{value:0}};
const mBv=tela('varying vec2 u;uniform sampler2D t;uniform vec2 p;void main(){vec4 s=vec4(0.);for(int i=0;i<4;i++)for(int j=0;j<4;j++)s+=texture2D(t,u+(vec2(float(i),float(j))-1.5)*p);gl_FragColor=s/16.;}',uBl);
// bloom HDR: só o que passa do branco; pirâmide de 6 níveis
const mDn=tela(`varying vec2 u;uniform sampler2D t;uniform vec2 p;uniform float k;vec3 T(float x,float y){vec3 c=min(texture2D(t,u+vec2(x,y)*p).rgb,vec3(14.));if(k>.5){float l=max(c.r,max(c.g,c.b)),q=clamp(l-.75,0.,.9);q=q*q/1.8;c*=max(q,l-1.2)/max(l,1e-4);c/=1.+.25*l;}return c;}
void main(){vec3 s=(T(-1.,-1.)+T(1.,-1.)+T(-1.,1.)+T(1.,1.))*.125;s+=T(0.,0.)*.125;s+=(T(-2.,-2.)+T(2.,-2.)+T(-2.,2.)+T(2.,2.))*.03125;s+=(T(0.,-2.)+T(-2.,0.)+T(2.,0.)+T(0.,2.))*.0625;gl_FragColor=vec4(s,1.);}`,uBl);
const mUp=tela('varying vec2 u;uniform sampler2D t,t2;uniform vec2 p;void main(){vec3 s=texture2D(t,u).rgb*4.;s+=(texture2D(t,u+vec2(p.x,0.)).rgb+texture2D(t,u-vec2(p.x,0.)).rgb+texture2D(t,u+vec2(0.,p.y)).rgb+texture2D(t,u-vec2(0.,p.y)).rgb)*2.;s+=texture2D(t,u+p).rgb+texture2D(t,u-p).rgb+texture2D(t,u+vec2(p.x,-p.y)).rgb+texture2D(t,u+vec2(-p.x,p.y)).rgb;gl_FragColor=vec4(texture2D(t2,u).rgb+s/16.*.85,1.);}',uBl);
const uF={t:{value:null},tV:{value:null},tB:{value:null},px:{value:new THREE.Vector2()},esc:{value:0},kV:{value:0},kA:{value:0},kB:{value:0},ex:{value:.9},tp:{value:0},sty:{value:0},tZ:uA.tZ,pr:{value:1}};
const mF=tela(cab+`uniform sampler2D t,tV,tB;uniform float esc,kV,kA,kB,ex,tp,sty,pr;
// traço a tinta: onde a profundidade ou a cor mudam de repente
vec3 mtz(vec2 q){vec3 c=max(texture2D(t,q).rgb,0.);return c/(c.r+c.g+c.b+.02);}
float traco(vec2 q){vec2 p=px*max(1.,pr*.75)*q;float z=Z(u),a=Z(u+vec2(p.x,0.)),b=Z(u-vec2(p.x,0.)),c=Z(u+vec2(0.,p.y)),d=Z(u-vec2(0.,p.y));float k=smoothstep(.10,.42,max(abs(a+b-2.*z),abs(c+d-2.*z)));vec3 m=mtz(u+p)-mtz(u-p),n=mtz(u+vec2(p.x,-p.y))-mtz(u+vec2(-p.x,p.y));return max(k,.6*smoothstep(.26,.40,max(length(m),length(n))));}
float risco(vec2 p,float per,float w){float f=abs(fract(p.x/per)-.5)*2.;float aa=2.2/per;return 1.-smoothstep(w-aa,w+aa,f);}
vec3 aces(vec3 c){c*=ex/.6;c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(.41667))-.055,step(.0031308,c));}
float rd(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec4 c=texture2D(t,u);
 // nitidez local, sem ultrapassar os vizinhos
 vec4 n1=texture2D(t,u+vec2(px.x,0.)),n2=texture2D(t,u-vec2(px.x,0.)),n3=texture2D(t,u+vec2(0.,px.y)),n4=texture2D(t,u-vec2(0.,px.y));vec3 mi=min(c.rgb,min(min(n1.rgb,n2.rgb),min(n3.rgb,n4.rgb))),ma=max(c.rgb,max(max(n1.rgb,n2.rgb),max(n3.rgb,n4.rgb)));
 float ch=min(c.a,min(min(n1.a,n2.a),min(n3.a,n4.a)));vec3 nt=c.rgb+(c.rgb-.25*(n1.rgb+n2.rgb+n3.rgb+n4.rgb))*.55;c.rgb=mix(c.rgb,clamp(nt,mi*.94,ma*1.05),step(.98,ch));
 vec2 v=texture2D(tV,u).rg;vec3 col=c.a>.001?max(c.rgb,0.)/c.a:vec3(0.);
 // dispersão atmosférica: o azul perde-se primeiro e entra a cor do ar
 vec3 T=exp(-vec3(.42,.58,.86)*v.g*kA),ar=mix(vec3(.62,.56,.60),vec3(.085,.068,.105),esc);col=col*T+ar*(1.-T);
 col=aces(col);vec3 s=srgb(col);
 // cor: contraste suave, sombras frias, luzes quentes, vibração nas cores fracas
 s=mix(s,s*s*(3.-2.*s),.20);float l=dot(s,vec3(.2126,.7152,.0722)),sat=max(s.r,max(s.g,s.b))-min(s.r,min(s.g,s.b));s=mix(vec3(l),s,1.+.20*(1.-sat));s+=(1.-smoothstep(0.,.45,l))*vec3(-.006,-.001,.014)+smoothstep(.55,1.,l)*vec3(.012,.004,-.012);s=clamp(s,0.,1.);
 if(sty>.5){
  // cor e luz sem o grão do tecido: média de um disco pequeno
  vec4 m4=c;for(int i=0;i<16;i++){float an=float(i)*2.39996,ra=sqrt((float(i)+.5)/16.)*5.5*pr;m4+=texture2D(t,u+vec2(cos(an),sin(an))*ra*px);}
  vec3 b=m4.a>.001?max(m4.rgb,0.)/m4.a:vec3(0.);b=srgb(aces(b));float l1=dot(b,vec3(.2126,.7152,.0722)),mx=max(.12,max(b.r,max(b.g,b.b)));vec3 hu=b/mx;float gs=max(hu.r,max(hu.g,hu.b))-min(hu.r,min(hu.g,hu.b));
  if(sty<1.5){float g=mx+.35*(l1-.5);float q=.52+.20*smoothstep(.40,.44,g)+.16*smoothstep(.60,.64,g)+.10*smoothstep(.80,.84,g);vec3 w=mix(vec3(dot(hu,vec3(.3333))),hu,1.+.12*(1.-gs));w=pow(clamp(w,0.,1.),vec3(1.+.55*(1.-q)));s=mix(w*q,vec3(.17,.09,.12),traco(vec2(1.25))*.92*smoothstep(.4,.9,c.a));}
  else{float z=Z(u);vec2 g=gl_FragCoord.xy/pr;float d=1.-smoothstep(.16,.80,l1);vec2 h1=vec2(dot(g,vec2(.64,.77))+z*3.2,0.),h2=vec2(dot(g,vec2(-.77,.64))+z*2.1,0.);
   float k=risco(h1,4.6,clamp(d*1.05,0.,.80))*smoothstep(.06,.16,d);k=max(k,risco(h2,4.6,clamp(d*1.7-1.0,0.,.62))*smoothstep(.58,.66,d));k=max(k,traco(vec2(1.2)));
   vec3 pap=mix(esc>.5?vec3(.93,.87,.83):vec3(.985,.955,.905),hu,.55);s=mix(s,mix(pap,vec3(.17,.10,.13),k*.9),smoothstep(0.,.5,c.a));}}
 vec3 o=s*c.a;float a=c.a;float b=clamp(v.r*kV,0.,.6);{vec2 e=smoothstep(vec2(0.),vec2(.14),u)*smoothstep(vec2(0.),vec2(.14),1.-u);b*=mix(e.x*e.y,1.,a);}b*=mix(1.,.55,a);vec3 cb=mix(vec3(1.,.985,.965),vec3(1.,.90,.84),esc);o=o*(1.-b)+cb*b;a=a+b*(1.-a);
 vec3 bl=1.-exp(-texture2D(tB,u).rgb*kB);bl=srgb(bl)*smoothstep(0.,.02,max(bl.r,max(bl.g,bl.b)));o+=bl*(1.-o)*mix(.5,1.,esc);
 float g=rd(gl_FragCoord.xy+tp);o+=(g-.5)*(1.2+2.2*c.a)/255.*step(.002,a);gl_FragColor=vec4(clamp(o,0.,1.),clamp(a,0.,1.));}`,uF);
// ---------- pó em suspensão: uma só chamada, com cada grão como instância na placa gráfica
const NG=movel?260:900,sP=new THREE.Scene(),gP=new THREE.InstancedBufferGeometry();gP.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));gP.setIndex([0,1,2,0,2,3]);gP.instanceCount=NG;
{const A=new Float32Array(NG*3),B=new Float32Array(NG*3);let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<NG;i++){const z=2*r()-1,f=6.2832*r(),k=.18+.95*Math.cbrt(r()),q=Math.sqrt(1-z*z);A.set([q*Math.cos(f)*k,z*k,q*Math.sin(f)*k],3*i);B.set([r()*6.2832,.5+r(),r()<.035?1:0],3*i)}gP.setAttribute('v',new THREE.InstancedBufferAttribute(A,3));gP.setAttribute('w',new THREE.InstancedBufferAttribute(B,3))}
const uG={tRu:U.tRu,tZ:uA.tZ,mS:uV.mS,alvo:uV.alvo,R:uV.R,so:uV.so,esc:uF.esc,tp:{value:0},re:{value:new THREE.Vector2()},pr:{value:1}};
const mPo=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:uG,vertexShader:'attribute vec3 v,w;uniform sampler2D tRu;uniform mat4 mS;uniform vec3 alvo;uniform float R,so,tp,pr;uniform vec2 re;varying vec2 q;varying float A,zP,bk;\n'+FEIXE+`void main(){q=position.xy;bk=w.z;vec3 p=v+vec3(.06*sin(tp*.11*w.y+w.x),.08*sin(tp*.09*w.y+w.x*2.),.06*cos(tp*.1*w.y+w.x));p=alvo+p*R*1.25;vec4 m=viewMatrix*vec4(p,1.);zP=-m.z;gl_Position=projectionMatrix*m;
 float s=mix(1.1+1.5*fract(w.y*7.),11.,w.z)*pr*clamp(1.6*distance(cameraPosition,alvo)/max(zP,.1)-.6,.5,2.2);gl_Position.xy+=position.xy*s/re*2.*gl_Position.w;vec2 c=(mS*vec4(p,1.)).xy;float f=so>.5?feixe(c):.4;A=(.16+.95*f)*(.7+.3*sin(tp*.7*w.y+w.x))*mix(1.,.11,w.z)*smoothstep(.5,3.,zP);}`,
 fragmentShader:cab.replace('varying vec2 u;','').replace('uniform vec2 px;','')+'uniform vec2 re;uniform float esc;varying vec2 q;varying float A,zP,bk;void main(){float d=length(q);if(d>1.)discard;float z=Z(gl_FragCoord.xy/re);float a=A*mix(pow(1.-d,1.4),smoothstep(1.,.75,d),bk)*(z>.01?.38*smoothstep(0.,.8,z-zP):1.);vec3 c=mix(vec3(.60,.30,.40),vec3(1.,.87,.84),esc);gl_FragColor=vec4(c*a,a*mix(.8,.25,esc))*mix(.55,.85,esc);}'});
const pI=new THREE.Mesh(gP,mPo);pI.frustumCulled=false;sP.add(pI);
let sty=0;const passa=(m,r)=>{qu.material=m;ren.setRenderTarget(r);ren.render(sQ,cQ)};
function compoe(t){if(!mostra)return;uF.tp.value=calmo?0:Math.floor(t/90)%64*1.7;uG.tp.value=calmo?0:t/1000;ren.setRenderTarget(null);passa(mF,null);ren.autoClear=false;ren.render(sP,cam);ren.autoClear=true}
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r};
// devolve false quando a imagem parada já não melhora mais
// lente: com a imagem parada, a câmara desliza por dentro da abertura e o que está fora do foco desfoca de verdade
let foco=0;const pxF=new Uint8Array(4),abert=.0065;
function leFoco(L){const l=[];for(const [a,b] of [[.5,.5],[.46,.5],[.54,.5],[.5,.45],[.5,.55]]){ren.readRenderTargetPixels(rZ,rZ.width*a|0,rZ.height*b|0,1,1,pxF);const z=(pxF[3]/256+pxF[2]/65536+pxF[1]/16777216)*250;if(z>.05)l.push(z)}l.sort((a,b)=>a-b);return l.length?l[l.length>>1]:L}
const cP=new THREE.Vector3(),cX=new THREE.Vector3(),cY=new THREE.Vector3();
function quadro(o){if(!cam.view)return false;if(o.novo)fr=0;else if(fr>=NFR)return false;else fr++;
 ren.getDrawingBufferSize(tv);const w=tv.x,h=tv.y,v=cam.view,j=[v.offsetX,v.offsetY],pr=ren.getPixelRatio();U.sem.value=fr?hal(fr,2):0;
 let lx=0,ly=0;const lente=RD&&fr>0&&!o.corte&&!o.plano&&!sty;cP.copy(cam.position);
 if(lente){if(fr==1)foco=leFoco(cam.position.distanceTo(ctl.target));const ra=Math.sqrt(hal(fr,5))*abert*foco,an=6.28318*hal(fr,7),a=ra*Math.cos(an),b=ra*Math.sin(an),k=v.fullHeight/(2*foco*Math.tan(cam.fov*Math.PI/360));cX.setFromMatrixColumn(cam.matrixWorld,0);cY.setFromMatrixColumn(cam.matrixWorld,1);cam.position.addScaledVector(cX,a).addScaledVector(cY,b);lx=-a*k;ly=b*k}
 if(fr)cam.setViewOffset(v.fullWidth,v.fullHeight,j[0]+(hal(fr,2)-.5)/pr+lx,j[1]+(hal(fr,3)-.5)/pr+ly,v.width,v.height);
 ao(o.corte);const antes=W0+H0;alvos(w,h);if(antes!=W0+H0)fr=0;
 const L=cam.position.distanceTo(ctl.target);ren.shadowMap.needsUpdate=o.so&&!fr;U.hdr.value=1;U.traA.value=o.escuro?1.5:1.12;const tm=ren.toneMapping;ren.toneMapping=THREE.NoToneMapping;ren.setRenderTarget(rH);ren.render(cena,cam);ren.toneMapping=tm;U.hdr.value=0;
 const R=L*.40*Math.max(.8,Math.min(1.25,cam.aspect)),S=o.luz.shadow;uV.so.value=o.so&&S.map?1:0;if(uV.so.value){uV.tS.value=S.map.texture;uV.mS.value.copy(S.matrix)}uV.mw.value.copy(cam.matrixWorld);uV.alvo.value.copy(ctl.target);uV.R.value=R;uV.L.value=L;
 if(o.vol){passa(mV,rV[2]);uBl.t.value=rV[2].texture;uBl.p.value.set(1/rV[2].width,1/rV[2].height)}
 mostra=rH.texture;
 if(fr){const k=fr==1?1:1/fr,A=rC[iC],B=rC[1-iC];uAc.a.value=A.texture;uAc.b.value=rH.texture;uAc.k.value=k;passa(mAc,B);mostra=B.texture;
  if(o.vol){const C=rV[iC],D=rV[1-iC];uAc.a.value=C.texture;uAc.b.value=rV[2].texture;passa(mAc,D);nevoa=D.texture}iC=1-iC}
 else if(o.vol){passa(mBv,rV[0]);nevoa=rV[0].texture}
 let s=mostra,sw=w,sh=h;rL.forEach((r,i)=>{uBl.t.value=s;uBl.p.value.set(1/sw,1/sh);uBl.k.value=i?0:1;passa(mDn,r);s=r.texture;sw=r.width;sh=r.height});
 for(let i=4;i>=0;i--){const b=i==4?rL[5]:rU[i+1];uBl.t.value=b.texture;uBl.t2.value=rL[i].texture;uBl.p.value.set(1/b.width,1/b.height);passa(mUp,rU[i])}
 uF.t.value=mostra;uF.tV.value=nevoa;uF.tB.value=rU[0].texture;uF.px.value.set(1/w,1/h);uF.ex.value=ren.toneMappingExposure;uF.esc.value=o.escuro?1:0;uF.kV.value=o.vol?(o.plano?.35:1)*(o.escuro?.42:.55):0;uF.kA.value=o.vol&&!o.plano?(o.escuro?.55:.26):0;uF.kB.value=o.escuro?.16:.10;uF.pr.value=pr;uF.sty.value=o.corte||o.plano?0:sty;if(uF.sty.value>.5){uF.kV.value*=.35;uF.kA.value=0;uF.kB.value*=.25}uG.re.value.copy(tv);uG.pr.value=pr;
 if(lente){cam.position.copy(cP);cam.updateMatrixWorld()}if(fr)cam.setViewOffset(v.fullWidth,v.fullHeight,j[0],j[1],v.width,v.height);compoe(o.t);return true}
return {estilo:v=>{sty=v},pronto,quadro,compoe,volumes,lerV,fsCorte,U,vs,fs,ao,poeLuz,preparaLuz,marcaPecas,poeira:po2,impulsos,movel}};
