const cachePrefix = 'vap-users-demo:'+self.registration.scope+':';
const cacheName = cachePrefix+'v3';
const files = ['./','./index.html','./style.css','./inter-latin.woff2','./i18n.js','./schema.js','./app.js?v=score-ring','./demo-auth.js','./dictation.js','./score.js','./pdf-lib.min.js','./pdf-export.js','./var-pdf-template.pdf','./var-pdf-cells.json','./jci-logo.png','./icon-32.png','./icon-180.png','./icon-192.png','./icon-512.png','./icon-maskable.png','./manifest.webmanifest'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files.map(path => new Request(path,{cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || (event.request.mode === 'navigate' ? caches.match('./') : fetch(event.request))));
});
