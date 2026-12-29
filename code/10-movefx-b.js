/* 我的宝可梦牧场 · 招式特效（二）：电系、水系、火系等
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('10-movefx-b#1',function(){
/* ---------- 十万伏特：电弧在身边乱窜 → 放出电流 → 几道粗大的锯齿闪电劈向对手 → 命中电爆 → 持续电击 → 麻痹：对手一抖一抖 ---------- */
const THC=['#8a6a00','#ffe14a','#fff6a0','#ffffff'];
const fxShiWanFuTe=fxBeam8({pal:['#5a4400','#c9a400','#ffe14a','#fff6a0','#ffffff'],
  bit:(X,x,y,s)=>{ X.star(x,y,Math.max(1,Math.round(s*.6)),'#ffe14a'); },
  gather:(X,t,p)=>{ const n=2+Math.floor(p*4); for(let i=0;i<n;i++){ const a=X.rn(0,6.28), r0=X.rn(12,18), r1=r0+X.rn(12,22); fxBoltP(X.c,X.fx+Math.cos(a)*r0,X.fy+Math.sin(a)*r0*.9,X.fx+Math.cos(a)*r1,X.fy+Math.sin(a)*r1*.9,4,4,2,THC); } },
  charge:(X,t,p)=>{ for(let i=0;i<5;i++){ const a=X.rn(0,6.28), r0=X.rn(10,16), r1=r0+X.rn(18,30); fxBoltP(X.c,X.fx+Math.cos(a)*r0,X.fy+Math.sin(a)*r0*.9,X.fx+Math.cos(a)*r1,X.fy+Math.sin(a)*r1*.9,5,5,3,THC); } },   /* ③ 放出电流：电弧更多更长 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X, x0=fx+ux*tail, y0=fy+uy*tail, x1=fx+ux*len, y1=fy+uy*len, seg=Math.max(3,Math.round((len-tail)/9));
    c.line(x0,y0,x1,y1,7,'#c9a400'); c.line(x0,y0,x1,y1,4,'#fff6a0'); c.line(x0,y0,x1,y1,2,'#ffffff');
    fxBoltP(c,x0,y0,x1,y1,seg,7,4,THC); fxBoltP(c,x0+nx*4,y0+ny*4,x1,y1,seg,9,2,THC); fxBoltP(c,x0-nx*4,y0-ny*4,x1,y1,seg,9,2,THC); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X;
    X.anim(1500-180,[{transform:'none'},{transform:'translateX(-3px)'},{transform:'translateX(3px)'},{transform:'translateX(-3px)'},{transform:'translateX(2px)'},{transform:'translateX(-2px)'},{transform:'none'}],420);   /* ⑦ 麻痹：对手精灵一抖一抖 */
    return t=>{
      if(t<1550){ const n=Math.max(2,Math.round(7*(1-ph(t,1100,1550)*.6))); for(let i=0;i<n;i++){ const x0=tx+rn(-tw*.45,tw*.45), y0=ty-th*.55-rn(0,8); fxBoltP(c,x0,y0,x0+rn(-10,10),ty+rn(-th*.1,th*.35),5,5,3,THC); } }   /* ⑥ 持续电击：从上往下劈 */
      if(t>=1500&&t<1950){ for(let i=0;i<3;i++){ const x0=tx+rn(-tw*.45,tw*.45), y0=ty+rn(-th*.35,th*.3), a=rn(0,6.28), l=rn(8,16); fxBoltP(c,x0,y0,x0+Math.cos(a)*l,y0+Math.sin(a)*l,3,3,2,THC); } if(Math.random()<.6) X.star(tx+rn(-tw*.5,tw*.5),ty-rn(0,th*.55),2,'#fff6a0'); } }; } });
/* ---------- 暗影球：暗影往手边聚 → 凝成一颗黑色暗影球（紫色边）→ 拖着紫色暗焰飞过去 → 命中紫色爆发 → 暗影侵蚀、骷髅鬼影往上飘 ---------- */
const SHP=['#12061e','#3a1260','#7a2fc0','#c47aff','#f2dcff'];
const fxSBall=(X,x,y,r,t)=>{ const c=X.c; c.disc(x,y,r+2,'#7a2fc0'); c.disc(x,y,r+1,'#c47aff'); c.disc(x,y,r,'#12061e'); c.disc(x-r*.15,y-r*.15,r*.7,'#1c0a2c');   /* 暗影球：黑芯 + 亮紫边 + 里面转着的暗纹 */
  for(let i=0;i<6;i++){ const a=t/90+i*1.05, rr=r*.55; c.px(x+Math.cos(a)*rr,y+Math.sin(a)*rr,2,i%2?'#5a2c86':'#3a1260'); } c.px(x-r*.4,y-r*.45,2,'#c47aff'); };
const fxAnYingQiu=fxBeam8({pal:SHP,noOrb:true,
  bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.9,'#12061e'); X.c.disc(x,y,s*.6,'#7a2fc0'); X.c.px(x,y,2,'#c47aff'); },
  gather:(X,t,p)=>{ const bx=X.fx+X.ux*10, by=X.fy+X.uy*10; for(let k=0;k<3;k++) fxArcP(X.c,bx,by,22-p*8,.85,t/110+k*2.1,1.6,4,.95,SHP); if(p>.3) fxSBall(X,bx,by,2+p*6,t); },
  charge:(X,t,p)=>{ const bx=X.fx+X.ux*12, by=X.fy+X.uy*12; for(let k=0;k<2;k++) fxArcP(X.c,bx,by,15,.9,t/70+k*3.1,2.2,3,.9,SHP); fxSBall(X,bx,by,8+p*3,t); if(p>.4) fxSkull(X.c,bx-X.ux*14,by-20-p*6,.8,p); },   /* ③ 凝聚暗影球，一只小骷髅从后面冒出来 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(len-tail<2||tail>=BL-2) return; const d0=12+(BL-12)*(len/BL), x=fx+ux*d0, y=fy+uy*d0;   /* ④ 暗影球拖着紫色暗焰飞过去 */
    for(let k=14;k>=1;k--){ const d=d0-k*4; if(d<12) continue; const o=Math.sin(d*.25-t/40)*(2+k*.3), r=Math.max(1,10-k*.6); c.disc(fx+ux*d+nx*o,fy+uy*d+ny*o,r+1,'#12061e'); c.disc(fx+ux*d+nx*o,fy+uy*d+ny*o,r,k%3?'#3a1260':'#7a2fc0'); if(k<6) c.px(fx+ux*d+nx*(o+r*.6),fy+uy*d+ny*(o+r*.6),2,'#c47aff'); }
    if(t<900) fxSBall(X,x,y,11,t); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, wisp=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.1+rn(-2,2),h:rn(th*.3,th*.6),sd:rn(0,6)})), gh=Array.from({length:5},(_,i)=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.1,th*.25),d:i*90+rn(0,60),s:rn(.9,1.3)}));
    return t=>{
      if(t<1800){ const gr=Math.min(1,(t-1100)/150)*(t>1500?1-ph(t,1500,1800):1);   /* ⑥ 暗影侵蚀：紫黑暗影从脚下往上冒 */
        wisp.forEach(w=>{ const h=w.h*gr; if(h<4) return; for(let k=0;k<h;k+=2){ const q=k/h, sw=Math.sin(t/110+w.sd+k*.35)*(1+q*3), ww=Math.max(1,6*(1-q*.8)); c.rect(tx+w.ox+sw-(ww+2)/2,base-k-1,ww+2,3,'#12061e'); c.rect(tx+w.ox+sw-ww/2,base-k,ww,2,q<.3?'#c47aff':q<.6?'#7a2fc0':'#3a1260'); } }); }
      if(t<2000) gh.forEach(o=>{ const q=ph(t,1150+o.d,2000); if(q<=0||q>=1) return; fxSkull(c,tx+o.ox+Math.sin(t/160+o.d)*2,ty+o.oy-q*th*.55,o.s,Math.min(1,q*5)*(1-q*q)); });   /* ⑦ 持续伤害：骷髅鬼影往上飘、变透明 */ }; } });
/* ---------- 水炮：水流绕着身体打旋 → 背上的炮口卷起漩涡 → 一道很粗的水柱，两侧水花喷溅 → 命中大水花 → 水柱从脚下冲起 → 泡泡往上冒 ---------- */
const WTP=['#0e2a66','#1f5fc0','#3f9be0','#8fd3ff','#ffffff'];
const fxShuiPao=fxBeam8({pal:WTP,
  bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s*.9,ang),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxWaterArc(X.c,X.fx-X.ux*10,X.fy,30-p*6,.75,t/100+k*2.1,1.6,4,1); },
  charge:(X,t,p)=>{ const c=X.c; [-1,1].forEach((sd,i)=>{ const cx=X.fx-X.ux*(10+i*12), cy=X.fy-26; for(let k=0;k<22;k++){ const a=t/60+k*.35, r=2+k*.42*(.6+p*.4); c.px(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.8,k<6?3:2,k<5?'#ffffff':k<12?'#8fd3ff':'#3f9be0'); } }); },   /* ③ 背上两个炮口卷起漩涡 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,rn,BL}=X;
    [[16,WTP[0]],[13,WTP[1]],[9,WTP[2]],[5,WTP[3]],[2,WTP[4]]].forEach(([w,col],pi)=>{ for(let d=tail;d<=len;d+=1.5){ const q=d/BL, wave=Math.sin(d*.35-t/45)*1.6, ww=w*(.65+q*.5), x=fx+ux*d+nx*wave, y=fy+uy*d+ny*wave; c.px(x,y,ww,(pi===2&&(Math.floor(d/5)+Math.floor(t/80))%2)?WTP[3]:col); } });
    for(let i=0;i<7;i++){ const d=rn(tail,len), q=d/BL, sd=Math.random()<.5?1:-1, o=sd*(7+q*7+rn(0,6)); fxDrop(X,fx+ux*d+nx*o,fy+uy*d+ny*o,rn(1.8,3),Math.atan2(uy+ny*sd*.8,ux+nx*sd*.8)); } },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, col=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.1+rn(-2,2),h:rn(th*.4,th*.8)*(1-Math.abs(i-4)*.06),w:rn(6,10)})),
      bub=Array.from({length:12},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.05,th*.35),r:rn(2,4.5),d:rn(0,450)}));
    return t=>{
      if(t<1550){ const gr=Math.min(1,(t-1100)/120)*(t>1350?1-ph(t,1350,1550):1);   /* ⑥ 水流冲击：一排水柱从脚下冲起来 */
        col.forEach((s,i)=>{ const h=s.h*gr; if(h<3) return; for(let pass=0;pass<2;pass++) for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(s.w*(1-q*.75))), sw=Math.sin(t/70+i*1.3+k*.4)*(1+q*2); if(pass) c.rect(tx+s.ox-ww/2+sw,base-k,ww,2,q>.8?'#ffffff':q>.55?'#c4ecff':q>.25?'#8fd3ff':'#3f9be0'); else c.rect(tx+s.ox-(ww+2)/2+sw,base-k-1,ww+2,3,'#0e2a66'); } fxDrop(X,tx+s.ox+Math.sin(t/70+i)*2,base-h-3,2.2,-Math.PI/2); });   /* 水柱：下宽上窄、左右晃，顶上带一颗水珠 */ if(Math.random()<.8) fxDrop(X,tx+rn(-tw*.5,tw*.5),base-rn(th*.3,th*.8),rn(2,3.2),-Math.PI/2); }
      bub.forEach(b=>{ const q=ph(t,1250+b.d,2050); if(q<=0||q>=1) return; const x=tx+b.ox+Math.sin(t/140+b.d)*2, y=ty+b.oy-q*th*.6; c.ring(x,y,b.r,2,'#3f9be0'); c.ring(x,y,Math.max(1,b.r-1),1,'#c4ecff'); c.px(x-b.r*.4,y-b.r*.4,2,'#ffffff'); }); }; } });   /* ⑦ 持续浸湿：泡泡往上冒 */
FXF[58]=(h,f,t)=>fxRun(h,f,t,2200,fxBingDongGuangShu); FXDUR[58]={hit:1060,total:2350};   /* 冰冻光束 */
FXF[53]=(h,f,t)=>fxRun(h,f,t,2200,fxPenSheHuoYan); FXDUR[53]={hit:1060,total:2350};      /* 喷射火焰 */
FXF[437]=(h,f,t)=>fxRun(h,f,t,2200,fxFeiYeFengBao); FXDUR[437]={hit:1060,total:2350};    /* 飞叶风暴 */
FXF[85]=(h,f,t)=>fxRun(h,f,t,2200,fxShiWanFuTe); FXDUR[85]={hit:1060,total:2350};        /* 十万伏特 */
FXF[247]=(h,f,t)=>fxRun(h,f,t,2200,fxAnYingQiu); FXDUR[247]={hit:1060,total:2350};       /* 暗影球 */
FXF[56]=(h,f,t)=>fxRun(h,f,t,2200,fxShuiPao); FXDUR[56]={hit:1060,total:2350};           /* 水炮 */
/* ---------- 牙 / 爪类招式的画法（Kris 2026-10-28）：巨口从上下两排尖牙张开、猛地咬合；爪痕是三道平行的弧形斩光，从左上往右下划过对手 ---------- */
const fxJaw=(X,x,y,open,C)=>{ const c=X.c, W=Math.max(X.tw,X.th)*.62, gap=W*(.08+open*.42), n=6;   /* C：[描边, 牙龈 / 嘴, 牙, 牙尖亮色] */
  [-1,1].forEach(sd=>{ const by=y+sd*gap, cur=k=>(k*k)*W*.18*sd;
    for(let i=-W;i<=W;i+=2){ const k=i/W, yy=by+cur(k)+sd*4; c.rect(x+i-1,yy-3,3,7,C[0]); }
    for(let i=-W;i<=W;i+=2){ const k=i/W, yy=by+cur(k)+sd*4; c.rect(x+i,yy-2,2,5,C[1]); }
    for(let t=0;t<n;t++){ const k=-.85+t/(n-1)*1.7, tx_=x+k*W, ty_=by+cur(k), h=W*(.36-Math.abs(k)*.12);   /* 每颗牙是一个尖三角，朝嘴里 */
      for(let r=0;r<h;r+=1.5){ const q=r/h, w=Math.max(1,(W/n)*.95*(1-q)); c.rect(tx_-w/2-1,ty_-sd*r-1,w+2,2.5,C[0]); }
      for(let r=0;r<h;r+=1.5){ const q=r/h, w=Math.max(1,(W/n)*.95*(1-q)-1); c.rect(tx_-w/2,ty_-sd*r,w,2,q>.6?C[3]:C[2]); } } }); };
const fxClawSlash=(X,x,y,p,al,C)=>{ if(p<=0) return; const c=X.c, W=Math.max(X.tw,X.th)*.55, n=16;   /* 三道平行的爪痕：从右上斜着划到左下，稍微弯一点，两头尖中间粗；p 从 0 到 1 慢慢划完。C：[描边, 主色, 次色, 亮, 芯] */
  c.g.globalAlpha=al; for(let k=0;k<3;k++){ const o=(k-1)*W*.3, sx=x+W*.5+o, sy=y-W*.8, ex=x-W*.5+o, ey=y+W*.65, mx=(sx+ex)/2+W*.18, my=(sy+ey)/2+W*.1, pts=[];
    for(let i=0;i<=n;i++){ const q=i/n*Math.min(1,p), u=1-q; pts.push([u*u*sx+2*u*q*mx+q*q*ex,u*u*sy+2*u*q*my+q*q*ey,Math.max(1,Math.round(Math.sin(i/n*Math.PI)*(5-Math.abs(k-1))+1))]); }
    for(let pass=0;pass<3;pass++) for(let i=0;i<n;i++){ const [x0,y0,w]=pts[i], [x1,y1]=pts[i+1]; c.line(x0,y0,x1,y1,pass===0?w+2:pass===1?w:Math.max(1,w-2),pass===0?C[0]:pass===1?C[2]:C[4]); } } c.g.globalAlpha=1; };
const DKC=['#1a0812','#4a1424','#8a2a3a','#d84a5a'];   /* 咬碎用的暗红黑晶 */
const fxBiteAfterIce=X=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, sp=Array.from({length:11},(_,i)=>({ox:(i-5)*tw*.09+rn(-2,2),h:(i===5?th*.85:rn(th*.4,th*.7)),w:rn(8,12),lean:(i-5)*.08+rn(-.06,.06)})), fl=Array.from({length:10},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.1,th*.35),s:rn(2.5,4),d:rn(0,300)}));
  return t=>{ if(t<1900){ const grow=Math.min(1,(t-1230)/140), shr=t>1700?1-ph(t,1700,1900):1;   /* ⑥⑦ 冰晶从脚下长起、对手被冻住一会儿 */
      c.g.globalAlpha=.4*shr*grow; X.gd(tx,ty+th*.05,Math.max(tw,th)*.45,'#bfe8ff'); c.g.globalAlpha=1;
      sp.forEach(s=>{ const h=s.h*grow*shr; if(h<2) return; X.gem(tx+s.ox+s.lean*h*.5,base-h/2,h/2,s.w*.5+1,Math.PI/2+s.lean,ICEC); }); }
    if(t>=1700) fl.forEach(f=>{ const q=ph(t,1700+f.d,2200); if(q<=0||q>=1) return; X.gem(tx+f.ox,ty+f.oy-q*20,f.s*1.5*(1-q*.4),f.s*.6,-Math.PI/2,ICEC); }); }; };   /* ⑧ 小冰晶往上飘 */
const fxFlameAfter=(X,knock)=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, fl=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.1+rn(-2,2),h:rn(th*.35,th*.6)*(1-Math.abs(i-4)*.07),w:rn(7,10),sd:rn(0,6)})), em=Array.from({length:12},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.1,th*.35),d:rn(0,400)}));
  const flame=(x,y,h,w,t,sd)=>{ for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(w*(1-q*.85))), sw=Math.sin(t/90+sd+k*.5)*(1.2+q*2.6); c.rect(x-(ww+2)/2+sw,y-k-1,ww+2,3,'#6a1408'); }
    for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(w*(1-q*.85))), sw=Math.sin(t/90+sd+k*.5)*(1.2+q*2.6); c.rect(x-ww/2+sw,y-k,ww,2,q>.7?'#d8401c':q>.4?'#ff8a2a':q>.15?'#ffd34a':'#fff6c8'); } };
  if(knock) X.knock(1380,640,'translateY(-20%) rotate(-8deg)','translateY(-12%) rotate(5deg)');
  return t=>{ if(t<1900){ const gr=Math.min(1,(t-1230)/140)*(t<1550?1:Math.max(0,1-ph(t,1550,1900))); fl.forEach(f=>{ const h=f.h*gr; if(h>2) flame(tx+f.ox,base,h,f.w*(.5+gr*.5),t,f.sd); }); }
    em.forEach(e=>{ const q=ph(t,1350+e.d,2200); if(q<=0||q>=1) return; c.px(tx+e.ox+Math.sin(t/120+e.d)*2,ty+e.oy-q*th*.7,q<.5?3:2,q<.4?'#ffd34a':q<.75?'#ff8a2a':'#d8401c'); }); }; };
/* 冰冻牙：冰晶和冷气绕身 → 冲过去 → 一张冰牙巨口咬下 → 冰晶从脚下长起、对手被冻住 → 小冰晶往上飘 */
const fxBingDongYa=fxPunch8({pal:['#14306e','#2f6fd0','#6fb4f0','#c4f0ff','#ffffff'],
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.6,s*.75,ang,ICEC),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,28-p*6,.75,t/100+k*2.1,1.7,4,.95,['#14306e','#2f6fd0','#6fb4f0','#c4f0ff','#ffffff']); for(let i=0;i<5;i++){ const a=t/150+i*1.25, r=30-p*6; X.gem(X.fx-X.ux*8+Math.cos(a)*r,X.fy+Math.sin(a)*r*.75,3.5,1.6,a,ICEC); } },
  proj:(X,x,y,p,ph)=>{ if(ph==='rush') fxJaw(X,X.hx,X.hy,1-p*p,['#14306e','#6fb4f0','#e2f6ff','#ffffff']); },   /* ④ 冰牙巨口在对手面前张开、越合越快 */
  after:fxBiteAfterIce });
/* 火焰牙：火焰绕身 → 冲过去 → 一张火焰巨口咬下 → 对手身上持续燃烧、被咬得弹起来 → 火星往上飘 */
const fxHuoYanYa=fxPunch8({pal:['#6a1408','#d8401c','#ff8a2a','#ffd34a','#fff6c8'],
  bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.8+1,'#6a1408'); X.c.disc(x,y,s*.8,'#ff8a2a'); X.c.px(x,y,2,'#ffd34a'); },
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,28-p*6,.75,t/100+k*2.1,1.7,4,.95,['#6a1408','#d8401c','#ff8a2a','#ffd34a','#fff6c8']); for(let i=0;i<8;i++){ const a=X.rn(0,6.28), r=X.rn(14,30); X.c.px(X.fx-X.ux*8+Math.cos(a)*r,X.fy+Math.sin(a)*r*.8,2,Math.random()<.5?'#ffd34a':'#ff8a2a'); } },
  proj:(X,x,y,p,ph)=>{ if(ph==='rush') fxJaw(X,X.hx,X.hy,1-p*p,['#6a1408','#d8401c','#ffd34a','#fff6c8']); },
  after:X=>fxFlameAfter(X,true) });
/* 咬碎：暗红黑气绕身 → 冲过去 → 一张暗红巨口狠狠咬碎 → 黑晶碎片飞起、对手被咬得弹起来 → 剩几片黑晶飘落 */
const fxYaoSui=fxPunch8({pal:['#12060c','#4a1424','#8a2a3a','#e85a6a','#ffd8de'],
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.3,s*.95,ang,DKC),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,28-p*6,.75,t/100+k*2.1,1.7,4,.95,['#12060c','#3a0c18','#8a2a3a','#e85a6a','#ffd8de']); },
  proj:(X,x,y,p,ph)=>{ if(ph==='rush') fxJaw(X,X.hx,X.hy,1-p*p,['#12060c','#3a0c18','#f2e6e8','#ff8a9a']); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, sh=Array.from({length:10},()=>({ox:rn(-tw*.4,tw*.4),vx:rn(-1.2,1.2),vy:rn(-3.4,-1.8),s:rn(3.5,6),ang:rn(0,6.28),sp:rn(-.25,.25)})), cut=Array.from({length:5},()=>({ox:rn(-tw*.35,tw*.35),oy:rn(-th*.3,th*.25),l:rn(8,14),a:rn(-.6,.6)}));
    X.knock(1380,640,'translateY(-22%) rotate(-10deg)','translateY(-14%) rotate(6deg)');
    return t=>{ if(t<1650){ const al=1-ph(t,1450,1650); cut.forEach(k=>{ const dx=Math.cos(k.a+.8)*k.l, dy=Math.sin(k.a+.8)*k.l; c.g.globalAlpha=al; c.line(tx+k.ox-dx,ty+k.oy-dy,tx+k.ox+dx,ty+k.oy+dy,4,'#3a0c18'); c.line(tx+k.ox-dx,ty+k.oy-dy,tx+k.ox+dx,ty+k.oy+dy,2,'#e85a6a'); c.g.globalAlpha=1; }); }   /* ⑥ 被咬出几道暗红伤痕 */
      if(t<2150) sh.forEach(r=>{ const k=(t-1230)/80, base=ty+th*.1, x=tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.45; if(y>ty+th*.45) return; X.gem(x,y,r.s,r.s*.75,r.ang+r.sp*k,DKC); }); }; } });   /* ⑦ 黑晶碎片飞起再落下 */
/* 金属爪：银色晶片绕身 → 高速挥爪 → 三道银白爪痕斩过对手 → 金属碎片往上飞、对手被斩得弹起 → 星光 */
const SILP=['#2a3040','#9aa4b8','#d6dcea','#eef2fa','#ffffff'];
const fxJinShuZhua=fxPunch8({pal:['#1c2230','#6a7488','#b8c2d6','#eef2fa','#ffffff'],
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.9,s*.85,ang,METC),
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx-X.ux*6,X.fy,26-p*6,.8,t/100+k*3.1,1.8,4,.95,SILP); if(Math.random()<.6) X.star(X.fx+X.rn(-24,24),X.fy+X.rn(-22,18),2,'#ffffff'); },
  proj:(X,x,y,p,ph)=>{ if(ph==='wind') fxClawSlash(X,x+X.ux*14,y+X.uy*4,p*.5,.6,SILP); if(ph==='rush') fxClawSlash(X,X.hx,X.hy,p,1,SILP); },   /* ③ 身前先划出短短的爪光；④ 爪痕整个斩过对手 */
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, up=Array.from({length:8},()=>({ox:rn(-tw*.45,tw*.45),s:rn(4,6),d:rn(0,250)}));
    X.knock(1380,640,'translateY(-22%) rotate(-10deg)','translateY(-14%) rotate(6deg)');
    return t=>{ if(t<1500) fxClawSlash(X,X.hx,X.hy,1,1-ph(t,1300,1500),SILP);   /* ⑥ 爪痕留一下再淡掉 */
      up.forEach(u=>{ const q=ph(t,1250+u.d,1950); if(q<=0||q>=1) return; const y=ty+th*.35-q*th*.95; X.gem(tx+u.ox,y,u.s*1.8,u.s*.8,-Math.PI/2,METC); c.line(tx+u.ox,y+u.s*2,tx+u.ox,y+u.s*2+10,1,'#d6dcea'); }); }; } });   /* ⑦ 金属碎片带着白线往上飞 */
