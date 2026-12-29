/* 我的宝可梦牧场 · 招式特效（四）：重点招式、状态异常
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('30-movefx-d#1',function(){
/* ===== 通用像素招式引擎结束 ===== */
/* ===== 第二阶段 · GBA / NDS 重点招式逐招精修 =====
 * 本批只替换第一阶段补齐的通用动画；原有 251 个作品（包括专属特效）原封不动。
 * 仍使用旧系统的 fxRun、FXF、FXDUR、FXSELF、fxDash、属性粒子和命中时序。
 * FXDUR.hit 是“出招拍”的时间；画布在拍开始 180ms 后出现，因此图像命中帧 = hit - 180。
 * 无烟雾；所有碎片/粒子使用宝可梦属性对应的有限像素色板。
 */
(function(){
 'use strict';
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
 const ease=x=>1-Math.pow(1-clamp(x),3);
 const s01=x=>{x=clamp(x);return x*x*(3-2*x);};
 const TAU=Math.PI*2;
 const sin=Math.sin, cos=Math.cos;
 const seed=n=>{const x=sin(n*127.1+78.233)*43758.5453;return x-Math.floor(x);};
 const alpha=(c,a,fn)=>{if(a<=0)return;c.g.save();c.g.globalAlpha=clamp(a);try{fn()}finally{c.g.restore()}};
 const pos=(x,y,r,a)=>[x+cos(a)*r,y+sin(a)*r];
 const linePts=(c,pts,w,col)=>{for(let i=1;i<pts.length;i++)c.line(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],w,col);};
 const poly=(c,x,y,r,n,rot,w,col)=>{let q=[];for(let j=0;j<=n;j++)q.push(pos(x,y,r,rot+j*TAU/n));linePts(c,q,w,col);};
 const blockDiamond=(c,x,y,rx,ry,col,edge)=>{ // 扫描式菱形晶体：真正的方形像素块
   for(let j=-ry;j<=ry;j+=2){let w=Math.max(1,rx*(1-Math.abs(j)/Math.max(1,ry)));c.rect(x-w,y+j,2*w+1,2,col);}
   if(edge)linePts(c,[[x,y-ry],[x+rx,y],[x,y+ry],[x-rx,y],[x,y-ry]],1.5,edge);
 };
 const leaf=(c,x,y,r,a,col,glint)=>{const x0=x-cos(a)*r,y0=y-sin(a)*r,x1=x+cos(a)*r,y1=y+sin(a)*r; c.line(x0,y0,x1,y1,2,col);c.line(x-sin(a)*r*.55,y+cos(a)*r*.55,x+sin(a)*r*.55,y-cos(a)*r*.55,1,col);if(glint)c.px(x,y,2,glint);};
 const sparkle=(c,x,y,r,col)=>{c.star(x,y,Math.max(1,r),col);c.px(x,y,2,'#fff');};
 const arc=(c,x,y,r,a,b,w,col)=>{const pts=[];for(let j=0;j<=22;j++){let z=a+(b-a)*j/22;pts.push(pos(x,y,r,z));}linePts(c,pts,w,col);};
 const bolt=(c,x0,y0,x1,y1,z,col,hi)=>{let pts=[];for(let j=0;j<=7;j++){let p=j/7;pts.push([x0+(x1-x0)*p+sin(j*2.4+z)*((1-p)*4+2),y0+(y1-y0)*p+cos(j*3.1+z)*4]);}linePts(c,pts,3,col);linePts(c,pts,1,hi);};
 const puff=(c,x,y,r,col)=>{c.disc(x,y,r,col);c.disc(x-r*.68,y-r*.32,r*.56,col);c.disc(x+r*.65,y-r*.4,r*.58,col);};
 const panel=(c,x,y,w,h,pal)=>{c.rect(x-w/2,y-h/2,w,h,pal[0]);c.rect(x-w/2+2,y-h/2+2,w-4,h-4,pal[1]);c.rect(x-w/2+4,y-h/2+4,w-8,h-8,pal[2]);};
 const cube=(c,x,y,r,col,light,dark)=>{blockDiamond(c,x,y,r,r*.72,col,light);c.line(x,y,x,y+r*.72,2,dark);};
 const moved=(c,q,dy=0)=>[c.fx+c.dx*clamp(q),c.fy+c.dy*clamp(q)+dy];
 const at=c=>[c.tx,c.ty];
 const caster=c=>[c.fx,c.fy];
 const C=(id)=>TCOL[MV[id][1]]||TCOL.一般;
 const impactTime=d=>d.hit-180;
 // 重点招式保留独立起手与命中动作，尾段复用原游戏各属性的成品效果。
 const end=(id,c,t,h,x=c.tx,y=c.ty,p=1)=>{
   fxReuseLegacyEnding(c,id,t,h,FXDUR[id]?FXDUR[id].total:h+950,x,y);
 };
 const rays=(c,x,y,n,r0,r1,col,spin=0,w=2)=>{for(let i=0;i<n;i++){const a=spin+i*TAU/n;c.line(x+cos(a)*r0,y+sin(a)*r0,x+cos(a)*r1,y+sin(a)*r1,w,col);}};
 const spiral=(c,x,y,r,t,col,spin=1)=>{const pts=[];for(let i=0;i<=44;i++){const q=i/44,aa=q*TAU*1.8*spin+t/280;pts.push(pos(x,y,3+r*q,aa));}linePts(c,pts,2,col);};
 const feather=(c,x,y,s,col)=>{leaf(c,x,y,s,-.8,col,'#fff');c.line(x-2,y+2,x+3,y+s*.8,1,col);};
 const hearts=(c,x,y,r,col)=>{c.disc(x-r*.32,y-r*.24,r*.54,col);c.disc(x+r*.32,y-r*.24,r*.54,col);blockDiamond(c,x,y+r*.33,r*.95,r*.72,col);};
 const glyph=(c,x,y,ch,col)=>{if(ch==='!'){c.rect(x-2,y-10,4,12,col);c.rect(x-2,y+5,4,4,col)}
 else if(ch==='Z'){c.rect(x-5,y-7,10,2,col);c.line(x+4,y-5,x-4,y+4,2,col);c.rect(x-5,y+5,10,2,col)}
 else if(ch==='+'){c.rect(x-1,y-6,3,13,col);c.rect(x-6,y-1,13,3,col)}
 else if(ch==='?'){c.rect(x-4,y-7,8,2,col);c.rect(x+3,y-4,2,5,col);c.rect(x-1,y,5,2,col);c.rect(x-1,y+2,2,2,col);c.rect(x-1,y+6,2,2,col)}
 else if(ch==='X'){c.line(x-6,y-6,x+6,y+6,2,col);c.line(x-6,y+6,x+6,y-6,2,col)}
 };
 const specs=new Map();
 function add(id,hit,total,setup,opts={}){specs.set(id,{hit,total,setup,...opts});}

 // ── 变化招式：不再是简单光点，突出每个招式自己的战术语义 ──
 add(14,1000,1690,c=>t=>{ // 剑舞：双剑交错，剑锋上举
  let x=c.fx,y=c.fy,q=ease((t-70)/680),a=t/380;
  for(let k=0;k<2;k++){let ang=a+k*Math.PI,r=16*(1-q)+9;let xx=x+cos(ang)*r,yy=y+sin(ang)*r-6*q;
    c.line(xx-3,yy+13,xx+3,yy-15-10*q,4,'#65718b');c.line(xx-2,yy+11,xx+3,yy-15-10*q,2,'#f3f9ff');
    c.rect(xx-7,yy+8,14,3,'#ffd666');c.px(xx,yy+14,3,'#926e34');}
  if(t>300){rays(c,x,y-6,8,12,19+8*q,'#fff5c0',a,2);c.ring(x,y,10+q*21,2,'#ffe188',.7);}
  end(14,c,t,820,x,y,1);
 },{self:true});
 add(347,1040,1700,c=>t=>{ // 冥想：心灵莲花、同心波纹、旋转星辰
  let x=c.fx,y=c.fy,a=t/560,q=ease(t/680);
  for(let j=0;j<3;j++)alpha(c,.55+j*.12,()=>c.ring(x,y,6+j*8+sin(a+j)*2,2,['#c74de9','#ffc5f5','#fff4ff'][j],.45));
  for(let i=0;i<6;i++){let aa=a+i*TAU/6,pt=pos(x,y,19+q*3,aa);blockDiamond(c,pt[0],pt[1],3,6,'#f1c3ff','#fff');}
  for(let j=-2;j<=2;j++)arc(c,x,y+8,12+j*2,Math.PI*1.05,Math.PI*1.95,1,'#ffdcfa');
  end(347,c,t,860,x,y,1);
 },{self:true});
 add(417,1050,1760,c=>t=>{ // 诡计：黑紫旋涡，灵感符号跳出
  let x=c.fx,y=c.fy,spin=t/270;spiral(c,x,y,22,t,'#6e36b2');spiral(c,x,y,17,-t*.75,'#d681f4',-1);
  for(let j=0;j<3;j++){let aa=spin+j*TAU/3,pt=pos(x,y,15+4*sin(spin+j),aa);glyph(c,pt[0],pt[1]-8,j===1?'!':'?',j===1?'#ffe388':'#bb8dee');}
  end(417,c,t,870,x,y);
 },{self:true});
 add(182,860,1550,c=>t=>{ // 守住：分格六角盾立起、反光，抵挡后分散
  let x=c.fx,y=c.fy,q=ease((t-80)/300),w=20*q,fade=clamp((1350-t)/260);
  alpha(c,fade,()=>{poly(c,x,y,w,6,Math.PI/6,4,'#1e826c');poly(c,x,y,w-3,6,Math.PI/6,2,'#86ffe2');
    for(let j=0;j<6;j++){const a=Math.PI/6+j*TAU/6,p=pos(x,y,w-2,a);c.line(x,y,p[0],p[1],1,'#bbfff0');}
    c.rect(x-2,y-9,4,18,'#f2fff7');c.rect(x-8,y-2,16,4,'#f2fff7');});
  if(t>630)end(182,c,t,680,x,y,1.1);
 },{self:true});
 add(164,1020,1770,c=>t=>{ // 替身：半透明木偶轮廓与残像落地
  let x=c.fx,y=c.fy,q=ease(t/590);let oy=y+12*(1-q);
  alpha(c,clamp((1550-t)/350),()=>{
    for(let j=0;j<3;j++){let xx=x+(j-1)*6*(1-q),fade=(j===1?1:.45);alpha(c,fade,()=>{
      c.disc(xx,oy-11,8,'#72c962');c.rect(xx-8,oy-6,16,15,'#55a34f');c.px(xx-3,oy-12,2,'#fff');c.px(xx+4,oy-12,2,'#fff');c.rect(xx-2,oy-7,5,2,'#285d37');
    });}c.ring(x,y,16+sin(t/180)*2,2,'#cbff94',.56);});
  end(164,c,t,840,x,y);
 },{self:true});
 add(446,1090,1900,c=>t=>{ // 隐形岩：尖锐岩刃悬浮在敌方周围，最终透明隐去
  let x=c.tx,y=c.ty+7,q=ease((t-120)/700);
  for(let j=0;j<7;j++){let a=j*TAU/7+.17,xx=x+cos(a)*(8+q*21),yy=y+sin(a)*(8+q*14),r=6+(j%3)*2;
    alpha(c,clamp((1450-t)/420),()=>{blockDiamond(c,xx,yy-8*q,r*.7,r*1.5,'#9b8d78','#f5e9be');c.line(xx,yy-r,xx+3,yy+r/2,1,'#635d56');});}
  if(t>520)end(446,c,t,910,x,y,.85);
 });
 function caltrops(id,col,light){return c=>t=>{let x=c.tx,y=c.ty+c.th*.44,q=ease((t-120)/710);
   for(let j=0;j<5;j++){const xx=x+(j-2)*12, yy=y+(j%2?3:-2);const fly=(1-q)*(30+j*10),a=t/520+j;
     c.line(xx-6,yy-fly+2,xx,yy-fly-9,3,col);c.line(xx,yy-fly-9,xx+6,yy-fly+2,3,light);c.px(xx,yy-fly,3,col);
     if(q>.55)c.px(xx,yy+2,2,light);}
   end(id,c,t,940,x,y,.78);};}
 add(191,1120,1740,caltrops(191,'#916c42','#e8cb88'));
 add(390,1120,1790,c=>t=>{let x=c.tx,y=c.ty+c.th*.43,q=ease((t-120)/710);
   for(let j=0;j<6;j++){const xx=x+(j-2.5)*11,yy=y+(j%3)*3-(1-q)*35;
     blockDiamond(c,xx,yy,4,10,'#9e40ac','#f5b9ff');c.line(xx-5,yy+5,xx+5,yy+5,2,'#5a2473');
     if(t>450)c.disc(xx+sin(t/150+j)*4,yy-8-(t/80+j*6)%14,1+j%2,'#ce83e9');}
   end(390,c,t,940,x,y,.9);});
 add(564,1100,1820,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-130)/780),rad=28*q;
   for(let i=0;i<8;i++){let a=i*TAU/8+t/1600,p=pos(x,y,rad,a);c.line(x,y,p[0],p[1],1.8,'#e0f3cf');}
   for(let j=1;j<=3;j++)poly(c,x,y,rad*j/3,8,t/1600,1.6,j%2?'#97c982':'#efffd6');
   for(let j=0;j<6;j++)c.px(x+cos(j*1.7)*rad*.7,y+sin(j*1.7)*rad*.7+q*5,2,'#eaffad');
   end(564,c,t,920,x,y,.8);});
 add(86,1010,1710,c=>t=>{let q=ease((t-150)/690),x=c.tx,y=c.ty;
   for(let j=0;j<4;j++){let a=t/220+j*TAU/4,rr=8+q*16,p=pos(x,y,rr,a);
     bolt(c,c.fx,c.fy,p[0],p[1],j+t/120,'#ddae13','#fffbc0');}
   for(let j=0;j<3;j++)c.ring(x,y,7+((t/5+j*13)%35),1.5,j%2?'#fffbd4':'#ffe236',.8);
   end(86,c,t,830,x,y);});
 add(92,1080,1800,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-60)/800),u=t/170;
   for(let j=0;j<7;j++){let xx=x+sin(u+j*1.6)*16,yy=y+cos(u+j*1.2)*10+(1-q)*28;
     c.disc(xx,yy,2+j%3,j%2?'#822b8a':'#d569ec');c.px(xx-1,yy-2,1,'#f7d0ff');}
   spiral(c,x,y,18,t,'#8e368f');
   end(92,c,t,900,x,y);});
 add(95,1060,1750,c=>t=>{let x=c.tx,y=c.ty,spin=t/380;
   for(let j=0;j<4;j++)arc(c,x,y,7+j*7+sin(spin+j)*2,spin+j*.7,spin+j*.7+Math.PI*1.6,2,j%2?'#f6beff':'#9e58bc');
   for(let j=0;j<3;j++)glyph(c,x-12+j*13,y-20-j*5+sin(spin+j)*4,'Z','#e0b7ff');
   end(95,c,t,880,x,y,.8);});
 add(269,930,1570,c=>t=>{let x=c.tx,y=c.ty-12,q=ease(t/530);
   for(let j=0;j<3;j++){const xx=x+(j-1)*12,yy=y-12-q*12+sin(t/115+j)*4;
      glyph(c,xx,yy,'!',j===1?'#fff2af':'#ee5362');}
   c.ring(x,y+9,10+sin(t/100)*2,2,'#932e4a',.55);
   end(269,c,t,750,x,y,.9);});
 add(366,1040,1740,c=>t=>{let w=c.cw/c.K,h=c.ch/c.K,q=ease(t/850);
   for(let j=0;j<7;j++){let xx=(t/7+j*41)%(w+65)-30,yy=h*.2+j*h*.1;
     for(let k=0;k<3;k++){let off=k*4;c.line(xx-18,yy+off,xx+10+q*16,yy-4+off,2,k===1?'#ecfff2':'#8bdcb6');}
     leaf(c,xx+16,yy-6,3,j+t/350,'#d5fff0');}
   end(366,c,t,860,c.fx,c.fy,.85);});
 add(433,1200,2180,c=>t=>{let w=c.cw/c.K,h=c.ch/c.K,q=ease(t/550);
   alpha(c,clamp((1900-t)/470)*.8,()=>{
     for(let k=0;k<8;k++){let x=w*(k/7),a=sin(t/380+k*.8)*5;c.line(x+a,0,w-x-a,h,1.5,k%2?'#bf85ec':'#7859b0');}
     for(let j=0;j<8;j++){let y=h*(j/7),a=sin(t/380+j)*3;c.line(0,y+a,w,y-a,1.5,j%2?'#d2a1fe':'#885bcb');}
     c.ring(w/2,h/2,17+q*60,3,'#ffe9ff',.65);
     poly(c,w/2,h/2,9+q*20,4,Math.PI/4+t/180,2,'#f8e1ff');});
   end(433,c,t,1020,w/2,h/2,1.2);});
 function wall(id,cols){return c=>t=>{let x=c.fx,y=c.fy,q=ease((t-100)/400),fade=clamp((1510-t)/330),w=23*q,h=34*q;
   alpha(c,fade,()=>{panel(c,x+8,y,w,h,cols);for(let j=0;j<4;j++){let yy=y-h/2+(j+.5)*h/4;c.line(x+8-w/2,yy,x+8+w/2,yy,1,'#ffffffbb');}
     c.line(x+8-w/2,y-h/2,x+8+w/2,y+h/2,2,'#fff');
     if(id===115)poly(c,x+8,y,9*q,4,t/500,2,'#fff7ba');else c.ring(x+8,y,10*q,2,'#c3efff',.6);});
   end(id,c,t,820,x+8,y,.9);};}
 add(113,1000,1690,wall(113,['#3e74ad','#72cbff','#bfeeff']),{self:true});
 add(115,1000,1690,wall(115,['#8c6b3c','#e5bf64','#fff0ad']),{self:true});
 add(355,990,1640,c=>t=>{let x=c.fx,y=c.fy,q=ease(t/650);
   for(let j=0;j<13;j++){let a=seed(j+4)*TAU,rr=22*(1-q*.8),xx=x+cos(a)*rr+sin(t/160+j)*2,yy=y-23+(t/22+j*7)%46;
     feather(c,xx,yy,2+j%3,j%2?'#f4fcff':'#94cbda');}
   for(let j=0;j<3;j++)glyph(c,x+(j-1)*9,y+14-j*8-(t/15)%23,'+','#c8ffdc');
   end(355,c,t,810,x,y);},{self:true});
 add(105,1010,1650,c=>t=>{let x=c.fx,y=c.fy,q=ease(t/720);
   for(let j=0;j<20;j++){let a=seed(j+3)*TAU,xx=x+cos(a)*(21-17*q),yy=y+sin(a)*(23-17*q)+sin(t/100+j)*2;
     c.px(xx,yy,2+j%2,j%4?'#76db8f':'#fff3b4');}
   for(let j=0;j<4;j++)glyph(c,x+cos(j*TAU/4)*12,y+sin(j*TAU/4)*12,'+','#deffcb');
   c.ring(x,y,12+sin(t/170)*3,2,'#7bebba');end(105,c,t,830,x,y);},{self:true});
 add(504,1080,1800,c=>t=>{let x=c.fx,y=c.fy,q=ease(t/720),rr=13+q*7;
   if(t<660){poly(c,x,y,rr,6,Math.PI/6,4,'#e3e0c2');for(let i=0;i<4;i++){let a=i*TAU/4;c.line(x,y,x+cos(a)*rr,y+sin(a)*rr,2,'#75644d');}}
   else for(let j=0;j<7;j++){let a=TAU*j/7,rad=(t-640)/13,p=pos(x,y,rad,a);blockDiamond(c,p[0],p[1],4,7,'#e3d7b2','#fff5d7');}
   for(let j=0;j<3;j++){let yy=y+20-(t/8+j*11)%35;c.line(x+(j-1)*7,yy+4,x+(j-1)*7,yy-5,3,j===1?'#fff7a0':'#80dd91');}
   end(504,c,t,900,x,y);},{self:true});
 add(483,1110,1900,c=>t=>{let x=c.fx,y=c.fy,a=t/350;
   for(let j=0;j<6;j++){let aa=a+j*TAU/6,r=16+sin(a+j)*6,p=pos(x,y,r,aa);
     c.disc(p[0]-4,p[1],4,j%2?'#f8a5eb':'#fff4b5');c.disc(p[0]+4,p[1],4,j%2?'#aa7bf2':'#c7ffab');
     c.line(p[0],p[1]-3,p[0],p[1]+5,2,'#6f347e');c.px(p[0],p[1],2,'#fff');}
   spiral(c,x,y,13,t,'#f3caef');
   end(483,c,t,930,x,y);},{self:true});
 add(73,1020,1780,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-40)/620),p=moved(c,q,-9*sin(q*Math.PI));
   if(t<780){c.disc(p[0],p[1],4,'#548c31');c.px(p[0]-1,p[1]-2,2,'#e5ffab');}
   if(t>530){let g=ease((t-530)/570);for(let j=0;j<4;j++){let a=TAU*j/4+t/750,r=3+g*19,cx=x+cos(a)*r,cy=y+sin(a)*r*.68;
     c.line(x,y,cx,cy,2,'#45893c');leaf(c,cx,cy,4,a,'#a4e879','#e8ffcb');}}
   end(73,c,t,840,x,y,.85);});
 add(147,1050,1820,c=>t=>{let x=c.tx,y=c.ty,q=ease(t/720);
   for(let j=0;j<26;j++){let px=x+(seed(j+12)-.5)*53,py=y-44+(t/18+j*17)%61;
     puff(c,px,py,1+j%3,j%3?'#c5e39d':'#efffd2');}
   for(let j=0;j<3;j++)if(t>500)glyph(c,x+j*10-10,y-17-j*7-sin(t/240+j)*3,'Z','#e6ffcf');
   end(147,c,t,870,x,y,.8);});
 add(187,1060,1850,c=>t=>{let x=c.fx,y=c.fy; c.disc(x,y+8,17,'#8f6a47');c.disc(x,y+8,13,'#ffdeb2');
   for(let j=0;j<4;j++){let u=(t-j*180)/140;if(u<0||u>1)continue;
     let xx=x+(j%2?-1:1)*10,yy=y-7+u*18;c.line(xx-8,yy-20,xx,yy,3,'#f5eed6');
     c.ring(xx,yy+8,2+u*13,2,'#ffebad',.6);}
   for(let i=0;i<5;i++)c.px(x+(i-2)*6,y-25-(t/20+i*13)%17,2,'#ffca56');
   end(187,c,t,880,x,y,1.1);},{self:true});
 add(204,980,1690,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-130)/620);
   for(let j=0;j<7;j++){let a=j*TAU/7,pt=pos(x,y,14+sin(t/220+j)*5,a);
     hearts(c,pt[0],pt[1]-(1-q)*20,2+j%2,j%2?'#ff9acb':'#ffe7ed');}
   end(204,c,t,800,x,y);});
 add(97,990,1650,c=>t=>{let x=c.fx,y=c.fy,q=ease(t/710);
   for(let j=0;j<4;j++){let xx=x+(j-1.5)*14*(1-q),yy=y+sin(t/180+j)*4;
     alpha(c,.2+j*.12,()=>{poly(c,xx,yy,12,4,Math.PI/4,2,'#b6e6ff');c.line(xx-10,yy,xx-25,yy,2,'#d9f6ff');});}
   for(let j=0;j<8;j++)c.line(x-27+(j%3)*7,y-22+j*6,x+25,y-22+j*6,1,j%2?'#fff':'#83ceff');
   end(97,c,t,820,x,y);},{self:true});
 add(156,960,1640,c=>t=>{let x=c.fx,y=c.fy;
   for(let j=0;j<5;j++){let xx=x+(j-2)*8,yy=y-9-j*4-sin(t/250+j)*3;
     glyph(c,xx,yy,'Z',j%2?'#ffe8ee':'#b5c9ef');}
   c.ring(x,y,15+sin(t/190)*2,2,'#b4d6ff',.7);
   end(156,c,t,780,x,y,.75);},{self:true});
 add(339,1000,1730,c=>t=>{let x=c.fx,y=c.fy,a=t/290;
   for(let k=0;k<4;k++){let q=ease((t-k*100)/480),r=16+sin(a+k)*3;
     arc(c,x,y,r,k*TAU/4+a*.6,k*TAU/4+a*.6+Math.PI*.7,3,k%2?'#ffd0ad':'#df6540');
     c.line(x+(k-1.5)*6,y+15-q*28,x+(k-1.5)*6,y+10-q*28,3,'#fff4b8');}
   end(339,c,t,820,x,y);},{self:true});

 // ── 攻击招式：单独定义蓄力/轨迹/撞击，保留接触招式的原有移动机制 ──
 add(389,880,1550,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-90)/570);
   for(let j=0;j<4;j++){let xx=x-(1-q)*35+j*5,yy=y+(j-1.5)*7;
     c.line(xx-13,yy+9,xx+8,yy-8,4,j%2?'#392445':'#a562bb');}
   if(t>460){c.line(x-17,y+16,x+18,y-20,5,'#e0b7ff');c.line(x-15,y+14,x+16,y-18,2,'#fff');}
   end(389,c,t,700,x,y,1.2);});
 add(425,930,1550,c=>t=>{let q=ease((t-60)/700),x=c.tx,y=c.ty;
   for(let j=0;j<6;j++){let p=clamp(q-j*.065),xx=c.fx+c.dx*p,yy=c.fy+c.dy*p+14+sin(t/130+j)*2;
     c.disc(xx,yy,3+j%2,j%2?'#422362':'#8155ae');}
   if(t>560){for(let j=0;j<4;j++){let xx=x+(j-1.5)*7,dy=ease((t-560)/250);
     c.line(xx,y+17,xx+(j-1.5)*3,y+17-32*dy,3,'#ba90ed');}}
   end(425,c,t,750,x,y);});
 add(282,910,1600,c=>t=>{let x=c.tx,y=c.ty,sw=ease((t-150)/530);
   for(let k=0;k<3;k++){let xx=x-20+sw*26,yy=y-18+sw*15+(k-1)*7;
     c.line(xx-15,yy+6,xx+14,yy-8,3,k%2?'#b98ab7':'#4a345d');}
   if(t>480){c.rect(x-6,y-12,15,21,'#5f376b');c.rect(x-11,y-8,7,14,'#8b4b9e');c.line(x-10,y+12,x+11,y-7,3,'#f9d9ff');}
   end(282,c,t,730,x,y,1.1);});
 add(370,1060,1830,c=>t=>{let x=c.tx,y=c.ty;
   for(let j=0;j<5;j++){let z=(t-100-j*132)/170;if(z<0||z>1)continue;const aa=j*Math.PI*.8,r=(1-z)*18;
     let xx=x+cos(aa)*r,yy=y+sin(aa)*r;
     c.disc(xx,yy,6,'#a7432b');c.disc(xx-2,yy-2,4,'#ffbf81');
     rays(c,xx,yy,7,6,17*(1-z*.6),'#ffe9be',aa,2);}
   end(370,c,t,880,x,y,1.25);
 });
 add(276,1040,1780,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-110)/610);
   for(let k=0;k<4;k++){let a=k*TAU/4+q*1.2;c.line(x+cos(a)*15,y+sin(a)*15,x+cos(a)*30*(1-q),y+sin(a)*30*(1-q),3,'#ffdb9a');}
   blockDiamond(c,x,y+13-27*q,12,16,'#ac5835','#ffe3b8');c.disc(x,y+5-22*q,7,'#ffbb63');
   end(276,c,t,860,x,y,1.35);});
 add(369,980,1720,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-110)/640);
   let pts=[[c.fx,c.fy],[c.fx+c.dx*.28,c.fy+c.dy*.12-17],[c.fx+c.dx*.55,c.fy+c.dy*.5+13],[x,y]];
   for(let j=1;j<pts.length;j++){let f=clamp((q-(j-1)/3)*3),a=pts[j-1],b=pts[j];c.line(a[0],a[1],a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,3,j%2?'#d4ff9a':'#52934f');}
   if(t>670){for(let j=0;j<5;j++){let px=x-c.dx*clamp((t-640)/720),py=y-c.dy*clamp((t-640)/720)+(j-2)*4;
     leaf(c,px,py,3,t/260+j,'#8ed77e','#fff');}}
   end(369,c,t,800,x,y);});
 add(521,1050,1840,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-130)/730);
   for(let j=0;j<5;j++){let s=clamp(q-j*.075),pt=moved(c,s);bolt(c,c.fx,c.fy,pt[0],pt[1],j+t/120,'#e9bc25','#fffbd8');}
   if(t>650)for(let k=0;k<3;k++){let pt=pos(x,y,15+sin(t/85+k)*5,k*TAU/3+t/110);bolt(c,x,y,pt[0],pt[1],t/100,'#ffe23d','#fff');}
   end(521,c,t,870,x,y,1.2);});
 add(444,1170,2050,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-180)/770);
   for(let j=0;j<7;j++){let xx=x+(j-3)*10,yy=y+22,hh=q*(20+seed(j)*33);
     if(t<1420){blockDiamond(c,xx,yy-hh*.5,4+j%3,hh*.5,'#877f6a','#dfceb3');c.line(xx,yy-hh,xx-2,yy,2,'#55534f');}
     else{let a=(j-3)*.75,p=pos(xx,yy-hh*.5,(t-1420)/10,a);blockDiamond(c,p[0],p[1],3,5,'#aea28b');}}
   end(444,c,t,990,x,y,1.25);});
 add(317,1080,1930,c=>t=>{let x=c.tx,y=c.ty;
   for(let j=0;j<5;j++){let aa=j*TAU/5,r=35-ease((t-j*100)/710)*24,p=pos(x,y,r,aa);
     cube(c,p[0],p[1],7+j%3,'#8b7e66','#e9d7b6','#4b453a');
     if(t>620)c.line(p[0]-6,p[1]+8,p[0]+7,p[1]-6,2,'#d9c59e');}
   end(317,c,t,900,x,y,1);});
 add(414,1120,2050,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-80)/790);
   for(let j=0;j<7;j++){let aa=j*TAU/7,p=pos(x,y,7+q*28,aa);
     c.line(x,y,p[0],p[1],2,j%2?'#b78a3c':'#6b4a29');c.line(p[0]-5,p[1]-3,p[0]+3,p[1]+6,2,'#e6ba62');}
   if(t>480){for(let i=0;i<5;i++){let xx=x+(i-2)*10,hh=clamp((t-480-i*80)/430)*19;c.rect(xx-4,y+20-hh,8,hh+2,i%2?'#cd8b3f':'#f2c56c');c.px(xx,y+20-hh,4,'#fff0a6');}}
   end(414,c,t,940,x,y,1.25);});
 add(605,1110,1900,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-50)/820);
   for(let j=0;j<9;j++){let a=j*TAU/9+t/1200,r=8+q*24,p=pos(x,y,r,a);
     blockDiamond(c,p[0],p[1],3+j%3,7+j%3,['#f6acfa','#affff4','#ffeaaa'][j%3],'#fff');}
   for(let j=0;j<3;j++){let r=8+q*(j*11+10);c.ring(x,y,r,2,['#ffcefa','#c0e6ff','#fff8c2'][j],.8);}
   rays(c,x,y,12,6,20+q*20,'#fff',t/800,2);
   end(605,c,t,930,x,y,1.2);});
 add(402,990,1740,c=>t=>{let q=ease((t-100)/650);
   for(let j=0;j<3;j++){let v=clamp(q+j*.045),pt=moved(c,v,-20*sin(Math.PI*v)+(j-1)*5);
     c.disc(pt[0],pt[1],5,'#4d923b');c.disc(pt[0]-1,pt[1]-2,3,'#a9e75e');c.px(pt[0]+1,pt[1]-3,1,'#faffb2');}
   if(t>620)for(let j=0;j<8;j++){let a=j*TAU/8,p=pos(c.tx,c.ty,7+(t-620)/19,a);leaf(c,p[0],p[1],4,a,'#b4e875','#fff');}
   end(402,c,t,810,c.tx,c.ty);});
 add(473,1070,1930,c=>t=>{let q=ease((t-140)/770),x=c.tx,y=c.ty;
   for(let j=0;j<7;j++){let v=clamp((q-j*.08)/(1-j*.08)),pt=moved(c,v,sin(v*TAU+j)*8);
     let a=t/300+j,sz=4+j%3;blockDiamond(c,pt[0],pt[1],sz,sz*1.7,j%2?'#db82dd':'#8f4ba5','#ffdbf4');
     c.line(pt[0],pt[1],pt[0]-c.ux*8,pt[1]-c.uy*8,1,'#f3bafa');}
   end(473,c,t,890,x,y,1.1);});
 add(555,1050,1800,c=>t=>{let x=c.tx,y=c.ty;
   for(let j=0;j<4;j++){let q=clamp((t-j*150)/730),pt=moved(c,q),r=4+q*13;
     arc(c,pt[0],pt[1],r,-Math.PI*.6,Math.PI*.6,3,j%2?'#9674bf':'#372b55');
     arc(c,pt[0],pt[1],r+3,Math.PI*.4,Math.PI*1.6,2,'#cdb3e9');}
   if(t>600)for(let j=0;j<5;j++)glyph(c,x+(j-2)*10,y-15+sin(j+t/170)*7,'!',j%2?'#e9c6fc':'#ac85cc');
   end(555,c,t,870,x,y,1);});
 add(542,1220,2150,c=>t=>{let x=c.tx,y=c.ty,a=t/200,q=ease((t-110)/870);
   for(let j=0;j<8;j++){let r=5+j*5+q*8,z=a+j*.86,xx=x+cos(z)*r,yy=y+sin(z)*r*.55;
     arc(c,x,y,r,z,z+Math.PI*1.15,2,j%2?'#bdf5ed':'#d9fff6');
     leaf(c,xx,yy,3,z,'#9be5ae');}
   for(let j=0;j<8;j++){let xx=(t/9+j*32)%(c.cw/c.K+30)-15,yy=(j*.123+.16)*c.ch/c.K;
     c.line(xx-15,yy+5,xx+6,yy-4,1,'#edfff6');}
   end(542,c,t,1040,x,y,1.1);});
 add(331,1170,1970,c=>t=>{ // 种子机关枪：连续五发，不填充烟雾
   for(let j=0;j<5;j++){let q=clamp((t-110-j*142)/490);if(q<=0||q>=1)continue;
     const pt=moved(c,q,sin(q*TAU+j)*3);c.disc(pt[0],pt[1],3,'#447f2c');c.px(pt[0]-1,pt[1]-1,2,'#d4f084');
     if(q>.83)rays(c,pt[0],pt[1],5,3,10,'#caff8f',j,1);}
   end(331,c,t,990,c.tx,c.ty,1.1);
 },{pre:[620,760,900]});
 add(76,1410,2390,c=>{ // 日光束：真正复用原作者 fxBeam8 光束骨架（仍保持原命中 1410ms）
   // 使用原版光束的光球聚能 / 炮口蓄力 / 延展光柱 / 收束 / 命中震动 / 像素爆光。
   const SOL=['#134a25','#2c8b38','#7ddd65','#dfff9b','#fffce2'];
   const draw=fxBeam8({
     pal:SOL,
     bit:(X,x,y,size,angle)=>fxLeaf(X,x,y,Math.max(1.3,size*.8),angle),
     gather:(X,t,p)=>{ // 从空中吸入金黄色日光，绿叶绕着光球旋转
       const {c,fx,fy}=X;
       for(let j=0;j<14;j++){
         const a=j*Math.PI*2/14+t/550, dist=34*(1-p)+6+(j%3)*2;
         const xx=fx+Math.cos(a)*dist, yy=fy+Math.sin(a)*dist*.7-5;
         c.px(xx,yy,j%3===0?3:2,j%2?'#ffe783':'#fffbc1');
         if(j%3===0) c.line(xx,yy-11+4*p,xx,yy-3+4*p,1,'#fff3b3');
         if(j%4===0) fxLeaf(X,xx,yy,2.3,a+.8);
       }
       for(let j=0;j<3;j++) X.c.ring(fx,fy,10+(j*8)*(1-p),1,j%2?'#eaff9c':'#ffd86a',.72);
     },
     charge:(X,t,p)=>{ // 经典光束模板的前摇阶段增加日光同心环
       for(let j=0;j<3;j++){
         const r=12+(j*6)*(1-p), col=j%2?'#faffab':'#ffe783';
         X.c.ring(X.fx,X.fy,r,2,col,.8);
       }
       for(let i=0;i<6;i++){
         const a=i*Math.PI/3+t/240, r=16+(1-p)*12;
         X.star(X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.7,1,'#fffbd6');
       }
     },
     beam:(X,t,len,tail)=>{ // 五层像素光柱：深绿边框、翠绿、黄绿、白金色核心
       const {c,fx,fy,ux,uy,nx,ny,BL}=X;
       if(len<=tail+1)return;
       for(let d=Math.max(0,tail);d<=len;d+=2){
         const q=d/Math.max(1,BL), wiggle=Math.sin(d*.21-t/46)*1.3*(.2+q*.8);
         const xx=fx+ux*d+nx*wiggle, yy=fy+uy*d+ny*wiggle;
         c.px(xx,yy,16,SOL[0]); c.px(xx,yy,13,SOL[1]);
         c.px(xx,yy,9,SOL[2]); c.px(xx,yy,5,SOL[3]); c.px(xx,yy,2,SOL[4]);
       }
       // 沿着光柱前进的像素光环与小叶片，沿用原版的光束方向向量
       for(let k=0;k<4;k++){
         const d=(len-tail)*((k/4+t/600)%1)+tail;
         if(d>len-3)continue;
         const x=fx+ux*d,y=fy+uy*d;
         for(let j=0;j<11;j++){
           const a=j*Math.PI*2/11, rr=10+(k%2)*2;
           c.px(x+nx*Math.cos(a)*rr+ux*Math.sin(a)*rr*.22,
                y+ny*Math.cos(a)*rr+uy*Math.sin(a)*rr*.22,
                2,j%3?'#efffaa':'#fffbd3');
         }
       }
       for(let k=0;k<7;k++){
         const d=(len-tail)*((k/7+t/890)%1)+tail, o=Math.sin(k*2.7+t/130)*(9+(k%3)*3);
         fxLeaf(X,fx+ux*d+nx*o,fy+uy*d+ny*o,2.1+k%2, t/220+k);
       }
     },
     after:X=>{ // 光束结束后少量叶片升起；真正的收尾仍交给原来的草系尾段
       const drops=Array.from({length:10},(_,i)=>({
         x:X.rn(-X.tw*.52,X.tw*.52), y:X.rn(-X.th*.12,X.th*.32),
         delay:i*37, size:2+(i%3), sway:i*1.37
       }));
       return t=>{ for(const d of drops){
         const p=X.ph(t,1210+d.delay,1930);
         if(p<=0||p>=1)continue;
         fxLeaf(X,X.tx+d.x+Math.sin(t/180+d.sway)*4,
                   X.ty+d.y-p*X.th*.75,d.size*(1-p*.4),t/550+d.sway);
       }};
     }
   })(c);
   // 将原光束 880ms 的撞击准确对齐原游戏日光束 1410ms 的伤害拍点
   // 其中 fxRun 的画布计时比 FXDUR.hit 早约 180ms，故视觉命中 1230ms。
   const timeline=t=>{
     if(t<850)return t*500/850;                     // 更长的日光汇聚
     if(t<1080)return 500+(t-850)*200/230;          // 凝聚后蓄力
     if(t<1230)return 700+(t-1080)*180/150;         // 光柱贯穿
     if(t<1530)return 880+(t-1230)*300/300;         // 命中闪光 / 光柱撤回
     return 1180+(t-1530)*1020/860;                 // 颗粒消散
   };
   return t=>{
     draw(timeline(t));
     fxReuseLegacyEnding(c,76,t,1230,2390,c.tx,c.ty); // 原作草系属性收尾，无烟雾
   };
 });
 add(583,1010,1780,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-50)/750);
   for(let j=0;j<8;j++){const aa=j*TAU/8+t/500,pt=pos(x,y,8+q*14,aa);
     hearts(c,pt[0],pt[1]+sin(t/140+j)*3,3,j%2?'#f6a1b7':'#fff1ae');}
   rays(c,x,y,9,5,15+q*14,'#fff',t/600,2);
   end(583,c,t,830,x,y,1.1);});
 add(776,1040,1760,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-90)/690);
   for(let j=0;j<3;j++)poly(c,x,y,10+q*(18+j*8),6,Math.PI/6,3,j%2?'#a5b2ba':'#fff3b9');
   c.disc(x-18*(1-q),y+12*(1-q),8,'#858aa0');c.disc(x-18*(1-q),y+12*(1-q),5,'#f2e3bb');
   end(776,c,t,860,x,y,1.2);});
 add(398,980,1690,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-110)/660);
   for(let j=0;j<4;j++){let aa=(j-1.5)*.43,ex=x+cos(aa)*20*(1-q),ey=y+sin(aa)*20*(1-q);
     c.line(ex-15,ey+16,ex+9,ey-9,4,'#71347c');c.line(ex-12,ey+13,ex+8,ey-8,2,'#e5a5ec');
     c.disc(ex+9,ey-9,2,'#b5f77c');}
   end(398,c,t,800,x,y,1);});
 add(527,1110,1850,c=>t=>{let x=c.tx,y=c.ty,q=ease((t-130)/780),r=24*q;
   for(let i=0;i<6;i++){let xx=x+(i-2.5)*r/3;c.line(xx,y-r,xx,y+r,2,i%2?'#fcef7a':'#e9af23');}
   for(let j=0;j<6;j++){let yy=y+(j-2.5)*r/3;c.line(x-r,yy,x+r,yy,2,j%2?'#fffad0':'#ffd030');}
   for(let j=0;j<6;j++){let a=j*TAU/6+t/190,p=pos(x,y,r*.8,a);bolt(c,x,y,p[0],p[1],j,'#ffe34d','#fff');}
   end(527,c,t,930,x,y);});
 add(88,1040,1720,c=>t=>{let x=c.tx,y=c.ty;
   for(let j=0;j<5;j++){let q=ease((t-70-j*90)/690),xx=x+(j-2)*14,yy=y-60+q*63;
     cube(c,xx,yy,6+j%3,'#8b7d6b','#e0d6c0','#55534e');}
   end(88,c,t,860,x,y,1);});

 // 建立注册表：只覆盖原本没有特效的招式，所有原有专属招式优先。
 const old=window._PHASE2_ORIGINAL_FX_IDS || null;
 // 原有专属列表由第一阶段补齐前的动画编号集合建立；不碰有作者版本的招式。
 const original=new Set(old||[1,3,4,5,7,8,9,10,11,15,20,21,23,24,25,29,30,31,33,34,35,36,37,38,44,52,53,55,56,57,58,59,61,62,63,70,83,85,89,94,98,99,110,114,126,127,128,130,136,146,152,154,157,158,163,167,172,177,181,183,188,190,196,200,206,211,221,223,225,229,231,232,239,240,241,242,245,247,250,252,257,258,261,263,264,284,291,299,305,306,307,308,309,311,315,319,323,325,330,333,334,337,343,349,351,352,353,362,371,387,394,396,399,401,403,405,406,407,409,410,411,412,416,418,419,420,421,422,423,424,430,434,436,437,442,443,450,453,458,459,460,463,475,481,482,488,490,503,508,510,514,517,524,525,530,534,540,541,543,544,545,549,551,552,553,554,556,557,558,573,585,586,588,592,594,595,612,618,619,620,664,665,674,677,680,682,684,687,688,691,692,694,704,706,710,713,718,720,721,730,733,735,739,742,744,745,746,751,755,775,780,784,795,796,798,799,807,812,813,818,820,824,827,833,834,836,853,856,857,859,860,861,862,865,871,872,873,874,876,883,886,887,889,890,891,893,895,907,908,911,915]);
 let added=0,skipped=0;const details=[];
 for(const [id,d] of specs){
   if(!MV[id]||original.has(id)){skipped++;continue;}
   if(d.self)FXSELF.add(id);
   if(d.still)FXSTILL.add(id);
   const factory=d.setup;
   FXF[id]=(host,from,to)=>fxRun(host,from,to,d.total,factory);
   FXDUR[id]={hit:d.hit,total:d.total,...(d.pre?{pre:d.pre}:{}),...(d.own?{own:true}:{}),...(d.gap?{gap:d.gap}:{})};
   added++;details.push({id,name:MV[id][0],type:MV[id][1],hit:d.hit,total:d.total});
 }
 window.PIXEL_FX_PHASE2={legacyEnding:true,count:added,skipped,details,coverage:Object.keys(MV).filter(k=>FXF[k]&&FXDUR[k]).length};
 console.info('[像素招式特效·第二阶段] 热门招式专属动画',window.PIXEL_FX_PHASE2);
})();
/* ===== 第二阶段 · 重点招式精修结束 ===== */

