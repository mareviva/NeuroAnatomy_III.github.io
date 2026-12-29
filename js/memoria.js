// MEMÓRIA: o que a pessoa já fez. Revisão espaçada, páginas lidas, migração de versões antigas e cópias de segurança.
// Não sabe nada de anatomia nem de cadeiras: só conhece códigos permanentes. Não mexe no ecrã.
// Regras: 1) um código desconhecido nunca se apaga; 2) as chaves da versão antiga nunca se alteram; 3) antes de mudar tudo, faz-se cópia.
window.MEM=(()=>{'use strict';
const DIA=864e5,CH='na3.dados',V=2,MAX=1095,ALVO=.9;
// dia do calendário local, em número: a revisão conta dias e não horas
const dia=(t=Date.now())=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DIA)};

// ---------- FSRS-6 (algoritmo aberto, licença MIT: github.com/open-spaced-repetition/py-fsrs), parâmetros de origem
// s = estabilidade: dias até a probabilidade de lembrar descer a 90 % · d = dificuldade, de 1 a 10
// notas: 1 errei, 2 difícil, 3 sabia, 4 fácil
const W=[.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,.1542];
const EX=-W[20],FA=Math.pow(.9,1/EX)-1,E=Math.exp,pw=Math.pow,lim=(x,a,b)=>Math.max(a,Math.min(b,x));
const recorda=(s,t)=>pw(1+FA*Math.max(0,t)/s,EX);
const d0=g=>W[4]-E(W[5]*(g-1))+1;
function fsrs(c,g,t){ // c = {s,d} ou nada; t = dias desde a última resposta
 if(!c||!(c.s>0))return {s:Math.max(.001,W[g-1]),d:lim(d0(g),1,10)};
 const {s,d}=c;let n;
 if(t<1){let k=E(W[17]*(g-3+W[18]))*pw(s,-W[19]);if(g>1)k=Math.max(k,1);n=s*k}
 else{const r=recorda(s,t);n=g==1?Math.min(W[11]*pw(d,-W[12])*(pw(s+1,W[13])-1)*E((1-r)*W[14]),s/E(W[17]*W[18])):s*(1+E(W[8])*(11-d)*pw(s,-W[9])*(E((1-r)*W[10])-1)*(g==2?W[15]:1)*(g==4?W[16]:1))}
 const x=d-W[6]*(g-3)*(10-d)/9;return {s:Math.max(.001,n),d:lim(W[7]*d0(4)+(1-W[7])*x,1,10)}}
const intervalo=s=>lim(Math.round(s/FA*(pw(ALVO,1/EX)-1)),1,MAX);
const mexe=(k,n)=>{let h=5381;for(const q of k+n)h=(h*33^q.charCodeAt(0))>>>0;return (h%1001)/1000}; // sempre igual para o mesmo cartão
// espalha até 5 % para as perguntas respondidas no mesmo dia não voltarem todas juntas
const espalha=(iv,k,n)=>iv<7?iv:lim(Math.round(iv*(.95+.1*mexe(k,n))),1,MAX);

// ---------- um cartão: s, d, u = dia da última resposta, v = dia em que volta, n = última nota,
// h = todas as respostas (dia em base 36 + nota), o = nível e data da versão antiga
function passo(c,k,g,hoje){const x=fsrs(c,g,c?hoje-c.u:0),h=(c&&c.h?c.h+' ':'')+hoje.toString(36)+g,iv=g==1?0:espalha(intervalo(x.s),k,h.length);
 const r={s:+x.s.toFixed(4),d:+x.d.toFixed(4),u:Math.max(hoje,c?c.u:0),v:hoje+iv,n:g,h};if(c&&c.o)r.o=c.o;return r}
const lerH=h=>h?h.split(' ').map(x=>[parseInt(x.slice(0,-1),36),+x.slice(-1)]):[];
// volta a calcular um cartão a partir das respostas: serve para trocar de algoritmo sem perder nada
function refaz(c,k){let r=c.o?semente(c.o[0],c.o[1],c.o[2],dia()):null;for(const [t,g] of lerH(c.h))r=passo(r,k,g,t);return r||c}

