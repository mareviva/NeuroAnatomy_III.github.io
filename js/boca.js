// CAVIDADE ORAL: língua, dentes e glândulas salivares. x negativo = direita, y = para cima, z = para a frente.
// Medidas em cm (o plano em que os dentes se tocam fica em y = 0), aumentadas K vezes. Formas esquemáticas, feitas por código.
// Vistas: l dorso da língua visto de cima, b face inferior e pavimento, m músculos vistos da esquerda, c corte coronal, d arcadas, e molar em corte, g glândulas salivares.
window.BOCA=function(o){'use strict';const {tuboG,junta,fina}=o,{V,forma,cp,el,jun,cad,curva,tubo}=FORMAS,K=3,H=fina?.042:.058;
const peca=(id,g,q={})=>o.peca(id,g.scale(K,K,K),{...q,a:q.a?q.a.map(v=>v*K):undefined}),fundo=(g,c,v)=>o.fundo(g.scale(K,K,K),c,v);
const maxs=(a,b,k)=>-jun(-a,-b,k),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lin=(x,a,b,u,v)=>u+(v-u)*cl((x-a)/(b-a)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const sdp=(P,z,y)=>{let d=1e9,s=1;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j],ex=b[0]-a[0],ey=b[1]-a[1],wx=z-a[0],wy=y-a[1],t=cl((wx*ex+wy*ey)/(ex*ex+ey*ey||1e-9)),X=wx-ex*t,Y=wy-ey*t;d=Math.min(d,X*X+Y*Y);const c=y>=a[1],e=y<b[1],g=ex*wy>ey*wx;if(c&&e&&g||!c&&!e&&!g)s=-s}return s*Math.sqrt(d)};
const lado=(P,s)=>s>0?P:P.map(p=>[-p[0],p[1],p[2]]);
const folha=(f,n,m)=>{const P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)P.push(...f(i/n,j/m));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;I.push(a,b,a+1,a+1,b,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g};
const em=(P,t)=>{const x=Math.min(P.length-1.0001,t*(P.length-1)),i=Math.floor(x);return mix(P[i],P[i+1],x-i)};
const feixe=(A,B,r,n,c=[0,0,0])=>junta(Array.from({length:n},(_,i)=>{const t=n>1?i/(n-1):.5,a=em(A,t),b=em(B,t),q=k=>mix(a,b,k).map((v,j)=>v+c[j]*Math.sin(Math.PI*k));return tubo([a,q(.3),q(.7),b],[r*.6,r,r,r*.5],{l:10,n:22})}));
const fio=(id,v,P,r,q={})=>peca(id,tuboG(P.map(p=>V(p)),r),{v,...q}),bola=(p,r)=>new THREE.SphereGeometry(1,20,14).scale(...(r.length?r:[r,r,r])).translate(...p);
let sem=7;const acaso=()=>(sem=(sem*16807)%2147483647)/2147483647;

// ---------- língua: corpo à volta de uma linha média. L = [y, z, meia largura, meia espessura], do ápex à raiz
const lingua=L=>{const c=new THREE.CatmullRomCurve3(L.map(p=>V([0,p[0],p[1]])),false,'centripetal'),d=new THREE.CatmullRomCurve3(L.map(p=>V([p[2],p[3],0])),false,'catmullrom'),N=44,Q=[];for(let i=0;i<=N;i++){const p=c.getPoint(i/N),w=d.getPoint(i/N);Q.push([p.y,p.z,w.x,w.y])}
 const em2=(y,z)=>{let m=1e9,r;for(let i=0;i<N;i++){const a=Q[i],b=Q[i+1],ey=b[0]-a[0],ez=b[1]-a[1],q=((y-a[0])*ey+(z-a[1])*ez)/(ey*ey+ez*ez),t=cl(q),D=Math.hypot(y-a[0]-ey*t,z-a[1]-ez*t);if(D<m){m=D;const l=Math.hypot(ey,ez),fora=i==0&&q<0?-q*l:i==N-1&&q>1?(q-1)*l:0,dn=((y-a[0])*-ez+(z-a[1])*ey)/l;r=[a[2]+(b[2]-a[2])*t,a[3]+(b[3]-a[3])*t,dn,fora,(i+t)/N]}}return r};
 const f=(x,y,z)=>{const [w,h,dn,fo]=em2(y,z),e=Math.pow(Math.abs(x)/w,2.5)+Math.pow(Math.abs(dn)/h,2.2)+Math.pow(fo/(w*.75),2.2);return (Math.pow(e,1/2.35)-1)*Math.min(w,h)+(dn<0==(L[0][1]>L[L.length-1][1])?0:0)};
 // ponto da superfície: sai da linha média em t, à distância x do meio, para o lado de cima (s = 1) ou de baixo (s = -1)
 const pt=(x,t,s=1,g=f)=>{const i=cl(t*N,0,N-.001),k=Math.floor(i),a=Q[k],b=Q[k+1],u=i-k,y=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u,l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*s,(b[0]-a[0])/l*s];let A=0,B=2.5;for(let j=0;j<22;j++){const m=(A+B)/2;g(x,y+n[0]*m,z+n[1]*m)<0?A=m:B=m}const p=[x,y+n[0]*A,z+n[1]*A],e=.02,G=[0,1,2].map(j=>{const q=[...p],r=[...p];q[j]+=e;r[j]-=e;return g(...q)-g(...r)}),h=Math.hypot(...G)||1;return {p,n:G.map(v=>v/h)}};
 return {f,pt,larg:t=>Q[Math.round(cl(t)*N)][2]}};
const sai=(q,k)=>q.p.map((v,i)=>v+q.n[i]*k),vira=(g,q,k=0)=>g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(V([0,1,0]),V(q.n)))).translate(...sai(q,k));

