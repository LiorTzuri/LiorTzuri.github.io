/* 旧版「适情雅趣」渐进式应用的缓存清理 Service Worker。
 * 新版首页「对弈三卷」是单文件静态页，不注册 Service Worker，也不依赖任何缓存。
 * 这个脚本只负责：清除旧版 sqyq-progressive-* 缓存、解除旧注册，并让仍被旧缓存接管的页面重新载入新版首页。 */
"use strict";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith("sqyq-progressive-")).map((k) => caches.delete(k)));
    } catch (e) {}
    try { await self.clients.claim(); } catch (e) {}
    try {
      const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      for (const client of clients) {
        try {
          const url = new URL(client.url);
          if (url.origin !== self.location.origin) continue;
          url.searchParams.set("v", "20261223-duiyi");
          client.navigate(url.href).catch(() => {});
        } catch (e) {}
      }
    } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
  })());
});
