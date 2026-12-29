/* 我的宝可梦牧场 · 招式特效（五）：龙、幽灵、岩石、飞行、地面系等
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('31-movefx-e#1',function(){
/* ===== 第十二阶段结束 ===== */

/* ===== 第十三阶段 · 逐属性重画成 GBA / NDS 风格（Kris 2026-11-05）=====
   每一招单独画，不再套用同类模板。照 GBA / NDS 的做法：像素和精灵一样大、30 帧 / 秒逐帧、4 色调色板、
   画面变暗、对手左右抖、命中星形闪光；结尾用招式自己的属性颜色，不留烟雾。
   神兽 / 幻兽专属招式（固定 3.5 秒的那些）不动。这一批：幽灵系 ===== */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const GH=PAL.幽灵;                                        /* 描边 / 暗 / 亮 / 白 */
 const SHADE=['#0a0418','#2a1650','#6a48b8','#d8c8ff'];   /* 更暗的影子色 */
 const FIRE=['#4a1206','#e06a10','#ffc040','#fff0a0'];     /* 奇异之光：橘色鬼火 */
 const PINK=['#5a1028','#d8507a','#ff9ab8','#ffe0ea'];
 const PUMP=['#3a1a00','#c05a10','#ff9a2a','#ffe868'];
 const RAGE=['#3a0610','#c0202e','#ff6a5a','#ffe0d0'];
 const COLD=['#0c1a40','#3a5aa8','#9ab8f0','#eef4ff'];
 Object.assign(SPR,{
  ghost:['..kkkkkk..','.kbbbbbbk.','kbbbbbbbbk','kbwkbbwkbk','kbkkbbkkbk','kbbbbbbbbk','kbbbaabbbk','kbbbbbbbbk','kbabbabbak','kak.kk.kak','.k......k.'],
  pumpkin:['....ak...','...ak....','.kkkkkkk.','kbbabbabk','kbwkbkwbk','kbbbabbbk','kbwwwwwbk','kbakwkabk','.kbbabbk.','..kkkkk..'],
  nail:['kkkkk','kwbbk','.kbk.','.kbk.','.kbk.','.kak.','.kak.','.kak.','..k..'],
  excl:['.kk.','kwbk','kwbk','kwbk','kbbk','.kk.','....','.kk.','kbbk','.kk.'],
  bone:['.kk.......kk.','kbwk.....kbwk','kbbkkkkkkkbbk','.kbbbbbbbbbk.','kbbkkkkkkkbbk','kbak.....kbak','.kk.......kk.'],
  vein:['.k...k.','kbk.kbk','.kb.bk.','...w...','.kb.bk.','kbk.kbk','.k...k.'],
  eye:['.kkkkk.','kbwwwbk','kwbkbwk','kbwwwbk','.kkkkk.'],
  candy:['k.kkk.k','kbkbbkb','.kbwbk.','kbkbbkb','k.kkk.k']
 });
 const R=Math.round;
 /* 画面变暗（GBA 是整块调暗调色板，这里用一层分级的暗紫色，按帧阶梯式变化） */
 function dim(c,t,a,b,lv=.55,col='20,6,44'){ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/165), fo=Math.min(1,(b-t)/200), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); }
 function fadeSprite(me,ms,hold){ const im=spEl(me); if(!im||!im.animate) return; try{ im.animate([{opacity:1},{opacity:0,offset:.18},{opacity:0,offset:.82},{opacity:1}],{duration:ms+(hold||0)}); }catch(e){} }
 function flickerT(c,t){ return (t/33|0)%2; }
 const A={};
 /* 黑夜魔影：画面变暗，出招者背后升起巨大的影子，暗色波纹一圈圈打向对手 */
 A[101]={hit:820,total:1350,f:c=>{ const {fx,fy,tx,ty,fw,fh}=c; return t=>{ dim(c,t,0,1300,.6);
   if(t<900){ const q=ease(cl(t/420)); for(let i=0;i<14;i++){ const a=i/14*Math.PI*2, ph=((t/33+i*3)%12)/12, r=fw*.32+Math.sin(t/90+i)*3, x=fx-c.ux*fw*.25+Math.cos(a)*r, y=fy+fh*.1+Math.sin(a)*r*.5-ph*fh*.5*q; if(q>0) c.dot(x,y,4,ph<.5?SHADE[0]:SHADE[1]); }
    c.r(fx-c.ux*fw*.25-fw*.35*q,fy+fh*.38,fw*.7*q,4,SHADE[0]); }
   c.once(60,t,()=>glow(c.fromMe,SHADE[1],3,760));
   for(let w=0;w<5;w++){ const s0=380+w*80, p=cl((t-s0)/360); if(t<s0||p>=1) continue; const x=fx+(tx-fx)*p, y=fy+(ty-fy)*p, r=8+p*18; c.ring(x,y,r,SHADE[0],4,1.15); c.ring(x,y,r,w%2?GH[1]:GH[2],1,1.15); }
   if(t>=820&&t<1100&&flickerT(c,t)){ c.ring(tx,ty,c.tw*.42,SHADE[1],4,1.1); c.ring(tx,ty,c.tw*.42,GH[2],1,1.1); }
   impact(c,tx,ty,GH,t,820,.8); c.once(820,t,()=>{ jolt(!c.fromMe,4,5,420); glow(!c.fromMe,GH[1],2,420); }); }; }};
 /* 奇异之光：一团摇晃的橘色鬼火飘过去，绕着对手的头转两圈 */
 A[109]={hit:760,total:1350,f:c=>{ const {fx,fy,tx,ty,th}=c, top=ty-th*.32; return t=>{
   const sz=(t/66|0)%2?5:4;
   if(t<760){ const p=ease(cl(t/740)), x=fx+(tx-fx)*p, y=fy+(top-fy)*p+Math.sin(p*14)*6; for(let j=3;j>0;j--){ const pe=Math.max(0,p-j*.05); c.disc(fx+(tx-fx)*pe,fy+(top-fy)*pe+Math.sin(pe*14)*6,1+3-j,j>1?FIRE[1]:FIRE[2]); } c.spr('wisp',x,y,FIRE,sz); }
   else if(t<1300){ const a=(t-760)/90; for(let i=0;i<2;i++){ const aa=a+i*Math.PI; c.spr('wisp',tx+Math.cos(aa)*18,top+Math.sin(aa)*6,i?GH:FIRE,3); } for(let i=0;i<3;i++){ const aa=-a*.8+i*2.09; c.spr('star',tx+Math.cos(aa)*12,top-8+Math.sin(aa)*3,FIRE,2); } }
   c.once(760,t,()=>glow(!c.fromMe,FIRE[2],3,600)); }; }};
 /* 舌舔：粉红色的大舌头从上面舔过对手，口水滴下来 */
 A[122]={hit:520,total:1050,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   const p=t<520?ease(cl((t-180)/340)):1-ease(cl((t-640)/260)); if(p>0){ const x0=tx+tw*.38, y0=ty-th*.55, n=Math.round(70*p);
    for(let i=0;i<=n;i++){ const q=i/70, x=x0-q*tw*.7, y=y0+Math.sin(q*Math.PI*.9)*th*.75; const w=i>n-6?15:12; c.dot(x,y,w+2,PINK[0]); c.dot(x,y,w,PINK[1]); c.dot(x-1,y-1,Math.max(1,w-4),PINK[2]); } }
   for(let i=0;i<4;i++){ const s0=560+i*70, q=cl((t-s0)/300); if(q>0&&q<1) c.spr('drop',tx+(i-1.5)*9,ty+q*th*.5,PINK,2); }
   impact(c,tx,ty,PINK,t,520,.7); c.once(520,t,()=>jolt(!c.fromMe,4,4,320)); }; }};
 /* 恶梦：画面变暗，对手头上乌云和骷髅轮流闪，对手发抖 */
 A[171]={hit:700,total:1350,f:c=>{ const {tx,ty,th,tw}=c, top=ty-th*.45; return t=>{ dim(c,t,0,1300,.62);
   for(let i=0;i<5;i++){ const a=t/260+i*1.257, x=tx+Math.cos(a)*tw*.32, y=top+Math.sin(a)*4; if(t>150){ c.disc(x,y,9,SHADE[0]); c.disc(x,y,7.5,SHADE[1]); c.disc(x-1,y-2,3,GH[1]); } }
   if(t>350&&t<1250){ const k=(t/132|0)%3; c.spr(k===2?'skull':'ghost',tx,top-14+Math.sin(t/90)*2,k===2?['#1a0010','#5a1a3a','#c86a90','#fff']:SHADE,3); }
   c.once(700,t,()=>{ jolt(!c.fromMe,2,8,640); glow(!c.fromMe,GH[0],3,600); }); }; }};
 /* 诅咒：一根大钉子从上面钉下来，对手身上一圈紫色的诅咒光 */
 A[174]={hit:560,total:1200,f:c=>{ const {tx,ty,th}=c; return t=>{ dim(c,t,0,1150,.45);
   if(t>180&&t<760){ const p=ease(cl((t-180)/380)), y=ty-th*1.2+p*th*.7; c.spr('nail',tx,y,['#1a1a22','#8a8a9a','#d8d8e8','#fff'],6); }
   if(t>=560&&t<1150){ const q=(t-560)/600; for(let i=0;i<3;i++){ const r=8+((q*3+i/3)%1)*c.tw*.5; c.ring(tx,ty,r,i%2?GH[1]:GH[2],2,.45); } }
   impact(c,tx,ty-th*.45,GH,t,560,.7); c.once(560,t,()=>{ jolt(!c.fromMe,3,4,300); glow(!c.fromMe,GH[1],3,600); c.shake(200); }); }; }};
 /* 怨恨：对手身边冒出好几团暗紫鬼火，往下压的条纹 */
 A[180]={hit:620,total:1150,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let i=0;i<6;i++){ const s0=120+i*60, q=cl((t-s0)/700); if(q<=0||q>=1) continue; const x=tx+(i-2.5)*tw*.16, y=ty+th*.35-q*th*.6; if(!(q>.8&&flickerT(c,t))) c.spr('wisp',x,y,SHADE,3); }
   for(let i=0;i<7;i++){ const q=((t-300-i*50)%420)/420; if(t<300+i*50||t>1000) continue; const y=ty-th*.5+q*th; c.r(tx+(i-3)*tw*.12-1,y,3,10,SHADE[0]); c.r(tx+(i-3)*tw*.12,y,1,10,GH[1]); }
   c.once(620,t,()=>glow(!c.fromMe,GH[0],2,500)); }; }};
 /* 同命：两边之间连起一条紫色的锁链，出招者身上闪紫光 */
 A[194]={hit:700,total:1300,f:c=>{ const {fx,fy,tx,ty,L,ux,uy}=c; return t=>{ dim(c,t,0,1250,.5);
   const p=ease(cl((t-150)/450)), n=Math.floor(L/10);
   for(let i=0;i<=n;i++){ const q=i/n; if(q>p) break; if(t>950&&flickerT(c,t)) break; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q+Math.sin(q*Math.PI)*-10; c.ring(x,y,5,GH[0],3,i%2?1.6:.6); c.ring(x,y,5,GH[2],1,i%2?1.6:.6); }
   if(t>600&&t<1250){ c.spr('ghost',fx,fy-22+Math.sin(t/120)*2,GH,3); c.spr('ghost',tx,ty-c.th*.5+Math.sin(t/120)*2,GH,3); }
   c.once(700,t,()=>{ glow(c.fromMe,GH[2],3,560); glow(!c.fromMe,GH[1],2,500); }); }; }};
 /* 怨念：出招者四周升起紫色的火焰 */
 A[288]={hit:600,total:1250,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{ dim(c,t,0,1200,.4);
   for(let i=0;i<10;i++){ const s0=i*55, q=((t-s0)%520)/520; if(t<s0||t>1150) continue; const a=i*.628, x=fx+Math.cos(a)*fw*.42, y=fy+fh*.35-q*fh*.9; c.spr('wisp',x,y,q>.6?SHADE:GH,3); }
   c.once(600,t,()=>glow(c.fromMe,GH[1],3,600)); }; }};
 /* 惊吓：对手头上跳出大大的「！」，四周放出受惊的短线 */
 A[310]={hit:440,total:950,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>160&&t<820){ const p=cl((t-160)/100), s=p<1?3:4; c.spr('excl',tx+tw*.3,ty-th*.6-(1-p)*6,['#2a0a3a','#8a5ad8','#e0d0ff','#fff'],s); }
   if(t>=440&&t<760){ const q=(t-440)/320; for(let i=0;i<10;i++){ const a=i*.628, r0=tw*.36+q*10, r1=r0+6; c.line(tx+Math.cos(a)*r0,ty+Math.sin(a)*r0*.9,tx+Math.cos(a)*r1,ty+Math.sin(a)*r1*.9,2,i%2?GH[2]:GH[3]); } }
   impact(c,tx,ty,GH,t,440,1); c.once(440,t,()=>{ jolt(!c.fromMe,6,5,380); c.shake(220); }); }; }};
 /* 影子偷袭：出招者的影子沿着地面爬到对手脚下，影子尖刺从下面刺上来 */
 A[425]={hit:700,total:1200,f:c=>{ const {fx,fy,fh,tx,ty,th,tw}=c, gy0=fy+fh*.42, gy1=ty+th*.42; return t=>{
   const p=ease(cl((t-80)/480)), n=60;
   if(!(t>900&&flickerT(c,t))) for(let pass=0;pass<2;pass++) for(let i=0;i<=n;i++){ const q=i/n; if(q>p) break; const x=fx+(tx-fx)*q, y=gy0+(gy1-gy0)*q, w=(16-q*4)*(pass?.7:1), h=pass?2:4; for(let k=-h;k<=h;k++){ const ww=w*Math.sqrt(1-(k/(h+.5))**2); c.r(x-ww,y+k,ww*2,1,pass?SHADE[1]:SHADE[0]); } }
   if(t>=560&&t<900){ const k=cl((t-560)/110); for(let i=-2;i<=2;i++){ const x=tx+i*tw*.14, h=(th*.55-Math.abs(i)*6)*k; c.tri(x-8,gy1+2,x+8,gy1+2,x,gy1-h,SHADE[0]); c.tri(x-5,gy1+1,x+5,gy1+1,x,gy1-h+4,GH[1]); c.line(x,gy1,x,gy1-h+4,1,GH[2]); } }
   impact(c,tx,ty,GH,t,700,.9); c.once(700,t,()=>{ jolt(!c.fromMe,4,4,330); c.shake(180); }); }; }};
 /* 奇异之风：带紫色的怪风斜斜吹过整个画面，小幽灵在风里翻滚着撞上对手 */
 A[466]={hit:780,total:1300,f:c=>{ const {cw,ch,tx,ty,fx,fy}=c, ps=Array.from({length:26},()=>({y:rr(0,ch),d:rr(0,520),v:rr(5,8),l:rr(8,16)})), dir=c.fromMe?1:-1; return t=>{ dim(c,t,0,1250,.35);
   ps.forEach(p=>{ const q=(t-p.d)/33; if(q<0||q>18) return; const x0=c.fromMe?-20:cw+20, x=x0+dir*q*p.v*3, y=p.y+q*1.5*(c.fromMe?-1:1)*0; c.line(x,y,x+dir*p.l*1.6,y-2,2,GH[2]); c.line(x+dir*3,y+2,x+dir*(p.l*1.6+2),y,1,GH[3]); });
   for(let i=0;i<4;i++){ const s0=150+i*110, q=cl((t-s0)/600); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q+Math.sin(q*9+i)*8; c.spr('ghost',x,y,GH,2); }
   if(t>780&&t<1150){ for(let i=0;i<3;i++){ const a=t/70+i*2.09; c.arc(tx,ty,14+i*5,a,a+1.6,GH[2],2); } }
   impact(c,tx,ty,GH,t,780,.9); c.once(780,t,()=>jolt(!c.fromMe,4,6,460)); }; }};
 /* 祸不单行：对手四周依次出现五颗暗珠，连成星形，再一起收进中心炸开 */
 A[506]={hit:780,total:1300,f:c=>{ const {tx,ty,tw}=c, R0=tw*.48; return t=>{ dim(c,t,0,1250,.5);
   const pts=Array.from({length:5},(_,i)=>{ const a=-Math.PI/2+i*Math.PI*2/5; return [tx+Math.cos(a)*R0,ty+Math.sin(a)*R0*.9]; });
   const col=t>=650?1-ease(cl((t-650)/130)):1;
   pts.forEach((p,i)=>{ if(t<120+i*80||t>=780) return; const x=tx+(p[0]-tx)*col, y=ty+(p[1]-ty)*col; c.disc(x,y,7.5,SHADE[0]); c.disc(x,y,6,GH[1]); c.dot(x-1,y-1,2,GH[3]); });
   if(t>=520&&t<650){ const ord=[0,2,4,1,3,0], k=Math.floor(cl((t-520)/120)*5); for(let i=0;i<k;i++){ const a=pts[ord[i]], b=pts[ord[i+1]]; c.line(a[0],a[1],b[0],b[1],2,GH[2]); c.line(a[0],a[1],b[0],b[1],1,GH[3]); } }
   if(t>=780&&t<1100){ const q=(t-780)/320; c.ring(tx,ty,6+q*30,GH[0],3); c.ring(tx,ty,6+q*30,GH[2],1); }
   impact(c,tx,ty,GH,t,780,1.2); c.once(780,t,()=>{ jolt(!c.fromMe,5,5,420); c.shake(260); glow(!c.fromMe,GH[1],2,400); }); }; }};
 /* 潜灵奇袭：出招者先消失，对手身边裂开暗色的洞，从洞里斩出一个「X」 */
 A[566]={hit:620,total:1200,f:c=>{ const {tx,ty,tw,th}=c, px=tx-c.ux*tw*.35, py=ty-th*.15; return t=>{ dim(c,t,0,1150,.45);
   if(t>200&&t<700){ const k=cl((t-200)/160)*(t>560?cl((700-t)/140):1); c.disc(px,py,10*k+1,SHADE[0]); c.ring(px,py,10*k+2,GH[2],1,1.6); c.disc(px,py,5*k,'#000'); }
   for(let j=0;j<2;j++){ const s0=560+j*50, q=cl((t-s0)/70); if(t<s0||t>900) continue; if(t>800&&flickerT(c,t)) continue; const d=j?1:-1, x0=tx-34, y0=ty-34*d, x1=x0+68*q, y1=y0+68*d*q; c.line(x0,y0,x1,y1,8,SHADE[0]); c.line(x0,y0,x1,y1,5,GH[2]); c.line(x0,y0,x1,y1,2,GH[3]); }
   impact(c,tx,ty,GH,t,620,1.1); c.once(10,t,()=>fadeSprite(c.fromMe,560,250)); c.once(620,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(240); }); }; }};
 /* 万圣夜：三个南瓜灯绕着对手上下浮动，眼睛一闪一闪，糖果掉下来 */
 A[567]={hit:700,total:1350,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ dim(c,t,0,1300,.5,'30,10,4');
   for(let i=0;i<3;i++){ const s0=i*120; if(t<s0) continue; const a=(t-s0)/260+i*2.09, x=tx+Math.cos(a)*tw*.45, y=ty-th*.15+Math.sin(a*2)*6; c.spr('pumpkin',x,y,flickerT(c,t+i*33)?PUMP:[PUMP[0],PUMP[1],PUMP[2],PUMP[1]],3); }
   for(let i=0;i<5;i++){ const s0=520+i*90, q=cl((t-s0)/420); if(q>0&&q<1) c.spr('candy',tx+(i-2)*10,ty-th*.6+q*th*.8,i%2?PINK:PUMP,2); }
   c.once(700,t,()=>glow(!c.fromMe,PUMP[2],3,600)); }; }};
 /* 灵骚：石头、星星、骨头等东西绕着对手越转越快，最后一起砸下去 */
 A[809]={hit:840,total:1350,f:c=>{ const {tx,ty,tw}=c, obj=['rock','star','bone','orb','shard','note'], P2=['#1a1424','#6a5a7a','#b8a8c8','#fff']; return t=>{ dim(c,t,0,1300,.5);
   obj.forEach((o,i)=>{ if(t>=840) return; const sp=t<640?t/(320-t*.25):640/(320-160)+(t-640)/60, a=sp+i*1.047, r=(t<640?tw*.5:tw*.5*(1-ease(cl((t-640)/200)))), x=tx+Math.cos(a)*r, y=ty+Math.sin(a)*r*.55-6; c.spr(o,x,y,i%2?GH:P2,o==='bone'?2:4); });
   impact(c,tx,ty,GH,t,840,1.3); burst(c,tx,ty,GH,'wisp',t,860,8,1); c.once(840,t,()=>{ jolt(!c.fromMe,6,5,460); c.shake(300); }); }; }};
 /* 扫墓：出招者脚边冒出几只小幽灵，排成队飞过去撞上对手 */
 A[854]={hit:820,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c; return t=>{ dim(c,t,0,1300,.4);
   for(let i=0;i<5;i++){ const x0=fx+(i-2)*fw*.18, y0=fy+fh*.4, r0=cl((t-i*60)/300), s1=420+i*70, q=cl((t-s1)/(820-s1+20));
    if(t<i*60||t>820+40) continue; const x=q>0?x0+(tx-x0)*ease(q):x0, y=q>0?(y0-fh*.4)+(ty-(y0-fh*.4))*ease(q)-Math.sin(q*Math.PI)*16:y0-r0*fh*.4; c.spr('ghost',x,y,GH,2); }
   for(let i=0;i<5;i++) impact(c,tx+rr(-6,6),ty+rr(-6,6),GH,t,560+i*70,.45);
   impact(c,tx,ty,GH,t,820,1); c.once(820,t,()=>jolt(!c.fromMe,4,6,440)); }; }};
 /* 暗影球：出招者前面聚起一颗黑紫色的球，周围噼啪冒紫光，射出去炸开 */
 A[247]={hit:760,total:1300,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{
   const ch0=320;
   if(t<ch0+20){ const p=cl(t/ch0); for(let i=0;i<6;i++){ const a=i*1.047-t/80, d=(1-p)*24+6; c.spr('wisp',fx+Math.cos(a)*d,fy+Math.sin(a)*d,GH,2); } c.disc(fx,fy,2+p*7,SHADE[0]); c.disc(fx,fy,1+p*5,GH[1]); c.dot(fx-2,fy-2,2,GH[3]); }
   if(t>=ch0&&t<760){ const p=(t-ch0)/(760-ch0), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p; for(let j=3;j>0;j--){ const pe=Math.max(0,p-j*.07); c.disc(fx+(tx-fx)*pe,fy+(ty-fy)*pe,3+(3-j),j>1?SHADE[1]:GH[1]); } c.disc(x,y,19,SHADE[0]); c.disc(x,y,15,GH[1]); c.disc(x+3,y+3,7,SHADE[0]); c.dot(x-3,y-3,2,GH[3]); if(flickerT(c,t)) c.ring(x,y,15,GH[2],2); }
   if(t>=760&&t<1100){ const q=(t-760)/340; c.ring(tx,ty,12+q*40,SHADE[0],5); c.ring(tx,ty,12+q*40,GH[2],2); if(q<.5){ c.disc(tx,ty,12*(1-q),GH[1]); } }
   impact(c,tx,ty,GH,t,760,1.2); burst(c,tx,ty,GH,'wisp',t,790,8,1.1); c.once(760,t,()=>{ jolt(!c.fromMe,5,5,420); c.shake(260); }); }; }};
 /* 暗影拳：对手旁边出现一圈暗色波纹，拳头从波纹里打出来，带着残影 */
 A[325]={hit:620,total:1150,f:c=>{ const {tx,ty,tw,ux,uy}=c, px=tx-ux*tw*.6, py=ty-uy*tw*.6; return t=>{ dim(c,t,0,1100,.4);
   if(t>120&&t<700){ const k=cl((t-120)/160); for(let i=0;i<3;i++) c.ring(px,py,(4+i*4)*k,i%2?GH[1]:SHADE[0],2,1.4); }
   if(t>=380&&t<700){ const p=ease(cl((t-380)/240)); for(let j=2;j>=0;j--){ const pe=Math.max(0,p-j*.15), x=px+(tx-px)*pe, y=py+(ty-py)*pe; c.spr('fist',x,y,j?SHADE:GH,4,!c.fromMe); } }
   impact(c,tx,ty,GH,t,620,1.1); c.once(620,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(220); }); }; }};
 /* 暗影爪：巨大的暗色爪子从斜上方抓下来，留下三道爪痕 */
 A[421]={hit:560,total:1100,f:c=>{ const {tx,ty,tw,th}=c; return t=>{ dim(c,t,0,1050,.4);
   for(let j=0;j<3;j++){ const s0=360+j*30, q=cl((t-s0)/170); if(t<s0||t>950) continue; if(t>820&&flickerT(c,t)) continue; const ox=(j-1)*tw*.2, x0=tx+ox+tw*.35, y0=ty-th*.5, x1=tx+ox-tw*.3, y1=ty+th*.45, xe=x0+(x1-x0)*q, ye=y0+(y1-y0)*q;
    c.line(x0,y0,xe,ye,9,SHADE[0]); c.line(x0,y0,xe,ye,6,GH[1]); c.line(x0,y0,xe,ye,3,GH[2]); c.line(x0+1,y0,xe+1,ye,1,GH[3]); if(q<1) c.tri(xe-5,ye-3,xe+5,ye-1,xe-1,ye+8,SHADE[0]); }
   if(t>120&&t<380){ const p=cl((t-120)/240); for(let j=0;j<3;j++){ const x=tx+(j-1)*tw*.2+tw*.35, y=ty-th*.5-(1-p)*20; c.tri(x-4,y,x+4,y,x-2,y+10,SHADE[0]); c.tri(x-2,y+1,x+2,y+1,x-1,y+7,GH[2]); } }
   impact(c,tx,ty,GH,t,560,1); c.once(560,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(200); }); }; }};
 /* 缝影：一支羽箭射到对手脚下的影子上，紫色的枷锁一圈圈套住对手 */
 A[662]={hit:700,total:1250,f:c=>{ const {fx,fy,tx,ty,th,tw}=c, gx=tx, gy=ty+th*.42; return t=>{
   if(t<560){ const p=ease(cl((t-80)/480)), x=fx+(gx-fx)*p, y=fy+(gy-fy)*p, a=Math.atan2(gy-fy,gx-fx); c.line(x-Math.cos(a)*20,y-Math.sin(a)*20,x,y,2,'#5a3a1a'); c.line(x-Math.cos(a)*20,y-Math.sin(a)*20,x-Math.cos(a)*14,y-Math.sin(a)*14,3,'#e8e0d0'); c.tri(x+Math.cos(a)*5,y+Math.sin(a)*5,x-Math.sin(a)*3,y+Math.cos(a)*3,x+Math.sin(a)*3,y-Math.cos(a)*3,GH[3]); }
   if(t>=560){ c.r(gx-10,gy-1,20,4,SHADE[0]); c.line(gx-4,gy-14,gx,gy,2,'#5a3a1a'); c.line(gx-4,gy-14,gx-3,gy-10,3,'#e8e0d0'); }
   if(t>=640&&t<1200){ for(let i=0;i<3;i++){ const k=cl((t-640-i*80)/160), y=ty+th*(.25-i*.25), r=tw*.32*(1.5-k*.5); if(k>0&&!(t>1050&&flickerT(c,t))){ c.ring(tx,y,r,SHADE[0],3,.35); c.ring(tx,y,r,GH[2],1,.35); } } }
   impact(c,gx,gy-4,GH,t,560,.7); impact(c,tx,ty,GH,t,700,.9); c.once(700,t,()=>{ jolt(!c.fromMe,3,4,320); glow(!c.fromMe,GH[1],2,400); }); }; }};
 /* 暗影之骨：一根带紫色鬼火的骨头转着飞过去 */
 A[708]={hit:700,total:1200,f:c=>{ const {fx,fy,tx,ty}=c, BN=['#3a2a1a','#c8b898','#f0e8d0','#fff']; return t=>{
   if(t<700){ const p=ease(cl((t-100)/600)), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p-Math.sin(p*Math.PI)*12, a=t/50;
    for(let i=0;i<5;i++){ const aa=a+i*1.25; c.spr('wisp',x+Math.cos(aa)*16,y+Math.sin(aa)*16,GH,2); }
    const ca=Math.cos(a), sa=Math.sin(a); for(let d=-14;d<=14;d++){ c.dot(x+ca*d,y+sa*d,5,BN[0]); c.dot(x+ca*d,y+sa*d,3,BN[1]); c.dot(x+ca*d,y+sa*d,1,BN[3]); } for(const e of [-15,15]){ c.disc(x+ca*e-sa*3,y+sa*e+ca*3,4.5,BN[0]); c.disc(x+ca*e+sa*3,y+sa*e-ca*3,4.5,BN[0]); c.disc(x+ca*e-sa*3,y+sa*e+ca*3,3.4,BN[1]); c.disc(x+ca*e+sa*3,y+sa*e-ca*3,3.4,BN[1]); } }
   impact(c,tx,ty,GH,t,700,1.1); burst(c,tx,ty,GH,'wisp',t,730,7,1); c.once(700,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(220); }); }; }};
 /* 冤冤相报：冰冷的怨气化成一张张哭脸飘过去，对手身上结出霜 */
 A[841]={hit:760,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ dim(c,t,0,1250,.45,'8,16,44');
   for(let i=0;i<5;i++){ const s0=80+i*90, q=cl((t-s0)/600); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q+Math.sin(q*10+i)*6; c.spr('ghost',x,y,COLD,2); c.dot(x+rr(-6,6),y+rr(-6,6),1,COLD[3]); }
   if(t>=760&&t<1200){ for(let i=0;i<8;i++){ const a=i*.785, r=tw*.38; c.spr('shard',tx+Math.cos(a)*r,ty+Math.sin(a)*r*.8,COLD,2); } }
   impact(c,tx,ty,COLD,t,760,1); c.once(760,t,()=>{ jolt(!c.fromMe,4,5,420); glow(!c.fromMe,COLD[2],2,420); }); }; }};
 /* 群魔乱舞：一排紫色鬼火像游行一样一个接一个撞上对手 */
 A[844]={hit:760,total:1350,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{ dim(c,t,0,1300,.45);
   for(let i=0;i<6;i++){ const s0=i*70, q=cl((t-s0)/(760-5*70)); if(t<s0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q+Math.sin(q*12+i)*7-6; c.spr('wisp',x,y,i%2?GH:[GH[0],'#8a3ac0','#e080ff','#fff'],3); }
   for(let i=0;i<6;i++) impact(c,tx+rr(-7,7),ty+rr(-7,5),GH,t,430+i*70,.5);
   impact(c,tx,ty,GH,t,780,1.1); c.once(760,t,()=>{ jolt(!c.fromMe,5,6,460); c.shake(240); }); }; }};
 /* 愤怒之拳：带着怒气记号的红紫色拳头越变越大，一拳打下去 */
 A[889]={hit:640,total:1200,f:c=>{ const {fx,fy,tx,ty,ux,uy}=c; return t=>{
   if(t<380){ const p=cl(t/360); c.spr('vein',fx+10,fy-20,RAGE,p<.5?2:3); for(let i=0;i<6;i++){ const a=i*1.047+t/70, d=18-p*10; c.dot(fx+Math.cos(a)*d,fy+Math.sin(a)*d,2,i%2?RAGE[2]:GH[2]); } }
   if(t>=300&&t<700){ const p=ease(cl((t-300)/340)), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p, s=2+Math.round(p*2); for(let j=2;j>0;j--){ const pe=Math.max(0,p-j*.12); c.spr('fist',fx+(tx-fx)*pe,fy+(ty-fy)*pe,SHADE,s,!c.fromMe); } c.spr('fist',x,y,RAGE,s,!c.fromMe); }
   impact(c,tx,ty,RAGE,t,640,1.3); impact(c,tx+6,ty-6,GH,t,720,.8); c.once(640,t,()=>{ jolt(!c.fromMe,7,5,460); c.shake(320); }); }; }};
 const done=[];
 Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]||(typeof LEGSIG!=='undefined'&&LEGSIG.has(id))) return;
  FXF[id]=(h,f,t)=>gRun(h,f,t,a.total,a.f); FXDUR[id]={hit:a.hit,total:a.total};
  if(typeof FXSELF!=='undefined'){ if(a.self) FXSELF.add(id); else FXSELF.delete(id); }
  if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,MV[id][0]]); });
 window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type:'幽灵',count:done.length,ids:done}]);
 console.info('[像素招式特效·第十三阶段] 幽灵系',done.length,'个');
})();
/* ===== 第十三阶段 · 幽灵系结束 ===== */