// ---------- dentes. Tipos: i incisivo, c canino, p pré-molar, m molar
// [tipo, largura (mesiodistal), profundidade (vestibulolingual), altura da coroa, raiz, número de raízes]
const SUP=[['i',.85,.7,1.02,1.3,1],['i',.65,.6,.92,1.3,1],['c',.76,.8,1.05,1.7,1],['p',.7,.9,.85,1.35,2],['p',.68,.9,.82,1.35,1],['m',1.02,1.12,.78,1.25,3],['m',.94,1.1,.74,1.15,3],['m',.84,1.0,.68,1.05,3]];
const INF=[['i',.53,.6,.9,1.2,1],['i',.58,.63,.93,1.35,1],['c',.7,.76,1.06,1.55,1],['p',.7,.76,.86,1.35,1],['p',.72,.82,.82,1.4,1],['m',1.12,1.05,.78,1.35,2],['m',1.05,1.02,.74,1.25,2],['m',1.0,.96,.7,1.05,2]];
const raizes=(T,sup)=>{const [t,m,b,,r,n]=T;if(n==3)return [[-.26*m,.26*b,-.36*m,.36*b,.2],[.26*m,.26*b,.34*m,.34*b,.19],[0,-.26*b,0,-.5*b,.24]].map(q=>[...q,r]);if(n==2)return (sup?[[0,.24*b,0,.3*b,.2],[0,-.24*b,0,-.3*b,.2]]:[[-.26*m,0,-.36*m,0,.23],[.26*m,0,.38*m,0,.22]]).map(q=>[...q,r]);return [[0,0,.03,0,.36*Math.min(m,b*.9),r]]};
const dente=(T,sup)=>{const [t,m,b,h]=T,R=raizes(T,sup),p=t=='m'?3.6:t=='p'?2.7:2.4;
 const topo=(x,n)=>t=='i'?h-.05*Math.abs(x/m)**2:t=='c'?h-.85*Math.abs(x)-.25*Math.abs(n):t=='p'?h-.17+.2*Math.exp(-(((n-.24*b)/.17)**2)-(x/.24)**2)+.16*Math.exp(-(((n+.24*b)/.17)**2)-(x/.24)**2)-.05*Math.exp(-((n/.06)**2)):
  h-.18+[[-.25,.25],[.25,.25],[-.25,-.25],[.25,-.25]].reduce((s,q)=>s+.2*Math.exp(-(((x-q[0]*m)/(.19*m))**2)-(((n-q[1]*b)/(.19*b))**2)),0)-.06*Math.exp(-((n/.055)**2))-.05*Math.exp(-(((x+.02)/.05)**2));
 return (x,y,n)=>{const k=cl(y/h),A=m*(t=='i'?lin(k,0,.75,.36,.49):t=='c'?lin(k,0,.5,.38,.49):lin(k,0,.55,.4,.495)),B=b*(t=='i'?lin(k,0,1,.47,.09):t=='c'?lin(k,0,1,.48,.2):lin(k,0,.45,.44,.5)*(1-.16*k*k)),n0=t=='i'||t=='c'?n-.05*b*k:n;
  let d=(Math.pow(Math.pow(Math.abs(x)/A,p)+Math.pow(Math.abs(n0)/B,p),1/p)-1)*Math.min(A,B);d=maxs(maxs(d,y-topo(x,n),t=='i'?.05:.1),-y-.12,.12);let r=9;for(const q of R)r=jun(r,cad(x,y,n,[[q[0]*.8,.02,q[1]*.8],[q[0]*1.1,-q[5]*.45,q[1]*1.1],[q[2],-q[5],q[3]]],[q[4]*1.12,q[4]*.86,q[4]*.3],.05),.1);
  if(R.length>1)r=jun(r,el(x,y,n,[0,-.02,0],[.42*m,.24,.42*b]),.1);return jun(d,r,.09)}};
const gDente=(T,sup)=>{const f=dente(T,sup),a=T[1]*.5+.12,b=T[2]*.62+.12;return forma(f,[-a,-T[4]-.12,-b],[a,T[3]+.12,b],fina?.03:.042)};
const gCoroa=(T,sup)=>{const f=dente(T,sup),a=T[1]*.5+.1,b=T[2]*.6+.1;return forma((x,y,z)=>maxs(f(x,y,z),-y-.12,.05),[-a,-.3,-b],[a,T[3]+.1,b],.045)};
const ARC=curva([[0,0,2.9],[.92,0,2.74],[1.72,0,2.2],[2.28,0,1.4],[2.64,0,.5],[2.9,0,-.6],[3.04,0,-1.7],[3.06,0,-2.95]],160),AC=[0];for(let i=1;i<ARC.length;i++)AC.push(AC[i-1]+Math.hypot(ARC[i][0]-ARC[i-1][0],ARC[i][2]-ARC[i-1][2]));
const noArco=(s,k)=>{let i=1;while(i<AC.length-1&&AC[i]*k<s)i++;const a=ARC[i-1],b=ARC[i],t=(s/k-AC[i-1])/(AC[i]-AC[i-1]),l=Math.hypot(b[0]-a[0],b[2]-a[2]);return {x:(a[0]+(b[0]-a[0])*t)*k,z:(a[2]+(b[2]-a[2])*t)*k,m:[(b[0]-a[0])/l,(b[2]-a[2])/l]}};
const KA={s:1,i:.955},DG={};
// lista de dentes já no sítio: {t, s, g}. cerv: altura do colo
const poeDentes=(sup,co)=>{const TT=sup?SUP:INF,k=sup?KA.s:KA.i,L=[];let s=0;TT.forEach((T,i)=>{s+=T[1]/2;const q=noArco(s,k),g0=co?gCoroa(T,sup):DG[(sup?'s':'i')+i]||(DG[(sup?'s':'i')+i]=gDente(T,sup));s+=T[1]/2;for(const l of [1,-1]){const m=V([l*q.m[0],0,q.m[1]]),n=V([-l*q.m[1],0,q.m[0]]).multiplyScalar(1);if(n.x*l*q.x+n.z*q.z<0)n.negate();const y=V([0,sup?-1:1,0]),X=y.clone().cross(n);const M=new THREE.Matrix4().makeBasis(X,y,n).setPosition(l*q.x,sup?T[3]:-T[3],q.z);L.push({i,t:T[0],l,p:[l*q.x,sup?T[3]*.5:-T[3]*.5,q.z],n:n.toArray(),g:g0.clone().applyMatrix4(M)})}});return L};
const lim=TT=>{const L=[0];TT.forEach(T=>L.push(L[L.length-1]+T[1]));return L};
// gengiva: faixa ao longo da arcada, com o bordo recortado à volta de cada dente
const gengiva=sup=>{const k=sup?KA.s:KA.i,TT=sup?SUP:INF,LI=lim(TT),n=ARC.length-1,sg=sup?-1:1;return forma((x,Y,z)=>{const y=Y*sg,X=Math.abs(x);let m=1e9,s=0;for(let i=0;i<=n;i+=2){const q=ARC[i],D=(X-q[0]*k)**2+(z-q[2]*k)**2;if(D<m){m=D;s=AC[i]*k}}m=Math.sqrt(m);let i=0;while(i<7&&s>LI[i+1])i++;const T=TT[i],u=cl((s-LI[i])/(LI[i+1]-LI[i])*2-1,-1,1),cv=-T[3]+.03+.2*u*u,dif=cl((cv-y)/.5),w=.32+T[2]*.12+.16*dif;return maxs(maxs(m-w,y-cv,.14),-2.15-y,.2)},sup?[-3.8,.3,-3.7]:[-3.7,-2.3,-3.6],sup?[3.8,2.3,3.6]:[3.7,-.3,3.5],fina?.055:.075)};
const DI=poeDentes(false),DS=poeDentes(true),gI=gengiva(false),gS=gengiva(true),todos=L=>junta(L.map(q=>q.g.clone()));

