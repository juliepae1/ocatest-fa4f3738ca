// ONE CLICK ASIA 오프라인 저장. ONE CLICK KOREA sw.mjs의 원칙(저장된 것 먼저, 버전마다 새 저장소)을 가져왔다.
const CACHE = 'oca-v1.19.3-s';
const CORE = ["./","./img/ab3693c8d2af.jpg","./img/f3f52a913baf.jpg","./index.html","./app.js","./app.css","./guide.json","./trip.enc.json","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"];
const PICS = ["./img/02848b301e22.jpg","./img/03ff64b55d44.jpg","./img/041ad049670d.jpg","./img/18484964af2b.jpg","./img/27fcba526b1e.jpg","./img/326af173ef26.jpg","./img/32a3279d98ec.jpg","./img/47b6c163ac5e.jpg","./img/78dfa67911e8.jpg","./img/7bf66402f8f2.jpg","./img/837cd3818afb.jpg","./img/a392c9e4083c.jpg","./img/d0313ecf53b4.jpg","./img/d7aa27102462.jpg","./img/d925c61776d8.jpg","./img/db925d150a1f.jpg","./img/f54b38aa5d11.jpg","./img/f6b3d58d62a7.jpg"]; // 사진은 앱이 준비된 뒤 천천히 저장한다
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('oca-') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => {
  if (e.data?.type === 'version') e.ports?.[0]?.postMessage({ version: CACHE.slice(4) });
  if (e.data?.type === 'store') e.waitUntil((async () => {
    const n = self.navigator?.connection; if (n?.saveData || /2g/.test(n?.effectiveType ?? '')) return;
    const c = await caches.open(CACHE); for (const u of PICS) if (!await c.match(u)) await c.add(u).catch(() => {});
  })());
});
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/version.json')) return; // 다른 사이트의 응답은 저장하지 않는다
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(r, { ignoreSearch: true });
    if (hit) return hit;
    try { const res = await fetch(r); if (res.status === 200 && PICS.some((p) => u.pathname.endsWith(p.slice(1)))) c.put(r, res.clone()); return res; }
    catch { return r.mode === 'navigate' ? (await c.match('./index.html')) ?? Response.error() : Response.error(); }
  })());
});