/* 龙爪：紫色龙气绕身 → 高速突进 → 三道紫色爪痕斩过对手 → 紫色龙气绕着对手转、对手被斩得弹起 → 紫色光点 */
const DRP=['#1a0a3a','#5a2ad0','#8a5aff','#d2b8ff','#ffffff'];
const fxLongZhua=fxPunch8({pal:['#1a0a3a','#4a20a8','#7a4ae8','#c8a8ff','#ffffff'],
  bit:(X,x,y,s,ang)=>{ X.c.line(x-Math.cos(ang)*s*1.6,y-Math.sin(ang)*s*1.6,x+Math.cos(ang)*s*1.6,y+Math.sin(ang)*s*1.6,3,'#5a2ad0'); X.c.line(x-Math.cos(ang)*s,y-Math.sin(ang)*s,x+Math.cos(ang)*s,y+Math.sin(ang)*s,1,'#d2b8ff'); },
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx-X.ux*6,X.fy,26-p*6,.85,t/90+k*3.1,1.9,4,.95,DRP); },
  proj:(X,x,y,p,ph)=>{ if(ph==='wind') fxClawSlash(X,x+X.ux*14,y+X.uy*4,p*.5,.6,DRP); if(ph==='rush') fxClawSlash(X,X.hx,X.hy,p,1,DRP); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, R=Math.max(tw,th)*.55, up=Array.from({length:6},()=>({ox:rn(-tw*.4,tw*.4),d:rn(0,250)}));
    X.knock(1380,640,'translateY(-22%) rotate(-10deg)','translateY(-14%) rotate(6deg)');
    return t=>{ if(t<1500) fxClawSlash(X,X.hx,X.hy,1,1-ph(t,1300,1500),DRP);
      if(t<1800){ const al=t<1600?1:1-ph(t,1600,1800); for(let k=0;k<2;k++) fxArcP(c,tx,ty,R*(1-k*.12),.5+k*.08,t/110+k*3.1,2.2,5-k,al,DRP); }   /* ⑥ 紫色龙气绕着对手转 */
      up.forEach(u=>{ const q=ph(t,1350+u.d,1950); if(q<=0||q>=1) return; const x=tx+u.ox, y=ty+th*.3-q*th; c.line(x,y,x+3,y-14,3,'#5a2ad0'); c.line(x,y,x+3,y-14,1,'#d2b8ff'); }); }; } });   /* ⑦ 紫色斩光往上窜 */
/* 波导弹：蓝金色的波导往手心聚 → 凝成一颗金白色的波导弹，外面套几圈蓝色光环 → 高速发射 → 命中金色爆光 → 碎石飞起、对手被击飞 → 金色光点 */
const AUP=['#0e2a66','#3a8ae0','#ffd84a','#fff3b0','#ffffff'];
const fxABall=(X,x,y,r,t)=>{ const c=X.c; for(let k=0;k<3;k++){ const rr=r+3+k*3+((t/40+k*4)%6); c.ring(x,y,rr,k?1:2,k%2?'#8fd3ff':'#3a8ae0',1); } c.disc(x,y,r+1,'#c9a400'); c.disc(x,y,r,'#ffd84a'); c.disc(x,y,r*.7,'#fff3b0'); c.disc(x,y,r*.38,'#ffffff'); };   /* 波导弹：金白芯 + 一圈圈往外扩的蓝色光环 */
const fxBoDaoDan=fxBeam8({pal:AUP,noOrb:true,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.05,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ const bx=X.fx+X.ux*10, by=X.fy+X.uy*10; for(let k=0;k<3;k++) fxArcP(X.c,bx,by,26-p*10,.85,t/90+k*2.1,1.6,3,.95,['#0e2a66','#3a8ae0','#c9a400','#ffd84a','#ffffff']); if(p>.25) fxABall(X,bx,by,2+p*5,t); },
  charge:(X,t,p)=>{ const bx=X.fx+X.ux*12, by=X.fy+X.uy*12; fxABall(X,bx,by,7+p*3,t); for(let i=-3;i<=3;i++){ const o=i*4, len=X.rn(14,26); X.c.line(bx-X.ux*10+X.nx*o,by-X.uy*10+X.ny*o,bx-X.ux*(10+len)+X.nx*o,by-X.uy*(10+len)+X.ny*o,2,i%2?'#ffd84a':'#8fd3ff'); } },   /* ③ 高速发射：身后拉出速度线 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; const d0=12+(BL-12)*(len/BL), x=fx+ux*d0, y=fy+uy*d0;
    for(let i=-4;i<=4;i++){ const o=i*3.5, l=18+Math.abs(4-Math.abs(i))*6; c.line(x-ux*10+nx*o,y-uy*10+ny*o,x-ux*(10+l)+nx*o,y-uy*(10+l)+ny*o,2,i%2?'#ffd84a':'#8fd3ff'); }
    if(t<900) fxABall(X,x,y,11,t); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, R=Math.max(tw,th)*.5, rk=Array.from({length:10},()=>({ox:rn(-tw*.45,tw*.45),vx:rn(-1.3,1.3),vy:rn(-3.6,-1.8),s:rn(4,7),ang:rn(0,6.28),sp:rn(-.25,.25)}));
    X.knock(1250,640,'translateY(-24%) rotate(-12deg)','translateY(-15%) rotate(6deg)');   /* ⑦ 击飞 */
    return t=>{ if(t<1600){ const q=ph(t,1100,1600); c.g.globalAlpha=1-q; c.ring(tx,ty,R*(.6+q*.7),2,'#ffd84a',.8); c.ring(tx,ty,R*(.45+q*.6),1,'#8fd3ff',.8); c.g.globalAlpha=1;   /* ⑥ 金色光环从对手身上往外扩 */
        for(let i=0;i<4;i++){ const a=rn(0,6.28), r0=R*.3, r1=R*rn(.8,1.2); c.line(tx+Math.cos(a)*r0,ty+Math.sin(a)*r0,tx+Math.cos(a)*r1,ty+Math.sin(a)*r1,2,Math.random()<.5?'#ffd84a':'#fff3b0'); } }
      if(t<2100) rk.forEach(r=>{ const k=(t-1100)/80, base=ty+th*.4, x=tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.5; if(y>base+4) return; X.gem(x,y,r.s,r.s*.8,r.ang+r.sp*k,ROCK); }); }; } });   /* 碎石飞起再落下 */
FXF[423]=(h,f,t)=>fxRun(h,f,t,2250,fxBingDongYa); FXDUR[423]={hit:1210,total:2400};   /* 冰冻牙 */
FXF[424]=(h,f,t)=>fxRun(h,f,t,2250,fxHuoYanYa); FXDUR[424]={hit:1210,total:2400};     /* 火焰牙 */
FXF[242]=(h,f,t)=>fxRun(h,f,t,2250,fxYaoSui); FXDUR[242]={hit:1210,total:2400};       /* 咬碎 */
FXF[232]=(h,f,t)=>fxRun(h,f,t,2250,fxJinShuZhua); FXDUR[232]={hit:1210,total:2400};   /* 金属爪 */
FXF[337]=(h,f,t)=>fxRun(h,f,t,2250,fxLongZhua); FXDUR[337]={hit:1210,total:2400};     /* 龙爪 */
FXF[396]=(h,f,t)=>fxRun(h,f,t,2200,fxBoDaoDan); FXDUR[396]={hit:1060,total:2350};     /* 波导弹 */
/* ---------- 第四批（Kris 2026-10-28）：音速拳、真气拳、吸取拳、增强拳、暗影爪、撕裂爪（拳类骨架）；能量球、破坏光线、气象球（光束骨架）。结尾都不留烟尘 ---------- */
const fxAura=(X,t,p,pal,x,y,n)=>{ const c=X.c; for(let i=0;i<n;i++){ const ox=(i-(n-1)/2)*7, h=(10+((i*37)%9))*(.5+p*.8), sd=i*1.7;   /* 身上冒起的一圈气焰（真气拳、增强拳） */
  for(let pass=0;pass<2;pass++) for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(5*(1-q*.85))), sw=Math.sin(t/80+sd+k*.5)*(1+q*2.4); if(pass) c.rect(x+ox-ww/2+sw,y-k,ww,2,q<.25?pal[3]:q<.6?pal[2]:pal[1]); else c.rect(x+ox-(ww+2)/2+sw,y-k-1,ww+2,3,pal[0]); } } };
const fxRingsOut=(X,t,t0,cols,n)=>{ const c=X.c, R=Math.max(X.tw,X.th)*.55; for(let k=0;k<n;k++){ const q=Math.max(0,Math.min(1,(t-t0-k*150)/450)); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(X.tx,X.ty,R*(.4+q*.9),3-k*.5,cols[k%cols.length],.6); c.g.globalAlpha=1; } } };
const fxRocksUp=X=>{ const {tx,ty,th,tw,rn}=X, rk=Array.from({length:10},()=>({ox:rn(-tw*.45,tw*.45),vx:rn(-1.3,1.3),vy:rn(-3.6,-1.8),s:rn(4,7),ang:rn(0,6.28),sp:rn(-.25,.25)})), base=ty+th*.4;
  return (t,t0)=>rk.forEach(r=>{ const k=(t-t0)/80; if(k<0||t>t0+1000) return; const x=tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.5; if(y<=base+4) X.gem(x,y,r.s,r.s*.8,r.ang+r.sp*k,ROCK); }); };
/* 音速拳：身后拖出几个残影、速度线 → 金白拳光冲过去 → 白金爆光 → 星光 */
const fxYinSuQuan=fxPunch8({pal:['#5a3a10','#c47a2a','#ffb04a','#ffe8a0','#ffffff'],fist:['#3a2410','#c47a2a','#ffd890','#fff3d0','#ffffff'],
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#ffe8a0'),
  gather:(X,t,p)=>{ const c=X.c; for(let k=1;k<=3;k++){ c.g.globalAlpha=.55-k*.12; X.ball(X.fx-X.ux*k*9,X.fy-X.uy*k*9,4); c.g.globalAlpha=1; } for(let i=-4;i<=4;i++){ const o=i*4, len=X.rn(18,40); c.line(X.fx-X.ux*6+X.nx*o,X.fy-X.uy*6+X.ny*o,X.fx-X.ux*(6+len)+X.nx*o,X.fy-X.uy*(6+len)+X.ny*o,2,i%2?'#c4dcff':'#ffffff'); } },   /* 高速突进：残影 + 白蓝速度线 */
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X; return t=>{ if(t<1550) for(let i=0;i<5;i++){ const a=rn(0,6.28), r0=8, r1=rn(18,30); c.line(tx+Math.cos(a)*r0,ty+Math.sin(a)*r0,tx+Math.cos(a)*r1,ty+Math.sin(a)*r1,2,Math.random()<.5?'#ffe8a0':'#ffffff'); } fxRingsOut(X,t,1230,['#ffe8a0','#ffffff'],2); }; } });
/* 真气拳：全身冒红色真气 → 拳头凝成一颗红球 → 全力击出，前面张开一圈红环 → 红白大爆光 → 冲击波 + 碎石、对手被打飞 */
const RDP=['#4a0808','#b81818','#ff4a3a','#ffb0a0','#ffffff'];
const fxZhenQiQuan=fxPunch8({pal:RDP,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.05,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ fxAura(X,t,p,RDP,X.fx-X.ux*10,X.fy+14,7); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge'){ X.ball(X.fx,X.fy,4+p*7); return; } if(ph==='wind'){ X.ball(x,y,10); X.fist(x,y,1.25); return; }
    const c=X.c, n=24; for(let i=0;i<n;i++){ const a=i/n*6.283, r=8+p*10; c.px(x+X.ux*10+X.nx*Math.cos(a)*r*1.4+X.ux*Math.sin(a)*r*.25,y+X.uy*10+X.ny*Math.cos(a)*r*1.4+X.uy*Math.sin(a)*r*.25,2,i%2?'#ff4a3a':'#ffb0a0'); }   /* 拳头前面一圈竖着的红环 */
    X.ball(x,y,12); X.fist(x,y,1.35); },
  after:X=>{ const rk=fxRocksUp(X); X.knock(1360,640,'translateY(-22%) rotate(-10deg)','translateY(-14%) rotate(6deg)'); return t=>{ fxRingsOut(X,t,1230,['#ff4a3a','#ffb0a0','#b81818'],3); rk(t,1230); }; } });
/* 吸取拳：绿色拳光打中 → 绿色光球从对手身上被吸回自己身上 → 自己身边冒绿色十字，回复体力 */
const GRP=['#0c3a10','#2a9a2a','#5ae04a','#c8ffa8','#ffffff'];
const fxXiQuQuan=fxPunch8({pal:GRP,
  bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.7+1,'#0c3a10'); X.c.disc(x,y,s*.7,'#5ae04a'); X.c.px(x,y,2,'#ffffff'); },
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx,X.fy,20-p*5,.8,t/90+k*3.1,1.5,3,.9,GRP); },
  after:X=>{ const {fx,fy,tx,ty,th,tw,ph,rn,c}=X, orbs=Array.from({length:10},(_,i)=>({d:i*45,o:rn(-14,14)})), cr=Array.from({length:8},()=>({ox:rn(-22,22),oy:rn(-26,8),d:rn(0,350)}));
    const cross=(x,y,s,a)=>{ c.g.globalAlpha=a; c.rect(x-s*2-1,y-s*.6-1,s*4+2,s*1.2+2,'#0c3a10'); c.rect(x-s*.6-1,y-s*2-1,s*1.2+2,s*4+2,'#0c3a10'); c.rect(x-s*2,y-s*.6,s*4,s*1.2,'#5ae04a'); c.rect(x-s*.6,y-s*2,s*1.2,s*4,'#5ae04a'); c.rect(x-s*.6,y-s*.6,s*1.2,s*1.2,'#c8ffa8'); c.g.globalAlpha=1; };   /* 回复十字 */
    return t=>{ orbs.forEach(o=>{ const q=ph(t,1230+o.d,1230+o.d+420); if(q<=0||q>=1) return; const e=q*q*(3-2*q), x=tx+(fx-tx)*e+X.nx*o.o*Math.sin(q*3.14), y=ty+(fy-ty)*e-Math.sin(q*3.14)*16; c.disc(x,y,4,'#0c3a10'); c.disc(x,y,3,'#5ae04a'); c.px(x,y,2,'#ffffff'); });   /* ③ 绿光球被吸回自己身上 */
      if(t>=1500&&t<2150){ const q=ph(t,1500,2150); for(let k=0;k<2;k++) fxArcP(c,fx,fy+4,22+k*6,.5,t/90+k*3.1,2.2,3,1-q,GRP); cr.forEach(o=>{ const qq=ph(t,1550+o.d,2150); if(qq>0&&qq<1) cross(fx+o.ox,fy+o.oy-qq*16,1.8,1-qq*qq); }); } }; } });   /* ④ 自己身边绿色气流 + 十字往上飘 */
/* 增强拳：脚下冒起红粉色气焰（攻击提升）→ 强化出拳 → 红粉爆光 → 碎石飞起 */
const PKP=['#4a0a1a','#c81848','#ff4a7a','#ffb8cc','#ffffff'];
const fxZengQiangQuan=fxPunch8({pal:PKP,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.05,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ fxAura(X,t,p,PKP,X.fx-X.ux*10,X.fy+16,9); if(p>.5){ const c=X.c; for(let i=0;i<3;i++){ const x=X.fx-X.ux*10+(i-1)*10, y=X.fy-20-((t/6+i*9)%14); c.rect(x-1,y,3,6,'#ffb8cc'); c.rect(x-3,y+2,7,2,'#ffb8cc'); } } },   /* 往上冒的小箭头：攻击提升 */
  after:X=>{ const rk=fxRocksUp(X); X.knock(1360,600,'translateY(-16%) rotate(-6deg)','translateY(-9%) rotate(4deg)'); return t=>{ fxRingsOut(X,t,1230,['#ff4a7a','#ffb8cc'],2); rk(t,1230); }; } });
/* 暗影爪：黑紫暗影缠身 → 三道紫白爪痕斩过对手 → 暗影从对手脚下冒起、爪痕留一下再淡掉 */
const SHC=['#12061e','#3a1260','#a04adf','#e2c8ff','#ffffff'];
const fxAnYingZhua=fxPunch8({pal:['#12061e','#3a1260','#7a2fc0','#c47aff','#f2dcff'],
  bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.9,'#12061e'); X.c.disc(x,y,s*.6,'#7a2fc0'); X.c.px(x,y,2,'#c47aff'); },
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,28-p*6,.75,t/100+k*2.1,1.7,4,.95,SHC); },
  proj:(X,x,y,p,ph)=>{ if(ph==='wind') fxClawSlash(X,x+X.ux*14,y+X.uy*4,p*.5,.6,SHC); if(ph==='rush') fxClawSlash(X,X.hx,X.hy,p,1,SHC); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, wisp=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.1+rn(-2,2),h:rn(th*.3,th*.6),sd:rn(0,6)}));
    return t=>{ if(t<1500) fxClawSlash(X,X.hx,X.hy,1,1-ph(t,1300,1500),SHC);
      if(t<1850){ const gr=Math.min(1,(t-1230)/150)*(t>1600?1-ph(t,1600,1850):1); wisp.forEach(w=>{ const h=w.h*gr; if(h<4) return; for(let k=0;k<h;k+=2){ const q=k/h, sw=Math.sin(t/110+w.sd+k*.35)*(1+q*3), ww=Math.max(1,6*(1-q*.8)); c.rect(tx+w.ox+sw-(ww+2)/2,base-k-1,ww+2,3,'#12061e'); c.rect(tx+w.ox+sw-ww/2,base-k,ww,2,q<.3?'#c47aff':q<.6?'#7a2fc0':'#3a1260'); } }); } }; } });
/* 撕裂爪：高速突进 → 米白爪痕带红边连续斩过 → 碎石飞起、红色裂痕 → 碎石落下 */
const TRC=['#3a1a10','#c8a070','#f2dcb0','#fff6e0','#ffffff'];
const fxSiLieZhua=fxPunch8({pal:['#3a1a10','#8a5a30','#e0b880','#fff0d0','#ffffff'],
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.05,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ const c=X.c; for(let i=-4;i<=4;i++){ const o=i*4, len=X.rn(14,34); c.line(X.fx-X.ux*6+X.nx*o,X.fy-X.uy*6+X.ny*o,X.fx-X.ux*(6+len)+X.nx*o,X.fy-X.uy*(6+len)+X.ny*o,2,i%2?'#f2dcb0':'#ffffff'); } },
  proj:(X,x,y,p,ph)=>{ if(ph==='wind') fxClawSlash(X,x+X.ux*14,y+X.uy*4,p*.5,.6,TRC); if(ph==='rush'){ fxClawSlash(X,X.hx,X.hy,p,1,TRC); if(p>.5) fxClawSlash(X,X.hx+8,X.hy-4,(p-.5)*2,.85,['#4a0808','#d82a2a','#ff6a5a','#ffb0a0','#ffffff']); } },   /* 连续撕裂：第二轮红色爪痕紧跟着 */
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, rk=fxRocksUp(X), cut=Array.from({length:6},()=>({ox:rn(-tw*.35,tw*.35),oy:rn(-th*.3,th*.25),l:rn(8,14),a:rn(-.6,.6)}));
    X.knock(1380,640,'translateY(-20%) rotate(-9deg)','translateY(-12%) rotate(5deg)');
    return t=>{ if(t<1500){ fxClawSlash(X,X.hx,X.hy,1,1-ph(t,1300,1500),TRC); fxClawSlash(X,X.hx+8,X.hy-4,1,1-ph(t,1300,1500),['#4a0808','#d82a2a','#ff6a5a','#ffb0a0','#ffffff']); }
      if(t<1700){ const al=1-ph(t,1500,1700); cut.forEach(k=>{ const dx=Math.cos(k.a+.8)*k.l, dy=Math.sin(k.a+.8)*k.l; c.g.globalAlpha=al; c.line(tx+k.ox-dx,ty+k.oy-dy,tx+k.ox+dx,ty+k.oy+dy,3,'#4a0808'); c.line(tx+k.ox-dx,ty+k.oy-dy,tx+k.ox+dx,ty+k.oy+dy,1,'#ff6a5a'); c.g.globalAlpha=1; }); }   /* 红色裂痕 */
      rk(t,1230); }; } });
/* 能量球：叶子绕身 → 凝成一颗绿色能量球（外圈叶旋）→ 拖着叶子和绿光飞过去 → 绿色爆光 → 叶旋风绕着对手转 → 叶子飘落 */
const fxGBall=(X,x,y,r,t)=>{ const c=X.c; for(let k=0;k<2;k++) fxArcP(c,x,y,r+5,.9,t/70+k*3.1,1.8,2,.9,LEAFP); c.disc(x,y,r+1,'#0f3a14'); c.disc(x,y,r,'#3fa83a'); c.disc(x,y,r*.75,'#7ad860'); c.disc(x,y,r*.45,'#d8ffb0'); c.disc(x,y,r*.2,'#ffffff'); };
const fxNengLiangQiu=fxBeam8({pal:LEAFP,noOrb:true,
  bit:(X,x,y,s,ang)=>fxLeaf(X,x,y,s*1.1,ang),
  gather:(X,t,p)=>{ for(let i=0;i<8;i++){ const a=t/150+i*.78, r=30-p*8; fxLeaf(X,X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.75,3,a+1.57); } if(p>.35) fxGBall(X,X.fx+X.ux*10,X.fy+X.uy*10,2+p*5,t); },
  charge:(X,t,p)=>{ fxGBall(X,X.fx+X.ux*12,X.fy+X.uy*12,8+p*3,t); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; const d0=12+(BL-12)*(len/BL), x=fx+ux*d0, y=fy+uy*d0;
    for(let i=-3;i<=3;i++){ const o=i*4, l=16+Math.abs(3-Math.abs(i))*7; c.line(x-ux*10+nx*o,y-uy*10+ny*o,x-ux*(10+l)+nx*o,y-uy*(10+l)+ny*o,2,i%2?'#7ad860':'#d8ffb0'); }
    for(let k=1;k<=6;k++) fxLeaf(X,x-ux*k*9+nx*Math.sin(k*2+t/60)*8,y-uy*k*9+ny*Math.sin(k*2+t/60)*8,3,Math.atan2(uy,ux)+k);
    if(t<900) fxGBall(X,x,y,11,t); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, R=Math.max(tw,th)*.55, fall=Array.from({length:10},()=>({ox:rn(-tw*.55,tw*.55),oy:rn(-th*.6,-th*.2),s:rn(3,4.5),d:rn(0,300),sw:rn(0,6)}));
    return t=>{ if(t<1800){ const al=t<1550?1:1-ph(t,1550,1800); for(let k=0;k<3;k++) fxArcP(c,tx,ty,R*(1-k*.12),.45+k*.08,t/110+k*2.1,2.3,5-k,al*(1-k*.15),LEAFP); for(let i=0;i<6;i++){ const a=t/150+i*1.05; if(al>.3) fxLeaf(X,tx+Math.cos(a)*R*1.05,ty+Math.sin(a)*R*.5,3.4,a+1.57); } }
      if(t>=1500) fall.forEach(f=>{ const q=ph(t,1500+f.d,2150); if(q<=0||q>=1) return; c.g.globalAlpha=1-q*q; fxLeaf(X,tx+f.ox+Math.sin(t/160+f.sw)*4,ty+f.oy+q*th*.6,f.s,Math.sin(t/200+f.sw)*.7+.4); c.g.globalAlpha=1; }); }; } });
/* 破坏光线：金白光点往嘴边聚、套上几圈金环 → 一道很粗的白金光束，外面套着金色光环 → 大爆光 → 碎石往上炸、金色光环 → 星光 */
const HYP=['#3a3020','#c9a440','#ffe27a','#fff6d0','#ffffff'];
const fxPoHuaiGuangXian=fxBeam8({pal:HYP,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.1,s*.85,ang,['#14141a','#3a3a44','#5a5a66','#8a8a96']),
  gather:(X,t,p)=>{ const c=X.c; for(let i=0;i<12;i++){ const a=i*.52+t/200, r=32-((t/5+i*8)%28); c.px(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.85,2,i%3?'#ffe27a':'#ffffff'); } },
  charge:(X,t,p)=>{ const c=X.c; for(let k=0;k<3;k++){ const r=10+k*7+p*4; c.g.globalAlpha=.9-k*.2; for(let i=0;i<28;i++){ const a=i/28*6.283; c.px(X.fx+X.ux*6+X.nx*Math.cos(a)*r+X.ux*Math.sin(a)*r*.3,X.fy+X.uy*6+X.ny*Math.cos(a)*r+X.uy*Math.sin(a)*r*.3,2,'#ffe27a'); } c.g.globalAlpha=1; } },   /* 蓄力完成：嘴前几圈竖着的金环 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X, x0=fx+ux*tail, y0=fy+uy*tail, x1=fx+ux*len, y1=fy+uy*len, wob=Math.random()<.5?0:1;
    [[19,HYP[0]],[16,HYP[1]],[12,HYP[2]],[7,HYP[3]],[3,HYP[4]]].forEach(([w,col])=>c.line(x0,y0,x1,y1,w+wob,col));
    for(let k=0;k<3;k++){ const d=((k/3+t/700)%1)*(len-tail)+tail, r=13; for(let i=0;i<26;i++){ const a=i/26*6.283; c.px(fx+ux*d+nx*Math.cos(a)*r+ux*Math.sin(a)*r*.3,fy+uy*d+ny*Math.cos(a)*r+uy*Math.sin(a)*r*.3,2,i%2?'#ffe27a':'#fff6d0'); } }   /* 光束上套着往前滑的金环 */
    for(let i=0;i<6;i++){ const d=X.rn(tail,len), o=X.rn(-12,12); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o,2,'#fff6d0'); } },
  after:X=>{ const rk=Array.from({length:14},()=>({ox:X.rn(-X.tw*.5,X.tw*.5),vx:X.rn(-1.5,1.5),vy:X.rn(-4,-2),s:X.rn(4,7.5),ang:X.rn(0,6.28),sp:X.rn(-.25,.25)})), base=X.ty+X.th*.4;
    X.knock(1150,640,'translateY(-20%) rotate(-8deg)','translateY(-12%) rotate(5deg)');
    return t=>{ fxRingsOut(X,t,1100,['#ffe27a','#fff6d0','#c9a440'],3);   /* ⑥ 强大破坏力：金色冲击波 + 碎石往上炸 */
      rk.forEach(r=>{ const k=(t-1100)/80; if(k<0||t>2100) return; const x=X.tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.5; if(y<=base+4) X.gem(x,y,r.s,r.s*.8,r.ang+r.sp*k,['#14141a','#3a3a44','#5a5a66','#8a8a96']); }); }; } });