// ---------- dorso da língua, vista de cima. A língua está estendida, para se ver também o terço posterior
{const S=lingua([[-.3,2.3,.62,.25],[-.2,1.6,1.12,.45],[0,.5,1.5,.7],[.12,-.9,1.85,.9],[.05,-2.3,2.02,1.0],[-.3,-3.5,2.05,1.05],[-1.0,-4.6,1.9,1.05],[-1.9,-5.5,1.6,.95]]),ZS=-2.95,vz=x=>ZS+.55*Math.abs(x);
 const L=(x,y,z)=>{let d=S.f(x,y,z);if(y>-.6)d+=.085*Math.exp(-((x/.09)**2))*lin(z,-3,-2.6,0,1)*lin(z,1.6,2.2,1,0)+.1*Math.exp(-(((z-vz(x))/.07)**2))*lin(Math.abs(x),1.7,2,1,0);d+=.22*Math.exp(-((x*x+(z-ZS)**2)/.012));return d+(z<vz(x)-.1?.025*Math.sin(x*6)*Math.sin(z*7):0)};
 const pt=(x,z0)=>{let a=0,b=1;for(let j=0;j<16;j++){const m=(a+b)/2;S.pt(x,m).p[2]>z0?a=m:b=m}return S.pt(x,a,1,L)};
 peca('lingua',forma((x,y,z)=>maxs(L(x,y,z),vz(x)-z,.03),[-2.2,-1.2,-3.1],[2.2,1.3,2.9],H),{v:'l',a:[.55,.85,.4]});
 peca('lingpost',forma((x,y,z)=>maxs(L(x,y,z),z-vz(x),.03),[-2.2,-3.1,-6.6],[2.2,1.2,-1.8],H),{v:'l',a:[-1.0,.55,-4.0]});
 peca('bApx',forma((x,y,z)=>Math.max(L(x,y,z)-.012,1.62-z+.12*x*x),[-1.2,-.8,1.4],[1.2,.5,2.9],H*.7),{v:'l',c:'#e58f91',a:[0,.1,2.35]});
 for(const s of [1,-1]){const P=[];for(let i=0;i<=12;i++){const x=s*(.1+1.6*i/12);P.push(sai(pt(x,vz(x)),-.02))}peca('bSte',tubo(P,.05,{n:40,l:8}),{v:'l',c:'#a8495a',a:[...sai(pt(s*1.35,vz(1.35)),.1)]})}
 {const q=pt(0,ZS);peca('bCeg',bola(sai(q,.03),[.13,.05,.13]),{v:'l',c:'#7a2f42',a:sai(q,.12)})}
 // papilas circunvaladas: 9, em V, logo à frente do sulco terminal
 const cv=[];for(let i=-4;i<=4;i++){const x=i*.36,q=pt(x,vz(x)+.24);cv.push(vira(new THREE.CylinderGeometry(.1,.08,.1,20,1),q,.02),vira(new THREE.SphereGeometry(1,18,10).scale(.1,.035,.1),q,.07),vira(new THREE.TorusGeometry(.145,.032,8,24).rotateX(Math.PI/2),q,.02))}
 peca('bPci',junta(cv),{v:'l',a:sai(pt(.72,vz(.72)+.24),.12)});
 const fg=[];for(let i=0;i<120;i++){const t=acaso(),z=lin(t,0,1,-1.9,2.15),W=S.larg((2.3-z)/7.8*1.02),r=acaso(),x=(acaso()<.5?1:-1)*W*(i<78?.7+.24*r:.12+.6*r);const q=pt(x,z);if(q.n[1]<.15)continue;fg.push(vira(new THREE.SphereGeometry(1,12,8).scale(.05,.045,.05),q,.02))}
 peca('bPfu',junta(fg),{v:'l',a:sai(pt(1.1,.55),.12)});
 const ff=[];for(let z=-2.35;z<2.35;z+=.135)for(let x=-1.75;x<1.76;x+=.105){const X=x+(acaso()-.5)*.05,Z=z+.55*Math.abs(x)*(z<1?1:0)+(acaso()-.5)*.05;if(Z>2.4||Math.abs(X)<.09)continue;const W=S.larg((2.3-Z)/7.8*1.02);if(Math.abs(X)>W*.88)continue;ff.push(vira(new THREE.ConeGeometry(.03,.1,5,1),pt(X,Z),.03))}
 peca('bPfi',junta(ff),{v:'l',a:sai(pt(-.75,.9),.14)});
 for(const s of [1,-1]){const F=[];for(let i=0;i<5;i++){const z=-1.72+.17*i,P=[];for(let k=0;k<=6;k++){const y=.42-.75*k/6;let a=0,b=3;for(let j=0;j<18;j++){const m=(a+b)/2;L(s*m,y,z)<0?a=m:b=m}P.push([s*(a+.015),y,z-.05*k/6])}F.push(tubo(P,.055,{n:16,l:8}))}peca('bPfo',junta(F),{v:'l',a:[s*2.08,.35,-1.35]})}
 // amígdala lingual: relevos no terço posterior
 const tl=[];for(let i=0;i<75;i++){const z=-3.55-1.9*acaso(),x=(acaso()*2-1)*1.5,q=pt(x,z);if(z>vz(x)-.35)continue;const r=.1+.07*acaso();tl.push(vira(new THREE.SphereGeometry(1,14,9).scale(r,r*.42,r),q,0))}peca('fTli',junta(tl),{v:'l',c:'#cc7f92',a:sai(pt(.85,-4.3),.15)});
 // arcos, amígdalas palatinas e epiglote
 for(const s of [1,-1]){peca('fPgl',tubo(lado([[1.95,.1,-2.05],[2.35,.75,-2.35],[2.5,1.5,-2.75],[2.2,2.2,-3.05]],s),[.2,.17,.16,.14]),{v:'l',a:[s*2.45,1.3,-2.6]});peca('fTpa',forma((x,y,z)=>el(x*s,y,z,[2.5,.55,-3.35],[.36,.72,.5])+.035*Math.sin(x*17)*Math.sin(y*15)*Math.sin(z*16),s>0?[2,-.4,-4]:[-3,-.4,-4],s>0?[3,1.4,-2.7]:[-2,1.4,-2.7],.045),{v:'l',a:[s*2.5,1.1,-3.4]})}
 peca('fEpi',folha((u,v)=>{const a=(u-.5)*2,w=1.15*Math.sqrt(1-Math.pow(1-v,2)*.75)*(v>.7?Math.sqrt(Math.max(0,1-((v-.7)/.3)**2)):1);return [a*w,-1.9+2.35*v,-6.25-.55*v-.3*a*a]},40,30),{v:'l',s:2,c:'#e3b48f',a:[0,.35,-6.8]});
 peca('dentes',todos(DI),{v:'l',c:'#f3eee0',a:[2.6,0,.3]});peca('bGen',gI.clone(),{v:'l',a:[-3.05,-.95,-1.2]})}

