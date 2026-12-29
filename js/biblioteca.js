// BIBLIOTECA: vistas 3D guardadas e respostas trocadas. Só trata dos dados; os ecrãs estão em estudo.js.
// Uma vista = {i: código, n: nome, r: endereço (o mesmo das ligações), c: câmara (6 números), e: o que estava mudado, m: imagem pequena, t: data}
window.BIB=(()=>{'use strict';
const CH='na3.vistas',CT='na3.trocas',MAX=120,T=window.MEMT||window.localStorage;
const obj=x=>!!x&&typeof x=='object'&&!Array.isArray(x),txt=(x,n)=>typeof x=='string'&&x.length<=n,COD=/^[\w.-]{1,24}$/,cods=L=>Array.isArray(L)&&L.length<2000&&L.every(x=>typeof x=='string'&&COD.test(x)),pares=L=>Array.isArray(L)&&L.length<2000&&L.every(q=>Array.isArray(q)&&COD.test(q[0])&&Number.isFinite(q[1])&&q[1]>=0&&q[1]<=1);
// o que estava mudado: listas de códigos, pares código e opacidade, e valores simples
const LST=['iso','esc','mais','sem','so'],PAR2=['op','cop'],bomE=e=>obj(e)&&Object.keys(e).every(k=>LST.includes(k)?cods(e[k]):PAR2.includes(k)?pares(e[k]):k=='isoN'?txt(e[k],120):typeof e[k]=='boolean'||Number.isFinite(e[k])||typeof e[k]=='string'&&/^\w{0,24}$/.test(e[k]));
const bomV=v=>obj(v)&&typeof v.i=='string'&&/^\w{1,20}$/.test(v.i)&&txt(v.n,120)&&typeof v.r=='string'&&/^[\w:;,.-]{1,120}$/.test(v.r)&&(v.c==null||Array.isArray(v.c)&&v.c.length==6&&v.c.every(x=>Number.isFinite(x)&&Math.abs(x)<200))&&(v.e==null||bomE(v.e))&&(!v.m||typeof v.m=='string'&&v.m.length<60000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v.m))&&Number.isFinite(v.t);
const valida=L=>Array.isArray(L)&&L.length<=MAX&&L.every(bomV)&&new Set(L.map(v=>v.i)).size==L.length;
const le=(k,d)=>{try{return JSON.parse(T.getItem(k))??d}catch(e){return d}},poe=(k,v)=>{try{T.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
// lê sempre antes de mudar, porque outro separador pode ter escrito
const vistas=()=>{const L=le(CH,[]);return Array.isArray(L)?L.filter(bomV):[]};
function guarda(v){const L=vistas();if(L.length>=MAX)return 'cheio';const n={...v,i:Date.now().toString(36)+(Math.random()*1296|0).toString(36),t:Date.now()};if(!bomV(n))return 'mau';return poe(CH,[n,...L])?n:'espaço'}
function nome(i,n){n=n.trim().slice(0,120);const L=vistas(),v=L.find(x=>x.i==i);if(!v||!n)return false;v.n=n;return poe(CH,L)}
function apaga(i){const L=vistas(),k=L.findIndex(x=>x.i==i);if(k<0)return null;const [v]=L.splice(k,1);return poe(CH,L)?{v,k}:null}
const repoe=(q)=>{const L=vistas();L.splice(q.k,0,q.v);return poe(CH,L)};
// a última resposta errada de cada pergunta, para se ver com o que se confundiu
function troca(k,dado){const o=le(CT,{});if(!obj(o))return;if(dado==null)delete o[k];else o[k]=String(dado).slice(0,300);poe(CT,o)}
const trocas=()=>{const o=le(CT,{});return obj(o)?o:{}};
return {CH,CT,MAX,valida,vistas,guarda,nome,apaga,repoe,troca,trocas}})();
