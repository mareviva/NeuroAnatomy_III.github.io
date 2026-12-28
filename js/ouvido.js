// OUVIDO DIREITO: x negativo = para fora, y = para cima, z = para a frente. Proporções alargadas.
// Cada peça diz em que vistas aparece: g conjunto, m ouvido médio, i ouvido interno, o otoscopia, c cóclea em corte.
window.OUVIDO=function(o){'use strict';const {tuboG,peca}=o;
const V=q=>new THREE.Vector3(...q),mais=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k),uni=a=>{const h=Math.hypot(...a);return a.map(v=>v/h)},vet=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const T=(id,v,P,r,o)=>peca(id,tuboG(P.map(V),r),{v,...o});
const B=(id,v,c,r,o={})=>{const g=new THREE.SphereGeometry(1,32,22);g.scale(...(typeof r=='number'?[r,r,r]:r));if(o.rot)g.rotateZ(o.rot);g.translate(...c);return peca(id,g,{v,a:c,...o})};
// tubo de raio variável, com as pontas arredondadas
const TV=(id,v,P,R,o={})=>{const c=new THREE.CatmullRomCurve3(P.map(V),false,'centripetal'),n=o.n||Math.max(24,P.length*14),L=o.l||18,g=new THREE.TubeGeometry(c,n,1,L,false),p=g.attributes.position,r=typeof R=='function'?R:k=>{const x=k*(R.length-1),i=Math.min(R.length-2,Math.floor(x)),t=x-i;return R[i]+(R[i+1]-R[i])*t*t*(3-2*t)};
 for(let i=0;i<p.count;i++){const k=Math.floor(i/(L+1))/n,q=c.getPointAt(k),e=o.aberto?1:Math.sqrt(Math.min(1,.02+Math.min(k,1-k)*n/2.2)),f=r(k)*e;p.setXYZ(i,q.x+(p.getX(i)-q.x)*f,q.y+(p.getY(i)-q.y)*f,q.z+(p.getZ(i)-q.z)*f)}g.computeVertexNormals();return peca(id,g,{v,...o})};
