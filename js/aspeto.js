// ASPETO: pele com poros e rugas, lábios, olhos com córnea, fibras e tendões, suturas e díploe, vasos finos do córtex
window.ASPETO=(()=>{'use strict';const RE=!!(window.REALISTA&&REALISTA.on);
const H=Math.hypot,mx=Math.max,mn=Math.min,ss=(a,b,v)=>{v=mx(0,mn(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const movel=matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<760;
let sem=11;const al=()=>{sem=(sem*16807)%2147483647;return sem/2147483647};
// ---------- textura celular (repete sem costura): R = poros e pregas finas, G = favos do osso
const N=256,tx=new Uint8Array(N*N*4);{const f=26,px=[],py=[];for(let i=0;i<f*f;i++){px.push(al());py.push(al())}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N*f,y=j/N*f,a=x|0,b=y|0;let d1=9,d2=9;for(let m=-1;m<2;m++)for(let n=-1;n<2;n++){const c=(a+m+f)%f+f*((b+n+f)%f),d=H(a+m+px[c]-x,b+n+py[c]-y);if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}
  const q=4*(j*N+i);tx[q]=255*(.62*ss(.04,.34,d1)+.38*ss(0,.16,d2-d1));tx[q+1]=255*ss(.06,.3,d2-d1);tx[q+3]=255}}
const tPo=new THREE.DataTexture(tx,N,N,THREE.RGBAFormat);tPo.wrapS=tPo.wrapT=THREE.RepeatWrapping;tPo.magFilter=THREE.LinearFilter;tPo.minFilter=THREE.LinearMipmapLinearFilter;tPo.generateMipmaps=true;tPo.anisotropy=4;tPo.needsUpdate=true;
// uniformes comuns: pup = raio da pupila em mm
const U={tPo:{value:tPo},pup:{value:2.5},palp:{value:0}};
// ---------- shader. tipo: 1 pele, 2 osso, 3 calote e crânio, 4 músculo, 5 íris, 6 córtex, 7 substância branca, 8 nervos e feixes, 9 vasos, 10 núcleos, 11 glândulas, 12 dura-máter, 13 dentes
const vs=s=>'attribute float td;varying float vTd;\n'+s.replace('#include <begin_vertex>','#include <begin_vertex>\n vTd=td;');
const fs=s=>`varying float vTd;uniform float dis,pup,palp;uniform sampler2D tPo,tDt;
// três projeções misturadas pela orientação da superfície
vec4 tri(vec3 q,vec3 w){return texture2D(tDt,q.zy)*w.x+texture2D(tDt,q.xz)*w.y+texture2D(tDt,q.xy)*w.z;}
float eS(vec3 p,vec3 c,vec3 r){vec3 a=(p-c)/r;float k=length(a);return k*(k-1.)/max(1e-5,length(a/r));}
float mS(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float casco(vec3 p){return mS(eS(p,vec3(0.,-17.,17.),vec3(68.,88.5,61.5)),mS(eS(p,vec3(0.,-20.,-14.),vec3(69.5,50.,31.)),eS(p,vec3(0.,-62.,-36.),vec3(56.,37.,32.)),18.),18.);}
float sutura(vec3 p){float x=abs(p.x),y=p.y,z=p.z,s=9.;if(z<2.)return s;
 float g=1.5*sin(x*1.1+z*.5)+.9*sin(x*2.3+z*1.9)+.5*sin(x*5.3+z*4.1),k=1.5*sin(x*1.1+y*.6)+.9*sin(x*2.3+y*1.7)+.5*sin(x*5.3+y*3.4),l=z-.8*k-(24.-x*.72+(y+92.)*.1);
 s=min(s,abs(y+g-(12.-x*x*.0032+(z-60.)*.12))*.7);if(y<-60.)s=min(s,abs(l)*.6);
 if(y<12.&&z>30.&&!(y<-60.&&l<0.))s=min(s,abs(p.x-(1.2*sin(y*.9)+.8*sin(y*2.3)+.4*sin(y*5.1)))*.6);if(x>30.)s=min(s,abs(length(vec2((y+10.)/36.,(z+10.)/30.))-1.)*26.);return s;}
`+s.replace('#include <alphamap_fragment>',`#include <alphamap_fragment>
 float alt=0.,rgA=0.,rgV=.4,vSo=1.;vec3 mA=vec3(abs(vPm.x),vPm.z,vPm.y)*10.;
 if(dis>0.){float f=.55*clamp((95.-mA.z)/250.,0.,1.)+.45*clamp((rug-.5)*1.6+.5,0.,1.);if(f<dis*1.04)discard;diffuseColor.rgb*=1.-.55*smoothstep(.06,0.,f-dis*1.04);}
 ${RE?`if((abs(tipo-.4)<.05||abs(tipo-5.)<.05)&&vidro<.5){
  // olho: raminhos de vasos que vêm dos cantos, cantos rosados e sombra das pálpebras
  float lu=clamp((mA.x-32.3)/14.2,-1.,1.),lc=max(0.,1.-lu*lu),zc=-30.6+.9*lu+4.3*pow(lc,.8)*(1.+.12*lu),zb=-30.6+.9*lu-4.4*pow(lc,.9);vSo=mix(1.,(.30+.70*smoothstep(-.2,3.0,zc-mA.z))*(.72+.28*smoothstep(-.1,1.3,mA.z-zb))*(.55+.45*smoothstep(1.,.72,abs(lu))),palp);
  if(tipo<1.){float ri=length(vec2(mA.x-32.,mA.z+30.));vec2 pv=vec2(atan(mA.z+30.,abs(mA.x-32.))*.33+step(mA.x,32.)*.41,ri*.035);float w1=texture2D(tDt,pv*vec2(1.6,1.)).r,w2=texture2D(tDt,pv*vec2(3.7,2.3)+.3).r,qv=smoothstep(6.4,12.5,ri);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.80,.74),.55);diffuseColor.rgb*=mix(vec3(1.),vec3(1.,.70,.64),.55*qv);diffuseColor.rgb*=1.-vec3(.12,.72,.70)*clamp(w1*.8+w2*.45,0.,1.)*(.18+.82*qv);}
  diffuseColor.rgb*=vSo;}`:''}
 if(tipo>.5&&vidro<.5){float fw=length(fwidth(vPm)),pe=1.-smoothstep(.012,.045,fw);
 if(tipo<1.5){
  vec3 q=vPm*.5;float po=texture2D(tPo,q.zy).r*wT.x+texture2D(tPo,q.xz).r*wT.y+texture2D(tPo,q.xy).r*wT.z,lab=0.;
  #ifdef USE_COLOR
  lab=smoothstep(.80,.70,vColor.g/max(vColor.r,.01))*smoothstep(58.,62.,mA.y)*smoothstep(26.,23.,mA.x)*smoothstep(-98.,-95.,mA.z)*smoothstep(-75.,-78.,mA.z)*step(tipo,1.1);
  #endif
  float nz=exp(-dot((mA-vec3(8.,84.,-58.))/vec3(18.,22.,20.),(mA-vec3(8.,84.,-58.))/vec3(18.,22.,20.)));
  
  #ifndef LEV
  vec4 g1=tri(vPm*.17+.2,wT),g2=tri(vPm*.8+.6,wT);diffuseColor.rgb*=vec3(1.,.945,.95);diffuseColor.rgb*=mix(vec3(1.05,.975,.955),vec3(.965,1.01,1.015),g1.g);diffuseColor.rgb*=1.-.16*(1.-lab)*(1.-smoothstep(.03,.09,fw))*(1.-smoothstep(.06,.17,g2.a))*smoothstep(.55,.8,g1.g)*vec3(.7,1.,1.25);diffuseColor.rgb*=1.-.07*(1.-lab)*g2.r*vec3(.1,1.,.8);
  #endif
  diffuseColor.rgb*=1.-.10*pe*(1.-lab)*(1.-po)*(.6+nz);${RE?'diffuseColor.rgb*=vec3(1.,.955,1.02);':''}
  ${RE?`if(tipo<1.1){
   // cor viva: sangue nas bochechas, nariz e queixo, capilares, sardas, sinais e pregas cruzadas muito finas
   vec3 bo=(mA-vec3(44.,62.,-56.))/vec3(20.,30.,18.),qx=(mA-vec3(0.,72.,-100.))/vec3(16.,20.,12.);float ro=clamp(exp(-dot(bo,bo))+.8*nz+.45*exp(-dot(qx,qx)),0.,1.);
   vec4 h1=tri(vPm*.43+.37,wT),h2=tri(vPm*1.7+.11,wT),h3=tri(vPm*.09+.71,wT);
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.03,.86,.84),ro*(.45+.5*h1.g)*(1.-lab));
   diffuseColor.rgb*=1.-.22*ro*(1.-lab)*smoothstep(.35,.9,h1.r)*vec3(.15,1.,.85);
   diffuseColor.rgb*=1.-.20*(1.-lab)*(1.-smoothstep(.05,.13,h1.a))*smoothstep(.52,.72,h3.g)*vec3(.55,.9,1.15);
   diffuseColor.rgb*=1.-.06*(1.-smoothstep(.02,.07,fw))*(h2.g-.5)*vec3(.6,1.,1.1)*2.;}`:''}
  float lg=1.-smoothstep(.03,.10,fw);
  if(tipo<1.1){
  // rugas finas: testa, canto do olho, por baixo do olho, pescoço
  float zt=smoothstep(4.,14.,mA.z)*smoothstep(46.,34.,mA.z)*smoothstep(50.,28.,mA.x)*smoothstep(46.,58.,mA.y),st=mA.z+1.7*sin(mA.x*.085+.6)+5.*(man-.5);alt-=.010*lg*zt*pow(.5+.5*cos(st*.76),9.)*(.5+rug);
  vec2 co=vec2(55.-mA.y,mA.z+31.);float rc=length(co),ac=atan(co.y,co.x);alt-=.006*lg*smoothstep(2.,6.,rc)*smoothstep(19.,9.,rc)*step(0.,co.x)*smoothstep(1.,.6,abs(ac))*smoothstep(42.,46.,mA.x)*pow(.5+.5*cos(ac*15.+rug*2.),7.);
  float zo=smoothstep(-37.,-39.,mA.z)*smoothstep(-47.,-42.,mA.z)*smoothstep(17.,21.,mA.x)*smoothstep(47.,42.,mA.x)*smoothstep(50.,56.,mA.y);alt-=.004*lg*zo*pow(.5+.5*cos((mA.z+.02*(mA.x-32.)*(mA.x-32.)*-1.)*3.3+man*3.),5.);
  float zp=smoothstep(-112.,-120.,mA.z)*smoothstep(-172.,-160.,mA.z)*smoothstep(-20.,5.,mA.y);alt-=.014*lg*zp*pow(.5+.5*cos((mA.z-.004*mA.x*mA.x)*.42+(man-.5)*2.5),16.);
  // lábios: sulcos verticais e película húmida
  alt+=.0075*lab*(1.-smoothstep(.02,.06,fw))*pow(.5+.5*sin(mA.x*4.6+rug*3.),.6);}
  // zona T mais oleosa, bochechas e pescoço mais baços
  float ole=tipo<1.1?max(nz,exp(-dot((mA-vec3(0.,70.,10.))/vec3(30.,30.,26.),(mA-vec3(0.,70.,10.))/vec3(30.,30.,26.)))):.3;rgA=max(lab,.7);rgV=mix(mix(.60,.40,ole)+.20*(rug-.5)+.14*(1.-po),.24+.18*rug,lab);
 }else if(tipo<3.5){
  vec3 q=vPm*.33;float po=texture2D(tPo,q.zy).r*wT.x+texture2D(tPo,q.xz).r*wT.y+texture2D(tPo,q.xy).r*wT.z;
  // osso: manchas de periósteo, estrias finas e buracos nutritivos
  
  #ifndef LEV
  {vec4 g1=tri(vPm*.21+.1,wT),g2=tri(vPm*.62+.45,wT);float lg=1.-smoothstep(.03,.12,fw),bu=(1.-smoothstep(.04,.13,g1.a))*smoothstep(.50,.72,g1.g)*lg;diffuseColor.rgb*=mix(vec3(1.05,1.03,1.),vec3(.88,.80,.67),smoothstep(.30,.95,g1.g)*.75);diffuseColor.rgb*=1.+.13*(g2.g-.5)+.08*lg*(g2.b-.5);diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.27,.19),bu*.8);diffuseColor.rgb*=1.-.10*g1.r*vec3(.2,1.,.9);alt-=lg*.022*bu;rgA=.45;rgV=mix(.34,.74,g2.g);${RE?'float k1=tri(vPm*.10+.4,wT).g;diffuseColor.rgb*=mix(vec3(1.02,.99,.96),vec3(.86,.74,.58),clamp(smoothstep(.45,.95,k1)*.65+oK*.8,0.,1.));diffuseColor.rgb*=1.-.28*lg*smoothstep(.45,.95,tri(vPm*.8+.7,wT).r)*vec3(.3,.8,1.);':''}}
  #endif
  if(tipo>2.5){vec3 nb=normalize(vNm);float sr=4.+(mA.y+17.)*.07,cz=smoothstep(1.5,.7,abs(mA.z-sr))*smoothstep(.55,.8,abs(nb.y)),cx=step(mA.x,.4)*smoothstep(.85,.95,abs(nb.x)),c=max(cz,cx);
   if(c>.01){float t=(casco(mA)-2.8)/4.6,di=c*smoothstep(.20,.30,t)*smoothstep(.80,.70,t);vec3 w=vPm*.8+.1;float fv=cz>cx?texture2D(tPo,w.xz).g:texture2D(tPo,w.zy).g;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.20,.045,.03),vec3(.62,.36,.24),fv),di);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.12,c*(1.-di));alt+=.03*di*fv*(1.-smoothstep(.03,.09,fw));}
   if(tipo<3.2){float d=sutura(vec3(-vPm.x,vPm.z,vPm.y)*10.)+9.*c,la=max(.16,fw*7.);diffuseColor.rgb*=mix(vec3(.30,.19,.12),vec3(1.),smoothstep(la*.6,la*2.2,d));diffuseColor.rgb*=1.-.10*exp(-d*d*.12);alt+=(-.040*exp(-d*d*2.4)+.016*exp(-(d-1.9)*(d-1.9)*.8))*(1.-smoothstep(.05,.14,fw));}}
 }else if(tipo<4.5){
  float g1=texture2D(tRu,vec2(vTg.w*1.1+.3,dot(vPm,tW)*.02)).b;diffuseColor.rgb*=1.+fib*((g1-.5)*.75+(fT.b-.5)*.35);diffuseColor.rgb*=vec3(1.,.93,.92);alt+=.03*fib*(g1-.5);
  float t=clamp(vTd+(g1-.5)*.7*step(.02,vTd)*step(vTd,.98),0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.66,.53)*(.86+.34*fT.b),t);rgA=.8;rgV=mix(.42,.27,t);
  // feixes separados por perimísio claro, com fibras finas dentro de cada um
  
  #ifndef LEV
  if(fib>.02){float ao=dot(vPm,tW),lg=1.-smoothstep(.025,.10,fw);float f1=texture2D(tDt,vec2(vTg.w*1.9,ao*.07)).b,f2=texture2D(tDt,vec2(vTg.w*6.3+.37,ao*.19)).b,se=smoothstep(.36,.22,f1)*(1.-t);vec4 g1=texture2D(tDt,vec2(vTg.w*.9,ao*.36));diffuseColor.rgb*=1.+lg*(.55*(f1-.5)+.42*(f2-.5));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.42,.34),.40*se*lg);diffuseColor.rgb*=mix(vec3(1.08,.95,.92),vec3(.92,1.02,1.04),g1.g);alt+=lg*(.026*(f1-.5)+.012*(f2-.5));rgV+=.22*(g1.g-.5);
   ${RE?`// músculo vivo: vermelho mais escuro e desigual, película de fáscia, gordura entre feixes e vasos finos
   vec4 k1=tri(vPm*.16+.53,wT),k2=tri(vPm*.55+.21,wT);float fa=smoothstep(.45,1.1,k1.g+.5*(f1-.5))*(1.-t);
   diffuseColor.rgb*=mix(vec3(.90,.66,.64),vec3(.70,.46,.47),clamp(k2.g*1.1-.05,0.,1.)*(1.-t));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.55,.47),.20*fa);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.62,.34),.50*se*smoothstep(.55,.8,k2.g));
   diffuseColor.rgb*=1.-.55*(1.-t)*smoothstep(.45,.95,k2.r)*vec3(.35,1.,.85);rgV=mix(rgV*.82,.22,fa*.6);`:''}}
  #endif
  }else if(tipo<5.5){
  // íris vista através da córnea: o raio dobra à superfície e só pára 3 mm atrás
  vec3 V=normalize(vPm-cameraPosition),R=refract(V,normalize(vNm),.75);float t=max(0.,(6.52-vPm.z)/min(R.z,-.05));vec3 h=vPm+R*min(t,.9);
  vec2 q=vec2(abs(h.x)*10.-32.,h.y*10.+30.);float r=length(q),a=atan(q.y,q.x)/6.28318,rr=clamp((r-pup)/(5.9-pup),0.,1.),rs=length(vec2(mA.x-32.,mA.z+30.));
  float f1=texture2D(tRu,vec2(a*3.,rr*.035)).b,f2=texture2D(tRu,vec2(a*7.+.3,rr*.05+.4)).b,cp=smoothstep(.62,.72,texture2D(tRu,vec2(a*2.,rr*.22+.7)).b);
  vec3 c=diffuseColor.rgb*(.45+1.9*f1*f2+.5*(f1-.4));c=mix(c,c*vec3(1.9,1.45,.9),exp(-(rr-.24)*(rr-.24)*60.)*.8);c*=1.-.45*cp*(1.-rr);c*=1.-.72*smoothstep(.70,1.,rr);
  c*=smoothstep(pup-.12,pup+.22,r);c=mix(c,vec3(.0015),1.-smoothstep(pup-.1,pup+.12,r));diffuseColor.rgb=mix(c,vec3(.60,.52,.48),smoothstep(5.15,6.1,rs));rgA=1.;rgV=.045;
 }else{
  vec4 g1=tri(vPm*.30+.13,wT),g2=tri(vPm*1.05+.41,wT);float lg=1.-smoothstep(.03,.12,fw),tT=step(.25,dot(vTg.xyz,vTg.xyz));vec3 aT=tT>.5?normalize(vTg.xyz):vec3(0.,1.,0.);float ao=dot(vPm,aT);
  if(tipo<6.5){ // córtex: pia húmida com rede de capilares
   float v=max(g1.r,.6*g2.r*lg)*(1.-oK);diffuseColor.rgb*=mix(vec3(1.),vec3(.80,.46,.44),v*.62);diffuseColor.rgb*=mix(vec3(1.07,.97,.94),vec3(.94,1.02,1.04),g1.g);diffuseColor.rgb*=1.+.10*(g2.g-.5);alt+=lg*.004*v;rgA=.6;rgV=mix(.20,.52,g2.g);${RE?'{float pr=smoothstep(.2,.8,tri(vPm*.12+.6,wT).g);diffuseColor.rgb*=mix(vec3(1.03,.90,.87),vec3(1.,.96,.92),pr);diffuseColor.rgb*=1.-.25*smoothstep(.4,.95,tri(vPm*2.1+.3,wT).r)*lg*vec3(.1,1.,.9);}':''}
  }else if(tipo<7.5){ // substância branca: feixes de axónios
   float f1=tT>.5?texture2D(tDt,vec2(vTg.w*.42,ao*.07)).b:texture2D(tDt,vec2(vPm.z*.5,ao*.07)).b*wT.x+texture2D(tDt,vec2(vPm.x*.5,ao*.07)).b*wT.z+g1.g*wT.y,f2=tT>.5?texture2D(tDt,vec2(vTg.w*1.5+.3,ao*.2)).b:texture2D(tDt,vec2(vPm.z*1.7,ao*.2)).b*wT.x+texture2D(tDt,vec2(vPm.x*1.7,ao*.2)).b*wT.z+g2.g*wT.y;
   diffuseColor.rgb*=1.+.17*(f1-.5)+.17*lg*(f2-.5);diffuseColor.rgb*=mix(vec3(1.03,1.,.95),vec3(.97,.97,1.),g1.g);diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.58,.54),.45*g1.r*(1.-oK));alt+=lg*(.013*(f1-.5)+.009*(f2-.5));rgA=.6;rgV=mix(.26,.52,f2);
  }else if(tipo<8.5){ // nervos: fascículos e vasos do epineuro
   float f1=texture2D(tDt,vec2(vTg.w,ao*.05)).b,f2=texture2D(tDt,vec2(vTg.w*2.+.2,ao*.16)).b,v=texture2D(tDt,vec2(vTg.w,ao*.22)).r;diffuseColor.rgb*=1.+tT*lg*(.50*(f1-.5)+.30*(f2-.5));diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.50,.44),tT*lg*.40*v);alt+=tT*lg*(.012*(f1-.5)+.005*(f2-.5));rgA=.6;rgV=mix(.24,.50,f2);
  }else if(tipo<9.5){ // vasos: parede húmida com pregas
   float f1=texture2D(tDt,vec2(vTg.w,ao*.09)).b;diffuseColor.rgb*=1.+.22*(g2.g-.5)+tT*lg*.24*(f1-.5);diffuseColor.rgb*=mix(vec3(1.06,.96,.96),vec3(.93,1.04,1.04),g1.g);alt+=lg*tT*.005*(f1-.5);rgA=.75;rgV=mix(.16,.36,g2.g);
  }else if(tipo<10.5){ // núcleos: grão de células e feixes finos de mielina
   float gr=1.-smoothstep(.10,.34,g2.a),mi=smoothstep(.60,.80,g1.b);diffuseColor.rgb*=1.+.20*(g2.g-.5)+.10*(g1.g-.5);diffuseColor.rgb*=1.-.20*lg*gr;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.22,1.20,1.14)+.02,.55*mi);diffuseColor.rgb*=mix(vec3(1.),vec3(.88,.62,.60),.35*g1.r);alt-=lg*.006*gr;rgA=.55;rgV=mix(.34,.60,g2.g);
  }else if(tipo<11.5){ // glândulas: lóbulos
   float lo=tri(vPm*.13,wT).a,l2=tri(vPm*.36+.3,wT).a;float hh=lo*lo*.6+l2*l2*.4;diffuseColor.rgb*=1.12-.62*hh;diffuseColor.rgb*=mix(vec3(1.),vec3(.88,.50,.46),.35*g1.r);alt-=.10*lo*lo+.030*lg*l2*l2;rgA=.6;rgV=mix(.28,.5,g2.g);
  }else if(tipo<12.5){ // dura-máter: fibras cruzadas
   float f1=texture2D(tDt,vec2(vPm.z*.6+vPm.y*.25,vPm.y*.10-vPm.z*.03)).b*wT.x+texture2D(tDt,vec2(vPm.x*.6+vPm.z*.25,vPm.z*.10)).b*wT.y+texture2D(tDt,vec2(vPm.x*.6-vPm.y*.25,vPm.y*.10)).b*wT.z,f2=texture2D(tDt,vec2(vPm.y*.7-vPm.z*.3,vPm.z*.12)).b*wT.x+texture2D(tDt,vec2(vPm.z*.7-vPm.x*.3,vPm.x*.12)).b*wT.y+texture2D(tDt,vec2(vPm.y*.7+vPm.x*.3,vPm.x*.12)).b*wT.z,f=max(f1,f2);diffuseColor.rgb*=1.+.26*(f-.55);diffuseColor.rgb*=mix(vec3(1.),vec3(.84,.52,.50),.40*g1.r);alt+=lg*.014*(f-.5);rgA=.7;rgV=mix(.26,.50,f);
  }else{ // esmalte
   diffuseColor.rgb*=mix(vec3(1.02,1.01,1.),vec3(.96,.92,.82),g1.g);rgA=.9;rgV=.15+.10*g2.g;
  }
 }}`)
 .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,rgV,rgA);')
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 `)
 .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 ${RE?`if((abs(tipo-.4)<.05||abs(tipo-5.)<.05)&&vidro<.5){vec3 nO=normalize(vNormal),rO=reflect(-normalize(vViewPosition),nO);vec2 jn=abs(rO.xy-vec2(-.20,.26))-vec2(.085,.115);float bj=smoothstep(.03,-.02,max(jn.x,jn.y))*step(0.,rO.z);bj*=1.-.55*max(smoothstep(.014,.005,abs(rO.x+.20)),smoothstep(.014,.005,abs(rO.y-.26)));totalEmissiveRadiance+=vec3(1.,.98,.95)*bj*1.5+vec3(.75,.85,1.)*.10*smoothstep(.25,.0,length(rO.xy-vec2(.35,-.15)))*step(0.,rO.z);}`:''}
 if(tipo>.5&&(tipo<4.7||tipo>5.5)&&vidro<.5){vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),R1=cross(sY,normal),R2=cross(normal,sX);float fD=dot(sX,R1);normal=normalize(abs(fD)*normal-sign(fD)*(dFdx(alt)*R1+dFdy(alt)*R2));}`);
