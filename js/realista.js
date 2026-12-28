// MODO REALISTA (Definições > Modelo 3D): mais geometria, relevo verdadeiro, mais vasos e luz com muitas mais amostras.
// Só trabalha quando a pessoa o escolhe; nos outros modos este ficheiro não mexe em nada.
window.REALISTA=(()=>{'use strict';
let on=false;try{on=(JSON.parse(localStorage.getItem('neuro3da'))||{}).qual=='real'}catch(e){}
const movel=matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<760;
let resta=movel?9e5:4.2e6;// triângulos novos que ainda se podem criar
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
// ---------- ruído contínuo em 3D, entre -1 e 1
const T=new Float32Array(32768);{let s=7;for(let i=0;i<32768;i++){s=(s*16807)%2147483647;T[i]=s/1073741823.5-1}}
const G=(x,y,z)=>T[(x&31)+((y&31)<<5)+((z&31)<<10)];
function ru(x,y,z){const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);x-=i;y-=j;z-=k;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);const a=1-x,b=1-y;return (1-z)*(b*(a*G(i,j,k)+x*G(i+1,j,k))+y*(a*G(i,j+1,k)+x*G(i+1,j+1,k)))+z*(b*(a*G(i,j,k+1)+x*G(i+1,j,k+1))+y*(a*G(i,j+1,k+1)+x*G(i+1,j+1,k+1)))}
function normais(P,I,n=P.length/3){const N=new Float32Array(n*3);for(let t=0;t<I.length;t+=3){const a=3*I[t],b=3*I[t+1],c=3*I[t+2],ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;N[a]+=x;N[a+1]+=y;N[a+2]+=z;N[b]+=x;N[b+1]+=y;N[b+2]+=z;N[c]+=x;N[c+1]+=y;N[c+2]+=z}
 for(let i=0;i<n;i++){const l=Math.hypot(N[3*i],N[3*i+1],N[3*i+2])||1;N[3*i]/=l;N[3*i+1]/=l;N[3*i+2]/=l}return N}
// divide cada triângulo em quatro; os pontos novos seguem a curva da superfície. Os pontos antigos ficam no início, pela mesma ordem
function refina({P,I,oc,r,N}){const E=I.length,NN=normais(P,I),cap=1<<Math.ceil(Math.log2(E*1.1)),mk=cap-1,ka=new Int32Array(cap).fill(-1),kb=new Int32Array(cap),kv=new Int32Array(cap),A=[],M=new Uint32Array(E);let n=N;const ea=new Uint32Array(E),eb=new Uint32Array(E);
 for(let t=0;t<E;t+=3)for(let k=0;k<3;k++){let a=I[t+k],b=I[t+(k+1)%3];if(a>b){const c=a;a=b;b=c}let h=(Math.imul(a,73856093)^Math.imul(b,19349663))>>>0&mk;while(ka[h]>=0&&(ka[h]!=a||kb[h]!=b))h=h+1&mk;if(ka[h]<0){ka[h]=a;kb[h]=b;kv[h]=n;ea[n-N]=a;eb[n-N]=b;n++}M[t+k]=kv[h]}
 const Q=new Float32Array(n*3),O=new Uint8Array(n),R=r?new Uint8Array(n):null;Q.set(P);O.set(oc);if(R)R.set(r);
 for(let v=N;v<n;v++){const a=ea[v-N],b=eb[v-N],i=3*a,j=3*b,k=3*v,mx=(P[i]+P[j])/2,my=(P[i+1]+P[j+1])/2,mz=(P[i+2]+P[j+2])/2,da=(P[i]-mx)*NN[i]+(P[i+1]-my)*NN[i+1]+(P[i+2]-mz)*NN[i+2],db=(P[j]-mx)*NN[j]+(P[j+1]-my)*NN[j+1]+(P[j+2]-mz)*NN[j+2],lado=NN[i]*NN[j]+NN[i+1]*NN[j+1]+NN[i+2]*NN[j+2],f=.32*ss(.3,.8,lado);
  const meio=Math.abs(P[i])<.008&&Math.abs(P[j])<.008;Q[k]=meio?mx:mx+f*(da*NN[i]+db*NN[j]);Q[k+1]=my+f*(da*NN[i+1]+db*NN[j+1]);Q[k+2]=mz+f*(da*NN[i+2]+db*NN[j+2]);O[v]=oc[a]+oc[b]>>1;if(R)R[v]=r[a]}
 const J=new Uint32Array(E*4);for(let t=0,q=0;t<E;t+=3){const a=I[t],b=I[t+1],c=I[t+2],x=M[t],y=M[t+1],z=M[t+2];J[q++]=a;J[q++]=x;J[q++]=z;J[q++]=x;J[q++]=b;J[q++]=y;J[q++]=z;J[q++]=y;J[q++]=c;J[q++]=x;J[q++]=y;J[q++]=z}
 return {P:Q,I:J,oc:O,r:R,N:n}}
