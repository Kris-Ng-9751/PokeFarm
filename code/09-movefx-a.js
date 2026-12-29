/* 我的宝可梦牧场 · 招式特效（一）：蓄力、龙系、飞行系等
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('09-movefx-a#1',function(){
/* 特效的像素大小跟精灵一致（Kris 2026-10-28）：量一下对手精灵每个像素放大了多少，画布就用这个格子大小；特效的形状还是按原来的尺寸设计（DESIGN=5），画的时候统一按比例放大 */
function fxPx(){ const im=document.querySelector('#battle #bfoe'); const k=im&&im.naturalWidth?im.clientWidth/(im.naturalWidth/spHi(im)):3; return Math.max(2,Math.min(5,Math.round(k))); }
/* 特殊招式 / 变化招式出招前先蓄力：宝可梦身体发亮抖动，周围的像素光点往身上聚（物理招式还是冲一下） */
const fxGather=col=>c=>{ const ps=Array.from({length:14},()=>{ const a=c.rnd(0,6.28), r=c.rnd(16,28); return {a,r,d:c.rnd(0,160)}; }); return t=>{ ps.forEach(p=>{ const q=Math.max(0,Math.min(1,(t-p.d)/(380-p.d))); if(q<=0||q>=1) return; const r=p.r*(1-q); c.px(c.fx+Math.cos(p.a)*r*1.2,c.fy+Math.sin(p.a)*r*.9,q<.6?3:2,Math.random()<.35?'#fff':col); }); if(t>380){ c.ring(c.fx,c.fy,Math.min(12,(t-380)/12),2,'#fff',.9); } }; };
function fxCharge(id,fromMe){ if(!fxOn()) return; const host=document.querySelector('#battle .garena'), a=document.querySelector('#battle .gsp.'+(fromMe?'me':'foe')); if(!host||!a) return; const h=host.getBoundingClientRect(), r=a.getBoundingClientRect(), pt={x:r.left-h.left+r.width/2,y:r.top-h.top+r.height*.52,w:r.width,h:r.height}; fxRun(host,pt,pt,560,fxGather(FXCHG[id]||TYC[MV[id][1]]||'#fff')); }
/* 接触类招式（Kris 2026-10-28，照 52poke wiki「接触类招式」）：物理招式默认接触，NOCONTACT 是 wiki「不是接触类招式的物理招式」整份名单（流沙深渊在这里叫流沙地狱）；SPCONTACT 是 wiki 列出的会接触的特殊招式 */
const NOCONTACT=new Set(["聚宝功", "毒针", "双针", "飞弹针", "飞叶快刀", "落石", "地震", "地裂", "自爆", "炸蛋", "骨棒", "尖刺加农炮", "投球", "神鸟猛击", "大爆炸", "骨头回力镖", "岩崩", "骨棒乱打", "礼物", "神圣之火", "震级", "围攻", "秘密之力", "岩石封锁", "流沙深渊", "流沙地狱", "种子机关枪", "冰锥", "岩石爆击", "自然之恩", "佯攻", "金属爆炸", "投掷", "种子炸弹", "冰砾", "精神利刃", "岩石炮", "垃圾射击", "磁铁炸弹", "尖石攻击", "攻击指令", "击落", "重踏", "冰冻伏特", "冰柱坠击", "交错闪电", "落英缤纷", "钻石风暴", "千箭齐发", "千波激荡", "大地神力", "断崖之剑", "缝影", "树叶", "鸟嘴加农炮", "遮天蔽日暗影箭", "暗影之骨", "狼啸石牙飓风暴", "龙箭", "鼓击", "火焰球", "气场轮", "万有引力", "流星突击", "鳞射", "灵骚", "雪矛", "三连箭", "冰山风", "大愤慨", "毒千针", "扫墓", "上菜", "盐腌", "千变万花", "巨力锤", "水波刀", "灼热暴冲", "黑暗暴冲", "剧毒暴冲", "格斗暴冲", "魔法暴冲", "棘藤棒"]);
const SPCONTACT=new Set(["踢倒","花瓣舞", "绞紧", "打草结", "吸取之吻", "纠缠不休", "臂贝武器", "闪电猛冲"]);
function fxJab(a,fromMe){ if(!a||!a.animate) return; const d=fromMe?1:-1; try{ a.animate([{transform:'translate(0,0)'},{transform:`translate(${d*14}px,${-d*6}px) scale(1.06)`,offset:.4},{transform:'translate(0,0)'}],{duration:200,composite:'add'}); }catch(e){} }   /* 连击时往前打一下 */
function fxHitBurst(mv,fromMe){ const host=document.querySelector('#battle .garena'), o=document.querySelector('#battle .gsp.'+(fromMe?'foe':'me')); if(!host||!o) return; const h=host.getBoundingClientRect(), r=o.getBoundingClientRect(), to={x:r.left-h.left+r.width/2+(Math.random()-.5)*r.width*.3,y:r.top-h.top+r.height*(.4+Math.random()*.2),w:r.width,h:r.height}, col=TCOL[MV[mv][1]]||TCOL.一般;
  fxRun(host,to,to,340,c=>{ fxGapless(c); const {tx,ty}=c, n=10, sp=Array.from({length:8},()=>({a:Math.random()*6.28,v:1.5+Math.random()*2})); return t=>{ const p=Math.min(1,t/300), k=1-p*.4; for(let pass=0;pass<2;pass++) for(let i=0;i<n;i++){ const a=i/n*6.283+.3, len=(i%2?20:12)*(.4+.8*Math.min(1,p*2))*(1-p*.3); for(let d=0;d<=len;d+=2){ const q=d/len, w=Math.max(1,Math.round(4*(1-q))); c.px(tx+Math.cos(a)*d,ty+Math.sin(a)*d*.9,pass?w:w+2,pass?(q<.5?'#fff':col[2]):col[0]); } }
    c.disc(tx,ty,9*k,col[0]); c.disc(tx,ty,7*k,col[1]); c.disc(tx,ty,4*k,col[2]); c.disc(tx,ty,2*k,'#fff'); sp.forEach(s=>c.px(tx+Math.cos(s.a)*s.v*t/20,ty+Math.sin(s.a)*s.v*t/20,2,col[1])); }; }); }   /* 每一下的命中特效（招式属性颜色） */
function fxDash(a,fromMe,out,hold0){ const im=a.querySelector('img'), o=document.querySelector('#battle .gsp.'+(fromMe?'foe':'me')+' img'); if(!im||!o||!a.animate) return;
  const r1=im.getBoundingClientRect(), r2=o.getBoundingClientRect(), dx=(r2.left+r2.width/2)-(r1.left+r1.width/2), dy=(r2.top+r2.height/2)-(r1.top+r1.height/2), L=Math.hypot(dx,dy)||1, f=Math.max(0,(L-(r1.width+r2.width)*.28)/L);
  const hold=hold0||140, back=320, T=out+hold+back, to=`translate(${Math.round(dx*f)}px,${Math.round(dy*f)}px)`;
  try{ a.animate([{transform:'translate(0,0)',easing:'ease-in'},{transform:to,offset:out/T},{transform:to,offset:(out+hold)/T,easing:'ease-out'},{transform:'translate(0,0)'}],{duration:T}); }catch(e){} }
const FXBODY=new Set([682,172,915,620,291,394,488,735]);   /* 这些招式从宝可梦身体中心出发：全身燃起火焰、潜水、画龙点睛的蓄力都画在自己身上（Kris 2026-10-29） */
function fxPlay(mv,fromMe){ if(!fxOn()||!FXDUR[mv]) return; const host=document.querySelector('#battle .garena'); if(!host) return;
  const rc=(sel,front)=>{ const a=document.querySelector('#battle .gsp.'+sel); if(!a) return null; const h=host.getBoundingClientRect(), r=a.getBoundingClientRect(); return {x:r.left-h.left+r.width/2+(front?(fromMe?.3:-.3)*r.width:0),y:r.top-h.top+r.height*(front?(fromMe?.4:.45):.52),w:r.width,h:r.height}; };   /* 招式从出招的宝可梦「前方」发出（我方朝右上、对方朝左下），不是身体中心 */
  const self=typeof FXSELF!=='undefined'&&FXSELF.has(+mv), body=FXBODY.has(+mv), from=(self||body)?rc(fromMe?'me':'foe',false):rc(fromMe?'me':'foe',true), to=self?from:rc(fromMe?'foe':'me'); if(!from||!to) return;   /* 自我强化类招式（龙之舞等）：特效画在自己身上 */
  const f=FXF[mv]; if(f){ window.__fxFrom=!!fromMe; try{ f(host,from,to); } finally{ window.__fxFrom=undefined; } } }   /* 记下是谁出招：组队世界 Boss 里精灵位置特殊，按左右找精灵会找错（Kris 2026-10-29） */
/* 大字爆（像素风）：画在一张低分辨率的画布上再放大，只用几种火焰色，按固定帧数（约 12 帧 / 秒）播放：火球飞到对手身上 → 火焰一笔笔烧出「大」字（横、撇、捺）→ 炸开，像素火星四散 */
function fxDaiji(host,from,to){ const PX=5, DV=fxPx(), K=PX/DV, cw=Math.ceil(host.clientWidth/DV), ch=Math.ceil(host.clientHeight/DV), cv=document.createElement('canvas'); cv.width=cw; cv.height=ch; cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;z-index:6;background:transparent;border:0;border-radius:0;cursor:default'; host.appendChild(cv);
  const g=cv.getContext('2d'), R=Math.round, fx=from.x/PX, fy=from.y/PX, tx=to.x/PX, ty=to.y/PX, S=Math.max(20,Math.min(ch/K*.6,62)), ox=tx-S/2, oy=ty-S*.52, W=Math.max(3,R(S/10));
  const q=(p0,p1,p2,n)=>Array.from({length:n+1},(_,i)=>{ const t=i/n, u=1-t; return [u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]]; });
  const line=(a,b,n)=>Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);
  const ST=[line([8,40],[92,40],26),q([54,6],[50,62],[10,94],30),q([44,52],[66,72],[90,94],24)].map(p=>p.map(([u,v])=>[ox+u*S/100,oy+v*S/100]));
  const px=(x,y,w,c)=>{ g.fillStyle=c; g.fillRect(R((x-w/2)*K),R((y-w/2)*K),Math.max(1,R(w*K)),Math.max(1,R(w*K))); };
  let em=null, t0=performance.now(), shook=false;
  const frame=()=>{ const t=performance.now()-t0; g.clearRect(0,0,cw,ch);
    if(t<400){ const p=Math.min(1,t/380), e=p*p*(3-2*p), x=fx+(tx-fx)*e, y=fy+(ty-fy)*e; for(let k=4;k>=1;k--){ const pp=Math.max(0,e-k*.07); px(fx+(tx-fx)*pp,fy+(ty-fy)*pp+(k%2?1:-1),2,k>2?'#e5471b':'#ff8a2a'); } px(x,y,7,'#8a1f12'); px(x,y,5,'#e5471b'); px(x,y,3,'#ff8a2a'); px(x,y,1,'#fff6b0'); }
    const dith=t>1100?(t-1100)/400:0, hot=t>860;
    ST.forEach((pts,k)=>{ const f=Math.max(0,Math.min(1,(t-300-k*190)/240)), n=Math.floor(pts.length*f); if(n<1) return;
      for(let i=0;i<n;i++){ if(dith&&Math.random()<dith) continue; const [x,y]=pts[i]; px(x,y,W+2,'#7a1a10'); }
      for(let i=0;i<n;i++){ if(dith&&Math.random()<dith) continue; const [x,y]=pts[i]; px(x,y,W,(i+Math.floor(t/80))%3?'#ff7a1e':'#e5471b'); }
      for(let i=0;i<n;i++){ if(dith&&Math.random()<dith) continue; const [x,y]=pts[i]; px(x,y,Math.max(1,W-3),hot?'#fff6c8':'#ffe066'); if(Math.random()<.35) px(x+(Math.random()*4-2),y-W/2-1-Math.random()*3,2,Math.random()<.5?'#ffb02e':'#ff7a1e'); } });
    if(t>=860&&!em){ em=Array.from({length:30},()=>{ const a=Math.random()*Math.PI*2, v=.8+Math.random()*1.8; return {x:tx,y:ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,l:0,m:5+Math.floor(Math.random()*5)}; }); if(!shook){ shook=true; host.classList.add('fx-shake'); setTimeout(()=>host.classList.remove('fx-shake'),340); } for(let i=0;i<6;i++){ px(tx+i*3,ty,3,'#fff6c8'); px(tx-i*3,ty,3,'#fff6c8'); px(tx,ty+i*3,3,'#fff6c8'); px(tx,ty-i*3,3,'#fff6c8'); } }
    else if(em){ em.forEach(e=>{ e.x+=e.vx*2; e.y+=e.vy*2; e.vy+=.12; e.l++; if(e.l<e.m) px(e.x,e.y,e.l<e.m*.5?3:2,e.l<e.m*.35?'#fff6c8':e.l<e.m*.7?'#ffb02e':'#e5471b'); }); }
    if(t>=1500){ clearInterval(iv); cv.remove(); } };
  const iv=setInterval(frame,80); frame(); }
/* 水炮（像素风）：对手身上炸开之前，先在你的宝可梦嘴边攒一团水，再喷出一道粗粗的、一节一节起伏的水柱打过去，命中后水花像素四溅、泡泡往上飘 */
function fxSuipao(host,from,to){ const PX=5, DV=fxPx(), K=PX/DV, cw=Math.ceil(host.clientWidth/DV), ch=Math.ceil(host.clientHeight/DV), cv=document.createElement('canvas'); cv.width=cw; cv.height=ch; cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;z-index:6;background:transparent;border:0;border-radius:0;cursor:default'; host.appendChild(cv);
  const g=cv.getContext('2d'), R=Math.round, fx=from.x/PX, fy=from.y/PX, tx=to.x/PX, ty=to.y/PX, dx=tx-fx, dy=ty-fy, L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L, nx=-uy, ny=ux;
  const px=(x,y,w,c)=>{ g.fillStyle=c; g.fillRect(R((x-w/2)*K),R((y-w/2)*K),Math.max(1,R(w*K)),Math.max(1,R(w*K))); };
  const C=['#14306e','#2a62b8','#3f9be0','#8fd3ff','#e8f6ff'];
  let sp=null, t0=performance.now(), shook=false;
  const frame=()=>{ const t=performance.now()-t0; g.clearRect(0,0,cw,ch);
    if(t<260){ const r=2+Math.floor(t/260*5), x=fx+ux*3, y=fy+uy*3; px(x,y,r*2+2,C[0]); px(x,y,r*2,C[1]); px(x,y,Math.max(2,r*2-3),C[2]); px(x,y,Math.max(1,r-1),C[4]); }
    if(t>=220&&t<1000){ const p=Math.min(1,(t-220)/260), len=L*p, tail=t>640?Math.min(L,(t-640)/260*L):0, W=t>880?3:5;   /* 水柱：先伸出去，再从尾巴开始收 */
      for(let d=tail;d<=len;d+=1.2){ const wave=Math.sin(d*.45-t/55)*2.2, x=fx+ux*d+nx*wave, y=fy+uy*d+ny*wave; px(x,y,W+3,C[0]); }
      for(let d=tail;d<=len;d+=1.2){ const wave=Math.sin(d*.45-t/55)*2.2, x=fx+ux*d+nx*wave, y=fy+uy*d+ny*wave; px(x,y,W,C[1]); }
      for(let d=tail;d<=len;d+=1.2){ const wave=Math.sin(d*.45-t/55)*2.2, x=fx+ux*d+nx*wave, y=fy+uy*d+ny*wave; px(x,y,Math.max(2,W-3),((Math.floor(d/4)+Math.floor(t/80))%2)?C[2]:C[3]); }
      for(let d=tail;d<=len;d+=3.5){ const wave=Math.sin(d*.45-t/55)*2.2; if(Math.random()<.35) px(fx+ux*d+nx*(wave+(Math.random()*8-4)),fy+uy*d+ny*(wave+(Math.random()*8-4)),2,C[4]); } }
    if(t>=860&&!sp){ sp=Array.from({length:34},()=>{ const a=-Math.PI*(.1+Math.random()*.8), v=1+Math.random()*2.4; return {x:tx,y:ty,vx:Math.cos(a)*v*1.4,vy:Math.sin(a)*v,l:0,m:8+Math.floor(Math.random()*8),b:Math.random()<.3}; }); if(!shook){ shook=true; host.classList.add('fx-shake'); setTimeout(()=>host.classList.remove('fx-shake'),340); } }
    if(sp){ const ts=t-860; if(ts<300){ const r=ts/300*16; for(let a=0;a<12;a++){ const an=a/12*Math.PI*2; px(tx+Math.cos(an)*r,ty+Math.sin(an)*r*.6,3,C[4]); } }
      sp.forEach(e=>{ e.x+=e.vx*1.6; e.y+=e.vy*1.6; e.vy+=e.b?-.05:.16; e.l++; if(e.l<e.m){ if(e.b){ px(e.x,e.y,4,C[3]); px(e.x,e.y,2,C[4]); } else px(e.x,e.y,e.l<e.m*.5?3:2,e.l<e.m*.4?C[4]:e.l<e.m*.75?C[3]:C[2]); } }); }
    if(t>=1700){ clearInterval(iv); cv.remove(); } };
  const iv=setInterval(frame,80); frame(); }
/* 飞叶风暴（像素风）：叶子在你的宝可梦身边转起来，卷成一道旋风飞向对手，命中后叶子四散飘落、绿色亮点闪烁 */
function fxHaye(host,from,to){ const PX=5, DV=fxPx(), K=PX/DV, cw=Math.ceil(host.clientWidth/DV), ch=Math.ceil(host.clientHeight/DV), cv=document.createElement('canvas'); cv.width=cw; cv.height=ch; cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;z-index:6;background:transparent;border:0;border-radius:0;cursor:default'; host.appendChild(cv);
  const g=cv.getContext('2d'), R=Math.round, fx=from.x/PX, fy=from.y/PX, tx=to.x/PX, ty=to.y/PX, dx=tx-fx, dy=ty-fy, L=Math.hypot(dx,dy), ux=dx/L, uy=dy/L, nx=-uy, ny=ux;
  const px=(x,y,w,c)=>{ g.fillStyle=c; g.fillRect(R((x-w/2)*K),R((y-w/2)*K),Math.max(1,R(w*K)),Math.max(1,R(w*K))); };
  const C=['#1d4f26','#2f8a3a','#6cc24a','#b6e86a','#eaffb0'];
  const leaf=(x,y,a,big)=>{ const n=big?4:3, pts=[]; for(let i=-n;i<=n;i++) pts.push([x+Math.cos(a)*i*1.7,y+Math.sin(a)*i*1.7,Math.abs(i),i]); pts.forEach(([X,Y,k])=>px(X,Y,k>=n?3:5,C[0])); pts.forEach(([X,Y,k,i])=>px(X,Y,k>=n?1:3,k>=n?C[3]:(i<0?C[2]:C[1]))); px(x,y,1,C[4]); };   /* 一片叶子：深绿描边、两种绿、中间一点亮色 */
  const N=14, ls=Array.from({length:N},(_,i)=>({ph:i/N*Math.PI*2,r:8+Math.random()*10,d:Math.random()*.25,spin:(Math.random()<.5?-1:1)*(.9+Math.random()*.8),big:Math.random()<.4}));
  let sc=null, t0=performance.now(), shook=false;
  const frame=()=>{ const t=performance.now()-t0; g.clearRect(0,0,cw,ch);
    if(t<900){ ls.forEach(l=>{ const p=Math.max(0,Math.min(1,(t-300)/560-l.d)), e=p*p*(3-2*p), cx=fx+dx*e, cy=fy+dy*e, rad=l.r*(1-.55*e)*(t<300?.4+t/300*.6:1), a=l.ph+t/110*l.spin, x=cx+Math.cos(a)*rad*nx*1.0+Math.sin(a)*rad*ux*.7, y=cy+Math.cos(a)*rad*ny*1.0+Math.sin(a)*rad*uy*.7; leaf(x,y,a+Math.PI/2,l.big); if(Math.random()<.25) px(x,y-2,2,C[4]); }); }
    if(t>=900&&!sc){ sc=ls.map(l=>{ const a=Math.random()*Math.PI*2, v=.8+Math.random()*2; return {x:tx,y:ty,vx:Math.cos(a)*v*1.5,vy:Math.sin(a)*v-.8,a:Math.random()*6,w:(Math.random()<.5?-1:1)*(.2+Math.random()*.4),l:0,m:12+Math.floor(Math.random()*10),big:l.big}; }); const sp=Array.from({length:16},()=>({x:tx+(Math.random()*20-10),y:ty+(Math.random()*16-8),l:0,m:4+Math.floor(Math.random()*5)})); sc.sp=sp; if(!shook){ shook=true; host.classList.add('fx-shake'); setTimeout(()=>host.classList.remove('fx-shake'),340); } }
    if(sc){ sc.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.vx*=.94; e.vy+=.09; e.a+=e.w; e.l++; if(e.l<e.m) leaf(e.x+Math.sin(e.l/2)*1.2,e.y,e.a,e.big&&e.l<e.m*.6); });
      sc.sp.forEach(e=>{ e.l++; if(e.l<e.m){ const q=e.l<e.m*.5?3:2; px(e.x,e.y,q,e.l%2?C[4]:C[3]); px(e.x+q,e.y,1,C[4]); px(e.x-q,e.y,1,C[4]); px(e.x,e.y+q,1,C[4]); px(e.x,e.y-q,1,C[4]); } }); }
    if(t>=1800){ clearInterval(iv); cv.remove(); } };
  const iv=setInterval(frame,80); frame(); }
/* ---------- 每个属性一个像素特效（Kris 2026-10-28）：fxRun 是公共的小引擎（低分辨率画布、12 帧 / 秒），每个特效只写「每一帧画什么」 ---------- */
function fxRun(host,from,to,total,setup){ const PX=5, DV=fxPx(), K=PX/DV, cw=Math.ceil(host.clientWidth/DV), ch=Math.ceil(host.clientHeight/DV), cv=document.createElement('canvas'); cv.width=cw; cv.height=ch; cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;pointer-events:none;z-index:6;background:transparent;border:0;border-radius:0;cursor:default'; host.appendChild(cv);
  const g=cv.getContext('2d'), R=Math.round, c={g,cw,ch,R,K,fx:from.x/PX,fy:from.y/PX,tx:to.x/PX,ty:to.y/PX,th:to.h/PX,tw:to.w/PX,fh:(from.h||to.h)/PX,fw:(from.w||to.w)/PX};
  c.dx=c.tx-c.fx; c.dy=c.ty-c.fy; c.L=Math.hypot(c.dx,c.dy)||1; c.ux=c.dx/c.L; c.uy=c.dy/c.L; c.nx=-c.uy; c.ny=c.ux;
  c.px=(x,y,w,col)=>{ g.fillStyle=col; g.fillRect(R((x-w/2)*K),R((y-w/2)*K),Math.max(1,R(w*K)),Math.max(1,R(w*K))); };
  c.rect=(x,y,w,h,col)=>{ g.fillStyle=col; g.fillRect(R(x*K),R(y*K),Math.max(1,R(w*K)),Math.max(1,R(h*K))); };
  c.rnd=(a,b)=>a+Math.random()*(b-a);
  c.line=(x0,y0,x1,y1,w,col)=>{ const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/Math.max(1,w*.5))); for(let i=0;i<=n;i++) c.px(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,w,col); };
  c.ring=(x,y,r,w,col,ry)=>{ const n=Math.max(10,Math.round(r*4)); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; c.px(x+Math.cos(a)*r,y+Math.sin(a)*r*(ry||1),w,col); } };
  c.disc=(x,y,r,col)=>{ r=Math.max(1,Math.round(r)); for(let yy=-r;yy<=r;yy++){ const w=Math.floor(Math.sqrt(r*r-yy*yy)); c.rect(R(x)-w,R(y)+yy,w*2+1,1,col); } };
  c.shake=()=>{ host.classList.add('fx-shake'); setTimeout(()=>host.classList.remove('fx-shake'),340); };
  c.once=(k,t,f)=>{ c._d=c._d||{}; if(t>=k&&!c._d[k]){ c._d[k]=1; f(); } };
  c.star=(x,y,r,col)=>{ c.rect(x-r,y,r*2+1,1,col); c.rect(x,y-r,1,r*2+1,col); c.px(x,y,2,col); };
  const draw=setup(c), t0=performance.now(); const frame=()=>{ const t=performance.now()-t0; g.clearRect(0,0,cw,ch); draw(t); if(t>=total){ clearInterval(iv); cv.remove(); } }; const iv=setInterval(frame,80); frame(); }
const fxHyper=c=>t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,L}=c;   /* 一般：破坏光线 */
  if(t<320){ const r=2+t/320*6, x=fx+ux*3, y=fy+uy*3; c.disc(x,y,r,'#5d6178'); c.disc(x,y,r-1,'#d8dcf0'); c.disc(x,y,Math.max(1,r-3),'#fff'); for(let i=0;i<6;i++){ const a=i*1.05+t/70, d=(1-t/320)*14+4; c.px(x+Math.cos(a)*d,y+Math.sin(a)*d,2,'#ffe86a'); } }
  if(t>=320&&t<1000){ const len=L*Math.min(1,(t-320)/180), W=Math.max(2,Math.round((t>850?4-((t-850)/150)*3:5)+(Math.random()<.5?0:1))); c.line(fx,fy,fx+ux*len,fy+uy*len,W+2,'#5d6178'); c.line(fx,fy,fx+ux*len,fy+uy*len,W,'#e8ecff'); c.line(fx,fy,fx+ux*len,fy+uy*len,Math.max(1,W-3),'#fff');
    for(let i=0;i<5;i++){ const d=Math.random()*len, o=c.rnd(-4,4); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o,2,'#ffe86a'); } }
  if(t>=500){ c.once(500,t,()=>c.shake()); const q=Math.min(1,(t-500)/500); c.ring(tx,ty,q*26,3,q<.5?'#fff':'#ffe86a',.8); if(q<.45){ c.rect(tx-18,ty,37,2,'#fff'); c.rect(tx,ty-14,2,29,'#fff'); } } };
const fxFistT=(skin,shade,glow)=>c=>{ const k=2, fist=(x,y)=>{ const r=(dx,dy,w,h,col)=>c.rect(x+dx*k,y+dy*k,w*k,h*k,col); r(-7,-6,14,12,'#5a2e12'); r(-6,-5,12,10,skin); r(-6,-5,12,1,'#fff6e8'); for(let i=1;i<4;i++) r(-6+i*3,-5,1,4,shade); r(-6,4,12,1,shade); r(-7,0,5,4,'#5a2e12'); r(-6,1,3,2,skin); };   /* 拳类招式：拳头从出招的宝可梦那边飞过去打中对手，带速度线（不再从上面落下来） */
  return t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c, p=Math.min(1,t/300), e=p*p, x=fx+dx*e, y=fy+dy*e;
    if(t<300){ for(let i=0;i<4;i++){ const o=(i-1.5)*6, d=12+i*3; c.line(x-ux*d+nx*o,y-uy*d+ny*o,x-ux*(d+14)+nx*o,y-uy*(d+14)+ny*o,2,i%2?'#fff':glow); } fist(x,y); }
    else if(t<800){ fist(tx+(t<560?c.rnd(-.7,.7):0),ty+(t<560?c.rnd(-.7,.7):0)); }
    if(t>=300){ c.once(300,t,()=>c.shake()); const q=Math.min(1,(t-300)/420); for(let i=0;i<10;i++){ const a=i/10*Math.PI*2+.3, r1=12+q*8, r2=r1+10*(1-q)+4; c.line(tx+Math.cos(a)*r1*1.3,ty+Math.sin(a)*r1,tx+Math.cos(a)*r2*1.3,ty+Math.sin(a)*r2,i%2?2:3,i%2?glow:'#ff5a3a'); } if(q<.6) c.ring(tx,ty,q*34,3,'#fff'); } } };
const fxFist=fxFistT('#f2b27a','#c47a3c','#ffd34a');
const fxAirSlash=c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy}=c, th=Math.atan2(uy,ux);   /* 飞行：空气斩 */
  for(let i=0;i<3;i++){ const p=(t-i*110)/420; if(p<0||p>1.05) continue; const e=Math.min(1,p), r=8+i*2, cx=fx+dx*e-ux*r*.4, cy=fy+dy*e-uy*r*.4, n=16; for(let j=0;j<=n;j++){ const u=j/n, a=th+(u-.5)*1.9, w=Math.max(1,Math.round(Math.sin(u*Math.PI)*(5-i))); const X=cx+Math.cos(a)*r, Y=cy+Math.sin(a)*r; c.px(X,Y,w+2,'#2a5a9a'); } for(let j=0;j<=n;j++){ const u=j/n, a=th+(u-.5)*1.9, w=Math.max(1,Math.round(Math.sin(u*Math.PI)*(5-i))); const X=cx+Math.cos(a)*r, Y=cy+Math.sin(a)*r; c.px(X,Y,w,j%3?'#eaf6ff':'#9fd2ff'); } }
  if(t>=480){ c.once(480,t,()=>c.shake()); const q=Math.min(1,(t-480)/220); c.line(tx-16,ty-14,tx-16+32*q,ty-14+28*q,5,'#2a5a9a'); c.line(tx+16,ty-14,tx+16-32*q,ty-14+28*q,5,'#2a5a9a'); c.line(tx-16,ty-14,tx-16+32*q,ty-14+28*q,3,'#fff'); c.line(tx+16,ty-14,tx+16-32*q,ty-14+28*q,3,'#fff'); if(t>700&&t<1000){ for(let i=0;i<6;i++) c.px(tx+c.rnd(-18,18),ty+c.rnd(-16,16),2,'#eaf6ff'); } } };