/* ===== 第四阶段 · 复用原版光束骨架 =====
 * 对“光束 / 光炮 / 波动 / 加农 / 闪光”类、且原作者未单独做过的招式，
 * 优先改为调用现有光束型成品动画，统一前摇、束体与命中节奏。
 * 已经在第二阶段专门精修、且更适合独立表现的招式（如日光束）保留不动。
 */
(function(){
  'use strict';
  const original=new Set(window._PHASE2_ORIGINAL_FX_IDS||[]);
  const sourceIds=[53,56,58,61,62,63,76,85,295,399,406,430,618];
  const sourceFX={};
  sourceIds.forEach(id=>{ if(FXF[id]&&FXDUR[id]) sourceFX[id]={fx:FXF[id],dur:{...FXDUR[id]}}; });
  const swapped=[];
  function mirrorSets(id,src){
    [FXSELF,FXBODY,FXSTILL].forEach(S=>{ if(!S||!S.add)return; if(S.has(src)) S.add(id); else if(S.delete) S.delete(id); });
  }
  function useBeamTemplate(id,src,label){
    if(!MV[id]||original.has(id)||!sourceFX[src]) return false;
    FXF[id]=(host,from,to)=>sourceFX[src].fx(host,from,to);
    FXDUR[id]={...sourceFX[src].dur};
    mirrorSets(id,src);
    swapped.push({id,name:MV[id][0],type:MV[id][1],source:src,sourceName:MV[src]?MV[src][0]:String(src),label});
    return true;
  }

  // 超能力光线：接到既有的超能系远程发射骨架
  useBeamTemplate(60,295,'psychic-beam');   // 幻象光线 → 洁净光芒骨架
  useBeamTemplate(888,295,'psychic-beam');  // 双光束 → 洁净光芒骨架

  // 电系光束 / 光炮：接到现成电束节奏
  useBeamTemplate(192,85,'electric-beam');  // 电磁炮 → 十万伏特骨架
  useBeamTemplate(451,85,'electric-beam');  // 充电光束 → 十万伏特骨架
  useBeamTemplate(905,85,'electric-beam');  // 电光束 → 十万伏特骨架

  // 草 / 妖精加农：接到日光束的蓄力+贯穿骨架
  useBeamTemplate(465,76,'solar-beam');     // 种子闪光 → 日光束骨架
  useBeamTemplate(705,76,'solar-beam');     // 花朵加农炮 → 日光束骨架
  useBeamTemplate(902,76,'solar-beam');     // 刷刷茶炮 → 日光束骨架

  // 一般系高能光炮 / 嘴炮：接到破坏光线骨架
  useBeamTemplate(546,63,'hyper-beam');     // 高科技光炮 → 破坏光线骨架
  useBeamTemplate(690,63,'hyper-beam');     // 鸟嘴加农炮 → 破坏光线骨架

  // 地脉波动：接到根源波动骨架，更像场地前推型波束
  useBeamTemplate(805,618,'ground-wave');   // 大地波动 → 根源波动骨架

  window.PIXEL_FX_BEAM_BRIDGE={count:swapped.length,details:swapped};
  console.info('[像素招式特效·第四阶段] 光束骨架复用',window.PIXEL_FX_BEAM_BRIDGE);
})();
/* ===== 第四阶段 · 光束骨架复用结束 ===== */




