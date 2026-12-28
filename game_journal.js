// v189 — สมุดเดินทาง
const Journal=(()=>{
 const lessons=[
 [1,'ก้าวแรกที่อโยธยา','รับสัตว์คู่ใจที่จวนเจ้าเมือง เดินไปประตูป่าแล้วเลือกพงไพรฝึกฝีมือ ใช้โจมตีลดเลือด จากนั้นเลือกไอเทม/จับในเทิร์นตัวเอก','พาคู่ใจชนะศึกแรก',()=>state().wins>0],
 [6,'อ่านธาตุก่อนลงมือ','เลือกเป้าหมายแล้วเปิดสกิล ดูเครื่องหมายได้เปรียบธาตุ หากศัตรูเริ่มร่าย ให้หลบหรือใช้ท่าเพิ่มเกราะ','ชนะเจ้าเมืองคนแรก',()=>(G.defeatedGovs||[]).length>0],
 [11,'ของชิ้นแรก','เปิดคลังอุปกรณ์ เลือกอาวุธหรือเกราะแล้วกดสวมให้ตัวละคร ช่องอุปกรณ์สัตว์ใช้ของคนละประเภท','สวมอุปกรณ์ให้ตัวเอก',()=>Object.values(G.hero.gear||{}).some(Boolean)],
 [16,'เปลี่ยนร่างและลงอาคม','ในเมนูทีม ตรวจเงื่อนไขวิวัฒนาการของสัตว์ ที่เมืองเลือกหมออาคมแล้วลงอาคมกับของสวมใส่ ตรวจโอกาสสำเร็จก่อนจ่าย','สวมของที่ลงอาคมแล้ว',()=>Object.values(G.hero.gear||{}).some(x=>x?.level>0)],
 [26,'ข้ามน้ำ ข้ามป่า','ซื้อสินค้าที่ราคาต่ำในตลาด ออกทางท่าเรือไปเมืองอื่นแล้วเทียบราคาก่อนขาย หากยังไม่พร้อมลงเรือ ให้ดูทางบกจากเข็มทิศ','พิชิตอย่างน้อย 5 เมือง',()=>(G.defeatedGovs||[]).length>=5],
 [41,'เตรียมรับศึกเหนือ','เลเวล 45 ขึ้นไป เปิดเข็มทิศในเมือง เข้าโรงช่างหลวง เลือกหลอมอุปกรณ์หรือฝึกสัตว์ เก็บเงินสำรองไว้รักษาทีมด้วย','ใช้บริการโรงช่างครั้งแรก',()=>G.spent18>0],
 [56,'ตามหาลับแล','ปราบเจ้าเมืองกาญจนบุรี พิษณุโลก สุโขทัย และเชียงใหม่ ตรวจเส้นทางม่านหมอกในเข็มทิศ ตำแหน่งจะเปลี่ยนเมื่อออกจากลับแล','ชนะเจ้าเมืองลับแล',()=>(G.defeatedGovs||[]).includes('laplae')],
 [71,'สามตราและหอกเพลิง','ชนะ 10 เมือง ส่งงานฤาษี 3 ป่า และชนะเสือสมิง ไปแท่นศิลาบนเกาะหิมพานต์ เมื่อบอสเลือดครึ่งหนึ่ง ใช้วารีหรือเจาะเกราะ 2 ครั้ง เก็บ MP ไว้ตั้งรับ','ปราบกุมภกรรณ',()=>G.kumbhakarnaDefeated]
 ];
 const voices={
 ayothaya:'ข้าต้องรู้ว่าเจ้าจะปกป้องคนบนเรือได้ หากวันหนึ่งลำน้ำกลายเป็นไฟ',
 chanthabun:'ในหีบพลอยมีรายชื่อคนหาย ชนะข้าแล้วจงนำชื่อเหล่านี้กลับบ้าน',
 marid:'ทะเลเคยคืนลูกชายข้ามาเพียงพายหนึ่งด้าม ข้าไม่ส่งใครไปตายอีก',
 tenasserim:'ด่านนี้เปิดให้คนที่ยอมเดินรั้งท้ายขบวน เพื่อมิให้ใครตกหล่น',
 nakhon:'ไฟในวิหารใกล้มอด ข้าต้องฝากเชื้อไฟสุดท้ายไว้กับผู้ที่ไม่กลัวความมืด',
 pattani:'มีเด็กเฝ้าท่าน้ำทุกคืนเพราะเชื่อว่าเรือพ่อจะกลับมา ข้าจะเชื่อเจ้าได้อย่างไร',
 songkhla:'แหของชาวบ้านว่างเปล่ามาสามคืนแล้ว สาบานก่อนว่าเจ้าจะคืนทะเลสาบให้พวกเขา',
 thalang:'เมื่อกำแพงแตก คนที่ข้ายืนบังอยู่คือครอบครัวของข้า เจ้าจะยืนแทนข้าไหวหรือ',
 malacca:'ข้าเคยขายทางเดินเรือให้คนผิด ครั้งนี้จะไม่ยอมให้ทองซื้อคำตอบ',
 kanchanaburi:'เจดีย์สามองค์จำชื่อคนที่ไม่กลับจากศึก ข้าจะไม่ให้มีชื่อเพิ่มโดยง่าย',
 phitsanulok:'สายน้ำสองสายมาบรรจบกัน แต่สองฝั่งยังไม่ไว้ใจกัน ช่วยพิสูจน์ว่าเราร่วมทางได้',
 sukhothai:'เสียงระฆังนี้เรียกชาวเมืองกลับบ้าน ข้ารอวันที่ไม่ต้องตีเตือนภัยอีก',
 chiangmai:'น้องสาวข้าหายไปในม่านหมอก หากเจ้าพบนาง จงบอกว่าโคมหน้าบ้านยังสว่าง',
 laplae:'ข้าเฝ้าประตูเพื่อกันอสูร มิใช่กักผู้คน นำแสงโคมนี้กลับไปบอกพี่ข้าที'
 };
 function state(){return G.journal189??={wins:0,choices:[],seen:[],page:0}}
 function pet(p){return p.bond189??={heart:0,walks:0,mem:0}}
 const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const name=p=>esc(p.nickname||SPECIES[p.species]?.name||p.name);
 const btn=(s,fn,off=false)=>'<button type="button" '+(off?'disabled':'')+' onclick="Journal.'+fn+'">'+s+'</button>';
 const stages=()=>[!!G.party?.length,(G.defeatedGovs||[]).length>=3,(G.defeatedGovs||[]).length>=9,!!(G.samingDefeated&&G.hermitDone?.includes('hq_3')&&(G.defeatedGovs||[]).length>=10),!!G.kumbhakarnaDefeated];
 const current=()=>{const lv=(G&&G.hero&&G.hero.lv)||1;for(let k=lessons.length-1;k>=0;k--)if(lessons[k][0]<=lv)return k;return 0;};
 function refresh(){
  const el=document.getElementById('journal189');if(!el||!G?.hero||!G.party)return;
  const d=state(),i=current(),next=d.choices.length;
  if(i>=0&&!d.mute&&!d.seen.includes(i)&&d.last!==i&&!B&&!isOverlayOpen()){d.last=i;showToast('📖 เปิดสมุด • '+lessons[i][1])}
  const label=!d.mute&&!d.seen.includes(i)?'คู่มือ '+(i+1)+'/8':stages()[next]?'เรื่องใหม่':G.party.some(p=>pet(p).heart>=60&&!pet(p).mem)?'คู่ใจ ♥':'สมุด';
  if(el.textContent!=='📖 '+label)el.textContent='📖 '+label;
 }
 function win(){
  if(!G||!B)return;
  state().wins++;
  for(const p of new Set(B.allies.filter(u=>u.isPet&&u.ref&&u.hp>0).map(u=>u.ref))){
   Tales191.react(p,4);const b=pet(p);b.walks++;b.ticks=(b.ticks||0)+1;
   if(b.ticks>=(b.heart<60?2:4)){const previous=b.heart;b.ticks=0;b.heart=Math.min(100,b.heart+1);Saga.memory(p,previous)}
  }
 }
 function care(i,key){
  if(!G||B||!G.party[i]||!['food','play','mem'].includes(key))return;
  const b=pet(G.party[i]);
  const old={...b},silver=G.silver,friend=G.party[i],prev=friend.reaction191;
  if(key==='mem'){if(b.mem||b.heart<60)return;b.mem=1;b.heart=Math.min(100,b.heart+5)}
  else{
   if(b.heart>=100||b[key]>b.walks)return;
   if(key==='food'){if(G.silver<80)return;G.silver-=80}
   b[key]=b.walks+8;b.heart=Math.min(100,b.heart+(key==='food'?2:1));
  }
  Tales191.react(friend,key==="food"?2:key==="play"?3:1);if(!saveGame(true)){friend.reaction191=prev;G.party[i].bond189=old;G.silver=silver;return showToast("บันทึกไม่สำเร็จ")}Saga.memory(friend,old.heart);show(1,i);refresh();
  showToast(key==='food'?'แบ่งข้าวห่อแล้ว • ความสนิท +'+(b.heart-old.heart):key==='play'?'เล่นซ่อนหาแล้ว • ความสนิท +'+(b.heart-old.heart):'ผูกด้ายสัญญา • ความสนิท +'+(b.heart-old.heart))
 }
 function friends(i){
  const p=G.party?.[i];if(!p)return '<p>รับสัตว์คู่ใจจากจวนเจ้าเมืองอโยธยาก่อน</p>';
  const b=pet(p),tip=b.heart>=100?'รู้ใจกัน':b.heart>=60?'ไว้ใจ':b.heart>=30?'คุ้นเคย':'กำลังเรียนรู้';
  const action=(k,s)=>btn(b[k]>b.walks?s+' • อีก '+(b[k]-b.walks)+' ชัยชนะ':s,'care('+i+',\''+k+'\')',b.heart>=100||b[k]>b.walks||(k==='food'&&G.silver<80));
  return '<div class="jrow">'+G.party.map((x,k)=>!x?"":btn(name(x),'show(1,'+k+')',k===i)).join('')+'</div><section><div class="jpet"><img src="'+(SPECIES[p.species]?.img||"")+'" alt=""><div><b>'+name(p)+' • Lv.'+p.lv+'</b><br>'+tip+' · ♥ '+b.heart+'/100<br>'+ (p.hp<=0?'บาดเจ็บ ต้องการพักผ่อน':b.heart>=60?'เข้ามาซบไหล่เจ้า':b.heart>=30?'วิ่งมาหาเมื่อได้ยินเสียงเจ้า':'เฝ้ามองเจ้าอยู่ห่าง ๆ')+'</div></div><progress max="100" value="'+b.heart+'"></progress>'+Tales191.line(p)+'<p>ชนะด้วยกัน '+b.walks+' ครั้ง • รอดครบทุก 2 ศึก +1 ใจ หลัง 60 ใจใช้ 4 ศึก • ข้าวห่อ +2 เล่น +1 ทุก 8 ศึก</p><div class="jrow">'+action('food','ข้าวห่อ 80 🪙')+action('play','เล่นด้วย')+'</div>'+btn('ตั้งชื่อเล่น','rename('+i+')')+Saga.pet(p)+'</section><section><b>สองใจประสาน • '+(b.heart>=60?'ปลดล็อกแล้ว':'ต้องการ 60 ใจ')+'</b><p>เทิร์นตัวเอก → สกิล ใช้ 20 MP โจมตีเจาะเกราะตามธาตุคู่ใจ และฟื้น HP ให้ทั้งคู่ 12% ครั้งเดียวต่อศึก</p>'+(b.heart>=60?(b.mem?'ด้ายสีแดงยังผูกเจ้าไว้ด้วยกัน':name(p)+' คาบด้ายสีแดงที่เจ้าทำหล่นกลางป่ากลับมา แม้รอบตัวจะมืดสนิท มันยังหาทางกลับมาหาเจ้าจนได้'+btn('ผูกด้ายไว้ด้วยกัน','care('+i+',\'mem\')')):'')+'</section>'
 }
 function partner(){return B?.allies.slice(1).filter(x=>x.hp>0&&x.ref?.bond189?.heart>=60).sort((a,b)=>b.ref.bond189.heart-a.ref.bond189.heart)[0]}
 function skill(a){
  if(!a.isHero||B.link189)return '';
  const p=partner();return p?'<button class="skill-btn" style="grid-column:1/-1;border-color:#dcad58" onclick="Journal.link()" '+(a.mp<20?'disabled':'')+'>♥ สองใจประสาน • '+name(p.ref)+' • 20 MP<br>เจาะเกราะและฟื้น HP 12%</button>':''
 }
 function link(){
  if(!B||B.busy||B.link189)return;
  const a=B.allies[0],p=partner(),t=getLivingEnemyTarget();
  if(!p||!t||a.hp<=0||a.mp<20||B.actingId!==a.id)return;
  B.busy=true;B.link189=true;B.subMenu=null;a.mp-=20;
  Road190.fx(p);dealHit(a,t,2.05,p.elem,true);
  if(t.hp>0)dealHit(p,t,1.05,p.elem,false);
  for(const x of [a,p])x.hp=Math.min(x.maxHp,x.hp+Math.round(x.maxHp*.12));
  setBattleLog('♥ สองใจประสาน • ฟื้นพลังทั้งคู่');syncAllyRefs();renderBattle();scheduleBattleTimer(processNextTurn,delayMs(730))
 }
 const chapters=[
 ['จดหมายกลางน้ำ','แม่บัว คนแจวเรือชรา ยื่นจดหมายเปียกฝนให้เจ้า รอยตราตรงกับหีบไม้บนเรือพ่อ “ลูกข้าหายไปพร้อมเรือข้าว คืนนี้มีเรือเหลือแค่ลำเดียว เจ้าจะให้ใครไปก่อน”',['พาครอบครัวออกจากน้ำหลาก','ขนยาให้หมอที่ท่าน้ำ'],['เด็กในเรือมอบโคมใบเล็กไว้ให้เจ้า','หมอแบ่งยาสองขวดไว้ให้เจ้า']],
 ['แสงจากสองฝั่ง','ที่ตลาดร้าง เจ้าพบรอยเท้าคู่หนึ่งข้างพายหัก แม่บัวจำรอยบากบนไม้ได้ “ลูกข้าเคยเป็นนายด่าน ก่อนจะไปเป็นลูกเรือของพ่อเจ้า” “เขายังอยู่ คงรอให้เราไปตาม”',['จุดไฟเรียกเรือที่หลงทาง','จ้างชาวประมงตามรอยน้ำ'],['เรือสามลำกลับเข้าฝั่ง เด็กคนหนึ่งยืนยันว่าเห็นเรือข้าว','ชาวประมงพบผ้าผูกข้อมือของลูกแม่บัวในแห']],
 ['เสียงในหมอก','นายด่านหนุ่มวางกริชลง “ข้าเคยปิดประตูเมืองทั้งที่ยังมีคนข้างนอก ข้าไม่กล้ากลับไปบอกแม่” เขากำเศษพายที่เข้าคู่กับของเจ้า “ข้าเป็นคนสุดท้ายที่เห็นพ่อเจ้า พระยาอาคมทมิฬพาเขาเข้าไปในรอยแยก”',['ส่งข่าวให้แม่บัวทันที','ชวนเขากลับไปช่วยคนที่ติดอยู่'],['แม่บัวฝากคำมาเพียงว่า กลับบ้านเถิดลูก','คนที่เคยถูกทิ้งไว้เดินออกมาจับมือเขา']],
 ['คำสัญญาหน้าแท่นศิลา','เสียงหอกกระทบหินดังมาจากเกาะ แม่บัวผูกผ้าไว้ที่ข้อมือเจ้า “เจ้าออกไปคนเดียว แต่ทุกบ้านรอเจ้ากลับมา”',['สัญญาว่าจะกลับมาเปิดท่าเรือ','สัญญาว่าจะสร้างเรือนพักคนหลงทาง'],['ชาวเรือยกตะเกียงรออยู่ที่ท่า','ช่างไม้ลงมือตอกเสาต้นแรกกลางฝน']]
 ];
 function story(){
  const d=state(),k=d.choices.length;
  const past=d.choices.map((v,i)=>'<p><b>'+chapters[i][0]+'</b> • '+chapters[i][2][v]+'<br>'+chapters[i][3][v]+'</p>').join('');
  const id=String(G.scene||"").slice(5);
  let html=voices[id]?'<section><b>'+(PORTS[id]?.name||id)+' • ถ้อยคำเจ้าเมือง</b><p>“'+voices[id]+'”</p></section>':'';
  if(k<4){
   if(G.kumbhakarnaDefeated)html+=Tales191.finish();
   const [title,line,options]=chapters[k];
   const follow=k?[['เด็กที่เจ้าเคยช่วยถือโคมวิ่งมานำทาง','หมอท่าน้ำฝากแผนที่ลับมากับเรือยา'],['เด็กจากเรือลำนั้นพาเจ้าไปพบนายด่าน','ผ้าที่พบในแหพาเจ้าไปพบนายด่าน'],['แม่ลูกได้กอดกันเป็นครั้งแรกในรอบสิบปี','นายด่านนำผู้รอดชีวิตมาช่วยกันต่อแพ']][k-1][d.choices[k-1]]:'';
   html+='<section><small>บันทึกแม่บัว • ตอน '+(k+1)+'/4</small><h3>'+title+'</h3>'+(stages()[k]?'<p>'+follow+'</p>'+line+options.map((s,j)=>btn(s+' · '+(j?'ยาฟื้น HP ×2':'ยาฟื้น MP ×1'),'choose('+k+','+j+')')).join(''):'เปิดเมื่อ'+['รับคู่ใจ','ชนะเจ้าเมือง 3 เมือง','ชนะเจ้าเมือง 9 เมือง','ได้รับตราผนึกครบสามดวง'][k])+'</section>'
  }else if(G.kumbhakarnaDefeated){
   html+=Tales191.finish()
  }else html+='<section>กลับมาอ่านบทส่งท้ายหลังปราบกุมภกรรณ</section>';
  return (G.scene==='island_himmapan'&&getNearbyContext()?.poi?.id==='isl_kumbha'&&stages()[3]&&!G.kumbhakarnaDefeated?btn('ไปแท่นศิลาต่อ','altar()'):'')+html+Deep192.book()+Saga.book()+(d.trail?.length?'<section><b>ข่าวระหว่างทาง</b><p>'+d.trail.map(esc).join('<br>')+'</p></section>':'')+(past?'<section><b>สิ่งที่เจ้าเลือก</b>'+past+'</section>':'')+btn('เปิดเนื้อเรื่องหลัก','main()')
 }
 function choose(k,v){
  if(B||k!==state().choices.length||k>=4||!stages()[k]||![0,1].includes(v))return;
  const item=v?'potion':'elixir',amount=v?2:1;
  state().choices.push(v);G.items[item]=(G.items[item]||0)+amount;
  if(G.kumbhakarnaDefeated)Tales191.finish();if(!saveGame(true)){delete state().end191;state().choices.pop();G.items[item]-=amount;return showToast('บันทึกไม่สำเร็จ โปรดลองอีกครั้ง')}
  show(2);refresh();showToast(chapters[k][3][v])
 }
 function guide(i){
  const d=state();i=Math.max(0,Math.min(lessons.length-1,Math.floor(Number(i)||0)));const l=lessons[i];return '<section><small>บทเรียน '+(i+1)+' / 8 • Lv.'+l[0]+'</small><h3>'+l[1]+'</h3><p>'+l[2]+'</p><b>'+(l[4]()?'✓ ทำสำเร็จแล้ว':'ลองทำ • '+l[3])+'</b>'+btn(d.seen.includes(i)?'อ่านแล้ว ✓':'เข้าใจแล้ว','read('+i+')',d.seen.includes(i))+'</section><div class="jgrid">'+lessons.map(([lv,s],j)=>btn((lv>G.hero.lv?'🔒 ':d.seen.includes(j)?'✓ ':'')+lv+' • '+s,'show(0,'+j+')',lv>G.hero.lv)).join('')+'</div>'+btn(d.mute?'เปิดเตือนบทเรียน':'พักการเตือนบทเรียน','mute()')
 }
 function show(tab,i){
  if(!G||B)return;
  const d=state();if(tab==null)tab=!d.mute&&!d.seen.includes(current())?0:stages()[d.choices.length]?2:1;
  if(tab===0&&(i==null||i>current()))i=current();
  const nav='<nav>'+['คู่มือ','คู่ใจ','เรื่องเล่า'].map((s,j)=>btn(s,'show('+j+')',j===tab)).join('')+'</nav>';
  openModal('📖 สมุดเดินทาง • Lv.'+G.hero.lv,'<div id="j189">'+nav+(tab===0?guide(i):tab===1?friends(i||0):story())+btn('🧭 เปิดเข็มทิศ','route()')+'</div>');
  document.getElementById('modal-body').scrollTop=0
 }
 function notify(){
  refresh();if(!G?.hero||B||isOverlayOpen())return;
  const d=state(),i=current();
  if(i>=0&&!d.mute&&!d.seen.includes(i)&&d.last!==i){d.last=i;showToast('📖 เปิดสมุด • '+lessons[i][1])}
 }
 function intro(){
  if(G&&G.scene==='island_himmapan'&&!G.kumbhakarnaDefeated&&state().choices.length<4&&stages()[3]){
   show(2);return true
  }return false
 }
 return {show,choose,win,care,refresh,notify,skill,link,partner,intro,voices,rename:i=>{if(G?.party?.[i]&&typeof openRenamePetModal==='function')openRenamePetModal(G.party[i].uid,'pets')},main:()=>openMainStoryModal(),route:()=>openQuestCompassModal(),read:i=>{if(!state().seen.includes(i))state().seen.push(i);saveGame(true);show(0,i);refresh()},mute:()=>{state().mute=!state().mute;saveGame(true);refresh();show(0)},altar:()=>openKumbhakarnaAltarModal(true)}
})();
window.Journal=Journal;

