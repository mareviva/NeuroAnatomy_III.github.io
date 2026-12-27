// RM E TAC: fatias simuladas a partir do modelo. Cada malha é cortada pelo plano, preenchida e pintada com o cinzento do seu tecido.
// mm: x = direita do doente, y = anterior, z = cima. Convenção radiológica: a direita do doente fica à esquerda da imagem.
window.IMAGEM=function(o){'use strict';const {geo,D,VOL,lerV,BOLAS,TUBOS,sup}=o;
const N=440,MM=236,PX=MM/N,CEN={x:0,y:-14,z:-22};
// tecido: [nome para quem não tem ficha, HU, T1, T2, FLAIR]
const TEC={ar:['Ar',-1000,3,3,3],mole:['Gordura e tecidos moles',-75,186,140,135],pele:['Pele',35,120,85,85],musc:['Músculo',55,92,52,58],gland:['Glândula',25,130,120,115],osso:['Osso compacto',1150,14,10,12],diploe:['Díploe (osso esponjoso)',480,150,95,95],dente:['Dente',1900,8,6,8],disco:['Disco intervertebral',80,95,130,110],cart:['Cartilagem',90,85,80,80],lcr:['LCR',6,24,246,20],cz:['Substância cinzenta',38,112,142,152],br:['Substância branca',28,170,92,108],tr:['Tronco cerebral',31,152,100,116],nb:['Núcleo da base',37,124,126,138],gp:['Globo pálido',37,140,84,104],tal:['Tálamo',36,132,122,134],fe:['Núcleo rico em ferro',37,122,66,90],dura:['Dura-máter',58,70,30,60],vaso:['Vaso',44,14,8,12],seio:['Seio venoso',56,40,24,30],vit:['Humor vítreo',8,26,248,30],lente:['Cristalino',75,120,34,60],escl:['Esclera',50,70,30,45],nervo:['Nervo',34,130,95,110],calc:['Calcificação',140,90,50,70],hip:['Hipófise',42,140,120,120],
 sang:['Sangue agudo',72,105,60,95],sangs:['Sangue subaracnoideu',64,60,150,215],edema:['Edema',20,92,205,215],enf:['Enfarte',22,94,196,204],enfb:['Enfarte',17,120,182,190]};
const MAL=[['mimica','musc'],['mastiga','musc'],['lingua','musc'],['parotida','gland'],['facecr','osso'],['calote','osso'],['cranio','osso'],['mandib','osso'],['cervic','osso'],['discos','disco'],['larin','cart'],['dentes','dente']];
const ENC=[['medula','tr'],['tronco','tr'],['caloso','br'],['capsula','br'],['fornix','br'],['septo','br'],['claustro','nb'],['putamen','nb'],['gpe','gp'],['gpi','gp'],['caudado','nb'],['accumbens','nb'],['talamo','tal'],['cgl','tal'],['cgm','tal'],['hipotalamo','tal'],['mamilar','br'],['subtal','fe'],['negra','fe'],['rubro','fe'],['amigdala','cz'],['hipocampo','cz'],['dentgy','cz'],['dentado','fe'],['hipofise','hip'],['habenula','tal'],['vlat','lcr'],['v3','lcr'],['aqued','lcr'],['v4','lcr'],['pineal','calc'],['foice','dura'],['tenda','dura']];
// cavidades com ar, que o modelo 3D não tem
const AR=[['Seio maxilar',[25,50,-59],[11,13,12]],['Seio frontal',[9,71,-6],[9,3.4,9]],['Seio esfenoidal',[7,15,-38],[6,9,6.5]],['Células etmoidais',[8.5,42,-33],[4,13,7]],['Cavidade nasal',[6,44,-52],[4.6,25,16]],['Nasofaringe',[0,3,-62],[9,8,12]],['Orofaringe',[0,-9,-93],[9,5,16]],['Células mastoideias',[51,-37,-47],[5.5,8,9]]];
const VASOS=/^(aci|aca|acm|acp|basilar|vert|acoa|acop|vji)$/,SEIOS=/^(sss|sreto|strans|ssig|torcula|galeno)$/;
const LES={
 '':{n:'Normal'},
 epi:{n:'Hematoma epidural',cor:'#c81e2b'},sub:{n:'Hematoma subdural'},hsa:{n:'Hemorragia subaracnoideia'},hic:{n:'Hemorragia dos núcleos da base'},acm:{n:'Enfarte da ACM'},acp:{n:'Enfarte da ACP'},aca:{n:'Enfarte da ACA'},hid:{n:'Hidrocefalia obstrutiva'}};
const COD=[],nov=(t,n,nome)=>{COD.push({t,n,nome});return COD.length-1};
const C={fora:nov('ar','','Ar, fora da cabeça'),mole:nov('mole',''),pele:nov('pele','pele'),diploe:nov('diploe','diploe'),lcr:nov('lcr','','Espaço subaracnoideu (LCR)'),cz:nov('cz','cortex'),br:nov('br','branca'),czc:nov('cz','cerebelo'),brc:nov('br','cbranca'),vaso:nov('vaso','v'),seio:nov('seio','v'),olho:nov('vit','olho'),escl:nov('escl','olho'),lente:nov('lente','olho','Cristalino'),nervo:nov('nervo','II'),sang:nov('sang','','Hematoma'),sangs:nov('sangs','','Sangue no espaço subaracnoideu'),edema:nov('edema','','Edema à volta do hematoma'),enf:nov('enf','','Enfarte'),enfb:nov('enfb','','Enfarte'),dura:nov('dura','dura')};
for(const [n,t] of [...MAL,...ENC])C['m_'+n]=nov(t,n);AR.forEach((a,i)=>C['a'+i]=nov('ar','',a[0]+' (ar)'));
// ---------- geometria do corte
const AX={z:{u:'x',v:'y',su:-1,d:2},y:{u:'x',v:'z',su:-1,d:1},x:{u:'y',v:'z',su:-1,d:0}};
const mmDe=(ax,pos,i,j)=>{const a=AX[ax],p={[ax]:pos};p[a.u]=CEN[a.u]+a.su*((i+.5)*PX-MM/2);p[a.v]=CEN[a.v]-((j+.5)*PX-MM/2);return p};
const pxDe=(ax,p)=>{const a=AX[ax];return [((p[a.u]-CEN[a.u])*a.su+MM/2)/PX-.5,(MM/2-(p[a.v]-CEN[a.v]))/PX-.5]};
const eixo={x:0,y:2,z:1};// posição em P (cena): x=-P0*10, z=P1*10, y=P2*10
const linhas=Array.from({length:N},()=>[]);
function corta(n,ax,pos,f,risca){const g=geo(n),P=g.P,I=g.I,m=D[n].m?[1,-1]:[1],a=AX[ax],ku=eixo[a.u],kv=eixo[a.v],kd=eixo[ax];
 for(const s of m){const fd=ax=='x'?-10*s:10,fu=(a.u=='x'?-10*s:10)*a.su/PX,ou=(MM/2-CEN[a.u]*a.su)/PX-.5,fv=-10/PX,ov=(MM/2+CEN[a.v])/PX-.5,p0=pos/fd;let q=0;for(const l of linhas)l.length=0;
  for(let i=0;i<I.length;i+=3){const A=3*I[i],B=3*I[i+1],K=3*I[i+2],x=P[A+kd]-p0,y=P[B+kd]-p0,z=P[K+kd]-p0,X=x>=0,Y=y>=0,Z=z>=0;if(X==Y&&Y==Z)continue;let h=0,u0,v0,u1,v1;
   const c=(a1,b1,d1,d2)=>{const t=d1/(d1-d2),u=(P[a1+ku]+(P[b1+ku]-P[a1+ku])*t)*fu+ou,v=(P[a1+kv]+(P[b1+kv]-P[a1+kv])*t)*fv+ov;if(h++){u1=u;v1=v}else{u0=u;v0=v}};
   if(X!=Y)c(A,B,x,y);if(Y!=Z)c(B,K,y,z);if(Z!=X)c(K,A,z,x);if(risca){const m=Math.ceil(Math.hypot(u1-u0,v1-v0)/.45)+1;for(let h=0;h<=m;h++){const i=Math.round(u0+(u1-u0)*h/m),j=Math.round(v0+(v1-v0)*h/m);if(i>=0&&j>=0&&i<N&&j<N)f(j*N+i)}}if(v0==v1)continue;if(v0>v1){let t=v0;v0=v1;v1=t;t=u0;u0=u1;u1=t}
   for(let r=Math.max(0,Math.ceil(v0));r<v1&&r<N;r++){linhas[r].push(u0+(u1-u0)*(r-v0)/(v1-v0));q++}}
  let ant=null;if(q)for(let r=0;r<N;r++){let l=linhas[r];if(l.length&1)l=ant||l;if(l.length<2){ant=null;continue}l.sort((e,b)=>e-b);ant=l.slice();for(let k=0;k+1<l.length;k+=2){const e=Math.min(N-1,Math.floor(l[k+1]));for(let i=Math.max(0,Math.ceil(l[k]));i<=e;i++)f(r*N+i)}}}}
function elipse(ax,pos,c,r,m,f){for(const s of m?[1,-1]:[1]){const q={x:c[0]*s,y:c[1],z:c[2]},R={x:r[0],y:r[1],z:r[2]},d=(pos-q[ax])/R[ax];if(Math.abs(d)>=1)continue;const k=Math.sqrt(1-d*d),a=AX[ax],[u,v]=pxDe(ax,q),ru=R[a.u]*k/PX,rv=R[a.v]*k/PX;for(let j=Math.max(0,Math.ceil(v-rv));j<=v+rv&&j<N;j++){const w=ru*Math.sqrt(Math.max(0,1-((j-v)/rv)**2));for(let i=Math.max(0,Math.ceil(u-w));i<=u+w&&i<N;i++)f(j*N+i)}}}
function tubo(ax,pos,t,rm,f){const e={x:0,y:1,z:2}[ax],r=Math.max(rm,t.r);for(const s of t.m===0?[1]:[1,-1]){const L=t.p.map(q=>q.length==2?[sup(q[0],q[1]),q[0],q[1]]:q);for(let i=0;i+1<L.length;i++){const A=L[i],B=L[i+1],a=A[e]*(e?1:s),b=B[e]*(e?1:s);if(Math.min(a,b)-r>pos||Math.max(a,b)+r<pos)continue;const n=Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2])/.6);for(let k=0;k<=n;k++){const q=A.map((x,j)=>x+(B[j]-x)*k/n);q[0]*=s;elipse(ax,pos,q,[r,r,r],0,f)}}}}
// distância (px) até ao primeiro ponto fora da máscara, ou até à máscara
function dist(M){const d=new Float32Array(N*N);for(let i=0;i<N*N;i++)d[i]=M[i]?1e4:0;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(!d[k])continue;let q=d[k];if(i)q=Math.min(q,d[k-1]+1);if(j){q=Math.min(q,d[k-N]+1);if(i)q=Math.min(q,d[k-N-1]+1.414);if(i<N-1)q=Math.min(q,d[k-N+1]+1.414)}d[k]=q}
 for(let j=N-1;j>=0;j--)for(let i=N-1;i>=0;i--){const k=j*N+i;if(!d[k])continue;let q=d[k];if(i<N-1)q=Math.min(q,d[k+1]+1);if(j<N-1){q=Math.min(q,d[k+N]+1);if(i<N-1)q=Math.min(q,d[k+N+1]+1.414);if(i)q=Math.min(q,d[k+N-1]+1.414)}d[k]=q}return d}
