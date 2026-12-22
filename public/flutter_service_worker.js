// The previous version of this site was a Flutter app that cached itself in
// the browser. This file replaces its worker: it clears that cache and leaves.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith("flutter-")) await caches.delete(name);
      }
      await self.registration.unregister();
    })(),
  );
});