// ---------- versão 1: caixas 0 a 5 (0, 1, 2, 3, 5 e 8 dias)
// A versão antiga só guardava o nível e a data. A estabilidade é estimada: as respostas certas que levam a esse nível, nos intervalos de então.
const CX=[0,1,2,3,5,8];
function semente(niv,quando,tipo,hoje){const an=tipo=='a',v=dia(quando);let c,cer=an?niv:niv-1;
 if(niv==0)c=fsrs(null,1,0);else if(!an&&niv==1)c=fsrs(fsrs(null,1,0),3,0);else{c=fsrs(null,3,0);let i=an?1:2;while(--cer>0)c=fsrs(c,3,Math.max(1,CX[i++]))}
 const r={s:+c.s.toFixed(4),d:+c.d.toFixed(4),u:Math.min(hoje,v-(an&&niv?Math.max(1,CX[niv]):CX[niv])),v,n:niv?3:1,h:'',o:[niv,quando]};if(an)r.o.push('a');return r}

let D=null,cru=null,soLer=false,falha='',mudou=()=>{},T=window.MEMT||window.localStorage; // MEMT: memória a fingir, só para testes.html
const novo=()=>({v:V,rev:{},pag:{},passos:[]});
const le=(k,d)=>{try{const v=JSON.parse(T.getItem(k));return v==null?d:v}catch(e){return d}};
const obj=x=>!!x&&typeof x=='object'&&!Array.isArray(x),num=Number.isFinite;
const cod=k=>{for(let i=0;i<9&&Object.prototype.hasOwnProperty.call(ANTIGOS,k);i++)k=ANTIGOS[k];return k};
// cada passo recebe os dados de uma versão e devolve os da seguinte
const MIGRA={1(){const d=novo(),hoje=dia(),r=le('neuro3dr',{}),ak=le('neuro3dk',{}),l=le('neuro3dl',[]);
  const par=x=>Array.isArray(x)&&num(x[0])&&num(x[1])&&x[0]>=0&&x[0]<=5;
  if(obj(r))for(const k in r)if(par(r[k]))poe(d.rev,cod(k),semente(r[k][0],r[k][1],'q',hoje));
  if(obj(ak)&&obj(ak.r))for(const k in ak.r)if(par(ak.r[k]))poe(d.rev,'anki|'+k,semente(ak.r[k][0],ak.r[k][1],'a',hoje));
  if(Array.isArray(l))for(const k of l)if(typeof k=='string')d.pag[cod(k)]=0; // 0 = lida, sem data conhecida
  return d}};
// se dois códigos passam a ser o mesmo, fica o que tem a resposta mais recente
function poe(R,k,c){const a=R[k];if(!a||c.u>a.u||c.u==a.u&&c.v<a.v)R[k]=c}
function nomes(d){for(const k of Object.keys(d.rev)){const n=cod(k);if(n!=k){const c=d.rev[k];delete d.rev[k];poe(d.rev,n,c)}}for(const k of Object.keys(d.pag)){const n=cod(k);if(n!=k){d.pag[n]=Math.max(d.pag[n]||0,d.pag[k]);delete d.pag[k]}}return d}
const bomC=c=>obj(c)&&num(c.s)&&c.s>0&&num(c.d)&&num(c.u)&&num(c.v)&&c.n>=1&&c.n<=4&&typeof c.h=='string'&&/^([0-9a-z]+[1-4]( |$))*$/.test(c.h)&&(!c.o||Array.isArray(c.o)&&num(c.o[0])&&num(c.o[1]));
const valida=d=>obj(d)&&num(d.v)&&obj(d.rev)&&obj(d.pag)&&Object.keys(d.rev).every(k=>!/[<>&"]/.test(k)&&bomC(d.rev[k]))&&Object.keys(d.pag).every(k=>!/[<>&"]/.test(k)&&num(d.pag[k]));
const temAntigo=()=>['neuro3dr','neuro3dl','neuro3dk'].some(k=>T.getItem(k)!=null);
function abre(){soLer=false;falha='';cru=T.getItem(CH);let d=null;
 if(cru!=null){try{d=JSON.parse(cru)}catch(e){}
  if(obj(d)&&d.v>V){soLer=true;falha='futuro';D={...novo(),...d};return D}
  if(!valida(d)){try{T.setItem('na3.estragado',cru)}catch(e){}falha='estragado';d=null}}
 if(!d){const ant=temAntigo();if(ant)copia(ant&&falha?'dados estragados':'antes da migração',true);d=MIGRA[1]();d.passos.push({de:ant?1:0,para:2,em:new Date().toISOString(),perguntas:Object.keys(d.rev).length,paginas:Object.keys(d.pag).length});D=d;guarda();return D}
 const de=d.v;if(de<V){copia('antes da migração',true);while(d.v<V)d=MIGRA[d.v](d);d.passos.push({de,para:V,em:new Date().toISOString()})}
 D=nomes(d);if(de<V||JSON.stringify(D)!=cru)guarda();return D}
