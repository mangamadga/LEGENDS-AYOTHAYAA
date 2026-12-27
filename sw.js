// ตำนานหิมพานต์ (LEGENDS: AYOTHAYA) — Network-First + On-Demand Media Service Worker (PWA Ready)
// ดึงไฟล์โค้ดล่าสุดจาก GitHub Pages เสมอเมื่อมีเน็ต และสลับใช้แคชอัตโนมัติเมื่อออฟไลน์
// สไปร์ทเดินครบทั้ง 121 ตัว (*_walk.webp ทั้งใต้ sprites/walk/ และ root) และเพลงประกอบ (*.mp3) แคชแบบ on-demand เมื่อถูกใช้งาน
// ปลอดภัยต่อเซฟเกม (ไม่แตะ localStorage / IndexedDB)

const CACHE_NAME = 'ayothaya-nf-v196-final2';

// Precache เฉพาะไฟล์แกนหลักตอนติดตั้ง SW (รวม game_boss_tactics.js ของ v187)
const CORE_ASSETS = [
  './',
  './index.html',
  './game_core.js','./world193.js','./battle194.js','./cinema195.js','./final196.js',
  './game_world.js',
  './game_inland.js',
  './game_phase10.js',
  './game_ultra_rare.js',
  './game_south_island.js',
  './game_chibi_animals.js',
  './hidden192.js','./story192.js', './game_journal.js', './journal.css', './game_court.js',
  './game_boss_tactics.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './privacy_policy_ayothaya.html'
];

function isOnDemandAsset(pathname) {
  return pathname.endsWith('_walk.webp') || pathname.endsWith('.mp3');
}

self.addEventListener('install', (event) => {
  // Keep the previous worker active if a mandatory script failed to download.
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const required = CORE_ASSETS.filter(url => url === './' || url === './index.html' || url.endsWith('.js') || url.endsWith('.css'));
    await cache.addAll(required.map(url => new Request(url, {cache: 'reload'})));
    await Promise.allSettled(CORE_ASSETS.filter(url => !required.includes(url)).map(url => cache.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('ayothaya-nf-') && key !== CACHE_NAME)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // On-demand Cache-First สำหรับสไปร์ทเดินครบทั้ง 121 ตัว (*_walk.webp) และเพลง (*.mp3)
  if (isOnDemandAsset(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(req)
            .then((networkRes) => {
              if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
                cache.put(req, networkRes.clone()).catch(() => {});
              }
              return networkRes;
            })
            .catch(() => new Response('Offline', { status: 503, statusText: 'Offline' }));
        })
      )
    );
    return;
  }

  // Network-First สำหรับไฟล์โค้ดหลัก (HTML/JS/JSON/Icons)
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((networkRes) => {
        if (networkRes.status >= 500) {
          return caches.open(CACHE_NAME).then(cache => cache.match(req, {ignoreSearch:true})).then(hit => hit || networkRes);
        }
        if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return networkRes;
      })
      .catch(() =>
        caches.open(CACHE_NAME).then((cache) => cache.match(req, { ignoreSearch: true })).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.open(CACHE_NAME).then((cache) => cache.match('./index.html')).then((page) => page || new Response('Offline', { status: 503 }));
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
