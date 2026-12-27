const prefix = "RetroJelly-" + self.registration.scope;
const version = prefix + "6";
const assets = [
  "./",
  "index.html",
  "app.js?v=6",
  "style.css?v=6",
  "looks.js",
  "coast.jpg",
  "icon.png",
  "manifest.webmanifest",
];
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(version)
      .then((c) => c.addAll(assets))
      .then(() => self.skipWaiting()),
  );
self.onactivate = (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith(prefix) && k !== version)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => clients.claim()),
  );
self.onfetch = (e) => {
  if (
    e.request.method !== "GET" ||
    !assets.some(
      (a) => new URL(a, self.registration.scope).href === e.request.url,
    )
  )
    return;
  e.respondWith(
    caches
      .open(version)
      .then(async (c) => (await c.match(e.request)) || fetch(e.request)),
  );
};