const fxSludge=c=>{ let sp=null; return t=>{ const {fx,fy,tx,ty,dx,dy}=c;   /* 毒：污泥炸弹 */
  if(t<440){ const p=t/440, x=fx+dx*p, y=fy+dy*p-26*Math.sin(Math.PI*p); c.disc(x,y,5,'#3a1355'); c.disc(x,y,4,'#7b2fb0'); c.disc(x-1,y-1,2,'#b45ee0'); c.px(x-2,y-2,1,'#f0c8ff'); if(Math.random()<.5) c.px(x-dx*.02+c.rnd(-3,3),y+c.rnd(2,6),2,'#7b2fb0'); }
  if(t>=440){ if(!sp){ sp=Array.from({length:16},()=>{ const a=c.rnd(-Math.PI,0), v=c.rnd(1,3); return {x:tx,y:ty,vx:Math.cos(a)*v*1.4,vy:Math.sin(a)*v,l:0,m:12+Math.floor(c.rnd(0,8))}; }); c.shake(); }
    const q=(t-440)/700, R0=q<.25?7+q*20:12-Math.min(4,(q-.25)*8); c.disc(tx,ty,R0,'#3a1355'); c.disc(tx,ty,R0-1,'#7b2fb0'); c.disc(tx-2,ty-2,Math.max(1,R0-5),'#b45ee0');
    sp.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.vy+=.2; e.l++; if(e.l<e.m){ c.px(e.x,e.y,3,'#7b2fb0'); c.px(e.x-1,e.y-1,1,'#d894ff'); } });
    for(let i=0;i<4;i++){ const dx2=-9+i*6, len=Math.min(14,(t-440)/50+i*2); c.rect(tx+dx2,ty+6,2,len,'#5b1f88'); c.px(tx+dx2,ty+6+len,3,'#7b2fb0'); }
    if(t>800){ for(let i=0;i<3;i++){ c.ring(tx+c.rnd(-14,14),ty-c.rnd(0,14)-(t-800)/40,2,1,'#d894ff'); } } } } };
const fxQuake=c=>{ const gy=c.ty+c.th*.42, cr=[]; for(let s=-1;s<=1;s+=2) for(let k=0;k<3;k++){ let x=c.tx,y=gy+(k-1)*3; const pts=[[x,y]]; for(let i=0;i<9;i++){ x+=s*c.rnd(3,6); y+=c.rnd(-3,3)+(k-1)*.6; pts.push([x,y]); } cr.push(pts); }   /* 地面：地震 */
  let rocks=null; return t=>{ const {tx}=c;
    const grow=Math.min(1,t/520); cr.forEach(pts=>{ const n=Math.max(1,Math.floor(pts.length*grow)); for(let i=1;i<n;i++){ c.line(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],3,'#2a1a10'); } for(let i=1;i<n;i++){ c.line(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],1,'#8a5a30'); } });
    [200,420,640].forEach(k=>c.once(k,t,()=>c.shake()));
    if(t>=200&&!rocks) rocks=Array.from({length:14},()=>({x:tx+c.rnd(-30,30),y:gy+c.rnd(-2,3),vx:c.rnd(-.6,.6),vy:-c.rnd(1.5,3.2),l:0,m:14+Math.floor(c.rnd(0,8)),s:c.rnd(0,1)<.5?3:2}));
    if(rocks) rocks.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.vy+=.25; e.l++; if(e.l<e.m){ c.px(e.x,e.y,e.s+1,'#3a2a1c'); c.px(e.x,e.y,e.s,e.s>2?'#8c7a68':'#b09a80'); } });
    if(t>=200&&t<900){ for(let i=0;i<8;i++){ const q=(t-200)/700; c.px(tx+c.rnd(-34,34),gy+c.rnd(-3,2)-q*8,3,'#c8b090'); } } } };
const ROCKV=[["....oooo....","..oollllbo..",".ollllbbbbo.","ollllbbbbbbo","olllbbbbbbdo","olbbbbbcbddo",".obbbbcbbddo",".obbbbbbdddo","..oobbdddoo.","....oooooo.."],["..oooo....",".ollllo...","ollllbbo..","olllbbbbo.","olbbbbbbdo","obbbcbbddo","obbbbbdddo",".oobbddoo.","...oooo..."]];
const ROCKC={o:'#2b2622',l:'#d6cec2',b:'#9a9288',d:'#5f574e',c:'#3a332d'};
const fxRockSlide=c=>{ const rk=Array.from({length:7},(_,i)=>({x:c.tx+c.rnd(-22,22),y:c.ty+c.rnd(-4,9),d:i*110+c.rnd(0,40),v:i%3?1:0,u:i%3?1.2:1.6})), ds=[];   /* 岩石：岩崩（一块块有棱角的灰石头，带高光和暗面，落地后碎成小石子） */
  const rock=(x,y,v,u)=>{ const m=ROCKV[v]; m.forEach((row,j)=>{ for(let i=0;i<row.length;i++){ const ch=row[i]; if(ch!=='.') c.rect(x+(i-row.length/2)*u,y+(j-m.length/2)*u,u+.3,u+.3,ROCKC[ch]); } }); };
  const peb=(x,y,k)=>{ c.rect(x-1.5,y-1.5,3,3,ROCKC.o); c.rect(x-1.1,y-1.1,2.2,2.2,ROCKC.b); c.rect(x-1.1,y-1.1,1.1,1.1,ROCKC.l); c.rect(x-1.1,y+.3,2.2,.8,ROCKC.d); };
  return t=>{ rk.forEach(r=>{ const p=(t-r.d)/300; if(p<0) return; if(p<1){ rock(r.x,-10+(r.y+10)*p*p,r.v,r.u); } else { if(!r.hit){ r.hit=1; c.shake(); for(let i=0;i<8;i++) ds.push({x:r.x,y:r.y+2,vx:c.rnd(-1.6,1.6),vy:-c.rnd(.5,2.4),l:0,m:10+Math.floor(c.rnd(0,8)),k:i%2}); } const q=(t-r.d-300)/500; if(q<1){ if(q<.6) rock(r.x,r.y,r.v,r.u); else for(let i=0;i<4;i++) peb(r.x+(i%2?5:-5)*(q-.5)*9,r.y+(i<2?-1:1)*(q-.5)*10+ (q-.5)*8,i%2); } } });
    ds.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.vy+=.15; e.l++; if(e.l<e.m){ if(e.k) peb(e.x,e.y,e.l%2); else c.px(e.x,e.y,e.l<e.m*.5?3:2,'#cbbfa8'); } }); } };
const fxBug=c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c;   /* 虫：虫鸣 */
  for(let i=0;i<6;i++){ const p=(t-100)/520-i*.12; if(p<0||p>1) continue; const X=fx+dx*p, Y=fy+dy*p, w=4+p*11; for(let j=-w;j<=w;j+=1.4){ const b=(1-(j/w)*(j/w))*5; c.px(X+nx*j+ux*b,Y+ny*j+uy*b,3,(i+Math.floor(t/80))%2?'#e8f04a':'#7fb83a'); } }
  if(t>=620&&t<1250){ c.once(620,t,()=>c.shake()); [750,900,1050].forEach(k=>c.once(k,t,()=>c.shake())); for(let k=0;k<5;k++){ let x=tx,y=ty; const a=c.rnd(0,6.28); for(let i=0;i<5;i++){ const nx2=x+Math.cos(a+c.rnd(-.8,.8))*5, ny2=y+Math.sin(a+c.rnd(-.8,.8))*5; c.line(x,y,nx2,ny2,2,k%2?'#e8f04a':'#a8d84a'); x=nx2; y=ny2; } } } };
const fxShadow=c=>{ let ws=null; const pos=t=>{ const p=Math.min(1,t/440); return [c.fx+c.dx*p+Math.sin(p*9)*c.nx*3,c.fy+c.dy*p+Math.sin(p*9)*c.ny*3]; };   /* 幽灵：暗影球 */
  return t=>{ const {tx,ty}=c; if(t<460){ for(let k=6;k>=1;k--){ const [x,y]=pos(Math.max(0,t-k*45)); c.disc(x,y,Math.max(1,5-k*.6),k%2?'#2a1650':'#3b1f66'); } const [x,y]=pos(t); c.disc(x,y,7,'#120a22'); c.disc(x,y,6,'#3b1f66'); for(let i=0;i<5;i++){ const a=i*1.26+t/60; c.px(x+Math.cos(a)*3.5,y+Math.sin(a)*3.5,2,'#a066e0'); } c.px(x-2,y-2,2,'#e0c8ff'); }
    if(t>=460){ if(!ws){ ws=Array.from({length:14},()=>({x:tx+c.rnd(-12,12),y:ty+c.rnd(-6,10),vy:-c.rnd(.4,1.1),l:0,m:12+Math.floor(c.rnd(0,10))})); c.shake(); } const q=Math.min(1,(t-460)/360), r=q*22; for(let a=0;a<36;a++){ const an=a/36*Math.PI*2; if(Math.random()<.8) c.px(tx+Math.cos(an)*r,ty+Math.sin(an)*r*.8,q<.5?5:3,q<.5?'#7a3fc0':'#2a1650'); } if(q<.7) c.disc(tx,ty,6*(1-q)+2,'#120a22');
      ws.forEach(e=>{ e.y+=e.vy; e.x+=Math.sin(e.l/2)*.5; e.l++; if(e.l<e.m){ c.px(e.x,e.y,3,'#d9b8ff'); c.px(e.x,e.y+2,2,'#a066e0'); c.px(e.x-1,e.y-1,1,'#2a1650'); c.px(e.x+1,e.y-1,1,'#2a1650'); } }); } } };
const fxClawT=(dk,body,sp)=>c=>t=>{ const {tx,ty}=c; for(let i=0;i<3;i++){ const st=100+i*110, p=Math.min(1,Math.max(0,(t-st)/150)); if(p<=0) continue; const x0=tx-18+i*10, y0=ty-20, x1=x0+10, y1=ty+18, X=x0+(x1-x0)*p, Y=y0+(y1-y0)*p; c.line(x0,y0,X,Y,6,dk); c.line(x0,y0,X,Y,4,body); c.line(x0,y0,X,Y,2,'#fff');
    if(p>=1&&!c['s'+i]){ c['s'+i]=Array.from({length:7},()=>{ const a=c.rnd(0,6.28), v=c.rnd(1,2.6); return {x:x1,y:y1,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,l:0,m:7+Math.floor(c.rnd(0,5))}; }); if(i===0) c.shake(); }
    if(c['s'+i]) c['s'+i].forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.vy+=.12; e.l++; if(e.l<e.m) c.px(e.x,e.y,e.l<e.m*.5?3:2,sp); }); }
  if(t>=420&&t<640) c.star(tx,ty,Math.round(8-(t-420)/40),'#fff'); };   /* 爪类招式：三道爪痕 + 火花，颜色按属性换（金属爪、龙爪、暗影爪、克命爪……） */
const fxClaw=fxClawT('#3a4048','#d8dde6','#ffe27a');
const fxBolt=c=>t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,L,cw,ch}=c;   /* 电：十万伏特 */
  if(t<400){ for(let i=0;i<4;i++){ const a=c.rnd(0,6.28), r=c.rnd(3,8); c.line(fx,fy,fx+Math.cos(a)*r,fy+Math.sin(a)*r,2,'#ffe83a'); } }
  if(t>=360&&t<950){ const path=(off)=>{ const pts=[[fx,fy]]; const n=Math.max(4,Math.round(L/7)); for(let i=1;i<n;i++){ const d=L*i/n, o=c.rnd(-6,6)+off; pts.push([fx+ux*d+nx*o,fy+uy*d+ny*o]); } pts.push([tx,ty]); return pts; }, drawP=(pts,w1,w2,w3)=>{ for(let i=1;i<pts.length;i++){ c.line(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],w1,'#8a6a00'); } for(let i=1;i<pts.length;i++){ c.line(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],w2,'#ffd800'); } for(let i=1;i<pts.length;i++){ c.line(pts[i-1][0],pts[i-1][1],pts[i][0],pts[i][1],w3,'#fffbd0'); } };
    drawP(path(0),5,3,1); if(Math.random()<.7) drawP(path(c.rnd(-3,3)),3,2,1);
    c.once(360,t,()=>c.shake()); for(let k=0;k<4;k++){ let x=tx,y=ty; const a=c.rnd(0,6.28); for(let i=0;i<4;i++){ const nx2=x+Math.cos(a+c.rnd(-1,1))*5, ny2=y+Math.sin(a+c.rnd(-1,1))*5; c.line(x,y,nx2,ny2,2,'#ffe83a'); x=nx2; y=ny2; } }
    if(t<460){ c.g.fillStyle='rgba(255,250,190,.35)'; c.g.fillRect(0,0,cw,ch); } } };
const fxPsy=c=>t=>{ const {tx,ty}=c;   /* 超能力：精神强念 */
  for(let k=0;k<3;k++){ const p=(t-k*230)/480; if(p<0||p>=1) continue; const r=34*(1-p)+4; c.ring(tx,ty,r,3,'#8a3fb0',.78); c.ring(tx,ty,r,2,k%2?'#ff5ec8':'#c07af0',.78); }
  if(t>=250&&t<950){ for(let i=0;i<24;i++){ const a=c.rnd(0,6.28), r=c.rnd(0,16); c.px(tx+Math.cos(a)*r*1.1,ty+Math.sin(a)*r,2,Math.random()<.5?'#ff9ee8':'#d8b8ff'); } }
  if(t>=800){ c.once(800,t,()=>c.shake()); const q=Math.min(1,(t-800)/450); c.ring(tx,ty,q*30,3,'#fff',.78); c.ring(tx,ty,q*20,2,'#ff5ec8',.78); for(let i=0;i<5;i++){ const a=i*1.256+q*2; c.star(tx+Math.cos(a)*q*26,ty+Math.sin(a)*q*20,Math.max(1,Math.round(4*(1-q))),i%2?'#fff':'#ffd8f4'); } } };
const fxIce=c=>{ let sh=null; return t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,L}=c;   /* 冰：冰冻光束 */
  if(t>=100&&t<700){ const len=L*Math.min(1,(t-100)/200), W=t>560?2:3; c.line(fx,fy,fx+ux*len,fy+uy*len,W+2,'#2a6fb0'); c.line(fx,fy,fx+ux*len,fy+uy*len,W,'#9fe8ff'); c.line(fx,fy,fx+ux*len,fy+uy*len,Math.max(1,W-3),'#fff'); for(let i=0;i<4;i++){ const d=Math.random()*len, o=c.rnd(-6,6); c.star(fx+ux*d+nx*o,fy+uy*d+ny*o,1,'#fff'); } }
  if(t>=400&&t<1020){ const p=Math.min(1,(t-400)/260), w=Math.round(10*p), h=Math.round(14*p); c.rect(tx-w-1,ty-h-1,w*2+3,h*2+3,'#2a6fb0'); c.rect(tx-w,ty-h,w*2+1,h*2+1,'#9fe8ff'); c.rect(tx-w+1,ty-h+1,Math.max(1,Math.round(w*.5)),Math.max(1,h-1),'#e8fbff'); for(let i=0;i<3;i++){ const X=tx-w+3+i*Math.max(1,Math.round(w*.7)), H=Math.round((5+i%2*3)*p); c.rect(X,ty-h-H,3,H,'#9fe8ff'); c.rect(X+1,ty-h-H,1,Math.max(1,H-1),'#fff'); } c.once(420,t,()=>c.shake()); }
  if(t>=1020){ if(!sh){ sh=Array.from({length:22},()=>{ const a=c.rnd(0,6.28), v=c.rnd(1,3.2); return {x:tx+c.rnd(-8,8),y:ty+c.rnd(-10,10),vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:0,m:12+Math.floor(c.rnd(0,8)),c:['#9fe8ff','#e8fbff','#4fb8e6'][Math.floor(c.rnd(0,3))]}; }); c.shake(); } sh.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.vy+=.18; e.l++; if(e.l<e.m) c.px(e.x,e.y,e.l<e.m*.5?3:2,e.c); if(e.l%4===0&&e.l<e.m) c.star(e.x,e.y,1,'#fff'); }); } } };
/* 龙之波动（按 Kris 给的参考图重做）：嘴边先攒一团白紫色的光球 → 光球冲出，后面拖着 4 个越来越大的竖圆环（淡紫、青、紫、深紫）和速度线 → 命中时白色放射爆光 → 紫色光点四散、圆环残影淡去 */
const fxPulseT=(V,V2,LV,CY,DK,TY)=>c=>{ const WH='#fff'; let sp=null; const pend=TY?fxPulseEnd(c,TY):null;   /* TY：属性，给了就在命中后接这个属性的结尾 */   /* 波动 / 弹 / 球类招式：光球 + 竖圆环 + 速度线 + 爆光，颜色按属性换 */
  const ell=(X,Y,R,col,w)=>{ const n=Math.max(14,Math.round(R*5)); for(let i=0;i<n;i++){ const a=i/n*6.28; c.px(X+c.nx*R*Math.cos(a)+c.ux*R*.34*Math.sin(a),Y+c.ny*R*Math.cos(a)+c.uy*R*.34*Math.sin(a),w,col); } };
  const orb=(X,Y,r)=>{ c.disc(X,Y,r+2,DK); c.disc(X,Y,r+1,V2); c.disc(X,Y,r,V); c.disc(X,Y,Math.max(1,r-1),LV); c.disc(X,Y,Math.max(1,r-2),WH); };
  return t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c, p=Math.min(1,Math.max(0,(t-300)/420)), e=Math.pow(p,1.25), X=fx+dx*e, Y=fy+dy*e;
    if(t<300){ const r=1+Math.round(t/300*4); orb(fx,fy,r); for(let i=0;i<8;i++){ const a=i*.8+t/60, d=(1-t/300)*18+3; c.px(fx+Math.cos(a)*d,fy+Math.sin(a)*d,2,i%2?WH:LV); } if(t>180){ const q=(t-180)/120; ell(fx,fy,4+q*12,LV,2); ell(fx,fy,3+q*8,V,2); } }
    else if(t<830){ const ex=Math.min(1,(t-300)/160);
      for(let k=4;k>=1;k--){ const d=(7+k*9)*ex, R=(5+k*4.4)*ex, cx=X-ux*d, cy=Y-uy*d; const col=[LV,CY,V,V2][k-1]; ell(cx,cy,R,DK,4); ell(cx,cy,R,col,3); ell(cx,cy,R*.92,WH,1); if(k>=3){ for(let i=0;i<10;i++){ const a=c.rnd(0,6.28), r=c.rnd(0,R*.85); c.px(cx+nx*Math.cos(a)*r+ux*Math.sin(a)*r*.3,cy+ny*Math.cos(a)*r+uy*Math.sin(a)*r*.3,1,i%2?V2:DK); } } }
      for(let i=0;i<18;i++){ const bk=c.rnd(14,56), o=c.rnd(-11,11), len=c.rnd(6,18); c.line(X-ux*bk+nx*o,Y-uy*bk+ny*o,X-ux*(bk+len)+nx*o,Y-uy*(bk+len)+ny*o,1,i%3?V:LV); }
      for(let i=0;i<6;i++) c.px(X-ux*c.rnd(2,40)+nx*c.rnd(-14,14),Y-uy*c.rnd(2,40)+ny*c.rnd(-14,14),2,i%2?WH:LV);
      orb(X,Y,4); c.star(X,Y,2,WH); }
    if(t>=830){ if(!sp){ sp=Array.from({length:34},()=>{ const a=c.rnd(0,6.28), v=c.rnd(.6,2.6); return {x:tx,y:ty,vx:Math.cos(a)*v*1.4,vy:Math.sin(a)*v,l:0,m:12+Math.floor(c.rnd(0,12))}; }); c.shake(); }
      const q=Math.min(1,(t-830)/650);
      if(q<.4){ const f=1-q/.4; for(let i=0;i<14;i++){ const a=i/14*6.28+.2, r0=3, r1=10+f*24*(i%2?1:.7); c.line(tx+Math.cos(a)*r0*1.3,ty+Math.sin(a)*r0,tx+Math.cos(a)*r1*1.3,ty+Math.sin(a)*r1,1,i%2?WH:LV); } c.disc(tx,ty,Math.max(1,Math.round(6*f)),WH); c.star(tx,ty,Math.round(12*f)+1,WH); }
      if(!pend||q<.3){ ell(tx-ux*8*q,ty-uy*8*q,12+q*10,V2,2); if(q<.6) ell(tx-ux*4*q,ty-uy*4*q,8+q*8,CY,2); }
      if(pend) pend(t);
      if(q<.9&&!pend){ for(let i=0;i<16;i++){ const a=c.rnd(0,6.28), r=c.rnd(4,20); if(Math.random()<.5) c.px(tx+Math.cos(a)*r*1.3,ty+Math.sin(a)*r,2,i%2?V:V2); } }
      sp.forEach(e2=>{ e2.x+=e2.vx; e2.y+=e2.vy; e2.l++; if(e2.l<(pend?e2.m*.5:e2.m)){ c.px(e2.x,e2.y,e2.l<e2.m*.4?3:2,e2.l%3?V:WH); if(e2.l%4===0) c.star(e2.x,e2.y,1,LV); } }); } } };
const fxDragon=fxPulseT('#7a5af0','#4a3cc0','#d8ccff','#38c8ff','#1c1466');
const fxCrunch=c=>t=>{ const {tx,ty}=c, W=34, cl=Math.min(1,t/300), e=cl*cl, open=22*(1-e), fade=t>800?Math.min(1,(t-800)/250):0;   /* 恶：咬碎（上下两排牙合上） */
  const teeth=(yE,dir)=>{ for(let i=0;i<7;i++){ const X=tx-W/2+2+i*5; for(let r=0;r<5;r++){ const w=Math.max(1,3-Math.floor(r*.6)); if(fade&&Math.random()<fade) continue; c.rect(X+(3-w)/2,yE+dir*r+(dir>0?-2:1),w,1,'#f4eef8'); } } };
  const body=(y,h)=>{ if(fade&&Math.random()<fade*.7) return; c.rect(tx-W/2-1,y-1,W+2,h+2,'#14091f'); c.rect(tx-W/2,y,W,h,'#2a1040'); };
  const yt=ty-1-open, yb=ty+1+open; body(yt-9,7); c.rect(tx-W/2,yt-4,W,2,'#5a1a4a'); teeth(yt,1); body(yb+2,7); c.rect(tx-W/2,yb+2,W,2,'#5a1a4a'); teeth(yb,-1);
  if(t>=300){ c.once(300,t,()=>c.shake()); const q=Math.min(1,(t-300)/400); c.ring(tx,ty,q*26,3,'#8a4fd0',.8); for(let i=0;i<4;i++){ const a=i*1.57+.7; c.line(tx+Math.cos(a)*10,ty+Math.sin(a)*8,tx+Math.cos(a)*(16+q*8),ty+Math.sin(a)*(13+q*6),2,'#fff'); } if(q<.5) c.star(tx,ty,6,'#fff'); } };
const fxMoon=c=>{ let st=null; return t=>{ const {tx,ty}=c, mx=tx-4, my=Math.max(10,ty-26);   /* 妖精：月亮之力（月亮在对手头顶，位置不会超出画面） */
  if(t<1100){ const p=Math.min(1,t/420), r=Math.max(2,Math.round(8*p)), g=c.g; for(let yy=-r;yy<=r;yy++) for(let xx=-r;xx<=r;xx++){ const o=xx*xx+yy*yy<=r*r, i=(xx-r*.45)*(xx-r*.45)+(yy+r*.1)*(yy+r*.1)<=r*r*.8; if(o&&!i) c.rect(mx+xx,my+yy,1,1,xx<-r*.4?'#ffc2ea':'#fff0fa'); else if(o&&i&&xx<-r*.55&&yy>-r*.5&&yy<r*.5&&false) c.rect(mx+xx,my+yy,1,1,'#c05ab0'); }
    c.ring(mx,my,r+3+Math.sin(t/90)*1.2,2,'#ff8fd0'); for(let i=0;i<4;i++){ const a=i*1.57+t/300; if(p>.5) c.star(mx+Math.cos(a)*(r+7),my+Math.sin(a)*(r+7),1,'#fff'); } }
  if(t>=480&&t<1050){ const q=Math.min(1,(t-480)/130), h=(ty+8-my)*q, w=t>900?5:9, f=Math.random()<.5?1:0; c.rect(mx-(w+f)/2-1,my,w+f+2,h,'#c05ab0'); c.rect(mx-(w+f)/2,my,w+f,h,'#ff8fd0'); c.rect(mx-w/4,my,Math.max(2,w/2),h,'#fff0fa'); }
  if(t>=600){ if(!st){ st=Array.from({length:14},(_,i)=>{ const a=i/14*Math.PI*2, v=c.rnd(1,2.4); return {x:tx,y:ty,vx:Math.cos(a)*v*1.3,vy:Math.sin(a)*v,l:0,m:10+Math.floor(c.rnd(0,8)),r:Math.random()<.4?2:1}; }); c.shake(); } const q=Math.min(1,(t-600)/400); c.ring(tx,ty,q*26,3,'#ff8fd0',.8); c.ring(tx,ty,q*17,2,'#fff0fa',.8); st.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.l++; if(e.l<e.m) c.star(e.x,e.y,e.r,e.l%2?'#fff':'#ffc2ea'); }); } } };
/* ---------- 龙系招式（Kris 2026-10-28）：每一个龙系招式一个特效，颜色以青绿、紫、淡紫、金色为主 ---------- */
const DRC={dk:'#161c5a',tl:'#3ad1c0',tl2:'#1f8f9a',vi:'#8a7af0',vi2:'#4a3fb0',lv:'#d8ccff',gd:'#ffd34a',wh:'#fff',rd:'#ff4a4a',pk:'#ff7ad0'};
const dragonHead=(c,x,y,k,dir,a,b,ol,hl)=>{ ol=ol||DRC.dk; hl=hl||DRC.lv; const r=(dx,dy,w,h,col)=>c.rect(x+(dir>0?dx:-dx-w)*k,y+dy*k,w*k,h*k,col);   /* 像素龙头（朝向 dir：1 朝右，-1 朝左）a 主色 b 暗色 */
  r(-6,-5,12,10,ol); r(-5,-4,10,8,a); r(-5,1,10,3,b); r(5,-3,6,6,ol); r(5,-2,5,4,a); r(5,1,5,1,b); r(-5,-9,3,5,ol); r(-4,-8,1,3,hl); r(0,-8,3,4,ol); r(1,-7,1,3,hl); r(0,-3,4,3,DRC.wh); r(2,-3,2,3,ol); r(6,0,1,2,DRC.wh); r(8,0,1,2,DRC.wh); r(10,-1,1,1,ol); };
const dFlash=(c,x,y,q)=>{ if(q<.5) c.star(x,y,Math.round(8*(1-q*2)),DRC.wh); };
const fxOutrage=c=>{ const sl=[[-16,-18,10,20],[14,-20,-8,18],[-12,6,14,-16],[10,10,-12,-12]]; return t=>{ const {tx,ty}=c;   /* 逆鳞：红紫色的乱劈 + 怒气标记 */
  sl.forEach((v,i)=>{ const st=100+i*150, p=Math.min(1,Math.max(0,(t-st)/110)); if(p<=0) return; const x0=tx+v[0],y0=ty+v[1],x1=x0+(v[2]-v[0]+(i%2?-10:10))*p*.7,y1=y0+(v[3]-v[1]+20)*p*.75; c.line(x0,y0,x1,y1,6,DRC.dk); c.line(x0,y0,x1,y1,4,i%2?DRC.vi:DRC.rd); c.line(x0,y0,x1,y1,2,DRC.wh); c.once(st+100,t,()=>c.shake()); });
  if(t>=450&&t<1050){ const q=(t-450)/600, r=7+q*4; for(let k=0;k<4;k++){ const a=k*1.57+.8, X=tx+Math.cos(a)*r*1.2, Y=ty-14+Math.sin(a)*r*.8; c.line(X,Y,X+Math.cos(a+1.57)*3,Y+Math.sin(a+1.57)*3,2,DRC.rd); } } } };