// ---------- fibras: w(x,y,z) cresce de fibra para fibra; a direção é a normal × gradiente de w. t = quanto é tendão
const MF={
 frontalm:[(x,y,z)=>x+z*.12,(x,y,z)=>ss(36,46,z)],aponev:[(x,y,z)=>x,()=>1],occipm:[x=>x,(x,y,z)=>ss(0,8,z)],
 orbolho:[(x,y,z)=>H((x-32)/1.2,z+30)*1.1,(x,y,z)=>ss(13,8,x)*.8],nasalm:[(x,y,z)=>z,(x,y,z)=>ss(4,1,x)],levlab:[x=>x,(x,y,z)=>ss(-50,-45,z)*.7],
 zigom:[(x,y,z)=>x*.75-z*.6,(x,y,z)=>ss(47,52,x)*.7],orboca:[(x,y,z)=>H(x/1.8,z+85.6)*1.4,(x,y,z)=>ss(23,28,x)*.6],depang:[x=>x,()=>0],mentm:[x=>x,()=>0],bucin:[(x,y,z)=>z,(x,y,z)=>ss(30,24,y)*.7],platism:[(x,y,z)=>x*.8+y*.5,()=>0],
 temporalm:[(x,y,z)=>Math.atan2(y-12,z+58)*46,(x,y,z)=>ss(-10,-34,z+Math.abs(y-12)*.5)],mastig:[(x,y,z)=>y-z*.32,(x,y,z)=>ss(-66,-50,z+4*Math.sin(y*.9))],ptmed:[(x,y,z)=>y*.95-z*.31,(x,y,z)=>ss(-84,-92,z)*.6],ptlat:[(x,y,z)=>z,(x,y,z)=>ss(45,51,x)*.8],
 ecm:[(x,y,z)=>x*.82+y*.57,(x,y,z)=>mx(ss(-74,-60,z)*.8,ss(-176,-190,z))],trapezio:[(x,y,z)=>x*.35+z*.94-.0009*mx(0,x-20)*(z+150),(x,y,z)=>mx(ss(13,5,x+5*ss(-120,-150,z)*-1)*.95,ss(118,150,x)*.7)],nuca:[x=>x*.98,(x,y,z)=>ss(-66,-60,z)*.6],
 infrah:[x=>x,(x,y,z)=>ss(-122,-118,z)*.6],digast:[(x,y,z)=>y>28?z:x*.88+y*.48,(x,y,z)=>ss(15,8,H(x-19,y-28,z+118))],milohi:[(x,y,z)=>y,(x,y,z)=>ss(4,1.4,x)*.9],
 escal:[(x,y,z)=>y*.9+x*.3,(x,y,z)=>ss(-182,-192,z)*.7],levesc:[(x,y,z)=>x*.8+y*.5,(x,y,z)=>ss(-188,-198,z)*.6],esplen:[(x,y,z)=>x*.8+z*.4,(x,y,z)=>ss(8,3,x)*.8],deltoid:[(x,y,z)=>Math.atan2(y+48,x-120)*52,(x,y,z)=>ss(-196,-188,z)*.6],omoh:[(x,y,z)=>z,(x,y,z)=>ss(12,5,H(x-42,z+168))]};
