const prefix = "RetroJelly-" + self.registration.scope;
const version = prefix + "448a";
const assets = [
  "./",
  "index.html",
  "extras.js?v=448a",
  ...Array.from({length:36},(_,i)=>"sounds/snap"+i+".wav"),
  "app.js?v=448a",
  "style.css?v=448a",
  "looks.js?v=448a",
  "bodies.js?v=448a",
  "marks.js?v=448a",
  "coast.jpg",
  "board.svg",
  "icon.png",
  "manifest.webmanifest",
];
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(version)
      .then((c) =>
        c.addAll(
          assets.map(
            (path) =>
              new Request(new URL(path, self.registration.scope), {
                cache: "reload",
              }),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
self.onactivate = (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith(prefix) && !k.slice(prefix.length).includes("/") && k !== version)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => clients.claim()),
  );
self.onfetch = (e) => {
  const url = new URL(e.request.url);
  url.search = "";
  if (
    e.request.mode === "navigate" &&
    ["./", "index.html"].some(
      (path) => new URL(path, self.registration.scope).href === url.href,
    )
  ) {
    e.respondWith(
      (async () => {
        try {
          const response = await fetch(e.request, { cache: "no-store" });
          if (response.ok) return response;
          throw Error("Site unavailable");
        } catch {
          return (await caches.open(version)).match("./");
        }
      })(),
    );
    return;
  }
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
