// LARINGE: cartilagens, ligamentos, pregas e músculos intrínsecos. x negativo = direita, y = para cima, z = para a frente.
// Medidas escritas em cm (as cordas vocais ficam em y = 0) e aumentadas K vezes. Formas esquemáticas, feitas por código.
// Vistas: f cartilagens pela frente, t por trás, m músculos (sem a lâmina esquerda da tiroideia), c corte coronal visto por trás, a glote aberta e h glote fechada, vistas de cima.
window.LARINGE=function(o){'use strict';const {tuboG,junta,fina}=o,{V,forma,cp,el,jun,cad,curva,tubo}=FORMAS,K=3,H=fina?.036:.05;
const peca=(id,g,q={})=>o.peca(id,g.scale(K,K,K),{...q,a:q.a?q.a.map(v=>v*K):undefined});
const fundo=(g,c,v)=>o.fundo(g.scale(K,K,K),c,v);
const maxs=(a,b,k)=>-jun(-a,-b,k),lin=(x,a,b,u,v)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return u+(v-u)*t},mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const sdp=(P,z,y)=>{let d=1e9,s=1;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j],ex=b[0]-a[0],ey=b[1]-a[1],wx=z-a[0],wy=y-a[1],t=Math.max(0,Math.min(1,(wx*ex+wy*ey)/(ex*ex+ey*ey||1e-9))),X=wx-ex*t,Y=wy-ey*t;d=Math.min(d,X*X+Y*Y);const c=y>=a[1],e=y<b[1],g=ex*wy>ey*wx;if(c&&e&&g||!c&&!e&&!g)s=-s}return s*Math.sqrt(d)};
const E=p=>[-p[0],p[1],p[2]],lado=(P,s)=>s>0?P:P.map(E);
// folha: malha de uma função (u,v) em [0,1]
const folha=(f,n,m)=>{const P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)P.push(...f(i/n,j/m));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;I.push(a,b,a+1,a+1,b,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};
const em=(P,t)=>{const x=Math.min(P.length-1.0001,t*(P.length-1)),i=Math.floor(x);return mix(P[i],P[i+1],x-i)};
// músculo em fascículos: cada um vai da linha A à linha B, com a barriga empurrada por c
const feixe=(A,B,r,n,c=[0,0,0])=>junta(Array.from({length:n},(_,i)=>{const t=n>1?i/(n-1):.5,a=em(A,t),b=em(B,t),q=k=>mix(a,b,k).map((v,j)=>v+c[j]*Math.sin(Math.PI*k));return tubo([a,q(.3),q(.7),b],[r*.6,r,r,r*.5],{l:10,n:22})}));
const tb=(id,v,P,r,q={})=>peca(id,tubo(P,r,q),{v,...q}),fio=(id,v,P,r,q={})=>peca(id,tuboG(P.map(p=>V(p)),r),{v,...q});

// ---------- cartilagens
// lâmina da tiroideia: folha curva; o contorno está em [z, y]
const TC=[[0,2.12],[.42,1.72],[.95,1.1],[1.42,.35],[1.75,-.35],[1.9,-.95]],TP=[[2.3,.62],[2.12,.95],[1.75,1.3],[1.1,1.42],[.2,1.3],[-.5,1.4],[-.92,1.45],[-.95,.4],[-.88,-.7],[-.72,-1.2],[-.3,-1.02],[.35,-1.2],[1.2,-1.05],[2.3,-1.0]];
const tiro=(s,corta)=>forma((x,y,z)=>{const X=x*s;let d=9;for(let i=0;i<5;i++)d=Math.min(d,cp(X,0,z,[TC[i][0],0,TC[i][1]],[TC[i+1][0],0,TC[i+1][1]],.105));if(X<0)d=Math.max(d,Math.hypot(X,z-2.12)-.105);
 d=maxs(d,sdp(TP,z,y),.07);d=jun(d,cad(X,y,z,[[1.86,1.25,-.88],[1.98,1.9,-.98],[2.02,2.5,-1.0]],[.13,.1,.08],.05),.14);d=jun(d,cad(X,y,z,[[1.84,-1.0,-.78],[1.6,-1.45,-.6],[1.36,-1.78,-.42]],[.14,.11,.1],.05),.14);
 d=jun(d,cad(X,y,z,[[1.86,.95,-.55],[1.5,.1,.38],[1.42,-.85,.6]],[.03,.05,.03],.05),.12);return corta?Math.max(d,corta-z):Math.max(d,-X-.002)},s>0?[-.12,-2,-1.25]:[-2.25,-2,-1.25],s>0?[2.25,2.7,2.4]:[.12,2.7,2.4],H);
