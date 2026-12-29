// MATERIA: materiais físicos (PBR) por tecido, mapas de normais procedurais, dispersão da luz dentro do tecido e arestas boleadas
window.MATERIA=(()=>{'use strict';
const RE=!!(window.REALISTA&&REALISTA.on),movel=!RE&&matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<760,RD=RE&&!REALISTA.movel;
// ---------- uma linha por tecido (o número é o 'tipo' do shader; 0 = genérico)
// w: até onde a luz entra, em vermelho, verde e azul · t: quanto passa pelas partes finas · c: película húmida [força, rugosidade, quanto segue o relevo] · r: reflexo a direito (0,5 = índice 1,5)
// n: mapas de normais [qual, repetições por cm, força], do mais largo para o mais fino. 0 poros e pregas da pele, 1 osso, 2 tecido mole, 3 fibras cruzadas
const TEC={
 0:{w:[.42,.26,.20],t:.25,r:.46,n:[[2,.30,.20],[2,1.1,.10]]},
 0.4:{w:[.50,.40,.34],t:.35,r:.43,c:[1,.06,.05],n:[[2,.5,.05]]},
 0.5:{w:[.44,.34,.28],t:.35,r:.43,c:[.5,.13,.3],n:[[2,.22,.14],[2,.9,.07]]},
 1:{w:[.64,.25,.14],t:.75,r:.42,c:[.16,.42,.7],n:[[0,.36,.40],[0,.95,.24]]},
 1.2:{w:[.64,.25,.14],t:.5,r:.42,c:[.14,.42,.7],n:[[0,.55,.15]]},
 2:{w:[.30,.25,.18],t:.15,r:.52,n:[[1,.34,.42],[1,1.3,.26]]},
 4:{w:[.46,.13,.09],t:.35,r:.43,c:[.34,.27,.45],n:[[2,.45,.20]]},
 5:{w:[.2,.2,.2],t:0,r:.42,n:[]},
 6:{w:[.52,.28,.22],t:.35,r:.42,c:[.55,.17,.30],n:[[2,.42,.30],[2,1.5,.16]]},
 7:{w:[.52,.43,.32],t:.35,r:.46,n:[[3,.55,.26]]},
 8:{w:[.50,.38,.24],t:.40,r:.48,n:[[2,.9,.16]]},
 9:{w:[.42,.12,.09],t:.40,r:.43,c:[.42,.19,.35],n:[[2,1.0,.16]]},
 10:{w:[.44,.30,.25],t:.25,r:.45,n:[[2,.55,.26],[1,1.7,.14]]},
 11:{w:[.56,.34,.26],t:.45,r:.42,c:[.42,.21,.35],n:[[2,.55,.30]]},
 12:{w:[.40,.32,.27],t:.50,r:.43,c:[.34,.27,.4],n:[[3,.40,.30]]},
 13:{w:[.52,.50,.46],t:.45,r:.59,c:[.45,.09,.2],n:[[1,.5,.05]]}};
const tec=t=>TEC[t]||TEC[Math.floor(t)]||TEC[0];
const f=x=>{const s=(+x).toFixed(4);return s},v3=a=>`vec3(${a.map(f).join()})`;
// ---------- mapas de normais: a placa gráfica desenha o declive de quatro superfícies que repetem sem costura
let U={tN1:{value:null},tN2:{value:null}};
function mapas(ren){const L=RD?2048:movel?512:1024,RT=()=>{const r=new THREE.WebGLRenderTarget(L,L,{format:THREE.RGBAFormat,type:THREE.UnsignedByteType,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,magFilter:THREE.LinearFilter,minFilter:THREE.LinearMipmapLinearFilter,generateMipmaps:true,depthBuffer:false,stencilBuffer:false});r.texture.anisotropy=Math.min(RD?16:movel?2:8,ren.capabilities.getMaxAnisotropy());return r};
 const cab=`precision highp float;varying vec2 u;
 float h(vec2 p,vec2 P,float k){p=mod(p,P)+k*17.;vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n(vec2 x,vec2 P,float k){x*=P;vec2 i=floor(x),f=x-i;f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i,P,k),h(i+vec2(1.,0.),P,k),f.x),mix(h(i+vec2(0.,1.),P,k),h(i+1.,P,k),f.x),f.y);}
 float fb(vec2 x,float p,float k){float s=0.,a=.5;vec2 P=vec2(p);for(int i=0;i<${RD?7:5};i++){s+=a*n(x,P,k+float(i));a*=.5;P*=2.;}return s;}
 vec2 cel(vec2 x,float P,float k){x*=P;vec2 i=floor(x);float d=9.,e=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 c=i+vec2(float(a),float(b));float l=length(c+.1+.8*vec2(h(c,vec2(P),k),h(c,vec2(P),k+1.))-x);if(l<d){e=d;d=l;}else if(l<e)e=l;}return vec2(d,e);}
 vec2 tor(vec2 x,float a){return x+a*vec2(n(x,vec2(6.),90.)-.5,n(x,vec2(6.),91.)-.5);}
 `;
 // pele: almofadas entre pregas finas, com um poro em cada cruzamento maior; osso: grão, estrias e buracos nutritivos
 const A=`float H1(vec2 x){vec2 y=tor(x,.05),a=cel(y,30.,1.),b=cel(y,68.,5.),p=cel(x,22.,9.);return .55*smoothstep(0.,.42,a.y-a.x)+.26*smoothstep(0.,.5,b.y-b.x)-.75*smoothstep(.20,.03,p.x)+.30*fb(x,14.,20.);}
 float H2(vec2 x){vec2 p=cel(tor(x,.03),17.,31.);return 1.5*fb(x,9.,33.)+.35*n(tor(x,.04),vec2(70.,9.),40.)-.8*smoothstep(.17,.05,p.x)*step(.45,n(x,vec2(5.),44.));}`;
 // tecido mole: ondulação húmida e grão miúdo; fibras: dois feixes cruzados
 const B=`float H1(vec2 x){return 1.7*fb(tor(x,.06),7.,51.)+.22*n(x,vec2(96.),57.);}
 float H2(vec2 x){vec2 y=tor(x,.05);return .9*(n(y,vec2(46.,3.),61.)+.5*n(y,vec2(104.,7.),62.))+.45*(n(y,vec2(4.,38.),63.)+.5*n(y,vec2(9.,90.),64.));}`;
 const fim=`void main(){float e=1./${L}.;vec2 X=vec2(e,0.),Y=vec2(0.,e);vec4 s=vec4(H1(u+X)-H1(u-X),H1(u+Y)-H1(u-Y),H2(u+X)-H2(u-X),H2(u+Y)-H2(u-Y))/(2.*e)*vec4(FA,FA,FB,FB);gl_FragColor=vec4(.50196+.5*s/sqrt(1.+s*s));}`;
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));q.frustumCulled=false;const c=new THREE.Scene();c.add(q);const ant=ren.getRenderTarget();
 [[A,.030,.028,'tN1'],[B,.034,.022,'tN2']].forEach(([H,a,b,k])=>{const r=RT();q.material=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,blending:THREE.NoBlending,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:cab+H+fim.replace(/FA/g,f(a)).replace(/FB/g,f(b))});ren.setRenderTarget(r);ren.render(c,new THREE.Camera());q.material.dispose();U[k].value=r.texture});
 ren.setRenderTarget(ant);q.geometry.dispose()}
