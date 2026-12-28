// RM E TAC: fatias simuladas a partir do modelo. Cada malha é cortada pelo plano, preenchida e pintada com o cinzento do seu tecido.
// mm: x = direita do doente, y = anterior, z = cima. Convenção radiológica: a direita do doente fica à esquerda da imagem.
window.IMAGEM=function(o){'use strict';const {geo,D,VOL,lerV,BOLAS,TUBOS,sup}=o;
const N=o.N||640,MM=236,PX=MM/N,ESC=PX/.5364,CEN={x:0,y:-14,z:-22};
// tecido: [nome para quem não tem ficha, HU, T1, T2, FLAIR, DWI]
const TEC={ar:['Ar',-1000,3,3,3,2],mole:['Gordura e tecidos moles',-75,186,140,135,26],pele:['Pele',35,120,85,85,34],musc:['Músculo',55,92,52,58,46],gland:['Glândula',25,130,120,115,92],osso:['Osso compacto',1150,14,10,12,4],diploe:['Díploe (osso esponjoso)',480,150,95,95,20],dente:['Dente',1900,8,6,8,3],disco:['Disco intervertebral',80,95,130,110,30],cart:['Cartilagem',90,85,80,80,24],lcr:['LCR',6,24,246,20,12],cz:['Substância cinzenta',38,112,142,152,124],br:['Substância branca',28,170,92,108,102],tr:['Tronco cerebral',31,152,100,116,108],nb:['Núcleo da base',37,124,126,138,112],gp:['Globo pálido',37,140,84,104,78],tal:['Tálamo',36,132,122,134,116],fe:['Núcleo rico em ferro',37,122,66,90,70],dura:['Dura-máter',58,70,30,60,22],vaso:['Vaso',44,14,8,12,6],seio:['Seio venoso',56,40,24,30,16],vit:['Humor vítreo',8,26,248,30,10],lente:['Cristalino',75,120,34,60,30],escl:['Esclera',50,70,30,45,22],nervo:['Nervo',34,130,95,110,88],calc:['Calcificação',140,90,50,70,50],hip:['Hipófise',42,140,120,120,80],
 sang:['Sangue agudo',72,105,60,95,52],sangs:['Sangue subaracnoideu',64,60,150,215,92],edema:['Edema',20,92,205,215,88],enf:['Enfarte',22,94,196,204,242],enfb:['Enfarte',17,120,182,190,228],
 brd:['Substância branca',28.5,175,86,102,106],plexo:['Plexo coroideu',62,96,150,128,60],muc:['Mucosa',38,96,205,190,90]};
const MAL=[['mimica','musc'],['mastiga','musc'],['lingua','musc'],['parotida','gland'],['facecr','osso'],['calote','osso'],['cranio','osso'],['mandib','osso'],['cervic','osso'],['discos','disco'],['larin','cart'],['dentes','dente']];
const ENC=[['medula','tr'],['tronco','tr'],['caloso','brd'],['capsula','brd'],['fornix','brd'],['septo','br'],['claustro','nb'],['putamen','nb'],['gpe','gp'],['gpi','gp'],['caudado','nb'],['accumbens','nb'],['talamo','tal'],['cgl','tal'],['cgm','tal'],['hipotalamo','tal'],['mamilar','br'],['subtal','fe'],['negra','fe'],['rubro','fe'],['amigdala','cz'],['hipocampo','cz'],['dentgy','cz'],['dentado','fe'],['hipofise','hip'],['habenula','tal'],['vlat','lcr'],['v3','lcr'],['aqued','lcr'],['v4','lcr'],['pineal','calc'],['foice','dura'],['tenda','dura']];
// cavidades com ar, que o modelo 3D não tem
const AR=[['Seio maxilar',[25,48,-57],[11.5,14,14]],['Seio frontal',[9,71,-6],[9,3.4,9]],['Seio esfenoidal',[7,15,-38],[6,9,6.5]],['Células etmoidais',[8.5,42,-33],[4,13,7]],['Cavidade nasal',[6,44,-52],[4.6,25,16]],['Nasofaringe',[0,3,-62],[9,8,12]],['Orofaringe',[0,-9,-93],[9,5,16]],['Células mastoideias',[51,-37,-47],[5.5,8,9]]];
const VASOS=/^(aci|aca|acm|acp|basilar|vert|acoa|acop|vji)$/,SEIOS=/^(sss|sreto|strans|ssig|torcula|galeno)$/;
const LES={
 '':{n:'Normal'},
 epi:{n:'Hematoma epidural',cor:'#c81e2b'},sub:{n:'Hematoma subdural'},hsa:{n:'Hemorragia subaracnoideia'},hic:{n:'Hemorragia dos núcleos da base'},acm:{n:'Enfarte da ACM'},acp:{n:'Enfarte da ACP'},aca:{n:'Enfarte da ACA'},hid:{n:'Hidrocefalia obstrutiva'}};
const COD=[],nov=(t,n,nome)=>{COD.push({t,n,nome});return COD.length-1};
const C={fora:nov('ar','','Ar, fora da cabeça'),mole:nov('mole',''),pele:nov('pele','pele'),diploe:nov('diploe','diploe'),lcr:nov('lcr','','Espaço subaracnoideu (LCR)'),cz:nov('cz','cortex'),br:nov('br','branca'),czc:nov('cz','cerebelo'),brc:nov('br','cbranca'),vaso:nov('vaso','v'),seio:nov('seio','v'),olho:nov('vit','olho'),escl:nov('escl','olho'),lente:nov('lente','olho','Cristalino'),nervo:nov('nervo','II'),sang:nov('sang','','Hematoma'),sangs:nov('sangs','','Sangue no espaço subaracnoideu'),edema:nov('edema','','Edema à volta do hematoma'),enf:nov('enf','','Enfarte'),enfb:nov('enfb','','Enfarte'),dura:nov('dura','dura'),plexo:nov('plexo','','Plexo coroideu'),muc:nov('muc','','Mucosa'),orb:nov('musc','','Músculo da órbita')};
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
const terr=(x,y,z)=>{x=Math.abs(x)+3.2*vn(x*.1,y*.1,z*.1)+1.2*vn(x*.3,y*.3,z*.3);const g=(a,b)=>Math.atan2(a,b)*57.3;const o=2.4*Math.sin(x*.37)+1.5*Math.sin(x*.8+y*.2);if(z+o<-10&&y<-12&&x<47||y<-44&&z+o<30-(-44-y)*.1&&g(x-7,-44-y)<41)return 'acp';if(x<9+Math.max(0,z-34)*.42&&z>-16&&y>-74||y>8&&g(x-8,y-8)<(z>-4?31:22))return 'aca';return 'acm'};
// ---------- o mapa de tecidos de uma fatia
function fatia(ax,pos,les,lado){const L=new Uint8Array(N*N),n=N*N,S=lado=='E'?-1:1;let bar=new Uint8Array(n);const temCab=!!D.pele;
 if(temCab){corta('pele',ax,pos,i=>{bar[i]=1;L[i]=C.pele},1);elipse(ax,pos,[32,55,-30],[12.6,12.6,12.6],1,i=>{bar[i]=1})}
 // fora da cabeça: enche a partir de cima e dos lados
 const fora=new Uint8Array(n);if(temCab){const dl=dist(neg(bar)),pil=[];const mete=i=>{if(!fora[i]&&dl[i]*ESC>1.5){fora[i]=1;pil.push(i)}};for(let i=0;i<N;i++){mete(i);mete(i*N);mete(i*N+N-1)}while(pil.length){const i=pil.pop(),x=i%N;if(x)mete(i-1);if(x<N-1)mete(i+1);if(i>=N)mete(i-N);if(i<n-N)mete(i+N)}
  const df=dist(neg(fora));for(let i=0;i<n;i++)if(!bar[i]&&df[i]*ESC<2.6&&!fora[i])fora[i]=1;const db=dist(neg(fora));for(let i=0;i<n;i++)if(!fora[i])L[i]=db[i]*PX<1.6?C.pele:C.mole}
 for(const [m] of MAL)if(D[m]){const c=C['m_'+m];corta(m,ax,pos,i=>{L[i]=c})}
 const cerebro=VOL.cerebro,cb=VOL.cerebelo;
 // fecha a falha do corte da calote; díploe: miolo dos ossos espessos
 const os=new Uint8Array(n),ehO=COD.map(c=>c.t=='osso');for(let i=0;i<n;i++)os[i]=ehO[L[i]]?1:0;if(D.dura){const Du=new Uint8Array(n),I=new Uint8Array(n),pil=[],em=k=>mmDe(ax,pos,k%N,k/N|0).z>-13;corta('dura',ax,pos,i=>{Du[i]=1},1);const Ce=new Uint8Array(n).fill(1);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,p=mmDe(ax,pos,i,j);if(p.z>-20&&Math.abs(p.x)<78&&p.y<76&&p.y>-114&&lerV(cerebro,Math.abs(p.x),p.y,p.z)[0]<=0){Ce[k]=0;if(p.z>-11&&!Du[k]&&!os[k]){I[k]=1;pil.push(k)}}}const dC=dist(Ce);while(pil.length){const k=pil.pop();for(const q of [k-1,k+1,k-N,k+N])if(q>=0&&q<n&&!I[q]&&!Du[q]&&!fora[q]&&!os[q]&&dC[q]*PX<5.5&&em(q)){I[q]=1;pil.push(q)}}
  for(let i=0;i<n;i++)I[i]=I[i]||Du[i]?0:1;const di=dist(I),R=new Uint8Array(n);for(let k=0;k<n;k++)if(fora[k])for(const q of [k-1,k+1,k-N,k+N])if(q>=0&&q<n&&!fora[q]&&!R[q]){R[q]=1;pil.push(q)}while(pil.length){const k=pil.pop();for(const q of [k-1,k+1,k-N,k+N])if(q>=0&&q<n&&!R[q]&&!fora[q]&&!os[q]&&I[q]){R[q]=1;pil.push(q)}}for(let k=0;k<n;k++)if(R[k]&&I[k]&&!os[k]&&!fora[k]&&L[k]!=C.pele&&di[k]*PX<5&&mmDe(ax,pos,k%N,k/N|0).z>-9){os[k]=1;L[k]=C.m_calote}}const dO=dist(os);for(let i=0;i<n;i++)if(os[i]&&dO[i]*PX>1.25)L[i]=C.diploe;
 if(temCab)AR.forEach((a,q)=>elipse(ax,pos,a[1],a[2],a[1][0]!=0,i=>{if(fora[i])return;const p=mmDe(ax,pos,i%N,i/N|0),x=Math.abs(p.x);if(q==7){L[i]=Math.abs(vn(p.x*.34,p.y*.34,p.z*.34))<.16?C.m_cranio:C['a7'];return}const e=Math.sqrt(((x-a[1][0])/a[2][0])**2+((p.y-a[1][1])/a[2][1])**2+((p.z-a[1][2])/a[2][2])**2)+.13*vn(p.x*.16,p.y*.16,p.z*.16);if(q==3&&Math.abs(vn(p.x*.3,p.y*.21,p.z*.3))<.13){L[i]=C.m_facecr;return}if(e>1)return;const co=q==4&&x>1.7&&Math.hypot((x-4.8)/2.6,(((p.z+66)%11+11)%11-5.5)/3.6)<1&&p.y>24&&p.y<64;L[i]=co||(q==4&&x<.8)||(1-e)*Math.min(...a[2])<.7?C.muc:C['a'+q]}));
 elipse(ax,pos,[32,55,-30],[12,12,12],1,i=>{L[i]=C.escl});elipse(ax,pos,[32,55,-30],[11,11,11],1,i=>{L[i]=C.olho});elipse(ax,pos,[32,62.6,-30],[4.6,2,4.6],1,i=>{L[i]=C.lente});
 for(const t of TUBOS)if(t.id=='II')tubo(ax,pos,t,1.8,i=>{L[i]=C.nervo});else if(/^(rs|ri|rm|rl|os|oi|eps)$/.test(t.id))tubo(ax,pos,t,t.r*.9,i=>{if(L[i]==C.mole)L[i]=C.orb});
 // interior do crânio
 const E=new Uint8Array(n),dent=new Uint8Array(n);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(os[k])continue;const p=mmDe(ax,pos,i,j);if(p.z<-76||p.y>76||p.y<-114||Math.abs(p.x)>78)continue;
  const xa=Math.abs(p.x),A=lerV(cerebro,xa>.8&&xa<8?3.4+xa*.575:xa,p.y,p.z),B=lerV(cb,p.x,p.y,p.z);let c=0;if(A[0]<=B[0]&&A[0]<=(xa<12?1.7:.9)&&(xa>.75||ax=='x'))c=A[1]>1.75+.35*vn(p.x*.2,p.y*.2,p.z*.2)?C.br:C.cz;else if(B[0]<=.5){const e=B[1],h=Math.hypot(p.x*.72,p.y+20,(p.z+26)*1.2)+3*vn(p.x*.06,p.y*.06,p.z*.06),f=Math.abs(h/4.4-Math.floor(h/4.4)-.5)*4.4;c=e<6.5&&f<.34*(1-e/9)?C.lcr:e<1.2||e<7&&f<1.05?C.czc:C.brc}if(c){L[k]=c;E[k]=c}}
 // fossa posterior: o que fica por dentro do osso e atrás do cerebelo é LCR
 if(ax!='x'||Math.abs(pos)<60)for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(L[k]!=C.mole)continue;const p=mmDe(ax,pos,i,j);if(p.z>-20||p.z<-62||p.y>-34||Math.abs(p.x)>62)continue;const c=pxDe(ax,{x:0,y:-58,z:-40}),dd=Math.ceil(Math.hypot(i-c[0],j-c[1])/1.5);let tapa=0;for(let q=1;q<=dd&&!tapa;q++)tapa=os[Math.round(j+(c[1]-j)*q/dd)*N+Math.round(i+(c[0]-i)*q/dd)];if(tapa)continue;const a=pxDe(ax,{x:0,y:-34,z:-34}),D=Math.hypot(i-a[0],j-a[1])||1,X=(i-a[0])/D,Y=(j-a[1])/D;for(let q=1;q<45/PX;q+=1.5){const u=Math.round(i+X*q),v=Math.round(j+Y*q);if(u<0||v<0||u>=N||v>=N||fora[v*N+u])break;if(os[v*N+u]){L[k]=C.lcr;E[k]=C.lcr;break}}}
 // LCR: cresce a partir do encéfalo e da medula até encontrar osso
 {const g=new Float32Array(n);let fr=[];const poe=(k,v)=>{if(!g[k]){g[k]=v;fr.push(k)}};for(let k=0;k<n;k++)if(E[k])poe(k,18);for(const m of ['tronco','medula'])corta(m,ax,pos,k=>{poe(k,m=='tronco'?18:6)});while(fr.length){const q=fr;fr=[];for(const k of q){const v=g[k]-(mmDe(ax,pos,k%N,k/N|0).z>-14?.25:1)*ESC;if(v<1)continue;for(const d of [1,-1,N,-N]){const w=k+d;if(w<0||w>=n||g[w]||os[w]||fora[w])continue;const p=mmDe(ax,pos,w%N,w/N|0);if(v<13&&p.z<-22&&(p.y>6||Math.abs(p.x)>30)||p.z<-72&&v<13&&g[k]>6&&v>6)continue;if(p.z<-74&&v>7)continue;poe(w,v)}}}
  for(let k=0;k<n;k++)if(g[k]){dent[k]=1;if(!E[k])L[k]=C.lcr}}
 for(const [m] of ENC){const c=C['m_'+m],du=c==C.m_foice||c==C.m_tenda;corta(m,ax,pos,i=>{if(du&&E[i])return;L[i]=E[i]=c;dent[i]=1})}
 for(const t of TUBOS){if(VASOS.test(t.id))tubo(ax,pos,t,t.r*.9,i=>{L[i]=C.vaso});if(SEIOS.test(t.id))tubo(ax,pos,t,t.r*1.1,i=>{L[i]=C.seio;dent[i]=1})}
 elipse(ax,pos,[21,-41,9],[4.2,9,8],1,i=>{if(L[i]==C.m_vlat){const p=mmDe(ax,pos,i%N,i/N|0);if(vn(p.x*.42,p.y*.42,p.z*.42)>-.12)L[i]=C.plexo}});
 const Q=molda(L,ax,pos,E,dent);let R=Q.L;if(les)R=lesao(R,ax,pos,les,S,dent,Q.ds);
 // texturas e distâncias que servem para todas as técnicas
 const n1=new Float32Array(n),n2=new Float32Array(n),n3=new Float32Array(n),V=new Uint8Array(n);let tv=0;for(let i=0;i<n;i++)if(R[i]==C.m_vlat||R[i]==C.plexo){V[i]=1;tv=1}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(fora[k])continue;const {x,y,z}=mmDe(ax,pos,i,j);n1[k]=.65*vn(x*.055,y*.055,z*.055+7)+.35*vn(x*.15,y*.15,z*.15);n2[k]=.6*vn(x*.42,y*.42,z*.42)+.4*vn(x*.95,y*.95,z*.95);const l=R[k];if(l==C.mole||l==C.m_mastiga||l==C.m_mimica||l==C.m_lingua)n3[k]=z>-52&&y>18&&Math.abs(x)>14&&Math.abs(x)<50?-1:.6*vn(x*.11,y*.11+z*.05,z*.05)+.4*vn(x*.38,y*.34,z*.12)}
 return {L:R,L0:L,src:Q.src,ds:Q.ds,dv:tv?dist(neg(V)):null,df:dist(neg(fora)),n1,n2,n3,ax,pos,les,S}}