/* ===== 第五阶段 · 扩充模板桥接（拳 / 波动 / 斩击 / 爆炸 / 场地） =====
 * 目标：让更多“后补 / 通用”的招式直接继承原作者已经做好的动画骨架，统一整套像素质感。
 * 原作者已有的专属特效不动；已明确精修且更适合独立表现的招式也尽量不回退。
 */
(function(){
  'use strict';
  const original=new Set(window._PHASE2_ORIGINAL_FX_IDS||[]);
  const srcIds=[183,188,264,280,295,399,403,404,409,588,618,694,153];
  const srcFX={};
  srcIds.forEach(id=>{ if(FXF[id]&&FXDUR[id]) srcFX[id]={fx:FXF[id],dur:{...FXDUR[id]}}; });
  const bridged=[];
  function syncFlags(id,src){
    [FXSELF,FXBODY,FXSTILL].forEach(S=>{ if(!S||typeof S.add!=='function') return; if(S.has(src)) S.add(id); else if(typeof S.delete==='function') S.delete(id); });
  }
  function link(id,src,group,note){
    if(!MV[id]||original.has(id)||!srcFX[src]) return false;
    FXF[id]=(host,from,to)=>srcFX[src].fx(host,from,to);
    FXDUR[id]={...srcFX[src].dur};
    syncFlags(id,src);
    bridged.push({id,name:MV[id][0],type:MV[id][1],group,source:src,sourceName:MV[src]?MV[src][0]:String(src),note});
    return true;
  }

  // 1) 拳 / 打击：让零散的近身招式回到你原本拳类骨架的节奏上。
  link(358,264,'fist','唤醒巴掌 → 真气拳骨架');
  link(395,183,'fist','发劲 → 音速拳骨架');
  link(611,409,'fist','死缠烂打 → 吸取拳骨架');

  // 2) 波动 / 炮击 / 远程能量：优先挂到你原本做好的波动与炮击骨架。
  link(296,295,'pulse','薄雾球 → 洁净光芒骨架');
  link(539,399,'pulse','暗黑爆破 → 恶之波动骨架');
  link(615,618,'pulse','千波激荡 → 根源波动骨架');
  link(491,188,'burst','酸液炸弹 → 污泥炸弹骨架');

  // 3) 斩击：飞斩 / 十字 / 剑击类回到你原本斩击系动画。
  link(210,404,'slash','连斩 → 十字剪骨架');
  link(238,280,'slash','十字劈 → 劈瓦骨架');
  link(314,403,'slash','空气利刃 → 空气斩骨架');
  link(533,280,'slash','圣剑 → 劈瓦骨架');
  link(548,280,'slash','神秘之剑 → 劈瓦骨架');

  // 4) 爆炸：高烈度爆发优先继承现成的大爆炸骨架。
  link(120,153,'explosion','自爆 → 大爆炸骨架');

  // 5) 场地 / 防护 / 屏障：让保护、屏障和墙类共享原本成品效果。
  link(182,588,'field','守住 → 王者盾牌骨架');
  link(197,588,'field','看穿 → 王者盾牌骨架');
  link(596,588,'field','尖刺防守 → 王者盾牌骨架');
  link(661,588,'field','碉堡 → 王者盾牌骨架');
  link(112,694,'field','屏障 → 极光幕骨架');
  link(113,694,'field','光墙 → 极光幕骨架');
  link(115,694,'field','反射壁 → 极光幕骨架');

  window.PIXEL_FX_TEMPLATE_BRIDGE={
    count:bridged.length,
    groups:{
      fist:bridged.filter(x=>x.group==='fist').length,
      pulse:bridged.filter(x=>x.group==='pulse').length,
      burst:bridged.filter(x=>x.group==='burst').length,
      slash:bridged.filter(x=>x.group==='slash').length,
      explosion:bridged.filter(x=>x.group==='explosion').length,
      field:bridged.filter(x=>x.group==='field').length
    },
    details:bridged
  };
  console.info('[像素招式特效·第五阶段] 扩充模板桥接',window.PIXEL_FX_TEMPLATE_BRIDGE);
})();
/* ===== 第五阶段 · 扩充模板桥接结束 ===== */
/* ===== 第六阶段 · 牙、爪、踢、投掷、回复、强化、弱化：原版构造器桥接 =====
 * 复用原作者 fxFangT / fxKickT / fxPunch8 / fxBeam8、像素箭头及 fxGlint，
 * 不覆盖 251 个作者特效或第二阶段的 50 个重点精修（第五阶段既有桥接也不回退）。
 * 18 属性像素配色 + 旧属性尾段；严格按招式作用对象区分自我和敌方。
 * 仅更换视觉 FXF / FXDUR，不碰伤害计算、能力变化或招式判定。
 */
(function(){
 'use strict';
 const original=new Set(window._PHASE2_ORIGINAL_FX_IDS||[]);
 const featured=new Set((window.PIXEL_FX_PHASE2&&window.PIXEL_FX_PHASE2.details||[]).map(x=>+x.id));
 const existingBridge=new Set([...(window.PIXEL_FX_TEMPLATE_BRIDGE&&window.PIXEL_FX_TEMPLATE_BRIDGE.details||[]),
       ...(window.PIXEL_FX_BEAM_BRIDGE&&window.PIXEL_FX_BEAM_BRIDGE.details||[])].map(x=>+x.id));
 const records=[], blocked=[];
 const clamp=(v)=>Math.max(0,Math.min(1,v));
 const smooth=(v)=>{v=clamp(v);return v*v*(3-2*v)};
 function mix(a,b,q){
   const rgb=v=>{ const s=String(v||'#ffffff').replace('#',''); const h=s.length===3?s.split('').map(x=>x+x).join(''):s;return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)||0);};
   const A=rgb(a),B=rgb(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*q).toString(16).padStart(2,'0')).join('');
 }
 function palette(id){
   const type=MV[id][1], C=TCOL[type]||TCOL.一般;
   return [mix(C[0],'#080c19',.25),C[0],C[1],C[2],mix(C[2],'#ffffff',.7)];
 }
 function stopFlags(id,self){FXSELF.delete(id);FXBODY.delete(id);FXSTILL.delete(id);if(self)FXSELF.add(id);}
 function register(id,category,setup,hit,total,opts={}){
   const m=MV[id];if(!m){blocked.push([id,'不存在']);return;}
   if(original.has(id)||featured.has(id)||existingBridge.has(id)){
      blocked.push([id,original.has(id)?'作者原作':featured.has(id)?'精修保留':'已有桥接']);return;
   }
   stopFlags(id,!!opts.self);
   FXF[id]=(h,f,t)=>fxRun(h,f,t,total-150,setup);
   FXDUR[id]={hit,total};
   records.push({id,name:m[0],type:m[1],category,base:opts.base||'',target:opts.self?'self':'foe'});
 }
 // 源招式保存整段原动画的情况：同属性才能直借；否则走参数化旧骨架，避免错色。
 function inherit(id,src,category){
   if(!FXF[src]||!FXDUR[src]||MV[id][1]!==MV[src][1])return;
   if(original.has(id)||featured.has(id)||existingBridge.has(id))return;
   const f=FXF[src],d={...FXDUR[src]};
   FXF[id]=(h,fr,to)=>f(h,fr,to);
   FXDUR[id]=d; stopFlags(id,FXSELF.has(src));
   records.push({id,name:MV[id][0],type:MV[id][1],category,base:MV[src][0]+'（原版动画）',target:FXSELF.has(id)?'self':'foe'});
 }
 // 一、牙 / 咬：原作者 fxFangT 的“聚气、巨口张合、咬住、命中”完整节奏。
 // 愤怒门牙是最适合这套骨架而还没有原版专属动画的招式。
 [162].forEach(id=>register(id,'牙 / 咬',(()=>{
   const P=palette(id);return fxFangT({pal:P,jaw:[P[0],P[1],P[4],P[3]],
     fin:X=>t=>fxReuseLegacyEnding(X.c,id,t,1030,2250,X.tx,X.ty)});
 })(),1210,2400,{base:'fxFangT（原版巨口骨架）'}));
 // 二、爪：抓狂复用已成品的中性撕裂爪；不会触碰龙爪、暗影爪、金属爪等原作特效。
 inherit(175,306,'爪','抓狂 → 撕裂爪');
 // 三、踢：复用原版 fxKickT 的“像素脚、前摇、踢击、脚印”，而非抽象闪一下。
 [26,27,707].forEach(id=>{
   const P=palette(id);
   const setup=fxKickT({pal:P,down:id===707?1:0,big:id===26?1.15:1,
      fin:X=>t=>fxReuseLegacyEnding(X.c,id,t,1030,2250,X.tx,X.ty)});
   register(id,'踢',setup,1210,2400,{base:'fxKickT（像素脚骨架）'});
 });
 // 四、投掷 / 飞弹：复用原版 fxBeam8 的 8 段蓄力、发射、命中、消散节奏，
 // 但把光束体替换成有轮廓的像素投掷物；通过 18 属性色板区分石块、泥团、飞针和礼物。
 const needles=new Set([40,42]);
 const bone=new Set([155]);
 const rocks=new Set([350,439]);
 const earth=new Set([189]);
 const gifts=new Set([217]);
 function projectile(id){
   const P=palette(id), kind=needles.has(id)?'needle':bone.has(id)?'bone':rocks.has(id)?'rock':earth.has(id)?'mud':gifts.has(id)?'gift':'orb';
   const bit=(X,x,y,s,a)=>{
     if(kind==='needle'){X.c.line(x-X.ux*s*2,y-X.uy*s*2,x+X.ux*s*2,y+X.uy*s*2,2,P[3]);X.c.px(x,y,2,P[4]);}
     else if(kind==='rock'||kind==='bone'){X.gem(x,y,s*1.3,s*.9,a,[P[0],P[1],P[2],P[3]]);}
     else {X.c.disc(x,y,s*.65+1,P[0]);X.c.disc(x,y,s*.65,P[2]);X.c.px(x,y,2,P[4]);}
   };
   const drawAmmo=(X,x,y,r,t,i)=>{
     const c=X.c;
     if(kind==='needle'){
       c.line(x-X.ux*r*1.8,y-X.uy*r*1.8,x+X.ux*r*1.8,y+X.uy*r*1.8,3,P[0]);
       c.line(x-X.ux*r*1.65,y-X.uy*r*1.65,x+X.ux*r*1.65,y+X.uy*r*1.65,1.5,P[4]);
     }else if(kind==='bone'){
       c.line(x-X.ux*r,y-X.uy*r,x+X.ux*r,y+X.uy*r,4,P[3]);
       c.disc(x-X.ux*r,y-X.uy*r,3,P[4]);c.disc(x+X.ux*r,y+X.uy*r,3,P[4]);
     }else if(kind==='rock'){
       X.gem(x,y,r*1.15,r*.83,t/220+i,[P[0],P[1],P[2],P[4]]);
     }else if(kind==='gift'){
       c.rect(x-r/2,y-r/2,r,r,P[0]);c.rect(x-r/2+2,y-r/2+2,r-4,r-4,P[2]);
       c.rect(x-1.2,y-r/2,2.4,r,P[4]);c.rect(x-r/2,y-1.2,r,2.4,P[3]);
     }else{
       c.disc(x,y,r+1,P[0]);c.disc(x,y,r,P[2]);c.disc(x-r*.3,y-r*.3,Math.max(1,r*.32),P[4]);
     }
   };
   return fxBeam8({pal:P,bit,noOrb:true,
     gather:(X,t,q)=>{const c=X.c;for(let j=0;j<9;j++){
       const a=j*2.399+t/450,r=24*(1-q)+4;c.px(X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.8,2,j%3?P[2]:P[4]);
     }drawAmmo(X,X.fx,X.fy,3+q*3,t,0);},
     charge:(X,t,q)=>{drawAmmo(X,X.fx+X.ux*8,X.fy+X.uy*8,5+q*2,t,0);},
     beam:(X,t,len,tail)=>{
       if(len<=tail||len<1)return;
       const count=(kind==='needle'?3:kind==='rock'&&id===350?3:1);
       for(let i=0;i<count;i++){
         const d=Math.max(tail,Math.min(len,len-i*X.BL*(kind==='needle'?.095:.12)));
         if(d<3)continue;
         const offset=(i-(count-1)/2)*5;
         const x=X.fx+X.ux*d+X.nx*offset,y=X.fy+X.uy*d+X.ny*offset;
         for(let k=1;k<=3;k++){
           const j=d-k*7;if(j<tail||j<=0)continue;
           X.c.px(X.fx+X.ux*j+X.nx*offset,X.fy+X.uy*j+X.ny*offset,Math.max(1,4-k),P[k%2?2:3]);
         }
         drawAmmo(X,x,y,kind==='rock'?id===439?10:7:kind==='gift'?10:5,t,i);
       }
     },
     after:X=>t=>fxReuseLegacyEnding(X.c,id,t,880,2220,X.tx,X.ty)
   });
 }
 [40,42,155,189,217,350,374,439,904].forEach(id=>
    register(id,'投掷 / 飞弹',projectile(id),1060,2370,{base:'fxBeam8（原版八段式投射骨架）'}));
 // 地球上投 / 巴投是近身抓住再摔，不采用非接触飞弹；复用 fxPunch8 的原版冲刺骨架。
 [69,509].forEach(id=>{
   const P=palette(id),setup=fxPunch8({pal:P,bit:fxBit(P),
     proj:(X,x,y,p,phase)=>{
       if(phase==='charge')return;
       const c=X.c,q=phase==='rush'?p:0.4;
       c.ring(x,y,7+q*4,3,P[2],.6);
       c.line(x-8,y+6,x+7,y-8,3,P[3]);
     },
     after:X=>{X.knock(1230,560,'translateY(-24%) rotate(-15deg)','translateY(-8%)');
       return t=>fxReuseLegacyEnding(X.c,id,t,1030,2250,X.tx,X.ty);}
   });
   register(id,'投掷 / 近身投技',setup,1210,2400,{base:'fxPunch8（原版冲刺抓投）'});
 });

 // 五、回复 / 能量提升 / 能力下降：复用原作者 fxGrabX、fxGlint、fxSelfArrows、fxArrowsOn 的像素语言。
 // 变化招式的“作用对象”由 MVS / NMV 的分类确定，避免在自己身上播放敌方弱化箭头。
 function status(id,kind){
   const P=palette(id), heal=kind==='回复',down=kind==='降能力';
   return c=>{
     fxGapless(c);
     const X=fxGrabX(c,P);
     const self=!down, x=self?c.fx:c.tx, y=self?c.fy:c.ty;
     const specks=Array.from({length:20},(_,i)=>({a:i*2.399+Math.random()*.4,r:11+Math.random()*18,t:Math.random()*180,s:1+i%3}));
     return t=>{
       const grow=smooth(t/700),fade=clamp((1800-t)/350);
       for(let i=0;i<specks.length;i++){
         const z=specks[i],v=clamp((t-z.t)/1000);if(v<=0||v>=1)continue;
         const rad=down?8+v*z.r:z.r*(1-v*.8);
         const xx=x+Math.cos(z.a+t/520*(down?-.25:.25))*rad;
         const yy=y+Math.sin(z.a+t/520*(down?-.25:.25))*rad*.76+(down?v*8:-v*7);
         c.px(xx,yy,Math.max(1,z.s*(1-v*.7)),P[i%3+1]);
       }
       if(t<1400){
         const q=smooth(t/500);for(let k=0;k<3;k++){
           const rr=8+q*11+k*5+Math.sin(t/175+k)*2;
           c.g.globalAlpha=fade*(k===0?.8:.5);
           c.ring(x,y,rr,1.5,P[k+1],.78);c.g.globalAlpha=1;
         }
       }
       if(heal){
         for(let k=0;k<5;k++){
           const q=clamp((t-180-k*90)/850);if(q<=0||q>=1)continue;
           const xx=x+(k-2)*9+Math.sin(t/170+k)*3,yy=y+18-q*37;
           c.star(xx,yy,2+k%2,k%2?P[3]:P[4]);
           c.rect(xx-1,yy-5,2,11,P[4]);c.rect(xx-5,yy-1,10,2,P[4]);
         }
         fxGlint(X,x,y-6,7,t,940);
       }else if(down){
         fxArrowsOn(X,t,910,x,y-9,true,2);
       }else{
         fxSelfArrows(c,t,930,x,y,2,false);
         fxGlint(X,x,y-8,5,t,970);
       }
       // 只在自身或目标处衔接作者的原版属性结束粒子，避免“场地恢复”带烟雾。
       fxReuseLegacyEnding(c,id,t,950,1950,x,y);
       if(c.g.globalAlpha!==1)c.g.globalAlpha=1;
     };
   };
 }
 // 自身回血（含团队治疗的自我一侧展示）；目标治疗另作分类，避免治疗错位。
 [135,208,234,235,236,303,456,215,273,312,361,791,816].forEach(id=>
   register(id,'回复',status(id,'回复'),1130,2100,{self:true,base:'fxGlint + fxGrabX（原版回复星光）'}));
 // 治愈波动、花疗是面向对象的回复：命中目标而非自己。
 [505,666].forEach(id=>{
   const setup=status(id,'回复');
   // 用相同回复骨架，但将中心切换到 c.tx/c.ty；不使用 FXSELF。
   const targetSetup=c=>{const adapted=Object.create(c);adapted.fx=c.tx;adapted.fy=c.ty;
     adapted.dx=0;adapted.dy=0;adapted.L=1;adapted.ux=0;adapted.uy=-1;adapted.nx=1;adapted.ny=0;
     return setup(adapted);};
   register(id,'回复',targetSetup,1130,2100,{base:'fxGlint（目标治疗）'});
 });
 // 自我强化，选择由能力系统语义确认是提高自己的招式（不是把“指导”误判成敌方弱化）。
 [74,106,111,254,294,322,397,526,116,367,673,468,336,159,601,748].forEach(id=>{
   if(!MV[id]||MV[id][2]>0)return;
   const e=typeof MVS!=='undefined'&&MVS[id];
   // 明确是对敌方的状态，绝不误接为自我强化。
   if(e&&(e.w===1||e.k==='ail'||e.k==='scr'||e.k==='prot'))return;
   register(id,'强化',status(id,'强化'),1130,2100,{self:true,base:'fxSelfArrows + fxGlint（原版能力上升）'});
 });
 // 利用游戏状态资料 MVS / 新增 NMV.mvs，而不是单看招式名字；自我降低的例外不误处理。
 [28,39,43,45,81,103,178,184,230,313,321,575,598,599,715,297,204,590].forEach(id=>{
   if(!MV[id]||MV[id][2]>0)return;
   const e=typeof MVS!=='undefined'&&MVS[id];
   if(e&&e.k==='stat'&&!e.w)return;
   if(e&&e.k==='heal')return;
   register(id,'降能力',status(id,'降能力'),1130,2100,{base:'fxArrowsOn（原版能力下降）'});
 });
 // 自动补齐仍为“通用特效”的能力值变化招式，特别是新增招式；不覆盖上方已注册的实例。
 if(typeof MVS!=='undefined') Object.keys(MVS).forEach(key=>{
   const id=+key,e=MVS[key]; if(!MV[id]||original.has(id)||featured.has(id)||existingBridge.has(id)||records.some(v=>v.id===id))return;
   if(!e||e.k!=='stat')return;
   const own=!e.w,kind=own?'强化':'降能力';
   register(id,kind,status(id,kind),1130,2100,{self:own,base:own?'fxSelfArrows':'fxArrowsOn'});
 });
 const groups={};for(const d of records)groups[d.category]=(groups[d.category]||0)+1;
 window.PIXEL_FX_PHASE6={count:records.length,groups,details:records,skipped:blocked.length,
    originalPreserved:original.size,phase2Preserved:featured.size,preview:'fxRun + 原版参数化骨架 + 原版属性尾段'};
 console.info('[像素招式特效·第六阶段] 牙爪踢投掷回复强化弱化桥接',window.PIXEL_FX_PHASE6);
})();
/* ===== 第六阶段结束 ===== */


