const CACHE = 'sunny-web-v37';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './assets/rainbow-garden.svg', './assets/starry-sky.svg', './assets/alphabet-garden.svg', './assets/friendly-spider.svg', './assets/spider-story-1.svg', './assets/spider-story-2.svg', './assets/spider-story-3.svg', './assets/spider-story-4.svg', './assets/spider-story-5.svg', './assets/spider-story-6.svg', './assets/audio/rainbow-tune.mp3', './assets/audio/twinkle-lullaby.mp3', './assets/audio/alphabet-song.mp3', './assets/audio/itsy-bitsy-spider.mp3', './assets/audio/animals/cow.wav', './assets/audio/animals/sheep.wav', './assets/audio/animals/dog.wav', './assets/audio/animals/cat.wav', './assets/audio/animals/horse.wav', './assets/audio/animals/bird.wav', './assets/audio/animals/monkey.wav', './assets/audio/animals/wolf.wav', './assets/audio/animals/rooster.mp3', './assets/audio/animals/lion.mp3', './assets/audio/animals/owl.mp3', './assets/audio/animals/pig.mp3', './assets/audio/animals/goat.mp3', './assets/audio/animals/chicken.mp3', './assets/audio/animals/donkey.mp3', './assets/audio/animals/frog.mp3'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isPage = req.mode === 'navigate' || req.url.endsWith('.html') || req.url.endsWith('/') || req.url.endsWith('.webmanifest');
  if (isPage) {
    // Pages: always try the newest version first, fall back to the saved copy when offline.
    e.respondWith(fetch(req, {cache: 'no-store'}).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; })
      .catch(() => caches.match(req).then(m => m || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; })));
});