// cricoide: anel baixo à frente e placa alta atrás
const cri=corta=>forma((x,y,z)=>{const r=Math.hypot(x/1.02,(z-.42)/1.1),t=Math.max(0,Math.min(1,(1.52-z)/2.1)),k=t*t*(3-2*t),topo=-1.42+1.08*k,fund=-1.98-.42*k;let d=Math.abs(r-1.02)-.13-.05*k;d=maxs(d,Math.max(y-topo-.0*x,fund-y),.1);
 if(z<0)d=jun(d,cp(x,y,z,[0,-.55,-.82],[0,-1.9,-.86],.05),.12);d=jun(d,el(Math.abs(x),y,z,[1.18,-1.75,-.22],[.12,.17,.17]),.08);return corta?Math.max(d,corta-z):d},[-1.4,-2.65,-1.1],[1.4,-.1,1.85],H);
// aritenoide: ab = 1 com a glote aberta, 0 com ela fechada. Devolve os pontos principais do lado esquerdo
const ari=ab=>{const vx=.012+.458*ab,b=[.5+.1*ab,-.27,-.5];return {b,pv:[vx,0,.42],pm:[1.0-.02*ab,-.22,-.62-.16*ab],ap:[.26+.16*ab,.72,-.62],co:[.18+.16*ab,.92,-.72]}};
const arit=(s,A)=>forma((x,y,z)=>{const X=x*s;let d=cad(X,y,z,[A.b,mix(A.b,A.ap,.55),A.ap],[.25,.16,.075],.1);d=jun(d,cad(X,y,z,[A.b,mix(A.b,A.pv,.5),A.pv],[.2,.12,.045],.08),.16);d=jun(d,cp(X,y,z,A.b,A.pm,.2,.11),.16);return Math.max(d,-.42-y)},s>0?[-.1,-.6,-1.1]:[-1.3,-.6,-1.1],s>0?[1.3,1,.6]:[.1,1,.6],fina?.022:.03);
const corn=(s,A)=>tubo(lado([A.ap,mix(A.ap,A.co,.6),[A.co[0]-.05,A.co[1]+.02,A.co[2]-.05]],s),[.075,.075,.045],{l:14});
const AB=ari(1),FE=ari(0),ME=ari(.55);
// epiglote: folha côncava para trás, presa ao ângulo da tiroideia
const epi=(dob=0)=>{const L=t=>[0,.42+2.75*t,1.82-.95*t+.32*Math.sin(t*3.1)-.42*t*t*t+dob*t*t],sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},W=t=>(.09+.83*sm(t/.62))*(t>.62?Math.sqrt(Math.max(0,1-((t-.62)/.38)**2)):1);
 const g=folha((v,u)=>{const t=1-Math.pow(1-v,1.7),l=L(t),a=L(Math.min(1,t+.01)),b=L(Math.max(0,t-.01)),d=Math.hypot(a[1]-b[1],a[2]-b[2]),n=[(a[2]-b[2])/d,-(a[1]-b[1])/d],w=W(t),q=u*6.28319,c=Math.cos(q),s=Math.sin(q),x=w*Math.sign(c)*Math.pow(Math.abs(c),.8),e=.075*Math.min(1,.12+w*2.2)*s;return [x,l[1]-n[0]*e,l[2]-n[1]*e-.36*x*x*(1-.25*t)]},90,64);return g};
const HI=[[-2.15,3.35,-.95],[-1.95,3.2,.2],[-1.25,3.05,1.55],[0,3.0,2.05],[1.25,3.05,1.55],[1.95,3.2,.2],[2.15,3.35,-.95]];
const hio=corta=>forma((x,y,z)=>{let d=cad(x,y,z,HI,[.13,.11,.16,.2,.16,.11,.13],.12);d=jun(d,el(x,y,z,[0,3.02,2.0],[.95,.3,.2]),.15);d=jun(d,cp(Math.abs(x),y,z,[1.12,3.12,1.6],[1.2,3.5,1.35],.08,.05),.08);return corta?Math.max(d,corta-z):d},[-2.4,2.6,-1.2],[2.4,3.7,2.35],H);