/* ===== 第八阶段 · 现实辨识度继续修正（沿用原版背景色） ===== */
(function(){
  'use strict';
  const typeColor=id=>TCOL[(MV[id]&&MV[id][1])||'一般']||TCOL['一般'];

  // ---- 骨头回力镖：保留上一阶段的“明确可见骨头 + 去回两段命中”。 ----
  function fxBoneBoomerangReal(c){
    fxGapless(c);
    const P=['#55483c','#9c8b76','#e8dcc3','#fff7ea'];
    const trail=['#5a3a1a','#c89a5a','#f0d8a8'];
    const drawBone=(x,y,s,a)=>{
      const ca=Math.cos(a), sa=Math.sin(a), shaft=10*s;
      const px=(ox,oy,w,col)=>c.px(x+ox*ca-oy*sa,y+ox*sa+oy*ca,w,col);
      c.line(x-ca*shaft,y-sa*shaft,x+ca*shaft,y+sa*shaft,Math.max(2,4*s),P[1]);
      c.line(x-ca*(shaft-1),y-sa*(shaft-1),x+ca*(shaft-1),y+sa*(shaft-1),Math.max(1,2*s),P[2]);
      [[-shaft,0],[shaft,0]].forEach(([ox])=>{
        px(ox-1.5*s,-2*s,3*s,P[1]); px(ox-1.5*s,2*s,3*s,P[1]); px(ox+1.5*s,-2*s,3*s,P[1]); px(ox+1.5*s,2*s,3*s,P[1]);
        px(ox-1.2*s,-1.6*s,1.6*s,P[3]); px(ox-1.2*s,1.6*s,1.6*s,P[3]); px(ox+1.2*s,-1.6*s,1.6*s,P[3]); px(ox+1.2*s,1.6*s,1.6*s,P[3]);
      });
      c.px(x,y,Math.max(1,2*s),P[3]);
    };
    const hitBurst=(x,y,t0)=>{ const q=Math.max(0,Math.min(1,t0/180)); if(q<=0||q>=1)return; for(let i=0;i<8;i++){ const a=i*Math.PI/4+q; c.line(x,y,x+Math.cos(a)*(8+q*9),y+Math.sin(a)*(6+q*7),2,trail[i%2?1:2]); } };
    return t=>{
      const fx=c.fx, fy=c.fy, tx=c.tx, ty=c.ty, midx=(fx+tx)/2, midy=(fy+ty)/2-20;
      if(t<300){ const q=t/300; for(let i=0;i<8;i++){ const a=i*0.785+t/250, r=18*(1-q)+4; c.px(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.8,2,trail[i%2?1:2]); } drawBone(fx+4,fy-2,1+.2*q,-.35+.8*q); }
      const path=p=>p<.5 ? [fx+(midx-fx)*(p/.5), fy+(midy-fy)*(p/.5)-10*Math.sin(Math.PI*(p/.5))] : [midx+(tx-midx)*((p-.5)/.5), midy+(ty-midy)*((p-.5)/.5)+10*Math.sin(Math.PI*((p-.5)/.5))];
      const pathBack=p=>p<.5 ? [tx+(midx-tx)*(p/.5), ty+(midy-6-ty)*(p/.5)-7*Math.sin(Math.PI*(p/.5))] : [midx+(fx-midx)*((p-.5)/.5), midy-6+(fy-midy+6)*((p-.5)/.5)+7*Math.sin(Math.PI*((p-.5)/.5))];
      if(t>=240&&t<1080){ const p=(t-240)/840; for(let j=0;j<4;j++){ const pp=Math.max(0,p-j*.07); const [x,y]=path(Math.min(1,pp)); drawBone(x,y,1.25,pp*7.2); if(j) c.px(x-2*j,y+1*j,2,trail[j%3]); } }
      if(t>=860&&t<1080) hitBurst(tx,ty,t-860);
      if(t>=1180&&t<1980){ const p=(t-1180)/800; for(let j=0;j<3;j++){ const pp=Math.max(0,p-j*.08); const [x,y]=pathBack(Math.min(1,pp)); drawBone(x,y,1.1,-pp*7.4); if(j) c.px(x+2*j,y-1*j,2,trail[j%3]); } }
      if(t>=1630&&t<1810) hitBurst(tx,ty,t-1630);
      if(t>1680&&t<2300) fxReuseLegacyEnding(c,155,t,1680,2300,tx,ty);
    };
  }
  FXF[155]=(h,f,t)=>fxRun(h,f,t,2300,fxBoneBoomerangReal); FXDUR[155]={hit:1040,total:2300,pre:[1630]};

  // ---- 地球上投：保留“有地球”的版本。 ----
  function fxSeismicTossReal(c){
    fxGapless(c);
    const P=typeColor(69), earth={o:'#1c356a', sea:'#3187d5', land:'#63c067', cloud:'#eef8ff'};
    const drawEarth=(x,y,r,spin)=>{ c.disc(x,y,r,earth.o); c.disc(x,y,r-1,earth.sea); c.disc(x-r*.22,y-r*.08,Math.max(2,r*.22),earth.land); c.disc(x+r*.12,y+r*.1,Math.max(2,r*.18),earth.land); c.disc(x-r*.02,y+r*.22,Math.max(2,r*.14),earth.land); for(let i=0;i<3;i++){ const a=spin+i*2.05; c.line(x+Math.cos(a)*r*.2,y+Math.sin(a)*r*.32,x+Math.cos(a+.35)*r*.55,y+Math.sin(a+.35)*r*.18,2,earth.cloud); } c.ring(x,y,r+2,1,'#ffffff',1); };
    const throwMark=(x,y,q)=>{ c.ring(x,y,8+q*5,2,P[2],.7); c.line(x-8,y+7,x+8,y-9,3,P[1]); c.line(x-6,y+5,x+6,y-7,1,'#fff'); };
    return t=>{
      const fx=c.fx, fy=c.fy, tx=c.tx, ty=c.ty;
      if(t<380){ const q=t/380; for(let i=0;i<5;i++){ const xx=fx+(i-2)*6, yy=fy+10-q*10; c.line(xx-2,yy+4,xx,yy,2,P[1]); c.line(xx+2,yy+4,xx,yy,2,P[2]); } throwMark((fx+tx)/2,fy-2,Math.min(1,q)); }
      if(t>=320&&t<980){ const q=(t-320)/660, yy=ty-8-q*28; c.line(tx,ty,tx,yy,2,'#fff5c0'); c.ring(tx,yy,6+q*5,2,P[2],.8); for(let i=0;i<7;i++){ const a=i*.897+t/300, r=9+q*12; c.px(tx+Math.cos(a)*r,yy+Math.sin(a)*r*.7,2,i%2?P[1]:P[2]); } }
      if(t>=760&&t<1600){ const q=(t-760)/840, cx=(c.cw/c.K)*.52, cy=(c.ch/c.K)*.34; drawEarth(cx,cy,16+q*8,q*2.6); const a=-1.8+q*4.2, rr=28+q*12, ox=cx+Math.cos(a)*rr, oy=cy+Math.sin(a)*rr*.72; c.star(ox,oy,2,'#fff'); c.line(ox-Math.cos(a)*7,oy-Math.sin(a)*5,ox,oy,2,'#ffe6a0'); if(q>.55){ const k=(q-.55)/.45; c.line(ox,oy,tx,ty-k*8,2,'#fff0aa'); } }
      if(t>=1530&&t<1830){ const q=(t-1530)/300; for(let i=0;i<10;i++){ const a=i*0.628+q; c.line(tx,ty,tx+Math.cos(a)*(10+q*14),ty+Math.sin(a)*(7+q*11),2,i%2?P[1]:P[2]); } c.once(1540,t,()=>c.shake()); }
      if(t>=1500&&t<2380) fxReuseLegacyEnding(c,69,t,1500,2380,tx,ty);
    };
  }
  FXF[69]=(h,f,t)=>fxRun(h,f,t,2380,fxSeismicTossReal); FXDUR[69]={hit:1710,total:2380};

  // ---- 飞弹针：明确画出一枚枚细长尖针，而不是抽象虫系飞弹。 ----
  function fxPinMissileReal(c){
    fxGapless(c);
    const P=['#5c430e','#b2912f','#efe0a0','#fff7d4'];
    const drawNeedle=(x,y,len,a,s)=>{
      const ca=Math.cos(a), sa=Math.sin(a), L=len*s;
      c.line(x-ca*L*.55,y-sa*L*.55,x+ca*L*.45,y+sa*L*.45,Math.max(1,2*s),P[1]);
      c.line(x-ca*L*.45,y-sa*L*.45,x+ca*L*.35,y+sa*L*.35,1,P[2]);
      c.line(x+ca*L*.3,y+sa*L*.3,x+ca*L*.62,y+sa*L*.62,1,P[3]);
      c.px(x-ca*L*.58,y-sa*L*.58,2,P[0]);
    };
    const shots=[0,170,340,510,680];
    return t=>{
      const fx=c.fx, fy=c.fy, tx=c.tx, ty=c.ty, ang=Math.atan2(ty-fy,tx-fx);
      if(t<300){ const q=t/300; for(let i=0;i<4;i++){ const a=i*1.57+t/220, r=10+12*(1-q); drawNeedle(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.65,8,a+.6,1); } }
      shots.forEach((st,idx)=>{
        const p=(t-st-220)/620; if(p<=0||p>=1) return;
        const x=fx+(tx-fx)*p, y=fy+(ty-fy)*p+Math.sin(p*Math.PI)*((idx%2?1:-1)*4);
        for(let k=1;k<=3;k++){ const q=p-k*.055; if(q<=0) continue; c.px(fx+(tx-fx)*q,fy+(ty-fy)*q,Math.max(1,3-k),P[k]); }
        drawNeedle(x,y,10,ang,1);
        if(p>.88){ const q=(p-.88)/.12; c.line(tx,ty,tx+Math.cos(idx*1.1)*(6+q*6),ty+Math.sin(idx*1.1)*(5+q*5),2,P[idx%2?1:2]); }
      });
      if(t>=980&&t<2150) fxReuseLegacyEnding(c,42,t,980,2150,tx,ty);
    };
  }
  FXF[42]=(h,f,t)=>fxRun(h,f,t,2150,fxPinMissileReal); FXDUR[42]={hit:980,total:2150,gap:180};

  // ---- 岩石炮：发射一整块巨大岩石，带裂纹、碎屑和撞击崩裂。 ----
  function fxRockWreckerReal(c){
    fxGapless(c);
    const P=['#3a2c24','#7f6650','#b9a890','#e0d8c8'];
    const dust=['#8a755f','#c1a88a','#e0d0bc'];
    const drawRock=(x,y,s,a)=>{
      const pts=[]; for(let i=0;i<7;i++){ const ang=a+i/7*Math.PI*2, rr=s*(.78+((i%3)*.12)); pts.push([x+Math.cos(ang)*rr,y+Math.sin(ang)*rr*.85]); }
      for(let i=0;i<pts.length;i++){ const p0=pts[i], p1=pts[(i+1)%pts.length]; c.line(p0[0],p0[1],p1[0],p1[1],2,P[0]); }
      c.disc(x,y,s*.78,P[1]); c.disc(x-s*.12,y-s*.1,s*.48,P[2]);
      c.line(x-s*.35,y-s*.05,x+s*.28,y+s*.18,1,P[0]); c.line(x-s*.1,y-s*.35,x+s*.12,y+s*.26,1,P[0]);
      c.px(x+s*.2,y-s*.22,2,P[3]);
    };
    return t=>{
      const fx=c.fx, fy=c.fy, tx=c.tx, ty=c.ty;
      if(t<520){ const q=t/520; drawRock(fx+4,fy-2,5+q*5,.5+q*.4); for(let i=0;i<8;i++){ const a=i*.785+t/260, r=10+8*(1-q); c.px(fx+Math.cos(a)*r,fy+6+Math.sin(a)*r*.5,2,dust[i%3]); } }
      if(t>=420&&t<1320){ const p=(t-420)/900, x=fx+(tx-fx)*p, y=fy+(ty-fy)*p+Math.sin(p*Math.PI)*(-12); drawRock(x,y,10,.6+p*2.8); for(let k=1;k<=4;k++){ const q=p-k*.05; if(q<=0) continue; c.px(fx+(tx-fx)*q-c.nx*k*1.4,fy+(ty-fy)*q+6,Math.max(1,4-k),dust[k%3]); } }
      if(t>=1120&&t<1460){ const q=(t-1120)/340; for(let i=0;i<12;i++){ const a=i*.52+q*.6; c.line(tx,ty,tx+Math.cos(a)*(8+q*16),ty+Math.sin(a)*(6+q*12),2,i%2?P[2]:P[1]); } c.once(1130,t,()=>c.shake()); }
      if(t>=1140&&t<2380) fxReuseLegacyEnding(c,439,t,1140,2380,tx,ty);
    };
  }
  FXF[439]=(h,f,t)=>fxRun(h,f,t,2380,fxRockWreckerReal); FXDUR[439]={hit:1140,total:2380};

  // ---- 种子炸弹：先看到种子本体，再在目标处炸开成种子和叶片。 ----
  function fxSeedBombReal(c){
    fxGapless(c);
    const P=['#33551e','#679d32','#b8de63','#f3ffb3'];
    const drawSeed=(x,y,s,a)=>{
      c.disc(x,y,s+1,P[0]); c.disc(x,y,s,P[1]);
      c.line(x-Math.cos(a)*s*.7,y-Math.sin(a)*s*.7,x+Math.cos(a)*s*.7,y+Math.sin(a)*s*.7,1,P[2]);
      c.px(x+s*.15,y-s*.18,2,P[3]);
    };
    const leaf=(x,y,a,s)=>{ for(let i=-2;i<=2;i++) c.px(x+Math.cos(a)*i*s*.8,y+Math.sin(a)*i*s*.8, i===0?3:2, i<0?P[1]:P[2]); c.px(x,y,1,P[3]); };
    return t=>{
      const fx=c.fx, fy=c.fy, tx=c.tx, ty=c.ty;
      if(t<300){ const q=t/300; for(let i=0;i<6;i++){ const a=i*1.05+t/260, r=14*(1-q)+5; leaf(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.7,a+.8,1); } drawSeed(fx+5,fy-1,4+q*2,.6); }
      if(t>=250&&t<980){ const p=(t-250)/730, x=fx+(tx-fx)*p, y=fy+(ty-fy)*p-Math.sin(p*Math.PI)*14; drawSeed(x,y,6,p*4.1); for(let k=1;k<=3;k++){ const q=p-k*.08; if(q<=0) continue; c.px(fx+(tx-fx)*q,fy+(ty-fy)*q,Math.max(1,4-k),P[k]); } }
      if(t>=900&&t<1260){ const q=(t-900)/360; for(let i=0;i<10;i++){ const a=i*.628+q; const rr=6+q*12; drawSeed(tx+Math.cos(a)*rr,ty+Math.sin(a)*rr*.7,2.4,a); if(i<6) leaf(tx+Math.cos(a+0.35)*(rr+5),ty+Math.sin(a+0.35)*(rr+3)*.7,a+1.2,1.1); } c.once(910,t,()=>c.shake()); }
      if(t>=940&&t<2200) fxReuseLegacyEnding(c,402,t,940,2200,tx,ty);
    };
  }
  FXF[402]=(h,f,t)=>fxRun(h,f,t,2200,fxSeedBombReal); FXDUR[402]={hit:940,total:2200};

  // ---- 巴投：明确表现近身抓住、转一圈、再把对手摔出去。 ----
  function fxCircleThrowReal(c){
    fxGapless(c);
    const P=typeColor(509), ring=['#4d250e',P[1],P[2],'#fff2c8'];
    return t=>{
      const fx=c.fx, fy=c.fy, tx=c.tx, ty=c.ty, mx=fx+(tx-fx)*.78, my=fy+(ty-fy)*.78;
      if(t<380){ const q=t/380; for(let i=0;i<4;i++){ const a=i*1.57+t/210, r=8+q*8; c.px(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.7,2,ring[i%3+1]); } }
      if(t>=360&&t<980){ const q=(t-360)/620; c.ring(mx,my,7+q*11,2,ring[1],.72); c.ring(mx,my,11+q*13,1,ring[2],.72); const a=q*Math.PI*2.2; c.line(mx+Math.cos(a)*7,my+Math.sin(a)*5,mx+Math.cos(a)*18,my+Math.sin(a)*12,2,ring[3]); }
      if(t>=900&&t<1280){ const q=(t-900)/380; const sx=mx+Math.cos(-1.2+q*2.6)*(12+q*8), sy=my+Math.sin(-1.2+q*2.6)*(9+q*6); c.star(sx,sy,2,'#fff'); c.line(sx,sy,tx,ty-q*10,2,ring[2]); }
      if(t>=1180&&t<1480){ const q=(t-1180)/300; for(let i=0;i<9;i++){ const a=i*0.698+q; c.line(tx,ty,tx+Math.cos(a)*(8+q*12),ty+Math.sin(a)*(6+q*9),2,i%2?ring[1]:ring[2]); } c.once(1190,t,()=>c.shake()); }
      if(t>=1200&&t<2280) fxReuseLegacyEnding(c,509,t,1200,2280,tx,ty);
    };
  }
  FXF[509]=(h,f,t)=>fxRun(h,f,t,2280,fxCircleThrowReal); FXDUR[509]={hit:1200,total:2280};

  window.PIXEL_FX_PHASE8={
    originalTintExpanded:true,
    revised:[
      {id:42,name:MV[42]&&MV[42][0]},
      {id:155,name:MV[155]&&MV[155][0]},
      {id:69,name:MV[69]&&MV[69][0]},
      {id:402,name:MV[402]&&MV[402][0]},
      {id:439,name:MV[439]&&MV[439][0]},
      {id:509,name:MV[509]&&MV[509][0]}
    ]
  };
  console.info('[像素招式特效·第八阶段] 现实辨识度继续修正（沿用原版背景色）',window.PIXEL_FX_PHASE8);
})();
/* ===== 第八阶段结束 ===== */

/* ===== 第九阶段：实体像素招式专项精修 =====
 * 使用原版 fxRun、fxTint、fxReuseLegacyEnding。这里不绘制/覆盖任何背景。
 * 只针对第一阶段通用及后续桥接的招式进行有语义的“实物本体”动画。
 */
