/* 通信なしでも開けるように、入れ物（この画面）を端末に置く。開く時は端末の物をすぐ出し、裏で新しい物を取って、次に開く時から使う */
const V = 'rp-2027-01-01e-238c202c', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())); });
addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('rp-') && n !== V).map(n => caches.delete(n)))).then(() => clients.claim())); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(V).then(async c => { const hit = await c.match(key, { ignoreSearch: true }), net = fetch(e.request).then(r => { if (r.ok) c.put(key, r.clone()); return r; }); if (hit) { e.waitUntil(net.catch(() => {})); return hit; } return net; }));
});
