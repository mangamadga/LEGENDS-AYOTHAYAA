// World light pass. Coordinates in CSS pixels. Never consumes gameplay RNG.
window.World193=(()=>{
'use strict';
const key='ayothaya.graphics193', reduced=matchMedia('(prefers-reduced-motion: reduce)');
let q=reduced.matches||navigator.deviceMemory<=4?0:1;
try{let v=localStorage.getItem(key);if(/^[012]$/.test(v))q=Number(v)}catch(_){}
function menu(){
 return '<section class="card" id="graphics193"><strong>กราฟิกแผนที่และการต่อสู้ · v196.1</strong><div style="display:flex;gap:5px;margin:8px 0">'+
 ['ประหยัด','สมดุล','สวยงาม'].map((s,i)=>'<button type="button" style="flex:1;min-width:0;padding:5px 1px;min-height:44px;font-size:13px" class="btn-'+(q===i?'primary':'secondary')+'" aria-pressed="'+(q===i)+'" onclick="World193.select('+i+')">'+(q===i?'✓ ':'')+s+'</button>').join('')+
 '</div><small>'+['ลดความละเอียดและละอองแสง','แสงเงาและคลื่นเคลื่อนไหว','แสงเต็มรูปแบบและรายละเอียดสูง'][q]+' · เป้าหมาย '+[30,45,60][q]+' FPS ขณะเดิน</small></section>'
}
function select(i){
 q=i;window.Cinema195?.refresh();document.documentElement.dataset.fx194=q;try{localStorage.setItem(key,String(q))}catch(_){}
 resizeCanvas();
 const el=document.getElementById('graphics193');
 if(el){el.outerHTML=menu();document.querySelectorAll('#graphics193 button')[q].focus()}
}
// Silk, sky light, penumbra, pattern.
const towns={
 ayothaya:['9e2533','ffce63','281437',0],chanthabun:['126657','ffae87','123948',1],
 marid:['204081','ffc582','112949',2],tenasserim:['924720','ffb558','381c39',3],
 nakhon:['833157','ffdfa0','183738',0],songkhla:['126078','ffe997','082d55',2],
 thalang:['227c68','6effef','0a3053',1],pattani:['673977','ffc798','221541',3],
 malacca:['aa3722','ff9149','312046',2],kanchanaburi:['416633','cff592','0f352d',3],
 phitsanulok:['284580','ffd384','2d1b48',0],sukhothai:['a64b50','ffb8bc','361837',1],
 chiangmai:['923367','ffc5da','232253',3],laplae:['55328f','c190ff','180f40',1]
};
const seas={sea:['fff190','073663'],sea_andaman:['65ffe3','052b4c'],sea_himmapan:['bfaaff','171347']};
const woods=[['fff7ac','073321'],['aaffcf','0d3243'],['ffb468','34183c'],['c2caff','181746']];
const tau=Math.PI*2,sin=Math.sin;
function oval(x,y,a,b,color,rot=0){
 ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,a,b,rot,0,tau);ctx.fill()
}
function halo(x,y,r,color){
 const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
}
function standard(x,y,p,t,lantern){
 ctx.save();ctx.translate(Math.round(x),Math.round(y));
 oval(7,1,12,3,'#20112366',.2);
 ctx.fillStyle='#512d21';ctx.fillRect(-2,-43,4,44);
 ctx.fillStyle='#e5a552';ctx.fillRect(-2,-43,1,43);ctx.fillRect(-5,-3,10,3);
 ctx.fillStyle='#ffdf83';ctx.fillRect(-1,-48,2,6);ctx.fillRect(-3,-45,6,3);
 if(lantern){
 halo(0,-35,29+sin(t*2), '#ffb334a8');
 oval(0,-34,7,9,'#ad3423');oval(0,-34,5,8,'#ff982c');oval(0,-34,2,7,'#fff69f');
 ctx.fillStyle='#683020';ctx.fillRect(-5,-44,10,3);ctx.fillRect(-5,-27,10,3);
 ctx.fillStyle='#ffc25a';ctx.fillRect(-1,-24,2,6)
 }else{
 ctx.fillStyle='#f4c569';ctx.fillRect(-4,-41,21,2);
 ctx.translate(8,-39);ctx.transform(1,0,.09*sin(t*2+x),1,0,0);
 ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(6,0);ctx.lineTo(6,21);ctx.lineTo(0,27);ctx.lineTo(-6,21);ctx.closePath();
 ctx.fillStyle='#'+p[0];ctx.fill();ctx.strokeStyle='#ffcf6d';ctx.lineWidth=1;ctx.stroke();
 ctx.fillStyle='#ffdc82';ctx.fillRect(-5,2,10,1);ctx.fillRect(-5,18,10,1);
 ctx.translate(0,11);
 for(let i=0;i<4;i++){
 if(p[3]===0)ctx.fillRect(-1,-6,2,5);
 if(p[3]===1)oval(0,-3,1.6,3,'#fff0ac');
 if(p[3]===2){ctx.fillRect(-1,-5,2,2);ctx.fillRect(1,-3,2,2)}
 if(p[3]===3){ctx.rotate(Math.PI/4);ctx.fillRect(-1,-5,2,5);ctx.rotate(-Math.PI/4)}
 ctx.rotate(Math.PI/2)}
 }
 ctx.restore()
}
function water(m,c,w,h,t,light){
 const {tw,th,ox,oy}=c;
 for(let j=Math.max(0,Math.floor(-oy/th));j<m.length&&j*th+oy<h;j++)
 for(let i=Math.max(0,Math.floor(-ox/tw));i<m[j].length&&i*tw+ox<w;i++){
 const a=m[j][i];if(!a||a>3)continue;
 let n=i*131+j*71+i*j*13,x=i*tw+ox,y=j*th+oy,b=sin(n+t*2);
 ctx.fillStyle='#'+light+'90';
 let u=x+tw*(.22+(n%55)/100)+b*3,v=y+th*(.25+(n%43)/100);
 ctx.fillRect(u,v,5+b*4,1.4);
 if(q){ctx.fillStyle='#ffffff85';ctx.fillRect(u-4,v+3,4,1);if(b>.83){ctx.fillRect(u+3,v-4,1,9);ctx.fillRect(u,v,7,1)}}
 if(!q)continue;
 if(q===2 && n%4===0){
  ctx.beginPath();ctx.moveTo(u-11,v+9);
  ctx.quadraticCurveTo(u-6,v+6+b*2,u,v+9);ctx.quadraticCurveTo(u+6,v+12-b*2,u+12,v+9);
  ctx.strokeStyle='#'+light+'80';ctx.lineWidth=1.4;ctx.stroke()
 }
 for(let d=0;d<4;d++){
 let dx=[0,1,0,-1][d],dy=[-1,0,1,0][d];
 if(m[j+dy]?.[i+dx]!==0)continue;
 ctx.save();ctx.translate(x+tw/2,y+th/2);ctx.rotate(d*Math.PI/2);
 let len=d%2?th:tw,top=-(d%2?tw:th)/2;
 ctx.fillStyle='#85ffef44';ctx.fillRect(-len/2,top,len,6+b*2);
 ctx.fillStyle='#e3fffdc4';
 for(let k=0;k<len;k+=4)ctx.fillRect(k-len/2,top+4+2*sin(k*.27+t*2+n),4,1.6);
 ctx.restore()
 }
 }
}
function paint(c,w,h){
 const s=G.scene,id=s.slice(5),p=s.startsWith('town_')&&towns[id],sea=seas[s],forest=s.startsWith('forest_'),south=s==='island_himmapan_south',north=s==='island_himmapan';
 if(!p&&!sea&&!forest&&!south&&!north)return;
 const k=Number(s.slice(7))||0, [light,dark]=p?[p[1],p[2]]:sea|| (north?['ff742b','381032']:south?['68ffdd','032c48']:woods[({8:2,9:1,10:3})[k]??k%4]);
 const t=reduced.matches?0:performance.now()*.001;
 ctx.save();
 try{
 let g=ctx.createLinearGradient(0,0,w*.75,h);
 g.addColorStop(0,'#'+light+(north?'98':'65'));g.addColorStop(.51,'#'+light+'07');g.addColorStop(1,'#'+dark+'80');
 ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 if(q){
 let r=Math.hypot(w,h)*.53;
 g=ctx.createRadialGradient(w*.5,h*.45,r*.4,w*.5,h*.45,r);
 g.addColorStop(0,'#'+dark+'00');g.addColorStop(1,'#'+dark+'62');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 }
 if(sea)water(s==='sea'?SEA_MAP:s==='sea_andaman'?SEA_ANDAMAN_MAP:SEA_HIMMAPAN_MAP,c,w,h,t,light);
 if(p){
 for(const a of getTownPOIs(id)){
 if(!['palace','temple','pier','market','forest_gate','noble'].includes(a.id))continue;
 let x=c.ox+a.tx*c.tw,y=c.oy+a.ty*c.th;
 if(x< -90||x>w+90||y<0||y>h+64)continue;
 let side=x<45?1:-1;
 standard(x+side*46,y+6,p,t,['temple','market'].includes(a.id));
 if(a.id==='palace'&&x>45&&x<w-45)standard(x+46,y+6,p,t,true)
 }
 }
 if(forest||south||id==='chiangmai'||id==='laplae'){
 let beam=ctx.createLinearGradient(0,0,0,h*.85);
 beam.addColorStop(0,'#'+light+'58');beam.addColorStop(1,'#'+light+'00');ctx.fillStyle=beam;
 for(let i=0;i<2+q;i++){
 const x=w*(.2+i*.28)+c.ox*.08+sin(t*.45+i)*8;
 ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+8+i*3,0);ctx.lineTo(x-h*.32+56,h);ctx.lineTo(x-h*.32-35,h);ctx.fill()
 }
 }
 if(forest){
 for(let j=0;j<6+q*6;j++){
 let x=((j*173+c.ox*.32)%(w+120)+w+120)%(w+120)-60,y=(j*93+31)%h;
 for(let i=0;i<5;i++)oval(x+sin(i*4)*25+sin(t+j)*3,y+sin(i*3)*28,19,8,'#031f301b',i)
 }
 }
 if(forest&&q){
 // Long leaves on the near canopy, outside the central path.
 for(let side=0;side<2;side++)for(let j=0;j<q+1;j++){
 ctx.save();ctx.translate(side?w:0,(j+.42)*h/(q+1)+sin(k+j)*24+c.oy*.07);
 ctx.scale(side?-1:1,1);ctx.rotate(.18*sin(j+t*.6));
 for(let i=0;i<6;i++){
 ctx.rotate(.32);let length=24+10*sin(j+i+k);
 ctx.fillStyle=i%2?'#0c422ec2':'#134338cf';
 ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(length*.45,-10,length,0);ctx.quadraticCurveTo(length*.55,9,0,0);ctx.fill();
 ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(length*.85,-1);ctx.strokeStyle='#acd75377';ctx.lineWidth=1;ctx.stroke()
 }
 ctx.restore()
 }
 }
 if(north||south){
 const x=c.ox+(north?8.5:12.5)*c.tw,y=c.oy+(north?11.5:4.5)*c.th;
 halo(x,y,112+sin(t)*8,'#'+light+'aa');
 ctx.strokeStyle='#'+light+'ae';ctx.lineWidth=1.5;
 for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(x,y,40+i*11,16+i*4,0,t*.4+i*2,t*.4+i*2+4);ctx.stroke()}
 }
 if(!sea&&(!p||id==='laplae'||id==='chiangmai'||id==='sukhothai')){
 const rise=north||south||id==='laplae';
 for(let j=0;j<5+q*10;j++){
 let x=(j*157+sin(j+t)*14+w+c.ox*.15)%(w+20),y=((j*79+(rise?-1:1)*t*(14+j%8)+c.oy*.22)%h+h)%h;
 if(rise){if(q===2&&j%2)halo(x,y,10,'#'+light+'99');
 oval(x,y,1.6,north?3.5:1.6,north?'#ffba55':'#f7ffd6',.36);
 if(south&&q){ctx.beginPath();ctx.arc(x,y,3+j%3,0,tau);ctx.strokeStyle='#bcfff89e';ctx.lineWidth=1;ctx.stroke()}
 }else oval(x,y,3.8,1.6,p?'#ffcee0':'#d3eb73',sin(j+t)*2)
 }
 }
 }finally{ctx.restore()}
}
return {menu,select,paint,get quality(){return q},get dpr(){return [1,1.25,1.5][q]},get fps(){return [30,45,60][q]}};
})();