// ---------- face inferior da língua, levantada, e pavimento da boca
{const S=lingua([[2.15,-.12,.9,.22],[1.75,-.02,1.16,.36],[1.1,0,1.42,.5],[.25,-.25,1.7,.66],[-.5,-1.1,1.85,.85],[-1.0,-2.6,1.8,.9]]);
 const fr=(x,y)=>{let z=2.6;while(z>-3&&S.f(x,y,z)>0)z-=.02;const p=[x,y,z],e=.02,G=[0,1,2].map(j=>{const a=[...p],b=[...p];a[j]+=e;b[j]-=e;return S.f(...a)-S.f(...b)}),h=Math.hypot(...G);return {p,n:G.map(v=>v/h)}};
 peca('lingua',forma((x,y,z)=>S.f(x,y,z)+.05*Math.exp(-((x/.07)**2))*(z>0?1:0),[-2,-2.1,-3.8],[2,2.9,1],H),{v:'b',a:[.75,2.05,.25]});
 const chao=(x,z)=>-.82-.12*Math.exp(-((x/.5)**2))+.05*Math.abs(x);
 fundo(folha((u,v)=>{const a=u*Math.PI,q=noArco(cl(Math.abs(u-.5)*2)*6.2,KA.i*.86),s=u<.5?-1:1,p=mix([0,0,-1.4],[s*q.x,0,q.z],v);return [p[0],chao(p[0],p[2])-.15*v**8,p[2]]},70,24),'#d98b88','b');
 // freio: prega fina, no meio, da face inferior ao pavimento
 peca('bFre',folha((u,v)=>{const y=lin(u,0,1,1.45,-.86),z=fr(0,Math.max(y,-.1)).p[2],f=lin(Math.sqrt(u),0,1,z+.02,1.5);return [(.035+.16*Math.max(0,u-.72)+.1*Math.max(0,.3-u))*Math.sin(v*6.28),y,z-.1+(f-z+.1)*Math.sin(Math.min(v,1-v)*3.1416)]},30,24),{v:'b',s:2,a:[0,.35,.95]});
 for(const s of [1,-1]){
  const vP=[];for(let i=0;i<=10;i++){const y=lin(i,0,10,1.9,-.45),q=fr(s*(.2+.2*Math.sin(i/10*2.2)),y);vP.push(sai(q,.015))}peca('bVlp',tubo(vP,[.03,.05,.06,.06],{n:50,l:12}),{v:'b',a:sai(fr(s*.38,.75),.12)});
  const fP=[],fr2=[];for(let i=0;i<=22;i++){const y=lin(i,0,22,1.75,-.25),x=s*(.42+.62*Math.sin(i/22*1.5)),q=fr(x,y);fP.push(sai(q,.03));if(i%2)fr2.push(vira(new THREE.ConeGeometry(.045,.2,7,1),{p:q.p,n:[q.n[0]+s*.5,q.n[1]-.35,q.n[2]].map((v,_,a)=>v/Math.hypot(...a))},.09))}peca('bPfb',junta([tubo(fP,.05,{n:50,l:10}),...fr2]),{v:'b',a:sai(fr(s*.98,.35),.15)});
  peca('bPrs',tubo(lado([[.26,-.86,1.72],[.62,-.72,1.5],[1.12,-.68,.95],[1.5,-.72,.2],[1.68,-.85,-.55]],s),[.07,.14,.17,.15,.07],{n:50}),{v:'b',a:[s*1.2,-.5,.85]});
  peca('bPsl',bola([s*.14,-.86,1.76],[.13,.12,.14]),{v:'b',a:[s*.14,-.7,1.85]});fundo(bola([s*.14,-.765,1.83],[.032,.02,.032]),'#6b2734','b');
  for(let i=0;i<5;i++){const p=em(lado([[.62,-.585,1.52],[1.12,-.515,.98],[1.5,-.575,.22]],s),i/4.01);fundo(bola(p,[.024,.014,.024]),'#6b2734','b')}}
 peca('dentes',todos(DI),{v:'b',c:'#f3eee0',a:[-2.3,-.1,1.2]});peca('bGen',gI.clone(),{v:'b',a:[2.35,-1.1,1.55]})}

// ---------- mandíbula, hioide e milo-hioideu
const MB=[[0,2.72],[.9,2.58],[1.68,2.1],[2.22,1.32],[2.58,.4],[2.84,-.6],[3.08,-1.7],[3.34,-2.95]],RM=[[-2.75,-1.1],[-2.75,.2],[-2.9,1.9],[-3.2,3.05],[-3.6,2.45],[-4.05,2.05],[-4.5,2.55],[-4.75,3.2],[-5.2,3.25],[-5.35,2.8],[-5.12,1.6],[-4.95,-.8],[-4.75,-2.6],[-4.05,-3.7],[-2.8,-3.75],[-2.0,-3.6],[-2.2,-1.6]];
const mandib=(s,soMeio)=>forma((x,y,z)=>{const X=x*s;let m=9;for(let i=0;i<7;i++)m=Math.min(m,cp(Math.abs(X),0,z,[MB[i][0],0,MB[i][1]],[MB[i+1][0],0,MB[i+1][1]],0));let d=maxs(m-.42-.06*Math.sin((y+1)*1.4),Math.abs(y+2.42)-1.36,.35);
 const x0=3.22+.42*(-2.4-z),r=maxs(sdp(RM,z,y)+.05,Math.abs(X-x0)-.26,.2);d=jun(d,r,.35);d=jun(d,el(Math.abs(X),y,z,[.35,-3.35,3.05],[.6,.42,.28]),.3);d=jun(d,el(Math.abs(X),y,z,[.12,-2.95,2.28],[.09,.13,.12]),.08);return soMeio?Math.max(d,-X):Math.max(d,-X-.002)},s>0?[-.1,-4,-5.6]:[-4.9,-4,-5.6],s>0?[4.9,3.5,3.6]:[.1,3.5,3.6],H*1.35);
const HI=[[-2.15,-4.2,-4.7],[-1.95,-4.35,-3.5],[-1.2,-4.6,-2.1],[0,-4.7,-1.65],[1.2,-4.6,-2.1],[1.95,-4.35,-3.5],[2.15,-4.2,-4.7]];
const hio=()=>forma((x,y,z)=>{let d=cad(x,y,z,HI,[.13,.11,.17,.22,.17,.11,.13],.12);d=jun(d,el(x,y,z,[0,-4.7,-1.72],[.95,.3,.2]),.15);return jun(d,cp(Math.abs(x),y,z,[1.12,-4.52,-2.15],[1.25,-4.1,-2.4],.08,.05),.08)},[-2.4,-5.1,-5],[2.4,-3.9,-1.35],H);
const milo=s=>folha((u,v)=>{const q=em([[.15,-2.95,2.25],[1.1,-2.75,1.95],[1.85,-2.45,1.2],[2.3,-2.15,.2],[2.55,-1.85,-.9],[2.75,-1.6,-2.2]],u),r=em([[.02,-3.3,2.2],[.02,-3.65,1.2],[.02,-4.0,.2],[.02,-4.35,-.8],[.1,-4.55,-1.45],[.95,-4.5,-1.85]],u),p=mix(q,r,v);return [s*p[0],p[1]-.28*Math.sin(v*3.14),p[2]]},50,24);