// ruído a três dimensões, igual de fatia para fatia
const RT=new Float32Array(32768);{let q=77;for(let i=0;i<32768;i++)RT[i]=((q=q*16807%2147483647)/2147483647)*2-1}
const vn=(x,y,z)=>{const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z);x-=a;y-=b;z-=c;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);const X=a&31,X1=a+1&31,Y=(b&31)<<5,Y1=(b+1&31)<<5,Z=(c&31)<<10,Z1=(c+1&31)<<10,m=(p,q)=>{const e=RT[X|q|p],f=RT[X1|q|p];return e+(f-e)*x},u=m(Z,Y),v=m(Z1,Y);const g=u+(m(Z,Y1)-u)*y,h=v+(m(Z1,Y1)-v)*y;return g+(h-g)*z};
const borra=(A,r,B)=>{B=B||new Float32Array(N*N);for(let j=0;j<N;j++){let q=0;const o=j*N;for(let i=-r;i<=r;i++)q+=A[o+Math.max(0,i)];for(let i=0;i<N;i++){B[o+i]=q/(2*r+1);q+=A[o+Math.min(N-1,i+r+1)]-A[o+Math.max(0,i-r)]}}for(let i=0;i<N;i++){let q=0;for(let j=-r;j<=r;j++)q+=B[Math.max(0,j)*N+i];for(let j=0;j<N;j++){A[j*N+i]=q/(2*r+1);q+=B[Math.min(N-1,j+r+1)*N+i]-B[Math.max(0,j-r)*N+i]}}return A};
// encosta o encéfalo ao crânio, como num adulto jovem, e abre sulcos finos. src = de que píxel do modelo veio cada píxel
function molda(L0,ax,pos,E,dent){const n=N*N,L=L0.slice(),src=new Int32Array(n);for(let i=0;i<n;i++)src[i]=i;const fixo=l=>l==C.m_foice||l==C.m_tenda||l==C.seio,B=new Uint8Array(n);let q=0;for(let i=0;i<n;i++)if(E[i]&&!fixo(L0[i])&&L0[i]!=C.lcr){B[i]=1;q++}
 const ds=dist(dent);if(q<60)return {L,src,ds};const r=9/PX,A=dist(neg(B));for(let i=0;i<n;i++)B[i]=A[i]<=r?1:0;const H=dist(B),fo=dist(neg(dent)),sd=new Float32Array(n),g=new Float32Array(n),w=new Float32Array(n);
 for(let i=0;i<n;i++){sd[i]=ds[i]-fo[i];if(dent[i]){g[i]=Math.max(0,Math.min(18,(ds[i]-H[i])*PX+9));w[i]=1}}
 borra(sd,3);borra(sd,3);const rb=Math.round(4/PX);borra(g,rb);borra(w,rb);borra(g,rb);borra(w,rb);const R=34,ce=[];
 for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){const k=j*N+i;if(!dent[k]||fixo(L0[k]))continue;const p=mmDe(ax,pos,i,j),f=Math.max(lisa(-52,-20,p.z),lisa(-68,-54,p.z)*lisa(-32,-46,p.y));if(f<=0)continue;const s=ds[k]*PX,G=g[k]/Math.max(.02,w[k])*f,t=1.25+.35*vn(p.x*.09,p.y*.09,p.z*.09),gx=(sd[k+1]-sd[k-1])/2,gy=(sd[k+N]-sd[k-N])/2;
  if(G>t+.2&&s<R){const z=((s<t?s*G/t:G+(s-t)*(R-G)/(R-t))-s)/PX,m=Math.max(0,Math.min(N-1,Math.round(j+gy*z)))*N+Math.max(0,Math.min(N-1,Math.round(i+gx*z)));if(dent[m]&&!fixo(L0[m])){L[k]=L0[m];src[k]=m}else L[k]=s<t?C.lcr:L0[k]}
  // sulcos secundários: perpendiculares à superfície, com profundidade variável
  const l=L[k],h=s-Math.min(G,t);if((l==C.br||l==C.cz)&&h<24&&f>.35&&p.z>-46){const X=Math.abs(p.x)-12,Y=p.y+17,Z=p.z-4,D=Math.hypot(X,Y,Z)||1,d1=vn(p.x*.075+9,p.y*.075,p.z*.075)*.13,a=p.x<0?3.3:0,F=Math.abs(vn(X/D*5.4+d1*7+a,Y/D*5.4+d1*5,Z/D*5.4-d1*6+a))*D*.125,fu=(12+9*vn(X/D*4+5,Y/D*4,Z/D*4+a))*f;
   if(h<fu){const lg=.42*(1-.55*h/fu);if(F<lg)L[k]=C.lcr;else if(F<lg+2&&l==C.br)L[k]=C.cz}else if(h<fu+2&&F<2.1*(1-(h-fu)/2.2)&&l==C.br)L[k]=C.cz}}
 return {L,src,ds}}