(function(){
 'use strict';
 const PI=Math.PI, TAU=PI*2;
 const cap=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
 const ease=x=>{x=cap(x);return x*x*(3-2*x);};
 const shapes={
   needle:[
     '.............a','............ab','...........abb','aaaaaaaaabbbc','abbbbbbbbbcdde','aaaaaaaaabbbc','...........abb','............ab','.............a'],
   bone:[
     '..aaa.........aaa..','..abbba.......abbba.','.abcccbaa...abcccba','abcccccbbaabbbcccba','abcccccccccccccccba','abcccccbbaabbbcccba','.abcccbaa...abcccba','..abbba.......abbba.','..aaa.........aaa..'],
   leaf:[
     '..........a..','........abca.','......abccca.','....abcccdda.','..abcccdddda.','abcccddddddda','..abcccdddda.','....abcccdda.','......abccca.','........abca.','..........a..'],
   rock:[
     '....aaaaaaa....','..aabbbbbbbaa..','.abbbccccbbbaa.','abbccccccccbbba','abccccdddddcba','abcccaddddccba','abbbbaccbccbba','.abbbbbbbbaaaa','..aabbbbaaaa..','....aaaaaaa....'],
   mud:[
     '.....aaaa......','...aabbbbaa....','..abbcccccbaa..','.abcccccccbbba.','abcccdcccccbbba','abccccccddcccba','.abbcccccbbbaa.','..aabbbbbbaa...','....aaaaaa.....'],
   gem:[
     '......a......','.....aba.....','....abbba....','...abccbba...','..abccccbba..','.abccddccbba.','abccdeedccbbba','.abccddccbba.','..abccccbba..','...abccbba...','....abbba....','.....aba.....','......a......'],
   star:[
     '......a......','.....aba.....','.....aba.....','aaaabbbbbaaaa','abbbbcddcbbba','abcccdedcccba','..abccddccba.','...abbcccbba.','...abbaabba..','..abba..abba.','.abba....abba'],
   pollen:[
     '.....aaa.....','...aabbbbaa...','..abbccccbba..','.abccdddddcbba','abccdddddddcbba','abccdddedddcbba','abccdddddddcbba','abccdddddddcbba','.abccdddddcbba','..abbccccbba..','...aabbbbaa...','.....aaa.....'],
   trash:[
     '.....aaaa.....','....abbbba....','....acccba....','...aaccddaa...','..aabcccccbaa..','.abccccccccbba.','abccccccccccbaa','abccddccccccbaa','abcccccddcccbaa','abccccccccccbaa','.abccccccccbba.','..abbbbbbbbaa..','...aaaaaaaa....'],
   branch:[
     '.............aaa.','............abdda','..........aabbdda','aaaaaaaaaabbbbaaa','abbbbbbbbbbbbbbaa','aaaaaaaaaabbbbaaa','..........aabbdda','............abdda','.............aaa.'],
   axe:[
     '...aaaaaaa......','..abbbbbbbba.....','.abcccccccbba....','abccddddccccba...','abccddddccccba...','.abcccccccbba....','..abbbbbbbba.....','...aaaabbbba.....','.......abcbba.....','.......abcbba.....','.......abcbba.....','.......abcbba.....','.......aaaaaa.....'],
   flower:[
     '......aa......','...aabbbbaa...','..abccddccbba..','.abccddddccbba.','abccddeddccbba','abccdddddccbba','abccdededccbba','abccdddddccbba','abccddeddccbba','.abccddddccbba.','..abccddccbba..','...aabbbbaa...','......aa......'],
   syrup:[
     '.....aaaa.....','...aabbbbaa...','..abbccccbba..','.abccdddddcba.','abccdeeedddcba','abccddddddddba','.abccccdddcbba','..abbcccccbbba','...aabbbbcba..','.....aabbbbba','......aaabaaa'],
   thorn:[
     '.........aa.......','.......aaabbaa.....','....aaaabcccbbba...','aaabbbbbcccccccbbaa','abccccccccdddddccba','aaabbbbbcccccccbbaa','....aaaabcccbbba...','.......aaabbaa.....','.........aa.......']
 };
 const colors={
   violet:{a:'#2e183d',b:'#7843a9',c:'#b879df',d:'#eac9fa',e:'#fff4ff'},
   yellow:{a:'#3b3514',b:'#8c7e2a',c:'#c0ab55',d:'#f5e3a1',e:'#ffffff'},
   green:{a:'#203d1b',b:'#477b32',c:'#6dad46',d:'#c2eb77',e:'#f8ffd8'},
   stone:{a:'#3b302a',b:'#776654',c:'#a8957c',d:'#e3d0b2',e:'#fff5de'},
   mud:{a:'#382713',b:'#73502d',c:'#a87339',d:'#d6a265',e:'#fff1b6'},
   bone:{a:'#524637',b:'#8f785d',c:'#d2bc98',d:'#fff1d5',e:'#ffffff'},
   crystal:{a:'#233b48',b:'#4a7d96',c:'#8fc5e3',d:'#d7f4ff',e:'#ffffff'},
   silver:{a:'#333c48',b:'#72838d',c:'#b0c3cd',d:'#e5f3fa',e:'#ffffff'},
   toxic:{a:'#263716',b:'#4b6934',c:'#88489a',d:'#c77be2',e:'#e9ff91'},
   pink:{a:'#592d53',b:'#bc6a97',c:'#e6a0c1',d:'#ffe2e9',e:'#fffaff'},
   star:{a:'#806722',b:'#ba952c',c:'#e2c35b',d:'#ffeda9',e:'#ffffff'},
   red:{a:'#57311c',b:'#a05a38',c:'#dd9569',d:'#ffd1a4',e:'#fff5d2'}
 };
 function sprite(c,key,x,y,scale=1,rot=0,pal=colors.stone){
   const pic=shapes[key];if(!pic)return;
   const hh=pic.length,ww=Math.max(...pic.map(s=>s.length));const co=Math.cos(rot),si=Math.sin(rot);
   for(let j=0;j<hh;j++)for(let i=0;i<pic[j].length;i++){
     const code=pic[j][i],color=pal[code]; if(!color)continue;
     const xx=(i-(ww-1)*.5)*scale, yy=(j-(hh-1)*.5)*scale;
     c.rect(Math.round(x+xx*co-yy*si),Math.round(y+xx*si+yy*co),Math.max(1,scale),Math.max(1,scale),color);
   }
 }
 function rays(c,x,y,p,P,n=9,base=9){
   const v=cap(p);if(!v||v>=1)return;
   for(let k=0;k<n;k++){
     const a=k*TAU/n+(k%3)*.2, l=base+v*(base+10);
     c.line(x+Math.cos(a)*(5+v*3),y+Math.sin(a)*(4+v*2),x+Math.cos(a)*l,y+Math.sin(a)*l*.78,1.5,P[k%3?'d':'e']);
   }
 }
 function trail(c,x,y,ux,uy,p,P,i=0){
   if(p<=0||p>=1)return;
   for(let k=1;k<=3;k++){
     const j=2+k*6,offs=Math.sin(p*18+i*3+k)*1.5;
     c.px(x-ux*j-uy*offs,y-uy*j+ux*offs,Math.max(1,4-k),P[k%2?'b':'d']);
   }
 }
 function register(id,def){
   if(!MV[id]||MV[id][2]<=0){return false;}
   const original=new Set(window._PHASE2_ORIGINAL_FX_IDS||[]);
   if(original.has(id))return false;
   const total=def.total||2350,hit=def.hit||1210;
   FXF[id]=(h,f,t)=>fxRun(h,f,t,total-120,c=>{
     fxGapless(c);
     const draw=def.setup(c);
     return t=>{draw(t);
       // 属性收尾继续使用玩家原版的绘制模块；不增加烟雾。
       if(t>def.endStart&&t<total-120)fxReuseLegacyEnding(c,id,t,def.endStart,total-120,c.tx,c.ty);
       if(c.g.globalAlpha!==1)c.g.globalAlpha=1;
     };
   });
   FXDUR[id]={hit,total,...(def.multi?{gap:def.gap||190,own:true}:{}),...(def.still?{own:true}:{})};
   if(def.still)FXSTILL.add(id);
   return true;
 }
 const modified=[];
 function add(id,kind,setup,opts={}){if(register(id,{setup,endStart:opts.endStart||1070,...opts}))modified.push({id,name:MV[id][0],kind});}
 function projectile(id,shape,color,count=1,options={}){
   const P=colors[color],arc=options.arc===undefined?-11:options.arc,
     gap=options.gap||130,launch=options.launch||260,
     speed=options.speed||690,scale=options.scale||1.2;
   return c=>t=>{
     const dx=c.tx-c.fx,dy=c.ty-c.fy;
     if(t<launch+100){const q=ease(t/(launch+100));
       sprite(c,shape,c.fx+4,c.fy-2,scale*(.35+.55*q),t/600,P);
       for(let k=0;k<7;k++){const a=k*TAU/7+t/280,r=12*(1-q)+4;c.px(c.fx+Math.cos(a)*r,c.fy+Math.sin(a)*r*.7,1.6,P[k%2?'c':'e']);}
     }
     for(let i=0;i<count;i++){
       const raw=(t-launch-gap*i)/speed;if(raw<=0||raw>=1)continue;
       const q=ease(raw),lateral=(i-(count-1)*.5)*Math.min(7,2+count);
       const x=c.fx+dx*q+c.nx*lateral*Math.sin(PI*q);
       const y=c.fy+dy*q+arc*Math.sin(PI*q)+c.ny*lateral*Math.sin(PI*q);
       const angle=Math.atan2(dy,dx)+(options.spin?raw*options.spin:0);
       trail(c,x,y,c.ux,c.uy,q,P,i);
       sprite(c,shape,x,y,scale*(.8+.2*Math.sin(PI*q)),angle,P);
     }
     for(let i=0;i<count;i++){
       const impact=launch+gap*i+speed-60;
       if(t>=impact&&t<impact+230){rays(c,c.tx,c.ty+(i-(count-1)/2)*Math.min(3,count), (t-impact)/230,P,7,7);
         if(i===0)c.once(impact,t,()=>{if(options.shake)c.shake();});
       }
     }
   };
 }
 // 1. 分明的尖针：毒针、双针、致命针刺、毒千针
 add(40,'毒针',projectile(40,'needle','violet',1,{scale:1.08,arc:-4,launch:190,speed:700}),{hit:1080,total:2100,endStart:970});
 add(41,'双针',projectile(41,'needle','yellow',2,{scale:1.05,arc:-3,gap:155,launch:180,speed:650}),{hit:1110,total:2250,endStart:1030,multi:true,gap:160});
 add(565,'致命针刺',projectile(565,'needle','yellow',1,{scale:1.65,arc:-2,launch:340,speed:700,shake:true}),{hit:1250,total:2450,endStart:1170});
 add(839,'毒千针',projectile(839,'needle','violet',8,{scale:.83,arc:-8,gap:55,launch:160,speed:800}),{hit:1160,total:2600,endStart:1140});
 // 2. 叶片可见叶脉与尖端；高速星星是五角星，不再只是发亮点。
 add(75,'飞叶快刀',projectile(75,'leaf','green',4,{scale:1.1,gap:85,launch:220,speed:670,arc:-14,spin:6}),{hit:1130,total:2350,endStart:1050});
 add(670,'树叶',projectile(670,'leaf','green',3,{scale:1.2,gap:140,launch:190,speed:700,arc:-10,spin:4}),{hit:1100,total:2350,endStart:1030});
 add(129,'高速星星',projectile(129,'star','star',5,{scale:1,gap:85,launch:200,speed:720,arc:-8,spin:3.2}),{hit:1150,total:2300,endStart:1080});
 // 3. 泥与污泥均有“团块”而不是光球，泥巴射击三团连续击中。
 add(189,'掷泥',projectile(189,'mud','mud',1,{scale:1.35,arc:-14,launch:240,speed:710}),{hit:1140,total:2300,endStart:1020});
 add(341,'泥巴射击',projectile(341,'mud','mud',3,{scale:1.05,gap:125,arc:-10,launch:200,speed:650}),{hit:1120,total:2380,endStart:1070});
 add(124,'污泥攻击',projectile(124,'mud','violet',2,{scale:1.2,gap:130,arc:-12,launch:220,speed:660}),{hit:1120,total:2340,endStart:1070});
 // 4. 骨棒乱打：挥舞骨棒近身多段打击，骨头本体每一击清晰可见。
 add(198,'骨棒乱打',c=>t=>{
   const P=colors.bone,tx=c.tx,ty=c.ty;
   for(let i=0;i<4;i++){
     const p=(t-220-i*215)/360;if(p<=0||p>=1)continue;
     const q=ease(p),a=(i%2?-1:1)*(-.7+q*2.2),off=18*(1-q);
     sprite(c,'bone',tx-off*c.ux,ty-off*c.uy+Math.sin(p*PI)*-7,1.1,a,P);
     if(p>.73)rays(c,tx,ty,(p-.73)/.27,P,6,6);
   }
 },{hit:1150,total:2380,endStart:1320,multi:true,gap:215});
 // 5. 岩石爆击与击落：实心石块与碎裂石屑。
 add(350,'岩石爆击',projectile(350,'rock','stone',5,{scale:1.03,gap:105,arc:-16,launch:160,speed:650,shake:true}),{hit:1060,total:2560,endStart:1140,multi:true,gap:190});
 add(479,'击落',c=>t=>{
   const P=colors.stone,q=(t-300)/650;if(t<320){sprite(c,'rock',c.tx,c.ty-36,1.15,0,P);return;}
   if(q>=0&&q<1){const y=c.ty-46*(1-ease(q));sprite(c,'rock',c.tx,y,1.45,q*2.3,P);trail(c,c.tx,y,0,1,ease(q),P);}
   if(t>920&&t<1150)rays(c,c.tx,c.ty,(t-920)/230,P,10,11);
   if(t>935)c.once(935,t,()=>c.shake());
 },{hit:1130,total:2370,endStart:1080});
 // 6. 碎岩：大石头先出现，正面碎裂成有轮廓的石屑。
 add(249,'碎岩',c=>t=>{
   const P=colors.stone,x=c.tx,y=c.ty,q=ease((t-250)/680);
   if(t<1050){sprite(c,'rock',x,y,1.55+q*.1,0,P);
     if(t>650){const k=ease((t-650)/390);c.line(x-9,y-10,x+9,y+8,Math.max(1,k*3),P.d);c.line(x+6,y-9,x-7,y+10,Math.max(1,k*2),P.e);}
   }
   if(t>940&&t<1600){const k=(t-940)/660;for(let i=0;i<9;i++){
     const a=i*2.399,d=5+k*(12+i%4*5);sprite(c,'rock',x+Math.cos(a)*d,y+Math.sin(a)*d*.85+k*k*14, .32+(i%3)*.05,a+k*5,P);
   }rays(c,x,y,(t-940)/350,P,12,8);}
   if(t>950)c.once(950,t,()=>c.shake());
 },{hit:1130,total:2280,endStart:1120});
 // 7. 能量宝石 / 钻石风暴：多面的可辨识水晶、闪耀边缘。
 add(408,'力量宝石',projectile(408,'gem','crystal',3,{scale:1.12,gap:145,launch:250,speed:640,arc:-9,spin:1.2}),{hit:1140,total:2350,endStart:1110});
 add(591,'钻石风暴',c=>t=>{
   const P=colors.crystal,tx=c.tx,ty=c.ty;for(let i=0;i<9;i++){
     const start=190+i*115,k=(t-start)/850;if(k<=0||k>=1)continue;
     const q=ease(k),xx=tx+(i-4)*6+(i%2?3:-4)*Math.sin(q*PI), yy=ty-65+q*72;
     sprite(c,'gem',xx,yy,.75+(i%3)*.12,Math.sin(t/320+i)*.45,P);
     if(q>.8){rays(c,xx,ty,(q-.8)/.2,P,6,4);}
   }
   if(t>1000)c.once(1000,t,()=>c.shake());
 },{hit:1180,total:2450,endStart:1300});
 // 8. 垃圾射击：扎口垃圾袋，着地漏出绿色毒液，非普通紫色球。
 add(441,'垃圾射击',c=>t=>{
   const P=colors.toxic,begin=330,dur=720,q=(t-begin)/dur;
   if(t<begin){const p=ease(t/begin);sprite(c,'trash',c.fx+5,c.fy-3,.7+.5*p,Math.sin(t/250)*.15,P);}
   if(q>=0&&q<1){const s=ease(q),x=c.fx+(c.tx-c.fx)*s,y=c.fy+(c.ty-c.fy)*s-14*Math.sin(PI*s);
     sprite(c,'trash',x,y,1.45,-.2+q*2,P);trail(c,x,y,c.ux,c.uy,s,P);}
   if(t>=1000&&t<1650){const p=(t-1000)/650;
     for(let i=0;i<8;i++){const a=i*2.399,d=5+p*18;
       c.disc(c.tx+Math.cos(a)*d,c.ty+Math.sin(a)*d*.5+p*p*8,2+(i%2),i%2?P.c:P.e);}
     if(p<.65)c.disc(c.tx,c.ty+7+p*5,7+p*10,P.b);
   }
   if(t>1000)c.once(1000,t,()=>c.shake());
 },{hit:1200,total:2450,endStart:1140});
 // 9. 花粉团：黄色花粉球、在目标周围散成细小花粉。
 add(676,'花粉团',c=>t=>{
   const P=colors.star,launch=300,travel=690,q=(t-launch)/travel;
   if(t<launch){const p=ease(t/launch);sprite(c,'pollen',c.fx,c.fy, .6+.5*p,0,P);}
   if(q>=0&&q<1){const k=ease(q),x=c.fx+(c.tx-c.fx)*k,y=c.fy+(c.ty-c.fy)*k-10*Math.sin(k*PI);
     sprite(c,'pollen',x,y,1.3,Math.sin(t/280)*.18,P);trail(c,x,y,c.ux,c.uy,k,P);}
   if(t>970&&t<1650){const k=(t-970)/680;for(let i=0;i<23;i++){
      const a=i*2.399,r=k*(6+(i%4)*8);c.px(c.tx+Math.cos(a)*r,c.ty+Math.sin(a)*r*.9-5*k,1+(i%2),i%3?P.d:P.e);
   }}
 },{hit:1180,total:2360,endStart:1100});
 // 10. 木枝突刺：细长木枝带有叶芽，向目标刺过去。
 add(785,'木枝突刺',projectile(785,'branch','green',1,{scale:1.2,arc:-6,launch:310,speed:590,shake:true}),{hit:1100,total:2320,endStart:1050});
 // 11. 岩斧：石斧轮廓和劈砍轨迹。
 add(830,'岩斧',c=>t=>{
   const P=colors.stone,tx=c.tx,ty=c.ty,k=(t-220)/900;
   if(k<0||k>1)return;
   const q=ease(k),a=-1.7+2.9*q,r=20-10*q;
   sprite(c,'axe',tx+Math.cos(a)*r,ty+Math.sin(a)*r,1.45,a+PI*.55,P);
   if(q>.45){const j=(q-.45)/.55;c.line(tx-18+j*11,ty+12-j*15,tx+18-j*11,ty-12+j*8,Math.max(1,3*(1-j)),P.e);}
   if(q>.75)rays(c,tx,ty,(q-.75)/.25,P,8,8);
 },{hit:1150,total:2350,endStart:1070});
 // 12. 千变万花：明确可见的花朵会旋转抛出，花瓣爆散。
 add(870,'千变万花',c=>t=>{
   const P=colors.pink,tx=c.tx,ty=c.ty,k=(t-250)/740;
   if(t<250)sprite(c,'flower',c.fx+3,c.fy-2,.5+ease(t/250)*.55,t/360,P);
   if(k>=0&&k<1){const q=ease(k),x=c.fx+(tx-c.fx)*q,y=c.fy+(ty-c.fy)*q-20*Math.sin(q*PI);sprite(c,'flower',x,y,1.2,k*TAU,P);}
   if(t>965&&t<1700){const q=(t-965)/735;for(let i=0;i<12;i++){
     const a=i*2.399,r=3+q*(14+i%4*4);sprite(c,'leaf',tx+Math.cos(a)*r,ty+Math.sin(a)*r*.9,.3,a+q,P);
   }}
 },{hit:1160,total:2400,endStart:1130});
 // 13. 糖浆炸弹：黏稠糖浆团和滴落糖汁。
 add(903,'糖浆炸弹',c=>t=>{
   const P=colors.red,k=(t-260)/750,fx=c.fx,fy=c.fy,tx=c.tx,ty=c.ty;
   if(t<260)sprite(c,'syrup',fx+4,fy,.55+ease(t/260)*.4,.2,P);
   if(k>=0&&k<1){const q=ease(k),x=fx+(tx-fx)*q,y=fy+(ty-fy)*q-11*Math.sin(PI*q);
     sprite(c,'syrup',x,y,1.32,k*2,P);for(let i=1;i<=3;i++)c.px(x-i*2,y+i*2,Math.max(1,3-i),P.c);}
   if(t>970&&t<1570){const q=(t-970)/600;
     for(let i=0;i<8;i++){const a=i*2.399,d=5+q*(10+i%3*5);c.disc(tx+Math.cos(a)*d,ty+Math.sin(a)*d*.7+q*13,1.8+(i%2),i%2?P.c:P.d);}
     if(q<.85)c.disc(tx,ty+12,6+q*11,P.b);
   }
 },{hit:1180,total:2380,endStart:1120});
 // 14. 棘藤棒：具尖刺的藤棒挥击，保留实物轮廓。
 add(904,'棘藤棒',c=>t=>{
   const P=colors.green,tx=c.tx,ty=c.ty,k=(t-200)/890;
   if(k<0||k>=1)return;
   const q=ease(k),a=-2.1+3.3*q;
   sprite(c,'thorn',tx+Math.cos(a)*17,ty+Math.sin(a)*13,1.35,a+PI/2,P);
   if(q>.65)rays(c,tx,ty,(q-.65)/.35,P,8,9);
 },{hit:1130,total:2330,endStart:1030});
 window.PIXEL_FX_PHASE9={
   count:modified.length,ids:modified.map(x=>x.id),details:modified,
   background:'原版 fxTint（未添加新层）',
   legacyEnding:'原版 fxReuseLegacyEnding'
 };
 console.info('[像素招式特效·第九阶段] 实物本体精修',window.PIXEL_FX_PHASE9);
})();
/* ===== 第九阶段结束 ===== */

/* ===== 第十阶段 · 宝可梦异常状态像素特效（单打 / 双打） =====
 * 2026-11-04 改版：不再一直挂在宝可梦身上，只在「触发」时播放一次——
 * 陷入异常、回合末灼伤 / 中毒扣血、麻痹动不了、正在睡觉、被冻住、混乱 / 攻击自己、冰融化。
 * 读取对战文字框里新出现的那一行来判断，不碰任何战斗逻辑；低动态效果设置下自动禁用。
 */