// ---------- músculos da língua, vistos da esquerda
{const S=lingua([[-.35,2.2,.58,.26],[-.2,1.3,1.1,.42],[-.02,0,1.55,.58],[-.1,-1.4,1.85,.72],[-.65,-2.7,1.9,.82],[-1.75,-3.7,1.75,.8],[-3.0,-4.2,1.35,.65]]);
 peca('lingua',forma((x,y,z)=>S.f(x,y,z)+(y>0?.05*Math.exp(-((x/.09)**2)):0),[-2.1,-3.9,-5.2],[2.1,1,2.8],H),{v:'mg',a:[1.2,.45,-.1]});
 peca('mandib',mandib(-1),{v:'m',a:[0,-2.0,3.0]});peca('hioide',hio(),{v:'mg',a:[1.0,-4.7,-1.9]});
 peca('bGgl',feixe([[.16,-2.72,2.36],[.2,-2.85,2.38],[.22,-2.98,2.36],[.2,-3.1,2.34]],[[.3,-.52,1.95],[.42,-.6,1.2],[.5,-.68,.2],[.55,-.8,-.9],[.6,-1.2,-1.9],[.6,-1.9,-2.7],[.5,-3.0,-3.2],[.35,-4.5,-1.75]],.12,34),{v:'m',a:[.45,-1.75,1.3]});
 peca('bGhi',feixe([[.12,-3.2,2.3],[.36,-3.3,2.25]],[[.12,-4.5,-1.42],[.6,-4.55,-1.5]],.13,5,[0,-.1,0]),{v:'m',a:[.45,-3.85,.7]});
 peca('bHgl',feixe([[.75,-4.45,-1.65],[1.3,-4.4,-2.1],[1.85,-4.25,-3.2],[2.1,-4.1,-4.4]],[[1.6,-.62,-.15],[1.85,-.6,-1.1],[1.98,-.85,-2.1],[1.98,-1.3,-3.0]],.125,24,[.14,0,0]),{v:'m',a:[1.95,-2.6,-2.0]});
 peca('bEgl',junta([...[0,1,2,3].map(i=>tubo([[2.9,1.6-.07*i,-5.58],[2.6,.55-.1*i,-4.2],[2.12,-.12-.12*i,-2.7],[1.98,-.22-.12*i,-1.2],[1.72-.02*i,-.28-.09*i,.1],[1.2-.02*i,-.33-.06*i,1.35]],[.06,.1,.1,.09,.07,.035],{n:60,l:10})),...[0,1,2].map(i=>tubo([[2.9,1.35,-5.55],[2.55,.15-.1*i,-4.2],[2.2,-.85-.22*i,-3.1+.1*i],[2.05,-1.3-.3*i,-2.35+.22*i]],[.06,.09,.08,.03],{n:40,l:10}))]),{v:'m',a:[2.5,.4,-4.0]});
 peca('fStl',tubo([[3.35,3.9,-6.1],[3.1,2.6,-5.85],[2.88,1.35,-5.5]],[.24,.14,.05]),{v:'m',a:[3.2,3.0,-5.9]});
 peca('bPgm',feixe([[.5,2.1,-3.9],[.75,2.1,-4.2]],[[1.88,.1,-2.05],[1.95,-.12,-2.5]],.08,5,[.75,.45,0]),{v:'m',a:[1.85,1.25,-3.05]});
 peca('fPmo',folha((u,v)=>{const a=(u-.5)*2;return [a*1.5,2.45-.25*a*a-.95*v*v+.0,-2.7-2.0*v+.25*a*a]},24,16),{v:'m',s:2,a:[.2,2.35,-3.1]});
 fio('XII','m',[[2.5,-1.2,-6.6],[2.55,-2.9,-5.4],[2.4,-3.55,-4.0],[2.2,-3.4,-2.6],[1.85,-2.9,-1.2],[1.2,-2.3,.0],[.75,-1.9,.8]],.07,{c:'#7d4d2a',a:[2.45,-3.5,-4.2]});
 fio('bNli','m',[[2.9,2.2,-4.0],[2.65,.8,-3.7],[2.5,-.7,-3.05],[2.35,-1.6,-1.9],[1.95,-1.85,-.7],[1.4,-1.35,.45],[1.05,-.75,1.25]],.065,{a:[2.7,1.2,-3.8]});
 fio('bAli','m',[[2.45,-4.8,-6.3],[2.35,-4.15,-5.7],[2.15,-4.25,-5.0],[1.75,-3.85,-4.2],[1.4,-3.65,-3.0],[1.05,-3.2,-1.7],[.85,-2.2,-.6],[.75,-1.2,.3],[.6,-.68,1.6]],.085,{a:[2.35,-4.15,-5.6]})}