// v190
const Road190=(()=>{
 function setup(){
  document.body.classList.toggle('read190',safeGet('read190')==='1');
  const bar=document.querySelector('.hud-quick-btns');
  if(!bar||bar.querySelector('.expand190'))return;
  const more=document.createElement('button');
  more.className='mini-btn expand190';
  const fold=v=>{
   bar.classList.toggle('fold190',v);
   more.textContent=v?'＋ เมนู':'− ย่อ';
   more.setAttribute('aria-expanded',String(!v));
   safeSet('fold190',v?'1':'0')
  };
  more.onclick=()=>fold(!bar.classList.contains('fold190'));
  bar.append(more);fold(safeGet('fold190')!=='0')
 }
 if(document.readyState==='complete')setup();else window.addEventListener('load',setup);
 function step(){
  if(!/^forest_\d+$/.test(G.scene)||!G.journal189?.choices.length||B)return;
  const d=G.journal189;
  d.steps=(d.steps||0)+1;
  if(d.steps<18||d.wins<(d.nextAid||0)||Math.random()>.17)return;
  const i=Math.floor(Math.random()*d.choices.length),v=d.choices[i];
  const [line,bonus]=[
   [['เด็กถือโคมพาไปพบน้ำพุ','hp'],['หมอท่าน้ำฝากยามาให้','potion']],
   [['คนเรือเห็นสัญญาณไฟ จึงแบ่งเสบียง','mp'],['ชาวประมงพายเรือมาส่งยา','elixir']],
   [['แม่บัวส่งข้าวห่อมากับนายด่าน','hp'],['ชาวบ้านที่เคยร่วมทางแบ่งน้ำมนต์','mp']],
   [['ที่ท่าเรือใหม่ กัปตันฝากยาบำรุง','elixir'],['เจ้าของเรือนพักเปิดห้องให้พักฟรี','hp']]
  ][i][v];
  const h=G.hero;
  let note;
  if(bonus==='hp'||bonus==='mp'){
   const cap=h[bonus==='hp'?'maxHp':'maxMp'];
   if(!cap||h[bonus]>=cap)return;
   const gain=Math.min(cap-h[bonus],Math.ceil(cap*.12));h[bonus]+=gain;
   note=bonus.toUpperCase()+' +'+gain
  }else{
   G.items[bonus]=(G.items[bonus]||0)+1;note=(bonus==='potion'?'ยาฟื้น HP':'ยาฟื้น MP')+' ×1'
  }
  d.nextAid=d.wins+3;d.steps=0;d.trail=[line+' • '+note,...(d.trail||[])].slice(0,5);
  showToast('🌿 '+d.trail[0])
 }
 function fx(p){
  const id=p?.ref?.species;
  if(typeof id!=='string'||!id||!SPECIES[id])return;
  const seed=Array.from(id).reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,0);
  const hue=seed%360,el=document.createElement('div');
  el.className='link190';
  el.style.color='hsl('+hue+' 98% 75%)';
  const sp190=(typeof SPECIES!=='undefined'&&SPECIES[id])||{img:'',name:id};const img=new Image();img.src=sp190.img;el.append(img);
  const label=document.createElement('b');label.textContent=sp190.name+' • สองใจประสาน';el.append(label);
  document.body.append(el);setTimeout(()=>el.remove(),950);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!el.animate)return;
  const n=8+seed%7;
  for(let j=0;j<n;j++){
   const a=360*j/n,r=document.createElement('i');
   r.textContent=['✧','❈','☾','❖','➤'][seed%5];el.append(r);
   r.animate([0,.5,1].map(k=>({transform:'rotate('+(a+k*(seed%150))+'deg) translateX('+(14+k*118)+'px) scale('+(1.5-k)+')',opacity:k===1?0:1})),{duration:740,fill:'forwards'})
  }
  const path=/kruta|sakun|hong|bird|garuda|kai_|nokk|paksa/.test(id)?
    [[-112,-42,-20],[0,12,15],[110,-50,-18]]:
    /naga|chalam|waree|fish|snake|cobra/.test(id)?
    [[-110,18,20],[-50,-24,-15],[0,12,15],[48,-18,-15],[112,8,12]]:
    /maew|tiger|suea|lion|cat/.test(id)?
    [[-90,18,0],[-65,22,-8],[10,-42,8],[96,20,12]]:
    [[-60,18,-8],[0,-24,0],[0,15,0],[60,0,10]];
  img.animate(path.map(([x,y,a],i)=>({transform:'translate('+x+'px,'+y+'px) rotate('+a+'deg) scale('+(i ? .98 : .55)+')',opacity:i===path.length-1?0:1})),850)
 }
 return {step,fx,read(){document.body.classList.toggle('read190');safeSet('read190',document.body.classList.contains('read190')?'1':'0')}}
})();

