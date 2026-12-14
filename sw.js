// Guarda os arquivos do app no aparelho para abrir sem internet.
const CACHE = 'planejador-v12';
const ARQUIVOS = [
  "./",
  "css/app.css",
  "fonts/cormorant-garamond-latin-500-italic.woff2",
  "fonts/cormorant-garamond-latin-500-normal.woff2",
  "fonts/cormorant-garamond-latin-600-normal.woff2",
  "fonts/federo-latin-400-normal.woff2",
  "fonts/grenze-gotisch-latin-500-normal.woff2",
  "fonts/im-fell-english-sc-latin-400-normal.woff2",
  "fonts/special-elite-latin-400-normal.woff2",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "img/azalea.webp",
  "img/mask-acanthus.webp",
  "img/mask-banner.webp",
  "img/mask-bee.webp",
  "img/mask-beetle.webp",
  "img/mask-daisyband.webp",
  "img/mask-duality.webp",
  "img/mask-raven.webp",
  "img/mask-rosette.webp",
  "img/mask-scissors.webp",
  "img/mask-skeleton.webp",
  "img/mask-skull.webp",
  "img/pansies.webp",
  "img/poppy.webp",
  "index.html",
  "js/app.js",
  "js/flores.js",
  "js/horas.js",
  "js/core.js",
  "js/logic.js",
  "js/views.js",
  "manifest.webmanifest",
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((resp) => { const copia = resp.clone(); caches.open(CACHE).then((c) => c.put(e.request, copia)); return resp; }).catch(() => caches.match('./'))));
});
