/* Service worker de Course Vélo : jeu utilisable hors connexion.
   Changez le numéro de version ci-dessous pour forcer la mise à jour des fichiers en cache. */
const VERSION = 'course-velo-v1';
const FICHIERS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FICHIERS); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (noms) {
      return Promise.all(noms.filter(function (n) { return n !== VERSION; }).map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // pages : réseau d’abord (nouvelle version dès qu’on est en ligne), cache en secours
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (rep) {
        const copie = rep.clone();
        caches.open(VERSION).then(function (c) { c.put('index.html', copie); });
        return rep;
      }).catch(function () {
        return caches.match('index.html').then(function (r) { return r || caches.match('./'); });
      })
    );
    return;
  }

  // autres fichiers (icônes, manifeste) : cache d’abord
  e.respondWith(
    caches.match(req).then(function (r) {
      return r || fetch(req).then(function (rep) {
        const copie = rep.clone();
        caches.open(VERSION).then(function (c) { c.put(req, copie); });
        return rep;
      });
    })
  );
});