const lisa=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function lesao(L0,ax,pos,les,S,dent,ds){const n=N*N;let L=L0.slice();const a=AX[ax],par=i=>L0[i]==C.cz||L0[i]==C.br||COD[L0[i]].n&&ENC.some(e=>e[0]==COD[L0[i]].n);
 // efeito de massa: o encéfalo desvia-se da lesão
 const des=(cx,cy,cz,amp,raio)=>{const O=L.slice();for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(!dent[k])continue;const p=mmDe(ax,pos,i,j),d=[p.x-cx*S,p.y-cy,p.z-cz],r=Math.hypot(...d)||1,w=amp*Math.exp(-r*r/(raio*raio));if(w<.3||p.z<-22)continue;const q={x:p.x-d[0]/r*w,y:p.y-d[1]/r*w,z:p.z-d[2]/r*w},[u,v]=pxDe(ax,q),m=Math.round(v)*N+Math.round(u);if(dent[m])L[k]=O[m]}};
 const cada=f=>{for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(dent[k]){const c=f(mmDe(ax,pos,i,j),k);if(c)L[k]=c}}};
 if(les=='epi'||les=='sub'){const E=les=='epi',c=E?[14,14,27,29,15]:[-14,24,72,50,9];des(E?74:78,c[0],c[1],E?9:7,E?46:60);cada((p,k)=>{if(p.x*S<4)return 0;const q=((p.y-c[0])/c[2])**2+((p.z-c[1])/c[3])**2;if(q>=1)return 0;const e=c[4]*Math.pow(1-q,E?.62:.34);return ds[k]*PX<e+(E?.5:.9)*vn(p.x*.11,p.y*.11,p.z*.11)&&p.x*S>14?C.sang:0})}
 if(les=='hic'){des(26,-2,4,6,40);cada(p=>{const r=Math.hypot((p.x*S-27-.0*p.y)/10,(p.y+2)/19,(p.z-4)/13)+.17*vn(p.x*.12,p.y*.12,p.z*.12)+.08*vn(p.x*.3,p.y*.3,p.z*.3);return r<1?C.sang:r<1.34+.12*vn(p.x*.2+4,p.y*.2,p.z*.2)?C.edema:0})}
 if(les=='hsa')cada((p,k)=>L0[k]==C.lcr&&(Math.hypot(p.x/60,(p.y-2)/50,(p.z+14)/32)<1+.1*Math.sin(p.x*.4+p.y*.3)||Math.abs(p.x)<3.5&&p.y>8&&p.z<30)?C.sangs:0);
 if(les=='acm'||les=='aca'||les=='acp')cada((p,k)=>{if(p.x*S<1||!par(k)||p.z<-34)return 0;const c=COD[L0[k]];if(c.t=='lcr'||c.t=='dura'||c.t=='tr'||c.n=='cerebelo')return 0;const prof=/^(putamen|caudado|capsula|gpe|gpi|claustro|talamo|hipocampo|dentgy|amigdala)$/.test(c.n);if(prof)return les=='acm'&&/^(putamen|caudado|claustro|capsula)$/.test(c.n)&&p.z>-8||les=='acp'&&/^(talamo|hipocampo)$/.test(c.n)&&p.y+2*Math.sin(p.x*.5)<-14?C.enf:0;if(c.n=='caloso')return les=='aca'&&p.y>-28?C.enf:0;return terr(p.x,p.y,p.z)==les?(c.t=='br'?C.enfb:C.enf):0});
 if(les=='hid'){const M=new Uint8Array(n),M3=new Uint8Array(n),Q=new Uint8Array(n);corta('vlat',ax,pos,i=>{M[i]=1});corta('v3',ax,pos,i=>{M3[i]=1});for(let i=0;i<n;i++)Q[i]=L0[i]==C.lcr?1:0;const d=dist(neg(M)),d3=dist(neg(M3)),dq=dist(Q);
  cada((p,k)=>{const l=L0[k],x=Math.abs(p.x);if(l==C.m_foice)return 0;if(l==C.lcr)return dq[k]*PX<1.2&&p.z>-8?C.cz:0;if(M3[k]||d3[k]*PX<2.4&&p.z<9)return C.m_v3;if(x<.9)return 0;return d[k]*PX<(p.z<-6?4.5:7)+.7*Math.sin(p.y*.35)&&(p.z>10||x>7)?C.m_vlat:0})}
 return L}