(function(){
 'use strict';
 const TAU=Math.PI*2, R=Math.round, rnd=(a,b)=>a+Math.random()*(b-a), cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 const ease=x=>1-Math.pow(1-cl(x,0,1),3), env=(t,a,b)=>cl(t/a,0,1)*cl((1-t)/b,0,1);
 const DUR={bond:1600,brn:1150,psn:1200,tox:1300,par:1000,slp:1600,frz:1250,thaw:900,cnf:1300,hit:1300};
 /* ---------- 像素图 ---------- */
 const GL={
  Z:['#####','...#.','..#..','.#...','#####'],
  star:['..y..','..y..','yyYyy','.yYy.','.y.y.','y...y'],
  skull:['.wwwww.','wwwwwww','w..w..w','w..w..w','wwwwwww','.ww.ww.','.w.w.w.'],
  spark:['.w.','www','.w.'],
  glint:['...w...','...w...','..wWw..','wwWWWww','..wWw..','...w...','...w...']
 };
 function glyph(c,g,x,y,k,map){ const rows=GL[g]; for(let j=0;j<rows.length;j++) for(let i=0;i<rows[j].length;i++){ const ch=rows[j][i]; if(ch==='.') continue; c.fillStyle=map[ch]||map['#']; c.fillRect(R(x+i*k),R(y+j*k),k,k); } }
 function glyphO(c,g,x,y,k,col,out){ // 带描边的像素字
   const rows=GL[g]; c.fillStyle=out; for(let j=0;j<rows.length;j++) for(let i=0;i<rows[j].length;i++) if(rows[j][i]!=='.') c.fillRect(R(x+i*k)-1,R(y+j*k)-1,k+2,k+2);
   glyph(c,g,x,y,k,{'#':col,w:col,y:col,Y:col,W:col});
 }
 const px=(c,x,y,w,h,col)=>{ c.fillStyle=col; c.fillRect(R(x),R(y),Math.max(1,R(w)),Math.max(1,R(h))); };
 function line(c,x,y,X,Y,w,col){ const n=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y))); c.fillStyle=col; for(let i=0;i<=n;i++){ const q=i/n; c.fillRect(R(x+(X-x)*q-w/2),R(y+(Y-y)*q-w/2),w,w); } }
 function disk(c,x,y,r,col){ c.fillStyle=col; for(let j=-Math.ceil(r);j<=Math.ceil(r);j++){ const h=Math.sqrt(Math.max(0,r*r-j*j)); if(h<=0) continue; c.fillRect(R(x-h),R(y+j),Math.max(1,R(h*2)),1); } }
 function ring(c,x,y,r,col,ry=1){ const n=Math.max(12,R(r*6)); c.fillStyle=col; for(let i=0;i<n;i++){ const a=i/n*TAU; c.fillRect(R(x+Math.cos(a)*r),R(y+Math.sin(a)*r*ry),1,1); } }
 function tri(c,ax,ay,bx,by,qx,qy,col){ c.fillStyle=col; const y0=Math.floor(Math.min(ay,by,qy)), y1=Math.ceil(Math.max(ay,by,qy)); const E=[[ax,ay,bx,by],[bx,by,qx,qy],[qx,qy,ax,ay]];
   for(let y=y0;y<=y1;y++){ const xs=[]; E.forEach(([x1,y1_,x2,y2])=>{ if((y>=y1_&&y<y2)||(y>=y2&&y<y1_)) xs.push(x1+(y-y1_)*(x2-x1)/(y2-y1_)); }); if(xs.length>=2){ const a=Math.min(...xs), b=Math.max(...xs); c.fillRect(R(a),y,Math.max(1,R(b-a)),1); } } }
 /* ---------- 火焰（灼伤） ---------- */
 function flame(c,x,base,w,h,t,seed){
   if(h<2) return; const lay=[[1,'#a3170f'],[.78,'#e8401a'],[.56,'#ff8a1f'],[.34,'#ffd23f'],[.14,'#fff5c8']];
   lay.forEach(([s,col],li)=>{ const hh=h*(li?(.95-li*.12):1); for(let k=0;k<hh;k++){ const q=k/hh, ww=w*s*Math.pow(1-q,.75)*(1-.15*Math.sin(q*9+t/60+seed)); if(ww<.6) continue;
     const off=Math.sin(t/85+seed*3+q*4)*w*.22*q; c.fillStyle=col; c.fillRect(R(x+off-ww/2),R(base-k),Math.max(1,R(ww)),1); } });
 }
 function drawBrn(c,g,t,T,v){
   const e=env(t,.15,.3), n=v==='apply'?6:5;
   if(v==='apply'&&t<.4){ const q=ease(t/.4); for(let i=0;i<16;i++){ const a=i/16*TAU+.2, r=4+q*g.w*.65; c.globalAlpha=1-q; px(c,g.cx+Math.cos(a)*r-1,g.cy+Math.sin(a)*r*.75-1,2,2,i%2?'#ffd23f':'#ff6a1c'); } c.globalAlpha=1; }
   for(let i=0;i<n;i++){ const f=(i+.5)/n, x=g.cx+(f-.5)*g.w*.95, lt=cl((t-i*.06)/.75,0,1), life=Math.sin(lt*Math.PI);
     const h=g.h*(.5+.25*Math.sin(i*1.7))*life*e*(i%2?.9:1.15), base=g.bot-g.h*(.06+.12*Math.abs(f-.5));
     flame(c,x,base,g.w*.26,h,T,i*1.3); }
   for(let i=0;i<18;i++){ const st=(i*.047)%.7, q=(t-st)/.5; if(q<0||q>1) continue; const x=g.cx+Math.sin(i*2.39)*g.w*.5+Math.sin(q*6+i)*3, y=g.bot-g.h*.2-q*g.h*1.05;
     c.globalAlpha=1-q; px(c,x,y,i%3?1:2,i%3?1:2,(T/70+i)%2<1?'#ffe066':'#ff7a1e'); }
   c.globalAlpha=1;
 }
 /* ---------- 毒泡（中毒 / 剧毒） ---------- */
 function drawPsn(c,g,t,T,v,tox){
   const P=tox?{o:'#2a0838',f:'#6b1f9c',m:'#9a3fd0',h:'#e4b0ff'}:{o:'#3d1250',f:'#9b45c8',m:'#c77ce8',h:'#f6d6ff'};
   const N=tox?16:13;
   if(v==='apply'&&t<.35){ const q=ease(t/.35); c.globalAlpha=1-q; ring(c,g.cx,g.cy,4+q*g.w*.6,P.m,.7); ring(c,g.cx,g.cy,3+q*g.w*.5,P.h,.7); c.globalAlpha=1; }
   for(let i=0;i<N;i++){ const st=(i*.061)%.62, life=.36+(i%3)*.06, q=(t-st)/life; if(q<0||q>1.25) continue;
     const x0=g.cx+Math.sin(i*2.399)*g.w*.42, y0=g.cy+g.h*(.05+.22*((i*7)%5)/5), x=x0+Math.sin(q*5+i)*2, y=y0-q*g.h*.55;
     if(q<=1){ const r=1.4+q*(2.2+(i%3)*.6); disk(c,x,y,r+1,P.o); disk(c,x,y,r,P.f); disk(c,x+.4,y+.4,r*.55,P.m); px(c,x-r*.45,y-r*.45,1,1,P.h); }
     else { const p=(q-1)/.25, r=3+p*4; c.globalAlpha=1-p; ring(c,x,y,r,P.m); for(let k=0;k<4;k++){ const a=k/4*TAU+.78; px(c,x+Math.cos(a)*(r+2),y+Math.sin(a)*(r+2),1,1,P.h); } c.globalAlpha=1; } }
   if(tox){ const q=cl((t-.12)/.6,0,1), a=env(t,.2,.25); if(a>0){ const k=g.w>48?2:1, y=g.top-4-q*8, x=g.cx-3.5*k;
     c.globalAlpha=a; glyphO(c,'skull',x,y,k,'#f2e6ff','#3a0a52'); px(c,x+k,y+2*k,2*k,2*k,'#7a1fb0'); px(c,x+4*k,y+2*k,2*k,2*k,'#7a1fb0'); c.globalAlpha=1; } }
 }
 /* ---------- 电弧（麻痹） ---------- */
 let bolts=[], boltF=-1;
 function mkBolt(g){ const a=rnd(0,TAU), b=a+rnd(1.6,3.4), rx=g.w*.55, ry=g.h*.5, p=[[g.cx+Math.cos(a)*rx,g.cy+Math.sin(a)*ry]], q=[g.cx+Math.cos(b)*rx*.7,g.cy+Math.sin(b)*ry*.7], n=5+(Math.random()*3|0);
   for(let i=1;i<=n;i++){ const f=i/n; p.push([p[0][0]+(q[0]-p[0][0])*f+(i<n?rnd(-5,5):0),p[0][1]+(q[1]-p[0][1])*f+(i<n?rnd(-5,5):0)]); } return p; }
 function drawPar(c,g,t,T,v){
   const fr=Math.floor(T/66), on=env(t,.05,.2);
   if(fr!==boltF){ boltF=fr; bolts=[]; const n=fr%3===2?1:3; for(let i=0;i<n;i++) bolts.push(mkBolt(g)); }
   if(on>0){ bolts.forEach(p=>{ for(let i=1;i<p.length;i++) line(c,p[i-1][0],p[i-1][1],p[i][0],p[i][1],3,'#c88a00'); for(let i=1;i<p.length;i++) line(c,p[i-1][0],p[i-1][1],p[i][0],p[i][1],1,'#fff8b0'); });
     for(let i=0;i<7;i++){ if((fr+i)%3) continue; const a=i*.9+fr, x=g.cx+Math.cos(a)*g.w*.5, y=g.cy+Math.sin(a*1.3)*g.h*.45; glyph(c,'spark',x-1,y-1,1,{w:'#fff36a'}); } }
   if(t<.22||v==='full'){ const q=(t%.5)/.22; if(q<1){ c.globalAlpha=(1-q)*.9; ring(c,g.cx,g.cy,5+q*g.w*.55,'#ffe94a',.8); c.globalAlpha=1; } }
 }
 /* ---------- Zzz（睡眠） ---------- */
 function drawSlp(c,g,t,T){
   for(let i=0;i<3;i++){ const q=(t-i*.2)/.62; if(q<0||q>1) continue; const b0=Math.max(1,Math.round(g.w/34)), k=b0+i;
     const x=g.cx+g.w*.22+i*4+q*g.w*.45+Math.sin(q*TAU)*3, y=g.top-q*g.h*.6-i*3; c.globalAlpha=q<.75?1:(1-q)/.25;
     glyphO(c,'Z',x,y,k,'#ffffff','#3b5694'); c.globalAlpha=1; }
   for(let i=0;i<4;i++){ const q=(t-.1-i*.15)/.5; if(q<0||q>1) continue; c.globalAlpha=1-q; ring(c,g.cx+g.w*.14+i*3,g.top+8-q*12,1+q*1.6,'#bfe2ff'); c.globalAlpha=1; }
 }
 /* ---------- 冰块（冰冻 / 融化） ---------- */
 const SHARD=[]; for(let i=0;i<22;i++) SHARD.push([rnd(-1,1),rnd(-1,.6),rnd(.6,1.4),rnd(0,TAU),i]);
 function iceBlock(c,g,rev,a){
   const w=g.w*1.08, h=g.h*1.02, x=g.cx-w/2, b=g.bot+1, top=b-h*rev; if(rev<=0) return;
   c.globalAlpha=a*.55; px(c,x,top,w,b-top,'#9edcff'); c.globalAlpha=a*.85;
   px(c,x,top,w,1,'#3a86c8'); px(c,x,top,1,b-top,'#3a86c8'); px(c,x+w-1,top,1,b-top,'#3a86c8'); px(c,x,b-1,w,1,'#2a6aa8');
   c.globalAlpha=a; for(let i=0;i<3;i++){ const sx=x+w*(.15+i*.27), L=Math.min(b-top,h*.55); line(c,sx,top+3,sx+L*.5,top+3+L,1,'#e8f8ff'); }
   for(let i=0;i<5;i++){ const sx=x+w*(i+.5)/5, sh=4+(i*5)%6; if(top-sh<b-h) continue; tri(c,sx-3,top+1,sx+3,top+1,sx+(i%2?1:-1),top-sh,'#c8f0ff'); px(c,sx-1,top-sh+2,1,sh-2,'#ffffff'); }
   c.globalAlpha=1;
 }
 function drawFrz(c,g,t,T){
   const rev=ease(t/.38), a=t<.8?1:(1-t)/.2; iceBlock(c,g,rev,a);
   for(let i=0;i<4;i++){ const q=((t-.3-i*.13)%.55)/.18; if(t<.3||q<0||q>1) continue; const x=g.cx+Math.cos(i*2.1)*g.w*.42, y=g.cy+Math.sin(i*1.7)*g.h*.4;
     c.globalAlpha=Math.sin(q*Math.PI)*a; glyph(c,'glint',x-3,y-3,1,{w:'#d8f6ff',W:'#ffffff'}); c.globalAlpha=1; }
   if(t<.4){ for(let i=0;i<12;i++){ const q=ease(t/.4), an=i/12*TAU; c.globalAlpha=1-q; px(c,g.cx+Math.cos(an)*(g.w*.75-q*g.w*.35),g.cy+Math.sin(an)*(g.h*.6-q*g.h*.3),2,2,'#dff6ff'); } c.globalAlpha=1; }
 }
 function drawThaw(c,g,t){
   if(t<.18) iceBlock(c,g,1,1);
   else { const q=(t-.18)/.82; SHARD.forEach(([dx,dy,s,r,i])=>{ const x=g.cx+dx*g.w*.4+dx*q*g.w*.7, y=g.cy+dy*g.h*.4+(dy*.8*q-0)*g.h*.6+q*q*g.h*.8, k=2+(i%3);
     c.globalAlpha=1-q; tri(c,x,y-k*s,x+k*s,y+k,x-k*s*.8,y+k*.6,i%2?'#bfeaff':'#e8faff'); px(c,x,y-k*s+1,1,1,'#ffffff'); }); c.globalAlpha=1;
     if(q<.4){ c.globalAlpha=1-q/.4; ring(c,g.cx,g.cy,6+q*g.w,'#ffffff',.8); c.globalAlpha=1; } }
 }
 /* ---------- 星星绕头（混乱） ---------- */
 function drawCnf(c,g,t,T,v){
   const a=env(t,.12,.18), rx=g.w*.4, cy=g.top-7, items=[];
   for(let i=0;i<3;i++){ const an=T/170+i*TAU/3; items.push([Math.sin(an),g.cx+Math.cos(an)*rx,cy+Math.sin(an)*4,i]); }
   items.sort((p,q)=>p[0]-q[0]).forEach(([d,x,y,i])=>{ const k=d>0?2:1, far=d<0; c.globalAlpha=a*(far?.7:1);
     if(i===1){ // 一只绕圈的小鸟
       px(c,x-2*k,y-k,4*k,3*k,far?'#c8a040':'#ffd84a'); px(c,x+2*k,y,k*2,k,'#ff8a1f'); px(c,x,y-k,k,k,'#2a2a2a'); px(c,x-3*k,y,k,k*2,far?'#c8a040':'#ffd84a');
     } else glyph(c,'star',x-2.5*k,y-3*k,k,{y:far?'#c89a20':'#ffe14a',Y:'#fff8d0'}); });
   c.globalAlpha=1;
   if(v==='hit'){ const q=(t-.45)/.3; if(q>=0&&q<=1){ const r=3+ease(q)*g.w*.4; c.globalAlpha=1-q; for(let i=0;i<8;i++){ const an=i/8*TAU+.4, rr=i%2?r*.6:r; tri(c,g.cx,g.cy,g.cx+Math.cos(an-.18)*4,g.cy+Math.sin(an-.18)*4,g.cx+Math.cos(an)*rr,g.cy+Math.sin(an)*rr,i%2?'#ffe14a':'#ffffff'); } c.globalAlpha=1; } }
 }
 /* ---------- 牵绊变身：水流卷着身体往上冲，再炸开一圈水花 ---------- */
 function drawBond(c,g,t,T){
   const up=ease(cl(t/.55,0,1)), fade=t<.7?1:cl((1-t)/.3,0,1);
   for(let s2=0;s2<3;s2++) for(let k=0;k<46;k++){ const q=k/46; if(q>up) break; const an=q*TAU*2.2+s2*TAU/3+T/90, x=g.cx+Math.cos(an)*g.w*(.62-.15*q), y=g.bot-q*g.h*1.35, front=Math.sin(an)>0;
     c.globalAlpha=fade*(front?1:.45); px(c,x-1,y-1,3,3,'#1f6fd0'); px(c,x,y,1,1,q>.85?'#ffffff':'#8fd6ff'); }
   c.globalAlpha=1;
   if(t>.45&&t<.85){ const q=(t-.45)/.4, r=5+ease(q)*g.w*.95; c.globalAlpha=1-q; ring(c,g.cx,g.cy,r,'#8fd6ff',.8); ring(c,g.cx,g.cy,r*.8,'#ffffff',.8);
     for(let i=0;i<14;i++){ const an=i/14*TAU; tri(c,g.cx+Math.cos(an)*r,g.cy+Math.sin(an)*r*.8,g.cx+Math.cos(an+.08)*(r-6),g.cy+Math.sin(an+.08)*(r-6)*.8,g.cx+Math.cos(an-.08)*(r-6),g.cy+Math.sin(an-.08)*(r-6)*.8,i%2?'#bfe8ff':'#3aa0ff'); } c.globalAlpha=1; }
   if(t>.55){ for(let i=0;i<16;i++){ const q=(t-.55-(i%4)*.04)/.4; if(q<0||q>1) continue; const x=g.cx+Math.sin(i*2.4)*g.w*.6, y=g.top-6+q*q*g.h*1.1; c.globalAlpha=1-q; px(c,x,y,1,2,'#8fd6ff'); px(c,x,y,1,1,'#ffffff'); } c.globalAlpha=1; }
   if(t>.5&&t<.95){ const q=(t-.5)/.45; c.globalAlpha=Math.sin(q*Math.PI); glyph(c,'glint',g.cx+g.w*.35-3,g.top+2-3,1,{w:'#d8f6ff',W:'#ffffff'}); glyph(c,'glint',g.cx-g.w*.4-3,g.cy-3,1,{w:'#d8f6ff',W:'#ffffff'}); c.globalAlpha=1; }
 }
 /* ---------- 宝可梦本身的变色 / 抖动 ---------- */
 function body(kind,v,t,T,u){
   const p=Math.sin(Math.min(1,t/.9)*Math.PI*2)*.5+.5, pulse=Math.max(0,Math.sin(t*Math.PI*(kind==='par'?6:3)));
   let f='',tr='',ro='',sc='';
   if(kind==='brn'){ const a=pulse*.85*env(t,.1,.2); f=`sepia(${a}) saturate(${1+3*a}) hue-rotate(${-28*a}deg) brightness(${1+.15*a})`; if(v==='tick') tr=`${R(Math.sin(T/30)*u*.8*env(t,.1,.5))}px 0px`; }
   else if(kind==='psn'||kind==='tox'){ const a=pulse*.8*env(t,.1,.2); f=`sepia(${a}) saturate(${1+3*a}) hue-rotate(${240*a}deg) brightness(${1-.12*a})`; if(v==='tick'){ const s=1-.06*pulse*env(t,.1,.4); sc=`${2-s} ${s}`; } }
   else if(kind==='par'){ const on=Math.floor(T/50)%2, a=on?.9:0; f=a?`sepia(1) saturate(5) hue-rotate(5deg) brightness(1.5)`:''; tr=`${R(rnd(-1.5,1.5)*u*env(t,.05,.3))}px ${R(rnd(-.8,.8)*u*env(t,.05,.3))}px`; }
   else if(kind==='slp'){ f=`brightness(${1-.18*env(t,.15,.25)})`; tr=`0px ${R(Math.sin(t*Math.PI*2)*u*1.2)}px`; }
   else if(kind==='frz'){ const a=.85*env(t,.25,.2); f=`sepia(${a}) saturate(${1+1.6*a}) hue-rotate(${160*a}deg) brightness(${1+.25*a})`; }
   else if(kind==='thaw'){ const a=Math.max(0,1-t/.4); f=a?`brightness(${1+.6*a})`:''; tr=t<.25?`${R(rnd(-1,1)*u)}px 0px`:''; }
   else if(kind==='bond'){ const a=t<.45?t/.45:Math.max(0,1-(t-.45)/.4); f=a?`brightness(${(1+1.3*a).toFixed(2)}) drop-shadow(0 0 ${Math.round(10*a)}px #4ab8ff)`:''; }
   else if(kind==='cnf'){ ro=`${(Math.sin(t*Math.PI*4)*7*env(t,.1,.2)).toFixed(1)}deg`; if(v==='hit'&&t>.45&&t<.75){ tr=`${R(rnd(-2,2)*u)}px ${R(rnd(-1,1)*u)}px`; f='brightness(1.8)'; } }
   return {f,tr,ro,sc};
 }
 const DRAW={bond:drawBond,brn:drawBrn,psn:(c,g,t,T,v)=>drawPsn(c,g,t,T,v,false),tox:(c,g,t,T,v)=>drawPsn(c,g,t,T,v,true),par:drawPar,slp:drawSlp,frz:drawFrz,thaw:drawThaw,cnf:drawCnf};
 /* ---------- 播放 ---------- */
 const busy=new Map();
 /* 招式特效还在播的话，等它播完再放异常状态（例如「鬼火」先烧过去，再冒灼伤的火） */
 let fxUntil=0, fxAt=-1; if(typeof fxPlay==='function'){ const _fp=fxPlay; fxPlay=function(mv,fromMe){ fxAt=performance.now(); const F=typeof FXDUR!=='undefined'&&FXDUR[mv], d=F?Math.min(F.total||0,(F.hit||F.total||0)+550):0; if(d&&(typeof fxOn!=='function'||fxOn())) fxUntil=Math.max(fxUntil,performance.now()+Math.min(d,4000)); return _fp.apply(this,arguments); }; }
 function play(sel,kind,v,pre){
   if(typeof fxOn==='function'&&!fxOn()) return;
   if(pre>0){ const t0=performance.now(); const w=()=>{ const n=performance.now(); if(fxAt>=t0||n-t0>pre){ play(sel,kind,v,0); return; } setTimeout(w,50); }; setTimeout(w,50); return; }  /* 这一行是「X 使用了 Y」：等那个招式的特效开始（最多等 pre 毫秒），再排在它后面 */
   const wait=fxUntil-performance.now(); if(wait>0){ setTimeout(()=>play(sel,kind,v),wait+60); return; }
   const q=busy.get(sel); if(q){ if(q.length<2&&!q.some(x=>x[0]===kind)) q.push([kind,v]); return; }
   busy.set(sel,[]); run(sel,kind,v);
 }
 function run(sel,kind,v){
   const img0=document.querySelector(sel); if(!img0){ next(sel); return; }
   const cv=document.createElement('canvas'); cv.className='fx-ailment-pop'; cv.setAttribute('aria-hidden','true');
   cv.style.cssText='position:absolute;pointer-events:none;image-rendering:pixelated;z-index:5;background:transparent;border:0;outline:0;box-shadow:none;border-radius:0;margin:0;padding:0';
   const c=cv.getContext('2d');   /* 画布放在对战场地里（在弹窗下面）；场地重画时自动放回去 */ let W=0,H=0,u=3;
   const dur=DUR[v==='hit'?'hit':kind]||1200, t0=performance.now(); let lastImg=null, lastF=-1;
   function geo(){ const im=document.querySelector(sel); if(!im||!im.isConnected) return null; const r=im.getBoundingClientRect(); if(r.width<8) return null; const host=im.closest('.garena')||document.body, hr=host===document.body?{left:-scrollX,top:-scrollY}:host.getBoundingClientRect(); if(cv.parentNode!==host) host.appendChild(cv);
     u=cl(Math.round(r.width/((im.naturalWidth||96)*.75)),2,6); const L=r.left-r.width*.5, T=r.top-r.height*.75, cw=r.width*2, ch=r.height*1.95;
     const w=Math.ceil(cw/u), h=Math.ceil(ch/u); if(w!==W||h!==H){ W=w; H=h; cv.width=w; cv.height=h; c.imageSmoothingEnabled=false; }
     cv.style.left=R(L-hr.left)+'px'; cv.style.top=R(T-hr.top)+'px'; cv.style.width=(w*u)+'px'; cv.style.height=(h*u)+'px';
     const bx=(r.left-L)/u, by=(r.top-T)/u, bw=r.width/u, bh=r.height/u;
     return {im,g:{cx:bx+bw/2,cy:by+bh*.6,w:bw*.6,h:bh*.62,top:by+bh*.28,bot:by+bh*.92}}; }
   function clear(im){ if(!im) return; im.style.filter=''; im.style.translate=''; im.style.rotate=''; im.style.scale=''; }
   function frame(now){
     const T=now-t0, t=T/dur; if(t>=1){ cv.remove(); clear(lastImg); const cur=document.querySelector(sel); if(cur!==lastImg) clear(cur); next(sel); return; }
     const f=Math.floor(T/33); if(f!==lastF){ lastF=f; const G=geo();
       if(G){ if(lastImg&&lastImg!==G.im) clear(lastImg); lastImg=G.im; c.clearRect(0,0,W,H);
         try{ DRAW[kind](c,G.g,t,T,v); }catch(e){}
         const b=body(kind,v,t,T,u); G.im.style.filter=b.f; G.im.style.translate=b.tr; G.im.style.rotate=b.ro; G.im.style.scale=b.sc; }
       else c.clearRect(0,0,W,H); }
     requestAnimationFrame(frame); }
   requestAnimationFrame(frame);
 }
 function next(sel){ const q=busy.get(sel); if(q&&q.length){ const [k,v]=q.shift(); run(sel,k,v); } else busy.delete(sel); }
 /* ---------- 读取文字框 ---------- */
 const RX=/(对方的 )?([^\s，。！：:]+(?: [XY](?= ))?) (受到(灼伤|中毒|剧毒)的伤害|睡着了|正在睡觉|麻痹了，没能行动|麻痹了|灼伤了|中毒了|中了剧毒|被冻住了，没能行动|被冻住了|的冰融化了|混乱了|攻击了自己|闹累了，陷入了混乱|陷入了混乱)/;
 function kindOf(m){ const w=m[3]; if(w==='和训练家的牵绊增强了') return ['bond','apply'];
   if(m[4]) return [m[4]==='灼伤'?'brn':m[4]==='剧毒'?'tox':'psn','tick'];
   if(w==='睡着了') return ['slp','apply']; if(w==='正在睡觉') return ['slp','tick'];
   if(w==='麻痹了，没能行动') return ['par','full']; if(w==='麻痹了') return ['par','apply'];
   if(w==='灼伤了') return ['brn','apply']; if(w==='中毒了') return ['psn','apply']; if(w==='中了剧毒') return ['tox','apply'];
   if(w.startsWith('被冻住了')) return ['frz',w==='被冻住了'?'apply':'tick']; if(w==='的冰融化了') return ['thaw','apply'];
   if(w==='攻击了自己') return ['cnf','hit']; return ['cnf','apply']; }
 function target(foe,name){
   const dbl=document.querySelector('#battle .garena.dbl, .garena.dbl');
   if(!dbl) return foe?'.gsp.foe img':'.gsp.me img';
   const side=foe?'f':'m', hits=[0,1].filter(i=>{ const b=document.querySelector(`.ginfo.d${side}${i} .gn b`); return b&&b.textContent.replace(/[♂♀⚲\ufe0e\ufe0f\s]/g,'')===name.replace(/\s/g,''); });
   const live=[0,1].filter(i=>document.querySelector(`.gsp.d${side}${i} img`));
   const s=hits.length?hits[0]:live.length===1?live[0]:null; return s==null?null:`.gsp.d${side}${s} img`;
 }
 let prev=[], owner=null;
 function scan(){
   try{
     const cur0=(typeof B!=='undefined'&&B)||(typeof D!=='undefined'&&D)||null; if(cur0!==owner){ owner=cur0; prev=[]; }
     if(!document.querySelector('#battle')){ prev=[]; return; }
     const sc=document.querySelector('#blog>.gsc, #dlog>.gsc'); if(!sc) return;
     const cur=[...sc.children].filter(d=>!d.classList.contains('dask')).map(d=>d.textContent);
     let add;
     if(cur.length>=prev.length&&(!prev.length||(cur[0]===prev[0]&&cur[prev.length-1]===prev[prev.length-1]))) add=cur.slice(prev.length);
     else { let o=Math.min(prev.length,cur.length); for(;o>0;o--){ let ok=true; for(let i=0;i<o;i++) if(prev[prev.length-o+i]!==cur[i]){ ok=false; break; } if(ok) break; } add=cur.slice(o); }
     prev=cur; if(add.length>6) add=add.slice(-6);
     add.forEach(l=>{ const m=RX.exec(l); if(!m) return; const sel=target(!!m[1],m[2]); if(!sel) return; const [k,v]=kindOf(m); play(sel,k,v,/使用了/.test(l)?1100:0); });
   }catch(e){ if(!window.PIXEL_FX_STATUS_ERRORS) window.PIXEL_FX_STATUS_ERRORS=[]; if(window.PIXEL_FX_STATUS_ERRORS.length<5) window.PIXEL_FX_STATUS_ERRORS.push(String(e)); }
 }
 const timer=setInterval(scan,60);
 window.addEventListener('pagehide',()=>clearInterval(timer));
 window.PIXEL_FX_STATUS={mode:'trigger',types:Object.keys(DRAW),play,refresh:scan,get activeCount(){return busy.size}};
 console.info('[像素招式特效·第十阶段] 异常状态（触发式）',Object.keys(DRAW));
})();
/* ===== 第十阶段 · 异常状态结束 ===== */


/* ===== 第十一阶段 · 通用动画升级：还在用「第一阶段通用引擎」的招式，改成借用同属性、同类型的精修动画（Kris 2026-11-04） =====
   第一阶段的通用引擎只画几颗小方块 + 圆环，看起来很粗糙。这里把这些招式按「属性 + 动作类型」（拳、踢、咬、斩、刺、鞭、旋转、声音、光束、范围、飞弹、冲撞……）
   对应到游戏里已经精修好的同属性动画（例如：冲天拳 → 爆裂拳、信号光束 → 虫鸣、十字毒刃 → 克命爪）。找不到同属性的就用一般系同类型的。
   变化招式：能力上升 → 原版能力上升、能力下降 / 妨碍 → 原版能力下降或催眠术 / 挑衅、回复 → 原版回复星光、守护类 → 守住、场地 / 空间 → 戏法空间。
   不动：原作者的 251 个专属特效、第二～九阶段已经精修过的招式、神兽专属招式 ===== */
