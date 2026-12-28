// =========================================================================
// PHASE 98 (v187): BOSS 1-TURN TELEGRAPH + KAILASH ELEMENTAL SHIFT
// Mangamadga Studio — ตำนานหิมพานต์ (LEGENDS: AYOTHAYA)
// External tactical module (paired with stun handling in game_core.js)
// Features:
//   1) Named 1-Turn Boss Telegraph ("กำลังร่ายหอกโมกขศักดิ์ — แนะนำกดหลบ/เกราะ!")
//      with fixed statuses.def_up check + Tactical Guard Reward (ATK+ & +10 MP)
//   2) Kailash 5-Floor Alternating Elemental Resistance (0.50x resist / 1.45x counter)
//      + Elemental Counter-Break (-20% charge power if struck by counter elem while charging)
// =========================================================================
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__p98BossTacticsInit) return;
  window.__p98BossTacticsInit = true;

  // Match game_core.js ELEM_ADV: อัคคี > เวหา > พสุธา > วารี > อัคคี
  const COUNTER_OF = {
    'อัคคี': 'วารี',
    'เวหา': 'อัคคี',
    'พสุธา': 'เวหา',
    'วารี': 'พสุธา',
    'มนตรา': 'อัคคี'
  };

  const ELEM_META = {
    'อัคคี': { icon: '🔥', color: '#ff8a5b', bg: 'rgba(220,38,38,0.22)', border: '#f87171' },
    'วารี':  { icon: '💧', color: '#60a5fa', bg: 'rgba(37,99,235,0.22)', border: '#60a5fa' },
    'พสุธา': { icon: '🪨', color: '#eab308', bg: 'rgba(180,83,9,0.24)', border: '#facc15' },
    'เวหา':  { icon: '🌪️', color: '#34d399', bg: 'rgba(5,150,105,0.22)', border: '#34d399' },
    'มนตรา': { icon: '✨', color: '#c084fc', bg: 'rgba(147,51,234,0.24)', border: '#c084fc' }
  };

  // Kailash 5-floor elemental shift cycles (rotates every 2 boss turns)
  const KAILASH_CYCLES = {
    1: ['เวหา', 'อัคคี'],
    2: ['วารี', 'พสุธา'],
    3: ['พสุธา', 'เวหา'],
    4: ['วารี', 'อัคคี', 'พสุธา'],
    5: ['อัคคี', 'เวหา', 'พสุธา', 'วารี']
  };

  function getKailashFloor(enemy) {
    if (!enemy) return 0;
    const m = String(enemy.id || '').match(/^e_kailash_([1-5])$/);
    if (m) return parseInt(m[1], 10);
    return 0;
  }

  function isBossUnit(enemy, b) {
    if (!enemy || enemy.side !== 'enemy') return false;
    if (enemy.isBoss) return true;
    const id = String(enemy.id || '');
    if (/^e_kailash_|boss|kumbhakarna|gov_/i.test(id)) return true;
    const kind = String((b && b.cfg && b.cfg.kind) || '');
    return ['governor', 'boss', 'final_boss', 'secret_boss', 'guardian', 'dungeon'].some(k => kind.includes(k)) && !enemy.isPet;
  }

  function getBossUltimateProfile(enemy) {
    const local=(typeof courtProfile==='function')?courtProfile(enemy):null;
    if(local && enemy.city18){
      const rules={
       ayothaya:['ตัวเอก',x=>Number(!!x.isHero),1],chanthabun:['MP สูงสุดสองคน',x=>x.mp,2],
       marid:['HP สูงสุด',x=>x.hp,1],tenasserim:['เกราะหนาสุด',x=>x.def,1],
       nakhon:['สองคนหน้าสุด',()=>0,2],songkhla:['เร็วสุดสองคน',x=>x.spd,2],
       thalang:['คู่ใจด่านหน้า',x=>Number(!!x.isPet),1],pattani:['เร็วสุด',x=>x.spd,1],
       malacca:['MP มากสุด',x=>x.mp,1],kanchanaburi:['โจมตีสูงสุดสองคน',x=>x.atk,2],
       phitsanulok:['เกราะหนาสุดสองคน',x=>x.def,2],sukhothai:['HP สูงสุดสองคน',x=>x.hp,2],
       chiangmai:['โจมตีสูงสุด',x=>x.atk,1],laplae:['คู่ใจสองตัวก่อน',x=>Number(!!x.isPet),2]
      };
      const rule=rules[enemy.city18];
      if(rule){
        const [hint,score,count]=rule;
        const order=livingUnits(B.allies).slice().sort((a,b)=>score(b)-score(a));
        local.aim=order.map(x=>x.id);local.lockedRefs=order.map(x=>x.ref||x);local.count=count;
        local.name=hint+' → '+order.slice(0,count).map(x=>String(x.name).replace(/[<>]/g,'')).join(' / ')+' • '+local.name
      }
    }
    if(local)return local;
    const id = String((enemy && enemy.id) || '').toLowerCase();
    const name = String((enemy && enemy.name) || '');
    const kFloor = getKailashFloor(enemy);
    if (kFloor === 1) return { name: 'พายุสุบรรณเผาฟ้า', elem: enemy.__p98ResistElem || 'เวหา', power: 1.24, pierce: false };
    if (kFloor === 2) return { name: 'มหาคลื่นอโนดาต', elem: enemy.__p98ResistElem || 'วารี', power: 1.26, pierce: false };
    if (kFloor === 3) return { name: 'คำรามราชสีห์ทลายผา', elem: enemy.__p98ResistElem || 'พสุธา', power: 1.28, pierce: true };
    if (kFloor === 4) return { name: 'จันทราสะกดภพ', elem: enemy.__p98ResistElem || 'มนตรา', power: 1.30, pierce: false };
    if (kFloor === 5) return { name: 'มหาศาสตราทศพักตร์', elem: enemy.__p98ResistElem || 'อัคคี', power: 1.34, pierce: true };
    if (/kumbhakarna/i.test(id) || name.includes('กุมภกรรณ')) {
      return { name: 'หอกโมกขศักดิ์', elem: 'อัคคี', power: 1.30, pierce: true };
    }
    if (/saming/i.test(id) || name.includes('เสือสมิง')) {
      return { name: 'กรงเล็บสมิงคลั่ง', elem: 'อัคคี', power: 1.22, pierce: false };
    }
    return { name: 'กระบวนท่ามหาอาคม', elem: enemy.elem || 'อัคคี', power: 1.22, pierce: false };
  }

  function initKailashElemIfNeeded(enemy) {
    const floor = getKailashFloor(enemy);
    if (!floor) return;
    const cycle = KAILASH_CYCLES[floor];
    if (!cycle || !cycle.length) return;
    if (typeof enemy.__p98CycleIdx !== 'number') {
      enemy.__p98CycleIdx = 0;
      enemy.__p98ResistElem = cycle[0];
      enemy.elem = cycle[0];
    }
  }

  function rotateKailashElem(enemy) {
    const floor = getKailashFloor(enemy);
    if (!floor) return false;
    const cycle = KAILASH_CYCLES[floor];
    if (!cycle || cycle.length < 2) return false;
    initKailashElemIfNeeded(enemy);
    enemy.__p98CycleIdx = (enemy.__p98CycleIdx + 1) % cycle.length;
    const nextElem = cycle[enemy.__p98CycleIdx];
    enemy.__p98ResistElem = nextElem;
    enemy.elem = nextElem;
    const meta = ELEM_META[nextElem] || { icon: '🛡️', color: '#fbbf24' };
    const weak = COUNTER_OF[nextElem] || 'วารี';
    const wMeta = ELEM_META[weak] || { icon: '⚡' };
    if (typeof window.spawnFloat === 'function') {
      try { window.spawnFloat(enemy.id, `🔄 ต้าน${meta.icon}${nextElem} • แพ้${wMeta.icon}${weak}`, meta.color); } catch (e) {}
    }
    return true;
  }

  function isUnitGuarded(u) {
    if (!u) return false;
    const st = u.statuses || {};
    const bf = u.buffs || {};
    return !!(u.evading || u.defending || (st.def_up > 0) || (bf.def_up > 0));
  }

  // Inject compact CSS once for tactical warning & elemental pills
  function ensureStyles() {
    if (typeof document === 'undefined' || document.getElementById('p98-tactics-css')) return;
    const style = document.createElement('style');
    style.id = 'p98-tactics-css';
    style.textContent = `
      @keyframes p98PulseWarn {
        0%, 100% { box-shadow: 0 0 0 0 rgba(251,191,36,0.45); border-color: #f59e0b; }
        50% { box-shadow: 0 0 12px 2px rgba(239,68,68,0.65); border-color: #ef4444; }
      }
      .p98-tactics-bar {
        display: flex; flex-direction: column; gap: 4px;
        margin: 0 0 6px 0; padding: 6px 9px; border-radius: 8px;
        font-size: 11px; line-height: 1.35;
        background: linear-gradient(180deg, rgba(42,20,16,0.95), rgba(24,12,10,0.96));
        border: 1px solid rgba(251,191,36,0.55); color: #fef3c7;
      }
      .p98-tactics-bar.is-warn {
        background: linear-gradient(180deg, rgba(82,18,18,0.96), rgba(45,10,10,0.98));
        animation: p98PulseWarn 1.3s ease-in-out infinite;
      }
      .p98-pill-row {
        display: flex; flex-wrap: wrap; gap: 4px; align-items: center;
      }

      /* v187-fix3: Fix #zone-banner & #quest-compass vertical overlap on Thai mobile fonts */
      #zone-banner {
        top: 6px !important;
        padding: 3px 10px !important;
        line-height: 1.25 !important;
      }
      #map-stage #quest-compass {
        top: 36px !important;
        padding: 3px 10px !important;
        line-height: 1.25 !important;
      }
      #map-stage.canvas-wrap-clean-2 #quest-compass {
        top: 6px !important;
      }
      body.large-font-mode #map-stage #quest-compass,
      body.font-large #map-stage #quest-compass {
        top: 40px !important;
      }
      #map-stage #sea-compass {
        top: 66px !important;
      }
      #map-stage.canvas-wrap-clean-2 #sea-compass {
        top: 36px !important;
      }

      .p98-badge {
        display: inline-flex; align-items: center; gap: 3px;
        padding: 1px 6px; border-radius: 999px; font-size: 10px; font-weight: 700;
        border: 1px solid rgba(255,255,255,0.22); white-space: nowrap;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function getB() {
    try { if (typeof B !== 'undefined' && B) return B; } catch (e) {}
    return window.B || null;
  }

  function renderTacticalBanner() {
    try {
      ensureStyles();
      document.querySelectorAll('#p98-tactics-bar, .p98-tactics-bar').forEach(el => el.remove());
      const b = getB();
      const existing = null;
      if (!b || !Array.isArray(b.enemies)) {
        return;
      }

      const livingEnemies = b.enemies.filter(e => e && e.hp > 0);
      livingEnemies.forEach(e => {
        if (getKailashFloor(e)) initKailashElemIfNeeded(e);
      });

      const charging = livingEnemies.filter(e => e.__p98Charged);
      const kailashBosses = livingEnemies.filter(e => getKailashFloor(e) && e.__p98ResistElem);

      if (!charging.length && !kailashBosses.length) {
        if (existing) existing.remove();
        return;
      }

      const panel = document.getElementById('battle-panel');
      if (!panel) return;

      let html = '';
      charging.slice(0, 1).forEach(e => {
        const prof = e.__p98Ult || getBossUltimateProfile(e);
        const em = ELEM_META[prof.elem] || { icon: '💥' };
        const brokenNote = e.__p98Broken ? ' <span style="color:#6ee7b7;">(⚡-20%)</span>' : '';
        html += `<div style="color:#fde68a;font-weight:700;font-size:11px;line-height:1.25;">⚠️ ${e.name} ร่าย「${em.icon} ${prof.name}」${brokenNote} — กด <b>หลบ/บัฟเกราะ</b> (-55% + ATK+ & +10MP)</div>`;
      });
      if (charging.length) {
        document.querySelectorAll('#p88TelegraphBanner, .p88-telegraph-banner, #p91BossWarnBanner, .p91-boss-warn').forEach(el => el.remove());
      }

      if (kailashBosses.length) {
        const pills = kailashBosses.map(e => {
          const rElem = e.__p98ResistElem;
          const wElem = COUNTER_OF[rElem] || 'วารี';
          const rm = ELEM_META[rElem] || { icon: '🛡️', bg: 'rgba(100,116,139,0.25)', border: '#94a3b8', color: '#e2e8f0' };
          const wm = ELEM_META[wElem] || { icon: '⚡', bg: 'rgba(16,185,129,0.2)', border: '#34d399', color: '#6ee7b7' };
          return `<span class="p98-badge" style="background:${rm.bg};border-color:${rm.border};color:${rm.color};">🛡️ ต้าน ${rm.icon}${rElem} (-50%)</span>`
               + `<span class="p98-badge" style="background:${wm.bg};border-color:${wm.border};color:${wm.color};">${(s => s ? s + " • " : "")(window.Final196?.status(e) || "")}🎯 แพ้ ${wm.icon}${wElem} (+45%)</span>`;
        }).join('');
        html += `<div class="p98-pill-row"><span style="color:#cbd5e1;font-weight:600;">🏔️ เกราะธาตุเขาไกรลาส:</span>${pills}</div>`;
      }

      const div = existing || document.createElement('div');
      div.id = 'p98-tactics-bar';
      div.className = 'p98-tactics-bar' + (charging.length ? ' is-warn' : '');
      div.innerHTML = html;
      if (!existing) {
        const logEl = document.getElementById('battle-log');
        if (logEl && logEl.parentNode) logEl.parentNode.insertBefore(div, logEl);
        else panel.prepend(div);
      }
    } catch (e) {}
  }

  function installHooks() {
    // 1) Wrap calcDamage for Kailash Elemental Resistance / Counter-Break
    if (typeof window.calcDamage === 'function' && !window.__p98CalcInstalled) {
      window.__p98CalcInstalled = true;
      const origCalc = window.calcDamage;
      const wrappedCalc = function (atkUnit, defUnit, power, elem, pierce) {
        const res = origCalc.apply(this, arguments);
        try {
          if (defUnit && defUnit.side === 'enemy' && getKailashFloor(defUnit)) {
            initKailashElemIfNeeded(defUnit);
            const rElem = defUnit.__p98ResistElem;
            const atkElem = elem || 'กายภาพ';
            if (rElem && atkElem !== 'กายภาพ') {
              const counterElem = COUNTER_OF[rElem];
              if (atkElem === rElem) {
                res.dmg = Math.max(4, Math.round(res.dmg * 0.50));
                res.eff = 'ต้านธาตุ!';
                if (typeof window.spawnFloat === 'function') {
                  setTimeout(() => {
                    try { window.spawnFloat(defUnit.id, `🛡️ ต้าน${rElem} -50%`, '#94a3b8'); } catch (e) {}
                  }, 120);
                }
              } else if (atkElem === counterElem) {
                res.dmg = Math.max(6, Math.round(res.dmg * 1.45));
                res.eff = 'ทะลวงเกราะธาตุ!';
                if (defUnit.__p98Charged && !defUnit.__p98Broken) {
                  defUnit.__p98Broken = true;
                  if (typeof window.spawnFloat === 'function') {
                    setTimeout(() => {
                      try { window.spawnFloat(defUnit.id, '⚡ ขัดจังหวะชาร์จ -20%!', '#34d399'); } catch (e) {}
                    }, 160);
                  }
                } else if (typeof window.spawnFloat === 'function') {
                  setTimeout(() => {
                    try { window.spawnFloat(defUnit.id, `🎯 ทะลวงเกราะ ${counterElem}!`, '#fde047'); } catch (e) {}
                  }, 120);
                }
              }
            }
            window.Final196?.guard(atkUnit,defUnit,res,atkElem,atkElem===COUNTER_OF[rElem]);
          }
        } catch (e) {}
        return res;
      };
      wrappedCalc.__p98Wrapped = true;
      window.calcDamage = wrappedCalc;
    }

    // 2) Wrap runEnemyAI for 1-Turn Named Telegraph + Tactical Guard Reward + Kailash Shift
    if (typeof window.runEnemyAI === 'function' && !window.__p98AIInstalled) {
      window.__p98AIInstalled = true;
      const origAI = window.runEnemyAI;
      const wrappedAI = function (enemy) {
        try {
          const b = getB();
          if (b && enemy && enemy.hp > 0 && isBossUnit(enemy, b)) {
            const targets = typeof window.livingUnits === 'function'
              ? window.livingUnits(b.allies)
              : (Array.isArray(b.allies) ? b.allies.filter(u => u && u.hp > 0) : []);
            if (!targets.length) return origAI.apply(this, arguments);

            // Prevent legacy Phase 88 & Phase 91 from double-charging on the same boss
            enemy.__p91Charged = false;
            enemy.__p91TurnCount = 0;
            enemy.__p88Telegraph = null;
            enemy.__p88TurnCount = 0;

            // Stun interrupts active charge and skips boss turn cleanly!
            if (enemy.statuses && enemy.statuses.stun) {
              if (enemy.__p98Charged) {
                const brokenName = (enemy.__p98Ult && enemy.__p98Ult.name) ? enemy.__p98Ult.name : 'ท่าใหญ่';
                enemy.__p98Charged = false;
                enemy.__p98Broken = false;
                enemy.__p98Ult = null;
                if (typeof window.setBattleLog === 'function') {
                  window.setBattleLog(`💥 ${enemy.name} ติดมึนงง! ขัดจังหวะ「${brokenName}」สำเร็จ!`);
                }
                if (typeof window.showToast === 'function') {
                  window.showToast(`💥 ขัดจังหวะ「${brokenName}」สำเร็จ!`);
                }
              }
              if (typeof window.renderBattle === 'function') window.renderBattle();
              renderTacticalBanner();
              if (typeof window.scheduleBattleTimer === 'function' && typeof window.processNextTurn === 'function') {
                const ms = typeof window.delayMs === 'function' ? window.delayMs(650) : 650;
                window.scheduleBattleTimer(window.processNextTurn, ms);
              }
              return;
            }

            const kFloor = getKailashFloor(enemy);
            if (kFloor) initKailashElemIfNeeded(enemy);

            if(b.cfg.city18 && enemy===b.enemies[0]) enemy.city18=b.cfg.city18;
            if(typeof courtPhase==='function')courtPhase(enemy);
            enemy.__p98TurnCount = (enemy.__p98TurnCount || 0) + 1;

            // Phase A: Unleash telegraphed ultimate
            if (enemy.__p98Charged) {
              const prof = enemy.__p98Ult || getBossUltimateProfile(enemy);
              const brokenFactor = enemy.__p98Broken ? 0.80 : 1.0;
              enemy.__p98Charged = false;
              enemy.__p98Broken = false;
              enemy.__p98Ult = null;

              let guardedCount = 0;
              const _aimRank=u=>{const i=prof.lockedRefs ? prof.lockedRefs.indexOf(u.ref||u) : prof.aim.indexOf(u.id);return i<0?999:i;};
              const struck=prof.aim?targets.slice().sort((a,b)=>_aimRank(a)-_aimRank(b)).slice(0,prof.count):targets;
              struck.forEach(t => {
                const before=t.hp;
                const guarded = isUnitGuarded(t);
                if (guarded) guardedCount++;
                const power = (guarded ? prof.power * 0.45 : prof.power) * brokenFactor;
                if (typeof window.dealHit === 'function') {
                  window.dealHit(enemy, t, power, prof.elem, !!prof.pierce, null, 0);
                } else {
                  const raw = Math.max(8, Math.round(((enemy.atk || 50) * power) - ((t.def || 15) * 0.45)));
                  t.hp = Math.max(0, t.hp - raw);
                }
                if(!guarded&&typeof courtImpact==='function')courtImpact(enemy,t,prof,before-t.hp);
                // Tactical Guard Reward: surviving a guarded ultimate grants ATK+ (2 turns) & +10 MP
                if (guarded && t.hp > 0) {
                  t.statuses = t.statuses || {};
                  t.statuses.atk_up = Math.max(t.statuses.atk_up || 0, 3); // decremented before each action
                  t.mp = Math.min(t.maxMp || 100, (t.mp || 0) + 10);
                  if (typeof window.spawnFloat === 'function') {
                    setTimeout(() => {
                      try { window.spawnFloat(t.id, '🛡️ ตั้งรับสมบูรณ์! ATK+ & +10 MP', '#6ee7b7'); } catch (e) {}
                    }, 200);
                  }
                }
              });

              if(typeof courtSupport==='function')courtSupport(enemy,prof);
              // Kailash boss shifts elemental resistance right after unleashing ultimate
              let shiftMsg = '';
              if (kFloor && rotateKailashElem(enemy)) {
                shiftMsg = ` • สลับเกราะเป็นธาตุ${enemy.__p98ResistElem}!`;
              }

              if (typeof window.setBattleLog === 'function') {
                const gNote = guardedCount > 0 ? ` (🛡️ ตั้งรับสำเร็จ ${guardedCount} ตัว ได้ ATK+!)` : '';
                window.setBattleLog(`💥 ${enemy.name} ปลดปล่อย「${prof.name}」${prof.aim?'เข้าเป้า':'ถล่มทั้งทีม!'}${gNote}${shiftMsg}`);
              }
              if (typeof window.syncAllyRefs === 'function') window.syncAllyRefs();
              if (typeof window.renderBattle === 'function') window.renderBattle();
              renderTacticalBanner();
              if (typeof window.scheduleBattleTimer === 'function' && typeof window.processNextTurn === 'function') {
                const ms = typeof window.delayMs === 'function' ? window.delayMs(740) : 740;
                window.scheduleBattleTimer(window.processNextTurn, ms);
              }
              return;
            }

            // Phase B: Charge 1-Turn Telegraph on turn 2, 5, 8...
            if (enemy.second18 ? enemy.__p98TurnCount%2===0 : enemy.__p98TurnCount % 3 === 2) {
              const prof = getBossUltimateProfile(enemy);
              enemy.__p98Charged = true;
              enemy.__p98Broken = false;
              enemy.__p98Ult = prof;
              enemy.mp = Math.min(enemy.maxMp || 120, (enemy.mp || 0) + 14);
              const em = ELEM_META[prof.elem] || { icon: '⚠️' };

              if (typeof window.spawnBattleVfx === 'function') {
                try { window.spawnBattleVfx(enemy.id, prof.elem || 'อัคคี', true); } catch (e) {}
              }
              if (typeof window.spawnFloat === 'function') {
                try { window.spawnFloat(enemy.id, `⚠️ ร่าย「${prof.name}」!`, '#fbbf24'); } catch (e) {}
              }
              if (typeof window.setBattleLog === 'function') {
                window.setBattleLog(`⚠️ ${enemy.name} กำลังร่าย「${em.icon} ${prof.name}」— แนะนำกดหลบ/บัฟเกราะ เทิร์นหน้า!`);
              }
              if (typeof window.syncAllyRefs === 'function') window.syncAllyRefs();
              if (typeof window.renderBattle === 'function') window.renderBattle();
              renderTacticalBanner();
              if (typeof window.scheduleBattleTimer === 'function' && typeof window.processNextTurn === 'function') {
                const ms = typeof window.delayMs === 'function' ? window.delayMs(780) : 780;
                window.scheduleBattleTimer(window.processNextTurn, ms);
              }
              return;
            }

            // Phase C: Regular Kailash boss turn — shift element every 2 turns (turn 2 is charge, so shift on turn 4, 6...)
            if (kFloor && enemy.__p98TurnCount > 1 && enemy.__p98TurnCount % 2 === 0) {
              rotateKailashElem(enemy);
            }
          }
        } catch (e) {}
        const out = origAI.apply(this, arguments);
        renderTacticalBanner();
        return out;
      };
      wrappedAI.__p98Wrapped = true;
      window.runEnemyAI = wrappedAI;
    }

    // 3) Wrap renderUnitCard to inject boss telegraph & elemental badges directly on unit card
    if (typeof window.renderUnitCard === 'function' && !window.__p98CardInstalled) {
      window.__p98CardInstalled = true;
      const origCard = window.renderUnitCard;
      const wrappedCard = function (u, isTarget, enemyIdx) {
        let html = origCard.apply(this, arguments);
        try {
          if (u && u.side === 'enemy' && u.hp > 0) {
            const tags = [];
            if (getKailashFloor(u)) {
              initKailashElemIfNeeded(u);
              const rElem = u.__p98ResistElem;
              const wElem = COUNTER_OF[rElem] || 'วารี';
              const rm = ELEM_META[rElem] || { icon: '🛡️' };
              const wm = ELEM_META[wElem] || { icon: '🎯' };
              tags.push(`<span class="st-pill" style="background:rgba(30,41,59,0.9);border:1px solid #94a3b8;color:#e2e8f0;">🛡️${rm.icon}${rElem}</span>`);
              tags.push(`<span class="st-pill buff" style="background:rgba(6,78,59,0.9);border:1px solid #34d399;color:#6ee7b7;">🎯แพ้${wm.icon}${wElem}</span>`);
            }
            if (u.__p98Charged) {
              const ultName = (u.__p98Ult && u.__p98Ult.name) ? u.__p98Ult.name : 'ท่าใหญ่';
              tags.push(`<span class="st-pill" style="background:rgba(153,27,27,0.95);border:1px solid #fbbf24;color:#fef08a;">⚠️${ultName}</span>`);
            }
            if (tags.length && typeof html === 'string') {
              html = html.replace('<div class="status-row">', '<div class="status-row">' + tags.join(''));
            }
          }
        } catch (e) {}
        return html;
      };
      wrappedCard.__p98Wrapped = true;
      window.renderUnitCard = wrappedCard;
    }

    // 4) Wrap renderBattle to keep tactical banner synced
    if (typeof window.renderBattle === 'function' && !window.__p98RenderInstalled) {
      window.__p98RenderInstalled = true;
      const origRB = window.renderBattle;
      const wrappedRB = function () {
        const res = origRB.apply(this, arguments);
        renderTacticalBanner();
        return res;
      };
      wrappedRB.__p98Wrapped = true;
      window.renderBattle = wrappedRB;
    }
  }

  // Expose diagnostic hook
  window.__v187BossTactics = {
    version: 'v192',
    kailashCycles: KAILASH_CYCLES,
    counterOf: COUNTER_OF,
    getBossUltimateProfile: getBossUltimateProfile,
    renderTacticalBanner: renderTacticalBanner,
    installHooks: installHooks
  };

  ensureStyles();
  installHooks();
  if (typeof document !== 'undefined' && document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installHooks);
  }
  setTimeout(installHooks, 300);
})();

// Adjust ordinary encounters only in the original campaign. Leave quest rewards intact.
window.BATTLE_PIPELINE?.register('lateCampaign17', {before(cfg) {
  if (!G || G.ngPlusCount || !(G.hero?.lv >= 70) || !cfg?.canFlee ||
      !['wild','pirate','bandit'].includes(cfg.kind) || cfg.onWin ||
      /มินิบอส/.test(cfg.title || '') || !cfg.enemies?.length || cfg.enemies.some(e=>e.isBoss)) return cfg;
  const t = Math.min(1,(G.hero.lv - 69) / 11);
  const enemies = cfg.enemies.map(e => {
    const strength = t * Math.min(1, Math.max(0, ((e.lv || 1)-35)/20));
    if (!strength) return e;
    const hpFactor = 1 + strength * (cfg.kind === 'wild' ? .55 : .20);
    return {...e, hp: Math.round(e.hp*hpFactor), maxHp: Math.round(e.maxHp*hpFactor),
      atk: Math.round(e.atk*(1+.06*strength))};
  });
  const surplus = Math.min(1, Math.max(0, (G.silver-50000)/100000));
  const rewardSilver = Math.max(1, Math.round((cfg.rewardSilver || 80)*(1-t*(.20+.40*surplus))));
  return {...cfg, enemies, rewardSilver, lateSilverFactor: 1-t*(.20+.40*surplus)};
}}, 999);
