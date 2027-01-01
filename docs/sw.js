// Guarda o launcher e o jogo no celular (abre sem internet). Cada versão nova muda este arquivo:
// o celular baixa tudo de novo por trás e o launcher pergunta se pode reiniciar.
const VERSAO='0.95.1-1798782923',CACHE='losttry-'+VERSAO;
const ARQUIVOS=["./","index.html","launcher.css","launcher.js","font.css","logo.png","bg.jpg","dirt.png","icon-192.png","icon-512.png","manifest.webmanifest","changelog.json","jogo/index.html","jogo/three.min.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('losttry-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='pular')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('changelog.json')){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)));return}   // novidades: da internet quando der
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
