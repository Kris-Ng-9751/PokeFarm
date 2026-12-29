/* 我的宝可梦牧场 · 招式特效（六）：冰、恶、钢、妖精、格斗、电、火系等
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('32-movefx-f#1',function(){
/* ===== 第十三阶段 · 毒系结束 ===== */
/* ===== 第十三阶段 · 冰系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const IC=PAL.冰;                                             /* 描边 / 暗 / 亮 / 白（冰蓝） */
 const SNOW=['#6a84a8','#d8e8f8','#ffffff','#ffffff'];        /* 雪 */
 const AUR=['#203a58','#58e0c0','#f0a0e8','#ffffff'];         /* 极光 */
 const HZ=['#0a0a14','#2a2a3a','#50506a','#9090a8'];          /* 黑雾 */
 const VOLT=['#3a3000','#e0c010','#fff070','#ffffff'];        /* 冰冻伏特：电 */
 const BURN=['#0a2050','#3080f0','#a0e0ff','#ffffff'];        /* 极寒冷焰：白蓝的火 */
 const fl=t=>(t/33|0)%2;
 Object.assign(SPR,{
  flake:['...w...','.w.w.w.','..www..','wwwbwww','..www..','.w.w.w.','...w...'],
  icic:['kkkkk','kwbak','kwbak','.kbk.','.kbk.','.kak.','..k..','..k..'],
  fangI:['k.....k','kk...kk','kwk.kwk','kbk.kbk','.kb.bk.','.kk.kk.','..k.k..']
 });
 function dim(c,t,a,b,lv=.35,col='10,26,50'){ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/165), fo=Math.min(1,(b-t)/200), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); }
 /* 冰块：把对手包在一块半透明的冰里 */
 function iceBlock(c,x,y,w,h,q,P=IC){ if(q<=0) return; const hh=h*Math.min(1,q), y0=y+h/2-hh; c.g.save(); c.g.globalAlpha=.45; c.r(x-w/2,y0,w,hh,P[2]); c.g.globalAlpha=1; c.g.restore(); c.r(x-w/2-2,y0,2,hh,P[0]); c.r(x+w/2,y0,2,hh,P[0]); c.r(x-w/2,y0-2,w,2,P[0]); c.r(x-w/2,y+h/2,w,2,P[0]); c.r(x-w/2,y0,w,2,P[3]); c.line(x-w/2+6,y0+6,x-w/2+6+w*.25,y0+6+hh*.25,2,P[3]); c.line(x+w/2-8,y0+hh*.6,x+w/2-4,y0+hh*.75,2,P[3]); }
 /* 冰晶碎片一圈炸开 */
 function shards(c,x,y,t,t0,n,R,P,sc=2){ const q=(t-t0)/500; if(q<0||q>1) return; for(let i=0;i<n;i++){ const a=i/n*6.283+.3, r=6+q*R; c.spr('shard',x+Math.cos(a)*r,y+Math.sin(a)*r*.8+q*q*20,P,sc); } }
 /* 冰锥：(x,y) 为尖端，朝向 a */
 function icicle(c,x,y,a,L,W,P){ const bx=x-Math.cos(a)*L, by=y-Math.sin(a)*L, nx=-Math.sin(a)*W, ny=Math.cos(a)*W; c.tri(bx+nx,by+ny,bx-nx,by-ny,x,y,P[0]); c.tri(bx+nx*.7,by+ny*.7,bx-nx*.7,by-ny*.7,x-Math.cos(a)*2,y-Math.sin(a)*2,P[1]); c.tri(bx+nx*.6,by+ny*.6,bx,by,x-Math.cos(a)*4,y-Math.sin(a)*4,P[2]); c.line(bx+nx*.4,by+ny*.4,x-Math.cos(a)*L*.3,y-Math.sin(a)*L*.3,1,P[3]); }
 /* 冻住的白霜：在对手身上一闪一闪 */
 function frost(c,t,t0,t1,x,y,w,h){ if(t<t0||t>t1||(t>t1-150&&fl(t))) return; for(let i=0;i<6;i++){ const a=i*1.05+.4; c.spr('flake',x+Math.cos(a)*w*.4,y+Math.sin(a)*h*.35,SNOW,fl(t+i*33)?2:1.5); } }
 function slash(c,x0,y0,x1,y1,q,P,w=8){ const xe=x0+(x1-x0)*q, ye=y0+(y1-y0)*q; c.line(x0,y0,xe,ye,w,P[0]); c.line(x0,y0,xe,ye,w-3,P[1]); c.line(x0,y0,xe,ye,Math.max(1,w-6),P[2]); c.line(x0+1,y0,xe+1,ye,1,P[3]); }
 /* 横扫的雪线 */
 function snowfall(c,t,ps,cw,ch,d,P,ang=.4){ ps.forEach(p=>{ const q=((t-p.d)*p.sp/900); if(q<0||q>1) return; const x=d>0?-30+q*(cw+60):cw+30-q*(cw+60), y=p.y+q*ang*ch*.3; c.line(x,y,x-d*p.l,y-ang*p.l*.5,p.w,P[p.c]); }); }
 const A={};

 /* 冰冻拳：拳头裹上冰，一拳打下去冰晶四散 */
 A[8]={hit:500,total:1200,f:c=>{ const {fx,fy,tx,ty,tw,th,ux,uy}=c; return t=>{
   if(t>120&&t<560){ const q=ease(cl((t-120)/380)), x=fx+(tx-fx)*q-ux*20, y=fy+(ty-fy)*q-uy*20; c.spr('fist',x,y,IC,4,ux<0); for(let i=0;i<4;i++){ const a=t/60+i*1.57; c.spr('shard',x+Math.cos(a)*18,y+Math.sin(a)*14,IC,1.5); } }
   impact(c,tx,ty,IC,t,500,1.4); shards(c,tx,ty,t,520,8,tw*.6,IC,2); frost(c,t,700,1150,tx,ty,tw,th);
   c.once(500,t,()=>{ jolt(!c.fromMe,6,4,360); c.shake(); glow(!c.fromMe,IC[2],2,400); }); }; }};
 /* 白雾：一层白雾把出招者这边罩住 */
 A[54]={hit:600,total:1200,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1150&&!(t>1000&&fl(t))) for(let i=0;i<12;i++){ const g=cl((t-i*30)/400), a=i*.524+t/700, r=fw*.55*g; c.disc(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.6,10*g,SNOW[1]); c.disc(fx+Math.cos(a)*r-2,fy+Math.sin(a)*r*.6-2,6*g,SNOW[2]); }
   c.once(600,t,()=>glow(c.fromMe,SNOW[2],2,500)); }; }};
 /* 冰冻光束：一道冰蓝的光束，尖端带着冰晶，打中后把对手冻起来 */
 A[58]={hit:600,total:1400,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{ dim(c,t,0,1300,.35);
   if(t>100&&t<800){ const q=cl((t-100)/400), w=t>650?(800-t)/150:1, xe=fx+(tx-fx)*q, ye=fy+(ty-fy)*q; c.line(fx,fy,xe,ye,Math.max(1,12*w),IC[0]); c.line(fx,fy,xe,ye,Math.max(1,8*w),IC[1]); c.line(fx,fy,xe,ye,Math.max(1,4*w),IC[2]); c.line(fx,fy,xe,ye,1,IC[3]); for(let i=0;i<6;i++){ const p=((t/250)+i/6)%1*q, x=fx+(tx-fx)*p, y=fy+(ty-fy)*p; c.spr('flake',x+nx*Math.sin(p*20)*8,y+ny*Math.sin(p*20)*8,SNOW,1.5); } }
   iceBlock(c,tx,ty,tw*.9,th*.95,cl((t-600)/200)*(t<1200?1:cl((1350-t)/150)));
   impact(c,tx,ty,IC,t,600,1.4); shards(c,tx,ty,t,1150,8,tw*.7,IC,2);
   c.once(600,t,()=>{ jolt(!c.fromMe,4,3,260); glow(!c.fromMe,IC[2],3,600); }); }; }};
 /* 暴风雪：整个画面被斜着吹过的暴雪盖满 */
 A[59]={hit:800,total:1700,f:c=>{ const {cw,ch,tx,ty,tw,th}=c, d=c.fromMe?1:-1, ps=Array.from({length:80},(_,i)=>({y:ch*rr(-.2,.9),d:i*12,sp:rr(.8,1.4),l:rr(8,24),w:rr(1,3)|0,c:Math.random()<.5?1:2})); return t=>{ dim(c,t,0,1600,.45);
   snowfall(c,t,ps,cw,ch,d,SNOW,.5); for(let i=0;i<10;i++){ const q=((t/700)+i/10)%1; if(t<200||t>1500) continue; c.spr('flake',d>0?q*cw:cw-q*cw,ch*(.1+((i*37)%10)/12)+q*30,SNOW,2); }
   frost(c,t,800,1600,tx,ty,tw,th); for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),IC,t,800+k*180,.8);
   c.once(800,t,()=>{ jolt(!c.fromMe,4,14,900); glow(!c.fromMe,IC[2],3,700); }); }; }};
 /* 极光束：一道七彩的极光光束 */
 A[62]={hit:560,total:1350,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c, RB=['#ff8080','#ffd060','#80ff90','#60d0ff','#c080ff']; return t=>{ dim(c,t,0,1250,.4);
   if(t>100&&t<900){ const q=cl((t-100)/400), w=t>750?(900-t)/150:1, xe=fx+(tx-fx)*q, ye=fy+(ty-fy)*q; c.line(fx,fy,xe,ye,Math.max(1,16*w),AUR[0]); for(let i=0;i<5;i++){ const o=(i-2)*3*w; c.line(fx+nx*o,fy+ny*o,xe+nx*o,ye+ny*o,Math.max(1,3*w),RB[(i+(t/80|0))%5]); } c.line(fx,fy,xe,ye,1,'#fff'); for(let i=0;i<5;i++){ const p=((t/300)+i/5)%1*q; c.ring(fx+(tx-fx)*p,fy+(ty-fy)*p,8,RB[i],2); } }
   impact(c,tx,ty,AUR,t,560,1.3); impact(c,tx,ty,IC,t,800,1); c.once(560,t,()=>{ jolt(!c.fromMe,4,4,320); glow(!c.fromMe,AUR[1],2,500); }); }; }};
 /* 黑雾：一片黑雾漫过整个场地，把双方的能力变化都抹掉 */
 A[114]={hit:700,total:1500,f:c=>{ const {cw,ch,fx,fy,tx,ty}=c, ps=Array.from({length:20},()=>({x:rr(0,1)*cw,y:ch*rr(.2,.8),r:rr(14,28),d:rr(0,300)})); return t=>{
   ps.forEach(p=>{ const g=cl((t-p.d)/400), f=t>1100?cl((1450-t)/350):1; if(g<=0||f<=0) return; const r=p.r*g*f*.8, x=p.x+Math.sin(t/300+p.d)*10; c.g.save(); c.g.globalAlpha=.55; c.disc(x,p.y,r,HZ[1]); c.disc(x+r*.5,p.y+2,r*.7,HZ[1]); c.disc(x-r*.5,p.y+3,r*.6,HZ[1]); c.g.globalAlpha=.4; c.disc(x-2,p.y-3,r*.55,HZ[3]); c.g.restore(); });
   c.once(700,t,()=>{ glow(c.fromMe,HZ[3],2,400); glow(!c.fromMe,HZ[3],2,400); }); }; }};
 /* 细雪：一团小雪花吹到对手身上 */
 A[181]={hit:560,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c, ps=Array.from({length:24},()=>({o:rr(-1,1),d:rr(0,200)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-80-p.d)/420); if(q<=0||q>=1) return; const x=fx+(tx-fx)*q+nx*p.o*16*q, y=fy+(ty-fy)*q+ny*p.o*16*q; if(p.o>.3) c.spr('flake',x,y,SNOW,1.5); else c.dot(x,y,4,SNOW[2]); });
   impact(c,tx,ty,IC,t,560,1); frost(c,t,620,1200,tx,ty,tw,th); c.once(560,t,()=>jolt(!c.fromMe,4,4,300)); }; }};
 /* 冰冻之风：一阵带着冰晶的冷风横扫过去 */
 A[196]={hit:620,total:1350,f:c=>{ const {cw,ch,fy,ty,tx,tw,th}=c, d=c.fromMe?1:-1, ps=Array.from({length:30},(_,i)=>({y:Math.min(fy,ty)+rr(-.2,1.1)*Math.abs(fy-ty),d:i*18,sp:rr(.9,1.3),l:rr(20,40),w:2,c:Math.random()<.5?1:2})); return t=>{
   snowfall(c,t,ps,cw,ch,d,SNOW,.1); for(let i=0;i<8;i++){ const q=((t-100)/700+i/8)%1; if(t<100||t>1250) continue; c.spr('shard',d>0?q*cw:cw-q*cw,Math.min(fy,ty)+((i*37)%9)/9*Math.abs(fy-ty),IC,2); }
   frost(c,t,620,1300,tx,ty,tw,th); impact(c,tx,ty,IC,t,620,1); c.once(620,t,()=>jolt(!c.fromMe,4,6,400)); }; }};
 /* 冰雹：天上落下一颗颗冰雹，满场乱砸 */
 A[258]={hit:800,total:1800,self:1,f:c=>{ const {cw,ch}=c, hs=Array.from({length:30},(_,i)=>({x:rr(0,1)*cw,d:i*45,sp:rr(.9,1.3),gy:ch*rr(.45,.95)})); return t=>{ dim(c,t,0,1700,.35);
   hs.forEach(h=>{ const q=cl((t-h.d)*h.sp/500); if(q<=0) return; if(q<1){ const y=-10+(h.gy+10)*q, x=h.x-q*20; c.disc(x,y,7,IC[0]); c.disc(x,y,6,IC[1]); c.disc(x-1,y-1,4,IC[2]); c.dot(x-2,y-2,2,IC[3]); c.line(x+3,y-6,x+10,y-22,2,SNOW[1]); } else if(t<h.d+500/h.sp+200){ const k=(t-h.d-500/h.sp)/200; for(let i=0;i<4;i++){ const a=-Math.PI*(.15+i*.23); c.dot(h.x-20+Math.cos(a)*k*10,h.gy+Math.sin(a)*k*10,2,IC[2]); } } });
   c.once(800,t,()=>glow(c.fromMe,IC[2],1,300)); }; }};
 /* 冰球：变成一颗冰球滚过去撞 */
 A[301]={hit:520,total:1100,f:c=>{ const {fx,fy,fw,tx,ty,th,ux,uy}=c; return t=>{
   if(t<560){ const q=ease(cl((t-100)/440)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, a=t/40, r=fw*.2; c.disc(x,y,r+2,IC[0]); c.disc(x,y,r,IC[1]); c.disc(x-r*.25,y-r*.25,r*.6,IC[2]); for(let i=0;i<4;i++){ const aa=a+i*1.57; c.line(x,y,x+Math.cos(aa)*r,y+Math.sin(aa)*r,1,IC[3]); } for(let i=1;i<5;i++) c.spr('flake',x-ux*(r+i*10),y-uy*(r+i*10)+rr(-3,3),SNOW,1.2); }
   impact(c,tx,ty,IC,t,520,1.3); shards(c,tx,ty,t,540,8,c.tw*.6,IC,2); c.once(520,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 /* 绝对零度：画面变白，对手被巨大的冰块封住，再碎掉 */
 A[329]={hit:900,total:1700,f:c=>{ const {cw,ch,tx,ty,tw,th}=c; return t=>{ dim(c,t,0,1600,.55,'180,220,255');
   if(t<900) for(let i=0;i<16;i++){ const a=i*.393, q=cl(t/800), r=tw*1.5*(1-q)+tw*.5; c.spr('flake',tx+Math.cos(a+t/400)*r,ty+Math.sin(a+t/400)*r*.6,SNOW,2); }
   iceBlock(c,tx,ty,tw*1.1,th*1.1,cl((t-700)/250)*(t<1350?1:0));
   shards(c,tx,ty,t,1350,12,tw*.9,IC,2.5);
   const fq=(t-900)/33|0; if(fq>=0&&fq<6&&fq%2===0){ c.g.fillStyle=`rgba(230,245,255,${.7*(1-fq/6)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,IC,t,1350,1.6); c.once(900,t,()=>glow(!c.fromMe,IC[3],3,500)); c.once(1350,t,()=>{ jolt(!c.fromMe,6,6,400); c.shake(); }); }; }};
 /* 冰锥：好几根冰锥连发射过去 */
 A[333]={hit:400,total:1300,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c, a=Math.atan2(ty-fy,tx-fx); return t=>{
   for(let k=0;k<5;k++){ const s0=80+k*130, q=cl((t-s0)/260); if(t<s0||q>=1) continue; const o=((k*37)%5-2)*6, x=fx+(tx-fx)*q+nx*o, y=fy+(ty-fy)*q+ny*o; icicle(c,x,y,a,46,10,IC); impact(c,tx+nx*o,ty+ny*o,IC,t,s0+260,.7); c.once(s0+260,t,()=>jolt(!c.fromMe,3,2,160)); }
   shards(c,tx,ty,t,800,6,c.tw*.5,IC,1.5); }; }};
 /* 雪崩：大块的雪从上面砸到对手身上 */
 A[419]={hit:700,total:1500,f:c=>{ const {tx,ty,tw,th}=c, bl=Array.from({length:9},(_,i)=>({x:tx+rr(-1,1)*tw*.55,d:200+i*45,r:rr(8,16)})); return t=>{ dim(c,t,0,1400,.35);
   if(t<400){ const q=t/400; for(let i=0;i<6;i++) c.disc(tx+(i-2.5)*tw*.25,-5+q*20,12,SNOW[1]); }
   bl.forEach(b=>{ const q=cl((t-b.d)/350); if(q<=0) return; const y=-20+(ty+th*.2-(-20))*Math.min(1,q); if(q<1){ c.disc(b.x,y,b.r+1,SNOW[0]); c.disc(b.x,y,b.r,SNOW[1]); c.disc(b.x-b.r*.3,y-b.r*.3,b.r*.5,SNOW[2]); } });
   if(t>700&&t<1450&&!(t>1300&&fl(t))){ for(let i=0;i<7;i++){ const x=tx+(i-3)*tw*.16, h=14+Math.sin(i*1.7)*6; c.disc(x,ty+th*.45-h*.3,h,SNOW[1]); c.disc(x-3,ty+th*.45-h*.5,h*.5,SNOW[2]); } }
   impact(c,tx,ty,IC,t,700,1.5); c.once(700,t,()=>{ jolt(!c.fromMe,6,6,500); c.shake(); }); }; }};
 /* 冰砾：一块冰飞快地射过去，先制 */
 A[420]={hit:300,total:950,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t>40&&t<320){ const q=cl((t-40)/260), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.spr('shard',x,y,IC,4); for(let i=0;i<4;i++){ const o=(i-1.5)*5; c.line(x-ux*12+nx*o,y-uy*12+ny*o,x-ux*40+nx*o,y-uy*40+ny*o,2,i%2?IC[2]:IC[3]); } }
   impact(c,tx,ty,IC,t,300,1.1); shards(c,tx,ty,t,320,6,c.tw*.5,IC,1.5); c.once(300,t,()=>jolt(!c.fromMe,4,3,240)); }; }};
 /* 冰冻牙：冰做的大牙一口咬下去 */
 A[423]={hit:520,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>150&&t<760){ const q=ease(cl((t-150)/300)), gap=th*(.55-q*.4); c.g.save(); c.g.translate(tx,ty-gap); c.spr('fangI',0,0,IC,5); c.g.restore(); c.g.save(); c.g.translate(tx,ty+gap); c.g.scale(1,-1); c.spr('fangI',0,0,IC,5); c.g.restore(); }
   impact(c,tx,ty,IC,t,520,1.3); shards(c,tx,ty,t,540,8,tw*.6,IC,2); frost(c,t,700,1250,tx,ty,tw,th); c.once(520,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 /* 冰息：吐出一口冰冷的气息，必定击中要害 */
 A[524]={hit:600,total:1300,f:c=>{ const {fx,fy,fw,tx,ty,tw,th,ux,uy,nx,ny}=c; return t=>{
   for(let k=0;k<14;k++){ const s0=60+k*25, q=cl((t-s0)/480); if(q<=0||q>=1) continue; const sp=(k%5-2)*.12*q, x=fx+(tx-fx)*q+nx*sp*80, y=fy+(ty-fy)*q+ny*sp*80, r=4+q*10; c.disc(x,y,r,SNOW[1]); c.disc(x-2,y-2,r*.5,SNOW[2]); if(k%3===0) c.spr('flake',x,y,IC,1.5); }
   if(t>600&&t<900){ const k=fl(t)?1:.7; c.spr('star',tx+tw*.4,ty-th*.45,['#5a4300','#e0b000','#ffe840','#fff'],3*k); }
   impact(c,tx,ty,IC,t,600,1.4); frost(c,t,700,1250,tx,ty,tw,th); c.once(600,t,()=>{ jolt(!c.fromMe,6,4,360); c.shake(); }); }; }};
 /* 冰柱坠击：好几根巨大的冰柱从上面砸下来 */
 A[556]={hit:700,total:1450,f:c=>{ const {tx,ty,tw,th}=c, ic=[[-.4,0],[.35,80],[0,160],[-.15,240],[.2,300]]; return t=>{ dim(c,t,0,1350,.4);
   ic.forEach(([o,d],i)=>{ const q=ease(cl((t-250-d)/300)); if(t<250+d) { if(t>d){ c.spr('icic',tx+o*tw,8,IC,2); } return; } const x=tx+o*tw, y=-30+(ty+th*.2+30)*q; if(t<1350&&!(t>1200&&fl(t))) icicle(c,x,y,Math.PI/2,th*.7,9,IC); if(q>=1) c.once(550+d,t,()=>jolt(!c.fromMe,4,3,200)); });
   impact(c,tx,ty,IC,t,700,1.6); shards(c,tx,ty+th*.3,t,720,10,tw*.7,IC,2); c.once(700,t,()=>c.shake()); }; }};
 /* 冷冻干燥：一团冷气包住对手，水分被冻干，身上结霜 */
 A[573]={hit:620,total:1400,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<8;k++){ const s0=60+k*40, q=cl((t-s0)/420); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+Math.sin(k*2)*10*q, y=fy+(ty-fy)*q+Math.cos(k*2)*10*q; c.disc(x,y,6+q*6,SNOW[1]); c.spr('flake',x,y,IC,1.5); }
   if(t>500&&t<1350&&!(t>1200&&fl(t))){ const g=cl((t-500)/400); for(let j=0;j<4;j++) c.ring(tx,ty-th*.3+j*th*.22,tw*(.55-g*.15),j%2?IC[1]:IC[2],2,.3); for(let i=0;i<8;i++){ const a=i*.785+t/500; c.spr('shard',tx+Math.cos(a)*tw*.45,ty+Math.sin(a)*th*.4,IC,1.5); } }
   impact(c,tx,ty,IC,t,620,1.1); c.once(620,t,()=>{ jolt(!c.fromMe,4,4,300); glow(!c.fromMe,IC[3],3,600); }); }; }};
 /* 冰锤：拳头变成大冰锤从上往下砸 */
 A[665]={hit:620,total:1450,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>100&&t<700){ const q=t<450?ease(cl((t-100)/350))*.3:.3+ease(cl((t-450)/170))*.7, y=ty-th*1.3+th*1.0*q; c.spr('rock',tx,y,IC,6); c.spr('shard',tx-tw*.2,y-8,IC,2); c.spr('shard',tx+tw*.2,y-4,IC,2); if(t>450) for(let i=0;i<4;i++) c.line(tx-18+i*12,y-28-i%2*6,tx-18+i*12,y-44-i%2*6,2,SNOW[2]); }
   if(t>=620&&t<1100){ const q=(t-620)/480; c.ring(tx,ty+th*.45,tw*(.4+q*.5),IC[2],3,.3); }
   impact(c,tx,ty,IC,t,620,1.8); shards(c,tx,ty,t,640,10,tw*.8,IC,2.5); c.once(620,t,()=>{ jolt(!c.fromMe,8,5,480); c.shake(); }); }; }};
 /* 极光幕：出招者这边挂起一道飘动的极光帘幕 */
 A[694]={hit:800,total:1600,self:1,f:c=>{ const {fx,fy,fw,fh}=c, RB=['#80ffd0','#80d0ff','#d090ff','#ff90d0']; return t=>{ dim(c,t,0,1500,.35,'6,14,30');
   if(t<1500&&!(t>1350&&fl(t))){ const g=cl(t/500); c.g.save(); c.g.globalAlpha=.55; for(let i=0;i<16;i++){ const p=i/15, x=fx-fw*.55+p*fw*1.1, top=fy-fh*1.05+Math.sin(p*5+t/200)*5, h=fh*.55*g*(.7+Math.sin(p*8+t/150)*.3); c.r(x,top,fw*.07+1,h,RB[(i+(t/120|0))%4]); } c.g.restore(); for(let i=0;i<5;i++){ const q=((t/700)+i/5)%1; c.dot(fx-fw*.5+i*fw*.25,fy-fh*1.05+q*fh*.6,2,'#fff'); } }
   c.once(800,t,()=>glow(c.fromMe,AUR[1],2,500)); }; }};
 /* 冰冰霜冻：闪亮的冰晶在对手身上一颗颗绽开 */
 A[739]={hit:600,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, SP=['#4a6a90','#c0e8ff','#fff0ff','#ffffff']; return t=>{
   if(t<500){ const q=ease(cl(t/450)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*30; c.spr('flake',x,y,SP,3); for(let i=0;i<4;i++) c.dot(x+rr(-8,8),y+rr(-8,8),2,SP[3]); }
   for(let k=0;k<6;k++){ const s0=550+k*90, q=cl((t-s0)/400); if(q<=0||q>=1) continue; const x=tx+Math.cos(k*1.7)*tw*.35, y=ty+Math.sin(k*2.3)*th*.35, s=1+Math.sin(q*Math.PI)*2.5; c.spr('flake',x,y,SP,s); c.spr('star',x+8,y-8,['#5a4a00','#ffe060','#fff8c0','#fff'],1.5); }
   impact(c,tx,ty,IC,t,600,1.2); c.once(600,t,()=>{ jolt(!c.fromMe,4,4,300); glow(!c.fromMe,SP[2],3,600); }); }; }};
 /* 三旋击：转三圈踢三下，一下比一下狠 */
 A[813]={hit:300,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<3;k++){ const s0=150+k*300, q=cl((t-s0)/220); if(t<s0||t>s0+300) continue; const r=tw*(.4+k*.12); c.arc(tx,ty,r,q*6.28-1.6,q*6.28,IC[1],3+k); c.arc(tx,ty,r,q*6.28-.8,q*6.28,IC[2],2+k); c.spr('foot',tx+Math.cos(q*6.28)*r,ty+Math.sin(q*6.28)*r*.6,IC,2.5+k*.5); impact(c,tx,ty,IC,t,s0+200,.7+k*.35); shards(c,tx,ty,t,s0+200,4+k*2,tw*(.3+k*.15),IC,1.5); c.once(s0+200,t,()=>jolt(!c.fromMe,3+k*2,3,220)); }
   c.once(950,t,()=>c.shake()); }; }};
 /* 冰山风：大块的冰山被狂风卷着砸过去 */
 A[836]={hit:620,total:1450,f:c=>{ const {fx,fy,tx,ty,tw,th,cw,ch}=c, d=c.fromMe?1:-1, ps=Array.from({length:30},(_,i)=>({y:ch*rr(.1,.9),d:i*20,sp:rr(.8,1.2),l:rr(20,40),w:2,c:Math.random()<.5?1:2})); return t=>{ dim(c,t,0,1350,.4);
   snowfall(c,t,ps,cw,ch,d,SNOW,.15);
   for(let k=0;k<3;k++){ const s0=150+k*90, q=ease(cl((t-s0)/450)); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+(k-1)*10, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*(30+k*10), s=14+k*3; c.tri(x-s,y+s*.6,x+s,y+s*.6,x+s*.2,y-s,IC[0]); c.tri(x-s+3,y+s*.6-2,x+s-3,y+s*.6-2,x+s*.2,y-s+4,IC[1]); c.tri(x-s*.3,y+s*.4,x+s*.2,y+s*.4,x+s*.1,y-s*.5,IC[2]); }
   impact(c,tx,ty,IC,t,620,1.7); impact(c,tx,ty,IC,t,800,1); shards(c,tx,ty,t,640,10,tw*.8,IC,2.5); c.once(620,t,()=>{ jolt(!c.fromMe,7,5,440); c.shake(); }); }; }};
 /* 冰旋：像陀螺一样转着冲过去，冰片一路甩出来 */
 A[861]={hit:520,total:1200,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy}=c; return t=>{
   if(t<560){ const q=ease(cl((t-100)/440)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, a=t/25, r=fw*.3; c.ring(x,y,r,IC[0],5,.45); c.ring(x,y,r,IC[1],3,.45); for(let i=0;i<6;i++){ const aa=a+i*1.05; c.spr('shard',x+Math.cos(aa)*r,y+Math.sin(aa)*r*.45,IC,1.8); } c.tri(x-6,y,x+6,y,x,y+r*.8,IC[2]); }
   impact(c,tx,ty,IC,t,520,1.3); shards(c,tx,ty,t,540,8,c.tw*.6,IC,2); c.once(520,t,()=>{ jolt(!c.fromMe,4,8,480); c.shake(); }); }; }};
 /* 冷笑话：头上冒出一朵雪云，冷场冷到下起雪来 */
 A[881]={hit:600,total:1400,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1350&&!(t>1200&&fl(t))){ const g=cl(t/300), x=fx, y=fy-fh*.85; for(let i=0;i<5;i++){ c.disc(x+(i-2)*fw*.12,y+(i%2)*4,fw*.12*g+2,SNOW[0]); } for(let i=0;i<5;i++) c.disc(x+(i-2)*fw*.12,y+(i%2)*4-2,fw*.12*g,SNOW[1]); if(t>400) for(let i=0;i<8;i++){ const q=((t-400)/600+i/8)%1; c.spr('flake',x+(i-3.5)*fw*.08,y+10+q*fh*.9,SNOW,1.3); } }
   if(t>300&&t<1000){ const k=fl(t)?0:2; c.disc(fx+fw*.35,fy-fh*.5+k,4,'#80c0ff'); c.dot(fx+fw*.35,fy-fh*.52+k,2,'#fff'); }
   c.once(600,t,()=>glow(c.fromMe,SNOW[2],1,300)); }; }};
 /* 雪景：天上开始下雪，满场飘雪 */
 A[883]={hit:800,total:1800,self:1,f:c=>{ const {cw,ch}=c, ps=Array.from({length:50},(_,i)=>({x:rr(0,1)*cw,d:i*28,sp:rr(.6,1.1),s:rr(1,2.2)})); return t=>{ dim(c,t,0,1700,.3,'40,60,90');
   ps.forEach(p=>{ const q=(t-p.d)*p.sp/1200; if(q<0||q>1||t>1700) return; c.spr('flake',p.x+Math.sin(q*8+p.d)*10,-10+q*(ch+20),SNOW,p.s); });
   c.once(800,t,()=>glow(c.fromMe,SNOW[2],1,300)); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 冰封世界（酋雷姆）：寒气从脚下扩散，整片地面冻成冰，冰刺从对手脚下一排排冒出来 */
 A[549]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ dim(c,t,0,3400,.55,'10,30,60');
   if(t<1500){ const g=cl(t/1200); for(let k=0;k<3;k++) c.ring(fx,fy+fh*.45,fw*(.3+((t/600+k/3)%1)*.8),k%2?IC[1]:IC[2],2,.3); for(let i=0;i<12;i++){ const a=i*.524+t/300; c.spr('flake',fx+Math.cos(a)*fw*.6*g,fy+Math.sin(a)*fh*.45*g,SNOW,2); } }
   if(t>900&&t<3350&&!(t>3200&&fl(t))){ const q=ease(cl((t-900)/1000)); for(let k=0;k<12;k++){ const p=k/11*q, x=fx+(tx-fx)*p, y=fy+fh*.45+(ty+th*.5-fy-fh*.45)*p; c.ring(x,y,10+k*1.5,k%2?IC[1]:IC[2],2,.3); if(k%2) c.spr('shard',x,y-4,IC,1.5); } }
   for(let k=0;k<9;k++){ const s0=1900+k*50, x=tx+(k-4)*tw*.22, q=ease(cl((t-s0)/200)), f=t>3150?cl((3400-t)/250):1; if(q<=0||f<=0) continue; const h=th*(1.3-Math.abs(k-4)*.12)*q*f; icicle(c,x,ty+th*.55-h,-Math.PI/2,h,8+Math.abs(4-k)*-0.5+4,IC); }
   iceBlock(c,tx,ty,tw*1.05,th*1.05,cl((t-2300)/250)*(t<3000?1:0)); shards(c,tx,ty,t,3000,14,tw*1,IC,2.5);
   const fq=(t-2200)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(220,240,255,${.7*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,IC,t,2200,1.8); impact(c,tx,ty,IC,t,3000,1.4);
   c.once(100,t,()=>glow(c.fromMe,IC[2],5,1300)); c.once(2200,t,()=>{ jolt(!c.fromMe,6,10,800); c.shake(); }); c.once(3000,t,()=>{ jolt(!c.fromMe,8,4,400); c.shake(); }); }; }};
 /* 冰冻伏特（酋雷姆·黑）：凝出一块带电的巨大冰块，蓄满电后猛砸过去，冰电一起炸开 */
 A[553]={hit:2400,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ dim(c,t,0,3400,.6,'10,16,30');
   const bx=fx, by=fy-fh*.4;
   if(t<2100){ const g=ease(cl(t/1000)), s=fw*.26*g; c.tri(bx-s,by+s*.6,bx+s,by+s*.6,bx,by-s,IC[0]); c.tri(bx-s+3,by+s*.6-2,bx+s-3,by+s*.6-2,bx,by-s+4,IC[1]); c.tri(bx-s*.4,by+s*.4,bx+s*.2,by+s*.4,bx,by-s*.5,IC[2]);
     if(t>900) for(let i=0;i<4;i++){ const a=t/60+i*1.57, r=s*1.1; let px=bx, py=by; for(let j=1;j<=4;j++){ const nx2=bx+Math.cos(a+j*.3)*r*j/4+rr(-4,4), ny2=by+Math.sin(a+j*.3)*r*j/4+rr(-4,4); c.line(px,py,nx2,ny2,2,fl(t)?VOLT[2]:VOLT[3]); px=nx2; py=ny2; } }
     if(t>1600){ c.ring(bx,by,s*1.3+fl(t)*3,VOLT[2],2); } }
   if(t>=2050&&t<2420){ const q=ease(cl((t-2050)/350)), x=bx+(tx-bx)*q, y=by+(ty-by)*q, s=fw*.35; c.tri(x-s,y+s*.6,x+s,y+s*.6,x,y-s,IC[0]); c.tri(x-s+3,y+s*.6-2,x+s-3,y+s*.6-2,x,y-s+4,IC[1]); for(let i=0;i<3;i++){ c.line(x,y,x+rr(-s,s),y+rr(-s,s),2,VOLT[2]); } }
   if(t>2400&&t<3300) for(let i=0;i<8;i++){ const a=i*.785+t/200; let px=tx, py=ty; for(let j=1;j<=4;j++){ const r=tw*.8*j/4*cl((t-2400)/200), nx2=tx+Math.cos(a)*r+rr(-6,6), ny2=ty+Math.sin(a)*r*.7+rr(-6,6); c.line(px,py,nx2,ny2,2,fl(t+i*33)?VOLT[2]:VOLT[3]); px=nx2; py=ny2; } }
   shards(c,tx,ty,t,2420,14,tw*1.1,IC,2.5);
   const fq=(t-2400)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(255,255,200,${.7*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,VOLT,t,2400,2); impact(c,tx,ty,IC,t,2850,1.4);
   c.once(100,t,()=>glow(c.fromMe,IC[2],5,1300)); c.once(2400,t,()=>{ jolt(!c.fromMe,10,12,1000); c.shake(); }); c.once(2850,t,()=>c.shake()); }; }};
 /* 极寒冷焰（酋雷姆·白）：吐出白蓝色的冰焰，冰冷的火焰把对手整个吞没 */
 A[554]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch,ux,uy,nx,ny}=c; return t=>{ dim(c,t,0,3400,.6,'6,16,40');
   const mx=fx+ux*fw*.08, my=fy+uy*fw*.08-fh*.15;
   if(t<1500){ const g=cl(t/1200); window.G13.orb(c,mx,my,4+g*9,BURN); for(let i=0;i<10;i++){ const q=((t/500)+i/10)%1; c.spr('flame',mx+Math.cos(i*.63)*g*24,my+Math.sin(i*.63)*g*18-q*14,BURN,1.6); } }
   if(t>=1400&&t<2700){ const f=t>2500?(2700-t)/200:1; for(let k=0;k<30;k++){ const q=((t-1400)/450+k/30)%1; if((t-1400)/450<k/30) continue; const sp=(Math.sin(k*1.7))*q*.5, x=mx+(tx-mx)*q+nx*sp*tw, y=my+(ty-my)*q+ny*sp*tw, s=(1.5+q*2)*f; c.spr('flame',x,y,k%3?BURN:IC,s); } }
   if(t>=2200&&t<3350&&!(t>3200&&fl(t))){ for(let i=0;i<9;i++){ const x=tx+(i-4)*tw*.14, q=((t-2200)/400+i/9)%1, y=ty+th*.45-q*th*1.1; c.spr('flame',x,y,i%2?BURN:IC,2.6-q); } }
   const fq=(t-2200)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(210,235,255,${.7*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,BURN,t,2200,1.9); impact(c,tx,ty,IC,t,2900,1.3);
   c.once(100,t,()=>glow(c.fromMe,BURN[2],5,1300)); c.once(2200,t,()=>{ jolt(!c.fromMe,6,14,1100); glow(!c.fromMe,BURN[2],4,900); c.shake(); }); }; }};
 /* 雪矛（蕾冠王·白马）：天上出现一排巨大的冰枪，一起朝对手刺下来 */
 A[824]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, L=[[-.6,0],[-.3,60],[0,120],[.3,180],[.6,240]]; return t=>{ dim(c,t,0,3400,.55,'10,30,60');
   if(t<1200){ const g=cl(t/900); c.ring(fx,fy,fw*(.35+g*.1)+fl(t)*2,IC[1],3); for(let i=0;i<10;i++){ const a=i*.63+t/150; c.spr('flake',fx+Math.cos(a)*fw*.45,fy+Math.sin(a)*fh*.4,SNOW,1.8); } }
   L.forEach(([o,d])=>{ const ax=tx+o*tw*1.3, ay=ty-th*1.6; const g=cl((t-900-d)/400); if(t<900+d) return; const q=ease(cl((t-1900-d*.5)/300)); if(t>3300||(t>3150&&fl(t))) return; const x=ax+(tx+o*tw*.3-ax)*q, y=Math.max(14,ay)+(ty-Math.max(14,ay))*q, a=Math.atan2(ty-ay,tx+o*tw*.3-ax); c.g.save(); c.g.globalAlpha=Math.min(1,g*1.2); icicle(c,x,y,q>0?a:Math.PI/2,th*.9*g,10,IC); c.g.restore(); if(q<=0){ c.ring(x,y-th*.45*g,8+fl(t)*2,IC[3],1); } });
   if(t>2300&&t<3300){ for(let i=0;i<8;i++){ const a=i*.785+t/300; c.spr('shard',tx+Math.cos(a)*tw*.55,ty+Math.sin(a)*th*.45,IC,2.2); } }
   shards(c,tx,ty,t,2320,14,tw*1.1,IC,2.5);
   const fq=(t-2300)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(225,245,255,${.75*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,IC,t,2300,2); impact(c,tx,ty,IC,t,2800,1.4);
   c.once(100,t,()=>glow(c.fromMe,IC[2],5,1100)); c.once(2300,t,()=>{ jolt(!c.fromMe,10,12,1000); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};

 const done=[];
 Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]) return;
  FXF[id]=(h,f,t)=>gRun(h,f,t,a.total,a.f); FXDUR[id]={hit:a.hit,total:a.total};
  if(typeof FXSELF!=='undefined'){ if(a.self) FXSELF.add(id); else FXSELF.delete(id); }
  if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,MV[id][0]]); });
 window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type:'冰',count:done.length,ids:done}]);
 console.info('[像素招式特效·第十三阶段] 冰系',done.length,'个');
})();
/* ===== 第十三阶段 · 冰系结束 ===== */
/* ===== 第十三阶段 · 共用模板（Kris 2026-11-05）：钢/妖精/恶/格斗等批次共用的画法 ===== */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const fl=t=>(t/33|0)%2;
 Object.assign(SPR,{
  fangX:['k.....k','kk...kk','kwk.kwk','kbk.kbk','.kb.bk.','.kk.kk.','..k.k..'],
  gear:['..k.k..','.kbkbk.','kbbabbk','.ba.ab.','kbbabbk','.kbkbk.','..k.k..'],
  coin:['.kkkk.','kwbbak','kbwbak','kbbbak','kabaak','.kkkk.'],
  sparkle:['...w...','...w...','..wbw..','wwbabww','..wbw..','...w...','...w...'],
  flower:['.kk.kk.','kwbkbak','kbbabbk','.kawak.','kbbabbk','kabkbak','.kk.kk.'],
  sword:['....kk','...kwk','..kwk.','.kwk..','kkk...','.k....'],
  claw:['k..k..k','k..k..k','kb.kb.k','kb.kb.kb','.kb.kb.k','..k..k..'],
  shield:['kkkkkkk','kwbbbak','kbbwbak','kbbbbak','.kbbak.','..kak..','...k...'],
  eye:['..kkk..','.kwwwk.','kwwkwwk','kwkkkwk','kwwkwwk','.kwwwk.','..kkk..']
 });
 const L={};
 L.fl=fl;
 L.dim=(c,t,a,b,lv=.35,col='14,14,20')=>{ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/165), fo=Math.min(1,(b-t)/200), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); };
 L.flash=(c,t,t0,rgb,a=.7)=>{ const fq=(t-t0)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(${rgb},${a*(1-fq/8)})`; c.g.fillRect(0,0,c.cw,c.ch); } };
 L.orb=(c,x,y,r,P)=>{ c.disc(x,y,r+1,P[0]); c.disc(x,y,r,P[1]); c.disc(x-r*.2,y-r*.2,r*.65,P[2]); c.disc(x-r*.35,y-r*.35,Math.max(1,r*.3),P[3]); };
 L.slash=(c,x0,y0,x1,y1,q,P,w=8)=>{ const xe=x0+(x1-x0)*q, ye=y0+(y1-y0)*q; c.line(x0,y0,xe,ye,w,P[0]); c.line(x0,y0,xe,ye,w-3,P[1]); c.line(x0,y0,xe,ye,Math.max(1,w-6),P[2]); c.line(x0+1,y0,xe+1,ye,1,P[3]); };
 L.speed=(c,x,y,ux,uy,nx,ny,n,len,P)=>{ for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*6, b=x-ux*(14+i%2*8)+nx*o, d=y-uy*(14+i%2*8)+ny*o; c.line(b,d,b-ux*len,d-uy*len,2,i%2?P[2]:P[3]); } };
 L.beam=(c,t,t0,t1,x0,y0,x1,y1,P,W=12)=>{ if(t<t0||t>t1) return; const q=cl((t-t0)/250), w=t>t1-150?(t1-t)/150:1, xe=x0+(x1-x0)*q, ye=y0+(y1-y0)*q; c.line(x0,y0,xe,ye,Math.max(1,W*w),P[0]); c.line(x0,y0,xe,ye,Math.max(1,W*.7*w),P[1]); c.line(x0,y0,xe,ye,Math.max(1,W*.4*w),P[2]); c.line(x0,y0,xe,ye,Math.max(1,W*.15*w),P[3]); };
 L.charge=(c,t,t0,t1,x,y,R,P)=>{ if(t<t0||t>t1) return; const g=cl((t-t0)/(t1-t0)); for(let i=0;i<10;i++){ const a=i*.63+t/150, r=R*(1-((t/400+i/10)%1)); c.dot(x+Math.cos(a)*r,y+Math.sin(a)*r,3,i%2?P[2]:P[3]); } L.orb(c,x,y,3+g*R*.35,P); };
 L.bubbles=(c,t,t0,t1,x,y,w,h,P,n=6)=>{ if(t<t0||t>t1) return; for(let i=0;i<n;i++){ const q=((t-t0)/600+i/n)%1; c.ring(x+((i*37)%7-3)*w/7,y+h*.3-q*h*.9,3+q*3,q<.5?P[2]:P[1],2); } };
 /* 能力上升：光圈从脚下往上升，旁边冒上箭头 */
 L.up=(c,t,t0,x,y,w,h,P,n=3)=>{ for(let k=0;k<n;k++){ const q=cl((t-t0-k*150)/500); if(q<=0||q>=1) continue; c.ring(x,y+h*.45-q*h,w*.45,P[k%2?1:2],2,.3); } for(let i=0;i<4;i++){ const q=cl((t-t0-i*90)/600); if(q<=0||q>=1) continue; const ax=x+(i-1.5)*w*.28, ay=y+h*.3-q*h*.8; c.tri(ax-5,ay,ax+5,ay,ax,ay-8,P[2]); c.r(ax-2,ay,4,6,P[1]); } };
 /* 能力下降：箭头往下掉 */
 L.down=(c,t,t0,x,y,w,h,P)=>{ for(let i=0;i<4;i++){ const q=cl((t-t0-i*90)/600); if(q<=0||q>=1) continue; const ax=x+(i-1.5)*w*.28, ay=y-h*.4+q*h*.8; c.tri(ax-5,ay,ax+5,ay,ax,ay+8,P[1]); c.r(ax-2,ay-6,4,6,P[0]); } };
 /* 回复：绿色加号往上飘 */
 L.heal=(c,t,t0,x,y,w,h,n=7)=>{ for(let i=0;i<n;i++){ const q=cl((t-t0-i*70)/500); if(q<=0||q>=1) continue; c.spr('plus',x+((i*37)%7-3)*w*.12,y+h*.3-q*h*.8,['#1a5a1a','#60d060','#c0ffc0','#ffffff'],2); } };
 /* 拳头 / 脚：从出招者冲到对手 */
 L.hit=(c,t,t0,dur,spr,P,sc=4)=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; if(t<t0||t>t0+dur+120) return; const q=ease(cl((t-t0)/dur)), x=fx+(tx-fx)*q-ux*16, y=fy+(ty-fy)*q-uy*16; c.spr(spr,x,y,P,sc,ux<0); if(q<1) L.speed(c,x,y,ux,uy,nx,ny,4,22,P); };
 /* 抛射物 */
 L.shot=(c,t,t0,dur,P,r=8,arc=0,draw)=>{ const {fx,fy,tx,ty}=c; const q=cl((t-t0)/dur); if(t<t0||q>=1) return null; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*arc; if(draw) draw(x,y,q); else L.orb(c,x,y,r,P); return [x,y]; };
 /* 声波 / 冲击波：一道道弧线从出招者推向对手 */
 L.waves=(c,t,t0,n,gap,P,w=4)=>{ const {fx,fy,tx,ty,th,ux,uy}=c, a=Math.atan2(uy,ux); for(let k=0;k<n;k++){ const s0=t0+k*gap, q=cl((t-s0)/380); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=8+q*th*.35; c.arc(x,y,r,a-1,a+1,P[0],w+2); c.arc(x,y,r,a-.9,a+.9,k%2?P[1]:P[2],w); } };
 /* 护罩 */
 L.dome=(c,t,t0,t1,x,y,R,P)=>{ if(t<t0||t>t1||(t>t1-150&&fl(t))) return; const g=ease(cl((t-t0)/300)); c.ring(x,y,R*g,P[0],5,.95); c.ring(x,y,R*g,P[1],3,.95); c.ring(x,y,R*g-3,P[3],1,.95); const s=((t-t0)/4)%(R*2); c.arc(x,y,R*g-5,-2.4+s/R*.3,-1.6+s/R*.3,P[3],2); };
 /* 场地：整片地面铺开 */
 L.field=(c,t,t0,t1,P)=>{ if(t<t0||t>t1||(t>t1-150&&fl(t))) return; const {cw,ch,fy,fh,ty,th}=c, g=ease(cl((t-t0)/500)); c.g.save(); c.g.globalAlpha=.35; for(let i=0;i<3;i++) c.ring(cw/2,(fy+fh*.45+ty+th*.45)/2,cw*.55*g*(1-i*.15),P[1+i%2],4,.3); c.g.restore(); for(let i=0;i<10;i++){ const x=cw*((i*37)%10)/10, y=ch*(.4+((i*53)%10)/18)-((t/8+i*13)%30); c.dot(x,y,3,P[2+i%2]); } };
 /* 牙 */
 L.bite=(c,t,t0,P,sc=5)=>{ const {tx,ty,th}=c; if(t<t0||t>t0+600) return; const q=ease(cl((t-t0)/300)), gap=th*(.55-q*.4); c.g.save(); c.g.translate(tx,ty-gap); c.spr('fangX',0,0,P,sc); c.g.restore(); c.g.save(); c.g.translate(tx,ty+gap); c.g.scale(1,-1); c.spr('fangX',0,0,P,sc); c.g.restore(); };
 /* 冲撞：一团光裹住身体冲过去 */
 L.ram=(c,t,t0,dur,P,r=14)=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; if(t<t0||t>t0+dur) return; const q=ease(cl((t-t0)/dur)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; L.orb(c,x,y,r,P); L.speed(c,x,y,ux,uy,nx,ny,6,34,P); };
 L.shake=(me,amp=6,n=6,dur=600)=>{ const im=spEl(me); if(!im||!im.animate) return; const kf=[]; for(let i=0;i<=n*2;i++) kf.push({transform:`translateY(${i===n*2?0:(i%2?-amp:amp*.4)*(1-i/(n*2))}px)`}); try{ im.animate(kf,{duration:dur,composite:'add'}); }catch(e){} };
 /* 本体动作：冲到对手面前再回来 */
 L.lunge=(c,frac=.8,dur=600)=>{ const im=spEl(c.fromMe); if(!im||!im.animate) return; const DV=c.host.clientWidth/c.cw, dx=(c.tx-c.fx)*DV*frac, dy=(c.ty-c.fy)*DV*frac; try{ im.animate([{transform:'translate(0,0)'},{transform:`translate(${dx}px,${dy}px)`,offset:.45},{transform:`translate(${dx}px,${dy}px)`,offset:.6},{transform:'translate(0,0)'}],{duration:dur,composite:'add'}); }catch(e){} };
 /* 注册一批 */
 L.reg=(A,type)=>{ const done=[]; Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]) return; FXF[id]=(h,f,t)=>gRun(h,f,t,a.total,a.f); FXDUR[id]={hit:a.hit,total:a.total}; if(typeof FXSELF!=='undefined'){ if(a.self) FXSELF.add(id); else FXSELF.delete(id); } if(typeof FXBODY!=='undefined') FXBODY.delete(id); done.push([id,MV[id][0]]); }); window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type,count:done.length,ids:done}]); console.info('[像素招式特效·第十三阶段] '+type+'系',done.length,'个'); };
 window.G13=L;
})();
/* ===== 第十三阶段 · 共用模板结束 ===== */
/* ===== 第十三阶段 · 钢系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const ST=PAL.钢;                                             /* 描边 / 暗 / 亮 / 白（银） */
 const GD=['#4a3400','#c89a20','#ffe060','#fffbe0'];          /* 金 */
 const SUN=['#5a2400','#f08020','#ffd860','#ffffff'];         /* 索尔迦雷欧的太阳 */
 const WISH=['#3a3000','#e0c020','#fff4a0','#ffffff'];        /* 基拉祈 */
 const MAG=['#202a50','#5070d0','#a0c0ff','#ffffff'];         /* 磁力 */
 const A={};

 /* 钢翼：坚硬的钢翅膀横扫过去 */
 A[211]={hit:480,total:1100,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<2;k++){ const d=k?1:-1, q=ease(cl((t-200-k*80)/260)); if(t<200||t>760) continue; c.spr('wingL',tx+d*tw*(.75-q*.45),ty-th*.15+q*th*.2,ST,7,d<0); }
   if(t>440&&t<700) L.slash(c,tx-tw*.5,ty,tx+tw*.5,ty,cl((t-440)/100),ST,9);
   impact(c,tx,ty,ST,t,480,1.3); c.once(480,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 /* 铁尾：坚硬的尾巴画一个大弧砸下来 */
 A[231]={hit:520,total:1150,f:c=>{ const {tx,ty,tw}=c; return t=>{
   if(t>150&&t<750){ const q=ease(cl((t-150)/320)), a0=-2.6, a=a0+2.9*q, r=tw*.45; c.arc(tx,ty,r,a0,a,ST[0],12); c.arc(tx,ty,r,a0,a,ST[1],8); c.arc(tx,ty,r,Math.max(a0,a-.6),a,ST[2],4); c.disc(tx+Math.cos(a)*r,ty+Math.sin(a)*r,8,ST[3]); }
   impact(c,tx,ty,ST,t,520,1.5); c.once(520,t,()=>{ jolt(!c.fromMe,7,4,380); c.shake(); }); }; }};
 /* 金属爪：三道银色爪痕 */
 A[232]={hit:440,total:1050,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>300&&t<800&&!(t>680&&fl(t))) for(let j=-1;j<=1;j++) L.slash(c,tx+tw*.4+j*10,ty-th*.45,tx-tw*.3+j*10,ty+th*.45,cl((t-300)/110),ST,7);
   impact(c,tx,ty,ST,t,440,1.2); c.once(440,t,()=>{ jolt(!c.fromMe,5,4,300); }); }; }};
 /* 彗星拳：拳头拖着彗星尾巴打过去 */
 A[309]={hit:520,total:1150,f:c=>{ const {fx,fy,tx,ty,ux,uy}=c; return t=>{
   if(t>120&&t<560){ const q=ease(cl((t-120)/400)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; for(let i=8;i>0;i--) c.disc(x-ux*i*7,y-uy*i*7,Math.max(1,10-i),i%2?MAG[1]:MAG[2]); }
   L.hit(c,t,120,400,'fist',ST,5); impact(c,tx,ty,MAG,t,520,1.6); burst(c,tx,ty,ST,'star',t,540,8,1.2);
   c.once(520,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 /* 金属音：刺耳的金属声波，对手特防大降 */
 A[319]={hit:600,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   L.waves(c,t,60,6,70,ST,3); if(t>200&&t<900) for(let i=0;i<3;i++){ const a=t/30+i*2; c.line(fx+Math.cos(a)*20,fy+Math.sin(a)*20,fx+Math.cos(a)*30,fy+Math.sin(a)*30,2,ST[3]); }
   L.down(c,t,600,tx,ty,tw,th,ST); c.once(600,t,()=>jolt(!c.fromMe,3,10,600)); }; }};
 /* 铁壁：全身变成钢铁的光泽，银光一闪，防御大增 */
 A[334]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t>200&&t<900){ const q=(t-200)/700, x=fx-fw*.5+q*fw; for(let i=0;i<3;i++) c.line(x+i*8,fy-fh*.45,x+i*8-fh*.3,fy+fh*.45,i===1?5:2,i===1?ST[3]:ST[2]); }
   if(t>500&&t<1200) for(let i=0;i<5;i++){ const k=fl(t+i*50)?2:1.2; c.spr('sparkle',fx+Math.cos(i*1.3)*fw*.4,fy+Math.sin(i*2.1)*fh*.35,ST,k); }
   L.up(c,t,500,fx,fy,fw,fh,ST); c.once(400,t,()=>glow(c.fromMe,ST[3],3,600)); }; }};
 /* 陀螺球：高速旋转的钢球撞过去 */
 A[360]={hit:520,total:1150,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy}=c; return t=>{
   if(t<560){ const q=ease(cl((t-100)/440)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=fw*.2, a=t/25; L.orb(c,x,y,r,ST); for(let i=0;i<6;i++){ const aa=a+i*1.05; c.line(x+Math.cos(aa)*r*.4,y+Math.sin(aa)*r*.4,x+Math.cos(aa)*r,y+Math.sin(aa)*r,2,ST[0]); } for(let i=1;i<5;i++) c.ring(x-ux*i*10,y-uy*i*10,r*(1-i*.15),ST[2],1); }
   impact(c,tx,ty,ST,t,520,1.4); burst(c,tx,ty,ST,'star',t,540,6,1); c.once(520,t,()=>{ jolt(!c.fromMe,5,8,480); c.shake(); }); }; }};
 /* 金属爆炸：受到的伤害化成一团银光爆炸弹回去 */
 A[368]={hit:600,total:1300,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1200,.4);
   L.charge(c,t,0,400,fx,fy,fw*.7,ST); L.shot(c,t,350,250,ST,14);
   if(t>600&&t<1100){ const q=(t-600)/500; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+q*.8)-k*8,ST[k+1],4-k); }
   L.flash(c,t,600,'230,235,245',.4); impact(c,tx,ty,ST,t,600,2); c.once(600,t,()=>{ jolt(!c.fromMe,8,6,500); c.shake(); }); }; }};
 /* 子弹拳：一拳快到看不见，先制 */
 A[418]={hit:300,total:900,f:c=>{ const {tx,ty}=c; return t=>{
   L.hit(c,t,40,250,'fist',ST,4); impact(c,tx,ty,ST,t,300,1.2); c.once(300,t,()=>jolt(!c.fromMe,4,3,240)); }; }};
 /* 镜光射击：身上反射出一道刺眼的光 */
 A[429]={hit:560,total:1200,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   if(t<400){ const g=t/400; c.r(fx-8,fy-14,16,28,ST[1]); c.r(fx-6,fy-12,12,24,ST[2]); c.line(fx-4,fy-10+g*20,fx+4,fy-14+g*20,2,ST[3]); }
   L.beam(c,t,350,800,fx,fy,tx,ty,ST,10); for(let i=0;i<4;i++){ const a=i*1.57+t/100; c.line(tx,ty,tx+Math.cos(a)*tw*.5,ty+Math.sin(a)*th*.5,1,t>560&&t<900?ST[3]:'rgba(0,0,0,0)'); }
   impact(c,tx,ty,ST,t,560,1.2); c.once(560,t,()=>{ jolt(!c.fromMe,4,4,300); glow(!c.fromMe,ST[3],2,400); }); }; }};
 /* 加农光炮：聚出一颗银色光弹轰出去 */
 A[430]={hit:620,total:1300,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{
   L.charge(c,t,0,450,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.6,ST); L.shot(c,t,420,220,ST,13);
   impact(c,tx,ty,ST,t,620,1.6); burst(c,tx,ty,ST,'orb',t,640,10,1.3); c.once(620,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 /* 铁头：低下钢铁一样的头猛撞过去 */
 A[442]={hit:540,total:1150,f:c=>{ const {tx,ty}=c; return t=>{
   L.ram(c,t,150,380,ST,16); impact(c,tx,ty,ST,t,540,1.7); burst(c,tx,ty,ST,'star',t,560,6,1); c.once(540,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 /* 磁铁炸弹：会追踪的磁力弹，绕一个弯打中 */
 A[443]={hit:540,total:1200,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   for(let k=0;k<3;k++){ const q=ease(cl((t-80-k*60)/420)); if(q<=0||q>=1) continue; const b=Math.sin(q*Math.PI)*(k-1)*40, x=fx+(tx-fx)*q+nx*b, y=fy+(ty-fy)*q+ny*b; L.orb(c,x,y,11,MAG); c.ring(x,y,15+L.fl(t)*2,MAG[2],2); }
   for(let k=0;k<3;k++) impact(c,tx+rr(-8,8),ty+rr(-8,8),MAG,t,500+k*60,.8); c.once(540,t,()=>jolt(!c.fromMe,5,4,320)); }; }};
 /* 身体轻量化：身上的铁片剥落，变轻，速度大增 */
 A[475]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   for(let i=0;i<8;i++){ const q=cl((t-100-i*50)/600); if(q<=0||q>=1) continue; const x=fx+(i-3.5)*fw*.12+(i%2?1:-1)*q*20, y=fy-fh*.2+q*q*fh*.8; c.r(x-4,y-3,8,6,ST[0]); c.r(x-3,y-2,6,4,ST[2]); }
   if(t>500&&t<1200) for(let i=0;i<5;i++){ const y=fy-fh*.4+i*fh*.2, x=fx-(c.fromMe?1:-1)*(fw*.4+((t/3+i*20)%40)); c.line(x,y,x-(c.fromMe?1:-1)*20,y,2,ST[3]); }
   L.up(c,t,600,fx,fy,fw,fh,ST); c.once(600,t,()=>glow(c.fromMe,ST[3],2,500)); }; }};
 /* 重磅冲撞：用沉重的身体压上去 */
 A[484]={hit:640,total:1250,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{
   if(t>150&&t<640){ const q=ease(cl((t-150)/470)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*fh*.8; L.orb(c,x,y,20,ST); c.r(x-8,y+16,16,4,ST[0]); }
   if(t>=640&&t<1000){ const q=(t-640)/360; c.ring(tx,ty+th*.45,tw*(.4+q*.6),ST[2],4,.3); }
   impact(c,tx,ty,ST,t,640,2); c.once(640,t,()=>{ L.shake(!c.fromMe,10,5,500); c.shake(); }); }; }};
 /* 换档：身上的齿轮转起来，越转越快 */
 A[508]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1200&&!(t>1050&&fl(t))){ const sp=t/(300-Math.min(250,t*.2)); [[-.3,-.2,4],[.3,0,3],[0,.3,3.5]].forEach(([a,b,s],i)=>{ c.g.save(); c.g.translate(fx+a*fw,fy+b*fh); c.g.rotate(sp*(i%2?-1:1)); c.spr('gear',0,0,ST,s); c.g.restore(); }); }
   L.up(c,t,600,fx,fy,fw,fh,ST); c.once(600,t,()=>glow(c.fromMe,ST[3],2,500)); }; }};
 /* 齿轮飞盘：两个齿轮旋转着飞过去 */
 A[544]={hit:520,total:1200,f:c=>{ const {tx,ty,nx,ny}=c; return t=>{
   for(let k=0;k<2;k++){ const p=L.shot(c,t,60+k*150,400,ST,0,30,(x,y)=>{ c.g.save(); c.g.translate(x+nx*(k?8:-8),y+ny*(k?8:-8)); c.g.rotate(t/40); c.spr('gear',0,0,ST,6); c.g.restore(); }); impact(c,tx,ty,ST,t,460+k*150,1); c.once(460+k*150,t,()=>jolt(!c.fromMe,4,3,220)); } }; }};
 /* 王者盾牌：一面金色的大盾挡在前面 */
 A[588]={hit:500,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1250&&!(t>1100&&fl(t))){ const g=ease(cl(t/300)), x=fx+(c.fromMe?1:-1)*fw*.45; c.spr('shield',x,fy,GD,10*g); if(t>300){ const s=((t-300)/5)%40; c.line(x-14,fy-20+s,x+14,fy-24+s,2,GD[3]); } }
   c.once(400,t,()=>glow(c.fromMe,GD[2],2,500)); }; }};
 /* 辅助齿轮：齿轮在队友身上转动，能力提升 */
 A[674]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1200) for(let i=0;i<4;i++){ const a=i*1.57+t/300, x=fx+Math.cos(a)*fw*.5, y=fy+Math.sin(a)*fh*.35; c.g.save(); c.g.translate(x,y); c.g.rotate(t/80); c.spr('gear',0,0,ST,3); c.g.restore(); }
   L.up(c,t,500,fx,fy,fw,fh,ST); c.once(600,t,()=>glow(c.fromMe,ST[3],2,500)); }; }};
 /* 掷锚：一只大铁锚连着锁链甩过去 */
 A[677]={hit:560,total:1300,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{
   if(t>100&&t<1000){ const q=t<560?ease(cl((t-100)/460)):1-ease(cl((t-700)/300)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*30; for(let i=0;i<10;i++){ const p=i/10*q; c.ring(fx+(tx-fx)*p,fy+(ty-fy)*p-Math.sin(p*Math.PI)*30,3,ST[1],2,i%2?.4:1); } c.r(x-2,y-14,4,22,ST[1]); c.r(x-8,y-12,16,3,ST[1]); c.arc(x,y+2,10,.3,2.84,ST[0],4); c.arc(x,y+2,10,.3,2.84,ST[2],2); c.ring(x,y-16,4,ST[2],2); }
   impact(c,tx,ty,ST,t,560,1.6); c.once(560,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 /* 修长之角：用细长的角刺过去 */
 A[684]={hit:460,total:1100,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t>150&&t<560){ const q=ease(cl((t-150)/300)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, Lg=60; c.tri(x-ux*Lg+nx*10,y-uy*Lg+ny*10,x-ux*Lg-nx*10,y-uy*Lg-ny*10,x+ux*8,y+uy*8,ST[0]); c.tri(x-ux*(Lg-4)+nx*7,y-uy*(Lg-4)+ny*7,x-ux*(Lg-4)-nx*7,y-uy*(Lg-4)-ny*7,x+ux*4,y+uy*4,ST[2]); c.line(x-ux*(Lg-8),y-uy*(Lg-8),x,y,1,ST[3]); }
   impact(c,tx,ty,ST,t,460,1.4); c.once(460,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 /* 巨兽斩：一把巨大的剑由上往下斩 */
 A[781]={hit:600,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1250,.4);
   if(t>150&&t<500){ const g=(t-150)/350, x=tx+tw*.6, y=ty-th*.8; c.line(x,y,x-20*g,y-50*g,10,ST[0]); c.line(x,y,x-20*g,y-50*g,6,ST[2]); c.disc(x,y,6,GD[2]); }
   if(t>=500&&t<900&&!(t>800&&fl(t))) L.slash(c,tx+tw*.6,ty-th*.8,tx-tw*.6,ty+th*.6,cl((t-500)/90),ST,16);
   L.flash(c,t,600,'240,245,255',.5); impact(c,tx,ty,ST,t,600,2); c.once(600,t,()=>{ jolt(!c.fromMe,9,5,500); c.shake(); }); }; }};
 /* 巨兽弹：举起巨大的盾撞过去 */
 A[782]={hit:600,total:1300,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{ L.dim(c,t,0,1200,.4);
   if(t>150&&t<620){ const q=ease(cl((t-150)/430)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.spr('shield',x,y,['#3a1010','#b03030','#f0c040','#fff'],7); L.speed(c,x,y,ux,uy,nx,ny,6,40,ST); }
   L.flash(c,t,600,'240,245,255',.5); impact(c,tx,ty,ST,t,600,2); c.once(600,t,()=>{ jolt(!c.fromMe,9,5,500); c.shake(); }); }; }};
 /* 铁蹄光线：头上的角射出一道粗大的光束 */
 A[796]={hit:900,total:1700,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1600,.5);
   L.charge(c,t,0,700,fx,fy-fh*.4,fw*.9,ST); L.beam(c,t,650,1500,fx,fy-fh*.4,tx,ty,ST,22);
   if(t>900&&t<1500) for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((t/300+k/3)%1)*.6),ST[2],2);
   L.flash(c,t,900,'240,245,255'); impact(c,tx,ty,ST,t,900,2); c.once(900,t,()=>{ jolt(!c.fromMe,6,12,700); c.shake(); }); }; }};
 /* 铁滚轮：变成铁轮滚过去，把场地也碾掉 */
 A[798]={hit:620,total:1300,f:c=>{ const {fx,fy,fw,fh,tx,ty,th,ux,uy}=c; return t=>{
   if(t<640){ const q=ease(cl((t-100)/500)), x=fx+(tx-fx)*q, y=fy+fh*.2+(ty-fy)*q, r=fw*.25, a=t/25; c.ring(x,y,r,ST[0],8); c.ring(x,y,r,ST[1],5); for(let i=0;i<8;i++){ const aa=a+i*.785; c.line(x,y,x+Math.cos(aa)*r,y+Math.sin(aa)*r,2,ST[2]); } for(let i=1;i<6;i++){ const b=x-ux*(r+i*12); c.disc(b,y+r-3,4,ST[1]); } }
   impact(c,tx,ty,ST,t,620,1.8); burst(c,tx,ty+th*.3,ST,'star',t,640,8,1.2); c.once(620,t,()=>{ jolt(!c.fromMe,7,6,450); c.shake(); }); }; }};
 /* 闭关：躲进钢铁的壳里，银色的壳一层层合上 */
 A[842]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1250&&!(t>1100&&fl(t))) for(let k=0;k<3;k++){ const g=ease(cl((t-k*120)/400)); if(g<=0) continue; c.arc(fx,fy,fw*(.42-k*.05),Math.PI*(1-g),Math.PI*2+Math.PI*g-Math.PI,ST[k],5); }
   L.up(c,t,600,fx,fy,fw,fh,ST); c.once(600,t,()=>glow(c.fromMe,ST[3],2,500)); }; }};
 /* 疾速转轮：变成一个高速旋转的轮子冲过去 */
 A[859]={hit:500,total:1150,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t<540){ const q=ease(cl((t-80)/440)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=fw*.24; c.ring(x,y,r,ST[0],6,.5); c.ring(x,y,r,ST[2],3,.5); c.ring(x,y,r*.6,MAG[2],2,.5); L.speed(c,x,y,ux,uy,nx,ny,6,40,MAG); }
   impact(c,tx,ty,ST,t,500,1.5); c.once(500,t,()=>{ jolt(!c.fromMe,6,8,480); c.shake(); }); }; }};
 /* 淘金潮：金币像洪水一样涌过去 */
 A[874]={hit:700,total:1500,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c, cs=Array.from({length:40},()=>({o:rr(-1,1),d:rr(0,400),a:rr(10,40)})); return t=>{ L.dim(c,t,0,1400,.4);
   cs.forEach(p=>{ const q=cl((t-p.d)/450); if(q<=0||q>=1) return; c.spr('coin',fx+(tx-fx)*q+nx*p.o*th*.5,fy+(ty-fy)*q+ny*p.o*th*.5-Math.sin(q*Math.PI)*p.a,GD,fl(t+p.d)?2.5:2); });
   if(t>700&&t<1400) for(let i=0;i<8;i++) c.spr('coin',tx+(i-3.5)*tw*.13,ty+th*.45-Math.abs(i-3.5)*2,GD,2);
   L.flash(c,t,700,'255,230,120',.3); impact(c,tx,ty,GD,t,700,1.8); c.once(700,t,()=>{ jolt(!c.fromMe,6,8,600); c.shake(); }); }; }};
 /* 巨力锤：巨大的钢锤高高举起再砸下 */
 A[893]={hit:900,total:1600,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1500,.45);
   if(t>100&&t<1000){ const q=t<650?ease(cl((t-100)/550))*.2:.2+ease(cl((t-650)/250))*.8, y=ty-th*1.4+th*1.2*q, x=tx; const HM=['#2a0a0a','#b03030','#f07070','#ffe0e0'], R=tw*.32; c.line(x,y,x,y-th*.9,8,ST[0]); c.line(x,y,x,y-th*.9,4,ST[2]); c.disc(x,y,R+3,HM[0]); c.disc(x,y,R,HM[1]); c.disc(x-R*.25,y-R*.25,R*.55,HM[2]); c.ring(x,y,R-4,ST[2],3); c.disc(x-R*.4,y-R*.4,R*.2,HM[3]); }
   if(t>=900&&t<1400){ const q=(t-900)/500; c.ring(tx,ty+th*.45,tw*(.4+q*.8),ST[2],4,.3); }
   L.flash(c,t,900,'240,240,250'); impact(c,tx,ty,ST,t,900,2.2); c.once(900,t,()=>{ L.shake(!c.fromMe,12,6,600); c.shake(); }); }; }};
 /* 迅子利刃：先制，一道快到几乎看不见的光刃 */
 A[911]={hit:300,total:900,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   if(t>60&&t<300){ const q=(t-60)/240; c.line(fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,2,MAG[3]); }
   if(t>=280&&t<650) L.slash(c,tx-tw*.5,ty+th*.3,tx+tw*.5,ty-th*.3,cl((t-280)/60),MAG,8);
   impact(c,tx,ty,MAG,t,300,1.2); c.once(300,t,()=>jolt(!c.fromMe,4,3,240)); }; }};
 /* 硬压：用沉重的身体把对手压扁 */
 A[912]={hit:600,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>100&&t<620){ const q=ease(cl((t-100)/500)), y=-30+(ty-th*.4+30)*q; L.orb(c,tx,y-th*.1,tw*.38,ST); c.ring(tx,y-th*.1,tw*.3,ST[0],2); }
   impact(c,tx,ty,ST,t,600,1.6); c.once(600,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'scaleY(1)'},{transform:'scaleY(.65)',offset:.3},{transform:'scaleY(1)'}],{duration:500,composite:'add'}); }catch(e){} c.shake(); }); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 破灭之愿（基拉祈）：许下的愿望升上天空，化成无数道光柱从天而降 */
 A[353]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.6,'10,10,30');
   if(t<1300){ const g=cl(t/1000); c.spr('star',fx,fy-fh*.6,WISH,3+g*3); for(let i=0;i<8;i++){ const a=i*.785+t/200; c.spr('sparkle',fx+Math.cos(a)*fw*.6,fy+Math.sin(a)*fh*.4,WISH,1.5); } }
   if(t>=1100&&t<1600){ const q=ease(cl((t-1100)/450)), y=fy-fh*.6-q*(fy+40); c.spr('star',fx,y,WISH,5); for(let i=1;i<6;i++) c.dot(fx,y+i*10,4-i*.5,WISH[2]); }
   if(t>=1500&&t<2300) for(let i=0;i<14;i++){ const x=((i*53)%14)/14*cw, y=10+((t/4+i*17)%40); c.spr('sparkle',x,y,WISH,1.5); }
   for(let k=0;k<6;k++){ const s0=2100+k*90, x=tx+[0,-.5,.5,-.25,.25,0][k]*tw, f=t>3100?cl((3350-t)/250):1; if(t<s0||f<=0) continue; const q=cl((t-s0)/120), w=(18-k)*f; c.r(x-w/2-2,0,w+4,(ty+th*.5)*q,WISH[0]); c.r(x-w/2,0,w,(ty+th*.5)*q,WISH[1]); c.r(x-w/4,0,w/2,(ty+th*.5)*q,WISH[2]); c.r(x-1,0,2,(ty+th*.5)*q,WISH[3]); }
   L.flash(c,t,2300,'255,250,210'); impact(c,tx,ty,WISH,t,2300,2); impact(c,tx,ty,ST,t,2800,1.4); burst(c,tx,ty,WISH,'star',t,2350,12,1.5);
   c.once(100,t,()=>glow(c.fromMe,WISH[2],5,1200)); c.once(2300,t,()=>{ jolt(!c.fromMe,8,14,1000); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};
 /* 流星闪冲（索尔迦雷欧）：变成一颗燃烧的太阳，化作流星猛撞过去 */
 A[713]={hit:2400,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy,nx,ny,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.6,'30,10,0');
   if(t<2000){ const g=ease(cl(t/1500)), R=fw*(.18+g*.14); for(let i=0;i<16;i++){ const a=i*.393+t/400; c.line(fx+Math.cos(a)*R,fy+Math.sin(a)*R,fx+Math.cos(a)*(R+10+fl(t+i*33)*6),fy+Math.sin(a)*(R+10+fl(t+i*33)*6),3,SUN[i%2?1:2]); } c.disc(fx,fy,R,SUN[0]); c.disc(fx,fy,R*.9,SUN[1]); c.disc(fx,fy,R*.65,SUN[2]); c.disc(fx-R*.2,fy-R*.2,R*.3,SUN[3]); }
   if(t>=2000&&t<2420){ const q=ease(cl((t-2000)/400)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, R=fw*.28; for(let i=10;i>0;i--) c.disc(x-ux*i*9,y-uy*i*9,Math.max(2,R-i*2),i%2?SUN[1]:SUN[2]); L.orb(c,x,y,R,SUN); L.speed(c,x,y,ux,uy,nx,ny,8,60,SUN); }
   if(t>=2400&&t<3300){ const g=(t-2400)/900; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((g+k*.33)%1)*.6),SUN[k%2?1:2],3); }
   L.flash(c,t,2400,'255,240,200',.8); impact(c,tx,ty,SUN,t,2400,2.2); impact(c,tx,ty,ST,t,2850,1.4); burst(c,tx,ty,SUN,'star',t,2450,14,1.6);
   c.once(100,t,()=>glow(c.fromMe,SUN[2],5,1800)); c.once(2400,t,()=>{ jolt(!c.fromMe,10,14,1000); c.shake(); }); c.once(2850,t,()=>c.shake()); }; }};
 /* 钢拳双击（美录梅塔）：两只巨大的六角螺母拳头一左一右打出去 */
 A[742]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch,nx,ny}=c, NUT=['#3a2a10','#a08040','#e0c070','#fff4d0']; return t=>{ L.dim(c,t,0,3400,.55,'20,14,6');
   if(t<1400){ const g=cl(t/1100); for(let s=-1;s<=1;s+=2){ const x=fx+nx*s*fw*.6, y=fy+ny*s*fw*.6; c.ring(x,y,10+g*12,NUT[1],4); c.disc(x,y,(6+g*10),NUT[2]); c.disc(x,y,4,NUT[0]); } for(let i=0;i<8;i++){ const a=i*.785+t/150; c.dot(fx+Math.cos(a)*fw*.7,fy+Math.sin(a)*fh*.5,4,ST[2]); } }
   for(let s=-1;s<=1;s+=2){ const s0=s<0?1500:1900, q=ease(cl((t-s0)/320)); if(t<s0||t>s0+700) continue; const x0=fx+nx*s*fw*.6, y0=fy+ny*s*fw*.6, x=x0+(tx-x0)*q, y=y0+(ty-y0)*q; c.ring(x,y,22,NUT[0],8); c.ring(x,y,22,NUT[1],5); c.disc(x,y,16,NUT[2]); c.disc(x,y,8,NUT[0]); c.spr('fist',x,y,ST,5,c.ux<0); L.speed(c,x,y,c.ux,c.uy,nx,ny,5,40,NUT); impact(c,tx+s*10,ty,NUT,t,s0+320,1.6); c.once(s0+320,t,()=>{ jolt(!c.fromMe,8,5,420); c.shake(); }); }
   if(t>2200&&t<3300){ const g=(t-2200)/1100; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((g+k*.33)%1)*.55),k%2?NUT[1]:ST[2],3); }
   L.flash(c,t,2220,'255,240,200'); impact(c,tx,ty,ST,t,2220,2.1); burst(c,tx,ty,ST,'star',t,2260,12,1.5);
   c.once(100,t,()=>glow(c.fromMe,NUT[2],5,1300)); c.once(2220,t,()=>{ jolt(!c.fromMe,10,12,1000); c.shake(); }); }; }};

 L.reg(A,'钢');
})();
/* ===== 第十三阶段 · 钢系结束 ===== */
/* ===== 第十三阶段 · 妖精系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const FY=PAL.妖精;                                           /* 描边 / 暗 / 亮 / 白（粉） */
 const MOON=['#3a2a50','#c0a0f0','#f0e0ff','#ffffff'];        /* 月光 */
 const MIST=['#6a4a70','#f0c0e8','#fff0fa','#ffffff'];        /* 薄雾 */
 const PET=['#5a1838','#f06090','#ffb0d0','#fff0f8'];         /* 花瓣 */
 const GRN=['#1a4a1a','#50b050','#a0e890','#f0fff0'];         /* 叶绿 */
 const HT=['#5a0a28','#f04080','#ff9ac0','#ffffff'];          /* 爱心 */
 const SKY=['#204070','#70b0f0','#c0e8ff','#ffffff'];         /* 春风 */
 const A={};
 const sparkles=(c,t,t0,t1,x,y,w,h,n=6,P=FY)=>{ if(t<t0||t>t1) return; for(let i=0;i<n;i++){ const a=i*1.05+t/300; c.spr('sparkle',x+Math.cos(a)*w*.45,y+Math.sin(a)*h*.4,P,fl(t+i*40)?2:1.4); } };
 const petals=(c,t,ps,P=PET)=>ps.forEach(p=>{ const q=cl((t-p.d)/p.l); if(q<=0||q>=1) return; const x=p.x0+(p.x1-p.x0)*q+Math.sin(q*8+p.d)*p.w, y=p.y0+(p.y1-p.y0)*q; c.spr('leaf',x,y,P,p.s,Math.sin(q*8+p.d)<0); });

 /* 天使之吻：送出一个飞吻，爱心飘到对手身上让它混乱 */
 A[186]={hit:600,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   L.shot(c,t,80,500,HT,0,30,(x,y)=>c.spr('heart',x,y,HT,5));
   if(t>600&&t<1250) for(let i=0;i<3;i++){ const a=t/150+i*2.1; c.spr('star',tx+Math.cos(a)*tw*.35,ty-th*.55+Math.sin(a)*5,['#5a4300','#e0b000','#ffe840','#fff'],1.5); }
   c.once(600,t,()=>{ glow(!c.fromMe,HT[2],2,400); jolt(!c.fromMe,3,6,500); }); }; }};
 /* 撒娇：可爱地眨眼，一串爱心飘过去，对手攻击大降 */
 A[204]={hit:600,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<5;k++) L.shot(c,t,60+k*70,480,HT,0,20+k*6,(x,y)=>c.spr('heart',x,y,HT,3.5));
   L.down(c,t,600,tx,ty,tw,th,FY); c.once(600,t,()=>glow(!c.fromMe,HT[2],2,400)); }; }};
 /* 月光：天上落下一道柔和的月光，回复体力 */
 A[236]={hit:800,total:1600,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ L.dim(c,t,0,1500,.45,'10,10,40');
   if(t<1500){ const g=cl(t/500); c.disc(fx,fy-fh*1.2,12*g,MOON[1]); c.disc(fx-2,fy-fh*1.2-2,10*g,MOON[2]); c.disc(fx+5,fy-fh*1.2-4,8*g,'#1a1640'); if(t>400){ const w=fw*.5*cl((t-400)/300)*(t>1300?(1500-t)/200:1); c.g.save(); c.g.globalAlpha=.35; c.r(fx-w/2,fy-fh*1.1,w,fh*1.55,MOON[2]); c.g.restore(); } }
   sparkles(c,t,500,1450,fx,fy,fw,fh,6,MOON); L.heal(c,t,800,fx,fy,fw,fh); c.once(800,t,()=>glow(c.fromMe,MOON[2],3,600)); }; }};
 /* 魅惑之声：唱出带爱心的音波 */
 A[574]={hit:560,total:1250,f:c=>{ const {tx,ty}=c; return t=>{
   L.waves(c,t,60,5,80,FY,3); for(let k=0;k<4;k++) L.shot(c,t,80+k*90,420,FY,0,0,(x,y)=>c.spr(k%2?'heart':'note',x+(k-1.5)*6,y-10,k%2?HT:FY,2));
   impact(c,tx,ty,FY,t,560,1); c.once(560,t,()=>jolt(!c.fromMe,4,4,300)); }; }};
 /* 吸取之吻：亲一下，粉色的光吸回来 */
 A[577]={hit:500,total:1350,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{
   if(t>150&&t<650){ const q=ease(cl((t-150)/300)); c.spr('heart',tx,ty-q*6,HT,2+q*2); }
   for(let i=0;i<7;i++){ const s0=600+i*60, q=cl((t-s0)/420); if(q<=0||q>=1) continue; const x=tx+(fx-tx)*q, y=ty+(fy-ty)*q-Math.sin(q*Math.PI)*(14+i*3); L.orb(c,x,y,4,FY); }
   impact(c,tx,ty,FY,t,500,1); c.once(500,t,()=>jolt(!c.fromMe,3,3,240)); c.once(1100,t,()=>glow(c.fromMe,FY[2],2,400)); }; }};
 /* 戏法防守：一块桌布一样的粉色布幕挡在前面 */
 A[578]={hit:500,total:1250,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1200&&!(t>1050&&fl(t))){ const g=ease(cl(t/300)), x=fx+(c.fromMe?1:-1)*fw*.5; for(let i=0;i<8;i++){ const y=fy-fh*.45+i*fh*.12*g, w=fw*.3+Math.sin(i*1.3+t/100)*3; c.r(x-w/2,y,w,fh*.12*g+1,i%2?FY[1]:FY[2]); } c.r(x-fw*.18,fy-fh*.47,fw*.36,3,FY[0]); }
   sparkles(c,t,300,1150,fx,fy,fw,fh,4); c.once(400,t,()=>glow(c.fromMe,FY[2],2,500)); }; }};
 /* 鲜花防守：脚下开出一圈花 */
 A[579]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   for(let i=0;i<8;i++){ const g=ease(cl((t-i*60)/300)); if(g<=0||t>1250||(t>1100&&fl(t))) continue; const a=i*.785; c.spr('flower',fx+Math.cos(a)*fw*.5,fy+fh*.4+Math.sin(a)*fh*.12,PET,2.5*g); }
   L.up(c,t,600,fx,fy,fw,fh,FY); c.once(600,t,()=>glow(c.fromMe,FY[2],2,500)); }; }};
 /* 薄雾场地：整个场地罩上一层粉色薄雾 */
 A[581]={hit:700,total:1500,self:1,f:c=>{ const {cw,ch}=c, ps=Array.from({length:16},()=>({x:rr(0,1)*cw,y:ch*rr(.3,.85),r:rr(12,22),d:rr(0,300)})); return t=>{
   ps.forEach(p=>{ const g=cl((t-p.d)/400), f=t>1200?cl((1500-t)/300):1; if(g<=0||f<=0) return; c.g.save(); c.g.globalAlpha=.4; c.disc(p.x+Math.sin(t/400+p.d)*8,p.y,p.r*g*f,MIST[1]); c.disc(p.x+Math.sin(t/400+p.d)*8-3,p.y-3,p.r*.5*g*f,MIST[2]); c.g.restore(); });
    c.once(700,t,()=>glow(c.fromMe,MIST[2],2,400)); }; }};
 /* 嬉闹：扑上去打成一团，星星爱心乱飞 */
 A[583]={hit:500,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>300&&t<1100) for(let i=0;i<6;i++){ const a=t/80+i*1.05, r=tw*(.3+Math.sin(t/60+i)*.1); c.spr(i%2?'heart':'star',tx+Math.cos(a)*r,ty+Math.sin(a)*r*.6,i%2?HT:FY,2.2); }
   if(t>300&&t<1000) c.disc(tx+rr(-4,4),ty+rr(-4,4),tw*.25,FY[2]);
   for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-8,8),FY,t,450+k*140,.8); c.once(500,t,()=>{ jolt(!c.fromMe,5,8,600); c.shake(); }); }; }};
 /* 妖精之风：卷着亮粉的风吹过去 */
 A[584]={hit:520,total:1200,f:c=>{ const {fx,fy,tx,ty,th,nx,ny}=c, ps=Array.from({length:30},()=>({o:rr(-1,1),d:rr(0,200)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-60-p.d)/400); if(q<=0||q>=1) return; const w=Math.sin(q*10+p.d)*10, x=fx+(tx-fx)*q+nx*(p.o*th*.3+w), y=fy+(ty-fy)*q+ny*(p.o*th*.3+w); if(p.o>.5) c.spr('sparkle',x,y,FY,1.5); else c.dot(x,y,4,p.o>0?FY[2]:FY[3]); });
   impact(c,tx,ty,FY,t,520,1); c.once(520,t,()=>jolt(!c.fromMe,4,5,360)); }; }};
 /* 月亮之力：天上出现月亮，聚出一颗粉色的月光球砸下去 */
 A[585]={hit:900,total:1600,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1500,.5,'14,8,40');
   if(t<1000){ const g=cl(t/500), mx=(fx+tx)/2, my=24; c.disc(mx,my,16*g,MOON[0]); c.disc(mx,my,14*g,MOON[2]); c.disc(mx-4,my-3,4*g,MOON[1]); c.disc(mx+5,my+4,3*g,MOON[1]); for(let i=0;i<8;i++){ const a=i*.785+t/200; c.dot(mx+Math.cos(a)*24,my+Math.sin(a)*14,3,FY[3]); } if(t>400){ L.charge(c,t,400,700,mx,my+24,30,FY); } }
   if(t>=650&&t<920){ const q=ease(cl((t-650)/250)), mx=(fx+tx)/2, x=mx+(tx-mx)*q, y=48+(ty-48)*q; L.orb(c,x,y,13,FY); for(let i=1;i<5;i++) c.disc(x-(tx-mx)*i*.05,y-(ty-48)*i*.05,10-i*2,FY[2]); }
   L.flash(c,t,900,'255,200,235',.5); impact(c,tx,ty,FY,t,900,1.7); burst(c,tx,ty,FY,'sparkle',t,920,10,1.3); c.once(900,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 /* 妖精之锁：一串粉色的锁链绕住整个场地 */
 A[587]={hit:700,total:1400,self:1,f:c=>{ const {cw,ch,tx,ty,tw,th}=c; return t=>{
   if(t<1350&&!(t>1200&&fl(t))){ const g=ease(cl(t/600)), n=Math.round(20*g); for(let i=0;i<n;i++){ const a=i/20*6.283+t/800; c.ring(cw/2+Math.cos(a)*cw*.42,ch*.55+Math.sin(a)*ch*.3,6,FY[0],4,i%2?.45:1); c.ring(cw/2+Math.cos(a)*cw*.42,ch*.55+Math.sin(a)*ch*.3,6,i%2?FY[1]:FY[2],2,i%2?.45:1); } }
   if(t>700&&t<1350){ c.r(tx-8,ty-th*.6,16,12,FY[1]); c.arc(tx,ty-th*.6,6,Math.PI,6.283,FY[2],3); c.dot(tx,ty-th*.55,3,FY[0]); }
   c.once(700,t,()=>glow(!c.fromMe,FY[2],2,400)); }; }};
 /* 芳香薄雾：香香的雾气包住自己，特防上升 */
 A[597]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   for(let i=0;i<10;i++){ const q=((t/700)+i/10)%1; if(t>1250) continue; c.g.save(); c.g.globalAlpha=.5*(1-q); c.disc(fx+Math.cos(i*1.7)*fw*.4,fy+fh*.3-q*fh*.8,6+q*8,MIST[1]); c.g.restore(); }
   L.up(c,t,500,fx,fy,fw,fh,FY); c.once(600,t,()=>glow(c.fromMe,FY[2],2,500)); }; }};
 /* 大地掌控：吸收大地的能量，全身发光，能力大增 */
 A[601]={hit:900,total:1700,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ L.dim(c,t,0,1600,.4,'10,24,14');
   for(let i=0;i<12;i++){ const q=((t/600)+i/12)%1; if(t>1300) continue; const a=i*.524; c.dot(fx+Math.cos(a)*fw*(1-q)*.9,fy+fh*.45-q*fh*.3,4,i%2?GRN[2]:FY[2]); }
   if(t>400&&t<1500){ const g=cl((t-400)/400); c.ring(fx,fy,fw*.45*g+fl(t)*2,GRN[2],3); c.ring(fx,fy,fw*.5*g,FY[2],2); }
   L.up(c,t,900,fx,fy,fw,fh,FY,4); c.once(900,t,()=>glow(c.fromMe,GRN[2],4,800)); }; }};
 /* 魔法闪耀：全身放出一圈粉色的闪光 */
 A[605]={hit:500,total:1250,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{
   L.charge(c,t,0,350,fx,fy,fw*.6,FY);
   if(t>300&&t<900){ const q=(t-300)/600, R=fw*.3+q*Math.hypot(tx-fx,ty-fy)*.55; for(let i=0;i<16;i++){ const a=i*.393; c.spr('sparkle',fx+Math.cos(a)*R,fy+Math.sin(a)*R*.7,FY,2); } c.ring(fx,fy,R,FY[2],2,.7); }
   impact(c,tx,ty,FY,t,500,1.3); c.once(500,t,()=>{ jolt(!c.fromMe,5,4,320); glow(!c.fromMe,FY[2],2,400); }); }; }};
 /* 圆瞳：水汪汪的大眼睛盯着对手，对手特攻下降 */
 A[608]={hit:600,total:1250,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{
   if(t<1000&&!(t>850&&fl(t))){ const g=ease(cl(t/300)); c.spr('eye',fx-8,fy-fh*.6,['#2a2a50','#80a0ff','#e8f0ff','#ffffff'],3*g); c.spr('eye',fx+12,fy-fh*.6,['#2a2a50','#80a0ff','#e8f0ff','#ffffff'],3*g); if(t>300) c.spr('sparkle',fx+20,fy-fh*.75,FY,1.5); }
   L.down(c,t,600,tx,ty,tw,th,FY); c.once(600,t,()=>jolt(!c.fromMe,2,6,500)); }; }};
 /* 破灭之光：永恒之花聚出全部力量，射出一道粗大的粉色光束 */
 A[617]={hit:900,total:1800,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1700,.55,'30,6,20');
   if(t<900){ const g=cl(t/700); c.spr('flower',fx,fy-fh*.5,['#3a0a0a','#e03040','#ff90a0','#fff'],3+g*2); L.charge(c,t,100,850,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.9,FY); }
   L.beam(c,t,800,1650,fx+c.ux*fw*.08,fy+c.uy*fw*.08,tx,ty,FY,24);
   if(t>900&&t<1600) for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((t/300+k/3)%1)*.6),FY[2],2);
   L.flash(c,t,900,'255,200,230'); impact(c,tx,ty,FY,t,900,2); c.once(900,t,()=>{ jolt(!c.fromMe,6,14,700); c.shake(); }); c.once(1300,t,()=>jolt(c.fromMe,3,3,240)); }; }};
 /* 花疗：花朵在对手（队友）身上绽开，回复体力 */
 A[666]={hit:700,total:1400,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let i=0;i<6;i++){ const g=ease(cl((t-200-i*70)/300)); if(g<=0||t>1350) continue; const a=i*1.05; c.spr('flower',tx+Math.cos(a)*tw*.4,ty+Math.sin(a)*th*.35,PET,2.5*g); }
   L.heal(c,t,700,tx,ty,tw,th); c.once(700,t,()=>glow(!c.fromMe,GRN[2],2,400)); }; }};
 /* 自然之怒：大自然的力量化成光柱罩住对手，削掉一半体力 */
 A[717]={hit:700,total:1400,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1300,.45,'10,24,14');
   for(let i=0;i<10;i++){ const q=cl((t-i*40)/500); if(q<=0||q>=1) continue; const a=i*.63; c.spr('leaf',tx+Math.cos(a)*tw*(1-q),ty+Math.sin(a)*th*(1-q)*.6,GRN,2); }
   if(t>500&&t<1250){ const w=tw*.7*cl((t-500)/150)*(t>1100?(1250-t)/150:1); c.g.save(); c.g.globalAlpha=.6; c.r(tx-w/2,0,w,ty+th*.5,GRN[2]); c.r(tx-w/4,0,w/2,ty+th*.5,FY[3]); c.g.restore(); }
   impact(c,tx,ty,GRN,t,700,1.6); c.once(700,t,()=>{ jolt(!c.fromMe,5,8,500); c.shake(); }); }; }};
 /* 亮亮风暴：闪亮的星光风暴横扫全场 */
 A[740]={hit:700,total:1600,f:c=>{ const {cw,ch,tx,ty,tw,th}=c, d=c.fromMe?1:-1, ps=Array.from({length:40},(_,i)=>({y:ch*rr(.15,.85),d:i*22,sp:rr(.8,1.3)})); return t=>{ L.dim(c,t,0,1500,.45,'30,10,30');
   ps.forEach((p,i)=>{ const q=((t-p.d)*p.sp/800); if(q<0||q>1) return; const x=d>0?-20+q*(cw+40):cw+20-q*(cw+40), y=p.y+Math.sin(q*8+i)*10; c.spr(i%3?'sparkle':'star',x,y,i%2?FY:['#5a4300','#e0b000','#ffe840','#fff'],2); c.line(x-d*6,y,x-d*24,y,1,FY[2]); });
   for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),FY,t,700+k*160,.9); c.once(700,t,()=>{ jolt(!c.fromMe,5,10,700); c.shake(); }); }; }};
 /* 装饰：给队友戴上花和缎带，能力提升 */
 A[777]={hit:600,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let i=0;i<5;i++){ const g=ease(cl((t-100-i*80)/300)); if(g<=0||t>1250) continue; const a=-Math.PI/2+(i-2)*.5; c.spr(i%2?'flower':'heart',tx+Math.cos(a)*tw*.45,ty-th*.1+Math.sin(a)*th*.45,i%2?PET:HT,2.2*g); }
   L.up(c,t,600,tx,ty,tw,th,FY); c.once(600,t,()=>glow(!c.fromMe,FY[2],2,500)); }; }};
 /* 灵魂冲击：用可爱的气场撞过去，身后跟着一串爱心 */
 A[789]={hit:540,total:1150,f:c=>{ const {fx,fy,tx,ty,ux,uy}=c; return t=>{
   L.ram(c,t,150,380,FY,15); if(t>150&&t<540){ const q=ease(cl((t-150)/380)); for(let i=1;i<5;i++) c.spr('heart',fx+(tx-fx)*q-ux*i*14,fy+(ty-fy)*q-uy*i*14-8,HT,2-i*.2); }
   impact(c,tx,ty,FY,t,540,1.6); burst(c,tx,ty,HT,'heart',t,560,6,1); c.once(540,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 /* 神奇蒸汽：喷出一大团粉色的蒸汽把对手包住 */
 A[790]={hit:620,total:1400,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1300,.4,'30,10,30');
   for(let k=0;k<10;k++){ const s0=40+k*40, q=cl((t-s0)/500); if(q<=0||t>1300||(t>1150&&fl(t))) continue; const x=fx+(tx-fx)*q+Math.sin(k*2)*tw*.3*q, y=fy+(ty-fy)*q+Math.cos(k*1.7)*th*.3*q, r=6+q*12; c.g.save(); c.g.globalAlpha=.75; c.disc(x,y,r,MIST[1]); c.disc(x-3,y-3,r*.6,MIST[2]); c.g.restore(); }
   sparkles(c,t,700,1300,tx,ty,tw,th,5); impact(c,tx,ty,FY,t,620,1.5); c.once(620,t,()=>{ jolt(!c.fromMe,5,8,600); c.shake(); }); }; }};
 /* 薄雾炸裂：身体放出大量薄雾然后炸开 */
 A[802]={hit:700,total:1400,f:c=>{ const {fx,fy,fw,cw,ch}=c; return t=>{
   if(t<700){ const g=cl(t/600); c.g.save(); c.g.globalAlpha=.6; c.disc(fx,fy,fw*.3*g,MIST[1]); c.g.restore(); }
   if(t>=650&&t<1300){ const q=(t-650)/650; for(let k=0;k<3;k++) c.ring(fx,fy,fw*.3+q*cw*.25-k*10,k%2?FY[1]:FY[2],4-k,.8); for(let i=0;i<12;i++){ const a=i*.524; c.spr('sparkle',fx+Math.cos(a)*q*cw*.25,fy+Math.sin(a)*q*cw*.2,FY,2); } }
   L.flash(c,t,700,'255,210,240',.6); impact(c,c.tx,c.ty,FY,t,700,1.6); c.once(700,t,()=>{ jolt(!c.fromMe,7,6,500); c.shake(); }); }; }};
 /* 魔法暴冲：裹着魔法光芒的轮子冲过去 */
 A[900]={hit:560,total:1200,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy}=c; return t=>{
   if(t<600){ const q=ease(cl((t-100)/460)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=fw*.22, a=t/30; c.ring(x,y,r,FY[0],6); c.ring(x,y,r,FY[1],3); for(let i=0;i<6;i++){ const aa=a+i*1.05; c.spr('sparkle',x+Math.cos(aa)*r,y+Math.sin(aa)*r,FY,1.3); } for(let i=1;i<5;i++) c.spr('sparkle',x-ux*(r+i*12),y-uy*(r+i*12),FY,1.5-i*.2); }
   impact(c,tx,ty,FY,t,560,1.5); c.once(560,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 /* 魅诱之声：带着心形的歌声包围对手 */
 A[914]={hit:600,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   L.waves(c,t,60,6,70,HT,3);
   if(t>500&&t<1250) for(let i=0;i<6;i++){ const a=t/250+i*1.05; c.spr(i%2?'heart':'note',tx+Math.cos(a)*tw*.5,ty+Math.sin(a)*th*.4,i%2?HT:FY,2); }
   impact(c,tx,ty,HT,t,600,1.1); c.once(600,t,()=>{ jolt(!c.fromMe,4,6,500); glow(!c.fromMe,HT[2],2,400); }); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 花朵加农炮（玛机雅娜）：胸口的花瓣展开成炮口，聚满能量后射出一道带花瓣的巨大光炮 */
 A[705]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy,nx,ny,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.6,'30,6,20');
   const mx=fx+ux*fw*.08, my=fy+uy*fw*.08;
   if(t<2100){ const g=ease(cl(t/1000)); for(let i=0;i<8;i++){ const a=i*.785+t/600, r=fw*.28*g; c.spr('leaf',mx+Math.cos(a)*r,my+Math.sin(a)*r,PET,2.5); } L.charge(c,t,500,2050,mx,my,fw*1.1,FY); if(t>1500){ c.ring(mx,my,fw*.35+fl(t)*3,FY[3],2); } }
   L.beam(c,t,1950,3200,mx,my,tx,ty,FY,30);
   if(t>2000&&t<3200) for(let i=0;i<10;i++){ const q=((t-2000)/500+i/10)%1, x=mx+(tx-mx)*q+nx*Math.sin(q*14+i)*18, y=my+(ty-my)*q+ny*Math.sin(q*14+i)*18; c.spr('leaf',x,y,PET,2.5); }
   if(t>2200&&t<3300){ for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((t/300+k/3)%1)*.6),FY[k%2?1:2],3); for(let i=0;i<6;i++){ const a=i*1.05+t/300; c.spr('flower',tx+Math.cos(a)*tw*.55,ty+Math.sin(a)*th*.45,PET,2.5); } }
   L.flash(c,t,2200,'255,210,235',.45); impact(c,tx,ty,FY,t,2200,2.2); impact(c,tx,ty,PET,t,2800,1.4);
   c.once(100,t,()=>glow(c.fromMe,FY[2],5,1800)); c.once(2200,t,()=>{ jolt(!c.fromMe,8,16,1100); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};
 /* 阳春风暴（眷恋云）：粉色的春风卷着花瓣和爱心，在对手身边卷成一道风暴 */
 A[831]={hit:2100,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, d=c.fromMe?1:-1, ps=Array.from({length:60},(_,i)=>({y:ch*rr(.1,.9),d:i*25,sp:rr(.7,1.3),k:i%3})); return t=>{ L.dim(c,t,0,3400,.55,'30,10,30');
   if(t<1300){ const g=cl(t/1000); for(let i=0;i<12;i++){ const a=i*.524+t/250; c.spr(i%2?'heart':'leaf',fx+Math.cos(a)*fw*.55*g,fy+Math.sin(a)*fh*.45*g,i%2?HT:PET,2); } }
   ps.forEach((p,i)=>{ if(t<700||t>3250) return; const q=((t-700-p.d)*p.sp/1300); if(q<0||q>1) return; const x=d>0?-20+q*(cw+40):cw+20-q*(cw+40), y=p.y+Math.sin(q*10+i)*14; c.spr(['leaf','heart','sparkle'][p.k],x,y,[PET,HT,SKY][p.k],2); c.line(x-d*8,y,x-d*30,y,1,SKY[2]); });
   if(t>=1800&&t<3300&&!(t>3150&&fl(t))){ const g=cl((t-1800)/300); for(let j=0;j<8;j++){ const y=ty+th*.5-j*th*.17, r=tw*(.3+j*.05)*g, a=t/45+j; c.ring(tx,y,r,j%2?FY[1]:SKY[2],3,.28); c.spr(j%2?'heart':'leaf',tx+Math.cos(a)*r,y+Math.sin(a)*r*.28,j%2?HT:PET,1.8); } }
   L.flash(c,t,2100,'255,215,240',.4); for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),k<3?FY:HT,t,2100+k*280,1.2);
   c.once(100,t,()=>glow(c.fromMe,FY[2],5,1200)); c.once(2100,t,()=>{ jolt(!c.fromMe,6,16,1100); c.shake(); }); }; }};

 L.reg(A,'妖精');
})();
/* ===== 第十三阶段 · 妖精系结束 ===== */
/* ===== 第十三阶段 · 恶系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const DK=PAL.恶;                                             /* 描边 / 暗 / 亮 / 白（暗紫灰） */
 const RED=['#2a0006','#901020','#ff4050','#ffd0d4'];         /* 恶意的红 */
 const VOID=['#08000c','#2a0a3a','#7030a0','#e0b0ff'];        /* 黑洞 / 异次元 */
 const RING=['#3a2a00','#c09020','#ffd860','#fff8d0'];        /* 胡帕的金环 */
 const KUB=['#0a0a14','#30304a','#8080b0','#e0e0ff'];         /* 武道熊师 */
 const FIRE=['#2a0008','#8a0a28','#e03050','#ffb0c0'];        /* 火焰鸟的恶火 */
 const GOLD=['#4a3400','#c89a20','#ffe060','#fffbe0'];
 const A={};
 const ink=(c,x,y,r)=>{ c.disc(x,y,r+1,DK[0]); c.disc(x,y,r,DK[1]); c.disc(x-r*.3,y-r*.3,r*.4,DK[2]); };
 const claw3=(c,t,t0,P,w=7,dir=1)=>{ const {tx,ty,tw,th}=c; if(t<t0||t>t0+450||(t>t0+330&&fl(t))) return; const q=cl((t-t0)/100); for(let j=-1;j<=1;j++) L.slash(c,tx+dir*tw*.4+j*10,ty-th*.45,tx-dir*tw*.3+j*10,ty+th*.45,q,P,w); };
 const sneak=(c,t,t0,t1)=>{ const {fx,fy,tx,ty}=c; if(t<t0||t>t1) return; const q=ease(cl((t-t0)/(t1-t0))); for(let i=0;i<5;i++){ const p=Math.max(0,q-i*.06); ink(c,fx+(tx-fx)*p,fy+(ty-fy)*p+12,7-i); } };

 /* 咬住：黑色的大牙一口咬下 */
 A[44]={hit:520,total:1150,f:c=>{ const {tx,ty}=c; return t=>{ L.bite(c,t,150,DK,5); impact(c,tx,ty,DK,t,520,1.2); c.once(520,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 /* 小偷：溜过去一抓，把道具顺走 */
 A[168]={hit:420,total:1250,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{
   sneak(c,t,60,400); claw3(c,t,320,DK,6);
   if(t>520&&t<1150){ const q=ease(cl((t-520)/500)), x=tx+(fx-tx)*q, y=ty+(fy-ty)*q-Math.sin(q*Math.PI)*30; c.spr('coin',x,y,GOLD,4); }
   impact(c,tx,ty,DK,t,420,1); c.once(420,t,()=>jolt(!c.fromMe,4,3,260)); }; }};
 /* 出奇一击：突然冒出来拍一下，对手吓得畏缩 */
 A[185]={hit:360,total:1000,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>150&&t<360){ const q=(t-150)/210; c.spr('fist',tx-c.ux*30*(1-q),ty,DK,4,c.ux<0); }
   if(t>360&&t<800){ c.spr('excl',tx+tw*.3,ty-th*.6,['#3a0000','#e02020','#ff9090','#fff'],3); }
   impact(c,tx,ty,DK,t,360,1.3); c.once(360,t,()=>{ jolt(!c.fromMe,6,3,260); c.shake(); }); }; }};
 /* 追打：一群黑影一个接一个打过去 */
 A[251]={hit:400,total:1300,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   for(let k=0;k<5;k++){ const o=(k-2)*10, s0=60+k*110; L.shot(c,t,s0,300,DK,0,10,(x,y)=>{ c.spr('fist',x+nx*o,y+ny*o,DK,3,c.ux<0); }); impact(c,tx+nx*o*.4,ty+ny*o*.4,DK,t,s0+300,.7); c.once(s0+300,t,()=>jolt(!c.fromMe,3,2,160)); } }; }};
 /* 追打（恶）：黑影连着冲 */
 A[228]={hit:420,total:1050,f:c=>{ const {tx,ty}=c; return t=>{ sneak(c,t,60,400); claw3(c,t,360,DK,7); impact(c,tx,ty,DK,t,420,1.1); c.once(420,t,()=>jolt(!c.fromMe,5,3,280)); }; }};
 /* 咬碎：巨大的黑牙狠狠咬碎 */
 A[242]={hit:560,total:1250,f:c=>{ const {tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1150,.35);
   L.bite(c,t,180,DK,7); if(t>540&&t<900) for(let i=0;i<6;i++){ const a=i*1.05, r=8+(t-540)/360*tw*.5; c.r(tx+Math.cos(a)*r-2,ty+Math.sin(a)*r-2,5,5,DK[2]); }
   impact(c,tx,ty,DK,t,560,1.6); c.once(560,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 /* 无理取闹：对手头上冒出怒气，被惹毛了 */
 A[259]={hit:600,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>200&&t<1200&&!(t>1050&&fl(t))){ const s=fl(t)?3:2.5, x=tx+tw*.3, y=ty-th*.6; c.line(x-6,y-6,x+6,y+6,s,RED[2]); c.line(x+6,y-6,x-6,y+6,s,RED[2]); c.line(x-6,y,x+6,y,s-1,RED[1]); }
   L.waves(c,t,60,3,90,DK,3); c.once(600,t,()=>{ jolt(!c.fromMe,3,8,500); glow(!c.fromMe,RED[2],2,400); }); }; }};
 /* 吹捧：一边鼓掌一边让对手飘飘然，结果混乱 */
 A[260]={hit:600,total:1300,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{
   if(t<700) for(let i=0;i<3;i++){ const q=((t/250)+i/3)%1; c.spr('note',fx+(i-1)*14,fy-fh*.6-q*20,DK,2); }
   if(t>600&&t<1250) for(let i=0;i<3;i++){ const a=t/150+i*2.1; c.spr('star',tx+Math.cos(a)*tw*.35,ty-th*.55+Math.sin(a)*5,['#5a4300','#e0b000','#ffe840','#fff'],1.5); }
   L.up(c,t,600,tx,ty,tw,th,RED); c.once(600,t,()=>jolt(!c.fromMe,3,6,500)); }; }};
 /* 临别礼物：身体化作黑影消失，对手能力下降 */
 A[262]={hit:700,total:1400,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1300,.45);
   if(t<700) for(let i=0;i<10;i++){ const q=((t/500)+i/10)%1; ink(c,fx+Math.cos(i*1.7)*fw*.3,fy+fh*.3-q*fh,4); }
   L.down(c,t,700,tx,ty,tw,th,DK); c.once(200,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{opacity:1},{opacity:.1,offset:.6},{opacity:1}],{duration:1200}); }catch(e){} }); }; }};
 /* 挑衅：对手头上冒出怒气，只能用攻击招式 */
 A[269]={hit:600,total:1250,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{
   if(t<700){ c.spr('excl',fx,fy-fh*.7,DK,3); }
   if(t>500&&t<1200&&!(t>1050&&fl(t))){ const x=tx+tw*.3, y=ty-th*.6, s=fl(t)?4:3; c.line(x-6,y-6,x+6,y+6,s,RED[2]); c.line(x+6,y-6,x-6,y+6,s,RED[2]); }
   c.once(600,t,()=>{ jolt(!c.fromMe,4,8,500); glow(!c.fromMe,RED[2],2,400); }); }; }};
 /* 拍落：一巴掌把对手的道具拍飞 */
 A[282]={hit:460,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>200&&t<600) L.slash(c,tx-tw*.5,ty-th*.2,tx+tw*.5,ty+th*.1,cl((t-200)/120),DK,12);
   if(t>460&&t<1150){ const q=(t-460)/690; c.spr('coin',tx+q*tw*1.2,ty-Math.sin(q*Math.PI)*th*.9+q*th*.6,GOLD,3); }
   impact(c,tx,ty,DK,t,460,1.4); c.once(460,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 /* 抢夺：伸出黑影的手，在对手前面张开等着抢 */
 A[289]={hit:600,total:1250,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1200&&!(t>1050&&fl(t))){ const g=ease(cl(t/300)); for(let i=0;i<5;i++){ const a=-Math.PI/2+(i-2)*.4; c.line(fx,fy,fx+Math.cos(a)*fw*.6*g,fy+Math.sin(a)*fh*.6*g,6,DK[0]); c.line(fx,fy,fx+Math.cos(a)*fw*.6*g,fy+Math.sin(a)*fh*.6*g,3,DK[2]); } }
   c.once(600,t,()=>glow(c.fromMe,DK[2],2,400)); }; }};
 /* 假哭：眼泪一颗颗掉下来，对手特防大降 */
 A[313]={hit:600,total:1300,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{
   for(let i=0;i<6;i++){ const q=((t/500)+i/6)%1; if(t>1100) continue; c.spr('drop',fx+(i%2?1:-1)*fw*.15,fy-fh*.3+q*fh*.6,['#0e2a66','#2e6fd8','#7cc4ff','#e8f6ff'],2); }
   L.down(c,t,600,tx,ty,tw,th,DK); c.once(600,t,()=>jolt(!c.fromMe,2,6,500)); }; }};
 /* 以牙还牙：受了攻击后，加倍奉还的一击 */
 A[371]={hit:500,total:1150,f:c=>{ const {tx,ty}=c; return t=>{ L.dim(c,t,0,1050,.35); L.hit(c,t,120,380,'fist',RED,5); impact(c,tx,ty,RED,t,500,1.6); c.once(500,t,()=>{ jolt(!c.fromMe,7,5,400); c.shake(); }); }; }};
 /* 恶意追击：对手倒地时用力补一刀 */
 A[372]={hit:440,total:1100,f:c=>{ const {tx,ty}=c; return t=>{ sneak(c,t,40,360); claw3(c,t,340,RED,8); impact(c,tx,ty,RED,t,440,1.3); c.once(440,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 /* 查封：对手身上贴上封条，不能用道具 */
 A[373]={hit:600,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>200&&t<1200&&!(t>1050&&fl(t))){ const g=ease(cl((t-200)/250)); c.r(tx-tw*.45*g,ty-6,tw*.9*g,12,DK[0]); c.r(tx-tw*.45*g+2,ty-4,tw*.9*g-4,8,RED[1]); c.r(tx-tw*.45*g+2,ty-4,tw*.9*g-4,2,RED[2]); }
   c.once(600,t,()=>glow(!c.fromMe,RED[2],2,400)); }; }};
 /* 投掷：把携带的道具扔过去 */
 A[374]={hit:500,total:1150,f:c=>{ const {tx,ty}=c; return t=>{ L.shot(c,t,60,440,DK,0,40,(x,y,q)=>{ c.g.save(); c.g.translate(x,y); c.g.rotate(t/40); c.spr('rock',0,0,DK,3); c.g.restore(); }); impact(c,tx,ty,DK,t,500,1.3); c.once(500,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 /* 惩罚：对手能力越高，打得越狠的一拳 */
 A[386]={hit:500,total:1150,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.hit(c,t,120,380,'fist',DK,5); L.down(c,t,520,tx,ty,tw,th,RED); impact(c,tx,ty,DK,t,500,1.4); c.once(500,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 /* 突袭：先下手为强，一道黑影快速冲过去 */
 A[389]={hit:300,total:950,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   if(t>40&&t<300){ const q=(t-40)/260; c.line(fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,4,DK[1]); c.line(fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,1,DK[3]); }
   if(t>=280&&t<650) L.slash(c,tx-tw*.5,ty+th*.3,tx+tw*.5,ty-th*.3,cl((t-280)/70),DK,9);
   impact(c,tx,ty,DK,t,300,1.2); c.once(300,t,()=>jolt(!c.fromMe,5,3,240)); }; }};
 /* 恶之波动：从身体放出一圈圈黑色的恶意波 */
 A[399]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1250,.45);
   for(let k=0;k<5;k++){ const s0=k*100, q=cl((t-s0)/600); if(q<=0||q>=1) continue; const R=fw*.3+q*Math.hypot(tx-fx,ty-fy)*.55; c.ring(fx,fy,R,DK[0],6,.8); c.ring(fx,fy,R,k%2?DK[1]:DK[2],3,.8); c.ring(fx,fy,R-3,VOID[3],1,.8); }
   impact(c,tx,ty,DK,t,600,1.4); c.once(600,t,()=>{ jolt(!c.fromMe,5,8,500); c.shake(); }); }; }};
 /* 暗袭要害：从影子里突然出现，一刀砍在要害 */
 A[400]={hit:480,total:1100,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   sneak(c,t,60,420); if(t>420&&t<800&&!(t>700&&fl(t))) L.slash(c,tx+tw*.5,ty-th*.5,tx-tw*.5,ty+th*.5,cl((t-420)/80),DK,11);
   if(t>480&&t<800) c.spr('star',tx+tw*.4,ty-th*.45,['#5a4300','#e0b000','#ffe840','#fff'],fl(t)?3:2);
   impact(c,tx,ty,DK,t,480,1.4); c.once(480,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 /* 掉包：和对手交换道具，两个道具交叉飞过 */
 A[415]={hit:600,total:1300,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{
   if(t>100&&t<900){ const q=ease(cl((t-100)/700)); c.spr('coin',fx+(tx-fx)*q,fy+(ty-fy)*q-Math.sin(q*Math.PI)*40,GOLD,3); c.spr('rock',tx+(fx-tx)*q,ty+(fy-ty)*q+Math.sin(q*Math.PI)*20,DK,3); }
   c.once(600,t,()=>glow(!c.fromMe,DK[2],2,400)); }; }};
 /* 诡计：在脑子里盘算坏主意，特攻大增 */
 A[417]={hit:700,total:1400,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ L.dim(c,t,0,1300,.45);
   if(t<1300){ const g=cl(t/400); for(let i=0;i<3;i++){ const a=t/200+i*2.1; c.spr('eye',fx+Math.cos(a)*fw*.45,fy-fh*.5+Math.sin(a)*8,['#2a0006','#901020','#ff4050','#ffd0d4'],2.5*g); } }
   L.up(c,t,700,fx,fy,fw,fh,DK,4); c.once(700,t,()=>glow(c.fromMe,RED[2],3,600)); }; }};
 /* 暗黑洞：对手脚下张开一个漆黑的洞，让它睡着 */
 A[464]={hit:800,total:1600,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1500,.55,'4,0,8');
   if(t<1500&&!(t>1350&&fl(t))){ const g=ease(cl(t/600)), R=tw*.6*g; for(let k=0;k<4;k++) c.ring(tx,ty+th*.35,R*(1-k*.18),VOID[k%2?1:2],4,.4); c.g.save(); c.g.globalAlpha=.5; c.disc(tx,ty+th*.35,R*.45,VOID[0]); c.g.restore(); for(let i=0;i<8;i++){ const a=t/150+i*.785; c.dot(tx+Math.cos(a)*R*.8,ty+th*.35+Math.sin(a)*R*.3,3,VOID[3]); } }
   if(t>800&&t<1500) for(let i=0;i<3;i++){ const q=((t-800)/600+i/3)%1; c.spr('z',tx+tw*.3+q*12,ty-th*.6-q*20,VOID,2+q); }
   c.once(800,t,()=>glow(!c.fromMe,VOID[2],2,500)); }; }};
 /* 磨爪：把爪子磨得锋利，火花四溅 */
 A[468]={hit:600,total:1250,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<900){ const x=fx+(c.fromMe?1:-1)*fw*.35; c.spr('claw',x,fy,DK,3); if(fl(t)) for(let i=0;i<4;i++) c.dot(x+rr(-10,10),fy+rr(-10,10),3,GOLD[2]); }
   L.up(c,t,600,fx,fy,fw,fh,DK); c.once(600,t,()=>glow(c.fromMe,DK[3],2,400)); }; }};
 /* 欺诈：借用对手的力量反打回去 */
 A[492]={hit:620,total:1300,f:c=>{ const {fx,fy,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1200,.4);
   if(t<500) for(let i=0;i<8;i++){ const q=cl((t-i*40)/400); if(q<=0||q>=1) continue; const x=tx+(fx-tx)*q, y=ty+(fy-ty)*q; L.orb(c,x,y,4,RED); }
   L.hit(c,t,400,220,'fist',RED,5); impact(c,tx,ty,RED,t,620,1.6); c.once(620,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 /* 延后：对手被一层黑影压住，动作变慢 */
 A[511]={hit:600,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>200&&t<1200){ const g=cl((t-200)/300); for(let i=0;i<5;i++) c.r(tx-tw*.4+i*tw*.2-2,ty-th*.6,4,th*1.1*g,DK[1]); }
   c.once(600,t,()=>glow(!c.fromMe,DK[2],2,400)); }; }};
 /* 暗黑爆破：一团黑雾冲过去炸开 */
 A[539]={hit:600,total:1300,f:c=>{ const {tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1200,.45);
   L.shot(c,t,60,500,DK,0,20,(x,y)=>{ for(let i=0;i<5;i++) ink(c,x+Math.cos(i*1.3)*8,y+Math.sin(i*1.7)*8,7); });
   if(t>=560&&t<1100){ const q=(t-560)/540; for(let i=0;i<10;i++){ const a=i*.63, r=10+q*tw*.6; ink(c,tx+Math.cos(a)*r,ty+Math.sin(a)*r*.6,Math.max(1,7-q*6)); } }
   impact(c,tx,ty,DK,t,600,1.6); c.once(600,t,()=>{ jolt(!c.fromMe,6,6,450); c.shake(); }); }; }};
 /* 大声咆哮：嘶吼出黑色声波，对手特攻下降 */
 A[555]={hit:560,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.waves(c,t,60,6,70,DK,4); L.down(c,t,560,tx,ty,tw,th,DK); impact(c,tx,ty,DK,t,560,1.1); c.once(560,t,()=>jolt(!c.fromMe,4,8,500)); }; }};
 /* 抛下狠话：放完狠话就溜，对手能力下降 */
 A[575]={hit:600,total:1300,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{
   if(t<700){ c.spr('excl',fx,fy-fh*.7,RED,3); } L.waves(c,t,100,3,90,RED,3); L.down(c,t,600,tx,ty,tw,th,DK);
   c.once(900,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{opacity:1},{opacity:0,offset:.5},{opacity:1}],{duration:400}); }catch(e){} }); }; }};
 /* 颠倒：对手身上的能力变化全部反过来 */
 A[576]={hit:600,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>100&&t<1200){ for(let i=0;i<4;i++){ const a=t/150+i*1.57, up=Math.sin(a)>0; const x=tx+Math.cos(a)*tw*.45, y=ty+Math.sin(a)*th*.2; if(up) c.tri(x-5,y,x+5,y,x,y-8,RED[2]); else c.tri(x-5,y,x+5,y,x,y+8,DK[2]); } }
   c.once(600,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'scaleY(1)'},{transform:'scaleY(-1)',offset:.5},{transform:'scaleY(1)'}],{duration:500,composite:'add'}); }catch(e){} }); }; }};
 /* ＤＤ金勾臂：甩出钩子一样的手臂勾过去 */
 A[663]={hit:500,total:1150,f:c=>{ const {tx,ty,tw}=c; return t=>{
   if(t>150&&t<700){ const q=ease(cl((t-150)/300)), a0=-2.6, a=a0+3*q, r=tw*.45; c.arc(tx,ty,r,a0,a,DK[0],12); c.arc(tx,ty,r,a0,a,DK[1],8); c.arc(tx,ty,r,Math.max(a0,a-.6),a,GOLD[2],3); c.spr('fist',tx+Math.cos(a)*r,ty+Math.sin(a)*r,DK,3); }
   impact(c,tx,ty,DK,t,500,1.5); c.once(500,t,()=>{ jolt(!c.fromMe,7,4,380); c.shake(); }); }; }};
 /* 地狱突刺：尖尖的黑刺扎进喉咙，让对手发不出声 */
 A[675]={hit:460,total:1100,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t>150&&t<560){ const q=ease(cl((t-150)/300)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, Lg=50; c.tri(x-ux*Lg+nx*12,y-uy*Lg+ny*12,x-ux*Lg-nx*12,y-uy*Lg-ny*12,x+ux*8,y+uy*8,DK[0]); c.tri(x-ux*(Lg-4)+nx*8,y-uy*(Lg-4)+ny*8,x-ux*(Lg-4)-nx*8,y-uy*(Lg-4)-ny*8,x+ux*4,y+uy*4,DK[2]); c.line(x-ux*(Lg-8),y-uy*(Lg-8),x,y,1,RED[2]); }
   impact(c,tx,ty,DK,t,460,1.4); c.once(460,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 /* 嚣张：越被加强越嚣张地撞过去 */
 A[681]={hit:520,total:1150,f:c=>{ const {tx,ty}=c; return t=>{ L.ram(c,t,150,370,DK,14); impact(c,tx,ty,DK,t,520,1.3); burst(c,tx,ty,DK,'star',t,540,6,1); c.once(520,t,()=>{ jolt(!c.fromMe,6,4,350); c.shake(); }); }; }};
 /* 狂舞挥打：乱挥着手臂，左右开弓 */
 A[693]={hit:300,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<4;k++){ const s0=150+k*180, d=k%2?1:-1; if(t>s0&&t<s0+250&&!(t>s0+180&&fl(t))) L.slash(c,tx+d*tw*.5,ty-th*.3+k*6,tx-d*tw*.4,ty+th*.2+k*6,cl((t-s0)/80),DK,8); impact(c,tx+d*8,ty,DK,t,s0+80,.8); c.once(s0+80,t,()=>jolt(!c.fromMe,4,2,180)); } }; }};
 /* 紧咬不放：死死咬住不放 */
 A[746]={hit:520,total:1350,f:c=>{ const {tx,ty}=c; return t=>{ L.bite(c,t,150,DK,6); if(t>500&&t<1200&&!(t>1050&&fl(t))) L.bite(c,450,150,DK,6); impact(c,tx,ty,DK,t,520,1.3); impact(c,tx,ty,DK,t,800,.8); c.once(520,t,()=>{ jolt(!c.fromMe,4,10,700); c.shake(); }); }; }};
 /* 拦堵：张开双臂挡在前面，碰到的对手防御下降 */
 A[792]={hit:500,total:1250,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1200&&!(t>1050&&fl(t))){ const g=ease(cl(t/250)), x=fx+(c.fromMe?1:-1)*fw*.5; c.r(x-4,fy-fh*.55*g,8,fh*1.1*g,DK[0]); c.r(x-3,fy-fh*.55*g,6,fh*1.1*g,DK[1]); c.line(x-fw*.3*g,fy-fh*.2,x+fw*.3*g,fy-fh*.2,5,DK[2]); for(let i=0;i<4;i++) c.tri(x-6,fy-fh*.4+i*fh*.25,x+6,fy-fh*.4+i*fh*.25,x+(c.fromMe?1:-1)*14,fy-fh*.35+i*fh*.25,RED[1]); }
   c.once(400,t,()=>glow(c.fromMe,DK[2],2,500)); }; }};
 /* 假跪真撞：假装下跪，然后突然一头撞上去 */
 A[793]={hit:700,total:1430,f:c=>{ const {fx,fy,fh,tx,ty}=c; return t=>{
   if(t<500){ c.spr('sweat',fx+12,fy-fh*.6,['#0e2a66','#2e6fd8','#7cc4ff','#e8f6ff'],2); }
   if(t>500&&t<700){ c.spr('excl',fx,fy-fh*.7,RED,3); }
   L.ram(c,t,500,200,DK,16); impact(c,tx,ty,DK,t,700,1.7); c.once(700,t,()=>{ jolt(!c.fromMe,8,5,450); c.shake(); });
   c.once(50,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{transform:'scaleY(1)'},{transform:'scaleY(.8)',offset:.4},{transform:'scaleY(.8)',offset:.9},{transform:'scaleY(1)'}],{duration:500,composite:'add'}); }catch(e){} }); }; }};
 /* 泄愤：能力被降低后，把怒气发泄出来 */
 A[808]={hit:520,total:1200,f:c=>{ const {tx,ty}=c; return t=>{ L.dim(c,t,0,1100,.35,'30,0,4'); L.ram(c,t,150,370,RED,15); impact(c,tx,ty,RED,t,520,1.6); c.once(520,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 /* 秘剑・千重涛：用刀一样的贝壳斩出层层黑浪 */
 A[845]={hit:500,total:1400,f:c=>{ const {tx,ty,tw,th}=c, W=['#0a1a30','#2050a0','#70b0ff','#e0f0ff']; return t=>{ L.dim(c,t,0,1300,.4);
   for(let k=0;k<3;k++){ const s0=150+k*200; if(t>s0&&t<s0+400&&!(t>s0+300&&fl(t))) L.slash(c,tx+(k%2?-1:1)*tw*.5,ty-th*.5+k*8,tx-(k%2?-1:1)*tw*.5,ty+th*.4+k*8,cl((t-s0)/90),k===1?W:DK,10); impact(c,tx,ty,DK,t,s0+90,.9); c.once(s0+90,t,()=>jolt(!c.fromMe,4,3,200)); }
   if(t>700&&t<1300) for(let i=0;i<6;i++){ const q=(t-700)/600; c.disc(tx+(i-2.5)*tw*.2,ty+th*.45-Math.sin(q*Math.PI+i)*10,6,W[1]); } }; }};
 /* 仆刀：把对手绊倒，腰间的刀一闪 */
 A[869]={hit:500,total:1200,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1100,.35);
   if(t>100&&t<500){ const g=(t-100)/400; c.spr('sword',tx+tw*.6,ty+th*.2,GOLD,3+g); }
   if(t>480&&t<900&&!(t>800&&fl(t))) L.slash(c,tx-tw*.6,ty+th*.3,tx+tw*.6,ty-th*.1,cl((t-480)/60),GOLD,10);
   impact(c,tx,ty,DK,t,500,1.5); c.once(500,t,()=>{ jolt(!c.fromMe,7,4,380); c.shake(); }); }; }};
 /* 大灾难：漆黑的怨气从天而降，削掉对手一半体力 */
 A[877]={hit:800,total:1500,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1400,.6,'6,0,10');
   for(let i=0;i<8;i++){ const s0=100+i*60, q=cl((t-s0)/500); if(q<=0||q>=1) continue; ink(c,tx+(i-3.5)*tw*.15,-10+(ty+10)*q,8); }
   if(t>700&&t<1350){ const q=(t-700)/650; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+q*.6)-k*6,VOID[k+1],4-k); }
   impact(c,tx,ty,VOID,t,800,1.8); c.once(800,t,()=>{ jolt(!c.fromMe,6,10,700); c.shake(); }); }; }};
 /* 复仇：同伴倒下后，带着怒火的一击 */
 A[894]={hit:520,total:1200,f:c=>{ const {fx,fy,fw}=c; return t=>{ L.dim(c,t,0,1100,.45,'20,0,4'); L.charge(c,t,0,300,fx,fy,fw*.6,RED); L.ram(c,t,250,270,RED,15); impact(c,c.tx,c.ty,RED,t,520,1.8); c.once(520,t,()=>{ jolt(!c.fromMe,8,5,450); c.shake(); }); }; }};
 /* 黑暗暴冲：裹着黑气的轮子冲过去 */
 A[897]={hit:560,total:1200,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy}=c; return t=>{
   if(t<600){ const q=ease(cl((t-100)/460)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=fw*.22, a=t/30; c.ring(x,y,r,DK[0],6); c.ring(x,y,r,DK[1],3); for(let i=0;i<6;i++){ const aa=a+i*1.05; c.line(x,y,x+Math.cos(aa)*r,y+Math.sin(aa)*r,2,DK[2]); } for(let i=1;i<6;i++) ink(c,x-ux*(r+i*10),y-uy*(r+i*10),6-i); }
   impact(c,tx,ty,DK,t,560,1.5); c.once(560,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 /* 坏坏领域：黑色的坏能量裹住身体冲过去 */
 A[737]={hit:600,total:1430,f:c=>{ const {fx,fy,fw,tx,ty}=c; return t=>{ L.dim(c,t,0,1300,.5);
   L.charge(c,t,0,350,fx,fy,fw*.7,VOID); L.ram(c,t,330,270,VOID,16); impact(c,tx,ty,VOID,t,600,1.8); burst(c,tx,ty,VOID,'star',t,620,8,1.2); c.once(600,t,()=>{ jolt(!c.fromMe,8,5,450); c.shake(); }); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 异次元猛攻（胡帕）：头顶出现好几个金色圆环，异次元里伸出拳头从四面八方打向对手 */
 A[621]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, rs=[[-.7,-.5],[.7,-.6],[0,-.95],[-.9,.25],[.9,.2]]; return t=>{ L.dim(c,t,0,3400,.6,'10,0,20');
   if(t<1200){ const g=cl(t/900); for(let i=0;i<3;i++){ const a=t/300+i*2.1; c.ring(fx+Math.cos(a)*fw*.5,fy-fh*.7+Math.sin(a)*8,10*g,RING[2],3); c.ring(fx+Math.cos(a)*fw*.5,fy-fh*.7+Math.sin(a)*8,10*g,RING[0],1); } }
   rs.forEach(([ox,oy],i)=>{ const rx=tx+ox*tw*1.1, ry=ty+oy*th*1.1, g=ease(cl((t-900-i*80)/300)); if(t<900+i*80||t>3300||(t>3150&&fl(t))) return; c.ring(rx,ry,16*g,RING[0],6,.9); c.ring(rx,ry,16*g,RING[2],3,.9); c.g.save(); c.g.globalAlpha=.9; c.disc(rx,ry,12*g,VOID[0]); c.g.restore(); c.ring(rx,ry,10*g,VOID[2],1,.9);
     const s0=1700+i*130; if(t>s0&&t<s0+400){ const q=cl((t-s0)/150)*(t>s0+300?(s0+400-t)/100:1), x=rx+(tx-rx)*q*.75, y=ry+(ty-ry)*q*.75; c.line(rx,ry,x,y,10,VOID[1]); c.spr('fist',x,y,VOID,3.5,tx<rx); impact(c,tx+ox*8,ty+oy*8,VOID,t,s0+150,.9); c.once(s0+150,t,()=>jolt(!c.fromMe,5,3,200)); } });
   L.flash(c,t,2400,'230,190,255',.5); impact(c,tx,ty,VOID,t,2400,2); burst(c,tx,ty,RING,'star',t,2450,12,1.5);
   c.once(100,t,()=>glow(c.fromMe,RING[2],5,1200)); c.once(2400,t,()=>{ jolt(!c.fromMe,8,10,900); c.shake(); }); }; }};
 /* 暗冥强击（武道熊师·一击流）：气势凝聚，黑色的拳头一击贯穿要害 */
 A[817]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy,nx,ny,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.65,'4,4,10');
   if(t<2000){ const g=cl(t/1600); for(let i=0;i<14;i++){ const a=i*.449, r=fw*(1.2-((t/700+i/14)%1)*.8); c.line(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.7,fx+Math.cos(a)*(r+12),fy+Math.sin(a)*(r+12)*.7,3,i%2?KUB[2]:KUB[3]); } c.ring(fx,fy,fw*(.3+g*.15)+fl(t)*3,KUB[2],3); if(t>1500){ c.spr('fist',fx+ux*fw*.4,fy+uy*fw*.4,KUB,4+fl(t),ux<0); } }
   if(t>=2000&&t<2320){ const q=ease(cl((t-2000)/300)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.spr('fist',x,y,KUB,6,ux<0); L.speed(c,x,y,ux,uy,nx,ny,8,70,KUB); }
   if(t>=2300&&t<2900){ const q=(t-2300)/600; c.line(tx-ux*20,ty-uy*20,tx+ux*(40+q*cw*.4),ty+uy*(40+q*cw*.4),8*(1-q)+2,KUB[3]); c.line(tx-ux*20,ty-uy*20,tx+ux*(40+q*cw*.4),ty+uy*(40+q*cw*.4),3,KUB[2]); }
   if(t>2300&&t<3200) c.spr('star',tx+tw*.4,ty-th*.45,['#5a4300','#e0b000','#ffe840','#fff'],fl(t)?3.5:2.5);
   L.flash(c,t,2300,'240,240,255',.7); impact(c,tx,ty,KUB,t,2300,2.3);
   c.once(100,t,()=>glow(c.fromMe,KUB[3],5,1800)); c.once(2300,t,()=>{ jolt(!c.fromMe,12,8,900); c.shake(); }); c.once(2700,t,()=>c.shake()); }; }};
 /* 怒火中烧（伽勒尔火焰鸟）：全身燃起暗红色的恶火，火海吞没对手 */
 A[822]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy,nx,ny,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.65,'20,0,6');
   if(t<1800){ const g=cl(t/1400); for(let i=0;i<12;i++){ const q=((t/500)+i/12)%1, a=i*.524; c.spr('flame',fx+Math.cos(a)*fw*.45*g,fy+fh*.3-q*fh*.9,FIRE,2+g); } }
   for(let k=0;k<20;k++){ const s0=1500+k*30, q=cl((t-s0)/500); if(q<=0||q>=1) continue; const sp=Math.sin(k*1.7)*.4*q, x=fx+(tx-fx)*q+nx*sp*tw, y=fy+(ty-fy)*q+ny*sp*tw; c.spr('flame',x,y,FIRE,2+q*1.5); }
   if(t>=2100&&t<3350&&!(t>3200&&fl(t))) for(let i=0;i<9;i++){ const x=tx+(i-4)*tw*.14, q=((t-2100)/450+i/9)%1; c.spr('flame',x,ty+th*.5-q*th*1.2,FIRE,2.8-q); }
   L.flash(c,t,2200,'255,120,150',.5); impact(c,tx,ty,FIRE,t,2200,2); impact(c,tx,ty,DK,t,2800,1.3);
   c.once(100,t,()=>glow(c.fromMe,FIRE[2],5,1600)); c.once(2200,t,()=>{ jolt(!c.fromMe,6,14,1100); glow(!c.fromMe,FIRE[2],4,900); c.shake(); }); }; }};

 L.reg(A,'恶');
})();
/* ===== 第十三阶段 · 恶系结束 ===== */
/* ===== 第十三阶段 · 格斗系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const FT=PAL.格斗;                                           /* 描边 / 暗 / 亮 / 白（橙褐） */
 const AUR=['#0a2a60','#3080e0','#90d0ff','#ffffff'];         /* 波导 */
 const KI=['#5a3000','#f0a020','#ffe080','#ffffff'];          /* 真气 */
 const SW=['#204060','#80b0d8','#e0f0ff','#ffffff'];          /* 剑光 */
 const BOLT=['#5a4300','#e0b000','#ffe840','#ffffd0'];        /* 闪电鸟 */
 const ZAP=['#2a1040','#c060e0','#f0c0ff','#ffffff'];         /* 故勒顿 / 流星突击 */
 const A={};
 const kick=(c,t,t0,dur,sc=4,P=FT)=>L.hit(c,t,t0,dur,'foot',P,sc);
 const punch=(c,t,t0,dur,sc=4,P=FT)=>L.hit(c,t,t0,dur,'fist',P,sc);
 const chop=(c,t,t0,P=FT,w=10)=>{ const {tx,ty,tw,th}=c; if(t<t0||t>t0+400||(t>t0+300&&fl(t))) return; L.slash(c,tx-tw*.1,ty-th*.6,tx+tw*.1,ty+th*.5,cl((t-t0)/90),P,w); };
 const flip=(c,me,dur=700)=>{ const im=spEl(me); if(!im||!im.animate) return; try{ im.animate([{transform:'translateY(0) rotate(0)'},{transform:'translateY(-40px) rotate(180deg)',offset:.5},{transform:'translateY(0) rotate(360deg)'}],{duration:dur,composite:'add'}); }catch(e){} };

 A[2]={hit:420,total:1050,f:c=>{ const {tx,ty}=c; return t=>{ chop(c,t,300,FT,11); impact(c,tx,ty,FT,t,420,1.3); c.once(420,t,()=>{ jolt(!c.fromMe,6,4,300); c.shake(); }); }; }};
 A[24]={hit:360,total:1150,f:c=>{ const {tx,ty}=c; return t=>{ kick(c,t,100,260,4); kick(c,t,450,260,4); impact(c,tx,ty,FT,t,360,1); impact(c,tx,ty,FT,t,710,1.1); c.once(360,t,()=>jolt(!c.fromMe,4,3,200)); c.once(710,t,()=>jolt(!c.fromMe,5,3,220)); }; }};
 A[26]={hit:600,total:1200,f:c=>{ const {fx,fy,fh,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t>100&&t<620){ const q=ease(cl((t-100)/500)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*fh*.9; c.spr('foot',x,y,FT,5,ux<0); L.speed(c,x,y,ux,uy,nx,ny,5,30,FT); }
   impact(c,tx,ty,FT,t,600,1.7); burst(c,tx,ty,FT,'star',t,620,8,1.2); c.once(600,t,()=>{ jolt(!c.fromMe,8,5,450); c.shake(); }); }; }};
 A[27]={hit:500,total:1150,f:c=>{ const {tx,ty,tw}=c; return t=>{
   if(t>150&&t<700){ const q=ease(cl((t-150)/350)), a=-Math.PI+q*Math.PI*2, r=tw*.45; c.arc(tx,ty,r,-Math.PI,a,FT[1],8); c.arc(tx,ty,r,Math.max(-Math.PI,a-.8),a,FT[2],4); c.spr('foot',tx+Math.cos(a)*r,ty+Math.sin(a)*r*.6,FT,4); }
   impact(c,tx,ty,FT,t,500,1.4); c.once(500,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 A[66]={hit:700,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>150&&t<800){ const q=(t-150)/650; for(let i=0;i<6;i++){ const a=q*Math.PI*4+i*1.05; c.dot(tx+Math.cos(a)*tw*.45,ty+Math.sin(a)*th*.3,5,i%2?FT[1]:FT[2]); } }
   for(let k=0;k<3;k++) impact(c,tx+rr(-8,8),ty+rr(-8,8),FT,t,400+k*150,.8); c.once(700,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); c.once(100,t,()=>L.lunge(c,.8,800)); }; }};
 A[67]={hit:440,total:1100,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>200&&t<500){ const q=ease(cl((t-200)/240)); c.spr('foot',tx-tw*.6+q*tw*.6,ty+th*.4,FT,4); c.line(tx-tw*.6,ty+th*.45,tx-tw*.6+q*tw*.9,ty+th*.45,3,FT[2]); }
   impact(c,tx,ty+th*.3,FT,t,440,1.3); c.once(440,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'rotate(0)'},{transform:'rotate(-20deg)',offset:.4},{transform:'rotate(0)'}],{duration:500,composite:'add'}); }catch(e){} c.shake(); }); }; }};
 A[68]={hit:520,total:1250,f:c=>{ const {fx,fy,fw,tx,ty}=c; return t=>{ L.dim(c,t,0,1150,.4,'30,6,0'); L.charge(c,t,0,300,fx,fy,fw*.6,FT); punch(c,t,250,270,6,['#3a0a00','#e04010','#ffa060','#fff']); impact(c,tx,ty,FT,t,520,2); c.once(520,t,()=>{ jolt(!c.fromMe,9,5,450); c.shake(); }); }; }};
 A[69]={hit:800,total:1400,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>800&&t<1200){ const q=(t-800)/400; c.ring(tx,ty+th*.45,tw*(.4+q*.6),FT[2],4,.3); }
   impact(c,tx,ty+th*.2,FT,t,800,1.8); c.once(100,t,()=>flip(c,!c.fromMe,700)); c.once(800,t,()=>{ L.shake(!c.fromMe,8,4,400); c.shake(); }); }; }};
 A[136]={hit:620,total:1250,f:c=>{ const {fx,fy,fh,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t>100&&t<640){ const q=ease(cl((t-100)/520)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*fh; L.orb(c,x,y,10,FT); c.spr('foot',x,y,FT,4,ux<0); L.speed(c,x,y,ux,uy,nx,ny,6,40,FT); }
   L.flash(c,t,620,'255,220,180',.4); impact(c,tx,ty,FT,t,620,2); burst(c,tx,ty,FT,'star',t,640,10,1.4); c.once(620,t,()=>{ jolt(!c.fromMe,9,5,500); c.shake(); }); }; }};
 A[167]={hit:300,total:1400,f:c=>{ const {tx,ty}=c; return t=>{ for(let k=0;k<3;k++){ kick(c,t,80+k*330,220,3+k*.6); impact(c,tx,ty,FT,t,300+k*330,.8+k*.3); c.once(300+k*330,t,()=>jolt(!c.fromMe,3+k*2,3,200)); } }; }};
 A[179]={hit:520,total:1250,f:c=>{ const {fx,fy,fw,tx,ty}=c; return t=>{ L.dim(c,t,0,1150,.45,'30,0,0'); L.charge(c,t,0,300,fx,fy,fw*.7,['#3a0000','#e02020','#ff9090','#fff']); L.ram(c,t,250,270,['#3a0000','#e02020','#ff9090','#fff'],16); impact(c,tx,ty,FT,t,520,1.9); c.once(520,t,()=>{ jolt(!c.fromMe,9,5,450); c.shake(); }); }; }};
 A[183]={hit:300,total:900,f:c=>{ const {tx,ty}=c; return t=>{ punch(c,t,40,250,4); impact(c,tx,ty,FT,t,300,1.2); c.once(300,t,()=>jolt(!c.fromMe,4,3,240)); }; }};
 A[197]={hit:500,total:1100,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<1000&&!(t>850&&fl(t))) c.spr('eye',fx,fy-fh*.6,FT,3*ease(cl(t/200))); L.dome(c,t,200,1050,fx,fy,fw*.5,FT); c.once(500,t,()=>glow(c.fromMe,FT[2],2,400)); }; }};
 A[223]={hit:560,total:1250,f:c=>{ const {tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1150,.4); punch(c,t,140,400,5); if(t>560&&t<1000){ const q=(t-560)/440; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+q*.7)-k*8,FT[k+1],5-k); } impact(c,tx,ty,FT,t,560,2); c.once(560,t,()=>{ jolt(!c.fromMe,6,10,600); c.shake(); }); }; }};
 A[233]={hit:700,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>700&&t<1100){ const q=(t-700)/400; c.ring(tx,ty+th*.45,tw*(.4+q*.6),FT[2],4,.3); } impact(c,tx,ty+th*.2,FT,t,700,1.6); c.once(100,t,()=>flip(c,!c.fromMe,600)); c.once(700,t,()=>c.shake()); }; }};
 A[238]={hit:520,total:1200,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>250&&t<900&&!(t>780&&fl(t))){ L.slash(c,tx-tw*.5,ty-th*.5,tx+tw*.5,ty+th*.5,cl((t-250)/100),FT,11); if(t>380) L.slash(c,tx+tw*.5,ty-th*.5,tx-tw*.5,ty+th*.5,cl((t-380)/100),FT,11); } impact(c,tx,ty,FT,t,520,1.7); c.once(520,t,()=>{ jolt(!c.fromMe,8,5,420); c.shake(); }); }; }};
 A[249]={hit:420,total:1100,f:c=>{ const {tx,ty,tw}=c; return t=>{ punch(c,t,100,320,4); if(t>420&&t<900) for(let i=0;i<6;i++){ const a=i*1.05, r=8+(t-420)/480*tw*.5; c.spr('rock',tx+Math.cos(a)*r,ty+Math.sin(a)*r*.7+((t-420)/480)**2*20,PAL.岩石,1.5); } impact(c,tx,ty,FT,t,420,1.2); c.once(420,t,()=>jolt(!c.fromMe,5,3,260)); }; }};
 A[264]={hit:1100,total:1700,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1600,.5,'30,10,0');
   L.charge(c,t,0,800,fx,fy,fw*.9,KI); if(t<800) c.spr('fist',fx+c.ux*fw*.08,fy+c.uy*fw*.08,KI,4+fl(t),c.ux<0);
   punch(c,t,800,300,6,KI); if(t>1100&&t<1600){ const q=(t-1100)/500; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+q*.8)-k*8,KI[k+1],5-k); }
   L.flash(c,t,1100,'255,230,160'); impact(c,tx,ty,KI,t,1100,2.2); c.once(1100,t,()=>{ jolt(!c.fromMe,10,6,600); c.shake(); }); }; }};
 A[276]={hit:600,total:1350,f:c=>{ const {tx,ty}=c; return t=>{ L.dim(c,t,0,1250,.45); for(let k=0;k<3;k++){ punch(c,t,80+k*160,220,4.5); impact(c,tx+rr(-8,8),ty+rr(-8,8),FT,t,300+k*160,1.1); } impact(c,tx,ty,FT,t,600,1.9); c.once(600,t,()=>{ jolt(!c.fromMe,9,6,500); c.shake(); }); c.once(900,t,()=>jolt(c.fromMe,3,3,240)); }; }};
 A[279]={hit:500,total:1150,f:c=>{ const {tx,ty}=c; return t=>{ L.dim(c,t,0,1050,.35,'30,0,0'); punch(c,t,120,380,5,['#3a0000','#e02020','#ff9090','#fff']); impact(c,tx,ty,FT,t,500,1.6); c.once(500,t,()=>{ jolt(!c.fromMe,7,5,400); c.shake(); }); }; }};
 A[280]={hit:440,total:1100,f:c=>{ const {tx,ty,tw}=c; return t=>{ chop(c,t,320,FT,13); if(t>440&&t<800){ const q=(t-440)/360; c.r(tx-tw*.4-q*12,ty-4,tw*.35,6,PAL.钢[2]); c.r(tx+q*12+4,ty-4,tw*.35,6,PAL.钢[2]); } impact(c,tx,ty,FT,t,440,1.5); c.once(440,t,()=>{ jolt(!c.fromMe,7,4,350); c.shake(); }); }; }};
 A[292]={hit:250,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ for(let k=0;k<5;k++){ const s0=60+k*190; if(t>s0&&t<s0+180) c.spr('fist',tx+(k%2?1:-1)*tw*.3-c.ux*14*(1-cl((t-s0)/100)),ty-th*.2+k*6,FT,3.5,c.ux<0); impact(c,tx+(k%2?6:-6),ty,FT,t,s0+100,.7); c.once(s0+100,t,()=>jolt(!c.fromMe,3,2,150)); } }; }};
 A[327]={hit:520,total:1200,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>200&&t<700){ const q=ease(cl((t-200)/320)), y=ty+th*.5-q*th*1.2; c.spr('fist',tx,y,FT,5); for(let i=1;i<5;i++) c.line(tx-8,y+i*10,tx-8,y+i*10+8,2,FT[2]); } impact(c,tx,ty-th*.2,FT,t,520,1.6); c.once(520,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(-24px)',offset:.4},{transform:'translateY(0)'}],{duration:500,composite:'add'}); }catch(e){} c.shake(); }); }; }};
 A[339]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<1000) for(let s=-1;s<=1;s+=2) c.spr('fist',fx+s*fw*.5,fy-fh*.2-Math.abs(Math.sin(t/120))*6,FT,3,s<0); L.up(c,t,500,fx,fy,fw,fh,FT); c.once(500,t,()=>glow(c.fromMe,FT[2],3,600)); }; }};
 A[358]={hit:440,total:1100,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>200&&t<600){ const q=ease(cl((t-200)/200)); c.spr('fist',tx-tw*.6+q*tw*.5,ty-th*.1,FT,4); } if(t>440&&t<800) c.spr('excl',tx+tw*.3,ty-th*.6,FT,3); impact(c,tx,ty,FT,t,440,1.3); c.once(440,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 A[359]={hit:600,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>100&&t<640){ const q=t<400?ease(cl((t-100)/300))*.2:.2+ease(cl((t-400)/200))*.8, y=ty-th*1.2+th*1.1*q; c.spr('fist',tx,y,FT,7); } if(t>600&&t<1000){ const q=(t-600)/400; c.ring(tx,ty+th*.45,tw*(.4+q*.6),FT[2],4,.3); } impact(c,tx,ty,FT,t,600,1.9); c.once(600,t,()=>{ L.shake(!c.fromMe,10,5,500); c.shake(); }); }; }};
 A[370]={hit:300,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1250,.4); for(let k=0;k<6;k++){ const s0=80+k*130, d=k%2?1:-1; if(t>s0&&t<s0+150) c.spr(k%3===2?'foot':'fist',tx+d*tw*.3,ty-th*.25+((k*37)%5)*th*.12,FT,4,c.ux<0); impact(c,tx+d*8,ty+((k*23)%5-2)*6,FT,t,s0+60,.9); c.once(s0+60,t,()=>jolt(!c.fromMe,4,2,140)); } c.once(900,t,()=>c.shake()); }; }};
 A[395]={hit:420,total:1100,f:c=>{ const {tx,ty,tw}=c; return t=>{ punch(c,t,100,320,4,AUR); if(t>420&&t<900){ const q=(t-420)/480; c.ring(tx,ty,tw*(.2+q*.6),AUR[2],3); } impact(c,tx,ty,AUR,t,420,1.4); c.once(420,t,()=>jolt(!c.fromMe,5,6,400)); }; }};
 A[396]={hit:600,total:1300,f:c=>{ const {fx,fy,fw,tx,ty}=c; return t=>{ L.charge(c,t,0,400,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.6,AUR); L.shot(c,t,350,250,AUR,12); impact(c,tx,ty,AUR,t,600,1.6); burst(c,tx,ty,AUR,'orb',t,620,10,1.2); c.once(600,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[409]={hit:480,total:1350,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{ punch(c,t,100,380,4,['#1a4a1a','#50b050','#a0e890','#f0fff0']); for(let i=0;i<6;i++){ const s0=600+i*60, q=cl((t-s0)/420); if(q<=0||q>=1) continue; L.orb(c,tx+(fx-tx)*q,ty+(fy-ty)*q-Math.sin(q*Math.PI)*16,4,['#1a4a1a','#50b050','#a0e890','#f0fff0']); } impact(c,tx,ty,FT,t,480,1.2); c.once(480,t,()=>jolt(!c.fromMe,5,3,260)); c.once(1100,t,()=>glow(c.fromMe,'#a0e890',2,400)); }; }};
 A[410]={hit:360,total:1000,f:c=>{ const {tx,ty}=c; return t=>{ L.waves(c,t,40,3,60,AUR,4); impact(c,tx,ty,AUR,t,360,1.1); c.once(360,t,()=>jolt(!c.fromMe,4,3,240)); }; }};
 A[411]={hit:800,total:1500,f:c=>{ const {fx,fy,fw,tx,ty,tw}=c; return t=>{ L.dim(c,t,0,1400,.5,'30,10,0'); L.charge(c,t,0,550,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.9,KI); L.shot(c,t,500,300,KI,16); if(t>800&&t<1350){ const q=(t-800)/550; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+q*.8)-k*8,KI[k+1],5-k); } L.flash(c,t,800,'255,230,160',.5); impact(c,tx,ty,KI,t,800,2.1); c.once(800,t,()=>{ jolt(!c.fromMe,8,8,600); c.shake(); }); }; }};
 A[480]={hit:700,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>700&&t<1100){ const q=(t-700)/400; c.ring(tx,ty+th*.45,tw*(.4+q*.6),FT[2],4,.3); } impact(c,tx,ty+th*.2,FT,t,700,1.6); c.once(100,t,()=>flip(c,!c.fromMe,600)); c.once(700,t,()=>c.shake()); c.once(720,t,()=>c.spr('star',tx+tw*.4,ty-th*.45,['#5a4300','#e0b000','#ffe840','#fff'],3)); }; }};
 A[490]={hit:440,total:1100,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>200&&t<500){ const q=ease(cl((t-200)/240)); c.spr('foot',tx-tw*.6+q*tw*.6,ty+th*.35,FT,4.5); } impact(c,tx,ty+th*.3,FT,t,440,1.3); L.down(c,t,500,tx,ty,tw,th,FT); c.once(440,t,()=>{ jolt(!c.fromMe,5,4,300); c.shake(); }); }; }};
 A[501]={hit:500,total:1250,self:1,f:c=>{ const {fx,fy,fw}=c; return t=>{ L.dome(c,t,50,1200,fx,fy,fw*.6,FT); c.once(400,t,()=>glow(c.fromMe,FT[2],2,500)); }; }};
 A[509]={hit:700,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>700&&t<1100){ const q=(t-700)/400; c.ring(tx,ty+th*.45,tw*(.4+q*.6),FT[2],4,.3); } impact(c,tx,ty+th*.2,FT,t,700,1.5); c.once(100,t,()=>flip(c,!c.fromMe,600)); c.once(700,t,()=>c.shake()); }; }};
 A[515]={hit:600,total:1400,f:c=>{ const {fx,fy,fw,tx,ty}=c; return t=>{ L.dim(c,t,0,1300,.5,'30,0,0'); L.charge(c,t,0,400,fx,fy,fw*.8,['#3a0000','#e02020','#ff9090','#fff']); L.ram(c,t,350,250,FT,18); L.flash(c,t,600,'255,200,180',.5); impact(c,tx,ty,FT,t,600,2); c.once(600,t,()=>{ jolt(!c.fromMe,9,6,500); c.shake(); }); c.once(700,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{opacity:1},{opacity:.2,offset:.5},{opacity:1}],{duration:600}); }catch(e){} }); }; }};
 A[533]={hit:520,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1150,.4,'6,14,30'); if(t>150&&t<450){ const g=(t-150)/300; c.spr('sword',tx+tw*.6,ty-th*.6,SW,3+g*2); } if(t>420&&t<900&&!(t>800&&fl(t))) L.slash(c,tx+tw*.6,ty-th*.6,tx-tw*.6,ty+th*.5,cl((t-420)/90),SW,13); impact(c,tx,ty,SW,t,520,1.7); c.once(520,t,()=>{ jolt(!c.fromMe,8,5,420); c.shake(); }); }; }};
 A[560]={hit:640,total:1250,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ if(t>150&&t<640){ const q=ease(cl((t-150)/470)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*fh*.9; L.orb(c,x,y,18,FT); } if(t>=640&&t<1000){ const q=(t-640)/360; c.ring(tx,ty+th*.45,tw*(.4+q*.6),FT[2],4,.3); } impact(c,tx,ty,FT,t,640,1.9); c.once(640,t,()=>{ L.shake(!c.fromMe,10,5,500); c.shake(); }); }; }};
 A[561]={hit:500,total:1250,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<1200&&!(t>1050&&fl(t))){ const g=ease(cl(t/250)), x=fx+(c.fromMe?1:-1)*fw*.55, h=fh*1.1*g; c.r(x-fw*.18,fy+fh*.45-h,fw*.36,h,'#5a7020'); c.r(x-fw*.18+3,fy+fh*.45-h+3,fw*.36-6,h-6,'#a0b860'); for(let i=1;i<6;i++) c.r(x-fw*.18+3,fy+fh*.45-h+i*h/6,fw*.36-6,1,'#5a7020'); } c.once(400,t,()=>glow(c.fromMe,FT[2],2,500)); }; }};
 A[612]={hit:420,total:1100,f:c=>{ const {tx,ty,fx,fy,fw,fh}=c; return t=>{ punch(c,t,100,320,4); impact(c,tx,ty,FT,t,420,1.2); L.up(c,t,550,fx,fy,fw,fh,FT,2); c.once(420,t,()=>jolt(!c.fromMe,5,3,260)); }; }};
 A[748]={hit:700,total:1500,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ L.dim(c,t,0,1400,.45,'30,6,0'); for(let i=0;i<10;i++){ const q=((t/500)+i/10)%1; if(t>1300) continue; c.spr('flame',fx+Math.cos(i*1.7)*fw*.45,fy+fh*.35-q*fh,['#3a0a00','#e04010','#ffa060','#fff'],2); } L.up(c,t,700,fx,fy,fw,fh,FT,4); c.once(700,t,()=>glow(c.fromMe,FT[2],4,700)); }; }};
 A[753]={hit:700,total:1500,f:c=>{ const {tx,ty,tw,th}=c, OC=['#3a0a20','#c04080','#f090c0','#fff']; return t=>{ if(t>200&&t<1400&&!(t>1250&&fl(t))){ const g=ease(cl((t-200)/400)); for(let j=0;j<4;j++){ const a0=j*1.57+t/400; c.arc(tx,ty,tw*(.6-g*.15),a0,a0+1.2,OC[0],8); c.arc(tx,ty,tw*(.6-g*.15),a0,a0+1.2,OC[1],5); for(let i=0;i<3;i++){ const a=a0+.3+i*.3; c.dot(tx+Math.cos(a)*tw*(.6-g*.15),ty+Math.sin(a)*tw*(.6-g*.15),3,OC[3]); } } } L.down(c,t,800,tx,ty,tw,th,FT); c.once(700,t,()=>jolt(!c.fromMe,3,10,700)); }; }};
 A[776]={hit:520,total:1150,f:c=>{ const {tx,ty}=c; return t=>{ L.ram(c,t,150,370,FT,15); impact(c,tx,ty,FT,t,520,1.6); c.once(520,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 A[811]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<1000) c.spr('fist',fx+(c.fromMe?1:-1)*fw*.4,fy-fh*.4-Math.abs(Math.sin(t/100))*8,FT,3,!c.fromMe); L.up(c,t,500,fx,fy,fw,fh,FT); c.once(500,t,()=>glow(c.fromMe,FT[2],2,500)); }; }};
 A[837]={hit:700,total:1500,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<1400) for(let i=0;i<6;i++){ const a=t/150+i*1.05; c.spr(i%2?'star':'note',fx+Math.cos(a)*fw*.55,fy+Math.sin(a)*fh*.3,FT,2); } L.up(c,t,600,fx,fy,fw,fh,FT,4); c.once(100,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{transform:'rotate(0)'},{transform:'rotate(-12deg)',offset:.25},{transform:'rotate(12deg)',offset:.75},{transform:'rotate(0)'}],{duration:700,iterations:2,composite:'add'}); }catch(e){} }); c.once(700,t,()=>glow(c.fromMe,FT[2],3,600)); }; }};
 A[853]={hit:620,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ if(t>150&&t<640){ const q=t<400?ease(cl((t-150)/250))*.3:.3+ease(cl((t-400)/220))*.7, y=ty-th*1.2+th*1.1*q; c.spr('foot',tx,y,FT,6); } if(t>620&&t<1000){ const q=(t-620)/380; c.ring(tx,ty+th*.45,tw*(.4+q*.6),FT[2],4,.3); } impact(c,tx,ty,FT,t,620,1.9); c.once(620,t,()=>{ L.shake(!c.fromMe,10,5,500); c.shake(); }); }; }};
 A[899]={hit:560,total:1200,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy}=c; return t=>{ if(t<600){ const q=ease(cl((t-100)/460)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=fw*.22, a=t/30; c.ring(x,y,r,FT[0],6); c.ring(x,y,r,FT[1],3); for(let i=0;i<6;i++){ const aa=a+i*1.05; c.line(x,y,x+Math.cos(aa)*r,y+Math.sin(aa)*r,2,FT[2]); } for(let i=1;i<5;i++) c.spr('fist',x-ux*(r+i*12),y-uy*(r+i*12),FT,1.5,ux<0); } impact(c,tx,ty,FT,t,560,1.5); c.once(560,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[918]={hit:300,total:950,f:c=>{ const {tx,ty}=c; return t=>{ punch(c,t,40,250,4.5); impact(c,tx,ty,FT,t,300,1.3); c.once(300,t,()=>{ jolt(!c.fromMe,5,3,260); c.shake(); }); }; }};
 /* 流星突击（武道熊师以外的专属；狗鬃系专属） */
 A[794]={hit:700,total:1430,f:c=>{ const {fx,fy,fw,tx,ty}=c; return t=>{ L.dim(c,t,0,1300,.5,'10,4,20'); L.charge(c,t,0,400,fx,fy,fw*.8,ZAP); L.ram(c,t,400,300,ZAP,18); L.flash(c,t,700,'230,200,255',.5); impact(c,tx,ty,ZAP,t,700,2); burst(c,tx,ty,ZAP,'star',t,720,10,1.4); c.once(700,t,()=>{ jolt(!c.fromMe,9,6,500); c.shake(); }); }; }};
 /* 三连箭 */
 A[843]={hit:480,total:1400,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{ for(let k=0;k<3;k++){ const o=(k-1)*10, s0=80+k*200; L.shot(c,t,s0,320,FT,0,10,(x,y,q)=>{ const a=Math.atan2(ty-fy,tx-fx); c.line(x-Math.cos(a)*26+nx*o,y-Math.sin(a)*26+ny*o,x+nx*o,y+ny*o,3,FT[1]); c.tri(x+nx*o+Math.cos(a)*8,y+ny*o+Math.sin(a)*8,x+nx*o-Math.sin(a)*5,y+ny*o+Math.cos(a)*5,x+nx*o+Math.sin(a)*5,y+ny*o-Math.cos(a)*5,FT[2]); }); impact(c,tx+nx*o*.5,ty+ny*o*.5,FT,t,s0+320,.9); c.once(s0+320,t,()=>jolt(!c.fromMe,4,3,200)); } }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 神秘之剑（凯路迪欧）：角化作一把发光的长剑，冲过去一剑斩下 */
 A[548]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch,ux,uy,nx,ny}=c; return t=>{ L.dim(c,t,0,3400,.6,'6,14,30');
   if(t<1800){ const g=ease(cl(t/1200)), x=fx, y=fy-fh*.5, Lg=fh*(.3+g*.9); c.line(x,y,x+Lg*.25,y-Lg,16,SW[0]); c.line(x,y,x+Lg*.25,y-Lg,11,SW[1]); c.line(x,y,x+Lg*.25,y-Lg,4,SW[3]); c.line(x-12,y-4,x+12,y+4,6,SW[0]); for(let i=0;i<8;i++){ const a=i*.785+t/150; c.dot(x+Lg*.12+Math.cos(a)*fw*.4,y-Lg*.5+Math.sin(a)*fh*.3,4,i%2?SW[2]:SW[3]); } }
   if(t>=1800&&t<2250){ const q=ease(cl((t-1800)/400)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; L.orb(c,x,y,12,SW); L.speed(c,x,y,ux,uy,nx,ny,8,60,SW); }
   for(let k=0;k<2;k++){ const s0=2200+k*220; if(t>s0&&t<s0+700&&!(t>s0+550&&fl(t))) L.slash(c,tx+(k?-1:1)*tw*.7,ty-th*.7,tx-(k?-1:1)*tw*.7,ty+th*.6,cl((t-s0)/100),SW,16); }
   L.flash(c,t,2300,'220,240,255',.7); impact(c,tx,ty,SW,t,2300,2.1); impact(c,tx,ty,FT,t,2520,1.6); burst(c,tx,ty,SW,'sparkle',t,2340,12,1.5);
   c.once(100,t,()=>glow(c.fromMe,SW[2],5,1500)); c.once(2300,t,()=>{ jolt(!c.fromMe,8,6,500); c.shake(); }); c.once(2520,t,()=>{ jolt(!c.fromMe,10,6,600); c.shake(); }); }; }};
 /* 雷鸣蹴击（伽勒尔闪电鸟）：全身缠着雷光，一记带电的飞踢 */
 A[823]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch,ux,uy,nx,ny}=c; return t=>{ L.dim(c,t,0,3400,.6,'20,14,0');
   const zig=(x0,y0,x1,y1,P)=>{ let px=x0, py=y0; for(let j=1;j<=5;j++){ const x=x0+(x1-x0)*j/5+rr(-6,6), y=y0+(y1-y0)*j/5+rr(-6,6); c.line(px,py,x,y,3,P[1]); c.line(px,py,x,y,1,P[3]); px=x; py=y; } };
   if(t<1700){ const g=cl(t/1300); for(let i=0;i<5;i++){ const a=t/80+i*1.26; zig(fx,fy,fx+Math.cos(a)*fw*(.4+g*.4),fy+Math.sin(a)*fh*(.4+g*.4),BOLT); } c.ring(fx,fy,fw*(.3+g*.2)+fl(t)*3,BOLT[2],2); }
   if(t>=1700&&t<2220){ const q=ease(cl((t-1700)/500)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*fh*.9; c.spr('foot',x,y,BOLT,6,ux<0); zig(x,y,x-ux*50+rr(-10,10),y-uy*50+rr(-10,10),BOLT); L.speed(c,x,y,ux,uy,nx,ny,6,50,BOLT); }
   if(t>2200&&t<3300) for(let i=0;i<8;i++){ const a=i*.785+t/150; zig(tx,ty,tx+Math.cos(a)*tw*.8*cl((t-2200)/200),ty+Math.sin(a)*th*.7*cl((t-2200)/200),BOLT); }
   L.flash(c,t,2200,'255,250,190',.4); impact(c,tx,ty,BOLT,t,2200,2.2); impact(c,tx,ty,FT,t,2750,1.4);
   c.once(100,t,()=>glow(c.fromMe,BOLT[2],5,1500)); c.once(2200,t,()=>{ jolt(!c.fromMe,10,12,1000); c.shake(); }); c.once(2750,t,()=>c.shake()); }; }};
 /* 全开猛撞（故勒顿）：全身迸发出能量，化作一道光猛撞过去 */
 A[878]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch,ux,uy,nx,ny}=c, KR=['#3a0a00','#e04010','#ffa040','#fff0c0']; return t=>{ L.dim(c,t,0,3400,.6,'30,6,0');
   if(t<1900){ const g=cl(t/1500); for(let i=0;i<16;i++){ const a=i*.393+t/300, r=fw*(.3+g*.25); c.line(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.8,fx+Math.cos(a)*(r+10+fl(t+i*33)*8),fy+Math.sin(a)*(r+10+fl(t+i*33)*8)*.8,3,i%2?KR[1]:KR[2]); } c.ring(fx,fy,fw*(.3+g*.25),KR[2],3); for(let i=0;i<6;i++){ const q=((t/400)+i/6)%1; c.r(fx-fw*.5+i*fw*.2,fy+fh*.45-q*fh*1.2,3,10,KR[3]); } }
   if(t>=1900&&t<2320){ const q=ease(cl((t-1900)/400)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; for(let i=8;i>0;i--) c.disc(x-ux*i*10,y-uy*i*10,Math.max(2,20-i*2),i%2?KR[1]:KR[2]); L.orb(c,x,y,20,KR); L.speed(c,x,y,ux,uy,nx,ny,8,70,KR); }
   if(t>=2300&&t<3300){ const g=(t-2300)/1000; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.3+((g+k*.33)%1)*.6),KR[k%2?1:2],4); }
   L.flash(c,t,2300,'255,220,170',.45); impact(c,tx,ty,KR,t,2300,2.3); impact(c,tx,ty,FT,t,2800,1.5); burst(c,tx,ty,KR,'star',t,2350,14,1.6);
   c.once(100,t,()=>glow(c.fromMe,KR[2],5,1800)); c.once(2300,t,()=>{ jolt(!c.fromMe,12,12,1000); c.shake(); }); c.once(2800,t,()=>c.shake()); c.once(1850,t,()=>L.lunge(c,.85,700)); }; }};

 L.reg(A,'格斗');
})();
/* ===== 第十三阶段 · 格斗系结束 ===== */
/* ===== 第十三阶段 · 电系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const EL=PAL.电;                                             /* 描边 / 暗 / 亮 / 白（黄） */
 const BLU=['#102050','#3070e0','#90d0ff','#ffffff'];         /* 蓝电（捷克罗姆、密勒顿） */
 const ZER=['#3a2a00','#e0b000','#80e0ff','#ffffff'];         /* 捷拉奥拉：黄+青 */
 const REG=['#3a3000','#f0d020','#fff080','#ffffff'];         /* 雷吉艾勒奇 */
 const PUR=['#2a1040','#a050e0','#e0b0ff','#ffffff'];         /* 密勒顿 / 等离子 */
 const A={};
 /* 锯齿闪电：从 (x0,y0) 到 (x1,y1)，每帧重新抖动 */
 const zig=(c,x0,y0,x1,y1,P,w=3,n=6,amp=8)=>{ let px=x0, py=y0; const dx=x1-x0, dy=y1-y0, L2=Math.hypot(dx,dy)||1, nx=-dy/L2, ny=dx/L2; for(let j=1;j<=n;j++){ const o=j<n?rr(-amp,amp):0, x=x0+dx*j/n+nx*o, y=y0+dy*j/n+ny*o; c.line(px,py,x,y,w+2,P[0]); c.line(px,py,x,y,w,P[1]); c.line(px,py,x,y,Math.max(1,w-2),P[3]); px=x; py=y; } };
 /* 身上一圈小电火花 */
 const sparks=(c,t,t0,t1,x,y,w,h,P=EL,n=5)=>{ if(t<t0||t>t1||(t>t1-120&&fl(t))) return; for(let i=0;i<n;i++){ const a=rr(0,6.28), r=w*rr(.25,.5), x0=x+Math.cos(a)*r, y0=y+Math.sin(a)*h*.4; zig(c,x0,y0,x0+rr(-12,12),y0+rr(-12,12),P,2,3,4); } };
 /* 天上劈下来的雷 */
 const bolt=(c,t,t0,dur,x,y,P,w=6)=>{ if(t<t0||t>t0+dur) return; if(fl(t+t0)) zig(c,x+rr(-10,10),-10,x,y,P,w,8,14); else zig(c,x+rr(-10,10),-10,x,y,P,w-2,8,10); };
 const flashY=(c,t,t0,a=.45)=>L.flash(c,t,t0,'255,250,180',a);
 const para=(c,t,t0,t1,x,y,w,h)=>sparks(c,t,t0,t1,x,y,w,h,EL,3);

 A[9]={hit:500,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.hit(c,t,120,380,'fist',EL,5); if(t>120&&t<500) sparks(c,t,120,500,c.fx+(tx-c.fx)*ease(cl((t-120)/380)),c.fy+(ty-c.fy)*ease(cl((t-120)/380)),30,30,EL,3); impact(c,tx,ty,EL,t,500,1.5); sparks(c,t,520,1150,tx,ty,tw,th); c.once(500,t,()=>{ jolt(!c.fromMe,6,6,420); c.shake(); }); }; }};
 A[84]={hit:420,total:1100,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ if(t>80&&t<500) zig(c,fx,fy,tx,ty,EL,3,6,10); impact(c,tx,ty,EL,t,420,1); sparks(c,t,450,1050,tx,ty,tw,th); c.once(420,t,()=>jolt(!c.fromMe,4,6,400)); }; }};
 A[85]={hit:600,total:1400,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1300,.45,'20,16,0'); sparks(c,t,0,500,fx,fy,fw,fw,EL,6);
   if(t>400&&t<1000){ zig(c,fx,fy,tx,ty,EL,6,8,14); zig(c,fx,fy,tx,ty,EL,3,8,20); }
   flashY(c,t,600); impact(c,tx,ty,EL,t,600,1.6); sparks(c,t,650,1350,tx,ty,tw,th,EL,6); c.once(600,t,()=>{ jolt(!c.fromMe,5,10,700); c.shake(); }); }; }};
 A[86]={hit:500,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.waves(c,t,60,5,70,EL,3); if(t>500&&t<1200){ for(let j=0;j<3;j++) c.ring(tx,ty-th*.3+j*th*.3,tw*.5,fl(t+j*33)?EL[2]:EL[1],2,.3); } para(c,t,500,1200,tx,ty,tw,th); c.once(500,t,()=>jolt(!c.fromMe,3,10,600)); }; }};
 A[87]={hit:700,total:1500,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1400,.6,'10,10,20');
   if(t<700) for(let i=0;i<5;i++){ const x=tx+(i-2)*tw*.4; c.disc(x,10,18,'#3a3a4a'); c.disc(x+6,6,14,'#5a5a6a'); }
   bolt(c,t,650,500,tx,ty,EL,9); bolt(c,t,700,350,tx-tw*.3,ty+th*.3,EL,5); flashY(c,t,700,.35); impact(c,tx,ty,EL,t,700,2); sparks(c,t,800,1400,tx,ty,tw,th,EL,6); c.once(700,t,()=>{ jolt(!c.fromMe,8,10,700); c.shake(); }); }; }};
 A[192]={hit:700,total:1500,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1400,.5,'10,10,20'); const mx=fx+c.ux*fw*.08, my=fy+c.uy*fw*.08;
   L.charge(c,t,0,450,mx,my,fw*.7,EL); L.shot(c,t,420,280,EL,0,0,(x,y)=>{ L.orb(c,x,y,15,EL); for(let i=0;i<4;i++) zig(c,x,y,x+rr(-22,22),y+rr(-22,22),EL,2,3,4); });
   flashY(c,t,700,.3); impact(c,tx,ty,EL,t,700,2); sparks(c,t,750,1450,tx,ty,tw,th,EL,6); c.once(700,t,()=>{ jolt(!c.fromMe,8,10,700); c.shake(); }); }; }};
 A[209]={hit:520,total:1150,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.ram(c,t,120,400,EL,14); if(t>120&&t<520){ const q=ease(cl((t-120)/400)); sparks(c,t,120,520,fx+(tx-fx)*q,fy+(ty-fy)*q,40,40,EL,4); } impact(c,tx,ty,EL,t,520,1.5); para(c,t,550,1100,tx,ty,tw,th); c.once(520,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[268]={hit:700,total:1400,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ L.dim(c,t,0,1300,.45,'10,10,20'); for(let i=0;i<8;i++){ const q=((t/500)+i/8)%1; if(t>1100) continue; const a=i*.785; zig(c,fx+Math.cos(a)*fw*(1-q)*.9,fy+Math.sin(a)*fh*(1-q)*.7,fx+Math.cos(a)*fw*(1-q)*.6,fy+Math.sin(a)*fh*(1-q)*.45,EL,2,3,4); } L.charge(c,t,300,1100,fx,fy-c.fh*.6,fw*.35,EL); L.up(c,t,700,fx,fy,fw,fh,EL); c.once(700,t,()=>glow(c.fromMe,EL[2],3,600)); }; }};
 A[351]={hit:520,total:1200,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.charge(c,t,0,300,fx,fy,fw*.5,EL); L.shot(c,t,280,240,EL,9); if(t>280&&t<520){ const q=cl((t-280)/240); zig(c,fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,EL,2,5,6); } impact(c,tx,ty,EL,t,520,1.3); para(c,t,550,1150,tx,ty,tw,th); c.once(520,t,()=>jolt(!c.fromMe,5,6,400)); }; }};
 A[393]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<1250&&!(t>1100&&fl(t))){ const g=ease(cl(t/300)); c.ring(fx,fy+fh*.5,fw*.5*g,EL[1],4,.3); c.ring(fx,fy+fh*.5,fw*.35*g,EL[2],2,.3); for(let i=0;i<4;i++){ const a=t/150+i*1.57; zig(c,fx+Math.cos(a)*fw*.4,fy+fh*.5,fx+Math.cos(a)*fw*.4,fy+fh*.3,EL,2,3,3); } } c.once(200,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(-14px)',offset:.3},{transform:'translateY(-10px)',offset:.7},{transform:'translateY(0)'}],{duration:1000,composite:'add'}); }catch(e){} }); c.once(600,t,()=>glow(c.fromMe,EL[2],2,400)); }; }};
 A[422]={hit:520,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.bite(c,t,150,EL,5); impact(c,tx,ty,EL,t,520,1.3); sparks(c,t,520,1250,tx,ty,tw,th,EL,5); c.once(520,t,()=>{ jolt(!c.fromMe,5,8,500); c.shake(); }); }; }};
 A[435]={hit:600,total:1400,f:c=>{ const {fx,fy,fw,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,1300,.5,'10,10,20'); if(t>100&&t<1100){ for(let i=0;i<10;i++){ const a=i*.63+t/400, R=Math.min(cw,ch)*.9*cl((t-100)/400); zig(c,fx,fy,fx+Math.cos(a)*R,fy+Math.sin(a)*R*.6,EL,i%3?2:4,6,10); } } flashY(c,t,600,.5); impact(c,tx,ty,EL,t,600,1.6); sparks(c,t,700,1350,tx,ty,tw,th,EL,5); c.once(600,t,()=>{ jolt(!c.fromMe,6,10,600); c.shake(); }); }; }};
 A[451]={hit:500,total:1250,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.charge(c,t,0,350,fx,fy,fw*.5,EL); L.beam(c,t,300,900,fx,fy,tx,ty,EL,12); impact(c,tx,ty,EL,t,500,1.3); L.up(c,t,700,fx,fy,fw,c.fh,EL,2); c.once(500,t,()=>jolt(!c.fromMe,4,6,400)); }; }};
 A[486]={hit:560,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.shot(c,t,60,500,EL,0,40,(x,y)=>{ L.orb(c,x,y,12,EL); for(let i=0;i<3;i++) zig(c,x,y,x+rr(-18,18),y+rr(-18,18),EL,2,3,4); }); impact(c,tx,ty,EL,t,560,1.6); burst(c,tx,ty,EL,'bolt',t,580,8,1.2); para(c,t,600,1200,tx,ty,tw,th); c.once(560,t,()=>{ jolt(!c.fromMe,6,6,450); c.shake(); }); }; }};
 A[521]={hit:440,total:1200,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{ L.ram(c,t,100,340,EL,12); impact(c,tx,ty,EL,t,440,1.2); if(t>500&&t<1000){ const q=ease(cl((t-500)/450)); L.orb(c,tx+(fx-tx)*q,ty+(fy-ty)*q-Math.sin(q*Math.PI)*30,8,EL); } c.once(440,t,()=>jolt(!c.fromMe,5,4,300)); c.once(1000,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{opacity:1},{opacity:0,offset:.5},{opacity:1}],{duration:200}); }catch(e){} }); }; }};
 A[527]={hit:600,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.shot(c,t,60,450,EL,0,30,(x,y,q)=>{ const r=6+q*tw*.4; for(let i=0;i<6;i++){ const a=i*1.05; c.line(x,y,x+Math.cos(a)*r,y+Math.sin(a)*r,1,EL[2]); } c.ring(x,y,r*.6,EL[1],1); });
   if(t>500&&t<1300&&!(t>1150&&fl(t))){ const R=tw*.55; for(let i=0;i<8;i++){ const a=i*.785; zig(c,tx,ty,tx+Math.cos(a)*R,ty+Math.sin(a)*R*.85,EL,1,3,2); } for(let k=1;k<=3;k++) c.ring(tx,ty,R*k/3,EL[k%2?1:2],1,.85); }
   para(c,t,600,1300,tx,ty,tw,th); L.down(c,t,700,tx,ty,tw,th,EL); c.once(600,t,()=>jolt(!c.fromMe,3,8,500)); }; }};
 A[528]={hit:560,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1200,.4,'10,10,20'); L.ram(c,t,150,400,EL,16); if(t>150&&t<560){ const q=ease(cl((t-150)/400)); sparks(c,t,150,560,fx+(tx-fx)*q,fy+(ty-fy)*q,50,50,EL,6); } flashY(c,t,560,.4); impact(c,tx,ty,EL,t,560,1.8); sparks(c,t,600,1250,tx,ty,tw,th,EL,5); c.once(560,t,()=>{ jolt(!c.fromMe,8,6,450); c.shake(); }); c.once(800,t,()=>jolt(c.fromMe,3,4,300)); }; }};
 A[559]={hit:900,total:1700,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1600,.55,'4,8,30'); const mx=fx+c.ux*fw*.08, my=fy+c.uy*fw*.08;
   L.charge(c,t,0,600,mx,my,fw*.8,BLU); L.shot(c,t,550,350,BLU,0,0,(x,y)=>{ L.orb(c,x,y,16,BLU); for(let i=0;i<5;i++) zig(c,x,y,x+rr(-26,26),y+rr(-26,26),BLU,2,3,5); });
   L.flash(c,t,900,'190,220,255',.5); impact(c,tx,ty,BLU,t,900,2); sparks(c,t,950,1600,tx,ty,tw,th,BLU,6); c.once(900,t,()=>{ jolt(!c.fromMe,8,10,700); c.shake(); }); }; }};
 A[569]={hit:600,total:1300,self:1,f:c=>{ const {cw,ch}=c; return t=>{ L.dim(c,t,0,1200,.35,'20,10,30'); if(t>100&&t<1200) for(let i=0;i<8;i++){ const x=cw*((i*37)%8)/8+20; zig(c,x,ch*.3,x+rr(-20,20),ch*.85,PUR,2,6,10); } c.once(600,t,()=>glow(c.fromMe,PUR[2],2,400)); }; }};
 A[570]={hit:560,total:1350,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ if(t<1300) c.arc(fx,fy-c.fh*.6,fw*.3,Math.PI*1.1,Math.PI*1.9,EL[1],3); for(let k=0;k<3;k++) if(t>100+k*80&&t<560+k*80) zig(c,fx,fy-c.fh*.6,tx+(k-1)*tw*.3,ty,EL,2,6,10); for(let i=0;i<5;i++){ const s0=650+i*60, q=cl((t-s0)/420); if(q<=0||q>=1) continue; L.orb(c,tx+(fx-tx)*q,ty+(fy-ty)*q-Math.sin(q*Math.PI)*16,4,EL); } impact(c,tx,ty,EL,t,560,1.2); c.once(560,t,()=>jolt(!c.fromMe,4,6,400)); c.once(1100,t,()=>glow(c.fromMe,EL[2],2,400)); }; }};
 A[582]={hit:600,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.waves(c,t,60,4,90,EL,3); if(t>500&&t<1200) for(let i=0;i<4;i++){ const a=t/150+i*1.57; c.spr('bolt',tx+Math.cos(a)*tw*.4,ty+Math.sin(a)*th*.3,EL,2); } c.once(600,t,()=>glow(!c.fromMe,EL[2],2,400)); }; }};
 A[598]={hit:600,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{ if(t>60&&t<800){ const q=cl((t-60)/500), n=Math.round(40*q); for(let i=0;i<n;i++){ const p=i/40, w=Math.sin(p*20-t/30)*10; c.dot(fx+(tx-fx)*p+nx*w,fy+(ty-fy)*p+ny*w,5,i%2?EL[2]:PUR[2]); } } L.down(c,t,600,tx,ty,tw,th,PUR); c.once(600,t,()=>jolt(!c.fromMe,3,8,500)); }; }};
 A[602]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ if(t<1200) for(let k=0;k<3;k++){ const q=((t/500)+k/3)%1; c.ring(fx,fy,fw*(.2+q*.5),k%2?EL[1]:BLU[2],2,.6); } L.up(c,t,600,fx,fy,fw,fh,EL); c.once(600,t,()=>glow(c.fromMe,EL[2],2,500)); }; }};
 A[604]={hit:700,total:1500,self:1,f:c=>{ const {cw,ch,fy,fh,ty,th}=c; return t=>{ L.dim(c,t,0,1400,.3,'20,20,0'); if(t>100&&t<1450&&!(t>1300&&fl(t))){ const g=ease(cl((t-100)/500)), gy=(fy+fh*.45+ty+th*.45)/2; for(let i=0;i<12;i++){ const x=cw*(i/11), y=gy+((i*37)%7-3)*ch*.04; zig(c,x,y,x+cw/11,gy+(((i+1)*37)%7-3)*ch*.04,EL,2,3,6); } for(let i=0;i<8;i++){ const x=cw*((i*53)%8)/8+10, q=((t/500)+i/8)%1; c.spr('bolt',x,gy-q*30,EL,1.5); } } c.once(700,t,()=>glow(c.fromMe,EL[2],2,400)); }; }};
 A[609]={hit:500,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.ram(c,t,150,330,EL,10); if(t>480&&t<900) c.spr('heart',tx,ty-th*.6,['#5a0a28','#f04080','#ff9ac0','#fff'],2.5); impact(c,tx,ty,EL,t,500,1); sparks(c,t,500,1200,tx,ty,tw,th,EL,4); c.once(500,t,()=>jolt(!c.fromMe,3,8,500)); }; }};
 A[716]={hit:460,total:1150,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{ if(t>150&&t<560){ const q=ease(cl((t-150)/300)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, Lg=50; c.tri(x-ux*Lg+nx*10,y-uy*Lg+ny*10,x-ux*Lg-nx*10,y-uy*Lg-ny*10,x+ux*8,y+uy*8,EL[0]); c.tri(x-ux*(Lg-4)+nx*7,y-uy*(Lg-4)+ny*7,x-ux*(Lg-4)-nx*7,y-uy*(Lg-4)-ny*7,x+ux*4,y+uy*4,EL[2]); zig(c,x-ux*Lg,y-uy*Lg,x,y,EL,1,4,4); } impact(c,tx,ty,EL,t,460,1.4); sparks(c,t,480,1100,tx,ty,c.tw,c.th,EL,4); c.once(460,t,()=>{ jolt(!c.fromMe,6,6,400); c.shake(); }); }; }};
 A[732]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1250,.4,'10,10,20'); L.charge(c,t,0,400,fx,fy,fw*.6,EL); L.beam(c,t,350,1000,fx,fy,tx,ty,EL,16); if(t>400&&t<1000) zig(c,fx,fy,tx,ty,EL,2,8,14); flashY(c,t,600,.4); impact(c,tx,ty,EL,t,600,1.7); c.once(600,t,()=>{ jolt(!c.fromMe,6,8,600); c.shake(); }); }; }};
 A[754]={hit:500,total:1200,f:c=>{ const {tx,ty,tw,th,ux,uy}=c; return t=>{ if(t>150&&t<560){ const q=cl((t-150)/200), d=(1-Math.sin(q*Math.PI))*30; c.spr('beak',tx-ux*(d+14),ty-uy*(d+14),EL,5,ux<0); sparks(c,t,150,560,tx-ux*(d+14),ty-uy*(d+14),30,30,EL,3); } impact(c,tx,ty,EL,t,500,1.5); sparks(c,t,520,1150,tx,ty,tw,th,EL,5); c.once(500,t,()=>{ jolt(!c.fromMe,6,6,420); c.shake(); }); }; }};
 A[804]={hit:520,total:1200,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1100,.35,'10,10,20'); L.field(c,t,0,500,EL); for(let k=0;k<3;k++) if(t>200+k*80&&t<560+k*80) zig(c,fx,fy,tx+(k-1)*10,ty,EL,3,6,12); impact(c,tx,ty,EL,t,520,1.5); para(c,t,540,1150,tx,ty,tw,th); c.once(520,t,()=>{ jolt(!c.fromMe,6,6,420); c.shake(); }); }; }};
 A[916]={hit:520,total:1200,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.ram(c,t,120,400,EL,15); if(t>120&&t<520){ const q=ease(cl((t-120)/400)); zig(c,fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,EL,3,6,10); } flashY(c,t,520,.35); impact(c,tx,ty,EL,t,520,1.7); c.once(520,t,()=>{ jolt(!c.fromMe,7,6,450); c.shake(); }); }; }};
 /* 专属（非神兽） */
 A[344]={hit:620,total:1400,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1300,.5,'10,10,20'); sparks(c,t,0,300,fx,fy,fw,fw,EL,6); L.ram(c,t,250,370,EL,20); if(t>250&&t<620){ const q=ease(cl((t-250)/370)); for(let i=0;i<5;i++) zig(c,fx+(tx-fx)*q,fy+(ty-fy)*q,fx+(tx-fx)*q+rr(-30,30),fy+(ty-fy)*q+rr(-30,30),EL,3,3,6); } flashY(c,t,620,.35); impact(c,tx,ty,EL,t,620,2); sparks(c,t,650,1350,tx,ty,tw,th,EL,6); c.once(620,t,()=>{ jolt(!c.fromMe,9,8,600); c.shake(); }); c.once(900,t,()=>jolt(c.fromMe,4,4,300)); }; }};
 A[729]={hit:560,total:1260,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.ram(c,t,120,440,EL,14); if(t>120&&t<560){ const q=ease(cl((t-120)/440)); zig(c,fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,EL,4,8,16); } flashY(c,t,560,.4); impact(c,tx,ty,EL,t,560,1.7); c.once(560,t,()=>{ jolt(!c.fromMe,7,6,450); c.shake(); }); }; }};
 A[734]={hit:600,total:1260,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.charge(c,t,0,300,fx,fy,fw*.5,EL); L.shot(c,t,280,300,EL,10); if(t>580&&t<1000){ const q=(t-580)/420; for(let i=0;i<8;i++){ const a=i*.785; zig(c,tx,ty,tx+Math.cos(a)*q*tw*.8,ty+Math.sin(a)*q*th*.6,EL,2,3,5); } } impact(c,tx,ty,EL,t,600,1.5); c.once(600,t,()=>{ jolt(!c.fromMe,6,8,500); c.shake(); }); }; }};
 A[783]={hit:520,total:1300,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy}=c, DK=['#1a0a2a','#5a2a8a','#c080ff','#fff']; return t=>{ if(t<560){ const q=ease(cl((t-100)/420)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=fw*.22, a=t/25, P=(t/400|0)%2?DK:EL; c.ring(x,y,r,P[0],6); c.ring(x,y,r,P[1],3); for(let i=0;i<6;i++){ const aa=a+i*1.05; c.line(x,y,x+Math.cos(aa)*r,y+Math.sin(aa)*r,2,P[2]); } for(let i=1;i<5;i++) c.disc(x-ux*(r+i*10),y-uy*(r+i*10),5-i,P[2]); } impact(c,tx,ty,EL,t,520,1.5); c.once(520,t,()=>{ jolt(!c.fromMe,6,6,420); c.shake(); }); }; }};
 A[786]={hit:600,total:1300,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ if(t<1100){ for(let i=0;i<4;i++) c.line(fx-16+i*10,fy-fh*.4,fx-16+i*10,fy+fh*.2,1,EL[2]); } L.waves(c,t,80,7,60,EL,4); for(let k=0;k<5;k++) L.shot(c,t,80+k*80,420,EL,0,0,(x,y)=>c.spr('note',x+(k-2)*5,y-12,EL,2.2)); impact(c,tx,ty,EL,t,600,1.4); c.once(600,t,()=>{ jolt(!c.fromMe,5,10,600); c.shake(); }); }; }};
 A[892]={hit:700,total:1450,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1350,.45,'10,10,20'); L.charge(c,t,0,350,fx,fy,fw*.6,EL); for(let k=0;k<2;k++){ const s0=350+k*250; L.ram(c,t,s0,220,EL,13); impact(c,tx,ty,EL,t,s0+220,1.3+k*.4); c.once(s0+220,t,()=>{ jolt(!c.fromMe,6+k*2,5,350); c.shake(); }); } sparks(c,t,850,1400,tx,ty,tw,th,EL,5); }; }};
 A[905]={hit:1100,total:1900,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1800,.55,'10,10,20'); const mx=fx, my=fy-fh*.3;
   L.charge(c,t,0,900,mx,my,fw*1.1,EL); if(t<900) sparks(c,t,0,900,mx,my,fw*1.2,fh,EL,5); L.beam(c,t,850,1750,mx,my,tx,ty,EL,24); if(t>900&&t<1700){ zig(c,mx,my,tx,ty,EL,2,10,16); zig(c,mx,my,tx,ty,EL,2,10,20); }
   flashY(c,t,1100,.35); impact(c,tx,ty,EL,t,1100,2.1); c.once(1100,t,()=>{ jolt(!c.fromMe,7,12,700); c.shake(); }); }; }};
 A[909]={hit:300,total:1000,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ if(t>40&&t<300){ const q=(t-40)/260; zig(c,fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,EL,3,6,10); } bolt(c,t,280,300,tx,ty,EL,6); impact(c,tx,ty,EL,t,300,1.5); sparks(c,t,320,950,tx,ty,tw,th,EL,4); c.once(300,t,()=>{ jolt(!c.fromMe,6,5,320); c.shake(); }); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 雷击（捷克罗姆）：尾巴的发电机全力运转，乌云中劈下一道巨大的蓝色雷电 */
 A[550]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.65,'4,6,24');
   if(t<1800){ const g=cl(t/1400); L.charge(c,t,0,1700,fx,fy-fh*.7,fw*.5,BLU); for(let i=0;i<6;i++){ const a=t/120+i*1.05; zig(c,fx,fy,fx+Math.cos(a)*fw*(.5+g*.4),fy+Math.sin(a)*fh*(.4+g*.3),BLU,2,4,6); } }
   if(t>1200&&t<2300) for(let i=0;i<7;i++){ const x=tx+(i-3)*tw*.35; c.disc(x,8,22,'#1a1a2a'); c.disc(x+8,4,16,'#2a2a40'); if(fl(t+i*40)&&t>1700) zig(c,x,14,x+rr(-14,14),40,BLU,1,3,4); }
   if(t>=2200&&t<2900){ zig(c,tx+rr(-6,6),-10,tx,ty,BLU,12,10,18); zig(c,tx+rr(-6,6),-10,tx,ty,BLU,6,10,24); }
   if(t>2300&&t<3300) sparks(c,t,2300,3300,tx,ty,tw*1.3,th*1.3,BLU,8);
   L.flash(c,t,2300,'200,225,255',.45); impact(c,tx,ty,BLU,t,2300,2.3); impact(c,tx,ty,EL,t,2800,1.5);
   c.once(100,t,()=>glow(c.fromMe,BLU[2],5,1600)); c.once(2300,t,()=>{ jolt(!c.fromMe,10,14,1100); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};
 /* 等离子闪电拳（捷拉奥拉）：化作一道闪电冲过去，连环猛击 */
 A[721]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch,ux,uy,nx,ny}=c; return t=>{ L.dim(c,t,0,3400,.6,'10,14,24');
   if(t<1500){ const g=cl(t/1200); for(let i=0;i<8;i++){ const a=t/90+i*.785; zig(c,fx,fy,fx+Math.cos(a)*fw*(.4+g*.4),fy+Math.sin(a)*fh*(.4+g*.3),i%2?ZER:EL,2,4,6); } c.ring(fx,fy,fw*(.3+g*.2)+fl(t)*3,ZER[2],2); }
   if(t>=1500&&t<1850){ const q=ease(cl((t-1500)/300)); zig(c,fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,ZER,8,8,16); zig(c,fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,EL,3,8,20); }
   for(let k=0;k<6;k++){ const s0=1850+k*90, d=k%2?1:-1; if(t>s0&&t<s0+120) c.spr('fist',tx+d*tw*.35,ty+((k*37)%5-2)*th*.15,ZER,4.5,d>0); impact(c,tx+d*10,ty+((k*23)%5-2)*8,ZER,t,s0+60,1); c.once(s0+60,t,()=>jolt(!c.fromMe,4,2,120)); }
   if(t>2400&&t<3300) sparks(c,t,2400,3300,tx,ty,tw*1.3,th*1.3,ZER,7);
   L.flash(c,t,2400,'255,250,200',.6); impact(c,tx,ty,ZER,t,2400,2.2); burst(c,tx,ty,EL,'bolt',t,2420,12,1.5);
   c.once(100,t,()=>glow(c.fromMe,ZER[2],5,1400)); c.once(2400,t,()=>{ jolt(!c.fromMe,10,10,900); c.shake(); }); }; }};
 /* 雷电囚笼（雷吉艾勒奇）：把电能凝成一个电笼罩住对手，笼子收紧放电 */
 A[819]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.6,'20,16,0');
   if(t<1500){ const g=cl(t/1200); for(let i=0;i<6;i++){ const y=fy-fh*.5+i*fh*.2; c.line(fx-fw*.6*g,y,fx+fw*.6*g,y,3,i%2?REG[1]:REG[2]); } L.charge(c,t,300,1500,fx,fy,fw,REG); }
   for(let k=0;k<8;k++){ const s0=1400+k*60, a=k*.785; if(t<s0) continue; const q=ease(cl((t-s0)/400)), r=tw*(1.4-q*.75), x=tx+Math.cos(a)*r; if(t>3300||(t>3150&&fl(t))) continue; zig(c,x,ty-th*.7,x,ty+th*.6,REG,3,5,4); }
   if(t>1900&&t<3300&&!(t>3150&&fl(t))){ const r=tw*.65; c.ring(tx,ty-th*.7,r,REG[1],4,.3); c.ring(tx,ty+th*.6,r,REG[1],4,.3); }
   if(t>2300&&t<3300) sparks(c,t,2300,3300,tx,ty,tw*1.1,th*1.1,REG,9);
   L.flash(c,t,2300,'255,250,180',.6); impact(c,tx,ty,REG,t,2300,2.1); impact(c,tx,ty,EL,t,2800,1.4);
   c.once(100,t,()=>glow(c.fromMe,REG[2],5,1300)); c.once(2300,t,()=>{ jolt(!c.fromMe,6,16,1100); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};
 /* 鸣雷风暴（雷电云）：乌云笼罩，暴风雨里雷电一道接一道劈向对手 */
 A[847]={hit:2100,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, d=c.fromMe?1:-1, rn=Array.from({length:50},(_,i)=>({x:rr(0,1)*cw,d:i*30})); return t=>{ L.dim(c,t,0,3400,.65,'6,8,20');
   if(t<1400){ const g=cl(t/1100); for(let j=0;j<7;j++){ const y=fy+fh*.5-j*fh*.2, r=fw*(.25+j*.06)*(.5+g*.5), a=t/50+j; c.ring(fx,y,r,j%2?'#5a6070':EL[1],3,.28); c.dot(fx+Math.cos(a)*r,y+Math.sin(a)*r*.28,4,EL[2]); } }
   if(t>800&&t<3300){ for(let i=0;i<8;i++){ const x=cw*i/7; c.disc(x,6,24,'#20202c'); c.disc(x+10,2,18,'#30303e'); } rn.forEach(p=>{ const q=((t-p.d)%600)/600; c.line(p.x+d*q*30,q*ch,p.x+d*q*30+d*4,q*ch+12,1,'#8090b0'); }); }
   for(let k=0;k<5;k++){ const s0=1900+k*230; bolt(c,t,s0,180,tx+((k*37)%5-2)*tw*.2,ty,EL,7); c.once(s0,t,()=>{ jolt(!c.fromMe,6,4,200); c.shake(); }); }
   L.flash(c,t,2100,'240,240,200',.35); for(let k=0;k<5;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),EL,t,1900+k*230,1.3);
   c.once(100,t,()=>glow(c.fromMe,EL[2],5,1200)); }; }};
 /* 闪电猛冲（密勒顿）：化身成一道紫电，以极快的速度在赛道上冲刺撞过去 */
 A[879]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch,ux,uy,nx,ny}=c; return t=>{ L.dim(c,t,0,3400,.6,'10,4,24');
   if(t<1900){ const g=cl(t/1500); for(let i=0;i<10;i++){ const y=fy+fh*.45+(i-5)*2, x0=(t/2+i*40)%cw; c.line(x0,y,x0+30,y,2,i%2?PUR[2]:EL[2]); } for(let i=0;i<6;i++){ const a=t/100+i*1.05; zig(c,fx,fy,fx+Math.cos(a)*fw*(.4+g*.4),fy+Math.sin(a)*fh*(.4+g*.3),i%2?PUR:EL,2,4,6); } c.ring(fx,fy,fw*(.3+g*.2)+fl(t)*3,PUR[2],3); }
   if(t>=1900&&t<2320){ const q=ease(cl((t-1900)/400)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; for(let i=8;i>0;i--) c.disc(x-ux*i*10,y-uy*i*10,Math.max(2,18-i*2),i%2?PUR[1]:EL[2]); L.orb(c,x,y,18,PUR); for(let i=0;i<4;i++) zig(c,x,y,x-ux*80+rr(-20,20),y-uy*80+rr(-20,20),PUR,3,5,10); L.speed(c,x,y,ux,uy,nx,ny,8,70,PUR); }
   if(t>2300&&t<3300) sparks(c,t,2300,3300,tx,ty,tw*1.2,th*1.2,PUR,8);
   L.flash(c,t,2300,'225,200,255',.6); impact(c,tx,ty,PUR,t,2300,2.3); impact(c,tx,ty,EL,t,2800,1.5); burst(c,tx,ty,PUR,'bolt',t,2340,12,1.6);
   c.once(100,t,()=>glow(c.fromMe,PUR[2],5,1800)); c.once(2300,t,()=>{ jolt(!c.fromMe,12,12,1000); c.shake(); }); c.once(1850,t,()=>L.lunge(c,.85,700)); }; }};

 L.reg(A,'电');
})();
/* ===== 第十三阶段 · 电系结束 ===== */
/* ===== 第十三阶段 · 火系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX, L=window.G13; if(!G||!L) return;
 const {PAL,impact,burst,jolt,glow,spEl,rr,cl,ease}=G, fl=L.fl;
 const FR=PAL.火;                                             /* 描边 / 暗红 / 橙 / 黄白 */
 const BLUE=['#0a2050','#3080f0','#a0e0ff','#ffffff'];        /* 莱希拉姆的青焰 */
 const SACR=['#4a1000','#f06010','#ffd040','#ffffff'];        /* 神圣之火：金橙 */
 const VIC=['#4a0a00','#e03020','#ffb040','#fff8d0'];         /* 比克提尼 */
 const MAG=['#3a0020','#d02060','#ff80b0','#fff0f8'];         /* 魔法火焰：粉紫 */
 const WISP=['#1a0c40','#5a38a0','#a080e0','#e8dcff'];        /* 鬼火：紫 */
 const LAVA=['#3a0600','#c02810','#ff8030','#fff0a0'];
 const A={};
 /* 一团火：几个火焰叠在一起 */
 const blaze=(c,x,y,s,P=FR)=>{ c.spr('flame',x,y,P,s); c.spr('flame',x-s*3,y+s*2,P,s*.7); c.spr('flame',x+s*3,y+s*2,P,s*.7); };
 /* 对手身上烧起来 */
 const burn=(c,t,t0,t1,x,y,w,h,P=FR,n=7)=>{ if(t<t0||t>t1||(t>t1-150&&fl(t))) return; for(let i=0;i<n;i++){ const q=((t-t0)/450+i/n)%1, xx=x+(i-(n-1)/2)*w/(n+1)*1.4; c.spr('flame',xx,y+h*.45-q*h*1.1,P,2.6-q*1.2); } };
 /* 火焰流：从 a 到 b 的一串火 */
 const stream=(c,t,t0,t1,x0,y0,x1,y1,P=FR,sc=2.6,n=16,spread=.12)=>{ if(t<t0||t>t1) return; const nx=-(y1-y0), ny=x1-x0, Ln=Math.hypot(nx,ny)||1; for(let k=0;k<n;k++){ const q=((t-t0)/380+k/n)%1; if((t-t0)/380<k/n) continue; const sp=Math.sin(k*2.3+t/90)*q*spread*Ln, x=x0+(x1-x0)*q+nx/Ln*sp, y=y0+(y1-y0)*q+ny/Ln*sp; c.spr('flame',x,y,P,sc*(.6+q*.6)); } };
 const smokeless=1;
 const heat=(c,t,t0,a=.35)=>L.flash(c,t,t0,'255,200,120',a);

 A[7]={hit:500,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.hit(c,t,120,380,'fist',FR,5); if(t>120&&t<500){ const q=ease(cl((t-120)/380)); blaze(c,fx+(tx-fx)*q,fy+(ty-fy)*q-10,2); } impact(c,tx,ty,FR,t,500,1.5); burn(c,t,520,1200,tx,ty,tw,th,FR,5); c.once(500,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[52]={hit:440,total:1150,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ for(let k=0;k<3;k++) L.shot(c,t,60+k*50,380,FR,0,10,(x,y)=>c.spr('flame',x+(k-1)*6,y,FR,2.5)); impact(c,tx,ty,FR,t,440,1.1); burn(c,t,460,1100,tx,ty,tw,th,FR,4); c.once(440,t,()=>jolt(!c.fromMe,4,3,260)); }; }};
 A[53]={hit:560,total:1400,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1300,.35,'30,8,0'); stream(c,t,100,900,fx+c.ux*fw*.08,fy+c.uy*fw*.08,tx,ty,FR,3,18,.08); impact(c,tx,ty,FR,t,560,1.5); burn(c,t,600,1350,tx,ty,tw,th); c.once(560,t,()=>{ jolt(!c.fromMe,5,8,600); c.shake(); }); }; }};
 A[83]={hit:600,total:1500,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.shot(c,t,60,450,FR,0,20,(x,y)=>blaze(c,x,y,2)); if(t>500&&t<1450&&!(t>1300&&fl(t))){ const g=cl((t-500)/300); for(let j=0;j<7;j++){ const y=ty+th*.5-j*th*.17, r=tw*(.3+j*.05)*g; for(let i=0;i<4;i++){ const a=t/60+j+i*1.57; c.spr('flame',tx+Math.cos(a)*r,y+Math.sin(a)*r*.28,FR,2); } } } impact(c,tx,ty,FR,t,600,1.1); c.once(600,t,()=>jolt(!c.fromMe,3,12,800)); }; }};
 A[126]={hit:700,total:1600,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1500,.45,'30,8,0'); L.shot(c,t,80,500,FR,0,10,(x,y)=>blaze(c,x,y,3));
   if(t>580&&t<1450&&!(t>1300&&fl(t))){ const g=ease(cl((t-580)/200)), R=tw*.75*g; const arms=[[0,-1],[-.9,.2],[.9,.2],[-.6,1],[.6,1]]; arms.forEach(([ax,ay])=>{ for(let i=0;i<5;i++){ const p=i/4; c.spr('flame',tx+ax*R*p,ty+ay*R*p*.8,FR,3-p); } }); }
   heat(c,t,700,.22); impact(c,tx,ty,FR,t,700,2); c.once(700,t,()=>{ jolt(!c.fromMe,8,8,600); c.shake(); }); }; }};
 A[172]={hit:520,total:1200,f:c=>{ const {fx,fy,fw,tx,ty,tw,th,ux,uy}=c; return t=>{ if(t<560){ const q=ease(cl((t-80)/440)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=fw*.25; for(let i=0;i<10;i++){ const a=t/40+i*.63; c.spr('flame',x+Math.cos(a)*r,y+Math.sin(a)*r,FR,2); } for(let i=1;i<5;i++) c.spr('flame',x-ux*(r+i*10),y-uy*(r+i*10),FR,2-i*.3); } impact(c,tx,ty,FR,t,520,1.5); burn(c,t,540,1150,tx,ty,tw,th,FR,5); c.once(520,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[221]={hit:1100,total:2200,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,2100,.5,'30,10,0');
   if(t<900){ const g=cl(t/800); for(let i=0;i<12;i++){ const a=i*.524+t/200; c.spr('flame',fx+Math.cos(a)*fw*(.3+g*.3),fy+Math.sin(a)*fh*(.3+g*.2),SACR,2+g); } c.spr('feather',fx,fy-fh*.7,SACR,3+g); }
   stream(c,t,800,1500,fx,fy,tx,ty,SACR,3.2,18,.1);
   if(t>1100&&t<2100&&!(t>1950&&fl(t))) for(let i=0;i<9;i++){ const x=tx+(i-4)*tw*.15, q=((t-1100)/400+i/9)%1; c.spr('flame',x,ty+th*.5-q*th*1.3,SACR,3-q*1.4); }
   L.flash(c,t,1100,'255,230,150',.3); impact(c,tx,ty,SACR,t,1100,2); c.once(1100,t,()=>{ jolt(!c.fromMe,7,10,800); c.shake(); }); }; }};
 A[241]={hit:700,total:1500,self:1,f:c=>{ const {cw,ch}=c; return t=>{ if(t<1450&&!(t>1300&&fl(t))){ const g=ease(cl(t/500)), sx=cw*.5, sy=24; c.g.save(); c.g.globalAlpha=.3*g; c.g.fillStyle='#ffd060'; c.g.fillRect(0,0,cw,ch); c.g.restore(); for(let i=0;i<12;i++){ const a=i*.524+t/600; c.line(sx+Math.cos(a)*22*g,sy+Math.sin(a)*22*g,sx+Math.cos(a)*(34+fl(t+i*33)*6)*g,sy+Math.sin(a)*(34+fl(t+i*33)*6)*g,3,FR[2]); } c.disc(sx,sy,18*g,FR[2]); c.disc(sx,sy,14*g,FR[3]); } c.once(700,t,()=>glow(c.fromMe,FR[2],2,500)); }; }};
 A[257]={hit:600,total:1500,f:c=>{ const {cw,ch,tx,ty,tw,th,fy}=c, d=c.fromMe?1:-1, ps=Array.from({length:30},(_,i)=>({y:Math.min(fy,ty)+rr(-.3,1.2)*Math.abs(fy-ty),d:i*25,sp:rr(.8,1.3)})); return t=>{ L.dim(c,t,0,1400,.35,'30,8,0'); ps.forEach((p,i)=>{ const q=((t-p.d)*p.sp/800); if(q<0||q>1) return; const x=d>0?-20+q*(cw+40):cw+20-q*(cw+40); c.spr('flame',x,p.y+Math.sin(q*8+i)*8,FR,2.2); c.line(x-d*8,p.y,x-d*30,p.y,2,FR[2]); }); burn(c,t,600,1450,tx,ty,tw,th,FR,5); impact(c,tx,ty,FR,t,600,1.3); c.once(600,t,()=>jolt(!c.fromMe,5,8,600)); }; }};
 A[261]={hit:700,total:1500,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1400,.4,'10,4,24'); for(let k=0;k<4;k++){ const q=ease(cl((t-80-k*80)/600)); if(q<=0||(q>=1&&t>1400)) continue; const a=k*1.57+t/300, x=fx+(tx-fx)*q+Math.cos(a)*20*(1-q), y=fy+(ty-fy)*q+Math.sin(a)*20*(1-q); c.spr('flame',x,y,WISP,2.6); } if(t>700&&t<1450) for(let i=0;i<4;i++){ const a=t/250+i*1.57; c.spr('flame',tx+Math.cos(a)*tw*.45,ty+Math.sin(a)*th*.3,WISP,2.2); } c.once(700,t,()=>glow(!c.fromMe,FR[2],3,600)); }; }};
 A[284]={hit:800,total:1700,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1600,.5,'30,8,0'); L.charge(c,t,0,500,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.7,FR); stream(c,t,450,1400,fx+c.ux*fw*.08,fy+c.uy*fw*.08,tx,ty,FR,3.6,24,.18); heat(c,t,800,.22); impact(c,tx,ty,FR,t,800,2); burn(c,t,850,1650,tx,ty,tw,th,FR,8); c.once(800,t,()=>{ jolt(!c.fromMe,7,12,800); c.shake(); }); }; }};
 A[299]={hit:600,total:1250,f:c=>{ const {fx,fy,fh,tx,ty,tw,th,ux,uy,nx,ny}=c; return t=>{ if(t>100&&t<620){ const q=ease(cl((t-100)/500)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*fh*.8; c.spr('foot',x,y,FR,5,ux<0); for(let i=1;i<5;i++) c.spr('flame',x-ux*i*12,y-uy*i*12,FR,2.4-i*.3); } impact(c,tx,ty,FR,t,600,1.7); burn(c,t,620,1200,tx,ty,tw,th,FR,5); c.once(600,t,()=>{ jolt(!c.fromMe,7,5,450); c.shake(); }); }; }};
 A[307]={hit:800,total:1700,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1600,.5,'30,8,0'); L.charge(c,t,0,500,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.8,FR); L.shot(c,t,450,350,FR,0,0,(x,y)=>{ L.orb(c,x,y,16,FR); blaze(c,x,y-8,2.5); });
   if(t>800&&t<1500){ const q=(t-800)/700; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+q*.7)-k*8,FR[k+1],6-k); for(let i=0;i<10;i++){ const a=i*.63; c.spr('flame',tx+Math.cos(a)*q*tw*.8,ty+Math.sin(a)*q*th*.6,FR,2.5-q); } }
   heat(c,t,800,.22); impact(c,tx,ty,FR,t,800,2.2); c.once(800,t,()=>{ jolt(!c.fromMe,9,8,700); c.shake(); }); c.once(1100,t,()=>c.shake()); }; }};
 A[315]={hit:800,total:1700,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1600,.5,'40,10,0'); if(t<700){ const g=cl(t/600); for(let i=0;i<12;i++){ const a=i*.524+t/150; c.spr('flame',fx+Math.cos(a)*fw*(.3+g*.3),fy+Math.sin(a)*fh*(.3+g*.25),FR,2.2+g); } } L.beam(c,t,650,1400,fx,fy,tx,ty,FR,26); stream(c,t,650,1400,fx,fy,tx,ty,FR,2.6,14,.15); heat(c,t,800,.22); impact(c,tx,ty,FR,t,800,2.1); burn(c,t,850,1650,tx,ty,tw,th,FR,8); c.once(800,t,()=>{ jolt(!c.fromMe,8,10,800); c.shake(); }); L.down(c,t,1200,fx,fy,fw,fh,FR); }; }};
 A[394]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy}=c; return t=>{ L.dim(c,t,0,1250,.45,'40,10,0'); if(t<640){ const q=ease(cl((t-150)/450)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; for(let i=0;i<14;i++){ const a=i*.449+t/60; c.spr('flame',x+Math.cos(a)*fw*.35,y+Math.sin(a)*fh*.35,FR,2.6); } for(let i=1;i<7;i++) c.spr('flame',x-ux*(fw*.35+i*12),y-uy*(fw*.35+i*12),FR,2.6-i*.3); } heat(c,t,600,.22); impact(c,tx,ty,FR,t,600,2.1); burn(c,t,620,1300,tx,ty,tw,th,FR,6); c.once(600,t,()=>{ jolt(!c.fromMe,9,6,500); c.shake(); }); c.once(800,t,()=>jolt(c.fromMe,3,4,300)); c.once(100,t,()=>L.lunge(c,.75,700)); }; }};
 A[424]={hit:520,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.bite(c,t,150,FR,5); impact(c,tx,ty,FR,t,520,1.3); burn(c,t,520,1250,tx,ty,tw,th,FR,5); c.once(520,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 A[436]={hit:600,total:1400,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, ASH=['#2a2020','#5a4a48','#8a7a78','#c8b8b0']; return t=>{ L.dim(c,t,0,1300,.35); for(let k=0;k<10;k++){ const s0=40+k*35, q=cl((t-s0)/480); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+Math.sin(k*2)*14*q, y=fy+(ty-fy)*q+Math.cos(k*1.7)*12*q; c.disc(x,y,5+q*7,ASH[1]); c.disc(x-2,y-2,3+q*4,ASH[2]); if(k%3===0) c.spr('flame',x,y,FR,1.6); } burn(c,t,620,1350,tx,ty,tw,th,FR,4); impact(c,tx,ty,FR,t,600,1.3); c.once(600,t,()=>jolt(!c.fromMe,4,6,500)); }; }};
 A[481]={hit:520,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ L.shot(c,t,60,460,FR,0,30,(x,y)=>blaze(c,x,y,2.4)); if(t>=520&&t<1100){ const q=(t-520)/580; for(let i=0;i<10;i++){ const a=i*.63; c.spr('flame',tx+Math.cos(a)*(10+q*tw*.7),ty+Math.sin(a)*(10+q*tw*.5)*.7+q*q*20,FR,2.3-q); } } impact(c,tx,ty,FR,t,520,1.4); c.once(520,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 A[488]={hit:500,total:1200,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.ram(c,t,120,380,FR,13); if(t>120&&t<500){ const q=ease(cl((t-120)/380)); blaze(c,fx+(tx-fx)*q,fy+(ty-fy)*q,2.2); } impact(c,tx,ty,FR,t,500,1.4); L.up(c,t,650,fx,fy,fw,fh,FR,2); c.once(500,t,()=>{ jolt(!c.fromMe,6,4,350); c.shake(); }); }; }};
 A[510]={hit:520,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ stream(c,t,60,700,c.fx,c.fy,tx,ty,FR,2.6,12,.06); impact(c,tx,ty,FR,t,520,1.3); burn(c,t,540,1250,tx,ty,tw,th,FR,6); if(t>800&&t<1200){ const q=(t-800)/400; c.spr('leaf',tx+q*20,ty-th*.3-q*30,['#2a1a0a','#6a4a20','#a07040','#e0c090'],2.5); } c.once(520,t,()=>jolt(!c.fromMe,5,6,400)); }; }};
 A[517]={hit:700,total:1600,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1500,.55,'40,6,0'); L.shot(c,t,60,500,FR,0,20,(x,y)=>blaze(c,x,y,3));
   if(t>560&&t<1550&&!(t>1400&&fl(t))){ const g=cl((t-560)/300); for(let j=0;j<9;j++){ const y=ty+th*.55-j*th*.16, r=tw*(.3+j*.05)*g; for(let i=0;i<5;i++){ const a=t/50+j+i*1.26; c.spr('flame',tx+Math.cos(a)*r,y+Math.sin(a)*r*.3,FR,2.4); } } }
   heat(c,t,700,.22); impact(c,tx,ty,FR,t,700,1.9); c.once(700,t,()=>{ jolt(!c.fromMe,6,12,800); c.shake(); }); }; }};
 A[519]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ if(t<1300) for(let k=0;k<3;k++){ const s0=100+k*120; if(t>s0) stream(c,t,s0,s0+400,fx+(k-1)*fw*.3,fy-c.fh*.4,tx+(k-1)*10,ty-th*.3,FR,2.2,8,.04); } if(t>600&&t<1300){ for(let i=0;i<8;i++){ const a=i*.785+t/200; c.spr('flame',tx+Math.cos(a)*tw*.6,ty+th*.4+Math.sin(a)*th*.12,FR,2); } } impact(c,tx,ty,FR,t,600,1.5); c.once(600,t,()=>{ jolt(!c.fromMe,5,6,500); c.shake(); }); }; }};
 A[535]={hit:640,total:1250,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ if(t>150&&t<640){ const q=ease(cl((t-150)/470)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*fh*.9; L.orb(c,x,y,18,FR); blaze(c,x,y-14,2.4); } if(t>=640&&t<1050){ const q=(t-640)/410; c.ring(tx,ty+th*.45,tw*(.4+q*.6),FR[2],4,.3); } impact(c,tx,ty,FR,t,640,1.9); burn(c,t,660,1200,tx,ty,tw,th,FR,5); c.once(640,t,()=>{ L.shake(!c.fromMe,10,5,500); c.shake(); }); }; }};
 A[552]={hit:600,total:1400,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ if(t<1300) for(let i=0;i<8;i++){ const a=i*.785+t/120; c.spr('flame',fx+Math.cos(a)*fw*.55,fy+Math.sin(a)*fh*.3,FR,2.4); } stream(c,t,300,900,fx,fy,tx,ty,FR,2.6,12,.15); impact(c,tx,ty,FR,t,600,1.5); L.up(c,t,800,fx,fy,fw,fh,FR,2); c.once(600,t,()=>{ jolt(!c.fromMe,5,6,500); c.shake(); }); }; }};
 A[558]={hit:900,total:1800,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c, WH=['#5a1000','#ff6020','#ffe0a0','#ffffff']; return t=>{ L.dim(c,t,0,1700,.55,'40,10,0'); L.charge(c,t,0,600,fx+c.ux*fw*.08,fy+c.uy*fw*.08,fw*.9,WH); L.shot(c,t,550,350,WH,0,0,(x,y)=>{ L.orb(c,x,y,18,WH); for(let i=0;i<8;i++){ const a=i*.785+t/60; c.spr('flame',x+Math.cos(a)*22,y+Math.sin(a)*22,FR,2); } }); heat(c,t,900,.22); impact(c,tx,ty,WH,t,900,2.1); burn(c,t,950,1750,tx,ty,tw,th,FR,8); c.once(900,t,()=>{ jolt(!c.fromMe,8,10,700); c.shake(); }); }; }};
 A[595]={hit:600,total:1400,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ for(let k=0;k<5;k++) L.shot(c,t,60+k*70,480,MAG,0,10+k*6,(x,y)=>{ c.spr('flame',x,y,MAG,2.6); c.spr('sparkle',x+8,y-8,MAG,1.4); }); burn(c,t,620,1350,tx,ty,tw,th,MAG,5); impact(c,tx,ty,MAG,t,600,1.4); L.down(c,t,800,tx,ty,tw,th,MAG); c.once(600,t,()=>jolt(!c.fromMe,5,6,500)); }; }};
 A[680]={hit:520,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ if(t>100&&t<700){ const q=ease(cl((t-100)/400)); for(let i=0;i<14;i++){ const p=i/13*q, x=fx+(tx-fx)*p, y=fy+(ty-fy)*p-Math.sin(p*Math.PI)*th*.8*(1-q*.5); c.spr('flame',x,y,FR,1.8+p); } } impact(c,tx,ty,FR,t,520,1.5); burn(c,t,540,1200,tx,ty,tw,th,FR,4); L.down(c,t,600,tx,ty,tw,th,FR); c.once(520,t,()=>{ jolt(!c.fromMe,6,4,350); c.shake(); }); }; }};
 A[682]={hit:800,total:1700,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1600,.55,'40,8,0'); if(t<800){ const g=cl(t/700); for(let i=0;i<14;i++){ const a=i*.449+t/120; c.spr('flame',fx+Math.cos(a)*fw*(.3+g*.3),fy+Math.sin(a)*fh*(.3+g*.25),FR,2.2+g); } } stream(c,t,700,1400,fx,fy,tx,ty,FR,3.6,22,.12); heat(c,t,800,.22); impact(c,tx,ty,FR,t,800,2.1); burn(c,t,850,1650,tx,ty,tw,th,FR,8); c.once(800,t,()=>{ jolt(!c.fromMe,8,10,800); c.shake(); }); c.once(1000,t,()=>glow(c.fromMe,'#888888',2,500)); }; }};
 A[807]={hit:600,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, J=['#3a0010','#c02040','#ff7090','#ffd0e0']; return t=>{ L.dim(c,t,0,1250,.4,'30,0,10'); stream(c,t,100,800,fx,fy,tx,ty,J,2.6,14,.15); burn(c,t,620,1300,tx,ty,tw,th,J,5); impact(c,tx,ty,J,t,600,1.4); c.once(600,t,()=>{ jolt(!c.fromMe,5,6,500); c.shake(); }); }; }};
 A[833]={hit:700,total:1500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1400,.55,'40,4,0'); if(t<700){ const g=cl(t/600); for(let i=0;i<14;i++){ const a=i*.449+t/90; c.spr('flame',fx+Math.cos(a)*fw*(.3+g*.3),fy+Math.sin(a)*fh*(.3+g*.25),FR,2.4+g); } c.spr('excl',fx,fy-fh*.8,FR,3); } L.ram(c,t,600,250,FR,20); heat(c,t,850,.22); impact(c,tx,ty,FR,t,850,2.1); burn(c,t,870,1450,tx,ty,tw,th,FR,7); c.once(850,t,()=>{ jolt(!c.fromMe,9,8,600); c.shake(); }); }; }};
 A[896]={hit:560,total:1200,f:c=>{ const {fx,fy,fw,tx,ty,tw,th,ux,uy}=c; return t=>{ if(t<600){ const q=ease(cl((t-100)/460)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=fw*.22, a=t/30; c.ring(x,y,r,FR[0],6); c.ring(x,y,r,FR[1],3); for(let i=0;i<6;i++){ const aa=a+i*1.05; c.line(x,y,x+Math.cos(aa)*r,y+Math.sin(aa)*r,2,FR[2]); } for(let i=1;i<6;i++) c.spr('flame',x-ux*(r+i*10),y-uy*(r+i*10),FR,2.4-i*.3); } impact(c,tx,ty,FR,t,560,1.5); burn(c,t,580,1150,tx,ty,tw,th,FR,4); c.once(560,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[908]={hit:500,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ L.dome(c,t,50,1250,fx,fy,fw*.55,FR); if(t<1250&&!(t>1100&&fl(t))) for(let i=0;i<10;i++){ const a=i*.63+t/300; c.spr('flame',fx+Math.cos(a)*fw*.55,fy+Math.sin(a)*fw*.52,FR,2); } c.once(400,t,()=>glow(c.fromMe,FR[2],2,500)); }; }};
 A[915]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1250,.45,'40,10,0'); if(t<500) burn(c,t,0,500,fx,fy,fw,fh,FR,6); L.ram(c,t,350,250,FR,17); heat(c,t,600,.22); impact(c,tx,ty,FR,t,600,1.9); burn(c,t,620,1300,tx,ty,tw,th,FR,6); c.once(600,t,()=>{ jolt(!c.fromMe,8,6,500); c.shake(); }); }; }};
 /* 专属（非神兽） */
 A[704]={hit:700,total:1500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ if(t<700){ const g=cl(t/500); c.spr('shield',fx,fy,['#3a0a00','#a03010','#e07030','#ffc080'],5*g); } if(t>500&&t<1400){ const q=(t-500)/900; for(let k=0;k<3;k++) c.ring(fx,fy,fw*(.4+q*.8)-k*8,FR[k+1],5-k); for(let i=0;i<10;i++){ const a=i*.63; c.spr('flame',fx+Math.cos(a)*q*fw*1.1,fy+Math.sin(a)*q*fh*.7,FR,2.4-q); } } heat(c,t,700,.22); impact(c,tx,ty,FR,t,700,1.3); c.once(700,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 A[720]={hit:900,total:1700,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ L.dim(c,t,0,1600,.5,'40,8,0'); if(t<800){ const g=cl(t/700); L.orb(c,fx,fy-fh*.5,8+g*12,FR); for(let i=0;i<8;i++){ const a=i*.785+t/100; c.spr('flame',fx+Math.cos(a)*(14+g*14),fy-fh*.5+Math.sin(a)*(14+g*14),FR,2); } } L.shot(c,t,750,250,FR,0,40,(x,y)=>{ L.orb(c,x,y,20,FR); blaze(c,x,y-10,2.8); });
   if(t>900&&t<1550){ const q=(t-900)/650; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+q*.8)-k*8,FR[k+1],6-k); } heat(c,t,900,.22); impact(c,tx,ty,FR,t,900,2.2); c.once(900,t,()=>{ jolt(!c.fromMe,9,8,700); c.shake(); }); c.once(1100,t,()=>jolt(c.fromMe,4,4,300)); }; }};
 A[735]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{ for(let k=0;k<3;k++){ const s0=80+k*120, q=ease(cl((t-s0)/450)); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*(20+k*15); c.spr('flame',x,y,FR,3.5); c.spr('flame',x,y,FR,2.2); } burn(c,t,620,1300,tx,ty,tw,th,FR,6); impact(c,tx,ty,FR,t,600,1.5); c.once(600,t,()=>{ jolt(!c.fromMe,5,6,500); c.shake(); }); }; }};
 A[780]={hit:700,total:1500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux}=c, BALL=['#3a0a00','#e04010','#ffa040','#fff0c0']; return t=>{ if(t<600){ const q=t/600, x=fx+ux*fw*.08, y=fy+fh*.4-Math.abs(Math.sin(q*Math.PI*3))*14; c.ring(x,y,9,BALL[0],3); c.disc(x,y,8,BALL[1]); c.disc(x-2,y-2,3,BALL[3]); blaze(c,x,y-6,1.4); } L.shot(c,t,550,350,BALL,0,30,(x,y)=>{ c.ring(x,y,13,BALL[0],3); c.disc(x,y,12,BALL[1]); c.disc(x-4,y-4,4,BALL[3]); for(let i=0;i<6;i++){ const a=i*1.05+t/60; c.spr('flame',x+Math.cos(a)*16,y+Math.sin(a)*16,FR,2); } }); heat(c,t,900,.22); impact(c,tx,ty,FR,t,900,2); burn(c,t,920,1450,tx,ty,tw,th,FR,6); c.once(900,t,()=>{ jolt(!c.fromMe,8,6,500); c.shake(); }); }; }};
 A[871]={hit:600,total:1450,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c; return t=>{ if(t<1300){ for(let i=0;i<4;i++) c.line(fx-16+i*10,fy-fh*.4,fx-16+i*10,fy+fh*.2,1,FR[2]); } L.waves(c,t,80,6,70,FR,4); for(let k=0;k<5;k++) L.shot(c,t,80+k*80,450,FR,0,0,(x,y)=>{ c.spr('note',x+(k-2)*6,y-12,FR,2.2); c.spr('flame',x+(k-2)*6,y+4,FR,1.6); }); burn(c,t,620,1400,tx,ty,tw,th,FR,5); impact(c,tx,ty,FR,t,600,1.4); L.up(c,t,800,c.fx,c.fy,c.fw,fh,FR,2); c.once(600,t,()=>jolt(!c.fromMe,5,8,500)); }; }};
 A[890]={hit:900,total:1700,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c, AR=['#2a1040','#8040c0','#ff8040','#fff0c0']; return t=>{ L.dim(c,t,0,1600,.5,'30,8,20'); for(let s=-1;s<=1;s+=2) L.charge(c,t,0,700,fx+s*fw*.35,fy-fh*.3,fw*.5,AR); for(let s=-1;s<=1;s+=2) L.beam(c,t,650,1450,fx+s*fw*.35,fy-fh*.3,tx+s*6,ty,AR,14); heat(c,t,900,.22); impact(c,tx,ty,AR,t,900,2.1); burn(c,t,950,1650,tx,ty,tw,th,FR,7); c.once(900,t,()=>{ jolt(!c.fromMe,7,12,800); c.shake(); }); }; }};
 A[891]={hit:600,total:1400,f:c=>{ const {tx,ty,tw,th}=c, SG=['#1a0a40','#5a30c0','#ff8040','#fff0c0']; return t=>{ L.dim(c,t,0,1300,.45,'20,6,30'); if(t>150&&t<450){ const g=(t-150)/300; c.spr('sword',tx+tw*.6,ty-th*.6,SG,3+g*2); } for(let k=0;k<2;k++){ const s0=420+k*200; if(t>s0&&t<s0+400&&!(t>s0+300&&fl(t))){ L.slash(c,tx+(k?-1:1)*tw*.6,ty-th*.6,tx-(k?-1:1)*tw*.6,ty+th*.5,cl((t-s0)/90),SG,13); } } burn(c,t,620,1350,tx,ty,tw,th,SG,5); impact(c,tx,ty,SG,t,600,1.8); c.once(600,t,()=>{ jolt(!c.fromMe,8,5,450); c.shake(); }); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 熔岩风暴（席多蓝恩）：地下喷出熔岩，卷成火焰龙卷把对手困住 */
 A[463]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.65,'40,6,0');
   if(t<1500){ const g=cl(t/1200); L.charge(c,t,0,1400,fx,fy-fh*.6,fw*.5,LAVA); for(let i=0;i<8;i++){ const q=((t/500)+i/8)%1; c.spr('flame',fx+(i-3.5)*fw*.18,fy+fh*.45-q*fh*.6*g,LAVA,2.4); } }
   if(t>1100&&t<3300){ const q=ease(cl((t-1100)/600)); for(let i=0;i<12;i++){ const p=i/11*q, x=fx+(tx-fx)*p, y=fy+fh*.45+(ty+th*.5-fy-fh*.45)*p; c.disc(x,y,6+i*.6,LAVA[1]); c.disc(x-2,y-2,3+i*.3,LAVA[2]); } }
   if(t>=1700&&t<3350&&!(t>3200&&fl(t))){ const g=cl((t-1700)/400); for(let j=0;j<10;j++){ const y=ty+th*.55-j*th*.16, r=tw*(.3+j*.05)*g; for(let i=0;i<5;i++){ const a=t/45+j+i*1.26; c.spr('flame',tx+Math.cos(a)*r,y+Math.sin(a)*r*.3,i%2?LAVA:FR,2.6); } } for(let i=0;i<6;i++){ const q=((t-1700)/700+i/6)%1; c.disc(tx+(i-2.5)*tw*.25,ty+th*.5-Math.sin(q*Math.PI)*th*1.2,6,LAVA[2]); } }
   L.flash(c,t,2200,'255,170,90',.3); for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),LAVA,t,2200+k*280,1.3);
   c.once(100,t,()=>glow(c.fromMe,LAVA[2],5,1300)); c.once(1100,t,()=>c.shake()); c.once(2200,t,()=>{ jolt(!c.fromMe,6,16,1100); c.shake(); }); }; }};
 /* 火焰弹（比克提尼）：蓄满胜利之火，一颗巨大的火球砸过去 */
 A[545]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.6,'40,10,0');
   if(t<2000){ const g=ease(cl(t/1600)), x=fx, y=fy-fh*.8; L.orb(c,x,y,6+g*18,VIC); for(let i=0;i<10;i++){ const a=i*.63+t/150; c.spr('flame',x+Math.cos(a)*(14+g*20),y+Math.sin(a)*(14+g*20),VIC,2+g); } c.spr('star',x,y-30-g*10,['#5a4300','#e0b000','#ffe840','#fff'],2+g); }
   L.shot(c,t,1950,350,VIC,0,60,(x,y)=>{ L.orb(c,x,y,24,VIC); blaze(c,x,y-14,3.2); });
   if(t>2300&&t<3300){ const q=(t-2300)/1000; for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+((q+k*.33)%1)*.7),VIC[k%2?1:2],5); for(let i=0;i<10;i++){ const a=i*.63; c.spr('flame',tx+Math.cos(a)*q*tw*.9,ty+Math.sin(a)*q*th*.7,VIC,3-q*1.5); } }
   L.flash(c,t,2300,'255,210,140',.3); impact(c,tx,ty,VIC,t,2300,2.3); impact(c,tx,ty,FR,t,2800,1.5);
   c.once(100,t,()=>glow(c.fromMe,VIC[2],5,1800)); c.once(2300,t,()=>{ jolt(!c.fromMe,10,10,900); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};
 /* 青焰（莱希拉姆）：尾巴的涡轮转动，喷出一道巨大的青白色火焰 */
 A[551]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ L.dim(c,t,0,3400,.65,'4,10,30'); const mx=fx+c.ux*fw*.08, my=fy+c.uy*fw*.08-fh*.15;
   if(t<1800){ const g=cl(t/1500); for(let i=0;i<10;i++){ const a=i*.63+t/80; c.spr('flame',fx+Math.cos(a)*fw*(.3+g*.3),fy+Math.sin(a)*fh*(.3+g*.2),BLUE,2+g); } L.charge(c,t,500,1800,mx,my-fh*.4,fw*.4,BLUE); }
   if(t>=1700&&t<3200){ const f=t>3000?(3200-t)/200:1; stream(c,t,1700,3200,mx,my,tx,ty,BLUE,4*f,26,.16); L.beam(c,t,1700,3200,mx,my,tx,ty,BLUE,18); }
   if(t>2200&&t<3350&&!(t>3200&&fl(t))) for(let i=0;i<9;i++){ const x=tx+(i-4)*tw*.15, q=((t-2200)/400+i/9)%1; c.spr('flame',x,ty+th*.5-q*th*1.3,BLUE,3-q*1.3); }
   L.flash(c,t,2200,'210,235,255',.3); impact(c,tx,ty,BLUE,t,2200,2.3); impact(c,tx,ty,FR,t,2800,1.4);
   c.once(100,t,()=>glow(c.fromMe,BLUE[2],5,1800)); c.once(2200,t,()=>{ jolt(!c.fromMe,8,16,1100); c.shake(); }); }; }};
 /* Ｖ热焰（比克提尼）：额头上燃起 V 字形的火焰，化作一个大大的 V 撞过去 */
 A[557]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy,nx,ny}=c; return t=>{ L.dim(c,t,0,3400,.6,'40,6,0');
   const Vshape=(x,y,s,P)=>{ for(let i=0;i<7;i++){ const p=i/6; c.spr('flame',x-s*(1-p)*.8,y-s*(1-p),P,2.6); c.spr('flame',x+s*(1-p)*.8,y-s*(1-p),P,2.6); } };
   if(t<2000){ const g=ease(cl(t/1500)); Vshape(fx,fy-fh*.3,fw*(.25+g*.45),VIC); for(let i=0;i<8;i++){ const q=((t/450)+i/8)%1; c.spr('flame',fx+(i-3.5)*fw*.15,fy+fh*.45-q*fh,FR,2); } }
   if(t>=1950&&t<2320){ const q=ease(cl((t-1950)/350)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; Vshape(x,y,fw*.6,VIC); L.speed(c,x,y,ux,uy,nx,ny,8,70,VIC); }
   if(t>2300&&t<3300){ const q=(t-2300)/1000; Vshape(tx,ty+th*.2,tw*(.5+q*.5),q<.5?VIC:FR); for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.2+((q+k*.33)%1)*.6),VIC[k%2?1:2],4); }
   L.flash(c,t,2300,'255,200,120',.3); impact(c,tx,ty,VIC,t,2300,2.4); impact(c,tx,ty,FR,t,2800,1.5); burst(c,tx,ty,VIC,'flame',t,2350,12,1.5);
   c.once(100,t,()=>glow(c.fromMe,VIC[2],5,1800)); c.once(2300,t,()=>{ jolt(!c.fromMe,12,10,1000); c.shake(); }); c.once(1900,t,()=>L.lunge(c,.85,700)); c.once(2800,t,()=>c.shake()); }; }};

 L.reg(A,'火');
})();

});