// ---------- shader
const vs=s=>'attribute float cv;varying float vCv;\n'+s.replace('#include <begin_vertex>','#include <begin_vertex>\n vCv=cv;');
function fs(s,tipo){const T=tec(tipo),fc=T.c;
 // as três luzes de direção passam por aqui: a sombra e a passagem de luz ganham cor conforme o tecido
 let L=THREE.ShaderChunk.lights_fragment_begin;const i0=L.indexOf('#if ( NUM_DIR_LIGHTS > 0 )'),i1=L.indexOf('#if ( NUM_RECT_AREA_LIGHTS');let M=L.slice(i0,i1);
 M=M.replace('getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );',`getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
  corL=directLight.color;esL=-1.;`)
 .replace('directLight.color *= all(',`if(LEESP&&receiveShadow&&vidro<.5)esL=espessura(directionalShadowMap[ i ],vDirectionalShadowCoord[ i ].xyz/vDirectionalShadowCoord[ i ].w);
  directLight.color *= all(`)
 .replace('RE_Direct( directLight, geometry, material, reflectedLight );','RE_Direct( directLight, geometry, material, reflectedLight );\n if(vidro<.5)reflectedLight.directDiffuse+=dispersa(directLight.direction,geometry.normal,geometryNormal,geometry.viewDir,directLight.color,corL,esL,corS,cvS,finoS);');
 L=L.slice(0,i0)+M.replace('LEESP',(RE?!/^(0|2|3|3.4|5)$/.test(tipo):/^(1|4|6|11|12)$/.test(tipo))?'true':'false')+L.slice(i1);
 // o detalhe fino antigo dá lugar aos mapas de normais
 s=s.replace('vec4 dX=texture2D(tRu,pD.zy),dY=texture2D(tRu,pD.xz),dZ=texture2D(tRu,pD.xy);','vec4 dX=vec4(.5),dY=dX,dZ=dX;');
 const rel=(movel?T.n.slice(0,1):T.n).map(([q,r,k],i)=>` gM+=${f(k)}*relevo(${q<2?'tN1':'tN2'},vPm*${f(r)}+${f(.17+i*.31)},wT,${q%2}.);`).join('\n');
 return `varying float vCv;uniform sampler2D tN1,tN2;
vec3 relevo(sampler2D t,vec3 q,vec3 w,float c){vec4 X=texture2D(t,q.zy),Y=texture2D(t,q.xz),Z=texture2D(t,q.xy);vec2 x=mix(X.rg,X.ba,c)-.50196,y=mix(Y.rg,Y.ba,c)-.50196,z=mix(Z.rg,Z.ba,c)-.50196;return w.x*vec3(0.,x.y,x.x)+w.y*vec3(y.x,0.,y.y)+w.z*vec3(z.x,z.y,0.);}
`+s.replace('void main() {',`
// centímetros de tecido entre a luz e este ponto, lidos no mapa de sombras
float espessura(sampler2D m,vec3 c){if(c.x<0.||c.y<0.||c.x>1.||c.y>1.)return -1.;float s=0.;vec2 e=vec2(.0016,-.0007);s+=max(0.,c.z-unpackRGBAToDepth(texture2D(m,c.xy+e)));s+=max(0.,c.z-unpackRGBAToDepth(texture2D(m,c.xy-e)));return s*.5*79.;}
vec3 dispersa(vec3 L,vec3 N,vec3 G,vec3 V,vec3 cs,vec3 c0,float es,vec3 cor,float cv,float fino){
 const vec3 W=${v3(T.w)};float ng=dot(G,L),nl=dot(N,L);vec3 w=W*cv,q=clamp((mix(vec3(nl),vec3(ng),vec3(.85,.55,.35))+w)/(1.+w),0.,1.);q*=q;
 float sh=clamp(max(cs.r,max(cs.g,cs.b))/max(1e-4,max(c0.r,max(c0.g,c0.b))),0.,1.);vec3 sc=pow(vec3(sh),mix(vec3(1.),vec3(.42,.85,1.),clamp(W.r*1.6,0.,1.)));
 vec3 pas=es<0.?vec3(.9):exp(-es/(W*1.5+.02)),ve=max(sc,pas);
 vec3 r=max(vec3(0.),q-saturate(nl))*vec3(1.,.70,.62)*ve+saturate(nl)*max(vec3(0.),sc-sh);
 // contraluz: só passa onde a peça é fina
 float at=pow(saturate(dot(V,-normalize(L+G*.35))),2.5),tr=saturate(.35-ng);vec3 fi=es<0.?vec3(fino):exp(-es/(W*2.2+.02));
 r+=${f(T.t)}*(tr*(.35+1.6*at)*fi*mix(vec3(1.),W/W.r,.8)+.35*at*W);
 return c0*cor*r;}
void main() {`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 gM=vec3(0.);
${rel}
 gM*=(ruF>.9?1.:.35+.65*ruF)*(1.-.6*oK);gM=mat3(viewMatrix)*gM;normal=normalize(normal-gM+dot(gM,normal)*normal);}`)
 .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 // arestas e cristas gastas ficam mais lisas; os recantos, mais baços
 float cvA=vCv>.002?clamp((vCv-.5)*2.,-1.,1.):0.;`)
 .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
 {float px=length(fwidth(vPm));material.specularRoughness=clamp(material.specularRoughness*(1.-.16*cvA)+.10*smoothstep(.02,.14,px),.05,1.);}
 #ifdef CLEARCOAT
 {float mo=smoothstep(.30,.72,man*.6+rug*.4);material.clearcoat*=(.30+.70*mo)*(1.-.85*oK);material.clearcoatRoughness=clamp(material.clearcoatRoughness*(1.55-.75*mo)+.12*(rug-.5),.06,1.);clearcoatNormal=normalize(mix(clearcoatNormal,normal,${f(fc?fc[2]:.5)}));}
 #endif
 vec3 corL=vec3(0.),corS=sssF*(1.-.75*oK)*pow(diffuseColor.rgb,vec3(.85,1.12,1.18));float esL=-1.,cvS=vCv>.002?mix(.55,1.35,smoothstep(-.1,.9,abs(cvA)*2.)):.9,finoS=${tipo==1?'smoothstep(7.0,7.9,abs(vPm.x))*smoothstep(-9.,-6.,vPm.y)*step(vPm.y,1.)':'.12'};`)
 .replace('#include <lights_fragment_begin>',L)}
// liga as peças ao material: só leva película húmida quem a tem, para não pesar nos outros
function poe(m,tipo){const T=tec(tipo),d=m.defines={STANDARD:'',REFLECTIVITY:''},u=m.uM={reflectivity:{value:T.r}};if(T.c){d.CLEARCOAT='';u.clearcoat={value:T.c[0]};u.clearcoatRoughness={value:T.c[1]}}}
// ---------- curvatura de cada ponto da malha: 0 = sem dados, 128 = plano, acima = crista, abaixo = recanto
function curva(g,P,I,forca=1){const N=g.attributes.normal.array,n=P.length/3;let S=new Float32Array(n),C=new Uint16Array(n);
 for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){const a=I[i+k],b=I[i+(k+1)%3],x=P[3*b]-P[3*a],y=P[3*b+1]-P[3*a+1],z=P[3*b+2]-P[3*a+2],l=x*x+y*y+z*z;if(l<1e-8)continue;const c=((N[3*b]-N[3*a])*x+(N[3*b+1]-N[3*a+1])*y+(N[3*b+2]-N[3*a+2])*z)/l;S[a]+=c;S[b]+=c;C[a]++;C[b]++}
 for(let i=0;i<n;i++)if(C[i])S[i]/=C[i];for(let v=0;v<2;v++){const R=S.slice(),K=new Float32Array(n).fill(1);for(let i=0;i<I.length;i+=3){const a=I[i],b=I[i+1],c=I[i+2],s=S[a]+S[b]+S[c];R[a]+=s;R[b]+=s;R[c]+=s;K[a]+=3;K[b]+=3;K[c]+=3}for(let i=0;i<n;i++)S[i]=R[i]/K[i]}
 const o=new Uint8Array(n);for(let i=0;i<n;i++)o[i]=Math.max(1,Math.min(255,Math.round(128+S[i]*forca*70)));g.setAttribute('cv',new THREE.BufferAttribute(o,1,true));return g}
// ---------- arestas boleadas
// normais suaves nas curvas e no boleado, com as faces grandes a mandar, para as faces planas ficarem planas
function suaviza(g,graus=48){const P=g.attributes.position.array,n=P.length/3,F=new Float32Array(n),N=new Float32Array(n*3),K=new Map(),ks=new Array(n),lim=Math.cos(graus*Math.PI/180);
 for(let i=0;i<n;i+=3){const a=3*i,ux=P[a+3]-P[a],uy=P[a+4]-P[a+1],uz=P[a+5]-P[a+2],vx=P[a+6]-P[a],vy=P[a+7]-P[a+1],vz=P[a+8]-P[a+2];F[i]=uy*vz-uz*vy;F[i+1]=uz*vx-ux*vz;F[i+2]=ux*vy-uy*vx}
 for(let i=0;i<n;i++){const k=Math.round(P[3*i]*4000)+','+Math.round(P[3*i+1]*4000)+','+Math.round(P[3*i+2]*4000);let l=K.get(k);if(!l)K.set(k,l=[]);l.push(i-i%3);ks[i]=l}
 for(let i=0;i<n;i++){const t=i-i%3,x=F[t],y=F[t+1],z=F[t+2],h=Math.hypot(x,y,z)||1;let a=0,b=0,c=0;for(const j of ks[i]){const X=F[j],Y=F[j+1],Z=F[j+2],H=Math.hypot(X,Y,Z);if(H&&(X*x+Y*y+Z*z)>=lim*H*h){a+=X;b+=Y;c+=Z}}const m=Math.hypot(a,b,c)||1;N[3*i]=a/m;N[3*i+1]=b/m;N[3*i+2]=c/m}
 g.setAttribute('normal',new THREE.BufferAttribute(N,3));return g}
function bloco(S,alt,b,seg=3){b=Math.min(b,alt*.45);return suaviza(new THREE.ExtrudeGeometry(S,{depth:alt-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:seg,curveSegments:24}).translate(0,0,b))}
// sólido de revolução aberto numa fatia, com os cantos do perfil e o bordo do corte boleados. Q = perfil fechado [raio, altura]
function revolucao(Q,a0,abre,b,tampa=true,n=140){const area=Q.reduce((s,p,i)=>{const q=Q[(i+1)%Q.length];return s+p[0]*q[1]-q[0]*p[1]},0);if(area<0)Q=Q.slice().reverse();
 const L=Q.filter((p,i)=>{const q=Q[(i+1)%Q.length];return Math.hypot(p[0]-q[0],p[1]-q[1])>1e-4}),un=(x,y)=>{const h=Math.hypot(x,y)||1;return [x/h,y/h]},R=[];
 L.forEach((p,i)=>{const o=L[(i+L.length-1)%L.length],q=L[(i+1)%L.length],u=un(o[0]-p[0],o[1]-p[1]),v=un(q[0]-p[0],q[1]-p[1]);if(p[0]<.02||u[0]*v[0]+u[1]*v[1]<-.8){R.push(p);return}const lo=Math.hypot(o[0]-p[0],o[1]-p[1]),lq=Math.hypot(q[0]-p[0],q[1]-p[1]),A=Math.min(b,lo*.45),B=Math.min(b,lq*.45);for(const t of [0,.25,.5,.75,1]){const x=(1-t)*(1-t),y=t*t;R.push([p[0]+u[0]*A*x+v[0]*B*y,p[1]+u[1]*A*x+v[1]*B*y])}});
 const m=R.length,No=R.map((p,i)=>{const o=R[(i+m-1)%m],q=R[(i+1)%m];const t=un(q[0]-o[0],q[1]-o[1]);return [-t[1],t[0]]}),P=[],I=[],lin=[];// normal para dentro do perfil
 const bo=tampa?[0,1,2,3]:[],faz=(d,ang)=>{lin.push(P.length/3);R.forEach((p,i)=>{const r=Math.max(0,p[0]+No[i][0]*d),y=p[1]+No[i][1]*d,a=ang(r);P.push(r*Math.sin(a),y,r*Math.cos(a))})};
 const rec=(r,t)=>Math.min(.25,t/Math.max(r,.05));for(const k of bo){const t=k/3*Math.PI/2;faz(b*(1-Math.sin(t)),r=>a0+rec(r,b*(1-Math.cos(t))))}for(let j=bo.length?1:0;j<=n-(bo.length?1:0);j++){const k=j/n;faz(0,r=>{const e=bo.length?rec(r,b):0;return a0+e+(abre-2*e)*k})}for(const k of bo.slice().reverse()){const t=k/3*Math.PI/2;faz(b*(1-Math.sin(t)),r=>a0+abre-rec(r,b*(1-Math.cos(t))))}
 for(let j=0;j<lin.length-1;j++)for(let i=0;i<m;i++){const a=lin[j]+i,q=lin[j]+(i+1)%m,c=lin[j+1]+i,d=lin[j+1]+(i+1)%m;I.push(a,c,q,q,c,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();if(!tampa)return g;
 // tampas do corte: planas, ligadas ao boleado
 const N=g.attributes.normal.array,PT=P.slice(),NT=Array.from(N);for(const [l,a,s] of [[0,a0,-1],[lin[lin.length-1],a0+abre,1]]){const nx=s*Math.cos(a),nz=-s*Math.sin(a),c=[];for(let i=0;i<m;i++){const k=l+i;c.push(new THREE.Vector2(R[i][0]+No[i][0]*b,R[i][1]+No[i][1]*b));NT[3*k]=nx;NT[3*k+1]=0;NT[3*k+2]=nz}for(const t of THREE.ShapeUtils.triangulateShape(c,[]))s<0?I.push(l+t[0],l+t[1],l+t[2]):I.push(l+t[0],l+t[2],l+t[1])}
 g.setAttribute('normal',new THREE.Float32BufferAttribute(NT,3));g.setIndex(I);return g}
// tecido das peças do olho e do ouvido
const NZ={2:' otemp omax ozig opariet mCon mCor fLpe fVom fInc fTfa fHam fStl fPdu ofront onasal fcriv oesf oocc mandib hioide cervic',1.2:' fSep fAla ctiroid ccrico traqueia discos gAri bDen bCem',0.5:' fEpi gCor gCun',4:' fKsu fKme fKin fEsf fSpf fPfm fTen fElv milohi gCrt gCap gCal gAtr gAob gTia bGgl bHgl bEgl bPgm bGhi bLsu bLin bTrv bVer pEsh pEst pTih pStl pLco temporalm mastig ptmed ptlat',8:' fNea fNnp I IX recor gNli gNle bNli pPbr pSim pNai qNio qNzi qNas qNcp qNpp qNpa qNpm mNma mNtp mNbu mNat',9:' fAea fAep fAsp fApm fAls fKie bVlp bAli pAcc pAts pFas pOcc pAup pSub pVja pVrm pPlp pAmx qAio qAas qApd qAcp mAai mAma mAtp mAbu mAup',12:' mLtm mLem mLst mAtm mCap fRaf fFfb fRpm fLsh gMth gLct gCon gQua gLvo',13:' dentes bInc bCan bPre bMol bEsm',11:' fCsu fCme fCin fMuc fVes fNas fOro fLar fRos fPmo fUvu fEso fTor fPsf fPgl fPfa fAde fTpa fTli fTtu fBul fUnc fHia fSfr fSes fSmx lingpost lingua adenohip gVoc gPve gVen gPae gPir bApx bSte bCeg bPci bPfu bPfi bPfo bFre bPfb bPsl bPrs bGen bPol bGsl bDpa bDsm'};
const PECA={};for(const [t,l] of Object.entries({1.2:'aAuri aMeat aTuba',2:'aMart aBigo aEstr aRoch aCapo aLami aProm aMast',4:'aTens aEsta',8:'aNcoc aNfac aNves aCord aNtim aGves oNerv',9:'aAci aVji aLaby aEstv oArte oVort',0.5:'oEscl aMemb aFlac aUtri aSacu',12:'aLigs aLige aLimb',10:'oCili aGesp aCorti aCint aCext oReti',7:'aCocl'}).map(([t,l])=>[t,l+(NZ[t]||'')]))l.split(' ').forEach(i=>PECA[i]=+t);
return {U,TEC,mapas,vs,fs,poe,curva,suaviza,bloco,revolucao,PECA}})();
