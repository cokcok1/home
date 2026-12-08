const CACHE = 'my-bookmarks-v1.1.0';
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./bookmark-icons/bible-ai2-index.webp", "./bookmark-icons/Game2-index.webp", "./bookmark-icons/Game1-index.webp", "./bookmark-icons/hotline-hotline.webp", "./bookmark-icons/map-index.webp", "./bookmark-icons/torontomap-index.webp", "./bookmark-icons/hkmap-index.webp", "./bookmark-icons/bible-index.webp", "./bookmark-icons/bible1-index.webp", "./bookmark-icons/wadirect-index.webp", "./bookmark-icons/Game5-index.svg", "./bookmark-icons/english-index.webp", "./bookmark-icons/amazon-index.webp"];
self.addEventListener('install', event => {
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('my-bookmarks-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
 const url = new URL(event.request.url);
 if (event.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
 if (event.request.mode === 'navigate') {
  event.respondWith(fetch(event.request).then(response => {
   if (response.ok) { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put('./index.html', copy))); }
   return response;
  }).catch(() => caches.match('./index.html')));
 } else event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
