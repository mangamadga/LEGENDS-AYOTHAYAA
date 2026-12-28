window.Saga=(()=>{
const towns={
 ayothaya:'ออกญาปลดกุญแจหีบ “พ่อเจ้าฝากแผ่นศิลานี้ไว้ เขาอยากให้เจ้าตามรอยเรือข้าว ดูให้ดี รอยบากนี้คือแผนที่สายน้ำ”',
 chanthabun:'ช่างเจียระไนเทเศษพลอยลงบนฝ่ามือ เศษศิลาในหีบส่องแสงตอบ หินพวกนี้มาจากใต้เหมืองที่ไร้คนงานกลับออกมา',
 marid:'นายท่าชี้ไปที่เสากระโดงว่างเปล่า เรือสามลำหายไปในคืนไร้ลม สิ่งเดียวที่คลื่นซัดคืนมาคือพายสลักรูปนก',
 tenasserim:'เมื่อเจ้าปลดด้ายดำจากข้อมือทหาร เขาก็จำชื่อลูกได้อีกครั้ง ปมด้ายเป็นรูปดวงตาแบบเดียวกับอาคมที่ท่าเรือ',
 nakhon:'เจ้าต่อไฟวิหารจากไต้เล็ก ๆ ของคนเฝ้าประตู ในเปลวไฟปรากฏเงายักษ์ผู้แบกโซ่ เขาดูเหนื่อยล้าเหลือเกิน',
 songkhla:'สัตว์ยักษ์ในทะเลสาบลอยขึ้นมาให้ชาวประมงปลดแหออกจากเขา ที่มันดิ้นรนจนเรือล่ม เพราะมีโซ่ดำพันคออยู่',
 thalang:'ชาวเกาะเปิดทางให้ฝูงสัตว์หนีไฟเข้าป่า รอยเท้าทุกสายมุ่งหนีจากเกาะกลางหมอก มีอะไรไล่ตามพวกมันมา',
 pattani:'ช่างกริชสาธิตการตัดสายอาคม “คมนี้ตัดได้ทั้งพันธนาการและสายที่รั้งสะพาน เจ้าต้องรู้ก่อนว่ากำลังตัดสิ่งใด”',
 malacca:'บัญชีลับใต้ระวางเรือระบุว่าผู้ซื้อตราเถื่อนลงชื่อเพียงคำว่า ทมิฬ เขาจ่ายด้วยเหรียญที่ประทับปีล่วงหน้าไปสิบเจ็ดปี',
 kanchanaburi:'ประตูหินใต้เจดีย์เปิดแง้มเพียงชั่วลมหายใจ เสียงคนเคาะจากอีกฟากดังสามครั้ง เหมือนสัญญาณที่พ่อใช้เรียกเจ้ากลับบ้าน',
 phitsanulok:'คนทั้งสองฝั่งช่วยกันขึงเชือกข้ามน้ำ เมื่อฝั่งหนึ่งเกือบปล่อยมือ เจ้าจึงเข้าใจว่าเหตุใดผนึกต้องมีผู้เฝ้าทั้งสองด้าน',
 sukhothai:'ระฆังศิลาดังเองทั้งที่ไม่มีลม ฤาษีเอามือแตะรอยร้าว “ฟังให้ดี เสียงที่สองสะท้อนมาจากอีกภพหนึ่ง”',
 chiangmai:'เจ้าเมืองแขวนโคมดวงเก่าไว้หน้าบ้าน “น้องข้าหายไปสิบเจ็ดปีแล้ว ข้ายังเปลี่ยนไส้ตะเกียงให้ทุกคืน”',
 laplae:'หญิงผู้เฝ้าประตูยื่นโคมให้เจ้า “พี่ข้ารออยู่เชียงใหม่ ข้าละหน้าที่ไม่ได้ ฝากบอกเขาว่าข้ามองเห็นแสงนั้นทุกคืน”'
};
const hearts=[
 'คู่ใจคาบกระดุมทองเหลืองมาฝาก เจ้าเคยเย็บมันติดเสื้อให้พ่อด้วยมือตัวเอง',
 'กลางดึก มันปลุกเจ้าก่อนด้ายดำจะพันข้อมือ ใต้หมอนมีรอยตรารูปดวงตา',
 'ด้ายแดงพาดผ่านอุ้งเท้าและมือเจ้า หัวใจสองดวงเต้นจังหวะเดียวกัน จากนี้ใช้ท่าประสานได้แล้ว',
 'อาคมทมิฬพุ่งเข้าหาเศษศิลา คู่ใจกระโจนขวาง ด้ายแดงลุกวาบจนเงาดำมอดลง',
 'เมื่อเจ้าหลับตา เจ้ากลับมองเห็นผ่านดวงตาของคู่ใจ ในอดีตยักษ์ตนนั้นเคยอุ้มมันข้ามรอยแยก ก่อนหันกลับไปแบกโซ่ไว้ลำพัง'
];
const arc=[
 ['วาณิชแห่งอโยธยา','ที่ท่าเรือ ชายคลุมดำเก็บเศษศิลาให้เจ้า “ตามเรือพ่อเจ้าไปเถิด ถ้าพบตราผนึก จงรักษาไว้ให้ดี” ชายผู้นั้นผูกด้ายดำเป็นรูปดวงตา'],
 ['เงามืดแห่งคาบสมุทร','ในบัญชีสินค้า เจ้าพบลายมือพ่อเขียนทับเส้นทางค้า “ทุกครั้งที่น้ำไหลย้อน มีคนพยายามปลุกสิ่งที่อยู่ใต้ผนึก”'],
 ['พระยาอาคมทมิฬ','เมื่อผ้าคลุมหลุดลง เจ้าจำชายที่ท่าเรือได้ เขาวางแผนที่ลงแล้วถอยหายไป “เก็บมันไว้ เจ้าต้องใช้หากอยากพบพ่อ” เหตุใดศัตรูจึงช่วยบอกทาง'],
 ['ความลับแห่งเมืองเหนือ','ฤาษีตาไฟเปิดสมุดรายนามศิษย์ “พระยาอาคมทมิฬเคยรักษาผนึกกับข้า วันที่รอยแยกกลืนลูกเมียเขา ข้าเป็นคนสั่งปิดประตู เขาไม่เคยยกโทษให้ข้า”'],
 ['ผู้พิทักษ์แห่งหิมพานต์','อสูรราชลดศาสตราลง “เจ้ารู้หรือยังว่าใครให้แผนที่เจ้า คนผู้นั้นรวบรวมตราเองไม่ได้ จึงอาศัยมือเจ้า จงดูให้แน่ว่ายักษ์ที่เฝ้าเกาะนั้นกำลังขังสิ่งใดไว้”'],
 ['ศึกกุมภกรรณ','รอยบากบนหีบต่อเข้ากับลายบนแท่นพอดี เสียงโซ่จากใต้เกาะดังรับเสียงเคาะสามครั้งจากอีกภพหนึ่ง']
];
const opening=[
 'คืนเดือนดับ น้ำเจ้าพระยาไหลย้อน โคมไฟนับร้อยลอยทวนกระแส ใต้แสงสีแดง ฝูงสัตว์ที่เคยมีแต่ในนิทานวิ่งหนีออกจากป่า',
 'รุ่งเช้า เรือข้าวเกยตื้นที่ท่าอโยธยา บนเรือไม่มีคน มีเพียงหีบไม้เก่ากับเศษศิลาที่อุ่นราวกับยังมีชีวิต',
 'พ่อค้าใหญ่หันมาหาเจ้า “เรือนี้เป็นของพ่อเจ้า ข้าให้คนตามหาตลอดคืนแล้ว พบเพียงบัญชีเล่มนี้”',
 'หน้าสุดท้ายมีรอยหมึกเลือน “ถ้าพ่อไม่กลับ จงตามรอยเรือข้าวไปให้สุดสาย แลกสินค้ากับผู้คน ฟังเรื่องที่พวกเขาไม่กล้าเขียนลงในบัญชี”',
 arc[0][1]
];
const last=['กุมภกรรณทรุดลง หอกหักเป็นสองท่อน โซ่ตรวนเบื้องหลังขาดทีละเส้น ทุกเส้นถูกดึงตึงจากอีกด้าน','“ข้าเลือกอยู่ที่นี่เอง ตลอดพันปีข้ารั้งประตูนี้ไว้ เพื่อมิให้สิ่งที่อยู่หลังบานประตูออกมา”','พระยาอาคมทมิฬก้าวออกจากเงา “ขอบใจเจ้ามาก วาณิช ข้าลองเปิดประตูนี้มาทั้งชีวิต วันนี้เจ้าทำสำเร็จแทนข้าแล้ว”','เขาก้าวผ่านรอยแยกพลางเรียกชื่อลูก แสงสุดท้ายดับลง ในฝ่ามือเจ้ายังมีเศษหอกที่เคาะตอบเป็นจังหวะสามครั้ง'];
const credits=['สามเดือนหลังศึก ในคืนที่ผู้คนฉลองริมเจ้าพระยา โซ่เส้นสุดท้ายหล่นกระทบพื้นในห้องขังอีกฟากหนึ่ง','มือของชายผู้หนึ่งเอื้อมไปหาแสง รอยด้ายแดงรอบข้อมือและกระดุมเสื้อที่หายไปหนึ่งเม็ดทำให้เจ้าจำเขาได้','“ผนึกของกุมภกรรณแตกแล้วหรือ ... ลูกพ่อ ในที่สุดเจ้าก็มา”','เสียงหนึ่งกระซิบจากความมืด “ประตูสวรรค์เปิดแล้ว ประตูนรกก็เช่นกัน”','LEGENDS: AYOTHAYA II • สงครามสามภพ'];
const lamp='พี่ชายรับโคมจากลับแล เขานิ่งอยู่นาน ก่อนนำไปแขวนข้างโคมดวงเก่า “สิบเจ็ดปีที่ข้าเฝ้ารอให้นางกลับบ้าน ที่แท้นางกำลังปกป้องบ้านของเราอยู่” คืนนั้นโคมสองดวงสว่างจนรุ่งเช้า';
function art(k){
 const dark=k==='night'||k==='gate',warm=k===0||k===2;
 const roof=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path fill="#171525" d="M-61 0Q-28 -10 0 -54Q28 -10 61 0L48 -1V41H-48V-1Z"/><path fill="none" stroke="#f7c56e" stroke-width="3" d="M-65 -12Q-62 5 -46 -6L0 -54L46 -6Q62 5 65 -12M0 -54V-76"/><path fill="#f1ae52" d="M-33 9h12v21h-12zm28 2h10v30h-10zm26 -2h12v21H21z"/></g>`;
 const figure=(x,y,size)=>`<g transform="translate(${x} ${y}) scale(${size})" fill="#120e1d"><circle cy="-27" r="6"/><path d="M-8 0Q-8 -23 0 -22Q9 -22 8 0Z"/><path d="M-6 -14L-15 -7M6 -14L15 -7" stroke="#120e1d" stroke-width="4"/></g>`;
 const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 return `<svg viewBox="0 0 560 186" class="art192" aria-hidden="true"><defs><linearGradient id="sky${k}" x2="0" y2="1"><stop stop-color="${dark?'#140d29':'#193857'}"/><stop offset="1" stop-color="${dark?'#cb4156':warm?'#ff9c4e':'#65c7bd'}"/></linearGradient></defs><path fill="url(#sky${k})" d="M0 0H560V146H0Z"/><circle cx="380" cy="75" r="49" fill="#ffe5ae"/>${series(33,i=>`<circle cx="${i*67%560}" cy="${(i*31)%88}" r="1" fill="#ffe7b0"/>`)}<path fill="#232139" d="M0 62L65 98 150 65 262 121 450 82 560 114V155H0Z"/>${roof(79,94,1.2)+roof(179,113,.74)+roof(509,100,1)}<path fill="#103148" d="M0 142h560v44H0z"/>${series(28,i=>`<path stroke="#edbb76" opacity=".5" d="M${i*79%520} ${145+i*7%40}h${12+i%28}"/>`)}
 ${k===3?series(14,i=>`<g transform="translate(${45+i%7*78} ${51+Math.floor(i/7)*68})"><circle r="24" fill="#442339" stroke="#ffd47d" stroke-width="3"/><text text-anchor="middle" y="7" fill="#ffdb88" font-size="19">${String(i+1).replace(/\d/g,n=>'๐๑๒๓๔๕๖๗๘๙'[n])}</text></g>`):k===2?roof(318,94,1.68):`<path fill="#100f1b" d="M188 126Q228 156 444 134L407 159H225Z"/>${roof(302,116,.55)}${k===1?'<path stroke="#fff1cd" stroke-width="4" d="M352 137V41"/><path fill="#f5ecd2" d="M352 42h63v44h-63z"/><path fill="#a73832" d="M378 50h11v30h-11zM369 60h29v10h-29z"/>':''}`}
 ${dark?'<path stroke="#ffb48c" stroke-width="5" fill="none" d="M257 0l31 45 -25 29 35 10 -39 57"/>'+series(9,i=>`<ellipse cx="${177+25*i}" cy="${33+i*6}" rx="17" ry="9" stroke="#160f24" stroke-width="6" fill="none"/>`):k===0?series(21,i=>`<rect x="${(i*101)%546}" y="${10+i*47%148}" width="10" height="15" rx="4" fill="#ffdc84" stroke="#dd6834"/>`):''}${k===2?figure(283,157,1.25)+figure(312,157,.8)+figure(342,157,1.35):k===1?figure(236,142,.86)+figure(258,142,.82):k===0?figure(390,143,1):''}
 ${k==='prison'?'<rect width="560" height="186" fill="#100f21" opacity=".84"/><circle cx="284" cy="48" r="33" fill="#d3a368"/><path fill="#120e20" d="M186 186Q189 116 245 105L263 90Q238 36 277 26Q319 25 305 93L349 118L392 186Z"/><path d="M324 131L389 79L412 89L370 152Z" fill="#26182d"/><path d="M375 89L397 108" stroke="#ed5048" stroke-width="7"/>'+series(7,i=>`<path d="M${42+80*i} 0v186" stroke="#080914" stroke-width="16"/>`):''}</svg>`
}
let box,done;
function play(key,cb){
 if(box)return;
 const [title,lines]=({...Deep192.scenes,open:['คืนที่สายน้ำไหลย้อน',opening],lamp:['โคมไฟที่ไม่เคยดับ',[lamp]],end:['หอกที่หักลง',last],after:['เสียงจากอีกฟากหนึ่ง',credits]})[key];
 box=document.createElement('div');box.id='film192';box.setAttribute('aria-label',title);box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');document.body.append(box);
 if(key==='after'&&Deep192.ready()){const next=cb;cb=()=>{if(next)next();Deep192.play('oath')}}
 const owner=G,focus=document.activeElement;let i=0;
 const keys=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(key==='after')cb=null;done()}else if(e.key==='Tab'){
 const opts=[...box.querySelectorAll('button:not(:disabled)')];e.preventDefault();opts[(opts.indexOf(document.activeElement)+(e.shiftKey?-1:1)+opts.length)%opts.length].focus()
 }};
 window.addEventListener('keydown',keys,true);
 done=()=>{if(!box)return;window.removeEventListener('keydown',keys,true);box.remove();box=null;if(focus?.isConnected)focus.focus();if(owner===G&&cb)cb()};
 function draw(){
  box.innerHTML='<article><small>อโยธยา　◆　'+(i+1)+' / '+lines.length+'</small><h2>'+title+'</h2>'+(Deep192.scenes[key]?Deep192.picture(key,i):art(key==='lamp'?0:key==='open'&&i===0?'night':key==='open'?1:key==='after'&&i>0?'prison':'gate'))+'<p>'+lines[i]+'</p><footer><button>ข้ามฉาก</button><button '+(!i?'disabled':'')+'>ย้อน</button><button>'+(i===lines.length-1?'จบฉาก':'ถัดไป ›')+'</button></footer></article>';
  window.Cinema195?.frame(box,key,i);
  box.scrollTop=0;let [a,b,c]=box.querySelectorAll('button');a.onclick=()=>{if(key==='after')cb=null;done()};b.onclick=()=>{i--;draw()};c.onclick=()=>{if(++i===lines.length)done();else draw()};c.focus()
 }draw()
}
function memory(p,previous){
 const h=p.bond189.heart,step=Math.floor(h/20);
 if(step>Math.floor(previous/20)&&step<=5){
   const owner=G;
   setTimeout(()=>{if(G===owner&&!B&&!box)showToast('♥ '+(step*20)+' • ความทรงจำใหม่ในสมุดคู่ใจ')},1200)
 }
}
function poll(){
 if(!G?.hero||B||box)return;
 if(G.scene==='town_chiangmai'&&!G.lamp192&&['laplae','chiangmai'].every(k=>G.defeatedGovs?.includes(k))&&!isOverlayOpen()){
  G.lamp192=true;saveGame(true);play('lamp');return
 }
}
function book(){
 const d=G.defeatedGovs||[],a=G.storyActs||{},ready=[true,!!a.act_1||d.length>=2,!!G.storyBossDefeated?.rival_dark_sage||!!a.act_2,d.length>=9,!!a.act_4,!!G.kumbhakarnaDefeated||G.scene==='island_himmapan'];
 const entry=(title,text)=>'<details><summary>'+title+'</summary><p>'+text+'</p></details>';
 return '<section><button onclick="Saga.play(\'open\')">ย้อนดูบทนำ</button>'+arc.map(([t,x],i)=>entry('องก์ '+(i+1)+' • '+t,ready[i]?x:['','ชนะ 2 เมืองหรือรับรางวัลแรก','ชนะพระยาอาคมทมิฬ','ชนะ 9 เมือง','ผ่านบททดสอบอสูรราช','ไปเกาะหิมพานต์'][i])).join('')+'</section><section><b>เสียงจาก '+d.length+' นคร</b>'+Object.keys(towns).filter(id=>d.includes(id)).map(id=>entry(PORTS[id]?.name||id,towns[id])).join('')+(G.lamp192?entry('🏆 โคมไฟที่ไม่เคยดับ',lamp):d.includes('laplae')?'กลับไปหาเจ้าเมืองเชียงใหม่พร้อมโคมจากลับแล':'')+'</section>'
}
function pet(p){return hearts.map((x,i)=>p.bond189?.heart>=20*(i+1)?'<p>♥ '+20*(i+1)+' • '+x+'</p>':'').join('')}
function altar(){return (Deep192.pearl()?'<p>“ไข่มุกเม็ดนั้น… เจ้าได้พบสหายเก่าของข้าแล้วสินะ หากโซ่ขาด ผู้ที่จับปลายอีกข้างจะต้องรับน้ำหนักของสามภพเพียงลำพัง”</p>':'')+'<p>“เจ้าผ่านมาแล้ว '+(G.defeatedGovs||[]).length+' นคร เคยถามตัวเองหรือไม่ว่าใครเป็นผู้ชี้ทางให้เจ้ามาที่นี่”</p>'+((G.party||[]).some(p=>p.bond189?.heart===100)?'<p>คู่ใจดึงชายเสื้อเจ้าถอยออกจากแท่น มันจำยักษ์ผู้เคยช่วยชีวิตมันได้</p>':'')}
return {play,book,pet,altar,art,towns,poll,arc,last,memory,active:()=>!!box}
})();