// ---------- de tecido a imagem
const SEQ={tc:['TC cérebro',1],osso:['TC osso',1],t1:['T1',2],t2:['T2',3],fl:['FLAIR',4],dw:['DWI',5]};
const G=new Float32Array(N*N),G2=new Float32Array(N*N),G3=new Float32Array(N*N);let rui=null;
// 1 gordura, 2 músculo, 3 osso compacto, 4 díploe, 5 cinzenta, 6 branca, 7 sangue, 8 enfarte e edema, 9 plexo
const CL=COD.map(c=>({mole:1,musc:2,osso:3,diploe:4,cz:5,nb:5,tal:5,gp:5,fe:5,br:6,brd:6,tr:6,sang:7,sangs:7,enf:8,enfb:8,edema:8,plexo:9})[c.t]||0);
const suav=(A,v)=>{while(v--){for(let j=0;j<N;j++){const o=j*N;G2[o]=A[o];G2[o+N-1]=A[o+N-1];for(let k=o+1;k<o+N-1;k++)G2[k]=.25*(A[k-1]+A[k+1])+.5*A[k]}for(let k=N;k<N*N-N;k++)A[k]=.25*(G2[k-N]+G2[k+N])+.5*G2[k]}};
function pinta(F,seq,img,marca){const col=SEQ[seq][1],T=COD.map(c=>TEC[c.t][col]),n=N*N,{L,n1,n2,n3,dv,df,ds}=F,tc=col==1,cer=seq=='tc',gor=TEC.mole[col],mus=TEC.musc[col],oss=TEC.osso[col];
 // ruído com grão de cerca de 1 mm, como o de um exame
 if(!rui){rui=new Float32Array(65536);let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647,a=rui.map(()=>Math.sqrt(-2*Math.log(r()+1e-9))*Math.cos(6.2832*r()));for(let i=0;i<65536;i++){let q=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++)q+=a[(i&255)+u&255|(((i>>8)+v&255)<<8)]*(u?1:2)*(v?1:2);rui[i]=q/6}}
 for(let i=0;i<n;i++){const l=L[i];let v=T[l];const a=n1[i],b=n2[i],A=tc?40:v;switch(CL[l]){
  case 1:{const f=df[i]*PX,m=.75*lisa(3.5,8,f)*lisa(-.04,.24,n3[i]);v+=(mus-v)*m;v-=(tc?25:.16*v)*Math.max(0,1-Math.abs(b)*7);v+=A*.10*a;break}
  case 2:v+=(gor-v)*.45*lisa(.22,.6,b+.25*n3[i])+A*.07*b;break;
  case 3:v*=1+.07*b;break;case 4:v+=(b>0?(oss-v)*.55:(gor-v)*.4)*Math.min(1,Math.abs(b)*2.2);break;
  case 5:v+=A*(.045*a+.05*b);break;case 6:v+=A*(.05*a+.035*b);if(seq=='fl'&&dv){const d=dv[i]*PX;if(d<16)v+=24*Math.exp(-d/1.5)*(1+a)+(F.les=='hid'?95*Math.exp(-d/3.6)*(1+.5*a):0)}break;
  case 7:v+=A*(.20*a+.10*b);break;case 8:v+=A*(.16*a+.07*b);break;case 9:v+=tc?170*lisa(.15,.5,b):A*.25*b}
  G[i]=v}
 const j0=F.ax=='z'?1:0;
 // apoio da cabeça na mesa da TC
 if(tc&&j0)for(let j=N*.72|0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(L[k]!=C.fora)continue;const p=mmDe('z',F.pos,i,j),q=Math.hypot(p.x/98,(p.y+28)/99);if(p.y<-84&&Math.abs(q-1)<.0065)G[k]=70;else if(p.y<-84&&q>1.006&&q<1.024)G[k]=-880}
 suav(G,{tc:3,osso:1,t1:3,t2:3,fl:4,dw:12}[seq]);
 // os contornos ficam ligeiramente realçados, como no filtro do aparelho
 if(seq!='dw'){G3.set(G);suav(G3,4);const f=cer?0:seq=='osso'?.6:.45;if(f)for(let i=0;i<n;i++)G[i]+=f*(G[i]-G3[i])}
 const d=img.data,q0=(Math.abs(Math.round(F.pos*37))*7919+(F.ax=='y'?4000:F.ax=='x'?9000:0)+col*1733)&65535,qx=q0&255,qy=q0>>8;
 for(let k=0;k<n;k++){const x=k%N,y=k/N|0,z=rui[(x+qx&255)|((y+qy&255)<<8)],z2=rui[((x>>2)+qy&255)|(((y>>2)+qx&255)<<8)],u=x/N*2-1,w=y/N*2-1,r2=u*u+w*w;let g=G[k];
  if(tc){if(cer){if(ds[k])g+=7*Math.exp(-ds[k]*PX/2.6);
    // endurecimento do feixe: faixas escuras entre os rochedos
    if(j0&&ds[k]&&F.pos<-24&&F.pos>-58){const p=mmDe('z',F.pos,x,y),a=lisa(-24,-36,F.pos)*lisa(-58,-50,F.pos)*Math.exp(-(((p.y+30)/17)**2))*lisa(56,30,Math.abs(p.x));g-=a*(6+9*vn(p.y*.33,p.x*.012,2))}
    g=(g+(2.1-.8*r2)*z+.7*z2)/80*255}else g=(g+500)/2000*255+2.6*z}
  else{g*=1+.10*(r2-.35)+.05*u*w+.03*(1-w);const am=seq=='dw'?6:seq=='fl'?5:4.2;if(L[k]==C.fora)g=Math.abs(g+2.2*z)+.8;else g+=am*(z*.8+z2*.35)}
  g=g<0?0:g>255?255:g;let r=g,v=g,b=g;if(marca&&marca[k]){r=g*.45+140;v=g*.45+106;b=g*.45+14}const o4=4*k;d[o4]=r;d[o4+1]=v;d[o4+2]=b;d[o4+3]=255}return img}