// ---------- corte coronal ao nível do 1.º molar, visto pela frente
{const sol=(P,s,z0=-.7,z1=0,r=.04)=>{const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),a=Math.min(...xs)-.12,b=Math.max(...xs)+.12;return forma((x,y,z)=>maxs(sdp(P,s?x*s:Math.abs(x),y),Math.max(z0-z,z-z1),r),!s?[-b,Math.min(...ys)-.12,z0-.1]:s>0?[a,Math.min(...ys)-.12,z0-.1]:[-b,Math.min(...ys)-.12,z0-.1],s>=0?[b,Math.max(...ys)+.12,z1+.1]:[-a,Math.max(...ys)+.12,z1+.1],fina?.028:.036)};
 const ov=(c,r,n=22,g=0)=>Array.from({length:n},(_,i)=>{const a=i/n*6.2832,x=Math.cos(a)*r[0],y=Math.sin(a)*r[1];return [c[0]+x*Math.cos(g)-y*Math.sin(g),c[1]+x*Math.sin(g)+y*Math.cos(g)]});
 // contorno da língua (metade)
 const MH=[[2.42,-1.95],[2.5,-2.1],[2.2,-2.65],[1.55,-3.15],[.7,-3.48],[-.3,-3.56],[-.3,-3.4],[.68,-3.32],[1.45,-3.0],[2.05,-2.52]],LG=[[-.3,.36],[.35,.44],[.9,.42],[1.4,.25],[1.78,-.08],[1.92,-.45],[1.85,-.85],[1.62,-1.1],[1.4,-1.2],[-.3,-1.2]];
 const esq=new Set(['lingua','bHgl','bGsl','bAli','digast','bTrv','bGen','bucin','bNli','bGgl']),pc=(id,g,o)=>peca(id,g,esq.has(id)?{...o,a:[-o.a[0],o.a[1],o.a[2]]}:o);
 const dentro=(x,y)=>-sdp(LG,x,y);
 peca('lingua',sol(LG,0,-.7,-.03),{v:'c',a:[-.75,.44,0]});
 peca('milohi',sol(MH,0,-.7,.02),{v:'c',a:[1.6,-3.05,.05]});
 // tecido conjuntivo entre os músculos
 fundo(sol([[-.3,-1.0],[1.5,-1.1],[2.25,-1.12],[2.42,-1.9],[2.05,-2.6],[1.45,-3.08],[.7,-3.4],[-.3,-3.45]],0,-.7,-.12),'#d9a79a','c');fundo(sol([[-.3,-3.45],[.7,-3.4],[1.5,-3.05],[2.2,-2.6],[2.45,-2.0],[2.6,-3.5],[2.85,-3.7],[2.5,-3.9],[1.2,-4.2],[-.3,-4.25]],0,-.7,-.12),'#e0bf95','c');
 fundo(sol([[-.3,1.95],[.8,1.92],[1.6,1.72],[2.15,1.45],[2.3,1.0],[2.5,.95],[3.05,.95],[3.22,1.1],[3.35,1.7],[3.5,2.6],[3.3,2.6],[3.1,1.9],[2.6,1.75],[1.8,2.02],[.9,2.16],[-.3,2.18]],0,-.7,-.04),'#dccba4','c');fundo(sol([[-.3,1.8],[.8,1.77],[1.55,1.58],[2.0,1.4],[2.06,1.5],[1.6,1.7],[.8,1.9],[-.3,1.93]],0,-.7,-.03),'#dc8f8a','c');fundo(sol([[3.62,2.0],[4.2,1.9],[4.35,.2],[4.1,-1.6],[3.5,-3.3],[2.6,-4.1],[1.2,-4.4],[-.3,-4.45],[-.3,-4.1],[1.2,-4.05],[2.45,-3.8],[3.1,-3.6],[3.4,-2.1],[3.74,-.9],[3.84,.2],[3.8,1.2]],0,-.7,-.06),'#e3c98f','c');
 for(const s of [1,-1]){
  // longitudinais: fibras cortadas de topo
  const ls=[];for(let i=0;i<15;i++)for(let j=0;j<2;j++){const x=.12+i*.115+(j?.055:0),p=[x,0];let y=.5;while(y>-1&&dentro(x,y)<.13+j*.1)y-=.01;if(y<-.55)continue;ls.push(new THREE.CylinderGeometry(.042,.042,.72,10,1).rotateX(Math.PI/2).translate(s*x,y,-.33))}pc('bLsu',junta(ls),{v:'c',a:[s*.85,.24,.05]});
  const li=[];for(const p of ov([1.02,-.98],[.2,.14],9).concat(ov([1.02,-.98],[.09,.05],4)))li.push(new THREE.CylinderGeometry(.045,.045,.72,10,1).rotateX(Math.PI/2).translate(s*p[0],p[1],-.33));pc('bLin',junta(li),{v:'c',a:[s*1.02,-.98,.06]});
  // transverso e vertical, entrelaçados
  const tr=[],ve=[];for(let j=0;j<6;j++){const y=.02-j*.15;let x=2;while(x>0&&dentro(x,y)<.12)x-=.01;if(x>.4)tr.push(tubo([[s*.05,y,-.01],[s*x*.5,y+.03,.02],[s*x,y-.02,-.01]],[.03,.036,.02],{n:24,l:8}))}pc('bTrv',junta(tr),{v:'c',a:[s*1.68,-.38,.05]});
  for(let i=0;i<8;i++){const x=.2+i*.19;let a=.5,b=-1;while(a>-1&&dentro(x,a)<.26)a-=.01;while(b<0&&dentro(x,b)<.12)b+=.01;if(x<1.3&&x>.75)b=-.78;if(a-b>.25)ve.push(tubo([[s*x,a,.0],[s*x,(a+b)/2,.035],[s*x,b,.0]],[.02,.032,.02],{n:20,l:8}))}pc('bVer',junta(ve),{v:'c',a:[s*.58,-.62,.06]});
  pc('bGgl',sol([[.05,-.85],[.22,-.8],[.45,-.88],[.66,-1.05],[.62,-1.6],[.5,-2.2],[.34,-2.66],[.05,-2.7]],s,-.7,.03),{v:'c',a:[s*.32,-2.25,.05]});
  pc('bGhi',sol([[.05,-2.8],[.36,-2.76],[.58,-2.95],[.5,-3.2],[.05,-3.28]],s,-.7,.03),{v:'c',a:[s*.3,-3.02,.05]});
  pc('bHgl',sol([[1.4,-.95],[1.55,-.9],[1.6,-1.4],[1.46,-2.1],[1.22,-2.7],[1.1,-2.68],[1.28,-2.05],[1.42,-1.4]],s,-.7,.03),{v:'c',a:[s*1.48,-1.2,.05]});
  pc('digast',sol(ov([.85,-3.78],[.45,.2],22,.18),s,-.7,.02),{v:'c',a:[s*.85,-3.8,.05]});
  const lob=(c,r,g,n=1)=>{const x0=c[0],R=Math.max(...r)+.12;return forma((x,y,z)=>maxs(sdp(ov(c,r,26,g),x*s,y)+.03*Math.sin(x*21)*Math.sin(y*19),Math.max(-.7-z,z-.03-.02*Math.sin(x*21)*Math.sin(y*19)),.05),[s*x0-R,c[1]-R,-.8],[s*x0+R,c[1]+R,.12],.034)};
  pc('bGsl',lob([2.06,-1.52],[.28,.42],-.12),{v:'c',a:[s*2.06,-1.4,.08]});pc('glsub',lob([2.15,-3.2],[.42,.34],.5),{v:'c',a:[s*2.15,-3.25,.08]});
  const disco=(id,p,r,q)=>{pc(id,tubo([[s*p[0],p[1],-.7],[s*p[0],p[1],-.3],[s*p[0],p[1],.1]],r,{l:18,n:12}),{v:'c',...q,a:[s*p[0],p[1],.14]})};
  disco('bDsm',[1.7,-1.72],.075);disco('bNli',[1.76,-2.02],.08);disco('XII',[1.62,-2.38],.075);disco('bAli',[.88,-1.62],.085);
  // mandíbula em corte, com o 1.º molar; maxila e palato
  pc('mandib',sol([[2.28,-1.02],[2.62,-.92],[3.02,-1.0],[3.12,-1.5],[3.16,-2.5],[3.05,-3.4],[2.82,-3.72],[2.6,-3.55],[2.46,-2.7],[2.4,-1.9]],s,-.7,-.02),{v:'c',a:[s*2.8,-3.1,.05]});fundo(bola([s*2.82,-2.85,-.02],[.13,.13,.05]),'#6d4a3a','c');
  const dm=dente(INF[5],false),dx=dente(SUP[5],true);
  pc('dentes',junta([forma((x,y,z)=>Math.max(dm(z-.3,y,x),z-.04),[-.75,-1.5,-.7],[.75,.95,.12],.036).translate(s*2.66,-.78,0),forma((x,y,z)=>Math.max(dx(z+.27,-y,x*s),z-.04),[-.85,-.95,-.7],[.85,1.45,.12],.036).translate(s*2.78,.8,0)]),{v:'c',c:'#f3eee0',a:[s*2.72,-.05,.1]});
  pc('bGen',junta([sol([[2.2,-.86],[2.3,-.8],[2.36,-1.0],[2.3,-1.1],[2.34,-1.75],[2.24,-1.75],[2.16,-1.2]],s,-.7,-.01),sol([[3.0,-.82],[3.12,-.88],[3.2,-1.2],[3.24,-1.7],[3.16,-1.7],[3.08,-1.1]],s,-.7,-.01),sol([[2.24,.86],[2.2,1.3],[2.0,1.62],[2.1,1.7],[2.32,1.36],[2.34,.95]],s,-.7,-.01),sol([[3.24,.88],[3.36,1.2],[3.42,1.75],[3.33,1.75],[3.24,1.2],[3.16,.95]],s,-.7,-.01)]),{v:'c',a:[s*3.2,-1.2,.05]});
  
  pc('bucin',sol([[3.42,1.9],[3.52,1.95],[3.72,1.2],[3.76,.2],[3.66,-.9],[3.4,-1.95],[3.26,-1.9],[3.48,-.9],[3.58,.2],[3.55,1.2]],s,-.7,.0),{v:'c',a:[s*3.66,.35,.05]});
  fundo(sol([[3.32,1.75],[3.42,1.8],[3.54,1.15],[3.56,.2],[3.46,-.9],[3.22,-1.8],[3.16,-1.7],[3.38,-.9],[3.47,.2],[3.45,1.1]],s,-.7,-.03),'#dc8f8a','c');
  fundo(sol([[1.72,-1.08],[1.9,-1.02],[2.2,-1.12],[2.26,-1.2],[2.05,-1.12],[1.72,-1.2]],s,-.7,-.01),'#dc8f8a','c')}}

