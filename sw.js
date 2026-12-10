const CACHE = 'sunny-web-v20';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './assets/rainbow-garden.svg', './assets/starry-sky.svg', './assets/alphabet-garden.svg', './assets/friendly-spider.svg', './assets/spider-story-1.svg', './assets/spider-story-2.svg', './assets/spider-story-3.svg', './assets/spider-story-4.svg', './assets/spider-story-5.svg', './assets/spider-story-6.svg', './assets/audio/rainbow-tune.mp3', './assets/audio/twinkle-lullaby.mp3', './assets/audio/alphabet-song.mp3', './assets/audio/itsy-bitsy-spider.mp3', './assets/audio/animals/cow.wav', './assets/audio/animals/sheep.wav', './assets/audio/animals/dog.wav', './assets/audio/animals/cat.wav', './assets/audio/animals/horse.wav', './assets/audio/animals/bird.wav', './assets/audio/animals/monkey.wav', './assets/audio/animals/wolf.wav'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('sunny-master-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match('./index.html'))));
});