/* 气象球：浅灰白云和气流绕着身体往上卷 → 头顶凝出一颗彩虹光球 → 拖着彩虹光尾飞过去 → 彩虹爆光、碎石飞起 → 彩色星光 */
const RBW=['#ff6a6a','#ffb04a','#ffe27a','#7ad860','#7ae0ff','#9a8aff','#ff9ae8'];
const fxRBall=(X,x,y,r,t)=>{ const c=X.c; for(let k=0;k<RBW.length;k++){ const a0=t/120+k*.9; c.ring(x,y,r+2+k*.0,1,RBW[(k+Math.floor(t/80))%RBW.length],1); } c.disc(x,y,r+1,'#c8c8e0'); for(let k=0;k<RBW.length;k++){ const a=t/90+k*.9; c.disc(x+Math.cos(a)*r*.45,y+Math.sin(a)*r*.45,Math.max(1,r*.45),RBW[k]); } c.disc(x,y,r*.5,'#ffffff'); };   /* 彩虹光球：七彩斑块绕着白芯转 */
const CLD=['#5a5a78','#b8b8d0','#e2e2f2','#ffffff','#ffffff'];
const fxQiXiangQiu=fxBeam8({pal:['#3a3a58','#9a9ac8','#e2e2ff','#ffffff','#ffffff'],noOrb:true,
  bit:(X,x,y,s,ang)=>Math.random()<.5?X.gem(x,y,s*1.05,s*.85,ang,ROCK):X.star(x,y,Math.max(1,Math.round(s*.6)),RBW[Math.floor(Math.random()*RBW.length)]),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx,X.fy-6-k*6,26-p*4,.55,t/100+k*2.1,2,4,.9,CLD); for(let i=0;i<4;i++){ const a=t/220+i*1.57; X.gd(X.fx+Math.cos(a)*26,X.fy-14+Math.sin(a)*8,5,'#d8d8ec'); } },   /* ② 吸收气象之力：云和气流往上卷 */
  charge:(X,t,p)=>{ const bx=X.fx, by=X.fy-26-p*6; fxRBall(X,bx,by,5+p*5,t); for(let i=0;i<8;i++){ const a=i*.785+t/150; X.c.line(bx+Math.cos(a)*(12+p*4),by+Math.sin(a)*(12+p*4),bx+Math.cos(a)*(18+p*6),by+Math.sin(a)*(18+p*6),1,'#ffffff'); } },   /* ③ 头顶凝成彩虹光球 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; const q=len/BL, sx=fx, sy=fy-32, x=sx+(X.hx-sx)*q, y=sy+(X.hy-sy)*q-Math.sin(q*3.14)*10;
    for(let k=0;k<RBW.length;k++){ const o=(k-3)*2.2; for(let j=1;j<=8;j++) c.px(x-ux*j*4+nx*o,y-uy*j*4+ny*o+j*1.2,2,RBW[k]); }   /* 彩虹光尾 */
    if(t<900) fxRBall(X,x,y,10,t); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, sp=Array.from({length:14},()=>({ox:rn(-tw*.55,tw*.55),oy:rn(-th*.1,th*.35),d:rn(0,450),k:Math.floor(rn(0,7))})), rk=Array.from({length:10},()=>({ox:rn(-tw*.45,tw*.45),vx:rn(-1.3,1.3),vy:rn(-3.4,-1.8),s:rn(4,6.5),ang:rn(0,6.28),sp:rn(-.25,.25)})), base=ty+th*.4;
    return t=>{ for(let k=0;k<3;k++){ const q=ph(t,1100+k*140,1100+k*140+480); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(tx,ty,Math.max(tw,th)*.55*(.4+q*.9),2,RBW[(k*2)%7],.6); c.g.globalAlpha=1; } }   /* 彩色冲击波 */
      rk.forEach(r=>{ const k=(t-1100)/80; if(k<0||t>2050) return; const x=tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.5; if(y<=base+4) X.gem(x,y,r.s,r.s*.8,r.ang+r.sp*k,ROCK); });
      sp.forEach(s=>{ const q=ph(t,1250+s.d,2100); if(q>0&&q<1) X.star(tx+s.ox,ty+s.oy-q*th*.6,q<.5?2:1,RBW[s.k]); }); }; } });   /* 彩色星光往上飘 */
FXF[183]=(h,f,t)=>fxRun(h,f,t,2250,fxYinSuQuan); FXDUR[183]={hit:1210,total:2400};       /* 音速拳 */
FXF[264]=(h,f,t)=>fxRun(h,f,t,2250,fxZhenQiQuan); FXDUR[264]={hit:1210,total:2400};      /* 真气拳 */
FXF[409]=(h,f,t)=>fxRun(h,f,t,2250,fxXiQuQuan); FXDUR[409]={hit:1210,total:2400};        /* 吸取拳 */
FXF[612]=(h,f,t)=>fxRun(h,f,t,2250,fxZengQiangQuan); FXDUR[612]={hit:1210,total:2400};   /* 增强拳 */
FXF[421]=(h,f,t)=>fxRun(h,f,t,2250,fxAnYingZhua); FXDUR[421]={hit:1210,total:2400};      /* 暗影爪 */
FXF[306]=(h,f,t)=>fxRun(h,f,t,2250,fxSiLieZhua); FXDUR[306]={hit:1210,total:2400};       /* 撕裂爪 */
FXF[412]=(h,f,t)=>fxRun(h,f,t,2200,fxNengLiangQiu); FXDUR[412]={hit:1060,total:2350};    /* 能量球（换掉原来的波动通用特效） */
FXF[63]=(h,f,t)=>fxRun(h,f,t,2200,fxPoHuaiGuangXian); FXDUR[63]={hit:1060,total:2350};   /* 破坏光线（换掉原来的 fxHyper） */
FXF[311]=(h,f,t)=>fxRun(h,f,t,2200,fxQiXiangQiu); FXDUR[311]={hit:1060,total:2350};      /* 气象球（换掉原来的波动通用特效） */
/* 真气弹（格斗，按 Kris 给的 7 格参考图）：② 蓝色波导之力绕身卷起 ③ 手前凝成一颗蓝白真气弹，套着漩涡 ④⑤ 带着蓝色速度线和一圈竖环飞过去 ⑥ 蓝白大爆光、碎石飞起、对手被打飞 ⑦ 剩几缕蓝色波导火焰和星光（不留烟尘） */
const ZQP=['#0a1050','#2a40c8','#5a8aff','#c8dcff','#ffffff'];
const fxZBall=(X,x,y,r,t)=>{ const c=X.c; for(let k=0;k<2;k++) fxArcP(c,x,y,r+5+k*3,.9,t/60+k*3.1,1.9,2,.9,ZQP); c.disc(x,y,r+1,'#0a1050'); c.disc(x,y,r,'#2a40c8'); c.disc(x,y,r*.78,'#5a8aff'); c.disc(x,y,r*.5,'#c8dcff'); c.disc(x,y,r*.25,'#ffffff'); };
const fxZhenQiDan=fxBeam8({pal:ZQP,noOrb:true,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.1,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*6,X.fy,30-p*8,.8,t/90+k*2.1,1.8,4,.95,ZQP); if(p>.3) fxZBall(X,X.fx+X.ux*10,X.fy+X.uy*10,2+p*5,t); if(Math.random()<.5) X.star(X.fx+X.rn(-28,28),X.fy+X.rn(-26,16),1,'#c8dcff'); },
  charge:(X,t,p)=>{ const bx=X.fx+X.ux*12, by=X.fy+X.uy*12; for(let k=0;k<3;k++) X.c.ring(bx,by,12+k*5+((t/30+k*5)%5),1,k%2?'#5a8aff':'#c8dcff',1); fxZBall(X,bx,by,8+p*3,t); },   /* ③ 凝聚真气弹：外面一圈圈漩涡 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; const d0=12+(BL-12)*(len/BL), x=fx+ux*d0, y=fy+uy*d0;
    for(let i=-5;i<=5;i++){ const o=i*3.2, l=20+Math.abs(5-Math.abs(i))*7; c.line(x-ux*8+nx*o,y-uy*8+ny*o,x-ux*(8+l)+nx*o,y-uy*(8+l)+ny*o,i===0?3:2,i%2?'#5a8aff':'#c8dcff'); }   /* 蓝色速度线 */
    const R=15; for(let i=0;i<30;i++){ const a=i/30*6.283; c.px(x+ux*4+nx*Math.cos(a)*R+ux*Math.sin(a)*R*.3,y+uy*4+ny*Math.cos(a)*R+uy*Math.sin(a)*R*.3,2,i%2?'#c8dcff':'#ffffff'); }   /* 球前面一圈竖着的环 */
    if(t<900) fxZBall(X,x,y,11,t); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, rk=Array.from({length:12},()=>({ox:rn(-tw*.5,tw*.5),vx:rn(-1.5,1.5),vy:rn(-3.8,-2),s:rn(4,7),ang:rn(0,6.28),sp:rn(-.25,.25)})),
      wf=Array.from({length:5},(_,i)=>({ox:(i-2)*tw*.18+rn(-3,3),h:rn(th*.3,th*.5),sd:rn(0,6)}));
    X.knock(1150,640,'translateY(-22%) rotate(-10deg)','translateY(-14%) rotate(6deg)');
    return t=>{ fxRingsOut(X,t,1100,['#5a8aff','#c8dcff','#2a40c8'],3);   /* ⑥ 蓝色冲击波 */
      rk.forEach(r=>{ const k=(t-1100)/80; if(k<0||t>2100) return; const x=tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.5; if(y<=base+4) X.gem(x,y,r.s,r.s*.8,r.ang+r.sp*k,ROCK); });   /* 碎石飞起再落下 */
      if(t>=1350&&t<2050){ const gr=Math.min(1,(t-1350)/150)*(t<1800?1:1-ph(t,1800,2050)); wf.forEach(w=>{ const h=w.h*gr; if(h<4) return; for(let pass=0;pass<2;pass++) for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(5*(1-q*.85))), sw=Math.sin(t/90+w.sd+k*.45)*(1+q*3); if(pass) c.rect(tx+w.ox-ww/2+sw,base-k,ww,2,q<.25?'#ffffff':q<.55?'#c8dcff':'#5a8aff'); else c.rect(tx+w.ox-(ww+2)/2+sw,base-k-1,ww+2,3,'#0a1050'); } }); } }; } });   /* ⑦ 几缕蓝色波导火焰 */
FXF[411]=(h,f,t)=>fxRun(h,f,t,2200,fxZhenQiDan); FXDUR[411]={hit:1060,total:2350};   /* 真气弹（换掉原来的波动通用特效） */
/* 波动 / 弹 / 球类招式的属性结尾（Kris 2026-10-28：水之波动、恶之波动这类，结尾做成对应属性）：命中爆光之后，按属性在对手身上接一段 1 秒左右的后续，不留烟尘。t 是招式开始后的毫秒数，950 开始 */
const fxPulseEnd=(c,type)=>{ fxGapless(c); const {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), base=ty+th*.42, T0=950;
  const gem=(x,y,a,b,ang,C)=>{ const ca=Math.cos(ang), sa=Math.sin(ang), m=Math.ceil(Math.max(a,b)); for(let yy=-m;yy<=m;yy++) for(let xx=-m;xx<=m;xx++){ const u=xx*ca+yy*sa, v=-xx*sa+yy*ca, d=Math.abs(u)/a+Math.abs(v)/b; if(d>1) continue; c.rect(Math.round(x)+xx,Math.round(y)+yy,1,1,d>.72?C[0]:v<0?(u>0?C[3]:C[2]):C[1]); } };
  const X={c,gem}, R=Math.max(tw,th)*.55;
  const twk=(col)=>{ const s=Array.from({length:6},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.55,-th*.05),d:rn(0,300)})); return t=>s.forEach(o=>{ const q=ph(t,1650+o.d,2100); if(q>0&&q<1&&Math.floor(t/80)%2) c.star(tx+o.ox,ty+o.oy-q*8,q<.5?2:1,col); }); };
  const ring=(t,col,col2)=>{ const q=ph(t,T0,1500); if(q<=0||q>=1) return; c.g.globalAlpha=1-q; c.ring(tx,ty,R*(.5+q*.8),2,col,.55); c.ring(tx,ty,R*(.35+q*.6),1,col2,.55); c.g.globalAlpha=1; };
  const rise=(n,draw,t0=T0,t1=2050)=>{ const L=Array.from({length:n},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.05,th*.35),d:rn(0,450),s:rn(.8,1.3),sw:rn(0,6)})); return t=>L.forEach(o=>{ const q=ph(t,t0+o.d,t1); if(q>0&&q<1) draw(tx+o.ox+Math.sin(t/140+o.sw)*2,ty+o.oy-q*th*.6,o.s,q); }); };
  const flick=(pal,n)=>{ const F=Array.from({length:n},(_,i)=>({ox:(i-(n-1)/2)*tw*.1+rn(-2,2),h:rn(th*.3,th*.55),w:rn(6,9),sd:rn(0,6)})); return (t,gr)=>F.forEach(f=>{ const h=f.h*gr; if(h<3) return; for(let pass=0;pass<2;pass++) for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(f.w*(1-q*.85))), sw=Math.sin(t/90+f.sd+k*.45)*(1+q*2.6); if(pass) c.rect(tx+f.ox-ww/2+sw,base-k,ww,2,q<.2?pal[4]:q<.45?pal[3]:q<.75?pal[2]:pal[1]); else c.rect(tx+f.ox-(ww+2)/2+sw,base-k-1,ww+2,3,pal[0]); } }); };
  const grow=(t,a,b,c2)=>Math.min(1,(t-a)/140)*(t<b?1:Math.max(0,1-ph(t,b,c2)));
  const E={
    水:(()=>{ const bub=rise(12,(x,y,s,q)=>{ const r=2+s*2; c.ring(x,y,r,2,'#3f9be0'); c.ring(x,y,Math.max(1,r-1),1,'#c4ecff'); c.px(x-r*.4,y-r*.4,2,'#fff'); }), spl=Array.from({length:12},(_,i)=>({ox:(i-5.5)*tw*.08,vy:rn(-3.2,-1.8),vx:(i-5.5)*.12+rn(-.2,.2),s:rn(2,3.4),d:rn(0,120)}));
      return t=>{ ring(t,'#3f9be0','#c4ecff'); spl.forEach(s=>{ const k=(t-T0-s.d)/80; if(k<0) return; const y=base+s.vy*k*3+k*k*.45; if(y>base+2) return; fxDrop(X,tx+s.ox+s.vx*k*3,y,s.s,-Math.PI/2+s.vx*.4); }); bub(t); }; })(),   /* 水花往上溅、泡泡冒起来 */
    恶:(()=>{ const wf=flick(['#0c0618','#2a1850','#5a3a8a','#a04adf','#c8b0e8'],9), sh=Array.from({length:8},()=>({ox:rn(-tw*.45,tw*.45),s:rn(3,5),d:rn(0,300),ang:rn(0,6.28)}));
      return t=>{ wf(t,grow(t,T0,1550,1850)); sh.forEach(o=>{ const q=ph(t,1050+o.d,1950); if(q>0&&q<1) gem(tx+o.ox,ty-th*.55+q*th*.9,o.s*1.3,o.s*.9,o.ang+q*3,['#0c0618','#2a1850','#5a3a8a','#a04adf']); }); }; })(),   /* 黑紫暗影从脚下冒起、暗晶碎片落下 */
    格斗:(()=>{ const rk=Array.from({length:9},()=>({ox:rn(-tw*.4,tw*.4),vx:rn(-1.3,1.3),vy:rn(-3.4,-1.8),s:rn(3.5,6),ang:rn(0,6.28),sp:rn(-.25,.25)}));
      return t=>{ for(let k=0;k<3;k++){ const q=ph(t,T0+k*150,T0+k*150+450); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(tx,ty,R*(.4+q*.9),3-k*.5,k%2?'#ffc84a':'#d86a2a',.6); c.g.globalAlpha=1; } }   /* 一圈圈橙色冲击波往外推 */
        rk.forEach(r=>{ const k=(t-T0)/80, x=tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.5; if(t<2050&&y<=base+4) gem(x,y,r.s,r.s*.8,r.ang+r.sp*k,ROCK); }); }; })(),   /* 碎石飞起再落下 */
    草:(()=>{ const fall=Array.from({length:10},()=>({ox:rn(-tw*.55,tw*.55),oy:rn(-th*.6,-th*.2),s:rn(3,4.5),d:rn(0,300),sw:rn(0,6)}));
      return t=>{ if(t<1650){ const al=t<1450?1:1-ph(t,1450,1650); for(let k=0;k<2;k++) fxArcP(c,tx,ty,R*(1-k*.12),.45+k*.08,t/110+k*3.1,2.2,5-k,al,LEAFP); for(let i=0;i<5;i++){ const a=t/150+i*1.25; if(al>.3) fxLeaf(X,tx+Math.cos(a)*R*1.05,ty+Math.sin(a)*R*.5,3.2,a+1.57); } }   /* 叶旋风绕着对手转 */
        fall.forEach(f=>{ const q=ph(t,1350+f.d,2100); if(q<=0||q>=1) return; c.g.globalAlpha=1-q*q; fxLeaf(X,tx+f.ox+Math.sin(t/160+f.sw)*4,ty+f.oy+q*th*.6,f.s,Math.sin(t/200+f.sw)*.7+.4); c.g.globalAlpha=1; }); }; })(),   /* 叶子飘落 */
    超能力:(()=>{ const sp=rise(10,(x,y,s,q)=>c.star(x,y,q<.5?2:1,Math.random()<.5?'#ff9ae8':'#7ae0ff'));
      return t=>{ for(let k=0;k<3;k++){ const q=((t-T0)/520+k/3)%1; if(t<T0||t>1750) continue; c.g.globalAlpha=(1-q)*(t>1550?1-ph(t,1550,1750):1); c.ring(tx,ty,R*(.3+q*.7),2,k%2?'#ff9ae8':'#d85ac8',.5); c.g.globalAlpha=1; } sp(t); }; })(),   /* 粉色念力圈一圈圈往外扩、粉蓝光点往上飘 */
    一般:(()=>{ const sp=rise(8,(x,y,s,q)=>c.star(x,y,q<.5?2:1,'#ffe27a'));
      return t=>{ for(let k=0;k<2;k++){ const q=ph(t,T0+k*180,T0+k*180+500); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(tx,ty,R*(.4+q*.9),2,k?'#ffe27a':'#f0f2ff',.6); c.g.globalAlpha=1; } } sp(t); }; })(),   /* 白色冲击波 + 金色星光 */
    火:(()=>{ const ff=flick(['#6a1408','#d8401c','#ff8a2a','#ffd34a','#fff6c8'],9), em=rise(12,(x,y,s,q)=>c.px(x,y,q<.5?3:2,q<.4?'#ffd34a':q<.75?'#ff8a2a':'#d8401c'),1050);
      return t=>{ ff(t,grow(t,T0,1500,1900)); em(t); }; })(),   /* 对手脚下着火、火星往上飘 */
    电:(()=>{ const sp=rise(8,(x,y,s,q)=>c.star(x,y,q<.5?2:1,'#fff6a0'),1300);
      return t=>{ if(t>=T0&&t<1750){ const n=Math.max(1,Math.round(5*(1-ph(t,T0,1750)))); for(let i=0;i<n;i++){ const x0=tx+rn(-tw*.45,tw*.45), y0=ty+rn(-th*.4,th*.3), a=rn(0,6.28), l=rn(9,18); fxBoltP(c,x0,y0,x0+Math.cos(a)*l,y0+Math.sin(a)*l,4,4,2,THC); } } sp(t); }; })(),   /* 身上电弧乱窜、电光点往上飘 */
    毒:(()=>{ const bub=rise(12,(x,y,s,q)=>{ const r=2+s*1.8; c.disc(x,y,r+1,'#2a0a40'); c.disc(x,y,r,'#a050d0'); c.px(x-r*.4,y-r*.4,2,'#f0c8ff'); }), dr=Array.from({length:7},()=>({ox:rn(-tw*.4,tw*.4),oy:rn(-th*.3,th*.1),d:rn(0,400)}));
      return t=>{ bub(t); dr.forEach(o=>{ const q=ph(t,T0+o.d,T0+o.d+600); if(q<=0||q>=1) return; const x=tx+o.ox, y=ty+o.oy+q*th*.45; c.disc(x,y,2,'#5a2a88'); c.rect(x-1,y-4,2,3,'#a050d0'); }); }; })()   /* 毒泡泡冒起、毒液往下滴 */
  };
  const f=E[type]||E.一般, tk=twk({水:'#c4ecff',恶:'#c8b0e8',格斗:'#ffc84a',草:'#b8f08a',超能力:'#ff9ae8',火:'#ffd34a',电:'#fff6a0',毒:'#f0c8ff'}[type]||'#ffe27a');
  return t=>{ if(t>=T0){ f(t); tk(t); } }; };
/* 神兽 / 幻兽的专属招式特效先不做（Kris 2026-10-28）：只保留时光咆哮（迪亚卢卡）和亚空裂斩（帕路奇亚）。已经做好的代码留着没删，要用时把编号从这里拿掉就行 */
[795,744,687,805,862,618,545,296,742,721].forEach(i=>{ delete FXF[i]; delete FXDUR[i]; });
/* ---------- 龙系招式（Kris 2026-10-28，按龙系总表重做）：都用紫蓝色的龙之力；接触类用拳类骨架（跟特效一起冲），远程的用光束骨架；结尾不留烟尘。之前被删掉的龙之俯冲 / 龙锤 / 巨龙威能 / 核心惩罚者 / 极巨炮 / 巨剑突击这次按参考图补上 ---------- */
const DGP=['#140838','#3a20b0','#6a5aff','#c8c0ff','#ffffff'];
const fxDRing=(c,x,y,R,ux,uy,nx,ny,w,col,al)=>{ c.g.globalAlpha=al==null?1:al; const n=Math.max(16,Math.round(R*4)); for(let i=0;i<n;i++){ const a=i/n*6.283; c.px(x+nx*Math.cos(a)*R+ux*Math.sin(a)*R*.32,y+ny*Math.cos(a)*R+uy*Math.sin(a)*R*.32,w,col); } c.g.globalAlpha=1; };   /* 竖着的椭圆环（朝飞行方向） */
const fxPillars=(X,t,t0,t1,n,pal)=>{ const {c,tx,ty,th,tw}=X, base=ty+th*.42; if(t<t0||t>t1) return; const q=(t-t0)/(t1-t0), gr=q<.3?q/.3:1-(q-.3)/.7; for(let i=0;i<n;i++){ const ox=(i-(n-1)/2)*tw*.22, h=th*(.6+((i*37)%5)*.12)*gr, w=i%2?3:5; if(h<3) continue; c.rect(tx+ox-w/2-1,base-h,w+2,h,pal[0]); c.rect(tx+ox-w/2,base-h,w,h,pal[2]); c.rect(tx+ox-.5,base-h,1,h,pal[4]); X.star(tx+ox,base-h,2,pal[3]); } };   /* 地上竖起几根光柱 */
const fxGroundRing=(X,t,t0,dur,pal)=>{ const {c,tx,ty,th,tw}=X, base=ty+th*.42, q=(t-t0)/dur; if(q<0||q>1) return; c.g.globalAlpha=1-q; for(let k=0;k<3;k++) c.ring(tx,base,tw*(.25+q*.9)*(1-k*.18),2,k%2?pal[3]:pal[2],.28); c.g.globalAlpha=1; };   /* 地面上的冲击圈 */
/* 龙之波动：嘴前一圈圈紫环往外扩、像波一样推过去，环越来越大 */
const fxLongZhiBoDong=fxBeam8({pal:DGP,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#c8c0ff'),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx,X.fy,26-p*8,.8,t/90+k*2.1,1.7,3,.9,DGP); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,3,'#6a5aff'); c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,1,'#ffffff');
    for(let k=0;k<5;k++){ const d=((k/5+t/600)%1)*BL; if(d<tail||d>len) continue; const R=5+d/BL*16; fxDRing(c,fx+ux*d,fy+uy*d,R,ux,uy,nx,ny,3,'#3a20b0'); fxDRing(c,fx+ux*d,fy+uy*d,R,ux,uy,nx,ny,2,k%2?'#c8c0ff':'#6a5aff'); } },
  after:X=>t=>{ fxRingsOut(X,t,1100,['#6a5aff','#c8c0ff','#3a20b0'],3); } });
/* 龙息：张嘴喷出一股蓝紫色的龙息，越往前越宽、一团团往外翻 */
const fxLongXi=fxBeam8({pal:['#0a1050','#2a40c8','#5a8aff','#c8dcff','#ffffff'],
  bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.8+1,'#0a1050'); X.c.disc(x,y,s*.8,'#5a8aff'); X.c.px(x,y,2,'#ffffff'); },
  gather:(X,t,p)=>{ for(let i=0;i<10;i++){ const a=i*.63+t/200, r=30-((t/5+i*7)%26); X.c.px(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.85,2,i%3?'#5a8aff':'#c8dcff'); } },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let pass=0;pass<4;pass++) for(let d=Math.max(tail,2);d<len;d+=3){ const q=d/BL, r=(2+q*11)*(1+Math.sin(d*.5+t/30)*.15), wob=Math.sin(d*.3-t/40)*q*3, x=fx+ux*d+nx*wob, y=fy+uy*d+ny*wob;
      c.disc(x,y,[r+1,r,r*.65,r*.3][pass],['#0a1050','#2a40c8','#5a8aff','#e8f0ff'][pass]); } },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, em=Array.from({length:14},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.1,th*.35),d:rn(0,400)}));
    return t=>{ fxRingsOut(X,t,1100,['#5a8aff','#c8dcff'],2); em.forEach(e=>{ const q=ph(t,1150+e.d,2050); if(q>0&&q<1) c.px(tx+e.ox+Math.sin(t/120+e.d)*2,ty+e.oy-q*th*.6,q<.5?3:2,q<.4?'#ffffff':'#5a8aff'); }); }; } });
/* 龙卷风：身前卷起三股紫蓝旋风，一股接一股刮过去，最后卷住对手 */
const fxTwist=(c,x,y,h,t,al)=>{ c.g.globalAlpha=al; for(let k=0;k<h;k+=2){ const q=k/h, R=3+q*9, a=t/50+k*.5; c.px(x+Math.cos(a)*R,y-k,3,'#140838'); c.px(x+Math.cos(a)*R,y-k,2,q>.6?'#ffffff':q>.3?'#c8c0ff':'#6a5aff'); c.px(x-Math.cos(a)*R*.6,y-k,1,'#c8c0ff'); } c.g.globalAlpha=1; };
const fxLongJuanFeng=fxBeam8({pal:DGP,noOrb:true,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#c8c0ff'),
  gather:(X,t,p)=>{ fxTwist(X.c,X.fx+X.ux*14,X.fy+12,10+p*20,t,1); },
  charge:(X,t,p)=>{ fxTwist(X.c,X.fx+X.ux*14,X.fy+12,30,t,1); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,BL}=X; for(let k=0;k<3;k++){ const d=len-k*BL*.22; if(d<tail||d<10) continue; fxTwist(c,fx+ux*d,fy+uy*d+14,26+d/BL*14,t+k*90,1-k*.15); } },
  after:X=>{ const {tx,ty,th,ph,c}=X; return t=>{ if(t<1800) fxTwist(c,tx,ty+th*.42,th*.95,t,t<1550?1:1-ph(t,1550,1800)); }; } });
