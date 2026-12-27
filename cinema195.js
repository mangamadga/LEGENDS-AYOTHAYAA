window.Cinema195=(()=>{
'use strict';
const quality=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?0:window.World193?.quality??0;
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const trim='<svg class="trim195" viewBox="0 0 300 16" aria-hidden="true"><g fill="#d7a04b" stroke="#ffda83" stroke-width=".6"><path d="M4 9H128Q116 8 107 2Q126 7 140 7Q126 17 115 13L126 10H4ZM296 9H172Q184 8 193 2Q174 7 160 7Q174 17 185 13L174 10H296Z"/><path d="M150 0Q152 5 159 8Q152 11 150 16Q148 11 141 8Q148 5 150 0Z"/></g></svg>';
const style=document.createElement('style');
style.textContent=`
#app #start-screen{background-image:linear-gradient(180deg,transparent 78%,#1a0e1b),var(--dedup-bg-0),radial-gradient(ellipse at 50% 64%,#582839,#150e19 70%);background-size:contain,contain,cover;background-position:center top;isolation:isolate}
#start-screen .cover-bottom-dock{position:relative;z-index:2;background:linear-gradient(#211125e6,#130c17f7);box-shadow:0 -8px 28px #24112555,inset 0 0 0 1px #ab7945;border-radius:18px;padding:9px;box-sizing:border-box}
#start-screen .cover-action-strip button{min-height:44px;font-weight:700}
#start-screen #btn-start-new{background:linear-gradient(#ffedaa,#e6aa46);color:#341809}
#start-screen .cover-gender-chip.selected{box-shadow:inset 0 0 0 1px #ffd979;background:#57232e}
#start-screen .cover-bottom-dock:before{content:"◆   อโยธยา   ·   v196.1   ◆";position:absolute;top:-23px;left:50%;transform:translateX(-50%);background:#241221;color:#ffdb93;border:1px solid #be9453;border-radius:16px;padding:3px 14px;white-space:nowrap;font-size:11px}
#start-screen .caption195{display:none}
@media(max-aspect-ratio: 11/20) and (min-height:700px){
 #start-screen .caption195{display:block;position:relative;text-align:center;color:#ffdf95;font-size:18px;line-height:1.15;margin:0 auto 38px;text-shadow:0 2px 3px #190a12}
 #start-screen .caption195 small{font-size:13px;color:#edd3ab}
}
#start-screen .dust195{position:absolute;inset:0;overflow:hidden;pointer-events:none;box-shadow:inset 0 0 42px #46162355}
.dust195 i{position:absolute;color:#fff2ae;text-shadow:0 0 6px #d57713;animation:float195 6s ease-in-out infinite alternate}
#app #modal-sheet,#film192 article{background:radial-gradient(ellipse at 50% 0%,#492737,#201524 55%,#130f1c);border:1px solid #dbad60;box-shadow:inset 0 0 0 3px #211220,inset 0 0 0 4px #926339,0 12px 45px #05020aaa;color:#fff1da}
#app #modal-title{color:#ffdb91;text-shadow:0 2px 2px #160a10}
#app #modal-body .card{border-color:#785135;background-color:#1b1321cc}
.trim195{display:block;width:100%;height:16px;pointer-events:none}
#film192 article{padding:14px 16px;max-height:calc(100dvh - 26px);overflow:auto;text-align:center}
#film192 article h2{font-size:clamp(19px,5.6vw,26px);margin:4px 0 10px}
#film192 article p{text-align:left;line-height:1.65;min-height:4em;margin:12px 0 16px}
#film192 article footer{position:sticky;bottom:0;background:#191220;border-radius:12px}
#film192 footer button{padding:6px 9px}
.scene195{overflow:hidden;position:relative;border-radius:10px;border:1px solid #ae7949;box-shadow:0 4px 12px #100617}
.scene195 svg{width:100%;display:block;margin:0}
.scene195.m195 svg{animation:camera195 7s ease-out both}
.m195 .drift195{animation:boat195 3s ease-in-out infinite alternate}
.rich195 .lamp195{animation:light195 2.5s ease-in-out infinite alternate}
#intro195{position:absolute;top:3%;left:4%;width:92%;height:clamp(60px,12vh,94px);overflow:hidden;background:linear-gradient(103deg,#180e20,#6a2135 47%,#180e20);color:#ffe4a2;border:1px solid #d6a353;border-radius:6px;pointer-events:none;z-index:75;text-align:center;box-shadow:0 6px 14px #16071177;padding:5px 15px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center}
#intro195 strong{font-size:clamp(15px,4.7vw,24px);line-height:1.2;overflow-wrap:anywhere}
#intro195 small{font-size:11px;letter-spacing:1px;color:#fff0ce}
#intro195 .trim195{height:12px}
#intro195.m195{animation:enter195 1.55s ease both}
#intro195.rich195:before{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,#ffeaaf42,transparent 62%);animation:shine195 1.3s linear}
@keyframes shine195{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@keyframes float195{from{opacity:.2;transform:translate(0,12px)}to{opacity:.95;transform:translate(9px,-28px)}}
@keyframes camera195{from{transform:scale(1.065)}to{transform:scale(1)}}
@keyframes boat195{to{transform:translate(5px,-3px)}}
@keyframes light195{from{opacity:.6}to{opacity:1}}
@keyframes enter195{0%,100%{opacity:0;transform:translateY(-10px)}16%,80%{opacity:1;transform:none}}
@media(max-height:520px){#film192 article{padding:8px 12px}#film192 .scene195 svg{max-height:30vh}#start-screen .cover-bottom-dock:before{display:none}}
@media(prefers-reduced-motion:reduce){.dust195 i,.scene195 *,#intro195{animation:none!important}}
`;
document.head.appendChild(style);
const caption=document.createElement('div');caption.className='caption195';caption.innerHTML='ตำนานแห่งสายน้ำ'+trim+'<small>ออกเรือตามรอยพ่อ สู่แดนหิมพานต์</small>';
document.querySelector('.cover-bottom-dock')?.before(caption);
const dock=document.querySelector('.cover-bottom-dock'),dust=document.createElement('div');
dust.className='dust195';dust.setAttribute('aria-hidden','true');dock?.before(dust);
function refresh(){
 dust.innerHTML=repeat([0,6,14][quality()],i=>'<i style="left:'+((i*37+5)%98)+'%;top:'+((i*23+6)%77)+'%;font-size:'+(7+i%5)+'px;animation-delay:-'+i*.7+'s">✦</i>')
}
refresh();
document.getElementById('modal-body')?.before(document.createRange().createContextualFragment(trim));
const mode=()=>['','m195','m195 rich195'][quality()];
function art(key,i){
 const night=key==='open'&&i===0,book=key==='open'&&(i===2||i===3),end=key==='end',prison=key==='after'&&i>0;
 const sky=night?['130d30','af3941','fb6540']:prison?['090e22','26204c','68518f']:end?['2d1027','9e3639','ffad58']:['342154','e97150','ffdf8b'];
 const temple=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#26172e" stroke="#efac66" stroke-width="1"><path d="M-31 0V-36H31V0M-46-40Q-28-36 0-81Q28-36 46-40L32-32H-32Z"/><path d="M-29-55Q-11-60 0-95Q11-60 29-55L19-52H-19ZM0-92V-120"/><path fill="#ffbf65" d="M-5 0V-20Q0-30 5-20V0Z"/></g>`;
 const river=repeat(44,j=>`<path stroke="${j%3?'#ffbf77':'#fff1b8'}" opacity=".${2+j%5}" stroke-width="1.5" d="M${(j*113)%560} ${144+j*13%86}h${6+j%22}"/>`);
 const boat='<g class="drift195"><path fill="#30162a" stroke="#faac58" stroke-width="3" d="M120 136Q150 180 411 148L448 121Q435 167 390 181H174Q132 173 120 136Z"/><path fill="#572338" stroke="#f9c879" stroke-width="2" d="M200 154V121Q248 61 320 119V154Z"/><path fill="#160f20" d="M212 154V122Q249 82 281 122V154Z"/><rect x="328" y="123" width="46" height="28" fill="#7c3020" stroke="#ffd481" stroke-width="3"/><path stroke="#ffcb77" stroke-width="5" d="M351 124V151M328 134H374"/><path stroke="#fff1ac" d="M390 147V54"/><path fill="#922536" d="M390 54Q418 45 448 68L390 77Z"/></g>';
 const ledger='<g transform="rotate(-6 280 124)"><path fill="#eecb8c" stroke="#733c2b" stroke-width="8" d="M113 42Q195 26 280 56Q365 26 447 42V195Q365 179 280 209Q195 179 113 195Z"/><path stroke="#8a572d" d="M280 56V207"/>'+repeat(6,j=>'<path stroke="#975832" stroke-width="3" d="M135 '+(67+j*19)+'l116 6M303 '+(73+j*19)+'l108 -6"/>')+'<circle cx="365" cy="148" r="31" fill="#a8272a" stroke="#ffdf8a" stroke-width="3"/><path stroke="#ffe299" stroke-width="3" fill="none" d="M365 124L386 161H344ZM365 172L386 135H344Z"/></g>';
 const gate='<path fill="#190f21" stroke="#f2a154" stroke-width="4" d="M78 232V76L280 3 482 76V232H398V97L280 35 162 97V232Z"/>'+repeat(2,j=>temple(j?460:100,151,1.15))+'<path fill="#ffeabb" d="M275 52L281 90 273 119 289 146 282 225 280 150 264 122 276 89Z"/>';
 const chains=repeat(2,j=>'<g transform="translate('+(j?552:8)+' 54) scale('+(j?-1:1)+' 1)">'+repeat(10,k=>'<ellipse cx="'+(k*23)+'" cy="'+(k*10+10)+'" rx="17" ry="'+(k%2?5:10)+'" transform="rotate(24 '+k*23+' '+(k*10+10)+')" fill="none" stroke="#180f22" stroke-width="7"/>')+'</g>');
 const person='<path fill="#110d1a" d="M195 230Q197 160 253 150Q208 64 281 62Q346 64 309 150Q365 161 370 230Z"/><path stroke="#ffbd68" fill="none" stroke-width="3" d="M246 88Q265 41 303 70M316 150Q349 159 359 189"/>';
 return `<svg viewBox="0 0 560 230" aria-hidden="true"><defs><linearGradient id="dawn195" x2="0" y2="1">${sky.map((c,j)=>'<stop offset="'+j*.5+'" stop-color="#'+c+'"/>').join('')}</linearGradient><radialGradient id="glow195"><stop stop-color="#ffdf84"/><stop offset="1" stop-color="#ff9c40" stop-opacity="0"/></radialGradient></defs><rect width="560" height="230" fill="url(#dawn195)"/><g class="lamp195"><circle cx="282" cy="98" r="120" fill="url(#glow195)"/><circle cx="282" cy="98" r="49" fill="${night?'#440e32':'#ffe6a1'}"/></g>
 ${repeat(quality()*10,j=>'<circle cx="'+(j*79%560)+'" cy="'+(j*29%105)+'" r="1.2" fill="#ffe2b0"/>')}
 <path fill="#63263e" d="M0 69L99 118 174 97 267 138 409 95 451 111 560 59V155H0Z"/>${[15,81,132,191,385,436,496,551].map((x,j)=>temple(x,145,[.56,1,.64,.34][j%4])).join('')}
 <path fill="#211933" d="M0 141H560V230H0Z"/>${river}
 ${book?ledger:end?gate+chains+(i===2?person:i===1?'<circle cx="280" cy="114" r="73" fill="none" stroke="#ffcd69" stroke-width="4" stroke-dasharray="4 8"/>':'<path stroke="#ffc670" stroke-width="9" d="M82 209L248 161M305 154L442 86"/><path fill="#ffe6a2" d="M424 84L491 60 438 102Z"/>'):prison?person+chains+repeat(6,j=>'<rect x="'+(42+j*93)+'" width="12" height="230" fill="#120c1c"/>'):night||key==='after'?repeat(12,j=>'<g class="lamp195" transform="translate('+(j*117%550)+' '+(150+j*33%75)+')"><circle r="27" fill="url(#glow195)"/><rect x="-5" y="-11" width="10" height="14" rx="4" fill="#fff4a8"/><path fill="#bd4334" d="M-14 2H14L7 9H-7Z"/></g>'):boat}
 </svg>`
}
function frame(box,key,i){
 const node=box.querySelector('article>h2')?.nextElementSibling;
 if(!node||node.tagName==='P')return;
 const frame=document.createElement('div');frame.className='scene195 '+mode();node.replaceWith(frame);
 if(['open','end','after'].includes(key))frame.innerHTML=art(key,i);else frame.append(node);
 frame.insertAdjacentHTML('afterend',trim)
}
function boss(b){
 const kind=b.cfg?.kind||'',unit=b.enemies.find(u=>u.isBoss)||(/boss|governor|guardian|dungeon/.test(kind)&&b.enemies[0]);
 if(!unit||window.isUltCutInSkipped?.())return;
 const arena=document.getElementById('battle-arena');if(!arena)return;
 document.getElementById('intro195')?.remove();
 const box=document.createElement('div');box.id='intro195';box.className=mode();
 box.innerHTML='<small></small><strong></strong>'+trim;
 box.firstChild.textContent=kind.includes('governor')?'◆ ท้าประลองเจ้าเมือง ◆':'◆ เผชิญหน้าศัตรูผู้ยิ่งใหญ่ ◆';
 box.querySelector('strong').textContent=unit.name;
 arena.append(box);
 const dismiss=()=>{box.remove();document.removeEventListener('pointerdown',dismiss,true)};
 document.addEventListener('pointerdown',dismiss,true);setTimeout(dismiss,quality()?1550:850)
}
return {refresh,frame,boss}
})();
