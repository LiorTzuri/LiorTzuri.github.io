/* 适情雅趣 · PWA shell / CDN asset cache.
 * GitHub Pages only hosts a tiny loader; the app, fonts and scores arrive through fast CDN mirrors.
 * Bump CACHE when publishing a new shell or font build. */
"use strict";
const CACHE = "sqyq-progressive-20261222-v2";
const MIRROR_PATH = "/gh/LiorTzuri/LiorTzuri.github.io@main/";
const MIRRORS = new Set([
  "https://gcore.jsdelivr.net",
  "https://testingcf.jsdelivr.net",
  "https://fastly.jsdelivr.net",
  "https://cdn.jsdelivr.net"
]);
const SHELL = ["./", "./manifest.json"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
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
  // The tiny GitHub Pages loader: instant from cache, refreshed quietly in the background.
  if (req.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match("./");
      const refresh = fetch(req).then((r) => { if (r && r.ok) cache.put("./", r.clone()); return r; }).catch(() => null);
      if (cached) { event.waitUntil(refresh); return cached; }
      const fresh = await refresh;
      return fresh || new Response("暂时无法载入。", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    })());
    return;
  }
  // App, fonts and on-demand scores on the jsDelivr mirrors: cache-first, then remember fresh copies.
  if (MIRRORS.has(url.origin) && url.pathname.includes(MIRROR_PATH)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req, { ignoreVary: true });
      if (hit) return hit;
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) await cache.put(req, fresh.clone());
        return fresh;
      } catch (e) {
        return new Response("", { status: 504 });
      }
    })());
  }
});