// ---------- relevo de cada tecido, em centímetros, ao longo da normal
const OSSO=/^(calote|facecr|mandib|cervic|ombro|cranio)$/,MUSC=/^(mimica|mastiga|pescoco)$/,LISO=/^(vlat|v3|v4|aqued|dentes|septo)$/;
function relevo(n,M,regs,MF,meia){if(LISO.test(n))return;const {P,I,r,N}=M,Q=normais(P,I);let F=null;
 if(OSSO.test(n))F=(x,y,z)=>{const p=ru(x*5.5,y*5.5,z*5.5);return .009*ru(x*1.7,y*1.7,z*1.7)+.005*ru(x*4.1,y*4.1,z*4.1)+.0022*ru(x*11,y*11,z*11)-.010*ss(.52,.72,p)};
 else if(n=='pele')F=(x,y,z)=>.0050*ru(x*1.5,y*1.5,z*1.5)+.0026*ru(x*4.4,y*4.4,z*4.4)+.0013*ru(x*10,y*10,z*10);
 else if(/^(cortex|insula)$/.test(n))F=(x,y,z)=>.013*ru(x*1.6,y*1.6,z*1.6)+.0065*ru(x*3.8,y*3.8,z*3.8)+.0022*ru(x*9,y*9,z*9);
 else if(n=='cerebelo')F=(x,y,z)=>.005*ru(x*3,y*3,z*3)+.0025*ru(x*8,y*8,z*8);
 else if(/^(dura|foice|tenda|discos)$/.test(n))F=(x,y,z)=>.0035*ru(x*2.6,y*2.6,z*2.6)+.0018*ru(x*8,y*8,z*8);
 else if(/^(parotida|lingua|hipofise|pineal)$/.test(n))F=(x,y,z)=>.016*Math.abs(ru(x*4.2,y*4.2,z*4.2))+.005*ru(x*10,y*10,z*10);
 else F=(x,y,z)=>.0065*ru(x*2.2,y*2.2,z*2.2)+.0032*ru(x*6,y*6,z*6);
 const mu=MUSC.test(n)&&regs;
 for(let i=0;i<N;i++){const k=3*i,x=P[k],y=P[k+1],z=P[k+2],m=meia?ss(.004,.09,Math.abs(x)):1;if(m<=0)continue;let d;
  if(mu){const f=MF[regs[r[i]]];d=.004*ru(x*3,y*3,z*3);if(f){const X=-x*10,Y=z*10,Z=y*10,w=f[0](X,Y,Z)+.9*ru(x*1.3,y*1.3,z*1.3),t=f[1](X,Y,Z),a=Math.abs(ru(w*.52,7.3,regs[r[i]].length+.4)),b=ru(w*1.35,3.1,1.7);d+=(1-.75*t)*(.052*Math.sqrt(Math.min(1,a*2.2))-.030+.016*b)}}
  else d=F(x,y,z);d*=m;P[k]+=Q[k]*d;P[k+1]+=Q[k+1]*d;P[k+2]+=Q[k+2]*d}}
// malha pronta para o modo realista; b0 guarda a malha original para as contas que não precisam de tanto detalhe
function malha(n,M,regs,MF,meia){const t=M.I.length;const B={I:M.I,N:M.N};if(t>resta){relevo(n,M,regs,MF,meia);return M}resta-=t;const R=refina(M);relevo(n,R,regs,MF,meia);R.b0=B;return R}
// núcleos e gânglios: deixam de ser elipsoides perfeitos
function irregular(g,c,amp){const p=g.attributes.position,s=(c[0]*7.1+c[1]*3.7+c[2]*5.3)%31;g.computeBoundingSphere();const R=g.boundingSphere.radius,f=1.5/R;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+amp*ru(x*f+s,y*f,z*f)+amp*.4*ru(x*f*2.7,y*f*2.7+s,z*f*2.7);p.setXYZ(i,x*k,y*k,z*k)}const a=g.attributes.normal.array.slice();g.computeVertexNormals();
 // a costura da esfera fica com as normais antigas, para não se ver
 const N=g.attributes.normal.array,w=g.parameters?g.parameters.widthSegments+1:0;if(w)for(let i=0;i<p.count;i++){const c0=i%w;if(!c0){const j=i+w-1;for(let e=0;e<3;e++)N[3*i+e]=N[3*j+e]=(N[3*i+e]+N[3*j+e])/2}if(i<w||i>=p.count-w)for(let e=0;e<3;e++)N[3*i+e]=a[3*i+e]}return g}
