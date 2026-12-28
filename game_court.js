// v188 — campaign facilities, regional tactics and routes
const courtMoves={
 ayothaya:['โล่ราชธานี','ตั้งโล่ให้ตน','def_up',1.02],
 chanthabun:['ฝนพลอย','ลด MP 6','mp',1.03],
 marid:['คลื่นย้อน','ดูดเลือด 12%','drain',1.05],
 tenasserim:['ดาบทะลวงด่าน','เจาะเกราะ','pierce',1.08],
 nakhon:['ไฟนคร','เผาไหม้','burn',1.05],
 songkhla:['แหทะเลสาบ','ลดความเร็ว','slow',1.06],
 thalang:['ปราการเกาะ','คุ้มกันบริวาร','wall',1.08],
 pattani:['คมกริชคู่','ทำให้เลือดไหล','bleed',1.10],
 malacca:['โจรสลัดช่องแคบ','ลด MP 14','mp',1.12],
 kanchanaburi:['ทัพสามเจดีย์','เพิ่มโจมตีบริวาร','rally',1.12],
 phitsanulok:['ดาบสองแคว','เจาะเกราะและลดความเร็ว','spear',1.14],
 sukhothai:['ระฆังศิลา','ฟื้น HP บริวาร 8%','heal',1.16],
 chiangmai:['เพลิงดอย','เจาะเกราะและเผาไหม้','flame',1.18],
 laplae:['ม่านลวงตา','ดูดเลือด 20% และลด MP 10','veil',1.22]
};
function courtPhase(e){
 if(!e?.kumbha18 || e.second18 || e.hp<=0 || e.hp*2>e.maxHp)return;
 e.second18=true;
 document.getElementById('battle-screen')?.classList.add('rift192');
 const warning=document.createElement('div');
 warning.className='warning192';warning.setAttribute('role','status');
 warning.textContent='ศิลาแตกร้าว คู่ใจร้องเตือน • “เมื่อหอกนี้หัก ประตูทั้งสองจะเปิด!”';
 document.getElementById('battle-screen')?.append(warning);
 setTimeout(()=>warning.remove(),3800);
 e._bossPhase2=true;
 e.bossShield={hits:2,weakElem:'วารี'};
 e.name+=' • ระยะ ๒';
 e.atk=Math.round(e.atk*1.10);
 e.spd=Math.round(e.spd*1.12);
 e.__p98TurnCount=1;
 showToast('🔥 กุมภกรรณระยะ ๒ • เกราะแพ้วารีหรือเจาะเกราะ 2 ครั้ง • ระวังหอกเพลิง!');
}
function courtProfile(e){
 if(e.kumbha18&&e.second18)return {name:'หอกเพลิงประลัย • เผาไหม้',elem:'อัคคี',power:1.38,pierce:true,mode:'flame'};
 const m=courtMoves[e.city18];
 if(m)return {name:m[0]+' • '+m[1],elem:e.elem,power:m[3],pierce:['pierce','spear','flame'].includes(m[2]),mode:m[2]};
}
function courtImpact(e,t,prof,lost){
 if(!e||!t||!prof||!prof.mode||lost<=0)return;
 const m=prof.mode;
 if(['veil','mp'].includes(m))t.mp=Math.max(0,t.mp-(m==='veil'?10:e.city18==='malacca'?14:6));
 if(['drain','veil'].includes(m))e.hp=Math.min(e.maxHp,e.hp+Math.round(lost*(m==='veil'?.20:.12)));
 if(t.hp<=0)return;
 const k=({flame:'burn',burn:'burn',spear:'slow',slow:'slow',bleed:'bleed'})[m];
 if(k)t.statuses[k]=Math.max(t.statuses[k]||0,2);
}
function courtSupport(e,prof){
 if(!e||!prof||!prof.mode||!B||!Array.isArray(B.enemies))return;
 const m=prof.mode;
 if(m==='def_up')e.statuses.def_up=2;
 for(const u of B.enemies.filter(x=>x!==e&&x.hp>0)){
  if(m==='wall')u.statuses.def_up=2;
  if(m==='rally')u.statuses.atk_up=3;
  if(m==='heal')u.hp=Math.min(u.maxHp,u.hp+Math.round(u.maxHp*.08));
 }
}
const courtStyles={atk:['คมกล้า','ATK',5],def:['คงกระพัน','DEF',5],spd:['ลมกรด','SPD',3]};
const courtRank=x=>Math.min(3,Math.max(0,Math.trunc(Number(x)||0)));
function courtGear(base,it){
 const m=it.royal18;
 if(m&&Object.prototype.hasOwnProperty.call(courtStyles,m.stat))base[m.stat]=(base[m.stat]||0)+courtRank(m.rank)*courtStyles[m.stat][2];
}
function courtTraining(t){
 const n=courtRank(t?.drill18);
 return n?{atk:3*n,def:3*n,maxHp:20*n}:{};
}
function courtDoor(){
 if(!p26InTown())return '';if(G.hero.lv<45)return '<div style="color:#e0bb75">⚒ โรงช่างหลวงเปิดเมื่อถึงเลเวล 45</div>';
 return '<button class="btn-primary" style="width:100%;margin:8px 0" onclick="courtOpen()">⚒ โรงช่างหลวง • ฝึกสัตว์คู่ใจ</button>';
}
function courtList(){
 if(!G?.hero)return [];
 const all=[];
 for(const [slot,it] of Object.entries(G.hero.gear||{})){
  if(!it||!P26_GEAR[it.id])continue;
  const n=courtRank(it.royal18?.rank);
  for(const [stat,[name,label,val]] of Object.entries(courtStyles)){
   const change=n>0&&it.royal18.stat!==stat;
   if(!change&&n===3)continue;
   const rank=change?n:n+1;
   const fee=change?12000:[16000,26000,40000][n];
   const old=n?courtStyles[it.royal18.stat]?.[1]+' +'+n*(courtStyles[it.royal18.stat]?.[2]||0):'ยังไม่หลอม';
   all.push({it,stat,rank,fee,text:P26_GEAR[it.id].name+' • '+old+' → '+name+' '+label+' +'+val*rank+(change?' (เปลี่ยนคุณสมบัติ)':'')});
  }
 }
 for(const p of (Array.isArray(G.party)?G.party:[])){
  if(!p||!SPECIES[p.species])continue;
  const n=courtRank(p.drill18);if(n>=3)continue;
  all.push({p,rank:n+1,fee:[10000,18000,28000][n],text:'ฝึก '+SPECIES[p.species].name+' Lv.'+p.lv+' ขั้น '+(n+1)+' • ATK +3, DEF +3, HP +20'});
 }
 return all;
}
let courtOrder=null;
function courtReady(){return !!G&&!B&&p26InTown()&&G.hero.lv>=45}
function courtOpen(index){
 courtOrder=null;
 if(!courtReady())return showToast('เปิดให้บริการในเมืองตั้งแต่เลเวล 45');
 const rows=courtList(),r=rows[index];
 const price=n=>n.toLocaleString('en-US')+' พดด้วง';
 const button=(txt,fn,off=false)=>'<button class="btn-secondary" style="width:100%;margin:4px 0;white-space:normal;height:auto;padding:10px" '+(off?'disabled':'')+' onclick="'+fn+'">'+txt+'</button>';
 let body='<div class="card">เงินคงเหลือ '+price(G.silver)+'<br>หลอมอุปกรณ์ที่ตัวเอกสวมอยู่ได้ 3 ขั้นต่อชิ้น เปลี่ยนคุณสมบัติแทนค่าเดิมได้โดยคงขั้นและอาคมไว้ ฝึกสัตว์ได้ตัวละ 3 ขั้น</div>';
 if(r){
  courtOrder={...r,index};
  body+='<div class="card">'+r.text+'<br>จ่าย '+price(r.fee)+' • เหลือ '+price(G.silver-r.fee)+'</div>'+button('ยืนยัน','courtBuy()',G.silver<r.fee)+button('กลับ','courtOpen()');
 }else{
  body+=rows.map((x,i)=>button(x.text+'<br>🪙 '+price(x.fee),'courtOpen('+i+')',G.silver<x.fee)).join('')||'ฝึกครบแล้ว ลองสวมอุปกรณ์ให้ตัวเอก';
  body+='<div class="card">ใช้บริการสะสม '+price(G.spent18||0)+'</div>';
 }
 openModal('⚒ โรงช่างหลวง',body);
 document.getElementById('modal-body').scrollTop=0;
}
function courtBuy(){
 const o=courtOrder;courtOrder=null;
 if(!o||!courtReady())return;
 const r=courtList()[o.index];
 if(!r||r.it!==o.it||r.p!==o.p||r.stat!==o.stat||r.rank!==o.rank||r.fee!==o.fee||G.silver<r.fee)return courtOpen();
 const prev={spent:G.spent18,stat:r.it?.royal18,drill:r.p?.drill18};
 if(r.it)r.it.royal18={stat:r.stat,rank:r.rank};else r.p.drill18=r.rank;
 G.silver-=r.fee;G.spent18=(G.spent18||0)+r.fee;
 p26Sync(r.p||G.hero);
 if(!saveGame(true)){
  G.silver+=r.fee;G.spent18=prev.spent;
  if(r.it)r.it.royal18=prev.stat;else r.p.drill18=prev.drill;
  p26Sync(r.p||G.hero);updateHUD();courtOpen();return showToast('บันทึกไม่สำเร็จ ยกเลิกการซื้อและคืนเงินแล้ว');
 }
 updateHUD();courtOpen();showToast('สำเร็จ • '+r.text);
}
function courtRoute(to){
 const roots=G.scene.startsWith('town_')?[G.scene.slice(5)]:[P28_FOREST_ROUTES[G.scene]?.westPort,P28_FOREST_ROUTES[G.scene]?.eastPort];
 const q=roots.filter(Boolean).map(id=>[id,[PORTS[id]?.name||id]]),seen=new Set();
 for(const [port,path] of q){
  if(seen.has(port))continue;seen.add(port);
  if(port===to)return path.join(' → ');
  for(const [key,r] of Object.entries(P28_FOREST_ROUTES)){
   if(port!==r.westPort&&port!==r.eastPort)continue;
   const dest=r.westPort===port?r.eastPort:r.westPort;
   const steps=path.concat('ป่า '+key.split('_')[1]);
   if(key===to)return steps.join(' → ');
   q.push([dest,steps.concat(PORTS[dest]?.name||dest)]);
  }
 }
 return 'กลับเข้าประตูเมืองเพื่อดูเส้นทาง';
}
function courtCompass(){
 const seals=[['เสือสมิง',G.samingDefeated,'ทำเควสต์หมอผี '+Math.min(3,G.shamanDoneCount||0)+'/3 และฤาษี 1 แห่ง แล้วท้าเสือสมิง'],['ฤาษี',G.hermitDone?.includes('hq_3'),'ส่งงานฤาษีต่างป่า '+Math.min(3,Object.keys(G.hermitDoneByScene||{}).length)+'/3 แห่ง'],['เจ้าเมือง',G.defeatedGovs.length>=10,'พิชิตเจ้าเมือง 10 แห่ง']];
 const _govs=Array.isArray(G.defeatedGovs)?G.defeatedGovs:[];
 const missing=Object.keys(courtMoves).filter(k=>!_govs.includes(k));
 const _northIds=(typeof NORTHERN_GOV_IDS!=='undefined'&&Array.isArray(NORTHERN_GOV_IDS))?NORTHERN_GOV_IDS:['kanchanaburi','phitsanulok','sukhothai','chiangmai'];
 const north=_northIds.filter(k=>missing.includes(k));
 const portal=window.rollLaplaePortal?.(false);
 const rt=P28_FOREST_ROUTES[G.scene];
 const mark=p=>p?' ('+Math.round(p.x)+', '+Math.round(p.y)+')':'';
 const npc=rt?'หมอผี'+mark(rt.shaman)+' • ฤาษี'+mark(rt.hermit):'';
 const left=rt&&PORTS[rt.westPort]?.name,right=rt&&(PORTS[rt.eastPort]?.name||'เกาะหิมพานต์');
 const pos=window.getLaplaePortalHere?.();
 const target=missing.find(k=>k!=='laplae');
 const row=(a,b)=>'<div style="margin:8px 0;line-height:1.55"><b style="color:#ffd579">'+a+'</b><br>'+b+'</div>';
 const here=G.scene.slice(5),m=courtMoves[here];
 return '<div style="font-size:13px">'+courtDoor()+
 (m?row('กลศึกประจำเมือง • '+m[0],m[1]+' • ตั้งรับเมื่อเห็นคำเตือน'):'')+
 (rt?row('ป่า '+G.scene.slice(7)+' • ท่านอยู่'+mark(G.pos),npc+'<br>'+left+mark(rt.westSpawn)+' • '+right+mark(rt.eastSpawn)):'')+
 row('ตราผนึก '+seals.filter(x=>x[1]).length+'/3',seals.map(([a,b,h])=>b?'✅ '+a:'○ '+a+' • '+h).join('<br>'))+
 row('เจ้าเมือง '+(14-missing.length)+'/14',target?courtRoute(target)+' • ไปจวนเจ้าเมือง':missing.length?'เหลือเมืองลับแล':'พิชิตครบทุกเมือง')+
 row('ม่านหมอกลับแล',!missing.includes('laplae')?'✅ พิชิตแล้ว':here==='laplae'?'ไปจวนเจ้าเมือง':!portal?'เข้าเขตภาคเหนือเพื่อเปิดแผนที่':(north.length?'ต้องชนะ '+north.map(k=>PORTS[k]?.name).join(' • ')+'<br>':'')+(pos?'อยู่ในป่านี้ • พิกัด '+Math.round(pos.x)+', '+Math.round(pos.y)+' จากจุดปัจจุบัน '+Math.round(G.pos.x)+', '+Math.round(G.pos.y):courtRoute(portal)))+
 row('กุมภกรรณ',G.kumbhakarnaDefeated?'✅ ปราบแล้ว':G.scene==='island_himmapan'?'ไปแท่นศิลา (8, 11)':courtRoute('forest_7')+' → เกาะหิมพานต์')+'</div>';
}
