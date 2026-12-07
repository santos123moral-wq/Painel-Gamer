const V = "v-core-v1";
const BASE = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./maskable-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const mesmo = new URL(e.request.url).origin === location.origin;
  if (mesmo) {
    // arquivos do painel: tenta a internet (pega versão nova) e cai no cache se estiver offline
    e.respondWith(
      fetch(e.request)
        .then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
        .catch(() => caches.match(e.request).then(m => m || caches.match("./index.html")))
    );
  } else {
    // fontes e outros: usa o cache primeiro
    e.respondWith(
      caches.match(e.request).then(m => m || fetch(e.request).then(r => {
        const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r;
      }).catch(() => m))
    );
  }
});