/* 龙箭：嘴前几圈小环，射出一支带尾焰的紫蓝光箭 */
const fxDArrow=(c,x,y,ux,uy,nx,ny,L)=>{ for(let pass=0;pass<2;pass++){ const col=pass?'#c8c0ff':'#140838', w=pass?2:4; c.line(x-ux*L,y-uy*L,x,y,w,col); c.line(x,y,x-ux*7+nx*5,y-uy*7+ny*5,w,col); c.line(x,y,x-ux*7-nx*5,y-uy*7-ny*5,w,col); c.line(x-ux*L,y-uy*L,x-ux*(L+5)+nx*4,y-uy*(L+5)+ny*4,w,col); c.line(x-ux*L,y-uy*L,x-ux*(L+5)-nx*4,y-uy*(L+5)-ny*4,w,col); } c.px(x,y,2,'#ffffff'); };
const fxLongJian=fxBeam8({pal:DGP,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#c8c0ff'),
  charge:(X,t,p)=>{ for(let k=0;k<3;k++) fxDRing(X.c,X.fx+X.ux*(6+k*7),X.fy+X.uy*(6+k*7),4+k*2,X.ux,X.uy,X.nx,X.ny,2,k%2?'#c8c0ff':'#6a5aff'); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; const x=fx+ux*len, y=fy+uy*len; for(let i=-2;i<=2;i++) c.line(x-ux*14+nx*i*3,y-uy*14+ny*i*3,x-ux*(30+Math.abs(i)*4)+nx*i*3,y-uy*(30+Math.abs(i)*4)+ny*i*3,1,i%2?'#6a5aff':'#c8c0ff'); if(t<900) fxDArrow(c,x,y,ux,uy,nx,ny,16); },
  after:X=>t=>fxRingsOut(X,t,1100,['#c8c0ff','#6a5aff'],2) });
/* 鳞射：一大片紫蓝鳞片一波波射过去 */
const SCL=['#140838','#3a20b0','#8a7aff','#e8e4ff'];
const fxLinShe=fxBeam8({pal:DGP,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.4,s*.7,ang,SCL),
  gather:(X,t,p)=>{ for(let i=0;i<8;i++){ const a=t/160+i*.78, r=28-p*8; X.gem(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.75,3,1.5,a,SCL); } },
  beam:(X,t,len,tail)=>{ const {fx,fy,ux,uy,nx,ny,BL}=X, ang=Math.atan2(uy,ux); for(let k=0;k<14;k++){ const d=len-(k%7)*BL*.09-Math.floor(k/7)*BL*.05; if(d<tail||d<8) continue; const o=((k*37)%9-4)*3; X.gem(fx+ux*d+nx*o,fy+uy*d+ny*o,4.5,2,ang,SCL); } },
  after:X=>t=>fxRingsOut(X,t,1100,['#8a7aff','#e8e4ff'],2) });
/* 鳞片噪音：身前一圈圈声波环往外推，越推越大，命中后对手身上嗡嗡震 */
const fxLinPianZaoYin=fxBeam8({pal:DGP,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.3,s*.7,ang,SCL),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) X.c.ring(X.fx,X.fy,8+k*7+((t/40)%7),1,k%2?'#c8c0ff':'#6a5aff',.9); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let k=0;k<8;k++){ const d=((k/8+t/500)%1)*BL; if(d<tail||d>len) continue; const R=6+d/BL*18; for(let j=0;j<2;j++) fxDRing(c,fx+ux*(d+j*3),fy+uy*(d+j*3),R,ux,uy,nx,ny,2,j?'#c8c0ff':'#3a20b0'); } },
  after:X=>{ const {tx,ty,th,tw,c}=X; return t=>{ if(t<1700){ for(let k=0;k<3;k++){ const R=Math.max(tw,th)*(.35+k*.12)+Math.sin(t/30+k)*2; c.g.globalAlpha=t<1500?.9:1-(t-1500)/200; c.ring(tx,ty,R,1,k%2?'#c8c0ff':'#6a5aff',.6); c.g.globalAlpha=1; } } }; } });
/* 流星群：天上落下几颗拖着长尾的紫蓝流星，砸在对手身上 */
const fxLiuXingQun=fxBeam8({pal:DGP,noOrb:true,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.1,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx,X.fy-10,22-p*6,.6,t/90+k*2.1,1.6,3,.9,DGP); X.c.line(X.fx,X.fy-14,X.fx,X.fy-14-p*40,2,'#c8c0ff'); },   /* 往天上射出一道光 */
  beam:(X,t,len,tail)=>{ const {c,tx,ty,th,tw}=X; for(let k=0;k<4;k++){ const st=700+k*90, q=Math.min(1,Math.max(0,(t-st)/260)); if(q<=0||q>=1) continue; const ox=(k-1.5)*tw*.28, sx=X.tx+ox-50, sy=ty-th*1.6, ex=X.tx+ox*.5, ey=ty+th*.1, x=sx+(ex-sx)*q, y=sy+(ey-sy)*q, dx=ex-sx, dy=ey-sy, L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L;
      for(let j=10;j>=0;j--){ const r=Math.max(1,6-j*.5); c.disc(x-ux*j*4,y-uy*j*4,r+1,'#140838'); c.disc(x-ux*j*4,y-uy*j*4,r,j<2?'#ffffff':j<5?'#c8c0ff':'#6a5aff'); } } },
  after:X=>{ const rk=fxRocksUp(X); return t=>{ fxRingsOut(X,t,1050,['#c8c0ff','#6a5aff'],3); rk(t,1050); }; } });
/* 核心惩罚者：嘴前一道细光束穿过几个环，命中时对手身前张开一个大的紫色法阵 */
const fxHeXinChengFa=fxBeam8({pal:DGP,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#c8c0ff'),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx,X.fy,26-p*8,.8,t/90+k*2.1,1.7,3,.9,DGP); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; [[7,'#140838'],[5,'#3a20b0'],[3,'#8a7aff'],[1,'#ffffff']].forEach(([w,col])=>c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,w,col));
    [.15,.4].forEach(f=>{ const d=BL*f; if(d>tail&&d<len) fxDRing(c,fx+ux*d,fy+uy*d,9,ux,uy,nx,ny,2,'#c8c0ff'); }); },
  after:X=>{ const {tx,ty,th,tw,ph,c,ux,uy,nx,ny}=X; return t=>{ if(t<1800){ const al=t<1550?1:1-ph(t,1550,1800), R=Math.max(tw,th)*.5, a0=t/300; c.g.globalAlpha=al;   /* 法阵：两圈环 + 里面转着的星形 */
      fxDRing(c,tx-ux*6,ty-uy*6,R,ux,uy,nx,ny,2,'#6a5aff'); fxDRing(c,tx-ux*6,ty-uy*6,R*.8,ux,uy,nx,ny,1,'#c8c0ff');
      for(let i=0;i<6;i++){ const a=a0+i*1.047, b=a0+(i+2)*1.047; c.line(tx-ux*6+nx*Math.cos(a)*R*.8+ux*Math.sin(a)*R*.26,ty-uy*6+ny*Math.cos(a)*R*.8+uy*Math.sin(a)*R*.26,tx-ux*6+nx*Math.cos(b)*R*.8+ux*Math.sin(b)*R*.26,ty-uy*6+ny*Math.cos(b)*R*.8+uy*Math.sin(b)*R*.26,1,'#c8c0ff'); } c.g.globalAlpha=1; } }; } });
/* 极巨炮：嘴前两三个大环，喷出一道又粗又亮、越往前越宽的紫白光炮 */
const fxJiJuPao=fxBeam8({pal:DGP,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#ffffff'),
  gather:(X,t,p)=>{ for(let i=0;i<12;i++){ const a=i*.52+t/200, r=32-((t/5+i*8)%28); X.c.px(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.85,2,i%3?'#8a7aff':'#ffffff'); } },
  charge:(X,t,p)=>{ for(let k=0;k<3;k++) fxDRing(X.c,X.fx+X.ux*(6+k*8),X.fy+X.uy*(6+k*8),10+k*4+p*3,X.ux,X.uy,X.nx,X.ny,2,k%2?'#c8c0ff':'#6a5aff'); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let pass=0;pass<4;pass++) for(let d=tail;d<=len;d+=2){ const q=d/BL, w=[10,8,5,2][pass]*(1+q*1.2); c.px(fx+ux*d,fy+uy*d,w,['#140838','#3a20b0','#8a7aff','#ffffff'][pass]); }
    for(let k=0;k<3;k++){ const d=12+k*10; if(d<len&&d>tail) fxDRing(c,fx+ux*d,fy+uy*d,12+k*3,ux,uy,nx,ny,2,'#c8c0ff'); } },
  after:X=>{ const rk=fxRocksUp(X); X.knock(1150,640,'translateY(-20%) rotate(-8deg)','translateY(-12%) rotate(5deg)'); return t=>{ fxRingsOut(X,t,1100,['#c8c0ff','#6a5aff','#ffffff'],3); rk(t,1100); }; } });
/* 巨龙威能：身边升起一条发光的紫蓝龙（像素龙头 + 身体），龙冲向对手 */
const DRAGON_PX=["00000000110000000","00000001221100000","00000012222211000","00011122222222110","00122222332222221","01222222332222210","12222222222222100","12222111111221000","01221000000110000","00110000000000000"];
const fxDragonHead=(c,x,y,s,flip,al)=>{ c.g.globalAlpha=al; DRAGON_PX.forEach((row,j)=>[...row].forEach((ch,i)=>{ if(ch==='0') return; const xx=flip?(16-i):i; c.rect(x+(xx-8)*s,y+(j-5)*s,s,s,ch==='1'?'#140838':ch==='3'?'#ffffff':'#6a5aff'); })); c.g.globalAlpha=1; };
const fxJuLongWeiNeng=fxBeam8({pal:DGP,noOrb:true,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#c8c0ff'),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*6,X.fy,30-p*6,.7,t/90+k*2.1,1.8,4,.95,DGP); fxDragonHead(X.c,X.fx-X.ux*4,X.fy-24-p*8,1.6+p,X.ux<0,p); },   /* 身后升起龙头 */
  charge:(X,t,p)=>{ fxDragonHead(X.c,X.fx+X.ux*6,X.fy-30,2.6,X.ux<0,1); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-4) return; const x=fx+ux*len, y=fy-30+(X.hy-(fy-30))*(len/BL);
    for(let k=1;k<=10;k++){ const d=k*5, o=Math.sin(k*.8-t/50)*5, r=Math.max(1,6-k*.4); c.disc(x-ux*d+nx*o,y-uy*d+ny*o,r+1,'#140838'); c.disc(x-ux*d+nx*o,y-uy*d+ny*o,r,k%3?'#3a20b0':'#8a7aff'); }   /* 龙身 */
    if(t<930) fxDragonHead(c,x,y,2.8,ux<0,1); },
  after:X=>{ X.knock(1150,640,'translateY(-20%) rotate(-8deg)','translateY(-12%) rotate(5deg)'); return t=>fxRingsOut(X,t,1100,['#6a5aff','#c8c0ff','#ffffff'],3); } });
/* 上菜：出招者身前冒出一盘水果，飞到对手身上啪地洒开，彩色星光 */
const fxDish=(c,x,y,s)=>{ for(let yy=0;yy<=5*s;yy++){ const w=Math.round(Math.sqrt(Math.max(0,25*s*s-yy*yy))); c.rect(x-w-1,y+yy-1,w*2+2,2,'#3a2410'); c.rect(x-w,y+yy,w*2,1,yy<1?'#ffffff':'#e8e2d0'); }
  [['#e83a3a',-2.5],['#ffb030',0],['#7a3ad8',2.5],['#5ac84a',1.2]].forEach(([col,o],i)=>{ c.disc(x+o*s,y-1.5*s-(i===3?1.5*s:0),1.6*s+1,'#3a2410'); c.disc(x+o*s,y-1.5*s-(i===3?1.5*s:0),1.6*s,col); c.px(x+o*s-s*.5,y-2*s-(i===3?1.5*s:0),2,'#ffffff'); }); };
const fxShangCai=fxBeam8({pal:['#3a2410','#ff9a3a','#ffd34a','#fff3c0','#ffffff'],noOrb:true,
  bit:(X,x,y,s)=>{ const cols=['#e83a3a','#ffb030','#7a3ad8','#5ac84a']; X.c.disc(x,y,s*.7+1,'#3a2410'); X.c.disc(x,y,s*.7,cols[Math.floor(Math.abs(x*7+y))%4]); },
  gather:(X,t,p)=>{ if(Math.random()<.6) X.star(X.fx+X.rn(-24,24),X.fy+X.rn(-26,10),2,'#fff3c0'); fxDish(X.c,X.fx+X.ux*12,X.fy-18,.6+p*.9); },
  charge:(X,t,p)=>{ fxDish(X.c,X.fx+X.ux*12,X.fy-20-p*4,1.5); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,BL}=X; if(tail>=BL-2) return; const q=len/BL, x=fx+ux*12+(X.hx-fx-ux*12)*q, y=fy-24+(X.hy-(fy-24))*q-Math.sin(q*3.14)*18; if(t<900) fxDish(c,x,y,1.5); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, sp=Array.from({length:12},()=>({ox:rn(-tw*.55,tw*.55),oy:rn(-th*.1,th*.35),d:rn(0,450),k:Math.floor(rn(0,4))})); return t=>sp.forEach(s=>{ const q=ph(t,1150+s.d,2100); if(q>0&&q<1) X.star(tx+s.ox,ty+s.oy-q*th*.6,q<.5?2:1,['#ff6a6a','#ffd34a','#c8a0ff','#7ad860'][s.k]); }); } });
/* 随机光：几道不同颜色的光从四面八方射向对手，命中时彩色爆光 */
const RLC=[['#ff4a4a','#ffd0d0'],['#ffb030','#fff0c0'],['#5ac84a','#d8ffb0'],['#3a9aff','#d0ecff'],['#b44aff','#f0d8ff'],['#ff7ae0','#ffe0f8']];
const fxSuiJiGuang=fxBeam8({pal:['#3a2a58','#9a6aff','#ffd34a','#ffffff','#ffffff'],
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),RLC[Math.floor(Math.abs(x+y))%6][0]),
  gather:(X,t,p)=>{ for(let i=0;i<6;i++){ const a=i*1.047+t/200, r=26-p*8; X.c.disc(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.85,2,RLC[i][0]); } },
  beam:(X,t,len,tail)=>{ const {c,hx,hy,BL}=X, q=len/BL, tq=tail/BL; for(let k=0;k<6;k++){ const a=k*1.047+.5, R=70, sx=hx+Math.cos(a)*R*1.4, sy=hy+Math.sin(a)*R*.8, x0=sx+(hx-sx)*tq, y0=sy+(hy-sy)*tq, x1=sx+(hx-sx)*q, y1=sy+(hy-sy)*q; c.line(x0,y0,x1,y1,5,RLC[k][0]); c.line(x0,y0,x1,y1,2,RLC[k][1]); } },
  after:X=>t=>{ for(let k=0;k<3;k++){ const q=Math.max(0,Math.min(1,(t-1100-k*140)/480)); if(q>0&&q<1){ X.c.g.globalAlpha=1-q; X.c.ring(X.tx,X.ty,Math.max(X.tw,X.th)*.55*(.4+q*.9),2,RLC[k*2][0],.6); X.c.g.globalAlpha=1; } } } });
/* ---- 接触类（跟特效一起冲）---- */
/* 龙之俯冲：全身裹着紫蓝龙气冲下去，命中后地上竖起光柱 */
const fxLongZhiFuChong=fxPunch8({pal:DGP,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#c8c0ff'),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,30-p*6,.7,t/90+k*2.1,1.8,4,.95,DGP); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, R=ph==='rush'?14:10; for(let k=0;k<3;k++) fxArcP(c,x,y,R+k*4,.7,t/60+k*2.1,2.4,4,1,DGP); c.disc(x,y,R*.6,'#c8c0ff'); c.disc(x,y,R*.3,'#ffffff');   /* 一团包着身体的龙气 */
    if(ph==='rush') for(let i=-3;i<=3;i++) c.line(x-X.ux*12+X.nx*i*4,y-X.uy*12+X.ny*i*4,x-X.ux*(30+Math.abs(i)*5)+X.nx*i*4,y-X.uy*(30+Math.abs(i)*5)+X.ny*i*4,2,i%2?'#6a5aff':'#c8c0ff'); },
  after:X=>{ X.knock(1380,640,'translateY(-20%) rotate(-9deg)','translateY(-12%) rotate(5deg)'); return t=>{ fxPillars(X,t,1230,1800,5,DGP); fxGroundRing(X,t,1230,500,DGP); }; } });
/* 龙锤：高高跳起、抡着一团龙气砸下去，地面炸出光柱 */
const fxLongChui=fxPunch8({pal:DGP,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.05,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx,X.fy-6,26-p*6,.6,t/90+k*2.1,1.8,4,.95,DGP); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge'){ X.ball(X.fx,X.fy-12-p*10,4+p*6); return; } const c=X.c, yy=ph==='rush'?y-30*(1-p):y-20, r=ph==='rush'?13:10; X.ball(x,yy,r); for(let i=0;i<6;i++) c.line(x+(i-2.5)*4,yy-r,x+(i-2.5)*4,yy-r-14-p*10,2,i%2?'#c8c0ff':'#6a5aff'); },   /* 从上往下砸 */
  after:X=>{ const rk=fxRocksUp(X); X.knock(1380,600,'translateY(10%) scaleY(.85)','translateY(4%) scaleY(.95)'); return t=>{ fxPillars(X,t,1230,1850,6,DGP); fxGroundRing(X,t,1230,550,DGP); rk(t,1230); }; } });
/* 龙尾：甩出一道很大的新月形龙气，扫过对手、把它弹开 */
const fxCrescent=(X,x,y,R,p,al)=>{ const c=X.c, n=22, a0=-1.3, span=2.6*Math.min(1,p); c.g.globalAlpha=al; for(let pass=0;pass<3;pass++) for(let i=0;i<n;i++){ const q=i/n; if(q>Math.min(1,p)) break; const a=a0+q*2.6, w=Math.max(1,Math.round(Math.sin(q*3.14)*8)); const px=x+X.ux*Math.cos(a)*R*.5+X.nx*Math.sin(a)*R, py=y+X.uy*Math.cos(a)*R*.5+X.ny*Math.sin(a)*R; c.px(px,py,pass===0?w+2:pass===1?w:Math.max(1,w-3),pass===0?'#140838':pass===1?'#8a7aff':'#ffffff'); } c.g.globalAlpha=1; };   /* 新月：中间粗两头尖的弧 */
const fxLongWei=fxPunch8({pal:DGP,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#c8c0ff'),
  gather:(X,t,p)=>{ fxCrescent(X,X.fx-X.ux*10,X.fy,14+p*6,p,.8); },
  proj:(X,x,y,p,ph)=>{ if(ph==='rush') fxCrescent(X,x,y,22,1,1); },
  after:X=>{ X.knock(1380,640,'translateX(18%) rotate(10deg)','translateX(10%) rotate(4deg)'); return t=>{ if(t<1500) fxCrescent(X,X.hx,X.hy,26,1,1-(t-1230)/270); }; } });   /* 被甩开 */
/* 广域破坏：一尾巴扫过地面，地上张开一圈冲击圈、四周竖起光柱 */
const fxGuangYuPoHuai=fxPunch8({pal:DGP,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.05,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx,X.fy+10,26-p*4,.35,t/90+k*3.1,2,3,.9,DGP); },
  proj:(X,x,y,p,ph)=>{ if(ph==='rush') fxCrescent(X,x,y+6,20,1,1); },
  after:X=>t=>{ fxGroundRing(X,t,1230,650,DGP); fxPillars(X,t,1250,1900,7,DGP); } });
/* 二连劈：两道新月斩光一前一后劈下去，每一下对手各闪一次，伤害合起来一次结算 */
const fxChopArc=(X,x,y,p,al,flip)=>{ const c=X.c, W=Math.max(X.tw,X.th)*.55; c.g.globalAlpha=al; for(let pass=0;pass<3;pass++){ const pts=[]; for(let i=0;i<=16;i++){ const q=i/16*Math.min(1,p), a=-1.1+q*2.2; pts.push([x+(flip?-1:1)*Math.sin(a)*W*.45+W*.15*(flip?-1:1),y+Math.cos(a+1.57)*W*-.9,Math.max(1,Math.round(Math.sin(i/16*3.14)*7))]); }
  for(let i=0;i<16;i++){ const [x0,y0,w]=pts[i], [x1,y1]=pts[i+1]; c.line(x0,y0,x1,y1,pass===0?w+2:pass===1?w:Math.max(1,w-3),pass===0?'#140838':pass===1?'#8a7aff':'#ffffff'); } } c.g.globalAlpha=1; };
const fxErLianPi=fxPunch8({pal:DGP,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#c8c0ff'),
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx-X.ux*6,X.fy,26-p*6,.8,t/90+k*3.1,1.8,4,.95,DGP); },
  proj:(X,x,y,p,ph)=>{ if(ph==='rush') fxChopArc(X,X.hx,X.hy,p,1,false); },   /* 第一下 */
  after:X=>{ const {hx,hy,ph,c}=X; return t=>{ if(t<1450) fxChopArc(X,hx,hy,1,1-ph(t,1230,1450),false);
      if(t>=1300&&t<1900){ const p=ph(t,1300,1520); fxChopArc(X,hx,hy,p,t<1700?1:1-ph(t,1700,1900),true);   /* 第二下，反方向 */
        if(t>=1520&&t<1720){ const q=ph(t,1520,1720), k=1-q; c.disc(hx,hy,10*k,'#140838'); c.disc(hx,hy,8*k,'#8a7aff'); c.disc(hx,hy,4*k,'#ffffff'); for(let i=0;i<10;i++){ const a=i*.628, L=(i%2?24:14)*(.5+q); c.line(hx,hy,hx+Math.cos(a)*L,hy+Math.sin(a)*L*.9,2,i%2?'#ffffff':'#c8c0ff'); } } } }; } });
/* 逆鳞：狂暴地连打好几下（几处爆光），最后一个大的紫色爆发 */
const fxNiLin=fxPunch8({pal:DGP,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.3,s*.7,ang,SCL),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,30-p*6,.75,t/80+k*2.1,1.9,4,.95,DGP); if(Math.random()<.5) fxBoltP(X.c,X.fx+X.rn(-20,20),X.fy-24,X.fx+X.rn(-20,20),X.fy-8,3,3,1,['#140838','#6a5aff','#c8c0ff','#ffffff']); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='rush') for(let k=0;k<3;k++){ const st=k/3; if(p<st) continue; const q=Math.min(1,(p-st)*3), bx=X.hx+(k-1)*10, by=X.hy+((k*7)%3-1)*10; X.c.disc(bx,by,(1-q)*8+2,'#8a7aff'); X.c.disc(bx,by,(1-q)*4+1,'#ffffff'); } },   /* 先连打几下 */
  after:X=>{ const rk=fxRocksUp(X); X.knock(1380,640,'translateY(-20%) rotate(-9deg)','translateY(-12%) rotate(5deg)'); return t=>{ fxRingsOut(X,t,1230,['#8a7aff','#c8c0ff','#3a20b0'],3); fxPillars(X,t,1300,1850,4,DGP); rk(t,1230); }; } });
/* 巨剑突击：手上凝出一把很长的发光巨剑，往前一刺，剑尖打中时爆光 */
const DrFxBlade=(X,x,y,L,al)=>{ const {c,ux,uy,nx,ny}=X; c.g.globalAlpha=al; const bx=x-ux*L, by=y-uy*L; for(let pass=0;pass<3;pass++){ const w=[9,7,3][pass], col=['#140838','#8a7aff','#ffffff'][pass]; c.line(bx,by,x-ux*6,y-uy*6,w,col); c.line(x-ux*6+nx*w*.5,y-uy*6+ny*w*.5,x,y,Math.max(1,w-4),col); c.line(x-ux*6-nx*w*.5,y-uy*6-ny*w*.5,x,y,Math.max(1,w-4),col); }
  c.line(bx+nx*9,by+ny*9,bx-nx*9,by-ny*9,4,'#140838'); c.line(bx+nx*8,by+ny*8,bx-nx*8,by-ny*8,2,'#c8c0ff'); c.g.globalAlpha=1; };   /* 剑身 + 护手 */
const fxJuJianTuJi=fxPunch8({pal:DGP,
  bit:(X,x,y,s)=>X.star(x,y,Math.max(1,Math.round(s*.6)),'#ffffff'),
  gather:(X,t,p)=>{ DrFxBlade(X,X.fx+X.ux*10*p,X.fy+X.uy*10*p,10+p*30,p); },
  proj:(X,x,y,p,ph)=>{ if(ph==='charge') return; DrFxBlade(X,x+X.ux*10,y+X.uy*10,40,1); if(ph==='rush') for(let i=-3;i<=3;i++) X.c.line(x-X.ux*34+X.nx*i*4,y-X.uy*34+X.ny*i*4,x-X.ux*(50+Math.abs(i)*5)+X.nx*i*4,y-X.uy*(50+Math.abs(i)*5)+X.ny*i*4,2,i%2?'#6a5aff':'#c8c0ff'); },
  after:X=>{ X.knock(1380,640,'translateX(14%) translateY(-10%) rotate(8deg)','translateX(8%) rotate(3deg)'); return t=>{ fxRingsOut(X,t,1230,['#ffffff','#8a7aff','#c8c0ff'],3); }; } });