/* 龙息 / 龙卷风（按 Kris 给的参考图）：龙息是蓝色的火焰锥，从嘴边一小束越喷越宽，边缘是锯齿状的火舌，中间白热；龙卷风是一层层叠起来的蓝白色旋涡圈，越转越大 */
const fxBreath=c=>{ const B0='#0a1a80', B1='#1f4ad8', B2='#4a8aff', B3='#9fd0ff', WH='#fff'; return t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,L}=c;
  const cone=(len,k)=>{ for(let d=0;d<=len;d+=1.5){ const w=2+d*k; for(let o=-w;o<=w;o+=1.6){ const q=Math.abs(o)/w; if(Math.random()<Math.pow(q,1.5)*1.15||Math.random()<.04) continue; const col=q<.2&&d<len*.9?(Math.random()<.5?WH:B3):q<.5?B3:q<.8?B2:(Math.random()<.5?B1:B0); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o,Math.random()<.35?3:2,col); } } };
  if(t<200){ const q=t/200; cone(8+q*8,.25); }
  else if(t<760){ const p=(t-200)/520; cone(Math.min(L+8,14+p*(L+6)),.18+p*.22); }
  else if(t<1100){ const q=(t-760)/340; cone(L+8,.4); for(let i=0;i<36;i++){ const a=c.rnd(0,6.28), r=Math.sqrt(Math.random())*(10+q*14); c.px(tx+Math.cos(a)*r*1.3,ty+Math.sin(a)*r*.9,Math.random()<.4?3:2,[B0,B1,B2,B3,WH][Math.floor(Math.random()*5)]); } for(let i=0;i<10;i++){ const a=c.rnd(0,6.28), r=c.rnd(12,26); c.star(tx+Math.cos(a)*r*1.3,ty+Math.sin(a)*r*.9,1,i%2?B3:WH); } }
  else if(t<1500){ const q=(t-1100)/400; for(let i=0;i<30*(1-q);i++){ const a=c.rnd(0,6.28), r=Math.sqrt(Math.random())*(24+q*8); c.px(tx+Math.cos(a)*r*1.3,ty+Math.sin(a)*r*.9,2,[B1,B2,B3][i%3]); } }
  if(t>=700) c.once(700,t,()=>c.shake()); } };
const fxTwisterD=c=>{ const B0='#0a1a80', B1='#1f4ad8', B2='#4a8aff', B3='#9fd0ff', WH='#fff'; return t=>{ const {tx,ty}=c, p=Math.min(1,Math.max(0,(t-120)/700)), fade=t>1050?Math.min(1,(t-1050)/250):0, H=14+p*26, n=18, base=ty+12;
  if(t<120||t>1320) return;
  for(let i=0;i<n;i++){ if(fade&&Math.random()<fade) continue; const u=i/(n-1), y=base-H*u, rx=(3+u*13)*(.5+p*.6), ry=1.5+u*3.5*(.5+p*.5), cx=tx+Math.sin(t/150+u*5)*(1+u*2), ph=t/70+i*.7;
    c.ring0=c.ring0; for(let k=0;k<22;k++){ const a=ph+k/22*6.28, front=Math.sin(a)>-.2; if(!front&&k%2) continue; const x=cx+Math.cos(a)*rx, yy=y+Math.sin(a)*ry; c.px(x,yy,2,i%3===0?WH:i%3===1?B3:B2); if(Math.sin(a)>.5&&k%3===0) c.px(x,yy+1,1,B1); }
    if(i%4===0) { for(let k=0;k<6;k++){ const a=ph*1.3+k, x=cx+Math.cos(a)*(rx+2), yy=y+Math.sin(a)*(ry+1); c.px(x,yy,1,B0); } } }
  for(let i=0;i<8;i++){ const a=t/60+i, r=(4+(i%4)*2.5)*(.5+p*.7), hh=(i/8)*H; c.star(tx+Math.cos(a)*(r+4+hh*.35)*1.2,base-hh,1,i%2?WH:B3); }
  for(let i=0;i<3;i++){ c.ring(tx,base+1,(7+i*4)*(.5+p*.6),1+(i===0?1:0),i%2?B3:B2,.28); }
  if(t>400) c.once(400,t,()=>c.shake()); } };
const fxDClaw=c=>t=>{ const {tx,ty}=c; for(let i=0;i<3;i++){ const st=100+i*110, p=Math.min(1,Math.max(0,(t-st)/150)); if(p<=0) continue; const x0=tx-20+i*11, y0=ty-17, cx=x0+11, cy=ty, x1=x0+3, y1=ty+17, pts=Array.from({length:14},(_,j)=>{ const u=j/13*p, w=1-u; return [w*w*x0+2*w*u*cx+u*u*x1,w*w*y0+2*w*u*cy+u*u*y1]; });   /* 龙爪：三道弯弯的青白色爪痕 */
    for(let j=1;j<pts.length;j++) c.line(pts[j-1][0],pts[j-1][1],pts[j][0],pts[j][1],7,DRC.dk); for(let j=1;j<pts.length;j++) c.line(pts[j-1][0],pts[j-1][1],pts[j][0],pts[j][1],5,DRC.tl); for(let j=1;j<pts.length;j++) c.line(pts[j-1][0],pts[j-1][1],pts[j][0],pts[j][1],2,DRC.wh);
    if(p>=1&&i===0) c.once(st+150,t,()=>c.shake()); if(p<1&&Math.random()<.7) c.star(pts[pts.length-1][0],pts[pts.length-1][1],1,DRC.lv); }
  if(t>=420&&t<640) c.star(tx,ty,Math.round(8-(t-420)/30),DRC.wh); };
const fxRush=c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy}=c, p=Math.min(1,t/420), e=p*p;   /* 龙之俯冲：一个大龙头冲过去撞上对手 */
  if(t<440){ for(let k=3;k>=1;k--){ const q=Math.max(0,e-k*.1); dragonHead(c,fx+dx*q,fy+dy*q,2.2,dx>=0?1:-1,k%2?DRC.vi:DRC.tl2,DRC.vi2); } dragonHead(c,fx+dx*e,fy+dy*e,2.2,dx>=0?1:-1,DRC.tl,DRC.tl2); for(let i=0;i<4;i++) c.line(fx+dx*e-ux*(14+i*3),fy+dy*e-uy*(14+i*3)+(i-1.5)*5,fx+dx*e-ux*(26+i*3),fy+dy*e-uy*(26+i*3)+(i-1.5)*5,2,i%2?DRC.wh:DRC.lv); }
  else if(t<760) dragonHead(c,tx+c.rnd(-.6,.6),ty+c.rnd(-.6,.6),2.2,dx>=0?1:-1,DRC.tl,DRC.tl2);
  if(t>=440){ c.once(440,t,()=>c.shake()); const q=Math.min(1,(t-440)/380); c.ring(tx,ty,q*30,3,DRC.lv,.8); c.ring(tx,ty,q*20,2,DRC.tl,.8); dFlash(c,tx,ty,q); } };
const fxMeteor=c=>{ const ms=Array.from({length:7},(_,i)=>({x1:c.tx+c.rnd(-22,22),y1:c.ty+c.rnd(-8,10),d:i*130})), ex=[]; return t=>{ ms.forEach((m,i)=>{ const p=(t-m.d)/340; const x0=m.x1-70, y0=m.y1-80;   /* 流星群：六颗流星从天上斜着砸下来 */
    if(p>=0&&p<1){ for(let k=9;k>=1;k--){ const q=Math.max(0,p-k*.045); c.px(x0+(m.x1-x0)*q,y0+(m.y1-y0)*q,k>6?3:k>3?4:5,k>6?DRC.vi2:k>3?DRC.tl:DRC.gd); } c.disc(x0+(m.x1-x0)*p,y0+(m.y1-y0)*p,5,'#c0481a'); c.disc(x0+(m.x1-x0)*p,y0+(m.y1-y0)*p,4,'#ff8a2a'); c.disc(x0+(m.x1-x0)*p,y0+(m.y1-y0)*p,2,DRC.gd); c.px(x0+(m.x1-x0)*p,y0+(m.y1-y0)*p,1,DRC.wh); }
    if(p>=1&&!m.hit){ m.hit=1; if(i%3===0) c.shake(); for(let j=0;j<9;j++){ const a=c.rnd(0,6.28), v=c.rnd(1,2.6); ex.push({x:m.x1,y:m.y1,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.4,l:0,m:7+Math.floor(c.rnd(0,5))}); } }
    if(p>=1&&p<1.5) c.ring(m.x1,m.y1,(p-1)*34,2,DRC.gd,.8); });
  ex.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.vy+=.12; e.l++; if(e.l<e.m) c.px(e.x,e.y,e.l<e.m*.5?3:2,e.l%2?DRC.gd:DRC.tl); }); } };
const fxRoarOfTime=c=>{ let sh=null; return t=>{ const {tx,ty}=c, p=Math.min(1,Math.max(0,(t-100)/400));   /* 时光咆哮：对手面前出现一个金色的大钟，指针飞转，然后碎成一圈碎片 */
  if(t>=100&&t<720){ const r=Math.max(2,22*p); c.ring(tx,ty,r,4,DRC.dk,.9); c.ring(tx,ty,r,3,DRC.gd,.9); for(let i=0;i<12;i++){ const a=i/12*6.28; c.px(tx+Math.cos(a)*(r-4)*1,ty+Math.sin(a)*(r-4)*.9,2,DRC.wh); } if(p>.6){ const a=t/45; c.line(tx,ty,tx+Math.cos(a)*r*.8,ty+Math.sin(a)*r*.72,2,DRC.wh); const b=t/300; c.line(tx,ty,tx+Math.cos(b)*r*.5,ty+Math.sin(b)*r*.45,3,DRC.vi); c.disc(tx,ty,2,DRC.gd); } }
  if(t>=720){ if(!sh){ sh=Array.from({length:26},(_,i)=>{ const a=i/26*6.28; return {x:tx+Math.cos(a)*22,y:ty+Math.sin(a)*19,vx:Math.cos(a)*c.rnd(1,2.4),vy:Math.sin(a)*c.rnd(1,2.2),l:0,m:12+Math.floor(c.rnd(0,8))}; }); c.shake(); } const q=Math.min(1,(t-720)/500); c.ring(tx,ty,q*36,3,DRC.vi,.8); c.ring(tx,ty,q*26,2,DRC.gd,.8); sh.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.l++; if(e.l<e.m) c.px(e.x,e.y,e.l<e.m*.5?3:2,e.l%2?DRC.gd:DRC.wh); }); if(t>900&&t<1000) c.shake(); } } };
const fxRend=c=>t=>{ const {tx,ty}=c, x0=tx-14, y0=ty-26, x1=tx+14, y1=ty+26, N=10;   /* 亚空裂斩：空间被劈开一道口子，里面是深紫色的夜空和星星，然后合上 */
  const pt=(u,off)=>[x0+(x1-x0)*u+(((u*37)%1)-.5)*7+off, y0+(y1-y0)*u];
  const grow=Math.min(1,t/250), open=t<250?0:t<800?Math.min(1,(t-250)/200):Math.max(0,1-(t-800)/200); if(t>1050) return;
  const hw=open*8;
  if(open>0){ for(let i=0;i<N*grow;i++){ const a=pt(i/N,-hw), b=pt((i+1)/N,hw); const yy=a[1]; c.rect(a[0],yy,Math.max(1,b[0]-a[0]),(y1-y0)/N+1,DRC.dk); c.rect(a[0]+1,yy,Math.max(1,b[0]-a[0]-2),(y1-y0)/N+1,'#2a1a6a'); if(i%2) c.px((a[0]+b[0])/2+c.rnd(-1,1),yy+2,1,DRC.wh); } }
  for(let i=0;i<N*grow;i++){ const a=pt(i/N,-hw), b=pt((i+1)/N,-hw); c.line(a[0],a[1],b[0],b[1],3,DRC.pk); c.line(a[0],a[1],b[0],b[1],1,DRC.wh); const a2=pt(i/N,hw), b2=pt((i+1)/N,hw); c.line(a2[0],a2[1],b2[0],b2[1],3,DRC.lv); c.line(a2[0],a2[1],b2[0],b2[1],1,DRC.wh); }
  if(t>=250) c.once(250,t,()=>c.shake()); if(t>=800&&t<900) c.star(tx,ty,9,DRC.wh); };
/* 龙尾（按 Kris 的参考图）：蓝紫色的弯月斩一层套一层，从出招的宝可梦这边横扫到对手，最外层是深紫，往里是紫、亮蓝、白色的边，起手有一颗四角星 */
const fxDTail=c=>{ const P0='#08083a', P1='#4a2ad0', P2='#6a8aff', P3='#c8d8ff', WH='#fff'; return t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy}=c, th=Math.atan2(uy,ux);
  for(let k=0;k<1;k++){ const st=0, p=(t-st)/460; if(p<0||p>1.15) continue; const e=Math.min(1,p), r=18+e*18, cx=fx+dx*e*.92-ux*r*.35, cy=fy+dy*e*.92-uy*r*.35, n=26, fade=p>.85?(p-.85)/.3:0;
    for(let layer=0;layer<4;layer++) for(let j=0;j<=n;j++){ if(fade&&Math.random()<fade) continue; const u=j/n, a=th+(u-.5)*2.5, w=Math.max(1,Math.round(Math.sin(u*Math.PI)*12))+[3,1,-1,-5][layer]; if(w<1) continue; c.px(cx+Math.cos(a)*r,cy+Math.sin(a)*r,w,[P0,P1,P2,P3][layer]); }
    for(let j=0;j<=n;j+=2){ const u=j/n, a=th+(u-.5)*2.5, w=Math.sin(u*Math.PI)*12; c.px(cx+Math.cos(a)*(r+w*.55),cy+Math.sin(a)*(r+w*.55),1,WH); }
    for(let i=0;i<10;i++){ const a=th+c.rnd(-1.1,1.1), rr=r+c.rnd(-3,12); c.line(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,cx+Math.cos(a)*rr-ux*c.rnd(5,14),cy+Math.sin(a)*rr-uy*c.rnd(5,14),1,i%2?P2:P3); } }
  if(t<320) c.star(fx+ux*6,fy+uy*6-6,Math.round(2+t/60),WH);
  if(t>=400){ c.once(400,t,()=>c.shake()); const q=Math.min(1,(t-400)/320); if(q<.7) c.star(tx,ty,Math.round(9*(1-q))+1,WH); for(let i=0;i<8;i++) c.px(tx+c.rnd(-18,18),ty+c.rnd(-14,14),2,i%2?P3:P2); } } };
const fxChop=c=>t=>{ const {tx,ty}=c; [[100,-12,-4],[360,10,4]].forEach(([st,ox,ex],i)=>{ const p=Math.min(1,Math.max(0,(t-st)/110)); if(p<=0) return; const x0=tx+ox, y0=ty-26, x1=tx+ox+ex, y1=ty+24, Y=y0+(y1-y0)*p, X=x0+(x1-x0)*p;   /* 二连劈：两下又快又重的竖劈 */
    c.line(x0,y0,X,Y,8,DRC.dk); c.line(x0,y0,X,Y,6,DRC.vi); c.line(x0,y0,X,Y,3,DRC.lv); c.line(x0,y0,X,Y,1,DRC.wh); if(p>=1){ c.once(st+110,t,()=>c.shake()); const q=Math.min(1,(t-st-110)/200); if(q<.7) c.star(x1,y1,Math.round(6*(1-q))+1,DRC.wh); } }); };
const fxCore=c=>t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,L}=c;   /* 核心惩罚者：绿色光束上套着一个个六边形光环，到了对手身上放出六道光 */
  if(t>=80&&t<900){ const len=L*Math.min(1,(t-80)/220), tail=t>600?(t-600)/300*L:0; if(tail<len){ c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,6,'#0a5a3a'); c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,4,'#2fc060'); c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,1,'#d0ffe0'); }
    for(let k=0;k<4;k++){ const d=((t/6+k*L/4)%L); if(d>len||d<tail) continue; const X=fx+ux*d, Y=fy+uy*d; for(let i=0;i<6;i++){ const a=i/6*6.28+t/200, b=(i+1)/6*6.28+t/200; c.line(X+Math.cos(a)*6*nx*0+Math.cos(a)*6,Y+Math.sin(a)*6,X+Math.cos(b)*6,Y+Math.sin(b)*6,2,'#7ef0a0'); } } }
  if(t>=300){ c.once(300,t,()=>c.shake()); const q=Math.min(1,(t-300)/600); for(let i=0;i<6;i++){ const a=i/6*6.28+q*1.2; c.line(tx,ty,tx+Math.cos(a)*24*q,ty+Math.sin(a)*20*q,3,'#2fc060'); c.line(tx,ty,tx+Math.cos(a)*24*q,ty+Math.sin(a)*20*q,1,'#d0ffe0'); } c.disc(tx,ty,Math.round(5*(1-q)+1),'#d0ffe0'); } };
const fxClangScales=c=>{ const sc=Array.from({length:14},(_,i)=>({a:c.rnd(-.35,.35),d:i*28,sp:c.rnd(.9,1.15),c:[DRC.lv,DRC.wh,DRC.tl][i%3]})); return t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c;   /* 鳞片噪音：一把闪亮的鳞片扇形甩出去，还有一圈圈声波 */
  for(let k=0;k<3;k++){ const p=(t-80-k*130)/460; if(p<0||p>1) continue; const X=fx+dx*p, Y=fy+dy*p, w=5+p*13; for(let j=-w;j<=w;j+=1.6){ const b=(1-(j/w)*(j/w))*4; c.px(X+nx*j+ux*b,Y+ny*j+uy*b,2,DRC.vi); } }
  sc.forEach((s,i)=>{ const p=(t-80-s.d)/(380/s.sp); if(p<0||p>1) return; const X=fx+dx*p+nx*Math.sin(s.a*3)*p*dx*.5+nx*s.a*dx*p*.8, Y=fy+dy*p+ny*s.a*dx*p*.8; c.star(X,Y,1,s.c); c.px(X,Y,2,s.c); });
  if(t>=520&&t<1000){ c.once(520,t,()=>c.shake()); for(let i=0;i<10;i++) c.star(tx+c.rnd(-16,16),ty+c.rnd(-14,14),1,i%2?DRC.wh:DRC.lv); } } };
const fxDHammer=c=>t=>{ const {fx,fy,tx,ty,dx,dy}=c, p=Math.min(1,t/440), e=p*p*(3-2*p), x=fx+dx*e, y=fy+dy*e-12*(1-e)*(1-e)*2;   /* 龙锤：龙头抡过去，狠狠砸在对手身上，地面震出裂纹 */
  if(t<460){ if(t>380) c.once(460,t,()=>{}); dragonHead(c,x,y,2.5,dx>=0?1:-1,DRC.tl,DRC.tl2); } else if(t<820) dragonHead(c,tx+c.rnd(-.8,.8),ty,2.5,dx>=0?1:-1,DRC.tl,DRC.tl2);
  if(t>=460){ c.once(460,t,()=>c.shake()); const q=Math.min(1,(t-460)/400); c.ring(tx,ty+8,q*34,3,DRC.lv,.5); c.ring(tx,ty+8,q*22,2,DRC.gd,.5); for(let k=-1;k<=1;k+=2) c.line(tx,ty+14,tx+k*28*q,ty+14+(k*3),2,DRC.dk); dFlash(c,tx,ty,q); } };
const fxDynaCannon=c=>t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,L}=c;   /* 极巨炮：一道紫红色的大光炮，带着一圈圈能量环 */
  if(t<300){ const r=2+t/300*7; c.disc(fx,fy,r,'#4a0a50'); c.disc(fx,fy,r-1,DRC.pk); c.disc(fx,fy,Math.max(1,r-4),DRC.wh); }
  if(t>=300&&t<1000){ const len=L*Math.min(1,(t-300)/160), W=t>850?4:7; c.line(fx,fy,fx+ux*len,fy+uy*len,W+3,'#4a0a50'); c.line(fx,fy,fx+ux*len,fy+uy*len,W+1,'#c03a9a'); c.line(fx,fy,fx+ux*len,fy+uy*len,Math.max(2,W-3),DRC.pk); c.line(fx,fy,fx+ux*len,fy+uy*len,Math.max(1,W-5),DRC.wh);
    for(let k=0;k<4;k++){ const d=((t/5+k*L/4)%L); if(d<len) c.ring(fx+ux*d,fy+uy*d,3+d/L*5,2,DRC.lv,1); } }
  if(t>=460){ c.once(460,t,()=>c.shake()); const q=Math.min(1,(t-460)/520); c.ring(tx,ty,q*34,4,'#4a0a50',.8); c.ring(tx,ty,q*34,3,DRC.pk,.8); c.ring(tx,ty,q*22,2,DRC.wh,.8); } };
const fxDarts=c=>{ const ds=[110,270]; return t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy}=c;   /* 龙箭：两支青色的飞镖连着射出去，扎在对手身上 */
  ds.forEach((st,i)=>{ const p=(t-st)/170, off=(i?5:-5); if(p<0) return; const ex=tx+ux*-4+off*c.nx, ey=ty+uy*-4+off*c.ny, sx=fx+off*c.nx*.4, sy=fy+off*c.ny*.4; if(p<1){ const x=sx+(ex-sx)*p, y=sy+(ey-sy)*p; c.line(x-ux*12,y-uy*12,x,y,3,DRC.dk); c.line(x-ux*12,y-uy*12,x,y,2,DRC.tl); c.line(x-ux*5,y-uy*5,x+ux*2,y+uy*2,2,DRC.wh); } else if(p<2.2){ c.once(st+170,t,()=>c.shake()); const j=c.rnd(-.5,.5); c.line(ex-ux*10+j,ey-uy*10,ex,ey,3,DRC.dk); c.line(ex-ux*10+j,ey-uy*10,ex,ey,2,DRC.tl); if(p<1.5) for(let k=0;k<4;k++) c.star(ex+c.rnd(-6,6),ey+c.rnd(-6,6),1,k%2?DRC.wh:DRC.lv); } }); } };
/* 广域破坏（按 Kris 的参考图）：对手脚下荡开一圈圈扁扁的同心椭圆冲击波（深紫、紫、亮蓝、白），圈上一道道白蓝色的光柱依次冲上来，闪着四角星，碎石在圈边蹦起来 */
const fxSwipe=c=>{ const P0='#08083a', P1='#4a2ad0', P2='#6a8aff', P3='#c8d8ff', WH='#fff', sp=Array.from({length:22},()=>({a:c.rnd(0,6.28),r:c.rnd(.35,1),d:c.rnd(120,800),h:c.rnd(10,26)})), rk=Array.from({length:12},(_,i)=>({a:i/12*6.28+c.rnd(-.2,.2),d:c.rnd(200,500)}));
  const gy=()=>c.ty+c.th*.38; return t=>{ const {tx}=c, g=gy(), p=Math.min(1,t/520);
  for(let k=0;k<6;k++){ const R=(6+k*5.2)*p, col=[P0,P1,P2,WH,P1,P2][k]; c.ring(tx,g,R,k%2?2:3,P0,.34); c.ring(tx,g,R,k%2?1:2,col,.34); }
  if(t<1500){ for(let i=0;i<30;i++){ const a=c.rnd(0,6.28), r=Math.sqrt(Math.random())*32*p; if(Math.random()<.3) c.px(tx+Math.cos(a)*r*1.3,g+Math.sin(a)*r*.34,2,Math.random()<.5?P1:P2); } }
  sp.forEach((s2,i)=>{ const q=(t-s2.d)/520; if(q<0||q>1) return; const x=tx+Math.cos(s2.a)*s2.r*32*1.3, y=g+Math.sin(s2.a)*s2.r*32*.34, H=s2.h*Math.sin(Math.min(1,q)*Math.PI), base=3;
    for(let j=0;j<H;j++){ const w=Math.max(1,base-Math.floor(j/5)); c.rect(x-w/2,y-j,w,1,j>H*.75?WH:j>H*.4?P3:P2); } c.rect(x-2,y,5,1,P1); if(q>.15&&q<.7) c.star(x,y-H-2,2,WH); });
  rk.forEach((r,i)=>{ const q=(t-r.d)/700; if(q<0||q>1.2) return; const x=tx+Math.cos(r.a)*34*1.3, y=g+Math.sin(r.a)*34*.34-Math.abs(Math.sin(q*3.1))*8*(1-q*.6); c.disc(x,y,2,'#10082a'); c.px(x-1,y-1,1,'#8a7ad0'); });
  if(t>=220) c.once(220,t,()=>c.shake()); if(t>=420) c.once(420,t,()=>c.shake()); } };
const fxEterna=c=>t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,L,cw,ch}=c;   /* 无极光束：又长又亮的紫粉色大光束，带着星星，打中后整个画面白闪 */
  if(t<260){ const r=2+t/260*8; c.disc(fx,fy,r,'#2a1060'); c.disc(fx,fy,r-1,DRC.vi); c.disc(fx,fy,Math.max(1,r-4),DRC.wh); for(let i=0;i<6;i++){ const a=i*1.05+t/50, d=(1-t/260)*18+4; c.px(fx+Math.cos(a)*d,fy+Math.sin(a)*d,2,DRC.pk); } }
  if(t>=260&&t<1050){ const len=L*Math.min(1,(t-260)/140), W=t>900?4:8; c.line(fx,fy,fx+ux*len,fy+uy*len,W+3,'#2a1060'); c.line(fx,fy,fx+ux*len,fy+uy*len,W+1,DRC.vi); c.line(fx,fy,fx+ux*len,fy+uy*len,Math.max(2,W-2),DRC.pk); c.line(fx,fy,fx+ux*len,fy+uy*len,Math.max(1,W-5),DRC.wh);
    for(let i=0;i<8;i++){ const d=Math.random()*len, o=c.rnd(-8,8); c.star(fx+ux*d+nx*o,fy+uy*d+ny*o,1,i%2?DRC.wh:DRC.pk); } }
  if(t>=400){ c.once(400,t,()=>c.shake()); const q=Math.min(1,(t-400)/600); for(let i=0;i<8;i++){ const a=i/8*6.28+q; c.line(tx,ty,tx+Math.cos(a)*30*q,ty+Math.sin(a)*24*q,3,i%2?DRC.pk:DRC.vi); } if(t<520){ c.g.fillStyle='rgba(255,240,255,.4)'; c.g.fillRect(0,0,cw,ch); } } };
const fxScaleShot=c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy,nx,ny}=c; for(let i=0;i<5;i++){ const st=90+i*90, p=(t-st)/200, o=(i-2)*3;   /* 鳞射：五枚闪亮的鳞片连着射出去，每一枚打中都溅出小火花 */
    if(p<0) continue; const sx=fx+nx*o*.5, sy=fy+ny*o*.5, ex=tx+nx*o, ey=ty+ny*o; if(p<1){ const x=sx+(ex-sx)*p, y=sy+(ey-sy)*p; for(let k=3;k>=1;k--) c.px(x-ux*k*3,y-uy*k*3,2,k>1?DRC.tl2:DRC.tl); c.px(x,y,5,DRC.dk); c.px(x,y,3,DRC.lv); c.px(x,y,1,DRC.wh); } else if(p<1.6){ if(i===0||i===4) c.once(st+200,t,()=>c.shake()); for(let k=0;k<4;k++) c.star(ex+c.rnd(-5,5),ey+c.rnd(-5,5),1,k%2?DRC.wh:DRC.tl); } } };
const fxDEnergy=c=>t=>{ const {fx,fy,tx,ty,dx,dy,ux,uy}=c, p=Math.min(1,Math.max(0,(t-120)/380)), e=p*p;   /* 巨龙威能：一个金青色的巨大龙头带着能量飞过去，一路掉着金光 */
  if(t<120){ c.ring(fx,fy,Math.max(2,t/12),2,DRC.gd,.9); }
  if(t>=120&&t<520){ for(let k=4;k>=1;k--){ const q=Math.max(0,e-k*.08); dragonHead(c,fx+dx*q,fy+dy*q,3.6,dx>=0?1:-1,k%2?DRC.gd:DRC.tl2,DRC.vi2); } dragonHead(c,fx+dx*e,fy+dy*e,3.6,dx>=0?1:-1,DRC.gd,'#c08a10'); for(let i=0;i<8;i++) c.star(fx+dx*e-ux*c.rnd(6,30)+c.nx*c.rnd(-10,10),fy+dy*e-uy*c.rnd(6,30)+c.ny*c.rnd(-10,10),1,i%2?DRC.wh:DRC.gd); }
  if(t>=520){ c.once(520,t,()=>c.shake()); const q=Math.min(1,(t-520)/520); for(let i=0;i<10;i++){ const a=i/10*6.28+.2; c.line(tx,ty,tx+Math.cos(a)*32*q,ty+Math.sin(a)*26*q,3,i%2?DRC.gd:DRC.tl); } c.ring(tx,ty,q*34,3,DRC.wh,.8); } };
const fxOrder=c=>{ let bits=null; return t=>{ const {fx,fy,tx,ty,dx,dy}=c, p=Math.min(1,t/380);   /* 上菜：一只盘子带着寿司飞出去，砸碎在对手身上，米粒、鱼片、盘子碎片四散 */
  if(t<400){ const x=fx+dx*p, y=fy+dy*p-14*Math.sin(Math.PI*p), w=Math.abs(Math.cos(t/70))*5+2; c.rect(x-6,y-w/2,12,w,'#8a8fa8'); c.rect(x-5,y-w/2,10,Math.max(1,w-1),DRC.wh); c.rect(x-3,y-w/2-3,6,3,'#ff6a5a'); c.rect(x-3,y-w/2-4,6,1,DRC.wh); c.rect(x-1,y-w/2-5,2,2,'#4ab04a'); }
  if(t>=400){ if(!bits){ bits=Array.from({length:22},(_,i)=>{ const a=c.rnd(-Math.PI,0.4), v=c.rnd(1,3); return {x:tx,y:ty,vx:Math.cos(a)*v*1.3,vy:Math.sin(a)*v,l:0,m:12+Math.floor(c.rnd(0,8)),c:['#ff6a5a','#fff','#4ab04a','#d8dce8','#ffd34a'][i%5],s:i%3?2:3}; }); c.shake(); } bits.forEach(e=>{ e.x+=e.vx; e.y+=e.vy; e.vy+=.2; e.l++; if(e.l<e.m){ c.px(e.x,e.y,e.s,e.c); } }); } } };