for(const s of [1,-1]){peca('ctiroid',tiro(s),{v:s<0?'ftm':'ft',a:s<0?[-1.6,.95,-.1]:[1.5,.75,.2],...(s>0?{}:{})})}
peca('ccrico',cri(),{v:'ftm',a:[.55,-1.75,1.35]});peca('hioide',hio(),{v:'ftm',a:[-1.3,3.1,1.6]});peca('fEpi',epi(),{v:'ftm',a:[0,2.7,.95]});
for(const s of [1,-1]){peca('gAri',arit(s,ME),{v:'tm',a:[s*.6,.2,-.6]});peca('gCor',corn(s,ME),{v:'tm',a:[s*.25,.9,-.75]})}
// traqueia: anéis abertos atrás, com a membrana por trás
{const an=[];for(let i=0;i<5;i++){const y=-2.72-.42*i,P=[];for(let k=0;k<=20;k++){const a=-2.35+4.7*k/20;P.push([Math.sin(a)*1.02,y,.38+Math.cos(a)*1.05])}an.push(tubo(P,.135,{l:12,n:60}))}peca('traqueia',junta(an),{v:'ftm',a:[.7,-3.5,1.15]});
 fundo(folha((u,v)=>{const a=u*6.2832;return [Math.sin(a)*.95,-2.2-2.4*v,.38+Math.cos(a)*(Math.cos(a)<-.7?.86:.97)]},60,10),'#d79c90','ftm')}

// ---------- ligamentos e membranas
{const top=u=>{const a=(u-.5)*2,t=Math.abs(a),p=em([[0,.72,2.14],[.42,1.18,1.74],[.95,1.4,1.12],[1.42,1.3,.36],[1.75,1.38,-.35],[1.98,1.9,-.96]],t);return [Math.sign(a)*p[0],p[1],p[2]]},hi=u=>{const a=(u-.5)*2,p=em([[0,2.88,2.02],[.62,2.88,1.85],[1.22,2.94,1.5],[1.68,3.02,.75],[1.95,3.1,.1],[2.12,3.22,-.9]],Math.abs(a));return [Math.sign(a)*p[0],p[1],p[2]]};
 peca('gMth',folha((u,v)=>{const p=mix(top(u),hi(u),v);p[2]-=.1*Math.sin(v*3.14);return p},60,14),{v:'f',s:2,op:.62,a:[.55,2.1,1.85]});
 for(const s of [1,-1])tb('gMth','ft',[[s*2.02,2.45,-1.0],[s*2.1,2.85,-1.0],[s*2.14,3.3,-.95]],.05,{a:[s*2.1,2.9,-1]})}
peca('gLct',folha((u,v)=>{const a=(u-.5)*2,w=.42+.2*(1-v);return [a*w,-1.5+.55*v,1.62+.42*v-.28*a*a*(1-v*.4)]},18,10),{v:'f',s:2,a:[0,-1.25,1.85]});
// cone elástico
const con=(A,s,z0=-9)=>folha((u,v)=>{const z=1.85-1.43*u,x=lin(z,1.9,.42,.04,A.pv[0]),a=.35+1.35*u,q=[Math.sin(a)*.92*(u*.25+.75),-1.56+.46*u,.42+Math.cos(a)*1.02],p=mix([x,0,z],q,v),k=Math.sin(v*3.14)*.12;return [s*(p[0]-k*.7),p[1]-k,Math.max(z0,p[2])]},22,14);
peca('gCon',junta([con(ME,1),con(ME,-1)]),{v:'m',s:2,op:.85,a:[.5,-.75,1.05]});