const neg=M=>{const q=new Uint8Array(M.length);for(let i=0;i<q.length;i++)q[i]=M[i]?0:1;return q};
// de que artéria é este ponto do hemisfério
const terr=(x,y,z)=>{x=Math.abs(x)+1.6*Math.sin(y*.31+z*.2)+1.1*Math.sin(z*.43-y*.17);const g=(a,b)=>Math.atan2(a,b)*57.3;const o=2.4*Math.sin(x*.37)+1.5*Math.sin(x*.8+y*.2);if(z+o<-10&&y<-12&&x<47||y<-44&&z+o<30-(-44-y)*.1&&g(x-7,-44-y)<41)return 'acp';if(x<9+Math.max(0,z-34)*.42&&z>-16&&y>-74||y>8&&g(x-8,y-8)<(z>-4?31:22))return 'aca';return 'acm'};
// ---------- o mapa de tecidos de uma fatia
function fatia(ax,pos,les,lado){const L=new Uint8Array(N*N),n=N*N,S=lado=='E'?-1:1;let bar=new Uint8Array(n);const temCab=!!D.pele;
 if(temCab){corta('pele',ax,pos,i=>{bar[i]=1;L[i]=C.pele},1);elipse(ax,pos,[32,55,-30],[12.6,12.6,12.6],1,i=>{bar[i]=1})}
 // fora da cabeça: enche a partir de cima e dos lados
 const fora=new Uint8Array(n);if(temCab){const dl=dist(neg(bar)),pil=[];const mete=i=>{if(!fora[i]&&dl[i]>1.5){fora[i]=1;pil.push(i)}};for(let i=0;i<N;i++){mete(i);mete(i*N);mete(i*N+N-1)}while(pil.length){const i=pil.pop(),x=i%N;if(x)mete(i-1);if(x<N-1)mete(i+1);if(i>=N)mete(i-N);if(i<n-N)mete(i+N)}
  const df=dist(neg(fora));for(let i=0;i<n;i++)if(!bar[i]&&df[i]<2.6&&!fora[i])fora[i]=1;const db=dist(neg(fora));for(let i=0;i<n;i++)if(!fora[i])L[i]=db[i]*PX<1.6?C.pele:C.mole}
 for(const [m] of MAL)if(D[m]){const c=C['m_'+m];corta(m,ax,pos,i=>{L[i]=c})}
 const cerebro=VOL.cerebro,cb=VOL.cerebelo;
 // fecha a falha do corte da calote; díploe: miolo dos ossos espessos
 const os=new Uint8Array(n),ehO=COD.map(c=>c.t=='osso');for(let i=0;i<n;i++)os[i]=ehO[L[i]]?1:0;if(D.dura){const Du=new Uint8Array(n),I=new Uint8Array(n),pil=[],em=k=>mmDe(ax,pos,k%N,k/N|0).z>-13;corta('dura',ax,pos,i=>{Du[i]=1},1);const Ce=new Uint8Array(n).fill(1);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,p=mmDe(ax,pos,i,j);if(p.z>-20&&Math.abs(p.x)<78&&p.y<76&&p.y>-114&&lerV(cerebro,Math.abs(p.x),p.y,p.z)[0]<=0){Ce[k]=0;if(p.z>-11&&!Du[k]&&!os[k]){I[k]=1;pil.push(k)}}}const dC=dist(Ce);while(pil.length){const k=pil.pop();for(const q of [k-1,k+1,k-N,k+N])if(q>=0&&q<n&&!I[q]&&!Du[q]&&!fora[q]&&!os[q]&&dC[q]*PX<5.5&&em(q)){I[q]=1;pil.push(q)}}
  for(let i=0;i<n;i++)I[i]=I[i]||Du[i]?0:1;const di=dist(I),R=new Uint8Array(n);for(let k=0;k<n;k++)if(fora[k])for(const q of [k-1,k+1,k-N,k+N])if(q>=0&&q<n&&!fora[q]&&!R[q]){R[q]=1;pil.push(q)}while(pil.length){const k=pil.pop();for(const q of [k-1,k+1,k-N,k+N])if(q>=0&&q<n&&!R[q]&&!fora[q]&&!os[q]&&I[q]){R[q]=1;pil.push(q)}}for(let k=0;k<n;k++)if(R[k]&&I[k]&&!os[k]&&!fora[k]&&L[k]!=C.pele&&di[k]*PX<5&&mmDe(ax,pos,k%N,k/N|0).z>-9){os[k]=1;L[k]=C.m_calote}}const dO=dist(os);for(let i=0;i<n;i++)if(os[i]&&dO[i]*PX>1.25)L[i]=C.diploe;
 if(temCab)AR.forEach((a,q)=>elipse(ax,pos,a[1],a[2],a[1][0]!=0,i=>{if(!fora[i]&&(q!=7||(i*7919%13)<9))L[i]=C['a'+q]}));
 elipse(ax,pos,[32,55,-30],[12,12,12],1,i=>{L[i]=C.escl});elipse(ax,pos,[32,55,-30],[11,11,11],1,i=>{L[i]=C.olho});elipse(ax,pos,[32,62.6,-30],[4.6,2,4.6],1,i=>{L[i]=C.lente});
 for(const t of TUBOS)if(t.id=='II')tubo(ax,pos,t,1.8,i=>{L[i]=C.nervo});
 // interior do crânio
 const E=new Uint8Array(n),dent=new Uint8Array(n);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(os[k])continue;const p=mmDe(ax,pos,i,j);if(p.z<-76||p.y>76||p.y<-114||Math.abs(p.x)>78)continue;
  const A=lerV(cerebro,Math.abs(p.x),p.y,p.z),B=lerV(cb,p.x,p.y,p.z);let c=0;if(A[0]<=0&&A[0]<=B[0])c=A[1]>2.55?C.br:C.cz;else if(B[0]<=0)c=B[1]>1.05?C.brc:C.czc;if(c)L[k]=E[k]=c}
 // LCR: cresce a partir do encéfalo e da medula até encontrar osso
 {const g=new Float32Array(n);let fr=[];const poe=(k,v)=>{if(!g[k]){g[k]=v;fr.push(k)}};for(let k=0;k<n;k++)if(E[k])poe(k,18);for(const m of ['tronco','medula'])corta(m,ax,pos,k=>{poe(k,m=='tronco'?18:6)});while(fr.length){const q=fr;fr=[];for(const k of q){const v=g[k]-(mmDe(ax,pos,k%N,k/N|0).z>-14?.25:1);if(v<1)continue;for(const d of [1,-1,N,-N]){const w=k+d;if(w<0||w>=n||g[w]||os[w]||fora[w])continue;const p=mmDe(ax,pos,w%N,w/N|0);if(v<13&&p.z<-22&&(p.y>6||Math.abs(p.x)>30)||p.z<-72&&v<13&&g[k]>6&&v>6)continue;if(p.z<-74&&v>7)continue;poe(w,v)}}}
  for(let k=0;k<n;k++)if(g[k]){dent[k]=1;if(!E[k])L[k]=C.lcr}}
 for(const [m] of ENC){const c=C['m_'+m],du=c==C.m_foice||c==C.m_tenda;corta(m,ax,pos,i=>{if(du&&E[i])return;L[i]=E[i]=c;dent[i]=1})}
 for(const t of TUBOS){if(VASOS.test(t.id))tubo(ax,pos,t,t.r*.9,i=>{L[i]=C.vaso});if(SEIOS.test(t.id))tubo(ax,pos,t,t.r*1.1,i=>{L[i]=C.seio;dent[i]=1})}
 let R=L;if(les)R=lesao(L,ax,pos,les,S,dent);return {L:R,ax,pos}}
