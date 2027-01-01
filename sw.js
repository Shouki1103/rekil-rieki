const C='rieki-v1.3.1';
const FILES=['./','index.html','psa.html','manifest.json','icon180.png','icon192.png','icon512.png','/rekil-stock/lib/tesuryo.js'];
// 常に最新を取りに行く（ブラウザのHTTPキャッシュも使わない）。オフライン時だけ保存分を表示
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=='GET') return;   // 為替APIは常にネットから
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
