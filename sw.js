// ตำนานหิมพานต์ (LEGENDS: AYOTHAYA) — Network-First Service Worker (PWA Ready)
// ดึงไฟล์ล่าสุดจาก GitHub Pages เสมอเมื่อมีเน็ต และสลับใช้แคชอัตโนมัติเมื่อออฟไลน์
// ปลอดภัยต่อเซฟเกม (ไม่แตะ localStorage / IndexedDB)

const CACHE_NAME = 'ayothaya-nf-v169';
const CORE_ASSETS = [
  './',
  './index.html',
  './game_core.js',
  './game_world.js',
  './game_inland.js',
  './game_phase10.js',
  './game_ultra_rare.js',
  './game_south_island.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './privacy_policy_ayothaya.html',
  './audio/bgm_town.mp3',
  './audio/bgm_sea.mp3',
  './audio/bgm_battle.mp3',
  './audio/bgm_boss.mp3',
  './audio/bgm_forest.mp3',
  './audio/bgm_chanthabun.mp3',
  './audio/bgm_nakhon.mp3',
  './audio/bgm_marid.mp3',
  './audio/bgm_tenasserim.mp3',
  './audio/bgm_thalang.mp3',
  './audio/bgm_pattani.mp3',
  './audio/bgm_songkhla.mp3',
  './audio/bgm_malacca.mp3',
  './audio/bgm_laplae.mp3',
  './audio/bgm_kanchanaburi.mp3',
  './audio/bgm_phitsanulok.mp3',
  './audio/bgm_sukhothai.mp3',
  './audio/bgm_chiangmai.mp3',
  './audio/bgm_himmapan_north.mp3',
  './audio/bgm_himmapan_south.mp3',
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
