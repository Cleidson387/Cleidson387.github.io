/* Racha FC — service worker minimo (exigido para o app ser instalavel) */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  /* deixa o navegador fazer a requisicao normalmente */
});
