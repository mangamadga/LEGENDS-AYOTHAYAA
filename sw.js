// ตำนานหิมพานต์ (LEGENDS: AYOTHAYA) — Network-First Service Worker
// ดึงไฟล์ล่าสุดจาก GitHub Pages เสมอเมื่อมีเน็ต และสลับใช้แคชอัตโนมัติเมื่อออฟไลน์
// ปลอดภัยต่อเซฟเกม (ไม่แตะ localStorage / IndexedDB)

const CACHE_NAME = 'ayothaya-nf-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './game_core.js',
  './game_world.js',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map((url) =>
          fetch(url, { cache: 'no-cache' })
            .then((res) => {
              if (res && res.ok && res.type === 'basic') {
                return cache.put(url, res.clone());
              }
            })
            .catch(() => {})
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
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

  // Network-First: ดึงจากเซิร์ฟเวอร์ก่อนเสมอ อัปเดตแคชเฉพาะไฟล์ที่โหลดสมบูรณ์ (200 OK)
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return networkRes;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