// superfície de uma fórmula (redes de superfície): dá formas orgânicas sem costuras
function forma(f,a,b,h){const n=a.map((v,i)=>Math.ceil((b[i]-v)/h)+1),[X,Y,Z]=n,F=new Float32Array(X*Y*Z);let k=0;for(let z=0;z<Z;z++)for(let y=0;y<Y;y++)for(let x=0;x<X;x++)F[k++]=f(a[0]+x*h,a[1]+y*h,a[2]+z*h);
 const I=new Int32Array(X*Y*Z).fill(-1),P=[],Q=[],C=[0,1,X,X+1,X*Y,X*Y+1,X*Y+X,X*Y+X+1],A=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(let z=0;z<Z-1;z++)for(let y=0;y<Y-1;y++)for(let x=0;x<X-1;x++){const o=x+X*(y+Y*z);let m=0;for(let i=0;i<8;i++)if(F[o+C[i]]<0)m|=1<<i;if(!m||m==255)continue;let sx=0,sy=0,sz=0,q=0;for(const [i,j] of A){if((m>>i&1)==(m>>j&1))continue;const u=F[o+C[i]],w=F[o+C[j]],t=u/(u-w);sx+=(i&1)+((j&1)-(i&1))*t;sy+=(i>>1&1)+((j>>1&1)-(i>>1&1))*t;sz+=(i>>2)+((j>>2)-(i>>2))*t;q++}I[o]=P.length/3;P.push(a[0]+(x+sx/q)*h,a[1]+(y+sy/q)*h,a[2]+(z+sz/q)*h)}
 const D=[1,X,X*Y];for(let z=1;z<Z-1;z++)for(let y=1;y<Y-1;y++)for(let x=1;x<X-1;x++){const o=x+X*(y+Y*z),s=F[o]<0;for(let d=0;d<3;d++){if(s==F[o+D[d]]<0)continue;const u=D[(d+1)%3],w=D[(d+2)%3],p=I[o],q=I[o-u],r=I[o-u-w],t=I[o-w];if(p<0||q<0||r<0||t<0)continue;if(s)Q.push(p,q,r,p,r,t);else Q.push(p,r,q,p,t,r)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(Q);g.computeVertexNormals();return g}
const cp=(x,y,z,a,b,r,s=r)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],X=x-a[0],Y=y-a[1],Z=z-a[2],t=Math.max(0,Math.min(1,(X*d[0]+Y*d[1]+Z*d[2])/(d[0]**2+d[1]**2+d[2]**2||1)));return Math.hypot(X-d[0]*t,Y-d[1]*t,Z-d[2]*t)-r-(s-r)*t};
const el=(x,y,z,c,r)=>(Math.sqrt(((x-c[0])/r[0])**2+((y-c[1])/r[1])**2+((z-c[2])/r[2])**2)-1)*Math.min(...r);
const jun=(a,b,k)=>{const h=Math.max(0,k-Math.abs(a-b))/k;return Math.min(a,b)-h*h*k*.25},cad=(x,y,z,P,R,k)=>{let d=9;for(let i=0;i+1<P.length;i++)d=jun(d,cp(x,y,z,P[i],P[i+1],R[i],R[i+1]),k);return d};
const curva=(P,n)=>new THREE.CatmullRomCurve3(P.map(V),false,'centripetal').getPoints(n).map(p=>p.toArray());
// ---------- ouvido externo
{const H=curva([[-9.45,.12,.25],[-9.72,.5,.8],[-9.95,1.35,1.05],[-10,2.1,.5],[-10,2.3,-.35],[-10.05,1.8,-1.2],[-10.02,.8,-1.55],[-9.95,-.3,-1.35],[-9.8,-1.2,-.85]],22),AH=curva([[-9.78,1.62,.25],[-9.86,1.3,-.35],[-9.92,.5,-.78],[-9.88,-.35,-.68],[-9.76,-.85,-.2]],10),A2=curva([[-9.78,1.25,.5],[-9.84,1.15,-.05],[-9.86,1.05,-.45]],5);
 const f=(x,y,z)=>{let d=el(x,y,z,[-9.42,.45,-.32],[.27,2,1.38]);d=jun(d,cad(x,y,z,H,H.map((_,i)=>.21-.004*i),.12),.22);d=jun(d,cad(x,y,z,AH,AH.map(()=>.17),.1),.24);d=jun(d,cad(x,y,z,A2,A2.map(()=>.12),.1),.2);d=jun(d,el(x,y,z,[-9.62,-1.75,-.05],[.27,.72,.56]),.4);
  const co=el(x,y,z,[-9.95,.05,.02],[.62,.85,.62]);d=-jun(-d,co,.16);d=jun(d,el(x,y,z,[-9.72,-.05,.72],[.2,.36,.24]),.16);d=jun(d,el(x,y,z,[-9.74,-.82,.28],[.17,.2,.22]),.14);return Math.max(d,-cp(x,y,z,[-10.4,.05,.12],[-8.6,.1,.05],.42))};
 peca('aAuri',forma(f,[-10.5,-2.7,-2],[-9,2.75,1.5],.075),{v:'g',a:[-10,2.2,-.3]})}