const fxBehemoth=c=>t=>{ const {tx,ty}=c, p=Math.min(1,t/300), e=p*p, tipY=ty+8, topY=-46+(tipY-(-46)+0)*e, x=tx;   /* 巨剑突击：一把巨剑从天上掉下来，插在对手身上 */
  const sword=(tip)=>{ c.rect(x-3,tip-34,7,34,'#1c2748'); c.rect(x-2,tip-33,5,32,'#9fb4e0'); c.rect(x-2,tip-33,2,32,'#e8f0ff'); c.rect(x,tip-33,1,32,'#6a84b8'); c.rect(x-1,tip-2,3,2,'#e8f0ff'); c.rect(x-8,tip-38,17,4,'#1c2748'); c.rect(x-7,tip-37,15,2,DRC.gd); c.rect(x-2,tip-45,5,7,'#1c2748'); c.rect(x-1,tip-44,3,5,'#8a5a30'); c.rect(x-3,tip-48,7,4,'#1c2748'); c.rect(x-2,tip-47,5,2,DRC.gd); };
  if(t<300){ sword(-46+(tipY+46)*e); for(let i=0;i<4;i++) c.line(x-7+i*5,-46+(tipY+46)*e-50,x-7+i*5,-46+(tipY+46)*e-70,2,i%2?'#fff':'#9fb4e0'); }
  else if(t<900) sword(tipY+(t<420?c.rnd(-.8,.8):0)*.0);
  if(t>=300){ c.once(300,t,()=>c.shake()); const q=Math.min(1,(t-300)/420); c.ring(tx,tipY,q*34,3,'#9fb4e0',.5); c.ring(tx,tipY,q*22,2,'#fff',.5); for(let k=-1;k<=1;k+=2) c.line(tx,tipY,tx+k*30*q,tipY-8*q,2,'#e8f0ff'); if(q<.5) c.star(tx,tipY-10,Math.round(10*(1-q*2)),'#fff'); } };
const fxRandLight=c=>{ const cols=['#ff5a5a','#ffd34a','#5ae07a','#5ab4ff','#c07af0','#ff7ad0'], os=Array.from({length:4},(_,i)=>({c:cols[Math.floor(c.rnd(0,6))],d:i*110,o:c.rnd(-14,14),h:c.rnd(-16,16)})); return t=>{ const {fx,fy,tx,ty,dx,dy}=c;   /* 随机光：四颗颜色随机的光球，沿着不同的弧线飞向对手，每颗炸开一圈同色的光 */
  os.forEach((o,i)=>{ const p=(t-80-o.d)/320; if(p<0) return; if(p<1){ const x=fx+dx*p, y=fy+dy*p+o.h*Math.sin(Math.PI*p); for(let k=3;k>=1;k--){ const q=Math.max(0,p-k*.05); c.px(fx+dx*q,fy+dy*q+o.h*Math.sin(Math.PI*q),3,'#fff'); } c.disc(x,y,3,o.c); c.px(x,y,1,'#fff'); } else if(p<1.6){ if(i%2===0) c.once(80+o.d+320,t,()=>c.shake()); c.ring(tx+o.o*.3,ty+o.o*.2,(p-1)*40,2,o.c,.8); c.ring(tx+o.o*.3,ty+o.o*.2,(p-1)*26,2,'#fff',.8); } }); } };
/* 大字爆炎（按 Kris 给的 12 格参考图重做）：嘴边聚火 → 火球飞到场中 → 火焰绕出「大」字轮廓 → 实心的大字显现（奶黄色，橙红火边，火舌乱窜）→ 火焰扩散 → 大字带着速度线撞向目标 → 爆炸：白光、火球、深色碎石和烟 → 余焰、灰烟慢慢散去 */
const fxDaiji2=c=>{ const S=Math.max(36,Math.min(54,c.th*1.55||46)), FXp=c.fx+c.dx*.5, FYp=Math.max(Math.min(54,c.th*1.55||46)*.55+2,c.fy+c.dy*.5-4), W0=Math.max(5,Math.round(S/8));
  const qd=(a,b,d,n)=>Array.from({length:n+1},(_,i)=>{ const t=i/n,u=1-t; return [u*u*a[0]+2*u*t*b[0]+t*t*d[0],u*u*a[1]+2*u*t*b[1]+t*t*d[1]]; });
  const SK=[Array.from({length:21},(_,i)=>[6+88*i/20,40]),qd([52,6],[50,60],[8,96],26),qd([46,48],[62,72],[92,96],24)];
  const pts=(gx,gy,sc)=>SK.map(a=>a.map(([u,v])=>[gx+(u-50)*S/100*sc,gy+(v-50)*S/100*sc]));
  const glyph=(gx,gy,sc,prog,solid,dith)=>{ const P=pts(gx,gy,sc), layers=solid?[[W0+6,'#7a1608'],[W0+4,'#e8451a'],[W0+2,'#ff9a2a'],[W0,'#ffe9a8'],[Math.max(2,W0-4),'#fffbe8']]:[[3,'#e8451a'],[1,'#ffd08a']];
    layers.forEach(([w,col])=>P.forEach((a,si)=>{ const n=Math.floor(a.length*prog); for(let i=1;i<n;i++){ if(dith&&Math.random()<dith) continue; c.line(a[i-1][0],a[i-1][1],a[i][0],a[i][1],w,col); } })); return P; };
  const flames=(P,prog,n)=>{ for(let k=0;k<n;k++){ const a=P[k%3], i=Math.floor(Math.random()*a.length*prog); if(!a[i]) continue; const [x,y]=a[i], h=c.rnd(3,9), w=c.rnd(2,4); c.rect(x-w/2,y-h,w,h,'#e8451a'); c.rect(x-w/2+.5,y-h*.7,Math.max(1,w-1),h*.7,'#ff9a2a'); c.rect(x-w/4,y-h*.4,Math.max(1,w/2),h*.4,'#ffe27a'); } };
  const orb=(x,y,r)=>{ c.disc(x,y,r+2,'#8a1a08'); c.disc(x,y,r+1,'#e8451a'); c.disc(x,y,r,'#ff9a2a'); c.disc(x,y,Math.max(1,r-2),'#ffe27a'); c.disc(x,y,Math.max(1,r-3),'#fff'); };
  let ex=null, db=null, sm=null;
  return t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny}=c;
    if(t<300){ const r=1+Math.round(t/300*5); orb(fx,fy,r); for(let i=0;i<10;i++){ const a=i*.63+t/45, d=8+Math.sin(t/60+i)*2; c.px(fx+Math.cos(a)*d,fy+Math.sin(a)*d,2,i%2?'#ffb02e':'#e8451a'); } }
    else if(t<720){ const p=Math.min(1,(t-300)/400), x=fx+(FXp-fx)*p, y=fy+(FYp-fy)*p; for(let i=0;i<14;i++){ const bk=c.rnd(2,34)*p, o=c.rnd(-5,5); c.px(x-ux*bk+nx*o,y-uy*bk+ny*o,i%3?2:3,['#e8451a','#ff9a2a','#ffe27a'][i%3]); } for(let i=0;i<6;i++) c.line(x-ux*c.rnd(4,10),y-uy*c.rnd(4,10)+c.rnd(-3,3),x-ux*c.rnd(14,34)*p,y-uy*c.rnd(14,34)*p+c.rnd(-3,3),1,'#ffb02e'); orb(x,y,6); }
    else if(t<1000){ const p=(t-720)/280, P=glyph(FXp,FYp,.9+.1*p,Math.min(1,p*1.4),false); for(let i=0;i<22;i++){ const a=i*.5+t/50, r=8+p*S*.5*(i%3+1)*.4; c.px(FXp+Math.cos(a)*r*1.4,FYp+Math.sin(a)*r*.9,2,i%2?'#ff9a2a':'#ffe27a'); } flames(P,Math.min(1,p*1.4),5); }
    else if(t<1350){ const p=(t-1000)/350, sc=1+.1*Math.sin(p*3), P=glyph(FXp,FYp,sc,1,true); flames(P,1,18); for(let i=0;i<12;i++){ const a=i*.52+t/70; c.px(FXp+Math.cos(a)*(S*.62+p*8)*1.2,FYp+Math.sin(a)*(S*.5+p*6)*.9,2,i%2?'#ff9a2a':'#ffe27a'); } }
    else if(t<1650){ const p=Math.min(1,(t-1350)/300), e=p*p, gx=FXp+(tx-FXp)*e, gy=FYp+(ty-FYp)*e, P=glyph(gx,gy,1.05,1,true); flames(P,1,14); for(let i=0;i<14;i++){ const bk=c.rnd(10,48), o=c.rnd(-S*.5,S*.5); c.line(gx-ux*bk+nx*o,gy-uy*bk+ny*o,gx-ux*(bk+c.rnd(8,20))+nx*o,gy-uy*(bk+c.rnd(8,20))+ny*o,1,i%2?'#ffb02e':'#ffe27a'); } }
    if(t>=1650){ if(!ex){ ex=1; c.shake(); db=Array.from({length:16},()=>{ const a=c.rnd(0,6.28), v=c.rnd(1,3); return {x:tx,y:ty,vx:Math.cos(a)*v*1.3,vy:Math.sin(a)*v-1,l:0,m:16+Math.floor(c.rnd(0,10)),r:c.rnd(2,4),c:['#3a2a28','#5a4038','#7a5a50'][Math.floor(c.rnd(0,3))]}; }); sm=Array.from({length:14},()=>({x:tx+c.rnd(-16,16),y:ty+c.rnd(-8,10),vy:-c.rnd(.2,.7),l:0,m:14+Math.floor(c.rnd(0,10)),r:c.rnd(3,6)})); }
      const q=Math.min(1,(t-1650)/650);
      /* 灰烟不画了（Kris：技能结束后不要有烟尘） */
      if(q<.25){ const f=1-q/.25; c.star(tx,ty,Math.round(16*f)+2,'#fff'); c.disc(tx,ty,Math.round(8+f*10),'#fffbe8'); }
      if(q<.7){ const r=q/.7*32; c.disc(tx,ty,r*.9,'#c03010'); c.disc(tx,ty,r*.8,'#e8451a'); c.disc(tx,ty,r*.6,'#ff9a2a'); c.disc(tx,ty,r*.36,'#ffe27a'); c.disc(tx,ty,r*.16,'#fffbe8'); if(q<.45) glyph(tx,ty,1.05+q*.5,1,true,Math.min(.9,q*2)); }
      flames([[[tx-18,ty+10],[tx+18,ty+10]],[[tx-12,ty+12],[tx+12,ty+12]],[[tx-6,ty+14],[tx+6,ty+14]]].map(a=>a),Math.max(0,1-q),q<.8?10:0);
      /* 深色碎石也不画了：看起来像一团团煤灰（Kris：技能结束后不要有烟尘） */
      if(q>.5){ for(let i=0;i<8;i++) c.px(tx+c.rnd(-18,18),ty+c.rnd(-16,8)-(t-1650)/40,2,i%3?'#ff9a2a':'#ffe27a'); } } };
};
/* 时光咆哮（迪亚卢卡，按 Kris 给的 12 格参考图）：身边升起细细的蓝光 → 背后浮出一个罗马数字大钟，再叠出几个大钟 → 钟聚到嘴前，中心一个亮球 → 喷出一道白蓝色的像素光束，光束上套着几个飞行的时钟圆环、散落符文 → 命中：白色放射爆光，围着一圈钟的碎弧、地上滚出深色碎石 → 紫蓝色余光、钟的残影、灰尘慢慢散去 */
const fxRoarTime=c=>{ const N0='#0a1450', B1='#2a4aff', B2='#5a8aff', CW='#bfe0ff', WH='#fff', VI='#7a5af0', MG='#c060ff', DK='#1a1830';
  const rune=(x,y,col)=>{ const n=Math.floor(c.rnd(0,5)); if(n===0) c.rect(x,y-1,1,3,col); else if(n===1){ c.rect(x-1,y-1,1,3,col); c.rect(x+1,y-1,1,3,col); } else if(n===2){ c.rect(x-2,y-1,1,3,col); c.rect(x,y-1,1,3,col); c.rect(x+2,y-1,1,3,col); } else if(n===3){ c.px(x-1,y-1,1,col); c.px(x,y,1,col); c.px(x+1,y-1,1,col); } else { c.px(x-1,y-1,1,col); c.px(x+1,y-1,1,col); c.px(x,y,1,col); c.px(x-1,y+1,1,col); c.px(x+1,y+1,1,col); } };
  const clock=(x,y,R,ry,rot,hands,col)=>{ c.ring(x,y,R,3,N0,ry); c.ring(x,y,R,2,col,ry); c.ring(x,y,R*.78,1,B1,ry); for(let i=0;i<12;i++){ const a=i/12*6.28; c.px(x+Math.cos(a)*(R-3)*(1),y+Math.sin(a)*(R-3)*ry,1,i%3?B2:WH); } for(let i=0;i<4;i++){ const a=i*1.57+rot*.0; rune(x+Math.cos(a)*(R*.6),y+Math.sin(a)*(R*.6)*ry,CW); } if(hands){ c.line(x,y,x+Math.cos(rot)*R*.7,y+Math.sin(rot)*R*.7*ry,2,WH); c.line(x,y,x+Math.cos(rot/8)*R*.45,y+Math.sin(rot/8)*R*.45*ry,2,B2); } };
  let db=null, rs=null;
  const gy=()=>c.ty+c.th*.38;
  return t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,dx,dy,L}=c;
    if(t<250){ for(let i=0;i<9;i++){ const x=fx+c.rnd(-14,14), y=fy-c.rnd(0,18)-t/20; c.line(x,y,x,y-c.rnd(3,8),1,i%2?CW:B2); } }
    else if(t<650){ const p=(t-250)/400, R=6+p*12; clock(fx-6,fy-8,R,1,t/60,p>.4,B2); if(p>.5) clock(fx+2,fy-4,R*.8,1,-t/50,true,CW); if(p>.75) clock(fx-14,fy,R*.7,1,t/70,false,VI); for(let i=0;i<10;i++) c.star(fx+c.rnd(-26,22),fy+c.rnd(-26,12),1,i%2?WH:B2); }
    else if(t<900){ const p=(t-650)/250, R=10-p*3, mx=fx+ux*4, my=fy+uy*4; clock(mx,my,R,1.15,t/50,true,B2); c.disc(mx,my,3+Math.round(p*2),B1); c.disc(mx,my,2+Math.round(p*2),CW); c.disc(mx,my,1+Math.round(p*2),WH); c.star(mx,my,Math.round(3+p*3),WH); for(let i=0;i<8;i++){ const a=i*.78+t/40; c.px(mx+Math.cos(a)*14,my+Math.sin(a)*12,2,i%2?CW:B2); } }
    else if(t<1560){ const p=Math.min(1,(t-900)/260), len=L*p, tail=t>1380?(t-1380)/180*L:0, W=7;
      for(let k=0;k<26;k++){ const d=k/26*len; if(d<tail) continue; const o=c.rnd(-W,W)*(.4+d/L*.8), ln=c.rnd(5,14); const col=[N0,B1,B2,CW,WH,VI][Math.floor(c.rnd(0,6))]; c.line(fx+ux*d+nx*o,fy+uy*d+ny*o,fx+ux*(d+ln)+nx*o,fy+uy*(d+ln)+ny*o,k%3?2:3,col); }
      c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,Math.max(2,W-3),B2); c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,3,CW); c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,1,WH);
      for(let k=0;k<3;k++){ const d=((t-900)/2.4+k*L/3)%L; if(d>len||d<tail) continue; clock(fx+ux*d,fy+uy*d,6+d/L*9,1.1,t/45+k,true,k%2?CW:B2); }
      for(let i=0;i<10;i++) rune(fx+ux*c.rnd(0,len)+nx*c.rnd(-16,16),fy+uy*c.rnd(0,len)+ny*c.rnd(-16,16),i%2?MG:CW); }
    if(t>=1560){ if(!db){ db=Array.from({length:9},()=>{ const a=c.rnd(-Math.PI*.85,-Math.PI*.15), v=c.rnd(1,2.4); return {x:tx+c.rnd(-8,8),y:gy(),vx:Math.cos(a)*v*1.5,vy:Math.sin(a)*v-1.2,l:0,m:26+Math.floor(c.rnd(0,16)),r:Math.round(c.rnd(2,4))}; }); rs=Array.from({length:18},()=>({a:c.rnd(0,6.28),r:c.rnd(10,30)})); c.shake(); }
      const q=Math.min(1,(t-1560)/1000);
      if(q<.3){ const f=1-q/.3; for(let i=0;i<26;i++){ const a=i/26*6.28+.1, r1=4, r2=14+f*34*(i%2?1:.6); c.line(tx+Math.cos(a)*r1*1.3,ty+Math.sin(a)*r1,tx+Math.cos(a)*r2*1.3,ty+Math.sin(a)*r2,i%3?1:2,i%2?WH:CW); } c.disc(tx,ty,Math.round(7*f)+2,WH); c.disc(tx,ty,Math.round(11*f)+3,CW); }
      if(q<.7){ for(let i=0;i<60;i++){ const a=c.rnd(0,6.28), r=c.rnd(0,q/.7*28); if(Math.random()<.5) c.px(tx+Math.cos(a)*r*1.3,ty+Math.sin(a)*r*.9,2,[B1,VI,B2,MG][i%4]); } }
      rs.forEach((r,i)=>{ const ang=r.a+t/200, rr=r.r*(.4+q*1.2); if(i%3===0&&q<.8) { for(let k=0;k<5;k++){ const a=ang+k*.11; c.px(tx+Math.cos(a)*rr*1.3,ty+Math.sin(a)*rr*.9,2,CW); } } else if(q<.9&&Math.random()<.4) rune(tx+Math.cos(ang)*rr*1.3,ty+Math.sin(ang)*rr*.9,i%2?CW:MG); });
      if(q>.15&&q<.8) clock(tx,ty,18*(0.6+q*.6),.9,t/40,true,Math.random()<.5?CW:B2);
      db.forEach(d=>{ d.x+=d.vx; d.y+=d.vy; d.vy+=.18; if(d.y>=gy()&&d.vy>0){ d.y=gy(); d.vy=0; d.vx*=.4; } d.l++; if(d.l<d.m){ c.disc(d.x,d.y,d.r,'#10102a'); c.disc(d.x,d.y,Math.max(1,d.r-1),'#2a2a50'); c.px(d.x-1,d.y-1,1,'#7a7ab0'); } });
      if(q>.6){ for(let i=0;i<14;i++) c.px(tx+c.rnd(-26,26),gy()-c.rnd(0,14)-q*8,2,i%3?VI:CW); } } };
};
/* 亚空裂斩（帕路奇亚，按 Kris 给的 10 格参考图）：紫色的小方块符文往身上聚 → 身边张开一个紫色的大椭圆传送门（里面是深色星空）→ 挥出一道紫色的大弯月斩，再拉长 → 面前裂开一个竖着的大椭圆，射出一道细细的亮紫色光线 → 光线穿过几个竖椭圆圈、散着符文方块 → 命中前方也张开一个椭圆圈 → 紫色爆发，放射光、深色碎石飞出、地面碎石 → 紫色尘雾、符文、碎石慢慢散去 */
const fxSpacial=c=>{ const P1='#b040ff', P2='#e0a8ff', P0='#2a0a60', PD='#0a0030', MG='#ff7aff', WH='#fff'; let rs=null, ps=null;
  const ell=(X,Y,R,col,w,sq)=>{ const n=Math.max(14,Math.round(R*5)), k=sq||.36; for(let i=0;i<n;i++){ const a=i/n*6.28; c.px(X+c.nx*R*Math.cos(a)+c.ux*R*k*Math.sin(a),Y+c.ny*R*Math.cos(a)+c.uy*R*k*Math.sin(a),w,col); } };
  const portal=(X,Y,R,fill)=>{ if(fill){ for(let i=0;i<R*3.5;i++){ const a=c.rnd(0,6.28), r=Math.sqrt(Math.random())*R*.92; c.px(X+c.nx*r*Math.cos(a)+c.ux*r*.34*Math.sin(a),Y+c.ny*r*Math.cos(a)+c.uy*r*.34*Math.sin(a),2,i%5?PD:P0); if(i%9===0) c.px(X+c.nx*r*Math.cos(a)*.9,Y+c.ny*r*Math.cos(a)*.9,1,WH); } } ell(X,Y,R,P0,4); ell(X,Y,R,P1,3); ell(X,Y,R*.94,P2,1); ell(X,Y,R*1.08,MG,1,.3); };
  const xsq=(x,y,col)=>{ c.rect(x-2,y-2,5,1,col); c.rect(x-2,y+2,5,1,col); c.rect(x-2,y-2,1,5,col); c.rect(x+2,y-2,1,5,col); c.px(x-1,y-1,1,col); c.px(x+1,y+1,1,col); c.px(x+1,y-1,1,col); c.px(x-1,y+1,1,col); };
  const gy=()=>c.ty+c.th*.38;
  const gl=[]; for(let i=0;i<14;i++) gl.push({x:c.rnd(.1,.95),o:c.rnd(-18,18)});
  return t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,dx,dy,L}=c;
    if(t<320){ for(let i=0;i<7;i++){ const a=i*.9+t/70, d=(1-t/320)*20+3; xsq(fx+Math.cos(a)*d*1.2,fy+Math.sin(a)*d,i%2?P2:P1); } for(let i=0;i<8;i++) c.px(fx+c.rnd(-10,10),fy+c.rnd(-10,10),2,i%2?MG:P1); c.disc(fx-ux*2,fy-uy*2,Math.round(2+t/320*3),P1); c.disc(fx-ux*2,fy-uy*2,Math.max(1,Math.round(t/320*3)),WH); }
    else if(t<680){ const p=Math.min(1,(t-320)/220), R=22*p; portal(fx-ux*4,fy-uy*4,Math.max(3,R),true); for(let i=0;i<8;i++) c.star(fx+c.rnd(-24,24),fy+c.rnd(-26,20),1,i%2?WH:P2); }
    if(t>=680&&t<1230){ const p=Math.min(1,(t-680)/520), e=p*p*(3-2*p), th=Math.atan2(uy,ux), r=14+p*24, cx=fx+dx*e-ux*r*.4, cy=fy+dy*e-uy*r*.4, n=26, fade=t>1150?Math.min(1,(t-1150)/80):0;
      for(let k=0;k<3;k++) for(let j=0;j<=n;j++){ if(fade&&Math.random()<fade) continue; const u=j/n, a=th+(u-.5)*2.3, w=Math.max(1,Math.round(Math.sin(u*Math.PI)*(11-k*3))); c.px(cx+Math.cos(a)*r,cy+Math.sin(a)*r,w+(k===0?3:k===1?1:-1),k===0?P0:k===1?P1:P2); }
      for(let i=0;i<10;i++){ const a=th+c.rnd(-1.1,1.1), rr=r+c.rnd(-4,12); c.line(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,cx+Math.cos(a)*rr-ux*c.rnd(6,16),cy+Math.sin(a)*rr-uy*c.rnd(6,16),1,i%2?P2:MG); } }
    if(t>=1230){ if(!rs){ rs=Array.from({length:12},()=>{ const a=c.rnd(-Math.PI*.9,-Math.PI*.1), v=c.rnd(1,3); return {x:tx+c.rnd(-8,8),y:gy()-2,vx:Math.cos(a)*v*1.4,vy:Math.sin(a)*v-1,l:0,m:34+Math.floor(c.rnd(0,20)),r:Math.round(c.rnd(2,5))}; }); ps=Array.from({length:30},()=>({a:c.rnd(0,6.28),v:c.rnd(.5,2.4),x:tx,y:ty,l:0,m:14+Math.floor(c.rnd(0,14))})); c.shake(); }
      const q=Math.min(1,(t-1230)/1200);
      if(q<.3){ const f=1-q/.3; for(let i=0;i<28;i++){ const a=i/28*6.28+.1, r2=14+f*38*(i%2?1:.6); c.line(tx+Math.cos(a)*4*1.3,ty+Math.sin(a)*4,tx+Math.cos(a)*r2*1.3,ty+Math.sin(a)*r2,i%3?1:2,i%2?WH:P2); } c.disc(tx,ty,Math.round(8*f)+2,WH); c.disc(tx,ty,Math.round(12*f)+3,P2); }
      if(q<.75){ const r=q/.75*30; for(let i=0;i<70;i++){ const a=c.rnd(0,6.28), rr=c.rnd(0,r); if(Math.random()<.55) c.px(tx+Math.cos(a)*rr*1.3,ty+Math.sin(a)*rr*.95,2,[P1,MG,P2,P1][i%4]); } ell(tx,ty,r*.9,P1,2,.5); }
      ps.forEach(p=>{ p.x+=Math.cos(p.a)*p.v*1.4; p.y+=Math.sin(p.a)*p.v; p.l++; if(p.l<p.m){ c.px(p.x,p.y,p.l<p.m*.4?3:2,p.l%3?P1:P2); if(p.l%5===0) xsq(p.x,p.y,P2); } });
      rs.forEach(d=>{ d.x+=d.vx; d.y+=d.vy; d.vy+=.18; if(d.y>=gy()&&d.vy>0){ d.y=gy(); d.vy=0; d.vx*=.4; } d.l++; if(d.l<d.m){ c.disc(d.x,d.y,d.r,'#10082a'); c.disc(d.x,d.y,Math.max(1,d.r-1),'#3a2a60'); c.px(d.x-1,d.y-1,1,'#9a7ad0'); } });
      if(q>.5){ for(let i=0;i<16;i++) c.px(tx+c.rnd(-28,28),gy()-c.rnd(0,16)-q*8,2,i%3?P1:P2); } } };
};
/* 画龙点睛（烈空坐，按 Kris 给的 12 格参考图）：身边卷起风圈 → 一道道绿色光柱升起、烟雾从地面涌出 → 头顶卷起绿色的云涡 → 空中画出一条发光的绿龙（弯弯的龙身 + 龙头）→ 龙冲出去，身边套着圆环、带着速度线 → 贯穿目标 → 黄绿色爆炸，大块褐色碎石飞出 → 绿色光点、烟、碎石慢慢散去 */
const fxAscent=c=>{ const G0='#0b3a1c', G1='#1f8f4a', G2='#3ad06a', G3='#a8ff7a', G4='#e8ffb0', WH='#fff', YL='#ffe27a', SM='#7a8a80', SM2='#a0b0a4'; let rk=null, sp=null, ex=null; const sm=Array.from({length:16},(_,i)=>({x:c.rnd(-26,26),r:c.rnd(4,8),d:c.rnd(300,900)}));
  const fl=(x,y,rx,ry,col,w,a0,a1)=>{ const n=Math.max(12,Math.round(rx*3)); for(let i=0;i<n;i++){ const a=a0+(a1-a0)*i/n; c.px(x+Math.cos(a)*rx,y+Math.sin(a)*ry,w,col); } };
  const ell=(X,Y,R,col,w)=>{ const n=Math.max(14,Math.round(R*5)); for(let i=0;i<n;i++){ const a=i/n*6.28; c.px(X+c.nx*R*Math.cos(a)+c.ux*R*.34*Math.sin(a),Y+c.ny*R*Math.cos(a)+c.uy*R*.34*Math.sin(a),w,col); } };
  const gy=()=>c.ty+c.th*.38;
  return t=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,dx,dy,L}=c, bx=fx-ux*9, by=fy+4, gb=by+13;
    if(t<420){ for(let k=0;k<3;k++){ const ry=3+k*1.5, y=by-6+k*7, ph=t/70+k*2; fl(bx,y,18+k*3,ry,k%2?G3:WH,2,ph,ph+3.6); fl(bx,y,18+k*3,ry,G2,1,ph+3.8,ph+5.6); } }
    if(t>=380&&t<1300){ const p=Math.min(1,(t-380)/200), dim=t>1000?Math.max(.3,1-(t-1000)/500):1; for(let i=0;i<7;i++){ const x=bx+(i-3)*7, h=(34+(i%3)*6)*p; c.rect(x-1,gb-h,3,h,G1); c.rect(x,gb-h,1,h,Math.random()<dim?G4:G3); if(Math.random()<.5) c.px(x,gb-h*Math.random(),2,WH); }
      for(let i=0;i<10;i++) c.star(bx+c.rnd(-26,26),gb-c.rnd(0,36),1,i%2?WH:G3); }
    if(t>=380&&t<2300){ sm.forEach(s2=>{ const p=Math.min(1,Math.max(0,(t-s2.d)/400)); if(p<=0) return; const f=t>2100?Math.max(0,1-(t-2100)/200):1; if(f<=0||Math.random()>f) return; c.disc(bx+s2.x,gb+2-Math.sin(t/300+s2.x)*1,s2.r*p,SM); c.disc(bx+s2.x+1,gb-1,Math.max(1,s2.r*p-2),SM2); }); }
    if(t>=900&&t<1700){ const p=Math.min(1,(t-900)/260), fade=t>1500?Math.min(1,(t-1500)/200):0, y=by-34; for(let k=0;k<5;k++){ if(fade&&Math.random()<fade) continue; const rx=(8+k*5)*p, ry=(2+k*1.2)*p; fl(bx,y+k*1.2,rx,ry,k%2?G2:G4,2,t/90,t/90+4.2); fl(bx,y+k*1.2,rx,ry,G1,1,t/90+4.4,t/90+6.2); } c.star(bx,y,Math.round(3*p),WH); }
    if(t>=1250&&t<2060){ const p=Math.min(1,(t-1250)/450), hxp=fx+ux*(10+p*10), hyp=fy-8-p*4, ex2=Math.min(1,Math.max(0,(t-1700)/360)), e=ex2*ex2, hx=fx+ux*10+(tx-fx-ux*10)*e, hy=(hyp)+(ty-hyp)*e;
      const topx=bx+ux*8, topy=by-36*Math.min(1,p*1.4), n=26;
      if(t<1700){ for(let k=0;k<3;k++) for(let j=0;j<=n*Math.min(1,p*1.3);j++){ const u=j/n, w=1-u, X=w*w*bx+2*w*u*topx+u*u*hxp, Y=w*w*(by-4)+2*w*u*topy+u*u*hyp, wd=Math.max(1,Math.round((7-6*u)*(k===0?1.5:k===1?1:.45))); c.px(X,Y,wd,k===0?G1:k===1?G2:G4); if(j%3===0&&k===0) c.px(X+c.rnd(-3,3),Y-4-c.rnd(0,3),1,G3); } dragonHead(c,hxp,hyp,.9+p*1.3,dx>=0?1:-1,G2,G1,G0,G4); }
      else { const len=Math.hypot(hx-fx,hy-fy), W=7; c.line(fx,fy,hx,hy,W+3,G0); c.line(fx,fy,hx,hy,W+1,G1); c.line(fx,fy,hx,hy,W-1,G2); c.line(fx,fy,hx,hy,2,WH);
        for(let i=0;i<16;i++){ const d=c.rnd(0,len), o=c.rnd(-9,9), l2=c.rnd(6,16); c.line(fx+ux*d+nx*o,fy+uy*d+ny*o,fx+ux*(d+l2)+nx*o,fy+uy*(d+l2)+ny*o,1,i%2?YL:G3); }
        for(let k=0;k<3;k++){ const d=((t-1700)/2.2+k*len/3)%Math.max(1,len); ell(fx+ux*d,fy+uy*d,7+d/L*8,G0,3); ell(fx+ux*d,fy+uy*d,7+d/L*8,G3,2); }
        dragonHead(c,hx,hy,2.3,dx>=0?1:-1,G2,G1,G0,G4); for(let i=0;i<8;i++) c.star(hx+c.rnd(-10,10),hy+c.rnd(-8,8),1,i%2?WH:YL); } }
    if(t>=2060){ if(!rk){ rk=Array.from({length:13},()=>{ const a=c.rnd(-Math.PI*.95,-Math.PI*.05), v=c.rnd(1.2,3.2); return {x:tx+c.rnd(-8,8),y:gy()-2,vx:Math.cos(a)*v*1.4,vy:Math.sin(a)*v-1.4,l:0,m:46+Math.floor(c.rnd(0,24)),r:Math.round(c.rnd(3,6))}; }); sp=Array.from({length:34},()=>({a:c.rnd(0,6.28),v:c.rnd(.5,2.4),x:tx,y:ty,l:0,m:16+Math.floor(c.rnd(0,14))})); c.shake(); }
      const q=Math.min(1,(t-2060)/1100);
      if(q<.7){ const r=q/.7*30; c.disc(tx,ty,r*.9,G1); c.disc(tx,ty,r*.72,G2); c.disc(tx,ty,r*.5,G3); c.disc(tx,ty,r*.3,YL); c.disc(tx,ty,r*.15,WH); }
      if(q<.35){ const f=1-q/.35; for(let i=0;i<28;i++){ const a=i/28*6.28+.1, r2=14+f*38*(i%2?1:.6); c.line(tx+Math.cos(a)*5*1.3,ty+Math.sin(a)*5,tx+Math.cos(a)*r2*1.3,ty+Math.sin(a)*r2,i%3?1:2,i%3===0?YL:i%2?WH:G3); } }
      sp.forEach(p=>{ p.x+=Math.cos(p.a)*p.v*1.4; p.y+=Math.sin(p.a)*p.v-.15; p.l++; if(p.l<p.m){ c.px(p.x,p.y,p.l<p.m*.4?3:2,p.l%3?G3:YL); } });
      rk.forEach(d=>{ d.x+=d.vx; d.y+=d.vy; d.vy+=.2; if(d.y>=gy()&&d.vy>0){ d.y=gy(); d.vy=0; d.vx*=.4; } d.l++; if(d.l<d.m){ c.disc(d.x,d.y,d.r,'#1a1008'); c.disc(d.x,d.y,Math.max(1,d.r-1),'#6a4a28'); c.px(d.x-1,d.y-1,Math.max(1,d.r-3),'#a8784a'); } });
      for(let i=0;i<10;i++){ const p2=Math.min(1,q*1.3); if(Math.random()<.6){ c.disc(tx+c.rnd(-24,24),gy()-c.rnd(0,8),c.rnd(2,5)*(1-q*.6),SM); } }
      if(q>.45){ for(let i=0;i<14;i++) c.px(tx+c.rnd(-26,26),gy()-c.rnd(0,16)-(q-.45)*30,2,i%3?G3:G4); } } };
};
const FXF={126:(h,f,t)=>fxRun(h,f,t,2450,fxDaiji2),56:fxSuipao,437:fxHaye,63:(h,f,t)=>fxRun(h,f,t,1500,fxHyper),223:(h,f,t)=>fxRun(h,f,t,1300,fxFist),403:(h,f,t)=>fxRun(h,f,t,1300,fxAirSlash),188:(h,f,t)=>fxRun(h,f,t,1500,fxSludge),89:(h,f,t)=>fxRun(h,f,t,1500,fxQuake),157:(h,f,t)=>fxRun(h,f,t,1700,fxRockSlide),405:(h,f,t)=>fxRun(h,f,t,1500,fxBug),247:(h,f,t)=>fxRun(h,f,t,1500,fxShadow),232:(h,f,t)=>fxRun(h,f,t,1100,fxClaw),85:(h,f,t)=>fxRun(h,f,t,1200,fxBolt),94:(h,f,t)=>fxRun(h,f,t,1400,fxPsy),58:(h,f,t)=>fxRun(h,f,t,1600,fxIce),406:(h,f,t)=>fxRun(h,f,t,1700,fxDragon),242:(h,f,t)=>fxRun(h,f,t,1100,fxCrunch),585:(h,f,t)=>fxRun(h,f,t,1500,fxMoon),200:(h,f,t)=>fxRun(h,f,t,1300,fxOutrage),225:(h,f,t)=>fxRun(h,f,t,1200,fxBreath),239:(h,f,t)=>fxRun(h,f,t,1300,fxTwisterD),337:(h,f,t)=>fxRun(h,f,t,1100,fxDClaw),407:(h,f,t)=>fxRun(h,f,t,1300,fxRush),434:(h,f,t)=>fxRun(h,f,t,1700,fxMeteor),459:(h,f,t)=>fxRun(h,f,t,1600,fxRoarOfTime),460:(h,f,t)=>fxRun(h,f,t,1250,fxRend),525:(h,f,t)=>fxRun(h,f,t,1200,fxDTail),530:(h,f,t)=>fxRun(h,f,t,1000,fxChop),687:(h,f,t)=>fxRun(h,f,t,1400,fxCore),691:(h,f,t)=>fxRun(h,f,t,1500,fxClangScales),692:(h,f,t)=>fxRun(h,f,t,1400,fxDHammer),744:(h,f,t)=>fxRun(h,f,t,1500,fxDynaCannon),751:(h,f,t)=>fxRun(h,f,t,1000,fxDarts),784:(h,f,t)=>fxRun(h,f,t,1100,fxSwipe),795:(h,f,t)=>fxRun(h,f,t,1500,fxEterna),799:(h,f,t)=>fxRun(h,f,t,1200,fxScaleShot),820:(h,f,t)=>fxRun(h,f,t,1500,fxDEnergy),856:(h,f,t)=>fxRun(h,f,t,1300,fxOrder),862:(h,f,t)=>fxRun(h,f,t,1000,fxBehemoth),907:(h,f,t)=>fxRun(h,f,t,1300,fxRandLight)};

