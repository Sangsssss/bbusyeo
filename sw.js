// 자동 생성 파일 (build-web.js)
const V = 'bb-e468d4eb8d23';
const FILES = ["./","index.html","app.js","sim.js","sim2.js","plus.js","certs.js","exams.js","app.css","content/cp1-a.js","content/cp1-b.js","content/cw1-a.js","content/cw1-b.js","content/cw2-a.js","content/cw3-a.js","content/cw3-b.js","content/cw4-a.js","content/gp1-a.js","content/gp1-b.js","content/gp2-a.js","content/gp3-a.js","content/gp3-b.js","content/gw1-a.js","content/gw1-b.js","content/gw1-c.js","content/gw2-a.js","content/gw2-b.js","content/gw2-c.js","content/gw3-a.js","content/gw3-b.js","content/gw3-c.js","content/gw4-a.js","content/gw4-b.js","content/manifest.js","content/sq1-a.js","content/sq1-b.js","content/sq2-a.js","content/sq2-b.js","content/sq2-c.js","content/structure.js","fonts/OFL-IBMPlexSansKR.txt","fonts/OFL-gowunbatang.txt","fonts/OFL-nanumpenscript.txt","fonts/batang-400.woff2","fonts/batang-700.woff2","fonts/pen.woff2","fonts/plex-400.woff2","fonts/plex-600.woff2","icons/icon-192.png","icons/icon-512.png","icons/icon-180.png","manifest.webmanifest"];
const EXTRA = ["content/as-a.js","content/as-b.js","content/as-c.js","content/as-d.js","content/as-e.js","content/aw-a.js","content/aw-b.js","content/aw-c.js","content/aw-d.js","content/bw-a.js","content/bw-b.js","content/bw-c.js","content/bw-d.js","content/bw-e.js","content/bw-f.js","content/bw-g.js","content/dp-a.js","content/dp-b.js","content/ds-a.js","content/ds-b.js","content/ds-c.js","content/ds-d.js","content/ew-a.js","content/ew-b.js","content/ew-c.js","content/ew-d.js","content/ew-e.js","content/ew-f.js","content/ew-g.js","content/ew-h.js","content/ew-i.js","content/hi-a.js","content/hi-b.js","content/hi-c.js","content/hi-d.js","content/hi-e.js","content/hi-f.js","content/hi-g.js","content/hi-h.js","content/kw-a.js","content/kw-b.js","content/kw-c.js","content/kw-d.js","content/lx-a.js","content/lx-b.js","content/lx-c.js","content/lx-d.js","content/ly-a.js","content/ly-b.js","content/ly-c.js","content/ly-d.js","content/ly-e.js","content/mw-a.js","content/mw-b.js","content/mw-c.js","content/mw-d.js","content/mw-e.js","content/mw-f.js","content/mw-g.js","content/mw-h.js","content/nw-a.js","content/nw-b.js","content/ow-a.js","content/ow-b.js","content/ow-c.js","content/ow-d.js","content/ow-e.js","content/qp3-a.js","content/qp3-b.js","content/qp3-c.js","content/rw-a.js","content/rw-b.js"];
// 예전 버전에서 받아 둔 선택 시험 파일은 새 버전으로 다시 받아 오프라인에서도 계속 열리게 한다
const kept = async () => { const out = []; for (const f of EXTRA) if (await caches.match(f)) out.push(f); return out; };
self.addEventListener('install', (e) => {
  e.waitUntil(Promise.all([caches.open(V), kept()]).then(([c, k]) => c.addAll([...FILES, ...k].map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // GitHub 동기화 요청은 그대로 보낸다
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((r) => {
      if (r.ok && EXTRA.some((f) => u.pathname.endsWith('/' + f))) { const copy = r.clone(); e.waitUntil(caches.open(V).then((c) => c.put(e.request, copy))); }
      return r;
    }).catch(() => (e.request.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