// ---------- arcadas com a boca aberta. As cores separam os quatro grupos de dentes
{const ID={i:'bInc',c:'bCan',p:'bPre',m:'bMol'},roda=(g,sup)=>g.translate(0,0,4.6).rotateX(sup?-.1:.2).translate(0,sup?.2:-.25,-4.6),pr=(p,sup)=>{const v=V(p);v.z+=4.6;v.applyAxisAngle(V([1,0,0]),sup?-.1:.2);v.z-=4.6;v.y+=sup?.2:-.25;return v.toArray()};
 for(const t in ID)for(const [L,sup] of t=='c'||t=='m'?[[DS,true],[DI,false]]:[[DI,false],[DS,true]])for(const l of [1,-1]){const G=L.filter(q=>q.t==t&&q.l==l),m=G[Math.floor(G.length/2)];peca(ID[t],roda(junta(G.map(q=>q.g.clone())),sup),{v:'d',a:pr(m.p.map((v,i)=>v+m.n[i]*.55),sup)})}
 peca('bGen',roda(gS.clone(),true),{v:'d',op:.42,a:pr([.45,1.75,3.35],true)});peca('bGen',roda(gI.clone(),false),{v:'d',op:.42,a:pr([.45,-1.75,3.2],false)})}

// ---------- 1.º molar inferior em corte, com a gengiva e o osso
{const T=INF[5],D=dente(T,false),E=2.1,corte=(f,a,b,h=.02)=>forma((x,y,z)=>Math.max(f(x,y,z),z),[a[0],a[1],-.75],[b[0],b[1],.06],h).scale(E,E,E),m=T[1],r=T[4],A=[-.8,-1.55],B=[.8,.95];
 const colo=(x,y)=>y-(.02+.07*(x/.5)**2),dent=(x,y,z)=>D(x,y,z)+(colo(x,y)>0?lin(colo(x,y),0,.35,.012,.13):.035);
 const polpa=(x,y,z)=>{let d=el(x,y,z,[0,.17,0],[.27,.17,.24]);for(const s of [1,-1]){d=jun(d,cp(x,y,z,[s*.17,.22,0],[s*.23,.42,0],.07,.025),.06);d=jun(d,cad(x,y,z,[[s*.2,.1,0],[s*.3,-r*.45,0],[s*(s<0?.36:.38)*m,-r+.02,0]],[.075,.05,.022],.04),.07)}return d};
 peca('bEsm',corte((x,y,z)=>maxs(maxs(D(x,y,z),-dent(x,y,z),.015),-colo(x,y),.015),A,B),{v:'e',a:[-.3*E,.72*E,.05]});
 peca('bDen',corte((x,y,z)=>maxs(dent(x,y,z),-polpa(x,y,z)+.0,.01),A,B),{v:'e',a:[.36*E,.28*E,.05]});
 peca('bPol',corte((x,y,z)=>polpa(x,y,z)-.004,A,B,.017),{v:'e',a:[0,.16*E,.06]});
 peca('bCem',corte((x,y,z)=>maxs(maxs(D(x,y,z),-dent(x,y,z),.01),colo(x,y),.01),A,B),{v:'e',a:[-.61*E,-.7*E,.05]});
 const alv=(x,y,z)=>maxs(D(x,y,z)-.055,y+.18,.02);
 for(const s of [1,-1])peca('bGen',corte((x,y,z)=>{const X=x*s;return maxs(maxs(sdp([[.5,.16],[.62,.1],[.82,-.1],[1.12,-.2],[1.12,-.42],[.7,-.36],[.5,-.3]],X,y),-(D(x,y,z)-.012),.02),-X,.01)},s>0?[.3,-.5]:[-1.15,-.5],s>0?[1.15,.25]:[-.3,.25]),{v:'e',a:[s*.88*E,-.2*E,.05]});
 fundo(corte((x,y,z)=>{const p=sdp([[-1.12,-.36],[-.7,-.3],[-.5,-.26],[.5,-.26],[.7,-.3],[1.12,-.36],[1.12,-2.1],[-1.12,-2.1]],x,y);return maxs(maxs(p,-(D(x,y,z)-.055),.03),-(Math.hypot(y+1.86,z)-.13),.03)},[-1.2,-2.2],[1.2,-.15],.024),'#d9c79c','e');
 fundo(corte((x,y,z)=>maxs(maxs(D(x,y,z)-.055,-(D(x,y,z)-.004),.01),y+.26,.02),[-.8,-1.65],[.8,-.2]),'#c98d86','e');
 // nervo e vasos no canal da mandíbula, com ramos para o vértice de cada raiz
 for(const [c,dy,k] of [['#f0cf4a',-1.9,0],['#c23b3b',-1.83,.03],['#3f63b5',-1.95,-.03]]){fundo(tuboG([[-1.12*E,dy*E,-.02],[0,dy*E,-.02],[1.12*E,dy*E,-.02]].map(p=>V(p)),.075),c,'e');for(const s of [-1,1]){const x=s*(s<0?.36:.38)*m;fundo(tuboG([[(x-.12*s)*E,dy*E,0],[(x+k)*E,-1.62*E,.02],[(x+k*.4)*E,(-r-.06)*E,.02]].map(p=>V(p)),.035),c,'e')}}}

