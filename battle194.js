window.Battle194=(()=>{
'use strict';
const colors=['#ffcf74','#f6ffff','#55caff','#c68aff','#ffae30','#ffdd62'];
const elements={'อัคคี':'#ff612d','วารี':'#46eaff','เวหา':'#68ffc6','พสุธา':'#ffc15c','มนตรา':'#e793ff'};
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const css=document.createElement('style');
css.textContent=`
html[data-fx194="0"] #battle-screen .unit-plate,html[data-fx194="0"] #battle-screen .unit-box{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
html[data-fx194="0"] #battle-screen .unit-box:not(.ko) .unit-sprite-anim{filter:none!important}
html[data-fx194="0"] #battle-screen .unit-box:not(.acting) .unit-sprite-anim.static1{animation-play-state:paused}
html[data-fx194="0"] #battle-screen .b194{background:none}
html[data-fx194="0"] #battle-screen .battle-arena.quake{animation:none!important}

.b194,.cut194{position:absolute;pointer-events:none;user-select:none;display:block;color:var(--ink);line-height:0}
.b194{left:50%;bottom:3%;width:min(100%,92px);aspect-ratio:1;transform:translateX(-50%);background:radial-gradient(ellipse at 50% 72%,var(--ink),transparent 64%);opacity:.58}
.b194 svg{width:100%;height:100%;overflow:visible}
.b194 .seal194{transform-origin:50px 50px}
.unit-sprite-wrap>.b194~.unit-scale-rig{position:relative;z-index:1}
.b194.rich194~.unit-scale-rig{filter:drop-shadow(0 2px 2px #1d0e09aa) drop-shadow(0 -1px 1px #ffe9b47a)}
.badge194{position:absolute;bottom:3px;right:2px;border:1px solid currentColor;background:#170f0def;font:bold 11px/15px sans-serif;padding:0 4px;border-radius:9px;z-index:5;pointer-events:none}
.b194 .rune194{font:700 10px sans-serif;text-anchor:middle;fill:#fff9dc;stroke:#46212b;stroke-width:1.8px;paint-order:stroke}
.cut194{z-index:32;width:clamp(74px,27vw,144px);transform:translate(-50%,-50%);animation:hit194 .36s ease-out both}
.cut194 svg{overflow:visible;width:100%}
.cut194 .spark194{transform-origin:center;animation:spark194 .32s ease-out both}
@keyframes spark194{from{transform:scale(.18)}to{transform:scale(1.12)}}
@keyframes hit194{0%{opacity:.3;transform:translate(-50%,-50%) scale(.45)}28%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) scale(1.14)}}
@keyframes spin194{to{transform:rotate(360deg)}}
@keyframes pulse194{to{opacity:.94}}
@media(prefers-reduced-motion:no-preference){
.b194.motion194 .seal194{animation:spin194 15s linear infinite}
.b194.motion194.heat194{animation:pulse194 .78s ease-in-out infinite alternate}
.b194.rich194 .wisp194{animation:pulse194 1.5s ease-in-out infinite alternate;opacity:.28}
}
@media(prefers-reduced-motion:reduce){.cut194,.cut194 .spark194{animation:none}}
`;
document.head.appendChild(css);document.documentElement.dataset.fx194=window.World193?.quality??0;
const rank=item=>Math.max(0,Math.min(5,Number(item?.level)|0));
const rays=(n,shape)=>Array.from({length:n},(_,i)=>'<g transform="rotate('+360*i/n+' 50 50)">'+shape+'</g>').join('');
const seal='<circle cx="50" cy="50" r="43"/><circle cx="50" cy="50" r="36"/>'+rays(8,'<path d="M50 2 56 11 50 18 44 11Z M50 14 75 75 14 50Z"/>');
const lotus=rays(12,'<path d="M50 6Q31 24 50 43Q69 24 50 6Z"/>');
const fire=rays(10,'<path d="M43 25 Q56 17 49 3 Q66 17 54 26L50 18Z" fill="currentColor"/>');
const stars=rays(7,'<path d="M50 0l1 5 4 1-4 1-1 5-1-5-4-1 4-1Z" fill="#fff6cb"/>');
function aura(u){
 if(!u||u.hp<=0)return '';
 const q=window.World193?.quality||0,enemy=u.side==='enemy',kind=B?.cfg?.kind||'';
 const lord=enemy&&(u.isBoss||(/boss|governor|guardian|dungeon/.test(kind)&&B?.enemies?.[0]?.id===u.id));
 const hot=lord&&u.hp*2<=u.maxHp,gov=lord&&kind.includes('governor');
 const gear=u.ref?.gear||{},best=Object.values(gear).reduce((a,b)=>rank(a)>=rank(b)?a:b,null);
 const n=rank(best),ancient=n===5&&Object.values(gear).some(it=>rank(it)===5&&P26_ENCHANTS[it.enchant]?.ancient);
 const full=u.ref?.bond189?.heart>=100;
 const ink=hot?'#ff4625':gov?'#ffe096':lord?'#ee7bff':ancient?'#54ffde':n?colors[n]:enemy?'#ff9864':u.isPet?(full?'#69ffe3':'#90dbff'):'#ffd881';
 let ornament='';
 if(lord||n>=5)ornament=seal;
 else if(n===4)ornament=fire;
 else if(n===3)ornament=lotus;
 else if(n===2||full)ornament=stars;
 else if(n===1)ornament='<circle cx="50" cy="50" r="40"/>';
 if(ancient||hot)ornament+=fire;
 const crest=gov?'<path d="M22 30 15 8 37 19 50 -5 63 19 85 8 78 30Z" fill="#9d4719" stroke="#fff2a4" stroke-width="2"/>':'';
 const base=u.isPet?'M12 85Q25 69 50 86Q75 69 88 85Q73 101 50 88Q27 101 12 85Z':'M8 87L35 80 50 69 65 80 92 87 50 99Z';
 return '<span aria-hidden="true" class="b194 '+(q?'motion194 ':'')+(q===2?'rich194 ':'')+(hot?'heat194':'')+'" style="--ink:'+ink+'"><svg viewBox="0 0 100 100" fill="none" stroke="currentColor"><path d="'+base+'" stroke-width="2"/><ellipse cx="50" cy="87" rx="44" ry="9"/><g class="seal194">'+ornament+'</g>'+crest+(q===2&&(lord||n||full)?'<g class="wisp194">'+stars+'</g>':'')+'</svg></span>'+(n?'<span class="badge194" style="color:'+ink+'">'+(ancient?'๛ ':'')+'+'+n+'</span>':'')
}
const paths={
 sword:'M4 89Q58 64 97 6Q74 66 4 89Z',
 spear:'M2 72L69 35 64 30 99 22 74 46 73 39Z',
 bow:'M2 79L11 67 19 66 74 24 68 22 95 10 81 35 79 28 22 70 18 79Z',
 axe:'M29 2Q26 41 85 93Q37 73 12 28Z',
 kris:'M8 89L39 47 44 52 82 7 54 56 48 51ZM34 85L68 45 71 49 98 25 74 60 69 55Z',
 pet:'M0 63Q33 30 75 7L7 68ZM11 76Q42 39 92 17L19 81ZM30 89Q60 55 99 35L36 94Z',
 staff:'M50 0L56 39 94 18 63 49 98 63 58 57 50 99 44 58 5 80 36 50 1 33 43 41Z'
};
function hit(a,b,elem,crit){
 const q=window.World193?.quality||0,weapon=a.ref?.gear?.weapon,id=weapon?.id||'',n=rank(weapon);
 const type=a.isPet?'pet':/spear|lance/.test(id)?'spear':/kris|dirk/.test(id)?'kris':/bow/.test(id)?'bow':/axe|glaive/.test(id)?'axe':/staff/.test(id)?'staff':'sword';
 const battle=B;
 requestAnimationFrame(()=>{
 if(!B||B!==battle)return;
 const pos=getArenaCenterForUnit(b.id);if(!pos)return;
 const active=pos.arena.querySelectorAll('.cut194');if(!q&&active.length)return;
 if(active.length>=3)active[0].remove();
 const fx=document.createElement('span');
 fx.className='cut194';fx.setAttribute('aria-hidden','true');
 fx.style.cssText='left:'+pos.spriteX+'px;top:'+pos.spriteY+'px;--ink:'+(elements[elem]||colors[n]);
 const extra=q&&!reduced.matches?'<g class="spark194" fill="currentColor">'+rays(q===2?12:6,'<path d="M49 8 51 24 53 12Z"/>')+'</g>':'';
 fx.innerHTML='<svg viewBox="0 0 100 100">'+extra+'<g transform="'+(a.side==='enemy'?'translate(100 0) scale(-1 1)':'')+'"><path fill="currentColor" stroke="#fffde9" stroke-width="1.4" d="'+paths[type]+'"/></g>'+(crit?'<circle cx="50" cy="50" r="32" fill="none" stroke="#fff6af" stroke-width="2" stroke-dasharray="12 5"/>':'')+'</svg>';
 pos.arena.appendChild(fx);setTimeout(()=>fx.remove(),reduced.matches?110:380);
 })
}
return {aura,hit}
})();