Object.assign(FXF,{406:(h,f,t)=>fxRun(h,f,t,2200,fxLongZhiBoDong),225:(h,f,t)=>fxRun(h,f,t,2200,fxLongXi),239:(h,f,t)=>fxRun(h,f,t,2200,fxLongJuanFeng),751:(h,f,t)=>fxRun(h,f,t,2200,fxLongJian),799:(h,f,t)=>fxRun(h,f,t,2200,fxLinShe),691:(h,f,t)=>fxRun(h,f,t,2200,fxLinPianZaoYin),434:(h,f,t)=>fxRun(h,f,t,2200,fxLiuXingQun),687:(h,f,t)=>fxRun(h,f,t,2200,fxHeXinChengFa),744:(h,f,t)=>fxRun(h,f,t,2200,fxJiJuPao),820:(h,f,t)=>fxRun(h,f,t,2200,fxJuLongWeiNeng),856:(h,f,t)=>fxRun(h,f,t,2200,fxShangCai),907:(h,f,t)=>fxRun(h,f,t,2200,fxSuiJiGuang),
  407:(h,f,t)=>fxRun(h,f,t,2250,fxLongZhiFuChong),692:(h,f,t)=>fxRun(h,f,t,2250,fxLongChui),525:(h,f,t)=>fxRun(h,f,t,2250,fxLongWei),784:(h,f,t)=>fxRun(h,f,t,2250,fxGuangYuPoHuai),530:(h,f,t)=>fxRun(h,f,t,2250,fxErLianPi),200:(h,f,t)=>fxRun(h,f,t,2250,fxNiLin),862:(h,f,t)=>fxRun(h,f,t,2250,fxJuJianTuJi)});
[406,225,239,751,799,691,434,687,744,820,856,907].forEach(i=>{ FXDUR[i]={hit:1060,total:2350}; });
[407,692,525,784,200,862].forEach(i=>{ FXDUR[i]={hit:1210,total:2400}; });
FXDUR[530]={hit:1210,total:2450,reach:1210,hold:140,gap:490,own:1};   /* 二连劈：两刀，每刀往前砍一下（Kris 2026-10-29） */   /* 二连劈：第一下 1210 闪一次，第二下 1700 再闪、这时才一起扣血；身体冲过去后停到第二下打完 */
/* ---------- 第五批（Kris 2026-10-28）：愤怒之拳（幽灵拳）、无极光束（远程光束）、龙之舞 / 魂舞烈音爆（自己身上的强化特效，画在出招者自己身上）。结尾都不留烟尘 ---------- */
const FXSELF=new Set([349,775]);   /* 这些招式的特效画在自己身上 */
const fxSelfSprite=c=>{ const host=c.g.canvas.parentNode, h=host.getBoundingClientRect(); if(typeof window.__fxFrom==='boolean'){ const e=host.querySelector(window.__fxFrom?'#bme':'#bfoe'); if(e) return e; } let best=null, bd=1e9; ['#bfoe','#bme'].forEach(s=>{ const e=host.querySelector(s); if(!e) return; const r=e.getBoundingClientRect(), d=Math.abs(r.left-h.left+r.width/2-c.tx*5); if(d<bd){ bd=d; best=e; } }); return best; };
const fxUpArrow=(c,x,y,s,col,lt,al)=>{ c.g.globalAlpha=al; const r=(dx,dy,w,h,cc)=>c.rect(x+dx*s,y+dy*s,w*s,h*s,cc); r(-4,0,9,1,'#140838'); r(-3,-1,7,1,'#140838'); r(-2,-2,5,1,'#140838'); r(-1,-3,3,1,'#140838'); r(-2,1,5,6,'#140838');
  r(-3,0,7,1,col); r(-2,-1,5,1,col); r(-1,-2,3,1,lt); r(-1,1,3,5,col); r(0,1,1,5,lt); c.g.globalAlpha=1; };   /* 像素上箭头：能力提升 */
const fxNote=(c,x,y,s,col,al)=>{ c.g.globalAlpha=al; c.disc(x,y,s*1.4+1,'#140838'); c.disc(x,y,s*1.4,col); c.rect(x+s*1.1,y-s*5,s*.8+1,s*5,'#140838'); c.rect(x+s*1.2,y-s*5,s*.6,s*5,col); c.rect(x+s*1.2,y-s*5,s*2.2,s*.9,col); c.g.globalAlpha=1; };   /* 像素音符 ♪ */
/* 龙之舞：紫蓝色的龙气旋风绕着自己越转越快，小石子被卷起来，最后两侧升起蓝色箭头（攻击、速度提升） */
const fxLongZhiWu=c=>{ fxGapless(c); const {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), base=ty+th*.45, R=Math.max(tw,th)*.55, me=fxSelfSprite(c);
  const rk=Array.from({length:10},()=>({a:rn(0,6.28),r:rn(.7,1.15),y:rn(0,1),s:rn(2,3.5),d:rn(200,700)})), sp=Array.from({length:14},()=>({ox:rn(-tw*.6,tw*.6),oy:rn(-th*.6,th*.3),d:rn(0,1600)}));
  if(me&&me.animate) try{ me.animate([{transform:'none'},{transform:'rotate(-6deg) translateY(-3%)'},{transform:'rotate(6deg)'},{transform:'rotate(-6deg) translateY(-3%)'},{transform:'rotate(4deg)'},{transform:'translateY(-6%) scale(1.04)'},{transform:'none'}],{duration:1500,easing:'ease-in-out'}); }catch(e){}   /* 自己跟着跳一段舞 */
  return t=>{ const sp_=ph(t,100,1300), al=t<1700?1:1-ph(t,1700,2150), n=Math.min(5,1+Math.floor(t/260));
    for(let k=0;k<n;k++){ const yo=(k-2)*th*.16; fxArcP(c,tx,ty+yo,R*(1+(k%2)*.12),.32,t/(110-sp_*60)+k*1.3,2+sp_*1.2,5-(k%2),al*.95,DGP); }   /* 一层层横着的龙气旋风 */
    rk.forEach(r=>{ const q=ph(t,r.d,r.d+900); if(q<=0||q>=1) return; const a=r.a+t/180; X0(c,tx+Math.cos(a)*R*r.r,base-q*th*(.4+r.y*.6)+Math.sin(a)*R*.2,r.s,a); });   /* 石子被卷起来 */
    if(t>=1200){ const q=ph(t,1200,1700); [[-1,1],[1,1],[-.5,.75],[.5,.75]].forEach(([sx,sc],i)=>fxUpArrow(c,tx+sx*tw*.62,base-q*th*.9*sc-i*3,sc*2,'#5a8aff','#d8e8ff',al*Math.min(1,q*3))); }
    sp.forEach(s=>{ const q=ph(t,s.d,s.d+500); if(q>0&&q<1&&Math.floor(t/80)%2) c.star(tx+s.ox,ty+s.oy-q*8,q<.5?2:1,'#c8c0ff'); }); }; };
const X0=(c,x,y,s,ang)=>{ const ca=Math.cos(ang), sa=Math.sin(ang), m=Math.ceil(s*1.2); for(let yy=-m;yy<=m;yy++) for(let xx=-m;xx<=m;xx++){ const u=xx*ca+yy*sa, v=-xx*sa+yy*ca, d=Math.abs(u)/(s*1.2)+Math.abs(v)/s; if(d>1) continue; c.rect(Math.round(x)+xx,Math.round(y)+yy,1,1,d>.7?ROCK[0]:v<0?ROCK[3]:ROCK[1]); } };   /* 小石子 */
/* 魂舞烈音爆：先削掉一点体力（自己闪红）→ 紫色光柱从脚下升起 → 一圈圈五线谱绕着自己转、音符往外飞 → 粉色箭头升起（全能力提升） */
const fxHunWuLieYinBao=c=>{ fxGapless(c); const {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), base=ty+th*.45, R=Math.max(tw,th)*.6, me=fxSelfSprite(c);
  const notes=Array.from({length:12},(_,i)=>({a:i*.52,r:rn(.9,1.3),y:rn(-.5,.3),d:rn(0,500),k:i%3})), sp=Array.from({length:14},()=>({ox:rn(-tw*.6,tw*.6),oy:rn(-th*.6,th*.3),d:rn(400,1700)}));
  if(me&&me.animate) try{ me.animate([{filter:'none'},{filter:'brightness(.6) sepia(1) saturate(6) hue-rotate(-40deg)'},{filter:'none'},{filter:'brightness(.6) sepia(1) saturate(6) hue-rotate(-40deg)'},{filter:'none'}],{duration:420}); setTimeout(()=>{ try{ me.animate([{transform:'none'},{transform:'translateY(-4%) scale(1.03)'},{transform:'none'},{transform:'translateY(-4%) scale(1.03)'},{transform:'none'}],{duration:1100,easing:'ease-in-out'}); }catch(e){} },700); }catch(e){}   /* 先闪红（掉血），然后跟着节奏起伏 */
  const staff=(yy,R2,ry,a0,al)=>{ const n=30, span=3.8, P=l=>Array.from({length:n+1},(_,i)=>{ const a=a0+i/n*span; return [tx+Math.cos(a)*R2, yy+Math.sin(a)*R2*ry+(l-2)*3]; });   /* 五线谱：一段弧形谱带绕着身体转（不是整圈），半透明深色底 + 五条细线 */
    const mid=P(2); c.g.globalAlpha=al*.45; for(let i=0;i<n;i++) c.line(mid[i][0],mid[i][1],mid[i+1][0],mid[i+1][1],16,'#2a1060'); c.g.globalAlpha=al;
    for(let l=0;l<5;l++){ const p=P(l); for(let i=0;i<n;i++){ const f=Math.min(1,i/4,(n-i)/4); if(f<.5&&i%2) continue; c.line(p[i][0],p[i][1],p[i+1][0],p[i+1][1],1,l===2?'#ffffff':l%2?'#ff9ae8':'#c8a0ff'); } } c.g.globalAlpha=1; };   /* 五线谱环 */
  return t=>{ const al=t<1750?1:1-ph(t,1750,2200);
    if(t>=250&&t<1600){ const q=ph(t,250,600), fade=t<1350?1:1-ph(t,1350,1600); for(let i=0;i<7;i++){ const ox=(i-3)*tw*.18, h=th*(.8+((i*37)%5)*.12)*q, w=i%2?2:4; c.g.globalAlpha=fade*.85; c.rect(tx+ox-w/2-1,base-h,w+2,h,'#140838'); c.rect(tx+ox-w/2,base-h,w,h,i%2?'#c8a0ff':'#8a5aff'); c.rect(tx+ox-.5,base-h,1,h,'#ffffff'); c.g.globalAlpha=1; } }   /* 紫色光柱 */
    if(t>=600){ const g=ph(t,600,900); staff(ty-th*.15,R*g,.35,t/260,al); staff(ty+th*.2,R*1.1*g,.3,-t/300+1,al*.85);
      notes.forEach(n=>{ const q=ph(t,700+n.d,1800); if(q<=0||q>=1) return; const a=n.a+t/320, rr=R*n.r*(1+q*.4); fxNote(c,tx+Math.cos(a)*rr,ty+n.y*th+Math.sin(a)*rr*.35-q*10,2.2,['#ff9ae8','#c8a0ff','#8fb8ff'][n.k],al*Math.min(1,q*4)); }); }
    if(t>=1300){ const q=ph(t,1300,1800); [[-1,1],[1,1],[-.55,.8],[.55,.8],[0,1.15]].forEach(([sx,sc],i)=>fxUpArrow(c,tx+sx*tw*.62,base-q*th*.95*sc-i*2,sc*2,'#ff6ad8','#ffe0f6',al*Math.min(1,q*3))); }
    sp.forEach(s=>{ const q=ph(t,s.d,s.d+500); if(q>0&&q<1&&Math.floor(t/80)%2) c.star(tx+s.ox,ty+s.oy-q*8,q<.5?2:1,'#ffc8f0'); }); }; };
/* 愤怒之拳：身边浮起几只张嘴的怨灵 → 拳头凝出紫黑怨念 → 紫色拳光打过去 → 命中后怨灵从对手身上涌出往上飞、黑紫碎片四散、对手被打飞 */
const fxRageGhost=(c,x,y,s,a,flip)=>{ c.g.globalAlpha=a; c.disc(x,y,5*s+1,'#12061e'); c.disc(x,y,5*s,'#9a5ae8'); c.rect(x-5*s,y,10*s,4*s,'#9a5ae8'); for(let i=0;i<3;i++) c.rect(x-5*s+i*3.4*s,y+4*s,2*s,2*s,'#9a5ae8');   /* 怨灵：圆头 + 波浪下摆 */
  c.rect(x-3*s,y-2.4*s,2*s,1.6*s,'#12061e'); c.rect(x+1*s,y-2.4*s,2*s,1.6*s,'#12061e'); c.rect(x-2.6*s,y,5.2*s,3*s,'#12061e'); for(let i=0;i<3;i++){ c.rect(x-2.4*s+i*1.7*s,y,1*s,1*s,'#ffffff'); c.rect(x-1.6*s+i*1.7*s,y+2*s,1*s,1*s,'#ffffff'); } c.g.globalAlpha=1; };   /* 生气的眼睛 + 大嘴尖牙 */
const VDC=['#0c0418','#2a1048','#6a3aa8','#b07aff'];
const fxFenNuZhiQuan=fxPunch8({pal:['#12061e','#4a1a8a','#9a4ae8','#e0b8ff','#ffffff'],fist:['#0a0412','#2a1048','#5a2c96','#9a5ae8','#e0b8ff'],
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.3,s*.85,ang,VDC),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,28-p*6,.75,t/90+k*2.1,1.7,4,.95,SHC); for(let i=0;i<3;i++){ const a=t/300+i*2.1; fxRageGhost(X.c,X.fx-X.ux*10+Math.cos(a)*30,X.fy-12+Math.sin(a)*14,.8,Math.min(1,p*2),i%2); } },   /* 身边绕着怨灵 */
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, gh=Array.from({length:6},(_,i)=>({ox:rn(-tw*.6,tw*.6),oy:rn(-th*.1,th*.3),d:i*70+rn(0,40),s:rn(.9,1.4)})), sh=Array.from({length:12},()=>({ox:rn(-tw*.4,tw*.4),vx:rn(-1.4,1.4),vy:rn(-3.6,-1.8),s:rn(3.5,6),ang:rn(0,6.28),sp:rn(-.25,.25)})), base=ty+th*.4;
    X.knock(1380,640,'translateY(-22%) rotate(-10deg)','translateY(-14%) rotate(6deg)'); RtFxQuake(c,6,380);
    return t=>{ fxRingsOut(X,t,1230,['#9a4ae8','#e0b8ff','#4a1a8a'],3);
      gh.forEach(o=>{ const q=ph(t,1250+o.d,2100); if(q>0&&q<1) fxRageGhost(c,tx+o.ox+Math.sin(t/140+o.d)*3,ty+o.oy-q*th*.8,o.s,Math.min(1,q*5)*(1-q*q),0); });   /* 怨灵往上飞走 */
      sh.forEach(r=>{ const k=(t-1230)/80, x=tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.5; if(t<2150&&y<=base+4) X.gem(x,y,r.s*1.2,r.s*.8,r.ang+r.sp*k,VDC); }); }; } });
/* 无极光束：身边绕起紫色能量和小星系 → 嘴前张开一个黑紫色的空间通道（一圈圈环）→ 一道很粗的粉白光束从通道里射出，带着像素方块流、星球和光环 → 命中大爆光、碎石、对手被打飞 */
const ETP=['#14062e','#5a1ab0','#c050ff','#ffc8ff','#ffffff'];
const fxWuJiGuangShu=fxBeam8({pal:ETP,noOrb:true,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.1,s*.85,ang,VDC),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx,X.fy+4,30-p*6,.45,t/90+k*2.1,2,3,.95,['#14062e','#7a2ae0','#c050ff','#ffc8ff','#ffffff']); X.c.disc(X.fx+X.ux*10,X.fy+X.uy*10,2+p*4,'#ffc8ff'); X.c.disc(X.fx+X.ux*10,X.fy+X.uy*10,1+p*2,'#ffffff'); },
  charge:(X,t,p)=>{ const {c,fx,fy,ux,uy,nx,ny}=X, x=fx+ux*16, y=fy+uy*16, n=48; for(let k=0;k<4;k++){ const R=6+k*5+p*4; for(let i=0;i<n;i++){ const a=i/n*6.283+(k%2?1:-1)*t/200; c.px(x+nx*Math.cos(a)*R+ux*Math.sin(a)*R*.3,y+ny*Math.cos(a)*R+uy*Math.sin(a)*R*.3,k?2:3,k===0?'#ffffff':k%2?'#c050ff':'#5a1ab0'); } } c.disc(x,y,5,'#14062e'); c.px(x,y,2,'#ffc8ff'); },   /* 空间通道 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL,rn}=X; [[24,'#14062e'],[20,'#5a1ab0'],[15,'#c050ff'],[9,'#ffc8ff'],[4,'#ffffff']].forEach(([w,col])=>{ for(let d=Math.max(tail,10);d<=len;d+=2){ const q=d/BL; c.px(fx+ux*d,fy+uy*d,w*(.7+q*.6),col); } if(len>tail+4) c.disc(fx+ux*len,fy+uy*len,w*.6,col); });
    for(let i=0;i<16;i++){ const d=rn(tail,len), o=(Math.random()<.5?1:-1)*rn(12,26)*(.7+d/BL*.6), w=rn(3,8); c.rect(fx+ux*d+nx*o-w/2,fy+uy*d+ny*o-1.5,w,3,Math.random()<.5?'#7a2ae0':'#c050ff'); }   /* 像素方块流 */
    for(let k=0;k<3;k++){ const d=((k/3+t/600)%1)*(len-tail)+tail; if(d<12) continue; fxDRing(c,fx+ux*d,fy+uy*d,16+d/BL*8,ux,uy,nx,ny,2,k%2?'#ffc8ff':'#c050ff'); }
    for(let k=0;k<2;k++){ const d=BL*(.35+k*.3); if(d<tail||d>len) continue; const x=fx+ux*d+nx*(k?-28:30), y=fy+uy*d+ny*(k?-28:30), r=k?5:7; c.disc(x,y,r+1,'#14062e'); c.disc(x,y,r,k?'#5a3aa8':'#3a2a88'); c.rect(x-r,y-1,r*2,1,'#8a6ad8'); c.rect(x-r+1,y+2,r*2-2,1,'#8a6ad8'); } },   /* 光束旁边飘过的星球 */
  after:X=>{ const rk=fxRocksUp(X), {tx,ty,th,tw,ph,c}=X; X.knock(1150,700,'translateY(-24%) rotate(-12deg)','translateY(-15%) rotate(6deg)'); RtFxQuake(c,8,500); setTimeout(()=>RtFxQuake(c,5,380),450);
    return t=>{ fxRingsOut(X,t,1100,['#ffc8ff','#c050ff','#ffffff'],3); rk(t,1100);
      const q=ph(t,1300,2150); if(q>0&&q<1){ const R=7, a0=t/200; c.g.globalAlpha=Math.sin(q*3.14); for(let k=0;k<2;k++) for(let i=0;i<30;i++){ const qq=i/30, a=a0+k*3.14+qq*4, r=R*qq; c.px(tx+tw*.55+Math.cos(a)*r,ty-th*.55+Math.sin(a)*r*.6,2,qq<.3?'#ffffff':'#c050ff'); } c.g.globalAlpha=1; } }; } });   /* 远处一个小星系 */
Object.assign(FXF,{889:(h,f,t)=>fxRun(h,f,t,2250,fxFenNuZhiQuan),795:(h,f,t)=>fxRun(h,f,t,2350,fxWuJiGuangShu),349:(h,f,t)=>fxRun(h,f,t,2150,fxLongZhiWu),775:(h,f,t)=>fxRun(h,f,t,2200,fxHunWuLieYinBao)});
FXDUR[889]={hit:1210,total:2400}; FXDUR[795]={hit:1060,total:2450}; FXDUR[349]={hit:600,total:2250}; FXDUR[775]={hit:400,total:2300};
/* ---------- 火系招式（Kris 2026-10-28，按火系总表）：火花、火焰旋涡、火焰轮、神圣之火、鬼火、喷火、火焰踢、爆炸烈焰、过热、闪焰冲锋。都用橙红火焰色；结尾不留烟尘 ---------- */
const FP=['#6a1408','#d8401c','#ff8a2a','#ffd34a','#fff6c8'];
const fxFireBall=(c,x,y,r,t)=>{ c.disc(x,y,r+1,FP[0]); c.disc(x,y,r,FP[1]); c.disc(x,y,r*.75,FP[2]); c.disc(x,y,r*.45,FP[3]); c.disc(x,y,Math.max(1,r*.2),FP[4]); for(let i=0;i<Math.round(r*.8);i++){ const a=Math.random()*6.28, d=r+Math.random()*3; c.px(x+Math.cos(a)*d,y+Math.sin(a)*d*.9-Math.random()*3,2,Math.random()<.5?FP[2]:FP[3]); } };
const fxEmberBit=(X,x,y,s)=>{ X.c.disc(x,y,s*.8+1,FP[0]); X.c.disc(x,y,s*.8,FP[2]); X.c.px(x,y,2,FP[3]); };
const fxFireGather=(X,t,p)=>{ for(let i=0;i<10;i++){ const a=i*.63+t/200, r=30-((t/5+i*7)%26); X.c.px(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.85,2,i%3?FP[2]:FP[3]); } };
const fxFireRing=(c,x,y,R,ry,a0,al)=>{ for(let k=0;k<3;k++) fxArcP(c,x,y,R*(1-k*.1),ry,a0+k*2.1,2.2,5-k,al,FP); };   /* 一圈火焰旋涡 */
/* 1 火花：嘴边攒一小团火，射出两颗小火球，命中小爆炸，身上冒两簇小火苗 */
const fxHuoHua=fxBeam8({pal:FP,bit:fxEmberBit,gather:fxFireGather,
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; for(let k=0;k<2;k++){ const d=Math.min(len,len-k*BL*.18); if(d<8) continue; const o=(k?-1:1)*5, x=fx+ux*d+nx*o, y=fy+uy*d+ny*o; for(let j=1;j<=5;j++) c.disc(x-ux*j*3,y-uy*j*3,Math.max(1,4-j*.6),j<3?FP[2]:FP[1]); if(t<900||k) fxFireBall(c,x,y,5,t); } },
  after:X=>{ const f=fxFlameAfter(X,false); return t=>f(t+130); } });
/* 2 火焰旋涡：一颗火球飞过去，然后一圈圈火焰旋涡把对手困住、越转越快，持续燃烧 */
const fxHuoYanXuanWo=fxBeam8({pal:FP,bit:fxEmberBit,gather:fxFireGather,
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,BL}=X; if(tail>=BL-2) return; const x=fx+ux*len, y=fy+uy*len; for(let k=0;k<2;k++) fxArcP(c,x,y,9+k*3,.9,t/60+k*3.1,2.4,3,1,FP); if(t<900) fxFireBall(c,x,y,7,t); },
  after:X=>{ const {tx,ty,th,tw,ph,c}=X, R=Math.max(tw,th)*.6; return t=>{ if(t>=1950) return; const al=t<1700?1:1-ph(t,1700,1950), sp=1+ph(t,1100,1700)*1.5;
      for(let k=0;k<3;k++) fxFireRing(c,tx,ty-th*.25+k*th*.25,R*(1-k*.08),.32,t*sp/90+k*1.7,al);   /* 三层横着的火焰旋涡 */
      for(let i=0;i<4;i++) c.px(tx+X.rn(-tw*.5,tw*.5),ty-X.rn(0,th*.6),2,Math.random()<.5?FP[3]:FP[2]); }; } });
/* 3 火焰轮（接触）：全身裹着一圈火焰轮滚过去，撞中后火焰炸开，对手着火 */
const fxHuoYanLun=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ const fh=X.c.fh; fxAura(X,t,p,FP,X.fx,X.fy+fh*.42,9); fxFireRing(X.c,X.fx,X.fy,fh*.45+p*6,.9,t/60,p); fxFireRing(X.c,X.fx,X.fy,fh*.3+p*4,.9,-t/50,p); },   /* 全身裹上火焰轮 */
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, R=ph==='rush'?16:12; fxFireRing(c,x,y,R,.95,t/40,1); fxFireRing(c,x,y,R*.65,.95,-t/40,1); c.disc(x,y,R*.35,FP[3]); c.disc(x,y,R*.18,FP[4]);   /* 火焰轮：两圈反向转的火圈 */
    if(ph==='rush') for(let j=1;j<=6;j++) fxFireBall(c,x-X.ux*j*7,y-X.uy*j*7,Math.max(1,R*.5-j*1.2),t); },
  after:X=>fxFlameAfter(X,true) });
/* 4 神圣之火：身前张开一个金色的神圣准星（圆环 + 十字 + 刻度）→ 一道金橙色的圣火光束射出 → 命中后金色火焰把对手包住 */
const SFP=['#5a2a08','#e88a20','#ffc040','#fff0a0','#ffffff'];
const fxSacredSigil=(c,x,y,R,a0,al)=>{ c.g.globalAlpha=al; c.ring(x,y,R,2,SFP[2],1); c.ring(x,y,R*.72,1,SFP[3],1); c.ring(x,y,R*.4,1,SFP[2],1); for(let i=0;i<4;i++){ const a=a0+i*1.571; c.line(x+Math.cos(a)*R*.15,y+Math.sin(a)*R*.15,x+Math.cos(a)*R*1.12,y+Math.sin(a)*R*1.12,1,SFP[3]); } for(let i=0;i<16;i++){ const a=a0*-1+i/16*6.283; c.px(x+Math.cos(a)*R*.86,y+Math.sin(a)*R*.86,i%4?1:2,SFP[4]); } c.g.globalAlpha=1; };
const fxShenShengZhiHuo=fxBeam8({pal:SFP,bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.8+1,SFP[0]); X.c.disc(x,y,s*.8,SFP[2]); X.c.px(x,y,2,SFP[4]); },
  gather:(X,t,p)=>{ fxSacredSigil(X.c,X.fx+X.ux*10,X.fy+X.uy*10,8+p*16,t/400,p); },
  charge:(X,t,p)=>{ fxSacredSigil(X.c,X.fx+X.ux*12,X.fy+X.uy*12,24,t/300,1); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; [[13,SFP[0]],[10,SFP[1]],[7,SFP[2]],[4,SFP[3]],[2,SFP[4]]].forEach(([w,col])=>c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,w,col)); for(let i=0;i<8;i++){ const d=X.rn(tail,len), o=X.rn(-10,10); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o-X.rn(0,4),2,Math.random()<.5?SFP[3]:SFP[2]); } if(t<1050) fxSacredSigil(c,fx+ux*12,fy+uy*12,24*(1-Math.max(0,(t-900)/150)),t/300,1); },
  after:X=>{ const f=fxFlameAfter(X,false), {tx,ty,th,tw,ph,c}=X; return t=>{ f(t+130); if(t<1600) fxSacredSigil(c,tx,ty,Math.max(tw,th)*.5*(1+ph(t,1100,1600)*.3),t/300,1-ph(t,1100,1600)); }; } });