const lisa=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function lesao(L0,ax,pos,les,S,dent){const n=N*N;let L=L0.slice();const a=AX[ax],par=i=>L0[i]==C.cz||L0[i]==C.br||COD[L0[i]].n&&ENC.some(e=>e[0]==COD[L0[i]].n);
 // efeito de massa: o encéfalo desvia-se da lesão
 const des=(cx,cy,cz,amp,raio)=>{const O=L.slice();for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(!dent[k])continue;const p=mmDe(ax,pos,i,j),d=[p.x-cx*S,p.y-cy,p.z-cz],r=Math.hypot(...d)||1,w=amp*Math.exp(-r*r/(raio*raio));if(w<.3||p.z<-22)continue;const q={x:p.x-d[0]/r*w,y:p.y-d[1]/r*w,z:p.z-d[2]/r*w},[u,v]=pxDe(ax,q),m=Math.round(v)*N+Math.round(u);if(dent[m])L[k]=O[m]}};
 const cada=f=>{for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(dent[k]){const c=f(mmDe(ax,pos,i,j),k);if(c)L[k]=c}}};
 if(les=='epi'||les=='sub'){const E=les=='epi',c=E?[14,14,27,29,15]:[-14,24,72,50,9];des(E?74:78,c[0],c[1],E?9:7,E?46:60);cada(p=>{if(p.x*S<4)return 0;const q=((p.y-c[0])/c[2])**2+((p.z-c[1])/c[3])**2;if(q>=1)return 0;const e=c[4]*Math.pow(1-q,E?.62:.34);return p.x*S>sup(p.y,p.z)+1.4-e&&sup(p.y,p.z)>14?C.sang:0})}
 if(les=='hic'){des(26,-2,4,6,40);cada(p=>{const r=Math.hypot((p.x*S-27-.0*p.y)/10,(p.y+2)/19,(p.z-4)/13)+.05*Math.sin(p.y*.7)+.05*Math.cos(p.z*.8);return r<1?C.sang:r<1.38?C.edema:0})}
 if(les=='hsa')cada((p,k)=>L0[k]==C.lcr&&(Math.hypot(p.x/60,(p.y-2)/50,(p.z+14)/32)<1+.1*Math.sin(p.x*.4+p.y*.3)||Math.abs(p.x)<3.5&&p.y>8&&p.z<30)?C.sangs:0);
 if(les=='acm'||les=='aca'||les=='acp')cada((p,k)=>{if(p.x*S<1||!par(k)||p.z<-34)return 0;const c=COD[L0[k]];if(c.t=='lcr'||c.t=='dura'||c.t=='tr'||c.n=='cerebelo')return 0;const prof=/^(putamen|caudado|capsula|gpe|gpi|claustro|talamo|hipocampo|dentgy|amigdala)$/.test(c.n);if(prof)return les=='acm'&&/^(putamen|caudado|claustro|capsula)$/.test(c.n)&&p.z>-8||les=='acp'&&/^(talamo|hipocampo)$/.test(c.n)&&p.y+2*Math.sin(p.x*.5)<-14?C.enf:0;if(c.n=='caloso')return les=='aca'&&p.y>-28?C.enf:0;return terr(p.x,p.y,p.z)==les?(c.t=='br'?C.enfb:C.enf):0});
 if(les=='hid'){const M=new Uint8Array(n),M3=new Uint8Array(n),Q=new Uint8Array(n);corta('vlat',ax,pos,i=>{M[i]=1});corta('v3',ax,pos,i=>{M3[i]=1});for(let i=0;i<n;i++)Q[i]=L0[i]==C.lcr?1:0;const d=dist(neg(M)),d3=dist(neg(M3)),dq=dist(Q);
  cada((p,k)=>{const l=L0[k],x=Math.abs(p.x);if(l==C.m_foice)return 0;if(l==C.lcr)return dq[k]*PX<1.5&&p.z>-8?C.cz:0;if(M3[k]||d3[k]*PX<2.4&&p.z<9)return C.m_v3;if(x<.9)return 0;return d[k]*PX<(p.z<-6?4.5:7)+.7*Math.sin(p.y*.35)&&(p.z>10||x>7)?C.m_vlat:0})}
 return L}