TV('aMeat','g',[[-9.4,.06,.1],[-8.4,.2,.2],[-7.2,.38,.12],[-5.8,.12,-.1],[-4.4,-.08,-.04],[-3.35,-.02,0]],[.62,.92,.94,.84,.9,1.02],{op:.3,s:2,aberto:1,l:36,a:[-6.6,1.05,0]});
// ---------- membrana timpânica: cone baixo com a ponta (umbo) puxada para dentro
const CT=[-3.3,0,0],NL=uni([-.9,-.34,.27]),UP=uni(mais([0,1,0],NL,-NL[1])),AN=vet(NL,UP).map(v=>-v),RT=1.04;
const ptM=(r,t,e=0)=>{const w=-.3*Math.pow(Math.max(0,1-r),1.25)+.05*Math.sin(Math.PI*Math.min(1,r))+e;return CT.map((c,i)=>c+RT*r*(Math.cos(t)*UP[i]+Math.sin(t)*AN[i])*(1)+w*NL[i])};
if(AN[2]<0)AN.forEach((v,i)=>AN[i]=-v);
const folha=(id,v,t0,t1,r0,r1,e,o,n=40,m=12)=>{const P=[],I=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n,a=typeof r0=='function'?r0(t):r0,b=typeof r1=='function'?r1(t):r1;P.push(...ptM(a+(b-a)*j/m,t,e))};for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;I.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return peca(id,g,{v,s:2,...o})};
const G=Math.PI/180,NOT=27*G,A=2*Math.PI;
folha('aMemb','gmo',NOT,A-NOT,0,1,0,{op:.5,a:ptM(.7,215*G,.05)},90,16);const dob=t=>.62+.4*Math.abs(t)/NOT;folha('aMemb','gmo',-NOT,NOT,0,dob,0,{op:.5,a:ptM(.7,215*G,.05)},20,10);folha('aFlac','gmo',-NOT,NOT,dob,t=>1.02+.1*Math.cos(t/NOT*Math.PI/2),.01,{op:.85,a:ptM(1,0,.05)},20,6);
{const P=[];for(let i=0;i<=40;i++)P.push(ptM(1.02,NOT+(A-2*NOT)*i/40));T('aMemb','gmo',P,.055);for(const s of [1,-1])T('aFlac','gmo',[0,.33,.66,1].map(k=>ptM(dob(k*NOT),s*k*NOT,.03)),.028)}
folha('aCone','o',118*G,138*G,.06,.97,.03,{op:.95,a:ptM(.75,128*G,.06)},8,10);
{const P=[[1.02,.02],[1.16,.18],[1.3,.6],[1.42,1.5]].map(q=>new THREE.Vector2(...q)),g=new THREE.LatheGeometry(P,72);g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),V(NL))));g.translate(...CT);peca('aMeat',g,{v:'o',s:2,a:mais(mais(CT,NL,.7),AN,-1.35)})}
// ---------- ossículos
const cabM=[-2.5,1.62,-.08];
peca('aMart',forma((x,y,z)=>{let d=el(x,y,z,cabM,[.33,.38,.34]);d=jun(d,cad(x,y,z,[[-2.56,1.4,-.07],[-2.76,1.12,-.04],[-3.08,.86,-.02],[-3.24,.48,-.03],[-3.07,.08,-.06]],[.2,.13,.13,.095,.1],.08),.14);d=jun(d,cp(x,y,z,[-3.06,.88,-.02],[-3.4,.72,.04],.1,.06),.1);return jun(d,cp(x,y,z,[-2.72,1.1,0],[-2.68,1.02,.42],.07,.035),.08)},[-3.65,-.15,-.6],[-2,2.15,.6],.034),{v:'gmo',a:[-2.55,1.9,0]});
peca('aBigo',forma((x,y,z)=>{let d=cp(x,y,z,[-2.3,1.6,-.32],[-2.08,1.56,-.58],.3,.31);d=jun(d,cp(x,y,z,[-2.08,1.56,-.62],[-2.1,1.52,-1.34],.24,.075),.2);d=jun(d,cad(x,y,z,[[-2.04,1.42,-.55],[-1.82,.92,-.6],[-1.7,.52,-.54],[-1.62,.36,-.5]],[.17,.105,.085,.075],.06),.18);d=jun(d,cp(x,y,z,[-1.62,.34,-.5],[-1.5,.29,-.5],.07,.1),.05);return Math.max(d,-el(x,y,z,cabM,[.36,.41,.37]))},[-2.85,.1,-1.55],[-1.3,2,.15],.034),{v:'gmo',a:[-1.95,1.65,-.6]});
peca('aEstr',forma((x,y,z)=>{let d=el(x,y,z,[-1.38,.28,-.5],[.09,.1,.11]);d=jun(d,cp(x,y,z,[-1.36,.28,-.5],[-1.24,.28,-.5],.075,.07),.06);d=jun(d,cad(x,y,z,[[-1.25,.28,-.47],[-1.12,.28,-.25],[-.95,.27,-.15],[-.78,.26,-.16]],[.06,.05,.05,.06],.05),.05);d=jun(d,cad(x,y,z,[[-1.25,.28,-.53],[-1.1,.28,-.78],[-.93,.27,-.87],[-.78,.26,-.85]],[.065,.055,.055,.065],.05),.05);return jun(d,Math.max(Math.abs(x+.755)-.035,(Math.hypot((y-.25)/.23,(z+.5)/.44)-1)*.23),.05)},[-1.6,-.1,-1.1],[-.6,.65,.1],.026),{v:'gmi',a:[-1.15,.35,-.5]});
T('aLige','m',[[-2.5,1.95,-.08],[-2.52,2.5,-.1]],.05,{a:[-2.52,2.4,-.1]});T('aLige','m',[[-2.72,1.2,-.03],[-3.15,1.42,0]],.045);T('aLige','m',[[-2.68,1.02,.4],[-2.62,1,1.1]],.045);T('aLige','m',[[-2.1,1.52,-1.3],[-2.12,1.5,-1.8]],.05);
{const g=new THREE.TorusGeometry(1,.13,12,44);g.scale(.46,.26,.4);g.rotateY(Math.PI/2);g.translate(-.72,.25,-.5);peca('aOval',g,{v:'gmi',a:[-.72,.5,-.35]})}
{const g=new THREE.TorusGeometry(.2,.05,10,30),r=g=>{g.rotateY(Math.PI/2+.5);g.translate(-.6,-.72,-.85);return g};peca('aRedo',r(g),{v:'gmi',a:[-.62,-.72,-.85]});peca('aRedo',r(new THREE.CircleGeometry(.2,28)),{v:'gmi',s:2,op:.75,a:[-.62,-.72,-.85]})}
// ---------- cavidade, tuba, músculos, promontório
peca('aCavi',forma((x,y,z)=>{let d=el(x,y,z,[-2,.1,-.05],[1.28,1.5,1.3]);d=jun(d,el(x,y,z,[-2.25,1.6,-.45],[.95,.85,1.35]),.5);d=jun(d,el(x,y,z,[-1.8,-1.1,.1],[1,.75,.95]),.5);return jun(d,cp(x,y,z,[-2.2,1.5,-1.2],[-2.4,1.45,-2.5],.5,.75),.4)},[-3.5,-2.1,-3.5],[-.5,2.7,1.5],.13),{v:'gm',op:.13,a:[-2,2.3,.4]});
T('aMast','g',[[-2.35,1.45,-2],[-2.5,1.35,-2.7]],.62,{op:.3,a:[-2.5,1.8,-2.6]});for(let i=0;i<26;i++){const t=i*2.4,r=.35+.75*((i*.618)%1),y=.7-3.4*((i*.38)%1);B('aMast','g',[-3+r*Math.cos(t)*.8,y,-2.75+r*Math.sin(t)*.7],[.2+.1*((i*.29)%1),.24,.22],{op:.5,a:[-3,-1,-2.6]})}
TV('aTuba','gm',[[-1.95,-.75,.8],[-1,-1.5,1.6],[.2,-2.35,2.75],[1.6,-3.4,3.9],[3.1,-4.5,4.9]],[.42,.3,.13,.3,.5],{op:.8,l:26,a:[1.2,-3,3.6]});
TV('aTens','gm',[[1,-2,3.4],[.1,-1.15,2.6],[-.9,-.2,1.5],[-1.6,.5,.75]],[.06,.19,.17,.05],{a:[-.5,-.5,2]});T('aTens','gm',[[-1.6,.5,.75],[-1.75,.62,.55],[-2.4,.64,.25],[-3.12,.7,0]],.05);
TV('aEsta','gm',[[-1.5,-1.1,-2],[-1.48,-.45,-1.85],[-1.45,.12,-1.42],[-1.42,.24,-1.15]],[.08,.17,.13,.04],{a:[-1.45,.05,-1.45]});T('aEsta','gm',[[-1.42,.24,-1.15],[-1.36,.28,-.62]],.032);
B('aProm','gm',[-.42,-.4,.2],[.36,.56,.66],{op:.75,a:[-.75,-.45,.35]});
{const n=[[-.72,-2.3,-.1],[-.8,-1.3,.05],[-.82,-.75,.2]];T('aNtim','m',n,.05,{a:[-.8,-1.5,0]});for(const [y,z] of [[.0,.75],[.02,.1],[-.35,.85]])T('aNtim','m',[n[2],[-.86,-.45,.2+(z-.2)*.45],[-.7,y,z]],.026);T('aNtim','m',[[-.7,0,.1],[-.75,.6,.25],[-.5,1.5,.8],[.1,2.1,1.5]],.035)}
// ---------- labirinto: ósseo (transparente) e membranoso por dentro
B('aVest','gi',[.35,.1,-.55],[.95,.98,1.05],{op:.2,a:[.4,-.9,-.5]});B('aUtri','gi',[.28,.52,-.82],[.36,.3,.58]);B('aSacu','gi',[.5,-.22,-.2],[.27,.28,.27]);
T('aSacu','i',[[.5,-.42,-.15],[.75,-.62,-.05],[1,-.75,.1]],.04);T('aUtri','i',[[.4,.35,-.75],[.62,.12,-.72],[.52,-.02,-.36]],.04);
{const g=new THREE.CylinderGeometry(.25,.25,.05,30);g.scale(1,1,1.5);g.translate(.28,.25,-.75);peca('aMacu',g,{v:'i',a:[.2,.2,-.55]});const h=new THREE.CylinderGeometry(.17,.17,.05,30);h.rotateZ(Math.PI/2);h.translate(.77,-.22,-.2);peca('aMacu',h,{v:'i',a:[.77,-.22,-.2]})}
const Y=[0,1,0],q7=Math.SQRT1_2,canal=(id,C,X,W,r,t0,t1,fim0,fim1,amp)=>{X=uni(X);W=uni(W);const pt=t=>C.map((c,i)=>c+r*(Math.cos(t*G)*X[i]+Math.sin(t*G)*W[i])),P=[fim0];for(let i=0;i<=22;i++)P.push(pt(t0+(t1-t0)*i/22));P.push(fim1);const top=pt((t0+t1)/2);T(id,'gi',P,.17,{op:.36,a:top});T(id,'gi',P,.075,{a:top});const e=amp?pt(t1):pt(t0);B(id,'gi',e,.27,{op:.36,a:top});B(id,'gi',e,.17,{a:top});B('aCris','i',mais(e,Y,-.1),[.09,.1,.15],{a:e})};
const Qc=[.55,.95,-1.25];canal('aCsa',[-.12,1.2,-.58],[-q7,0,q7],Y,.95,-18,180,[.2,.6,-.3],[.45,.5,-1.05]);canal('aCsp',[-.12,.95,-1.92],[-q7,0,-q7],Y,.95,180,-128,[.45,.5,-1.05],[.35,-.1,-1.1],1);canal('aCsl',[-.15,1,-.85],[0,.5,.87],[-1,0,0],.78,-15,195,[.25,.65,-.35],[.3,.6,-1.2]);
TV('aDend','gi',[[.55,.12,-.72],[.9,.55,-1.5],[1.25,.4,-2.4],[1.4,.05,-3.1]],[.045,.06,.12,.3],{a:[1.35,.1,-2.9]});
const Ax=uni([-.45,-.15,.88]),U=uni(vet(Y,Ax)),W=vet(Ax,U),Co=[1.9,-.35,.35],esp=(k,dr=1)=>{const t=k*2.5*A+3.4,r=1.18*(1-.76*Math.pow(k,.9))*dr;return Co.map((c,i)=>c+U[i]*r*Math.cos(t)+W[i]*r*Math.sin(t)+Ax[i]*k*1.4)};
{const P=[[.75,-.5,-.15]],D=[];for(let i=0;i<=110;i++){P.push(esp(i/110));D.push(esp(i/110,1.12))}TV('aCocl','gi',P,k=>.33*(1-.55*k),{op:.55,n:260,l:20,a:[1.7,.75,1.1]});TV('aDcoc','i',D,k=>.1*(1-.4*k),{n:260,l:10,a:esp(.08,1.2)});
 TV('aGesp','i',[mais(Co,Ax,-.15),mais(Co,Ax,.6),mais(Co,Ax,1.25)],[.42,.27,.1],{a:mais(Co,Ax,.1)});const E=[];for(let i=0;i<=80;i++)E.push(esp(i/80*.8,.52));TV('aGesp','i',E,k=>.06*(1-.4*k),{n:180,l:8,a:mais(Co,Ax,.1)})}
