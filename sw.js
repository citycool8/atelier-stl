// Copie hors ligne : après la première ouverture, tout est servi depuis l'appareil.
const NAME = 'atelier-stl-1285e5a088f9', FILES = ['./', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('atelier-stl-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { // seul serveur extérieur admis : l'API de Claude, sur demande
  const o = new URL(e.request.url).origin; if (o === 'https://api.anthropic.com') return; if (o !== location.origin) return e.respondWith(Response.error());
  e.respondWith(caches.open(NAME).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
