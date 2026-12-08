// ponytail: static asset list — bump CACHE when deploy changes.
const CACHE = "more-ducks-v16";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./styles/main.css",
  "./assets/favicon.svg",
  "./assets/icon.svg",
  "./assets/badge-day.svg",
  "./assets/badge-night.svg",
  "./assets/coin-token.svg",
  "./assets/icons/map.json",
  "./assets/icons/svg/bamboo.svg",
  "./assets/icons/svg/bolt.svg",
  "./assets/icons/svg/book.svg",
  "./assets/icons/svg/briefcase.svg",
  "./assets/icons/svg/bucket.svg",
  "./assets/icons/svg/chain.svg",
  "./assets/icons/svg/chart.svg",
  "./assets/icons/svg/compass.svg",
  "./assets/icons/svg/crumb.svg",
  "./assets/icons/svg/desert.svg",
  "./assets/icons/svg/doc.svg",
  "./assets/icons/svg/duck.svg",
  "./assets/icons/svg/duckling.svg",
  "./assets/icons/svg/factory.svg",
  "./assets/icons/svg/flame.svg",
  "./assets/icons/svg/flask.svg",
  "./assets/icons/svg/flip.svg",
  "./assets/icons/svg/flock.svg",
  "./assets/icons/svg/gear.svg",
  "./assets/icons/svg/globe.svg",
  "./assets/icons/svg/hand.svg",
  "./assets/icons/svg/heart.svg",
  "./assets/icons/svg/home.svg",
  "./assets/icons/svg/infinity.svg",
  "./assets/icons/svg/leaf.svg",
  "./assets/icons/svg/megaphone.svg",
  "./assets/icons/svg/mic.svg",
  "./assets/icons/svg/moon.svg",
  "./assets/icons/svg/nest.svg",
  "./assets/icons/svg/phone.svg",
  "./assets/icons/svg/rocket.svg",
  "./assets/icons/svg/satellite.svg",
  "./assets/icons/svg/scale.svg",
  "./assets/icons/svg/sign.svg",
  "./assets/icons/svg/spiral.svg",
  "./assets/icons/svg/sun.svg",
  "./assets/icons/svg/temple.svg",
  "./assets/icons/svg/trend-up.svg",
  "./assets/icons/svg/tv.svg",
  "./assets/icons/svg/unlock.svg",
  "./assets/icons/svg/upgrade.svg",
  "./assets/icons/svg/utensils.svg",
  "./assets/icons/svg/wave.svg",
  "./assets/favicon-32.png",
  "./assets/favicon-night-32.png",
  "./assets/apple-touch-icon.png",
  "./assets/apple-touch-icon-night.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png",
  "./src/main.js",
  "./src/data/ducks.js",
  "./src/data/eras.js",
  "./src/data/producers.js",
  "./src/data/quacks.js",
  "./src/data/questions.js",
  "./src/data/upgrades.js",
  "./src/data/hype.js",
  "./src/game/achievements.js",
  "./src/game/dex.js",
  "./src/game/dexMods.js",
  "./src/game/economy.js",
  "./src/game/format.js",
  "./src/game/meta.js",
  "./src/game/progression.js",
  "./src/game/quack.js",
  "./src/game/save.js",
  "./src/game/static-asset.js",
  "./src/game/score.js",
  "./src/game/sfx.js",
  "./src/game/upgrades.js",
  "./src/game/market.js",
  "./src/game/hype.js",
  "./src/game/feed.js",
  "./src/game/answerdex.js",
  "./src/game/capacity.js",
  "./src/game/regions.js",
  "./src/game/endings.js",
  "./src/data/regions.js",
  "./src/data/endings.js",
  "./src/ui/chat.js",
  "./src/ui/answerdex.js",
  "./src/ui/achievements.js",
  "./src/ui/regions.js",
  "./src/ui/shell.js",
  "./src/ui/dex.js",
  "./src/ui/ending.js",
  "./src/ui/modal.js",
  "./src/ui/render.js",
  "./src/ui/icons.js",
  "./src/ui/coinMark.js",
  "./src/ui/theme.js",
  "./src/ui/settings.js",
  "./src/ui/shop.js",
  "./src/ui/hype.js",
  "./src/ui/toast.js",
  "./src/ui/upgrades.js",
  "./src/engine/engine.js",
  "./src/engine/currency.js",
  "./src/engine/entity.js",
  "./src/engine/eventemitter.js",
  "./src/engine/producer.js",
  "./src/engine/resource.js",
  "./src/engine/modifier.js",
  "./src/engine/reactor.js",
  "./src/engine/formatters/number_abstract.js",
  "./src/engine/formatters/number_dictionary.js",
  "./src/engine/formatters/number_scientific.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
      if (res.ok && url.origin === self.location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }))
  );
});