// ---------- nervos e vasos
T('aNcoc','gi',[mais(Co,Ax,-.1),[2.6,-.36,-.2],[3.6,-.32,-.55],[5.4,-.28,-.8],[8,-.2,-1.1]],.2);
T('aNves','gi',[[.4,.62,-.85],[1.6,.55,-1.15],[3,.3,-1.35],[5,.3,-1.4],[8,.2,-1.65]],.15);T('aNves','gi',[[.55,-.3,-.35],[1.5,-.25,-1],[3,.0,-1.38],[5,-.1,-1.45],[8,-.1,-1.7]],.13);T('aNves','gi',[[.38,.05,-1.42],[1.2,-.12,-1.35],[2.2,-.12,-1.3]],.06);T('aNves','i',[[-.6,1,-.05],[.1,.85,-.55],[.8,.62,-.95]],.05);
B('aGves','gi',[3.25,.14,-1.37],[.42,.3,.27]);
TV('aCai','gi',[[2.5,.08,-.65],[3.6,.08,-.85],[5,.05,-1.02],[6.4,.05,-1.15]],[.86,.92,.98,1.15],{op:.14,s:2,aberto:1,l:36,a:[5,1,-1]});
T('aLaby','i',[[8,-.55,-1.2],[5,-.58,-1],[3.2,-.6,-.85],[2.3,-.62,-.5],[1.7,-.6,-.1]],.05,{a:[4.6,-.6,-1]});T('aLaby','i',[[2.8,-.6,-.75],[1.7,-.42,-1.1],[.6,-.3,-1.1]],.04);
T('aNfac','gmi',[[8,.5,-.8],[4.5,.62,-.5],[2.6,1.05,.0],[1.6,1.42,.35],[1.15,1.42,.42],[.3,1.02,.12],[-.4,.78,-.2],[-.95,.74,-.8],[-1.45,.62,-1.5],[-1.88,.2,-2.05],[-1.9,-.8,-2.15],[-1.9,-3.8,-2]],.17,{a:[-1.9,-2.4,-2]});B('aNfac','gmi',[1.25,1.44,.42],[.27,.24,.25],{a:[-1.9,-2.4,-2]});
T('aCord','gm',[[-1.95,-1.4,-2.12],[-2.5,-.2,-1.75],[-2.62,.75,-1],[-2.46,1.04,-.3],[-2.5,1.04,.05],[-2.45,.72,.75],[-2.1,-.6,1.8],[-1.8,-2.2,2.6]],.05,{a:[-2.3,.1,1.35]});
T('aAci','g',[[-1,-4.6,2.3],[-.85,-3,2.2],[.1,-2.1,2.3],[1.4,-1.75,2.7],[2.9,-1.6,3.1]],.4);
TV('aVji','g',[[-1.45,-2.05,-.45],[-1.5,-2.6,-.5],[-1.5,-3.3,-.45],[-1.45,-3.9,-.35],[-1.45,-4.8,-.25]],[.35,.85,.62,.55,.54],{a:[-1.5,-3.6,.2],l:28});
// ---------- osso temporal cortado, aberto à frente para se ver tudo no lugar
{const c2=(x,y,a,b,r)=>{const d0=b[0]-a[0],d1=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*d0+(y-a[1])*d1)/(d0*d0+d1*d1||1)));return Math.hypot(x-a[0]-d0*t,y-a[1]-d1*t)-r};
 const cel=[];for(let i=0;i<70;i++){const h=k=>{const s=Math.sin((i+1)*k)*43758.5;return s-Math.floor(s)};cel.push([-5+3*h(12.9),-3.9+3.6*h(78.2),-1.7+1.9*h(37.7),.17+.17*h(9.1)])}
 const f=(x,y,z)=>{let d=cp(x,y,z,[-6.6,.22,-.4],[-3,0,-.4],1.75,2.1);d=jun(d,el(x,y,z,[-.4,.3,-1],[3.9,3,3.5]),.8);d=jun(d,cp(x,y,z,[1,.3,-1.3],[5.6,.1,-1.5],2,1.55),.8);d=jun(d,el(x,y,z,[-3.6,-2,-1.9],[1.95,3,1.5]),.7);d=Math.max(d,z+.35);
  const t=(q,b)=>{d=Math.max(d,-Math.max(q,b-z))};t(c2(x,y,[-9,.2],[-7,.35],1.05),-1.1);t(c2(x,y,[-7,.35],[-5.6,.1],1),-1.1);t(c2(x,y,[-5.6,.1],[-3,0],1.08),-1.15);t((Math.hypot((x+2)/1.45,(y-.4)/2.2)-1)*1.4,-2.2);t((Math.hypot((x-.1)/1.6,(y-.7)/1.75)-1)*1.5,-3.1);t(c2(x,y,[1.3,-.2],[2.2,-.2],1.45),-1.8);t(c2(x,y,[2,.1],[8,.05],1.05),-2.1);t(c2(x,y,[-1.9,.2],[-1.9,-4],.36),-2.6);t(c2(x,y,[-1.5,-2.4],[-1.5,-5],.95),-1.5);
  if(x<-2.2&&y<0)for(const c of cel){const e=Math.hypot(x-c[0],y-c[1],z-c[2])-c[3];if(-e>d)d=-e}return d};
 peca('aRoch',forma(f,[-8.6,-5.3,-4.8],[7.4,3.5,0],.115),{v:'g',a:[-4.9,1.75,-.4]})}
