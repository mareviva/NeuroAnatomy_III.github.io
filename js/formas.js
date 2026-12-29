// FORMAS: ajudantes comuns às peças feitas por código (ouvido, nariz e faringe).
window.FORMAS=(()=>{'use strict';
const V=q=>new THREE.Vector3(...q),mais=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k),uni=a=>{const h=Math.hypot(...a);return a.map(v=>v/h)},vet=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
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
// tubo de raio variável, com as pontas arredondadas
function tubo(P,R,o={}){const c=new THREE.CatmullRomCurve3(P.map(V),false,'centripetal'),n=o.n||Math.max(24,P.length*14),l=o.l||18,g=new THREE.TubeGeometry(c,n,1,l,false),p=g.attributes.position,r=typeof R=='function'?R:typeof R=='number'?()=>R:k=>{const x=k*(R.length-1),i=Math.min(R.length-2,Math.floor(x)),t=x-i;return R[i]+(R[i+1]-R[i])*t*t*(3-2*t)};
 for(let i=0;i<p.count;i++){const k=Math.floor(i/(l+1))/n,q=c.getPointAt(k),e=o.aberto?1:Math.sqrt(Math.min(1,.02+Math.min(k,1-k)*n/2.2)),f=r(k)*e;p.setXYZ(i,q.x+(p.getX(i)-q.x)*f,q.y+(p.getY(i)-q.y)*f,q.z+(p.getZ(i)-q.z)*f)}g.computeVertexNormals();return g}
return {V,mais,uni,vet,forma,cp,el,jun,cad,curva,tubo}})();
