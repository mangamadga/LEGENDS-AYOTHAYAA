window.Final196=(()=>{
'use strict';
const silk=[
 ['จันทร์เหนือเจ้าพระยา',18000,'#235aa3','☾'],
 ['บัวแก้วอโนดาต',36000,'#00796c','❖'],
 ['เพลิงสุบรรณ',58000,'#99273d','✦'],
 ['ดาราลับแล',85000,'#682e91','✧'],
 ['สุริยันไกรลาส',120000,'#82431d','☀']
];
const owned=i=>Number.isInteger(i)&&!!silk[i]&&Array.isArray(G.flags196)&&G.flags196.includes(i);
const button=(label,action)=>'<button type="button" class="btn-secondary" style="min-height:44px;margin:4px 0;width:100%" onclick="Final196.'+action+'">'+label+'</button>';
function links(){return button('⚓ สมุดเดินเรือสามทะเล','chart()')+button('⚑ ธงประจำเรือและของสะสม','shop()')}
const port=()=>G.scene.startsWith('town_')&&PORTS[G.scene.slice(5)]&&!PORTS[G.scene.slice(5)].isInland;
function shop(){
 const total=silk.filter((_,i)=>owned(i)).length;
 openModal('⚑ โรงปักธง • '+total+' / '+silk.length,
 '<div class="card">เงินคงเหลือ <b>'+G.silver.toLocaleString()+'</b> พดด้วง<br>ธงใช้ประดับเรือเท่านั้น ซื้อครั้งเดียว เปลี่ยนได้ฟรีทุกที่'+(!port()?'<br>ซื้อได้เมื่ออยู่ในเมืองท่า':'')+'</div>'+
 silk.map(([name,cost,c,s],i)=>'<div class="card"><b style="background:'+c+';color:#ffde89;padding:4px 8px;border:1px solid #ffde89">'+s+'</b>　'+name+
 (owned(i)?button(G.flag196===i?'✓ กำลังใช้ • เก็บธง':'ชักธงขึ้นเสา','equip('+i+')'):'<p>'+cost.toLocaleString()+' พดด้วง</p>'+(port()?(G.silver>=cost?button('เลือกซื้อ','ask('+i+')'):'ขาดอีก '+(cost-G.silver).toLocaleString()+' พดด้วง'):''))+'</div>').join(''))
}
function ask(i){
 if(!Number.isInteger(i)||!silk[i]||owned(i)||!port()||B)return;
 let [name,cost]=silk[i];
 openModal('ยืนยันการซื้อ','<div class="card">'+name+' • '+cost.toLocaleString()+' พดด้วง<br>เงินหลังซื้อ '+(G.silver-cost).toLocaleString()+' พดด้วง</div>'+button('ซื้อและชักธงขึ้นเสา','buy('+i+')')+button('ยกเลิก','shop()'))
}
function change(i,buying){
 if(!G||B||!Number.isInteger(i)||!silk[i])return;
 let prev=G.flags196,flag=G.flag196,cash=G.silver;
 if(buying){
  if(!port()||owned(i)||!Number.isFinite(cash)||cash<silk[i][1])return;
  G.flags196=silk.map((_,j)=>j).filter(j=>owned(j)||j===i);
  G.silver-=silk[i][1]
 }else if(!owned(i))return;
 G.flag196=!buying&&flag===i?-1:i;
 if(!saveGame(true)){G.flags196=prev;G.flag196=flag;G.silver=cash;showToast('บันทึกไม่ได้ ยกเลิกรายการแล้ว')}
 updateHUD();shop()
}
function flag(){
 const i=G.flag196;if(!owned(i))return;
 const [,,color,symbol]=silk[i];
 ctx.save();ctx.translate(0,-22);ctx.fillStyle='#543426';ctx.fillRect(-1,-23,2,24);
 ctx.translate(0,-23);if(window.World193?.quality&&!reduce.matches)ctx.transform(1,.07*Math.sin(animT*3),0,1,0,0);
 ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(25,0);ctx.lineTo(20,7);ctx.lineTo(25,15);ctx.lineTo(0,15);ctx.closePath();
 ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#ffdd89';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='#fff0ac';ctx.textAlign='center';ctx.font='bold 13px sans-serif';ctx.fillText(symbol,10,12);ctx.restore()
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const names={'sea':'อ่าวอโยธยา',sea_andaman:'ทะเลอันดามัน',sea_himmapan:'ทะเลหิมพานต์'};
function chart(){
 window.refreshSea196?.();
 const used=o=>!!G.seaSpotsClaimed?.[o.id];
 const list=window.SEA_EXPLORE_SPOTS||[],notes=G.southIslandState?.chart192;
 const done=o=>!!G.seaSpotsClaimed?.[o.id]||(Array.isArray(notes)&&notes.includes(o.id));
 const s=G.scene,here=names[s],x=Math.round(G.pos.x),y=Math.round(G.pos.y);
 const routes={sea:[[13,'sea_andaman'],[8,'sea_himmapan']],sea_andaman:[[14,'sea'],[8,'sea_himmapan']],sea_himmapan:[[9,'sea'],[15,'sea_andaman']]};
 const maps={sea:SEA_MAP,sea_andaman:SEA_ANDAMAN_MAP,sea_himmapan:SEA_HIMMAPAN_MAP};
 const pos=(a,b)=>' ('+a+', '+b+')';
 const left=list.filter(o=>!done(o));
 let html='<div class="card">'+(here?'เรืออยู่ที่ '+here+pos(x,y):'ขึ้นเรือที่เมืองท่าเพื่อออกสำรวจ')+'<br>สำรวจแล้ว '+(list.length-left.length)+' / '+list.length+' • '+(left.length?'เหลือ '+left.length+' จุด':'ครบทุกจุด')+'</div>';
 html+='<p style="color:#9ce4bd">ฤดูนี้ยังสำรวจได้ '+list.filter(o=>!used(o)).length+' / '+list.length+' จุด</p>';
 if(here){
  const targets=list.filter(o=>o.scene===s&&!used(o)).map(o=>({...o,path:findPath(x,y,o.x,o.y)}))
   .filter(o=>Array.isArray(o.path)).sort((a,b)=>Number(done(a))-Number(done(b))||a.path.length-b.path.length);
  const t=targets[0];
  if(t){
   const steps=[];
   for(const {dx,dy} of t.path){
    const dir=dx>0?'ตะวันออก':dx<0?'ตะวันตก':dy>0?'ใต้':'เหนือ';
    const last=steps[steps.length-1];
    if(last&&last.dir===dir)last.count++;else steps.push({dir,count:1})
   }
   html+='<div class="card"><b style="color:#ffda86">'+(done(t)?'กลับไปสำรวจ':'จุดใหม่')+' • '+t.name+pos(t.x,t.y)+'</b><p>'+
    (steps.length?'ระยะทาง '+t.path.length+' ช่อง<br>'+steps.map(o=>o.dir+' '+o.count).join(' → '):'ถึงจุดสำรวจแล้ว')+'</p><small>เส้นทางจากตำแหน่งปัจจุบัน คำนวณใหม่เมื่อเปิดสมุด</small></div>'
  }else if(list.some(o=>o.scene===s&&!used(o)))html+='<p>ยังหาเส้นทางไม่ได้ ลองขยับเรือแล้วเปิดสมุดอีกครั้ง</p>';
  else html+='<p>สำรวจน่านน้ำนี้ครบแล้วในฤดูปัจจุบัน</p>'
 }
 for(let k of Object.keys(names).sort((a,b)=>Number(b===s)-Number(a===s))){
  html+='<div class="card"><strong style="color:#ffda86">'+(s===k?'⚓ ':'')+names[k]+'</strong>';
  for(let [tile,to] of routes[k]){
   const row=maps[k].findIndex(r=>r.includes(tile));
   if(row>=0)html+='<p>↗ ไป'+names[to]+pos(maps[k][row].indexOf(tile),row)+'</p>'
  }
  if(k==='sea_himmapan')html+='<p>เกาะเหนือ (5, 4) • เกาะใต้ (6, 20)</p>';
  for(let o of list.filter(o=>o.scene===k))html+='<p style="color:'+(done(o)?'#9ce4bd':'#ffdb92')+'">'+(done(o)?'✓ ':'○ ')+o.name+pos(o.x,o.y)+(used(o)?' • ใช้สิทธิ์แล้ว':done(o)?' • สำรวจซ้ำได้':' • ยังไม่เคยไป')+'</p>';
  html+='</div>'
 }
 openModal('เส้นทางสามทะเล',html+(G.worldMapUnlocked?button('ดูแผนที่โลก','map()'):''))
}
const rules=['เกราะลมลดความเสียหาย 55% สองครั้งแรก ใช้ท่าเบาเปิดทาง','องครักษ์แต่ละตัวที่ยังอยู่ช่วยลดความเสียหาย 25%','กายภาพเบาลง 40% เลือกใช้ท่าธาตุ','เหนือครึ่งหลอดให้สลับผู้โจมตี ตั้งแต่ครึ่งหลอดลงมาให้ตีธาตุแพ้ทาง มิฉะนั้นเบาลง 60%','ตราผนึก 3 ชั้น ลดความเสียหาย 75% ตีธาตุแพ้ทางลบ 2 ชั้น ท่าอื่นลบ 1 ชั้น เมื่อ HP ลดถึงครึ่งจะตั้งผนึกอีกครั้ง'];
function ready(lv,f=0){
 const team=[G.hero,...(G.party||[])].filter(Boolean),bad=[];
 if(lv-G.hero.lv>=5)bad.push('ศัตรูสูงกว่า '+(lv-G.hero.lv)+' เลเวล ลองฝึกเพิ่ม');
 const hurt=team.filter(t=>t.hp<=0||t.hp<t.maxHp*.5).length;
 if(hurt)bad.push('HP ต่ำหรือหมดแรง '+hurt+' คน/ตัว ควรแวะวัด');
 if(!G.party?.length)bad.push('นำสัตว์คู่ใจเข้าทีมก่อน');
 else if(team.length<3&&lv>=35)bad.push('ทีมยังไม่ครบ 3 ลองเพิ่มสัตว์คู่ใจ');
 if(G.hero.mp<G.hero.maxMp*.2)bad.push('MP เหลือน้อย');
 return '<div class="ready196" style="line-height:1.5;font-size:13px;padding:8px 0;color:'+(bad.length?'#ffc480':'#92e8c5')+'">'+(bad.length?'⚠ '+bad.join(' • '):'✓ ไม่พบคำเตือนเรื่องระดับและพลังทีม')+(f?'<div style="color:#ddd1ff">กลยุทธ์ • '+rules[f-1]+'</div>':'')+'</div>'
}
function guard(a,t,res,elem,weak){
 const f=Number(/^e_kailash_([1-5])$/.exec(t.id)?.[1]);if(!f||res.dmg<=0||t.side!=='enemy')return;
 const n=t.ward196??(f===1?2:3),half=Math.floor(t.maxHp/2);
 let mult=1;
 if(f===1&&n>0){mult=.45;t.ward196=n-1}
 if(f===2)mult=1-.25*Math.min(2,(B?.enemies||[]).filter(u=>u!==t&&u.hp>0).length);
 if(f===3&&(!elem||elem==='กายภาพ'))mult=.6;
 if(f===4){
  if(t.hp>half?t.prev196===a.id:!weak)mult=.4;
  t.prev196=a.id
 }
 if(f===5&&n>0){mult=.25;t.ward196=Math.max(0,n-(weak?2:1))}
 res.dmg=Math.max(1,Math.round(res.dmg*mult));
 if(f===5&&!t.second196&&t.hp>half&&t.hp-res.dmg<=half){
  res.dmg=t.hp-half;t.second196=true;t.ward196=3;spawnFloat(t.id,'ผนึกฟื้น 3 ชั้น','#ffdf87')
 }else if(mult<1)spawnFloat(t.id,'🛡 −'+Math.round(100*(1-mult))+'%','#b8dfff')
}
function status(t){
 switch(t.id){
 case 'e_kailash_1':return 'เกราะลม '+(t.ward196??2);
 case 'e_kailash_2':return 'องครักษ์ '+(B?.enemies||[]).filter(u=>u!==t&&u.hp>0).length;
 case 'e_kailash_3':return 'ต้านกายภาพ';
 case 'e_kailash_4':return t.hp>Math.floor(t.maxHp/2)?'สลับผู้โจมตี':'ใช้ธาตุแพ้ทาง';
 case 'e_kailash_5':return 'ผนึก '+(t.ward196??3)+'/3';
 default:return ''
 }
}
return {links,chart,shop,ask,flag,ready,guard,status,buy:i=>change(i,true),equip:i=>change(i,false),map:()=>openWorldMapModal()}
})();
