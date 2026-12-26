// Speisekammer: App offline verfügbar machen, Texterkennung und Codes nach dem ersten Laden behalten
const C = 'speisekammer-v14', LIB = 'speisekammer-lib-1';
const CORE = ['./', 'index.html', 'app.js', 'logos.js', 'rezepte.js', 'preise.json', 'rechtliches.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
// Barcodes müssen auch im Laden ohne Netz gehen
const NEED = ['codes/bwip-js-min.js'];
const PICS = ['action', 'alnatura', 'bauhaus', 'budnikowsky', 'combi-verbrauchermarkt', 'das-futterhaus', 'decathlon', 'dehner', 'deichmann', 'denns-biomarkt', 'douglas', 'ernstings-family', 'euronics', 'expert', 'famila', 'fressnapf', 'galeria-karstadt-kaufhof', 'getraenke-hoffmann', 'hagebaumarkt', 'hellweg', 'hit', 'hornbach', 'intersport', 'jysk', 'kik', 'marktkauf', 'mediamax', 'mix-markt', 'nahkauf', 'nkd', 'np-discount', 'obi', 'poco', 'primark', 'roller', 'takko-fashion', 'tchibo', 'tedi', 'tegut', 'thalia', 'thomas-philipps', 'tk-maxx', 'toom', 'trinkgut', 'v-markt', 'woolworth', 'xxxlutz'].map(f => 'logos/' + f + '.webp');
self.addEventListener('install', e => { e.waitUntil(Promise.all([caches.open(C).then(c => c.addAll(CORE)), caches.open(LIB).then(c => c.addAll(NEED).then(() => { Promise.allSettled(PICS.map(p => c.add(p))); }))])); self.skipWaiting(); });
// Andere Apps unter derselben Adresse haben eigene Speicher, die bleiben unangetastet
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('speisekammer-') && x !== C && x !== LIB).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const fresh = n => fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) { const c = r.clone(); caches.open(n).then(x => x.put(e.request, c)); } return r; });
  if (/\/(ocr|codes|logos)\//.test(u.pathname)) { e.respondWith(caches.match(e.request).then(r => r || fresh(LIB))); return; }
  e.respondWith(fresh(C).catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