// região da malha mais perto do ponto tocado
function regiao(m,p,fora){const g=geo(m);if(!g.r)return m;let bd=1e9,b=-1;const s=D[m].m&&p.x<0?-1:1;for(let i=0;i<g.N;i++){if(fora&&g.regs[g.r[i]]==fora)continue;const d=(-10*g.P[3*i]*s-p.x)**2+(10*g.P[3*i+2]-p.y)**2+(10*g.P[3*i+1]-p.z)**2;if(d<bd){bd=d;b=g.r[i]}}return g.regs[b]}
function toca(F,i,j){if(i<0||j<0||i>=N||j>=N)return null;const kO=F.src[j*N+i],p=mmDe(F.ax,F.pos,kO%N,kO/N|0),c=COD[F.L[j*N+i]];let id=c.n;
 if(id=='cortex'){id=regiao('cortex',p,'hilo');if(Math.abs(p.x)<43&&Math.abs(p.x)>27&&p.y>-24&&p.y<26&&p.z>-18&&p.z<18){const a=near('insula',p),b=near('cortex',p);if(a<b)id=regiao('insula',p)}}else if(id=='v'||id=='II'||c.t=='vaso'||c.t=='seio'){let bd=1e9;for(const t of TUBOS){if(!(VASOS.test(t.id)||SEIOS.test(t.id)||t.id=='II'))continue;for(const s of t.m===0?[1]:[1,-1])for(let k=0;k+1<t.p.length;k++)for(let w=0;w<=6;w++){const A=t.p[k],B=t.p[k+1];if(A.length==2||B.length==2)continue;const d=(s*(A[0]+(B[0]-A[0])*w/6)-p.x)**2+(A[1]+(B[1]-A[1])*w/6-p.y)**2+(A[2]+(B[2]-A[2])*w/6-p.z)**2;if(d<bd){bd=d;id=t.id}}}}
 else if(id=='diploe'){let bd=1e9;for(const m of ['calote','facecr','cranio','mandib','cervic'])if(D[m]){const d=near(m,p);if(d<bd){bd=d;id=m}}if(D[id]&&D[id].g)id=regiao(id,p);return {id,nome:TEC.diploe[0],p,les:false}}
 else if(id&&D[id]&&D[id].g)id=regiao(id,p);
 return {id:id||null,nome:c.nome||TEC[c.t][0],p,lado:p.x>=0?'D':'E',cod:F.L[j*N+i]}}