// ---------- de tecido a imagem
const SEQ={tc:['TC cérebro',1],osso:['TC osso',1],t1:['T1',2],t2:['T2',3],fl:['FLAIR',4]};
const G=new Float32Array(N*N),G2=new Float32Array(N*N);let rui=null;
function pinta(F,seq,img,marca){const T=COD.map(c=>{const t=TEC[c.t];if(seq=='tc')return Math.max(-12,Math.min(270,t[1]/80*255));if(seq=='osso')return (t[1]+500)/2000*255;return t[SEQ[seq][1]]}),n=N*N,L=F.L;
 if(!rui){rui=new Float32Array(65536);let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<65536;i++)rui[i]=Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.2832*r())}
 for(let i=0;i<n;i++)G[i]=T[L[i]];
 // volume parcial: cada píxel mistura os vizinhos
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,e=i?k-1:k,d=i<N-1?k+1:k;G2[k]=.25*G[e]+.5*G[k]+.25*G[d]}for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,e=j?k-N:k,d=j<N-1?k+N:k;G[k]=.25*G2[e]+.5*G2[k]+.25*G2[d]}
 const d=img.data,q0=(Math.round(F.pos*37)*7919+(F.ax=='y'?4000:F.ax=='x'?9000:0))>>>0,am=seq=='tc'?9:seq=='osso'?3.5:5,rm=seq!='tc'&&seq!='osso';let s=q0*48271%65521;
 for(let k=0;k<n;k++){s=(s*75+74)%65537;const z=rui[s&65535],lf=rui[((k%N>>3)+(k/N>>3)*131+q0)&65535];let g=G[k];if(rm){g*=1+.05*Math.cos((k%N-N/2)/N*3)*Math.cos((k/N-N/2)/N*3);if(g>30)g+=lf*1.6}g=Math.max(0,Math.min(255,g+z*(L[k]==C.fora&&rm?2:am)));let r=g,v=g,b=g;if(marca&&marca[k]){r=g*.45+140;v=g*.45+106;b=g*.45+14}const o4=4*k;d[o4]=r;d[o4+1]=v;d[o4+2]=b;d[o4+3]=255}return img}