// ---------- glândulas salivares, vistas da esquerda
{const lob=(f,a,b,k=.05)=>forma((x,y,z)=>f(x,y,z)+k*(Math.sin(x*5+y*7.3+z*2.1)+Math.sin(y*6.1-z*8.2+1)+Math.sin(z*6.7+x*8-y*3.3))*.5,a,b,H);
 peca('mandib',mandib(1),{v:'g',op:.42,a:[2.1,-3.2,2.15]});peca('dentes',junta([todos(poeDentes(false,1)),todos(poeDentes(true,1))]),{v:'g',c:'#f3eee0',a:[1.9,.3,2.3]});peca('milohi',milo(1),{v:'g',s:2,a:[1.4,-3.3,1.4]});
 peca('mastig',feixe([[4.35,2.75,-1.75],[4.6,2.72,-2.8],[4.85,2.65,-3.9]],[[3.8,-2.9,-2.85],[4.1,-3.15,-3.7],[4.4,-2.6,-4.6]],.19,17,[.32,0,0]),{v:'g',a:[4.75,-.9,-2.6]});
 fundo(tubo([[3.7,2.4,.6],[4.2,2.75,-.6],[4.6,2.95,-2.2],[4.85,2.95,-4.0],[4.75,3.05,-5.2]],[.34,.26,.2,.18,.24]),'#dccba4','g');
 peca('bucin',folha((u,v)=>{const q=em([[2.05,2.25],[2.6,1.4],[3.0,.3],[3.25,-1.0],[3.35,-2.4]],u);return [q[0]+.38*Math.sin(v*3.14)+.15,lin(v,0,1,-1.35,1.35),q[1]]},40,24),{v:'g',s:2,op:.3,a:[3.1,.45,.9]});
 peca('parotida',lob((x,y,z)=>{let d=el(x,y,z,[4.75,.35,-5.1],[.62,2.2,.95]);d=jun(d,el(x,y,z,[4.98,.55,-4.1],[.3,1.35,.85]),.5);d=jun(d,el(x,y,z,[4.35,-2.3,-5.1],[.5,1.25,.62]),.6);return jun(d,el(x,y,z,[4.0,.3,-5.6],[.6,1.5,.5]),.4)},[3.2,-3.8,-6.4],[5.6,2.8,-3.0]),{v:'g',a:[5.35,.2,-5.0]});
 peca('bDpa',tubo([[5.2,1.0,-4.0],[5.28,1.0,-3.1],[5.1,1.0,-2.0],[4.75,.98,-1.1],[4.1,.9,-.55],[3.42,.72,-.45]],.095,{n:60}),{v:'g',a:[5.25,1.05,-2.6]});
 fio('VII','g',[[4.2,2.0,-6.6],[4.7,1.4,-6.0],[5.0,1.0,-5.2]],.09,{a:[4.3,1.95,-6.55]});
 for(const P of [[[5.25,1.6,-4.4],[5.3,2.9,-3.5],[5.0,4.0,-2.6]],[[5.32,1.35,-4.0],[5.2,2.1,-2.4],[4.4,2.7,-.2]],[[5.38,.5,-3.6],[5.2,.4,-2.0],[4.3,.3,.1]],[[5.2,-1.0,-3.9],[4.75,-2.6,-2.3],[3.5,-3.3,.3]],[[4.85,-2.6,-4.75],[4.6,-3.9,-4.0],[3.9,-4.9,-3.0]]])fio('VII','g',P,.05,{a:P[1]});
 // submandibular: em gancho à volta do bordo posterior do milo-hioideu
 peca('glsub',lob((x,y,z)=>{let d=el(x,y,z,[2.95,-3.75,-1.9],[.62,.72,1.25]);d=jun(d,cad(x,y,z,[[2.75,-3.4,-2.7],[2.5,-2.8,-3.05],[2.2,-2.35,-2.6]],[.42,.34,.3],.2),.35);return jun(d,cad(x,y,z,[[2.2,-2.35,-2.6],[2.05,-2.2,-1.6],[1.95,-2.1,-.9]],[.32,.27,.14],.15),.25)},[1.5,-4.8,-3.7],[3.8,-1.6,-.5],.04),{v:'g',a:[3.4,-3.95,-1.6]});
 peca('bGsl',lob((x,y,z)=>cad(x,y,z,[[2.22,-1.85,-.55],[2.05,-1.72,.4],[1.6,-1.62,1.25],[1.05,-1.55,1.8]],[.2,.34,.33,.18],.2),[.6,-2.4,-1],[2.8,-1.1,2.2],.035),{v:'g',a:[2.15,-1.6,.6]});
 peca('bDsm',tubo([[2.1,-2.2,-2.3],[1.85,-1.85,-1.2],[1.55,-1.6,.1],[.95,-1.35,1.2],[.18,-1.0,1.95]],.085,{n:60}),{v:'g',a:[1.75,-1.72,-.5]});
 peca('bPsl',bola([.16,-.95,2.0],[.14,.12,.14]),{v:'g',a:[.2,-.85,2.0]});
 fio('bNli','g',[[3.1,3.6,-4.2],[2.85,1.6,-3.7],[2.55,-.9,-3.05],[2.4,-1.6,-2.2],[2.15,-2.05,-1.0],[1.85,-2.15,-.2],[1.45,-1.75,.5],[1.1,-.95,1.1]],.075,{a:[2.75,-.6,-3.1]});
 fio('corda','g',[[3.3,4.0,-5.6],[3.15,3.2,-4.8],[3.0,2.4,-4.0]],.05,{a:[3.25,3.7,-5.3]});peca('ggsub',junta([bola([2.42,-2.0,-2.2],[.14,.12,.18]),tuboG([[2.42,-1.55,-2.35],[2.42,-1.95,-2.25]].map(p=>V(p)),.03),tuboG([[2.36,-1.62,-2.0],[2.42,-1.95,-2.12]].map(p=>V(p)),.03)].map(g=>{for(const k in g.attributes)if(k!='position'&&k!='normal'&&k!='uv')g.deleteAttribute(k);return g})),{v:'g',a:[2.5,-2.05,-2.2]})}
};