// v191 • ความทรงจำของคู่ใจและบทส่งท้าย
window.Tales191=(()=>{
 const moods=[
 ['ขี้อ้อน','เบียดตัวเข้าหา ขอให้เจ้าลูบหัว','คาบห่อข้าวมาวางบนตักเจ้า','สะกิดมือให้เล่นต่ออีกนิด','พิงไหล่เจ้าเมื่อการต่อสู้สงบ','ขดตัวหลับข้างเสื่อของเจ้า'],
 ['กล้าหาญ','ยืนขวางลม คอยระวังทางให้เจ้า','กินเสร็จแล้วกลับไปเฝ้าทางเข้า','ฝึกพุ่งรับกิ่งไม้กลางอากาศ','ยืนคุ้มกันเพื่อนจนทุกตัวปลอดภัย','ออกลาดตระเวนกับนายด่านหนุ่ม'],
 ['ขี้กลัว','โผล่หน้าจากหลังเจ้าเมื่อได้ยินเสียงคน','รอจนเจ้าชิมก่อนจึงยอมกิน','ค่อย ๆ เดินออกจากที่ซ่อนเมื่อเจ้าเรียก','ตัวสั่นเล็กน้อย แต่ครั้งนี้ไม่หนีไปไหน','กล้าเดินข้ามสะพานเองเป็นครั้งแรก'],
 ['ซุกซน','แอบดึงชายผ้าแล้ววิ่งหนี','ซ่อนข้าวไว้ในย่ามของเจ้า','เอาเชือกไปซ่อนใต้ใบไม้','วิ่งวนรอบค่ายจนฝุ่นตลบ','ขโมยพายแม่บัวไปซ่อนไว้ใต้ท่า']
 ];
 function mood(p){
  if(!Number.isInteger(p.nature191)||!moods[p.nature191])p.nature191=[...String(p.uid||p.species)].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0)%4;
  return moods[p.nature191]
 }
 function react(p,k){p.reaction191=k;return mood(p)[k]}
 function line(p){const m=mood(p);return '<p>นิสัย'+m[0]+' • '+(p.hp<=0?'กำลังพักฟื้น':m[p.reaction191]||m[1])+'</p>'}
 const endings=[
 ['ท่าเรือพันโคม','เด็กที่เคยหนีน้ำเป็นคนจุดโคมดวงแรก นายด่านเปิดทางให้เรือข้าวจากทุกเมืองเข้าฝั่งโดยไม่เก็บส่วย แม่บัวแขวนพายคู่เก่าไว้เหนือประตูท่า'],
 ['เรือนยาริมเจ้าพระยา','หมอท่าน้ำรับลูกแม่บัวเป็นศิษย์ เรือข้าวลำเก่ากลายเป็นเรือพยาบาล ทุกฤดูน้ำหลากจะมีธงขาวล่องขึ้นไปถึงหัวเมืองเหนือ'],
 ['บ้านของคนหลงทาง','นายด่านมอบกุญแจเรือนพักให้ครอบครัวที่เคยถูกปิดประตูใส่ คืนนั้นเขานั่งกินข้าวร่วมกับพวกเขาเป็นครั้งแรก'],
 ['พันธสัญญาสิบสี่นคร','ทูตลับแลวางตราสุดท้ายบนแผนที่ สภาสิบสี่นครลงนามให้ทุกด่านเปิดรับผู้ลี้ภัย แม่บัวกับลูกชายรับหน้าที่ดูแลเรือนพักกลางน้ำ'],
 ['ทางกลับอโยธยา','เมื่อข่าวชัยชนะมาถึง เรือข้าวก็ออกจากท่าอีกครั้ง ทว่าพายหักยังวางอยู่ริมตลิ่ง เรื่องของแม่บัวยังรอให้เจ้าเปิดสมุดเดินทาง']
 ];
 function finish(){
  if(!G.kumbhakarnaDefeated)return '';
  const d=G.journal189??={wins:0,choices:[],seen:[],page:0},c=d.choices;
  if(!endings[d.end191]||d.end191===4&&c.length===4){
   d.end191=c.length<4?4:c[3]?(c[2]&&Object.keys(Journal.voices).every(id=>(G.defeatedGovs||[]).includes(id))?3:2):c[0]?1:0;
   d.petMood191=G.party[0]?moods.indexOf(mood(G.party[0])):-1
  }
  if(d.petMood191==null&&G.party[0])d.petMood191=moods.indexOf(mood(G.party[0]));
  const [title,body]=endings[d.end191];
  return '<section class="end191"><small>บทส่งท้าย • '+(d.end191===4?'ยังมีเรื่องค้างอยู่':'จบบริบูรณ์')+'</small><h3>'+title+'</h3>'+Saga.art(d.end191)+'<p>สามเดือนหลังศึก แผ่นดินสงบลง แต่ใต้สายน้ำยังมีบางสิ่งขยับอยู่</p>'+body+(c.length===4?'<p>'+(c[1]?'ชาวประมงนำผ้าผูกข้อมือมาคืนแม่บัว':'เด็ก ๆ จุดไฟส่งเรือลำสุดท้าย')+'</p>':'')+(moods[d.petMood191]?'<p>คู่ใจของเจ้า'+moods[d.petMood191][5]+'</p>':'')+'<button class="watch192" onclick="Saga.play(\'end\')">ย้อนดูศึกสุดท้าย</button><button class="watch192" onclick="Saga.play(\'after\')">หลังเครดิต</button></section>'
 }
 function repair(g){
  const num=(v,max=1e8)=>Math.max(0,Math.min(max,Math.floor(+v||0)));
  const d=g.journal189;
  if(!d||typeof d!=='object'||Array.isArray(d))delete g.journal189;
  else{
   for(const key of ['wins','steps','nextAid'])if(key in d)d[key]=num(d[key]);
   d.wins??=0;
   d.seen=Array.isArray(d.seen)?[...new Set(d.seen.filter(n=>Number.isInteger(n)&&n>=0&&n<8))]:[];
   const c=Array.isArray(d.choices)?d.choices.slice(0,4):[];
   const bad=c.findIndex(n=>n!==0&&n!==1);d.choices=bad<0?c:c.slice(0,bad);
   if(!Number.isInteger(d.end191)||d.choices.length<4||!endings[d.end191]||!g.kumbhakarnaDefeated)delete d.end191;
   if(!Number.isInteger(d.petMood191))delete d.petMood191;
   delete d.lastPet191;
   if(d.trail)d.trail=Array.isArray(d.trail)?d.trail.filter(x=>typeof x==='string').slice(0,5):[];
  }
  g.defeatedGovs=Array.isArray(g.defeatedGovs)?[...new Set(g.defeatedGovs.filter(id=>typeof id==='string'&&id.length>0))]:[];
  for(const p of [...(Array.isArray(g.party)?g.party:[]),...(Array.isArray(g.box)?g.box:[])]){
   if(!p||typeof p!=='object')continue;
   if(!Number.isInteger(p.nature191)||!moods[p.nature191])delete p.nature191;
   if(!Number.isInteger(p.reaction191)||p.reaction191<1||p.reaction191>4)delete p.reaction191;
   const b=p.bond189;
   if(!b||typeof b!=='object'||Array.isArray(b)){delete p.bond189;continue}
   b.heart=num(b.heart,100);b.walks=num(b.walks);b.ticks=num(b.ticks,b.heart>=60?3:1);
   for(const key of ['food','play'])if(key in b)b[key]=num(b[key],b.walks+8)
  }
 }
 return {finish,mood,line,react,repair}
})();
