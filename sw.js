// Service worker: deixa o app instalável e funcionando offline (receitas da casa + receitas já abertas).
const VERSAO = 'dishcraft-v21';
const BASE = ['./', 'index.html', 'styles.css', 'manifest.webmanifest', 'favicon.png', 'icon-192.png', 'icon-512.png', 'logo-claro.png', 'logo-escuro.png', 'config.js', 'js/i18n.js',
  'data/categorias.js', 'data/receitas.js', 'data/receitas-extra.js', 'data/substituicoes.js', 'js/fontes.js', 'js/traducao.js', 'js/timers.js', 'js/app.js'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Rede primeiro (conteúdo sempre atualizado); se estiver offline, usa a cópia guardada.
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok && !e.request.url.includes('apiKey=')) { const copia = r.clone(); caches.open(VERSAO).then((c) => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html'))));
});
