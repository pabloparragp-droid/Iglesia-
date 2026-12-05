// Service worker de la app ICCVGD. Se registra como sw.js?v=VERSION, así cada versión tiene su propia copia en el celular.
const V = new URL(self.location.href).searchParams.get("v") || "0";
const CACHE_NAME = "iccvgd-app-" + V;
const MODULES = ["nucleo", "graficas", "inicio", "retos", "comunidad", "finanzas", "discipulado", "alabanza", "uno", "retiro", "sheets", "arranque"];
const CORE_ASSETS = ["./", "./index.html"].concat(MODULES.map((m) => "./modulo-" + m + ".js?v=" + V));
const SUPABASE_LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(CORE_ASSETS.map((a) => cache.add(a).catch(() => {})));
      // Guarda la librería de Supabase (versión fija) para poder abrir la app sin internet
      try {
        const res = await fetch(new Request(SUPABASE_LIB, { mode: "no-cors" }));
        await cache.put(SUPABASE_LIB, res);
      } catch (e) {}
    }).catch(() => {})
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  // Librería de Supabase: primero la copia guardada, si no existe la pide a internet y la guarda
  if (event.request.url === SUPABASE_LIB) {
    event.respondWith(
      caches.match(event.request).then((hit) =>
        hit || fetch(event.request).then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy)).catch(() => {});
          return res;
        })
      )
    );
    return;
  }

  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  // index.html y los módulos: primero internet (siempre lo más nuevo); sin internet, la copia guardada
  const esModulo = url.pathname.indexOf("/modulo-") > -1;
  if (event.request.mode === "navigate" || url.pathname.endsWith("index.html") || esModulo) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" })
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((r) => r || caches.match("./index.html")))
    );
    return;
  }
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