// ---------- músculos intrínsecos
for(const s of [1,-1]){const L=(id,v,A,B,r,n,c,a)=>peca(id,feixe(lado(A,s),lado(B,s),r,n,c&&[c[0]*s,c[1],c[2]]),{v,a:[a[0]*s,a[1],a[2]]});
 // cricotiroideu: do arco da cricoide ao bordo inferior e ao corno inferior da tiroideia
 L('gCrt','f',[[.22,-1.68,1.66],[.5,-1.72,1.56],[.82,-1.75,1.3],[1.05,-1.78,1.0]],[[.42,-1.02,1.86],[.95,-1.08,1.28],[1.36,-1.12,.55],[1.52,-1.5,-.35]],.1,10,[.06,0,.06],[.8,-1.4,1.55]);
 // cricoaritenoideu posterior: da placa da cricoide ao processo muscular
 L('gCap','t'+(s>0?'m':''),[[.12,-.75,-.92],[.16,-1.2,-.94],[.24,-1.7,-.93],[.55,-2.05,-.82],[.85,-2.0,-.62]],[[.84,-.14,-.78],[.9,-.17,-.8],[.96,-.21,-.8],[1.02,-.25,-.76],[1.05,-.28,-.7]],.095,13,[.02,0,-.07],[.62,-1.05,-.98]);
 if(s>0){L('gCal','m',[[1.1,-1.02,.1],[1.1,-1.16,.45],[1.0,-1.28,.85]],[[1.02,-.12,-.55],[1.02,-.2,-.5],[1.02,-.28,-.46]],.085,7,[.05,.03,0],[1.12,-.78,.2]);
  L('gTia','m',[[.12,.42,1.92],[.14,.2,1.95],[.14,0,1.95],[.14,-.25,1.93],[.14,-.5,1.9]],[[.5,.42,-.5],[.56,.27,-.5],[.62,.12,-.5],[.7,0,-.5],[.78,-.1,-.5]],.1,10,[.2,0,0],[.65,.1,.85]);
  L('gAob','m',[[.42,.75,-.62],[.44,.72,-.55]],[[.78,2.0,.75],[.8,1.75,.85]],.05,4,[.12,.05,0],[.72,1.5,.1])}}
// aritenoideu transverso e oblíquo
peca('gAtr',feixe([[-.74,-.12,-.7],[-.6,.1,-.7],[-.49,.32,-.7],[-.4,.52,-.69]],[[.74,-.12,-.7],[.6,.1,-.7],[.49,.32,-.7],[.4,.52,-.69]],.09,8,[0,0,-.1]),{v:'tm',a:[0,.1,-.9]});
for(const s of [1,-1])peca('gAob',feixe(lado([[.98,-.2,-.86],[.95,-.08,-.88]],s),lado([[-.42,.62,-.76],[-.38,.72,-.74]],s),.05,3,[0,0,s>0?-.2:-.12]),{v:'tm',a:[s*.45,.2,-1.05]});
// aryepiglottic: continuação do oblíquo na vista por trás
for(const s of [1,-1])peca('gAob',feixe(lado([[.42,.75,-.64],[.44,.72,-.56]],s),lado([[.78,2.0,.7],[.8,1.75,.8]],s),.042,3,[.12*s,.05,0]),{v:'t',a:[s*.72,1.5,.1]});

// ---------- nervos
for(const s of [1,-1]){fio('gNle','f',lado([[2.75,3.9,-.9],[2.6,2.4,-.55],[2.2,.6,-.1],[1.72,-.85,.45],[1.35,-1.3,1.0]],s),.04,{a:[s*2.4,1.5,-.35]});
 fio('gNli','f',lado([[2.75,3.9,-.9],[2.62,3.1,-.5],[2.2,2.45,.05],[1.72,2.2,.3],[1.4,2.05,.35]],s),.045,{a:[s*2.45,2.85,-.3]});
 fio('recor','t'+(s>0?'m':''),lado([[1.05,-4.5,-.75],[1.12,-3.2,-.78],[1.3,-2.2,-.72],[1.42,-1.55,-.62],[1.25,-.85,-.55],[1.1,-.45,-.55]],s),.05,{a:[s*1.15,-3.0,-.8]});fio('recor','f',lado([[1.25,-4.5,-.6],[1.3,-3.2,-.62],[1.42,-2.2,-.62]],s),.05,{a:[s*1.28,-3.4,-.6]})}

