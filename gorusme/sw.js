// Çağrı bildirimi: uygulama kapalıyken gelen aramayı gösterir. Sayfaları önbelleğe almaz.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("push", e => {
  let n = {}; try { n = e.data.json().notification || {}; } catch (_) {}
  e.waitUntil(self.registration.showNotification(n.title || "Sevgilin arıyor ❤️", {
    body: n.body || "Görüşmeye katılmak için dokun.", icon: "simge-192.png", badge: "simge-192.png",
    tag: "cagri", renotify: true, requireInteraction: true, vibrate: [500, 250, 500, 250, 500],
    data: { url: n.navigate || "./" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil((async () => {
    const open = (await self.clients.matchAll({ type: "window", includeUncontrolled: true }))
      .find(c => c.url.startsWith(self.registration.scope));
    if (open) { open.postMessage({ t: "gel" }); return open.focus(); }
    return self.clients.openWindow(new URL(e.notification.data.url, self.registration.scope).href);
  })());
});