/* 波动 / 弹 / 球类的特殊招式都用「波动」特效，按属性换颜色（龙之波动的做法） */
const PULSEC={水:['#2f7fd0','#1c4fa0','#bfe0ff','#7fe0ff','#0a2a6a'],恶:['#5a3a8a','#2a1850','#c8b0e8','#a04adf','#0c0618'],格斗:['#d86a2a','#8a3a10','#ffe0b0','#ffc84a','#3a1a08'],草:['#3fa84a','#1d6a2a','#d0f08a','#8af0a0','#0d3a16'],超能力:['#d85ac8','#8a2a90','#ffd8f4','#7ae0ff','#3a0a50'],一般:['#9aa0b8','#5a6078','#f0f2ff','#ffe27a','#2a2e40'],火:['#e8602a','#a02a10','#ffd890','#ffc030','#4a1004'],电:['#e8c020','#9a7a00','#fff6a0','#7ae0ff','#4a3a00'],毒:['#a050d0','#5a2a88','#f0c8ff','#e070ff','#2a0a40'],地面:['#b08850','#6a4a20','#f0d8a8','#ffd070','#2a1a08']};
[352,399,396,411,412,296,311,545,351,410,482,618,805,586].forEach(id=>{ if(!MV[id]||FXF[id]) return; const pc=PULSEC[MV[id][1]]||PULSEC.一般; FXF[id]=(h,f,t)=>fxRun(h,f,t,2150,fxPulseT(pc[0],pc[1],pc[2],pc[3],pc[4],MV[id][1])); FXDUR[id]={hit:860,total:2250}; });   /* 结尾接对应属性的后续，所以拉长到 2.15 秒 */
/* 龙系先不做：龙之俯冲 / 龙锤 / 巨龙威能是带属性的撞击类，只要蓄力 / 冲一下；时光咆哮、亚空裂斩是神兽 / 幻兽的专属招式，先不做（Kris 2026-10-28） */
[337,407,692,820].forEach(i=>{ delete FXF[i]; delete FXDUR[i]; });
FXF[460]=(h,f,t)=>fxRun(h,f,t,2600,fxSpacial); FXDUR[460]={hit:1240,total:2600};
/* 画龙点睛（烈空坐）的特效 fxAscent 已经做好，但 Kris 说先不做，所以先不接上：要用时加 FXF[620]=(h,f,t)=>fxRun(h,f,t,3300,fxAscent); FXDUR[620]={hit:2080,total:3300}; */
const FXSTILL=new Set([620]);   /* 自己带很长的前摇（风圈、光柱、云涡）的招式：出招的宝可梦原地不动，不冲也不蓄力 */   /* 亚空裂斩（帕路奇亚） */
FXF[459]=(h,f,t)=>fxRun(h,f,t,2800,fxRoarTime); FXDUR[459]={hit:1580,total:2800};   /* 时光咆哮（迪亚卢卡）：Kris 给了参考图，做了；亚空裂斩（帕路奇亚）还没做 */
/* ---------- 时光咆哮 / 亚空裂斩 像素优化版（Kris 2026-10-28）：命中前沿用原来的特效（格子改成无缝），命中后多加 1 秒多的后段：时光咆哮是一个大钟面 + 齿轮倒转、时空波纹一圈圈扩散；亚空裂斩是对手身上张开一个旋转的星系裂缝、第二道斩光交叉劈过、虚空碎片飞散。命中后连震三次，越来越弱，结尾不留烟尘 ---------- */
const RtFxQuake=(c,amp,dur)=>{ const host=c.g.canvas.parentNode; if(!host||!host.animate) return; const fr=[]; const n=Math.round(dur/45); for(let i=0;i<=n;i++){ const k=1-i/n, a=amp*k; fr.push({transform:i===n?'translate(0,0)':`translate(${Math.round((Math.random()*2-1)*a)}px,${Math.round((Math.random()*2-1)*a*.7)}px)`}); } try{ host.animate(fr,{duration:dur,easing:'steps(1,end)'}); }catch(e){} };   /* 重震：振幅慢慢衰减 */
const fxGear=(c,x,y,r,a,col,dk)=>{ const n=8; for(let i=0;i<n;i++){ const b=a+i/n*6.283; c.disc(x+Math.cos(b)*r,y+Math.sin(b)*r,Math.max(1,r*.28)+1,dk); } c.disc(x,y,r+1,dk); for(let i=0;i<n;i++){ const b=a+i/n*6.283; c.disc(x+Math.cos(b)*r,y+Math.sin(b)*r,Math.max(1,r*.28),col); } c.disc(x,y,r,col); c.disc(x,y,r*.45,dk); c.disc(x,y,Math.max(1,r*.2),col); };   /* 像素齿轮 */
/* 时光咆哮的新蓄力和光束（Kris 2026-10-28，照参考图 ②③④）：嘴前先张开一个金色钟面（罗马数字 + 指针飞转）→ 前方排出一串蓝金色的时空环，越往前越大、互相反向转 → 一道很粗的白金光束穿过大钟环射出去，两侧是蓝色流光，钟环套在光束上往前滑 */
const RT_GLY={I:['1','1','1','1','1'],V:['101','101','101','101','010'],X:['101','101','010','101','101']};
const rtNum=(c,x,y,str,col,dk,s)=>{ let w=0; [...str].forEach(ch=>{ w+=RT_GLY[ch][0].length+1; }); let ox=x-w*s/2; [...str].forEach(ch=>{ const g=RT_GLY[ch]; g.forEach((row,j)=>[...row].forEach((v,i)=>{ if(v==='1'){ c.rect(ox+i*s-.5,y+(j-2.5)*s-.5,s+1,s+1,dk); } })); g.forEach((row,j)=>[...row].forEach((v,i)=>{ if(v==='1') c.rect(ox+i*s,y+(j-2.5)*s,s,s,col); })); ox+=(g[0].length+1)*s; }); };   /* 像素罗马数字 */
const rtClock=(c,x,y,R,ry,a0,al,spin)=>{ const GD='#e8b030', GL='#ffe68a', DK='#3a2408', WH='#fff'; c.g.globalAlpha=al;
  c.ring(x,y,R+2,3,DK,ry); c.ring(x,y,R,2,GD,ry); c.ring(x,y,R*.78,1,GL,ry);
  for(let i=0;i<12;i++){ const a=i/12*6.283-1.57+a0, L=i%3?R*.1:R*.2; c.line(x+Math.cos(a)*(R-L),y+Math.sin(a)*(R-L)*ry,x+Math.cos(a)*R*.96,y+Math.sin(a)*R*.96*ry,i%3?1:2,i%3?GL:WH); }
  if(R>16) ['XII','III','VI','IX'].forEach((n,i)=>{ const a=i*1.57-1.57+a0; rtNum(c,x+Math.cos(a)*R*.6,y+Math.sin(a)*R*.6*ry,n,GL,DK,1); });
  const hm=spin*.1-1.57, mm=spin-1.57; c.line(x,y,x+Math.cos(hm)*R*.42,y+Math.sin(hm)*R*.42*ry,3,DK); c.line(x,y,x+Math.cos(hm)*R*.42,y+Math.sin(hm)*R*.42*ry,1,GL); c.line(x,y,x+Math.cos(mm)*R*.7,y+Math.sin(mm)*R*.7*ry,2,DK); c.line(x,y,x+Math.cos(mm)*R*.7,y+Math.sin(mm)*R*.7*ry,1,WH); c.disc(x,y,2,GD);
  c.g.globalAlpha=1; };
const rtPre=c=>{ const {fx,fy,tx,ty,ux,uy,nx,ny,L}=c, BL='#3a6aff', BC='#8fb8ff', CW='#d8e8ff', GD='#e8b030', GL='#ffe68a', WH='#fff', DK='#0a1450';
  const ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), mx=fx+ux*14, my=fy+uy*14;
  const vring=(d,R,w,col,al,a0,ticks)=>{ const x=fx+ux*d, y=fy+uy*d, n=Math.max(18,Math.round(R*4)); c.g.globalAlpha=al; for(let i=0;i<n;i++){ const a=i/n*6.283; c.px(x+nx*Math.cos(a)*R+ux*Math.sin(a)*R*.3,y+ny*Math.cos(a)*R+uy*Math.sin(a)*R*.3,w,col); }
    if(ticks) for(let i=0;i<12;i++){ const a=i/12*6.283+a0, r0=R*.82; c.px(x+nx*Math.cos(a)*r0+ux*Math.sin(a)*r0*.3,y+ny*Math.cos(a)*r0+uy*Math.sin(a)*r0*.3,i%3?1:2,i%3?GL:WH); } c.g.globalAlpha=1; };   /* 竖着朝前的时空环，带钟的刻度 */
  const rays=Array.from({length:16},(_,i)=>({a:i/16*6.283,l:c.rnd(.8,1.3)}));
  return t=>{
    /* ② 发出时空咆哮：嘴前的金色钟面从小变大，指针飞快地转，后面放出金色光芒 */
    if(t<1100){ const p=ph(t,0,520), R=6+p*24, al=t<950?1:1-ph(t,950,1100);
      rays.forEach(r=>{ const L0=R*1.15, L1=R*(1.3+r.l*.5*p); c.g.globalAlpha=al*.9; c.line(mx+Math.cos(r.a+t/900)*L0,my+Math.sin(r.a+t/900)*L0,mx+Math.cos(r.a+t/900)*L1,my+Math.sin(r.a+t/900)*L1,1,r.l>1.05?WH:GL); c.g.globalAlpha=1; });
      c.g.globalAlpha=al; c.disc(mx,my,R*.5,'#fff3c0'); c.disc(mx,my,R*.3,WH); c.g.globalAlpha=1;
      rtClock(c,mx,my,R,1,0,al,t/25); }
    /* ③ 扭曲时间空间：前面排出一串时空环，越远越大，蓝金交替、互相反向转，环与环之间有蓝色流线 */
    if(t>=480&&t<1500){ const p=ph(t,480,900), al=t<1350?1:1-ph(t,1350,1500);
      for(let k=0;k<5;k++){ const kp=Math.min(1,Math.max(0,p*5-k)); if(kp<=0) continue; const d=18+k*13, R=(8+k*5)*kp; vring(d,R+1,3,DK,al,0,false); vring(d,R,2,k%2?GD:BC,al,(k%2?-1:1)*t/200,true); }
      c.g.globalAlpha=al; for(let i=-3;i<=3;i++){ const o=i*5, d0=12, d1=12+70*p; c.line(fx+ux*d0+nx*o,fy+uy*d0+ny*o,fx+ux*d1+nx*o*1.6,fy+uy*d1+ny*o*1.6,1,i%2?BL:CW); } c.g.globalAlpha=1; }
    /* ④ 时光能量释放：粗光束从嘴前射到对手，外层蓝、里层金白；钟环套在光束上往前滑；两侧蓝色流光 */
    if(t>=900&&t<1640){ const ext=ph(t,900,1060), len=L*ext, tail=L*ph(t,1500,1640), wob=Math.sin(t/35);
      [[22,DK],[19,BL],[15,BC],[10,GL],[5,'#fff8d8'],[2,WH]].forEach(([w,col])=>{ for(let d=Math.max(tail,8);d<=len;d+=2){ const q=d/L, ww=w*(.75+q*.5)+wob; c.px(fx+ux*d,fy+uy*d,ww,col); } if(len>tail+4) c.disc(fx+ux*len,fy+uy*len,(w*1.25+wob)/2,col); });   /* 光束前端是圆头 */
      for(let k=0;k<4;k++){ const d=((k/4+t/650)%1)*(len-tail)+tail; if(d<10) continue; vring(d,15+d/L*8,2,k%2?GD:CW,1,t/150,true); }
      for(let i=0;i<10;i++){ const d=c.rnd(tail,len), o=(Math.random()<.5?1:-1)*c.rnd(14,22)*(.75+d/L*.5); c.line(fx+ux*d+nx*o,fy+uy*d+ny*o,fx+ux*(d-c.rnd(8,20))+nx*o,fy+uy*(d-c.rnd(8,20))+ny*o,1,Math.random()<.5?BC:CW); }
      if(t<1500) rtClock(c,mx+ux*4,my+uy*4,26,1,0,1-ph(t,1300,1500),t/40);   /* 光束从大钟环中间穿出去 */
      if(Math.random()<.7) c.star(fx+ux*c.rnd(tail,len)+nx*c.rnd(-24,24),fy+uy*c.rnd(tail,len)+ny*c.rnd(-24,24),2,GL); }
  }; };
const fxRoarTime2=c=>{ fxGapless(c); const base=fxRoarTime(c), pre=rtPre(c), H=1580, {tx,ty,th,tw}=c, R0=Math.max(tw,th)*.62, GD='#e8b030', GL='#ffe68a', BL='#5a8aff', CW='#bfe0ff', DK='#0a1450', WH='#fff';
  const ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
  const gears=Array.from({length:4},(_,i)=>({a:i*1.57+.4,r:4+(i%2)*2,d:i*.6}));
  const sp=Array.from({length:18},()=>({a:c.rnd(0,6.28),r:c.rnd(.3,1.1),d:c.rnd(0,600)}));
  const roman=['XII','III','VI','IX'];
  return t=>{ if(t<H-20) pre(t); else base(Math.min(t,2700));   /* 命中前换成新的蓄力和光束，命中后接原来的爆炸 */
    c.once(H,t,()=>RtFxQuake(c,9,520)); c.once(H+420,t,()=>RtFxQuake(c,6,420)); c.once(H+900,t,()=>RtFxQuake(c,4,360));
    if(t<H||t>3450) return;
    const q=ph(t,H,3450), grow=Math.min(1,(t-H)/260), al=t<3050?1:1-ph(t,3050,3450), R=R0*grow*(1+Math.sin(t/90)*.02);
    c.g.globalAlpha=al;
    /* 大钟面：两圈金环 + 12 个刻度 + 罗马数字位置的亮块 */
    c.ring(tx,ty,R+2,3,DK,1); c.ring(tx,ty,R,2,GD,1); c.ring(tx,ty,R*.82,1,GL,1);
    for(let i=0;i<12;i++){ const a=i/12*6.283-1.57, L=i%3?R*.1:R*.18; c.line(tx+Math.cos(a)*(R-L),ty+Math.sin(a)*(R-L),tx+Math.cos(a)*R*.97,ty+Math.sin(a)*R*.97,i%3?1:3,i%3?GL:WH); }
    roman.forEach((_,i)=>{ const a=i*1.57-1.57; c.rect(tx+Math.cos(a)*R*.68-2,ty+Math.sin(a)*R*.68-3,4,6,GD); c.rect(tx+Math.cos(a)*R*.68-1,ty+Math.sin(a)*R*.68-2,2,4,GL); });
    /* 指针：先疯狂倒转，后面越转越慢 */
    const spin=-(1-Math.pow(1-q,2.2))*40, hm=spin*.08-1.57, mm=spin-1.57;
    c.line(tx,ty,tx+Math.cos(hm)*R*.45,ty+Math.sin(hm)*R*.45,4,DK); c.line(tx,ty,tx+Math.cos(hm)*R*.45,ty+Math.sin(hm)*R*.45,2,GL);
    c.line(tx,ty,tx+Math.cos(mm)*R*.72,ty+Math.sin(mm)*R*.72,3,DK); c.line(tx,ty,tx+Math.cos(mm)*R*.72,ty+Math.sin(mm)*R*.72,1,WH); c.disc(tx,ty,3,GD); c.disc(tx,ty,1.5,WH);
    /* 齿轮绕着钟转 */
    gears.forEach(g0=>{ const a=g0.a-t/700; fxGear(c,tx+Math.cos(a)*R*1.18,ty+Math.sin(a)*R*1.05,g0.r*grow,t/120*(g0.d+1),GD,'#5a3a10'); });
    /* 时空波纹：蓝色圆环一圈圈往外扩 */
    for(let k=0;k<3;k++){ const qq=((t-H)/700+k/3)%1; c.g.globalAlpha=al*(1-qq); c.ring(tx,ty,R*(1+qq*.8),2,k%2?BL:CW,.55); }
    c.g.globalAlpha=al;
    sp.forEach(s=>{ const qq=ph(t,H+s.d,H+s.d+900); if(qq>0&&qq<1&&Math.floor(t/80)%2) c.star(tx+Math.cos(s.a)*R*s.r*(1+qq*.4),ty+Math.sin(s.a)*R*s.r*.8-qq*8,qq<.5?2:1,qq<.5?GL:CW); });
    c.g.globalAlpha=1; }; };
const fxSpacial2=c=>{ fxGapless(c); const base=fxSpacial(c), H=1240, {tx,ty,th,tw,ux,uy,nx,ny}=c, R0=Math.max(tw,th)*.6, P0='#2a0a60', P1='#b040ff', P2='#e0a8ff', MG='#ff7aff', PD='#0a0030', WH='#fff';
  const ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
  const gem=(x,y,a,b,ang,C)=>{ const ca=Math.cos(ang), sa=Math.sin(ang), m=Math.ceil(Math.max(a,b)); for(let yy=-m;yy<=m;yy++) for(let xx=-m;xx<=m;xx++){ const u=xx*ca+yy*sa, v=-xx*sa+yy*ca, d=Math.abs(u)/a+Math.abs(v)/b; if(d>1) continue; c.rect(Math.round(x)+xx,Math.round(y)+yy,1,1,d>.7?C[0]:v<0?C[2]:C[1]); } };
  const VC=[MG,PD,'#3a1470'];
  const shards=Array.from({length:14},()=>{ const a=c.rnd(0,6.28), v=c.rnd(.6,1.8); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8,s:c.rnd(3,6),ang:c.rnd(0,6.28),sp:c.rnd(-.06,.06),d:c.rnd(0,300)}; });
  const gal=Array.from({length:3},(_,i)=>({ox:(i-1)*tw*.7,oy:-th*(.45+(i%2)*.2),r:c.rnd(5,8),d:i*200}));
  const spiral=(x,y,R,a0,al,arms)=>{ c.g.globalAlpha=al; for(let k=0;k<arms;k++) for(let i=0;i<40;i++){ const q=i/40, a=a0+k*6.283/arms+q*4.2, r=R*q; c.px(x+Math.cos(a)*r,y+Math.sin(a)*r*.6,q<.3?3:2,q<.25?WH:q<.5?P2:q<.8?P1:'#5a20b0'); } c.disc(x,y,Math.max(1,R*.12),WH); c.g.globalAlpha=1; };   /* 星系旋涡 */
  const slash=(p,al)=>{ c.g.globalAlpha=al; const n=24, W=R0*1.3; for(let pass=0;pass<3;pass++) for(let i=0;i<n;i++){ const q=i/n; if(q>p) break; const q2=(i+1)/n, f=s=>[tx+W*(s-.5)*1.4, ty+W*(.5-s)*.9+Math.sin(s*3.14)*W*.18], [x0,y0]=f(q), [x1,y1]=f(q2), w=Math.max(1,Math.round(Math.sin(q*3.14)*9)); c.line(x0,y0,x1,y1,pass===0?w+2:pass===1?w:Math.max(1,w-4),pass===0?PD:pass===1?MG:WH); } c.g.globalAlpha=1; };   /* 第二道斩光，从左下往右上，跟原来那道交叉 */
  return t=>{ base(Math.min(t,2500));
    c.once(H,t,()=>RtFxQuake(c,9,520)); c.once(H+460,t,()=>RtFxQuake(c,7,440)); c.once(H+950,t,()=>RtFxQuake(c,4,360));
    if(t<H||t>3150) return;
    const grow=Math.min(1,(t-H)/240), al=t<2800?1:1-ph(t,2800,3150), R=R0*grow*(t<2600?1:1-ph(t,2600,3150)*.6);
    /* 对手身上张开的亚空间裂缝：深紫椭圆 + 里面转着的星系 */
    c.g.globalAlpha=al*.9; for(let yy=-R;yy<=R;yy+=1){ const w=Math.sqrt(Math.max(0,R*R-yy*yy))*.55; c.rect(tx-w,ty+yy,w*2,1,yy%3?PD:'#1a0a40'); } c.g.globalAlpha=1;
    c.g.globalAlpha=al; for(let k=0;k<2;k++){ for(let i=0;i<48;i++){ const a=i/48*6.283; c.px(tx+Math.cos(a)*R*.55*(1+k*.12),ty+Math.sin(a)*R*(1+k*.12),k?2:3,k?P2:P1); } } c.g.globalAlpha=1;
    spiral(tx,ty,R*.5,-t/220,al,3);
    if(t>=H+460&&t<H+1100) slash(ph(t,H+460,H+700),t<H+900?1:1-ph(t,H+900,H+1100));
    shards.forEach(s=>{ const k=(t-H-s.d)/80; if(k<0) return; const fade=t<2800?1:1-ph(t,2800,3150); c.g.globalAlpha=fade; gem(tx+s.vx*k*4,ty+s.vy*k*4,s.s*1.3,s.s*.75,s.ang+s.sp*k*10,VC); c.g.globalAlpha=1; });   /* 虚空碎片往外飘 */
    gal.forEach(g0=>{ const qq=ph(t,H+300+g0.d,3150); if(qq>0&&qq<1) spiral(tx+g0.ox,ty+g0.oy,g0.r,t/180,Math.sin(qq*3.14),2); });   /* 远处几个小星系 */
  }; };