// tg e td por ponto da malha; P em unidades da cena, a = região de cada ponto
function musculo(g,P,nor,l,a){const n=P.length/3,T=new Float32Array(n*4),D=new Float32Array(n),e=.4;for(let i=0;i<n;i++){const F=MF[l[a[i]]];if(!F)continue;const x=-P[3*i]*10,y=P[3*i+2]*10,z=P[3*i+1]*10,w=F[0],w0=w(x,y,z),gx=-(w(x+e,y,z)-w0),gz=w(x,y+e,z)-w0,gy=w(x,y,z+e)-w0,a1=nor[3*i],b=nor[3*i+1],c=nor[3*i+2];let u=b*gz-c*gy,v=c*gx-a1*gz,t=a1*gy-b*gx;const L=H(u,v,t);if(L<e*.12){T[4*i+3]=w0/40;continue}T[4*i]=u/L;T[4*i+1]=v/L;T[4*i+2]=t/L;T[4*i+3]=w0/40;D[i]=F[1](x,y,z)}
 g.setAttribute('tg',new THREE.BufferAttribute(T,4));g.setAttribute('td',new THREE.BufferAttribute(D,1))}
// ---------- vasos finos do córtex: árvores de caminho mais curto sobre a malha, a preferir os sulcos
const AS=[[62,10,-4],[64,-6,6],[64,-22,14],[56,-42,24],[50,26,-6],[52,4,-20],[6,46,40],[6,12,66],[6,-30,70],[6,-66,52],[20,-98,0],[40,-62,-16]],VS=[[5,52,34],[5,34,50],[5,16,61],[5,-2,68],[5,-20,71],[5,-38,69],[5,-56,61],[5,-74,48],[5,-90,30],[50,-54,-14],[52,16,-12],[60,-20,-22]];
function vasos(G0,oc,nor){const {P,I,N:n}=G0,cn=new Uint32Array(n+1);for(let i=0;i<I.length;i++)cn[I[i]+1]+=2;for(let i=0;i<n;i++)cn[i+1]+=cn[i];const ad=new Uint32Array(cn[n]),at=cn.slice();for(let i=0;i<I.length;i+=3)for(let e=0;e<3;e++){const a=I[i+e];ad[at[a]++]=I[i+(e+1)%3];ad[at[a]++]=I[i+(e+2)%3]}
 const hil=G0.regs?G0.regs.indexOf('hilo'):-1,OC=i=>oc[i]/255,mau=i=>G0.r&&G0.r[i]==hil;
 const arv=(SR,alvos,raio,semente,pref)=>{sem=semente;const D=new Float32Array(n).fill(1e9),pa=new Int32Array(n).fill(-1),hp=[],hk=[];const push=(k,v)=>{let i=hp.length;hp.push(v);hk.push(k);while(i){const p=i-1>>1;if(hk[p]<=k)break;hp[i]=hp[p];hk[i]=hk[p];i=p}hp[i]=v;hk[i]=k},pop=()=>{const r=hp[0],v=hp.pop(),k=hk.pop(),m=hp.length;if(m){let i=0;for(;;){let c=2*i+1;if(c>=m)break;if(c+1<m&&hk[c+1]<hk[c])c++;if(hk[c]>=k)break;hp[i]=hp[c];hk[i]=hk[c];i=c}hp[i]=v;hk[i]=k}return r};
  const cu=new Float32Array(n);for(let i=0;i<n;i++){const o=OC(i);cu[i]=(mau(i)?30:1)*(1+pref*Math.abs(o-.45)*2.4+(o>.72?7:0))*(.75+.5*al())}
  for(const s of SR){let b=-1,m=1e9;for(let i=0;i<n;i++){if(OC(i)>.7)continue;const d=H(P[3*i]*10+s[0],P[3*i+2]*10-s[1],P[3*i+1]*10-s[2]);if(d<m){m=d;b=i}}D[b]=0;push(0,b)}
  const fe=new Uint8Array(n);while(hp.length){const v=pop();if(fe[v])continue;fe[v]=1;for(let q=cn[v];q<cn[v+1];q++){const w=ad[q];if(fe[w])continue;const c=D[v]+H(P[3*v]-P[3*w],P[3*v+1]-P[3*w+1],P[3*v+2]-P[3*w+2])*.5*(cu[v]+cu[w]);if(c<D[w]){D[w]=c;pa[w]=v;push(c,w)}}}
  const F=new Uint16Array(n),fo=[],gr=new Set();for(let t=0;t<alvos*14&&fo.length<alvos;t++){const i=al()*n|0;if(mau(i)||OC(i)>.6||D[i]>1e8)continue;const c=[0,1,2].map(e=>Math.round(P[3*i+e]/.62)).join();if(gr.has(c))continue;gr.add(c);fo.push(i);for(let v=i;v>=0;v=pa[v])F[v]++}
  fo.sort((a,b)=>D[b]-D[a]);const vi=new Uint8Array(n),pos=[],no=[],tg=[],ix=[];for(const f of fo){const C=[];let v=f;while(v>=0){C.push(v);if(vi[v])break;vi[v]=1;v=pa[v]}if(C.length<4)continue;
   let q=C.map(v=>{const r=raio*Math.pow(F[v],.36);return [P[3*v]+nor[3*v]*r*.75,P[3*v+1]+nor[3*v+1]*r*.75,P[3*v+2]+nor[3*v+2]*r*.75,r]});for(let it=0;it<3;it++)q=q.map((p,i)=>i&&i<q.length-1?p.map((x,e)=>.5*x+.25*(q[i-1][e]+q[i+1][e])):p);
   const A=RE?10:6,b0=pos.length/3;q.forEach((p,i)=>{const a=q[mx(0,i-1)],b=q[mn(q.length-1,i+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const L=H(...t)||1;t=t.map(x=>x/L);const N0=[nor[3*C[i]],nor[3*C[i]+1],nor[3*C[i]+2]];let B=[t[1]*N0[2]-t[2]*N0[1],t[2]*N0[0]-t[0]*N0[2],t[0]*N0[1]-t[1]*N0[0]];const bl=H(...B)||1;B=B.map(x=>x/bl);const K=[B[1]*t[2]-B[2]*t[1],B[2]*t[0]-B[0]*t[2],B[0]*t[1]-B[1]*t[0]],r=p[3]*(i?1:.4);
    for(let k=0;k<A;k++){const w=k/A*6.28318,c=Math.cos(w),s=Math.sin(w);for(let e=0;e<3;e++){const m=B[e]*c+K[e]*s;no.push(m);pos.push(p[e]+m*r)}}if(i<q.length-1)for(let k=0;k<A;k++){const x=b0+i*A+k,y=b0+i*A+(k+1)%A;ix.push(x,x+A,y,y,x+A,y+A)}})}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(Float32Array.from(pos),3));g.setAttribute('normal',new THREE.BufferAttribute(Float32Array.from(no),3));g.setIndex(new THREE.BufferAttribute(Uint32Array.from(ix),1));return g};
 return [arv(AS,RE?1100:movel?260:430,.0125,21,1.2),arv(VS,RE?640:movel?160:260,.017,77,1.6)]}
return {U,vs,fs,musculo,vasos,MF}})();