// região da malha mais perto do ponto tocado
function regiao(m,p,fora){const g=geo(m);if(!g.r)return m;let bd=1e9,b=-1;const s=D[m].m&&p.x<0?-1:1;for(let i=0;i<g.N;i++){if(fora&&g.regs[g.r[i]]==fora)continue;const d=(-10*g.P[3*i]*s-p.x)**2+(10*g.P[3*i+2]-p.y)**2+(10*g.P[3*i+1]-p.z)**2;if(d<bd){bd=d;b=g.r[i]}}return g.regs[b]}
function toca(F,i,j){if(i<0||j<0||i>=N||j>=N)return null;const p=mmDe(F.ax,F.pos,i,j),c=COD[F.L[j*N+i]];let id=c.n;
 if(id=='cortex'){id=regiao('cortex',p,'hilo');if(Math.abs(p.x)<43&&Math.abs(p.x)>27&&p.y>-24&&p.y<26&&p.z>-18&&p.z<18){const a=near('insula',p),b=near('cortex',p);if(a<b)id=regiao('insula',p)}}else if(id=='v'||id=='II'||c.t=='vaso'||c.t=='seio'){let bd=1e9;for(const t of TUBOS){if(!(VASOS.test(t.id)||SEIOS.test(t.id)||t.id=='II'))continue;for(const s of t.m===0?[1]:[1,-1])for(let k=0;k+1<t.p.length;k++)for(let w=0;w<=6;w++){const A=t.p[k],B=t.p[k+1];if(A.length==2||B.length==2)continue;const d=(s*(A[0]+(B[0]-A[0])*w/6)-p.x)**2+(A[1]+(B[1]-A[1])*w/6-p.y)**2+(A[2]+(B[2]-A[2])*w/6-p.z)**2;if(d<bd){bd=d;id=t.id}}}}
 else if(id=='diploe'){let bd=1e9;for(const m of ['calote','facecr','cranio','mandib','cervic'])if(D[m]){const d=near(m,p);if(d<bd){bd=d;id=m}}if(D[id]&&D[id].g)id=regiao(id,p);return {id,nome:TEC.diploe[0],p,les:false}}
 else if(id&&D[id]&&D[id].g)id=regiao(id,p);
 return {id:id||null,nome:c.nome||TEC[c.t][0],p,lado:p.x>=0?'D':'E',cod:F.L[j*N+i]}}
