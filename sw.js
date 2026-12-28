// 자동 생성 파일 (build-web.js)
const V = 'bb-bcc3fd36073a';
const FILES = ["./","index.html","app.js","sim.js","sim2.js","plus.js","certs.js","exams.js","app.css","content/cp1-a.js","content/cp1-b.js","content/cw1-a.js","content/cw1-b.js","content/cw2-a.js","content/cw3-a.js","content/cw3-b.js","content/cw4-a.js","content/gp1-a.js","content/gp1-b.js","content/gp2-a.js","content/gp3-a.js","content/gp3-b.js","content/gw1-a.js","content/gw1-b.js","content/gw1-c.js","content/gw2-a.js","content/gw2-b.js","content/gw2-c.js","content/gw3-a.js","content/gw3-b.js","content/gw3-c.js","content/gw4-a.js","content/gw4-b.js","content/manifest.js","content/sq1-a.js","content/sq1-b.js","content/sq2-a.js","content/sq2-b.js","content/sq2-c.js","content/structure.js","fonts/OFL-IBMPlexSansKR.txt","fonts/OFL-gowunbatang.txt","fonts/OFL-nanumpenscript.txt","fonts/batang-400.woff2","fonts/batang-700.woff2","fonts/pen.woff2","fonts/plex-400.woff2","fonts/plex-600.woff2","icons/icon-192.png","icons/icon-512.png","icons/icon-180.png","manifest.webmanifest"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // GitHub 동기화 요청은 그대로 보낸다
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).catch(() => (e.request.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