/* ===== 第十三阶段 · 龙系（Kris 2026-11-05）：做法同幽灵系，每招单独画。神兽 / 幻兽专属招式（时光咆哮、亚空裂斩、核心惩罚者、极巨炮、无极光束、巨龙威能）不动 ===== */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const DR=PAL.龙;                                          /* 描边 / 暗 / 亮 / 白（蓝紫） */
 const DF=['#1a0848','#6a2ad0','#b070ff','#f4e0ff'];       /* 龙之怒：紫色龙炎 */
 const BR=['#0c3a2a','#16a080','#70e8c0','#e8fff4'];       /* 龙息：青绿色龙焰 */
 const RG=['#3a0408','#c01818','#ff6a3a','#fff0c0'];       /* 逆鳞：红色怒气 */
 const MET=['#3a1004','#d04a10','#ffa040','#fff4c0'];      /* 流星 */
 const GL=['#0c2a4a','#3a8ad8','#a8e0ff','#ffffff'];       /* 巨剑突击：冰蓝 */
 const R=Math.round, fl=t=>(t/33|0)%2;
 Object.assign(SPR,{
  scale:['..k..','.kwk.','kwbbk','kbbak','.kak.','..k..'],
  dart:['....kk..','..kkbbk.','.kbbbwbk','kbbbbbbk','.kaabbk.','..kkaak.','....kk..'],
  sushi:['.kkkkkk.','kwwwwwwk','kbbbbbbk','kaaaaaak','.kkkkkk.'],
  plate:['..kkkkkkkk..','.kwwwwwwwwk.','kwbbbbbbbbwk','.kaaaaaaaak.','..kkkkkkkk..']
 });
 function dim(c,t,a,b,lv=.5,col='8,10,40'){ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/165), fo=Math.min(1,(b-t)/200), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); }
 /* 一团像素火焰（往上烧），给龙之怒、龙息、逆鳞用 */
 function flame(c,x,y,s,P,ph){ const h=[0,1,2,1][ph%4]; c.spr('flame',x,y-h,P,s); }
 const A={};
 /* 龙之怒：出招者身上亮起紫光，对手脚下冒出一圈紫色龙炎往上烧 */
 A[82]={hit:700,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ dim(c,t,0,1250,.4);
   if(t<420){ const p=cl(t/400); for(let i=0;i<8;i++){ const a=i*.785+t/70, d=(1-p)*22+6; c.dot(fx+Math.cos(a)*d,fy+Math.sin(a)*d,3,i%2?DF[2]:DF[3]); } }
   if(t>=420&&t<1200){ const k=cl((t-420)/200); for(let i=0;i<9;i++){ const a=i/9*Math.PI*2+t/400, r=tw*.38, x=tx+Math.cos(a)*r, y=ty+th*.35+Math.sin(a)*r*.3-k*th*.3*((i%3)/2+.5); if(!(t>1050&&fl(t))) flame(c,x,y,3+(i%2),DF,(t/66|0)+i); }
    for(let i=0;i<5;i++){ const q=((t-420)/33+i*4)%20/20; c.spr('flame',tx+(i-2)*tw*.14,ty+th*.3-q*th*.9,DF,2); } }
   impact(c,tx,ty,DF,t,700,1); c.once(700,t,()=>{ jolt(!c.fromMe,4,6,480); glow(!c.fromMe,DF[2],2,480); }); }; }};
 /* 逆鳞：出招者全身冒出红色怒气，连续冲撞三下 */
 A[200]={hit:760,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c; return t=>{
   if(t<700){ for(let i=0;i<10;i++){ const q=((t/33+i*2.3)%10)/10, a=i*.628; flame(c,fx+Math.cos(a)*fw*.35,fy+fh*.3-q*fh*.8,3,RG,(t/66|0)+i); } }
   for(let k=0;k<3;k++){ const h0=520+k*120; impact(c,tx+(k-1)*10,ty+(k%2?-8:6),RG,t,h0,k===2?1.3:.8); burst(c,tx,ty,RG,'flame',t,h0+20,6,1); c.once(h0,t,()=>{ jolt(!c.fromMe,6,3,260); c.shake(200); }); }
   c.once(40,t,()=>glow(c.fromMe,RG[1],4,700)); }; }};
 /* 龙息：一道青绿色的龙焰从嘴里喷出去，打到对手身上散开 */
 A[225]={hit:700,total:1250,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   for(let e=120;e<=Math.min(t,820);e+=33){ const p=(t-e)/360; if(p<0||p>1) continue; const sp=Math.sin(e*7)*(4+p*10), x=fx+(tx-fx)*p+nx*sp, y=fy+(ty-fy)*p+ny*sp, s=p<.3?2:p<.7?3:4; flame(c,x,y,s,(e/33|0)%3?BR:DR,(t/66|0)+(e/33|0)); }
   if(t>=700&&t<1100){ for(let i=0;i<6;i++){ const a=i*1.047+t/120, r=12+(t-700)/20; c.spr('flame',tx+Math.cos(a)*r,ty+Math.sin(a)*r*.7,BR,2); } }
   impact(c,tx,ty,BR,t,700,1.1); c.once(700,t,()=>{ jolt(!c.fromMe,4,6,460); glow(!c.fromMe,BR[2],2,420); }); }; }};
 /* 龙卷风：对手身上卷起一个蓝色小龙卷，碎片跟着转 */
 A[239]={hit:600,total:1300,f:c=>{ const {tx,ty,tw,th,fx,fy}=c; return t=>{
   if(t<420){ const p=ease(cl(t/400)), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p; for(let j=0;j<4;j++) c.ring(x,y-j*4,4+j*2,j%2?DR[2]:DR[3],1,.35); }
   if(t>=380&&t<1250){ const k=cl((t-380)/180)*(t>1100?cl((1250-t)/150):1); for(let j=0;j<9;j++){ const y=ty+th*.45-j*th*.13, r=(5+j*3.2)*k*(tw/90+.5), a=t/45+j*.6; c.ring(tx+Math.sin(a)*3,y,r,j%2?DR[1]:DR[2],2,.32); }
    for(let i=0;i<6;i++){ const a=t/60+i*1.047, y=ty+th*.3-((t/33*3+i*10)%60)/60*th*1.1; c.spr(i%2?'leaf':'scale',tx+Math.cos(a)*tw*.35*k,y,i%2?PAL.草:DR,2); } }
   impact(c,tx,ty,DR,t,600,.8); c.once(600,t,()=>jolt(!c.fromMe,3,10,700)); }; }};
 /* 龙爪：蓝色的大爪子从上面抓下来，三道发光的爪痕 */
 A[337]={hit:560,total:1100,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>120&&t<380){ const p=cl((t-120)/240); for(let j=0;j<3;j++){ const x=tx+(j-1)*tw*.2+tw*.35, y=ty-th*.5-(1-p)*20; c.tri(x-6,y,x+6,y,x-3,y+14,DR[0]); c.tri(x-3,y+1,x+3,y+1,x-1,y+10,DR[3]); } }
   for(let j=0;j<3;j++){ const s0=360+j*30, q=cl((t-s0)/170); if(t<s0||t>950) continue; if(t>820&&fl(t)) continue; const ox=(j-1)*tw*.2, x0=tx+ox+tw*.35, y0=ty-th*.5, x1=tx+ox-tw*.3, y1=ty+th*.45, xe=x0+(x1-x0)*q, ye=y0+(y1-y0)*q;
    c.line(x0,y0,xe,ye,9,DR[0]); c.line(x0,y0,xe,ye,6,DR[1]); c.line(x0,y0,xe,ye,3,DR[2]); c.line(x0+1,y0,xe+1,ye,1,DR[3]); }
   impact(c,tx,ty,DR,t,560,1.1); c.once(560,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(200); }); }; }};
 /* 龙之舞：红、蓝两道光绕着出招者螺旋往上，身上一闪一闪 */
 A[349]={hit:700,total:1350,self:1,f:c=>{ const {fx,fy,fw,fh}=c, RB=[RG,DR]; return t=>{
   for(let k=0;k<2;k++){ const P=RB[k]; for(let i=0;i<30;i++){ const q=((t/1000*1.4+i/30)%1), a=q*Math.PI*4+k*Math.PI, x=fx+Math.cos(a)*fw*.4, y=fy+fh*.5-q*fh*1.2; if(t>1200&&fl(t)) continue; c.dot(x,y,9,P[0]); c.dot(x,y,7,P[1]); c.dot(x-1,y-1,3,P[2]); } }
   for(let i=0;i<3;i++){ const q=cl((t-400-i*150)/450); if(q>0&&q<1) c.spr('arrow',fx+(i-1)*22,fy+14-q*44,i===1?RG:DR,4); }
   c.once(60,t,()=>glow(c.fromMe,RG[2],2,600)); c.once(700,t,()=>glow(c.fromMe,DR[2],2,600)); }; }};
 /* 龙之波动：出招者前面聚起光，一圈圈蓝色波动连成一串打过去 */
 A[406]={hit:720,total:1300,f:c=>{ const {fx,fy,tx,ty,L,ux,uy}=c; return t=>{
   if(t<260){ const p=cl(t/240); window.G13.orb(c,fx,fy,3+p*7,DR); }
   const sp=L/460; for(let e=220;e<=Math.min(t,820);e+=50){ const d=(t-e)*sp; if(d<0||d>L) continue; const x=fx+ux*d, y=fy+uy*d, r=7+((e/50)%2)*3; c.ring(x,y,r,DR[0],4,1.3); c.ring(x,y,r,(e/50|0)%2?DR[2]:DR[3],2,1.3); }
   if(t>=260&&t<820){ const d=Math.min(L,(t-220)*sp); c.line(fx,fy,fx+ux*d,fy+uy*d,3,DR[1]); c.line(fx,fy,fx+ux*d,fy+uy*d,1,DR[3]); }
   if(t>=720&&t<1050&&fl(t)){ c.disc(tx,ty,18,DR[1]); c.disc(tx,ty,13,DR[2]); c.disc(tx,ty,7,DR[3]); }
   impact(c,tx,ty,DR,t,760,1.2); c.once(720,t,()=>{ jolt(!c.fromMe,4,6,460); c.shake(240); }); }; }};
 /* 龙之俯冲：出招者全身包着蓝光冲过去，撞上时冲出一圈冲击波 */
 A[407]={hit:520,total:1150,f:c=>{ const {fx,fy,fw,fh,tx,ty,ux,uy}=c; return t=>{
   if(t<520){ for(let i=0;i<16;i++){ const a=i*.393+t/60; c.spr('flame',fx+Math.cos(a)*fw*.36,fy+Math.sin(a)*fh*.4,DR,3); }
    for(let i=0;i<6;i++){ const q=((t/33+i*3)%8)/8, x=fx-ux*(20+q*40)+(i-2.5)*4, y=fy-uy*(20+q*40)+(i-2.5)*6; c.line(x,y,x-ux*16,y-uy*16,2,DR[2]); } }
   if(t>=520&&t<950){ const q=(t-520)/430; c.ring(tx,ty,10+q*50,DR[0],4,.8); c.ring(tx,ty,10+q*50,DR[2],2,.8); }
   impact(c,tx,ty,DR,t,520,1.4); c.once(30,t,()=>glow(c.fromMe,DR[2],3,500)); c.once(520,t,()=>{ jolt(!c.fromMe,7,5,460); c.shake(320); }); }; }};
 /* 流星群：一颗光球射上天，接着一颗颗流星斜斜砸下来 */
 A[434]={hit:900,total:1550,f:c=>{ const {fx,fy,tx,ty,tw,cw}=c, ms=Array.from({length:6},(_,i)=>({ox:rr(-tw*.5,tw*.5),oy:rr(-12,12),d:420+i*80})); return t=>{ dim(c,t,0,1500,.45,'14,8,30');
   if(t<380){ const p=ease(cl(t/360)), y=fy-p*(fy+20); c.disc(fx,y,7,MET[1]); c.disc(fx,y,5,MET[2]); c.dot(fx,y,3,MET[3]); for(let j=1;j<5;j++) c.disc(fx,y+j*7,5-j,MET[1]); }
   ms.forEach((m,i)=>{ const q=cl((t-m.d)/260); if(q<=0||q>=1) return; const x1=tx+m.ox, y1=ty+m.oy, x0=x1-50, y0=-20, x=x0+(x1-x0)*q, y=y0+(y1-y0)*q;
    for(let j=4;j>0;j--){ const qe=Math.max(0,q-j*.06); c.disc(x0+(x1-x0)*qe,y0+(y1-y0)*qe,9-j*1.5,j>2?DR[1]:MET[1]); } c.spr('rock',x,y,MET,5); });
   ms.forEach(m=>impact(c,tx+m.ox,ty+m.oy,MET,t,m.d+260,.7));
   impact(c,tx,ty,DR,t,1080,1.3); c.once(900,t,()=>{ jolt(!c.fromMe,6,8,620); c.shake(500); }); }; }};
 /* 龙尾：粗粗的尾巴从旁边甩过来，扫中对手 */
 A[525]={hit:560,total:1100,f:c=>{ const {tx,ty,tw,th}=c, d=c.fromMe?1:-1; return t=>{
   if(t>200&&t<720){ const p=ease(cl((t-200)/360)), a0=Math.PI*(d>0?1.15:-.15), sweep=Math.PI*.8*p*d; for(let i=0;i<=70;i++){ const q=i/70, a=a0-sweep*q, r=tw*.55, x=tx-d*tw*.1+Math.cos(a)*r, y=ty+th*.1+Math.sin(a)*r*.45, w=14-q*8; c.dot(x,y,w+3,DR[0]); c.dot(x,y,w,DR[1]); c.dot(x-1,y-2,Math.max(1,w-7),DR[2]); } }
   if(t>=560&&t<800){ for(let i=0;i<5;i++){ const q=(t-560)/240, y=ty-th*.3+i*th*.15; c.line(tx-d*tw*.4,y,tx-d*tw*.4-d*q*30,y,2,DR[3]); } }
   impact(c,tx,ty,DR,t,560,1.1); c.once(560,t,()=>{ jolt(!c.fromMe,8,4,420); c.shake(240); }); }; }};
 /* 二连劈：两道手刀光一前一后劈下去 */
 A[530]={hit:520,total:1150,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<2;k++){ const s0=360+k*200, q=cl((t-s0+120)/120); if(t<s0-120||t>s0+250) continue; if(t>s0+150&&fl(t)) continue; const x=tx+(k?1:-1)*tw*.15, y0=ty-th*.6, y1=y0+th*1.1*ease(q);
    c.line(x,y0,x,y1,10,DR[0]); c.line(x,y0,x,y1,6,DR[1]); c.line(x,y0,x,y1,2,DR[3]); c.tri(x-6,y1,x+6,y1,x,y1+10,DR[2]); impact(c,x,ty,DR,t,s0,.9); c.once(s0,t,()=>{ jolt(!c.fromMe,5,3,240); c.shake(160); }); } }; }};
 /* 龙锤：一大块蓝色能量像铁锤一样从上面砸下来，地面裂开 */
 A[692]={hit:620,total:1200,f:c=>{ const {tx,ty,tw,th}=c, gy=ty+th*.42; return t=>{
   if(t>150&&t<640){ const p=t<460?ease(cl((t-150)/310))*.3:.3+ease(cl((t-460)/160))*.7, y=ty-th*1.3+p*th*1.1, r=th*.32; for(let i=0;i<5;i++){ const x=tx+(i-2)*r*.45; c.line(x,y-r-6-i%2*8,x,y-r-26-i%2*8,2,DR[2]); } c.disc(tx,y,r+3,DR[0]); c.disc(tx,y,r,DR[1]); c.disc(tx-r*.2,y-r*.2,r*.6,DR[2]); c.disc(tx-r*.35,y-r*.35,r*.25,DR[3]); }
   if(t>=620&&t<1100){ const q=(t-620)/480; for(let i=0;i<7;i++){ const a=Math.PI*(i/6), x=tx+Math.cos(a)*(10+q*40), y=gy+Math.sin(a)*4; c.line(tx,gy,x,y,2,DR[0]); } c.ring(tx,gy,8+q*40,DR[2],2,.3); }
   impact(c,tx,ty,DR,t,620,1.4); c.once(620,t,()=>{ jolt(!c.fromMe,4,6,460); c.shake(380); }); }; }};
 /* 魂舞烈音爆：出招者身上的鳞片哗啦啦响，声波一圈圈往外，能力全提升 */
 A[775]={hit:700,total:1400,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   for(let w=0;w<4;w++){ const q=((t-w*180)%720)/720; if(t<w*180||t>1250) continue; c.ring(fx,fy,8+q*fw*.6,DR[0],3,.9); c.ring(fx,fy,8+q*fw*.6,w%2?DR[2]:'#ffd860',1,.9); }
   for(let i=0;i<10;i++){ const a=i*.628+t/200, r=fw*.38; if(t<1200&&((t/66+i)|0)%3) c.spr('scale',fx+Math.cos(a)*r,fy+Math.sin(a)*r*.8,i%2?DR:['#3a2a00','#c09020','#ffe060','#fff'],2); }
   for(let i=0;i<3;i++){ const q=cl((t-500-i*150)/450); if(q>0&&q<1) c.spr('arrow',fx+(i-1)*18,fy+10-q*40,DR,3); }
   c.once(700,t,()=>glow(c.fromMe,DR[2],3,600)); }; }};
 /* 广域破坏：一道很宽的蓝色弧光横扫过去 */
 A[784]={hit:560,total:1100,f:c=>{ const {tx,ty,tw,th}=c, d=c.fromMe?1:-1; return t=>{
   if(t>260&&t<760){ const p=ease(cl((t-260)/300)); for(let k=0;k<3;k++){ const r=tw*(.55+k*.08), a0=d>0?Math.PI*1.1:-.1*Math.PI, a1=a0-d*Math.PI*.95*p; if(t>650&&fl(t)) continue; c.arc(tx,ty+th*.1,r,Math.min(a0,a1),Math.max(a0,a1),k?DR[k]:DR[0],k?3:7); } }
   for(let i=0;i<6;i++){ const q=cl((t-560-i*30)/300); if(q>0&&q<1) c.spr('rock',tx+(i-2.5)*tw*.18,ty+th*.3-Math.sin(q*Math.PI)*20,['#2a2018','#7a6a5a','#c0b0a0','#fff'],2); }
   impact(c,tx,ty,DR,t,560,1.2); c.once(560,t,()=>{ jolt(!c.fromMe,7,4,420); c.shake(260); }); }; }};
 /* 鳞射：一片片鳞片连续射出去，一下一下打中 */
 A[799]={hit:420,total:1250,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c, N=5; return t=>{
   for(let k=0;k<N;k++){ const s0=120+k*120, q=cl((t-s0)/220); if(q<=0||q>=1) continue; const off=(k%3-1)*6, x=fx+(tx-fx)*q+nx*off, y=fy+(ty-fy)*q+ny*off; c.spr('scale',x,y,DR,4); c.dot(x-(tx-fx)*.05,y-(ty-fy)*.05,2,DR[2]); }
   for(let k=0;k<N;k++){ impact(c,tx+rr(-8,8),ty+rr(-8,6),DR,t,340+k*120,.6); c.once(340+k*120,t,()=>jolt(!c.fromMe,3,2,160)); } }; }};
 /* 龙声鼓舞：出招者身边冒出音符和星星，队友打气 */
 A[913]={hit:600,total:1200,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   for(let i=0;i<8;i++){ const q=cl((t-i*80)/620); if(q<=0||q>=1) continue; c.spr(i%2?'note':'star',fx+(i-3.5)*fw*.12+Math.sin(q*8+i)*4,fy+fh*.3-q*fh*.9,i%2?DR:['#3a2a00','#c09020','#ffe060','#fff'],3); }
   for(let i=0;i<3;i++){ const q=cl((t-400-i*150)/450); if(q>0&&q<1) c.spr('arrow',fx+(i-1)*18,fy+10-q*40,DR,3); }
   c.once(600,t,()=>glow(c.fromMe,DR[2],2,520)); }; }};
 /* 鳞片噪音：鳞片互相撞击，金色和蓝色的声波一波波打过去 */
 A[691]={hit:760,total:1350,f:c=>{ const {fx,fy,tx,ty,ux,uy}=c, a0=Math.atan2(uy,ux), GD=['#3a2a00','#c09020','#ffe060','#fff']; return t=>{
   for(let i=0;i<8;i++){ const a=i*.785+t/90; if(t<400) c.spr('scale',fx+Math.cos(a)*16,fy+Math.sin(a)*14,i%2?DR:GD,2); }
   for(let w=0;w<5;w++){ const s0=260+w*90, p=cl((t-s0)/420); if(t<s0||p>=1) continue; const x=fx+(tx-fx)*p, y=fy+(ty-fy)*p, r=8+p*22; c.arc(x,y,r,a0-.9,a0+.9,DR[0],5); c.arc(x,y,r,a0-.9,a0+.9,w%2?DR[2]:GD[2],2); }
   impact(c,tx,ty,DR,t,760,1.2); c.once(760,t,()=>{ jolt(!c.fromMe,4,8,560); c.shake(300); }); }; }};
 /* 龙箭：两只小龙像飞镖一样，一前一后弯着飞过去打两下 */
 A[751]={hit:560,total:1200,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   for(let k=0;k<2;k++){ const s0=140+k*200, s1=s0+320, q=cl((t-s0)/(s1-s0)); if(q<=0||q>=1) continue; const bow=(k?-1:1)*Math.sin(q*Math.PI)*22, x=fx+(tx-fx)*q+nx*bow, y=fy+(ty-fy)*q+ny*bow; for(let j=3;j>0;j--){ const qe=Math.max(0,q-j*.06), bw=(k?-1:1)*Math.sin(qe*Math.PI)*22; c.dot(fx+(tx-fx)*qe+nx*bw,fy+(ty-fy)*qe+ny*bw,5-j,DR[2]); } c.spr('dart',x,y,['#0c2a3a','#2a8a9a','#8ae0e8','#fff'],3,!c.fromMe); }
   impact(c,tx-4,ty,DR,t,460,.9); impact(c,tx+4,ty-4,DR,t,660,.9); c.once(460,t,()=>jolt(!c.fromMe,4,3,240)); c.once(660,t,()=>{ jolt(!c.fromMe,5,3,280); c.shake(160); }); }; }};
 /* 上菜：一盘寿司被甩过去，砸到对手身上 */
 A[856]={hit:640,total:1200,f:c=>{ const {fx,fy,tx,ty}=c, PL=['#3a3a44','#c8c8d0','#ffffff','#ffffff'], SU=['#3a1004','#e05a3a','#ffa080','#fff']; return t=>{
   if(t<640){ const p=ease(cl((t-120)/520)), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p-Math.sin(p*Math.PI)*30, a=(t/66|0)%2; c.spr('plate',x,y+4,PL,3); c.spr('sushi',x,y-4-a,SU,3); }
   if(t>=640&&t<1000){ for(let i=0;i<5;i++){ const q=(t-640)/360, a=-Math.PI*.9+i*.45; c.spr('sushi',tx+Math.cos(a)*q*40,ty-10+Math.sin(a)*q*30+q*q*30,SU,2); } }
   impact(c,tx,ty,DR,t,640,1.2); c.once(640,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(220); }); }; }};
 /* 巨剑突击：出招者背上的冰剑发光，整个冲过去，在对手身上划出一个大「X」 */
 A[862]={hit:560,total:1150,f:c=>{ const {fx,fy,fw,fh,tx,ty,ux,uy}=c; return t=>{
   if(t<520){ for(let i=0;i<6;i++){ const q=((t/33+i*2)%8)/8, x=fx-ux*(16+q*40)+(i-2.5)*5, y=fy-uy*(16+q*40)+(i-2.5)*6; c.line(x,y,x-ux*18,y-uy*18,3,GL[2]); }
    c.tri(fx-6,fy-fh*.3,fx+6,fy-fh*.3,fx,fy-fh*.3-26,GL[0]); c.tri(fx-4,fy-fh*.3-1,fx+4,fy-fh*.3-1,fx,fy-fh*.3-22,fl(t)?GL[3]:GL[2]); }
   for(let j=0;j<2;j++){ const s0=520+j*40, q=cl((t-s0)/80); if(t<s0||t>950) continue; if(t>820&&fl(t)) continue; const d=j?1:-1, x0=tx-36, y0=ty-36*d, x1=x0+72*q, y1=y0+72*d*q; c.line(x0,y0,x1,y1,9,GL[0]); c.line(x0,y0,x1,y1,5,GL[2]); c.line(x0,y0,x1,y1,2,GL[3]); }
   impact(c,tx,ty,GL,t,580,1.3); c.once(30,t,()=>glow(c.fromMe,GL[2],3,500)); c.once(560,t,()=>{ jolt(!c.fromMe,7,5,460); c.shake(320); }); }; }};
 /* 随机光：出招者的几个头一起发光，射出几道细光，再合成一道粗光 */
 A[907]={hit:760,total:1350,f:c=>{ const {fx,fy,tx,ty,nx,ny,L,ux,uy}=c; return t=>{
   for(let k=0;k<3;k++){ const ox=nx*(k-1)*14, oy=ny*(k-1)*14; if(t<300){ c.disc(fx+ox,fy+oy,2+t/60,DR[1]); c.dot(fx+ox,fy+oy,3,DR[3]); }
    if(t>=300&&t<620){ const p=cl((t-300)/220), d=L*p; c.line(fx+ox,fy+oy,fx+ox+ux*d,fy+oy+uy*d*1,3,DR[1]); c.line(fx+ox,fy+oy,fx+ox+ux*d,fy+oy+uy*d,1,DR[3]); } }
   if(t>=620&&t<1050){ const w=t<760?6+(t-620)/20:14; c.line(fx,fy,tx,ty,w+4,DR[0]); c.line(fx,fy,tx,ty,w,DR[1]); c.line(fx,fy,tx,ty,Math.max(2,w-6),fl(t)?DR[3]:DR[2]); }
   impact(c,tx,ty,DR,t,760,1.4); c.once(760,t,()=>{ jolt(!c.fromMe,5,6,480); c.shake(300); }); }; }};
 const done=[];
 Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]||(typeof LEGSIG!=='undefined'&&LEGSIG.has(id))) return;
  FXF[id]=(h,f,t)=>gRun(h,f,t,a.total,a.f); FXDUR[id]={hit:a.hit,total:a.total};
  if(typeof FXSELF!=='undefined'){ if(a.self) FXSELF.add(id); else FXSELF.delete(id); }
  if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,MV[id][0]]); });
 window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type:'龙',count:done.length,ids:done}]);
 console.info('[像素招式特效·第十三阶段] 龙系',done.length,'个');
})();
/* ===== 第十三阶段 · 龙系结束 ===== */
/* ===== 第十三阶段 · 神兽 / 幻兽专属招式（幽灵、龙）（Kris 2026-11-05）：照原来的特效内容改成 GBA / NDS 画法，长度照旧固定 3.5 秒 =====
   时光咆哮、亚空裂斩、核心惩罚者、极巨炮、无极光束、巨龙威能、暗影潜袭、暗影偷盗、暗影之光、星碎 */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const T35=3500, fl=t=>(t/33|0)%2;
 const DR=PAL.龙, GH=PAL.幽灵;
 const DIA=['#0c1450','#2a5ad8','#8ab8ff','#ffffff'];       /* 时光咆哮：蓝 */
 const DIA2=['#2a0c50','#7a3ad8','#c8a0ff','#ffffff'];      /* 时光咆哮：紫 */
 const PAL2=['#4a0c30','#d04a90','#ffa0d8','#fff0fa'];      /* 亚空裂斩：粉 */
 const ZG=['#0a2a10','#2aa040','#8af080','#f0fff0'];        /* 核心惩罚者：绿 */
 const ET=['#3a0410','#d01838','#ff7088','#fff0f4'];        /* 无极汰那：红 */
 const RD=['#2a1a00','#c88a10','#ffd860','#fffbe0'];        /* 巨龙威能：金 */
 const MOON=['#140c40','#4a3ab8','#a8a0ff','#f4f0ff'];      /* 暗影之光 */
 const ASTR=['#0c1440','#3a5ac8','#a0c8ff','#ffffff'];      /* 星碎 */
 const SHD=['#0a0418','#2a1650','#6a48b8','#d8c8ff'];
 Object.assign(SPR,{
  diamond:['...k...','..kwk..','.kwbbk.','kwbbbak','.kbbak.','..kak..','...k...'],
  horse:['......kk..','.....kbbk.','kk..kbwbk.','kbkkbbbbbk','.kbbbbbbk.','..kbbbbk..','..kb.kb...','..kk..kk..'],
  zmark:['kkkkkkk','kwwwwwk','....kwk','...kwk.','..kwk..','.kwk...','kwwwwwk','kkkkkkk']
 });
 function dim(c,t,a,b,lv=.55,col='8,8,30'){ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/200), fo=Math.min(1,(b-t)/260), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); }
 /* GBA 式全画面闪光：一格白、一格空，闪几下 */
 function flash(c,t,t0,n=3,col='255,255,255',a=.75){ const q=(t-t0)/33|0; if(q<0||q>=n*2) return; if(q%2===0){ c.g.fillStyle=`rgba(${col},${a*(1-q/(n*2))})`; c.g.fillRect(0,0,c.cw,c.ch); } }
 function fade(me,a,b){ const im=spEl(me); if(!im||!im.animate) return; try{ im.animate([{opacity:1},{opacity:0,offset:a},{opacity:0,offset:b},{opacity:1}],{duration:T35}); }catch(e){} }
 /* 粗光束：从 (x0,y0) 打到 (x1,y1)，宽 w，四色一层层叠 */
 function beam(c,x0,y0,x1,y1,w,P,t){ const wb=w+(fl(t)?2:0); c.line(x0,y0,x1,y1,wb+6,P[0]); c.line(x0,y0,x1,y1,wb+2,P[1]); c.line(x0,y0,x1,y1,Math.max(2,wb-4),P[2]); c.line(x0,y0,x1,y1,Math.max(1,wb-10),P[3]); }
 function charge(c,x,y,P,t,t0,t1,R=34){ if(t<t0||t>t1) return; const p=cl((t-t0)/(t1-t0)); for(let i=0;i<10;i++){ const a=i*.628+t/90, d=(1-((t/400+i/10)%1))*R+4; c.dot(x+Math.cos(a)*d,y+Math.sin(a)*d,3,i%2?P[2]:P[3]); } window.G13.orb(c,x,y,3+p*12,P); }
 const A={};
 /* 时光咆哮：画面变成蓝紫色，胸口的钻石发光，时间波纹一圈圈扭曲，最后一记大冲击波 */
 A[459]={hit:2200,f:c=>{ const {fx,fy,fw,fh,tx,ty,cw,ch}=c; return t=>{ dim(c,t,0,3400,.6,'10,10,50');
   if(t<2200){ const p=cl(t/1400); c.spr('diamond',fx,fy-fh*.1,fl(t)?DIA:DIA2,3+Math.round(p*2)); for(let i=0;i<8;i++){ const a=i*.785; const L=10+p*30; c.line(fx+Math.cos(a)*8,fy-fh*.1+Math.sin(a)*8,fx+Math.cos(a)*L,fy-fh*.1+Math.sin(a)*L,i%2?1:2,i%2?DIA[2]:DIA2[2]); } }
   for(let w=0;w<6;w++){ const s0=400+w*220, q=cl((t-s0)/900); if(t<s0||q>=1||t>2300) continue; const r=10+q*Math.max(cw,ch)*.55; c.ring(fx,fy,r,w%2?DIA[1]:DIA2[1],3,.8); c.ring(fx,fy,r-3,DIA[3],1,.8); }
   if(t>=1700&&t<2200){ const p=cl((t-1700)/500); beam(c,fx,fy-fh*.1,fx+(tx-fx)*p,fy-fh*.1+(ty-fy+fh*.1)*p,12,fl(t)?DIA:DIA2,t); }
   if(t>=2200&&t<3200){ const q=(t-2200)/1000; for(let k=0;k<3;k++) { c.ring(tx,ty,10+q*90+k*16,k%2?DIA2[1]:DIA[1],4,.85); c.ring(tx,ty,10+q*90+k*16,DIA[3],1,.85); } }
   flash(c,t,2200,4,'200,220,255'); impact(c,tx,ty,DIA,t,2200,1.6); impact(c,tx+10,ty-8,DIA2,t,2360,1.2);
   c.once(200,t,()=>glow(c.fromMe,DIA[2],5,1400)); c.once(2200,t,()=>{ jolt(!c.fromMe,8,10,1100); c.shake(700); }); }; }};
 /* 亚空裂斩：粉色的空间一刀斩开，画面裂成两半，碎片飞出 */
 A[460]={hit:2000,f:c=>{ const {fx,fy,tx,ty,tw,th,cw,ch}=c; return t=>{ dim(c,t,0,3400,.55,'40,8,30');
   charge(c,fx,fy,PAL2,t,200,1500,40);
   if(t>=1500&&t<1950){ const p=ease(cl((t-1500)/400)); for(let k=0;k<2;k++){ const off=(k?1:-1)*tw*.2, x0=tx+off+tw*.7, y0=ty-th*1.0, x1=tx+off-tw*.7, y1=ty+th*.9; c.line(x0,y0,x0+(x1-x0)*p,y0+(y1-y0)*p,8,PAL2[0]); c.line(x0,y0,x0+(x1-x0)*p,y0+(y1-y0)*p,4,PAL2[2]); c.line(x0,y0,x0+(x1-x0)*p,y0+(y1-y0)*p,1,PAL2[3]); } }
   if(t>=1950&&t<3000){ const q=(t-1950)/1050, gap=Math.min(10,q*30); const x0=tx+tw*.9, y0=ty-th*1.2, x1=tx-tw*.9, y1=ty+th*1.1; c.line(x0,y0,x1,y1,gap*2+8,PAL2[1]); c.line(x0,y0,x1,y1,gap*2+4,PAL2[2]); c.line(x0,y0,x1,y1,gap*2,'#0a0010'); if(fl(t)) c.line(x0,y0,x1,y1,2,PAL2[3]);
    for(let i=0;i<10;i++){ const a=i*.628, d=q*80; c.spr('diamond',tx+Math.cos(a)*d,ty+Math.sin(a)*d*.8,PAL2,2); } }
   flash(c,t,1950,4,'255,200,240'); impact(c,tx,ty,PAL2,t,2000,1.6);
   c.once(150,t,()=>glow(c.fromMe,PAL2[2],4,1200)); c.once(2000,t,()=>{ jolt(!c.fromMe,8,10,1000); c.shake(650); }); }; }};
 /* 核心惩罚者：绿色光束在对手身上一笔笔画出一个「Z」，再炸开 */
 A[687]={hit:2300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ dim(c,t,0,3400,.5,'4,20,8');
   charge(c,fx,fy,ZG,t,100,1100,36);
   const P=[[tx-tw*.45,ty-th*.45],[tx+tw*.45,ty-th*.45],[tx-tw*.45,ty+th*.45],[tx+tw*.45,ty+th*.45]];
   if(t>=1100&&t<2300){ const seg=Math.min(3,(t-1100)/400), k=Math.floor(seg), r=seg-k; for(let i=0;i<k;i++) beam(c,P[i][0],P[i][1],P[i+1][0],P[i+1][1],6,ZG,t); if(k<3){ const a=P[k], b=P[k+1]; beam(c,a[0],a[1],a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r,6,ZG,t); beam(c,fx,fy,a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r,3,ZG,t); } }
   if(t>=2300&&t<2900&&fl(t)){ for(let i=0;i<3;i++) beam(c,P[i][0],P[i][1],P[i+1][0],P[i+1][1],8,ZG,t); }
   flash(c,t,2300,4,'200,255,200'); impact(c,tx,ty,ZG,t,2300,1.6); burst(c,tx,ty,ZG,'star',t,2340,10,1.3);
   c.once(2300,t,()=>{ jolt(!c.fromMe,8,10,1000); c.shake(650); }); }; }};
 /* 极巨炮：胸口的核心聚起红光，射出一道粗大的红色光炮 */
 A[744]={hit:2100,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{ dim(c,t,0,3400,.55,'30,4,10');
   charge(c,fx,fy,ET,t,100,1500,46);
   if(t>=1500&&t<2900){ const p=ease(cl((t-1500)/550)), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p, w=t<2100?10:16-((t-2100)/800)*10; beam(c,fx,fy,x,y,w,ET,t); }
   if(t>=2100&&t<2900){ for(let k=0;k<3;k++){ const q=((t-2100)/300+k/3)%1; c.ring(tx,ty,8+q*40,ET[k%2?1:2],3,.9); } }
   flash(c,t,2100,4,'255,200,200'); impact(c,tx,ty,ET,t,2100,1.7);
   c.once(80,t,()=>glow(c.fromMe,ET[2],4,1400)); c.once(2100,t,()=>{ jolt(!c.fromMe,8,12,1100); c.shake(800); }); }; }};
 /* 无极光束：全身的红光聚到胸口，射出贯穿画面的超粗光束 */
 A[795]={hit:2200,f:c=>{ const {fx,fy,fw,fh,tx,ty,cw,ux,uy}=c; return t=>{ dim(c,t,0,3450,.65,'30,0,12');
   if(t<1600){ for(let i=0;i<18;i++){ const q=((t/500+i/18)%1), a=i*.349, d=(1-q)*fw*.8; c.dot(fx+Math.cos(a)*d,fy+Math.sin(a)*d*.8,4,i%2?ET[2]:ET[3]); } }
   charge(c,fx,fy,ET,t,300,1700,30);
   if(t>=1700&&t<3000){ const p=ease(cl((t-1700)/500)), L=Math.hypot(cw,cw), x=fx+ux*L*p, y=fy+uy*L*p, w=t<2200?20:34-((t-2200)/800)*18; beam(c,fx,fy,x,y,w,ET,t); for(let i=0;i<8;i++){ const q=((t/200+i/8)%1); c.dot(fx+ux*q*L+rr(-w,w),fy+uy*q*L+rr(-w,w),3,ET[3]); } }
   flash(c,t,2200,5,'255,190,200',.85); impact(c,tx,ty,ET,t,2200,1.8);
   c.once(60,t,()=>glow(c.fromMe,ET[1],5,1600)); c.once(2200,t,()=>{ jolt(!c.fromMe,9,12,1100); c.shake(900); }); }; }};
 /* 巨龙威能：好几颗金色的龙头能量弹一起射出去，在对手身上连续炸开 */
 A[820]={hit:2100,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{ dim(c,t,0,3400,.5,'30,20,4');
   charge(c,fx,fy,RD,t,100,1300,40);
   for(let k=0;k<5;k++){ const s0=1300+k*90, q=ease(cl((t-s0)/600)); if(t<s0||q>=1) continue; const off=(k-2)*12*Math.sin(q*Math.PI), x=fx+(tx-fx)*q+nx*off, y=fy+(ty-fy)*q+ny*off; for(let j=3;j>0;j--){ const qe=Math.max(0,q-j*.05), oe=(k-2)*12*Math.sin(qe*Math.PI); c.disc(fx+(tx-fx)*qe+nx*oe,fy+(ty-fy)*qe+ny*oe,6-j,RD[1]); } c.disc(x,y,9,RD[0]); c.disc(x,y,7,RD[1]); c.disc(x-2,y-2,4,RD[2]); c.dot(x-3,y-3,2,RD[3]); }
   for(let k=0;k<5;k++) impact(c,tx+(k-2)*8,ty+(k%2?-8:6),RD,t,1900+k*90,1);
   if(t>=2300&&t<3100){ const q=(t-2300)/800; c.ring(tx,ty,10+q*70,RD[1],4,.85); c.ring(tx,ty,10+q*70,RD[3],1,.85); }
   flash(c,t,2100,4,'255,240,180'); c.once(2100,t,()=>{ jolt(!c.fromMe,8,10,1000); c.shake(750); }); }; }};
 /* 暗影潜袭：出招者沉进暗影里消失，对手身后裂开黑洞，从洞里冲出一记暗色斩击 */
 A[467]={hit:2300,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux}=c; return t=>{ dim(c,t,0,3400,.65,'6,0,16');
   if(t<1300){ const k=cl(t/700)*(t>1100?cl((1300-t)/200):1), R=fw*.42*k, H=Math.max(1,R*.28), y0=fy+fh*.42; for(let yy=-H;yy<=H;yy++){ const w=R*Math.sqrt(1-(yy/(H+.5))**2); c.r(fx-w,y0+yy,w*2,1,SHD[0]); } c.ring(fx,y0,R,GH[2],2,.28); }
   const px=tx+ux*tw*.5, py=ty-th*.3;
   if(t>=1400&&t<2500){ const k=cl((t-1400)/400)*(t>2300?cl((2500-t)/200):1); c.disc(px,py,th*.32*k+2,SHD[0]); c.ring(px,py,th*.32*k+3,GH[2],2,1.25); c.disc(px,py,th*.16*k,'#000'); }
   for(let j=0;j<3;j++){ const s0=2200+j*60, q=cl((t-s0)/90); if(t<s0||t>2900) continue; if(t>2700&&fl(t)) continue; const a=-.9+j*.9, L=tw*.9, x0=tx-Math.cos(a)*L, y0=ty-Math.sin(a)*L, x1=tx+Math.cos(a)*L*(2*q-1), y1=ty+Math.sin(a)*L*(2*q-1); c.line(x0,y0,x1,y1,10,SHD[0]); c.line(x0,y0,x1,y1,5,GH[2]); c.line(x0,y0,x1,y1,2,GH[3]); }
   flash(c,t,2300,4,'180,150,255'); impact(c,tx,ty,GH,t,2300,1.6); burst(c,tx,ty,GH,'wisp',t,2340,10,1.3);
   c.once(100,t,()=>fade(c.fromMe,.25,.66)); c.once(2300,t,()=>{ jolt(!c.fromMe,8,10,1000); c.shake(700); }); }; }};
 /* 暗影偷盗：出招者钻进对手的影子里，偷走能力（往上飘的箭头被吸走），再从影子里一拳打出来 */
 A[712]={hit:2400,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c, gy=ty+th*.42; return t=>{ dim(c,t,0,3400,.55,'6,0,16');
   if(t<1000){ const p=ease(cl(t/900)), x=fx+(tx-fx)*p, y=fy+fh*.4+(gy-fy-fh*.4)*p; c.r(x-14,y-2,28,5,SHD[0]); c.r(x-10,y-1,20,2,GH[1]); }
   if(t>=900&&t<2300){ c.r(tx-tw*.45,gy-2,tw*.9,6,SHD[0]); for(let i=0;i<4;i++){ const q=((t-900)/500+i/4)%1; c.spr('arrow',tx+(i-1.5)*tw*.2,ty-q*th*.6,['#0a2a10','#2aa040','#8af080','#f0fff0'],3); } }
   if(t>=1900&&t<2400){ const p=ease(cl((t-1900)/420)); for(let j=2;j>=0;j--){ const pe=Math.max(0,p-j*.18); c.spr('fist',tx,gy-pe*th*.8,j?SHD:GH,4); } }
   flash(c,t,2400,4,'180,150,255'); impact(c,tx,ty,GH,t,2400,1.6); burst(c,tx,ty,GH,'wisp',t,2440,10,1.2);
   c.once(100,t,()=>fade(c.fromMe,.2,.7)); c.once(2400,t,()=>{ jolt(!c.fromMe,8,10,1000); c.shake(700); }); }; }};
 /* 暗影之光：出招者张开翅膀聚起月光，一道带着弦月的紫蓝光束打出去 */
 A[714]={hit:2200,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c; return t=>{ dim(c,t,0,3400,.6,'8,6,40');
   if(t<1700){ const p=cl(t/1500); c.disc(fx,fy-fh*.5,8+p*10,MOON[1]); c.arc(fx,fy-fh*.5,10+p*10,-.4*Math.PI,.9*Math.PI,MOON[3],3); for(let i=0;i<10;i++){ const a=i*.628+t/200, d=fw*.6*(1-((t/600+i/10)%1)); c.spr('star',fx+Math.cos(a)*d,fy-fh*.5+Math.sin(a)*d*.6,MOON,1); } }
   charge(c,fx,fy,MOON,t,900,1700,30);
   if(t>=1700&&t<2900){ const p=ease(cl((t-1700)/500)); beam(c,fx,fy,fx+(tx-fx)*p,fy+(ty-fy)*p,t<2200?10:14,MOON,t); for(let i=0;i<4;i++){ const q=((t-1700)/400+i/4)%1; if(q<p) c.arc(fx+(tx-fx)*q,fy+(ty-fy)*q,12,-1.2,1.2,MOON[3],2); } }
   flash(c,t,2200,4,'200,190,255'); impact(c,tx,ty,MOON,t,2200,1.7);
   c.once(80,t,()=>glow(c.fromMe,MOON[2],4,1400)); c.once(2200,t,()=>{ jolt(!c.fromMe,8,10,1000); c.shake(700); }); }; }};
 /* 星碎：一大群蓝色的幽灵马从天上奔下来，一波波撞上对手 */
 A[825]={hit:2100,f:c=>{ const {fx,fy,tx,ty,tw,cw}=c, hs=Array.from({length:14},(_,i)=>({ox:rr(-tw*.6,tw*.6),oy:rr(-14,14),d:900+i*90})); return t=>{ dim(c,t,0,3400,.6,'4,8,40');
   if(t<1000){ for(let i=0;i<14;i++){ const q=cl((t-i*50)/700); if(q<=0) continue; const a=i*.449, d=20+q*40; c.spr('horse',fx+Math.cos(a)*d,fy-20-q*60+Math.sin(a)*8,ASTR,2,!c.fromMe); } }
   hs.forEach(h=>{ const q=cl((t-h.d)/420); if(q<=0||q>=1) return; const x1=tx+h.ox, y1=ty+h.oy, x0=x1-(c.fromMe?1:-1)*80, y0=-30, x=x0+(x1-x0)*q, y=y0+(y1-y0)*q; for(let j=3;j>0;j--){ const qe=Math.max(0,q-j*.07); c.dot(x0+(x1-x0)*qe,y0+(y1-y0)*qe,4-j+1,ASTR[1]); } c.spr('horse',x,y,ASTR,4,!c.fromMe); });
   hs.forEach(h=>impact(c,tx+h.ox*.6,ty+h.oy,ASTR,t,h.d+420,.6));
   flash(c,t,2100,3,'190,210,255'); impact(c,tx,ty,ASTR,t,2600,1.5);
   c.once(2100,t,()=>{ jolt(!c.fromMe,7,14,1300); c.shake(900); }); }; }};
 const done=[];
 Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]) return;
  FXF[id]=(h,f,t)=>gRun(h,f,t,T35,a.f); FXDUR[id]={hit:a.hit,total:T35};
  if(typeof FXSELF!=='undefined') FXSELF.delete(id); if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,MV[id][0]]); });
 window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type:'神兽专属（幽灵、龙）',count:done.length,ids:done}]);
 console.info('[像素招式特效·第十三阶段] 神兽专属（幽灵、龙）',done.length,'个');
})();
/* ===== 第十三阶段 · 神兽专属（幽灵、龙）结束 ===== */
/* ===== 第十三阶段 · 岩石系（Kris 2026-11-05）：做法同幽灵系、龙系，每招单独画。钻石风暴（蒂安希专属）照神兽规则固定 3.5 秒 ===== */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const RK=PAL.岩石;                                         /* 描边 / 暗 / 亮 / 白（土黄） */
 const GR=['#1c1c22','#5a5a66','#a8a8b4','#f0f0f4'];        /* 灰色碎石 */
 const GEM=['#3a0a1a','#d0305a','#ff90b0','#ffffff'];       /* 力量宝石：红宝石 */
 const DIA=['#18304a','#58a8e0','#c8f0ff','#ffffff'];       /* 钻石 */
 const SALT=['#4a5060','#b8c0d0','#eef2f8','#ffffff'];      /* 盐 */
 const TAR=['#000000','#1a1418','#3a3036','#8a8090'];       /* 沥青 */
 const MB=['#2a1a04','#c08a20','#ffe070','#fffbe8'];        /* 流星光束：金 */
 const fl=t=>(t/33|0)%2;
 Object.assign(SPR,{
  boulder:['...kkkkk...','..kbbbbak..','.kbwbbbaak.','kbwbbbbaaak','kbbbbbaaaak','kbbbbaaaaak','kbbbaaaaakk','.kaaaaaakk.','..kkkkkkk..'],
  spike:['...k...','..kwk..','..kbk..','.kbbak.','.kbbak.','kbbbaak','kbbaaak','kkkkkkk'],
  gem:['..kkk..','.kwbbk.','kwbbbak','kbbbaak','.kbaak.','..kak..','...k...'],
  splint:['.kk.','kwbk','kbak','kbak','.kak','..k.']
 });
 function dim(c,t,a,b,lv=.4,col='30,20,8'){ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/165), fo=Math.min(1,(b-t)/200), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); }
 /* 一颗石头从 (x0,y0) 掉 / 飞到 (x1,y1)，到了以后弹一下就消失 */
 function rockFall(c,t,s0,dur,x0,y0,x1,y1,P,s=4,name='rock'){ const q=cl((t-s0)/dur); if(t<s0) return; if(q<1){ const e=q*q; c.spr(name,x0+(x1-x0)*q,y0+(y1-y0)*e,P,s); return; } const b=(t-s0-dur)/33; if(b<6) c.spr(name,x1+b*1.5,y1-Math.sin(b/6*Math.PI)*6,P,s); }
 function dust(c,x,y,t,t0,P){ const q=(t-t0)/33; if(q<0||q>8) return; for(let i=0;i<6;i++){ const a=Math.PI+i/5*Math.PI, d=4+q*3; c.dot(x+Math.cos(a)*d*1.6,y+Math.sin(a)*d*.5,q<4?3:2,i%2?P[2]:P[1]); } }
 const A={};
 /* 落石：几颗石头从对手头上掉下来砸中 */
 A[88]={hit:620,total:1200,f:c=>{ const {tx,ty,tw,th}=c, R=[[-.3,0],[.25,80],[0,170]]; return t=>{
   R.forEach(([ox,d],i)=>{ const x=tx+ox*tw, y1=ty-th*.15+i*4; rockFall(c,t,250+d,300,x,-20,x,y1,RK,4+(i===2?1:0)); impact(c,x,y1,RK,t,550+d,.7); dust(c,x,ty+th*.4,t,560+d,RK); });
   c.once(620,t,()=>{ jolt(!c.fromMe,4,4,340); c.shake(220); }); }; }};
 /* 岩崩：一大片石头从画面上方哗啦啦砸下来 */
 A[157]={hit:720,total:1350,f:c=>{ const {tx,ty,tw,th}=c, R=Array.from({length:10},(_,i)=>({ox:rr(-.6,.6),d:200+i*55,s:3+(i%3)})); return t=>{
   R.forEach(r=>{ const x=tx+r.ox*tw, y1=ty+rr(-4,4)*0-th*.05; rockFall(c,t,r.d,280,x+(c.fromMe?-30:30),-30,x,y1,r.s>4?RK:GR,r.s,r.s>4?'boulder':'rock'); impact(c,x,y1,RK,t,r.d+280,.55); });
   c.once(480,t,()=>c.shake(700)); c.once(720,t,()=>jolt(!c.fromMe,5,8,620)); }; }};
 /* 沙暴：沙子斜斜地刮过整个画面，画面染成沙黄色 */
 A[201]={hit:500,total:1350,self:1,f:c=>{ const {cw,ch}=c, ps=Array.from({length:70},()=>({x:rr(0,cw),y:rr(0,ch),v:rr(5,9),s:Math.random()<.3?2:1})); return t=>{ dim(c,t,0,1300,.45,'150,110,50');
   ps.forEach(p=>{ const x=(p.x+t/33*p.v*1.6)%(cw+20)-10, y=(p.y+t/33*p.v*.5)%(ch+10)-5; c.r(x,y,p.s*3,p.s,p.s>1?RK[2]:RK[3]); c.r(x-3,y-1,2,1,RK[1]); });
   for(let i=0;i<3;i++){ const q=((t/700+i/3)%1); c.arc(cw*(.2+i*.3),ch*.5,30+q*20,q*6,q*6+2,RK[2],2); } }; }};
 /* 滚动：出招者缩成一团转起来撞过去 */
 A[205]={hit:500,total:1050,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy}=c; return t=>{
   if(t<520){ const a=t/40, r=fw*.32; for(let i=0;i<3;i++){ const aa=a+i*2.09; c.arc(fx,fy,r,aa,aa+1.4,RK[0],5); c.arc(fx,fy,r,aa,aa+1.4,i?RK[2]:RK[3],2); } for(let i=0;i<4;i++){ const x=fx-ux*(r+8+i*6), y=fy-uy*(r+8+i*6)+(i-1.5)*5; c.line(x,y,x-ux*12,y-uy*12,2,RK[2]); } }
   impact(c,tx,ty,RK,t,500,1.1); dust(c,tx,ty+c.th*.4,t,520,RK); c.once(500,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(220); }); }; }};
 /* 原始之力：出招者四周浮起几颗发光的石头，绕一圈后一起射出去 */
 A[246]={hit:820,total:1350,f:c=>{ const {fx,fy,fw,fh,tx,ty}=c, N=5; return t=>{
   for(let i=0;i<N;i++){ const a=i/N*Math.PI*2+t/220, rise=cl(t/400), s0=480+i*50, q=cl((t-s0)/300); const x0=fx+Math.cos(a)*fw*.45, y0=fy+fh*.3-rise*fh*.5+Math.sin(a)*8;
    if(t<s0){ c.spr('rock',x0,y0,fl(t+i*33)?RK:['#2c2018','#a08a60','#fff0b0','#fff'],3); } else if(q<1){ c.spr('rock',x0+(tx-x0)*q,y0+(ty-y0)*q,RK,3); for(let j=1;j<3;j++){ const qe=Math.max(0,q-j*.1); c.dot(x0+(tx-x0)*qe,y0+(ty-y0)*qe,3,'#fff0b0'); } } impact(c,tx,ty,RK,t,s0+300,.6); }
   c.once(60,t,()=>glow(c.fromMe,'#fff0b0',2,500)); c.once(820,t,()=>{ jolt(!c.fromMe,5,5,420); c.shake(220); }); }; }};
 /* 岩石封锁：大石头一块块砸在对手四周，把对手围起来 */
 A[317]={hit:700,total:1350,f:c=>{ const {tx,ty,tw,th}=c, P=[[-.5,.25],[.5,.25],[-.3,-.2],[.35,-.25],[0,.4]]; return t=>{
   P.forEach(([ox,oy],i)=>{ const x=tx+ox*tw, y1=ty+oy*th, d=200+i*90; rockFall(c,t,d,260,x,-30,x,y1,RK,5,'boulder'); if(t>d+260+200&&t<1300&&!(t>1150&&fl(t))) c.spr('boulder',x,y1,RK,5); impact(c,x,y1,RK,t,d+260,.5); });
   c.once(560,t,()=>c.shake(500)); c.once(700,t,()=>jolt(!c.fromMe,3,6,500)); }; }};
 /* 岩石爆击：石头一颗接一颗连射出去 */
 A[350]={hit:420,total:1300,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c, N=5; return t=>{
   for(let k=0;k<N;k++){ const s0=100+k*130, q=cl((t-s0)/220); if(q<=0||q>=1) continue; const off=(k%3-1)*6, x=fx+(tx-fx)*q+nx*off, y=fy+(ty-fy)*q+ny*off-Math.sin(q*Math.PI)*8; c.spr('rock',x,y,RK,4); }
   for(let k=0;k<N;k++){ impact(c,tx+rr(-8,8),ty+rr(-8,6),RK,t,320+k*130,.65); c.once(320+k*130,t,()=>jolt(!c.fromMe,3,2,180)); } }; }};
 /* 岩石打磨：出招者身上闪亮的光点一闪一闪，速度线往后拉 */
 A[397]={hit:600,total:1200,self:1,f:c=>{ const {fx,fy,fw,fh,ux,uy}=c; return t=>{
   for(let i=0;i<8;i++){ const ph=((t/33+i*3)%12); if(ph<6){ const x=fx+Math.cos(i*2.4)*fw*.35, y=fy+Math.sin(i*1.7)*fh*.35; c.spr('star',x,y,['#3a2a00','#c0a040','#fff0a0','#fff'],ph<3?2:1); } }
   for(let i=0;i<6;i++){ const q=((t/300+i/6)%1), y=fy-fh*.3+i*fh*.12; c.line(fx-fw*.3-q*30,y,fx-fw*.3-q*30-18,y,2,RK[3]); }
   for(let i=0;i<3;i++){ const q=cl((t-400-i*150)/450); if(q>0&&q<1) c.spr('arrow',fx+(i-1)*22,fy+14-q*44,RK,4); }
   c.once(80,t,()=>glow(c.fromMe,'#fff0a0',3,700)); }; }};
 /* 力量宝石：出招者身上的宝石闪闪发光，射出一道亮晶晶的红光 */
 A[408]={hit:720,total:1300,f:c=>{ const {fx,fy,tx,ty,L,ux,uy}=c; return t=>{
   if(t<360){ for(let i=0;i<6;i++){ const a=i*1.047+t/80, d=24-cl(t/340)*14; c.spr('gem',fx+Math.cos(a)*d,fy+Math.sin(a)*d,GEM,2); } }
   if(t>=360&&t<1000){ const p=ease(cl((t-360)/320)), d=L*p; c.line(fx,fy,fx+ux*d,fy+uy*d,10,GEM[0]); c.line(fx,fy,fx+ux*d,fy+uy*d,7,GEM[1]); c.line(fx,fy,fx+ux*d,fy+uy*d,3,fl(t)?GEM[3]:GEM[2]);
    for(let i=0;i<8;i++){ const q=((t/250+i/8)%1)*p; c.spr('star',fx+ux*L*q+rr(-6,6),fy+uy*L*q+rr(-6,6),GEM,1); } }
   impact(c,tx,ty,GEM,t,720,1.2); burst(c,tx,ty,GEM,'gem',t,760,8,1); c.once(720,t,()=>{ jolt(!c.fromMe,4,6,460); c.shake(220); }); }; }};
 /* 岩石炮：举起一块巨大的岩石丢过去，重重砸中 */
 A[439]={hit:820,total:1400,f:c=>{ const {fx,fy,fh,tx,ty}=c; return t=>{
   if(t<420){ const p=ease(cl(t/400)); c.spr('boulder',fx,fy-fh*.2-p*fh*.5,RK,7+Math.round(p)); }
   if(t>=420&&t<820){ const p=cl((t-420)/400), x0=fx, y0=fy-fh*.7, x=x0+(tx-x0)*p, y=y0+(ty-y0)*p-Math.sin(p*Math.PI)*30; c.spr('boulder',x,y,RK,8); }
   if(t>=820&&t<1300){ for(let i=0;i<9;i++){ const q=(t-820)/480, a=-Math.PI*.5+(i-4)*.42+Math.sin(i*7)*.2, v=40+(i*37%30); c.spr('rock',tx+Math.cos(a)*q*v,ty-6+Math.sin(a)*q*v+q*q*70,i%2?RK:GR,2+(i%3)); } }
   impact(c,tx,ty,RK,t,820,1.8); c.once(820,t,()=>{ jolt(!c.fromMe,8,6,560); c.shake(500); }); }; }};
 /* 尖石攻击：对手四周的地面一根根刺出尖尖的石柱 */
 A[444]={hit:640,total:1250,f:c=>{ const {tx,ty,tw,th}=c, gy=ty+th*.42, S=[[-.45,.9],[.4,1],[-.15,1.3],[.15,1.15],[-.3,.7],[.3,.75]]; return t=>{
   S.forEach(([ox,h],i)=>{ const s0=300+i*50, k=cl((t-s0)/90); if(t<s0||t>1150||(t>1000&&fl(t))) return; const x=tx+ox*tw, H=h*th*.55*k, w=7; c.tri(x-w-2,gy+2,x+w+2,gy+2,x,gy-H-3,RK[0]); c.tri(x-w,gy,x+w,gy,x,gy-H,RK[1]); c.tri(x-w+3,gy,x+1,gy,x,gy-H+4,RK[2]); c.line(x-2,gy-2,x-1,gy-H+6,1,RK[3]); });
   impact(c,tx,ty,RK,t,640,1.2); c.once(560,t,()=>c.shake(300)); c.once(640,t,()=>jolt(!c.fromMe,5,5,420)); }; }};
 /* 隐形岩：几块尖石飘到对手那边，绕着转一圈后隐没 */
 A[446]={hit:700,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   for(let i=0;i<5;i++){ const s0=i*70, q=ease(cl((t-s0)/500)), a=i/5*Math.PI*2+t/300, ex=tx+Math.cos(a)*tw*.6, ey=ty+th*.3+Math.sin(a)*th*.18; if(t<s0) continue; const x=fx+(ex-fx)*q, y=fy+(ey-fy)*q-Math.sin(q*Math.PI)*20; if(t>1100&&fl(t+i*33)) continue; c.spr('spike',x,y,i%2?GR:RK,3); }
   c.once(700,t,()=>glow(!c.fromMe,RK[2],2,400)); }; }};
 /* 双刃头锤：用头狠狠撞上去，撞出一大圈碎石和裂痕，自己也被震到 */
 A[457]={hit:520,total:1200,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>=520&&t<1000){ const q=(t-520)/480; for(let i=0;i<8;i++){ const a=i*.785+.2; c.line(tx,ty,tx+Math.cos(a)*(14+q*30),ty+Math.sin(a)*(14+q*30),2,RK[0]); }
    for(let i=0;i<10;i++){ const a=i*.628, d=q*70; c.spr('rock',tx+Math.cos(a)*d,ty+Math.sin(a)*d*.7+q*q*40,i%2?RK:GR,3); } }
   impact(c,tx,ty,RK,t,520,1.8); impact(c,tx,ty,['#3a0408','#c01818','#ff6a3a','#fff0c0'],t,600,1.1);
   c.once(520,t,()=>{ jolt(!c.fromMe,9,5,520); c.shake(500); }); c.once(700,t,()=>jolt(c.fromMe,4,4,360)); }; }};
 /* 广域防守：出招者面前立起一整排石墙 */
 A[469]={hit:400,total:1150,self:1,f:c=>{ const {fx,fy,fw,fh,ux}=c; return t=>{
   const x0=fx+(c.fromMe?1:-1)*fw*.62, n=7;
   for(let i=0;i<n;i++) for(let j=0;j<2;j++){ const s0=i*40+j*20, k=cl((t-s0)/150); if(t<s0||t>1100||(t>950&&fl(t))) continue; const y=fy-fh*.55+i*fh*.18, h=fh*.18*k, x=x0-14+j*14+(i%2?7:0); c.r(x-1,y,15,h,RK[0]); c.r(x,y+1,13,h-2,RK[1]); c.r(x,y+1,13,2,RK[2]); c.r(x,y+1,2,h-2,RK[3]); }
   if(t>300&&t<900&&fl(t)) c.line(x0+8,fy-fh*.55,x0+8,fy+fh*.7,1,RK[3]);
   c.once(400,t,()=>glow(c.fromMe,RK[2],2,400)); }; }};
 /* 击落：丢一颗石头到对手头上，把对手往下砸 */
 A[479]={hit:640,total:1200,f:c=>{ const {fx,fy,tx,ty,th}=c; return t=>{
   if(t<640){ const p=cl((t-100)/540), x=fx+(tx-fx)*p, y=fy+(ty-th*.5-fy)*p-Math.sin(p*Math.PI)*40; if(t>100) c.spr('boulder',x,y,RK,4); }
   if(t>=640&&t<900){ const q=(t-640)/260; for(let i=0;i<4;i++) c.line(tx+(i-1.5)*10,ty-th*.6-q*10,tx+(i-1.5)*10,ty-th*.6-q*10-14,2,RK[3]); }
   impact(c,tx,ty-th*.3,RK,t,640,1.2); dust(c,tx,ty+th*.42,t,700,RK);
   c.once(640,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(10px)',offset:.3},{transform:'translateY(0)'}],{duration:420,composite:'add'}); }catch(e){} c.shake(260); }); }; }};
 /* 冲岩：带着岩石碎片的高速冲撞 */
 A[709]={hit:360,total:950,f:c=>{ const {fx,fy,tx,ty,ux,uy}=c; return t=>{
   if(t<380){ for(let i=0;i<7;i++){ const q=((t/33+i*2)%8)/8, x=fx-ux*(14+q*40)+(i-3)*4, y=fy-uy*(14+q*40)+(i-3)*5; c.line(x,y,x-ux*20,y-uy*20,3,i%2?RK[2]:RK[3]); c.spr('splint',x-ux*24,y-uy*24,RK,2); } }
   impact(c,tx,ty,RK,t,360,1.2); burst(c,tx,ty,RK,'rock',t,390,7,1.2); c.once(360,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(200); }); }; }};
 /* 沥青射击：射出一团黑黑的沥青，黏在对手身上往下滴 */
 A[749]={hit:560,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   if(t<560){ const p=cl((t-100)/460), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p-Math.sin(p*Math.PI)*16, w=(t/66|0)%2; if(t>100){ c.disc(x,y,9+w,TAR[0]); c.disc(x,y,7+w,TAR[1]); c.dot(x-3,y-3,3,TAR[3]); } }
   if(t>=560&&t<1200){ for(let i=0;i<6;i++){ const x=tx+(i-2.5)*tw*.14, q=cl((t-560-i*40)/600), y=ty-th*.25+q*th*.6; c.disc(x,ty-th*.25,5,TAR[0]); c.r(x-2,ty-th*.25,4,q*th*.6,TAR[0]); c.disc(x,y,3.5,TAR[1]); c.dot(x-1,y-1,1,TAR[3]); } }
   impact(c,tx,ty,TAR,t,560,.8); c.once(560,t,()=>{ jolt(!c.fromMe,3,4,360); glow(!c.fromMe,'#000',2,500); }); }; }};
 /* 流星光束：出招者全身聚满星光，射出一道金色的粗光束 */
 A[800]={hit:860,total:1450,f:c=>{ const {fx,fy,fw,fh,tx,ty,L,ux,uy}=c; return t=>{ dim(c,t,0,1400,.45,'10,8,30');
   if(t<620){ for(let i=0;i<12;i++){ const q=((t/500+i/12)%1), a=i*.524, d=(1-q)*fw*.7; c.spr('star',fx+Math.cos(a)*d,fy+Math.sin(a)*d*.8,MB,1); } const p=cl(t/600); c.disc(fx,fy,3+p*12,MB[1]); c.disc(fx,fy,2+p*8,MB[2]); c.dot(fx,fy,3,MB[3]); }
   if(t>=620&&t<1250){ const p=ease(cl((t-620)/240)), d=L*p, w=t<860?10:16-((t-860)/390)*10; c.line(fx,fy,fx+ux*d,fy+uy*d,w+6,MB[0]); c.line(fx,fy,fx+ux*d,fy+uy*d,w+2,MB[1]); c.line(fx,fy,fx+ux*d,fy+uy*d,Math.max(2,w-4),fl(t)?MB[3]:MB[2]); }
   impact(c,tx,ty,MB,t,860,1.5); c.once(60,t,()=>glow(c.fromMe,MB[2],4,700)); c.once(860,t,()=>{ jolt(!c.fromMe,6,6,520); c.shake(360); }); }; }};
 /* 岩斧：一把大石斧劈下去，劈碎的石片散在对手四周 */
 A[830]={hit:560,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>220&&t<620){ const p=ease(cl((t-220)/340)), a=-Math.PI*.85+p*Math.PI*.75, r=tw*.7, hx=tx+tw*.35, hy=ty-th*.6, x=hx+Math.cos(a)*r*.2, y=hy+Math.sin(a)*r*.2, ex=tx-tw*.1+Math.cos(a+Math.PI*.3)*r*.3, ey=ty+Math.sin(a+Math.PI*.3)*r*.3*p;
    c.line(hx,hy,ex,ey,6,'#3a2410'); c.line(hx,hy,ex,ey,3,'#9a6a3a'); c.tri(ex-22,ey-10,ex+22,ey-10,ex,ey+24,RK[0]); c.tri(ex-18,ey-8,ex+18,ey-8,ex,ey+19,RK[1]); c.tri(ex-14,ey-7,ex+4,ey-7,ex-4,ey+10,RK[2]); }
   if(t>=560&&t<1200){ for(let i=0;i<8;i++){ const a=i*.785+t/400, q=cl((t-560)/200), r=tw*.5*q; if(t>1050&&fl(t)) continue; c.spr('splint',tx+Math.cos(a)*r,ty+th*.2+Math.sin(a)*r*.35,RK,3); } }
   impact(c,tx,ty,RK,t,560,1.3); c.once(560,t,()=>{ jolt(!c.fromMe,6,5,420); c.shake(300); }); }; }};
 /* 盐腌：白色的盐结晶撒在对手身上，结晶一闪一闪 */
 A[864]={hit:620,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   for(let i=0;i<12;i++){ const s0=100+i*35, q=cl((t-s0)/420); if(q<=0||q>=1) continue; const x=fx+(tx+rr(-1,1)*tw*.3-fx)*q, y=fy+(ty-th*.3-fy)*q-Math.sin(q*Math.PI)*24; c.spr('gem',x,y,SALT,2); }
   if(t>=600&&t<1250){ for(let i=0;i<9;i++){ const a=i*.698, x=tx+Math.cos(a)*tw*.35, y=ty+Math.sin(a)*th*.35, ph=((t/33+i*2)%6); c.spr(ph<3?'gem':'star',x,y,SALT,ph<3?2:1); } }
   impact(c,tx,ty,SALT,t,620,.9); c.once(620,t,()=>{ jolt(!c.fromMe,3,5,420); glow(!c.fromMe,SALT[2],2,500); }); }; }};
 /* 强刃攻击：一把巨大的光刃从上往下劈开，劈出一道直直的冲击 */
 A[910]={hit:620,total:1250,f:c=>{ const {tx,ty,tw,th,ch}=c, BL=['#2a2a3a','#8a8aa8','#e0e8ff','#ffffff']; return t=>{ dim(c,t,0,1200,.35);
   if(t>200&&t<640){ const p=ease(cl((t-200)/360)), y1=-10+(ty+th*.5+10)*p; c.r(tx-8,-10,16,y1+10,BL[0]); c.r(tx-6,-10,12,y1+10,BL[1]); c.r(tx-3,-10,5,y1+10,BL[2]); c.tri(tx-8,y1,tx+8,y1,tx,y1+16,BL[1]); }
   if(t>=620&&t<1100){ const q=(t-620)/480; c.r(tx-2,0,4,ch,fl(t)?BL[3]:BL[2]); for(let i=0;i<6;i++) c.spr('splint',tx+(i%2?1:-1)*(10+q*40),ty+th*.3-(i>>1)*12-q*20,RK,2); }
   impact(c,tx,ty,BL,t,620,1.5); c.once(620,t,()=>{ jolt(!c.fromMe,7,5,460); c.shake(380); }); }; }};
 /* 钻石风暴（蒂安希专属，3.5 秒）：身边的钻石越转越多，卷成一阵钻石旋风扑向对手 */
 A[591]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{ dim(c,t,0,3400,.5,'8,20,40');
   if(t<1600){ const n=Math.min(16,4+(t/100|0)); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+t/200, r=fw*.5+Math.sin(t/150+i)*4; c.spr('gem',fx+Math.cos(a)*r,fy+Math.sin(a)*r*.6,DIA,2+(i%3===0?1:0)); } if(fl(t)) c.ring(fx,fy,fw*.5,DIA[2],1,.6); }
   if(t>=1500&&t<2300){ const p=ease(cl((t-1500)/700)); for(let i=0;i<20;i++){ const a=i*.314+t/90, r=(1-p)*fw*.5+p*tw*.5+Math.sin(i)*6, cx=fx+(tx-fx)*p, cy=fy+(ty-fy)*p; c.spr('gem',cx+Math.cos(a)*r,cy+Math.sin(a)*r*.6,DIA,2); } }
   if(t>=2200&&t<3300){ for(let j=0;j<8;j++){ const y=ty+th*.45-j*th*.15, r=(10+j*5)*(1+((t-2200)/1100)*.3), a=t/50+j*.7; for(let i=0;i<4;i++){ const aa=a+i*1.57; c.spr('gem',tx+Math.cos(aa)*r,y+Math.sin(aa)*3,DIA,2); } } }
   const fq=(t-2200)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(220,240,255,${.7*(1-fq/8)})`; c.g.fillRect(0,0,c.cw,c.ch); }
   impact(c,tx,ty,DIA,t,2200,1.7); burst(c,tx,ty,DIA,'gem',t,2260,12,1.4);
   c.once(100,t,()=>glow(c.fromMe,DIA[2],5,1500)); c.once(2200,t,()=>{ jolt(!c.fromMe,8,12,1100); c.shake(800); }); }; }};
 const done=[];
 Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]) return;
  FXF[id]=(h,f,t)=>gRun(h,f,t,a.total,a.f); FXDUR[id]={hit:a.hit,total:a.total};
  if(typeof FXSELF!=='undefined'){ if(a.self) FXSELF.add(id); else FXSELF.delete(id); }
  if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,MV[id][0]]); });
 window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type:'岩石',count:done.length,ids:done}]);
 console.info('[像素招式特效·第十三阶段] 岩石系',done.length,'个');
})();
/* ===== 第十三阶段 · 岩石系结束 ===== */
/* ===== 第十三阶段 · 虫系（Kris 2026-11-05）：做法同前几个属性，每招单独画 ===== */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const BG=PAL.虫;                                           /* 描边 / 暗 / 亮 / 白（黄绿） */
 const SILK=['#5a5a6a','#c8c8d8','#f0f0ff','#ffffff'];       /* 丝 */
 const SILV=['#3a4250','#9aa8b8','#dce6f0','#ffffff'];       /* 银粉 */
 const BLD=['#3a0408','#b01828','#ff6070','#ffe0e4'];        /* 吸血 */
 const SIG=['#3a0a0a','#e03a3a','#60e060','#ffffff'];        /* 信号光束：红绿交替 */
 const POL=['#4a3000','#e0a020','#ffe060','#fff8d0'];        /* 花粉 */
 const BEE=['#2a1a00','#d8a010','#ffe040','#ffffff'];        /* 三蜜蜂 */
 const RAGE=['#3a0408','#c02828','#ff7a5a','#fff0e0'];       /* 愤怒粉 */
 const fl=t=>(t/33|0)%2;
 Object.assign(SPR,{
  needle:['k.....','kwk...','.kbk..','..kbk.','...kak','....kk'],
  bee:['.kk.kk.','kwwkwwk','.kbkbk.','kbkbkbk','.kakak.','..kak..'],
  wing:['..kkk..','.kwbbk.','kwbbbak','kbbbbak','.kbbak.','..kkk..'],
  puff:['..kkkk..','.kwbbbk.','kwbbbbak','kbbwbbak','kbbbbaak','.kbbaak.','..kkkk..'],
  jaw:['kk....','kbk...','.kbk..','..kbk.','...kbk','..kbk.','.kbk..']
 });
 function dim(c,t,a,b,lv=.35,col='14,24,4'){ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/165), fo=Math.min(1,(b-t)/200), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); }
 /* 一根针从出招者飞到 (x1,y1) */
 function needle(c,t,s0,dur,x0,y0,x1,y1,P,s=3){ const q=cl((t-s0)/dur); if(t<s0||q>=1) return; const x=x0+(x1-x0)*q, y=y0+(y1-y0)*q, a=Math.atan2(y1-y0,x1-x0), L=22*s/3; c.line(x-Math.cos(a)*L,y-Math.sin(a)*L,x,y,5,P[0]); c.line(x-Math.cos(a)*L,y-Math.sin(a)*L,x,y,3,P[1]); c.line(x-Math.cos(a)*L*.9,y-Math.sin(a)*L*.9,x,y,1,P[3]); c.dot(x,y,3,P[3]); }
 function slash(c,x0,y0,x1,y1,q,P,w=8){ const xe=x0+(x1-x0)*q, ye=y0+(y1-y0)*q; c.line(x0,y0,xe,ye,w,P[0]); c.line(x0,y0,xe,ye,w-3,P[1]); c.line(x0,y0,xe,ye,Math.max(1,w-6),P[2]); c.line(x0+1,y0,xe+1,ye,1,P[3]); }
 const A={};
 /* 双针：两根毒针一前一后射出去 */
 A[41]={hit:420,total:1000,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   for(let k=0;k<2;k++){ const o=(k?1:-1)*6; needle(c,t,100+k*160,300,fx+nx*o,fy+ny*o,tx+nx*o,ty+ny*o,BG,4); impact(c,tx+nx*o,ty+ny*o,BG,t,400+k*160,.7); c.once(400+k*160,t,()=>jolt(!c.fromMe,3,2,180)); } }; }};
 /* 飞弹针：一大把针连发射出去 */
 A[42]={hit:400,total:1250,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   for(let k=0;k<8;k++){ const o=((k*37)%5-2)*6; needle(c,t,80+k*70,260,fx+nx*o,fy+ny*o,tx+nx*o*.6+rr(-2,2),ty+ny*o*.6,BG,4); }
   for(let k=0;k<4;k++){ impact(c,tx+rr(-8,8),ty+rr(-8,6),BG,t,340+k*140,.6); c.once(340+k*140,t,()=>jolt(!c.fromMe,3,2,160)); } }; }};
 /* 吐丝：喷出一条条白丝，把对手一圈圈缠起来 */
 A[81]={hit:620,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{
   for(let k=0;k<3;k++){ const p=cl((t-60-k*60)/360); if(p<=0||t>700) continue; const n=Math.round(40*p); for(let i=0;i<n;i++){ const q=i/40, w=Math.sin(q*14+k*2)*6*(1-q), x=fx+(tx-fx)*q+nx*(w+(k-1)*5), y=fy+(ty-fy)*q+ny*(w+(k-1)*5); c.dot(x,y,2,i%3?SILK[2]:SILK[3]); } }
   if(t>=560&&t<1200){ const k=cl((t-560)/300); for(let i=0;i<5;i++){ const y=ty-th*.35+i*th*.17; if(i/5<k) { c.ring(tx,y,tw*.42,SILK[1],2,.3); c.ring(tx,y,tw*.42,SILK[3],1,.3); } } }
   c.once(620,t,()=>glow(!c.fromMe,SILK[3],2,500)); }; }};
 /* 吸血：针一刺，红色的光球一颗颗被吸回出招者身上 */
 A[141]={hit:420,total:1300,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{
   needle(c,t,80,320,fx,fy,tx,ty,BG,5); impact(c,tx,ty,BLD,t,420,.8);
   for(let i=0;i<7;i++){ const s0=540+i*60, q=cl((t-s0)/420); if(q<=0||q>=1) continue; const x=tx+(fx-tx)*q, y=ty+(fy-ty)*q-Math.sin(q*Math.PI)*(10+i*3); c.disc(x,y,5,BLD[0]); c.disc(x,y,4,BLD[1]); c.dot(x-1,y-1,2,BLD[3]); }
   c.once(420,t,()=>jolt(!c.fromMe,4,3,280)); c.once(1000,t,()=>glow(c.fromMe,BLD[2],2,400)); }; }};
 /* 蛛网：一张蜘蛛网展开罩在对手身上 */
 A[169]={hit:600,total:1250,f:c=>{ const {fx,fy,tx,ty,tw}=c; return t=>{
   if(t<420){ const p=ease(cl(t/400)), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p, r=6+p*tw*.4; for(let i=0;i<8;i++){ const a=i*.785; c.line(x,y,x+Math.cos(a)*r,y+Math.sin(a)*r,1,SILK[3]); } }
   if(t>=420&&t<1200&&!(t>1050&&fl(t))){ const R=tw*.55; for(let i=0;i<10;i++){ const a=i*.628; c.line(tx,ty,tx+Math.cos(a)*R,ty+Math.sin(a)*R*.9,1,SILK[3]); } for(let k=1;k<=4;k++){ const r=R*k/4; for(let i=0;i<10;i++){ const a=i*.628, b=a+.628; c.line(tx+Math.cos(a)*r,ty+Math.sin(a)*r*.9,tx+Math.cos(b)*r,ty+Math.sin(b)*r*.9,1,k%2?SILK[2]:SILK[3]); } } }
   c.once(600,t,()=>glow(!c.fromMe,SILK[2],2,500)); }; }};
 /* 连斩：绿色的斩击一刀比一刀大 */
 A[210]={hit:640,total:1150,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<3;k++){ const s0=300+k*130, q=cl((t-s0)/100), sc=.6+k*.25; if(t<s0||t>s0+380||(t>s0+260&&fl(t))) continue; const d=k%2?1:-1; slash(c,tx+d*tw*.35*sc,ty-th*.45*sc,tx-d*tw*.35*sc,ty+th*.45*sc,q,BG,6+k*2); impact(c,tx,ty,BG,t,s0+80,.5+k*.2); }
   c.once(640,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(200); }); }; }};
 /* 超级角击：一支巨大的角冲刺顶过去 */
 A[224]={hit:520,total:1150,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t>150&&t<620){ const p=ease(cl((t-150)/370)), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p, L=58; c.tri(x-ux*L+nx*18,y-uy*L+ny*18,x-ux*L-nx*18,y-uy*L-ny*18,x+ux*10,y+uy*10,BG[0]); c.tri(x-ux*(L-4)+nx*14,y-uy*(L-4)+ny*14,x-ux*(L-4)-nx*14,y-uy*(L-4)-ny*14,x+ux*5,y+uy*5,BG[1]); c.tri(x-ux*(L-6)+nx*4,y-uy*(L-6)+ny*4,x-ux*(L-6),y-uy*(L-6),x+ux*2,y+uy*2,BG[3]);
    for(let i=0;i<4;i++){ const b=x-ux*(L+8+i*8), d=y-uy*(L+8+i*8); c.line(b+nx*(i-1.5)*6,d+ny*(i-1.5)*6,b-ux*14+nx*(i-1.5)*6,d-uy*14+ny*(i-1.5)*6,2,BG[2]); } }
   impact(c,tx,ty,BG,t,520,1.6); c.once(520,t,()=>{ jolt(!c.fromMe,8,5,460); c.shake(380); }); }; }};
 /* 萤火：尾巴亮起一颗大大的光球，一闪一闪越来越亮 */
 A[294]={hit:600,total:1250,self:1,f:c=>{ const {fx,fy,fw,fh}=c, LT=['#4a3a00','#e0c020','#fff080','#ffffff']; return t=>{ dim(c,t,0,1200,.45,'6,10,20');
   const p=cl(t/700), x=fx-(c.fromMe?1:-1)*fw*.25, y=fy+fh*.2, pulse=fl(t)?2:0; c.disc(x,y,6+p*10+pulse,LT[0]); c.disc(x,y,5+p*8+pulse,LT[1]); c.disc(x,y,3+p*6,LT[2]); c.disc(x-2,y-2,2+p*2,LT[3]);
   for(let i=0;i<8;i++){ const a=i*.785+t/200, r=14+p*16+(fl(t)?2:0); c.line(x+Math.cos(a)*(r-6),y+Math.sin(a)*(r-6),x+Math.cos(a)*r,y+Math.sin(a)*r,2,LT[2]); }
   for(let i=0;i<3;i++){ const q=cl((t-500-i*150)/450); if(q>0&&q<1) c.spr('arrow',fx+(i-1)*22,fy+10-q*44,LT,4); }
   c.once(600,t,()=>glow(c.fromMe,LT[2],3,600)); }; }};
 /* 银色旋风：闪亮的银色鳞粉被风卷着吹过去 */
 A[318]={hit:720,total:1300,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c, ps=Array.from({length:40},(_,i)=>({o:rr(-20,20),d:rr(0,420),w:rr(0,6)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-p.d)/480); if(q<=0||q>=1) return; const sw=Math.sin(q*10+p.w)*10, x=fx+(tx-fx)*q+nx*(p.o*(1-q*.6)+sw), y=fy+(ty-fy)*q+ny*(p.o*(1-q*.6)+sw); c.spr(fl(t+p.d)?'star':'wing',x,y,SILV,2); });
   if(t>=700&&t<1150){ for(let i=0;i<3;i++){ const a=t/60+i*2.09; c.arc(tx,ty,16+i*6,a,a+1.8,SILV[2],2); } }
   impact(c,tx,ty,SILV,t,720,1); c.once(720,t,()=>jolt(!c.fromMe,4,6,460)); }; }};
 /* 信号光束：红绿两色的光环一圈圈交替打过去 */
 A[324]={hit:680,total:1250,f:c=>{ const {fx,fy,tx,ty,L,ux,uy}=c; return t=>{
   const sp=L/420; for(let e=180;e<=Math.min(t,780);e+=45){ const d=(t-e)*sp; if(d<0||d>L) continue; const x=fx+ux*d, y=fy+uy*d, k=(e/45|0)%2; c.ring(x,y,8,SIG[0],4,1.3); c.ring(x,y,8,k?SIG[1]:SIG[2],2,1.3); c.dot(x,y,3,SIG[3]); }
   if(t<220){ const p=cl(t/200); c.disc(fx,fy,3+p*7,fl(t)?SIG[1]:SIG[2]); c.dot(fx,fy,3,SIG[3]); }
   if(t>=680&&t<1000&&fl(t)){ c.disc(tx,ty,14,SIG[1]); c.disc(tx,ty,9,SIG[2]); c.disc(tx,ty,4,SIG[3]); }
   impact(c,tx,ty,SIG,t,700,1.1); c.once(680,t,()=>jolt(!c.fromMe,4,6,460)); }; }};
 /* 急速折返：绕着弧线冲过去撞一下，再绕回来 */
 A[369]={hit:420,total:1050,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   const path=q=>[fx+(tx-fx)*q+nx*Math.sin(q*Math.PI)*30,fy+(ty-fy)*q+ny*Math.sin(q*Math.PI)*30];
   if(t<440){ const p=cl(t/420); for(let i=0;i<=24;i++){ const q=i/24*p, [x,y]=path(q); c.dot(x,y,i>20*p?8:5,BG[1]); c.dot(x,y,i>20*p?5:3,i%2?BG[2]:BG[3]); } }
   if(t>=480&&t<900){ const p=cl((t-480)/400); for(let i=0;i<=24;i++){ const q=i/24*p, x=tx+(fx-tx)*q+nx*Math.sin(q*Math.PI)*30, y=ty+(fy-ty)*q+ny*Math.sin(q*Math.PI)*30; c.dot(x,y,i>20*p?8:5,BG[1]); c.dot(x,y,i>20*p?5:3,i%2?BG[2]:BG[3]); } }
   impact(c,tx,ty,BG,t,420,1.1); c.once(420,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(200); }); }; }};
 /* 十字剪：两道绿色的斩击交叉成一个大「X」 */
 A[404]={hit:520,total:1100,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let j=0;j<2;j++){ const s0=380+j*50, q=cl((t-s0)/100); if(t<s0||t>950||(t>820&&fl(t))) continue; const d=j?1:-1; slash(c,tx-tw*.45,ty-th*.5*d,tx+tw*.45,ty+th*.5*d,q,BG,10); }
   if(t>=520&&t<780){ const q=(t-520)/260; c.ring(tx,ty,8+q*30,BG[2],2); }
   impact(c,tx,ty,BG,t,520,1.3); c.once(520,t,()=>{ jolt(!c.fromMe,6,4,380); c.shake(240); }); }; }};
 /* 虫鸣：翅膀震动发出一圈圈绿色的声波 */
 A[405]={hit:700,total:1250,f:c=>{ const {fx,fy,fw,tx,ty,ux,uy}=c, a0=Math.atan2(uy,ux); return t=>{
   if(t<700){ for(let i=0;i<4;i++){ const o=(i<2?-1:1)*fw*.3, y=fy-10+(i%2)*6, j=fl(t)?2:-2; c.line(fx+o,y+j,fx+o*1.4,y-8+j,2,BG[2]); } }
   for(let w=0;w<6;w++){ const s0=150+w*90, p=cl((t-s0)/420); if(t<s0||p>=1) continue; const x=fx+(tx-fx)*p, y=fy+(ty-fy)*p, r=8+p*22; c.arc(x,y,r,a0-.9,a0+.9,BG[0],5); c.arc(x,y,r,a0-.9,a0+.9,w%2?BG[2]:BG[3],2); }
   impact(c,tx,ty,BG,t,720,1); c.once(700,t,()=>{ jolt(!c.fromMe,4,8,560); c.shake(260); }); }; }};
 /* 虫咬：一对大颚从两边咬合，咬住对手 */
 A[450]={hit:520,total:1050,f:c=>{ const {tx,ty,tw}=c; return t=>{
   if(t>200&&t<760){ const p=t<520?ease(cl((t-200)/320)):1, g=(1-p)*tw*.5+4; c.spr('jaw',tx-g,ty,BG,5); c.spr('jaw',tx+g,ty,BG,5,true); }
   impact(c,tx,ty,BG,t,520,1.1); c.once(520,t,()=>{ jolt(!c.fromMe,5,4,340); c.shake(200); }); }; }};
 /* 攻击指令：一群三蜜一波波飞过去叮对手 */
 A[454]={hit:700,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, bs=Array.from({length:12},(_,i)=>({d:i*45,o:rr(-1,1),w:rr(0,6)})); return t=>{
   bs.forEach((b,i)=>{ const q=cl((t-b.d)/520); if(q<=0) return; if(q<1){ const x=fx+(tx+b.o*tw*.4-fx)*q, y=fy+(ty+b.o*th*.3-fy)*q+Math.sin(q*12+b.w)*8; c.spr('bee',x,y,BEE,3); } else if(t<1250){ const a=t/90+i, x=tx+Math.cos(a)*tw*.4, y=ty+Math.sin(a*1.3)*th*.3; c.spr('bee',x,y,BEE,3); } });
   for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-10,8),BEE,t,560+k*90,.6);
   c.once(700,t,()=>{ jolt(!c.fromMe,5,8,600); c.shake(260); }); }; }};
 /* 防御指令：三蜜蜂在出招者面前排成一面盾牌 */
 A[455]={hit:500,total:1250,self:1,f:c=>{ const {fx,fy,fw,fh}=c, d=c.fromMe?1:-1; return t=>{
   for(let i=0;i<12;i++){ const r=i%4, col=i>>2, ex=fx+d*fw*.55+col*8*d, ey=fy-fh*.35+r*fh*.22, q=ease(cl((t-i*30)/400)), sx=fx+Math.cos(i)*fw, sy=fy-fh; if(t>1150||(t>1000&&fl(t))) continue; c.spr('bee',sx+(ex-sx)*q,sy+(ey-sy)*q+(q>=1?Math.sin(t/60+i)*1.5:0),BEE,2); }
   if(t>500&&t<1000&&fl(t)) c.line(fx+d*fw*.5,fy-fh*.45,fx+d*fw*.5,fy+fh*.45,1,BEE[3]);
   for(let i=0;i<2;i++){ const q=cl((t-500-i*150)/450); if(q>0&&q<1) c.spr('arrow',fx+(i?14:-14),fy+10-q*44,BEE,4); }
   c.once(500,t,()=>glow(c.fromMe,BEE[2],2,500)); }; }};
 /* 回复指令：三蜜蜂绕着出招者转，送来闪闪发亮的蜜 */
 A[456]={hit:500,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c, H=PAL.草; return t=>{
   for(let i=0;i<6;i++){ const a=t/250+i*1.047, x=fx+Math.cos(a)*fw*.5, y=fy+Math.sin(a)*fh*.25; c.spr('bee',x,y,BEE,3); if(fl(t+i*33)) c.spr('plus',x,y+10,H,2); }
   for(let i=0;i<8;i++){ const q=cl((t-300-i*60)/500); if(q>0&&q<1) c.spr(i%2?'plus':'star',fx+(i%4-1.5)*12,fy+fh*.3-q*fh*.8,i%2?H:BEE,2); }
   c.once(500,t,()=>glow(c.fromMe,H[3],3,600)); }; }};
 /* 愤怒粉：出招者身上撒出红色的粉，吸引对手的注意 */
 A[476]={hit:500,total:1200,self:1,f:c=>{ const {fx,fy,fw,fh}=c, ps=Array.from({length:30},()=>({x:rr(-1,1),d:rr(0,600),v:rr(.5,1.2)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-p.d)/500); if(q<=0||q>=1) return; const x=fx+p.x*fw*.6, y=fy+fh*.4-q*fh*p.v; if(p.v>.9) c.spr('puff',x,y,RAGE,2); else c.disc(x,y,5,fl(t+p.d)?RAGE[2]:RAGE[1]); });
   if(t>300&&t<1100){ const k=fl(t); c.ring(fx,fy+fh*.42,fw*.45,k?RAGE[1]:RAGE[2],2,.3); }
   c.once(400,t,()=>glow(c.fromMe,RAGE[2],3,600)); }; }};
 /* 蝶舞：鳞粉和翅膀的光片绕着出招者飞舞，能力上升 */
 A[483]={hit:600,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c, BT=['#2a1a4a','#a070e0','#f0c0ff','#ffffff']; return t=>{
   for(let i=0;i<10;i++){ const a=t/220+i*.628, q=((t/1200+i/10)%1), x=fx+Math.cos(a)*fw*.5, y=fy+fh*.4-q*fh*1.1; c.spr('wing',x,y,i%2?BT:SILV,2); }
   for(let i=0;i<14;i++){ const ph=(t/33+i*3)%10; if(ph<5) c.dot(fx+Math.cos(i*2.2)*fw*.45,fy+Math.sin(i*1.4)*fh*.45,2,ph<2?'#fff':BT[2]); }
   for(let i=0;i<3;i++){ const q=cl((t-450-i*150)/450); if(q>0&&q<1) c.spr('arrow',fx+(i-1)*22,fy+10-q*44,BT,4); }
   c.once(600,t,()=>glow(c.fromMe,BT[2],3,600)); }; }};
 /* 虫之抵抗：好几团小小的虫光乱飞撞向对手 */
 A[522]={hit:620,total:1150,f:c=>{ const {fx,fy,tx,ty,nx,ny,ux}=c; return t=>{
   for(let k=0;k<6;k++){ const s0=60+k*55, q=cl((t-s0)/480); if(q<=0||q>=1) continue; const w=Math.sin(q*9+k*2)*12, x=fx+(tx-fx)*q+nx*w, y=fy+(ty-fy)*q+ny*w; c.spr('bee',x,y,BG,2,ux<0); }
   for(let k=0;k<3;k++) impact(c,tx+rr(-8,8),ty+rr(-6,6),BG,t,560+k*60,.6); c.once(620,t,()=>jolt(!c.fromMe,4,4,320)); }; }};
 /* 疯狂滚压：出招者变成一个带刺的轮子滚过去压扁对手 */
 A[537]={hit:520,total:1100,f:c=>{ const {fx,fy,fw,tx,ty,th,ux,uy}=c; return t=>{
   if(t<540){ const a=t/40, r=fw*.33, q=ease(cl((t-100)/440)), fx0=fx, fy0=fy; { const fx=fx0+(tx-fx0)*q, fy=fy0+(ty-fy0)*q; c.ring(fx,fy,r,BG[0],5); c.ring(fx,fy,r,BG[1],2); for(let i=0;i<8;i++){ const aa=a+i*.785; c.tri(fx+Math.cos(aa-.15)*r,fy+Math.sin(aa-.15)*r,fx+Math.cos(aa+.15)*r,fy+Math.sin(aa+.15)*r,fx+Math.cos(aa)*(r+10),fy+Math.sin(aa)*(r+10),BG[2]); } for(let i=0;i<4;i++){ const x=fx-ux*(r+10+i*7), y=fy-uy*(r+10+i*7)+(i-1.5)*5; c.line(x,y,x-ux*12,y-uy*12,2,BG[2]); } } }
   if(t>=520&&t<820){ const k=(t-520)/300; c.r(tx-c.tw*.4,ty+th*.38,c.tw*.8,3,BG[0]); for(let i=0;i<5;i++) c.line(tx+(i-2)*12,ty+th*.38,tx+(i-2)*12*(1+k),ty+th*.38+4+k*6,1,BG[2]); }
   impact(c,tx,ty,BG,t,520,1.3); c.once(520,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'scaleY(1)'},{transform:'scaleY(.7)',offset:.3},{transform:'scaleY(1)'}],{duration:460,composite:'add'}); }catch(e){} c.shake(300); }); }; }};
 /* 黏黏网：一张网飞过去，铺在对手那边的地上 */
 A[564]={hit:640,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, gy=ty+th*.42; return t=>{
   if(t<640){ const p=ease(cl((t-80)/560)), x=fx+(tx-fx)*p, y=fy+(gy-fy)*p-Math.sin(p*Math.PI)*36, r=6+p*10; for(let i=0;i<6;i++){ const a=i*1.047+t/120; c.line(x,y,x+Math.cos(a)*r,y+Math.sin(a)*r,1,SILK[3]); } c.ring(x,y,r*.6,SILK[2],1); }
   if(t>=640&&t<1200&&!(t>1050&&fl(t))){ const R=tw*.75*ease(cl((t-640)/200)); for(let i=0;i<10;i++){ const a=i*.628; c.line(tx,gy,tx+Math.cos(a)*R,gy+Math.sin(a)*R*.28,1,SILK[3]); } for(let k=1;k<=3;k++) c.ring(tx,gy,R*k/3,k%2?SILK[2]:SILK[3],1,.28); }
   c.once(640,t,()=>glow(!c.fromMe,SILK[2],2,400)); }; }};
 /* 致命针刺：一根巨大的毒针狠狠一刺，画面闪红 */
 A[565]={hit:540,total:1150,f:c=>{ const {fx,fy,tx,ty,ux,uy}=c; return t=>{
   if(t>150&&t<600){ const p=ease(cl((t-150)/390)), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p; c.line(x-ux*40,y-uy*40,x,y,7,BG[0]); c.line(x-ux*40,y-uy*40,x,y,4,BG[1]); c.line(x-ux*38,y-uy*38,x,y,2,BG[3]); c.dot(x,y,4,BG[3]); }
   const fq=(t-540)/33|0; if(fq>=0&&fq<4&&fq%2===0){ c.g.fillStyle='rgba(255,60,60,.35)'; c.g.fillRect(0,0,c.cw,c.ch); }
   impact(c,tx,ty,BLD,t,540,1.4); c.once(540,t,()=>{ jolt(!c.fromMe,6,4,380); c.shake(260); }); }; }};
 /* 粉尘：一团粉末撒在对手身上 */
 A[600]={hit:560,total:1150,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, ps=Array.from({length:36},()=>({a:rr(0,6.28),r:rr(0,1),d:rr(0,200)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-p.d)/480); if(q<=0) return; if(t>1100||(t>950&&fl(t))) return; const x=fx+(tx+Math.cos(p.a)*p.r*tw*.45-fx)*q, y=fy+(ty+Math.sin(p.a)*p.r*th*.4-fy)*q+(q>=1?Math.sin(t/120+p.a)*2:0); if(p.r>.7) c.spr('puff',x,y,POL,1.5); else c.disc(x,y,4,p.r>.4?POL[2]:POL[3]); });
   c.once(560,t,()=>glow(!c.fromMe,POL[2],2,400)); }; }};
 /* 死缠烂打：一大群小虫绕着对手一直转，缠住不放 */
 A[611]={hit:560,total:1350,f:c=>{ const {tx,ty,tw,th,fx,fy}=c; return t=>{
   for(let i=0;i<18;i++){ const q=cl((t-i*20)/400), a=t/(110+i%3*30)+i*.35, r=tw*(.3+(i%4)*.06), ex=tx+Math.cos(a)*r, ey=ty+Math.sin(a*1.2)*th*.35; if(q<=0) continue; const x=fx+(ex-fx)*q, y=fy+(ey-fy)*q; if(i%3==0) c.spr('bee',x,y,BG,1.5,Math.sin(a)<0); else { c.disc(x,y,4,BG[0]); c.disc(x,y,3,BG[1]); c.dot(x-1,y-1,1,BG[3]); } }
   for(let k=0;k<3;k++) impact(c,tx+rr(-8,8),ty+rr(-8,8),BG,t,560+k*200,.5);
   c.once(560,t,()=>jolt(!c.fromMe,2,10,760)); }; }};
 /* 迎头一击：突然冲出来，对手头上冒「！」，重重一撞 */
 A[660]={hit:420,total:1000,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>80&&t<760){ const p=cl((t-80)/80); c.spr('excl',tx+tw*.3,ty-th*.6-(1-p)*6,['#2a3a00','#7ab020','#e0ff90','#fff'],p<1?3:4); }
   if(t>=420&&t<700){ const q=(t-420)/280; for(let i=0;i<10;i++){ const a=i*.628, r0=tw*.36+q*12; c.line(tx+Math.cos(a)*r0,ty+Math.sin(a)*r0*.9,tx+Math.cos(a)*(r0+7),ty+Math.sin(a)*(r0+7)*.9,2,BG[i%2?2:3]); } }
   impact(c,tx,ty,BG,t,420,1.4); c.once(420,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(300); }); }; }};
 /* 花粉团：一团毛茸茸的花粉球丢过去，碰到就炸开 */
 A[676]={hit:620,total:1200,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{
   if(t<620){ const p=cl((t-100)/520), x=fx+(tx-fx)*p, y=fy+(ty-fy)*p-Math.sin(p*Math.PI)*28; if(t>100) c.spr('puff',x,y,POL,4); }
   if(t>=620&&t<1100){ for(let i=0;i<10;i++){ const q=(t-620)/480, a=i*.628; c.spr(i%2?'puff':'star',tx+Math.cos(a)*q*44,ty+Math.sin(a)*q*36,POL,i%2?2:1); } }
   impact(c,tx,ty,POL,t,620,1.2); c.once(620,t,()=>jolt(!c.fromMe,4,5,400)); }; }};
 /* 猛扑：扑过去用爪子抓下去，对手被压低 */
 A[679]={hit:460,total:1050,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let j=0;j<2;j++){ const s0=300+j*40, q=cl((t-s0)/120); if(t<s0||t>800||(t>700&&fl(t))) continue; const ox=(j?1:-1)*tw*.18; slash(c,tx+ox,ty-th*.5,tx+ox,ty+th*.35,q,BG,8); }
   if(t>=460&&t<760){ const q=(t-460)/300; c.spr('arrow',tx+tw*.4,ty-th*.2+q*20,['#3a0a0a','#c03030','#ff8080','#fff'],3); }
   impact(c,tx,ty,BG,t,460,1.2); c.once(460,t,()=>{ jolt(!c.fromMe,6,4,380); c.shake(240); }); }; }};
 /* 爬击：贴着地面快速爬过去，啪地打一下 */
 A[806]={hit:480,total:1050,f:c=>{ const {fx,fy,fh,tx,ty,th}=c, gy0=fy+fh*.4, gy1=ty+th*.4; return t=>{
   if(t<500){ const p=cl(t/480); for(let i=0;i<10;i++){ const q=p-i*.04; if(q<0) continue; const x=fx+(tx-fx)*q, y=gy0+(gy1-gy0)*q; c.line(x-4,y,x+4,y-2,2,i%2?BG[2]:BG[1]); c.dot(x,y+3,2,BG[0]); } }
   impact(c,tx,ty,BG,t,480,1.1); c.once(480,t,()=>{ jolt(!c.fromMe,5,4,340); c.shake(200); }); }; }};
 /* 线阱：用丝在自己身边织出一个网罩 */
 A[852]={hit:300,total:1100,self:1,f:c=>{ const {fx,fy,fh}=c, R=fh*.62; return t=>{
   const p=ease(cl(t/300)); if(t>1050||(t>850&&fl(t))) return;
   for(let i=0;i<10;i++){ const a=i*.628; c.line(fx,fy,fx+Math.cos(a)*R*p,fy+Math.sin(a)*R*p,1,SILK[3]); }
   for(let k=1;k<=4;k++){ const r=R*k/4*p; for(let i=0;i<10;i++){ const a=i*.628, b=a+.628; c.line(fx+Math.cos(a)*r,fy+Math.sin(a)*r,fx+Math.cos(b)*r,fy+Math.sin(b)*r,1,k%2?SILK[2]:SILK[3]); } }
   c.once(300,t,()=>glow(c.fromMe,SILK[3],2,420)); }; }};
 /* 虫扑：轻快地一扑 */
 A[884]={hit:420,total:950,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   if(t<440){ const p=cl(t/420); for(let i=0;i<6;i++){ const q=Math.max(0,p-i*.05), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*24; c.dot(x,y,3-i*.3,BG[i%2?1:2]); } }
   impact(c,tx,ty,BG,t,420,1); burst(c,tx,ty,BG,'orb',t,450,6,1); c.once(420,t,()=>{ jolt(!c.fromMe,4,4,320); c.shake(160); }); }; }};
 const done=[];
 Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]||(typeof LEGSIG!=='undefined'&&LEGSIG.has(id))) return;
  FXF[id]=(h,f,t)=>gRun(h,f,t,a.total,a.f); FXDUR[id]={hit:a.hit,total:a.total};
  if(typeof FXSELF!=='undefined'){ if(a.self) FXSELF.add(id); else FXSELF.delete(id); }
  if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,MV[id][0]]); });
 window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type:'虫',count:done.length,ids:done}]);
 console.info('[像素招式特效·第十三阶段] 虫系',done.length,'个');
})();
/* ===== 第十三阶段 · 虫系结束 ===== */
/* ===== 第十三阶段 · 飞行系（Kris 2026-11-05）：做法同前几个属性，每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const FL=PAL.飞行;                                           /* 描边 / 暗 / 亮 / 白（天蓝） */
 const WND=['#5a7aa8','#c8dcf0','#eef6ff','#ffffff'];        /* 风 */
 const BRD=['#5a3a10','#c08040','#f0d0a0','#fff4e0'];        /* 羽毛棕 */
 const BEAK=['#5a3000','#e09020','#ffd040','#fff8d0'];       /* 喙 */
 const HOT=['#5a1000','#e04010','#ff9a30','#fff0a0'];        /* 鸟嘴加农炮的热 */
 const AERO=['#203a78','#7aa8f0','#d8ecff','#ffffff'];       /* 气旋攻击：银白蓝 */
 const OBL=['#2a0008','#a0102a','#ff4050','#ffd0d8'];        /* 死亡之翼：红黑 */
 const DRA=['#0a3a1a','#28a050','#90f0a0','#f0fff0'];        /* 画龙点睛：绿 */
 const BLK=['#0a2a2a','#2a8a7a','#80e0c8','#e8fff8'];        /* 枯叶风暴：青绿 */
 const LEAF=['#2a3a08','#7a8a20','#c8c040','#f0f0b0'];       /* 枯叶 */
 const fl=t=>(t/33|0)%2;
 Object.assign(SPR,{
  beak:['kk......','kbkk....','kbbbkk..','kbbbbbkk','kaaaakk.','kakk....','kk......'],
  wingL:['.....kkk','...kkbbk','..kbbbak','.kbbbak.','kbbbak..','kbaak...','kkk.....'],
  drill:['k.......','kbk.....','kabbk...','kaabbbk.','kaabbbbk','kaabbk..','kaak....','kk......'],
  mnote:['..kk','..kb','..kb','..kb','kkkb','kbbk','kkk.']
 });
 function dim(c,t,a,b,lv=.35,col='10,20,40'){ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/165), fo=Math.min(1,(b-t)/200), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); }
 /* 新月形风刃：中心 (x,y)，开口朝 a 方向 */
 function blade(c,x,y,r,a,P,w=4){ c.arc(x,y,r,a-1.1,a+1.1,P[0],w+2); c.arc(x,y,r,a-1,a+1,P[1],w); c.arc(x,y,r,a-.8,a+.8,P[2],Math.max(1,w-2)); c.arc(x,y,r+1,a-.5,a+.5,P[3],1); }
 /* 一个旋风柱：底在 (x,y)，高 h */
 function twister(c,x,y,h,w,t,P,n=7){ for(let j=0;j<n;j++){ const yy=y-j*h/n, r=w*(.35+j/n*.65), a=t/45+j*.9; c.ring(x+Math.sin(t/120+j)*3,yy,r,j%2?P[1]:P[2],2,.28); c.dot(x+Math.cos(a)*r,yy+Math.sin(a)*r*.28,3,P[3]); } }
 /* 斜斩线 */
 function slash(c,x0,y0,x1,y1,q,P,w=8){ const xe=x0+(x1-x0)*q, ye=y0+(y1-y0)*q; c.line(x0,y0,xe,ye,w,P[0]); c.line(x0,y0,xe,ye,w-3,P[1]); c.line(x0,y0,xe,ye,Math.max(1,w-6),P[2]); c.line(x0+1,y0,xe+1,ye,1,P[3]); }
 /* 羽毛飘落 */
 function feathers(c,t,ps,P,sc=2){ ps.forEach(p=>{ const q=cl((t-p.d)/p.l); if(q<=0||q>=1) return; const x=p.x+Math.sin(q*6+p.d)*p.w, y=p.y+q*p.h; c.spr('feather',x,y,P,sc,Math.sin(q*6+p.d)<0); }); }
 /* 速度线 */
 function speed(c,x,y,ux,uy,nx,ny,n,len,P){ for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*6, b=x-ux*(14+i%2*8)+nx*o, d=y-uy*(14+i%2*8)+ny*o; c.line(b,d,b-ux*len,d-uy*len,2,i%2?P[2]:P[3]); } }
 const A={};

 /* 起风：小旋风从出招者卷到对手身上 */
 A[16]={hit:640,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   if(t<1250&&!(t>1100&&fl(t))){ const q=ease(cl(t/600)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q+th*.4; twister(c,x,y,th*(.5+q*.4),tw*(.35+q*.25),t,WND,6); }
   for(let k=0;k<6;k++){ const a=t/90+k*1.05, r=tw*.5; if(t>600&&t<1200) c.spr('feather',tx+Math.cos(a)*r,ty+Math.sin(a)*th*.3,FL,1.5); }
   impact(c,tx,ty,FL,t,640,.9); c.once(640,t,()=>jolt(!c.fromMe,4,6,500)); }; }};
 /* 翅膀攻击：两只翅膀左右交叉拍下去 */
 A[17]={hit:480,total:1050,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<2;k++){ const d=k?1:-1, q=ease(cl((t-200)/260)); if(t<200||t>760) continue; const x=tx+d*tw*(.7-q*.45), y=ty-th*.15+q*th*.2; c.spr('wingL',x,y,FL,7,d<0); }
   if(t>420&&t<640){ const q=cl((t-420)/120); slash(c,tx-tw*.4,ty-th*.3,tx+tw*.4,ty+th*.3,q,FL,7); slash(c,tx+tw*.4,ty-th*.3,tx-tw*.4,ty+th*.3,q,FL,7); }
   impact(c,tx,ty,FL,t,480,1.1); burst(c,tx,ty,FL,'feather',t,500,6,1); c.once(480,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(160); }); }; }};
 /* 飞翔：先飞上天看不见，再从上方俯冲下来 */
 A[19]={hit:620,total:1150,f:c=>{ const {fx,fy,fh,tx,ty,th,ux}=c; return t=>{
   if(t<260){ const q=t/260; c.line(fx,fy-q*fh,fx,fy-q*fh-30,3,WND[2]); c.ring(fx,fy+fh*.4,12+q*16,WND[1],2,.3); }
   if(t>=360&&t<640){ const q=ease(cl((t-360)/260)), sx=tx-ux*30, sy=-20, x=sx+(tx-sx)*q, y=sy+(ty-sy)*q; c.spr('wingL',x-14,y,FL,5); c.spr('wingL',x+14,y,FL,5,1); for(let i=1;i<6;i++){ const yy=y-i*10; c.line(x-6,yy,x-6,yy-6,2,WND[2]); c.line(x+6,yy,x+6,yy-6,2,WND[3]); } }
   impact(c,tx,ty,FL,t,620,1.4); burst(c,tx,ty+th*.3,WND,'orb',t,640,8,1.2); c.once(620,t,()=>{ jolt(!c.fromMe,6,5,420); c.shake(260); }); }; }};
 /* 啄：尖嘴连啄两下 */
 A[64]={hit:360,total:1000,f:c=>{ const {tx,ty,ux,uy}=c; return t=>{
   for(let k=0;k<2;k++){ const s0=180+k*200, q=cl((t-s0)/120); if(t<s0||t>s0+200) continue; const d=(1-Math.sin(q*Math.PI))*26, x=tx-ux*(d+14)+(k?6:-6), y=ty-uy*(d+14)-4; c.spr('beak',x,y,BEAK,5,ux<0); impact(c,tx+(k?6:-6),ty,FL,t,s0+60,.6); c.once(s0+60,t,()=>jolt(!c.fromMe,3,2,160)); } }; }};
 /* 啄钻：喙像钻头一样转着钻进去 */
 A[65]={hit:520,total:1150,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t>120&&t<820){ const q=ease(cl((t-120)/400)), x=fx+(tx-fx)*q-ux*16, y=fy+(ty-fy)*q-uy*16, sp=t/30; c.spr('drill',x,y,BEAK,4,ux<0); for(let i=0;i<3;i++){ const a=sp+i*2.1; c.dot(x+ux*8+nx*Math.cos(a)*10,y+uy*8+ny*Math.cos(a)*10,3,FL[3]); } if(q<1) speed(c,x,y,ux,uy,nx,ny,4,18,WND); }
   if(t>520&&t<820) for(let i=0;i<6;i++){ const a=t/40+i*1.05; c.dot(tx+Math.cos(a)*14,ty+Math.sin(a)*14,3,i%2?FL[2]:FL[3]); }
   impact(c,tx,ty,FL,t,520,1.2); impact(c,tx,ty,FL,t,700,.8); c.once(520,t,()=>{ jolt(!c.fromMe,4,8,500); c.shake(200); }); }; }};
 /* 鹦鹉学舌：出招者身上出现一面镜子一样的反光，把对手的招式「照」回去 */
 A[119]={hit:500,total:950,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<900&&!(t>780&&fl(t))){ const q=cl(t/250), d=c.fromMe?1:-1, x=fx+d*fw*.45, w=22*q, h=fh*.8; c.r(x-w/2-2,fy-h/2-2,w+4,h+4,FL[0]); c.r(x-w/2,fy-h/2,w,h,FL[1]); c.r(x-w/2+2,fy-h/2+2,w-4,h-4,FL[2]); const sy=(t/4)%(h+20)-10; for(let i=0;i<3;i++) c.line(x-w/2+2,fy-h/2+sy+i*4,x+w/2-2,fy-h/2+sy+i*4-10,2,FL[3]); for(let i=0;i<3;i++) c.spr('mnote',x+d*(18+i*14),fy-fh*.2-((t/6+i*14)%40),FL,3); }
   c.once(500,t,()=>glow(c.fromMe,FL[2],2,400)); }; }};
 /* 神鸟猛击：全身包在白光里，化成一只火鸟一样的光鸟撞过去 */
 A[143]={hit:640,total:1100,f:c=>{ const {fx,fy,fw,fh,tx,ty,ux,uy,nx,ny}=c; return t=>{ dim(c,t,0,1000,.4);
   if(t<300){ const q=t/300; c.ring(fx,fy,fw*(.5-q*.25),FL[2],3); c.ring(fx,fy,fw*(.56-q*.25),FL[3],1); }
   if(t>=300&&t<660){ const q=ease(cl((t-300)/340)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; window.G13.orb(c,x,y,12,FL); for(let s=-1;s<=1;s+=2) for(let i=0;i<5;i++){ const b=x-ux*(10+i*7)+nx*s*(8+i*6), d=y-uy*(10+i*7)+ny*s*(8+i*6); c.disc(b,d,5-i*.6,i%2?FL[2]:FL[3]); } speed(c,x,y,ux,uy,nx,ny,5,30,FL); }
   const fq=(t-640)/33|0; if(fq>=0&&fq<6&&fq%2===0){ c.g.fillStyle=`rgba(230,240,255,${.6*(1-fq/6)})`; c.g.fillRect(0,0,c.cw,c.ch); }
   impact(c,tx,ty,FL,t,640,1.8); burst(c,tx,ty,FL,'feather',t,660,10,1.5); c.once(640,t,()=>{ jolt(!c.fromMe,8,6,520); c.shake(380); }); }; }};
 /* 羽毛舞：大量羽毛飘到对手身上把它埋住 */
 A[297]={hit:900,total:1800,f:c=>{ const {tx,ty,tw,th}=c, ps=Array.from({length:22},(_,i)=>({x:tx+rr(-1,1)*tw*.6,y:ty-th*.9-rr(0,30),w:rr(6,14),h:th*rr(.9,1.3),d:i*45,l:rr(800,1000)})); return t=>{
   feathers(c,t,ps,['#6a6a7a','#c8d0e0','#ffffff','#ffffff'],3);
   if(t>900&&t<1700){ for(let i=0;i<8;i++) c.spr('feather',tx+(i-3.5)*tw*.12,ty+th*.35+Math.sin(i)*3,FL,2.5,i%2); }
   c.once(900,t,()=>glow(!c.fromMe,FL[2],2,500)); }; }};
 /* 空气利刃：好几道小风刃并排飞过去 */
 A[314]={hit:520,total:1150,f:c=>{ const {fx,fy,tx,ty,th,ux,uy,nx,ny}=c, a=Math.atan2(uy,ux); return t=>{
   for(let k=0;k<3;k++){ const s0=80+k*70, q=cl((t-s0)/380); if(t<s0||q>=1) continue; const o=(k-1)*th*.3, x=fx+(tx-fx)*q+nx*o, y=fy+(ty-fy)*q+ny*o; blade(c,x,y,22,a,WND,6); }
   for(let k=0;k<3;k++){ const s0=460+k*70; impact(c,tx+nx*(k-1)*th*.25,ty+ny*(k-1)*th*.25,FL,t,s0,.7); }
   c.once(520,t,()=>jolt(!c.fromMe,4,4,320)); }; }};
 /* 燕返：一闪就到对手面前，白光斩一刀，必中的星形闪光 */
 A[332]={hit:420,total:1050,f:c=>{ const {fx,fy,tx,ty,tw,th,ux,uy,nx,ny}=c; return t=>{
   if(t>150&&t<330){ const q=(t-150)/180; c.line(fx,fy,fx+(tx-fx)*q,fy+(ty-fy)*q,3,FL[3]); speed(c,fx+(tx-fx)*q,fy+(ty-fy)*q,ux,uy,nx,ny,4,30,FL); }
   if(t>=330&&t<700){ const q=cl((t-330)/90); slash(c,tx-tw*.5,ty+th*.35,tx+tw*.5,ty-th*.35,q,FL,9); }
   if(t>=420&&t<800){ const k=fl(t)?1:.7; c.spr('star',tx+tw*.4,ty-th*.4,FL,3*k); }
   impact(c,tx,ty,FL,t,420,1.3); c.once(420,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(200); }); }; }};
 /* 弹跳：高高跳起，再从上面重重踩下来 */
 A[340]={hit:640,total:1100,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{
   if(t<280){ const q=t/280; c.ring(fx,fy+fh*.42,fw*.3+q*fw*.3,WND[2],2,.3); for(let i=0;i<4;i++) c.line(fx+(i-1.5)*10,fy-q*40-i*6,fx+(i-1.5)*10,fy-q*40-i*6-14,2,WND[3]); }
   if(t>=380&&t<650){ const q=ease(cl((t-380)/260)), y=-20+(ty-th*.5+20)*q; c.disc(tx,y,16,FL[0]); c.disc(tx,y,14,FL[1]); c.disc(tx,y,9,FL[2]); c.disc(tx,y,4,FL[3]); for(let i=1;i<5;i++) c.line(tx-6,y-i*9,tx-6,y-i*9-6,2,WND[2]); for(let i=1;i<5;i++) c.line(tx+6,y-i*9,tx+6,y-i*9-6,2,WND[3]); }
   if(t>=640&&t<900){ const q=(t-640)/260; c.ring(tx,ty+th*.42,tw*(.4+q*.4),q<.5?FL[2]:FL[1],3,.3); }
   impact(c,tx,ty,FL,t,640,1.4); c.once(640,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'scaleY(1)'},{transform:'scaleY(.75)',offset:.3},{transform:'scaleY(1)'}],{duration:400,composite:'add'}); }catch(e){} c.shake(320); }); }; }};
 /* 羽栖：落地收起翅膀，羽毛飘落，身上冒出回复的光点 */
 A[355]={hit:700,total:1500,self:1,f:c=>{ const {fx,fy,fw,fh}=c, ps=Array.from({length:12},(_,i)=>({x:fx+rr(-1,1)*fw*.6,y:fy-fh*.8,w:rr(5,10),h:fh*rr(.9,1.2),d:i*50,l:rr(700,900)})); return t=>{
   if(t<400){ const q=t/400; c.ring(fx,fy+fh*.42,fw*(.6-q*.3),WND[2],2,.3); }
   feathers(c,t,ps,BRD,3);
   if(t>600&&t<1400) for(let i=0;i<8;i++){ const s0=600+i*80, q=cl((t-s0)/500); if(q<=0||q>=1) continue; const x=fx+((i*37)%7-3)*fw*.12, y=fy+fh*.3-q*fh*.8; c.spr('plus',x,y,['#1a5a1a','#60d060','#c0ffc0','#ffffff'],2); }
   c.once(700,t,()=>glow(c.fromMe,FL[2],3,600)); }; }};
 /* 啄食：啄一下，把对手的树果叼走 */
 A[365]={hit:400,total:1150,f:c=>{ const {fx,fy,tx,ty,th,ux,uy}=c; return t=>{
   if(t>150&&t<480){ const q=cl((t-150)/180), d=(1-Math.sin(q*Math.PI))*30; c.spr('beak',tx-ux*(d+14),ty-uy*(d+14),BEAK,5,ux<0); }
   if(t>440&&t<1050){ const q=ease(cl((t-440)/500)), x=tx+(fx-tx)*q, y=ty+(fy-ty)*q-Math.sin(q*Math.PI)*th*.6; c.disc(x,y,10,'#5a0a2a'); c.disc(x,y,9,'#e04070'); c.disc(x-3,y-3,3,'#ffd0e0'); c.r(x-2,y-15,4,7,'#3a8a20'); c.r(x+2,y-14,6,3,'#60c040'); }
   impact(c,tx,ty,FL,t,400,1); c.once(400,t,()=>jolt(!c.fromMe,4,3,260)); c.once(1000,t,()=>glow(c.fromMe,FL[2],2,300)); }; }};
 /* 顺风：一道道风从自己身后吹过整个场地 */
 A[366]={hit:800,total:1700,self:1,f:c=>{ const {fy,fh,cw}=c, d=c.fromMe?1:-1, ls=Array.from({length:16},(_,i)=>({y:fy-fh*.6+rr(0,1)*fh*1.1,d:i*55,len:rr(30,60),sp:rr(.7,1.2)})); return t=>{
   ls.forEach(l=>{ const q=cl((t-l.d)/(700/l.sp)); if(q<=0||q>=1) return; const x=d>0?-60+q*(cw+120):cw+60-q*(cw+120); c.line(x,l.y,x-d*l.len*1.5,l.y,4,WND[1]); c.line(x,l.y,x-d*l.len,l.y,2,WND[3]); c.spr('leaf',x+d*6,l.y,['#2a5a1a','#60a040','#a0e070','#fff'],2.5,d<0); });
   c.once(800,t,()=>glow(c.fromMe,FL[2],2,500)); }; }};
 /* 勇鸟猛攻：全身燃起白蓝的气焰，像一只巨鸟撞过去，自己也受反伤 */
 A[413]={hit:600,total:1250,f:c=>{ const {fx,fy,fw,fh,tx,ty,ux,uy,nx,ny}=c; return t=>{ dim(c,t,0,1100,.35);
   if(t<320){ for(let i=0;i<10;i++){ const a=i*.63+t/80, r=fw*.4; c.dot(fx+Math.cos(a)*r,fy+Math.sin(a)*fh*.5-((t/4+i*7)%20),4,i%2?FL[2]:FL[3]); } c.ring(fx,fy,fw*.42,FL[1],3); }
   if(t>=300&&t<620){ const q=ease(cl((t-300)/300)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; for(let s=-1;s<=1;s+=2){ const wx=x-ux*8+nx*s*22, wy=y-uy*8+ny*s*22; c.tri(x,y,wx-ux*24,wy-uy*24,wx+nx*s*10,wy+ny*s*10,FL[0]); c.tri(x,y,wx-ux*20,wy-uy*20,wx+nx*s*6,wy+ny*s*6,FL[2]); } c.disc(x,y,12,FL[1]); c.disc(x,y,8,FL[3]); speed(c,x,y,ux,uy,nx,ny,6,40,FL); }
   impact(c,tx,ty,FL,t,600,1.9); burst(c,tx,ty,FL,'feather',t,620,12,1.6);
   c.once(600,t,()=>{ jolt(!c.fromMe,8,6,520); c.shake(400); }); c.once(820,t,()=>jolt(c.fromMe,3,3,240)); }; }};
 /* 空气斩：一道巨大的新月风刃飞过去 */
 A[403]={hit:520,total:1150,f:c=>{ const {fx,fy,tx,ty,th,ux,uy}=c, a=Math.atan2(uy,ux); return t=>{
   if(t>80&&t<540){ const q=ease(cl((t-80)/420)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; blade(c,x,y,th*.45,a,WND,6); blade(c,x-c.ux*12,y-c.uy*12,th*.38,a,['#5a7aa8','#9ab8dc','#c8dcf0','#eef6ff'],2); }
   if(t>=500&&t<760){ const q=cl((t-500)/100); slash(c,tx-12,ty-th*.45,tx+12,ty+th*.45,q,FL,8); }
   impact(c,tx,ty,FL,t,520,1.3); c.once(520,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(200); }); }; }};
 /* 清除浓雾：灰雾盖住场地，一阵风把它吹散 */
 A[432]={hit:700,total:1500,f:c=>{ const {cw,ch,fx,fy}=c, d=c.fromMe?1:-1, fogs=Array.from({length:14},()=>({x:rr(0,1)*cw,y:ch*rr(.25,.75),r:rr(14,26)})); return t=>{
   const blow=ease(cl((t-500)/700)); if(t<1300) fogs.forEach(f=>{ const x=f.x+d*blow*cw*.9; if(x<-40||x>cw+40) return; c.disc(x,f.y,f.r,'#8a90a0'); c.disc(x-3,f.y-3,f.r*.7,'#b8bcc8'); });
   if(t>450&&t<1300) for(let i=0;i<8;i++){ const y=ch*(.25+i*.07), x=d>0?(t-450)/850*cw*1.2-40:cw+40-(t-450)/850*cw*1.2; c.line(x,y,x-d*40,y,2,WND[3]); }
   c.once(700,t,()=>glow(c.fromMe,FL[2],2,400)); }; }};
 /* 自由落体：把对手抓上天空，再一起掉下来 */
 A[507]={hit:900,total:1500,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t<700){ const q=cl(t/500); c.spr('wingL',tx-tw*.45,ty-th*.6-q*20,FL,3); c.spr('wingL',tx+tw*.45,ty-th*.6-q*20,FL,3,1); for(let i=0;i<4;i++) c.line(tx+(i-1.5)*12,ty+th*.5+((t/3+i*10)%30),tx+(i-1.5)*12,ty+th*.5+((t/3+i*10)%30)+10,2,WND[2]); }
   if(t>=700&&t<920){ const q=(t-700)/220; for(let i=0;i<5;i++) c.line(tx+(i-2)*10,ty-th*.6-q*20,tx+(i-2)*10,ty-th*.6-q*20-26,2,WND[3]); }
   if(t>=900&&t<1200){ const q=(t-900)/300; c.ring(tx,ty+th*.42,tw*(.4+q*.45),FL[2],3,.3); }
   impact(c,tx,ty,FL,t,900,1.5); burst(c,tx,ty+th*.3,WND,'orb',t,920,8,1.2);
   c.once(60,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(-40px)',offset:.7},{transform:'translateY(-40px)',offset:.8},{transform:'translateY(0)'}],{duration:900,composite:'add'}); }catch(e){} });
   c.once(900,t,()=>{ jolt(!c.fromMe,6,4,400); c.shake(380); }); }; }};
 /* 杂技：之字形连闪好几下，最后从侧面撞上 */
 A[512]={hit:560,total:1100,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   const pts=[[0,0],[.25,1],[.5,-1],[.75,1],[1,0]].map(([q,s])=>[fx+(tx-fx)*q+nx*s*28,fy+(ty-fy)*q+ny*s*28]);
   if(t>80&&t<720){ const q=cl((t-80)/480)*4, n=Math.floor(q); for(let i=0;i<Math.min(n,4);i++){ const [a,b]=pts[i],[d,e]=pts[i+1]; c.line(a,b,d,e,3,(i+fl(t))%2?FL[2]:FL[3]); } if(n<4){ const f=q-n,[a,b]=pts[n],[d,e]=pts[n+1], x=a+(d-a)*f, y=b+(e-b)*f; c.line(a,b,x,y,3,FL[3]); c.spr('star',x,y,FL,2); } }
   impact(c,tx,ty,FL,t,560,1.3); burst(c,tx,ty,FL,'star',t,580,6,1); c.once(560,t,()=>{ jolt(!c.fromMe,6,4,340); c.shake(220); }); }; }};
 /* 暴风：对手脚下卷起巨大的龙卷风，把它整个卷进去 */
 A[542]={hit:900,total:2000,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ dim(c,t,0,1900,.4,'20,30,60');
   if(t<500){ const q=ease(cl(t/500)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q+th*.4; twister(c,x,y,th*.5,tw*.3,t,WND,5); }
   if(t>=450&&t<1900&&!(t>1750&&fl(t))){ const g=cl((t-450)/300); twister(c,tx,ty+th*.5,th*(1.1+g*.6),tw*(.4+g*.5),t,WND,10); for(let i=0;i<8;i++){ const a=t/60+i*.8, r=tw*(.5+g*.4); c.spr(i%2?'feather':'leaf',tx+Math.cos(a)*r,ty+th*.3-((t/5+i*20)%(th*1.4)),i%2?FL:['#2a5a1a','#60a040','#a0e070','#fff'],1.5); } }
   for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),FL,t,900+k*220,.8);
   c.once(900,t,()=>{ jolt(!c.fromMe,4,14,1000); c.shake(300); }); }; }};
 /* 鸟嘴加农炮：先把喙烧得通红，然后整只撞过去 */
 A[690]={hit:1500,total:2350,f:c=>{ const {fx,fy,fw,fh,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t<1300){ const g=cl(t/1000), bx=fx+ux*fw*.08, by=fy+uy*fw*.08-fh*.1; c.spr('beak',bx,by,g<.5?BEAK:HOT,4+g*2,ux<0); for(let i=0;i<6;i++){ const s0=(i*120)%1000, q=cl(((t-s0)%600)/600); c.dot(bx+rr(-8,8),by-q*30,3,q<.5?HOT[2]:HOT[1]); } if(t>700) c.ring(bx,by,10+fl(t)*3,HOT[2],2); }
   if(t>=1250&&t<1520){ const q=ease(cl((t-1250)/250)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.spr('beak',x,y,HOT,5,ux<0); speed(c,x,y,ux,uy,nx,ny,6,40,HOT); }
   impact(c,tx,ty,FL,t,1500,1.8); burst(c,tx,ty,FL,'orb',t,1520,10,1.4);
   c.once(400,t,()=>glow(c.fromMe,HOT[2],3,800)); c.once(1500,t,()=>{ jolt(!c.fromMe,8,6,480); c.shake(400); }); }; }};
 /* 飘飘坠落：皮卡丘撑着气球飘上去，再从上面重重落下 */
 A[731]={hit:900,total:1300,f:c=>{ const {fx,fy,fh,tx,ty,tw,th}=c, BAL=['#5a3a00','#e0a020','#ffe060','#ffffff']; return t=>{
   if(t<500){ const q=t/500, y=fy-fh*.6-q*80; c.disc(fx,y-20,16,BAL[0]); c.disc(fx,y-20,14,BAL[2]); c.disc(fx-5,y-26,4,BAL[3]); c.line(fx,y-4,fx,y+14,2,'#fff'); }
   if(t>=550&&t<920){ const q=ease(cl((t-550)/350)), y=-30+(ty-th*.5+30)*q; c.disc(tx,y-20,16,BAL[0]); c.disc(tx,y-20,14,BAL[2]); c.disc(tx-5,y-26,4,BAL[3]); c.line(tx,y-4,tx,y+10,2,'#fff'); c.spr('star',tx,y+16,['#5a4300','#e0b000','#ffe840','#fff'],3); for(let i=1;i<4;i++) c.line(tx,y-24-i*10,tx,y-30-i*10,2,WND[2]); }
   if(t>=900&&t<1200){ const q=(t-900)/300; c.ring(tx,ty+th*.42,tw*(.4+q*.4),FL[2],3,.3); }
   impact(c,tx,ty,FL,t,900,1.5); c.once(900,t,()=>{ jolt(!c.fromMe,6,4,380); c.shake(300); }); }; }};
 /* 喋喋不休：音符和对话气泡乱飞，把对手吵得混乱 */
 A[448]={hit:620,total:1430,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<8;k++){ const s0=60+k*60, q=cl((t-s0)/480); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI*3+k)*14; c.spr('mnote',x,y,k%2?FL:WND,2.5); }
   if(t>600&&t<1350){ for(let i=0;i<3;i++){ const a=t/150+i*2.1; c.spr('star',tx+Math.cos(a)*tw*.35,ty-th*.55+Math.sin(a)*5,['#5a4300','#e0b000','#ffe840','#fff'],1.5); } }
   for(let k=0;k<3;k++) impact(c,tx+rr(-8,8),ty+rr(-6,6),FL,t,560+k*90,.6);
   c.once(620,t,()=>jolt(!c.fromMe,4,6,500)); }; }};
 /* 双翼：两只翅膀先后各拍一下 */
 A[814]={hit:380,total:1050,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<2;k++){ const d=k?1:-1, s0=180+k*260, q=ease(cl((t-s0)/180)); if(t<s0||t>s0+300) continue; c.spr('wingL',tx+d*tw*(.7-q*.4),ty-th*.2+q*th*.15,FL,7,d<0); if(q>=1) slash(c,tx+d*tw*.4,ty-th*.35,tx-d*tw*.3,ty+th*.35,cl((t-s0-180)/80),FL,7); impact(c,tx+d*8,ty,FL,t,s0+200,.9); c.once(s0+200,t,()=>jolt(!c.fromMe,4,3,220)); } }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 气旋攻击（洛奇亚）：深夜般的场地里，从口中聚出银白色的气旋，一道巨大的螺旋气流贯穿对手 */
 A[177]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy,nx,ny,cw,ch}=c; return t=>{ dim(c,t,0,3400,.55,'6,14,40');
   if(t<1700){ const g=cl(t/1500), x=fx+ux*fw*.08, y=fy+uy*fw*.08-fh*.1; for(let i=0;i<16;i++){ const a=i*.39+t/200, r=(1-((t/900+i/16)%1))*fw*1.2; c.dot(x+Math.cos(a)*r,y+Math.sin(a)*r,3,i%2?AERO[2]:AERO[3]); } window.G13.orb(c,x,y,5+g*9,AERO); for(let k=0;k<3;k++) c.ring(x,y,(10+g*16)+k*8+fl(t)*2,AERO[k%2?1:2],1); }
   if(t>=1600&&t<2900){ const q=ease(cl((t-1600)/700)), x0=fx+ux*fw*.08, y0=fy+uy*fw*.08-fh*.1, xe=x0+(tx-x0)*q, ye=y0+(ty-y0)*q, L=Math.hypot(xe-x0,ye-y0); c.line(x0,y0,xe,ye,16,AERO[0]); c.line(x0,y0,xe,ye,12,AERO[1]); c.line(x0,y0,xe,ye,6,AERO[2]); c.line(x0,y0,xe,ye,2,AERO[3]);
     for(let i=0;i<L;i+=4){ const a=i*.12-t/25, x=x0+ux*i, y=y0+uy*i, r=12+Math.sin(i*.05)*3; c.dot(x+nx*Math.cos(a)*r,y+ny*Math.cos(a)*r,3,Math.sin(a)>0?AERO[3]:AERO[1]); c.dot(x-nx*Math.cos(a)*r,y-ny*Math.cos(a)*r,2,AERO[2]); } }
   if(t>=2300&&t<3300){ const g=(t-2300)/1000; for(let k=0;k<4;k++) c.ring(tx,ty,tw*(.25+((g+k*.25)%1)*.5),k%2?AERO[2]:AERO[3],2,.8); for(let i=0;i<10;i++){ const a=t/60+i*.63, r=tw*(.5+g*.4); c.spr('feather',tx+Math.cos(a)*r,ty+Math.sin(a)*r*.6,AERO,2,i%2); } }
   const fq=(t-2300)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(220,236,255,${.7*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,AERO,t,2300,1.8); impact(c,tx,ty,FL,t,2700,1.2); burst(c,tx,ty,FL,'feather',t,2360,12,1.5);
   c.once(100,t,()=>glow(c.fromMe,AERO[2],5,1500)); c.once(2300,t,()=>{ jolt(!c.fromMe,8,14,1000); c.shake(800); }); }; }};
 /* 死亡之翼（伊裴尔塔尔）：天色变暗，红黑的翅膀张开，一道红色光束吸走生命 */
 A[613]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,uy,nx,ny,cw,ch}=c; return t=>{ dim(c,t,0,3400,.6,'30,0,8');
   if(t<1600){ const g=ease(cl(t/1200)); for(let s=-1;s<=1;s+=2){ for(let j=0;j<6;j++){ const a=-Math.PI/2+s*(.4+j*.22)*g, r=fw*(.45+j*.07); const y=fy-fh*.1+Math.sin(a)*r; c.line(fx,fy-fh*.1,fx+s*Math.abs(Math.cos(a))*r,y,8,OBL[0]); c.line(fx,fy-fh*.1,fx+s*Math.abs(Math.cos(a))*r,y,5,j%2?OBL[1]:OBL[2]); c.dot(fx+s*Math.abs(Math.cos(a))*r,y,4,OBL[3]); } } c.disc(fx,fy-fh*.1,8+fl(t)*2,OBL[1]); c.disc(fx,fy-fh*.1,5,OBL[3]); }
   if(t>=1500&&t<2700){ const q=ease(cl((t-1500)/600)), x0=fx, y0=fy-fh*.1, xe=x0+(tx-x0)*q, ye=y0+(ty-y0)*q, w=t>2500?(2700-t)/200:1; c.line(x0,y0,xe,ye,Math.max(2,18*w),OBL[0]); c.line(x0,y0,xe,ye,Math.max(1,13*w),OBL[1]); c.line(x0,y0,xe,ye,Math.max(1,7*w),OBL[2]); c.line(x0,y0,xe,ye,Math.max(1,3*w),OBL[3]); for(let i=0;i<6;i++){ const p=(t/300+i/6)%1; c.dot(x0+(xe-x0)*p+nx*Math.sin(p*20)*10,y0+(ye-y0)*p+ny*Math.sin(p*20)*10,3,OBL[3]); } }
   if(t>=2300&&t<3300) for(let i=0;i<10;i++){ const s0=2300+i*80, q=cl((t-s0)/600); if(q<=0||q>=1) continue; const x=tx+(fx-tx)*q, y=ty+(fy-ty)*q-Math.sin(q*Math.PI)*(20+i*4); c.disc(x,y,5,OBL[0]); c.disc(x,y,4,OBL[2]); c.dot(x-1,y-1,2,OBL[3]); }
   const fq=(t-2200)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(255,60,80,${.45*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,OBL,t,2200,1.7); impact(c,tx,ty,FL,t,2900,1.2);
   c.once(100,t,()=>glow(c.fromMe,OBL[2],5,1500)); c.once(2200,t,()=>{ jolt(!c.fromMe,8,12,900); c.shake(700); }); c.once(3000,t,()=>glow(c.fromMe,OBL[2],3,500)); }; }};
 /* 画龙点睛（烈空坐）：直冲上天，化成绿色的流星从天上撞下来 */
 A[620]={hit:2400,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,ux,cw,ch}=c, sx=tx-ux*cw*.3, gy=fy+fh*.45, gr=Array.from({length:12},(_,i)=>({x:fx+(i-5.5)*fw*.07,h:rr(10,22),d:rr(0,300)})), rk=Array.from({length:14},()=>({a:rr(-3,0),v:rr(30,70),s:rr(1.5,2.6),d:rr(0,200)})); return t=>{ dim(c,t,0,3400,.55,'4,20,12');
   /* ① 全身燃起绿色的气，脚下长出一圈绿色光柱 */
   if(t<1100){ const g=cl(t/700); gr.forEach(p=>{ const q=((t+p.d)%400)/400; c.r(p.x-2,gy-p.h*g-q*8,4,p.h*g,DRA[1]); c.r(p.x-1,gy-p.h*g-q*8,2,p.h*g*.6,DRA[2]); }); for(let k=0;k<2;k++) c.ring(fx,fy,fw*(.42+k*.08)+fl(t)*2,DRA[1+k],2,.8); for(let i=0;i<8;i++){ const q=((t/350)+i/8)%1; c.r(fx+(i-3.5)*fw*.12,fy+fh*.3-q*fh*1.2,3,10,DRA[2]); } }
   /* ② 冲上天：一道绿色光柱往上 */
   if(t>=950&&t<1500){ const q=cl((t-950)/350), f=t>1350?(1500-t)/150:1; c.g.save(); c.g.globalAlpha=.6*f; c.r(fx-fw*.18,0,fw*.36,fy*q+fh*.2,DRA[1]); c.r(fx-fw*.08,0,fw*.16,fy*q+fh*.2,DRA[3]); c.g.restore(); }
   /* ③ 对手头上落下绿光的光柱和速度线 */
   if(t>=1500&&t<2450){ const q=cl((t-1500)/500); for(let i=0;i<8;i++){ const x=tx+(i-3.5)*tw*.16, y=((t/1.5+i*40)%(ty+th*.5)); c.r(x-1,y,3,22,i%2?DRA[1]:DRA[2]); } c.g.save(); c.g.globalAlpha=.35*q; c.r(tx-tw*.3,0,tw*.6,ty+th*.4,DRA[2]); c.g.restore(); c.ring(tx,ty+th*.42,tw*(.35+q*.15),DRA[2],3,.3); c.ring(tx,ty+th*.42,tw*(.25+q*.1),DRA[3],2,.3); }
   /* ④ 撞上：绿光放射、光柱四散、碎石飞起 */
   if(t>=2400&&t<3200){ const q=(t-2400)/800; for(let i=0;i<16;i++){ const a=i*.393, r1=tw*(.25+q*.3), r2=tw*(.45+q*.6); c.line(tx+Math.cos(a)*r1,ty+Math.sin(a)*r1*.8,tx+Math.cos(a)*r2,ty+Math.sin(a)*r2*.8,i%2?3:2,i%2?DRA[2]:DRA[3]); } for(let i=0;i<7;i++){ const x=tx+(i-3)*tw*.22, h=th*(1-Math.abs(i-3)*.18)*(1-q); if(h>2){ c.r(x-3,ty+th*.45-h,6,h,DRA[1]); c.r(x-1,ty+th*.45-h,2,h,DRA[3]); } } c.ring(tx,ty+th*.42,tw*(.4+q*.8),DRA[2],3,.3); }
   rk.forEach(r=>{ const q=cl((t-2450-r.d)/700); if(q<=0||q>=1) return; c.spr('rock',tx+Math.cos(r.a)*r.v*q*1.4,ty-Math.sin(q*Math.PI)*r.v+q*th*.3,PAL.岩石,r.s); });
   const fq=(t-2400)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(200,255,210,${.3*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,DRA,t,2400,2); impact(c,tx,ty,FL,t,2800,1.3);
   c.once(2400,t,()=>{ jolt(!c.fromMe,10,12,1000); c.shake(900); });
   /* 本体全身变绿：从蓄力到落回原位都罩着绿光 */
   c.once(60,t,()=>{ const im=spEl(c.fromMe); if(!im||!im.animate) return; const GF='brightness(1.15) sepia(1) hue-rotate(70deg) saturate(6) drop-shadow(0 0 4px #80ff90)'; try{ im.animate([{filter:'none'},{filter:GF,offset:.12},{filter:GF,offset:.85},{filter:'none'}],{duration:3300}); }catch(e){} });
   c.once(1000,t,()=>{ const im=spEl(c.fromMe); if(!im||!im.animate) return; const DV=c.host.clientWidth/c.cw, sx=(tx-ux*cw*.3-fx)*DV, sy=(-10-fy)*DV, dx=(tx-fx)*DV, dy=(ty-fy)*DV, up=-(fy+60)*DV;
     try{ im.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(0,${up}px)`,opacity:1,offset:.17},{transform:`translate(0,${up}px)`,opacity:0,offset:.18},{transform:`translate(${sx}px,${sy}px)`,opacity:0,offset:.37},{transform:`translate(${sx}px,${sy}px)`,opacity:1,offset:.38},{transform:`translate(${dx}px,${dy}px)`,opacity:1,offset:.58},{transform:`translate(${dx*.9}px,${dy*.9}px)`,opacity:1,offset:.66},{transform:`translate(${dx*.9}px,${dy*.9}px)`,opacity:0,offset:.67},{transform:'translate(0,0)',opacity:0,offset:.8},{transform:'translate(0,0)',opacity:1}],{duration:2400,composite:'add'}); }catch(e){} }); }; }};
 /* 枯叶风暴（龙卷云）：狂风卷着枯叶横扫整个场地，几道龙卷把对手卷住 */
 A[846]={hit:2100,total:3500,f:c=>{ const {fx,fy,fh,tx,ty,tw,th,cw,ch}=c, d=c.fromMe?1:-1, lv=Array.from({length:40},(_,i)=>({y:ch*rr(.15,.85),d:i*40,sp:rr(.7,1.3),s:rr(1.5,2.5)})); return t=>{ dim(c,t,0,3400,.55,'6,24,20');
   if(t<1200){ const g=cl(t/1000); twister(c,fx,fy+fh*.5,fh*(1+g*.4),fh*(.3+g*.3),t,BLK,8); }
   lv.forEach(l=>{ if(t<600||t>3200) return; const q=((t-600-l.d)*l.sp/1400); if(q<0||q>1) return; const x=d>0?-30+q*(cw+60):cw+30-q*(cw+60), y=l.y+Math.sin(q*12+l.d)*12; c.spr('leaf',x,y,l.d%80?LEAF:BLK,l.s,Math.sin(q*12)<0); c.line(x-d*10,y,x-d*30,y,1,BLK[2]); });
   if(t>=1800&&t<3300&&!(t>3150&&fl(t))){ const g=cl((t-1800)/300); for(let k=-1;k<=1;k++) twister(c,tx+k*tw*.5,ty+th*.5,th*(1.2+g*.4)*(k?0.8:1),tw*(.35+g*.3)*(k?.7:1),t+k*200,BLK,9); }
   const fq=(t-2100)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(200,255,240,${.5*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),k<3?BLK:FL,t,2100+k*300,1.1);
   c.once(100,t,()=>glow(c.fromMe,BLK[2],5,1200)); c.once(2100,t,()=>{ jolt(!c.fromMe,6,16,1100); c.shake(700); }); }; }};

 const done=[];
 Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]) return;
  FXF[id]=(h,f,t)=>gRun(h,f,t,a.total,a.f); FXDUR[id]={hit:a.hit,total:a.total};
  if(typeof FXSELF!=='undefined'){ if(a.self) FXSELF.add(id); else FXSELF.delete(id); }
  if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,MV[id][0]]); });
 window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type:'飞行',count:done.length,ids:done}]);
 console.info('[像素招式特效·第十三阶段] 飞行系',done.length,'个');
})();
/* ===== 第十三阶段 · 飞行系结束 ===== */
/* ===== 第十三阶段 · 地面系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const GR=PAL.地面;                                           /* 描边 / 暗 / 亮 / 白（土黄） */
 const MUD=['#2a1a08','#6a4420','#a07040','#d8b890'];         /* 泥 */
 const SAND=['#5a4020','#c8a060','#f0d8a0','#fff8e0'];        /* 沙 */
 const BONE=['#5a5040','#d8d0b8','#f8f4e8','#ffffff'];        /* 骨 */
 const HOT=['#4a1000','#d05020','#ffa040','#fff0b0'];         /* 热沙 */
 const ZYG=['#06200c','#289a40','#80f080','#e8ffe8'];         /* 基格尔德：绿 */
 const LAVA=['#3a0600','#c02810','#ff8030','#fff0a0'];        /* 固拉多：熔岩 */
 const fl=t=>(t/33|0)%2;
 Object.assign(SPR,{
  bone:['kk.....kk','kwk...kwk','.kbkkkbk.','..kbbbk..','.kbkkkbk.','kak...kak','kk.....kk'],
  spike:['...k...','..kwk..','.kbbbk.','kbbabbk','.kaaak.','..kkk..'],
  drillG:['k.......','kbk.....','kabbk...','kaabbbk.','kaabbbbk','kaabbk..','kaak....','kk......'],
  arrowG:['....k','...kw','kkkbk','kwbak','kkkak','...ka','....k']
 });
 function dim(c,t,a,b,lv=.35,col='30,18,6'){ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/165), fo=Math.min(1,(b-t)/200), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); }
 /* 地面裂缝：预先算好的折线，q 控制长出来多少 */
 function mkCrack(x,y,len,n=10){ const pts=[]; for(let i=0;i<=n;i++) pts.push([x-len/2+len*i/n,y+(i%2?1:-1)*rr(2,6)]); return pts; }
 function crack(c,pts,q,P,w=4){ const m=Math.max(1,Math.floor((pts.length-1)*q)); for(let i=0;i<m;i++){ const [a,b]=pts[i],[d,e]=pts[i+1]; c.line(a,b,d,e,w+2,P[0]); c.line(a,b,d,e,Math.max(1,w-1),'#140a02'); } }
 /* 上下晃整个画面上的宝可梦 */
 function quake(me,amp=6,n=6,dur=700){ const im=spEl(me); if(!im||!im.animate) return; const kf=[]; for(let i=0;i<=n*2;i++) kf.push({transform:`translateY(${i===n*2?0:(i%2?-amp:amp*.4)*(1-i/(n*2))}px)`}); try{ im.animate(kf,{duration:dur,composite:'add'}); }catch(e){} }
 /* 地上弹起的小石块 */
 function debris(c,t,ds,P){ ds.forEach(d=>{ const q=cl((t-d.s)/d.l); if(q<=0||q>=1) return; const x=d.x+d.vx*q, y=d.y-Math.sin(q*Math.PI)*d.h; c.spr('rock',x,y,P,d.sc); }); }
 function mkDebris(x,y,w,n,s0,s1){ return Array.from({length:n},()=>({x:x+rr(-1,1)*w,y,vx:rr(-20,20),h:rr(16,46),s:rr(s0,s1),l:rr(360,520),sc:rr(1.5,2.5)})); }
 /* 一根土柱从地下冲出来 */
 function pillar(c,x,y,h,w,q,P){ if(q<=0) return; const hh=h*Math.min(1,q*1.6); c.r(x-w/2-1,y-hh,w+2,hh,P[0]); c.r(x-w/2,y-hh+1,w,hh-1,P[1]); c.r(x-w/2+2,y-hh+2,w/3,hh-3,P[2]); c.tri(x-w/2-1,y-hh,x+w/2+1,y-hh,x,y-hh-w*.7,P[0]); c.tri(x-w/2+1,y-hh,x+w/2-1,y-hh,x,y-hh-w*.55,P[2]); }
 /* 椭圆实心（地上的洞） */
 function edisc(c,x,y,rx,ry,col){ ry=Math.max(1,Math.round(ry)); for(let yy=-ry;yy<=ry;yy++){ const w=rx*Math.sqrt(1-(yy/ry)*(yy/ry)); c.r(x-w,y+yy,w*2,1,col); } }
 /* 泥浆点 */
 function blob(c,x,y,r,P){ c.disc(x,y,r+1,P[0]); c.disc(x,y,r,P[1]); c.disc(x-r*.3,y-r*.3,r*.5,P[2]); c.dot(x-r*.4,y-r*.4,2,P[3]); }
 const A={};

 /* 泼沙：一把沙子撒向对手的脸 */
 A[28]={hit:520,total:1200,f:c=>{ const {fx,fy,tx,ty,th,nx,ny}=c, ps=Array.from({length:40},()=>({o:rr(-1,1),d:rr(0,220),s:rr(2,4)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-80-p.d)/420); if(q<=0||(q>=1&&t>950)) return; const x=fx+(tx-fx)*q+nx*p.o*th*.3*q, y=fy+(ty-th*.15-fy)*q+ny*p.o*th*.3*q-Math.sin(q*Math.PI)*20; c.dot(x,y,p.s+1,p.o>0?SAND[1]:SAND[2]); });
   if(t>520&&t<1100&&!(t>950&&fl(t))) for(let i=0;i<10;i++){ const a=i*.63+t/200; c.dot(tx+Math.cos(a)*th*.3,ty-th*.15+Math.sin(a)*th*.15,3,SAND[2]); }
   c.once(520,t,()=>glow(!c.fromMe,GR[2],2,400)); }; }};
 /* 地震：整个地面裂开，两边的宝可梦都被震得上下跳，石块乱飞 */
 A[89]={hit:500,total:1500,f:c=>{ const {cw,ch,fx,fy,fh,tx,ty,th,tw}=c, gy=Math.max(fy+fh*.45,ty+th*.45), cr=[mkCrack(cw*.5,ty+th*.5,cw*.9,14),mkCrack(cw*.45,fy+fh*.45,cw*.8,12)], ds=mkDebris(tx,ty+th*.45,tw*.8,10,400,1000).concat(mkDebris(cw*.5,(fy+ty)/2+fh*.3,cw*.3,6,450,1000)); return t=>{ dim(c,t,0,1400,.3);
   const sh=t>300&&t<1300?(fl(t)?3:-3):0; c.g.save(); c.g.translate(0,sh);
   crack(c,cr[0],cl((t-250)/400),GR,5); crack(c,cr[1],cl((t-350)/400),GR,4); debris(c,t,ds,GR);
   for(let i=0;i<6;i++){ const s0=420+i*120, q=cl((t-s0)/400); if(q<=0||q>=1) continue; const x=tx+(i-2.5)*tw*.3, y=ty+th*.45; c.disc(x,y-q*20,8*(1-q)+4,i%2?SAND[1]:SAND[2]); }
   c.g.restore();
   impact(c,tx,ty,GR,t,500,1.4); impact(c,tx,ty,GR,t,900,1);
   c.once(400,t,()=>{ quake(!c.fromMe,8,8,1000); quake(c.fromMe,4,6,900); c.shake(); }); c.once(800,t,()=>c.shake()); }; }};
 /* 地裂：对手脚下裂开一道大口子，对手往下沉 */
 A[90]={hit:600,total:1350,f:c=>{ const {tx,ty,tw,th}=c, ds=mkDebris(tx,ty+th*.45,tw*.5,10,500,800); return t=>{ dim(c,t,0,1300,.45);
   if(t>150&&t<1300){ const q=ease(cl((t-150)/400)), w=tw*.9*q, h=10+q*14, y=ty+th*.45; edisc(c,tx,y,w/2+4,h/2+3,GR[0]); edisc(c,tx,y,w/2,h/2,'#140a02'); for(let i=0;i<5;i++){ const x=tx-w*.4+i*w*.2; c.tri(x-4,y-h/2+2,x+4,y-h/2+2,x,y+h/3,GR[1]); } c.arc(tx,y,w/2+2,Math.PI*1.1,Math.PI*1.9,GR[2],2); }
   debris(c,t,ds,GR);
   impact(c,tx,ty+th*.3,GR,t,600,1.6);
   c.once(600,t,()=>{ const im=spEl(!c.fromMe); try{ im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(18px)',offset:.4},{transform:'translateY(14px)',offset:.7},{transform:'translateY(0)'}],{duration:700,composite:'add'}); }catch(e){} c.shake(); }); }; }};
 /* 挖洞：钻进地里，泥土翻起，再从对手脚下冲出来 */
 A[91]={hit:720,total:1250,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c, d1=mkDebris(fx,fy+fh*.45,fw*.4,8,0,300), d2=mkDebris(tx,ty+th*.45,tw*.4,10,680,800); return t=>{
   if(t<520){ edisc(c,fx,fy+fh*.45,fw*.32,fw*.1,'#140a02'); c.ring(fx,fy+fh*.45,fw*.32,GR[1],3,.32); } debris(c,t,d1,GR);
   if(t>300&&t<700){ const q=(t-300)/400; for(let i=0;i<5;i++){ const x=fx+(tx-fx)*(q-i*.06), y=fy+fh*.45+(ty+th*.45-fy-fh*.45)*(q-i*.06); c.dot(x,y,5-i*.6,i%2?GR[1]:GR[2]); } }
   if(t>=660&&t<1200){ edisc(c,tx,ty+th*.45,tw*.32,tw*.1,'#140a02'); c.ring(tx,ty+th*.45,tw*.32,GR[1],3,.32); } pillar(c,tx,ty+th*.45,th*.6,14,cl((t-680)/200)*(t<1000?1:cl((1150-t)/150)),GR); debris(c,t,d2,GR);
   impact(c,tx,ty,GR,t,720,1.5); c.once(720,t,()=>{ quake(!c.fromMe,8,4,400); c.shake(); }); }; }};
 /* 骨棒：一根大骨头挥下来敲一下 */
 A[125]={hit:520,total:1100,f:c=>{ const {tx,ty,tw,th,ux}=c; return t=>{
   if(t>100&&t<700){ const q=ease(cl((t-100)/400)), a=-2.2+q*2.2*(ux>0?1:1), r=th*.55, cx=tx-(ux>0?1:-1)*tw*.1, cy=ty-th*.15, x=cx+Math.cos(a)*r*(ux>0?-1:1), y=cy+Math.sin(a)*r; c.line(cx,cy,x,y,12,BONE[0]); c.line(cx,cy,x,y,8,BONE[1]); c.line(cx,cy,x,y,3,BONE[2]); c.disc(x,y,10,BONE[0]); c.disc(x,y,8,BONE[2]); c.disc(cx,cy,9,BONE[0]); c.disc(cx,cy,7,BONE[1]); }
   impact(c,tx,ty,GR,t,520,1.3); burst(c,tx,ty,GR,'star',t,540,6,1); c.once(520,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 /* 骨头回力镖：骨头转着飞过去，打一下再飞回来，回来时又打一下 */
 A[155]={hit:500,total:1500,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   if(t>60&&t<1300){ let q; if(t<500) q=ease((t-60)/440); else if(t<700) q=1; else q=1-ease(cl((t-700)/500)); const bow=(t<700?1:-1)*Math.sin(q*Math.PI)*28, x=fx+(tx-fx)*q+nx*bow, y=fy+(ty-fy)*q+ny*bow, a=t/30; const dx=Math.cos(a)*24, dy=Math.sin(a)*24; c.line(x-dx,y-dy,x+dx,y+dy,11,BONE[0]); c.line(x-dx,y-dy,x+dx,y+dy,7,BONE[1]); c.disc(x-dx,y-dy,8,BONE[0]); c.disc(x+dx,y+dy,8,BONE[0]); c.disc(x-dx,y-dy,6,BONE[2]); c.disc(x+dx,y+dy,6,BONE[2]); }
   impact(c,tx,ty,GR,t,500,1); impact(c,tx,ty,GR,t,720,1); c.once(500,t,()=>jolt(!c.fromMe,4,3,240)); c.once(720,t,()=>jolt(!c.fromMe,4,3,240)); }; }};
 /* 掷泥：一团泥甩到对手脸上 */
 A[189]={hit:460,total:1150,f:c=>{ const {fx,fy,tx,ty,th}=c; return t=>{
   for(let k=0;k<3;k++){ const s0=80+k*50, q=cl((t-s0)/360); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-th*.15-fy)*q-Math.sin(q*Math.PI)*30; blob(c,x,y,6-k,MUD); }
   if(t>460&&t<1100&&!(t>950&&fl(t))) for(let i=0;i<5;i++) blob(c,tx+(i-2)*8,ty-th*.15+Math.abs(i-2)*3+cl((t-460)/600)*6,4,MUD);
   impact(c,tx,ty-th*.15,MUD,t,460,.8); c.once(460,t,()=>jolt(!c.fromMe,4,3,260)); }; }};
 /* 撒菱：一把撒菱抛过去，落在对手那边的地上 */
 A[191]={hit:700,total:1400,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, sp=Array.from({length:6},(_,i)=>({x:tx+(i-2.5)*tw*.28+rr(-4,4),y:ty+th*.5+rr(-4,6),d:i*50})); return t=>{
   sp.forEach(s=>{ const q=ease(cl((t-80-s.d)/520)); if(q<=0) return; if(t>1250&&fl(t)) return; const x=fx+(s.x-fx)*q, y=fy+(s.y-fy)*q-Math.sin(q*Math.PI)*50; c.spr('spike',x,y,['#3a3a40','#8a8a98','#d0d0dc','#ffffff'],3); if(q>=1&&t<s.d+700) c.ring(x,y+3,8,GR[2],1,.3); });
   c.once(700,t,()=>glow(!c.fromMe,GR[2],1,300)); }; }};
 /* 骨棒乱打：骨头从几个方向连续敲 */
 A[198]={hit:300,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<4;k++){ const s0=100+k*220, q=ease(cl((t-s0)/160)); if(t<s0||t>s0+260) continue; const d=k%2?1:-1, x0=tx+d*tw*.6, y0=ty-th*.5+k*6, x=x0+(tx-x0)*q, y=y0+(ty-y0)*q, a=t/25; const dx=Math.cos(a)*22, dy=Math.sin(a)*22; c.line(x-dx,y-dy,x+dx,y+dy,10,BONE[0]); c.line(x-dx,y-dy,x+dx,y+dy,6,BONE[1]); c.disc(x-dx,y-dy,7,BONE[0]); c.disc(x+dx,y+dy,7,BONE[0]); c.disc(x-dx,y-dy,5,BONE[2]); c.disc(x+dx,y+dy,5,BONE[2]); impact(c,tx+d*6,ty,GR,t,s0+160,.8); c.once(s0+160,t,()=>jolt(!c.fromMe,4,2,180)); } }; }};
 /* 震级：地面一下一下震，越来越强 */
 A[222]={hit:500,total:1350,f:c=>{ const {cw,tx,ty,tw,th}=c, cr=mkCrack(tx,ty+th*.5,tw*1.6,10), ds=mkDebris(tx,ty+th*.45,tw*.7,8,450,900); return t=>{ dim(c,t,0,1300,.3);
   const sh=t>200&&t<1200?(fl(t)?2:-2):0; c.g.save(); c.g.translate(sh,0);
   for(let k=0;k<3;k++){ const s0=200+k*250, q=cl((t-s0)/400); if(q<=0||q>=1) continue; c.ring(tx,ty+th*.48,tw*(.3+q*(.6+k*.3)),k===2?GR[2]:GR[1],3+k,.3); }
   crack(c,cr,cl((t-450)/300),GR,4); debris(c,t,ds,GR); c.g.restore();
   impact(c,tx,ty,GR,t,500,1.2); c.once(200,t,()=>quake(!c.fromMe,4,3,300)); c.once(500,t,()=>{ quake(!c.fromMe,7,6,700); c.shake(); }); }; }};
 /* 玩泥巴：出招者身边泥浆四溅，盖满一地 */
 A[300]={hit:600,total:1200,self:1,f:c=>{ const {fx,fy,fw,fh,cw}=c, ps=Array.from({length:18},()=>({x:fx+rr(-1,1)*fw*.5,vx:rr(-1,1)*cw*.35,h:rr(20,60),d:rr(0,250)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-p.d)/500); if(q<=0) return; const x=p.x+p.vx*q, y=fy+fh*.45-Math.sin(q*Math.PI)*p.h; if(q<1) blob(c,x,y,4,MUD); else if(t<1150&&!(t>1000&&fl(t))) c.disc(x,fy+fh*.47,5,MUD[1]); });
   c.once(600,t,()=>glow(c.fromMe,MUD[2],2,400)); }; }};
 /* 流沙地狱：对手脚下沙子打旋，往下吸 */
 A[328]={hit:500,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>100&&t<1250&&!(t>1100&&fl(t))){ const g=cl((t-100)/300); for(let j=0;j<7;j++){ const y=ty+th*.5-j*th*.13*g, r=tw*(.55-j*.04)*g, a=t/(50+j*8)+j; c.ring(tx,y,r,j%2?SAND[1]:SAND[2],3,.3); for(let i=0;i<3;i++){ const aa=a+i*2.1; c.dot(tx+Math.cos(aa)*r,y+Math.sin(aa)*r*.3,4,SAND[3]); } } }
   for(let k=0;k<3;k++) impact(c,tx+rr(-8,8),ty+rr(-6,8),SAND,t,500+k*200,.7);
   c.once(500,t,()=>jolt(!c.fromMe,3,10,700)); }; }};
 /* 泥巴射击：一连串泥球射出去 */
 A[341]={hit:480,total:1200,f:c=>{ const {fx,fy,tx,ty,nx,ny}=c; return t=>{
   for(let k=0;k<6;k++){ const s0=60+k*60, q=cl((t-s0)/360); if(q<=0||q>=1) continue; const w=Math.sin(k*1.7)*8, x=fx+(tx-fx)*q+nx*w, y=fy+(ty-fy)*q+ny*w; blob(c,x,y,6,MUD); }
   if(t>460&&t<1100&&!(t>950&&fl(t))) for(let i=0;i<6;i++) c.disc(tx+Math.cos(i)*16,ty+Math.sin(i*1.3)*14,4,MUD[1]);
   for(let k=0;k<3;k++) impact(c,tx+rr(-8,8),ty+rr(-8,8),MUD,t,420+k*80,.7); c.once(480,t,()=>jolt(!c.fromMe,4,4,320)); }; }};
 /* 大地之力：对手脚下的地面发光、裂开，一股能量喷上去 */
 A[414]={hit:800,total:1600,f:c=>{ const {tx,ty,tw,th}=c, cr=mkCrack(tx,ty+th*.5,tw*1.2,8), ds=mkDebris(tx,ty+th*.45,tw*.4,10,780,900); return t=>{ dim(c,t,0,1500,.45);
   if(t<800){ const q=t/800; c.ring(tx,ty+th*.5,tw*(.6-q*.3),fl(t)?GR[2]:HOT[2],3,.3); crack(c,cr,q,GR,4); for(let i=0;i<5;i++) c.dot(tx+(i-2)*tw*.2,ty+th*.5-((t/4+i*9)%20),3,HOT[2]); }
   if(t>=780&&t<1400){ const q=cl((t-780)/150), f=t>1250?(1400-t)/150:1, w=tw*.5*f, h=th*1.4*q; c.r(tx-w/2-2,ty+th*.5-h,w+4,h,GR[0]); c.r(tx-w/2,ty+th*.5-h,w,h,GR[1]); c.r(tx-w/3,ty+th*.5-h,w*2/3,h,GR[2]); c.r(tx-w/8,ty+th*.5-h,w/4,h,GR[3]); }
   debris(c,t,ds,GR); impact(c,tx,ty,GR,t,800,1.6); c.once(800,t,()=>{ quake(!c.fromMe,8,6,600); c.shake(); }); }; }};
 /* 泥巴炸弹：一大团泥球抛过去炸开 */
 A[426]={hit:560,total:1200,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{
   if(t>60&&t<560){ const q=ease(cl((t-60)/480)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*50; blob(c,x,y,12,MUD); }
   if(t>=560&&t<1100){ const q=(t-560)/540; for(let i=0;i<10;i++){ const a=i*.63, r=10+q*40; blob(c,tx+Math.cos(a)*r,ty+Math.sin(a)*r*.7+q*q*20,Math.max(1,5-q*4),MUD); } }
   impact(c,tx,ty,MUD,t,560,1.4); impact(c,tx,ty,GR,t,700,.8); c.once(560,t,()=>{ jolt(!c.fromMe,5,4,360); c.shake(); }); }; }};
 /* 重踏：重重踏地，一圈地波推向对手 */
 A[523]={hit:560,total:1200,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c; return t=>{
   if(t<300){ const q=t/300; c.ring(fx,fy+fh*.45,fw*.2+q*fw*.2,GR[2],3,.3); }
   if(t>200&&t<700){ const q=ease(cl((t-200)/360)), x=fx+(tx-fx)*q, y=fy+fh*.45+(ty+th*.45-fy-fh*.45)*q; for(let i=0;i<5;i++){ const xx=x-(i-2)*10; c.tri(xx-6,y,xx+6,y,xx,y-12-Math.abs(2-i)*-3,i%2?GR[1]:GR[2]); } }
   if(t>=560&&t<1000){ const q=(t-560)/440; c.ring(tx,ty+th*.45,tw*(.4+q*.5),GR[1],4,.3); c.ring(tx,ty+th*.45,tw*(.3+q*.5),GR[2],2,.3); }
   impact(c,tx,ty,GR,t,560,1.2); c.once(160,t,()=>quake(c.fromMe,4,2,200)); c.once(560,t,()=>{ quake(!c.fromMe,6,4,400); c.shake(); }); }; }};
 /* 直冲钻：变成钻头转着冲过去 */
 A[529]={hit:520,total:1150,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t>100&&t<820){ const q=ease(cl((t-100)/420)), x=fx+(tx-fx)*q-ux*16, y=fy+(ty-fy)*q-uy*16; c.spr('drillG',x,y,GR,5,ux<0); for(let i=0;i<4;i++){ const a=t/25+i*1.57; c.dot(x+nx*Math.cos(a)*14,y+ny*Math.cos(a)*14,3,GR[3]); } if(q<1) for(let i=0;i<5;i++){ const b=x-ux*(20+i*8), d=y-uy*(20+i*8); c.disc(b+rr(-3,3),d+rr(-3,3),5-i*.8,i%2?SAND[1]:SAND[2]); } }
   if(t>520&&t<820) for(let i=0;i<6;i++){ const a=t/30+i*1.05; c.dot(tx+Math.cos(a)*16,ty+Math.sin(a)*16,3,GR[2]); }
   impact(c,tx,ty,GR,t,520,1.3); impact(c,tx,ty,GR,t,700,.8); c.once(520,t,()=>{ jolt(!c.fromMe,4,8,500); c.shake(); }); }; }};
 /* 耕地：地面被翻起，一排排小芽冒出来 */
 A[563]={hit:600,total:1200,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   for(let r=0;r<3;r++){ const y=fy+fh*.3+r*12, q=cl((t-r*120)/400); for(let i=0;i<7;i++){ if(i/7>q) continue; const x=fx-fw*.6+i*fw*.2; c.r(x-10,y,20,7,MUD[0]); c.r(x-9,y,18,5,MUD[1]); c.r(x-7,y,14,2,MUD[2]); if(t>600&&!(t>1050&&fl(t))){ const g=cl((t-600-i*30)/200); c.r(x-1,y-g*14,3,g*14,'#3a8a20'); if(g>=1){ c.disc(x-5,y-14,4,'#60c040'); c.disc(x+6,y-16,4,'#60c040'); c.dot(x-5,y-15,2,'#c0ff90'); } } } }
   c.once(600,t,()=>glow(c.fromMe,GR[2],2,400)); }; }};
 /* 集沙：沙子从四面卷过来裹住自己，回复体力 */
 A[659]={hit:700,total:1500,self:1,f:c=>{ const {fx,fy,fw,fh}=c, ps=Array.from({length:30},()=>({a:rr(0,6.28),r:rr(1,1.6),d:rr(0,300)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-p.d)/500); if(q<=0||q>=1) return; const r=fw*p.r*(1-q)+fw*.2, a=p.a+q*3; c.dot(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.6,3,q>.5?SAND[2]:SAND[1]); });
   if(t>500&&t<1100){ for(let j=0;j<4;j++) c.ring(fx,fy+fh*.4-j*fh*.25,fw*(.45-j*.05),j%2?SAND[1]:SAND[2],3,.3); }
   if(t>800&&t<1450) for(let i=0;i<6;i++){ const s0=800+i*80, q=cl((t-s0)/500); if(q<=0||q>=1) continue; c.spr('plus',fx+((i*37)%7-3)*fw*.12,fy+fh*.3-q*fh*.8,['#1a5a1a','#60d060','#c0ffc0','#ffffff'],2); }
   c.once(700,t,()=>glow(c.fromMe,SAND[2],3,600)); }; }};
 /* 十万马力：猛冲过去，扬起一路尘土，重重一踢 */
 A[667]={hit:520,total:1200,f:c=>{ const {fx,fy,fh,tx,ty,th,ux,uy}=c; return t=>{
   if(t>80&&t<560) for(let i=0;i<8;i++){ const q=cl((t-80)/440)-i*.08; if(q<0) continue; const x=fx+(tx-fx)*q, y=fy+fh*.45+(ty+th*.45-fy-fh*.45)*q; c.disc(x-ux*10,y-6,6+i*.6,i%2?SAND[1]:SAND[2]); }
   if(t>420&&t<700){ const q=cl((t-420)/100); c.spr('foot',tx-ux*20*(1-q),ty-uy*20*(1-q),GR,4,ux<0); }
   impact(c,tx,ty,GR,t,520,1.6); burst(c,tx,ty+th*.3,GR,'rock',t,540,8,1.2); c.once(520,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 /* 跺脚：生气地连跺好几下，冲击波一圈圈扩散 */
 A[707]={hit:700,total:1500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c, ds=mkDebris(tx,ty+th*.45,tw*.6,10,700,1000); return t=>{
   for(let k=0;k<3;k++){ const s0=100+k*180, q=cl((t-s0)/300); if(q<=0||q>=1) continue; c.ring(fx,fy+fh*.45,fw*(.2+q*.4),GR[2-k%2],3,.3); }
   for(let k=0;k<3;k++){ const s0=150+k*180; c.once(s0,t,()=>quake(c.fromMe,3,2,160)); }
   if(t>500&&t<900){ const q=ease(cl((t-500)/300)), x=fx+(tx-fx)*q, y=fy+fh*.45+(ty+th*.45-fy-fh*.45)*q; c.ring(x,y,20+q*10,GR[1],4,.3); c.ring(x,y,14+q*10,GR[2],2,.3); }
   if(t>=700&&t<1200){ const q=(t-700)/500; c.ring(tx,ty+th*.45,tw*(.4+q*.6),GR[1],4,.3); } debris(c,t,ds,GR);
   impact(c,tx,ty,GR,t,700,1.5); c.once(700,t,()=>{ quake(!c.fromMe,8,5,500); c.shake(); }); }; }};
 /* 热沙大地：滚烫的沙子泼到对手身上，冒热气 */
 A[815]={hit:500,total:1350,f:c=>{ const {fx,fy,tx,ty,th,nx,ny}=c, ps=Array.from({length:36},()=>({o:rr(-1,1),d:rr(0,200)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-60-p.d)/400); if(q<=0||q>=1) return; const x=fx+(tx-fx)*q+nx*p.o*16*q, y=fy+(ty-fy)*q+ny*p.o*16*q-Math.sin(q*Math.PI)*16; c.dot(x,y,4,p.o>0?HOT[2]:SAND[2]); });
   if(t>500&&t<1300) for(let i=0;i<6;i++){ const q=((t-500)/500+i/6)%1; c.disc(tx+(i-2.5)*10+Math.sin(q*6)*3,ty+th*.2-q*th*.8,3+q*3,q<.5?HOT[2]:HOT[1]); }
   impact(c,tx,ty,HOT,t,500,1.1); impact(c,tx,ty,GR,t,700,.8); c.once(500,t,()=>{ jolt(!c.fromMe,4,4,320); glow(!c.fromMe,HOT[2],2,500); }); }; }};
 /* 突飞猛扑：整个身体猛冲过去，尘土飞扬，撞得地面都裂了 */
 A[838]={hit:560,total:1300,f:c=>{ const {fx,fy,fh,fw,tx,ty,tw,th,ux,uy,nx,ny}=c, cr=mkCrack(tx,ty+th*.5,tw*1.2,8), ds=mkDebris(tx,ty+th*.45,tw*.6,10,560,700); return t=>{ dim(c,t,0,1200,.3);
   if(t<300){ c.ring(fx,fy+fh*.45,fw*.35,GR[2],3,.3); for(let i=0;i<4;i++) c.disc(fx-ux*fw*.5+rr(-6,6),fy+fh*.4-rr(0,10),5,SAND[1]); }
   if(t>200&&t<580){ const q=ease(cl((t-200)/360)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.disc(x,y,16,GR[1]); c.disc(x,y,11,GR[2]); for(let i=0;i<6;i++){ const o=(i-2.5)*7, b=x-ux*(18+i%2*8)+nx*o, d=y-uy*(18+i%2*8)+ny*o; c.line(b,d,b-ux*30,d-uy*30,3,i%2?SAND[2]:GR[2]); } }
   crack(c,cr,cl((t-560)/200),GR,5); debris(c,t,ds,GR);
   impact(c,tx,ty,GR,t,560,2); c.once(560,t,()=>{ jolt(!c.fromMe,8,6,520); quake(!c.fromMe,6,4,400); c.shake(); }); c.once(800,t,()=>jolt(c.fromMe,3,3,240)); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 千箭齐发（基格尔德）：地面射出无数绿色箭矢冲上天，再像雨一样落在对手身上 */
 A[614]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, ar=Array.from({length:30},(_,i)=>({x:fx+rr(-1,1)*fw*.8,d:i*25})), rn=Array.from({length:40},(_,i)=>({x:tx+rr(-1,1)*tw*.7,d:1800+i*25})); return t=>{ dim(c,t,0,3400,.55,'4,20,8');
   if(t<1200){ const g=cl(t/600); c.ring(fx,fy+fh*.45,fw*(.4+g*.3),ZYG[1],3,.3); c.ring(fx,fy+fh*.45,fw*(.5+g*.3)+fl(t)*2,ZYG[2],2,.3); }
   ar.forEach(a=>{ const q=cl((t-500-a.d)/500); if(q<=0||q>=1) return; const y=fy+fh*.45-q*(fy+fh*.45+30); c.spr('arrowG',a.x,y,ZYG,4); c.line(a.x,y+10,a.x,y+40,3,ZYG[1]); c.line(a.x,y+10,a.x,y+40,1,ZYG[3]); });
   rn.forEach(a=>{ const q=cl((t-a.d)/450); if(q<=0||q>=1) return; const y=-20+q*(ty+th*.4+20); c.g.save(); c.g.translate(a.x,y); c.g.rotate(Math.PI); c.spr('arrowG',0,0,ZYG,4); c.g.restore(); c.line(a.x,y-40,a.x,y-10,3,ZYG[1]); c.line(a.x,y-40,a.x,y-10,1,ZYG[3]); });
   if(t>2300&&t<3300) for(let i=0;i<10;i++) c.spr('arrowG',tx+(i-4.5)*tw*.13,ty+th*.45,ZYG,3);
   const fq=(t-2300)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(200,255,210,${.5*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   for(let k=0;k<4;k++) impact(c,tx+rr(-12,12),ty+rr(-10,10),k<3?ZYG:GR,t,2300+k*220,1.1);
   c.once(100,t,()=>glow(c.fromMe,ZYG[2],5,1200)); c.once(2300,t,()=>{ jolt(!c.fromMe,6,12,1000); quake(!c.fromMe,8,6,800); c.shake(); }); }; }};
 /* 千波激荡（基格尔德）：一道道绿色的地波从地面涌过去，把对手困住 */
 A[615]={hit:2200,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ dim(c,t,0,3400,.55,'4,20,8');
   if(t<1200){ const g=cl(t/800); for(let j=0;j<3;j++) c.ring(fx,fy+fh*.45,fw*(.3+j*.15)*g+fl(t),j%2?ZYG[1]:ZYG[2],3,.3); for(let i=0;i<8;i++) c.dot(fx+Math.cos(i*.8+t/100)*fw*.5,fy+fh*.45-((t/3+i*11)%40),4,ZYG[2]); }
   for(let k=0;k<5;k++){ const s0=900+k*220, q=ease(cl((t-s0)/700)); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+fh*.45+(ty+th*.45-fy-fh*.45)*q, h=24+k*4; for(let i=-4;i<=4;i++){ const xx=x+i*9, hh=h*(1-Math.abs(i)/5); c.tri(xx-7,y,xx+7,y,xx,y-hh,ZYG[0]); c.tri(xx-5,y,xx+5,y,xx,y-hh+3,i%2?ZYG[1]:GR[1]); c.dot(xx,y-hh+4,2,ZYG[3]); } }
   if(t>2200&&t<3350&&!(t>3200&&fl(t))){ const g=cl((t-2200)/300); for(let j=0;j<5;j++) c.ring(tx,ty+th*.5-j*th*.22,tw*(.55-j*.04)*g,j%2?ZYG[1]:ZYG[2],3,.3); }
   const fq=(t-2200)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(200,255,210,${.5*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,ZYG,t,2200,1.8); impact(c,tx,ty,GR,t,2700,1.2);
   c.once(100,t,()=>glow(c.fromMe,ZYG[2],5,1200)); c.once(2200,t,()=>{ quake(!c.fromMe,10,10,1100); c.shake(); }); c.once(2700,t,()=>c.shake()); }; }};
 /* 大地神力（基格尔德）：对手脚下接连冒出绿色的能量柱 */
 A[616]={hit:2000,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, cr=mkCrack(tx,ty+th*.5,tw*1.6,12); return t=>{ dim(c,t,0,3400,.6,'4,20,8');
   if(t<1400){ const g=cl(t/1000); edisc(c,fx,fy+fh*.45,fw*.4*g,fw*.12*g,ZYG[0]); c.ring(fx,fy+fh*.45,fw*.45*g,ZYG[2],3,.32); for(let i=0;i<10;i++){ const a=i*.63+t/150; c.dot(fx+Math.cos(a)*fw*.5,fy+Math.sin(a)*fh*.3,4,i%2?ZYG[2]:ZYG[3]); } }
   if(t>1000&&t<2000){ crack(c,cr,cl((t-1000)/600),GR,5); for(let i=0;i<5;i++) c.dot(tx+(i-2)*tw*.3,ty+th*.5-((t/4+i*9)%16),4,ZYG[2]); }
   for(let k=0;k<5;k++){ const s0=1900+k*150, x=tx+[0,-1,1,-.5,.5][k]*tw*.45, q=cl((t-s0)/160), f=t>3100?cl((3350-t)/250):1; if(q<=0||f<=0) continue; const w=(18-k*2)*f, h=th*(1.6-k*.15)*q; c.r(x-w/2-2,ty+th*.5-h,w+4,h,ZYG[0]); c.r(x-w/2,ty+th*.5-h,w,h,ZYG[1]); c.r(x-w/4,ty+th*.5-h,w/2,h,ZYG[2]); c.r(x-1,ty+th*.5-h,2,h,ZYG[3]); }
   const fq=(t-2000)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(200,255,210,${.55*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,ZYG,t,2000,1.8); impact(c,tx,ty,GR,t,2600,1.3);
   c.once(100,t,()=>glow(c.fromMe,ZYG[2],5,1300)); c.once(2000,t,()=>{ jolt(!c.fromMe,8,12,1100); quake(!c.fromMe,8,6,800); c.shake(); }); }; }};
 /* 断崖之剑（固拉多）：地面裂开冒出熔岩，一排排巨大的岩刃从地下刺出来 */
 A[619]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, cr=mkCrack(cw*.5,ty+th*.5,cw*.95,16), ds=mkDebris(tx,ty+th*.45,tw*.9,16,2300,2700); return t=>{ dim(c,t,0,3400,.6,'40,6,0');
   if(t<1400){ const g=cl(t/1000); c.ring(fx,fy,fw*(.3+g*.08)+fl(t)*2,LAVA[1],3); c.ring(fx,fy,fw*(.36+g*.08),LAVA[2],2); for(let i=0;i<10;i++){ const a=i*.63+t/90; c.dot(fx+Math.cos(a)*fw*.38,fy+Math.sin(a)*fh*.38-((t/3+i*9)%30),4,i%2?LAVA[2]:LAVA[3]); } }
   if(t>1100&&t<3300){ const q=cl((t-1100)/700); crack(c,cr,q,GR,6); const m=Math.floor((cr.length-1)*q); for(let i=0;i<m;i++){ const [a,b]=cr[i],[d,e]=cr[i+1]; c.line(a,b,d,e,2,fl(t+i*33)?LAVA[2]:LAVA[3]); } }
   for(let k=0;k<7;k++){ const s0=2000+k*70, x=tx+(k-3)*tw*.28, q=ease(cl((t-s0)/180)), f=t>3150?cl((3400-t)/250):1; if(q<=0||f<=0) continue; const h=th*(1.5-Math.abs(k-3)*.18)*q*f, w=20-Math.abs(k-3)*2, y=ty+th*.55; c.tri(x-w/2-2,y,x+w/2+2,y,x+(k-3)*2,y-h-4,GR[0]); c.tri(x-w/2,y,x+w/2,y,x+(k-3)*2,y-h,LAVA[1]); c.tri(x-w/5,y,x+w/5,y,x+(k-3)*2,y-h*.85,LAVA[2]); c.line(x+(k-3)*2,y-h*.85,x+(k-3)*2,y-h*.4,1,LAVA[3]); }
   debris(c,t,ds,LAVA);
   const fq=(t-2300)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(255,180,90,${.6*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,LAVA,t,2300,2); impact(c,tx,ty,GR,t,2800,1.4);
   c.once(100,t,()=>glow(c.fromMe,LAVA[2],5,1300)); c.once(1100,t,()=>c.shake()); c.once(2300,t,()=>{ jolt(!c.fromMe,10,12,1100); quake(!c.fromMe,10,8,900); quake(c.fromMe,5,6,800); c.shake(); }); c.once(2700,t,()=>c.shake()); }; }};
 /* 热沙风暴（土地云）：卷起滚烫的沙暴横扫整个场地，对手被热沙包住 */
 A[848]={hit:2100,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c, d=c.fromMe?1:-1, gr=Array.from({length:90},(_,i)=>({y:ch*rr(.1,.9),d:i*20,sp:rr(.7,1.4),r:rr(2,4),hot:Math.random()<.4})); return t=>{ dim(c,t,0,3400,.55,'50,26,6');
   if(t<1200){ const g=cl(t/900); for(let j=0;j<7;j++){ const y=fy+fh*.5-j*fh*.2, r=fw*(.25+j*.06)*(.5+g*.5), a=t/50+j; c.ring(fx,y,r,j%2?SAND[1]:HOT[2],3,.28); c.dot(fx+Math.cos(a)*r,y+Math.sin(a)*r*.28,4,SAND[3]); } }
   gr.forEach(p=>{ if(t<700||t>3250) return; const q=((t-700-p.d)*p.sp/1200); if(q<0||q>1) return; const x=d>0?-20+q*(cw+40):cw+20-q*(cw+40), y=p.y+Math.sin(q*10+p.d)*10; c.line(x,y,x-d*p.r*6,y,p.r,p.hot?HOT[2]:SAND[2]); });
   if(t>=1900&&t<3300&&!(t>3150&&fl(t))){ const g=cl((t-1900)/300); for(let j=0;j<9;j++){ const y=ty+th*.5-j*th*.16, r=tw*(.35+j*.04)*g, a=t/40+j; c.ring(tx,y,r,j%2?HOT[1]:SAND[2],3,.28); c.dot(tx+Math.cos(a)*r,y+Math.sin(a)*r*.28,4,HOT[3]); } }
   const fq=(t-2100)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(255,220,150,${.55*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   for(let k=0;k<4;k++) impact(c,tx+rr(-10,10),ty+rr(-10,10),k<3?HOT:GR,t,2100+k*280,1.1);
   c.once(100,t,()=>glow(c.fromMe,HOT[2],5,1200)); c.once(2100,t,()=>{ jolt(!c.fromMe,6,16,1100); glow(!c.fromMe,HOT[2],3,800); c.shake(); }); }; }};

 const done=[];
 Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]) return;
  FXF[id]=(h,f,t)=>gRun(h,f,t,a.total,a.f); FXDUR[id]={hit:a.hit,total:a.total};
  if(typeof FXSELF!=='undefined'){ if(a.self) FXSELF.add(id); else FXSELF.delete(id); }
  if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,MV[id][0]]); });
 window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type:'地面',count:done.length,ids:done}]);
 console.info('[像素招式特效·第十三阶段] 地面系',done.length,'个');
})();
/* ===== 第十三阶段 · 地面系结束 ===== */
/* ===== 第十三阶段 · 毒系（Kris 2026-11-05）：每招单独画，神兽专属 3.5 秒 ===== */
(function(){
 const G=window.GBAFX; if(!G) return;
 const {gRun,PAL,SPR,impact,burst,jolt,glow,spEl,rr,cl,ease}=G;
 const PS=PAL.毒;                                             /* 描边 / 暗 / 亮 / 白（紫） */
 const SLD=['#1c0628','#5a2080','#9a50c8','#e4c8ff'];         /* 污泥 */
 const ACID=['#1a3a08','#70b828','#b8f058','#f0ffd0'];        /* 酸液：黄绿 */
 const GAS=['#2a1e38','#6a5888','#a890c0','#e8dcf4'];         /* 毒气 */
 const TOX=['#2a0838','#9020b8','#e060ff','#ffe0ff'];         /* 剧毒：亮紫 */
 const CHN=['#1a0820','#5a1a6a','#c060d8','#ffd0ff'];         /* 邪毒锁链 */
 const MOC=['#5a2048','#e070b0','#ffb0e0','#fff0fa'];         /* 桃歹郎的麻糬 */
 const fl=t=>(t/33|0)%2;
 Object.assign(SPR,{
  fangP:['k.....k','kk...kk','kwk.kwk','kbk.kbk','.kb.bk.','.kk.kk.','..k.k..'],
  shell:['..kkkk..','.kwbbbk.','kwbbbbak','kbbkbbak','kbbkbaak','.kbbaak.','..kkkk..']
 });
 function dim(c,t,a,b,lv=.35,col='24,6,32'){ if(t<a||t>b) return; const fi=Math.min(1,(t-a)/165), fo=Math.min(1,(b-t)/200), k=Math.round(Math.min(fi,fo)*4)/4*lv; if(k<=0) return; c.g.fillStyle=`rgba(${col},${k})`; c.g.fillRect(0,0,c.cw,c.ch); }
 /* 污泥团：带高光的一坨 */
 function blob(c,x,y,r,P){ c.disc(x,y,r+1,P[0]); c.disc(x,y,r,P[1]); c.disc(x-r*.25,y-r*.25,r*.6,P[2]); c.dot(x-r*.4,y-r*.4,Math.max(2,r*.3),P[3]); }
 /* 一团毒气（几个圆叠在一起） */
 function cloud(c,x,y,r,P){ const o=[[0,0,1],[-.6,.15,.7],[.6,.15,.7],[-.3,-.4,.6],[.35,-.35,.6]]; o.forEach(([a,b,s])=>c.disc(x+a*r,y+b*r,r*s+1,P[0])); o.forEach(([a,b,s])=>c.disc(x+a*r,y+b*r,r*s,P[1])); o.forEach(([a,b,s])=>c.disc(x+a*r-r*.12,y+b*r-r*.12,r*s*.6,P[2])); }
 /* 一根毒针从 (x0,y0) 飞到 (x1,y1) */
 function needle(c,t,s0,dur,x0,y0,x1,y1,P,L=20){ const q=cl((t-s0)/dur); if(t<s0||q>=1) return; const x=x0+(x1-x0)*q, y=y0+(y1-y0)*q, a=Math.atan2(y1-y0,x1-x0); c.line(x-Math.cos(a)*L,y-Math.sin(a)*L,x,y,5,P[0]); c.line(x-Math.cos(a)*L,y-Math.sin(a)*L,x,y,3,P[1]); c.line(x-Math.cos(a)*L*.8,y-Math.sin(a)*L*.8,x,y,1,P[3]); c.dot(x,y,3,P[3]); }
 function slash(c,x0,y0,x1,y1,q,P,w=8){ const xe=x0+(x1-x0)*q, ye=y0+(y1-y0)*q; c.line(x0,y0,xe,ye,w,P[0]); c.line(x0,y0,xe,ye,w-3,P[1]); c.line(x0,y0,xe,ye,Math.max(1,w-6),P[2]); c.line(x0+1,y0,xe+1,ye,1,P[3]); }
 /* 中毒后从身上冒起的紫色气泡 */
 function bubbles(c,t,t0,t1,x,y,w,h,P,n=6){ if(t<t0||t>t1) return; for(let i=0;i<n;i++){ const q=((t-t0)/600+i/n)%1; c.ring(x+((i*37)%7-3)*w/7+Math.sin(q*6+i)*3,y+h*.3-q*h*.9,3+q*3,q<.5?P[2]:P[1],2); } }
 /* 对手头上的骷髅 */
 function skull(c,t,t0,t1,x,y,P){ if(t<t0||t>t1||(t>t1-150&&fl(t))) return; const q=cl((t-t0)/150); c.spr('skull',x,y-q*8,P,3); }
 const A={};

 /* 毒针：一根毒针射过去 */
 A[40]={hit:420,total:1050,f:c=>{ const {fx,fy,tx,ty}=c; return t=>{
   needle(c,t,80,340,fx,fy,tx,ty,PS,24); impact(c,tx,ty,PS,t,420,1); bubbles(c,t,450,1000,tx,ty,c.tw,c.th,PS,4);
   c.once(420,t,()=>jolt(!c.fromMe,4,3,240)); }; }};
 /* 溶解液：吐出几团黄绿色的酸液，落在身上滋滋冒泡 */
 A[51]={hit:520,total:1250,f:c=>{ const {fx,fy,tx,ty,th}=c; return t=>{
   for(let k=0;k<4;k++){ const s0=60+k*70, q=cl((t-s0)/380); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+(k-1.5)*6, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*(24+k*6); blob(c,x,y,6,ACID); }
   if(t>500&&t<1200&&!(t>1050&&fl(t))) for(let i=0;i<6;i++){ const q=((t-500)/400+i/6)%1; c.ring(tx+(i-2.5)*9,ty+th*.1-q*th*.4,2+q*3,ACID[2],2); c.disc(tx+(i-2.5)*9,ty+th*.15+Math.abs(i-2.5)*3,4,ACID[1]); }
   impact(c,tx,ty,ACID,t,480,.9); impact(c,tx,ty,PS,t,620,.7); c.once(500,t,()=>jolt(!c.fromMe,4,4,300)); }; }};
 /* 毒粉：紫色的粉末从上面洒到对手身上 */
 A[77]={hit:700,total:1250,f:c=>{ const {tx,ty,tw,th}=c, ps=Array.from({length:40},()=>({x:rr(-1,1)*tw*.55,d:rr(0,500),v:rr(.8,1.2),s:rr(3,5)})); return t=>{
   ps.forEach(p=>{ const q=cl((t-p.d)/600); if(q<=0||q>=1) return; c.dot(tx+p.x+Math.sin(q*8+p.d)*4,ty-th*.8+q*th*1.2*p.v,p.s,fl(t+p.d)?PS[2]:PS[1]); });
   bubbles(c,t,700,1200,tx,ty,tw,th,PS,5); c.once(700,t,()=>glow(!c.fromMe,PS[2],2,400)); }; }};
 /* 剧毒：深紫色的毒液球绕着对手转，钻进身体，头上冒出骷髅 */
 A[92]={hit:900,total:1600,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{ dim(c,t,0,1500,.35);
   for(let k=0;k<6;k++){ const s0=60+k*60, q=cl((t-s0)/380); if(q<=0) continue; let x,y; if(q<1){ x=fx+(tx-fx)*q; y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*20; } else { const p=cl((t-s0-380)/400); if(p>=1) continue; const a=k*1.05+p*8, r=tw*.5*(1-p); x=tx+Math.cos(a)*r; y=ty+Math.sin(a)*r*.5; } blob(c,x,y,6,TOX); }
   bubbles(c,t,900,1550,tx,ty,tw,th,TOX,7); skull(c,t,950,1550,tx,ty-th*.7,TOX);
   impact(c,tx,ty,TOX,t,900,1.2); c.once(900,t,()=>{ glow(!c.fromMe,TOX[2],3,600); jolt(!c.fromMe,3,6,500); }); }; }};
 /* 浊雾：吐出一团团暗紫的烟雾，盖住对手 */
 A[123]={hit:600,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<5;k++){ const s0=60+k*80, q=cl((t-s0)/500); if(q<=0) continue; const x=fx+(tx-fx)*q+(k-2)*8, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*16+(k%2)*8, r=6+q*12; if(t>1200&&fl(t)) continue; if(t>1300) continue; cloud(c,x,y,r,GAS); }
   impact(c,tx,ty,PS,t,600,.9); c.once(600,t,()=>jolt(!c.fromMe,3,5,400)); }; }};
 /* 污泥攻击：一团污泥甩过去，啪地糊在对手身上 */
 A[124]={hit:500,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   if(t>60&&t<500){ const q=ease(cl((t-60)/440)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*36; blob(c,x,y,10,SLD); blob(c,x-c.ux*12,y-c.uy*12,6,SLD); }
   if(t>=500&&t<1150&&!(t>1000&&fl(t))){ const q=cl((t-500)/200); for(let i=0;i<7;i++){ const a=i*.9, r=8+q*tw*.3; blob(c,tx+Math.cos(a)*r,ty+Math.sin(a)*r*.6+cl((t-700)/400)*10,4,SLD); } }
   impact(c,tx,ty,SLD,t,500,1.2); bubbles(c,t,700,1200,tx,ty,tw,th,PS,4); c.once(500,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 /* 毒瓦斯：一大片毒气从出招者漫过去，把对手包起来 */
 A[139]={hit:700,total:1350,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<8;k++){ const s0=k*50, q=cl((t-s0)/600); if(q<=0||t>1300||(t>1150&&fl(t))) continue; const x=fx+(tx-fx)*q+Math.sin(k*2.3)*tw*.35*q, y=fy+(ty-fy)*q+Math.cos(k*1.7)*th*.25*q; cloud(c,x,y,8+q*8,GAS); }
   bubbles(c,t,700,1300,tx,ty,tw,th,PS,5); c.once(700,t,()=>glow(!c.fromMe,PS[2],2,500)); }; }};
 /* 溶化：身体化成一滩紫色的液体，防御大幅提高 */
 A[151]={hit:700,total:1400,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   for(let i=0;i<8;i++){ const s0=i*60, q=cl((t-s0)/600); if(q<=0||q>=1) continue; const x=fx+(i-3.5)*fw*.12, y=fy-fh*.3+q*fh*.75; c.r(x-2,fy-fh*.3,4,q*fh*.75,SLD[1]); blob(c,x,y,4,SLD); }
   if(t>300&&t<1350&&!(t>1200&&fl(t))){ const g=cl((t-300)/500); c.ring(fx,fy+fh*.45,fw*.5*g,SLD[2],3,.3); for(let i=0;i<4;i++) c.ring(fx+(i-1.5)*fw*.25,fy+fh*.45,4+fl(t+i*33)*2,SLD[3],1,.4); }
   c.once(300,t,()=>{ const im=spEl(c.fromMe); try{ im&&im.animate([{transform:'scaleY(1)'},{transform:'scaleY(.8) scaleX(1.1)',offset:.5},{transform:'scaleY(1)'}],{duration:1000,composite:'add'}); }catch(e){} });
   c.once(700,t,()=>glow(c.fromMe,SLD[2],3,600)); }; }};
 /* 污泥炸弹：一大团污泥抛物线砸过去，炸开四溅 */
 A[188]={hit:600,total:1400,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   if(t>60&&t<600){ const q=ease(cl((t-60)/540)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*60; blob(c,x,y,14,SLD); for(let i=1;i<4;i++) c.disc(x-c.ux*i*10,y-c.uy*i*10+i*4,4-i,SLD[2]); }
   if(t>=600&&t<1150){ const q=(t-600)/550; for(let i=0;i<12;i++){ const a=i*.52, r=12+q*tw*.7; blob(c,tx+Math.cos(a)*r,ty+Math.sin(a)*r*.6+q*q*th*.4,Math.max(1,6-q*5),SLD); } }
   impact(c,tx,ty,SLD,t,600,1.6); bubbles(c,t,800,1350,tx,ty,tw,th,PS,5); c.once(600,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};
 /* 剧毒牙：紫色的大牙一口咬下 */
 A[305]={hit:520,total:1300,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>150&&t<760){ const q=ease(cl((t-150)/300)), gap=th*(.55-q*.4); c.g.save(); c.g.translate(tx,ty-gap); c.spr('fangP',0,0,TOX,5); c.g.restore(); c.g.save(); c.g.translate(tx,ty+gap); c.g.scale(1,-1); c.spr('fangP',0,0,TOX,5); c.g.restore(); }
   impact(c,tx,ty,TOX,t,520,1.3); for(let i=0;i<4;i++){ const q=cl((t-520-i*40)/400); if(q>0&&q<1) blob(c,tx+(i-1.5)*10,ty+q*th*.5,3,TOX); }
   bubbles(c,t,700,1250,tx,ty,tw,th,TOX,5); c.once(520,t,()=>{ jolt(!c.fromMe,5,4,320); c.shake(); }); }; }};
 /* 毒尾：带毒的尾巴甩过去抽一下 */
 A[342]={hit:480,total:1050,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>200&&t<700){ const q=ease(cl((t-200)/200)); const a0=-2.6, a1=.3, a=a0+(a1-a0)*q, r=tw*.42; c.arc(tx,ty,r,a0,a,PS[0],10); c.arc(tx,ty,r,a0,a,PS[1],7); c.arc(tx,ty,r,Math.max(a0,a-.5),a,PS[2],4); c.disc(tx+Math.cos(a)*r,ty+Math.sin(a)*r,7,PS[2]); c.spr('skull',tx+Math.cos(a)*r,ty+Math.sin(a)*r,PS,1.5); }
   impact(c,tx,ty,PS,t,480,1.2); bubbles(c,t,600,1000,tx,ty,tw,th,PS,4); c.once(480,t,()=>{ jolt(!c.fromMe,5,4,300); c.shake(); }); }; }};
 /* 胃液：一大口黏糊的胃液从上面淋到对手身上 */
 A[380]={hit:600,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   if(t<500) for(let k=0;k<5;k++){ const q=cl((t-k*50)/400); if(q<=0||q>=1) continue; blob(c,fx+(tx-fx)*q,fy+(ty-th*.6-fy)*q-Math.sin(q*Math.PI)*40,7,ACID); }
   if(t>=450&&t<1250&&!(t>1100&&fl(t))){ for(let i=0;i<6;i++){ const x=tx+(i-2.5)*tw*.13, q=cl((t-450-i*40)/500), L=th*.8*q; c.r(x-3,ty-th*.6,6,L,ACID[0]); c.r(x-2,ty-th*.6,4,L,ACID[1]); c.r(x-1,ty-th*.6,1,L,ACID[3]); blob(c,x,ty-th*.6+L,4,ACID); } }
   impact(c,tx,ty,ACID,t,600,1); c.once(600,t,()=>glow(!c.fromMe,ACID[2],2,500)); }; }};
 /* 毒菱：紫色的毒菱撒到对手那边的地上 */
 A[390]={hit:700,total:1400,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, sp=Array.from({length:6},(_,i)=>({x:tx+(i-2.5)*tw*.28+rr(-4,4),y:ty+th*.5+rr(-4,6),d:i*50})); return t=>{
   sp.forEach(s=>{ const q=ease(cl((t-80-s.d)/520)); if(q<=0) return; if(t>1250&&fl(t)) return; const x=fx+(s.x-fx)*q, y=fy+(s.y-fy)*q-Math.sin(q*Math.PI)*50; c.spr('spike',x,y,PS,3); if(q>=1){ c.ring(x,y+3,8,PS[2],1,.3); c.dot(x,y-10-((t/6+s.d)%12),2,PS[2]); } });
   c.once(700,t,()=>glow(!c.fromMe,PS[2],1,300)); }; }};
 /* 毒击：带毒的手刀直直刺过去 */
 A[398]={hit:460,total:1100,f:c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c; return t=>{
   if(t>160&&t<560){ const q=ease(cl((t-160)/300)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, L=46; c.tri(x-ux*L+nx*12,y-uy*L+ny*12,x-ux*L-nx*12,y-uy*L-ny*12,x+ux*10,y+uy*10,PS[0]); c.tri(x-ux*(L-4)+nx*9,y-uy*(L-4)+ny*9,x-ux*(L-4)-nx*9,y-uy*(L-4)-ny*9,x+ux*5,y+uy*5,PS[1]); c.tri(x-ux*(L-6)+nx*3,y-uy*(L-6)+ny*3,x-ux*(L-6),y-uy*(L-6),x+ux*2,y+uy*2,PS[3]); for(let i=0;i<3;i++) blob(c,x-ux*(L+6+i*10)+nx*Math.sin(i*2)*6,y-uy*(L+6+i*10)+ny*Math.sin(i*2)*6,3,PS); }
   impact(c,tx,ty,PS,t,460,1.3); bubbles(c,t,600,1050,tx,ty,c.tw,c.th,PS,4); c.once(460,t,()=>{ jolt(!c.fromMe,6,4,320); c.shake(); }); }; }};
 /* 十字毒刃：两道紫色的刀光交叉斩下 */
 A[440]={hit:520,total:1100,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t>200&&t<800&&!(t>680&&fl(t))){ const q1=cl((t-200)/100), q2=cl((t-330)/100); slash(c,tx-tw*.45,ty-th*.45,tx+tw*.45,ty+th*.45,q1,PS,10); if(t>330) slash(c,tx+tw*.45,ty-th*.45,tx-tw*.45,ty+th*.45,q2,PS,10); }
   impact(c,tx,ty,PS,t,520,1.4); for(let i=0;i<6;i++){ const q=cl((t-520)/500); if(q>0&&q<1) blob(c,tx+Math.cos(i*1.05)*q*tw*.5,ty+Math.sin(i*1.05)*q*th*.4+q*q*20,3,PS); }
   c.once(520,t,()=>{ jolt(!c.fromMe,6,4,340); c.shake(); }); }; }};
 /* 垃圾射击：一大堆垃圾和污泥砸过去 */
 A[441]={hit:620,total:1450,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, G2=['#2a2a18','#6a6a40','#a0a070','#e0e0c0']; return t=>{ dim(c,t,0,1350,.35);
   for(let k=0;k<5;k++){ const s0=40+k*60, q=ease(cl((t-s0)/560)); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q+(k-2)*6, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*(30+k*8); if(k%2) blob(c,x,y,10,SLD); else { c.r(x-7,y-7,14,14,G2[0]); c.r(x-6,y-6,12,12,G2[1]); c.r(x-4,y-4,5,5,G2[2]); } }
   if(t>=600&&t<1250){ const q=(t-600)/650; for(let i=0;i<14;i++){ const a=i*.45, r=12+q*tw*.8; const x=tx+Math.cos(a)*r, y=ty+Math.sin(a)*r*.6+q*q*th*.5; if(i%3) blob(c,x,y,Math.max(1,6-q*5),SLD); else c.r(x-3,y-3,6,6,G2[1]); } }
   impact(c,tx,ty,SLD,t,620,1.8); impact(c,tx,ty,PS,t,800,1.1); bubbles(c,t,800,1400,tx,ty,tw,th,PS,6); c.once(620,t,()=>{ jolt(!c.fromMe,8,6,480); c.shake(); }); }; }};
 /* 毒液冲击：一股毒液喷过去，在对手身上溅开 */
 A[474]={hit:520,total:1200,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{
   if(t>80&&t<640){ const q=cl((t-80)/440), n=Math.round(30*q); for(let i=0;i<n;i++){ const p=i/30, w=Math.sin(p*14-t/40)*5; c.disc(fx+(tx-fx)*p+nx*w,fy+(ty-fy)*p+ny*w,4,i%3?SLD[1]:SLD[2]); } }
   if(t>=520&&t<1100){ const q=(t-520)/580; for(let i=0;i<10;i++){ const a=-Math.PI+i*.35, r=8+q*tw*.6; blob(c,tx+Math.cos(a)*r,ty+Math.sin(a)*r*.6+q*q*th*.4,Math.max(1,4-q*3),SLD); } }
   impact(c,tx,ty,SLD,t,520,1.2); c.once(520,t,()=>jolt(!c.fromMe,5,4,320)); }; }};
 /* 污泥波：脚下涌起一大波污泥，向整个场地扫过去 */
 A[482]={hit:700,total:1500,f:c=>{ const {fx,fy,fh,tx,ty,th,cw,ch}=c; return t=>{ dim(c,t,0,1400,.4);
   const q=ease(cl((t-100)/650)), {nx,ny,tw}=c; if(t>100&&t<1400&&!(t>1250&&fl(t))){ const f=t>1100?cl((1400-t)/300):1, px=fx+(tx-fx)*Math.min(1,q*1.15), py=fy+(ty-fy)*Math.min(1,q*1.15)+th*.45;
     for(let i=0;i<14;i++){ const p=i/13, bx=fx+(px-fx)*p, by=fy+fh*.45+(py-fy-fh*.45)*p; c.disc(bx,by,4+p*4,SLD[1]); }
     for(let i=-5;i<=5;i++){ const o=i*tw*.11, h=th*(.9-Math.abs(i)*.06)*f*(.8+Math.sin(t/60+i)*.2), x=px+nx*o, y=py+ny*o*.4; c.disc(x,y-h*.35,h*.24,SLD[0]); c.disc(x,y-h*.35,h*.2,SLD[1]); c.disc(x-2,y-h*.45,h*.1,SLD[2]); c.dot(x-3,y-h*.55,3,SLD[3]); } }
   impact(c,tx,ty,SLD,t,700,1.6); bubbles(c,t,900,1450,tx,ty,c.tw,th,PS,6); c.once(700,t,()=>{ jolt(!c.fromMe,6,8,600); c.shake(); }); }; }};
 /* 盘蜷：身体一圈圈盘起来，紫色的圈从下往上收紧 */
 A[489]={hit:700,total:1300,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   for(let j=0;j<5;j++){ const s0=j*100, q=ease(cl((t-s0)/400)); if(q<=0||t>1250||(t>1100&&fl(t))) continue; const y=fy+fh*.45-j*fh*.2, r=fw*(.55-.17*q)*(1-j*.05); c.ring(fx,y,r,PS[0],5,.3); c.ring(fx,y,r,j%2?PS[1]:PS[2],3,.3); c.dot(fx+Math.cos(t/60+j)*r,y+Math.sin(t/60+j)*r*.3,3,PS[3]); }
   c.once(700,t,()=>glow(c.fromMe,PS[2],3,600)); }; }};
 /* 酸液炸弹：一颗酸液球砸中对手，表面被腐蚀冒泡 */
 A[491]={hit:520,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c; return t=>{
   if(t>60&&t<520){ const q=ease(cl((t-60)/460)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*40; blob(c,x,y,10,ACID); }
   if(t>=520&&t<1200&&!(t>1050&&fl(t))) for(let i=0;i<8;i++){ const q=((t-520)/350+i/8)%1, x=tx+(i-3.5)*tw*.12; c.disc(x,ty+th*.1+Math.abs(i-3.5)*3,5,ACID[1]); c.ring(x+Math.sin(i)*3,ty+th*.1-q*th*.5,2+q*4,ACID[2],2); }
   impact(c,tx,ty,ACID,t,520,1.2); c.once(520,t,()=>{ jolt(!c.fromMe,5,4,300); glow(!c.fromMe,ACID[2],2,400); }); }; }};
 /* 清除之烟：一团白色的烟弹砸到对手身上散开，把能力变化清掉 */
 A[499]={hit:500,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, W=['#5a5068','#b8b0c8','#ece8f4','#ffffff']; return t=>{
   if(t>60&&t<500){ const q=ease(cl((t-60)/440)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*30; cloud(c,x,y,8,W); }
   if(t>=500&&t<1200&&!(t>1050&&fl(t))){ const q=(t-500)/700; for(let i=0;i<6;i++){ const a=i*1.05+q; cloud(c,tx+Math.cos(a)*q*tw*.6,ty+Math.sin(a)*q*th*.4,6+q*6,i%2?W:GAS); } }
   impact(c,tx,ty,PS,t,500,1); c.once(500,t,()=>jolt(!c.fromMe,4,4,300)); }; }};
 /* 打嗝：一口带毒的大嗝喷过去，冲击波一圈圈 */
 A[562]={hit:640,total:1350,f:c=>{ const {fx,fy,fw,tx,ty,tw,th,ux,uy,nx,ny}=c; return t=>{
   if(t<400){ const g=cl(t/400), x=fx+ux*fw*.08, y=fy+uy*fw*.08-fw*.1; c.disc(x,y,4+g*6,GAS[1]); for(let i=0;i<3;i++) c.ring(x,y,8+g*6+i*4,GAS[2],1); }
   for(let k=0;k<4;k++){ const s0=300+k*70, q=cl((t-s0)/360); if(q<=0||q>=1) continue; const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, r=10+q*th*.35; c.arc(x,y,r,Math.atan2(uy,ux)-1,Math.atan2(uy,ux)+1,GAS[0],6); c.arc(x,y,r,Math.atan2(uy,ux)-.9,Math.atan2(uy,ux)+.9,k%2?GAS[2]:PS[2],3); }
   if(t>600&&t<1250&&!(t>1100&&fl(t))) for(let i=0;i<4;i++) cloud(c,tx+(i-1.5)*tw*.25,ty-((t-600)/20+i*10)%30,7,GAS);
   impact(c,tx,ty,PS,t,640,1.6); c.once(640,t,()=>{ jolt(!c.fromMe,7,5,420); c.shake(); }); }; }};
 /* 毒液陷阱：黏稠的毒液从上面浇满对手全身 */
 A[599]={hit:620,total:1400,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   if(t<600){ const q=cl(t/300); blob(c,tx,ty-th*.9,10+q*8,SLD); }
   if(t>=300&&t<1300&&!(t>1150&&fl(t))) for(let i=0;i<7;i++){ const x=tx+(i-3)*tw*.12, q=cl((t-300-i*40)/500), L=th*1.1*q; c.r(x-4,ty-th*.8,8,L,SLD[0]); c.r(x-3,ty-th*.8,6,L,SLD[1]); c.r(x-1,ty-th*.8,2,L,SLD[2]); blob(c,x,ty-th*.8+L,5,SLD); }
   if(t>800&&t<1300) c.ring(tx,ty+th*.45,tw*.5,SLD[1],4,.3);
   c.once(620,t,()=>glow(!c.fromMe,PS[2],3,600)); }; }};
 /* 碉堡：张开一层带毒刺的紫色护罩 */
 A[661]={hit:600,total:1400,self:1,f:c=>{ const {fx,fy,fw,fh}=c; return t=>{
   if(t<1350&&!(t>1200&&fl(t))){ const g=ease(cl(t/400)), R=fw*.45*g; c.ring(fx,fy,R,PS[0],6,.95); c.ring(fx,fy,R,PS[1],4,.95); c.ring(fx,fy,R-2,PS[2],1,.95); for(let i=0;i<12;i++){ const a=i*.524+t/600, x=fx+Math.cos(a)*R, y=fy+Math.sin(a)*R*.95; c.tri(x+Math.cos(a+1.57)*5,y+Math.sin(a+1.57)*5,x-Math.cos(a+1.57)*5,y-Math.sin(a+1.57)*5,x+Math.cos(a)*12*g,y+Math.sin(a)*12*g,i%2?PS[1]:PS[2]); } if(t>500){ const s=((t-500)/4)%(R*2); c.arc(fx,fy,R-4,-2.2+s/R*.3,-1.4+s/R*.3,PS[3],2); } }
   c.once(600,t,()=>glow(c.fromMe,PS[2],2,500)); }; }};
 /* 毒丝：吐出紫色的毒丝缠住对手 */
 A[672]={hit:620,total:1250,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{
   for(let k=0;k<3;k++){ const p=cl((t-60-k*60)/360); if(p<=0||t>700) continue; const n=Math.round(40*p); for(let i=0;i<n;i++){ const q=i/40, w=Math.sin(q*14+k*2)*6*(1-q), x=fx+(tx-fx)*q+nx*(w+(k-1)*5), y=fy+(ty-fy)*q+ny*(w+(k-1)*5); c.dot(x,y,2,i%3?PS[2]:PS[3]); } }
   if(t>=560&&t<1200){ const k=cl((t-560)/300); for(let i=0;i<5;i++){ const y=ty-th*.35+i*th*.17; if(i/5<k){ c.ring(tx,y,tw*.42,PS[1],3,.3); c.ring(tx,y,tw*.42,PS[3],1,.3); } } }
   bubbles(c,t,700,1200,tx,ty,tw,th,PS,4); c.once(620,t,()=>glow(!c.fromMe,PS[2],2,500)); }; }};
 /* 净化：对手身上的毒被一圈圈的光吸走，出招者回复 */
 A[685]={hit:700,total:1500,f:c=>{ const {fx,fy,tx,ty,tw,th}=c, W=['#4a3a68','#c8b8f0','#f4ecff','#ffffff']; return t=>{
   if(t<800){ const g=cl(t/600); for(let k=0;k<3;k++) c.ring(tx,ty,tw*(.6-((t/600+k/3)%1)*.4),W[k%2?1:2],2,.9); for(let i=0;i<6;i++){ const a=i*1.05+t/200; c.dot(tx+Math.cos(a)*tw*.5*(1-g*.5),ty+Math.sin(a)*th*.4*(1-g*.5),4,PS[2]); } }
   for(let i=0;i<6;i++){ const s0=700+i*60, q=cl((t-s0)/500); if(q<=0||q>=1) continue; const x=tx+(fx-tx)*q, y=ty+(fy-ty)*q-Math.sin(q*Math.PI)*24; c.disc(x,y,5,W[1]); c.dot(x,y,3,W[3]); }
   if(t>1100&&t<1450) for(let i=0;i<5;i++){ const q=cl((t-1100-i*40)/300); if(q>0&&q<1) c.spr('plus',fx+(i-2)*12,fy+20-q*40,['#1a5a1a','#60d060','#c0ffc0','#ffffff'],2); }
   c.once(700,t,()=>glow(!c.fromMe,W[2],2,400)); c.once(1150,t,()=>glow(c.fromMe,PS[2],2,400)); }; }};
 /* 臂贝武器：贝壳炮弹射出去，砸中后毒液溅开 */
 A[801]={hit:520,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th,ux,uy,nx,ny}=c, SH=['#3a1a2a','#e080a0','#ffc0d0','#fff']; return t=>{
   if(t<300){ const g=t/300; c.ring(fx+ux*20,fy+uy*20,10+g*6,PS[2],2); }
   if(t>200&&t<540){ const q=ease(cl((t-200)/320)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q; c.spr('shell',x,y,SH,4,(t/60|0)%2); for(let i=1;i<5;i++) c.disc(x-ux*i*9+nx*Math.sin(i+t/50)*3,y-uy*i*9+ny*Math.sin(i+t/50)*3,5-i,PS[2]); }
   if(t>=520&&t<1100){ const q=(t-520)/580; for(let i=0;i<10;i++){ const a=i*.63, r=8+q*tw*.6; blob(c,tx+Math.cos(a)*r,ty+Math.sin(a)*r*.6+q*q*th*.4,Math.max(1,5-q*4),PS); } }
   impact(c,tx,ty,PS,t,520,1.5); c.once(520,t,()=>{ jolt(!c.fromMe,6,5,380); c.shake(); }); }; }};
 /* 腐蚀气体：一圈紫色的雾气向四周扩散，把道具腐蚀掉 */
 A[810]={hit:600,total:1350,f:c=>{ const {fx,fy,fw,tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<10;k++){ const s0=k*40, q=cl((t-s0)/700); if(q<=0||t>1300||(t>1150&&fl(t))) continue; const a=k*.63, r=fw*.3+q*Math.hypot(tx-fx,ty-fy)*.7; cloud(c,fx+Math.cos(a)*r,fy+Math.sin(a)*r*.5,6+q*6,k%2?GAS:['#2a1838','#7a40a0','#b080d0','#f0e0ff']); }
   if(t>600&&t<1300) for(let i=0;i<5;i++){ const q=((t-600)/400+i/5)%1; c.ring(tx+(i-2)*10,ty-q*th*.5,2+q*4,PS[2],1); }
   c.once(600,t,()=>{ glow(!c.fromMe,PS[2],2,400); jolt(!c.fromMe,3,4,300); }); }; }};
 /* 克命爪：带毒的爪子三连抓 */
 A[827]={hit:400,total:1250,f:c=>{ const {tx,ty,tw,th}=c; return t=>{
   for(let k=0;k<3;k++){ const s0=200+k*170, q=cl((t-s0)/100); if(t<s0||t>s0+380||(t>s0+260&&fl(t))) continue; const d=k%2?1:-1; for(let j=-1;j<=1;j++) slash(c,tx+d*tw*.4+j*9,ty-th*.45,tx-d*tw*.3+j*9,ty+th*.45,q,k===2?TOX:PS,6); impact(c,tx,ty,PS,t,s0+80,.6+k*.3); c.once(s0+80,t,()=>jolt(!c.fromMe,4,3,200)); }
   bubbles(c,t,800,1200,tx,ty,tw,th,TOX,5); c.once(740,t,()=>c.shake()); }; }};
 /* 毒千针：浑身的毒针一起射出去 */
 A[839]={hit:420,total:1300,f:c=>{ const {fx,fy,tx,ty,tw,th,nx,ny}=c; return t=>{
   for(let k=0;k<12;k++){ const o=((k*37)%7-3)*6; needle(c,t,60+k*50,300,fx+nx*o,fy+ny*o,tx+nx*o*.5+rr(-3,3),ty+ny*o*.5,PS,18); }
   for(let k=0;k<4;k++){ impact(c,tx+rr(-10,10),ty+rr(-10,8),PS,t,360+k*140,.7); c.once(360+k*140,t,()=>jolt(!c.fromMe,3,2,160)); }
   bubbles(c,t,800,1250,tx,ty,tw,th,PS,5); }; }};
 /* 晶光转转：在原地高速旋转，带毒的光圈向四周扫出去 */
 A[866]={hit:520,total:1260,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th}=c, Y=['#3a3a00','#e0d020','#fff080','#ffffff']; return t=>{
   if(t<900){ const g=cl(t/300); for(let i=0;i<8;i++){ const a=t/40+i*.785, r=fw*.4*g; c.disc(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.4,5,i%2?PS[2]:Y[2]); } c.ring(fx,fy,fw*.4*g,PS[1],2,.4); }
   if(t>300&&t<900){ const q=(t-300)/600, R=fw*.4+q*Math.hypot(tx-fx,ty-fy)*.55; c.ring(fx,fy,R,PS[1],4,.4); c.ring(fx,fy,R,Y[2],1,.4); }
   impact(c,tx,ty,PS,t,520,1.1); bubbles(c,t,700,1200,tx,ty,tw,th,PS,4); c.once(520,t,()=>jolt(!c.fromMe,4,4,300)); }; }};
 /* 剧毒暴冲：变成一个喷着毒气的轮子撞过去 */
 A[898]={hit:560,total:1200,f:c=>{ const {fx,fy,fw,tx,ty,th,ux,uy}=c; return t=>{
   if(t<600){ const q=ease(cl((t-100)/460)), x=fx+(tx-fx)*q, y=fy+(ty-fy)*q, a=t/30, r=fw*.22; c.ring(x,y,r,PS[0],6); c.ring(x,y,r,PS[1],3); for(let i=0;i<6;i++){ const aa=a+i*1.05; c.line(x,y,x+Math.cos(aa)*r,y+Math.sin(aa)*r,2,PS[2]); } c.disc(x,y,5,PS[3]); for(let i=1;i<6;i++) cloud(c,x-ux*(r+i*10),y-uy*(r+i*10),4+i,GAS); }
   impact(c,tx,ty,PS,t,560,1.5); bubbles(c,t,700,1150,tx,ty,c.tw,th,PS,4); c.once(560,t,()=>{ jolt(!c.fromMe,6,5,400); c.shake(); }); }; }};

 /* ===== 神兽专属（3.5 秒） ===== */
 /* 邪毒锁链（桃歹郎）：场地变暗，紫色的锁链从地下伸出来，带着毒麻糬缠住对手勒紧 */
 A[919]={hit:2300,total:3500,f:c=>{ const {fx,fy,fw,fh,tx,ty,tw,th,cw,ch}=c; return t=>{ dim(c,t,0,3400,.6,'20,4,28');
   if(t<1300){ const g=cl(t/900); for(let i=0;i<10;i++){ const a=i*.63+t/200, r=fw*.5; blob(c,fx+Math.cos(a)*r,fy+Math.sin(a)*fh*.35,4+g*2,i%2?MOC:CHN); } c.ring(fx,fy+fh*.45,fw*.4*g,CHN[2],3,.3); }
   /* 锁链：一节节的环从地面爬向对手 */
   for(let k=0;k<3;k++){ const s0=900+k*150, q=ease(cl((t-s0)/700)); if(q<=0||t>2100) continue; const sx=tx+(k-1)*tw*.6, sy=ty+th*.6, ex=tx+(k%2?1:-1)*tw*.15, ey=ty-th*.2+k*th*.15, n=Math.round(10*q); if(t>3300&&fl(t)) continue; for(let i=0;i<n;i++){ const p=i/10, x=sx+(ex-sx)*p+Math.sin(p*6+k)*8, y=sy+(ey-sy)*p-Math.sin(p*Math.PI)*th*.4; c.ring(x,y,8,CHN[0],4,i%2?.45:1); c.ring(x,y,8,i%2?CHN[1]:CHN[2],2,i%2?.45:1); } }
   if(t>1900&&t<3350&&!(t>3200&&fl(t))){ const g=ease(cl((t-1900)/400)); for(let j=0;j<3;j++){ const y=ty-th*.3+j*th*.3, r=tw*(.6-g*.12); for(let i=0;i<10;i++){ const a=i*.628+t/400*(j%2?1:-1), z=Math.sin(a); c.ring(tx+Math.cos(a)*r,y+z*r*.25,7,CHN[0],4,i%2?.45:1); c.ring(tx+Math.cos(a)*r,y+z*r*.25,7,z>0?CHN[2]:CHN[1],2,i%2?.45:1); } } }
   if(t>2300&&t<3300) for(let i=0;i<6;i++){ const a=i*1.05+t/250; blob(c,tx+Math.cos(a)*tw*.7,ty+Math.sin(a)*th*.4,6,MOC); }
   bubbles(c,t,2400,3350,tx,ty,tw,th,TOX,5); skull(c,t,2600,3350,tx,ty-th*.75,TOX);
   const fq=(t-2300)/33|0; if(fq>=0&&fq<8&&fq%2===0){ c.g.fillStyle=`rgba(230,120,255,${.5*(1-fq/8)})`; c.g.fillRect(0,0,cw,ch); }
   impact(c,tx,ty,CHN,t,2300,1.8); impact(c,tx,ty,PS,t,2800,1.3);
   c.once(100,t,()=>glow(c.fromMe,CHN[2],5,1300)); c.once(2300,t,()=>{ jolt(!c.fromMe,5,16,1100); glow(!c.fromMe,TOX[2],4,900); c.shake(); }); c.once(2800,t,()=>c.shake()); }; }};

 const done=[];
 Object.keys(A).forEach(k=>{ const id=+k, a=A[id]; if(!MV[id]) return;
  FXF[id]=(h,f,t)=>gRun(h,f,t,a.total,a.f); FXDUR[id]={hit:a.hit,total:a.total};
  if(typeof FXSELF!=='undefined'){ if(a.self) FXSELF.add(id); else FXSELF.delete(id); }
  if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,MV[id][0]]); });
 window.PIXEL_FX_P13=(window.PIXEL_FX_P13||[]).concat([{type:'毒',count:done.length,ids:done}]);
 console.info('[像素招式特效·第十三阶段] 毒系',done.length,'个');
})();

});