FXF[459]=(h,f,t)=>fxRun(h,f,t,3450,fxRoarTime2); FXDUR[459]={hit:1580,total:3550};   /* 时光咆哮（像素优化版，命中后拉长） */
/* 时光咆哮（Kris 2026-10-29 照总表重做，蓝紫色）：① 从身体深处唤醒时间之力：蓝色时间能量绕身、小时钟和沙漏绕着转、碎石浮起 → ② 震天咆哮、扭曲时空：
   画面暗成蓝紫色，几个刻着罗马数字的大钟面浮现、指针飞转，一圈圈扭曲的时空波纹往外扩 → ③ 扭曲的时间化为咆哮：一道蓝白光束穿过一圈圈光环和钟面冲向对手
   → ④ 命中：钟面把对手困住、指针狂转、紫色电光、碎石炸飞、连震 → ⑤ 时间凝固：对手身上一层蓝色时间残影慢慢散去（不留烟尘） */
const RTC=['#0a0f3a','#2a3ad8','#5a8aff','#a8c8ff','#ffffff'], RTP='#9a5aff';
const fxClockFace=(c,x,y,R,a,al,big)=>{ if(R<3) return; const g=c.g, K=c.K; g.globalAlpha=al; c.ring(x,y,R+1,2,RTC[1],1); c.ring(x,y,R,2,RTC[3],1); c.ring(x,y,R*.8,1,RTC[2],1);
  for(let i=0;i<12;i++){ const q=i/12*6.283-1.571, l=i%3?R*.08:R*.16; c.line(x+Math.cos(q)*(R*.86-l),y+Math.sin(q)*(R*.86-l),x+Math.cos(q)*R*.86,y+Math.sin(q)*R*.86,i%3?1:2,RTC[4]); }
  if(big&&R>14){ g.font=`bold ${Math.max(6,Math.round(R*.2*K))}px serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillStyle=RTC[3]; [['XII',-1.571],['III',0],['VI',1.571],['IX',3.1416]].forEach(([s,q])=>g.fillText(s,Math.round((x+Math.cos(q)*R*.64)*K),Math.round((y+Math.sin(q)*R*.64)*K))); }
  c.line(x,y,x+Math.cos(a)*R*.7,y+Math.sin(a)*R*.7,2,RTC[4]); c.line(x,y,x+Math.cos(a/12)*R*.45,y+Math.sin(a/12)*R*.45,2,RTC[3]); c.disc(x,y,Math.max(1,R*.07),RTC[4]); g.globalAlpha=1; };
const fxHourglass=(c,x,y,s,al)=>{ c.g.globalAlpha=al; c.rect(x-s,y-s*1.3,s*2,1,RTC[3]); c.rect(x-s,y+s*1.3,s*2,1,RTC[3]); for(let k=0;k<s*1.2;k++){ const w=Math.max(1,(s-k*s/(s*1.2))*1.6); c.rect(x-w/2,y-s*1.2+k,w,1,k<s*.5?RTC[2]:RTC[1]); c.rect(x-w/2,y+s*1.2-k,w,1,k<s*.6?RTC[3]:RTC[1]); } c.g.globalAlpha=1; };
const fxRoarTime3=c=>{ let X=null; fxBeam8({pal:RTC,bit:(x0,x,y,s,ang)=>x0.gem(x,y,s*1.1,s*.85,ang,ROCK),beam:()=>{},after:x=>{ X=x; return null; }})(c);
  const {fx,fy,tx,ty,th,tw,ux,uy,nx,ny,L,g,cw,ch,K}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p), W=cw/K, Hh=ch/K, H=1580, mx=fx+ux*6, my=fy+uy*6;
  const rocks=Array.from({length:10},()=>({x:rn(-30,30),y:rn(0,18),s:rn(2.5,5),d:rn(0,400),a:rn(0,6.28)})), rk=fxRocksUp(X), me=fxSelfSprite({...c,tx:fx}), R0=Math.max(tw,th)*.55;
  X.knock(H+40,760,'translateY(-18%) rotate(-7deg)','translateY(-10%) rotate(5deg)');
  setTimeout(()=>{ try{ X.tgt&&X.tgt.animate&&X.tgt.animate([{filter:'none'},{filter:'grayscale(.6) brightness(.8) hue-rotate(200deg) saturate(2)'},{filter:'grayscale(.6) brightness(.8) hue-rotate(200deg) saturate(2)',offset:.7},{filter:'none'}],{duration:1300}); }catch(e){} },H+200);   /* 时间凝固：对手变成蓝色定格 */
  return t=>{ const out=t<2900?1:1-ph(t,2900,3350); if(out<=0) return;
    /* 画面暗成蓝紫色 */
    const dim=Math.min(ph(t,300,800),out); g.globalAlpha=.32*dim; g.fillStyle='#0a0f3a'; g.fillRect(0,0,cw,ch); g.globalAlpha=.12*dim; g.fillStyle=RTP; g.fillRect(0,0,cw,ch); g.globalAlpha=1;
    /* ① 积蓄时间之力 */
    if(t<1300){ const p=ph(t,0,700), al=t<1100?1:1-ph(t,1100,1300); for(let k=0;k<2;k++) fxArcP(c,fx,fy,22+k*8,.7,t/90+k*3.1,2.2,3,p*al,RTC);
      for(let i=0;i<4;i++){ const a=t/400+i*1.571, x=fx+Math.cos(a)*30, y=fy-4+Math.sin(a)*12; if(i%2) fxClockFace(c,x,y,5+p*2,t/60+i,p*al,false); else fxHourglass(c,x,y,3,p*al); }
      rocks.forEach(r=>{ const q=ph(t,r.d,r.d+700); if(q>0) X.gem(fx+r.x,fy+20+r.y-q*26,r.s,r.s*.8,r.a+q,ROCK); });
      fxBallP(c,mx,my,2+p*6,RTC); }
    /* ② 扭曲时空：大钟面浮现、波纹扩散 */
    if(t>=500&&t<2900){ const p=es(ph(t,500,1000)), al=(t<2500?1:1-ph(t,2500,2900))*out, spin=t/(t<H?25:12);
      [[fx-ux*16,fy-22,R0*.7],[fx+(tx-fx)*.5+nx*20,fy+(ty-fy)*.5-26,R0*.75],[tx+ux*8,ty-8,R0*.95]].forEach(([x,y,R],i)=>{ const q=ph(t,500+i*140,900+i*140); if(q>0) fxClockFace(c,x,y,R*es(q),spin*(i%2?-1:1),al*.55*q,true); });
      for(let k=0;k<4;k++){ const q=((t-500)/900+k*.25)%1; c.g.globalAlpha=(1-q)*.6*al; c.ring(fx,fy,8+q*W*.35,1,k%2?RTC[2]:RTP,.6+.15*Math.sin(t/120+k)); c.g.globalAlpha=1; } }
    /* ③ 时光咆哮：光束穿过光环 */
    if(t>=1100&&t<2450){ const p=es(ph(t,1100,H)), len=L*p, tail=L*es(ph(t,2250,2450)), w=t<2250?1:1-ph(t,2250,2450);
      for(const [ww,col] of [[16,RTC[0]],[13,RTP],[10,RTC[1]],[7,RTC[2]],[4,RTC[3]],[2,RTC[4]]]) c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,Math.max(1,ww*w+(Math.random()<.5?0:1)),col);
      for(let k=0;k<5;k++){ const d=tail+((t/1.4+k*L/5)%Math.max(1,len-tail)), R=6+d/L*10; c.g.globalAlpha=.8*w; for(let i=0;i<24;i++){ const a=i/24*6.283, o=Math.cos(a)*R, z=Math.sin(a)*R*.3; c.px(fx+ux*(d+z)+nx*o,fy+uy*(d+z)+ny*o,2,i%2?RTC[3]:RTC[4]); } c.g.globalAlpha=1; }
      for(let i=0;i<3;i++){ const d=rn(tail,len); fxBoltP(c,fx+ux*d+nx*rn(-14,14),fy+uy*d+ny*rn(-14,14),fx+ux*(d+14)+nx*rn(-20,20),fy+uy*(d+14)+ny*rn(-20,20),3,4,1,[RTC[0],RTP,'#e0c8ff','#fff']); } }
    /* ④ 命中：钟面困住对手、紫色电光、碎石、连震 */
    if(t>=H){ c.once(H,t,()=>{ c.shake(); RtFxQuake(c,11,560); setTimeout(()=>RtFxQuake(c,7,440),360); setTimeout(()=>RtFxQuake(c,4,320),720); });
      const p=ph(t,H,H+260); if(p<1){ const R=(8+p*th*.8); c.g.globalAlpha=1-p*.5; c.disc(tx,ty,R+2,RTC[0]); c.disc(tx,ty,R,RTC[1]); c.disc(tx,ty,R*.7,RTC[2]); c.disc(tx,ty,R*.4,RTC[3]); c.disc(tx,ty,R*.18,RTC[4]); c.g.globalAlpha=1; }
      rk(t,H); fxGroundRing(X,t,H,650,[RTC[0],RTC[1],RTC[2],RTC[3],RTC[4]]);
      if(t<2800){ const al=(t<2450?1:1-ph(t,2450,2800))*out; fxClockFace(c,tx,ty,R0*(1+.05*Math.sin(t/80)),t/10,al,true); fxClockFace(c,tx,ty,R0*.55,-t/14,al*.7,false);
        if(Math.floor(t/90)%2===0) for(let k=0;k<2;k++){ const a=rn(0,6.28); fxBoltP(c,tx+Math.cos(a)*R0*1.1,ty+Math.sin(a)*R0*.9,tx+rn(-6,6),ty+rn(-6,6),4,5,1,[RTC[0],RTP,'#e0c8ff','#fff']); } } }
    /* ⑤ 时间残影慢慢散去 */
    if(t>=2300) for(let i=0;i<4;i++) if(Math.random()<.5*out) X.star(tx+rn(-tw*.6,tw*.6),ty+rn(-th*.6,th*.3),2,Math.random()<.5?RTC[3]:'#d8c0ff'); }; };
FXF[459]=(h,f,t)=>fxRun(h,f,t,3400,fxRoarTime3); FXDUR[459]={hit:1620,total:3500};   /* 时光咆哮（照总表重做，蓝紫色） */

FXF[460]=(h,f,t)=>fxRun(h,f,t,3150,fxSpacial2); FXDUR[460]={hit:1240,total:3250};    /* 亚空裂斩（像素优化版，命中后拉长） */
/* 名字里带「爪」的招式都用爪痕特效，按属性换颜色 */
const TCOL={火:['#5a1a10','#ff8a3a','#ffd34a'],水:['#14306e','#4fa8ff','#bfe0ff'],草:['#1d4f26','#6cc24a','#d0f08a'],电:['#8a6a00','#ffd800','#fff6a0'],冰:['#2a6fb0','#9fe8ff','#fff'],格斗:['#5a2e12','#f2b27a','#ffd34a'],毒:['#3a1355','#b45ee0','#f0c8ff'],地面:['#5a3a1a','#c89a5a','#f0d8a8'],飞行:['#2a5a9a','#bfe0ff','#fff'],超能力:['#5a1a60','#ff7ad0','#ffd8f4'],虫:['#3a5010','#a8d84a','#e8f08a'],岩石:['#3a2c24','#b9a890','#e0d8c8'],幽灵:['#2a1650','#9a66e0','#d9b8ff'],龙:['#161c5a','#3ad1c0','#d8ccff'],恶:['#14091f','#7a5aaa','#c8b0e8'],钢:['#3a4048','#d8dde6','#ffe27a'],妖精:['#7a2a6a','#ff8fd0','#fff0fa'],一般:['#3a3f4a','#c8ccd8','#ffffff']};
Object.keys(MV).forEach(id=>{ if(MV[id][2]>0&&MV[id][0].includes('爪')&&!FXF[id]){ const col=TCOL[MV[id][1]]||TCOL.一般; FXF[id]=(h,f,t)=>fxRun(h,f,t,1100,fxClawT(col[0],col[1],col[2])); FXDUR[id]={hit:300,total:1100}; } });
/* 名字里带「拳」的招式都用拳头特效，按属性换拳头的颜色 */
Object.keys(MV).forEach(id=>{ if(MV[id][2]>0&&MV[id][0].includes('拳')&&!FXF[id]){ const ty=MV[id][1], col={火:['#ff9a3a','#c4521c','#ffb02e'],冰:['#c4f0ff','#6fb4d8','#9fe8ff'],电:['#ffe96a','#c9a400','#fff6a0'],钢:['#cfd5df','#7f8896','#ffffff'],格斗:['#f2b27a','#c47a3c','#ffd34a']}[ty]||['#f2b27a','#c47a3c','#ffd34a']; FXF[id]=(h,f,t)=>fxRun(h,f,t,1300,fxFistT(col[0],col[1],col[2])); FXDUR[id]={hit:340,total:1300}; } });
/* 火焰拳（重做，按 Kris 给的 8 格参考图）：① 准备 ② 蓄力聚炎 ③ 挥拳前摇 ④ 快速出拳（速度线）⑤ 拳身前进（火焰拖尾）⑥ 命中爆炸 ⑦ 余焰 ⑧ 消散（不留烟尘）。命中在特效开始后 1030ms */
const fxHuoYanQuan=c=>{ fxGapless(c); const {fx,fy,tx,ty,ux,uy,nx,ny,th,tw,g}=c, D='#7a1a10', RD='#e5471b', OR='#ff8a2a', YL='#ffd34a', WH='#fff6c8', SM=['#3d3550','#5a506e','#7a708c'];
  const ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p), rn=c.rnd;
  const bx=fx-ux*8, by=fy-uy*8, hx=tx-ux*4, hy=ty-uy*4;   /* bx,by：前摇时拳头往后拉到的位置；hx,hy：命中点（对手身体前缘） */
  const ball=(x,y,r)=>{ c.disc(x,y,r+1,D); c.disc(x,y,r,RD); c.disc(x,y,Math.max(1,r*.74),OR); c.disc(x,y,Math.max(1,r*.45),YL); if(r>5) c.disc(x,y,Math.max(1,r*.2),WH); for(let i=0;i<Math.round(r*.8);i++){ const a=rn(0,6.28), d=r+rn(0,3); c.px(x+Math.cos(a)*d,y+Math.sin(a)*d*.9-rn(0,3),2,Math.random()<.5?OR:YL); } };
  /* 拳头：深色描边的圆角方块，上面四个指节 + 拇指，亮色打底，一眼能认出是拳 */
  const fist=(x,y,s)=>{ const r=(dx,dy,w,h,col)=>c.rect(x+dx*s,y+dy*s,w*s,h*s,col);
    r(-7,-6,14,12,D); r(-6,-5,12,10,OR); r(-6,-5,12,3,YL); r(-5,-5,10,1,WH); r(-6,2,12,3,RD);
    for(let i=0;i<3;i++) r(-3+i*3,-5,1,6,D); r(-6,-1,12,1,D); r(-7,0,4,4,D); r(-6,1,2,2,YL); };
  const flame=(x,y,h,w,t,sd)=>{ for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(w*(1-q*.85))), sw=Math.sin(t/90+sd+k*.5)*(1.2+q*2.6); c.rect(x-(ww+2)/2+sw,y-k-1,ww+2,3,D); }
    for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(w*(1-q*.85))), sw=Math.sin(t/90+sd+k*.5)*(1.2+q*2.6); c.rect(x-ww/2+sw,y-k,ww,2,q>.7?RD:q>.4?OR:q>.15?YL:WH); } };
  /* 烟：灰紫色的实心团，靠整体透明度淡出（不再用棋盘点阵，避免变成格子或横条） */
  const gd=(x,y,r,col)=>{ r=Math.max(1,Math.round(r)); const cx=Math.round(x), cy=Math.round(y), K=c.K; g.fillStyle=col; for(let yy=-r;yy<=r;yy++){ const w=Math.floor(Math.sqrt(r*r-yy*yy)), y0=Math.round((cy+yy)*K), y1=Math.round((cy+yy+1)*K), x0=Math.round((cx-w)*K), x1=Math.round((cx+w+1)*K); g.fillRect(x0,y0,x1-x0,Math.max(1,y1-y0)); } };   /* 逐行无缝的圆盘，行与行之间不留缝 */
  const puff=(x,y,r,col,a)=>{ g.globalAlpha=Math.max(0,Math.min(1,a)); gd(x,y,r+1,SM[0]); gd(x,y,r,col); gd(x-r*.3,y-r*.3,Math.max(1,r*.5),SM[2]); g.globalAlpha=1; };
  const gather=Array.from({length:16},()=>({a:rn(0,6.28),r:rn(20,34),d:rn(0,150)}));
  const sparks=Array.from({length:22},()=>{ const a=rn(0,6.28), v=rn(.8,2.6); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-.5,m:rn(5,10)}; });
  const flames=Array.from({length:7},(_,i)=>({ox:(i-3)*Math.max(4,tw*.11)+rn(-2,2),oy:rn(-th*.12,th*.28),h:rn(Math.max(14,th*.3),Math.max(22,th*.5)),w:rn(6,10),sd:rn(0,6),d:rn(0,150)}));
  const puffs=Array.from({length:9},()=>({ox:rn(-tw*.35,tw*.35),oy:rn(-th*.05,th*.3),r:rn(5,9),d:rn(0,200),c:SM[Math.floor(Math.random()*2)]}));
  return t=>{
    let X=fx, Y=fy;
    if(t>=560&&t<760){ const e=es(ph(t,560,760)); X=fx+(bx-fx)*e; Y=fy+(by-fy)*e; }
    else if(t>=760){ const e=ph(t,760,1030), s=e<.55?es(e/.55)*.5:.5+(e-.55)/.45*.5; X=bx+(hx-bx)*Math.min(1,s); Y=by+(hy-by)*Math.min(1,s); if(t>=1030){ X=hx; Y=hy; } }
    /* ① 准备（0–160）：拳头上冒起一小团火 */
    if(t<160){ ball(fx,fy,3+t/160*3); }
    /* ② 蓄力聚炎（160–560）：火星从四周旋转着往拳头聚，火团越来越大，后半段拳头露出来 */
    if(t>=160&&t<560){ const p=ph(t,160,560); ball(fx,fy,6+p*7+(Math.random()<.5?0:1));
      gather.forEach(q0=>{ const q=ph(t,160+q0.d,520); if(q<=0||q>=1) return; const d=q0.r*(1-q); c.px(fx+Math.cos(q0.a+q*1.8)*d*1.2,fy+Math.sin(q0.a+q*1.8)*d*.9,2,Math.random()<.18?WH:Math.random()<.5?YL:OR); });
      if(p>.6) fist(fx,fy,1.15); }
    /* ③ 挥拳前摇（560–760）：拳头往后拉，身后划出一道弧形火焰 */
    if(t>=560&&t<760){ const p=ph(t,560,760);
      for(let i=0;i<20;i++){ const a=-2.0+i/20*(.4+p*2.4), rr=14+(i%2)*2, w=Math.max(2,Math.round(6-i/20*3)), ax=X-ux*4+ux*Math.cos(a)*rr*.9+nx*Math.sin(a)*rr*.8, ay=Y-uy*4+uy*Math.cos(a)*rr*.9+ny*Math.sin(a)*rr*.8;
        c.px(ax,ay,w+2,D); c.px(ax,ay,w,i<7?RD:i<14?OR:YL); }
      ball(X,Y,11); fist(X,Y,1.3); }
    /* ④⑤ 快速出拳 + 拳身前进（760–1030）：拳头拖着火焰冲过去，两侧速度线 */
    if(t>=760&&t<1030){ const p=ph(t,760,1030);
      for(let i=-4;i<=4;i++){ const o=i*3.2+rn(-1,1), len=rn(24,52)*(.4+p), sx=X-ux*6+nx*o, sy=Y-uy*6+ny*o; c.line(sx,sy,sx-ux*len,sy-uy*len,Math.abs(i)<2?3:2,Math.abs(i)%2?OR:i===0?WH:YL); }
      c.line(bx,by,X,Y,13,D); c.line(bx,by,X,Y,11,RD); c.line(bx,by,X,Y,7,OR); c.line(bx,by,X,Y,3,YL);
      for(let i=0;i<10;i++){ const d=rn(0,1), o=rn(-8,8); c.px(bx+(X-bx)*d+nx*o,by+(Y-by)*d+ny*o,2,Math.random()<.5?OR:YL); }
      ball(X,Y,13); fist(X,Y,1.4); }
    /* ⑥ 命中（1030–1230）：星形爆炸，拳头还在中心，火星四溅 */
    if(t>=1030){ c.once(1030,t,()=>c.shake());
      const p=ph(t,1030,1230), n=12;
      if(p<1){ const len0=i=>(i%2?34:21)*(.45+.75*Math.min(1,p*1.6))*(1-p*.35);
        for(let pass=0;pass<2;pass++) for(let i=0;i<n;i++){ const a=i/n*6.283+.2, len=len0(i); for(let d=0;d<=len;d+=2){ const q=d/len, w=Math.max(1,Math.round(5*(1-q))); c.px(hx+Math.cos(a)*d,hy+Math.sin(a)*d*.9,pass?w:w+2,pass?(q<.35?YL:q<.7?OR:RD):D); } }
        const k=1-p*.5; c.disc(hx,hy,13*k,D); c.disc(hx,hy,11*k,OR); c.disc(hx,hy,8*k,YL); c.disc(hx,hy,4*k,WH);
        if(p<.6) fist(hx,hy,1.5); }
      sparks.forEach(s=>{ const k=(t-1030)/80; if(k<s.m) c.px(hx+s.vx*k*4,hy+s.vy*k*4+k*k*.18,k<s.m*.5?3:2,k<s.m*.3?WH:k<s.m*.65?YL:OR); }); }
    /* ⑦ 余焰（1230–1900）：对手身上留着几簇火苗，火星往上飘 */
    if(t>=1230&&t<2000){ const fade=t<1700?1-ph(t,1230,1700)*.35:.65*(1-ph(t,1700,1900));
      flames.forEach(f=>{ if(t<1230+f.d) return; const h=Math.max(0,Math.round(f.h*fade)); if(h>2) flame(tx+f.ox,ty+f.oy,h,f.w*fade+1,t,f.sd); });
      if(t<1700){ for(let i=0;i<3;i++) c.px(tx+rn(-tw*.35,tw*.35),ty-rn(0,th*.45)-(t-1230)/40,2,Math.random()<.5?YL:OR); const gl=3.5*(1-ph(t,1230,1700)); if(gl>.8) ball(hx,hy,gl); } }
    /* ⑧ 特效消散（1500–2100）：不留烟尘，只剩几点火星慢慢熄掉 */
    if(t>=1500){ if(t<1950&&Math.random()<.5) c.px(tx+rn(-tw*.35,tw*.35),ty-rn(0,th*.4),2,Math.random()<.5?OR:RD); }
  }; };
FXF[7]=(h,f,t)=>fxRun(h,f,t,2150,fxHuoYanQuan); FXDUR[7]={hit:1210,total:2300};   /* 火焰拳 */
/* 雷电拳（闪电拳，按 Kris 给的 8 格参考图）：① 准备 ② 蓄力聚电（四周窜起电弧）③ 挥拳前摇（身后速度线、拳头发亮）④ 快速出拳（闪电拖尾）⑤ 命中（星形电爆 + 放射闪电）⑥ 余电（对手身上电弧乱窜）⑦ 电流残留（零星小电火花）⑧ 消散（只剩星光，不留烟尘）。命中在特效开始后 960ms */
const fxLeiDianQuan=c=>{ fxGapless(c); const {fx,fy,tx,ty,ux,uy,nx,ny,th,tw,g}=c, DK='#5a4400', AM='#c9a400', YL='#ffe14a', LY='#fff6a0', WH='#ffffff', SM=['#8a8692','#aca8b2','#d2ced6'];
  const ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p), rn=c.rnd;
  const bx=fx-ux*7, by=fy-uy*7, hx=tx-ux*4, hy=ty-uy*4;
  /* 一道锯齿闪电：从 (x0,y0) 到 (x1,y1)，中间随机折几次；先画深色描边再画亮芯 */
  const bolt=(x0,y0,x1,y1,seg,amp,w)=>{ const pts=[[x0,y0]], dx=x1-x0, dy=y1-y0, L=Math.hypot(dx,dy)||1, px_=-dy/L, py_=dx/L;
    for(let i=1;i<seg;i++){ const q=i/seg, o=(i%2?1:-1)*rn(amp*.5,amp); pts.push([x0+dx*q+px_*o,y0+dy*q+py_*o]); } pts.push([x1,y1]);
    for(let i=0;i<pts.length-1;i++) c.line(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w+2,AM);
    for(let i=0;i<pts.length-1;i++) c.line(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w,i%2?YL:LY);
    if(w>2) for(let i=0;i<pts.length-1;i++) c.line(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],1,WH); };
  const glow=(x,y,r)=>{ c.disc(x,y,r+1,AM); c.disc(x,y,r,YL); c.disc(x,y,Math.max(1,r*.6),LY); c.disc(x,y,Math.max(1,r*.3),WH); };
  const fist=(x,y,s)=>{ const r=(dx,dy,w,h,col)=>c.rect(x+dx*s,y+dy*s,w*s,h*s,col);
    r(-7,-6,14,12,DK); r(-6,-5,12,10,YL); r(-6,-5,12,3,LY); r(-5,-5,10,1,WH); r(-6,2,12,3,AM);
    for(let i=0;i<3;i++) r(-3+i*3,-5,1,6,DK); r(-6,-1,12,1,DK); r(-7,0,4,4,DK); r(-6,1,2,2,LY); };
  const spark=(x,y,r,col)=>{ c.rect(x-r,y,r*2+1,1,col); c.rect(x,y-r,1,r*2+1,col); c.px(x,y,2,WH); };
  const gd=(x,y,r,col)=>{ r=Math.max(1,Math.round(r)); const cx=Math.round(x), cy=Math.round(y), K=c.K; g.fillStyle=col; for(let yy=-r;yy<=r;yy++){ const w=Math.floor(Math.sqrt(r*r-yy*yy)), y0=Math.round((cy+yy)*K), y1=Math.round((cy+yy+1)*K), x0=Math.round((cx-w)*K), x1=Math.round((cx+w+1)*K); g.fillRect(x0,y0,x1-x0,Math.max(1,y1-y0)); } };
  const puff=(x,y,r,col,a)=>{ g.globalAlpha=Math.max(0,Math.min(1,a)); gd(x,y,r+1,SM[0]); gd(x,y,r,col); gd(x-r*.3,y-r*.3,Math.max(1,r*.5),SM[2]); g.globalAlpha=1; };
  const puffs=Array.from({length:9},()=>({ox:rn(-tw*.4,tw*.4),oy:rn(0,th*.32),r:rn(3,6),d:rn(0,200),c:SM[Math.floor(Math.random()*2)]}));
  const stars=Array.from({length:6},()=>({ox:rn(-tw*.45,tw*.45),oy:rn(-th*.45,-th*.05),d:rn(0,350)}));
  return t=>{
    let X=fx, Y=fy;
    if(t>=520&&t<720){ const e=es(ph(t,520,720)); X=fx+(bx-fx)*e; Y=fy+(by-fy)*e; }
    else if(t>=720){ const e=ph(t,720,960), s=e*e; X=bx+(hx-bx)*Math.min(1,s); Y=by+(hy-by)*Math.min(1,s); if(t>=960){ X=hx; Y=hy; } }
    /* ① 准备（0–140）：拳头上亮起一点电光 */
    if(t<140){ glow(fx,fy,2+t/140*2); }
    /* ② 蓄力聚电（140–520）：出招者四周窜起几道电弧（每 2 帧换一次形状），拳头的电光越来越亮 */
    if(t>=140&&t<520){ const p=ph(t,140,520); glow(fx,fy,4+p*5+(Math.random()<.5?0:1));
      const n=2+Math.floor(p*4); for(let i=0;i<n;i++){ const a=rn(0,6.28), r0=rn(10,16), r1=r0+rn(14,24); bolt(fx+Math.cos(a)*r0,fy+Math.sin(a)*r0*.9,fx+Math.cos(a)*r1,fy+Math.sin(a)*r1*.9,4,4,3); }
      if(p>.6) fist(fx,fy,1.1); }
    /* ③ 挥拳前摇（520–720）：拳头往后拉，身后一排黄色速度线，拳头外有电光 */
    if(t>=520&&t<720){ const p=ph(t,520,720);
      for(let i=-3;i<=3;i++){ const o=i*4+rn(-1,1), len=rn(18,34)*(.5+p), sx=X-ux*8+nx*o, sy=Y-uy*8+ny*o; c.line(sx,sy,sx-ux*len,sy-uy*len,2,Math.abs(i)%2?AM:YL); }
      glow(X,Y,9); fist(X,Y,1.25); if(Math.random()<.7) bolt(X+nx*8,Y+ny*8,X+nx*16-ux*6,Y+ny*16-uy*6,3,2,2); }
    /* ④ 快速出拳（720–960）：拳头冲过去，后面拖着两三道并行的长闪电 */
    if(t>=720&&t<960){ const p=ph(t,720,960);
      for(let k=-1;k<=1;k++){ const o=k*6; bolt(bx+nx*o-ux*10,by+ny*o-uy*10,X+nx*o*.4,Y+ny*o*.4,7,4,k===0?3:2); }
      for(let i=-3;i<=3;i++){ const o=i*4.5+rn(-1,1), len=rn(20,44)*(.4+p), sx=X-ux*8+nx*o, sy=Y-uy*8+ny*o; c.line(sx,sy,sx-ux*len,sy-uy*len,i===0?3:2,i===0?WH:i%2?AM:YL); }
      glow(X,Y,11); fist(X,Y,1.35); }
    /* ⑤ 命中（960–1180）：白芯星形电爆，十几道闪电往外放射 */
    if(t>=960){ c.once(960,t,()=>c.shake());
      const p=ph(t,960,1180);
      if(p<1){ const k=1-p*.45, n=12;
        if(p<.8) for(let i=0;i<7;i++){ const a=rn(0,6.28), r1=rn(26,44)*k; bolt(hx,hy,hx+Math.cos(a)*r1,hy+Math.sin(a)*r1*.85,5,5,3); }
        if(p<.3) fist(hx-ux*6,hy-uy*6,1.3);   /* 拳头只在命中一瞬间露出，然后被白光吞掉 */
        for(let i=0;i<n;i++){ const a=i/n*6.283+.15, len=(i%2?30:17)*(.5+.7*Math.min(1,p*1.8))*k; for(let pass=0;pass<2;pass++) for(let d=0;d<=len;d+=2){ const q=d/len, w=Math.max(1,Math.round(5*(1-q))); c.px(hx+Math.cos(a)*d,hy+Math.sin(a)*d*.9,pass?w:w+2,pass?(q<.45?WH:LY):AM); } }
        glow(hx,hy,15*k); c.disc(hx,hy,8*k,WH); } }
    /* ⑥ 余电（1180–1600）：对手身上电弧乱窜，越来越少 */
    if(t>=1180&&t<1600){ const p=ph(t,1180,1600), n=Math.max(1,Math.round(6*(1-p)));
      for(let i=0;i<n;i++){ const x0=tx+rn(-tw*.4,tw*.4), y0=ty+rn(-th*.4,th*.3), a=rn(0,6.28), l=rn(10,20); bolt(x0,y0,x0+Math.cos(a)*l,y0+Math.sin(a)*l,4,4,3); }
      if(Math.random()<.6) spark(tx+rn(-tw*.4,tw*.4),ty+rn(-th*.45,th*.2),2,LY); }
    /* ⑦ 电流残留（1600–1900）：零星小电火花，脚边偶尔闪一下 */
    if(t>=1600&&t<1900){ const n=t<1750?3:2; for(let i=0;i<n;i++){ const x0=tx+rn(-tw*.4,tw*.4), y0=ty+rn(th*.05,th*.35); bolt(x0,y0,x0+rn(-8,8),y0-rn(7,13),3,3,2); }
      for(let i=0;i<2;i++) spark(tx+rn(-tw*.45,tw*.45),ty+rn(-th*.5,0),Math.random()<.5?2:1,Math.random()<.5?YL:LY); }
    /* ⑧ 特效消散（1700–2200）：不留烟尘，几颗星光一闪一闪 */
    if(t>=1700){ stars.forEach(s=>{ const q=ph(t,1700+s.d,2150); if(q<=0||q>=1) return; if(Math.floor(t/80)%2) spark(tx+s.ox,ty+s.oy-q*6,q<.5?2:1,q<.5?LY:YL); }); }
  }; };
FXF[9]=(h,f,t)=>fxRun(h,f,t,2250,fxLeiDianQuan); FXDUR[9]={hit:1140,total:2400};   /* 雷电拳（闪电拳） */
/* 拳类招式 8 格特效的共用骨架（Kris 2026-10-28，按冰冻拳 / 爆裂拳 / 暗影拳 / 彗星拳的参考图）：
   ① 准备 0–160 ② 聚能 160–560 ③ 挥拳前摇 560–760 ④ 快速出拳 760–1030 ⑤ 命中 1030–1230 ⑥⑦ 每招自己的后续 1230–1900 ⑧ 消散 1650–2200。命中在 1030ms */
/* 无缝格子：画布按非整数倍放大时，原来的 c.rect 会在相邻两行 / 两列之间漏一条缝（光球、晶片看起来像网点）；这里按「起点、终点各自取整」来画，格子正好接上。只在用到它的特效里替换 */
const fxGapless=c=>{ const K=c.K, R=Math.round; c.rect=(x,y,w,h,col)=>{ const x0=R(x*K), y0=R(y*K); c.g.fillStyle=col; c.g.fillRect(x0,y0,Math.max(1,R((x+w)*K)-x0),Math.max(1,R((y+h)*K)-y0)); }; return c; };
const fxPunch8=O=>c=>{ fxGapless(c); const {fx,fy,tx,ty,ux,uy,nx,ny,th,tw,g}=c, P=O.pal, rn=c.rnd;   /* P：[描边, 深, 主色, 亮, 白] */
  const ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p);
  const bx=fx-ux*8, by=fy-uy*8, hx=tx-ux*4, hy=ty-uy*4, K=c.K;
  const ball=(x,y,r)=>{ c.disc(x,y,r+1,P[0]); c.disc(x,y,r,P[1]); c.disc(x,y,Math.max(1,r*.74),P[2]); c.disc(x,y,Math.max(1,r*.45),P[3]); if(r>5) c.disc(x,y,Math.max(1,r*.2),P[4]); };
  const F=O.fist||[P[0],P[1],P[2],P[3],P[4]];
  const fist=(x,y,s)=>{ const r=(dx,dy,w,h,col)=>c.rect(x+dx*s,y+dy*s,w*s,h*s,col);
    r(-7,-6,14,12,F[0]); r(-6,-5,12,10,F[2]); r(-6,-5,12,3,F[3]); r(-5,-5,10,1,F[4]); r(-6,2,12,3,F[1]);
    for(let i=0;i<3;i++) r(-3+i*3,-5,1,6,F[0]); r(-6,-1,12,1,F[0]); r(-7,0,4,4,F[0]); r(-6,1,2,2,F[3]); };
  /* 晶片 / 碎石：按方向 ang 旋转的菱形，a 是长半轴、b 是短半轴；边缘深色、一侧高光 */
  const gem=(x,y,a,b,ang,C)=>{ const ca=Math.cos(ang), sa=Math.sin(ang), m=Math.ceil(Math.max(a,b));
    for(let yy=-m;yy<=m;yy++) for(let xx=-m;xx<=m;xx++){ const u=xx*ca+yy*sa, v=-xx*sa+yy*ca, d=Math.abs(u)/a+Math.abs(v)/b; if(d>1) continue; c.rect(Math.round(x)+xx,Math.round(y)+yy,1,1,d>.72?C[0]:v<0?(u>0?C[3]:C[2]):C[1]); } };
  const gd=(x,y,r,col)=>{ r=Math.max(1,Math.round(r)); const cx=Math.round(x), cy=Math.round(y); g.fillStyle=col; for(let yy=-r;yy<=r;yy++){ const w=Math.floor(Math.sqrt(r*r-yy*yy)), y0=Math.round((cy+yy)*K), y1=Math.round((cy+yy+1)*K), x0=Math.round((cx-w)*K), x1=Math.round((cx+w+1)*K); g.fillRect(x0,y0,x1-x0,Math.max(1,y1-y0)); } };
  const SM=O.smoke||['#888','#999','#aaa'], puff=(x,y,r,col,a)=>{ g.globalAlpha=Math.max(0,Math.min(1,a)); gd(x,y,r+1,SM[0]); gd(x,y,r,col); gd(x-r*.3,y-r*.3,Math.max(1,r*.5),SM[2]); g.globalAlpha=1; };
  const star=(x,y,r,col)=>{ c.rect(x-r,y,r*2+1,1,col); c.rect(x,y-r,1,r*2+1,col); c.px(x,y,2,P[4]); };
  const host=g.canvas.parentNode, tgt=(()=>{ if(typeof window.__fxFrom==='boolean'){ const e=host.querySelector(window.__fxFrom?'#bfoe':'#bme'); if(e) return e; } const h=host.getBoundingClientRect(); let best=null, bd=1e9; ['#bfoe','#bme'].forEach(s=>{ const e=host.querySelector(s); if(!e) return; const r=e.getBoundingClientRect(), d=Math.abs(r.left-h.left+r.width/2-tx*5); if(d<bd){ bd=d; best=e; } }); return best; })();
  const X={c,P,O,ph,es,rn,ball,fist,gem,puff,star,gd,tx,ty,th,tw,hx,hy,fx,fy,ux,uy,nx,ny,tgt};
  X.knock=(delay,dur,up,mid)=>{ if(tgt&&tgt.animate) setTimeout(()=>{ try{ tgt.animate([{transform:'none'},{transform:up,offset:.4},{transform:mid,offset:.7},{transform:'none'}],{duration:dur,easing:'ease-out'}); }catch(e){} },delay); };   /* 击飞：对手精灵往上弹一下再落回 */
  const orb=Array.from({length:12},()=>({a:rn(0,6.28),r:rn(18,30),d:rn(0,160),s:rn(2.5,4.5),ang:rn(0,6.28)}));
  const fly=Array.from({length:14},()=>{ const a=rn(0,6.28), v=rn(1.2,3); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-.4,s:rn(2.5,5),ang:rn(0,6.28),sp:rn(-.2,.2)}; });
  const sm=Array.from({length:10},()=>({ox:rn(-tw*.42,tw*.42),oy:rn(0,th*.32),r:rn((O.smokeR||[3,6])[0],(O.smokeR||[3,6])[1]),d:rn(0,220),c:SM[Math.floor(Math.random()*2)]}));
  const tw8=Array.from({length:6},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.55,-th*.1),d:rn(0,350)}));
  const after=O.after?O.after(X):null;
  return t=>{
    let Xp=fx, Yp=fy;
    if(t>=560&&t<760){ const e=es(ph(t,560,760)); Xp=fx+(bx-fx)*e; Yp=fy+(by-fy)*e; }
    else if(t>=760){ const e=ph(t,760,1030), s=e<.55?es(e/.55)*.5:.5+(e-.55)/.45*.5; Xp=bx+(hx-bx)*Math.min(1,s); Yp=by+(hy-by)*Math.min(1,s); if(t>=1030){ Xp=hx; Yp=hy; } }
    /* ① 准备 */
    if(t<160) ball(fx,fy,2+t/160*2.5);
    /* ② 聚能：碎片 / 能量绕着拳头转圈、往里收；拳头的光越来越大 */
    if(t>=160&&t<560){ const p=ph(t,160,560); if(O.gather) O.gather(X,t,p);
      orb.forEach(o=>{ const q=ph(t,160+o.d,540); if(q<=0||q>=1) return; const r=o.r*(1-q*.75), a=o.a+q*3; O.bit(X,fx+Math.cos(a)*r*1.2,fy+Math.sin(a)*r*.9,o.s*(1-q*.4),o.ang+q*2,t); });
      if(O.proj) O.proj(X,fx,fy,p,'charge',t); else { ball(fx,fy,5+p*6+(Math.random()<.5?0:1)); if(p>.6) fist(fx,fy,1.1); } }
    /* ③ 挥拳前摇：拳头往后拉，身后一道弧光 + 速度线 */
    if(t>=560&&t<760){ const p=ph(t,560,760);
      if(!O.proj) for(let i=0;i<20;i++){ const a=-2.0+i/20*(.4+p*2.4), rr=14+(i%2)*2, w=Math.max(2,Math.round(6-i/20*3)), ax=Xp-ux*4+ux*Math.cos(a)*rr*.9+nx*Math.sin(a)*rr*.8, ay=Yp-uy*4+uy*Math.cos(a)*rr*.9+ny*Math.sin(a)*rr*.8; c.px(ax,ay,w+2,P[0]); c.px(ax,ay,w,i<7?P[1]:i<14?P[2]:P[3]); }   /* 拳头后面那道弧（不是拳类的投射物不画） */
      for(let i=-3;i<=3;i++){ const o=i*4+rn(-1,1), len=rn(16,30)*(.5+p), sx=Xp-ux*10+nx*o, sy=Yp-uy*10+ny*o; c.line(sx,sy,sx-ux*len,sy-uy*len,2,Math.abs(i)%2?P[2]:P[3]); }
      if(O.proj) O.proj(X,Xp,Yp,p,'wind',t); else { ball(Xp,Yp,10); fist(Xp,Yp,1.25); } }
    /* ④ 快速出拳：拳身拖尾 + 速度线，碎片跟着往前飞 */
    if(t>=760&&t<1030){ const p=ph(t,760,1030);
      for(let i=-4;i<=4;i++){ const o=i*3.2+rn(-1,1), len=rn(24,52)*(.4+p), sx=Xp-ux*6+nx*o, sy=Yp-uy*6+ny*o; c.line(sx,sy,sx-ux*len,sy-uy*len,Math.abs(i)<2?3:2,Math.abs(i)%2?P[2]:i===0?P[4]:P[3]); }
      if(!O.proj){ c.line(bx,by,Xp,Yp,13,P[0]); c.line(bx,by,Xp,Yp,11,P[1]); c.line(bx,by,Xp,Yp,7,P[2]); c.line(bx,by,Xp,Yp,3,P[3]); }
      for(let i=0;i<4;i++){ const d=(i/4+t/600)%1, o=(i%2?1:-1)*rn(9,15); O.bit(X,bx+(Xp-bx)*d+nx*o,by+(Yp-by)*d+ny*o,rn(2.5,4),Math.atan2(uy,ux),t); }
      if(O.proj) O.proj(X,Xp,Yp,p,'rush',t); else { ball(Xp,Yp,12); fist(Xp,Yp,1.35); } }
    /* ⑤ 命中：星形爆光，碎片往外四散，画面震一下 */
    if(t>=1030){ c.once(1030,t,()=>c.shake());
      const p=ph(t,1030,1230), n=12;
      if(p<1){ const L=i=>(i%2?32:19)*(.45+.75*Math.min(1,p*1.6))*(1-p*.35);
        for(let pass=0;pass<2;pass++) for(let i=0;i<n;i++){ const a=i/n*6.283+.2, len=L(i); for(let d=0;d<=len;d+=2){ const q=d/len, w=Math.max(1,Math.round(5*(1-q))); c.px(hx+Math.cos(a)*d,hy+Math.sin(a)*d*.9,pass?w:w+2,pass?(q<.4?P[4]:q<.7?P[3]:P[2]):P[0]); } }
        const k=1-p*.5; c.disc(hx,hy,13*k,P[0]); c.disc(hx,hy,11*k,P[2]); c.disc(hx,hy,8*k,P[3]); c.disc(hx,hy,4*k,P[4]);
        if(p<.45&&!O.proj) fist(hx-ux*5,hy-uy*5,1.35); }
      const k=(t-1030)/80; if(k<9) fly.forEach(f=>O.bit(X,hx+f.vx*k*4,hy+f.vy*k*4+k*k*.25,f.s*(1-k/14),f.ang+f.sp*k,t)); }
    /* ⑥⑦ 每招自己的后续 */
    if(after&&t>=1230) after(t);
    /* ⑧ 消散：不留烟尘，只剩几颗星光一闪一闪 */
    if(t>=1650){ tw8.forEach(s=>{ const q=ph(t,1650+s.d,2150); if(q<=0||q>=1) return; if(Math.floor(t/80)%2) star(tx+s.ox,ty+s.oy-q*6,q<.5?2:1,P[3]); }); }
  }; };
/* 冰冻拳：冰晶绕拳凝聚 → 冰蓝拳身 → 命中后对手脚下长出一圈冰柱把它冻住 → 冰柱碎掉、小冰晶飘起 */
const ICEC=['#1d3a7a','#4f8fe0','#a9dcff','#f2fbff'];
const fxBingDongQuan=fxPunch8({pal:['#14306e','#2f6fd0','#6fb4f0','#c4f0ff','#ffffff'],fist:['#14306e','#4f8fe0','#a9dcff','#e2f6ff','#ffffff'],smoke:['#6e7a96','#929cb4','#c2cadc'],smokeR:[3,6],smokeA:.8,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.6,s*.8,ang,ICEC),
  gather:(X,t,p)=>{ for(let i=0;i<3;i++){ const a=t/120+i*2.1, r=14-p*4; X.c.line(X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.8,X.fx+Math.cos(a+.6)*r,X.fy+Math.sin(a+.6)*r*.8,2,'#c4f0ff'); } if(Math.random()<.5) X.star(X.fx+X.rn(-22,22),X.fy+X.rn(-20,16),2,'#c4f0ff'); },
  after:X=>{ const {tx,ty,th,tw,ph,rn}=X, sp=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.11+rn(-2,2),h:rn(th*.38,th*.7),w:rn(7,11),lean:(i-4)*.07+rn(-.08,.08)})), fl=Array.from({length:8},()=>({ox:rn(-tw*.45,tw*.45),oy:rn(-th*.2,th*.3),s:rn(2,4),ang:rn(0,6.28),d:rn(0,200)}));
    return t=>{ const base=ty+th*.38;
      if(t<1800){ const grow=Math.min(1,(t-1230)/160), shr=t>1550?1-ph(t,1550,1800):1;
        if(t<1700){ X.c.g.globalAlpha=.35*shr; X.gd(tx,ty+th*.05,Math.max(tw,th)*.42,'#bfe8ff'); X.c.g.globalAlpha=1; }   /* 整只被一层淡蓝冰壳罩住 */
        sp.forEach(s=>{ const h=s.h*grow*shr; if(h<2) return; X.gem(tx+s.ox+s.lean*h*.5,base-h/2,h/2,s.w*.5+1,Math.PI/2+s.lean,ICEC); }); }
      if(t>=1500&&t<1950) fl.forEach(f=>{ const q=ph(t,1500+f.d,1950); if(q<=0||q>=1) return; X.gem(tx+f.ox,ty+f.oy-q*18,f.s*1.3*(1-q*.4),f.s*.55,f.ang+q*2,ICEC); if(Math.random()<.2) X.star(tx+f.ox+rn(-4,4),ty+f.oy-q*18-4,1,'#e2f6ff'); }); }; } });
/* 爆裂拳：橙红的爆裂能量 + 碎石 → 命中后地面炸开、火柱冲天、对手被炸飞起来再落下 → 碎石落地、尘土飞扬 */
const ROCK=['#3a2414','#6b4a2e','#9a7450','#c8a27a'];
const fxBaoLieQuan=fxPunch8({pal:['#6a1408','#d8401c','#ff8a2a','#ffd34a','#fff6c8'],smoke:['#6e6258','#968a7e','#c2b6a8'],smokeR:[4,8],smokeA:1,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.05,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ for(let i=0;i<4;i++){ const a=X.rn(0,6.28), r=X.rn(10,22); X.c.px(X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.9,2,Math.random()<.5?'#ffd34a':'#ff8a2a'); } },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, col=['#6a1408','#d8401c','#ff8a2a','#ffd34a','#fff6c8'], base=ty+th*.4, sp=Array.from({length:11},(_,i)=>({ox:(i-5)*tw*.09+rn(-2,2),h:rn(th*.4,th*.85),w:rn(4,7)})),
      rk=Array.from({length:10},()=>({ox:rn(-tw*.4,tw*.4),vx:rn(-1.2,1.2),vy:rn(-3.4,-1.6),s:rn(4,7),ang:rn(0,6.28),sp:rn(-.25,.25)}));
    if(X.tgt&&X.tgt.animate) setTimeout(()=>{ try{ X.tgt.animate([{transform:'translateY(0)'},{transform:'translateY(-22%) rotate(-6deg)',offset:.4},{transform:'translateY(-14%) rotate(4deg)',offset:.7},{transform:'translateY(0)'}],{duration:620,easing:'ease-out'}); }catch(e){} },1260);   /* ⑦ 击飞：对手被炸得往上弹一下再落回来 */
    return t=>{
      if(t<1560){ const p=ph(t,1230,1560), gr=p<.35?p/.35:1-(p-.35)/.65*.8;   /* ⑥ 爆炸冲击：地面喷出一排火柱，中间最高 */
        sp.forEach((s,i)=>{ const h=s.h*gr*(1-Math.abs(i-5)/9), w=s.w*(.6+gr*.4); for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,w*(1-q*.85)); c.rect(tx+s.ox-(ww+2)/2,base-k-1,ww+2,3,col[0]); } for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,w*(1-q*.85)); c.rect(tx+s.ox-ww/2,base-k,ww,2,q<.25?col[4]:q<.5?col[3]:q<.8?col[2]:col[1]); } });
        if(p<.5){ c.disc(tx,base,tw*.35*(1-p),col[2]); c.disc(tx,base,tw*.22*(1-p),col[3]); } }
      if(t<1950) rk.forEach(r=>{ const k=(t-1230)/80; const x=tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.55; if(y>base+4) return; X.gem(x,y,r.s,r.s*.8,r.ang+r.sp*k,ROCK); if(Math.random()<.25) c.px(x+rn(-3,3),y+rn(-3,3),2,col[3]); });   /* ⑦ 碎石先飞起再落下 */
      if(t>=1400&&t<1800) for(let i=0;i<2;i++) c.px(tx+rn(-tw*.45,tw*.45),base-rn(0,th*.6),2,Math.random()<.5?col[3]:col[2]); }; } });
/* 暗影拳：黑紫色的暗影缠住拳头 → 黑色拳头带紫色拖尾 → 命中后紫黑色暗影从对手脚下冒起、几只小鬼脸往上飘 → 只剩零星鬼影 → 灰紫烟消散 */
const fxAnYingQuan=fxPunch8({pal:['#12061e','#3a1260','#7a2fc0','#c47aff','#f2dcff'],fist:['#0a0412','#1c0a2c','#2e1446','#5a2c86','#c47aff'],smoke:['#5e5470','#827896','#aaa0bc'],smokeR:[3,6],smokeA:.75,
  bit:(X,x,y,s,ang)=>{ X.c.disc(x,y,s*.9,'#12061e'); X.c.disc(x,y,s*.6,'#7a2fc0'); X.c.px(x,y,2,'#c47aff'); },
  gather:(X,t,p)=>{ for(let i=0;i<3;i++){ const a0=t/140+i*2.1; for(let k=0;k<6;k++){ const a=a0+k*.22, r=20-p*6-k*1.5; X.c.px(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.9,k<2?3:2,k<3?'#3a1260':'#7a2fc0'); } } },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.4, wisp=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.1+rn(-2,2),h:rn(th*.3,th*.6),sd:rn(0,6)})),
      gh=Array.from({length:5},(_,i)=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.1,th*.25),d:i*90+rn(0,60),s:rn(.9,1.3)}));
    const ghost=(x,y,s,a)=>{ c.g.globalAlpha=a; c.disc(x,y,5*s+1,'#12061e'); c.disc(x,y,5*s,'#8a3ad8'); c.rect(x-5*s,y,10*s,4*s,'#8a3ad8'); for(let i=0;i<3;i++) c.rect(x-5*s+i*3.4*s,y+4*s,2*s,2*s,'#8a3ad8'); c.rect(x-3*s,y-2*s,2*s,2*s,'#12061e'); c.rect(x+1*s,y-2*s,2*s,2*s,'#12061e'); c.rect(x-2.5*s,y+1.5*s,5*s,1*s,'#12061e'); c.g.globalAlpha=1; };   /* 小鬼脸：圆头 + 波浪下摆 + 两只眼 + 咧嘴 */
    return t=>{
      if(t<1800){ const gr=Math.min(1,(t-1230)/150)*(t>1550?1-ph(t,1550,1800):1);   /* ⑥ 暗影侵蚀：紫黑色的影子从脚下往上冒，左右摆 */
        wisp.forEach(w=>{ const h=w.h*gr; if(h<4) return; for(let k=0;k<h;k+=2){ const q=k/h, sw=Math.sin(t/110+w.sd+k*.35)*(1+q*3), ww=Math.max(1,6*(1-q*.8)); c.rect(tx+w.ox+sw-(ww+2)/2,base-k-1,ww+2,3,'#12061e'); c.rect(tx+w.ox+sw-ww/2,base-k,ww,2,q<.3?'#c47aff':q<.6?'#7a2fc0':'#3a1260'); } }); }
      if(t<1950) gh.forEach(o=>{ const q=ph(t,1230+o.d,1950); if(q<=0||q>=1) return; ghost(tx+o.ox+Math.sin(t/160+o.d)*2,ty+o.oy-q*th*.55,o.s,Math.min(1,q*5)*(1-q*q)); });   /* ⑦ 余晖：鬼脸往上飘、慢慢透明 */
      if(t>=1500&&t<1900&&Math.random()<.6) X.star(tx+rn(-tw*.45,tw*.45),ty-rn(0,th*.5),1,'#c47aff'); }; } });
/* 彗星拳：银色金属晶片绕拳旋转 → 银白拳身 + 晶片随行 → 命中后一圈晶片绕着对手转、刮出白色弧光 → 晶片落下、星光闪烁 → 灰烟消散 */
const METC=['#3a4256','#9aa4b8','#dfe4ef','#ffffff'];
const fxHuiXingQuan=fxPunch8({pal:['#1c2230','#6a7488','#b8c2d6','#eef2fa','#ffffff'],fist:['#1c2230','#8a94a8','#d6dcea','#f2f5fb','#ffffff'],smoke:['#7e7a88','#a29eac','#cac6d0'],smokeR:[3,6],smokeA:.75,
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.9,s*.85,ang,METC),
  gather:(X,t,p)=>{ for(let i=0;i<14;i++){ const a=t/90+i*.2, r=18-p*5; X.c.px(X.fx+Math.cos(a)*r*1.15,X.fy+Math.sin(a)*r*.85,2,i<5?'#ffe8a0':'#eef2fa'); } if(Math.random()<.5) X.star(X.fx+X.rn(-24,24),X.fy+X.rn(-22,18),2,'#fff3c4'); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, orb=Array.from({length:7},(_,i)=>({a:i/7*6.283,s:rn(4,6),ang:rn(0,6.28)})), fall=Array.from({length:6},()=>({ox:rn(-tw*.45,tw*.45),s:rn(4,6),d:rn(0,200),ang:-Math.PI/2+rn(-.3,.3)}));
    return t=>{
      if(t<1700){ const q=ph(t,1230,1700), R=Math.max(tw,th)*.5*(1-q*.2), al=1-ph(t,1550,1700);   /* ⑥ 彗星冲击：晶片绕对手转圈，刮出白色弧光 */
        for(let i=0;i<26;i++){ const a=t/150+i*.09; if(al>.2) c.px(tx+Math.cos(a)*R,ty+Math.sin(a)*R*.55,i<8?3:2,i<10?'#ffffff':'#d6dcea'); }
        if(al>.1) orb.forEach(o=>{ const a=o.a+t/220; X.gem(tx+Math.cos(a)*R,ty+Math.sin(a)*R*.55,o.s*1.5*al,o.s*.6*al+.5,o.ang+t/200,METC); }); }
      if(t>=1450&&t<1950) fall.forEach(f=>{ const q=ph(t,1450+f.d,1950); if(q<=0||q>=1) return; const y=ty-th*.6+q*th*.9; X.gem(tx+f.ox,y,f.s*1.8,f.s*.8,f.ang,METC); c.line(tx+f.ox,y-f.s*2,tx+f.ox,y-f.s*2-8,1,'#d6dcea'); if(Math.random()<.3) X.star(tx+f.ox+rn(-5,5),y+rn(-5,5),2,'#fff3c4'); });   /* ⑦ 余震：晶片垂直落下、带一道白线 */ }; } });
FXF[8]=(h,f,t)=>fxRun(h,f,t,2250,fxBingDongQuan); FXDUR[8]={hit:1210,total:2400};     /* 冰冻拳 */
FXF[223]=(h,f,t)=>fxRun(h,f,t,2250,fxBaoLieQuan); FXDUR[223]={hit:1210,total:2400};   /* 爆裂拳 */
FXF[325]=(h,f,t)=>fxRun(h,f,t,2250,fxAnYingQuan); FXDUR[325]={hit:1210,total:2400};   /* 暗影拳 */
FXF[309]=(h,f,t)=>fxRun(h,f,t,2250,fxHuiXingQuan); FXDUR[309]={hit:1210,total:2400};  /* 彗星拳 */
/* 喷射拳（水，按 Kris 给的 8 格参考图）：② 水流绕着拳头打旋 ③④ 水蓝拳身、水滴随行 ⑤ 白芯水爆、水滴四溅 ⑥ 水流冲击：两道水环绕着对手转 ⑦ 余波：脚下溅起一圈水花 ⑧ 水滴往上溅、慢慢消失（不留水雾） */
const WATC=['#0e2a66','#2f78d0','#8fd3ff','#ffffff'];
const fxDrop=(X,x,y,s,ang)=>{ const c=X.c, dx=Math.cos(ang), dy=Math.sin(ang), r=Math.max(1.2,s*.7);   /* 水滴：圆底 + 往 ang 方向收尖 */
  for(let k=0;k<4;k++){ const q=k/4; c.disc(x+dx*s*q*1.3,y+dy*s*q*1.3,Math.max(.6,(r+1)*(1-q*.8)),WATC[0]); }
  for(let k=0;k<4;k++){ const q=k/4; c.disc(x+dx*s*q*1.3,y+dy*s*q*1.3,Math.max(.5,r*(1-q*.8)),q<.3?WATC[1]:WATC[2]); }
  c.rect(x-r*.5,y-r*.5,1,1,WATC[3]); };
const fxWaterArc=(c,cx,cy,R,ry,a0,span,w0,al)=>{ const n=18, pts=[]; for(let i=0;i<=n;i++){ const q=i/n, a=a0-q*span, rr=R*(1+Math.sin(q*9+a0*2)*.06); pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*ry,Math.max(1,Math.round(w0*(1-q*.75)))]); }   /* 一道水流弧：头粗尾细，半径微微起伏 */
  c.g.globalAlpha=al; for(let pass=0;pass<3;pass++) for(let i=0;i<n;i++){ const [x0,y0,w]=pts[i], [x1,y1]=pts[i+1], q=i/n; c.line(x0,y0,x1,y1,pass===0?w+2:pass===1?w:Math.max(1,w-2),pass===0?'#0e2a66':pass===1?(q<.5?'#3f9be0':'#2f78d0'):(q<.25?'#ffffff':'#8fd3ff')); } c.g.globalAlpha=1; };
const fxPenSheQuan=fxPunch8({pal:['#0e2a66','#1f5fc0','#3f9be0','#8fd3ff','#ffffff'],fist:['#0e2a66','#2f78d0','#8fd3ff','#d6f1ff','#ffffff'],smoke:['#9cc6e8','#bcdcf4','#e2f2ff'],smokeR:[3,6],smokeA:.5,
  bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s*.9,ang),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxWaterArc(X.c,X.fx,X.fy,24-p*9,.8,t/110+k*2.1,1.5,4,1); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.4, R=Math.max(tw,th)*.55,
      spl=Array.from({length:12},(_,i)=>({ox:(i-5.5)*tw*.08,vy:rn(-3.2,-1.8),vx:(i-5.5)*.12+rn(-.2,.2),s:rn(2,3.4),d:rn(0,120)})),
      up=Array.from({length:10},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.1,th*.35),s:rn(2,3.5),d:rn(0,300)}));
    const ring=(t,ry,ph0,al)=>{ fxWaterArc(c,tx,ty,R,ry,t/140+ph0,2.6,6,al); fxWaterArc(c,tx,ty,R*.9,ry,t/140+ph0+3.14,1.8,4,al*.85); };   /* 两段水流弧绕着对手转，不是整圈 */
    return t=>{
      if(t<1750){ const al=t<1550?1:1-ph(t,1550,1750); ring(t,.42,0,al); ring(t,.3,3.1,al*.9);   /* ⑥ 水流冲击：两道水环绕着对手转 */
        if(t<1500&&Math.random()<.7){ const a=rn(0,6.28); fxDrop(X,tx+Math.cos(a)*R*1.05,ty+Math.sin(a)*R*.4,rn(2,3.2),a); } }
      if(t>=1450&&t<2000) spl.forEach(s=>{ const k=(t-1450-s.d)/80; if(k<0) return; const y=base+s.vy*k*3+k*k*.45; if(y>base+2) return; fxDrop(X,tx+s.ox+s.vx*k*3,y,s.s,-Math.PI/2+s.vx*.4); });   /* ⑦ 余波：脚下一圈水花溅起再落回 */
      if(t>=1700) up.forEach(u=>{ const q=ph(t,1700+u.d,2200); if(q<=0||q>=1) return; c.g.globalAlpha=1-q*q; fxDrop(X,tx+u.ox,ty+u.oy-q*20,u.s*(1-q*.3),-Math.PI/2); c.g.globalAlpha=1; });   /* ⑧ 水滴往上溅、慢慢消失 */ }; } });
FXF[857]=(h,f,t)=>fxRun(h,f,t,2250,fxPenSheQuan); FXDUR[857]={hit:1210,total:2400};   /* 喷射拳 */
/* 空气斩（飞行，按 Kris 给的 8 格参考图）：② 气流绕着出招者打旋、羽毛飘进来 ③ 身前凝出一道月牙气刃 ④ 气刃带着速度线飞出去 ⑤ 白蓝爆光、羽毛四散 ⑥ 气流缠绕：几道风弧绕着对手转 ⑦ 击飞：对手被卷起来翻一下 ⑧ 羽毛飘落（不留烟尘） */
const FEAC=['#3a5a98','#c8dcff','#eef4ff','#ffffff'];
const fxFeather=(X,x,y,s,ang)=>{ X.gem(x,y,s*1.8,s*.7,ang,FEAC); X.c.line(x-Math.cos(ang)*s*1.9,y-Math.sin(ang)*s*1.9,x+Math.cos(ang)*s*1.2,y+Math.sin(ang)*s*1.2,1,'#7a9ad0'); };   /* 羽毛：细长的白色菱形 + 中间一道羽轴 */
const fxWindArc=(c,cx,cy,R,ry,a0,span,w0,al)=>{ const n=18, pts=[]; for(let i=0;i<=n;i++){ const q=i/n, a=a0-q*span, rr=R*(1+Math.sin(q*7+a0)*.07); pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*ry,Math.max(1,Math.round(w0*(1-q*.8)))]); }
  c.g.globalAlpha=al; for(let pass=0;pass<3;pass++) for(let i=0;i<n;i++){ const [x0,y0,w]=pts[i], [x1,y1]=pts[i+1], q=i/n; c.line(x0,y0,x1,y1,pass===0?w+2:pass===1?w:Math.max(1,w-2),pass===0?'#1c3a7a':pass===1?(q<.5?'#8fb8ff':'#5a86d8'):(q<.3?'#ffffff':'#dbe9ff')); } c.g.globalAlpha=1; };
const fxBlade=(X,x,y,R,al)=>{ const {c,ux,uy}=X, b=Math.atan2(uy,ux), cx=x-ux*R*.55, cy=y-uy*R*.55, n=16, pts=[];   /* 月牙气刃：以飞行方向为中心的一段弧，中间最粗、两头收尖 */
  for(let i=0;i<=n;i++){ const q=i/n, a=b-1.25+q*2.5; pts.push([cx+Math.cos(a)*R,cy+Math.sin(a)*R,Math.max(1,Math.round(5*Math.sin(q*Math.PI)+.5))]); }
  c.g.globalAlpha=al; for(let pass=0;pass<3;pass++) for(let i=0;i<n;i++){ const [x0,y0,w]=pts[i], [x1,y1]=pts[i+1]; c.line(x0,y0,x1,y1,pass===0?w+2:pass===1?w:Math.max(1,w-2),pass===0?'#1c3a7a':pass===1?'#8fb8ff':'#ffffff'); } c.g.globalAlpha=1; };
const fxKongQiZhan=fxPunch8({pal:['#14306e','#3a6fc8','#8fb8ff','#dbe9ff','#ffffff'],smoke:['#7e7466','#a39888','#cbc2b4'],smokeR:[4,7],smokeA:.85,
  bit:(X,x,y,s,ang)=>fxFeather(X,x,y,s*1.25,ang),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxWindArc(X.c,X.fx-X.ux*6,X.fy-X.uy*4,30-p*8,.75,t/100+k*2.1,1.7,4,.95); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; if(ph==='wind'){ fxBlade(X,x+X.ux*14,y+X.uy*14,8+p*8,.5+p*.5); return; }
    fxBlade(X,x,y,16,1); fxBlade(X,x-X.ux*9,y-X.uy*9,13,.45); },   /* ③ 身前慢慢凝出气刃；④ 气刃 + 一道残影 */
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, R=Math.max(tw,th)*.55, fe=Array.from({length:9},()=>({ox:rn(-tw*.55,tw*.55),oy:rn(-th*.6,-th*.2),s:rn(3.5,5),d:rn(0,250),sw:rn(0,6)}));
    X.knock(1330,700,'translateY(-26%) rotate(-28deg)','translateY(-18%) rotate(12deg)');   /* ⑦ 击飞：被气流卷起来、翻一下再落回 */
    return t=>{
      if(t<1800){ const al=t<1600?1:1-ph(t,1600,1800); for(let k=0;k<3;k++) fxWindArc(c,tx,ty,R*(1-k*.12),.45+k*.08,t/120+k*2.1,2.2,5-k,al*(1-k*.15)); }   /* ⑥ 气流缠绕 */
      if(t<1700&&Math.random()<.6){ const a=rn(0,6.28); fxFeather(X,tx+Math.cos(a)*R*1.05,ty+Math.sin(a)*R*.5,rn(3,4.5),a+1.57); }
      if(t>=1600) fe.forEach(f=>{ const q=ph(t,1600+f.d,2200); if(q<=0||q>=1) return; c.g.globalAlpha=1-q*q; fxFeather(X,tx+f.ox+Math.sin(t/160+f.sw)*4,ty+f.oy+q*th*.6,f.s,Math.sin(t/200+f.sw)*.6+.3); c.g.globalAlpha=1; });   /* ⑧ 羽毛左右摆着飘落 */ }; } });
FXF[403]=(h,f,t)=>fxRun(h,f,t,2250,fxKongQiZhan); FXDUR[403]={hit:1210,total:2400};   /* 空气斩 */
/* 光束 / 发射类招式 8 格特效的共用骨架（Kris 2026-10-28，按冰冻光束 / 喷射火焰 / 飞叶风暴 / 十万伏特 / 暗影球 / 水炮的参考图）：
   ① 准备 0–150 ② 聚能 150–500 ③ 蓄力 500–700 ④ 发射 700–1180（880 打到对手）⑤ 命中 880–1100 ⑥⑦ 每招自己的后续 1100–1950 ⑧ 消散 1700–2150（不留烟尘，只剩几点光）。命中在特效开始后 880ms */
const fxArcP=(c,cx,cy,R,ry,a0,span,w0,al,C)=>{ const n=18, pts=[]; for(let i=0;i<=n;i++){ const q=i/n, a=a0-q*span, rr=R*(1+Math.sin(q*7+a0)*.07); pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*ry,Math.max(1,Math.round(w0*(1-q*.8)))]); }   /* 带颜色参数的弧形气流 / 水流 / 叶旋，C：[描边, 主色, 次色, 亮, 芯] */
  c.g.globalAlpha=al; for(let pass=0;pass<3;pass++) for(let i=0;i<n;i++){ const [x0,y0,w]=pts[i], [x1,y1]=pts[i+1], q=i/n; c.line(x0,y0,x1,y1,pass===0?w+2:pass===1?w:Math.max(1,w-2),pass===0?C[0]:pass===1?(q<.5?C[1]:C[2]):(q<.3?C[4]:C[3])); } c.g.globalAlpha=1; };
const fxBoltP=(c,x0,y0,x1,y1,seg,amp,w,C)=>{ const pts=[[x0,y0]], dx=x1-x0, dy=y1-y0, L=Math.hypot(dx,dy)||1, px_=-dy/L, py_=dx/L;   /* 锯齿闪电，C：[描边, 主色, 亮, 芯] */
  for(let i=1;i<seg;i++){ const q=i/seg, o=(i%2?1:-1)*c.rnd(amp*.5,amp); pts.push([x0+dx*q+px_*o,y0+dy*q+py_*o]); } pts.push([x1,y1]);
  for(let i=0;i<pts.length-1;i++) c.line(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w+2,C[0]);
  for(let i=0;i<pts.length-1;i++) c.line(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],w,i%2?C[1]:C[2]);
  if(w>2) for(let i=0;i<pts.length-1;i++) c.line(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],Math.max(1,w-2),C[3]); };
const LEAFC=['#0f3a14','#3fa83a','#7ad860','#d8ffb0'];
const fxLeaf=(X,x,y,s,ang)=>{ X.gem(x,y,s*1.7,s*.8,ang,LEAFC); X.c.line(x-Math.cos(ang)*s*1.6,y-Math.sin(ang)*s*1.6,x+Math.cos(ang)*s*1.2,y+Math.sin(ang)*s*1.2,1,'#1f5a1a'); };   /* 叶子：绿色菱形 + 叶脉 */
const fxSkull=(c,x,y,s,a)=>{ c.g.globalAlpha=a; c.disc(x,y,5*s+1,'#12061e'); c.disc(x,y,5*s,'#8a3ad8'); c.rect(x-3*s,y+3*s,6*s,3*s,'#8a3ad8'); for(let i=0;i<3;i++) c.rect(x-3*s+i*2.2*s,y+6*s,1.4*s,2*s,'#8a3ad8');   /* 骷髅鬼影：圆头 + 下巴 + 飘带，两个黑眼窝 */
  c.rect(x-3.2*s,y-1.5*s,2.4*s,2.6*s,'#12061e'); c.rect(x+.8*s,y-1.5*s,2.4*s,2.6*s,'#12061e'); c.rect(x-.5*s,y+1.6*s,1*s,1.2*s,'#12061e'); c.rect(x-2*s,y+3.6*s,4*s,.8*s,'#12061e'); c.g.globalAlpha=1; };
const fxBeam8=O=>c=>{ fxGapless(c); const {fx,fy,tx,ty,ux,uy,nx,ny,th,tw,g,L}=c, P=O.pal, rn=c.rnd, K=c.K;
  const ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p);
  const hx=tx-ux*4, hy=ty-uy*4, BL=Math.hypot(hx-fx,hy-fy);
  const ball=(x,y,r)=>{ c.disc(x,y,r+1,P[0]); c.disc(x,y,r,P[1]); c.disc(x,y,Math.max(1,r*.74),P[2]); c.disc(x,y,Math.max(1,r*.45),P[3]); if(r>5) c.disc(x,y,Math.max(1,r*.2),P[4]); };
  const gem=(x,y,a,b,ang,C)=>{ const ca=Math.cos(ang), sa=Math.sin(ang), m=Math.ceil(Math.max(a,b)); for(let yy=-m;yy<=m;yy++) for(let xx=-m;xx<=m;xx++){ const u=xx*ca+yy*sa, v=-xx*sa+yy*ca, d=Math.abs(u)/a+Math.abs(v)/b; if(d>1) continue; c.rect(Math.round(x)+xx,Math.round(y)+yy,1,1,d>.72?C[0]:v<0?(u>0?C[3]:C[2]):C[1]); } };
  const star=(x,y,r,col)=>{ c.rect(x-r,y,r*2+1,1,col); c.rect(x,y-r,1,r*2+1,col); c.px(x,y,2,P[4]); };
  const gd=(x,y,r,col)=>{ r=Math.max(1,Math.round(r)); const cx=Math.round(x), cy=Math.round(y); g.fillStyle=col; for(let yy=-r;yy<=r;yy++){ const w=Math.floor(Math.sqrt(r*r-yy*yy)), y0=Math.round((cy+yy)*K), y1=Math.round((cy+yy+1)*K), x0=Math.round((cx-w)*K), x1=Math.round((cx+w+1)*K); g.fillRect(x0,y0,x1-x0,Math.max(1,y1-y0)); } };
  const host=g.canvas.parentNode, tgt=(()=>{ if(typeof window.__fxFrom==='boolean'){ const e=host.querySelector(window.__fxFrom?'#bfoe':'#bme'); if(e) return e; } const h=host.getBoundingClientRect(); let best=null, bd=1e9; ['#bfoe','#bme'].forEach(s=>{ const e=host.querySelector(s); if(!e) return; const r=e.getBoundingClientRect(), d=Math.abs(r.left-h.left+r.width/2-tx*5); if(d<bd){ bd=d; best=e; } }); return best; })();
  const X={c,P,O,ph,es,rn,ball,gem,star,gd,tx,ty,th,tw,hx,hy,fx,fy,ux,uy,nx,ny,BL,tgt};
  X.anim=(delay,frames,dur)=>{ if(tgt&&tgt.animate) setTimeout(()=>{ try{ tgt.animate(frames,{duration:dur,easing:'linear'}); }catch(e){} },delay); };
  X.knock=(delay,dur,up,mid)=>X.anim(delay,[{transform:'none'},{transform:up,offset:.4},{transform:mid,offset:.7},{transform:'none'}],dur);   /* 击飞 */   /* 让对手精灵做个动作（麻痹抖动等），不影响原来的闪烁 */
  const fly=Array.from({length:14},()=>{ const a=rn(0,6.28), v=rn(1.2,3); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-.4,s:rn(2.5,4.5),ang:rn(0,6.28),sp:rn(-.2,.2)}; });
  const tw8=Array.from({length:7},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.55,-th*.05),d:rn(0,350)}));
  const after=O.after?O.after(X):null;
  return t=>{
    /* ① 准备：嘴边亮起一点光 */
    if(t<150) ball(fx,fy,1.5+t/150*2);
    /* ② 聚能：每招自己的粒子往出招者身上聚，嘴边的光团慢慢变大 */
    if(t>=150&&t<500){ const p=ph(t,150,500); if(O.gather) O.gather(X,t,p); if(!O.noOrb) ball(fx,fy,3+p*5); }
    /* ③ 蓄力：光团最亮，往前喷出一小截；每招可以加自己的东西（暗影球在这里成形、水炮的炮口卷起漩涡） */
    if(t>=500&&t<700){ const p=ph(t,500,700); if(O.charge) O.charge(X,t,p); if(!O.noOrb){ ball(fx,fy,8+(Math.random()<.5?0:1)); for(let i=-2;i<=2;i++){ const len=6+p*10+rn(0,4), o=i*2.5; c.line(fx+nx*o,fy+ny*o,fx+ux*len+nx*o*.4,fy+uy*len+ny*o*.4,2,i?P[3]:P[4]); } } }
    /* ④ 发射：光束从嘴边伸到对手身上（880 打到），1050 以后从尾巴开始收 */
    if(t>=700&&t<1180){ const len=BL*es(ph(t,700,880)), tail=BL*es(ph(t,1050,1180)); O.beam(X,t,len,tail); if(t<1050&&!O.noOrb) ball(fx,fy,7); }
    /* ⑤ 命中：星形爆光 + 每招自己的碎片往外散，画面震一下 */
    if(t>=880){ c.once(880,t,()=>c.shake());
      const p=ph(t,880,1100), n=14;
      if(p<1){ const Lr=i=>(i%2?36:21)*(.45+.75*Math.min(1,p*1.6))*(1-p*.35);
        for(let pass=0;pass<2;pass++) for(let i=0;i<n;i++){ const a=i/n*6.283+.2, len=Lr(i); for(let d=0;d<=len;d+=2){ const q=d/len, w=Math.max(1,Math.round(5*(1-q))); c.px(hx+Math.cos(a)*d,hy+Math.sin(a)*d*.9,pass?w:w+2,pass?(q<.4?P[4]:q<.7?P[3]:P[2]):P[0]); } }
        const k=1-p*.5; c.disc(hx,hy,14*k,P[0]); c.disc(hx,hy,12*k,P[2]); c.disc(hx,hy,8*k,P[3]); c.disc(hx,hy,4*k,P[4]); }
      const k=(t-880)/80; if(k<9) fly.forEach(f=>O.bit(X,hx+f.vx*k*4,hy+f.vy*k*4+k*k*.25,f.s*(1-k/14),f.ang+f.sp*k,t)); }
    /* ⑥⑦ 每招自己的后续 */
    if(after&&t>=1100) after(t);
    /* ⑧ 消散：不留烟尘，只剩几颗光点一闪一闪 */
    if(t>=1700) tw8.forEach(s=>{ const q=ph(t,1700+s.d,2150); if(q<=0||q>=1) return; if(Math.floor(t/80)%2) star(tx+s.ox,ty+s.oy-q*8,q<.5?2:1,P[3]); });
  }; };
/* ---------- 冰冻光束：冰晶往身上聚 → 白芯冰蓝光束，两侧冒出尖尖的冰晶 → 命中后对手被大冰晶整个冻住 → 冰霜残留、雪花 ---------- */
const fxBingDongGuangShu=fxBeam8({pal:['#14306e','#2f6fd0','#6fb4f0','#c4f0ff','#ffffff'],
  bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.7,s*.8,ang,ICEC),
  gather:(X,t,p)=>{ for(let i=0;i<8;i++){ const a=i*.785+t/300, r=(30-((t/6+i*9)%26))*1; X.gem(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.85,3,1.4,a,ICEC); } if(Math.random()<.5) X.star(X.fx+X.rn(-26,26),X.fy+X.rn(-24,16),2,'#c4f0ff'); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,rn}=X, P=X.P, x0=fx+ux*tail, y0=fy+uy*tail, x1=fx+ux*len, y1=fy+uy*len, wob=Math.random()<.5?0:1;
    [[15,P[0]],[12,P[1]],[8,P[2]],[4,P[3]],[2,P[4]]].forEach(([w,col])=>c.line(x0,y0,x1,y1,w+wob,col));
    for(let d=Math.ceil(tail/9)*9;d<len;d+=9){ const side=(d/9)%2?1:-1, off=8+((d*7)%5), ang=Math.atan2(uy,ux)+side*2.5; X.gem(fx+ux*d+nx*off*side,fy+uy*d+ny*off*side,4.5,1.8,ang,ICEC); }
    if(Math.random()<.6) X.star(fx+ux*rn(tail,len)+nx*rn(-16,16),fy+uy*rn(tail,len)+ny*rn(-16,16),2,'#e2f6ff'); },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, sp=Array.from({length:11},(_,i)=>({ox:(i-5)*tw*.09+rn(-2,2),h:(i===5?th*.95:i===4||i===6?th*.75:rn(th*.4,th*.65)),w:rn(8,12),lean:(i-5)*.08+rn(-.06,.06)})),
      fl=Array.from({length:10},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.25,th*.3),s:rn(2,3.5),ang:rn(0,6.28),d:rn(0,250)}));
    const flake=(x,y,r,col)=>{ c.rect(x-r,y,r*2+1,1,col); c.rect(x,y-r,1,r*2+1,col); for(let k=1;k<=r*.7;k++){ c.rect(x-k,y-k,1,1,col); c.rect(x+k,y-k,1,1,col); c.rect(x-k,y+k,1,1,col); c.rect(x+k,y+k,1,1,col); } };   /* 雪花：米字形 */
    return t=>{
      if(t<1850){ const grow=Math.min(1,(t-1100)/150), shr=t>1600?1-ph(t,1600,1850):1;   /* ⑥ 冰冻控制：大冰晶从脚下长起来，把对手整个包住 */
        c.g.globalAlpha=.4*shr*grow; X.gd(tx,ty+th*.05,Math.max(tw,th)*.45,'#bfe8ff'); c.g.globalAlpha=1;
        sp.forEach(s=>{ const h=s.h*grow*shr; if(h<2) return; X.gem(tx+s.ox+s.lean*h*.5,base-h/2,h/2,s.w*.5+1,Math.PI/2+s.lean,ICEC); }); }
      if(t>=1500&&t<2050) fl.forEach(f=>{ const q=ph(t,1500+f.d,2050); if(q<=0||q>=1) return; X.gem(tx+f.ox,ty+f.oy-q*16,f.s*1.4*(1-q*.4),f.s*.6,f.ang+q*2,ICEC); });   /* ⑦ 残留冰霜：小冰晶往上飘 */
      if(t>=1450&&t<2100&&Math.random()<.7) flake(tx+rn(-tw*.55,tw*.55),ty+rn(-th*.6,th*.2),Math.random()<.5?3:2,Math.random()<.5?'#e2f6ff':'#a9dcff'); }; } });
/* ---------- 喷射火焰：火星往嘴边聚 → 张嘴喷出一道越往前越粗、翻滚的火焰 → 命中大火团 → 对手身上持续燃烧 → 余烬、火星往上飘 ---------- */
const fxPenSheHuoYan=fxBeam8({pal:['#6a1408','#d8401c','#ff8a2a','#ffd34a','#fff6c8'],
  bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.8+1,'#6a1408'); X.c.disc(x,y,s*.8,'#ff8a2a'); X.c.px(x,y,2,'#ffd34a'); },
  gather:(X,t,p)=>{ for(let i=0;i<10;i++){ const a=i*.63+t/200, r=30-((t/5+i*7)%26); X.c.px(X.fx+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.85,2,i%3?'#ff8a2a':'#ffd34a'); } for(let k=0;k<2;k++) fxArcP(X.c,X.fx,X.fy,22-p*6,.8,t/120+k*3.1,1.3,3,.9,['#6a1408','#d8401c','#ff8a2a','#ffd34a','#fff6c8']); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,rn,BL}=X;
    for(let pass=0;pass<4;pass++) for(let d=Math.max(tail,2);d<len;d+=2.5){ const q=d/BL, wob=Math.sin(d*.28-t/45)*q*3.5, r=(2.5+q*10)*(1+Math.sin(d*.6+t/30)*.12), x=fx+ux*d+nx*wob, y=fy+uy*d+ny*wob;
      if(pass===0) c.disc(x,y,r+1,'#6a1408'); else if(pass===1) c.disc(x,y,r,'#d8401c'); else if(pass===2) c.disc(x,y,r*.68,q<.65?'#ff8a2a':'#ff7a1e'); else c.disc(x,y,r*.36,q<.35?'#fff6c8':'#ffd34a'); }
    for(let i=0;i<8;i++){ const d=rn(tail,len), q=d/BL, o=rn(-1,1)*(5+q*13); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o-rn(0,4),2,Math.random()<.5?'#ffd34a':'#ff8a2a'); } },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, fl=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.1+rn(-2,2),h:rn(th*.35,th*.65)*(1-Math.abs(i-4)*.07),w:rn(7,11),sd:rn(0,6)})),
      em=Array.from({length:14},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.1,th*.35),d:rn(0,400)}));
    const flame=(x,y,h,w,t,sd)=>{ for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(w*(1-q*.85))), sw=Math.sin(t/90+sd+k*.5)*(1.2+q*2.6); c.rect(x-(ww+2)/2+sw,y-k-1,ww+2,3,'#6a1408'); }
      for(let k=0;k<h;k+=2){ const q=k/h, ww=Math.max(1,Math.round(w*(1-q*.85))), sw=Math.sin(t/90+sd+k*.5)*(1.2+q*2.6); c.rect(x-ww/2+sw,y-k,ww,2,q>.7?'#d8401c':q>.4?'#ff8a2a':q>.15?'#ffd34a':'#fff6c8'); } };
    return t=>{
      if(t<1950){ const gr=Math.min(1,(t-1100)/150)*(t<1550?1:Math.max(0,1-ph(t,1550,1950)*.95));   /* ⑥ 持续燃烧 → ⑦ 火越来越小，剩余烬 */
        fl.forEach(f=>{ const h=f.h*gr; if(h>2) flame(tx+f.ox,base,h,f.w*(.5+gr*.5),t,f.sd); }); }
      em.forEach(e=>{ const q=ph(t,1250+e.d,2100); if(q<=0||q>=1) return; c.px(tx+e.ox+Math.sin(t/120+e.d)*2,ty+e.oy-q*th*.7,q<.5?3:2,q<.4?'#ffd34a':q<.75?'#ff8a2a':'#d8401c'); }); }; } });
/* ---------- 飞叶风暴：叶子绕着出招者打旋 → 旋风聚集 → 一股绿色叶旋风刮向对手 → 命中叶子四散 → 风弧绕着对手持续攻击 → 叶子飘落 ---------- */
const LEAFP=['#0f3a14','#2f8a2a','#5cc84a','#b8f08a','#f2ffe0'];
const fxFeiYeFengBao=fxBeam8({pal:LEAFP,noOrb:true,
  bit:(X,x,y,s,ang)=>fxLeaf(X,x,y,s*1.1,ang),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,30-p*6,.7,t/100+k*2.1,1.8,4,.95,LEAFP); for(let i=0;i<7;i++){ const a=t/160+i*.9, r=26-p*4; fxLeaf(X,X.fx-X.ux*8+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.7,3,a+1.57); } },
  charge:(X,t,p)=>{ for(let k=0;k<4;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,22+k*5,.65,t/80+k*1.6,2.2,5,1,LEAFP); for(let i=0;i<9;i++){ const a=t/110+i*.7, r=20+(i%3)*6; fxLeaf(X,X.fx-X.ux*8+Math.cos(a)*r*1.1,X.fy+Math.sin(a)*r*.65,3.2,a+1.57); } },   /* ③ 旋风聚集：风弧和叶子越转越快 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,rn,BL}=X;
    for(let i=-3;i<=3;i++){ const pts=[]; for(let d=tail;d<=len;d+=4){ const q=d/BL, o=i*(3+q*4)+Math.sin(d*.12-t/50+i)*3*q; pts.push([fx+ux*d+nx*o,fy+uy*d+ny*o]); }
      for(let k=0;k<pts.length-1;k++) c.line(pts[k][0],pts[k][1],pts[k+1][0],pts[k+1][1],Math.abs(i)<2?3:2,i===0?'#f2ffe0':Math.abs(i)%2?'#5cc84a':'#b8f08a'); }
    for(let k=0;k<16;k++){ const d=((k/16+t/500)%1)*BL; if(d<tail||d>len) continue; const q=d/BL, o=Math.sin(k*1.7+t/90)*(6+q*14); fxLeaf(X,fx+ux*d+nx*o,fy+uy*d+ny*o,3+q*1.5,Math.atan2(uy,ux)+Math.sin(k+t/100)); } },
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, R=Math.max(tw,th)*.55, fall=Array.from({length:10},()=>({ox:rn(-tw*.55,tw*.55),oy:rn(-th*.6,-th*.2),s:rn(3,4.5),d:rn(0,300),sw:rn(0,6)}));
    return t=>{
      if(t<1800){ const al=t<1550?1:1-ph(t,1550,1800); for(let k=0;k<3;k++) fxArcP(c,tx,ty,R*(1-k*.12),.45+k*.08,t/110+k*2.1,2.3,5-k,al*(1-k*.15),LEAFP);   /* ⑥ 持续攻击：叶旋风绕着对手转 */
        for(let i=0;i<6;i++){ const a=t/150+i*1.05; if(al>.3) fxLeaf(X,tx+Math.cos(a)*R*1.05,ty+Math.sin(a)*R*.5,3.4,a+1.57); } }
      if(t>=1500) fall.forEach(f=>{ const q=ph(t,1500+f.d,2150); if(q<=0||q>=1) return; c.g.globalAlpha=1-q*q; fxLeaf(X,tx+f.ox+Math.sin(t/160+f.sw)*4,ty+f.oy+q*th*.6,f.s,Math.sin(t/200+f.sw)*.7+.4); c.g.globalAlpha=1; });   /* ⑦⑧ 叶子左右摆着飘落 */ }; } });

});
