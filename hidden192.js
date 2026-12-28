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
 return `<div class="abyss192 ${key}"><div class="arch192"></div>${img?'<img alt="" src="'+img+'">':''}<span>◉</span></div>`
}
return {scenes,ready,pearl,book,play,reward,picture}
})();