function guarda(){if(soLer)return false;try{const s=JSON.stringify(D);T.setItem(CH,s);cru=s;return true}catch(e){falha='espaço';mudou(falha);return false}}
// outro separador pode ter escrito entretanto: lê antes de mudar
function fresco(){const s=T.getItem(CH);if(s!=null&&s!=cru)try{const d=JSON.parse(s);if(valida(d)&&d.v==V){D=d;cru=s}}catch(e){}return D}
let ANT=null; // o cartão como estava antes da última resposta, para se poder corrigir a nota
function responde(k,g){const d=fresco();k=cod(k);ANT=[k,d.rev[k]];d.rev[k]=passo(d.rev[k],k,g,dia());guarda();return d.rev[k]}
// muda a nota da última resposta (por exemplo, acertou mas foi à sorte)
function emenda(k,g){k=cod(k);if(!ANT||ANT[0]!=k)return null;const d=fresco();d.rev[k]=passo(ANT[1],k,g,dia());guarda();return d.rev[k]}
function esquece(f){const d=fresco();for(const k in d.rev)if(f(k))delete d.rev[k];guarda()}
function poeLida(p,on){const d=fresco();if(on)d.pag[p]=dia();else delete d.pag[p];guarda()}
const cartao=k=>D.rev[cod(k)],devida=c=>c.v<=dia(),agora=c=>recorda(c.s,dia()-c.u);
// "já dominas": acertou da última vez e a memória aguenta pelo menos 10 dias (equivale ao nível 3 das caixas antigas)
const sabe=c=>c.n>1&&c.s>=10;

// ---------- histórico de erros: sai das respostas guardadas, não é um registo à parte
// um erro só fica corrigido quando a pessoa acerta noutro dia. Os da versão antiga não têm respostas guardadas, só a última nota.
function erro(k){const c=D.rev[k];if(!c)return null;const H=lerH(c.h);let v=0,u=0,b=0;for(const [t,g] of H)if(g==1){v++;u=t;b=0}else if(v&&t>u)b=1;if(!v){if(c.n!=1)return null;v=1;u=c.u}return {k,v,u,ab:!b,r:H.length}}
const erros=(f=()=>true)=>Object.keys(D.rev).filter(f).map(erro).filter(Boolean).sort((a,b)=>b.ab-a.ab||b.u-a.u||b.v-a.v);
// respostas de cada dia: {dia:[dadas, certas]}
function porDia(f=()=>true){const o={};for(const k in D.rev)if(f(k))for(const [t,g] of lerH(D.rev[k].h)){const q=o[t]=o[t]||[0,0];q[0]++;if(g>1)q[1]++}return o}
// quantas voltam em cada um dos próximos n dias; as atrasadas contam para hoje
function previsao(f,n=7){const o=Array(n).fill(0),h=dia();for(const k in D.rev)if(f(k)){const i=Math.max(0,D.rev[k].v-h);if(i<n)o[i]++}return o}

