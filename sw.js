/* Offline-Speicher der App. VERSION setzt der Build. */
const VERSION = 'kroeten-4796735911';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, {cache:'reload'})))).then(() => self.skipWaiting())));
// Nur eigene Caches löschen: andere Apps unter derselben Adresse teilen sich den Speicher.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kroeten-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  if (req.mode === 'navigate'){ // Seite: erst Netz (für Updates), sonst Cache
    const u = new URL(req.url); u.searchParams.set('t', Date.now()); // auch an Zwischenspeichern vorbei
    e.respondWith(fetch(u.href, {cache:'no-store'}).then(r => { if (r.ok){ const c = r.clone(); e.waitUntil(caches.open(VERSION).then(x => x.put('./index.html', c))); } return r; }).catch(() => caches.open(VERSION).then(x => x.match('./index.html')))); return; }
  if (new URL(req.url).pathname.endsWith('/version.json')) return; // immer frisch vom Server
  if (new URL(req.url).origin === location.origin) e.respondWith(caches.open(VERSION).then(x => x.match(req)).then(hit => hit || fetch(req)));
});