(function(){
 const isGen=id=>FXF[id]&&/setup\(id,kind,pal\)/.test(String(FXF[id]));
 const SRC={
  一般:{punch:5,kick:25,slash:163,bite:158,strike:36,stab:30,whip:21,spin:229,bind:20,throw:21,beam:63,ball:129,multi:129,sound:586,area:416,boom:120},
  格斗:{punch:223,kick:136,slash:238,strike:370,throw:69,stab:238,whip:238,spin:370,ball:411,beam:396,area:370,bite:370},
  飞行:{strike:403,stab:403,slash:403,whip:403,spin:403,ball:314,beam:314,area:542,multi:314,kick:403},
  草:{whip:785,stab:785,strike:785,slash:75,ball:412,multi:331,beam:76,area:437,spin:437,kick:785,punch:785,drain:412},
  电:{punch:9,bite:422,strike:521,kick:521,stab:521,spin:521,beam:85,ball:351,area:527,multi:351,sound:85,slash:521},
  地面:{area:89,ball:189,multi:189,strike:707,kick:707,stab:707,spin:707,beam:414,throw:707,slash:707},
  超能力:{beam:60,ball:94,area:94,strike:706,bite:706,slash:706,stab:706,punch:706,sound:94,kick:706,multi:94,spin:706},
  幽灵:{ball:247,punch:325,slash:421,strike:425,stab:425,whip:425,bite:425,area:247,beam:247,sound:247,multi:247,kick:425},
  虫:{sound:405,strike:450,bite:450,slash:210,stab:565,multi:42,beam:405,area:405,ball:676,spin:450,punch:611,kick:450,drain:450},
  恶:{bite:242,ball:399,beam:399,strike:389,slash:282,stab:389,punch:282,whip:282,kick:389,area:555,sound:555,spin:389,multi:399},
  岩石:{area:157,multi:157,ball:88,strike:444,stab:444,spin:444,beam:408,throw:444,slash:444,kick:444},
  钢:{strike:442,punch:309,spin:798,beam:430,ball:443,slash:232,stab:684,multi:443,kick:442,area:430,whip:231},
  火:{strike:394,punch:7,kick:299,bite:424,ball:52,area:257,beam:53,slash:394,stab:394,spin:172,multi:52,whip:680},
  冰:{ball:420,area:59,beam:58,strike:556,punch:8,bite:423,spin:556,multi:420,stab:333,slash:556,kick:556},
  龙:{beam:225,ball:406,area:239,strike:407,slash:337,whip:525,spin:407,stab:407,sound:225,multi:406},
  水:{beam:61,ball:352,strike:127,spin:127,area:57,multi:352,slash:895,whip:401,stab:127,punch:127},
  毒:{ball:188,strike:398,slash:398,area:482,stab:40,bite:305,whip:398,multi:40,beam:482,spin:398,sound:482},
  妖精:{strike:583,ball:585,area:605,beam:585,sound:605,multi:585,slash:583,stab:583,kick:583,punch:583,drain:585}
 };
 const ST={buff:74,debuff:43,sleep:95,spore:147,poison:92,para:86,cnf:95,charm:204,taunt:269,heal:234,healT:505,shield:182,field:433,sub:164,ko:361,swap:95,call:116,pivot:116,roar:555,wind:542};
 function arch(n,contact,special){
  if(/声|歌|吼|音|吵闹|鼾|轮唱|回声|噪/.test(n)) return 'sound';
  if(/拳/.test(n)) return 'punch';
  if(/踢|脚|踩|跺|飞膝|重踏/.test(n)) return 'kick';
  if(/咬|牙|啃|嚼|吸血/.test(n)) return 'bite';
  if(/摔|投|翻滚/.test(n)) return 'throw';
  if(/斩|切|刃|刀|劈|爪|镰|剪|剑|斧/.test(n)) return 'slash';
  if(/啄|角|刺|钻|针|喙/.test(n)) return 'stab';
  if(/鞭|尾|藤|舌舔|缠|绑|紧/.test(n)) return 'whip';
  if(/旋转|滚动|陀螺|转|滚压|冰球/.test(n)) return 'spin';
  if(/爆炸|自爆/.test(n)) return 'boom';
  if(/地震|震级|风暴|暴风|大地|地裂|千箭|放电|旋风|起风|风$|雪|浊雾|烟|气体|打嗝|场地|大灾难|雷击|打雷|雷电囚笼|鸣雷/.test(n)) return 'area';
  if(/光线|光束|射线|镭射|光芒|喷射|吐息|激光|光$|波动|冲激|闪光/.test(n)) return 'beam';
  if(/吸取|吸收|终极吸取/.test(n)) return 'drain';
  if(/机关枪|连射|尖刺加农|炸弹|群/.test(n)) return 'multi';
  return contact?'strike':'ball'; }
 function stArch(id,n,t){ const e=MVS[id]||{};
  if(/替身|断尾/.test(n)) return 'sub';
  if(e.k==='prot'||e.k==='endure') return 'shield';
  if(/吹飞/.test(n)) return 'wind'; if(/吼叫/.test(n)) return 'roar';
  if(e.k==='ail'){ const a=e.a; if(a==='slp') return /粉|孢子/.test(n)?'spore':'sleep'; if(a==='par') return 'para'; if(a==='psn'||a==='tox') return 'poison'; return 'cnf'; }
  if(e.k==='swag') return 'cnf';
  if(/迷人|恶魔之吻|天使之吻/.test(n)) return /恶魔之吻/.test(n)?'sleep':/天使之吻/.test(n)?'cnf':'charm';
  if(e.k==='wx') return 'wind';
  if(/治愈之愿|新月舞|临别礼物/.test(n)) return 'ko';
  if(/场地|空间|重力|顺风|玩泥巴|玩水|等离子浴|妖精之锁|换场|交换场地|戏法空间/.test(n)) return 'field';
  if(/守|防|白雾|幸运咒语|魔法反射|榻榻米|水流环|扎根|电磁飘浮/.test(n)) return 'shield';
  if(/回复|治|生命|吞下|复生|净化|焕然一新|吸取力量|新月祈祷|丛林|花疗|祈愿/.test(n)) return /波动|花疗|净化/.test(n)?'healT':'heal';
  if(/哈欠|恶梦|梦/.test(n)) return 'sleep';
  if(t==='毒'||/腐蚀|胃液/.test(n)) return 'poison';
  if(t==='电'||/输电/.test(n)) return 'para';
  if(/挑衅|无理取闹|封印|再来一次|定身法|怨恨|怨念|查封|回复封锁|黑色目光|挡路|蛛网|蛸固|诅咒|同命|延后|抢夺/.test(n)) return 'taunt';
  if(/戏法|掉包|互换|平分|心灵|扮演|镜面属性|变身|模仿|写生|自我暗示|力量戏法|力量转换|速度互换|浸水|魔法粉|万圣夜|森林诅咒|单纯光束|找伙伴|描绘|纹理|保护色|颠倒|烦恼种子|传递礼物|识破|气味侦测|奇迹之眼|锁定|心之眼|意念移物|精神转移|粉尘/.test(n)) return 'swap';
  if(/挥指|梦话|鹦鹉学舌|仿效|借助|自然之力|抢先一步|号令/.test(n)) return 'call';
  if(/接棒|瞬间移动|冷笑话/.test(n)) return 'pivot';
  if(e.k==='stat'&&!e.w) return 'buff';
  if(/聚气|磨砺|点穴|勇气填充|蓄力|帮助|鼓舞|芳香薄雾|耕地|鲜花防守|装饰|辣椒精华|庆祝|欢乐时光|牵手|跃起|茶会|回收利用|看我嘛|愤怒粉|聚光灯|您先请/.test(n)) return 'buff';
  return 'debuff'; }
 const sigSet=typeof SIG!=='undefined'?SIG:{};
 const ok=s=>s&&FXF[s]&&FXDUR[s]&&!isGen(s)&&!sigSet[s]&&FXDUR[s].total<3000;
 const copy=(id,s)=>{ FXF[id]=(h,f,t)=>FXF[s](h,f,t); FXDUR[id]={...FXDUR[s]}; if(typeof FXSELF!=='undefined'){ if(FXSELF.has(s)) FXSELF.add(id); else FXSELF.delete(id); } if(typeof FXBODY!=='undefined'){ if(FXBODY.has(s)) FXBODY.add(id); else FXBODY.delete(id); } };
 const done=[], left=[];
 Object.keys(MV).map(Number).forEach(id=>{ if(!isGen(id)||sigSet[id]) return; const m=MV[id], n=m[0], t=m[1];
  let s=null;
  if(!(m[2]>0)){ const a=stArch(id,n,t); s=ST[a]; }
  else { const sp=SPECIAL.has(id), contact=sp?SPCONTACT.has(n):!NOCONTACT.has(n), a=arch(n,contact,sp), T=SRC[t]||{}, N=SRC['一般'];
    s=[T[a],T[contact?'strike':'ball'],a==='drain'?T.ball:null,N[a],N[contact?'strike':'ball']].find(ok); }
  if(ok(s)){ copy(id,s); done.push([id,n,s,MV[s][0]]); } else left.push([id,n]); });
 window.PIXEL_FX_PHASE11={count:done.length,left,details:done};
 console.info('[像素招式特效·第十一阶段] 通用动画升级',done.length,'个，保留',left.length,'个');
})();
/* ===== 第十一阶段结束 ===== */


/* ===== 第十二阶段 · GBA / NDS 风格招式特效引擎（Kris 2026-11-04） =====
   针对还比较粗糙的通用招式（第十一阶段借用其他招式动画的那批），换成照 GBA / NDS 宝可梦招式动画的做法重画：
   · 像素和宝可梦精灵一样大（1 格 = 精灵的 1 个像素），不再是放大 5 倍的粗方块
   · 30 帧 / 秒逐帧播放；用小精灵图（拳头、脚、牙、火苗、水滴、叶子、闪电、冰晶、岩石、音符、Z、爱心……），4 色调色板（描边 / 暗 / 亮 / 白）
   · 经典 GBA 演出：命中星形闪光、对手左右抖动、能力上升的上升条纹 + 身体变色闪烁、能力下降的下降条纹、光束连珠、声波弧线、全屏震动
   不动：原作者 251 个专属特效、第二～十阶段精修过的招式、神兽专属招式 ===== */
