/* 适情雅趣 · PWA shell cache.
 * The first visit is progressive; revisits and installed home-screen launches are instant.
 * Bump CACHE when publishing a new shell or font build. */
"use strict";
const CACHE = "sqyq-progressive-20261222-v1";
const CORE = [
  "./",
  "./manifest.json",
  "./fonts/sqyq-kai.woff2",
  "./fonts/sqyq-song.woff2",
  "./fonts/sqyq-sans.woff2",
  "./fonts/sqyq-xingkai.woff2"
];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("sqyq-progressive-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Page: serve cached shell immediately, refresh it quietly in the background.
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match("./");
      const refresh = fetch(req).then((r) => { if (r && r.ok) cache.put("./", r.clone()); return r; }).catch(() => null);
      if (cached) { event.waitUntil(refresh); return cached; }
      const fresh = await refresh;
      return fresh || new Response("暂时无法载入，请稍后再试。", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    })());
    return;
  }
  // Fonts and on-demand scores: cache-first, then remember successful network responses.
  if (url.pathname.includes("/fonts/") || url.pathname.includes("/data/g/")) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      } catch (e) {
        return new Response("", { status: 504 });
      }
    })());
  }
});