/* 5 鬼火：几团紫色的怪火（带鬼脸）飘到对手身上，缠着它转，最后对手身上烧起紫色的火（灼伤） */
const GFP=['#1a0630','#6a2ab0','#b060ff','#e8c0ff','#ffffff'];
const fxWisp=(c,x,y,s,t,face)=>{ for(let k=0;k<5;k++){ const q=k/5, w=s*(1-q*.75), sw=Math.sin(t/80+k)*s*.25; c.disc(x+sw,y-k*s*.55,w+1,GFP[0]); } for(let k=0;k<5;k++){ const q=k/5, w=s*(1-q*.75), sw=Math.sin(t/80+k)*s*.25; c.disc(x+sw,y-k*s*.55,w,q<.3?GFP[2]:GFP[3]); } c.disc(x,y,s*.45,GFP[4]);
  if(face){ c.rect(x-s*.45,y-s*.2,Math.max(1,s*.25),Math.max(1,s*.3),GFP[0]); c.rect(x+s*.2,y-s*.2,Math.max(1,s*.25),Math.max(1,s*.3),GFP[0]); c.rect(x-s*.3,y+s*.3,s*.6,Math.max(1,s*.18),GFP[0]); } };   /* 怪火：紫色火苗，有的带鬼脸 */
const fxGuiHuo=fxBeam8({pal:GFP,noOrb:true,bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.7+1,GFP[0]); X.c.disc(x,y,s*.7,GFP[2]); },
  gather:(X,t,p)=>{ for(let i=0;i<3;i++){ const a=t/250+i*2.1; fxWisp(X.c,X.fx+Math.cos(a)*24,X.fy-6+Math.sin(a)*10,3+p*2,t+i*50,i===0); } },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; for(let i=0;i<3;i++){ const q=Math.max(0,Math.min(1,(len/BL)-i*.08)), d=q*BL, o=Math.sin(q*9+i*2)*12; fxWisp(c,fx+ux*d+nx*o,fy+uy*d+ny*o-Math.sin(q*3.14)*14,5,t+i*60,i===0); } },
  after:X=>{ const {tx,ty,th,tw,ph,c}=X, base=ty+th*.42, R=Math.max(tw,th)*.55; return t=>{ if(t>=2000) return; const al=t<1700?1:1-ph(t,1700,2000);
      for(let i=0;i<3;i++){ const a=t/220+i*2.1; c.g.globalAlpha=al; fxWisp(c,tx+Math.cos(a)*R,ty+Math.sin(a)*R*.35,5,t+i*40,i===0); c.g.globalAlpha=1; }   /* 怪火缠着对手转 */
      const gr=Math.min(1,(t-1150)/200)*al; for(let i=0;i<6;i++){ const ox=(i-2.5)*tw*.16, h=th*(.25+((i*37)%5)*.06)*gr; for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(6*(1-q*.85))), sw=Math.sin(t/90+i+k*.45)*(1+q*2.4); c.rect(tx+ox-(ww+2)/2+sw,base-k-1,ww+2,3,GFP[0]); c.rect(tx+ox-ww/2+sw,base-k,ww,2,q<.25?GFP[4]:q<.55?GFP[3]:GFP[2]); } } }; } });   /* 紫色的火（灼伤） */
/* 6 喷火：全身冒起熊熊火焰（越来越旺）→ 张嘴喷出一大股越往前越宽的烈焰 → 对手身上大火燃烧 */
const fxPenHuo=fxBeam8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxAura(X,t,p,FP,X.fx-X.ux*10,X.fy+16,9); },
  charge:(X,t,p)=>{ fxAura(X,t,1,FP,X.fx-X.ux*10,X.fy+16,11); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let pass=0;pass<4;pass++) for(let d=Math.max(tail,2);d<len;d+=2.5){ const q=d/BL, wob=Math.sin(d*.25-t/40)*q*5, r=(4+q*16)*(1+Math.sin(d*.5+t/30)*.15), x=fx+ux*d+nx*wob, y=fy+uy*d+ny*wob;
      c.disc(x,y,[r+1,r,r*.68,r*.36][pass],[FP[0],FP[1],q<.6?FP[2]:'#ff7a1e',q<.35?FP[4]:FP[3]][pass]); } for(let i=0;i<10;i++){ const d=X.rn(tail,len), q=d/BL, o=X.rn(-1,1)*(8+q*20); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o-X.rn(0,5),2,Math.random()<.5?FP[3]:FP[2]); } },
  after:X=>{ const f=fxFlameAfter(X,true); return t=>f(t+130); } });
/* 7 火焰踢（接触）：脚上燃起火焰，带着火焰拖尾踢过去，命中火焰炸开，对手着火 */
/* 像素脚（火焰踢）：鞋底 + 三个脚趾，朝右；s 是放大倍数，flip 让脚朝左（对方出招） */
const fxFoot=(c,x,y,s,flip,F)=>{ const d=flip?-1:1, E=(cx,cy,rx,ry,col)=>{ for(let yy=-ry;yy<=ry;yy++){ const w=Math.floor(rx*Math.sqrt(Math.max(0,1-(yy*yy)/(ry*ry)))); c.rect(x+(cx-w)*s*d-(d<0?(w*2+1)*s:0)+(d<0?0:0),y+(cy+yy)*s,(w*2+1)*s,s,col); } };
  const shape=(o,cols)=>{ E(0,2,5+o,7+o,cols[0]); [[-6,-10,2],[-1.5,-12.5,2],[3,-12,2],[6.5,-9,1.6]].forEach(([tx,ty,r])=>E(tx,ty,Math.round(r+o),Math.round(r+o),cols[1])); };   /* 脚印：一个椭圆脚掌 + 四个脚趾，脚尖朝前 */
  shape(1,[F[0],F[0]]); shape(0,[F[2],F[2]]); E(-1,0,3,4,F[3]); E(-2,-1,1,2,F[4]); [[-6,-10],[-1.5,-12.5],[3,-12]].forEach(([tx,ty])=>E(tx-.5,ty-.5,1,1,F[3])); };
/* 7 火焰踢（接触）：脚上燃起火焰 → 带着火焰的脚踢过去（和火焰拳的拳头一样是像素脚）→ 命中时脚印一闪、火焰炸开 → 对手身上留下燃烧的脚印、着火 */
const FOOTC=['#5a1a08','#c4521c','#ff9a3a','#ffd34a','#fff6c8'];
const fxHuoYanTi=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxAura(X,t,p*.7,FP,X.fx,X.fy+20,4); if(p>.4) fxFoot(X.c,X.fx,X.fy+8,1,X.ux<0,FOOTC); },
  proj:(X,x,y,p,ph,t)=>{ const c=X.c, fl=X.ux<0; if(ph==='charge'){ fxFireBall(c,x,y+8,3+p*3,t); fxFoot(c,x,y+4,1.1,fl,FOOTC); return; }
    if(ph==='rush') for(let j=1;j<=7;j++) fxFireBall(c,x-X.ux*j*6,y+4-X.uy*j*6,Math.max(1,6-j*.7),t);   /* 火焰拖尾 */
    fxFireBall(c,x-X.ux*4,y+6,ph==='rush'?9:6,t); fxFoot(c,x,y+2,ph==='rush'?1.5:1.3,fl,FOOTC); },
  after:X=>{ const f=fxFlameAfter(X,true), {tx,ty,th,ph,c,ux}=X, fl=ux<0;
    return t=>{ if(t<1500){ const q=ph(t,1230,1500); c.g.globalAlpha=1-q*.3; fxFoot(c,tx-ux*4,ty-th*.05,1.5,fl,FOOTC); c.g.globalAlpha=1; }   /* 命中那一刻，脚印一闪 */
      else if(t<1950){ const q=ph(t,1500,1950); c.g.globalAlpha=(1-q)*.8; fxFoot(c,tx,ty-th*.05,1.3,fl,['#3a0a04','#8a2a08','#d8501c','#ff9a2a','#ffd34a']); c.g.globalAlpha=1; }   /* 对手身上留下燃烧的脚印，慢慢消失 */
      f(t); }; } });
/* 8 爆炸烈焰：凝聚一颗巨大的火球 → 火球射出、拖着烈焰 → 命中大爆炸：火柱冲天、碎石飞起、连震两下 */
const fxBaoZhaLieYan=fxBeam8({pal:FP,noOrb:true,bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.1,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ fxFireGather(X,t,p); fxFireBall(X.c,X.fx+X.ux*12,X.fy+X.uy*12,3+p*7,t); },
  charge:(X,t,p)=>{ fxFireBall(X.c,X.fx+X.ux*14,X.fy+X.uy*14,11+p*3,t); fxAura(X,t,1,FP,X.fx-X.ux*8,X.fy+16,7); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,BL}=X; if(tail>=BL-2) return; const d=14+(BL-14)*(len/BL), x=fx+ux*d, y=fy+uy*d; for(let j=1;j<=8;j++) fxFireBall(c,x-ux*j*6,y-uy*j*6,Math.max(1,12-j*1.2),t); if(t<900) fxFireBall(c,x,y,14,t); },
  after:X=>{ const rk=fxRocksUp(X), f=fxFlameAfter(X,true); RtFxQuake(X.c,8,480); setTimeout(()=>RtFxQuake(X.c,5,360),420);
    return t=>{ fxPillars(X,t,1100,1750,6,FP); fxGroundRing(X,t,1100,550,FP); rk(t,1100); f(t+100); }; } });
/* 9 过热：全身冒起火柱、身边升起火焰箭头（全力）→ 射出一道白金色的高温光束 → 命中后对手着火；最后自己身上落下蓝色箭头（特攻大幅降低） */
const fxGuoRe=fxBeam8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxAura(X,t,p,FP,X.fx-X.ux*10,X.fy+16,9); for(let i=0;i<3;i++) fxUpArrow(X.c,X.fx-X.ux*10+(i-1)*14,X.fy-10-((t/4+i*10)%22),1.6,FP[2],FP[4],p); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; [[16,FP[0]],[13,FP[1]],[9,FP[2]],[5,FP[3]],[2,FP[4]]].forEach(([w,col])=>c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,w+(Math.random()<.5?0:1),col)); for(let i=0;i<8;i++){ const d=X.rn(tail,len), o=X.rn(-14,14); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o,2,Math.random()<.5?FP[3]:FP[4]); } },
  after:X=>{ const f=fxFlameAfter(X,false), {fx,fy,ph,c}=X; return t=>{ f(t+130); if(t>=1400&&t<2150){ const q=ph(t,1400,1900), al=t<1950?1:1-ph(t,1950,2150); for(let i=0;i<3;i++){ c.g.globalAlpha=al; const x=fx-X.ux*10+(i-1)*14, y=fy-26+q*28+i*3; c.rect(x-2,y-8,5,8,'#140838'); c.rect(x-1,y-8,3,8,'#5a8aff'); c.rect(x-4,y,9,1,'#140838'); c.rect(x-3,y,7,1,'#5a8aff'); c.rect(x-2,y+1,5,1,'#5a8aff'); c.rect(x-1,y+2,3,1,'#5a8aff'); c.g.globalAlpha=1; } } }; } });   /* 自己身上落下的蓝色箭头 */
/* 10 闪焰冲锋（接触）：全身燃起烈焰、伏低身体 → 化成一团火焰高速冲过去 → 命中大爆炸、对手被撞飞着火；自己也闪一下（反作用） */
const fxShanYanChongFeng=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxBodyFire(X,t,p,FP); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, R=ph==='rush'?16:11; fxFireRing(c,x,y,R,.8,t/50,1); fxFireBall(c,x,y,R*.7,t); if(ph==='rush') for(let i=-3;i<=3;i++) c.line(x-X.ux*12+X.nx*i*4,y-X.uy*12+X.ny*i*4,x-X.ux*(34+Math.abs(i)*5)+X.nx*i*4,y-X.uy*(34+Math.abs(i)*5)+X.ny*i*4,2,i%2?FP[2]:FP[3]); },
  after:X=>{ const f=fxFlameAfter(X,true), rk=fxRocksUp(X), me=fxSelfSprite({...X.c,tx:X.fx}); RtFxQuake(X.c,7,420);
    setTimeout(()=>{ try{ me&&me.animate&&me.animate([{filter:'none'},{filter:'brightness(1.8) sepia(1) saturate(5) hue-rotate(-20deg)'},{filter:'none'},{filter:'brightness(1.8) sepia(1) saturate(5) hue-rotate(-20deg)'},{filter:'none'}],{duration:360}); }catch(e){} },1500);   /* 自己也受到反作用：闪橙色 */
    return t=>{ fxPillars(X,t,1230,1800,4,FP); rk(t,1230); f(t); }; } });
Object.assign(FXF,{52:(h,f,t)=>fxRun(h,f,t,2200,fxHuoHua),83:(h,f,t)=>fxRun(h,f,t,2200,fxHuoYanXuanWo),221:(h,f,t)=>fxRun(h,f,t,2200,fxShenShengZhiHuo),261:(h,f,t)=>fxRun(h,f,t,2200,fxGuiHuo),284:(h,f,t)=>fxRun(h,f,t,2200,fxPenHuo),307:(h,f,t)=>fxRun(h,f,t,2200,fxBaoZhaLieYan),315:(h,f,t)=>fxRun(h,f,t,2250,fxGuoRe),
  172:(h,f,t)=>fxRun(h,f,t,2250,fxHuoYanLun),299:(h,f,t)=>fxRun(h,f,t,2250,fxHuoYanTi),394:(h,f,t)=>fxRun(h,f,t,2250,fxShanYanChongFeng)});
[52,83,221,261,284,307].forEach(i=>{ FXDUR[i]={hit:1060,total:2350}; }); FXDUR[315]={hit:1060,total:2400}; [172,299,394].forEach(i=>{ FXDUR[i]={hit:1210,total:2400}; });
/* ---------- 火系招式第二批（Kris 2026-10-29，按两张火系总表）：喷烟、熔岩风暴、烈焰溅射、燃尽、炼狱、火焰弹、Ｖ热焰、交错火焰、魔法火焰、火焰鞭、
   陷阱甲壳、惊爆大头、熊熊火爆、火焰球、妒火、大愤慨、闪焰高歌、铠农炮、悔念剑、火焰守护、豁出去；顺便补齐大晴天、热风、蓄能焰袭、烧净、青焰、火之舞。
   像素风，结尾都用火焰收尾（对手身上烧起来、火星往上飘），不留烟尘；接触类自动带冲刺 ---------- */
const fxFlameAfterP=(X,knock,P,delay)=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, d0=delay||0, fl=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.1+rn(-2,2),h:rn(th*.35,th*.6)*(1-Math.abs(i-4)*.07),w:rn(7,10),sd:rn(0,6)})), em=Array.from({length:12},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.1,th*.35),d:rn(0,400)}));
  const flame=(x,y,h,w,t,sd)=>{ for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(w*(1-q*.85))), sw=Math.sin(t/90+sd+k*.5)*(1.2+q*2.6); c.rect(x-(ww+2)/2+sw,y-k-1,ww+2,3,P[0]); }
    for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(w*(1-q*.85))), sw=Math.sin(t/90+sd+k*.5)*(1.2+q*2.6); c.rect(x-ww/2+sw,y-k,ww,2,q>.7?P[1]:q>.4?P[2]:q>.15?P[3]:P[4]); } };
  if(knock) X.knock(1380+d0,640,'translateY(-20%) rotate(-8deg)','translateY(-12%) rotate(5deg)');
  return t=>{ t-=d0; if(t<1900){ const gr=Math.min(1,(t-1230)/140)*(t<1550?1:Math.max(0,1-ph(t,1550,1900))); if(gr>0) fl.forEach(f=>{ const h=f.h*gr; if(h>2) flame(tx+f.ox,base,h,f.w*(.5+gr*.5),t,f.sd); }); }
    em.forEach(e=>{ const q=ph(t,1350+e.d,2200); if(q<=0||q>=1) return; c.px(tx+e.ox+Math.sin(t/120+e.d)*2,ty+e.oy-q*th*.7,q<.5?3:2,q<.4?P[3]:q<.75?P[2]:P[1]); }); }; };
const fxDownArrow=(c,x,y,s,al)=>{ c.g.globalAlpha=al; const r=(dx,dy,w,h,cc)=>c.rect(x+dx*s,y+dy*s,w*s,h*s,cc); r(-2,-7,5,7,'#140838'); r(-4,0,9,1,'#140838'); r(-3,1,7,1,'#140838'); r(-2,2,5,1,'#140838'); r(-1,3,3,1,'#140838');
  r(-1,-6,3,6,'#5a8aff'); r(0,-6,1,6,'#bcd4ff'); r(-3,0,7,1,'#5a8aff'); r(-2,1,5,1,'#5a8aff'); r(-1,2,3,1,'#5a8aff'); c.g.globalAlpha=1; };   /* 像素下箭头：能力降低 */
const fxArrowsOn=(X,t,t0,x,y,down,n)=>{ const {c,ph}=X; if(t<t0||t>t0+750) return; const q=ph(t,t0,t0+500), al=t<t0+550?1:1-ph(t,t0+550,t0+750); for(let i=0;i<(n||3);i++){ const ax=x+(i-((n||3)-1)/2)*13; if(down) fxDownArrow(c,ax,y-24+q*26+i*3,1.4,al); else fxUpArrow(c,ax,y+8-q*26-i*3,1.5,FP[2],FP[4],al); } };
const fxMeFilter=(X,delay,f,dur)=>{ const me=fxSelfSprite({...X.c,tx:X.fx}); setTimeout(()=>{ try{ me&&me.animate&&me.animate([{filter:'none'},{filter:f},{filter:'none'},{filter:f},{filter:'none'}],{duration:dur||360}); }catch(e){} },delay); };
const fxFlameStream=(X,t,len,tail,w0,w1,P)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let pass=0;pass<4;pass++) for(let d=Math.max(tail,2);d<len;d+=2.5){ const q=d/BL, wob=Math.sin(d*.25-t/40)*q*4, r=(w0+q*(w1-w0))*(1+Math.sin(d*.5+t/30)*.15), x=fx+ux*d+nx*wob, y=fy+uy*d+ny*wob;
    c.disc(x,y,[r+1,r,r*.68,r*.36][pass],[P[0],P[1],P[2],q<.35?P[4]:P[3]][pass]); } for(let i=0;i<8;i++){ const d=X.rn(tail,len), q=d/BL, o=X.rn(-1,1)*(6+q*w1); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o-X.rn(0,4),2,Math.random()<.5?P[3]:P[2]); } };
const fxBallP=(c,x,y,r,P)=>{ c.disc(x,y,r+1,P[0]); c.disc(x,y,r,P[1]); c.disc(x,y,r*.75,P[2]); c.disc(x,y,r*.45,P[3]); c.disc(x,y,Math.max(1,r*.2),P[4]); };
const BFP=['#0a1a5a','#1f5ad8','#4aa8ff','#a8e4ff','#ffffff'];   /* 青焰 */
const JFP=['#2a0626','#8a1a5a','#d8406a','#ff9ac0','#fff0f6'];   /* 妒火：紫红 */
const LFP=['#3a0a04','#8a2a08','#d8501c','#ff9a2a','#ffe08a'];   /* 熔岩：深红黑 */
const fxBit=(P)=>(X,x,y,s)=>{ X.c.disc(x,y,s*.8+1,P[0]); X.c.disc(x,y,s*.8,P[2]); X.c.px(x,y,2,P[3]); };
const fxGatherP=P=>(X,t,p)=>{ for(let i=0;i<10;i++){ const a=i*.63+t/200, r=30-((t/5+i*7)%26); X.c.px(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.85,2,i%3?P[2]:P[3]); } };
const fxRingP=(c,x,y,R,ry,a0,al,P)=>{ for(let k=0;k<3;k++) fxArcP(c,x,y,R*(1-k*.1),ry,a0+k*2.1,2.2,5-k,al,P); };
const fxSplashOut=(X,t,t0,n,P)=>{ const {c,tx,ty,th,tw,ph}=X; for(let i=0;i<n;i++){ const q=ph(t,t0+i*25,t0+520+i*25); if(q<=0||q>=1) continue; const side=i%2?1:-1, ang=(-.5-i*.18)*side, vx=Math.cos(ang)*side, x=tx+side*q*tw*1.3, y=ty-th*.1-Math.sin(q*3.14)*th*.6+q*th*.3; fxBallP(c,x,y,3.5*(1-q*.4),P); for(let j=1;j<4;j++) c.px(x-side*j*3,y+j*1.5,2,P[2]); } };
/* 1 喷烟：全身冒出熊熊烈火 → 一大股火焰从身上往对手喷发，带着熔岩块 → 对手周围火焰扩散覆盖 */
const fxPenYan=fxBeam8({pal:FP,bit:fxEmberBit,noOrb:true,
  gather:(X,t,p)=>{ fxAura(X,t,p,FP,X.fx,X.fy+18,11); },
  charge:(X,t,p)=>{ fxAura(X,t,1,FP,X.fx,X.fy+18,13); for(let i=0;i<4;i++) fxFireBall(X.c,X.fx+X.rn(-14,14),X.fy-14-p*14-X.rn(0,8),3,t); },
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,6,18,FP); const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let k=0;k<3;k++){ const q=Math.min(1,len/BL-k*.12); if(q<=0||tail>=BL-2) continue; const d=q*BL, o=(k-1)*14; fxFireBall(c,fx+ux*d+nx*o,fy+uy*d+ny*o-Math.sin(q*3.14)*26,6,t); } },
  after:X=>{ const f=fxFlameAfter(X,true); RtFxQuake(X.c,6,420); return t=>{ fxGroundRing(X,t,1100,600,FP); fxSplashOut(X,t,1100,8,FP); f(t+130); }; } });
/* 2 熔岩风暴：召出炽热的熔岩火球 → 形成巨大的火焰旋涡把对手困住，越卷越紧 → 持续燃烧 */
const fxRongYanFengBao=fxBeam8({pal:LFP,bit:fxBit(LFP),gather:(X,t,p)=>{ fxRingP(X.c,X.fx,X.fy,14+p*14,.6,t/80,p,LFP); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,BL}=X; if(tail>=BL-2) return; const x=fx+ux*len, y=fy+uy*len; fxRingP(c,x,y,12,.9,t/50,1,LFP); fxBallP(c,x,y,8,LFP); },
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, R=Math.max(tw,th)*.75, f=fxFlameAfterP(X,false,LFP,150); return t=>{ if(t<2000){ const al=t<1750?1:1-ph(t,1750,2000), sp=1+ph(t,1100,1700)*2, sh=1-ph(t,1100,1750)*.35;
      for(let k=0;k<4;k++) fxRingP(c,tx,ty-th*.35+k*th*.25,R*sh*(1-k*.06),.34,t*sp/80+k*1.3,al,LFP);
      for(let i=0;i<6;i++) c.px(tx+rn(-tw*.6,tw*.6),ty-rn(0,th*.7),2,Math.random()<.5?LFP[3]:LFP[4]); } f(t); }; } });
/* 3 烈焰溅射：聚集火焰 → 发射一颗爆裂火焰弹 → 命中炸开 → 火花飞溅到两旁 */
const fxLieYanJianShe=fxBeam8({pal:FP,bit:fxEmberBit,gather:fxFireGather,
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,BL}=X; if(tail>=BL-2) return; const x=fx+ux*len, y=fy+uy*len; for(let j=1;j<=5;j++) c.disc(x-ux*j*4,y-uy*j*4,Math.max(1,6-j),j<3?FP[2]:FP[1]); fxFireBall(c,x,y,8,t); },
  after:X=>{ const f=fxFlameAfter(X,false); return t=>{ fxSplashOut(X,t,1100,10,FP); fxSplashOut(X,t,1250,6,FP); f(t+130); }; } });
/* 4 燃尽：全身燃起狂暴火焰 → 化成巨大的火焰之躯冲向对手 → 给予巨大伤害 → 自己的火焰熄掉、变成灰色（火属性消失） */
const fxBodyFire=(X,t,p,P)=>{ const fh=X.c.fh, fw=X.c.fw||fh; fxAura(X,t,p,P,X.fx,X.fy+fh*.42,Math.max(9,Math.round(fw/6))); fxAura(X,t,p*.85,P,X.fx,X.fy+fh*.12,Math.max(7,Math.round(fw/8))); fxAura(X,t,p*.6,P,X.fx,X.fy-fh*.15,5); };   /* 全身燃起火焰：脚下、身体、肩上三层火苗 */
const fxRanJin=fxBeam8({pal:FP,bit:fxEmberBit,noOrb:true,
  gather:(X,t,p)=>{ fxBodyFire(X,t,p*1.3,FP); },
  charge:(X,t,p)=>{ fxBodyFire(X,t,1.4,FP); fxFireBall(X.c,X.fx,X.fy,X.c.fh*.3+p*5,t); },   /* 全身燃起狂暴火焰 */
  beam:(X,t,len,tail)=>fxFlameStream(X,t,len,tail,12,22,FP),
  after:X=>{ const f=fxFlameAfter(X,true); RtFxQuake(X.c,9,520); setTimeout(()=>RtFxQuake(X.c,5,360),460); fxMeFilter(X,1500,'grayscale(1) brightness(.85)',700);
    return t=>{ fxPillars(X,t,1100,1700,5,FP); f(t+130); }; } });
/* 5 炼狱：召出地狱般的烈焰 → 火焰牢笼把对手包住、不断燃烧 → 对手灼伤 */
const fxLianYu=fxBeam8({pal:LFP,bit:fxBit(LFP),gather:fxGatherP(LFP),
  beam:(X,t,len,tail)=>fxFlameStream(X,t,len,tail,5,14,LFP),
  after:X=>{ const {tx,ty,th,tw,ph,c}=X, R=Math.max(tw,th)*.6, f=fxFlameAfterP(X,true,LFP,0); return t=>{ if(t<1950){ const al=t<1700?1:1-ph(t,1700,1950); for(let k=0;k<3;k++) fxRingP(c,tx,ty-th*.25+k*th*.22,R,.36,t/70+k*2,al,LFP); for(let i=0;i<7;i++){ const ox=(i-3)*tw*.17, h=th*.85*Math.min(1,(t-1100)/200)*al; c.rect(tx+ox-1,ty+th*.42-h,3,h,LFP[1]); c.rect(tx+ox,ty+th*.42-h,1,h,LFP[3]); } } f(t); }; } });   /* 一根根火柱像牢笼一样 */