function near(m,p){const g=geo(m),s=D[m].m&&p.x<0?-1:1;let b=1e9;for(let i=0;i<g.N;i++){const d=(-10*g.P[3*i]*s-p.x)**2+(10*g.P[3*i+2]-p.y)**2+(10*g.P[3*i+1]-p.z)**2;if(d<b)b=d}return b}
// píxeis de uma estrutura nesta fatia, para a acender
function marca(F,id){let M=new Uint8Array(N*N),q=0,vir=false;const poe=i=>{if(!M[i]){M[i]=1;q++}};let m=[...ENC,...MAL].map(e=>e[0]).find(e=>D[e]&&(e==id||D[e].g&&D[e].g.includes(id)))||['cortex','insula','cerebelo'].find(e=>D[e].g.includes(id));
 if(id=='branca'||id=='cbranca'||id=='pele'){const c=C[{branca:'br',cbranca:'brc',pele:'pele'}[id]];F.L.forEach((l,i)=>{if(l==c)poe(i)})}
 else if(m){const g=geo(m),cort=m=='cortex'||m=='insula'||m=='cerebelo',c=cort?(m=='cerebelo'?C.czc:C.cz):C['m_'+m];if(!g.r||id==m)F.L.forEach((l,i)=>{if(l==c)poe(i)});else{vir=true;const k=g.regs.indexOf(id),e=eixo[F.ax],R=cort?2.7:3.4;for(const s of D[m].m?[1,-1]:[1])for(let i=0;i<g.N;i++){if(g.r[i]!=k)continue;const v={x:-10*g.P[3*i]*s,y:10*g.P[3*i+2],z:10*g.P[3*i+1]},d=v[F.ax]-F.pos;if(Math.abs(d)>R)continue;elipse(F.ax,F.pos,[v.x,v.y,v.z],[R,R,R],0,i2=>{const l=F.L0[i2];if(l==c||!cort&&ehOs(l)&&ehOs(c))poe(i2)})}}}
 else for(const t of TUBOS)if(t.id==id){vir=true;tubo(F.ax,F.pos,t,Math.max(t.r*1.2,.8),poe)}
 if(vir&&q){const O=M;M=new Uint8Array(N*N);for(let i=0;i<O.length;i++)M[i]=O[F.src[i]]&&(F.L[i]!=C.lcr||F.L0[F.src[i]]==C.lcr)?1:0}
 if(!q&&(id=='olho'))F.L.forEach((l,i)=>{if(l==C.olho||l==C.escl)poe(i)});return q?M:null}
const ehOs=l=>COD[l].t=='osso'||COD[l].t=='diploe';
return {N,MM,PX,SEQ,LES,fatia,pinta,toca,marca,pxDe,mmDe,TEC,C}};