// ---------- corte coronal, visto por trás: tudo o que está à frente do plano z = Z0
{const Z0=.95,Z1=1.85,zi=x=>{for(let i=1;i<TC.length;i++)if(x<=TC[i][0])return lin(x,TC[i-1][0],TC[i][0],TC[i-1][1],TC[i][1])-.25;return -1},cx=(z,k)=>lin(z,1.95,.42,.03,k);
 for(const s of [1,-1])peca('ctiroid',tiro(s,Z0),{v:'c',a:[s*1.13,.7,Z0]});peca('ccrico',cri(Z0),{v:'c',a:[-1.0,-1.72,Z0]});peca('hioide',hio(Z0),{v:'c',a:[1.75,3.1,Z0]});peca('fEpi',epi(),{v:'c',a:[0,2.6,.7]});
 // contornos em [x a partir do bordo livre, y]
 const VO=[[.0,.0],[.05,.07],[.3,.1],[.62,.12],[.72,-.2],[.72,-.7],[.72,-1.3],[.6,-1.45],[.48,-1.0],[.28,-.45],[.08,-.13]],VE=[[.1,.36],[.12,.5],[.24,.72],[.36,1.1],[.42,1.75],[.6,1.8],[.68,1.2],[.66,.75],[.62,.45],[.45,.3],[.2,.29]];
 const solido=(P,s,z0,d=0,k=.3)=>forma((x,y,z)=>maxs(sdp(P,x*s-cx(z,k),y)+d,Math.max(z0-z,z-Z1,(z-zi(Math.max(0,x*s)))*.7),.03),[s>0?-.05:-1.35,-1.6,z0-.1],[s>0?1.35:.05,1.95,Z1+.1],fina?.028:.038);
 for(const s of [1,-1]){peca('gVoc',solido(VO,s,Z0),{v:'c',c:'#ecd9cc',a:[s*.36,-.42,Z0]});peca('gPve',solido(VE,s,Z0),{v:'c',a:[s*.42,.45,Z0]});
  peca('gTia',solido([[.13,.03],[.3,.06],[.58,.08],[.66,-.2],[.62,-.6],[.45,-.62],[.27,-.3],[.14,-.1]],s,Z0-.035),{v:'c',a:[s*.62,-.25,Z0-.04]});
  peca('gLvo',solido([[.03,.0],[.07,.04],[.13,.03],[.13,-.09],[.07,-.08]],s,Z0-.045),{v:'c',a:[s*.21,-.02,Z0-.05]});
  peca('gCon',solido([[.08,-.09],[.14,-.12],[.3,-.42],[.5,-.95],[.62,-1.42],[.57,-1.42],[.45,-.97],[.25,-.45]],s,Z0-.04),{v:'c',a:[s*.62,-.95,Z0-.05]});
  peca('gQua',solido([[.17,.4],[.22,.42],[.32,.7],[.45,1.1],[.5,1.7],[.46,1.7],[.41,1.12],[.28,.74]],s,Z0-.04),{v:'c',a:[s*.62,1.35,Z0-.05]});
  // ventrículo: a parede do fundo da fenda
  peca('gVen',folha((u,v)=>{const z=Z0+.01+(Z1-Z0-.05)*u,a=v*3.14,b=cx(z,.3);return [s*(b+.16+.5*Math.sin(a)),.205-.1*Math.cos(a)*(1-.1*u),Math.min(z,zi(b+.16+.5*Math.sin(a))-.02)]},14,16),{v:'c',s:2,a:[s*.68,.2,Z0]})
 }
 // mucosa da parede da frente, gordura ao lado do ventrículo e traqueia
 fundo(folha((u,v)=>{const y=-4.6+6.1*v,a=(u-.5)*2;if(y<-1.3)return [Math.sin(a*.95)*.9,y,.4+Math.cos(a*.95)*.95];const w=y<0?lin(y,-1.3,-.2,.74,.2):y<.3?.3:lin(y,.3,1.5,.7,.92),k=lin(y,-1.3,-.9,1,0);return [a*w,y,(y<.2?lin(y,-1.3,.2,1.5,1.84):y<.8?lin(y,.2,.8,1.84,1.6):1.6)-(.3*k+.12)*a*a]},30,90),'#d99088','c');
 for(const s of [1,-1]){fundo(solido([[.58,.06],[.58,.36],[.72,.5],[.95,.5],[.95,-.1],[.72,-.1]],s,Z0+.02),'#e3c98f','c');fundo(folha((u,v)=>[s*(.05+.9*u),.02+.4*v,Math.max(Z0+.02,zi(.05+.9*u)-.01)],16,4),'#9c4f5e','c')}
 {const an=[];for(let i=0;i<5;i++){const P=[];for(let k=0;k<=14;k++){const a=-.98+1.96*k/14;P.push([Math.sin(a)*1.02,-2.72-.42*i,.38+Math.cos(a)*1.05])}an.push(tubo(P,.135,{l:12,n:40}))}peca('traqueia',junta(an),{v:'c',a:[.88,-3.15,Z0]})}}