// ---------- revisão adaptativa: escolhe n perguntas de uma lista de códigos (tema|tipo|coisa)
// 1) as que erraste e estão na altura; 2) as que estás quase a esquecer; 3) se sobrar lugar, novas, primeiro dos temas em que estás mais fraco
function forca(K){const F={};for(const k of K){const t=k.split('|')[0],f=F[t]=F[t]||{v:0,p:0,n:0},c=cartao(k);f.n++;if(c){f.v++;f.p+=c.n>1?agora(c):0}}for(const t in F)F[t].f=(F[t].p+1)/(F[t].v+2);return F}
function plano(K,n,ale=Math.random){const dv=[],nv={},F=forca(K);for(const k of K){const c=cartao(k);if(c){if(devida(c))dv.push([k,c])}else{const t=k.split('|')[0];(nv[t]=nv[t]||[]).push(k)}}
 const er=dv.filter(q=>q[1].n==1).sort((a,b)=>a[1].u-b[1].u).map(([k])=>({k,pq:'erro'})),qe=dv.filter(q=>q[1].n>1).sort((a,b)=>agora(a[1])-agora(b[1])).map(([k,c])=>({k,pq:'quase',r:agora(c)})),o=[...er,...qe].slice(0,n);
 const q={};while(o.length<n){let m=null,mv=9;for(const t in nv)if(nv[t].length){const x=F[t].f+.12*(q[t]||0)+ale()*.02;if(x<mv){mv=x;m=t}}if(!m)break;const [k]=nv[m].splice(ale()*nv[m].length|0,1);q[m]=(q[m]||0)+1;o.push({k,pq:'nova'})}
 // o mesmo tema não sai duas vezes seguidas, se houver outro
 const te=x=>x.k.split('|')[0],s=[];while(o.length){let i=s.length?o.findIndex(x=>te(x)!=te(s.at(-1))):0;if(i<0)i=0;s.push(o.splice(i,1)[0])}return s}

// ---------- cópias: tudo o que é da pessoa. As automáticas ficam na base de dados do navegador.
const FORA=/^neuro3(cedo|lento)$/,minhas=()=>{const o={};for(let i=0;i<T.length;i++){const k=T.key(i);if(/^(neuro3|na3\.)/.test(k)&&!FORA.test(k)&&k!='na3.estragado')o[k]=T.getItem(k)}return o};
const bd=()=>new Promise((ok,no)=>{const r=indexedDB.open(window.MEMT?'na3-copias-teste':'na3-copias',1);r.onupgradeneeded=()=>r.result.createObjectStore('c',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const pede=async(modo,f)=>{const b=await bd();try{return await new Promise((ok,no)=>{const t=b.transaction('c',modo),q=f(t.objectStore('c'));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error)})}finally{b.close()}};
const lista=async()=>{try{return (await pede('readonly',s=>s.getAll())).sort((a,b)=>b.id-a.id)}catch(e){return []}};
async function copia(motivo,fica=false,d=minhas()){try{const L=await lista();let id=Date.now();while(L.some(x=>x.id==id))id++;await pede('readwrite',s=>s.put({id,motivo,fica,d}));
  for(const x of L.filter(x=>!x.fica).slice(11))await pede('readwrite',s=>s.delete(x.id));return true}catch(e){return false}}
// uma por semana, se houver alguma coisa nova
async function semanal(){const L=await lista(),u=L[0];if(!Object.keys(D.rev).length&&!Object.keys(D.pag).length&&!['neuro3dn','neuro3pf','na3.vistas'].some(k=>(T.getItem(k)||'').length>2))return false;if(u&&(dia()-dia(u.id)<7||[CH,'neuro3dn','neuro3pf','na3.vistas'].every(k=>u.d[k]==T.getItem(k))))return false;return copia('semanal')}
// troca tudo pelos dados d; o que lá está fica primeiro guardado numa cópia. Se não couber, volta atrás.
async function troca(d,motivo){const ant=minhas();if(!await copia(motivo,true,ant))return false;const limpa=()=>{for(const k in minhas())T.removeItem(k)};
 try{limpa();for(const k in d)T.setItem(k,d[k]);return true}catch(e){limpa();for(const k in ant)T.setItem(k,ant[k]);return false}}

abre();if(window.addEventListener)addEventListener('storage',e=>{if(e.key==CH&&e.newValue!=null){fresco();mudou('')}});
return {V,CH,dia,abre,fsrs,recorda,intervalo,passo,refaz,semente,lerH,cod,valida,responde,esquece,emenda,erro,erros,porDia,previsao,forca,plano,poeLida,cartao,devida,agora,sabe,minhas,copia,lista,semanal,troca,guarda,
 get rev(){return D.rev},get pag(){return D.pag},get dados(){return D},get falha(){return falha},set aoMudar(f){mudou=f}}})();
