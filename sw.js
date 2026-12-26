// ตำนานหิมพานต์ (LEGENDS: AYOTHAYA) — Network-First Service Worker (PWA Ready)
// ดึงไฟล์ล่าสุดจาก GitHub Pages เสมอเมื่อมีเน็ต และสลับใช้แคชอัตโนมัติเมื่อออฟไลน์
// ปลอดภัยต่อเซฟเกม (ไม่แตะ localStorage / IndexedDB)

const CACHE_NAME = 'ayothaya-nf-v186-fix1';
const CORE_ASSETS = [
  './',
  './index.html',
  './game_core.js',
  './game_world.js',
  './game_inland.js',
  './game_phase10.js',
  './game_ultra_rare.js',
  './game_south_island.js',
  './game_chibi_animals.js',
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
  './sprites/walk/boar_walk.webp',
  './sprites/walk/buntu_walk.webp',
  './sprites/walk/cobra_walk.webp',
  './sprites/walk/crab_walk.webp',
  './sprites/walk/croc_walk.webp',
  './sprites/walk/evo_chalam_asura_walk.webp',
  './sprites/walk/evo_erawan_walk.webp',
  './sprites/walk/evo_kai_fa_suwan_walk.webp',
  './sprites/walk/evo_khangkhok_thong_walk.webp',
  './sprites/walk/evo_maew_emperor_walk.webp',
  './sprites/walk/evo_maha_naga_pathapi_walk.webp',
  './sprites/walk/evo_mahingsa_walk.webp',
  './sprites/walk/evo_pu_sila_walk.webp',
  './sprites/walk/evo_saming_plerng_walk.webp',
  './sprites/walk/evo_wihok_sawan_suwan_walk.webp',
  './sprites/walk/hawk_walk.webp',
  './sprites/walk/hera_walk.webp',
  './sprites/walk/karavek_walk.webp',
  './sprites/walk/kilen_walk.webp',
  './sprites/walk/kochasri_walk.webp',
  './sprites/walk/kraisorn_walk.webp',
  './sprites/walk/kruta_walk.webp',
  './sprites/walk/matchanu_walk.webp',
  './sprites/walk/pet_chalam_wan_walk.webp',
  './sprites/walk/pet_chang_phlai_walk.webp',
  './sprites/walk/pet_chang_sido_walk.webp',
  './sprites/walk/pet_hasdiling_walk.webp',
  './sprites/walk/pet_hemaraj_walk.webp',
  './sprites/walk/pet_hong_thong_walk.webp',
  './sprites/walk/pet_kai_jae_walk.webp',
  './sprites/walk/pet_kai_luang_walk.webp',
  './sprites/walk/pet_kathing_khwae_walk.webp',
  './sprites/walk/pet_khingkue_muan_walk.webp',
  './sprites/walk/pet_kilen_mok_lanna_walk.webp',
  './sprites/walk/pet_kinnaree_walk.webp',
  './sprites/walk/pet_kochasi_songkhwae_walk.webp',
  './sprites/walk/pet_krathing_pa_walk.webp',
  './sprites/walk/pet_kumpa_sila_walk.webp',
  './sprites/walk/pet_kwang_pha_walk.webp',
  './sprites/walk/pet_liangpha_walk.webp',
  './sprites/walk/pet_luk_garuda_fa_walk.webp',
  './sprites/walk/pet_luk_hong_phraruang_walk.webp',
  './sprites/walk/pet_luk_mangkorn_din_walk.webp',
  './sprites/walk/pet_luk_singha_lanna_walk.webp',
  './sprites/walk/pet_ma_nai_walk.webp',
  './sprites/walk/pet_ma_silalaeng_walk.webp',
  './sprites/walk/pet_maew_som_walk.webp',
  './sprites/walk/pet_makara_samut_walk.webp',
  './sprites/walk/pet_maninmangkorn_walk.webp',
  './sprites/walk/pet_mi_khon_doi_walk.webp',
  './sprites/walk/pet_mi_khwai_walk.webp',
  './sprites/walk/pet_mom_lanna_walk.webp',
  './sprites/walk/pet_muek_yak_walk.webp',
  './sprites/walk/pet_naga_morakot_walk.webp',
  './sprites/walk/pet_naga_samut_walk.webp',
  './sprites/walk/pet_nak_sila_kan_walk.webp',
  './sprites/walk/pet_narasingha_walk.webp',
  './sprites/walk/pet_nok_kok_walk.webp',
  './sprites/walk/pet_nok_krachok_nguang_walk.webp',
  './sprites/walk/pet_nok_yung_sukhothai_walk.webp',
  './sprites/walk/pet_sinha_sukhothai_walk.webp',
  './sprites/walk/pet_somsed_walk.webp',
  './sprites/walk/pet_sua_dam_walk.webp',
  './sprites/walk/pet_sua_daow_songkhwae_walk.webp',
  './sprites/walk/pet_suwan_hong_sukhothai_walk.webp',
  './sprites/walk/pet_suwan_makara_walk.webp',
  './sprites/walk/pet_tao_thale_walk.webp',
  './sprites/walk/pet_ueng_ang_walk.webp',
  './sprites/walk/pet_waree_kunchon_walk.webp',
  './sprites/walk/pet_wihok_sairung_phit_walk.webp',
  './sprites/walk/ray_walk.webp',
  './sprites/walk/sakun_kraisorn_walk.webp',
  './sprites/walk/shark_walk.webp',
  './sprites/walk/suphanna_walk.webp',
  './sprites/walk/tiger_walk.webp',
  './sprites/walk/tinna_walk.webp',
  './sprites/walk/ur_erawan_kaew_walk.webp',
  './sprites/walk/ur_evo_garuda_suriyawong_walk.webp',
  './sprites/walk/ur_evo_kilen_niramit_walk.webp',
  './sprites/walk/ur_evo_naga_chakkrawan_walk.webp',
  './sprites/walk/ur_evo_singha_wayuphak_walk.webp',
  './sprites/walk/ur_garuda_noi_walk.webp',
  './sprites/walk/ur_hong_plerng_walk.webp',
  './sprites/walk/ur_kilen_chan_walk.webp',
  './sprites/walk/ur_kinnara_saeng_walk.webp',
  './sprites/walk/ur_kotchasi_thong_walk.webp',
  './sprites/walk/ur_matcha_mani_walk.webp',
  './sprites/walk/ur_naga_dara_walk.webp',
  './sprites/walk/ur_singha_mekha_walk.webp',
  './sprites/walk/ur_thep_paksa_walk.webp',
  './sprites/walk/waree_raja_walk.webp',
  './sprites/walk/waree_walk.webp',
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
        caches.open(CACHE_NAME).then(cache => cache.match(req, { ignoreSearch: true })).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.open(CACHE_NAME).then(cache => cache.match('./index.html')).then(page => page || new Response('Offline', {status:503}));
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