/* 6 火焰弹：聚集大量火焰能量 → 向周围发射一颗颗火焰弹 → 在对手身边爆炸扩散 */
const fxHuoYanDan=fxBeam8({pal:FP,bit:fxEmberBit,noOrb:true,
  gather:(X,t,p)=>{ fxFireGather(X,t,p); fxFireBall(X.c,X.fx+X.ux*10,X.fy+X.uy*10,3+p*8,t); },
  charge:(X,t,p)=>{ fxFireBall(X.c,X.fx+X.ux*10,X.fy+X.uy*10,11,t); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; for(let k=0;k<5;k++){ const q=Math.max(0,Math.min(1,len/BL-k*.06)); if(q<=0) continue; const d=q*BL, o=(k-2)*9*Math.sin(q*3.14), x=fx+ux*d+nx*o, y=fy+uy*d+ny*o-Math.sin(q*3.14)*(10+k*4); for(let j=1;j<=3;j++) c.disc(x-ux*j*3,y-uy*j*3,Math.max(1,4-j),FP[1]); fxFireBall(c,x,y,5,t); } },
  after:X=>{ const f=fxFlameAfter(X,false), {tx,ty,th,tw,ph,c}=X, bl=[[-.5,-.2],[.45,-.35],[0,.15],[-.3,.3],[.5,.25]]; RtFxQuake(X.c,5,380); return t=>{ bl.forEach(([ox,oy],i)=>{ const q=ph(t,1100+i*90,1450+i*90); if(q<=0||q>=1) return; const r=(4+q*10)*(1-q*.3); fxFireBall(c,tx+ox*tw,ty+oy*th,r,t); c.g.globalAlpha=1-q; c.ring(tx+ox*tw,ty+oy*th,r*1.5,2,FP[3],.8); c.g.globalAlpha=1; }); f(t+130); }; } });
/* 7 Ｖ热焰（接触）：额头凝聚灼热的 V 字火焰 → 化成巨大的 V 字火焰撞过去 → 对手身上烧出 V 字 → 自己防御、特防、速度降低（三个蓝色箭头） */
const fxVFlame=(c,x,y,s,t,al)=>{ c.g.globalAlpha=al; for(const side of [-1,1]) for(let k=0;k<=12;k++){ const q=k/12, px=x+side*q*s*.8, py=y+s*.6-q*s*1.6, w=Math.max(2,s*.28*(1-q*.4)); c.disc(px+Math.sin(t/60+k)*1,py,w+1,FP[0]); } for(const side of [-1,1]) for(let k=0;k<=12;k++){ const q=k/12, px=x+side*q*s*.8, py=y+s*.6-q*s*1.6, w=Math.max(2,s*.28*(1-q*.4)); c.disc(px+Math.sin(t/60+k)*1,py,w,q<.3?FP[1]:FP[2]); c.disc(px,py,Math.max(1,w*.45),q>.6?FP[4]:FP[3]); } c.g.globalAlpha=1; };   /* V 字火焰：尖在下、两臂往上张开 */
const fxVReYan=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxVFlame(X.c,X.fx,X.fy-14,5+p*7,t,p); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return fxVFlame(X.c,x,y-14,12,t,1); fxVFlame(X.c,x,y,ph==='rush'?20:15,t,1); if(ph==='rush') for(let j=1;j<=5;j++) fxFireBall(X.c,x-X.ux*j*8,y-X.uy*j*8,Math.max(1,7-j),t); },
  after:X=>{ const f=fxFlameAfter(X,true), {tx,ty,th,ph,c,fx,fy}=X; RtFxQuake(X.c,8,460); return t=>{ if(t<1800) fxVFlame(c,tx,ty,th*.55*(1+ph(t,1230,1500)*.3),t,t<1550?1:1-ph(t,1550,1800)); f(t); fxArrowsOn(X,t,1450,fx,fy,true,3); }; } });
/* 8 交错火焰：放出巨大的火焰洪流 → 火焰在对手身边扩散 → 巨大的紫色闪电劈下（受闪电影响威力提升）→ 更强的火焰交错燃烧 */
const fxJiaoCuoHuoYan=fxBeam8({pal:FP,bit:fxEmberBit,gather:(X,t,p)=>{ fxAura(X,t,p,FP,X.fx,X.fy+16,9); },
  beam:(X,t,len,tail)=>fxFlameStream(X,t,len,tail,7,20,FP),
  after:X=>{ const f=fxFlameAfter(X,true), {tx,ty,th,tw,ph,c}=X, PC=['#1a0640','#6a2ad8','#b88aff','#ffffff']; setTimeout(()=>RtFxQuake(X.c,7,420),300);
    return t=>{ if(t>=1350&&t<1750&&Math.floor(t/80)%2===0) for(let k=0;k<3;k++){ const x0=tx+(k-1)*tw*.35; fxBoltP(c,x0+X.rn(-6,6),ty-th*1.4,x0,ty,6,7,2,PC); }
      if(t>=1400&&t<1900) for(let k=0;k<2;k++) fxRingP(c,tx,ty,Math.max(tw,th)*(.4+k*.15),.6,(k?-1:1)*t/60,1-ph(t,1600,1900),FP); f(t+130); }; } });
/* 9 魔法火焰：口中喷出神秘的火焰（带星光）→ 命中特别灼热的火焰燃烧对手 → 对手特攻降低 */
const MFP=['#5a0a2a','#d8306a','#ff7a5a','#ffd0a0','#ffffff'];
const fxMoFaHuoYan=fxBeam8({pal:MFP,bit:(X,x,y,s)=>{ X.star(x,y,Math.max(1,s*.7),MFP[3]); },
  gather:(X,t,p)=>{ fxGatherP(MFP)(X,t,p); if(Math.random()<.6) X.star(X.fx+X.rn(-22,22),X.fy+X.rn(-20,14),2,MFP[4]); },
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,4,12,MFP); for(let i=0;i<3;i++){ const d=X.rn(tail,len); X.star(X.fx+X.ux*d+X.nx*X.rn(-12,12),X.fy+X.uy*d+X.ny*X.rn(-12,12),2,'#ffffff'); } },
  after:X=>{ const f=fxFlameAfterP(X,false,MFP,-130), {tx,ty,th,c}=X; return t=>{ f(t); if(t<1700&&Math.random()<.5) X.star(tx+X.rn(-X.tw*.5,X.tw*.5),ty+X.rn(-th*.6,th*.3),2,'#fff'); fxArrowsOn(X,t,1400,tx,ty-th*.2,true,2); }; } });
/* 10 火焰鞭（接触）：形成燃烧的火焰鞭子 → 挥动火焰鞭抽打对手 → 火焰鞭命中 → 对手防御降低 */
const fxWhip=(c,x,y,ang,len,t,al)=>{ c.g.globalAlpha=al; const pts=[]; for(let i=0;i<=16;i++){ const q=i/16, a=ang+Math.sin(q*3.2+t/90)*.9*q; pts.push([x+Math.cos(a)*len*q,y+Math.sin(a)*len*q*.8]); } for(let pass=0;pass<3;pass++) pts.forEach(([px,py],i)=>{ const w=Math.max(1,(4-i*.18)); c.disc(px,py,[w+1.5,w,w*.5][pass],[FP[0],FP[2],FP[4]][pass]); }); c.g.globalAlpha=1; return pts[pts.length-1]; };
const fxHuoYanBian=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxWhip(X.c,X.fx,X.fy,-1.9+p*.4,14+p*14,t,p); },
  proj:(X,x,y,p,ph,t)=>{ const ang=Math.atan2(X.uy,X.ux)+(ph==='rush'?-1.4+p*2.2:ph==='wind'?-2.6+p*.6:-2.2), e=fxWhip(X.c,x-X.ux*10,y-X.uy*10,ang,ph==='rush'?36:26,t,1); fxFireBall(X.c,e[0],e[1],3,t); },
  after:X=>{ const f=fxFlameAfter(X,true), {tx,ty,th,tw,ph,c}=X; return t=>{ if(t<1500){ const q=ph(t,1230,1500); c.g.globalAlpha=1-q; for(let k=0;k<2;k++) c.line(tx-tw*.5,ty-th*.3+k*12,tx+tw*.5,ty+th*.1+k*12,3,FP[3]); c.g.globalAlpha=1; } f(t); fxArrowsOn(X,t,1400,tx,ty-th*.2,true,2); }; } });   /* 抽中的两道鞭痕 */
/* 11 陷阱甲壳：身边布下燃烧的甲壳陷阱 → 甲壳潜伏发亮 → 对手攻过来时甲壳爆炸 → 烈焰爆炸给予伤害 */
const SHC2=['#2a1408','#5a3418','#8a5a2a','#c8904a'];
const fxShell=(c,x,y,R,t,glow)=>{ c.disc(x,y,R+1,SHC2[0]); c.disc(x,y,R,SHC2[1]); c.disc(x,y-R*.15,R*.8,SHC2[2]); for(let i=0;i<8;i++){ const a=i/8*6.283+.2; c.disc(x+Math.cos(a)*R*.95,y+Math.sin(a)*R*.8,Math.max(1,R*.16),SHC2[3]); } for(let i=0;i<5;i++){ const a=i*1.256+t/400; c.line(x,y,x+Math.cos(a)*R*.85,y+Math.sin(a)*R*.7,1,glow>.5?FP[3]:FP[2]); } c.disc(x,y,R*.25*(.6+glow*.6),FP[3]); };   /* 布满尖刺、裂缝发光的甲壳 */
const fxXianJingJiaKe=fxBeam8({pal:FP,bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.1,s*.85,ang,SHC2),noOrb:true,
  gather:(X,t,p)=>{ fxShell(X.c,X.fx+X.ux*14,X.fy+X.uy*14+4,4+p*8,t,p); },
  charge:(X,t,p)=>{ fxShell(X.c,X.fx+X.ux*14,X.fy+X.uy*14+4,12+(Math.floor(t/80)%2),t,1); fxFireRing(X.c,X.fx+X.ux*14,X.fy+X.uy*14+4,16,.8,t/60,p); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,BL}=X; if(tail>=BL-2) return; const d=14+(BL-14)*(len/BL); fxShell(c,fx+ux*d,fy+uy*d,12,t,1); for(let j=1;j<=5;j++) fxFireBall(c,fx+ux*(d-j*7),fy+uy*(d-j*7),Math.max(1,7-j),t); },
  after:X=>{ const f=fxFlameAfter(X,true), rk=fxRocksUp(X); RtFxQuake(X.c,8,480); return t=>{ fxPillars(X,t,1100,1700,6,FP); fxGroundRing(X,t,1100,550,FP); rk(t,1100); f(t+130); }; } });
/* 12 惊爆大头：头部燃起剧烈火焰 → 能量急剧膨胀 → 头部爆炸，火焰冲击周围 → 自己也受到伤害 */
const fxJingBaoDaTou=fxBeam8({pal:FP,bit:fxEmberBit,noOrb:true,
  gather:(X,t,p)=>{ fxFireBall(X.c,X.fx,X.fy-10,4+p*10,t); fxAura(X,t,p,FP,X.fx,X.fy-4,5); },
  charge:(X,t,p)=>{ fxFireBall(X.c,X.fx,X.fy-10,14+p*8+(Math.floor(t/60)%2)*2,t); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,BL}=X; if(tail>=BL-2) return; const R=(len/BL)*BL*1.05; for(let k=0;k<3;k++){ c.g.globalAlpha=1-k*.25; c.ring(fx,fy-10,R*(1-k*.12),4-k,[FP[1],FP[2],FP[3]][k],.7); } c.g.globalAlpha=1; fxFireBall(c,fx,fy-10,18,t); },   /* 从头上炸开、往外扩散的火焰冲击波 */
  after:X=>{ const f=fxFlameAfter(X,true), rk=fxRocksUp(X); RtFxQuake(X.c,10,560); fxMeFilter(X,1200,'brightness(1.8) sepia(1) saturate(5) hue-rotate(-20deg)',420);
    return t=>{ fxPillars(X,t,1100,1700,7,FP); fxGroundRing(X,t,1100,650,FP); rk(t,1100); f(t+130); }; } });
/* 13 熊熊火爆（接触）：身体燃起熊熊烈火 → 低头蓄力、全身火焰翻腾 → 猛烈冲撞 → 对手灼伤 */
const fxXiongXiongHuoBao=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxBodyFire(X,t,p*1.2,FP); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const R=ph==='rush'?17:12; fxFireBall(X.c,x,y,R,t); fxFireRing(X.c,x,y,R*1.15,.8,t/45,1); if(ph==='rush') fxAura(X,t,1,FP,x-X.ux*16,y+10,7); },
  after:X=>{ const f=fxFlameAfter(X,true), rk=fxRocksUp(X); RtFxQuake(X.c,8,460); return t=>{ fxPillars(X,t,1230,1800,5,FP); rk(t,1230); f(t); }; } });
/* 14 火焰球：点燃小石子 → 形成燃烧的火球 → 踢出火球、拖着火焰 → 命中，对手可能灼伤 */
const fxHuoYanQiu=fxBeam8({pal:FP,noOrb:true,bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.1,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ const x=X.fx+X.ux*12, y=X.fy+18; X.gem(x,y,4,3.4,t/200,ROCK); if(p>.3) fxFireBall(X.c,x,y,2+p*6,t); },
  charge:(X,t,p)=>{ fxFireBall(X.c,X.fx+X.ux*12,X.fy+18-p*12,9,t); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,BL}=X; if(tail>=BL-2) return; const q=len/BL, x=fx+ux*(12+len*.95), y=fy+6+uy*len-Math.sin(q*3.14)*22; for(let j=1;j<=7;j++) c.disc(x-ux*j*4,y+j*1.5,Math.max(1,6-j*.7),j<3?FP[2]:FP[1]); fxFireBall(c,x,y,9,t); X.gem(x,y,3,2.5,t/50,ROCK); },
  after:X=>{ const f=fxFlameAfter(X,true); RtFxQuake(X.c,6,400); return t=>{ fxGroundRing(X,t,1100,500,FP); f(t+130); }; } });
/* 15 妒火：嫉妒的紫红火焰缠在身上 → 向对手释放妒火 → 命中，若对手这回合能力提高过就会灼伤 */
const fxDuHuo=fxBeam8({pal:JFP,bit:fxBit(JFP),
  gather:(X,t,p)=>{ fxAura(X,t,p,JFP,X.fx,X.fy+16,9); if(Math.random()<.5) X.star(X.fx+X.rn(-20,20),X.fy+X.rn(-22,10),2,'#e8a0ff'); },
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,4,13,JFP); },
  after:X=>{ const f=fxFlameAfterP(X,true,JFP,-130), {tx,ty,th,tw,c}=X; return t=>{ f(t); if(t<1800&&Math.random()<.5) X.star(tx+X.rn(-tw*.5,tw*.5),ty+X.rn(-th*.6,th*.2),2,'#e8a0ff'); }; } });
/* 16 大愤慨（接触）：怒火燃起进入乱打状态 → 连续放出火焰猛烈攻击 → 持续乱打 → 结束后自己陷入混乱（头上转星星） */
const fxDaFenKai=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxAura(X,t,p*1.2,FP,X.fx,X.fy+16,9); const c=X.c, x=X.fx+10, y=X.fy-22; if(p>.3){ c.rect(x-3,y-1,7,2,'#d8201c'); c.rect(x-1,y-3,2,7,'#d8201c'); } },   /* 头上的怒气符号 */
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; fxFireBall(X.c,x,y,ph==='rush'?13:10,t); if(ph==='rush') for(let k=0;k<3;k++){ const a=t/40+k*2.1; fxFireBall(X.c,x+Math.cos(a)*14,y+Math.sin(a)*10,5,t); } },
  after:X=>{ const f=fxFlameAfter(X,true), {tx,ty,th,tw,ph,c,fx,fy}=X; RtFxQuake(X.c,6,380); setTimeout(()=>RtFxQuake(X.c,6,380),260); setTimeout(()=>RtFxQuake(X.c,6,380),520);
    return t=>{ [0,180,360].forEach((d,i)=>{ const q=ph(t,1230+d,1450+d); if(q>0&&q<1){ const ox=(i-1)*tw*.3; fxFireBall(c,tx+ox,ty-th*.1+i*4,6+q*8,t); } }); f(t);
      if(t>=1600&&t<2150){ for(let i=0;i<3;i++){ const a=t/150+i*2.1; X.star(fx+Math.cos(a)*14,fy-26+Math.sin(a)*4,2,'#ffd34a'); } } }; } });
/* 17 闪焰高歌：高声吟唱（音符飘起）→ 从口中喷出燃烧的火焰、夹着音符 → 火焰席卷对手 → 自己特攻提升 */
const fxShanYanGaoGe=fxBeam8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ for(let i=0;i<3;i++) fxNote(X.c,X.fx+(i-1)*14+Math.sin(t/120+i)*3,X.fy-10-((t/5+i*12)%26),1.3,i%2?FP[2]:FP[3],p); },
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,4,14,FP); const {c,fx,fy,ux,uy,nx,ny}=X; for(let i=0;i<3;i++){ const d=((t/2+i*40)%Math.max(1,len-tail))+tail; fxNote(c,fx+ux*d+nx*(i-1)*12,fy+uy*d+ny*(i-1)*12-8,1.2,FP[3],1); } },
  after:X=>{ const f=fxFlameAfter(X,false), {fx,fy}=X; return t=>{ f(t+130); fxArrowsOn(X,t,1400,fx,fy,false,3); }; } });
/* 18 铠农炮：燃烧铠甲凝聚能量 → 铠甲化为炮弹 → 射出燃烧炮弹攻击对手 → 自己防御、特防降低 */
const fxKaiNongPao=fxBeam8({pal:FP,noOrb:true,bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.1,s*.85,ang,SHC2),
  gather:(X,t,p)=>{ fxAura(X,t,p,FP,X.fx,X.fy+16,9); fxShell(X.c,X.fx+X.ux*12,X.fy+X.uy*12,5+p*5,t,p); },
  charge:(X,t,p)=>{ fxShell(X.c,X.fx+X.ux*14,X.fy+X.uy*14,11,t,1); for(let i=0;i<6;i++){ const a=i*1.05+t/80; X.c.px(X.fx+X.ux*14+Math.cos(a)*16,X.fy+X.uy*14+Math.sin(a)*12,2,FP[3]); } },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; const d=14+(BL-14)*(len/BL), x=fx+ux*d, y=fy+uy*d; for(let j=1;j<=9;j++) fxFireBall(c,x-ux*j*6+nx*X.rn(-2,2),y-uy*j*6+ny*X.rn(-2,2),Math.max(1,10-j),t); fxShell(c,x,y,11,t,1); },
  after:X=>{ const f=fxFlameAfter(X,true), rk=fxRocksUp(X), {fx,fy}=X; RtFxQuake(X.c,9,500); return t=>{ fxPillars(X,t,1100,1700,6,FP); fxGroundRing(X,t,1100,550,FP); rk(t,1100); f(t+130); fxArrowsOn(X,t,1450,fx,fy,true,2); }; } });
/* 19 悔念剑（接触）：留恋之火聚在剑尖 → 挥剑斩出火焰剑气 → 命中造成伤害 → 回复给予伤害的一半 HP（绿色十字） */
const fxSword=(c,x,y,ang,len,t)=>{ const ca=Math.cos(ang), sa=Math.sin(ang); for(let pass=0;pass<3;pass++) for(let d=0;d<len;d+=1.5){ const w=Math.max(1,(3.2-d/len*2)); c.disc(x+ca*d,y+sa*d,[w+1,w,w*.45][pass],[FP[0],FP[2],FP[4]][pass]); } c.line(x-sa*5,y+ca*5,x+sa*5,y-ca*5,3,'#5a3418'); c.line(x-ca*6,y-sa*6,x,y,3,'#8a5a2a'); fxFireBall(c,x+ca*len,y+sa*len,3,t); };   /* 燃烧的剑：火焰剑身 + 护手 + 剑柄 */
const fxPlusHeal=(c,x,y,s,al)=>{ c.g.globalAlpha=al; c.rect(x-s*1.5-1,y-s*.5-1,s*3+2,s+2,'#0a3a14'); c.rect(x-s*.5-1,y-s*1.5-1,s+2,s*3+2,'#0a3a14'); c.rect(x-s*1.5,y-s*.5,s*3,s,'#4adc5a'); c.rect(x-s*.5,y-s*1.5,s,s*3,'#4adc5a'); c.rect(x-s*.5,y-s*.5,s*.6,s*.6,'#c8ffc8'); c.g.globalAlpha=1; };
const fxHuiNianJian=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxSword(X.c,X.fx,X.fy,-1.4,10+p*14,t); fxFireGather(X,t,p); },
  proj:(X,x,y,p,ph,t)=>{ const base=Math.atan2(X.uy,X.ux), ang=ph==='rush'?base-1.6+p*2.6:ph==='wind'?base-2.2:-1.4; fxSword(X.c,x,y,ang,24,t); if(ph==='rush'){ for(let i=0;i<10;i++){ const a=base-1.6+(p*2.6)*i/10; X.c.px(x+Math.cos(a)*24,y+Math.sin(a)*24,3,i>6?FP[3]:FP[2]); } } },
  after:X=>{ const f=fxFlameAfter(X,false), {tx,ty,th,tw,ph,c,fx,fy}=X; return t=>{ if(t<1550){ const q=ph(t,1230,1550); c.g.globalAlpha=1-q; for(let i=0;i<=20;i++){ const a=-2.4+i/20*2.4; c.px(tx+Math.cos(a)*tw*.5,ty+Math.sin(a)*th*.5+th*.15,4-i/10,FP[3]); } c.g.globalAlpha=1; } f(t);
      if(t>=1450&&t<2150){ const q=ph(t,1450,2050); for(let i=0;i<3;i++) fxPlusHeal(c,fx+(i-1)*14,fy+6-q*24-i*4,2,t<1900?1:1-ph(t,1900,2150)); } }; } });   /* 斩痕弧线 + 自己身上冒出绿色十字（回复） */
/* 20 豁出去（接触）：燃起决死之焰全力发动攻击 → 猛冲向对手 → 大爆炸（上一回合没命中时威力翻倍，这里一律画成爆发版） */
const fxHuoChuQu=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxBodyFire(X,t,p*1.3,FP); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; fxFireBall(X.c,x,y,ph==='rush'?15:11,t); if(ph==='rush') for(let i=-3;i<=3;i++) X.c.line(x-X.ux*12+X.nx*i*4,y-X.uy*12+X.ny*i*4,x-X.ux*(32+Math.abs(i)*5)+X.nx*i*4,y-X.uy*(32+Math.abs(i)*5)+X.ny*i*4,2,i%2?FP[2]:FP[3]); },
  after:X=>{ const f=fxFlameAfter(X,true), rk=fxRocksUp(X); RtFxQuake(X.c,9,520); return t=>{ fxPillars(X,t,1230,1800,6,FP); fxGroundRing(X,t,1230,550,FP); rk(t,1230); f(t); }; } });
/* 21 火焰守护（自己）：体毛燃起高温火焰 → 形成一圈火焰护罩包住全身 → 护罩上火焰流动（接触到的对手会灼伤） */
const fxHuoYanShouHu=c=>{ fxGapless(c); const {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), R=Math.max(tw,th)*.62, X={c,rn,ph,fx:tx,fy:ty};
  return t=>{ const p=ph(t,0,500), al=t<1700?1:1-ph(t,1700,2100); if(al<=0) return;
    fxAura(X,t,p,FP,tx,ty+th*.42,11);
    if(t>=350){ const g=ph(t,350,800); c.g.globalAlpha=al; for(let k=0;k<3;k++) fxRingP(c,tx,ty,R*g*(1-k*.08),1,t/(70+k*25)*(k%2?-1:1),1,FP); c.g.globalAlpha=al*.25; c.disc(tx,ty,R*g,'#ff8a2a'); c.g.globalAlpha=1;   /* 火焰护罩 */
      for(let i=0;i<12;i++){ const a=i/12*6.283+t/300; c.px(tx+Math.cos(a)*R*g,ty+Math.sin(a)*R*g,3,i%2?FP[3]:FP[4]); } }
    for(let i=0;i<3;i++) if(Math.random()<.5) c.px(tx+rn(-R,R),ty-rn(0,R),2,FP[3]); }; };
/* 22 大晴天（照火系总表重做）：① 自己身边火焰卷起、天空染成红橙色 → ② 大太阳在场地上空升起、光芒四射，整片场地被阳光笼罩、地面热浪 → 慢慢淡出 */
const fxSun=(c,x,y,R,t,al)=>{ c.g.globalAlpha=al; const n=16; for(let i=0;i<n;i++){ const a=i/n*6.283+t/1400, l=R*(i%2?1.9:2.6)+Math.sin(t/110+i)*R*.15; for(let w=3;w>=1;w--) c.line(x+Math.cos(a)*R*1.15,y+Math.sin(a)*R*1.15,x+Math.cos(a)*l,y+Math.sin(a)*l,w,w===3?'#c84a08':w===2?'#ffb020':'#fff0a0'); }
  c.disc(x,y,R+2,'#a83a06'); c.disc(x,y,R+1,'#e8701c'); c.disc(x,y,R,'#ffb020'); c.disc(x,y,R*.78,'#ffd34a'); c.disc(x-R*.2,y-R*.2,R*.42,'#fff6c8'); c.g.globalAlpha=1; };
