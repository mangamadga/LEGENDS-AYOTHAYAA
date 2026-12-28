window.Deep192=(()=>{
const scenes={
 shore:['รอยพายใต้สระอโนดาต',['นาคสมุทรโผล่พ้นน้ำข้างท่า มันคาบไม้พายสลักรูปนกเหมือนบนเรือพ่อ แล้วว่ายไปทางตะวันตกเฉียงเหนือ','ตามรอยเกล็ดสีน้ำเงินไปยังซากเรือริมฝั่งตะวันตก (4, 13) กุมภาศิลานอนเฝ้าท้องเรืออยู่ตรงนั้น']],
 log:['วันที่สิบเจ็ดแห่งการเดินเรือ',['เรือข้าวที่เกยฝั่งอโยธยายังอยู่ที่บ้าน แล้วทำไมซากเรือลำนี้จึงมีตราบ้านเจ้าเหมือนกัน? นาคสมุทรพลิกแผ่นป้าย เผยชื่อ “สายธาร” เรือสำรวจลำแรกของพ่อที่หายไปหลายปีก่อน','กุมภาศิลาวางคางบนกราบเรือ รอยคลื่นบนหลังมันกลายเป็นภาพพ่อกำลังซ่อนสมุดไว้ในร่องไม้','“วันที่สิบเจ็ด ใต้สระมีประตูอีกบาน ลูกเอ๋ย หากได้อ่านบันทึกนี้ อย่าเชื่อทุกคำของพระยาอาคมทมิฬ จงถามผู้เฝ้าวังว่าใครกันที่ขึงโซ่ไว้จากอีกฟาก”','น้ำลบรอยหมึกไปเกือบหมด เหลือแผนที่วังนาคราชทางตะวันออกเฉียงเหนือ (12, 4) และรอยพับเป็นรูปหอยมุก']],
 pearl:['ไข่มุกแห่งความทรงจำ',['สุวรรณมกรราชันย์ลดเศียรลง “ข้าเคยเห็นดวงตาคู่นี้ บิดาเจ้าเคยแล่นเรือมาถึงที่นี่ และกลับมาอีกครั้งในคืนที่สายน้ำไหลย้อน”','“เขาก้าวผ่านรอยแยกไปจับโซ่อีกปลายด้วยมือตนเอง ขณะกุมภกรรณรั้งไว้จากฝั่งนี้ ตราบใดที่มุกนี้ยังเต้น พ่อเจ้ายังมีชีวิต”','เจ้าวางไข่มุกแนบหู เสียงเคาะดังสามครั้ง ครั้งนี้เจ้าเคาะตอบ แล้วได้ยินเสียงหัวเราะเบา ๆ จากปลายโซ่']],
 oath:['คำสัญญาแห่งบาดาล',['หลังเสียงจากห้องขังเงียบลง ไข่มุกในมือเจ้ากลับหนักราวกับมีทะเลทั้งผืนอยู่ในนั้น','พญานาคใหญ่คลายขนดรอบประตูบานที่สาม “ประตูสวรรค์เปิดแล้ว ประตูอสูรก็เช่นกัน ถึงเวลาที่ชาวบาดาลต้องเลือกข้าง”','“เมื่อเจ้าไปถึงอีกฟาก จงเคาะประตูสามครั้ง บอกชายผู้รั้งโซ่ว่าเราไม่เคยลืมคำสัญญา”','ใต้ผิวน้ำ เสียงเคาะสามครั้งดังตอบจากเรือนับพันลำ']]
};
function pearl(){return !!G?.southIslandState?.nagaBossCleared}
function checks(){
 const ids=G.defeatedGovs||[],all=[...(G.party||[]),...(G.box||[])];
 return [['สิบสี่นคร',Object.keys(Journal.voices).every(k=>ids.includes(k))],['สยบสุวรรณมกร',pearl()],['มีคู่ใจ 100 ใจ',all.some(p=>p?.bond189?.heart>=100)],['เรื่องแม่บัว 4 ตอน',(G.journal189?.choices||[]).filter(v=>v!==undefined&&v!==null).length>=4],['ปราบกุมภกรรณ',!!G.kumbhakarnaDefeated]]
}
function ready(){return checks().every(r=>r[1])}
function play(k){
 if(!G||B||Saga.active())return;
 const st=G.southIslandState;
 if(!({shore:st?.visitedSouthIsland,log:st?.wreck192,pearl:pearl(),oath:ready()})[k])return;
 Saga.play(k)
}
function reward(){
 const owner=G;let trials=0;
 function wait(){
  if(owner!==G||G.scene!=='island_himmapan_south'||trials++>80)return;
  if(B||Saga.active()||isOverlayOpen()){setTimeout(wait,300);return}
  play('pearl')
 }
 setTimeout(wait,950)
}
function chart(s){
 const logs={
  sea_wreck_1:'ใต้เศษใบเรือมีตรานกของเรือสายธาร เหรียญที่ติดอยู่ในตะเข็บมาจากฝั่งอันดามัน',
  sea_reef_1:'ชาวประมงเคยเห็นแสงสามครั้งที่แนวปะการังนี้ แล้วน้ำทั้งอ่าวก็ไหลย้อน',
  andaman_wreck_1:'แผ่นไม้จากสำเภาลำเก่ามีรอยนับวันสิบเจ็ดขีด ลายมีดของพ่อชัดเจนแม้ผ่านน้ำเค็ม',
  andaman_gem_1:'มองผ่านพลอยแล้วเห็นแผนที่ซ้อนกันสองชั้น แผ่นหนึ่งคือทะเล อีกแผ่นคือทางน้ำใต้พิภพ',
  himmapan_wreck_1:'สมอใหญ่ขาดสะบั้นจากแรงดึงเบื้องล่าง บนปลายโซ่มีด้ายแดงผูกอยู่',
  himmapan_reef_1:'นาคสมุทรทิ้งเกล็ดไว้เป็นทางจากปะการังถึงท่าใต้ จงมองหาไม้พายสลักรูปนก'
 };
 const notes=Object.keys(logs).filter(k=>(Array.isArray(s.chart192)&&s.chart192.includes(k))||G.seaSpotsClaimed?.[k]);
 return '<details><summary>บันทึกสามทะเล • '+notes.length+'/6</summary>'+notes.map(k=>'<p><b>'+(SEA_EXPLORE_SPOTS.find(o=>o.id===k)?.name||k)+'</b> • '+logs[k]+'</p>').join('')+'<p>สำรวจจุดซากเรือและแนวปะการังในทะเลทั้งสาม บันทึกนี้ไม่มีผลต่อเงื่อนไขฉากลับ</p></details>'+
 (G.kailashCleared>=5&&pearl()?'<p>ยอดไกรลาส • เมื่อนำมุกขึ้นเหนือเมฆ เจ้าจึงได้เห็นว่ารอยแยกบนฟ้ากับรอยแยกก้นสระคือสองปลายของโซ่เส้นเดียวกัน</p>':'')
}
function book(){
 const s=G.southIslandState||{};
 const btn=(key)=>`<button onclick="Deep192.play('${key}')">${scenes[key][0]}</button>`;
 return '<section><b>🐉 ความลับใต้สระอโนดาต</b><p>บทเสริม • แนะนำ Lv.65–80</p>'+
 (!s.visitedSouthIsland?'<p>แล่นเรือในทะเลหิมพานต์ไปยังท่าใต้ (6, 20)</p>':btn('shore')+(s.wreck192?btn('log'):'<p>สำรวจซากเรือ (4, 13) ทางตะวันตกของท่า</p>'))+
 (pearl()?'<p>◉ สมบัติเรื่องเล่า • ไข่มุกแห่งความทรงจำ</p>'+btn('pearl'):'<p>ประลองที่วังนาคราช (12, 4) เพื่อรับไข่มุก</p>')+
 '<details><summary>เงื่อนไขฉากลับ • '+checks().filter(x=>x[1]).length+'/5</summary>'+checks().map(([label,ok])=>'<p>'+(ok?'✓ ':'○ ')+label+'</p>').join('')+'</details>'+(ready()?btn('oath'):'')+chart(s)+'</section>'
}
function picture(key,i){
 const id=key==='shore'?'pet_naga_samut':key==='log'?'pet_kumpa_sila':key==='pearl'?'pet_suwan_makara':'pet_naga_samut';
 const img=SPECIES[id]?.img;
 const uid='ab196_'+key+'_'+(i|0);
 const rays=`<g class="ray196" opacity=".28"><polygon points="90,0 165,0 115,240 15,240" fill="url(#${uid}r)"/><polygon points="245,0 335,0 265,240 175,240" fill="url(#${uid}r)"/><polygon points="395,0 475,0 420,240 340,240" fill="url(#${uid}r)"/></g>`;
 const spires=`<g opacity=".26" fill="#062336"><path d="M240 240V145l14-26 14 26v95ZM254 96l6 23h-12ZM495 240V132l16-30 16 30v108ZM511 78l7 24h-14ZM534 240V162l11-20 11 20v78Z"/><path d="M0 198Q95 178 195 204T410 196T560 206V240H0Z" fill="#041525"/></g>`;
 const bubbles=`<g class="bubble196" fill="none" stroke="#b9fff4" stroke-width="1.2" opacity=".48"><circle cx="295" cy="182" r="3.5"/><circle cx="318" cy="96" r="2.2"/><circle cx="468" cy="168" r="4"/><circle cx="484" cy="88" r="2.5"/><circle cx="348" cy="54" r="2"/><circle cx="436" cy="48" r="3"/><circle cx="268" cy="134" r="1.8"/></g>`;
 const chain=(op)=>`<g opacity="${op}" stroke="#162238" stroke-width="4.5" fill="none"><ellipse cx="388" cy="196" rx="11" ry="5.5" transform="rotate(-28 388 196)"/><ellipse cx="375" cy="176" rx="11" ry="5.5" transform="rotate(34 375 176)"/><ellipse cx="390" cy="158" rx="11" ry="5.5" transform="rotate(-24 390 158)"/><ellipse cx="378" cy="139" rx="11" ry="5.5" transform="rotate(30 378 139)"/><ellipse cx="392" cy="121" rx="10" ry="5" transform="rotate(-22 392 121)"/><g stroke="#f0c878" stroke-width="1.2" opacity=".65"><ellipse cx="388" cy="196" rx="11" ry="5.5" transform="rotate(-28 388 196)"/><ellipse cx="375" cy="176" rx="11" ry="5.5" transform="rotate(34 375 176)"/><ellipse cx="390" cy="158" rx="11" ry="5.5" transform="rotate(-24 390 158)"/></g></g>`;
 let focal='';
 if(key==='pearl'){
  const knock=i>=2?`<g class="knock196" fill="none"><circle class="ring196 r1" cx="392" cy="126" r="28" stroke="#fff4c4" stroke-width="2.2"/><circle class="ring196 r2" cx="392" cy="126" r="28" stroke="#7ef7df" stroke-width="1.8"/><circle class="ring196 r3" cx="392" cy="126" r="28" stroke="#ffd479" stroke-width="1.5"/></g>`:'';
  const riftGlow=i>=1?`<ellipse cx="392" cy="136" rx="34" ry="62" fill="url(#${uid}g)" opacity=".75"/>`:'';
  focal=`<g>
   <ellipse cx="392" cy="134" rx="92" ry="96" fill="url(#${uid}g)" opacity=".55"/>
   <path d="M312 240V124C312 66 348 34 392 18C436 34 472 66 472 124V240Z" fill="#071a2d" stroke="url(#${uid}gold)" stroke-width="3.5"/>
   <path d="M322 240V128C322 76 353 47 392 33C431 47 462 76 462 128V240Z" fill="url(#${uid}arch)" stroke="#ffe29c" stroke-width="1.4" stroke-opacity=".75"/>
   <path d="M392 6L401 23L392 33L383 23Z" fill="url(#${uid}gold)" stroke="#fff2c2" stroke-width="1"/>
   <path d="M352 46Q372 34 392 22Q412 34 432 46" fill="none" stroke="#ffd885" stroke-width="1.6" opacity=".85"/>
   <path d="M306 130Q300 105 316 86M478 130Q484 105 468 86" fill="none" stroke="#e4b765" stroke-width="2.2" stroke-linecap="round"/>
   <path d="M302 226H332L326 240H308ZM452 226H482L476 240H458Z" fill="url(#${uid}gold)" opacity=".85"/>
   ${riftGlow}
   ${chain(i===1?.78:i===2?.58:.32)}
   <g transform="translate(0,2)">
    <path d="M348 167Q362 152 378 168Q366 180 354 179Z" fill="#c98e35" stroke="#ffe6a6" stroke-width="1"/>
    <path d="M436 167Q422 152 406 168Q418 180 430 179Z" fill="#c98e35" stroke="#ffe6a6" stroke-width="1"/>
    <path d="M362 161Q374 149 387 169Q375 182 363 180Z" fill="url(#${uid}gold)" stroke="#fff0be" stroke-width="1.1"/>
    <path d="M422 161Q410 149 397 169Q409 182 421 180Z" fill="url(#${uid}gold)" stroke="#fff0be" stroke-width="1.1"/>
    <path d="M378 175Q392 151 406 175Q392 186 378 175Z" fill="url(#${uid}gold)" stroke="#fff6d0" stroke-width="1.2"/>
    <path d="M374 183H410L402 192H382Z" fill="#a66f28" stroke="#f4cd7c" stroke-width="1"/>
    <path d="M366 203Q378 192 392 192Q406 192 418 203Z" fill="url(#${uid}gold)" stroke="#ffe8a8" stroke-width="1.1"/>
   </g>
   ${knock}
   <g class="pearl196-float">
    <circle cx="392" cy="126" r="44" fill="url(#${uid}pglow)"/>
    <circle cx="392" cy="126" r="24" fill="url(#${uid}pearl)" stroke="#fff7df" stroke-width="1.2"/>
    <ellipse cx="384" cy="117" rx="8.5" ry="5.5" transform="rotate(-28 384 117)" fill="#ffffff" opacity=".88"/>
    <circle cx="378" cy="113" r="2.2" fill="#ffffff"/>
    <path d="M374 134Q392 146 410 132" fill="none" stroke="#ffdf9e" stroke-width="2" stroke-linecap="round" opacity=".62"/>
    <path d="M392 92l2 5 5 2-5 2-2 5-2-5-5-2 5-2ZM426 116l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5ZM355 135l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3Z" fill="#fff6cf" opacity=".92"/>
   </g>
  </g>`;
 }else if(key==='log'){
  focal=`<g>
   <ellipse cx="395" cy="148" rx="96" ry="74" fill="url(#${uid}g)" opacity=".42"/>
   <g transform="rotate(11 405 162)">
    <path d="M294 148Q358 192 496 154L514 132Q464 202 326 196Q302 184 294 148Z" fill="#46251c" stroke="#c89253" stroke-width="2.5"/>
    <path d="M312 162Q390 190 486 164M322 174Q396 198 476 176" fill="none" stroke="#8f5c34" stroke-width="1.6"/>
   </g>
   <g class="pearl196-float" transform="translate(396 118) rotate(-8)">
    <rect x="-32" y="-22" width="64" height="44" rx="5" fill="#ebd09a" stroke="#7d4a26" stroke-width="3"/>
    <path d="M0-22V22M-22-10H-6M-22 0H-6M-22 10H-8M6-10H22M6 0H22M6 10H18" stroke="#8a562d" stroke-width="2" stroke-linecap="round"/>
    <circle cx="14" cy="11" r="7" fill="url(#${uid}pearl)" stroke="#fff4cc" stroke-width="1"/>
   </g>
  </g>`;
 }else if(key==='oath'){
  focal=`<g>
   <ellipse cx="392" cy="126" rx="104" ry="98" fill="url(#${uid}g)" opacity=".65"/>
   <path d="M306 240V116C306 58 346 26 392 12C438 26 478 58 478 116V240Z" fill="#130f28" stroke="url(#${uid}gold)" stroke-width="4"/>
   <path d="M320 240V122C320 72 352 44 392 30C432 44 464 72 464 122V240Z" fill="url(#${uid}oath)"/>
   <path d="M392 32L388 74L396 112L387 156L395 198L391 238" fill="none" stroke="#fff2c4" stroke-width="2.2" stroke-linecap="round" opacity=".85"/><path d="M392 32L388 74L396 112L387 156L395 198L391 238" fill="none" stroke="#7ef7df" stroke-width="7" stroke-linecap="round" opacity=".24"/>
   ${chain(.65)}
   <g class="knock196" fill="none"><circle class="ring196 r1" cx="392" cy="122" r="24" stroke="#ffe49e" stroke-width="2"/><circle class="ring196 r2" cx="392" cy="122" r="24" stroke="#7ef7df" stroke-width="1.6"/></g>
   <g class="pearl196-float"><circle cx="392" cy="122" r="34" fill="url(#${uid}pglow)"/><circle cx="392" cy="122" r="19" fill="url(#${uid}pearl)" stroke="#fff5d0" stroke-width="1.2"/><ellipse cx="386" cy="115" rx="6.5" ry="4" transform="rotate(-26 386 115)" fill="#fff" opacity=".85"/></g>
  </g>`;
 }else{
  focal=`<g>
   <ellipse cx="396" cy="128" rx="92" ry="82" fill="url(#${uid}g)" opacity=".45"/>
   <g class="pearl196-float" transform="translate(395 124) rotate(-24)">
    <path d="M-76-3H30L64-16Q86 0 64 16L30 3H-76Z" fill="#8b552c" stroke="#f0c778" stroke-width="2"/>
    <path d="M38 0Q50-7 60 0Q50 7 38 0Z" fill="#ffe4a1" opacity=".85"/>
   </g>
   <g fill="#6ff2df" opacity=".78"><path d="M332 162l7-10 7 10-7 7Z"/><path d="M366 178l6-8 6 8-6 6Z"/><path d="M418 168l7-9 7 9-7 7Z"/><path d="M454 144l6-8 6 8-6 6Z"/></g>
  </g>`;
 }
 const svg=`<svg class="abyss196-svg" viewBox="0 0 560 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
  <linearGradient id="${uid}bg" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#1d7b85"/><stop offset=".48" stop-color="#0d3b53"/><stop offset="1" stop-color="#040b1d"/></linearGradient>
  <linearGradient id="${uid}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8fff4" stop-opacity=".85"/><stop offset="1" stop-color="#48cbbd" stop-opacity="0"/></linearGradient>
  <linearGradient id="${uid}gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".5" stop-color="#e3b15b"/><stop offset="1" stop-color="#8b5a22"/></linearGradient>
  <radialGradient id="${uid}arch" cx="50%" cy="62%" r="64%"><stop offset="0" stop-color="#2c8f8e"/><stop offset=".55" stop-color="#0d263e"/><stop offset="1" stop-color="#040814"/></radialGradient>
  <radialGradient id="${uid}oath" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#533166"/><stop offset=".55" stop-color="#191638"/><stop offset="1" stop-color="#070714"/></radialGradient>
  <radialGradient id="${uid}g"><stop offset="0" stop-color="#7ef9e2" stop-opacity=".75"/><stop offset=".55" stop-color="#2bb8b0" stop-opacity=".22"/><stop offset="1" stop-color="#0d3b53" stop-opacity="0"/></radialGradient>
  <radialGradient id="${uid}pglow"><stop offset="0" stop-color="#fff8d6" stop-opacity=".9"/><stop offset=".42" stop-color="#76f5de" stop-opacity=".42"/><stop offset="1" stop-color="#48cbbd" stop-opacity="0"/></radialGradient>
  <radialGradient id="${uid}pearl" cx="36%" cy="32%" r="68%"><stop offset="0" stop-color="#ffffff"/><stop offset=".28" stop-color="#e8fff9"/><stop offset=".62" stop-color="#8de2d6"/><stop offset=".86" stop-color="#427d8b"/><stop offset="1" stop-color="#254459"/></radialGradient>
 </defs><rect width="560" height="240" fill="url(#${uid}bg)"/>${rays}${spires}${bubbles}${focal}</svg>`;
 return `<div class="abyss192 ${key} step${i|0}">${svg}${img?'<img alt="" src="'+img+'">':''}</div>`
}
return {scenes,ready,pearl,book,play,reward,picture}
})();