// ---------- cóclea em corte: uma volta cortada ao meio, com o órgão de Corti aumentado
{const K=1.25,E=1.5,s2=P=>new THREE.Shape(P.map(q=>new THREE.Vector2(q[0]*K,q[1]*K))),ex=(id,P,o={},h=null,z0=0,e=E)=>{const S=s2(P);if(h)S.holes.push(new THREE.Path(h.map(q=>new THREE.Vector2(q[0]*K,q[1]*K))));const g=MATERIA.bloco(S,e*K,(o.b??.05)*K);g.translate(0,0,(z0-e)*K);return peca(id,g,{v:'c',s:2,...o,a:o.a?o.a.map(v=>v*K):[P[0][0]*K,P[0][1]*K,.1]})};
 const arc=(cx,cy,rx,ry,a,b,n=30)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*G;return [cx+rx*Math.cos(t),cy+ry*Math.sin(t)]}),lin=(P,n=20)=>new THREE.SplineCurve(P.map(q=>new THREE.Vector2(...q))).getPoints(n).map(p=>[p.x,p.y]);
 const faixa=(P,e)=>{const L=lin(P,28),n=L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],h=Math.hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/h,(b[0]-a[0])/h]}),w=i=>typeof e=='function'?e(i/(L.length-1)):e;return [...L.map((p,i)=>[p[0]+n[i][0]*w(i),p[1]+n[i][1]*w(i)]),...L.map((p,i)=>[p[0]-n[i][0]*w(i),p[1]-n[i][1]*w(i)]).reverse()]};
 const lum=arc(0,.1,2.75,2.7,0,360,72);ex('aCapo',[...arc(0,.1,3.5,3.4,-128,128,60)],{a:[2.55,2.55,.1]},lum.map(q=>[Math.max(q[0],-2.02),q[1]]));
 ex('aGesp',[[-2.02,1.9],[-2.02,-1.75],[-2.9,-2.6],[-4.3,-2.6],[-4.3,2.8],[-2.9,2.8]],{a:[-3.7,1.9,.1]});for(let i=0;i<34;i++){const a=i*2.4,r=.52*Math.sqrt((i+.5)/34);B('aGesp','c',[(-2.95+r*Math.cos(a))*K,(-.05+r*Math.sin(a)*1.15)*K,.03],.095*K,{a:[-2.95*K,.62*K,.1]})}
 for(let i=0;i<7;i++)T('aNcoc','c',[[-4.28,-1.1+i*.1,.04],[-3.85,-.7+i*.08,.05],[-3.35,-.25+i*.06,.05]].map(q=>q.map((v,j)=>j<2?v*K:v)),.035*K,{a:[-4.5*K,-.8*K,.1]});
 for(let j=0;j<4;j++)T('aNcoc','c',[[-2.45,-.02,-.1-j*.35],[-1.4,.03,-.1-j*.35],[-.6,.08,-.1-j*.35],[-.2,.12,-.1-j*.35]].map(q=>q.map(v=>v*K)),.03*K);
 // lâmina espiral óssea em dois folhetos, e o limbo
 ex('aLami',[[-2.05,.42],[-1.4,.2],[-.75,.12],[-.75,.06],[-2.05,.07]],{b:.012,a:[-1.55,-.12,.1]});ex('aLami',[[-2.05,-.45],[-1.4,-.16],[-.55,-.1],[-.55,.0],[-2.05,-.08]],{b:.012,a:[-1.55,-.12,.1]});ex('aLimb',[[-1.5,.22],[-1.25,.42],[-.95,.56],[-.62,.52],[-.66,.36],[-.5,.14],[-.75,.12]],{b:.03,a:[-1.2,.42,.1]});
 const yb=x=>-.03-.07*(x+.6),R0=[-1.25,.44],R1=[2.02,1.78];
 ex('aBasi',faixa([[-.62,yb(-.62)],[.7,yb(.7)],[2.3,yb(2.3)]],.035),{b:.012,a:[1.75,-.28,.1]});ex('aReis',faixa([R0,[.4,1.13],R1],.022),{b:.008,a:[.3,1.15,.1]});
 const li=arc(0,.1,2.72,2.67,-22,44,24),dent=lin([[1.93,1.72],[2.16,1.2],[2.24,.6],[2.12,.12],[1.98,-.12],[2.2,-.5]],20);ex('aLigs',[...li,...dent],{a:[2.55,.7,.1]});ex('aEstv',faixa([[1.9,1.6],[2.12,1.18],[2.19,.65],[2.1,.3]],.085),{b:.03,a:[2.05,1.1,.1]},null,.02);
 // os três compartimentos, cheios de líquido
 const cima=arc(0,.1,2.7,2.65,43,139,40).map(q=>[Math.max(q[0],-2.02),q[1]]);ex('aRves',[...cima,[-2.02,.45],[-1.3,.46],...lin([R0,[.4,1.13],R1],14)],{op:.2,a:[-.3,2,.1]},null,-.04);
 const bx=arc(0,.1,2.7,2.65,-142,-14,46).map(q=>[Math.max(q[0],-2.02),q[1]]);ex('aRtim',[...bx,[1.9,yb(1.9)],[-.55,yb(-.55)],[-1.4,-.17],[-2.02,-.44]],{op:.2,a:[-.3,-1.6,.1]},null,-.04);
 ex('aDcoc',[R0,[-.95,.56],[-.6,.5],[-.5,.05],[2,yb(2)],[2.12,.6],[1.95,1.6],R1,[.4,1.13]],{op:.22,a:[1.2,1.1,.1]},null,-.04);
 // órgão de Corti
 const Z=[-.12,-.42,-.72,-1.02,-1.32],k3=(a,b,z)=>[a*K,b*K,z*K];
 for(const z of Z){const c=(id,p,q,r,o)=>TV(id,'c',[k3(...p,z),k3((p[0]+q[0])/2,(p[1]+q[1])/2,z),k3(...q,z)],[r*K*.8,r*K,r*K*.85],{n:14,l:14,...o});
  c('aCint',[-.17,.13],[.05,.5],.095,{a:k3(-.2,.3,.05)});for(let i=0;i<3;i++)T('aCint','c',[k3(.0+i*.045,.56,z),k3(-.01+i*.045,.66-.015*i,z)],.013*K);
  T('aCorti','c',[k3(.02,yb(.02)+.03,z),k3(.16,.3,z),k3(.36,.53,z)],.045*K,{a:k3(.38,-.02,.12)});T('aCorti','c',[k3(.72,yb(.72)+.03,z),k3(.56,.3,z),k3(.4,.53,z)],.045*K,{a:k3(.38,-.02,.12)});
  for(let i=0;i<3;i++){const x=.72+i*.26;c('aCext',[x+.13,.2],[x-.02,.52],.068,{a:k3(1.1,.45,.1)});for(let j=0;j<3;j++)T('aCext','c',[k3(x-.07+j*.05,.57,z),k3(x-.075+j*.05,.66,z)],.013*K);c('aCorti',[x+.24,yb(x)+.06],[x+.14,.13],.075,{a:k3(.38,-.02,.12)})}}
 for(const [x,y,r] of [[1.62,.24,.17],[1.6,.03,.14],[1.8,.05,.13],[-.42,.12,.13],[-.36,.3,.1]])TV('aCorti','c',[k3(x,y,0),k3(x,y,-.75),k3(x,y,-1.48)],[r*K,r*K,r*K],{l:16,a:k3(.38,-.02,.12)});
 ex('aTect',faixa([[-.92,.6],[-.3,.74],[.5,.78],[1.42,.7]],k=>.03+.075*Math.sin(Math.PI*Math.min(1,.12+k*.85))),{b:.012,op:.85,a:[.35,.9,.1]})}
};