const fxSunIcon=(c,x,y,r,al)=>{ c.g.globalAlpha=al; for(let i=0;i<8;i++){ const a=i/8*6.283; c.line(x+Math.cos(a)*(r+1),y+Math.sin(a)*(r+1),x+Math.cos(a)*(r+4),y+Math.sin(a)*(r+4),2,'#ff9a2a'); } c.disc(x,y,r+1,'#a83a06'); c.disc(x,y,r,'#ffb020'); c.disc(x,y,r*.6,'#ffe070'); c.g.globalAlpha=1; };
const fxDaQingTian=c=>{ fxGapless(c); const {tx,ty,th,tw,cw,ch,K,g}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), W=cw/K, H=ch/K, X={c,rn,ph,fx:tx,fy:ty}, sx=W*.5, sy=H*.15;
  return t=>{ const out=t<1850?1:1-ph(t,1850,2300); if(out<=0) return;
    const tint=Math.min(ph(t,0,450),out); g.globalAlpha=.28*tint; g.fillStyle='#ff6a1a'; g.fillRect(0,0,cw,ch); g.globalAlpha=.2*tint; g.fillStyle='#ffd34a'; g.fillRect(0,0,cw,ch*.45); g.globalAlpha=1;   /* 天空染成红橙色 */
    if(t<900){ const p=ph(t,0,500), al=t<650?1:1-ph(t,650,900); c.g.globalAlpha=al; fxAura(X,t,p,FP,tx,ty+th*.42,9); for(let k=0;k<2;k++) fxArcP(c,tx,ty,Math.max(tw,th)*.42,.8,t/80+k*3.1,2,3,al,FP); c.g.globalAlpha=1; }   /* ① 自己身边火焰卷起 */
    if(t>=300){ const q=ph(t,300,900), y=sy+(1-q)*H*.15, R=4+q*10+Math.sin(t/160)*.6; fxSun(c,sx,y,R,t,Math.min(q*1.4,1)*out);   /* ② 大太阳升起 */
      c.g.globalAlpha=.18*q*out; c.disc(sx,y,R*4,'#fff0a0'); c.g.globalAlpha=1;
      for(let i=0;i<5;i++){ const yy=H*.62+i*H*.07, al=(.35+.25*Math.sin(t/120+i))*q*out; c.g.globalAlpha=al; for(let x=0;x<W;x+=3) c.rect(x,yy+Math.sin(x*.15+t/90+i)*1.2,2,1,i%2?'#ffd34a':'#ff9a2a'); c.g.globalAlpha=1; } }   /* 地面热浪 */
    for(let i=0;i<3;i++) if(Math.random()<.6*out) c.px(rn(0,W),rn(0,H*.6),2,Math.random()<.5?'#fff0a0':'#ffd34a'); }; };   /* 闪烁的阳光粒子 */
/* 23 热风：一阵阵灼热的风（橙色热浪弧线）吹向对手 → 热浪卷住对手燃烧 */
const fxReFeng=fxBeam8({pal:FP,bit:fxEmberBit,noOrb:true,
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx,X.fy,16+p*10,.8,t/90+k*3.1,1.6,3,p,FP); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; for(let k=0;k<5;k++){ const d=tail+((t/1.6+k*24)%Math.max(1,len-tail)), x=fx+ux*d, y=fy+uy*d; for(let i=-8;i<=8;i++){ const o=i*2.2, bend=-Math.abs(i)*.9; c.px(x+nx*o+ux*bend,y+ny*o+uy*bend,2,Math.abs(i)<3?FP[3]:FP[2]); } } for(let i=0;i<6;i++){ const d=X.rn(tail,len); c.px(fx+ux*d+nx*X.rn(-16,16),fy+uy*d+ny*X.rn(-16,16),2,FP[1]); } },   /* 一道道往前推的热浪弧 */
  after:X=>{ const f=fxFlameAfter(X,false), {tx,ty,th,tw,ph,c}=X; return t=>{ if(t<1700) for(let k=0;k<3;k++) fxArcP(c,tx,ty-th*.2+k*th*.2,tw*.6,.35,t/60+k*2,2.2,3,1-ph(t,1400,1700),FP); f(t+130); }; } });
/* 24 蓄能焰袭（接触）：脚边卷起火焰、越积越旺 → 带着火焰冲过去 → 命中着火 → 自己速度提升 */
const fxXuNengYanXi=fxPunch8({pal:FP,bit:fxEmberBit,
  gather:(X,t,p)=>{ fxFireRing(X.c,X.fx,X.fy+X.c.fh*.42,12+p*8,.35,t/50,p); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; fxFireBall(X.c,x,y,ph==='rush'?12:9,t); fxFireRing(X.c,x,y+10,14,.35,t/40,1); if(ph==='rush') for(let j=1;j<=6;j++) fxFireBall(X.c,x-X.ux*j*7,y+8-X.uy*j*7,Math.max(1,6-j*.8),t); },
  after:X=>{ const f=fxFlameAfter(X,true), {fx,fy}=X; return t=>{ f(t); fxArrowsOn(X,t,1450,fx,fy,false,2); }; } });
/* 25 烧净：一大片火焰喷洒出去 → 对手被火焰包住（携带的树果被烧掉）→ 余火 */
const fxShaoJin=fxBeam8({pal:FP,bit:fxEmberBit,gather:fxFireGather,
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; for(let i=0;i<14;i++){ const d=X.rn(tail,len), q=d/Math.max(1,len), o=X.rn(-1,1)*(4+q*18); fxFireBall(c,fx+ux*d+nx*o,fy+uy*d+ny*o,2+q*3,t); } },
  after:X=>{ const f=fxFlameAfter(X,false), {tx,ty,th,ph,c}=X; return t=>{ f(t+130); if(t>=1200&&t<1650){ const q=ph(t,1200,1650), x=tx+X.tw*.35, y=ty-th*.3-q*10; c.g.globalAlpha=1-q; c.disc(x,y,4,'#3a1a0a'); c.disc(x,y,3,'#7a4a2a'); c.rect(x,y-6,1,3,'#2a6a1a'); c.g.globalAlpha=1; } }; } });   /* 一颗被烧焦的树果飘起来消失 */
/* 26 青焰（莱希拉姆专属，照总表重做）：① 尾部的涡轮（一圈圈青白光环）转起来，真理之焰往身上聚 → ② 一口气喷出巨大的青白火焰，嘴前叠着几圈光环、火焰里也有光环往前推 → ③ 青焰把对手整个吞没、往上卷 → ④ 余焰不灭：对手身上和地面残留青色火焰，火星往上飘 */
const BWF=['#08124a','#1f4ad8','#4aa0ff','#bfe8ff','#ffffff'];
const fxTurbine=(c,x,y,R,t,al)=>{ c.g.globalAlpha=al; for(let k=0;k<4;k++){ const r=R*(1-k*.2), sp=t/(60+k*20); c.ring(x,y,r,2,k%2?BWF[3]:BWF[2],.45); for(let i=0;i<6;i++){ const a=sp+i*1.047; c.px(x+Math.cos(a)*r,y+Math.sin(a)*r*.45,2,BWF[4]); } } c.disc(x,y,R*.25,BWF[3]); c.disc(x,y,R*.12,BWF[4]); c.g.globalAlpha=1; };   /* 尾部涡轮：横躺的几圈光环在转 */
const fxRingAt=(X,d,R,al)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; c.g.globalAlpha=al; for(let i=0;i<28;i++){ const a=i/28*6.283, o=Math.cos(a)*R, z=Math.sin(a)*R*.3; c.px(fx+ux*(d+z)+nx*o,fy+uy*(d+z)+ny*o,2,i%2?BWF[3]:BWF[4]); } c.g.globalAlpha=1; };   /* 沿着火焰方向、竖着的一圈光环 */
const fxQingYan=fxBeam8({pal:BWF,bit:fxBit(BWF),noOrb:true,
  gather:(X,t,p)=>{ fxTurbine(X.c,X.fx-X.ux*18,X.fy+10,8+p*8,t,Math.min(1,p*1.5)); fxAura(X,t,p,BWF,X.fx,X.fy+16,9); for(let i=0;i<8;i++){ const a=i*.785+t/180, r=28-((t/5+i*7)%24); X.c.px(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.8,2,i%2?BWF[3]:BWF[4]); } },
  charge:(X,t,p)=>{ fxTurbine(X.c,X.fx-X.ux*18,X.fy+10,16,t,1); fxAura(X,t,1,BWF,X.fx,X.fy+16,11); for(let k=0;k<3;k++) fxRingAt(X,8+k*6,6+k*3+p*4,p); fxBallP(X.c,X.fx+X.ux*4,X.fy+X.uy*4,4+p*5,BWF); },
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,7,26,BWF); const {c,fx,fy,ux,uy,nx,ny,rn}=X; [[16,BWF[3]],[8,BWF[4]]].forEach(([w,col])=>c.line(fx+ux*Math.max(tail,4),fy+uy*Math.max(tail,4),fx+ux*len*.9,fy+uy*len*.9,w>10?4:2,col));   /* 白色的火芯 */
    if(t<1050){ fxTurbine(c,fx-ux*18,fy+10,16,t,1); for(let k=0;k<3;k++) fxRingAt(X,8+k*7,10+k*4,1); }   /* 嘴前叠着的几圈光环 */
    for(let k=0;k<2;k++){ const d=tail+((t/1.3+k*50)%Math.max(1,len-tail)); fxRingAt(X,d,Math.min(14,7+d*.06),.8*(1-d/X.BL*.6)); }   /* 火焰里往前推的光环 */
    for(let i=0;i<6;i++){ const d=rn(tail,len); c.px(fx+ux*d+nx*rn(-22,22),fy+uy*d+ny*rn(-22,22),2,Math.random()<.5?BWF[4]:BWF[3]); } },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, f=fxFlameAfterP(X,true,BWF,-130), base=ty+th*.42, R=Math.max(tw,th)*.65, rk=fxRocksUp(X); RtFxQuake(c,9,520); setTimeout(()=>RtFxQuake(c,5,380),420);
    const gl=Array.from({length:14},(_,i)=>({x:(i/13-.5)*tw*2.4+rn(-3,3),h:rn(6,14),sd:rn(0,6)}));
    return t=>{ if(t<1700){ const q=ph(t,1100,1350), al=t<1450?1:1-ph(t,1450,1700); c.g.globalAlpha=.35*al; X.gd(tx,ty,R*(.6+q*.5),BWF[2]); c.g.globalAlpha=1;   /* ③ 青焰吞没对手 */
        for(let k=0;k<3;k++) fxRingP(c,tx,ty-th*.3+k*th*.3,R*(1-k*.1),.35,t/55+k*2,al,BWF); }
      fxPillars(X,t,1100,1650,7,BWF); rk(t,1100); f(t);
      if(t>=1500){ const al=t<2350?Math.min(1,ph(t,1500,1700)):1-ph(t,2350,2650); gl.forEach(g=>{ const h=g.h*(.8+.2*Math.sin(t/90+g.sd)); for(let k=0;k<h;k+=2){ const q=k/h, w=Math.max(1,Math.round(4*(1-q*.8))), sw=Math.sin(t/90+g.sd+k*.5)*(1+q*2); c.g.globalAlpha=al; c.rect(tx+g.x-w/2+sw,base+6-k,w,2,q<.3?BWF[4]:q<.6?BWF[3]:BWF[2]); c.g.globalAlpha=1; } });   /* ④ 余焰不灭：地面残留一排青色火苗 */
        if(Math.random()<.6*al) c.px(tx+rn(-tw,tw),base-rn(0,th),2,Math.random()<.5?BWF[3]:BWF[4]); } }; } });
/* 27 火之舞：火焰绕着身体一圈圈跳舞 → 火焰甩向对手 → 命中着火 → 自己特攻提升 */
const fxHuoZhiWu=fxBeam8({pal:FP,bit:fxEmberBit,noOrb:true,
  gather:(X,t,p)=>{ for(let i=0;i<5;i++){ const a=t/110+i*1.256; fxFireBall(X.c,X.fx+Math.cos(a)*22,X.fy+Math.sin(a)*10-Math.sin(a*2)*6,3+p*2,t); } },
  charge:(X,t,p)=>{ for(let i=0;i<5;i++){ const a=t/70+i*1.256; fxFireBall(X.c,X.fx+Math.cos(a)*22,X.fy+Math.sin(a)*10,5,t); } },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(tail>=BL-2) return; for(let k=0;k<5;k++){ const q=Math.max(0,Math.min(1,len/BL-k*.05)), d=q*BL, a=t/70+k*1.256, x=fx+ux*d+nx*Math.cos(a)*10*(1-q), y=fy+uy*d+ny*Math.sin(a)*10*(1-q); fxFireBall(c,x,y,5,t); } },
  after:X=>{ const f=fxFlameAfter(X,false), {fx,fy}=X; return t=>{ f(t+130); fxArrowsOn(X,t,1450,fx,fy,false,1); }; } });
[241,908].forEach(i=>FXSELF.add(i));
Object.assign(FXF,{436:(h,f,t)=>fxRun(h,f,t,2250,fxPenYan),463:(h,f,t)=>fxRun(h,f,t,2250,fxRongYanFengBao),481:(h,f,t)=>fxRun(h,f,t,2250,fxLieYanJianShe),682:(h,f,t)=>fxRun(h,f,t,2300,fxRanJin),517:(h,f,t)=>fxRun(h,f,t,2250,fxLianYu),545:(h,f,t)=>fxRun(h,f,t,2250,fxHuoYanDan),
  557:(h,f,t)=>fxRun(h,f,t,2300,fxVReYan),558:(h,f,t)=>fxRun(h,f,t,2250,fxJiaoCuoHuoYan),595:(h,f,t)=>fxRun(h,f,t,2250,fxMoFaHuoYan),680:(h,f,t)=>fxRun(h,f,t,2250,fxHuoYanBian),704:(h,f,t)=>fxRun(h,f,t,2250,fxXianJingJiaKe),720:(h,f,t)=>fxRun(h,f,t,2300,fxJingBaoDaTou),
  735:(h,f,t)=>fxRun(h,f,t,2250,fxXiongXiongHuoBao),780:(h,f,t)=>fxRun(h,f,t,2250,fxHuoYanQiu),807:(h,f,t)=>fxRun(h,f,t,2250,fxDuHuo),833:(h,f,t)=>fxRun(h,f,t,2300,fxDaFenKai),871:(h,f,t)=>fxRun(h,f,t,2250,fxShanYanGaoGe),890:(h,f,t)=>fxRun(h,f,t,2250,fxKaiNongPao),
  891:(h,f,t)=>fxRun(h,f,t,2250,fxHuiNianJian),915:(h,f,t)=>fxRun(h,f,t,2250,fxHuoChuQu),908:(h,f,t)=>fxRun(h,f,t,2150,fxHuoYanShouHu),241:(h,f,t)=>fxRun(h,f,t,2300,fxDaQingTian),257:(h,f,t)=>fxRun(h,f,t,2250,fxReFeng),488:(h,f,t)=>fxRun(h,f,t,2250,fxXuNengYanXi),
  510:(h,f,t)=>fxRun(h,f,t,2250,fxShaoJin),551:(h,f,t)=>fxRun(h,f,t,2650,fxQingYan),552:(h,f,t)=>fxRun(h,f,t,2250,fxHuoZhiWu)});
[436,463,481,517,545,558,595,704,780,807,871,890,257,510,552].forEach(i=>{ FXDUR[i]={hit:1060,total:2350}; }); [682,720].forEach(i=>{ FXDUR[i]={hit:1060,total:2400}; }); FXDUR[551]={hit:1060,total:2750};
[557,833].forEach(i=>{ FXDUR[i]={hit:1210,total:2400}; }); [680,735,891,915,488].forEach(i=>{ FXDUR[i]={hit:1210,total:2350}; }); FXDUR[908]={hit:900,total:2250}; FXDUR[241]={hit:900,total:2400};
/* 大字爆的属性收尾（Kris 2026-10-29：结尾没有属性收尾）：命中后连震两下，对手身上烧起一个「大」字形的火焰，脚下一排火苗持续燃烧，火星往上飘、慢慢熄掉。不留烟尘 */
const fxDaiji3=c=>{ fxGapless(c); const base=fxDaiji2(c), H=1660, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), {tx,ty,th,tw}=c;
  const X={c,tx,ty,th,tw,ph,rn:c.rnd,knock:()=>{}}, fl=fxFlameAfter(X,false), S=Math.max(tw,th)*.9;
  const strokes=[[[.08,.4],[.92,.4]],[[.54,.06],[.5,.62],[.1,.94]],[[.44,.52],[.66,.72],[.9,.94]]];   /* 「大」字三笔：横、撇、捺 */
  const qpt=(p,q)=>{ if(p.length===2) return [p[0][0]+(p[1][0]-p[0][0])*q,p[0][1]+(p[1][1]-p[0][1])*q]; const u=1-q; return [u*u*p[0][0]+2*u*q*p[1][0]+q*q*p[2][0],u*u*p[0][1]+2*u*q*p[1][1]+q*q*p[2][1]]; };
  const em=Array.from({length:18},()=>({ox:c.rnd(-tw*.6,tw*.6),oy:c.rnd(-th*.2,th*.35),d:c.rnd(0,700)}));
  return t=>{ base(Math.min(t,2440));
    c.once(H,t,()=>RtFxQuake(c,8,460)); c.once(H+380,t,()=>RtFxQuake(c,5,340));
    if(t<H+250) return;
    const al=t<2900?1:1-ph(t,2900,3250), gr=ph(t,H+250,H+450);
    /* 对手身上的「大」字火焰：每一笔是一排上下跳动的小火苗 */
    strokes.forEach(st=>{ for(let i=0;i<=14;i++){ const [u,v]=qpt(st,i/14), x=tx-S/2+u*S, y=ty-S*.5+v*S, h=(5+Math.sin(t/70+i*1.7)*2)*gr, w=4;
      c.g.globalAlpha=al; for(let k=0;k<h;k+=1.5){ const q=k/h, ww=Math.max(1,w*(1-q*.8)); c.rect(x-ww/2-.5,y-k-.5,ww+1,2,FP[0]); } for(let k=0;k<h;k+=1.5){ const q=k/h, ww=Math.max(1,w*(1-q*.8)-1); c.rect(x-ww/2,y-k,ww,1.5,q<.25?FP[4]:q<.55?FP[3]:FP[2]); } c.g.globalAlpha=1; } });
    fl(t-H+1230-250);   /* 脚下一排火苗 */
    em.forEach(e=>{ const q=ph(t,H+300+e.d,3200); if(q>0&&q<1) c.px(tx+e.ox+Math.sin(t/120+e.d)*2,ty+e.oy-q*th*.8,q<.5?3:2,q<.4?FP[3]:q<.75?FP[2]:FP[1]); });   /* 火星往上飘 */
  }; };
FXF[126]=(h,f,t)=>fxRun(h,f,t,3250,fxDaiji3); FXDUR[126]={hit:1660,total:3350};   /* 大字爆（加属性收尾） */
/* 大字爆炎（Kris 2026-10-29 照总表重做）：① 张大嘴积蓄火焰，火星往嘴里卷、口中火球剧烈翻涌 → ② 一口喷出，在空中化成巨大的「大」字火焰，带着热浪越飞越大扑向对手
   → ③「大」字命中，强烈爆炎、碎石飞起、连震两下 → ④ 「大」字烙在对手身上、化成烈焰把它整个吞没 → ⑤ 灼伤：身上持续燃烧、火星往上飘，慢慢熄掉（不留烟尘） */
const DAIJI=[[[-.58,-.12],[.58,-.12]],[[0,-.62],[0,-.12]],[[0,-.12],[-.52,.58]],[[0,-.12],[.52,.58]]];   /* 「大」字的四笔（以字中心为原点，单位 = 字高） */
const fxDaiziFlame=(c,x,y,S,t,al)=>{ if(S<2) return; c.g.globalAlpha=al; for(let pass=0;pass<4;pass++) DAIJI.forEach(([a,b],si)=>{ const L=Math.hypot(b[0]-a[0],b[1]-a[1])*S, n=Math.max(2,Math.ceil(L/2)); for(let i=0;i<=n;i++){ const q=i/n, px=x+(a[0]+(b[0]-a[0])*q)*S, py=y+(a[1]+(b[1]-a[1])*q)*S, w=S*.085*(1+Math.sin(i*.9+t/45+si)*.18)*(si>1?1-q*.25:1);
      if(pass===0) c.disc(px,py,w+1.5,FP[0]); else if(pass===1) c.disc(px,py,w,FP[1]); else if(pass===2) c.disc(px+Math.sin(t/60+i)*.6,py,w*.68,FP[2]); else c.disc(px,py,Math.max(1,w*.36),(i+Math.floor(t/80))%5?FP[3]:FP[4]); } });
  for(let i=0;i<10;i++){ const [a,b]=DAIJI[i%4], q=Math.random(), px=x+(a[0]+(b[0]-a[0])*q)*S, py=y+(a[1]+(b[1]-a[1])*q)*S; c.px(px+c.rnd(-S*.12,S*.12),py-c.rnd(0,S*.18),2,Math.random()<.5?FP[3]:FP[2]); } c.g.globalAlpha=1; };   /* 火舌往外窜 */
const fxDaiji4=c=>{ let X=null; fxBeam8({pal:FP,bit:fxEmberBit,beam:()=>{},after:x=>{ X=x; return null; }})(c);
  const {fx,fy,tx,ty,th,tw,ux,uy,nx,ny,L}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p), mx=fx+ux*6, my=fy+uy*6, S1=Math.max(th*.95,26), H=1250;
  const rk=fxRocksUp(X), burn=fxFlameAfter(X,false), sw=Array.from({length:16},()=>({a:rn(0,6.28),r:rn(16,34),d:rn(0,300)}));
  X.knock(H+40,700,'translateY(-22%) rotate(-9deg)','translateY(-12%) rotate(6deg)');
  return t=>{
    /* ① 积蓄火焰 */
    if(t<760){ const p=ph(t,0,650); sw.forEach(s=>{ const q=ph(t,s.d,s.d+420); if(q<=0||q>=1) return; const r=s.r*(1-q), a=s.a+q*4; c.px(mx+Math.cos(a)*r*1.1,my+Math.sin(a)*r*.85,2,q<.5?FP[2]:FP[3]); });
      for(let i=0;i<12;i++){ const a=i/12*6.283+t/300, l=(8+p*16)*(.6+.4*Math.sin(t/50+i*2)); c.line(mx+Math.cos(a)*(4+p*6),my+Math.sin(a)*(4+p*6),mx+Math.cos(a)*l,my+Math.sin(a)*l,1,i%2?FP[2]:FP[3]); }
      fxFireBall(c,mx,my,3+p*9+(Math.floor(t/60)%2),t); }
    /* ② 释放：一口喷出，空中化成「大」字，越飞越大 */
    if(t>=600&&t<H+40){ const p=es(ph(t,700,H)), d=10+(L-10)*p, x=fx+ux*d, y=fy+uy*d-Math.sin(p*3.14)*8, S=S1*(.3+.7*p);
      if(t<900){ const q=ph(t,600,900); for(let pass=0;pass<3;pass++) for(let dd=2;dd<d;dd+=3){ const r=(3+dd/Math.max(d,1)*8)*(1-q*.6); c.disc(fx+ux*dd,fy+uy*dd,[r+1,r,r*.5][pass],[FP[0],FP[2],FP[3]][pass]); } }   /* 喷出的火流 */
      for(let j=1;j<=6;j++) fxFireBall(c,x-ux*j*S*.22,y-uy*j*S*.22,Math.max(1,S*.12-j),t);   /* 拖尾 */
      for(let i=-3;i<=3;i++){ const o=i*S*.18; c.g.globalAlpha=.6; c.line(x-ux*S*.5+nx*o,y-uy*S*.5+ny*o,x-ux*S*(1+Math.abs(i)*.12)+nx*o,y-uy*S*(1+Math.abs(i)*.12)+ny*o,1,FP[3]); c.g.globalAlpha=1; }   /* 灼热的气流 */
      fxDaiziFlame(c,x,y,S,t,1); }
    /* ③ 火焰冲击：命中爆炎 */
    if(t>=H){ c.once(H,t,()=>{ c.shake(); RtFxQuake(c,10,520); setTimeout(()=>RtFxQuake(c,6,420),300); });
      const p=ph(t,H,H+300); if(p<1){ const R=(10+p*th*.9)*(1-p*.2); c.g.globalAlpha=1-p*.6; c.disc(tx,ty,R+2,FP[0]); c.disc(tx,ty,R,FP[1]); c.disc(tx,ty,R*.75,FP[2]); c.disc(tx,ty,R*.45,FP[3]); c.disc(tx,ty,R*.2,FP[4]); c.g.globalAlpha=1;
        for(let i=0;i<16;i++){ const a=i/16*6.283, l=R*(i%2?1.9:1.4); c.line(tx+Math.cos(a)*R*.9,ty+Math.sin(a)*R*.8,tx+Math.cos(a)*l,ty+Math.sin(a)*l*.85,2,i%2?FP[3]:FP[2]); } }
      rk(t,H); fxGroundRing(X,t,H,600,FP); fxPillars(X,t,H+80,H+800,7,FP); }
    /* ④ 爆炎吞噬：「大」字烙在对手身上，慢慢化成烈焰把它包住 */
    if(t>=H&&t<2300){ const q=ph(t,H,H+200), out=t<1950?1:1-ph(t,1950,2300); fxDaiziFlame(c,tx,ty-th*.05,S1*(1+.08*Math.sin(t/70))*(1+q*.1),t,out*(t<1800?1:.7));
      if(t>=1400){ const g=ph(t,1400,1700)*out; c.g.globalAlpha=.3*g; X.gd(tx,ty,Math.max(tw,th)*.62,FP[2]); c.g.globalAlpha=1; for(let k=0;k<3;k++) fxFireRing(c,tx,ty-th*.3+k*th*.3,Math.max(tw,th)*.6,.32,t/60+k*2,g); } }
    /* ⑤ 灼伤：持续燃烧、火星往上飘 */
    burn(t-280);
    if(t>=2250) X.tw8&&0; }; };
FXF[126]=(h,f,t)=>fxRun(h,f,t,2800,fxDaiji4); FXDUR[126]={hit:1290,total:2900};   /* 大字爆炎（照总表重做） */

/* ---------- 参考 GBA 宝可梦的战斗表现（Kris 2026-10-28）：出招时背景染成这个属性的颜色（精灵不染色），命中后对手闪烁 4 次，出招的宝可梦先后缩再往前冲 ---------- */
const FXTINT={火:'rgba(120,16,0,.5)',水:'rgba(0,24,100,.4)',草:'rgba(0,56,12,.4)',电:'rgba(255,250,150,.5)',幽灵:'rgba(42,0,74,.55)',超能力:'rgba(130,0,110,.4)',冰:'rgba(150,230,255,.4)',龙:'rgba(40,20,120,.5)',恶:'rgba(10,0,22,.6)',妖精:'rgba(255,150,210,.35)',格斗:'rgba(120,34,0,.35)',地面:'rgba(80,46,12,.4)',岩石:'rgba(80,56,30,.4)',虫:'rgba(96,116,0,.35)',钢:'rgba(80,92,112,.35)',毒:'rgba(80,0,110,.4)',飞行:'rgba(150,190,255,.35)',一般:'rgba(255,255,255,.3)'};

});