function near(m,p){const g=geo(m),s=D[m].m&&p.x<0?-1:1;let b=1e9;for(let i=0;i<g.N;i++){const d=(-10*g.P[3*i]*s-p.x)**2+(10*g.P[3*i+2]-p.y)**2+(10*g.P[3*i+1]-p.z)**2;if(d<b)b=d}return b}
// píxeis de uma estrutura nesta fatia, para a acender
function marca(F,id){const M=new Uint8Array(N*N);let q=0;const poe=i=>{if(!M[i]){M[i]=1;q++}};let m=[...ENC,...MAL].map(e=>e[0]).find(e=>D[e]&&(e==id||D[e].g&&D[e].g.includes(id)))||['cortex','insula','cerebelo'].find(e=>D[e].g.includes(id));
 if(id=='branca'||id=='cbranca'||id=='pele'){const c=C[{branca:'br',cbranca:'brc',pele:'pele'}[id]];F.L.forEach((l,i)=>{if(l==c)poe(i)})}
 else if(m){const g=geo(m),cort=m=='cortex'||m=='insula'||m=='cerebelo',c=cort?(m=='cerebelo'?C.czc:C.cz):C['m_'+m];if(!g.r||id==m)F.L.forEach((l,i)=>{if(l==c)poe(i)});else{const k=g.regs.indexOf(id),e=eixo[F.ax],R=cort?2.7:3.4;for(const s of D[m].m?[1,-1]:[1])for(let i=0;i<g.N;i++){if(g.r[i]!=k)continue;const v={x:-10*g.P[3*i]*s,y:10*g.P[3*i+2],z:10*g.P[3*i+1]},d=v[F.ax]-F.pos;if(Math.abs(d)>R)continue;elipse(F.ax,F.pos,[v.x,v.y,v.z],[R,R,R],0,i2=>{const l=F.L[i2];if(l==c||(l==C.enf||l==C.enfb)&&cort||!cort&&ehOs(l)&&ehOs(c))poe(i2)})}}}
 else for(const t of TUBOS)if(t.id==id)tubo(F.ax,F.pos,t,t.r*1.2,poe);
 if(!q&&(id=='olho'))F.L.forEach((l,i)=>{if(l==C.olho||l==C.escl)poe(i)});return q?M:null}
const ehOs=l=>COD[l].t=='osso'||COD[l].t=='diploe';
return {N,MM,PX,SEQ,LES,fatia,pinta,toca,marca,pxDe,mmDe,TEC,C}};
