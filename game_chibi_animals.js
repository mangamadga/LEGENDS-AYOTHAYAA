// =========================================================================
// PHASE 97 (v187-chibi121-fix9): ALL 121 CHIBI 4x4 REAL-WALKING ANIMAL SPRITE SHEETS
// Mangamadga Studio — ตํานานหิมพานต์ (LEGENDS: AYOTHAYA)
// External lazy-priority loader (keeps frozen game_core.js untouched!)
// Auto-fallback: tries './' (GitHub Pages root) first, seamlessly falls back to './sprites/walk/'
// Resilient retry: transient network/offline failures auto-retry after cooldown or on 'online'
// Format: 384x384 RGBA WebP (4 cols x 4 rows: Down, Left, Right, Up)
// =========================================================================
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__p97Chibi92Init) return;
  window.__p97Chibi92Init = true;

  const BASE_PATHS = ['./', './sprites/walk/'];
  let preferredPathIdx = 0; // Root layout ('./') first; switches to 1 ('./sprites/walk/') if subfolder layout is detected
  const RETRY_COOLDOWN_MS = 8000;

  const SPECIES_92 = ["boar", "buntu", "cobra", "crab", "croc", "evo_chalam_asura", "evo_erawan", "evo_garuda_suriyan", "evo_kai_fa_suwan", "evo_karavek", "evo_khangkhok_thong", "evo_maew_emperor", "evo_maha_naga_pathapi", "evo_mahingsa", "evo_mangkorn_fai_tukkae", "evo_mangkorn_samut_siw", "evo_maruk_thong", "evo_naga_suwan", "evo_pu_sila", "evo_saming_plerng", "evo_wanorn_samut", "evo_wihok_sawan_suwan", "hawk", "hera", "karavek", "kilen", "kochasri", "kraisorn", "kruta", "matchanu", "mythic_garuda_suriya", "mythic_kinnaree_mani", "mythic_machanu_sea", "mythic_naga_anodat", "pet_akki_wihok", "pet_chalam_wan", "pet_chamot", "pet_chang_phlai", "pet_chang_sido", "pet_hasdiling", "pet_hemaraj", "pet_hong_ngoen", "pet_hong_thong", "pet_jong_ang_thong", "pet_kai_jae", "pet_kai_luang", "pet_kathing_khwae", "pet_khingkue_muan", "pet_kilen_fai", "pet_kilen_mok_lanna", "pet_kinnaree", "pet_kochasi_songkhwae", "pet_krathing_pa", "pet_kumpa_sila", "pet_kwang_pha", "pet_kwang_thong", "pet_liangpha", "pet_loma_phueak", "pet_luk_garuda_fa", "pet_luk_hong_phraruang", "pet_luk_mangkorn_din", "pet_luk_singha_lanna", "pet_ma_nai", "pet_ma_nam", "pet_ma_silalaeng", "pet_maeng_kaphrun", "pet_maew_som", "pet_makara_samut", "pet_maninmangkorn", "pet_matchanu", "pet_mi_khon_doi", "pet_mi_khwai", "pet_mom_lanna", "pet_muek_yak", "pet_naga_morakot", "pet_naga_noi", "pet_naga_samut", "pet_nak_sila_kan", "pet_narasingha", "pet_nok_kok", "pet_nok_krachok_nguang", "pet_nok_ngueak", "pet_nok_yung_sukhothai", "pet_paksa_sawan", "pet_pla_dab", "pet_pla_siw_ngong", "pet_sinha_sukhothai", "pet_somsed", "pet_sua_dam", "pet_sua_daow_songkhwae", "pet_suwan_hong_sukhothai", "pet_suwan_makara", "pet_tao_thale", "pet_tukkae_rong", "pet_ueng_ang", "pet_unicorn_rainbow", "pet_wan_asura", "pet_waree_kunchon", "pet_wihok_sairung_phit", "ray", "sakun_kraisorn", "shark", "suphanna", "tiger", "tinna", "ur_erawan_kaew", "ur_evo_garuda_suriyawong", "ur_evo_kilen_niramit", "ur_evo_naga_chakkrawan", "ur_evo_singha_wayuphak", "ur_garuda_noi", "ur_hong_plerng", "ur_kilen_chan", "ur_kinnara_saeng", "ur_kotchasi_thong", "ur_matcha_mani", "ur_naga_dara", "ur_singha_mekha", "ur_thep_paksa", "waree", "waree_raja"];
  const SPECIES_SET = new Set(SPECIES_92);
  const loadedMap = Object.create(null);    // id -> Image (only stored once decoded ok)
  const pendingMap = Object.create(null);   // id -> true
  const failedAtMap = Object.create(null);  // id -> timestamp of last failed attempt (auto-retries after cooldown)

  function getSpriteImgs() {
    try {
      if (typeof spriteImgs !== 'undefined' && spriteImgs) return spriteImgs;
      if (window.spriteImgs) return window.spriteImgs;
    } catch (e) {}
    return null;
  }

  function isOnCooldown(speciesId) {
    const ts = failedAtMap[speciesId];
    return !!(ts && (Date.now() - ts) < RETRY_COOLDOWN_MS);
  }

  function ensureChibiWalk(speciesId) {
    if (!speciesId || !SPECIES_SET.has(speciesId)) return null;
    const imgs = getSpriteImgs();
    if (loadedMap[speciesId]) {
      if (imgs && imgs[speciesId + '_walk'] !== loadedMap[speciesId]) {
        imgs[speciesId + '_walk'] = loadedMap[speciesId];
      }
      return loadedMap[speciesId];
    }
    if (pendingMap[speciesId] || isOnCooldown(speciesId)) return null;
    delete failedAtMap[speciesId];
    pendingMap[speciesId] = true;

    const firstIdx = preferredPathIdx;
    const order = [firstIdx, 1 - firstIdx];
    const im = new Image();
    im.decoding = 'async';
    im.__isChibi92 = true;

    function tryPath(step) {
      const pathIdx = order[step];
      const srcUrl = BASE_PATHS[pathIdx] + speciesId + '_walk.webp';

      im.onload = function () {
        if (im.naturalWidth >= 256 && im.naturalWidth === im.naturalHeight) {
          preferredPathIdx = pathIdx;
          pendingMap[speciesId] = false;
          delete failedAtMap[speciesId];
          loadedMap[speciesId] = im;
          const target = getSpriteImgs();
          if (target) target[speciesId + '_walk'] = im;
        } else if (step + 1 < order.length) {
          tryPath(step + 1);
        } else {
          pendingMap[speciesId] = false;
          failedAtMap[speciesId] = Date.now();
        }
      };

      im.onerror = function () {
        if (step + 1 < order.length) {
          tryPath(step + 1);
        } else {
          pendingMap[speciesId] = false;
          failedAtMap[speciesId] = Date.now();
        }
      };

      im.src = srcUrl;
    }

    tryPath(0);
    return im;
  }

  function prioritizeActiveTeam() {
    try {
      const g = (typeof G !== 'undefined' && G) ? G : window.G;
      if (!g) return;
      const urgent = [];
      if (Array.isArray(g.party)) {
        for (let i = 0; i < g.party.length; i++) {
          const p = g.party[i];
          if (p && p.species) urgent.push(p.species);
        }
      }
      if (Array.isArray(g.box)) {
        for (let i = 0; i < Math.min(g.box.length, 24); i++) {
          const p = g.box[i];
          if (p && p.species) urgent.push(p.species);
        }
      }
      for (let i = 0; i < urgent.length; i++) ensureChibiWalk(urgent[i]);
    } catch (e) {}
  }

  // Gentle background preload (3 sprites per tick) so mobile 60fps never hitches
  let queueIdx = 0;
  let preloadTimer = null;
  function pumpQueue() {
    if (typeof document !== 'undefined' && document.hidden) {
      preloadTimer = setTimeout(pumpQueue, 1200);
      return;
    }
    let started = 0;
    while (queueIdx < SPECIES_92.length && started < 3) {
      const id = SPECIES_92[queueIdx++];
      if (!loadedMap[id] && !pendingMap[id] && !isOnCooldown(id)) {
        ensureChibiWalk(id);
        started++;
      }
    }
    if (queueIdx < SPECIES_92.length) {
      preloadTimer = setTimeout(pumpQueue, 140);
    } else {
      preloadTimer = null;
    }
  }

  // Re-enforce loaded 4x4 sheets even if an older script assigns a static/3-col strip later
  function enforceActiveLead() {
    try {
      const g = (typeof G !== 'undefined' && G) ? G : window.G;
      if (!g || !Array.isArray(g.party) || !g.party.length) return;
      const lead = g.party[0];
      if (lead && lead.species && SPECIES_SET.has(lead.species)) {
        ensureChibiWalk(lead.species);
      }
    } catch (e) {}
  }

  function retryFailed() {
    for (const k in failedAtMap) delete failedAtMap[k];
    prioritizeActiveTeam();
    enforceActiveLead();
  }

  // Expose diagnostic & manual hook
  window.__v186ChibiAnimals = {
    version: 'v187-fix9',
    total: SPECIES_92.length,
    ids: SPECIES_92,
    ensure: ensureChibiWalk,
    retryFailed: retryFailed,
    activeBasePath: function () { return BASE_PATHS[preferredPathIdx]; },
    loadedCount: function () { return Object.keys(loadedMap).length; },
    failedCount: function () { return Object.keys(failedAtMap).length; },
    prioritizeActiveTeam: prioritizeActiveTeam
  };

  function wrapRenderDioramaForChibi() {
    if (typeof window.renderDiorama === 'function' && !window.renderDiorama.__p97ChibiWrapped) {
      const _orig = window.renderDiorama;
      const wrapped = function () {
        enforceActiveLead();
        return _orig.apply(this, arguments);
      };
      wrapped.__p97ChibiWrapped = true;
      window.renderDiorama = wrapped;
    }
  }

  function wrapPushHeroAndPetForChibi() {
    if (typeof window.pushHeroAndPetDrawables === 'function' && !window.pushHeroAndPetDrawables.__p97ChibiPushWrapped) {
      const _origPush = window.pushHeroAndPetDrawables;
      const wrappedPush = function (drawables, cam) {
        const beforeLen = drawables ? drawables.length : 0;
        const res = _origPush.apply(this, arguments);
        try {
          if (!drawables || !cam || typeof vis === 'undefined') return res;
          if (typeof window.isRidingWagonActive === 'function' && window.isRidingWagonActive()) return res;
          const g = (typeof G !== 'undefined' && G) ? G : window.G;
          const lead = (g && Array.isArray(g.party) && g.party.length) ? g.party[0] : null;
          if (!lead || !lead.species || !SPECIES_SET.has(lead.species)) return res;
          const chibi = loadedMap[lead.species] || ensureChibiWalk(lead.species);
          if (chibi && chibi.complete && chibi.naturalWidth >= 256 && chibi.naturalWidth === chibi.naturalHeight && typeof window.drawWalkSheet === 'function') {
            const targetY = vis.py + 0.78;
            const pcx = cam.ox + (vis.px + 0.5) * cam.tw;
            const pcy = cam.oy + (vis.py + 0.84) * cam.th;
            const petSz = (typeof getPetMapSize === 'function') ? getPetMapSize(lead.species) : 46;
            for (let i = beforeLen; i < drawables.length; i++) {
              if (drawables[i] && Math.abs(drawables[i].y - targetY) < 0.001) {
                drawables[i].fn = function () {
                  window.drawWalkSheet(chibi, vis.petFacing || 'down', pcx, pcy, Math.max(48, petSz), 1.5);
                };
                break;
              }
            }
          }
        } catch (e) {}
        return res;
      };
      wrappedPush.__p97ChibiPushWrapped = true;
      window.pushHeroAndPetDrawables = wrappedPush;
    }
  }

  function boot() {
    wrapRenderDioramaForChibi();
    wrapPushHeroAndPetForChibi();
    prioritizeActiveTeam();
    enforceActiveLead();
    setTimeout(pumpQueue, 450);
    setTimeout(wrapRenderDioramaForChibi, 650);
    setTimeout(wrapPushHeroAndPetForChibi, 650);
    setInterval(() => { if (typeof document === 'undefined' || !document.hidden) enforceActiveLead(); }, 1500);
    if (typeof window.addEventListener === 'function') {
      window.addEventListener('online', retryFailed);
    }
  }

  if (typeof document !== 'undefined' && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  setTimeout(prioritizeActiveTeam, 250);
  setTimeout(enforceActiveLead, 800);
})();