(function(){
 const PAL={火:['#4a1206','#d8401a','#ff9a2a','#fff0a0'],水:['#0e2a66','#2e6fd8','#7cc4ff','#e8f6ff'],草:['#143f12','#3a9a2a','#8ad850','#e8ffb0'],电:['#5a4300','#e0b000','#ffe840','#ffffd0'],冰:['#1c4a80','#58a8e0','#a8e8ff','#ffffff'],格斗:['#4a1a0a','#c0502a','#f0a060','#fff0c0'],毒:['#2c0c40','#8030b0','#c878f0','#f4dcff'],地面:['#3e2810','#9a6a30','#d8b070','#f8ecc8'],飞行:['#203e78','#6898e0','#c0dcff','#ffffff'],超能力:['#4a0c48','#d03898','#ff90d0','#ffe4f4'],虫:['#2c3c08','#7a9a18','#c0e040','#f0ffb0'],岩石:['#2c2018','#7a6448','#bca880','#ece0c8'],幽灵:['#1c0c40','#5a38a0','#a080e0','#e8dcff'],龙:['#100c48','#3848c8','#78a0ff','#e0e8ff'],恶:['#100818','#3c2850','#7a6094','#d0c0e0'],钢:['#282c34','#7a8494','#c8d0dc','#ffffff'],妖精:['#601848','#e060a8','#ffa8d8','#fff0f8'],一般:['#303038','#9098a8','#d8dce8','#ffffff']};
 /* 小精灵图：. 透明  k 描边  a 暗色  b 亮色  w 白 */
 const SPR={
  fist:['....kkkkkk..','...kwbbbbbk.','..kwbkbkbkbk','.kkbbkbkbkbk','kbbkkkkkkkbk','kbbbbbbbbbbk','kbabbbbbbbak','kbaaabbbbaak','.kaaaaaaaak.','..kkkkkkkk..'],
  foot:['...kkkkk....','..kbbbbbk...','..kbaaaabk..','..kbaaaaabk.','.kbbaaaaaak.','kbbaaaaaaak.','kbaaaaaaaakk','kbaaakaaakak','.kkkk.kkk.k.'],
  flame:['...w...','..wb...','..bbw..','.bbab..','.babab.','baaaab.','baakaab','.akkka.','..kkk..'],
  drop:['...w...','..wb...','..bab..','.babab.','babaaab','baaaaak','.aaaak.','..kkk..'],
  leaf:['......kk','....kkbk','..kkbbak','.kbbbak.','kbbaak..','kbaak...','.kkk....'],
  bolt:['....kw','...kwk','..kwk.','.kwwww','.kkwbk','...wk.','..wk..','.wk...','wk....'],
  shard:['..w..','.wbw.','.bwb.','kbabk','kbabk','kbabk','.kak.','..k..'],
  rock:['..kkkk..','.kbbbak.','kbbbaaak','kbbaaaak','kbaaaakk','.kaakkk.','..kkk...'],
  bubble:['.kkkk.','kbwbbk','kwbaak','kbaaak','kbaaak','.kkkk.'],
  orb:['..kkk..','.kbwbk.','kbwbbak','kbbbaak','kbbaaak','.kaaak.','..kkk..'],
  star:['...w...','...b...','..bwb..','wbwwwbw','..bwb..','...b...','...w...'],
  feather:['....kk','...kbk','..kbak','.kbak.','kbak..','kak...','kk....'],
  note:['...kkk','...kbk','...k..','...k..','.kkk..','kbbk..','.kk...'],
  heart:['.kk.kk.','kbbkbbk','kbwbbak','kbbbbak','.kbbak.','..kak..','...k...'],
  z:['kkkkk','kwwwk','.kwk.','kwk..','kwwwk','kkkkk'],
  arrow:['..k..','.kwk.','kwwwk','.kwk.','.kwk.','.kkk.'],
  skull:['.kkkk.','kbbbbk','kwkkwk','kbbbbk','.kbkb.'],
  wisp:['..kk..','.kbwk.','kbwbbk','kbbbak','.kbak.','..kak.','...kk.'],
  plus:['..k..','.kwk.','kwwwk','.kwk.','..k..'],
  ring:['.kkk.','k...k','k...k','k...k','.kkk.']
 };
 const TSP={火:'flame',水:'drop',草:'leaf',电:'bolt',冰:'shard',岩石:'rock',地面:'rock',毒:'bubble',虫:'orb',幽灵:'wisp',超能力:'ring',龙:'flame',恶:'wisp',钢:'star',飞行:'feather',妖精:'heart',格斗:'star',一般:'star'};
 const rr=(a,b)=>a+Math.random()*(b-a), cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=p=>p*p*(3-2*p);
 /* 运行器：画布和精灵同一个像素网格；30 帧 / 秒逐帧 */
 function gRun(host,from,to,total,setup){ const DV=fxPx(), cw=Math.ceil(host.clientWidth/DV), ch=Math.ceil(host.clientHeight/DV), cv=document.createElement('canvas'); cv.width=cw; cv.height=ch;
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;z-index:6;background:transparent;border:0;border-radius:0;cursor:default'; host.appendChild(cv);
  const g=cv.getContext('2d'), R=Math.round, c={g,cw,ch,host,fx:from.x/DV,fy:from.y/DV,tx:to.x/DV,ty:to.y/DV,tw:(to.w||60)/DV,th:(to.h||60)/DV,fw:(from.w||60)/DV,fh:(from.h||60)/DV,fromMe:window.__fxFrom!==false};
  c.dx=c.tx-c.fx; c.dy=c.ty-c.fy; c.L=Math.hypot(c.dx,c.dy)||1; c.ux=c.dx/c.L; c.uy=c.dy/c.L; c.nx=-c.uy; c.ny=c.ux;
  /* 出招者的中心挪回身体正中（精灵框的中心比身体偏前），所有蓄力 / 发射点都从身体出来 */
  c.fx-=c.ux*c.fw*.18; c.fy+=c.fh*.08; c.dx=c.tx-c.fx; c.dy=c.ty-c.fy; c.L=Math.hypot(c.dx,c.dy)||1;
  c.p=(x,y,col)=>{ g.fillStyle=col; g.fillRect(R(x),R(y),1,1); };
  /* 贴身（Kris 2026-11-06）：出招者身边的东西往身体收拢——离身体 A 以内不动，A~B 之间压缩，B~C 慢慢放回原位，C 以外（对手那边）完全不受影响 */
  const PX=c.fx, PY=c.fy, PA=c.fw*.55, PB=Math.min(c.fw*1.6,c.L*.45), PC=Math.min(c.fw*2.8,c.L*.7), PBp=PA+(PB-PA)*.3, PON=window.__FXPULL!==false&&PB>PA&&PC>PB;
  const pull=(x,y)=>{ if(!PON) return [x,y]; const dx=x-PX, dy=y-PY, d=Math.hypot(dx,dy); if(d<=PA||d>=PC) return [x,y]; const d2=d<PB?PA+(d-PA)*.3:PBp+(d-PB)*(PC-PBp)/(PC-PB), k=d2/d; return [PX+dx*k,PY+dy*k]; };
  c.pull=pull;
  c.r=(x,y,w,h,col)=>{ if(PON){ const [cx,cy]=pull(x+w/2,y+h/2); x=cx-w/2; y=cy-h/2; } g.fillStyle=col; g.fillRect(R(x),R(y),Math.max(1,R(w)),Math.max(1,R(h))); };
  c.dot=(x,y,w,col)=>c.r(Math.round(x-w/2),Math.round(y-w/2),w,w,col);
  c.line=(x0,y0,x1,y1,w,col)=>{ const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0))); for(let i=0;i<=n;i++) c.dot(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,w,col); };
  c.ring=(x,y,r,col,w=1,ry=1)=>{ const n=Math.max(12,Math.round(r*7)); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; c.dot(x+Math.cos(a)*r,y+Math.sin(a)*r*ry,w,col); } };
  c.arc=(x,y,r,a0,a1,col,w=1)=>{ const n=Math.max(6,Math.round(r*Math.abs(a1-a0)*1.5)); for(let i=0;i<=n;i++){ const a=a0+(a1-a0)*i/n; c.dot(x+Math.cos(a)*r,y+Math.sin(a)*r,w,col); } };
  c.disc=(x,y,r,col)=>{ x=Math.round(x); y=Math.round(y); r=Math.max(.5,r); const ri=Math.ceil(r); for(let yy=-ri;yy<=ri;yy++){ const w=Math.round(Math.sqrt(Math.max(0,r*r-yy*yy))); if(w>0) c.r(x-w,y+yy,w*2,1,col); } };
  c.spr=(name,x,y,P,s=2,flip=false)=>{ if(window.__SPRX&&window.__SPRX[name]) return window.__SPRX[name](c,x,y,P,s,flip); const m=SPR[name]; if(!m) return; const H=m.length, W=m[0].length, map={k:P[0],a:P[1],b:P[2],w:P[3]};
   for(let j=0;j<H;j++) for(let i=0;i<W;i++){ const ch2=m[j][flip?W-1-i:i]; if(ch2!=='.') c.r(x+(i-W/2)*s,y+(j-H/2)*s,s,s,map[ch2]); } };
  c.tri=(x0,y0,x1,y1,x2,y2,col)=>{ if(PON){ [x0,y0]=pull(x0,y0); [x1,y1]=pull(x1,y1); [x2,y2]=pull(x2,y2); } g.fillStyle=col; const ys=[y0,y1,y2], ymin=Math.floor(Math.min(...ys)), ymax=Math.ceil(Math.max(...ys)), E=[[x0,y0,x1,y1],[x1,y1,x2,y2],[x2,y2,x0,y0]];
   for(let y=ymin;y<=ymax;y++){ const yc=y+.5; let lo=1e9, hi=-1e9; E.forEach(([ax,ay,bx,by])=>{ if((yc>=Math.min(ay,by))&&(yc<=Math.max(ay,by))&&ay!==by){ const x=ax+(bx-ax)*(yc-ay)/(by-ay); lo=Math.min(lo,x); hi=Math.max(hi,x); } }); if(hi>=lo) g.fillRect(Math.round(lo),y,Math.max(1,Math.round(hi)-Math.round(lo)),1); } };
  c.once=(k,t,f)=>{ c._d=c._d||{}; if(t>=k&&!c._d[k]){ c._d[k]=1; f(); } };
  c.shake=(n=340)=>{ host.classList.add('fx-shake'); setTimeout(()=>host.classList.remove('fx-shake'),n); };
  const draw=setup(c), t0=performance.now(); let last=-1, raf=0;
  const frame=()=>{ const t=performance.now()-t0, st=Math.floor(t/33); if(st!==last){ last=st; g.clearRect(0,0,cw,ch); try{ draw(st*33); }catch(e){} } if(t<total) raf=requestAnimationFrame(frame); else cv.remove(); };
  frame(); }
 /* 精灵反应：对手左右抖、自己变色闪烁 */
 const spEl=me=>document.querySelector('#battle .gsp.'+(me?'me':'foe')+' img');
 function jolt(me,amp=4,n=4,dur=320){ const im=spEl(me); if(!im||!im.animate) return; const kf=[]; for(let i=0;i<=n*2;i++) kf.push({transform:`translateX(${i===n*2?0:(i%2?-amp:amp)*(1-i/(n*2))}px)`}); try{ im.animate(kf,{duration:dur,composite:'add'}); }catch(e){} }
 function glow(me,col,times=2,dur=520){ const im=spEl(me); if(!im||!im.animate) return; const kf=[]; for(let i=0;i<times;i++){ kf.push({filter:'none'}); kf.push({filter:`brightness(1.35) drop-shadow(0 0 0 ${col}) drop-shadow(0 0 3px ${col})`}); } kf.push({filter:'none'}); try{ im.animate(kf,{duration:dur,easing:'steps(1,end)'}); }catch(e){} }
 /* 共用：命中星形闪光（GBA 打击光） */
 function impact(c,x,y,P,t,t0,big=1){ const q=(t-t0)/33; if(q<0||q>6) return; x=Math.round(x); y=Math.round(y); const s=[.6,1,1.25,1.1,.8,.55,.3][Math.floor(q)]*big*1.8, L1=Math.round(12*s), L2=Math.round(7*s);
  const ray=(a,Ln,w0,col)=>{ const ca=Math.cos(a), sa=Math.sin(a), h=w0/2; c.tri(x-sa*h,y+ca*h,x+sa*h,y-ca*h,x+ca*Ln,y+sa*Ln,col); };
  const rot=(q%2)*Math.PI/8;
  for(let i=0;i<8;i++){ const a=i*Math.PI/4+rot, Ln=i%2?L2:L1; ray(a,Ln+2,i%2?4:7,P[0]); ray(a,Ln,i%2?3:5,q<3?P[2]:P[1]); ray(a,Ln*.7,i%2?1:3,P[3]); }
  c.disc(x,y,Math.max(2,3*s)+1,P[0]); c.disc(x,y,Math.max(2,3*s),q<4?P[3]:P[2]); if(q>=3) c.ring(x,y,10+q*5*big,P[2],2); }
 function burst(c,x,y,P,sp,t,t0,n=8,spd=1){ const q=(t-t0)/33; if(q<0||q>18) return; c._bu=c._bu||{}; const k=t0+'_'+x;
  const ps=c._bu[k]||(c._bu[k]=Array.from({length:n},(_,i)=>({a:i/n*Math.PI*2+rr(-.3,.3),v:rr(1.2,2.4)*spd})));
  ps.forEach(p=>{ if(q<2) return; const d=8+p.v*q*2.6, xx=x+Math.cos(p.a)*d, yy=y+Math.sin(p.a)*d+q*q*.05; if(q<14||(q<18&&q%2)) c.spr(sp,xx,yy,P); }); }
 /* ---------- 各类动作 ---------- */
 const MK={};
 MK.contact=(id,P,sp,sub,hit)=>c=>{ const {tx,ty,fx,fy,ux,uy}=c, jy=ty-2;
  return t=>{
   if(sub==='punch'||sub==='kick'){ const t0=hit-120; if(t>=t0&&t<hit+66){ const p=cl((t-t0)/120), d=(1-ease(p))*40; c.spr(sub==='punch'?'fist':'foot',tx-ux*d,jy-uy*d,P,3,!c.fromMe); } }
   if(sub==='slash'){ for(let j=0;j<3;j++){ const s0=hit-110+j*40, p=cl((t-s0)/90); if(t>=s0&&t<hit+260){ const ox=(j-1)*11, x0=tx+ox+16, y0=jy-22, x1=tx+ox-16, y1=jy+22, xe=x0+(x1-x0)*p, ye=y0+(y1-y0)*p, fade=t>hit+150&&(t/33|0)%2; if(!fade){ c.line(x0,y0,xe,ye,5,P[0]); c.line(x0,y0,xe,ye,3,P[2]); c.line(x0,y0,xe,ye,1,P[3]); } } } }
   if(sub==='bite'){ const t0=hit-140; if(t>=t0&&t<hit+200){ const p=cl((t-t0)/140), gap=(1-ease(p))*24+2; for(let i=-3;i<=3;i++){ const x=tx+i*8; for(const s2 of [-1,1]){ const y0=jy+s2*(gap+10), y1=jy+s2*gap; c.line(x-4,y0,x,y1,3,P[0]); c.line(x+4,y0,x,y1,3,P[0]); c.line(x-3,y0,x,y1,2,P[3]); c.line(x+3,y0,x,y1,2,P[3]); } } c.r(tx-30,jy-gap-13,60,4,P[1]); c.r(tx-30,jy+gap+10,60,4,P[1]); } }
   if(sub==='stab'){ const t0=hit-110; if(t>=t0&&t<hit+120){ const p=cl((t-t0)/110), x=tx-ux*30*(1-p), y=jy-uy*30*(1-p); c.line(x-ux*28,y-uy*28,x,y,5,P[0]); c.line(x-ux*28,y-uy*28,x,y,3,P[2]); c.line(x-ux*26,y-uy*26,x,y,1,P[3]); c.dot(x,y,4,P[3]); } }
   if(sub==='whip'){ const t0=hit-120; if(t>=t0&&t<hit+200){ const p=cl((t-t0)/120), n=Math.round(30*p); for(let i=0;i<n;i++){ const q=i/30, x=tx-34+q*68, y=jy-24+Math.sin(q*Math.PI)*38-q*14; c.dot(x,y,i>n-4?5:4,P[0]); c.dot(x,y,i>n-4?3:2,i>n-4?P[3]:P[2]); } } }
   if(sub==='spin'){ const t0=hit-160; if(t>=t0&&t<hit+160){ const a=(t-t0)/40; for(let i=0;i<3;i++){ const aa=a+i*2.09; c.arc(tx,jy,22,aa,aa+1.2,P[0],4); c.arc(tx,jy,22,aa,aa+1.2,i?P[2]:P[3],2); } } }
   if(sub==='throw'){ const t0=hit-200; if(t>=t0&&t<hit){ const p=cl((t-t0)/200); c.arc(tx,jy+6,26,Math.PI,Math.PI+Math.PI*p,P[0],4); c.arc(tx,jy+6,26,Math.PI,Math.PI+Math.PI*p,P[2],2); } }
   c.once(hit,t,()=>{ jolt(!c.fromMe,4,4,330); if(sub!=='slash') c.shake(240); });
   impact(c,tx+rr(-1,1),jy,P,t,hit,sub==='strike'||sub==='spin'?1.15:1);
   if(sub==='strike'||sub==='throw') impact(c,tx+8,jy-8,P,t,hit+100,.7);
   burst(c,tx,jy,P,sp,t,hit+30,7,1); };
 };
 MK.ball=(id,P,sp,sub,hit)=>c=>{ const {fx,fy,tx,ty,nx,ny}=c, ch0=150, multi=sub==='multi', N=multi?4:1;
  return t=>{
   if(t<ch0+40&&!multi){ const p=cl(t/ch0); for(let i=0;i<6;i++){ const a=i*1.047+t/90, d=(1-p)*26+3; c.spr('star',fx+Math.cos(a)*d,fy+Math.sin(a)*d,P,1); } c.disc(fx,fy,1+p*6,P[1]); c.disc(fx,fy,1+p*4,P[3]); }
   for(let k=0;k<N;k++){ const s0=(multi?60:ch0)+k*90, s1=hit-(N-1-k)*0-(multi?(N-1-k)*90:0), p=cl((t-s0)/(s1-s0));
    if(t>=s0&&t<s1){ const e=p, arcY=-Math.sin(p*Math.PI)*(multi?6:4), off=multi?(k-1.5)*4:0, x=fx+(tx-fx)*e+nx*off, y=fy+(ty-fy)*e+arcY+ny*off;
     for(let j=3;j>=1;j--){ const pe=Math.max(0,e-j*.06); c.disc(fx+(tx-fx)*pe+nx*off,fy+(ty-fy)*pe-Math.sin(pe*Math.PI)*(multi?6:4)+ny*off,(multi?2:4)+(3-j),j>1?P[1]:P[2]); }
     if(multi) c.spr(sp,x,y,P); else { c.spr('orb',x,y,P,(t/33|0)%2?3:4); c.spr(sp,x,y-1,P,2); } }
    const ht=multi?s1:hit; impact(c,tx+(multi?rr(-6,6):0),ty-2+(multi?rr(-5,5):0),P,t,ht,multi?.55:1); if(!multi) burst(c,tx,ty-2,P,sp,t,ht+30,8,1); }
   c.once(hit,t,()=>jolt(!c.fromMe,3,3,300)); };
 };
 MK.beam=(id,P,sp,sub,hit)=>c=>{ const {fx,fy,tx,ty,L,ux,uy,nx,ny}=c, s0=130, sp2=L/Math.max(120,hit-s0);
  return t=>{
   if(t<s0+60){ const p=cl(t/s0); c.disc(fx,fy,1+p*8,P[1]); c.disc(fx,fy,1+p*6,P[2]); c.disc(fx,fy,Math.max(.5,p*3),P[3]); }
   for(let e=s0;e<=Math.min(t,hit+220);e+=33){ const d=(t-e)*sp2; if(d<0||d>L) continue; const wob=Math.sin(e/40)*2, x=fx+ux*d+nx*wob, y=fy+uy*d+ny*wob;
    if(sp==='ring'||sp==='bubble'){ c.ring(x,y,6+((e/33)%2)*2,P[0],3,1.2); c.ring(x,y,6+((e/33)%2)*2,((e/33|0)%2)?P[2]:P[3],1,1.2); } else if(sp==='bolt'){ c.line(x-nx*8,y-ny*8,x+nx*8+ux*10,y+ny*8+uy*10,3,P[1]); c.line(x-nx*8,y-ny*8,x+nx*8+ux*10,y+ny*8+uy*10,1,P[3]); c.dot(x,y,3,P[2]); } else c.spr(sp,x,y,P); }
   if(t>=hit&&t<hit+260&&(t/33|0)%2){ c.disc(tx,ty,16,P[1]); c.disc(tx,ty,12,P[2]); c.disc(tx,ty,7,P[3]); }
   impact(c,tx,ty,P,t,hit+60,1.1); c.once(hit,t,()=>{ jolt(!c.fromMe,3,5,380); c.shake(220); }); };
 };
 MK.sound=(id,P,sp,sub,hit)=>c=>{ const {fx,fy,tx,ty,ux,uy}=c, a0=Math.atan2(uy,ux);
  return t=>{
   for(let w=0;w<4;w++){ const s0=w*110, p=cl((t-s0)/420); if(t<s0||p>=1) continue; const x=fx+(tx-fx)*p, y=fy+(ty-fy)*p, r=6+p*18; c.arc(x,y,r,a0-.9,a0+.9,P[0],4); c.arc(x,y,r,a0-.9,a0+.9,w%2?P[2]:P[3],2); c.arc(x,y,r-5,a0-.7,a0+.7,P[1],2); }
   for(let i=0;i<3;i++){ const p=cl((t-80-i*120)/500); if(p>0&&p<1) c.spr('note',fx+(tx-fx)*p+Math.sin(p*9+i)*5,fy+(ty-fy)*p-8-i*3,P); }
   c.once(hit,t,()=>jolt(!c.fromMe,3,6,420)); };
 };
 MK.area=(id,P,sp,sub,hit,ty0)=>c=>{ const {tx,ty,cw,ch}=c, ground=/地面|岩石/.test(ty0), elec=ty0==='电', wind=ty0==='飞行';
  const ps=Array.from({length:22},(_,i)=>({x:rr(cw*.05,cw*.95),y:rr(-ch*.3,ch*.2),v:rr(1.6,3.2),d:rr(0,300)}));
  return t=>{
   if(ground){ ps.forEach((p,i)=>{ const q=(t-p.d)/33; if(q<0||q>16) return; const x=tx+(i-11)*4, y=ty+18-Math.sin(cl(q/16)*Math.PI)*(14+i%5*4); c.spr(sp,x,y,P); }); if(t>hit-100&&t<hit+500){ c.r(0,ty+20+((t/33|0)%2?1:-1),cw,1,P[0]); } c.once(hit-100,t,()=>c.shake(600)); }
   else if(elec){ for(let k=0;k<3;k++){ const s0=hit-150+k*110; if(t>=s0&&t<s0+120){ const x=tx+(k-1)*14; let y=0, xx=x; while(y<ty){ const ny2=y+6, nx2=x+rr(-5,5); c.line(xx,y,nx2,ny2,2,P[2]); c.line(xx,y,nx2,ny2,1,P[3]); y=ny2; xx=nx2; } impact(c,x,ty,P,t,s0,.8); } } c.once(hit,t,()=>c.shake(300)); }
   else if(wind){ ps.forEach(p=>{ const q=(t-p.d)/33; if(q<0||q>14) return; const x=(p.x+q*p.v*6)%cw, y=(p.y+ch*.5)%ch; c.line(x,y,x+10,y,1,P[3]); c.line(x+3,y+1,x+12,y+1,1,P[2]); }); }
   else { ps.forEach(p=>{ const q=(t-p.d)/33; if(q<0||q>20) return; const x=p.x+(c.fromMe?1:-1)*q*.8, y=p.y+q*p.v*2.2; if(y<ch) c.spr(sp,x,y,P); }); }
   impact(c,tx,ty,P,t,hit,1.2); c.once(hit,t,()=>jolt(!c.fromMe,4,6,460)); };
 };
 MK.drain=(id,P,sp,sub,hit)=>c=>{ const {fx,fy,tx,ty}=c; const G=PAL.草;
  return t=>{ const p=cl((t-60)/(hit-60)); if(t<hit){ c.spr('orb',fx+(tx-fx)*p,fy+(ty-fy)*p,P,3); }
   impact(c,tx,ty,P,t,hit,.8);
   for(let i=0;i<6;i++){ const s0=hit+120+i*60, q=cl((t-s0)/360); if(q>0&&q<1){ const x=tx+(fx-tx)*q, y=ty+(fy-ty)*q-Math.sin(q*Math.PI)*(10+i*3); c.disc(x,y,4,G[1]); c.disc(x,y,3,G[2]); c.dot(x-1,y-1,2,G[3]); } }
   c.once(hit+520,t,()=>glow(c.fromMe,G[2],2,400)); c.once(hit,t,()=>jolt(!c.fromMe,3,3,280)); };
 };
 /* 变化招式 */
 MK.buff=(id,P,sp)=>c=>{ const {fx,fy,fw,fh}=c, ln=Array.from({length:9},(_,i)=>({x:(i-4)*fw*.11,d:i%3*70}));
  return t=>{ ln.forEach(l=>{ const q=((t-l.d)%420)/420; if(t<l.d||t>900) return; const y=fy+fh*.4-q*fh*1.1; c.r(fx+l.x-1,y,3,12,P[1]); c.r(fx+l.x,y,1,12,P[2]); c.r(fx+l.x,y,1,3,P[3]); });
   for(let i=0;i<3;i++){ const q=cl((t-200-i*150)/450); if(q>0&&q<1) c.spr('arrow',fx+(i-1)*18,fy+12-q*36,P,3); }
   c.once(60,t,()=>glow(true===c.fromMe,P[2],3,780)); };
 };
 MK.debuff=(id,P,sp)=>c=>{ const {tx,ty,tw,th}=c, ln=Array.from({length:9},(_,i)=>({x:(i-4)*tw*.11,d:i%3*70}));
  return t=>{ ln.forEach(l=>{ const q=((t-l.d)%420)/420; if(t<l.d||t>900) return; const y=ty-th*.6+q*th*1.1; c.r(tx+l.x-1,y,3,12,P[0]); c.r(tx+l.x,y,1,12,P[1]); });
   for(let w=0;w<3;w++){ const q=cl((t-w*130)/380); if(q>0&&q<1){ const x=c.fx+(tx-c.fx)*q, y=c.fy+(ty-c.fy)*q; c.ring(x,y,5+q*9,P[0],3,1.3); c.ring(x,y,5+q*9,P[2],1,1.3); } }
   c.once(420,t,()=>{ glow(!c.fromMe,P[0],2,500); jolt(!c.fromMe,2,3,260); }); };
 };
 MK.ail=(id,P,sp,sub)=>c=>{ const {tx,ty,th,fx,fy}=c, top=ty-th*.45, icon={sleep:'z',charm:'heart',poison:'bubble',para:'bolt',cnf:'star'}[sub]||'star';
  return t=>{ for(let w=0;w<3;w++){ const q=cl((t-w*110)/400); if(q>0&&q<1){ const x=fx+(tx-fx)*q, y=fy+(ty-fy)*q-Math.sin(q*Math.PI)*8; if(sub==='charm') c.spr('heart',x,y,P); else c.ring(x,y,2+q*4,P[2],1); } }
   if(sub==='cnf'){ for(let i=0;i<4;i++){ const a=t/160+i*1.57; if(t>420) c.spr('star',tx+Math.cos(a)*14,top+Math.sin(a)*4,P); } }
   else for(let i=0;i<4;i++){ const q=cl((t-420-i*120)/520); if(q>0&&q<1) c.spr(icon,tx+(i-1.5)*9+Math.sin(q*6)*3,top+10-q*22,P); }
   c.once(430,t,()=>glow(!c.fromMe,P[2],2,420)); };
 };
 MK.heal=(id,P,sp,sub)=>c=>{ const H=PAL.草, me=sub!=='healT', X=me?c.fx:c.tx, Y=me?c.fy:c.ty, h=me?c.fh:c.th;
  return t=>{ for(let i=0;i<10;i++){ const q=cl((t-i*60)/520); if(q>0&&q<1){ const x=X+(i%5-2)*8+Math.sin(i*3)*4, y=Y-h*.5+q*h*.7; c.spr(i%2?'plus':'star',x,y,i%3?H:P); } }
   if(t>300&&t<900&&(t/33|0)%2) c.ring(X,Y+h*.3,10+(t-300)/40,H[3],1,.35);
   c.once(380,t,()=>glow(me?c.fromMe:!c.fromMe,H[3],3,600)); };
 };
 MK.shield=(id,P)=>c=>{ const {fx,fy,fh}=c, R=fh*.62;
  return t=>{ if(t<120){ c.ring(fx,fy,R*(t/120),P[3],2); return; } if(t<900&&!(t>650&&(t/33|0)%2)){ for(let i=0;i<6;i++){ const a=i*Math.PI/3+Math.PI/6, b=a+Math.PI/3; c.line(fx+Math.cos(a)*R,fy+Math.sin(a)*R,fx+Math.cos(b)*R,fy+Math.sin(b)*R,2,P[2]); c.line(fx+Math.cos(a)*(R-2),fy+Math.sin(a)*(R-2),fx+Math.cos(b)*(R-2),fy+Math.sin(b)*(R-2),1,P[3]); } const s=((t/33)|0)%6, a=s*Math.PI/3; c.dot(fx+Math.cos(a+Math.PI/6)*R,fy+Math.sin(a+Math.PI/6)*R,3,P[3]); }
   c.once(140,t,()=>glow(c.fromMe,P[2],2,420)); };
 };
 MK.field=(id,P,sp)=>c=>{ const {cw,ch}=c, ps=Array.from({length:40},()=>({x:rr(0,cw),y:rr(ch*.55,ch),v:rr(.6,1.4),d:rr(0,500)}));
  return t=>{ if(t<1100){ const w=Math.min(1,t/200)*(t>900?(1100-t)/200:1); for(let y=ch*.62;y<ch;y+=6){ const off=(t/33*2+y)%12; for(let x=-12+off;x<cw;x+=12) if(Math.random()<w*.9) c.r(x,y,6,1,P[1]); } }
   ps.forEach(p=>{ const q=(t-p.d)/33; if(q<0||q>24) return; const y=p.y-q*p.v*2; if((q|0)%3!==2) c.spr(sp==='ring'?'star':sp,p.x,y,P); }); };
 };
 MK.call=(id,P)=>c=>{ const {fx,fy,fh}=c; return t=>{ for(let i=0;i<8;i++){ const a=i*.785+t/150, d=(1-cl(t/600))*fh*.6+4; if(t<700) c.spr('star',fx+Math.cos(a)*d,fy+Math.sin(a)*d*.8,P); } if(t>600&&t<800&&(t/33|0)%2) c.disc(fx,fy,8,P[3]); c.once(600,t,()=>glow(c.fromMe,P[3],2,300)); }; };
 /* ---------- 分类 ---------- */
 function attackKind(n,contact){
  if(/声|歌|吼|音|吵闹|鼾|轮唱|回声|噪/.test(n)) return ['sound'];
  if(/吸取|吸收|终极吸取|吸血/.test(n)) return ['drain'];
  if(/拳/.test(n)) return ['contact','punch']; if(/踢|脚|踩|跺|飞膝|重踏/.test(n)) return ['contact','kick'];
  if(/咬|牙|啃|嚼/.test(n)) return ['contact','bite']; if(/摔|投|翻滚/.test(n)) return ['contact','throw'];
  if(/斩|切|刃|刀|劈|爪|镰|剪|剑|斧/.test(n)) return [contact?'contact':'beam',contact?'slash':''];
  if(/啄|角|刺|钻|针|喙/.test(n)) return contact?['contact','stab']:['ball','multi'];
  if(/鞭|尾|藤|舌舔|缠|绑|紧/.test(n)) return ['contact','whip']; if(/旋转|滚动|陀螺|转|滚压|冰球/.test(n)) return ['contact','spin'];
  if(/地震|震级|风暴|暴风|大地|地裂|千箭|放电|旋风|起风|雪|浊雾|烟|气体|打嗝|大灾难|雷击|打雷|雷电囚笼|鸣雷|十万马力|热沙/.test(n)) return ['area'];
  if(/光线|光束|射线|镭射|光芒|喷射|吐息|激光|光$|波动|冲激|闪光|念力|精神波|神通力|同步干扰/.test(n)) return ['beam'];
  if(/机关枪|连射|尖刺加农|炸弹|群|星群/.test(n)) return ['ball','multi'];
  return contact?['contact','strike']:['ball',''];
 }
 function statusKind(id,n,t){ const e=MVS[id]||{};
  if(/替身|断尾/.test(n)) return null;
  if(e.k==='prot'||e.k==='endure'||/守|防|白雾|幸运咒语|魔法反射|榻榻米|水流环|扎根|电磁飘浮/.test(n)) return ['shield'];
  if(/场地|空间|重力|顺风|玩泥巴|玩水|等离子浴|妖精之锁|换场|交换场地/.test(n)||e.k==='wx') return ['field'];
  if(/回复|治|生命|吞下|复生|净化|焕然一新|吸取力量|新月祈祷|丛林|花疗|祈愿/.test(n)) return ['heal',/波动|花疗|净化/.test(n)?'healT':''];
  if(e.k==='ail'){ const a=e.a; return ['ail',a==='slp'?'sleep':a==='par'?'para':(a==='psn'||a==='tox')?'poison':'cnf']; }
  if(e.k==='swag') return ['ail','cnf'];
  if(/迷人|天使之吻/.test(n)) return ['ail',/天使/.test(n)?'cnf':'charm']; if(/恶魔之吻|哈欠|恶梦/.test(n)) return ['ail','sleep'];
  if(/挥指|梦话|鹦鹉学舌|仿效|借助|自然之力|抢先一步|号令|接棒|瞬间移动|冷笑话|变身|模仿|写生/.test(n)) return ['call'];
  if(e.k==='stat'&&!e.w) return ['buff'];
  if(/聚气|磨砺|点穴|勇气填充|蓄力|帮助|鼓舞|芳香薄雾|耕地|鲜花防守|装饰|辣椒精华|庆祝|欢乐时光|牵手|跃起|茶会|回收利用|看我嘛|愤怒粉|聚光灯|您先请|甩肉/.test(n)) return ['buff'];
  return ['debuff'];
 }
 const DUR={contact:[420,1050],ball:[560,1100],beam:[620,1250],sound:[520,1150],area:[560,1350],drain:[420,1250],buff:[300,1050],debuff:[420,1050],ail:[440,1250],heal:[380,1150],shield:[200,1000],field:[300,1200],call:[600,950]};
 const SELF=new Set(['buff','heal','shield','call','field']);
 const targets=(window.PIXEL_FX_PHASE11&&window.PIXEL_FX_PHASE11.details||[]).map(d=>d[0]);
 const done=[];
 targets.forEach(id=>{ const m=MV[id]; if(!m) return; const n=m[0], ty=m[1], P=PAL[ty]||PAL.一般, sp=TSP[ty]||'star';
  let k; if(m[2]>0){ const spc=SPECIAL.has(id), contact=spc?SPCONTACT.has(n):!NOCONTACT.has(n); k=attackKind(n,contact); } else k=statusKind(id,n,ty);
  if(!k||!MK[k[0]]) return; const [kind,sub]=k, [hit,total]=DUR[kind];
  const setup=MK[kind](id,P,sp,sub||'',hit,ty);
  FXF[id]=(h,f,t)=>gRun(h,f,t,total,setup); FXDUR[id]={hit,total};
  if(typeof FXSELF!=='undefined'){ if(SELF.has(kind)||(kind==='heal'&&sub!=='healT')) FXSELF.add(id); else FXSELF.delete(id); }
  if(typeof FXBODY!=='undefined') FXBODY.delete(id);
  done.push([id,n,kind+(sub?'/'+sub:'')]); });
 window.GBAFX={gRun,PAL,SPR,TSP,impact,burst,jolt,glow,spEl,rr,cl,ease,MK,DUR};   /* 给第十三阶段（逐属性重画）用 */
 window.PIXEL_FX_PHASE12={count:done.length,details:done};
 console.info('[像素招式特效·第十二阶段] GBA / NDS 风格',done.length,'个');
})();

});
