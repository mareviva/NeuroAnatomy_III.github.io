// Lê as malhas de dados/*.bin. Cada triângulo novo cola-se a uma aresta já conhecida: um símbolo por triângulo,
// e a posição de cada vértice guarda-se como a diferença para o paralelogramo previsto.
window.MALHA=(function(){
'use strict';
const ST=.002; // 0,02 mm, na escala da cena
function le(m){const B=m.b,N=m.n,T=m.t,nS=m.c,nX=m.x,Q=new Int32Array(N*3),I=new Uint32Array(T),oc=new Uint8Array(N),r=m.g?new Uint8Array(N):null;
 let s=m.p,x=s+nS;const v0=x+3*nX,o0=v0+6*N,g0=o0+N,M=T+8;
 const na=new Int32Array(M),nb=new Int32Array(M),nx=new Int32Array(M),pv=new Int32Array(M),op=new Int32Array(M),vv=new Uint8Array(M),st=new Int32Array(M);let k=0,sp=0,n=0,t=0;
 const z=i=>{const a=B[i]|B[i+3*N]<<8;return a>>1^-(a&1)},ex=()=>{const a=B[x]|B[x+nX]<<8|B[x+2*nX]<<16;x++;return a};
 const no=(a,b,o)=>{na[k]=a;nb[k]=b;op[k]=o;vv[k]=1;return k++},liga=(a,b)=>{nx[a]=b;pv[b]=a};
 const canto=()=>{const d=ex();if(d)return n-d;const u=n-1;for(let e=0;e<3;e++)Q[3*n+e]=(u<0?0:Q[3*u+e])+z(v0+e*N+n);oc[n]=(u<0?0:oc[u])+B[o0+n];if(r)r[n]=(u<0?0:r[u])+B[g0+n];return n++};
 while(t<T){const a0=canto(),b0=canto(),c0=canto();I[t++]=a0;I[t++]=b0;I[t++]=c0;const p=no(a0,b0,c0),q=no(b0,c0,a0),w=no(c0,a0,b0);liga(p,q);liga(q,w);liga(w,p);sp=0;st[sp++]=w;st[sp++]=q;st[sp++]=p;
  while(sp){const e=st[--sp];if(!vv[e])continue;const f=nx[e],g=pv[e],a=na[e],b=nb[e];
   if(f==g&&f!=e&&na[f]==b&&nb[f]==a){vv[e]=vv[f]=0;continue}
   const y=B[s++];if(y==4)continue;let v;
   if(y==0){v=n++;const c=op[e];for(let d=0;d<3;d++)Q[3*v+d]=Q[3*a+d]+Q[3*b+d]-Q[3*c+d]+z(v0+d*N+v);oc[v]=(oc[a]+oc[b]>>1)+B[o0+v];if(r)r[v]=r[a]+B[g0+v];
    const p1=no(a,v,b),p2=no(v,b,a);liga(g,p1);liga(p1,p2);liga(p2,f);vv[e]=0;st[sp++]=p1;st[sp++]=p2}
   else if(y==1){v=nb[f];const p1=no(a,v,b),h=nx[f];liga(g!=f?g:p1,p1);liga(p1,h!=e?h:p1);vv[e]=vv[f]=0;st[sp++]=p1}
   else if(y==2){v=na[g];const p1=no(v,b,a),h=pv[g];liga(h!=e?h:p1,p1);liga(p1,f!=g?f:p1);vv[e]=vv[g]=0;st[sp++]=p1}
   else if(y==3){const w1=k-ex();v=na[w1];let p3=pv[w1];const p1=no(a,v,b),p2=no(v,b,a);liga(pv[e]!=e?pv[e]:p2,p1);if(p3==e)p3=p1;liga(p3,p2);liga(p2,nx[e]);liga(p1,w1);vv[e]=0;st[sp++]=p1;st[sp++]=p2}
   else{v=n-ex();const p1=no(a,v,b),p2=no(v,b,a);liga(g,p1);liga(p1,p2);liga(p2,f);vv[e]=0;st[sp++]=p1;st[sp++]=p2}
   I[t++]=b;I[t++]=a;I[t++]=v}}
 const P=new Float32Array(N*3);for(let i=0;i<N;i++){P[3*i]=-Q[3*i]*ST;P[3*i+1]=Q[3*i+2]*ST;P[3*i+2]=Q[3*i+1]*ST}
 return {P,I,oc,r,N}}
const gz=async b=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
// cabeçalho em texto, corpo comprimido com todas as malhas e, no fim, os volumes dos cortes
async function abre(F){const n=new DataView(F.buffer,F.byteOffset).getUint32(0,true),c=JSON.parse(new TextDecoder().decode(F.subarray(4,4+n)));let q=4+n;const b=await gz(F.subarray(q,q+=c.l)),w={};for(const i in c.w){const {l,...x}=c.w[i];w[i]={...x,u:await gz(F.subarray(q,q+=l))}}
 let p=0;for(const i of Object.keys(c.m).sort()){const m=c.m[i];m.p=p;p+=m.c+3*m.x+7*m.n+(m.g?m.n:0)}return {b,m:c.m,w}}
// modo leve: junta os vértices que caem na mesma célula, viram para o mesmo lado e são da mesma região
function reduz({P,I,oc,r,N},meia){const T=I.length;let cel=0,q=0;for(let t=0;t<T;t+=99){const a=3*I[t],b=3*I[t+1];cel+=Math.hypot(P[a]-P[b],P[a+1]-P[b+1],P[a+2]-P[b+2]);q++}cel*=2.1/q;const n=new Float32Array(N*3);for(let t=0;t<T;t+=3){const a=3*I[t],b=3*I[t+1],c=3*I[t+2],ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],wx=P[c]-P[a],wy=P[c+1]-P[a+1],wz=P[c+2]-P[a+2],x=uy*wz-uz*wy,y=uz*wx-ux*wz,z=ux*wy-uy*wx;for(const e of [a,b,c]){n[e]+=x;n[e+1]+=y;n[e+2]+=z}}
 const K=new Map(),de=new Uint32Array(N),A=[],C=[],O=[],G=[];for(let i=0;i<N;i++){const x=n[3*i],y=n[3*i+1],z=n[3*i+2],ax=Math.abs(x),ay=Math.abs(y),az=Math.abs(z),l=ax>=ay&&ax>=az?(x>0?0:1):ay>=az?(y>0?2:3):z>0?4:5,meio=meia&&Math.abs(P[3*i])<.008?1:0;
  const k=((Math.floor(P[3*i]/cel)+2048)*16777216+(Math.floor(P[3*i+1]/cel)+2048)*4096+Math.floor(P[3*i+2]/cel)+2048)*768+(l*2+meio)*64+(r?r[i]:0);let j=K.get(k);if(j===undefined){K.set(k,j=C.length);C.push(0);O.push(0);G.push(r?r[i]:0);A.push(0,0,0)}de[i]=j;C[j]++;O[j]+=oc[i];for(let e=0;e<3;e++)A[3*j+e]+=P[3*i+e]}
 const M=C.length,J=[];for(let i=0;i<M;i++){for(let e=0;e<3;e++)A[3*i+e]/=C[i];O[i]/=C[i]}for(let t=0;t<T;t+=3){const a=de[I[t]],b=de[I[t+1]],c=de[I[t+2]];if(a!=b&&b!=c&&a!=c)J.push(a,b,c)}
 return {P:Float32Array.from(A),I:Uint32Array.from(J),oc:Uint8Array.from(O),r:r?Uint8Array.from(G):null,N:M}}
return {le,abre,reduz}})();