// canto do olho: carúncula, prega semilunar e o fio de lágrima ao longo das pálpebras. Fica preso às pestanas, por isso sai com a pele
function palpebras(pai,mat){const m=(g,o)=>{const q=new THREE.Mesh(g,mat(o));q.raycast=()=>{};pai.add(q);return q},v=(x,y,z)=>new THREE.Vector3(-x/10,z/10,y/10),yO=(x,z,R)=>55+Math.sqrt(Math.max(1,R*R-(x-32)**2-(z+30)**2));
 const bola=(x,y,z,a,b,c,cor)=>{const g=irregular(new THREE.SphereGeometry(1,40,28),[x,y,z],.10);g.scale(a/10,c/10,b/10);const p=v(x,y,z);g.translate(p.x,p.y,p.z);return m(g,{color:cor,roughness:.24,tipo:1.2})};
 bola(20.3,60.3,-31.3,1.7,1.5,1.25,'#c9736a');bola(22.0,60.9,-31.1,.9,1.3,1.9,'#d99a92');
 for(const s of [1,0]){const L=[];for(let u=-11.6;u<=11.9;u+=.9){const t=u/14.2,c=1-t*t,x=32.3+u,z=(s?-30.6+.9*t+4.3*Math.pow(c,.8)*(1+.12*t)-.25:-30.6+.9*t-4.4*Math.pow(c,.9)+.25);L.push(v(x,yO(x,z,13.05),z))}
  const q=m(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L),90,.020,10),{color:'#d9a9a0',roughness:.05,transparent:true,opacity:.3,depthWrite:false});q.material.envMapIntensity=1.2}}
// ---------- olho em corte
// árvores de artérias e veias da retina: saem do disco, contornam a fóvea e não entram no quarto retirado
function retina(R){let s=5;const al=()=>(s=(s*16807)%2147483647)/2147483647,D=new THREE.Vector3(1.1,0,-3.4).setLength(R),F=new THREE.Vector3(-.25,0,-3.5).setLength(R),fora=[];
 const vasos=(ini,r0)=>{const L=[],fila=ini.map(a=>({p:D.clone(),a,r:r0,n:0}));while(fila.length&&L.length<230){const v=fila.shift(),P=[v.p.clone()];let p=v.p.clone(),a=v.a,r=v.r,k=0,lim=v.n?7+al()*16:60;const giro=(al()-.5)*.05;
   // direção tangente: a = 0 para o lado nasal, a = 90 graus para cima
   for(;k<lim;k++){const u=p.clone().normalize(),x=new THREE.Vector3(1,0,0).addScaledVector(u,-u.x).normalize(),y=u.clone().cross(x).multiplyScalar(-1),d=x.multiplyScalar(Math.cos(a)).addScaledVector(y,Math.sin(a));
    const f=p.distanceTo(F);if(f<1.15){d.addScaledVector(p.clone().sub(F).normalize(),(1.15-f)*2.2).normalize()}
    p=p.clone().addScaledVector(d,.13).setLength(R);if(p.z>1.7||p.x<.10&&p.y>-.10||p.distanceTo(F)<.42)break;P.push(p.clone());a+=giro+(al()-.5)*.30;if(!v.n)a+=Math.sin(a)>0?(Math.cos(a)<0?.012:-.012):0;
    if(k>2&&al()<(v.n?.13:.26)&&r>.0065){fila.push({p:p.clone(),a:a+(al()<.5?-1:1)*(.45+al()*.55),r:r*(.55+.2*al()),n:v.n+1});r*=.94}}
   if(P.length>3)L.push({p:P,r:v.r})}return L};
 return [vasos([.75,-.8,-2.05,2.2,-.15],.030),vasos([.98,-1.02,-2.3,1.95,.12],.038)]}
// pregas radiais da íris e processos ciliares
function estrias(g,amp,n){const p=g.attributes.position,q=g.attributes.normal,N0=q.array.slice();for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),r=Math.hypot(x,y)||1,t=Math.atan2(y,x),tg=Math.abs((-y*q.getX(i)+x*q.getY(i))/r);if(tg>.4)continue;const w=Math.abs(ru(t*n/6.283*1.7+40,r*1.3,2.5)),k=amp*(.55*Math.cos(t*n+2.2*ru(t*9,r*1.6,4.1))+.9*w-.35);p.setXYZ(i,x+q.getX(i)*k,y+q.getY(i)*k,p.getZ(i)+q.getZ(i)*k)}
 const ix=g.index,M=normais(p.array,ix.array);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),r=Math.hypot(x,y)||1;if(Math.abs((-y*N0[3*i]+x*N0[3*i+1])/r)>.4)continue;const s=M[3*i]*N0[3*i]+M[3*i+1]*N0[3*i+1]+M[3*i+2]*N0[3*i+2]<0?-1:1;q.setXYZ(i,s*M[3*i],s*M[3*i+1],s*M[3*i+2])}p.needsUpdate=q.needsUpdate=true}
// enquanto se mexe, as mesmas peças com os triângulos de origem; parado, todos
const leve=(fino,I)=>{const q=new THREE.BufferAttribute(I,1);fino.lod=q;q.fino=fino};
const api={solto:false};
function solta(cena,v){api.solto=v;cena.traverse(m=>{const g=m.geometry,x=g&&g.index;if(!x)return;if(v){if(x.lod)g.setIndex(x.lod)}else if(x.fino)g.setIndex(x.fino)})}
return Object.assign(api,{retina,estrias,leve,solta,on,movel,palpebras,ru,malha,normais,irregular})})();
