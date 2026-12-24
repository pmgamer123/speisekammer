// Speisekammer: App offline verfügbar machen, Texterkennung und Codes nach dem ersten Laden behalten
const C = 'speisekammer-v8', LIB = 'speisekammer-lib-1';
const CORE = ['./', 'index.html', 'app.js', 'logos.js', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
// Barcodes müssen auch im Laden ohne Netz gehen
const NEED = ['codes/bwip-js-min.js'];
self.addEventListener('install', e => { e.waitUntil(Promise.all([caches.open(C).then(c => c.addAll(CORE)), caches.open(LIB).then(c => c.addAll(NEED))])); self.skipWaiting(); });
// Andere Apps unter derselben Adresse haben eigene Speicher, die bleiben unangetastet
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('speisekammer-') && x !== C && x !== LIB).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const fresh = n => fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) { const c = r.clone(); caches.open(n).then(x => x.put(e.request, c)); } return r; });
  if (/\/(ocr|codes)\//.test(u.pathname)) { e.respondWith(caches.match(e.request).then(r => r || fresh(LIB))); return; }
  e.respondWith(fresh(C).catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
