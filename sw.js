// Guarda a página no navegador para abrir sem internet depois da primeira visita.
// Com internet, usa sempre a versão mais recente do site.
const CACHE='neuro3d-v22';
const FICHEIROS=[
  './',
  'css/estilo.css',
  'icone.svg',
  'manifest.webmanifest',
  'js/dados1.js',
  'js/dados2.js',
  'js/vias.js',
  'js/geo.js',
  'js/geo2.js',
  'js/dados3.js',
  'js/tronco.js',
  'js/cabeca.js',
  'js/malha.js',
  'js/efeitos.js',
  'js/imagem.js','js/ouvido.js',
  'js/clinica.js',
  'js/visitas.js','js/materia.js','js/realista.js',
'js/aspeto.js',
  'js/app.js',
  'dados/malhas.bin',
  'dados/malhas2.bin',
  'dados/aulas.json',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHEIROS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('neuro3d-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),fora=u.origin!==location.origin;
  if(fora&&!/^(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname))return;
  const guardado=()=>caches.open(CACHE).then(c=>r.mode==='navigate'?c.match('./'):c.match(r,{ignoreSearch:!fora}));
  const rede=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r.mode==='navigate'?'./':r,y)))}return x});
  // bibliotecas e letras têm versão fixa: primeiro o que está guardado
  e.respondWith(fora?guardado().then(x=>x||rede()):rede().catch(()=>guardado().then(x=>x||Response.error())));
});
