// Guarda a página no navegador para abrir sem internet depois da primeira visita.
// Com internet, usa sempre a versão mais recente do site.
const CACHE='neuro3d-v26';
const FICHEIROS=[
  './',
  'icone.svg',
  'manifest.webmanifest',
  'css/estilo.css',
  'css/novo.css',
  'js/dados1.js',
  'js/dados2.js',
  'js/vias.js',
  'js/geo.js',
  'js/geo2.js',
  'js/dados3.js',
  'js/tronco.js',
  'js/cabeca.js',
  'js/nariz-fichas.js',
  'js/laringe-fichas.js',
  'js/boca-fichas.js',
  'js/pescoco-fichas.js','js/pterigopalatina-fichas.js','js/mastigacao-fichas.js',
  'js/malha.js',
  'js/efeitos.js',
  'js/imagem.js',
  'js/formas.js',
  'js/ouvido.js',
  'js/nariz.js',
  'js/laringe.js',
  'js/boca.js',
  'js/pescoco.js','js/pterigopalatina.js','js/mastigacao.js',
  'js/clinica.js',
  'js/latim.js',
  'js/visitas.js',
  'js/sinonimos.js',
  'js/arvore.js',
  'js/curriculo.js',
  'js/ids.js',
  'js/memoria.js',
  'js/perguntas.js',
  'js/realista.js',
  'js/materia.js',
  'js/aspeto.js',
  'js/fontes.js',
  'js/casos.js',
  'js/biblioteca.js',
  'js/app.js',
  'js/novo.js',
  'js/estudo.js',
  'dados/malhas.bin',
  'dados/malhas2.bin',
  'dados/paginas.json',
  'img/encefalo.webp',
  'img/medula.webp',
  'img/pares.webp',
  'img/rm.webp',
  'img/tronco.webp',
  'img/vias.webp',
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
  const rede=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r.mode==='navigate'&&!/testes\.html$/.test(u.pathname)?'./':r,y)))}return x});
  // bibliotecas e letras têm versão fixa: primeiro o que está guardado
  e.respondWith(fora?guardado().then(x=>x||rede()):rede().catch(()=>guardado().then(x=>x||Response.error())));
});
