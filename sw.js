// 沒有網路也能打開。有網路時一律先拿最新的頁面；客戶資料不在這裡，更新不會動到
const C = 'desk-188f4f70', F = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k.startsWith('desk-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  if (q.mode === 'navigate') e.respondWith(fetch(q).then(r => { if (r.ok) { const y = r.clone(); caches.open(C).then(c => c.put('index.html', y)); } return r; }).catch(() => caches.match('index.html')));
  else e.respondWith(caches.match(q).then(r => r || fetch(q)));
});