// ---------- glote vista de cima, aberta (a) e fechada (h)
for(const [v,ab] of [['a',1],['h',0]]){const A=ari(ab),z1=-.42,W=z=>z>.42?lin(z,1.9,.42,.012,A.pv[0]):z>-.1?lin(z,.42,-.1,A.pv[0],A.pv[0]*.92+.0):A.pv[0]*.92*Math.sqrt(Math.max(0,1-((-.1-z)/.42)**2));
 const pb=[[0,0],[.05,.07],[.25,.1],[.42,.06],[.46,-.5],[.5,-1.35],[.4,-1.3],[.3,-.8],[.18,-.35],[.05,-.12]];
 const pv=[[0,0],[.05,.07],[.3,.1],[.68,.1],[.76,-.3],[.8,-1.35],[.62,-1.4],[.4,-.8],[.2,-.35],[.05,-.12]];
 for(const s of [1,-1]){
  peca('gVoc',forma((x,y,z)=>maxs(sdp(pv,x*s-W(z),y),Math.max(.36-z,z-1.92),.03),[s>0?-.05:-1.6,-1.6,.28],[s>0?1.6:.05,.25,2.02],fina?.028:.038),{v,c:'#f1e8dd',a:[s*(.1+.18*ab),.1,1.05]});
  // parte de trás: mucosa sobre a aritenoide
  fundo(forma((x,y,z)=>maxs(sdp(pb,x*s-W(z),y)-.015,Math.max(-.46-z,z-.4),.05),[s>0?-.05:-1.7,-1.6,-.75],[s>0?1.7:.05,.25,.5],.045),'#e0a096',v);
  // prega vestibular: mais acima e mais afastada do meio
  const w2=z=>.12+W(Math.max(z,.42))*.95+.1*(1.9-z);
  peca('gPve',folha((u,k)=>{const z=1.86-2.15*u,P=[[.36,.27],[.2,.27],[.05,.33],[0,.43],[.06,.56],[.2,.72],[.3,.95]],t=k*(P.length-1),i=Math.min(P.length-2,Math.floor(t)),q=mix(P[i],P[i+1],(t-i)*(t-i)*(3-2*(t-i))),f=Math.sin(Math.min(1,u*5+.12)*1.57),r=Math.max(0,(u-.72)/.28),h=.3*r*r;return [s*(w2(z)-.06*Math.sin(u*3.14)+q[0]*f*(1-.6*r)+h*.3),q[1]+.1*Math.sin(k*3.14)*f*(1-r),z+h*.6]},50,42),{v,s:2,c:'#d3727a',a:[s*(w2(.9)+.08),.55,.9]});
  // prega ariepiglótica: do bordo da epiglote ao vértice da aritenoide
  const R=curva([[.9,2.2,1.3],[1.0,1.95,.72],[.93,1.5,.08],[.72+.06*ab,1.18,-.3],[A.co[0]+.08,1.02,-.6],[0,.76,-.64]],40),R0=curva([[.32,.95,1.72],[w2(.9)+.2,.84,.9],[w2(.2)+.2,.82,.2],[w2(-.1)+.16,.72,-.12],[A.co[0]+.02,.6,-.42],[0,.4,-.5]],40),R1=curva([[1.1,1.7,1.45],[1.27,1.1,.65],[1.22,.6,.0],[1.08,.3,-.45],[.75,.15,-.85],[0,.1,-.98]],40);
  peca('gPae',folha((u,k)=>{const i=Math.min(40,Math.round(u*40)),a=R0[i],b=R[i],c=R1[i],n=.11*Math.min(1,(40-i)/7);if(k<.4)return lado([mix(a,[b[0]-n*.6,b[1]-.08,b[2]],k/.4)],s)[0];if(k>.6)return lado([mix([b[0]+n*.8,b[1]-.08,b[2]-.05],c,(k-.6)/.4)],s)[0];const t=(k-.4)/.2,g=Math.sin(t*3.1416);return lado([[b[0]-n*.6+n*1.4*t,b[1]-.08+.12*g,b[2]-.05*t]],s)[0]},40,40),{v,s:2,a:[s*1.0,1.75,.4]});
  // tubérculos da corniculada e da cuneiforme, dentro da prega
  peca('gCor',new THREE.SphereGeometry(1,24,18).scale(.12,.11,.13).translate(s*(A.co[0]+.08),1.0,-.61),{v,c:'#d58f86',a:[s*(A.co[0]+.06),1.17,-.6]});
  peca('gCun',new THREE.SphereGeometry(1,24,18).scale(.115,.12,.17).translate(s*(.75+.06*ab),1.175,-.26),{v,c:'#d58f86',a:[s*(.78+.05*ab),1.42,-.24]});
  // recesso piriforme: a calha entre a prega e a parede da faringe
  const Q=curva([[1.2,2.3,2.1],[1.8,2.25,1.1],[2.02,2.1,.0],[1.85,2.0,-.75],[1.2,1.95,-1.35],[0,1.95,-1.55]],40),F0=curva([[1.1,1.75,1.95],[1.55,.85,.85],[1.62,.1,.0],[1.45,-.3,-.55],[.9,-.55,-1.08],[0,-.6,-1.25]],40);
  const cal=(u,k)=>{const i=Math.min(40,Math.round(u*40)),a=R1[i],b=F0[i],c=Q[i];const p=k<.4?mix(a,b,Math.sin(k/.4*1.5708)):mix(b,c,1-Math.cos((k-.4)/.6*1.5708));return lado([p],s)[0]};
  peca('gPir',folha((u,k)=>cal(u*.66,k),27,30),{v,s:2,a:[s*1.55,.35,.15]});fundo(folha((u,k)=>cal(.65+u*.35,k),16,30),'#c07872',v)}
 // base da língua, à frente da epiglote
 fundo(forma((x,y,z)=>Math.max(el(x,y,z,[0,1.7,3.05],[2.1,1.15,1.15]),z-3.1),[-2.2,.5,1.5],[2.2,3,3.2],.06),'#d38a88',v);fundo(folha((u,k)=>{const a=u*6.2832;return [Math.sin(a)*k,-4.3,.42+Math.cos(a)*k]},30,2),'#3b1f27',v);
 // epiglote com a sua mucosa, traqueia ao fundo e rima
 peca('fEpi',epi(.3),{v,c:'#e8b89a',a:[0,3.05,1.2]});
 fundo(folha((u,k)=>{const a=u*6.2832;return [Math.sin(a)*.98,-1.2-3.2*k,.42+Math.cos(a)*1.0]},60,30),'#d79c90',v);{const an=[];for(let i=0;i<5;i++){const P=[];for(let k=0;k<=20;k++){const a=-2.35+4.7*k/20;P.push([Math.sin(a)*.95,-2.4-.42*i,.42+Math.cos(a)*.97])}an.push(tubo(P,.08,{l:10,n:60}))}peca('traqueia',junta(an),{v:ab?v:'-',a:[0,-2.4,1.3]})}
 fundo(folha((u,k)=>[(u-.5)*(.9+.7*k),-.02+1.5*k,1.95-.13*k],8,12),'#c97a76',v);
 {const P=[],I=[],n=40;for(let i=0;i<=n;i++){const z=1.88-2.38*i/n,w=Math.max(.004,W(z)-.01);P.push(-w,-.06,z,w,-.06,z)}for(let i=0;i<n;i++){const a=2*i;I.push(a,a+1,a+2,a+1,a+3,a+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();peca('gRim',g,{v,s:2,op:.35,a:[0,-.03,ab?.2:.75]})}}
};
