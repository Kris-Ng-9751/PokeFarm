/* 我的宝可梦牧场 · 只更新有变化的部分；招式特效（三）：冲浪、天气、水系等
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('26-movefx-c#1',function(){

/* ---------- 页面不整块重画（Kris 2026-10-31）：各个分页点按钮后会重新生成整页的 HTML，以前是整块换掉，图片、动画、滚动框都会从头来一遍（闪一下）。
   现在 #main 改成“对比着改”：只改有变化的文字、属性和元素，没变的元素原样留着，所以动画不会跳回开头、图片不会重新载入、里面的滚动框也不会跳回顶部。 ---------- */
(()=>{ const main=document.getElementById('main'); if(!main) return; const D0=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
  /* 留下来的元素：清掉上一次画面用 addEventListener 绑的事件，页面代码重画后会重新绑，不会绑两次（Kris 2026-12-27） */
  const PEND=new Set(), LS=new WeakMap(), ROOTS=['main','wallet','nav','subnav'].map(id=>document.getElementById(id)).filter(Boolean), AE=EventTarget.prototype.addEventListener, RE=EventTarget.prototype.removeEventListener;
  EventTarget.prototype.addEventListener=function(t,f,o){ try{ if(f&&this.nodeType===1&&!ROOTS.includes(this)&&ROOTS.some(r=>r.contains(this))){ let a=LS.get(this); if(!a) LS.set(this,a=[]); a.push([t,f,o]); } }catch(e){} return AE.call(this,t,f,o); };
  const fresh=o=>{ const a=LS.get(o); if(a){ a.forEach(([t,f,x])=>RE.call(o,t,f,x)); LS.delete(o); } const tr=o.__tr; for(const k of Object.keys(o)) if(k!=='__m') try{ delete o[k]; }catch(e){} if(tr) o.__tr=tr; };
  const FRESH='select', HND=['onclick','oninput','onchange','onkeydown','onkeyup','onsubmit','onpointerdown','onpointerup','onmousedown','onmouseup','ondblclick','onscroll','onfocus','onblur','onmouseenter','onmouseleave','onwheel','ontouchstart','onload','onerror','ondragstart','ondragover','ondrop','onanimationend','ontransitionend'];
  let keepF=true; const foreign=x=>x.nodeType===1&&(x.classList.contains('mpb')||keepF&&(x.hasAttribute('data-sb')||x.hasAttribute('data-pzar')));   /* 只跳过画完才另外插进去的：顶上的分页卡片 / 牧场总览（data-sb）、对战页的页内分页（data-pzar）。宝可梦中心的分页、牧场总览也用 pz-seg / rov 这些名字，但它们是页面内容，要照常对比（不然会越叠越多，Kris 2026-12-27）。换到别的页面时都不留（keepF） */   /* .rov：顶上那排分页卡片是另外插进去的（subBarAdd），比对时跳过，不然后面全部错开、整页换掉（Kris 2026-12-27） */
  const key=x=>{ if(x.nodeType!==1) return ''; if(x.id) return '#'+x.id; for(const a of x.attributes) if(a.name.startsWith('data-')&&a.value) return a.name+'='+a.value; const c=x.classList[0]; return c?x.nodeName+'.'+c:''; };   /* 没有 id / data-*：用第一个 class 认，中间多一块、少一块时后面才对得上 */
  const same=(o,n)=>o.nodeType===n.nodeType&&o.nodeName===n.nodeName&&(o.nodeType!==1||((o.id||'')===(n.id||'')&&!o.matches(FRESH)&&!n.matches(FRESH)&&(o.nodeName!=='INPUT'||o.type===(n.getAttribute('type')||'text'))&&(o.nodeName!=='IMG'||o.getAttribute('src')===n.getAttribute('src'))));
  function attrs(o,n,ks){ for(const a of [...o.attributes]) if(!n.hasAttribute(a.name)&&!(ks&&a.name==='style')) o.removeAttribute(a.name); for(const a of n.attributes) if(o.getAttribute(a.name)!==a.value&&!(ks&&a.name==='style')) o.setAttribute(a.name,a.value); }
  function node(o,n){ if(o.nodeType!==1){ if(o.nodeValue!==n.nodeValue) o.nodeValue=n.nodeValue; return; }
    fresh(o); for(const k of Object.keys(n)) o[k]=n[k];   /* 新内容在整理版面时放的资料（例如背包格子的搜索文字）搬到留下来的元素上 */
    const ks=o.nodeName==='IMG'&&o.__tr;   /* 裁过边的图（同一张图）：裁边用的样式留着 */
    attrs(o,n,ks); for(const k of HND) if(o[k]&&!n.hasAttribute(k)) o[k]=null;   /* 旧的点击处理清掉，页面代码会在重画后重新绑定 */
    const tg=o.nodeName;
    if(tg==='INPUT'){ if(o!==document.activeElement){ if(o.type==='checkbox'||o.type==='radio') o.checked=n.hasAttribute('checked'); else o.value=n.getAttribute('value')||''; } return; }
    if(tg==='TEXTAREA'){ if(o!==document.activeElement) o.value=n.textContent; return; }
    if(tg==='CANVAS') return;
    if(o.id&&!n.firstChild&&o.firstChild){ PEND.add(o); o.__pf=o.firstChild; if(!PEND.q){ PEND.q=1; queueMicrotask(()=>{ PEND.q=0; PEND.forEach(x=>{ if(x.firstChild===x.__pf) D0.set.call(x,''); x.__pf=null; });   /* 已经用别的方式（textContent 等）填好新内容的不清掉（Kris 2026-12-31：「显示 60 / 91 只」重画后会消失） */ PEND.clear(); }); } return; }   /* 先放空的格子区、再另外填（盒子、图鉴）：旧格子先留着，等等被填时对比着改；这次没被填就清空（Kris 2026-12-27） */
    kids(o,n); if(tg==='DETAILS') o.open=n.hasAttribute('open'); }
  function kids(o,n){ let oc=o.firstChild; const L=[...n.childNodes];
    L.forEach((nc,ix)=>{ while(oc&&foreign(oc)) oc=oc.nextSibling; const k=key(nc);
      if(oc&&same(oc,nc)&&key(oc)===k){ node(oc,nc); oc=oc.nextSibling; return; }   /* 同一个位置、认得出是同一个：直接改 */
      let m=null; if(nc.nodeType===1&&nc.id){ m=[...o.children].find(x=>x.id===nc.id); if(m&&(m===oc||!same(m,nc))) m=null; }
      if(!m&&oc&&nc.nodeType===1&&k){ let x=oc.nextSibling; for(let j=0;x&&j<12;j++,x=x.nextSibling){ if(!foreign(x)&&same(x,nc)&&key(x)===k){ m=x; break; } } }   /* 中间少了几个：往后找对得上的（Kris 2026-12-27） */
      if(m){ o.insertBefore(m,oc); node(m,nc); return; }
      if(oc&&key(oc)&&L.slice(ix+1,ix+13).some(y=>key(y)===key(oc)&&same(oc,y))){ o.insertBefore(nc,oc); return; }   /* 中间多了一个：新的插进去，原来的留给后面对 */
      if(oc&&same(oc,nc)){ node(oc,nc); oc=oc.nextSibling; return; }   /* 认不出：同类元素就照位置改 */
      if(oc){ const nx=oc.nextSibling; o.replaceChild(nc,oc); oc=nx; } else o.appendChild(nc); });
    while(oc){ const nx=oc.nextSibling; if(!foreign(oc)) o.removeChild(oc); oc=nx; } }
  function morph(el,html){ const t=document.createElement('template'); D0.set.call(t,html); keepF=el!==main||main.__tab===tab; if(el===main) main.__tab=tab; const pre=el===main?window.__mPre:el.__pre; if(pre){ try{ pre(t.content); }catch(e){ console.warn('mPre',e); } } kids(el,t.content);   /* __mPre：页面画完会再整理版面的（指南折叠、商场左右栏、背包格子），先在新内容上整理好再对比，才对得上（Kris 2026-12-27） */
    el.querySelectorAll('.mpb').forEach(b=>{ const p=b.previousElementSibling; if(!p||p.tagName!=='SELECT'||!p.dataset.mp) b.remove(); }); }
  ['main','wallet','nav','subnav'].forEach(id=>{ const el=document.getElementById(id); if(!el) return; let raw=true;   /* 侧边栏的训练家卡片、分页按钮也一样 */
    Object.defineProperty(el,'innerHTML',{configurable:true,get(){ return D0.get.call(this); },set(v){ if(raw&&this===main&&window.__mPre) D0.set.call(this,'');   /* 上一页是整块留着重复用的（开发者工具）：先拿走，不能把它改写成新页面，不然回开发者时两页混在一起（Kris 2026-12-28） */ if(!(this===main&&window.__mPre)&&(raw||window.__noMorph||!this.firstChild)){ raw=false; D0.set.call(this,v); return; } raw=false; try{ morph(this,String(v)); }catch(e){ console.warn('morph',e); D0.set.call(this,v); } }});
    const rc=el.replaceChildren.bind(el); el.replaceChildren=(...a)=>{ raw=true; return rc(...a); }; });
  /* #main 里面的小区块单独改 innerHTML（盒子格子、图鉴格子、列表）也用对比着改（Kris 2026-12-27）；对战画面照旧整块换 */
  Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,get(){ return D0.get.call(this); },set(v){ PEND.delete(this);
    if(this.firstChild&&!window.__noMorph&&this.isConnected&&!ROOTS.includes(this)&&ROOTS.some(r=>r.contains(this))&&!this.matches(FRESH)&&!this.closest('#battle,.garena,svg')){ try{ morph(this,String(v)); return; }catch(e){ console.warn('morph',e); } }
    D0.set.call(this,v); }});
  window.__morphEl=(el,html)=>{ const t=document.createElement('template'); D0.set.call(t,html); const n=t.content.firstElementChild; if(!n||n.nodeName!==el.nodeName){ el.outerHTML=html; return; } attrs(el,n); morph(el,D0.get.call(n)); };   /* 一个元素换成新的 HTML：对比着改，不整个换掉 */
  window.__morph=morph; })();
window.__boot&&__boot(85,'正在整理牧场…');
questsFor(); diaryScan(); render();
window.__bootDone&&__bootDone();


/* ---------- 画龙点睛（烈空坐，Kris 2026-10-29）：① 绿色龙气旋风绕身、高空盘旋蓄势 → ② 带着绿光冲上天、离开战场（场上看不到它）→ ③ 天空亮起绿色光柱、一道道速度线往下压，
   瞄准对手 → ④ 裹着绿色流星从天空急速俯冲贯穿对手：大爆炸、碎石飞起、连震 → ⑤ 光柱散去，烈空坐落回场上；之后自己的防御、特防降低（蓝色箭头） ---------- */
const DAC=['#06301a','#1a8a3a','#3ad86a','#a8ffb0','#ffffff'];
const fxDragonAscent=c=>{ let X=null; fxBeam8({pal:DAC,bit:(x0,x,y,s,ang)=>x0.gem(x,y,s*1.1,s*.85,ang,ROCK),beam:()=>{},after:x=>{ X=x; return null; }})(c);
  const {fx,fy,tx,ty,th,tw,g,cw,ch,K}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p), W=cw/K, H0=ch/K, HIT=1750;
  const me=fxSelfSprite({...c,tx:fx}), rk=fxRocksUp(X), host=g.canvas.parentNode, hr=host.getBoundingClientRect(), mr=me?me.getBoundingClientRect():null, sw=mr?mr.width*cw/hr.width:40, sh=mr?mr.height*ch/hr.height:40;
  const anim=(el,fr,o)=>{ try{ return el&&el.animate?el.animate(fr,o):null; }catch(e){ return null; } };
  let up=null; setTimeout(()=>{ up=anim(me,[{transform:'none',opacity:1},{transform:'translateY(-8%)',opacity:1,offset:.25},{transform:'translateY(-260%)',opacity:0}],{duration:320,easing:'ease-in',fill:'forwards'}); },760);   /* ② 冲上天、离开战场 */
  setTimeout(()=>{ const back=anim(me,[{transform:'translateY(-260%)',opacity:0},{transform:'translateY(-30%)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:420,easing:'ease-out',fill:'forwards'}); if(up) up.cancel(); setTimeout(()=>{ if(back) back.cancel(); },460); },2350);   /* ⑤ 落回场上 */
  X.knock(HIT+30,760,'translateY(-24%) rotate(-10deg)','translateY(-12%) rotate(6deg)');
  const streaks=Array.from({length:18},()=>({x:rn(-.5,.5),d:rn(0,1),l:rn(.15,.35),w:Math.random()<.3?3:2}));
  return t=>{
    /* ① 蓄势：龙气旋风绕身 */
    if(t<1000){ const p=ph(t,0,700), al=t<800?1:1-ph(t,800,1000); for(let k=0;k<3;k++) fxArcP(c,fx,fy,c.fh*.35+k*7+p*6,.75,t/(70-k*10)+k*2.1,2.4,3,p*al,DAC); fxAura(X,t,p*al,DAC,fx,fy+c.fh*.42,11);
      for(let i=0;i<6;i++) if(Math.random()<.5) c.px(fx+rn(-30,30),fy+rn(-30,20),2,Math.random()<.5?DAC[3]:DAC[4]);
      if(t>=760){ const q=ph(t,760,1000); for(let i=-3;i<=3;i++) c.line(fx+i*4,fy-q*40,fx+i*4,fy+20-q*20,2,i%2?DAC[2]:DAC[3]); } }   /* 往上冲的绿光 */
    /* ③ 天空：绿色光柱瞄准对手，速度线往下压 */
    if(t>=1000&&t<2300){ const p=ph(t,1000,1300), al=t<2050?1:1-ph(t,2050,2300), cx=tx, wcol=tw*.5*(1+(t<HIT?ph(t,1300,HIT)*.6:0));
      g.globalAlpha=.25*p*al; g.fillStyle='#062a18'; g.fillRect(0,0,cw,ch); g.globalAlpha=1;
      c.g.globalAlpha=.35*p*al; c.rect(cx-wcol/2,0,wcol,ty+th*.4,DAC[2]); c.g.globalAlpha=.6*p*al; c.rect(cx-wcol/6,0,wcol/3,ty+th*.4,DAC[3]); c.g.globalAlpha=1;
      streaks.forEach(s=>{ const y=((t/2.2+s.d*H0)%(H0*1.2))-H0*.2, x=cx+s.x*wcol*2.2, l=s.l*H0; c.g.globalAlpha=al*.9; c.line(x,y,x,y+l,s.w,s.w>2?DAC[3]:DAC[2]); c.g.globalAlpha=1; });
      if(t<HIT){ for(let k=0;k<3;k++){ const q=((t-1000)/400+k/3)%1; c.g.globalAlpha=(1-q)*.8; c.ring(cx,ty+th*.42,tw*(.2+q*.6),2,DAC[3],.3); c.g.globalAlpha=1; } } }   /* 对手脚下的瞄准圈 */
    /* ④ 绿色流星俯冲 */
    if(t>=1300&&t<HIT+60){ const p=ph(t,1300,HIT)**1.6, x=tx, y=-sh/K+(ty+sh/K*.2)*p, Lc=40+p*80;
      for(let pass=0;pass<4;pass++) for(let d=0;d<Lc;d+=2){ const q=d/Lc, r=(14*(1-q)+2)*(pass===0?1.15:pass===1?1:pass===2?.65:.3); c.disc(x+Math.sin(d*.3+t/40)*q*2,y-d,r,[DAC[0],DAC[1],DAC[2],DAC[4]][pass]); }   /* 流星的绿色光尾 */
      if(me&&me.complete){ g.save(); g.translate(Math.round(x*K),Math.round(y*K)); g.rotate(Math.PI/2); g.globalAlpha=1; g.imageSmoothingEnabled=false; g.drawImage(me,-sw/2,-sh/2,sw,sh); g.restore(); }   /* 烈空坐本体头朝下冲下来 */
      c.disc(x,y+sh/K*.35,10,DAC[3]); c.disc(x,y+sh/K*.35,6,DAC[4]); }
    /* 命中 */
    if(t>=HIT){ c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,12,600); setTimeout(()=>RtFxQuake(c,7,440),360); });
      const p=ph(t,HIT,HIT+300); if(p<1){ const R=(10+p*th*.6); c.g.globalAlpha=1-p*.6; c.disc(tx,ty,R+2,DAC[0]); c.disc(tx,ty,R,DAC[1]); c.disc(tx,ty,R*.7,DAC[2]); c.disc(tx,ty,R*.4,DAC[3]); c.disc(tx,ty,R*.18,DAC[4]); c.g.globalAlpha=1;
        for(let i=0;i<18;i++){ const a=i/18*6.283, l=R*(i%2?2:1.4); c.line(tx+Math.cos(a)*R*.8,ty+Math.sin(a)*R*.7,tx+Math.cos(a)*l,ty+Math.sin(a)*l*.8,2,i%2?DAC[3]:DAC[4]); } }
      rk(t,HIT); fxGroundRing(X,t,HIT,700,DAC); fxPillars(X,t,HIT+60,HIT+800,7,DAC);
      if(t<2600) for(let i=0;i<4;i++) if(Math.random()<.6) X.star(tx+rn(-tw*.7,tw*.7),ty+rn(-th*.7,th*.3),2,Math.random()<.5?DAC[3]:DAC[4]); }
    /* ⑤ 回到场上后：自己的防御、特防降低 */
    fxArrowsOn(X,t,2450,fx,fy,true,2); }; };
FXSTILL.add(620); FXF[620]=(h,f,t)=>fxRun(h,f,t,3200,fxDragonAscent); FXDUR[620]={hit:1790,total:3300};

/* ---------- 精神击破（超梦，Kris 2026-10-29）：① 手上积蓄精神力量：紫色念力往手心聚、光球越来越亮 → ② 念波实体化：身前展开一个旋转的紫色念力漩涡
   → ③ 发射：漩涡化成一道越来越宽的实体念波冲向对手 → ④ 命中：紫色大爆炸、晶片四散、念力波纹一圈圈往外扩、连震 → ⑤ 念力余波闪烁、慢慢消散（不留烟尘） ---------- */
const PSC=['#5a1a4a','#d860b8','#ff9ae8','#ffd6f4','#ffffff'], PSG=['#6a2a5a','#e070c8','#ffb8ee','#ffffff'];   /* 超能力用和属性标签一样的粉紫色 #ff9ae8（Kris 2026-10-29） */
const fxPsystrike=c=>{ let X=null; fxBeam8({pal:PSC,bit:(x0,x,y,s,ang)=>x0.gem(x,y,s*1.4,s*.7,ang,PSG),beam:()=>{},after:x=>{ X=x; return null; }})(c);
  const {fx,fy,tx,ty,th,tw,ux,uy,nx,ny,L,g,cw,ch}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p), HIT=1250, hx=fx+ux*8, hy=fy+4, vx=fx+ux*26, vy=fy+uy*26;
  const sp=Array.from({length:16},()=>({a:rn(0,6.28),r:rn(18,36),d:rn(0,350)})), sh=Array.from({length:16},()=>{ const a=rn(0,6.28), v=rn(1.5,3.5); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-.5,s:rn(2.5,5),ang:rn(0,6.28)}; });
  X.knock(HIT+30,720,'translateY(-20%) rotate(-9deg)','translateY(-10%) rotate(6deg)');
  setTimeout(()=>{ try{ X.tgt&&X.tgt.animate&&X.tgt.animate([{filter:'none'},{filter:'brightness(1.5) sepia(.5) hue-rotate(270deg) saturate(2)'},{filter:'none'},{filter:'brightness(1.5) sepia(.5) hue-rotate(270deg) saturate(2)'},{filter:'none'}],{duration:600}); }catch(e){} },HIT+60);
  return t=>{
    const dim=Math.min(ph(t,200,600),t<2300?1:1-ph(t,2300,2700)); g.globalAlpha=.16*dim; g.fillStyle='#5a1a4a'; g.fillRect(0,0,cw,ch); g.globalAlpha=1;
    /* ① 积蓄精神力量 */
    if(t<1000){ const p=ph(t,0,650); sp.forEach(o=>{ const q=ph(t,o.d,o.d+450); if(q<=0||q>=1) return; const r=o.r*(1-q), a=o.a+q*5; c.px(hx+Math.cos(a)*r*1.1,hy+Math.sin(a)*r*.85,2,q<.5?PSC[2]:PSC[3]); });
      for(let k=0;k<2;k++) fxArcP(c,hx,hy,8+p*6,.8,t/50+k*3.1,2.2,2,p,PSC); fxBallP(c,hx,hy,2+p*7+(Math.floor(t/60)%2),PSC); }
    /* ② 念波实体化：旋转的念力漩涡 */
    if(t>=550&&t<1250){ const p=es(ph(t,550,950)), al=t<1100?1:1-ph(t,1100,1250), R=6+p*26;
      c.g.globalAlpha=al; for(let k=0;k<4;k++) fxArcP(c,vx,vy,R*(1-k*.18),.95,-t/45+k*1.57,2.6,4-k*.6,1,PSC); c.disc(vx,vy,R*.28,PSC[3]); c.disc(vx,vy,R*.14,PSC[4]); c.g.globalAlpha=1;
      for(let i=0;i<6;i++) if(Math.random()<.5) X.star(vx+rn(-R,R),vy+rn(-R,R),2,PSC[3]); }
    /* ③ 发射：越来越宽的实体念波 */
    if(t>=950&&t<1650){ const p=es(ph(t,950,HIT)), len=26+(L-26)*p, tail=26+(L-26)*es(ph(t,1450,1650)), w=t<1450?1:1-ph(t,1450,1650);
      for(let pass=0;pass<4;pass++) for(let d=Math.max(tail,26);d<len;d+=2.5){ const q=(d-26)/Math.max(1,L-26), r=(6+q*16)*(1+Math.sin(d*.4-t/30)*.12)*w, x=fx+ux*d, y=fy+uy*d; c.disc(x,y,[r+1.5,r,r*.62,r*.3][pass],[PSC[0],PSC[1],PSC[2],q<.5?PSC[4]:PSC[3]][pass]); }
      for(let k=0;k<3;k++){ const d=tail+((t/1.5+k*L/3)%Math.max(1,len-tail)), R=6+d/L*14; c.g.globalAlpha=.8*w; for(let i=0;i<22;i++){ const a=i/22*6.283, o=Math.cos(a)*R, z=Math.sin(a)*R*.3; c.px(fx+ux*(d+z)+nx*o,fy+uy*(d+z)+ny*o,2,i%2?PSC[3]:PSC[4]); } c.g.globalAlpha=1; }
      for(let i=0;i<6;i++){ const d=rn(tail,len), o=rn(-1,1)*(8+d/L*20); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o,2,Math.random()<.5?PSC[3]:PSC[4]); } }
    /* ④ 命中：紫色大爆炸、晶片四散、念力波纹 */
    if(t>=HIT){ c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,10,520); setTimeout(()=>RtFxQuake(c,6,400),340); });
      const p=ph(t,HIT,HIT+280); if(p<1){ const R=(10+p*th*.6); c.g.globalAlpha=1-p*.55; c.disc(tx,ty,R+2,PSC[0]); c.disc(tx,ty,R,PSC[1]); c.disc(tx,ty,R*.7,PSC[2]); c.disc(tx,ty,R*.4,PSC[3]); c.disc(tx,ty,R*.18,PSC[4]); c.g.globalAlpha=1;
        for(let i=0;i<20;i++){ const a=i/20*6.283, l=R*(i%2?2.2:1.5); c.line(tx+Math.cos(a)*R*.8,ty+Math.sin(a)*R*.7,tx+Math.cos(a)*l,ty+Math.sin(a)*l*.8,2,i%2?PSC[3]:PSC[4]); } }
      const k=(t-HIT)/80; if(k<10) sh.forEach(f=>X.gem(tx+f.vx*k*4,ty+f.vy*k*4+k*k*.25,f.s*(1-k/14)*1.4,f.s*(1-k/14)*.7,f.ang+k*.2,PSG));
      if(t<2400) for(let q=0;q<3;q++){ const e=((t-HIT)/700+q/3)%1, al=(1-e)*(t<2100?1:1-ph(t,2100,2400)); c.g.globalAlpha=al; c.ring(tx,ty,Math.max(tw,th)*(.3+e*.8)+Math.sin(t/60+q)*2,2,q%2?PSC[2]:PSC[3],.75); c.g.globalAlpha=1; }   /* ⑤ 念力余波 */
      if(t<2500) for(let i=0;i<3;i++) if(Math.random()<.6) X.star(tx+rn(-tw*.7,tw*.7),ty+rn(-th*.7,th*.3),2,Math.random()<.5?PSC[3]:PSC[4]); } }; };
FXF[540]=(h,f,t)=>fxRun(h,f,t,2700,fxPsystrike); FXDUR[540]={hit:1290,total:2800};

/* ---------- 精神强念（Kris 2026-10-29 重做，浅紫色）：① 眼睛发光、身上一圈圈浅紫色念力光环 → ② 一道道波浪状的念力波纹飘向对手 → ③ 念力场把对手包住、慢慢举到半空，
   周围的空间扭曲（波纹圈）→ ④ 用力摔下：念力爆发、星光四散、震一下 → ⑤ 念力余光闪烁消散（有时特防下降，会出蓝色箭头）---------- */
const fxJingShenQiangNian=fxBeam8({pal:PSC,noOrb:true,bit:(X,x,y,s)=>X.star(x,y,Math.max(1,s*.7),PSC[3]),
  gather:(X,t,p)=>{ const c=X.c; for(let k=0;k<3;k++){ const q=((t/500)+k/3)%1; c.g.globalAlpha=(1-q)*p; c.ring(X.fx,X.fy,10+q*26,2,k%2?PSC[2]:PSC[3],.7); c.g.globalAlpha=1; } c.disc(X.fx+X.ux*4-2,X.fy-8,1.5+p,PSC[4]); c.disc(X.fx+X.ux*4+3,X.fy-8,1.5+p,PSC[4]); if(Math.random()<.5) X.star(X.fx+X.rn(-24,24),X.fy+X.rn(-26,12),2,PSC[3]); },   /* 眼睛发光 + 念力光环 */
  charge:(X,t,p)=>{ const c=X.c; for(let k=0;k<3;k++) c.ring(X.fx,X.fy,12+k*7+p*4,2,k%2?PSC[2]:PSC[3],.7); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let k=0;k<6;k++){ const d=tail+((t/1.8+k*BL/6)%Math.max(1,len-tail)), q=d/BL, R=6+q*12; for(let i=-10;i<=10;i++){ const o=i/10*R, bend=Math.cos(i/10*1.57)*R*.45+Math.sin(t/60+k)*1.5; c.px(fx+ux*(d+bend)+nx*o,fy+uy*(d+bend)+ny*o,2,Math.abs(i)<4?PSC[4]:k%2?PSC[2]:PSC[3]); } } },   /* 一道道往前推的弧形念力波 */
  after:X=>{ const {tx,ty,th,tw,ph,rn,c}=X, R=Math.max(tw,th)*.6;
    X.anim(1100,[{transform:'none'},{transform:'translateY(-16%)',offset:.35},{transform:'translateY(-20%) rotate(-4deg)',offset:.6},{transform:'translateY(4%)',offset:.72},{transform:'none'}],820);   /* 被举到半空、再摔下来 */
    setTimeout(()=>RtFxQuake(c,8,420),1700);
    return t=>{ if(t<1950){ const al=t<1700?1:1-ph(t,1700,1950), lift=th*.18*Math.min(1,ph(t,1100,1400))*(t<1690?1:0);   /* ③ 念力场 */
        c.g.globalAlpha=.3*al; X.gd(tx,ty-lift,R,PSC[2]); c.g.globalAlpha=1;
        for(let k=0;k<3;k++){ const q=((t-1100)/450+k/3)%1; c.g.globalAlpha=(1-q)*al; c.ring(tx,ty-lift,R*(.5+q*.8)+Math.sin(t/50+k)*2,2,k%2?PSC[2]:PSC[3],.8); c.g.globalAlpha=1; } }
      if(t>=1690){ const p=ph(t,1690,1950); if(p<1){ for(let i=0;i<14;i++){ const a=i/14*6.283, l=(10+p*30)*(i%2?1.4:1); c.line(tx+Math.cos(a)*l*.4,ty+th*.2+Math.sin(a)*l*.25,tx+Math.cos(a)*l,ty+th*.2+Math.sin(a)*l*.45,2,i%2?PSC[3]:PSC[4]); } }   /* ④ 摔下的念力爆发 */
        fxGroundRing(X,t,1690,500,PSC); }
      if(t>=1500&&t<2250&&Math.random()<.7) X.star(tx+rn(-tw*.6,tw*.6),ty+rn(-th*.6,th*.3),2,Math.random()<.5?PSC[3]:PSC[4]); }; } });
FXF[94]=(h,f,t)=>fxRun(h,f,t,2250,fxJingShenQiangNian); FXDUR[94]={hit:1060,total:2350};
/* 烈空坐不用超级石：要学会画龙点睛才能 Mega 进化（照原作） */
const megaNeedMv=(mon,f)=>f===10079&&(!(getMoves(mon)||[]).includes(620)||!!(mon.ms&&STONES[mon.ms]||mon.held&&STONES[mon.held]));   /* 烈空坐学会画龙点睛、而且没携带超级石，才能 Mega 进化（Kris 2026-11-05） */

/* ---------- 水系招式（Kris 2026-10-29，按水系总表）：冲浪、飞水手里剑、水流连打、三连钻。蓝色水花；结尾都是水的收尾（水花溅起、水滴落下、地上一圈水波），不留烟尘 ---------- */
const WTP2=['#0a2a6a','#1f6ad8','#4aa8ff','#a8e4ff','#ffffff'];
const fxWaterAfter=(X,knock,t0)=>{ const {tx,ty,th,tw,ph,rn,c}=X, base=ty+th*.42, T=t0||1100, dr=Array.from({length:14},()=>({vx:rn(-2.2,2.2),vy:rn(-4.2,-2),s:rn(2,3.5)})), bub=Array.from({length:8},()=>({ox:rn(-tw*.5,tw*.5),d:rn(0,500),s:rn(1.5,3)}));
  if(knock) X.knock(T+120,600,'translateY(-14%) rotate(-6deg)','translateY(-7%) rotate(4deg)');
  return t=>{ const k=(t-T)/80; if(k>0&&k<12) dr.forEach(o=>{ const x=tx+o.vx*k*3, y=base-th*.2+o.vy*k*3+k*k*.9; if(y<base+4) fxDrop(X,x,y,o.s,Math.atan2(o.vy+k*.6,o.vx)); });   /* 水花溅起再落下 */
    const q=ph(t,T,T+700); if(q>0&&q<1){ c.g.globalAlpha=1-q; for(let i=0;i<3;i++) c.ring(tx,base,tw*(.3+q*.8)*(1-i*.2),2,i%2?WTP2[3]:WTP2[2],.25); c.g.globalAlpha=1; }   /* 地上一圈圈水波 */
    if(t<T+500){ const g=Math.min(1,(t-T)/120)*(1-ph(t,T+250,T+500)); if(g>0) for(let i=0;i<7;i++){ const ox=(i-3)*tw*.14, h=th*(.25+((i*37)%5)*.08)*g; c.rect(tx+ox-2,base-h,4,h,WTP2[1]); c.rect(tx+ox-1,base-h,2,h,WTP2[3]); c.disc(tx+ox,base-h,2.5,WTP2[4]); } }   /* 一排水柱 */
    bub.forEach(b=>{ const q2=ph(t,T+300+b.d,T+1200); if(q2>0&&q2<1){ c.ring(tx+b.ox+Math.sin(t/100+b.d)*2,ty+th*.3-q2*th*.8,b.s,1,WTP2[3],1); } }); }; };   /* 泡泡往上飘 */
/* 1 冲浪：脚下涌起海水 → 身后掀起一道巨浪，浪头卷着白沫往前推 → 巨浪拍在对手身上、水花冲天 → 水波和泡泡 */
const fxWave=(X,x,base,H,t,al)=>{ const c=X.c, Lw=H*1.8, n=Math.max(8,Math.round(Lw/2.5)); c.g.globalAlpha=al;   /* 浪头在 x（最前），往后拖出浪身：前面高、浪头往前卷，后面慢慢变矮 */
  for(let i=0;i<=n;i++){ const q=i/n, xx=x-q*Lw, h=H*(q<.12?(.78+.22*q/.12):Math.pow(1-(q-.12)/.88,1.3)), wob=Math.sin(q*14-t/70)*1.5, top=base-h+wob, bh=base-top; if(bh<1) continue;
    c.rect(xx-1.5,top,3.5,bh,WTP2[0]); c.rect(xx-1.5,top+bh*.08,3.5,bh*.92,WTP2[1]); c.rect(xx-1.5,top+bh*.1,3.5,bh*.45,WTP2[2]); c.rect(xx-1.5,top+bh*.04,3.5,Math.max(1,bh*.08),WTP2[3]);
    if(i%4===0) c.rect(xx-1.5,top+bh*.3+((i*7)%5),3.5,1,WTP2[3]); if(i%3===0) c.disc(xx,top-1,2,WTP2[4]); }
  for(let k=0;k<14;k++){ const a=-2.6+k*.3, r=H*.26; c.disc(x+Math.cos(a)*r+r*.15,base-H*.8+Math.sin(a)*r,3-k*.13,WTP2[1]); c.disc(x+Math.cos(a)*r+r*.15,base-H*.8+Math.sin(a)*r,2.2-k*.1,k<8?WTP2[4]:WTP2[3]); }   /* 往前卷的白色浪头 */
  for(let i=0;i<8;i++) c.px(x+X.rn(-4,10),base-H*X.rn(.7,1.15),2,Math.random()<.5?WTP2[4]:WTP2[3]); c.g.globalAlpha=1; };
const fxChongLang=fxBeam8({pal:WTP2,noOrb:true,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const c=X.c; for(let k=0;k<2;k++) fxWaterArc(c,X.fx,X.fy+18,16+p*12,.3,t/80+k*3.1,2.4,3,p); },
  charge:(X,t,p)=>{ fxWave(X,X.fx+6,X.fy+X.th*0+22,10+p*14,t,1); },
  beam:(X,t,len,tail)=>{ const {fx,fy,ty,th,BL,ux}=X; if(tail>=BL-2) return; const base=Math.max(fy+22,ty+th*.42), x=fx+6+(X.tx-fx)*(len/BL), H=30+26*(len/BL); fxWave(X,x,base,H,t,1); },
  after:X=>{ const f=fxWaterAfter(X,true,1100); RtFxQuake(X.c,6,420); return t=>{ if(t<1500){ const p=X.ph(t,1100,1500); fxWave(X,X.tx+X.tw*.4,X.ty+X.th*.42,(42)*(1-p),t,1-p); } f(t); }; } });   /* 浪拍下去、慢慢退掉 */
/* 2 飞水手里剑（先制 +1，2～5 次）：手上凝出水做的手里剑 → 连续甩出几枚旋转的水手里剑 → 一枚枚命中、水花四溅 */
const fxShuriken=(c,x,y,R,a,al)=>{ c.g.globalAlpha=al; for(let i=0;i<4;i++){ const q=a+i*1.571, q2=q+.6; for(let pass=0;pass<2;pass++){ const w=pass?1.6:2.6; c.line(x+Math.cos(q2)*R*.3,y+Math.sin(q2)*R*.3,x+Math.cos(q)*R,y+Math.sin(q)*R,w,pass?WTP2[3]:WTP2[1]); c.line(x+Math.cos(q-.6)*R*.3,y+Math.sin(q-.6)*R*.3,x+Math.cos(q)*R,y+Math.sin(q)*R,w,pass?WTP2[4]:WTP2[1]); } } c.disc(x,y,R*.28,WTP2[0]); c.disc(x,y,R*.18,WTP2[3]); c.g.globalAlpha=1; };   /* 四角水手里剑 */
const fxShuiShouLiJian=fxBeam8({pal:WTP2,noOrb:true,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ fxShuriken(X.c,X.fx+X.ux*8,X.fy,3+p*5,t/40,p); for(let k=0;k<2;k++) fxWaterArc(X.c,X.fx+X.ux*8,X.fy,10+p*4,.8,t/60+k*3.1,2,2,p); },
  charge:(X,t,p)=>{ fxShuriken(X.c,X.fx+X.ux*8,X.fy,8,t/30,1); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let k=0;k<3;k++){ const q=Math.max(0,Math.min(1,len/BL-k*.14+(t>880?(t-880)/600:0))); if(q<=0||q>=1) continue; const o=(k-1)*8*Math.sin(q*3.14), x=fx+ux*q*BL+nx*o, y=fy+uy*q*BL+ny*o-Math.sin(q*3.14)*8; for(let j=1;j<=5;j++) c.disc(x-ux*j*3,y-uy*j*3,Math.max(1,3-j*.5),j<3?WTP2[3]:WTP2[2]); fxShuriken(c,x,y,7,t/25+k,1); } },
  after:X=>{ const f=fxWaterAfter(X,false,1350), {tx,ty,th,tw,ph,c}=X; return t=>{ [0,170,340].forEach((d,i)=>{ const q=ph(t,1100+d,1350+d); if(q>0&&q<1){ const x=tx+(i-1)*tw*.25, y=ty-th*.1+i*4; c.g.globalAlpha=1-q; c.ring(x,y,4+q*12,2,WTP2[3],.8); c.g.globalAlpha=1; for(let j=0;j<6;j++){ const a=j*1.047; fxDrop(X,x+Math.cos(a)*q*12,y+Math.sin(a)*q*9,2.5,a); } } }); f(t); }; } });   /* 一枚枚命中的小水花 */
/* 3 水流连打（接触，3 次、必定击中要害）：拳上卷着水流 → 像流水一样连打三下 → 每下水花炸开，最后一下最大 */
const fxShuiLiuLianDa=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxWaterArc(X.c,X.fx,X.fy,12+k*5+p*4,.8,t/50+k*2.1,2.2,3,p); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, R=ph==='rush'?14:10; for(let k=0;k<2;k++) fxWaterArc(c,x,y,R,.9,t/35+k*3.1,2.4,3,1); X.fist(x,y,1.2); if(ph==='rush') for(let j=1;j<=6;j++) c.disc(x-X.ux*j*6,y-X.uy*j*6,Math.max(1,6-j),j<3?WTP2[3]:WTP2[2]); },
  after:X=>{ const f=fxWaterAfter(X,true,1500), {tx,ty,th,tw,ph,c}=X; setTimeout(()=>RtFxQuake(c,4,260),1265); setTimeout(()=>RtFxQuake(c,7,380),1500);
    return t=>{ [[1030,-.25,.8],[1265,.25,.9],[1500,0,1.3]].forEach(([d,ox,s],i)=>{ const q=ph(t,d,d+260); if(q>0&&q<1){ const x=tx+ox*tw, y=ty-th*.05, R=(8+q*16)*s; c.g.globalAlpha=1-q; c.disc(x,y,R*.5,WTP2[3]); c.ring(x,y,R,3,WTP2[2],.9); c.ring(x,y,R*.7,2,WTP2[4],.9); c.g.globalAlpha=1; if(q<.4) X.fist(x-X.ux*6,y,1.1);
        for(let j=0;j<8;j++){ const a=j*.785; fxDrop(X,x+Math.cos(a)*q*R*1.2,y+Math.sin(a)*q*R,2.5,a); } if(q<.5){ c.rect(x+R*.6,y-R-6,2,6,'#ffd34a'); c.rect(x+R*.6,y-R+2,2,2,'#ffd34a'); } } }); f(t); }; } });   /* 三下水花，旁边的黄色「!」是击中要害 */
/* 4 三连钻（接触，3 次）：身边溅起水花、跃起 → 一次次跳起来扎进对手，溅起三道水花弧 → 水柱冲起 */
const fxSanLianZuan=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const c=X.c; for(let i=0;i<6;i++){ const a=-2.6+i*.4+Math.sin(t/120)*.1, r=10+p*14; fxDrop(X,X.fx+Math.cos(a)*r,X.fy+16+Math.sin(a)*r*.6,2.5,a); } fxWaterArc(c,X.fx,X.fy+18,14+p*8,.35,t/60,2.6,3,p); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c; for(let k=0;k<3;k++) fxWaterArc(c,x,y,12+k*3,.6,-t/30+k*2.1,2.4,3,1); c.disc(x,y,6,WTP2[2]); c.disc(x,y,3,WTP2[4]); if(ph==='rush') for(let j=1;j<=6;j++) c.disc(x-X.ux*j*6,y-X.uy*j*6,Math.max(1,6-j),WTP2[3]); },
  after:X=>{ const f=fxWaterAfter(X,true,1500), {tx,ty,th,tw,ph,c}=X; setTimeout(()=>RtFxQuake(c,4,240),1265); setTimeout(()=>RtFxQuake(c,6,360),1500);
    return t=>{ [[1030,-.35],[1265,.35],[1500,0]].forEach(([d,ox],i)=>{ const q=ph(t,d-160,d+200); if(q>0&&q<1){ const sx=tx+ox*tw*1.6, sy=ty-th*.9, px=sx+(tx-sx)*Math.min(1,q*1.6), py=sy+(ty-sy)*Math.min(1,q*1.6)-Math.sin(Math.min(1,q*1.6)*3.14)*14;
        if(q<.62){ for(let j=1;j<=6;j++) c.disc(px-(tx-sx)*j*.04,py-(ty-sy)*j*.04,Math.max(1,5-j*.7),WTP2[3]); c.disc(px,py,5,WTP2[1]); c.disc(px,py,3,WTP2[4]); }   /* 一次次从上方扎下来 */
        else { const r=(q-.62)/.38; c.g.globalAlpha=1-r; for(let s2=-1;s2<=1;s2+=2) fxWaterArc(c,tx+ox*tw*.4,ty+th*.3,8+r*18,.9,s2>0?-.3:3.4,1.4,3,1); c.g.globalAlpha=1; } } }); f(t); }; } });   /* 溅起的水花弧 */
Object.assign(FXF,{57:(h,f,t)=>fxRun(h,f,t,2250,fxChongLang),594:(h,f,t)=>fxRun(h,f,t,2350,fxShuiShouLiJian),818:(h,f,t)=>fxRun(h,f,t,2650,fxShuiLiuLianDa),865:(h,f,t)=>fxRun(h,f,t,2650,fxSanLianZuan)});
FXDUR[57]={hit:1060,total:2350}; FXDUR[594]={hit:1290,total:2450,pre:[1110]}; FXDUR[818]={hit:1210,reach:1210,gap:235,own:1,total:2750}; FXDUR[865]={hit:1210,reach:1210,gap:235,own:1,total:2750};   /* 每一下的水花招式自己画，战斗只补往前打和闪烁 */

/* ---------- 一般系拳类招式（Kris 2026-10-29，按一般系总表）：百万吨重拳、连续拳、迷昏拳。红色拳套 + 白黄冲击光；结尾是一般系的白色冲击 / 星光，不留烟尘 ---------- */
const NMP=['#3a2a1a','#b08a50','#f0e0b0','#fff6c8','#ffffff'], GLOVE=['#4a0a0a','#a01818','#e03a2a','#ff8a6a','#ffd0c0'];
const fxStarP=(c,x,y,r,col)=>{ for(let i=0;i<5;i++){ const a=-1.571+i*1.2566; c.line(x,y,x+Math.cos(a)*r,y+Math.sin(a)*r,2,col); } c.disc(x,y,r*.35,col); };   /* 五角小星星 */
/* 1 百万吨重拳：拳套蓄满力量、身边气流卷起 → 一记重拳冲出、身后速度线 → 命中巨大冲击光、碎石四飞、连震 → 白色冲击圈、星光 */
const fxBaiWanDunZhongQuan=fxPunch8({pal:NMP,fist:GLOVE,bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.1,s*.85,ang,ROCK),
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx,X.fy,16+k*6+p*6,.8,t/70+k*3.1,2.2,3,p,['#3a2a1a','#c8b080','#f0e0b0','#fff6c8','#ffffff']); },
  after:X=>{ const rk=fxRocksUp(X), {tx,ty,th,tw,ph,c}=X; X.knock(1250,700,'translateX(10%) rotate(8deg)','translateX(4%) rotate(-3deg)'); RtFxQuake(c,9,520); setTimeout(()=>RtFxQuake(c,5,360),380);
    return t=>{ rk(t,1230); fxGroundRing(X,t,1230,600,NMP); if(t<1700){ const q=ph(t,1230,1700); c.g.globalAlpha=1-q; c.ring(tx,ty,Math.max(tw,th)*(.3+q*.9),3,NMP[3],.85); c.ring(tx,ty,Math.max(tw,th)*(.2+q*.7),2,NMP[4],.85); c.g.globalAlpha=1; }
      if(t>=1400&&t<2000&&Math.random()<.6) X.star(tx+X.rn(-tw*.6,tw*.6),ty+X.rn(-th*.6,th*.3),2,NMP[3]); }; } });
/* 2 连续拳（2～5 次）：拳头连连挥出，一串拳影冲向对手 → 每一下命中一朵冲击光（战斗里按实际次数往前打） */
const fxLianXuQuan=fxPunch8({pal:NMP,fist:GLOVE,bit:(X,x,y,s)=>X.star(x,y,Math.max(1,s*.6),NMP[3]),
  gather:(X,t,p)=>{ for(let i=0;i<3;i++){ const a=t/90+i*2.1; X.fist(X.fx+Math.cos(a)*14,X.fy+Math.sin(a)*8,.6*p); } },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge'){ X.fist(x,y,1); return; } const n=ph==='rush'?5:3; for(let k=n-1;k>=0;k--){ const o=(k%2?1:-1)*k*3, d=k*9; X.fist(x-X.ux*d+X.nx*o,y-X.uy*d+X.ny*o,1.15-k*.12); } },   /* 一串拳影 */
  after:X=>{ const {tx,ty,th,tw,ph,c}=X; return t=>{ if(t>=1300&&t<1900&&Math.random()<.5) X.star(tx+X.rn(-tw*.6,tw*.6),ty+X.rn(-th*.6,th*.3),2,NMP[3]); }; } });
/* 3 迷昏拳：有节奏地挥拳（拳头一摆一摆）→ 打中 → 对手头上转起粉色螺旋和星星，晕乎乎地摇晃（有时混乱） */
const fxMiHunQuan=fxPunch8({pal:NMP,fist:GLOVE,bit:(X,x,y,s)=>X.star(x,y,Math.max(1,s*.6),'#ffe070'),
  gather:(X,t,p)=>{ const c=X.c; for(let i=0;i<3;i++){ const a=t/150+i*2.1; fxStarP(c,X.fx+Math.cos(a)*20,X.fy-6+Math.sin(a)*8,2+p*1.5,'#ffd34a'); } },
  after:X=>{ const {tx,ty,th,tw,ph,c}=X; ((d,fr,du)=>setTimeout(()=>{ try{ X.tgt&&X.tgt.animate&&X.tgt.animate(fr,{duration:du}); }catch(e){} },d))(1250,[{transform:'none'},{transform:'rotate(-8deg)',offset:.25},{transform:'rotate(7deg)',offset:.5},{transform:'rotate(-5deg)',offset:.75},{transform:'none'}],900);   /* 对手晕得摇来摇去 */
    return t=>{ if(t<1250||t>=2200) return; const al=t<1950?Math.min(1,ph(t,1250,1400)):1-ph(t,1950,2200), hx=tx, hy=ty-th*.62;
      c.g.globalAlpha=al; for(let i=0;i<46;i++){ const q=i/46, a=q*12.5-t/90, r=2+q*16; c.px(hx+Math.cos(a)*r,hy+Math.sin(a)*r*.35,2,q<.5?'#ff4aa8':'#ff9ad0'); }   /* 粉色螺旋 */
      for(let i=0;i<4;i++){ const a=t/220+i*1.571; fxStarP(c,hx+Math.cos(a)*20,hy-4+Math.sin(a)*6,3,'#ffd34a'); } c.g.globalAlpha=1; }; } });   /* 转圈的星星 */
Object.assign(FXF,{5:(h,f,t)=>fxRun(h,f,t,2250,fxBaiWanDunZhongQuan),4:(h,f,t)=>fxRun(h,f,t,2000,fxLianXuQuan),146:(h,f,t)=>fxRun(h,f,t,2300,fxMiHunQuan)});
FXDUR[5]={hit:1210,total:2350}; FXDUR[4]={hit:1210,total:2100,gap:220}; FXDUR[146]={hit:1210,total:2400};

/* ---------- 冲浪 / 浊流（Kris 2026-10-29，照原作 GIF 分镜重做）：① 出招的宝可梦脚下涌起一道巨大的水柱，底部翻起白色浪花 → ② 一整片海水从左下涌上来、
   淹没整个场地，一道道白色浪线往前推 → ③ 对手泡在水里，身边一次次炸起 V 字形的白色水花、水珠飞起 → ④ 海水从左往右退去，露出场地（不留烟尘）。浊流是同一套、换成泥黄色 ---------- */
const SURF_P={water:['#0a3a8a','#1f6ad8','#4aa8ff','#bfe6ff','#ffffff'],mud:['#5a3414','#a8642a','#d8a060','#f4d8b0','#fff4e0']};
const fxSurfGen=P=>c=>{ fxGapless(c); const {fx,fy,tx,ty,th,tw,g,cw,ch,K}=c, W=cw/K, H=ch/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p);
  const bubbles=Array.from({length:22},()=>({x:rn(-1,1),y:rn(0,1),r:rn(2,4.5)})), foam=Array.from({length:9},(_,i)=>({x:(i-4)/4,r:rn(6,11),d:rn(0,200)})), drops=Array.from({length:12},()=>({x:rn(-.9,.9),v:rn(1.5,3.2),d:rn(0,500)}));
  const tgt=c.g.canvas.parentNode.querySelector(window.__fxFrom===false?'#bme':'#bfoe'), HIT=1150, LV=ty+th*.04;
  setTimeout(()=>{ try{ tgt&&tgt.animate&&tgt.animate([{transform:'none'},{transform:'translateY(-6%)',offset:.2},{transform:'translateY(2%)',offset:.45},{transform:'translateY(-5%)',offset:.65},{transform:'none'}],{duration:900}); }catch(e){} },HIT);   /* 在水里一浮一沉 */
  const sheet=(y0,xL,xR,t,al)=>{ if(xR<=xL) return; g.globalAlpha=al; c.rect(xL,y0,xR-xL,H-y0,P[1]); c.rect(xL,y0,xR-xL,4,P[2]);
    for(let r=0;y0+6+r*7<H;r++){ const yy=y0+6+r*7, sp=t/(28+r*3); for(let x=Math.floor(xL);x<xR;x+=2){ const w=Math.sin(x*.16+sp+r)*1.6; if(Math.sin(x*.05+r*1.7+sp*.3)>-.2) c.rect(x,yy+w,2,1,r%2?P[3]:P[4]); } }   /* 一道道往前推的白色浪线 */
    for(let x=Math.floor(xL);x<xR;x+=2) c.rect(x,y0-1+Math.sin(x*.2+t/40)*1.2,2,2,P[4]); g.globalAlpha=1; };
  return t=>{
    /* ① 巨大的水柱 */
    if(t<900){ const p=es(ph(t,0,450)), al=t<650?1:1-ph(t,650,900), x0=fx-tw*.95, x1=fx+tw*.95, top=fy+th*.4-(fy+th*.4+10)*p;
      g.globalAlpha=.62*al; c.rect(x0,top,x1-x0,fy+th*.5-top,P[2]); g.globalAlpha=.8*al;
      for(let r=0;r<8;r++){ const yy=top+((r*14+t/6)%Math.max(1,fy+th*.5-top)); for(let x=x0;x<x1;x+=2) c.rect(x,yy+Math.sin(x*.25+r)*2,2,1,P[4]); }
      bubbles.forEach(b=>{ const by=top+b.y*(fy+th*.5-top); c.ring(fx+b.x*tw*.85,by,b.r,1,P[3],.7); });
      g.globalAlpha=al; foam.forEach(f=>{ const q=ph(t,f.d,f.d+300), r=f.r*q; if(r>1){ const x=fx+f.x*tw*.95, y=fy+th*.45; c.disc(x,y,r+1,P[3]); c.disc(x,y,r,P[4]); c.disc(x+r*.3,y+r*.3,r*.5,P[3]); } }); g.globalAlpha=1; }
    /* ② 海水淹没场地 */
    if(t>=650&&t<2500){ const flow=es(ph(t,650,1050)), back=es(ph(t,1850,2400)), lvl=H-(H-LV)*es(ph(t,650,1100))+back*(H-LV)*.5, xL=W*back, xR=W*Math.min(1,flow*1.3);
      sheet(lvl,xL,xR,t,.92); }
    /* ③ V 字形水花 */
    if(t>=HIT&&t<2000){ [0,260,520].forEach((d,i)=>{ const q=ph(t,HIT+d,HIT+d+380); if(q<=0||q>=1) return; const bx=tx+(i-1)*tw*.28, by=LV+2, hgt=th*(.95+.25*(i%2))*Math.sin(q*3.14), al=1-q*.6;
        g.globalAlpha=al; for(const sd of [-1,1]) for(let k=0;k<3;k++){ const ang=-1.571+sd*(.35+k*.18), L=hgt*(1-k*.22); for(let s2=0;s2<L;s2+=1.5){ const w=Math.max(1,5.5*(1-s2/L)); c.rect(bx+Math.cos(ang)*s2-w/2,by+Math.sin(ang)*s2,w,1.5,k?P[3]:P[4]); } } g.globalAlpha=1; });
      if(t===HIT||c.once) c.once(HIT,t,()=>{ RtFxQuake(c,5,380); });
      drops.forEach(o=>{ const q=ph(t,HIT+o.d,HIT+o.d+600); if(q<=0||q>=1) return; const x=tx+o.x*tw*.8, y=LV-th*.9*Math.sin(q*3.14)*o.v/3; c.disc(x,y,1.8,P[4]); c.px(x,y+2,1,P[3]); }); }   /* 水珠飞起 */
  }; };
const fxSurf2=fxSurfGen(SURF_P.water), fxMuddy=fxSurfGen(SURF_P.mud);
FXF[57]=(h,f,t)=>fxRun(h,f,t,2450,fxSurf2); FXDUR[57]={hit:1330,total:2550};
FXF[330]=(h,f,t)=>fxRun(h,f,t,2450,fxMuddy); FXDUR[330]={hit:1330,total:2550};
FXSTILL.add(57); FXSTILL.add(330);   /* 出招的宝可梦原地不动（水柱就在它身上） */

/* ---------- 水系第二批（Kris 2026-10-29，照原作 GIF 分镜）：泡沫光线、攀瀑、水枪、潮旋、求雨、潜水 ---------- */
const fxBub=(c,x,y,r,al)=>{ c.g.globalAlpha=al; c.ring(x,y,r,1,'#bfe6ff',1); c.ring(x,y,Math.max(1,r-1),1,'#4aa8ff',1); c.disc(x-r*.35,y-r*.35,Math.max(1,r*.28),'#ffffff'); c.g.globalAlpha=1; };   /* 透明泡泡：蓝白圈 + 高光 */
const fxPop=(c,x,y,r,al)=>{ c.g.globalAlpha=al; for(let i=0;i<6;i++){ const a=i*1.047; c.line(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5,x+Math.cos(a)*r,y+Math.sin(a)*r,1,'#ffffff'); } c.g.globalAlpha=1; };   /* 泡泡破掉的白色小星 */
/* 1 泡沫光线：一串泡泡从嘴边弧线飘向对手 → 泡泡把对手围住、越聚越多 → 一个个破掉（白色小星）→ 水滴落下 */
const fxPaoMoGuangXian=c=>{ fxGapless(c); const {fx,fy,tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), HIT=900;
  const bs=Array.from({length:18},(_,i)=>({d:i*32,r:rn(2.5,5),o:rn(-1,1),ex:rn(-.55,.55),ey:rn(-.6,.35),pop:HIT+200+rn(0,600)}));
  return t=>{ bs.forEach(b=>{ const q=ph(t,b.d,b.d+650); if(q<=0||t>b.pop+160) return; let x,y;
      if(q<1){ const e=q; x=fx+(tx+b.ex*tw-fx)*e; y=fy+(ty+b.ey*th-fy)*e-Math.sin(e*3.14)*(18+b.o*10)+Math.sin(t/90+b.d)*2; } else { x=tx+b.ex*tw+Math.sin(t/120+b.d)*2.5; y=ty+b.ey*th+Math.cos(t/140+b.d)*2; }
      if(t<b.pop) fxBub(c,x,y,b.r*(q<1?.6+q*.4:1),1); else fxPop(c,x,y,b.r*1.6,1-(t-b.pop)/160); });
    c.once(HIT+200,t,()=>c.shake());
    if(t>=1500&&t<2100) for(let i=0;i<3;i++) if(Math.random()<.5) c.px(tx+rn(-tw*.5,tw*.5),ty+rn(-th*.3,th*.4),2,'#8fd3ff'); }; };
/* 2 攀瀑（接触）：画面变成一层层波浪状的水墙往上冲 → 泡泡往上冒 → 带着瀑布冲向对手 → 一大团深蓝水花从上方砸在对手身上、水珠四溅（有时畏缩） */
const fxWaveBg=(c,t,al,W,H)=>{ c.g.globalAlpha=al; for(let r=0;r<H/8+2;r++){ const y0=r*8-((t/6)%16); for(let x=0;x<W;x+=3){ const y=y0+((Math.floor(x/9)+r)%2?3:0)+Math.sin(x*.12+t/80)*1.5; c.rect(x,y,3,3,r%2?'#6a9ae8':'#c8d4f4'); c.rect(x,y+3,3,2,'#3a6ad0'); } } c.g.globalAlpha=1; };   /* 锯齿状的水墙纹，往上流 */
const fxPanPu=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const c=X.c; fxWaveBg(c,t,.55*p,c.cw/c.K,c.ch/c.K); for(let i=0;i<3;i++){ const q=((t/700)+i/3)%1; fxBub(c,X.fx+(i-1)*10,X.fy+10-q*30,3+i,p); } },
  proj:(X,x,y,p,ph,t)=>{ const c=X.c; fxWaveBg(c,t,.5,c.cw/c.K,c.ch/c.K); if(ph==='charge') return; for(let k=0;k<5;k++){ const xx=x-X.ux*k*6; c.rect(xx-4,y-30+k*2,8,30,k%2?WTP2[2]:WTP2[3]); c.rect(xx-1,y-30+k*2,2,30,WTP2[4]); } c.disc(x,y,7,WTP2[1]); c.disc(x,y,4,WTP2[4]); },   /* 冲上去的瀑布水柱 */
  after:X=>{ const f=fxWaterAfter(X,true,1250), {tx,ty,th,tw,ph,c,rn}=X, dots=Array.from({length:16},()=>({x:rn(-1,1),y:rn(-1,1),r:rn(1.5,3.5)})); RtFxQuake(c,6,420);
    return t=>{ if(t<1650) fxWaveBg(c,t,.5*(1-ph(t,1350,1650)),c.cw/c.K,c.ch/c.K);
      if(t<1600){ const q=ph(t,1230,1600), y=ty-th*1.2+Math.min(1,q*2.5)*th*1.1; for(let k=0;k<6;k++) c.rect(tx-tw*.35+k*tw*.14,ty-th*1.6,4,y-(ty-th*1.6),k%2?WTP2[2]:WTP2[3]);   /* 从上方砸下的水 */
        c.g.globalAlpha=1-q*.5; c.disc(tx,ty-th*.15,th*.32*(.5+q*.6),'#1a3ad8'); c.disc(tx,ty-th*.15,th*.2*(.5+q*.6),'#4a6aff'); c.g.globalAlpha=1; dots.forEach(d=>c.disc(tx+d.x*tw*.6*(.4+q),ty-th*.15+d.y*th*.45*(.4+q),d.r,'#2a4ae8')); }   /* 深蓝水团 + 四散的水珠 */
      f(t); }; } });
/* 3 水枪：嘴边聚起水 → 喷出一道笔直、前端翻着水花的水柱 → 冲在对手身上，炸开一大团水花 */
const fxShuiQiang=fxBeam8({pal:WTP2,noOrb:true,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ X.c.disc(X.fx+X.ux*4,X.fy,2+p*3,WTP2[3]); for(let i=0;i<5;i++){ const a=i*1.256+t/120, r=14-p*8; fxDrop(X,X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.8,2,a+3.14); } },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; [[9,WTP2[0]],[7,WTP2[1]],[5,WTP2[2]],[2,WTP2[4]]].forEach(([w,col])=>c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,w+(Math.random()<.5?0:1),col));
    for(let i=0;i<6;i++){ const d=X.rn(tail,len), o=X.rn(-6,6); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o,2,WTP2[3]); }
    const hx=fx+ux*len, hy=fy+uy*len; c.disc(hx,hy,6,WTP2[2]); c.disc(hx,hy,4,WTP2[3]); for(let k=0;k<5;k++){ const a=Math.atan2(uy,ux)+3.14+(k-2)*.5; fxDrop(X,hx+Math.cos(a)*6,hy+Math.sin(a)*6,2.2,a); } },   /* 前端翻滚的水花 */
  after:X=>{ const f=fxWaterAfter(X,false,1100), {tx,ty,th,tw,ph,c}=X; return t=>{ if(t<1550){ const q=ph(t,1100,1550); c.g.globalAlpha=1-q; for(let k=0;k<12;k++){ const a=k/12*6.283, r=(6+q*22); fxDrop(X,tx+Math.cos(a)*r,ty+Math.sin(a)*r*.8,3,a); } c.g.globalAlpha=1; } f(t); }; } });
/* 4 潮旋：画面暗成深蓝 → 对手身下卷起一个漩涡，一串串蓝色水泡绕着对手旋转往上冲 → 漩涡把对手困住（被困住 4～5 回合）→ 慢慢消散 */
const fxChaoXuan=c=>{ fxGapless(c); const {tx,ty,th,tw,g,cw,ch}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), bs=Array.from({length:30},()=>({a:rn(0,6.28),d:rn(0,900),r:rn(2.5,6)})), X={c};
  const tgt=c.g.canvas.parentNode.querySelector(window.__fxFrom===false?'#bme':'#bfoe'); setTimeout(()=>{ try{ tgt&&tgt.animate&&tgt.animate([{transform:'none'},{transform:'rotate(-6deg)',offset:.25},{transform:'rotate(6deg)',offset:.5},{transform:'rotate(-4deg)',offset:.75},{transform:'none'}],{duration:900}); }catch(e){} },700);
  return t=>{ const dim=Math.min(ph(t,0,300),t<1900?1:1-ph(t,1900,2250)); g.globalAlpha=.55*dim; g.fillStyle='#0a1a6a'; g.fillRect(0,0,cw,ch); g.globalAlpha=1;
    if(t>=250&&t<2100){ const al=t<1800?1:1-ph(t,1800,2100), base=ty+th*.42; for(let k=0;k<3;k++) fxWaterArc(c,tx,base-k*th*.15,tw*(.6-k*.12),.3,t/(55-k*8),2.6,3,al);   /* 脚下的漩涡 */
      bs.forEach(b=>{ const q=((t-250-b.d)/900); if(q<0) return; const qq=q%1, a=b.a+qq*9, r=tw*(.55-qq*.3), x=tx+Math.cos(a)*r, y=base-qq*th*1.5+Math.sin(a)*r*.25; c.g.globalAlpha=al; c.disc(x,y,b.r*(1-qq*.3),'#1a4ad8'); c.disc(x,y,b.r*.7*(1-qq*.3),'#4a8aff'); c.disc(x-b.r*.3,y-b.r*.3,Math.max(1,b.r*.25),'#bfe6ff'); c.g.globalAlpha=1; }); }   /* 往上旋的蓝色水泡 */
    c.once(700,t,()=>RtFxQuake(c,4,300)); }; };
/* 5 求雨：天色暗下来 → 整个画面下起斜斜的雨（雨丝越下越密）→ 雨慢慢停 */
const fxQiuYu=c=>{ fxGapless(c); const {g,cw,ch,K}=c, W=cw/K, H=ch/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), drops=Array.from({length:90},()=>({x:rn(0,W*1.3),y:rn(0,H),l:rn(6,12),v:rn(.9,1.3),d:rn(0,800)}));
  return t=>{ const al=Math.min(ph(t,0,500),t<1800?1:1-ph(t,1800,2250)); if(al<=0) return; g.globalAlpha=.45*al; g.fillStyle='#0a1630'; g.fillRect(0,0,cw,ch); g.globalAlpha=1;
    drops.forEach(d=>{ if(t<d.d) return; const yy=(d.y+(t-d.d)*.32*d.v)%(H+20)-10, xx=d.x-(yy*.35); c.g.globalAlpha=al*.9; c.line(xx,yy,xx-d.l*.35,yy+d.l,1,'#c8dcff'); c.g.globalAlpha=1; }); }; };   /* 斜雨丝 */
/* 6 潜水（接触）：出招的宝可梦脚下冒起几道水柱、水花四溅，身影潜进水里消失 → 对手脚下冒出水泡 → 从对手正下方冲出，命中星形水花、水珠飞起 → 回到原位 */
const fxQianShui=c=>{ fxGapless(c); const {fx,fy,tx,ty,th,tw,g}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), HIT=1500, X={c};
  const me=fxSelfSprite(c), pil=Array.from({length:4},(_,i)=>({x:(i-1.5)*.35,h:rn(.9,1.4),d:i*60})), spr=Array.from({length:20},()=>({vx:rn(-2.5,2.5),vy:rn(-3.5,-1),d:rn(0,250)}));
  const anim=(el,fr,o)=>{ try{ return el&&el.animate?el.animate(fr,o):null; }catch(e){ return null; } }; let dn=null;
  setTimeout(()=>{ dn=anim(me,[{transform:'none',opacity:1,offset:0},{transform:'translateY(-14%)',opacity:1,offset:.25},{transform:'translateY(70%)',opacity:1,offset:.8},{transform:'translateY(95%)',opacity:0}],{duration:560,easing:'ease-in',fill:'forwards'}); },300);   /* 先往上一跳，再一头扎进水里 */
  setTimeout(()=>{ const up=anim(me,[{transform:'translateY(95%)',opacity:0},{transform:'translateY(40%)',opacity:1,offset:.4},{transform:'none',opacity:1}],{duration:420,fill:'forwards'}); if(dn) dn.cancel(); setTimeout(()=>{ if(up) up.cancel(); },360); },2050);
  const tgt=c.g.canvas.parentNode.querySelector(window.__fxFrom===false?'#bme':'#bfoe'); setTimeout(()=>{ try{ tgt&&tgt.animate&&tgt.animate([{transform:'none'},{transform:'translateY(-22%)',offset:.35},{transform:'translateY(-8%)',offset:.7},{transform:'none'}],{duration:620}); }catch(e){} },HIT);
  const pillars=(x,base,H,t,t0,al)=>pil.forEach(p=>{ const q=ph(t,t0+p.d,t0+p.d+250), h=H*p.h*Math.sin(Math.min(1,q)*1.57)*al; if(h<2) return; const px=x+p.x*tw; g.globalAlpha=.85*al; c.rect(px-3,base-h,6,h,'#4ac8e8'); c.rect(px-1,base-h,2,h,'#e0f8ff'); c.disc(px,base-h,3,'#ffffff'); g.globalAlpha=1; });
  const pool=(x,base,R,t,al)=>{ if(al<=0) return; c.g.globalAlpha=al; for(let yy=-R*.32-1;yy<=R*.32+1;yy++){ const w=(R+1)*Math.sqrt(Math.max(0,1-(yy*yy)/((R*.32+1)**2))); c.rect(x-w,base+yy,w*2,1,'#0a3a8a'); } for(let yy=-R*.32;yy<=R*.32;yy++){ const w=R*Math.sqrt(Math.max(0,1-(yy*yy)/(R*R*.1024))); c.rect(x-w,base+yy,w*2,1,yy<0?'#2a7ad8':'#1f5ac0'); }
      for(let k=0;k<3;k++){ const q=((t/500)+k/3)%1; c.ring(x,base,R*(.25+q*.75),1,'#bfe6ff',.3); } c.g.globalAlpha=1; };   /* 脚下的一汪水：椭圆水面 + 一圈圈涟漪 */
  const sw=me?me.getBoundingClientRect().width*c.cw/c.g.canvas.parentNode.getBoundingClientRect().width/c.K:30;
  const front=(x,base,R,t,al)=>{ if(al<=0) return; c.g.globalAlpha=al; for(let xx=-R;xx<=R;xx+=2){ const top=base-2+Math.sin(xx*.35+t/60)*1.5; const hh=R*.32*Math.sqrt(Math.max(0,1-(xx*xx)/(R*R)))+3; c.rect(x+xx,top,2,hh,'#2a7ad8'); c.rect(x+xx,top+hh*.5,2,hh*.5,'#1f5ac0'); c.rect(x+xx,top,2,2,'#e0f8ff'); } c.g.globalAlpha=1; };   /* 水面挡在身体前面，看起来像身体没入水里 */
  return t=>{ /* ⓪ 没入水中 */ if(t<1100){ const g0=Math.min(1,t/250), al=t<900?g0:1-ph(t,900,1100), base=fy+c.fh*.42, R=sw*.75*g0; pool(fx,base,R,t,al); if(t>=380&&t<950) front(fx,base,R*.95,t,al);
      if(t>=560&&t<1000){ const q=ph(t,560,1000); c.g.globalAlpha=1-q; c.ring(fx,base,R*(.5+q*.9),2,'#ffffff',.3); c.g.globalAlpha=1; for(let i=0;i<10;i++){ const a=-3.14+i*.35, r=R*.5+q*R*.6; c.disc(fx+Math.cos(a)*r,base+Math.sin(a)*r*.6-Math.sin(q*3.14)*10,1.8,'#e0f8ff'); } } }   /* 扎进去溅起的水花圈 */
    /* ① 潜进水里 */ if(t<1000){ const al=t<700?1:1-ph(t,700,1000), base=fy+c.fh*.45; pillars(fx,base,c.fh*1.1,t,0,al); spr.forEach(s=>{ const k=(t-s.d)/80; if(k>0&&k<9) c.disc(fx+s.vx*k*4,base-th*.6+s.vy*k*4+k*k*.6,1.8,'#e0f8ff'); }); }
    if(t>=1950&&t<2400){ const al=t<2200?1:1-ph(t,2200,2400); pool(fx,fy+c.fh*.42,sw*.75,t,al); if(t<2200) front(fx,fy+c.fh*.42,sw*.7,t,1-ph(t,2050,2200)); }   /* 从水里冒回原位 */
    /* ② 对手脚下冒水泡 */ if(t>=1000&&t<HIT){ const q=ph(t,1000,HIT); for(let i=0;i<5;i++){ const a=i*1.256+t/150; fxBub(c,tx+Math.cos(a)*tw*.3*q,ty+th*.42-((t/4+i*9)%20),2+q*2,q); } }
    if(t>=1000&&t<2050) pool(tx,ty+th*.42,tw*.6*Math.min(1,ph(t,1000,1250)),t,t<1800?1:1-ph(t,1800,2050));   /* 对手脚下也冒出一汪水 */
    /* ③ 从正下方冲出 */ if(t>=HIT-120&&t<2100){ const al=t<1800?1:1-ph(t,1800,2100), base=ty+th*.45; pillars(tx,base,th*1.6,t,HIT-120,al);
      const q=ph(t,HIT,HIT+300); if(q<1){ const r=6+q*16; c.g.globalAlpha=1-q; for(let i=0;i<8;i++){ const a=i*.785; c.line(tx+Math.cos(a)*r*.3,ty-th*.2+Math.sin(a)*r*.3,tx+Math.cos(a)*r,ty-th*.2+Math.sin(a)*r,i%2?2:3,i%2?'#bfe6ff':'#ffffff'); } c.disc(tx,ty-th*.2,r*.3,'#4aa8ff'); c.g.globalAlpha=1; }   /* 星形水花 */
      spr.forEach(s=>{ const k=(t-HIT-s.d)/80; if(k>0&&k<10) c.disc(tx+s.vx*k*4,ty-th*.2+s.vy*k*4+k*k*.6,1.8,'#e0f8ff'); }); c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,6,400); }); } }; };
FXSELF.add(240); FXSTILL.add(291);
Object.assign(FXF,{61:(h,f,t)=>fxRun(h,f,t,2150,fxPaoMoGuangXian),127:(h,f,t)=>fxRun(h,f,t,2300,fxPanPu),55:(h,f,t)=>fxRun(h,f,t,2150,fxShuiQiang),250:(h,f,t)=>fxRun(h,f,t,2250,fxChaoXuan),240:(h,f,t)=>fxRun(h,f,t,2250,fxQiuYu),291:(h,f,t)=>fxRun(h,f,t,2450,fxQianShui)});
FXDUR[61]={hit:1280,total:2250}; FXDUR[127]={hit:1210,total:2400}; FXDUR[55]={hit:1060,total:2250}; FXDUR[250]={hit:880,total:2350}; FXDUR[240]={hit:900,total:2350}; FXDUR[291]={hit:1680,total:2500};

/* ---------- 水系第三批（Kris 2026-10-29，前 5 招照原作 GIF 分镜）：加农水炮、喷水、盐水、水流喷射、热水、滔滔冲浪、水流裂破、水流尾 ---------- */
const fxGrabX=(c,pal)=>{ let X=null; fxBeam8({pal,bit:()=>{},beam:()=>{},after:x=>{ X=x; return null; }})(c); return X; };   /* 借 fxBeam8 的工具（knock、gem、star…）给自定义特效用 */
const ZAPC=['#6a5000','#ffd800','#fff6a0','#ffffff'], SCALD=['#1a5a7a','#5ac8e8','#a8f0ff','#e8fcff','#ffffff'];
/* 1 加农水炮：身前凝聚一颗发光的水之能量球，几圈蓝色光环绕着转 → 画面暗下来 → 整个画面变成亮蓝色的水流背景，一颗巨大的水炮彗星带着泡泡轰向对手 → 命中、水花四溅（下回合要休息） */
const fxJiaNongShuiPao=c=>{ const X=fxGrabX(c,WTP2), {fx,fy,tx,ty,th,tw,g,cw,ch,K,ux,uy,nx,ny,L}=c, W=cw/K, H=ch/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p), HIT=1350, ox=fx+ux*10, oy=fy+uy*10, wa=fxWaterAfter(X,true,HIT), bubs=Array.from({length:14},()=>({d:rn(0,1),o:rn(-1,1),r:rn(1.5,3.5)}));
  return t=>{ const dark=Math.min(ph(t,450,900),t<1000?1:0); if(dark>0){ g.globalAlpha=.75*dark; g.fillStyle='#02060e'; g.fillRect(0,0,cw,ch); g.globalAlpha=1; }
    if(t>=1000&&t<2250){ const al=t<1950?Math.min(1,ph(t,1000,1120)):1-ph(t,1950,2250); g.globalAlpha=.55*al; g.fillStyle='#1ab8f0'; g.fillRect(0,0,cw,ch); g.globalAlpha=al;   /* 亮蓝色水流背景 */
      for(let r=0;r<H/6;r++){ const y=r*6+3, sp=(t/(4+r%3))%W; for(let x=-W;x<W;x+=26) c.rect(((x+sp+r*11)%W+W)%W,y,10+(r%4)*3,1,r%2?'#7ae0ff':'#0a7ad0'); } g.globalAlpha=1; }
    if(t<1150){ const p=es(ph(t,100,800)), R=3+p*12+(Math.floor(t/60)%2), al=t<1000?1:1-ph(t,1000,1150);   /* 能量球 + 光环 */
      g.globalAlpha=al; c.disc(ox,oy,R*1.5,'#1f6ad8'); c.disc(ox,oy,R,'#8fd8ff'); c.disc(ox,oy,R*.6,'#e8fcff'); c.disc(ox,oy,R*.3,'#ffffff');
      for(let k=0;k<3;k++){ const rr=R*(1.4+k*.35); for(let i=0;i<26;i++){ const a=i/26*6.283+t/(90-k*20)*(k%2?-1:1); if(i%5===0) continue; c.px(ox+Math.cos(a)*rr*.6,oy+Math.sin(a)*rr,2,k?'#4aa8ff':'#bfe6ff'); } } g.globalAlpha=1; }
    if(t>=1000&&t<2150){ const p=es(ph(t,1000,HIT)), len=L*p, tail=L*es(ph(t,1750,2150)), headR=Math.max(10,th*.38);   /* 水炮彗星：头大尾细 */
      for(let pass=0;pass<4;pass++) for(let d=Math.max(tail,0);d<=len;d+=2){ const q=len?d/len:0, r=(3+q*q*headR)*[1.15,1,.65,.3][pass], wob=Math.sin(d*.2-t/40)*q*2; c.disc(fx+ux*d+nx*wob,fy+uy*d+ny*wob,r,[WTP2[1],'#8fd8ff','#d8f6ff','#ffffff'][pass]); }
      bubs.forEach(b=>{ const d=tail+b.d*(len-tail); if(d>0) fxBub(c,fx+ux*d+nx*b.o*headR*.9,fy+uy*d+ny*b.o*headR*.9-((t/8+b.d*40)%12),b.r,.9); }); }
    c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,10,560); setTimeout(()=>RtFxQuake(c,6,400),360); }); wa(t); }; };
/* 2 喷水：头上喷出一道高高的水柱、水花闪闪发亮往上冲出画面 → 一颗颗水滴从天上落到对手身上 → 落下的地方炸开蓝色星形水花、地面一圈圈水波（HP 越多威力越大） */
const fxPenShui=c=>{ const X=fxGrabX(c,WTP2), {fx,fy,tx,ty,th,tw,g,cw,ch,K}=c, fh=c.fh||th, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), HIT=1350, top0=fy-fh*.35, wa=fxWaterAfter(X,true,HIT+100);
  const sp=Array.from({length:40},()=>({vx:rn(-1.4,1.4),vy:rn(-4,-1.5),d:rn(0,600),s:rn(1,2)})), drops=Array.from({length:9},(_,i)=>({x:rn(-.5,.5),d:900+i*60+rn(0,40),s:rn(2.5,3.5)}));
  return t=>{ if(t<1100){ const p=ph(t,0,350), al=t<850?1:1-ph(t,850,1100), y1=top0-(top0+12)*p;   /* 水柱 */
      g.globalAlpha=al; for(let k=-4;k<=4;k++){ const w=Math.abs(k)>=3?2:3, xx=fx+k*3+Math.sin(t/50+k)*1.2; c.rect(xx-w/2,y1,w,top0-y1,Math.abs(k)>=3?'#4aa8ff':Math.abs(k)?'#bfe6ff':'#ffffff'); } c.rect(fx-10,y1,20,6,'#e0f8ff'); g.globalAlpha=1;
      sp.forEach(o=>{ const k=(t-o.d)/80; if(k<0||k>8) return; const x=fx+o.vx*k*4, y=top0-(top0+12)*Math.min(1,(t-o.d+200)/350)+o.vy*k*-1+k*k*.4; c.g.globalAlpha=al*(1-k/8); c.px(x,y,o.s+1,Math.random()<.5?'#ffffff':'#bfe6ff'); c.g.globalAlpha=1; }); }   /* 闪闪的水花往上冲 */
    drops.forEach(o=>{ const q=ph(t,o.d,o.d+380); if(q<=0||q>=1) return; const x=tx+o.x*tw, y=-10+(ty+th*.2+10)*q; fxDrop(X,x,y,o.s,Math.PI/2); });   /* 水滴落下 */
    drops.forEach((o,i)=>{ const q=ph(t,o.d+380,o.d+700); if(q<=0||q>=1||i%2) return; const x=tx+o.x*tw, y=ty+th*.1, r=3+q*9; c.g.globalAlpha=1-q; for(let k=0;k<8;k++){ const a=k*.785; c.line(x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3,x+Math.cos(a)*r,y+Math.sin(a)*r,2,k%2?'#4aa8ff':'#1f4ad8'); } c.g.globalAlpha=1; });   /* 蓝色星形水花 */
    c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,6,420); }); wa(t); }; };
/* 3 盐水：几道水滴从上方落向对手 → 对手身边炸起 V 字形的白蓝水花 → 一圈圈水波（对手 HP 一半以下时威力加倍） */
const fxYanShui=c=>{ const X=fxGrabX(c,WTP2), {tx,ty,th,tw,g}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), HIT=950, wa=fxWaterAfter(X,true,HIT+250), drops=Array.from({length:12},(_,i)=>({x:rn(-.6,.6),d:200+i*45,s:rn(2,3)})), base=ty+th*.38;
  return t=>{ drops.forEach(o=>{ const q=ph(t,o.d,o.d+420); if(q<=0||q>=1) return; c.g.globalAlpha=.9; c.line(tx+o.x*tw,-10+(base+10)*q-8,tx+o.x*tw,-10+(base+10)*q,1,'#bfe6ff'); fxDrop(X,tx+o.x*tw,-10+(base+10)*q,o.s,Math.PI/2); c.g.globalAlpha=1; });
    [0,200,400].forEach((d,i)=>{ const q=ph(t,HIT+d,HIT+d+420); if(q<=0||q>=1) return; const bx=tx+(i-1)*tw*.3, hgt=th*(.7+.2*(i%2))*Math.sin(q*3.14); g.globalAlpha=1-q*.5;   /* V 字水花 */
      for(const sd of [-1,1]) for(let k=0;k<3;k++){ const ang=-1.571+sd*(.35+k*.2), Lh=hgt*(1-k*.2); for(let s2=0;s2<Lh;s2+=1.5){ const w=Math.max(1,5*(1-s2/Lh)); c.rect(bx+Math.cos(ang)*s2-w/2,base+Math.sin(ang)*s2,w,1.5,k?'#a8c8ff':'#ffffff'); } } g.globalAlpha=1; });
    c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,5,360); }); wa(t); }; };
/* 4 水流喷射（先制 +1，接触）：全身化成一道道水柱高速冲向对手 → 一道大水柱在对手身上冲起、蓝色水珠四溅 */
const fxJetCol=(c,x,y,h,w,al)=>{ c.g.globalAlpha=al; c.rect(x-w/2,y-h,w,h,'#4aa8ff'); c.rect(x-w*.3,y-h,w*.6,h,'#a8e4ff'); c.rect(x-w*.1,y-h,Math.max(1,w*.2),h,'#ffffff'); c.disc(x,y-h,w*.5,'#e0f8ff'); c.g.globalAlpha=1; };
const fxShuiLiuPenShe=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ fxWaterArc(X.c,X.fx,X.fy+X.c.fh*.42,X.c.fh*.4+p*6,.3,t/50,2.6,3,p); for(let k=0;k<3;k++) fxJetCol(X.c,X.fx+(k-1)*8,X.fy+X.c.fh*.42,X.c.fh*(.4+k*.15)*p,4,p*.8); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, h=ph==='rush'?34:26; for(let k=0;k<3;k++){ const ox=x-X.ux*k*9, oy=y-X.uy*k*9+12; fxJetCol(c,ox,oy,h-k*6,7-k,1-k*.2); } for(let i=-2;i<=2;i++) c.line(x-X.ux*14+X.nx*i*4,y-X.uy*14+X.ny*i*4,x-X.ux*34+X.nx*i*4,y-X.uy*34+X.ny*i*4,2,i%2?'#4aa8ff':'#bfe6ff'); },
  after:X=>{ const f=fxWaterAfter(X,true,1230), {tx,ty,th,tw,ph,c,rn}=X, sp=Array.from({length:16},()=>({vx:rn(-2.5,2.5),vy:rn(-4,-1.5),d:rn(0,200)}));
    return t=>{ if(t<1800){ const q=ph(t,1230,1400), al=t<1550?1:1-ph(t,1550,1800); fxJetCol(c,tx,ty+th*.42,th*1.4*q,9,al); }   /* 对手身上冲起的大水柱 */
      sp.forEach(o=>{ const k=(t-1300-o.d)/80; if(k>0&&k<9) c.disc(tx+o.vx*k*4,ty-th*.1+o.vy*k*4+k*k*.6,2.2,'#2a7ae8'); }); f(t); }; } });
/* 5 热水：喷出一道冒着热气的浅蓝色热水 → 打中对手冒出白色水蒸气 → 对手身体变红（有时灼伤），热气往上飘、很快散去 */
const fxReShui=fxBeam8({pal:SCALD,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ for(let i=0;i<4;i++){ const q=((t/600)+i/4)%1; X.c.g.globalAlpha=p*(1-q); X.c.disc(X.fx+X.ux*6+(i-1.5)*5,X.fy-q*16,2+q*3,'#ffffff'); X.c.g.globalAlpha=1; } X.c.disc(X.fx+X.ux*6,X.fy,2+p*4,SCALD[2]); },
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,4,13,SCALD); const {c,fx,fy,ux,uy}=X; for(let i=0;i<3;i++){ const d=X.rn(tail,len); c.g.globalAlpha=.6; c.disc(fx+ux*d,fy+uy*d-X.rn(4,10),X.rn(2,4),'#ffffff'); c.g.globalAlpha=1; } },   /* 冒着热气的热水 */
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, st=Array.from({length:10},()=>({x:rn(-.4,.4),d:rn(0,400),r:rn(3,5)}));
    setTimeout(()=>{ try{ X.tgt&&X.tgt.animate&&X.tgt.animate([{filter:'none'},{filter:'sepia(1) saturate(5) hue-rotate(-35deg) brightness(.95)',offset:.15},{filter:'sepia(1) saturate(5) hue-rotate(-35deg) brightness(.95)',offset:.8},{filter:'none'}],{duration:1100}); }catch(e){} },1150);   /* 对手烫红 */
    return t=>{ if(t<1500){ const q=ph(t,1100,1500); c.g.globalAlpha=1-q; for(let k=0;k<10;k++){ const a=k*.628; fxDrop(X,tx+Math.cos(a)*(5+q*18),ty+Math.sin(a)*(4+q*14),2.5,a); } c.g.globalAlpha=1; }
      st.forEach(o=>{ const q=ph(t,1200+o.d,1900+o.d); if(q<=0||q>=1) return; c.g.globalAlpha=(1-q)*.75; c.disc(tx+o.x*tw+Math.sin(t/120+o.d)*3,ty-th*.3-q*th*.8,o.r*(1+q*.6),'#ffffff'); c.g.globalAlpha=1; }); }; } });   /* 白色热气往上飘、很快散掉 */
/* 6 滔滔冲浪：脚下涌起一道浪、浪上缠着黄色电光 → 带电的巨浪冲向对手 → 拍在对手身上、电光乱窜（有时麻痹） */
const fxTaoTaoChongLang=fxBeam8({pal:WTP2,noOrb:true,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxWaterArc(X.c,X.fx,X.fy+X.c.fh*.42,X.c.fh*.4+p*8,.3,t/60+k*3.1,2.4,3,p); if(p>.4&&Math.floor(t/90)%2) fxBoltP(X.c,X.fx-10,X.fy-12,X.fx+10,X.fy+8,4,4,1,ZAPC); },
  charge:(X,t,p)=>{ fxWave(X,X.fx+6,X.fy+X.c.fh*.45,14+p*12,t,1); fxBoltP(X.c,X.fx-8,X.fy-10,X.fx+12,X.fy+6,4,5,1,ZAPC); },
  beam:(X,t,len,tail)=>{ const {fx,fy,ty,th,BL}=X; if(tail>=BL-2) return; const base=Math.max(fy+X.c.fh*.45,ty+th*.42), x=fx+6+(X.tx-fx)*(len/BL), H=26+20*(len/BL); fxWave(X,x,base,H,t,1);
    for(let k=0;k<2;k++) if(Math.random()<.8) fxBoltP(X.c,x-H*X.rn(.2,1.4),base-H*X.rn(.3,.9),x-H*X.rn(0,.8),base-H*X.rn(.6,1.1),4,4,1,ZAPC); },   /* 浪上的电光 */
  after:X=>{ const f=fxWaterAfter(X,true,1100), {tx,ty,th,tw,ph,c,rn}=X; RtFxQuake(c,6,420);
    return t=>{ if(t<1450){ const p=ph(t,1100,1450); fxWave(X,tx+tw*.4,ty+th*.42,40*(1-p),t,1-p); }
      if(t>=1100&&t<1800&&Math.floor(t/80)%2===0) for(let k=0;k<3;k++){ const a=rn(0,6.28); fxBoltP(c,tx+Math.cos(a)*tw*.6,ty+Math.sin(a)*th*.5,tx+rn(-4,4),ty+rn(-4,4),4,5,1,ZAPC); } f(t); }; } });
/* 7 水流裂破（接触）：全身裹进一团旋转的水球 → 带着水流撞向对手 → 水球炸裂、水珠四射、连震（有时降低防御） */
const fxShuiLiuLiePo=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const R=X.c.fh*.5; for(let k=0;k<3;k++) fxWaterArc(X.c,X.fx,X.fy,R*(.8+k*.12)*(.6+p*.4),.9,t/(45+k*10)*(k%2?-1:1)+k*2,2.6,3,p); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, R=ph==='rush'?17:13; c.g.globalAlpha=.45; c.disc(x,y,R,'#4aa8ff'); c.g.globalAlpha=1; for(let k=0;k<3;k++) fxWaterArc(c,x,y,R*(1-k*.15),.9,t/30*(k%2?-1:1)+k*2,2.6,3,1); c.disc(x-R*.3,y-R*.35,2.5,'#ffffff');
    if(ph==='rush') for(let j=1;j<=6;j++) c.disc(x-X.ux*j*7,y-X.uy*j*7,Math.max(1,R*.45-j),j<3?'#a8e4ff':'#4aa8ff'); },
  after:X=>{ const f=fxWaterAfter(X,true,1230), {tx,ty,th,tw,ph,c,rn}=X, sp=Array.from({length:22},()=>{ const a=rn(0,6.28), v=rn(2,4); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-.8}; }); RtFxQuake(c,8,460); setTimeout(()=>RtFxQuake(c,5,340),360);
    return t=>{ if(t<1550){ const q=ph(t,1230,1550); c.g.globalAlpha=1-q; c.ring(tx,ty,8+q*th*.7,3,'#a8e4ff',.85); c.ring(tx,ty,4+q*th*.5,2,'#ffffff',.85); c.g.globalAlpha=1; }
      const k=(t-1230)/80; if(k>0&&k<10) sp.forEach(o=>fxDrop(X,tx+o.vx*k*4,ty+o.vy*k*4+k*k*.45,2.8*(1-k/14),Math.atan2(o.vy+k*.5,o.vx))); f(t); }; } });
/* 8 水流尾（接触）：尾巴卷起一道水流 → 像惊涛骇浪一样大力甩出一道弧形水浪 → 浪头拍在对手身上、水花冲天 */
const fxShuiLiuWei=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const bx=X.fx-X.ux*14, by=X.fy+10; for(let k=0;k<2;k++) fxWaterArc(X.c,bx,by,10+p*8,.7,t/45+k*3.1,2.6,3,p); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, base=Math.atan2(X.uy,X.ux), a0=ph==='rush'?base+1.6-p*2.4:base+2.4; for(let k=0;k<3;k++) fxWaterArc(c,x-X.ux*8,y-X.uy*8,22-k*4,.9,a0-k*.15,2.2,5-k,1);   /* 大力甩出的弧形水浪 */
    if(ph==='rush') for(let i=0;i<8;i++){ const a=a0-i*.3; fxDrop(X,x-X.ux*8+Math.cos(a)*24,y-X.uy*8+Math.sin(a)*22,2.2,a+1.57); } },
  after:X=>{ const f=fxWaterAfter(X,true,1230), {tx,ty,th,tw,ph,c}=X; RtFxQuake(c,7,440);
    return t=>{ if(t<1650){ const p=ph(t,1230,1650); fxWave(X,tx+tw*.45,ty+th*.42,th*.75*(1-p*.8),t,1-p); } f(t); }; } });   /* 浪头拍下 */
FXBODY.add(710);
SEC[730]={a:'par',ac:10};   /* 滔滔冲浪：有时麻痹 */
Object.assign(FXF,{308:(h,f,t)=>fxRun(h,f,t,2450,fxJiaNongShuiPao),323:(h,f,t)=>fxRun(h,f,t,2450,fxPenShui),362:(h,f,t)=>fxRun(h,f,t,2350,fxYanShui),453:(h,f,t)=>fxRun(h,f,t,2350,fxShuiLiuPenShe),503:(h,f,t)=>fxRun(h,f,t,2250,fxReShui),
  730:(h,f,t)=>fxRun(h,f,t,2300,fxTaoTaoChongLang),710:(h,f,t)=>fxRun(h,f,t,2400,fxShuiLiuLiePo),401:(h,f,t)=>fxRun(h,f,t,2400,fxShuiLiuWei)});
FXDUR[308]={hit:1390,total:2550}; FXDUR[323]={hit:1390,total:2550}; FXDUR[362]={hit:990,total:2450}; FXDUR[453]={hit:1210,total:2450}; FXDUR[503]={hit:1060,total:2350}; FXDUR[730]={hit:1060,total:2400}; FXDUR[710]={hit:1210,total:2500}; FXDUR[401]={hit:1210,total:2500};

/* 滔滔冲浪（Kris 2026-10-29）：和冲浪同一套（水柱 → 海水淹没场地 → V 字水花 → 退水），再加上黄色闪电：水柱上缠着电光、海面上电光乱窜、对手身上电光闪 */
const fxTaoTao2=c=>{ const base=fxSurfGen(SURF_P.water)(c), {fx,fy,tx,ty,th,tw,cw,ch,K}=c, W=cw/K, H=ch/K, rn=c.rnd, LV=ty+th*.04;
  return t=>{ base(t);
    if(t>=100&&t<850&&Math.floor(t/70)%2===0) for(let k=0;k<2;k++){ const y0=fy-th*rn(-.2,.9); fxBoltP(c,fx-tw*.9,y0,fx+tw*.9,y0+rn(-10,10),5,5,2,ZAPC); }   /* 水柱上的电光 */
    if(t>=1000&&t<2200&&Math.floor(t/80)%2===0) for(let k=0;k<3;k++){ const x0=rn(0,W*.9), y0=rn(LV+4,H-6); fxBoltP(c,x0,y0,x0+rn(14,30),y0+rn(-6,6),4,4,1,ZAPC); }   /* 海面上乱窜的电光 */
    if(t>=1150&&t<1900&&Math.floor(t/90)%2===0) for(let k=0;k<3;k++){ const a=rn(0,6.28); fxBoltP(c,tx+Math.cos(a)*tw*.7,ty+Math.sin(a)*th*.6,tx+rn(-4,4),ty+rn(-4,4),4,5,2,ZAPC); }   /* 对手身上的电光 */
  }; };
FXF[730]=(h,f,t)=>fxRun(h,f,t,2450,fxTaoTao2); FXDUR[730]={hit:1330,total:2550}; FXSTILL.add(730);
/* ---------- 水系第 4 批（Kris 2026-10-29）：贝壳夹击、章鱼桶炮、贝壳刃、缩入壳中、狙击、鳃咬、波动冲、蒸汽爆炸、流水旋舞 ---------- */
const SHLP=['#1a1038','#4a3a98','#7a6ad0','#b4a8f0','#ffffff'];   /* 紫色贝壳 */
/* 半边贝壳（侧面看）：x 是开口那条直边，side=-1 往左鼓、1 往右鼓；w 鼓出的宽度、h 半高；壳面上几道竖纹，最外一道颜色深一点 */
const fxShellHalf=(c,x,y,w,h,side,al)=>{ if(al<=0||w<1||h<2) return; c.g.globalAlpha=al;
  for(let yy=-h-1;yy<=h+1;yy++){ const q=Math.min(1,Math.abs(yy)/(h+1)), ww=(w+1)*Math.sqrt(1-q*q); if(ww<1) continue; c.rect(side<0?x-ww:x,y+yy,ww,1,SHLP[0]); }
  for(let yy=-h;yy<=h;yy++){ const q=yy/h, ww=w*Math.sqrt(Math.max(0,1-q*q)); if(ww<1.2) continue;
    for(let s=0;s<4;s++){ const i0=ww*s/4, i1=ww*(s+1)/4-(s<3?.7:0); if(i1-i0<.4) continue; const col=s===3?SHLP[1]:(s===1&&q<-.15)?SHLP[3]:s%2?SHLP[2]:SHLP[1]; c.rect(side<0?x-i1:x+i0,y+yy,i1-i0,1,col); } }
  c.rect(side<0?x-1:x,y-h,1,h*2,SHLP[0]); c.g.globalAlpha=1; };
const fxBlueSpark=(c,x,y,r,al)=>{ c.g.globalAlpha=al; c.line(x-r,y,x+r,y,3,'#1f5ad8'); c.line(x,y-r,x,y+r,3,'#1f5ad8'); c.line(x-r*.8,y,x+r*.8,y,1.5,'#bfe6ff'); c.line(x,y-r*.8,x,y+r*.8,1.5,'#bfe6ff'); c.disc(x,y,r*.35+1,'#4aa8ff'); c.disc(x,y,Math.max(1,r*.2),'#ffffff'); c.g.globalAlpha=1; };   /* 蓝色十字闪光 */
/* 弯月形的刀光：两头尖中间粗，P=[外, 中, 芯] */
const fxBlade2=(c,cx,cy,R,a0,span,w0,al,P)=>{ if(al<=0||Math.abs(span)<.02) return; P=P||['#1f6ad8','#a8e4ff','#ffffff']; c.g.globalAlpha=al; const n=Math.max(16,Math.ceil(R*Math.abs(span)*.9));
  for(let pass=0;pass<3;pass++) for(let i=0;i<=n;i++){ const q=i/n, a=a0+span*q, w=Math.max(1,w0*Math.sin(Math.min(1,q*1.1)*Math.PI)); c.px(cx+Math.cos(a)*R,cy+Math.sin(a)*R*.8,pass===0?w+2:pass===1?w:Math.max(1,w*.4),P[pass]); }
  c.g.globalAlpha=1; };

/* 1 贝壳夹击（接触）：出招的宝可梦手边两片紫色贝壳一开一合 → 冲过去，对手两边冒出两片大贝壳 → 贝壳“啪”地合上把对手整个夹住，壳上闪出几下蓝色闪光 → 贝壳打开消失 → 水花 */
const fxBeiKeJiaJi=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxWaterArc(X.c,X.fx,X.fy,22-p*6,.75,t/90+k*3.1,1.8,3,p*.8); },
  proj:(X,x,y,p,ph,t)=>{ const c=X.c;
    if(ph==='charge'){ const g=3+Math.abs(Math.sin(t/90))*7, al=Math.min(1,p*2); fxShellHalf(c,x-g,y,5+p*3,8+p*4,-1,al); fxShellHalf(c,x+g,y,5+p*3,8+p*4,1,al); return; }   /* ① 两片小贝壳一开一合 */
    const g=ph==='rush'?6+p*8:6; fxShellHalf(c,x+X.ux*6-g,y,7,11,-1,1); fxShellHalf(c,x+X.ux*6+g,y,7,11,1,1);
    if(ph==='rush'){ const W=X.tw*.4, H=X.th*.58, gap=X.tw*.85; fxShellHalf(c,X.tx-gap,X.ty,W,H,-1,p); fxShellHalf(c,X.tx+gap,X.ty,W,H,1,p); } },   /* ② 对手两边冒出两片大贝壳 */
  after:X=>{ const {tx,ty,th,tw,ph,es,c,rn}=X, W=tw*.4, H=th*.58, f=fxWaterAfter(X,false,1950), sk=[1380,1500,1620].map(d=>({d,ox:rn(-W*.6,W*.6),oy:rn(-H*.6,H*.5)}));
    X.knock(1330,560,'scale(.84,1.05)','scale(.92,1.02)');   /* 被夹得扁了一下 */
    return t=>{ if(t<2100){ const cl=es(ph(t,1230,1330)), op=es(ph(t,1800,2000)), gap=tw*.85*(1-cl)+tw*.6*op, al=1-ph(t,1850,2100), jit=(t>1330&&t<1750&&Math.floor(t/60)%2)?1:0;
        if(t<1330){ fxShellHalf(c,tx-gap-7,ty,W,H,-1,.35); fxShellHalf(c,tx+gap+7,ty,W,H,1,.35); }   /* ③ 合上时拖出的残影 */
        fxShellHalf(c,tx-gap-jit,ty,W,H,-1,al); fxShellHalf(c,tx+gap+jit,ty,W,H,1,al); }
      sk.forEach(s=>{ const q=ph(t,s.d,s.d+240); if(q>0&&q<1) fxBlueSpark(c,tx+s.ox,ty+s.oy,4+q*6,1-q*.6); });   /* ④ 壳上的蓝色闪光 */
      f(t); }; } });

/* 2 章鱼桶炮（特殊）：墨汁在嘴边聚成一团 → 喷出一道弯弯曲曲的墨汁 → 糊在对手脸上、对手变黑（有时降低命中）→ 墨汁往下流 → 水花把墨冲掉 */
const INK=['#0a0a14','#1c1c2c','#30304a','#55557a','#9a9ac0'];
const fxInkBlob=(c,x,y,r)=>{ if(r<.6) return; c.disc(x,y,r+1,INK[0]); c.disc(x,y,r,INK[1]); if(r>2) c.disc(x-r*.3,y-r*.3,Math.max(1,r*.45),INK[2]); c.px(x-r*.4,y-r*.45,1.5,INK[4]); };
const fxZhangYuTongPao=fxBeam8({pal:INK,noOrb:true,bit:(X,x,y,s,ang)=>fxInkBlob(X.c,x,y,s*.8),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++){ const a=t/90+k*2.1, r=18-p*10; fxInkBlob(X.c,X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.8,2+p*1.5); } fxInkBlob(X.c,X.fx+X.ux*6,X.fy+X.uy*6,2+p*4); },
  charge:(X,t,p)=>{ fxInkBlob(X.c,X.fx+X.ux*8,X.fy+X.uy*8,6+p*2+(Math.random()<.5?0:1)); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X, pts=[]; for(let d=tail;d<=len;d+=3.5){ const w=Math.sin(d/8-t/40)*3, r=3+Math.sin(d/11+t/60)*1.2+d/BL*1.5; pts.push([fx+ux*d+nx*w,fy+uy*d+ny*w,r]); }
    pts.forEach(q=>c.disc(q[0],q[1],q[2]+1,INK[0])); pts.forEach(q=>c.disc(q[0],q[1],q[2],INK[1])); pts.forEach((q,i)=>{ if(i%3===0) c.px(q[0]-q[2]*.3,q[1]-q[2]*.5,1.5,INK[3]); });   /* 一道弯弯曲曲的墨汁 */
    if(len<BL-1) fxInkBlob(c,fx+ux*len,fy+uy*len,6); },
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, y0=ty-th*.15, bl=Array.from({length:10},()=>({ox:rn(-tw*.38,tw*.38),oy:rn(-th*.2,th*.15),r:rn(3,6),d:rn(0,140)})), dp=Array.from({length:7},()=>({ox:rn(-tw*.35,tw*.35),d:rn(0,300),v:rn(.6,1)})), f=fxWaterAfter(X,false,1700);
    X.knock(950,560,'translateX(6%) rotate(5deg)','translateX(-3%)'); X.anim(980,[{filter:'none'},{filter:'brightness(.3)',offset:.12},{filter:'brightness(.3)',offset:.75},{filter:'none'}],1050);   /* 对手被墨汁糊黑 */
    return t=>{ if(t<1750){ const al=t<1550?1:1-ph(t,1550,1750); c.g.globalAlpha=al; bl.forEach(b=>{ const q=ph(t,1100+b.d,1250+b.d); if(q>0) fxInkBlob(c,tx+b.ox,y0+b.oy+ph(t,1300,1750)*6,b.r*q); });   /* ⑥ 墨汁糊在对手脸上 */
        dp.forEach(o=>{ const q=ph(t,1250+o.d,1250+o.d+600*o.v); if(q<=0||q>=1) return; const x=tx+o.ox, y=y0+q*th*.6; c.line(x,y0,x,y,2,INK[1]); fxInkBlob(c,x,y,2); }); c.g.globalAlpha=1; }   /* ⑦ 一道道往下流的墨 */
      f(t); }; } });

/* 3 贝壳刃（接触）：金色扇贝在头顶亮起 → 冲过去，对手头上也翻出一片扇贝 → 一道浅蓝白色的弯月刀光斩过对手（有时降低防御）→ 黄色光圈、橙色火星四散 → 水花 */
const GLDP=['#4a2a00','#b07a10','#f0c030','#fff0a0','#ffffff'];
const fxScallop=(c,x,y,r,al)=>{ if(al<=0||r<2) return; c.g.globalAlpha=al;   /* 扇贝：半圆壳面 + 放射状的壳纹 + 底下的壳耳 */
  for(let yy=-r-1;yy<=1;yy++){ const w=Math.sqrt(Math.max(0,(r+1)**2-yy*yy)); c.rect(x-w,y+yy,w*2,1,GLDP[0]); }
  for(let yy=-r;yy<=0;yy++){ const w=Math.sqrt(Math.max(0,r*r-yy*yy)); c.rect(x-w,y+yy,w*2,1,yy<-r*.55?GLDP[3]:GLDP[2]); }
  for(let i=1;i<6;i++){ const a=Math.PI+i/6*Math.PI; c.line(x,y,x+Math.cos(a)*r*.92,y+Math.sin(a)*r*.92,1,GLDP[1]); }
  c.rect(x-r*.4,y,r*.8,Math.max(2,r*.3),GLDP[0]); c.rect(x-r*.32,y,r*.64,Math.max(1,r*.2),GLDP[1]); c.g.globalAlpha=1; };
const fxBeiKeRen=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ if(Math.random()<.5) X.star(X.fx+X.rn(-18,18),X.fy+X.rn(-24,8),2,'#fff3b0'); },
  proj:(X,x,y,p,ph,t)=>{ const c=X.c;
    if(ph==='charge'){ fxScallop(c,x,y-16-p*4,4+p*5,Math.min(1,p*2)); return; }   /* ① 头顶亮起金色扇贝 */
    fxScallop(c,x+X.ux*4,y-14,9,1);
    if(ph==='rush'){ fxBlade2(c,x,y,16,Math.atan2(X.uy,X.ux)-1.3,2.6*p,5,1); fxScallop(c,X.tx,X.ty-X.th*.72,7+p*3,p); } },   /* ② 对手头上翻出一片扇贝 */
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, R=Math.max(tw,th)*.6, cx=tx+R*.35, cy=ty-R*.35, sp=Array.from({length:12},()=>{ const a=rn(-2.8,.3), v=rn(1.5,3.2); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v,d:rn(0,120),o:Math.random()<.5}; }), f=fxWaterAfter(X,false,1700);
    X.knock(1260,600,'translateY(-16%) rotate(-8deg)','translateY(-8%) rotate(5deg)');
    return t=>{ if(t<1520){ const q=ph(t,1230,1330), al=t<1380?1:1-ph(t,1380,1520); fxBlade2(c,cx,cy,R,Math.PI*.45,Math.PI*.62*q,8,al); fxBlade2(c,cx+2,cy+2,R*.82,Math.PI*.5,Math.PI*.5*q,4,al*.8); }   /* ③ 弯月刀光斩过对手 */
      if(t<1450) fxScallop(c,tx,ty-th*.72,10,1-ph(t,1250,1450));
      sp.forEach(s=>{ const k=(t-1280-s.d)/80; if(k<=0||k>=7) return; const x=tx+s.vx*k*4, y=ty+s.vy*k*4+k*k*.4; c.g.globalAlpha=1-k/7; if(s.o) c.disc(x,y,1.8,'#ff9a3a'); else c.ring(x,y,2.5,1,'#ffd84a',1); c.g.globalAlpha=1; });   /* ④ 黄色光圈、橙色火星 */
      f(t); }; } });

/* 4 缩入壳中（变化，自己）：两片紫色大贝壳从两边合上，把自己整个包进壳里 → 壳顶冒出几个泡泡 → 壳打开消失 → 橙色光点往上升（防御提高） */
const fxSuoRuKeZhong=c=>{ fxGapless(c); const {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), es=p=>p*p*(3-2*p), W=Math.max(8,tw*.42), H=Math.max(10,th*.6), X={c,ph},
    bub=Array.from({length:6},(_,i)=>({ox:rn(-W*.4,W*.4),d:850+i*90,r:rn(2,3.5)})), orb=Array.from({length:14},()=>({ox:rn(-tw*.6,tw*.6),oy:rn(-th*.1,th*.45),d:rn(0,500),r:rn(2,3.5)}));
  return t=>{ if(t<1650){ const cl=es(ph(t,300,560)), op=es(ph(t,1300,1500)), gap=tw*.8*(1-cl)+tw*.5*op, al=Math.min(ph(t,0,250),1-ph(t,1400,1650)), jit=(t>560&&t<1300&&Math.floor(t/90)%3===0)?1:0;
      if(t>300&&t<560){ fxShellHalf(c,tx-gap-7,ty,W,H,-1,.3*al); fxShellHalf(c,tx+gap+7,ty,W,H,1,.3*al); }   /* 合上时的残影 */
      fxShellHalf(c,tx-gap-jit,ty,W,H,-1,al); fxShellHalf(c,tx+gap+jit,ty,W,H,1,al);
      if(t>560&&t<1300){ c.g.globalAlpha=.4; c.ring(tx,ty,W*1.2,1,'#bfe6ff',H/W*1.05); c.g.globalAlpha=1; } }   /* 合上的壳外一层淡淡的水光 */
    bub.forEach(b=>{ const q=ph(t,b.d,b.d+700); if(q<=0||q>=1) return; const x=tx+b.ox+Math.sin(t/90+b.d)*2, y=ty-H-2-q*th*.6; if(q<.85) fxBub(c,x,y,b.r,1); else fxPop(c,x,y,b.r+1,1-(q-.85)/.15); });   /* 壳顶冒泡泡 */
    orb.forEach(o=>{ const q=ph(t,1550+o.d,2150+o.d); if(q<=0||q>=1) return; const x=tx+o.ox, y=ty+o.oy-q*th*.9; c.g.globalAlpha=q<.7?1:1-(q-.7)/.3; c.disc(x,y,o.r,'#c86a10'); c.disc(x,y,o.r-1,'#ffb04a'); c.px(x-1,y-1,1.5,'#fff0c0'); c.g.globalAlpha=1; });   /* 防御提高：橙色光点往上升 */
    fxArrowsOn(X,t,1600,tx,ty,false,2); }; };

/* 5 狙击（特殊）：准星慢慢锁定对手 → 指尖亮起十字星光 → 一颗水弹拖着长长的白线瞬间射穿过去 → 命中白蓝色的放射状爆光 → 水花 */
const fxReticle=(c,x,y,r,al)=>{ if(al<=0) return; c.g.globalAlpha=al; c.ring(x,y,r+1,1,'#0a2a6a',1); c.ring(x,y,r,1.5,'#a8e4ff',1); c.ring(x,y,r*.4,1,'#e0f8ff',1);
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{ c.line(x+dx*r*.55,y+dy*r*.55,x+dx*r*1.35,y+dy*r*1.35,3,'#0a2a6a'); c.line(x+dx*r*.55,y+dy*r*.55,x+dx*r*1.35,y+dy*r*1.35,1,'#e0f8ff'); }); c.g.globalAlpha=1; };
const fxJuJi=fxBeam8({pal:WTP2,noOrb:true,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const {c,tx,ty,th}=X; fxReticle(c,tx+Math.sin(t/110)*(1-p)*10,ty+Math.cos(t/140)*(1-p)*7,th*.42*(1.6-p*.6),Math.min(1,p*2)); c.disc(X.fx+X.ux*8,X.fy+X.uy*8-2,1+p*2,'#a8e4ff'); },   /* ① 准星晃着慢慢锁定 */
  charge:(X,t,p)=>{ const {c,tx,ty,th}=X; fxReticle(c,tx,ty,th*.42,1); const x=X.fx+X.ux*9, y=X.fy+X.uy*9-2, r=4+p*9; X.star(x,y,r,'#ffffff'); c.line(x-r*.6,y-r*.6,x+r*.6,y+r*.6,1,'#bfe6ff'); c.line(x-r*.6,y+r*.6,x+r*.6,y-r*.6,1,'#bfe6ff'); c.disc(x,y,2.5,'#ffffff'); },   /* ② 指尖的十字星光 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,tx,ty,th}=X, a=Math.atan2(uy,ux), s0=Math.max(tail,len-80); if(t<900) fxReticle(c,tx,ty,th*.42,1); if(len-s0<1) return;
    c.line(fx+ux*s0,fy+uy*s0,fx+ux*len,fy+uy*len,4,'#1f6ad8'); c.line(fx+ux*s0,fy+uy*s0,fx+ux*len,fy+uy*len,2,'#a8e4ff'); const m=s0+(len-s0)*.4; c.line(fx+ux*m,fy+uy*m,fx+ux*len,fy+uy*len,1,'#ffffff');
    for(let i=0;i<4;i++){ const o=X.rn(-10,10), d=X.rn(s0,len); c.line(fx+ux*d+nx*o,fy+uy*d+ny*o,fx+ux*(d-16)+nx*o,fy+uy*(d-16)+ny*o,1,'#e0f8ff'); }   /* 速度线 */
    if(t<900) fxDrop(X,fx+ux*len,fy+uy*len,5,a); },   /* ③ 水弹 */
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, sh=Array.from({length:14},(_,i)=>({a:i/14*6.28+rn(-.2,.2),l:rn(.8,1.35)})), f=fxWaterAfter(X,true,1150);
    return t=>{ const q=ph(t,1100,1450); if(q<1){ const R=Math.max(tw,th)*(.45+q*.6); c.g.globalAlpha=1-q; sh.forEach(s=>{ const ca=Math.cos(s.a), sa=Math.sin(s.a); c.line(tx+ca*R*.3,ty+sa*R*.25,tx+ca*R*s.l,ty+sa*R*s.l*.85,3,'#4aa8ff'); c.line(tx+ca*R*.35,ty+sa*R*.3,tx+ca*R*s.l,ty+sa*R*s.l*.85,1,'#ffffff'); }); c.g.globalAlpha=1; }   /* ④ 放射状爆光 */
      f(t); }; } });

/* 6 鳃咬（接触）：和其他牙、咬类一样——水流绕身 → 冲过去，一张水做的巨口在对手面前张开、越合越快 → 咬下去、水花四溅 */
const SAIJ=['#0a2a6a','#2a7ad8','#e0f8ff','#ffffff'];
const fxSaiYao=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxWaterArc(X.c,X.fx-X.ux*8,X.fy,28-p*6,.75,t/90+k*2.1,1.7,3,.95); },
  proj:(X,x,y,p,ph)=>{ if(ph==='rush') fxJaw(X,X.hx,X.hy,1-p*p,SAIJ); },
  after:X=>{ const f=fxWaterAfter(X,true,1230), {tx,ty,th,tw,ph,c,rn}=X, sp=Array.from({length:14},()=>{ const a=rn(0,6.28), v=rn(1.8,3.4); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-.8}; });
    return t=>{ if(t<1500){ c.g.globalAlpha=1-ph(t,1300,1500); fxJaw(X,X.hx,X.hy,0,SAIJ); c.g.globalAlpha=1; }   /* 咬住不放一下再淡掉 */
      const k=(t-1230)/80; if(k>0&&k<9) sp.forEach(o=>fxDrop(X,tx+o.vx*k*4,ty+o.vy*k*4+k*k*.45,2.6*(1-k/13),Math.atan2(o.vy+k*.5,o.vx))); f(t); }; } });

/* 7 波动冲（接触，反伤）：水从脚下卷上来、把全身包进一层水里 → 带着水流整个撞向对手（身后拖出一道水流）→ 大水花炸开、画面震动 → 水花落下 */
const fxWaterCoat=(X,x,y,R,t,al)=>{ const c=X.c; c.g.globalAlpha=.38*al; c.disc(x,y,R,'#4aa8ff'); c.g.globalAlpha=1; for(let k=0;k<3;k++) fxWaterArc(c,x,y,R*(1-k*.1),.95,t/(40+k*12)*(k%2?-1:1)+k*2.1,2.4,3,al); c.g.globalAlpha=al; c.disc(x-R*.35,y-R*.42,2,'#ffffff'); c.g.globalAlpha=1; };
const fxBoDongChong=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const R=X.c.fh*.55; for(let i=0;i<6;i++){ const a=t/120+i*1.05, r=R*(1.5-p*.5); fxDrop(X,X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.8,2.5,a+1.57); } fxWaterArc(X.c,X.fx,X.fy+X.c.fh*.42,R*(.6+p*.4),.3,t/50,2.6,3,p); },   /* ① 水从脚下卷上来 */
  proj:(X,x,y,p,ph,t)=>{ const R=X.c.fh*.55, c=X.c; if(ph==='charge'){ fxWaterCoat(X,x,y,R*(.7+p*.3),t,Math.min(1,p*1.6)); return; }   /* ② 全身包进水里 */
    if(ph==='rush') for(let j=1;j<=8;j++){ const d=j*R*.35; c.g.globalAlpha=1-j/9; c.disc(x-X.ux*d,y-X.uy*d+Math.sin(t/50+j)*2,Math.max(1,R*.6-j*1.5),j%2?'#4aa8ff':'#a8e4ff'); c.g.globalAlpha=1; }   /* ③ 身后拖出一道水流 */
    fxWaterCoat(X,x,y,R,t,1); },
  after:X=>{ const f=fxWaterAfter(X,true,1230), {tx,ty,th,ph,c,rn}=X, sp=Array.from({length:24},()=>{ const a=rn(-3.1,0), v=rn(2,4.2); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v}; }); RtFxQuake(c,9,480); setTimeout(()=>RtFxQuake(c,5,320),380);
    return t=>{ if(t<1650){ const q=ph(t,1230,1650); c.g.globalAlpha=1-q; c.ring(tx,ty,8+q*th*.9,4,'#4aa8ff',.8); c.ring(tx,ty,6+q*th*.7,2,'#ffffff',.8); c.g.globalAlpha=1; }   /* ④ 水花炸开的水环 */
      const k=(t-1230)/80; if(k>0&&k<11) sp.forEach(o=>fxDrop(X,tx+o.vx*k*4.5,ty+o.vy*k*4.5+k*k*.5,3*(1-k/15),Math.atan2(o.vy+k*.5,o.vx))); f(t); }; } });

/* 8 蒸汽爆炸（火焰鬼专属，特殊）：两只手臂上各亮起一颗粉紫色的蒸汽核、白色的蒸汽弧绕着转 → 两道巨大的白色蒸汽喷向对手 → 对手被金白色的高温蒸汽炸开、身体发红（有时灼伤）→ 热水珠落下 */
const STMC=['#5a1a4a','#c04aa0','#ff8ad8','#ffe0f4','#ffffff'];
const fxSteamOrb=(c,x,y,r,t)=>{ c.disc(x,y,r+2,STMC[0]); c.disc(x,y,r+1,STMC[1]); c.disc(x,y,r*.75,STMC[2]); c.disc(x,y,r*.45,STMC[3]); c.disc(x,y,Math.max(1,r*.2),STMC[4]); for(let i=0;i<4;i++){ const a=t/60+i*1.57; c.px(x+Math.cos(a)*(r+4),y+Math.sin(a)*(r+4),2,STMC[2]); } };
const fxSteamArms=X=>{ const fw=X.c.fw||X.tw, fh=X.c.fh||X.th; return [[X.fx-fw*.32,X.fy-fh*.3],[X.fx+fw*.32,X.fy-fh*.3]]; };
const STB=['#8a9ab4','#e8f0ff','#ffffff'];
const fxZhengQiBaoZha=fxBeam8({pal:['#3a2a50','#a8b8d0','#e8f0ff','#fff6d8','#ffffff'],noOrb:true,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const c=X.c; fxSteamArms(X).forEach(([x,y],i)=>{ fxSteamOrb(c,x,y,2+p*5,t); fxBlade2(c,x,y,10+p*4,t/70*(i?1:-1),2.2,3,p,STB); fxBlade2(c,x,y,13+p*4,t/70*(i?1:-1)+3.14,1.8,2,p*.8,STB); }); },   /* ① 手臂上的蒸汽核 + 白色蒸汽弧 */
  charge:(X,t,p)=>{ const c=X.c; fxSteamArms(X).forEach(([x,y])=>{ fxSteamOrb(c,x,y,7+p*2,t); for(let i=0;i<8;i++){ const a=i*.785+t/90, r=10+p*10; c.line(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.6,x+Math.cos(a)*r,y+Math.sin(a)*r,2,'#ffffff'); } }); },   /* ② 蒸汽核亮到最大、往外喷白光 */
  beam:(X,t,len,tail)=>{ const {c,hx,hy,BL}=X, a=len/BL, b=tail/BL, A=fxSteamArms(X), S=A.map(([x0,y0])=>{ const dx=hx-x0, dy=hy-y0, n=Math.ceil(Math.hypot(dx,dy)/4), pts=[]; for(let i=0;i<=n;i++){ const s=i/n; if(s<b||s>a) continue; const w=3+s*9, j=X.rn(-.4,.4)*w; pts.push([x0+dx*s-dy/Math.hypot(dx,dy)*j,y0+dy*s+dx/Math.hypot(dx,dy)*j,w,s]); } return pts; });
    S.forEach(P=>P.forEach(q=>c.disc(q[0],q[1],q[2],STB[0]))); S.forEach(P=>P.forEach(q=>c.disc(q[0],q[1],q[2]*.7,STB[1]))); S.forEach(P=>P.forEach((q,i)=>{ if(i%2===0) c.disc(q[0],q[1],q[2]*.35,STB[2]); }));   /* ③ 两道巨大的白色蒸汽 */
    A.forEach(([x0,y0])=>{ for(let i=0;i<3;i++){ const s=X.rn(b,a), x=x0+(hx-x0)*s, y=y0+(hy-y0)*s; c.line(x,y,x-(hx-x0)*.12,y-(hy-y0)*.12,1,'#ffffff'); } if(t<1050) fxSteamOrb(c,x0,y0,7,t); }); },
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, R=Math.max(tw,th)*.7, sh=Array.from({length:16},(_,i)=>({a:i/16*6.28+rn(-.15,.15),l:rn(.8,1.3)})), dr=Array.from({length:12},()=>({ox:rn(-tw*.6,tw*.6),d:rn(0,350)})), f=fxWaterAfter(X,true,1550);
    X.anim(1000,[{filter:'none'},{filter:'sepia(1) saturate(5) hue-rotate(-35deg) brightness(1.05)',offset:.2},{filter:'sepia(1) saturate(5) hue-rotate(-35deg) brightness(.95)',offset:.8},{filter:'none'}],950); RtFxQuake(c,8,520);
    return t=>{ const q=ph(t,1100,1650); if(q<1){ const al=q<.55?1:1-(q-.55)/.45, r=R*(.5+q*.6); c.g.globalAlpha=al*.55; c.disc(tx,ty,r*1.25,'#ffb84a'); c.g.globalAlpha=al; c.disc(tx,ty,r,'#ffd84a'); c.disc(tx,ty,r*.75,'#fff3b0'); c.disc(tx,ty,r*.45,'#ffffff');
        sh.forEach(s=>{ const ca=Math.cos(s.a), sa=Math.sin(s.a), L=r*s.l*1.5; c.line(tx+ca*r*.5,ty+sa*r*.45,tx+ca*L,ty+sa*L*.85,2,'#ffffff'); }); c.g.globalAlpha=1; }   /* ④ 金白色的高温蒸汽炸开 */
      dr.forEach(o=>{ const k=ph(t,1450+o.d,1950+o.d); if(k<=0||k>=1) return; fxDrop(X,tx+o.ox,ty-th*.7+k*th*1.1,2.6,Math.PI/2); });   /* ⑤ 热水珠落下 */
      f(t); }; } });

/* 9 流水旋舞（接触，提高速度）：踩着轻快的舞步，三道水带绕着身体由下往上旋转 → 带着旋转的水带冲过去 → 水带缠住对手转几圈 → 水花 → 自己速度提高的箭头 */
const fxLiuShuiXuanWu=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const c=X.c, R=c.fh*.5; for(let k=0;k<3;k++) fxWaterArc(c,X.fx,X.fy+c.fh*(.3-k*.25),R*(.9+k*.1),.3,t/45+k*2.1,2.8,3,p);   /* ① 水带绕身旋转 */
    for(let i=0;i<3;i++){ const a=t/80+i*2.1, q=((t/300)+i/3)%1; c.g.globalAlpha=p*(1-q); c.disc(X.fx+Math.cos(a)*R,X.fy+c.fh*.42-q*8,2,'#a8e4ff'); c.g.globalAlpha=1; } },   /* 舞步溅起的水点 */
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, R=c.fh*.42; for(let k=0;k<2;k++) fxWaterArc(c,x,y+(k?-R*.3:R*.3),R,.35,t/30+k*3.14,2.6,3,1);
    if(ph==='rush') for(let j=1;j<=6;j++){ const d=j*8, a=t/40+j; c.disc(x-X.ux*d+Math.cos(a)*6,y-X.uy*d+Math.sin(a)*6,Math.max(1,3-j*.4),j%2?'#4aa8ff':'#e0f8ff'); } },   /* ② 带着旋转的水带冲过去 */
  after:X=>{ const f=fxWaterAfter(X,true,1700), {tx,ty,th,tw,ph,c,fx,fy}=X, R=Math.max(tw,th)*.6;
    return t=>{ if(t<1850){ const al=t<1650?1:1-ph(t,1650,1850); for(let k=0;k<3;k++) fxWaterArc(c,tx,ty+th*(.25-k*.25),R*(1-k*.08),.32,t/35+k*2.1,2.9,4-k,al); }   /* ③ 水带缠住对手转圈 */
      f(t); fxArrowsOn(X,t,1500,fx,fy,false,2); }; } });   /* ④ 自己速度提高 */

FXSELF.add(110); [834,592,872].forEach(i=>FXBODY.add(i));
SEC[592]={a:'brn',ac:30};
Object.assign(FXF,{128:(h,f,t)=>fxRun(h,f,t,2700,fxBeiKeJiaJi),190:(h,f,t)=>fxRun(h,f,t,2650,fxZhangYuTongPao),534:(h,f,t)=>fxRun(h,f,t,2650,fxBeiKeRen),110:(h,f,t)=>fxRun(h,f,t,2450,fxSuoRuKeZhong),
  745:(h,f,t)=>fxRun(h,f,t,2350,fxJuJi),755:(h,f,t)=>fxRun(h,f,t,2450,fxSaiYao),834:(h,f,t)=>fxRun(h,f,t,2450,fxBoDongChong),592:(h,f,t)=>fxRun(h,f,t,2750,fxZhengQiBaoZha),872:(h,f,t)=>fxRun(h,f,t,2700,fxLiuShuiXuanWu)});
FXDUR[128]={hit:1300,total:2800}; FXDUR[190]={hit:1060,total:2750}; FXDUR[534]={hit:1300,total:2750}; FXDUR[110]={hit:900,total:2550};
FXDUR[745]={hit:1060,total:2450}; FXDUR[755]={hit:1210,total:2550}; FXDUR[834]={hit:1210,total:2550}; FXDUR[592]={hit:1060,total:2850}; FXDUR[872]={hit:1210,total:2800};
/* ---------- 水系第 5 批（Kris 2026-10-30）：活活气泡、蟹钳锤、水蒸气、泼冷水、水波刀、泡影的咏叹调 ---------- */
/* 大泡泡：半透明水色 + 蓝白边 + 一点彩虹色反光 + 左上高光 */
const fxBigBub=(c,x,y,r,t,al)=>{ if(al<=0||r<1) return; c.g.globalAlpha=.28*al; c.disc(x,y,r,'#8fd8ff'); c.g.globalAlpha=al; c.ring(x,y,r+1,1,'#1f6ad8',1); c.ring(x,y,r,1.5,'#a8e4ff',1);
  for(let i=0;i<5;i++){ const a=t/300+i*.25+.6; c.px(x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82,1.5,i%2?'#ffb0e8':'#fff3a0'); }   /* 彩虹色反光 */
  for(let i=0;i<5;i++){ const a=3.6+i*.18; c.px(x+Math.cos(a)*r*.68,y+Math.sin(a)*r*.68,2,'#ffffff'); } c.g.globalAlpha=1; };
const GRNP=['#0a5a2a','#2ac85a','#8affb0','#e8ffe8'];

/* 1 活活气泡（特殊，吸取一半）：小泡泡往嘴边聚、吹成一个闪着彩光的大泡泡 → 大泡泡飘向对手 → 撞上破掉、水花四溅 → 绿色光点从对手身上飞回来 → 自己被绿光和一个大泡泡罩住（回复 HP）*/
const fxHuoHuoQiPao=fxBeam8({pal:WTP2,noOrb:true,bit:(X,x,y,s,ang)=>fxBub(X.c,x,y,Math.max(1.5,s*.7),1),
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; for(let i=0;i<6;i++){ const a=i*1.05+t/200, r=26*(1-p)+6; fxBub(c,fx+ux*8+Math.cos(a)*r,fy+uy*8+Math.sin(a)*r*.8,2,1); } fxBigBub(c,fx+ux*10,fy+uy*10,2+p*6,t,1); },
  charge:(X,t,p)=>{ fxBigBub(X.c,X.fx+X.ux*12,X.fy+X.uy*12,8+p*4+Math.sin(t/40),t,1); },   /* 吹成大泡泡 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(t>=880) return; const d=Math.max(12,len), w=Math.sin(d/18)*4, x=fx+ux*d+nx*w, y=fy+uy*d+ny*w;
    for(let j=1;j<=4;j++){ const dd=d-j*12; if(dd>8) fxBub(c,fx+ux*dd+nx*Math.sin(dd/9+j)*6,fy+uy*dd+ny*Math.sin(dd/9+j)*6,2.5-j*.3,1-j*.18); }   /* 后面跟着几个小泡泡 */
    fxBigBub(c,x,y,12+Math.sin(t/50)*1.2,t,1); },
  after:X=>{ const {tx,ty,th,tw,ph,c,rn,fx,fy}=X, f=fxWaterAfter(X,true,1000), fh=c.fh||th, R=fh*.62, ux=fx, uy=fy+fh*.1,
      gr=Array.from({length:16},()=>({ox:rn(-tw*.4,tw*.4),oy:rn(-th*.4,th*.3),d:rn(0,350),arc:rn(-30,30),s:rn(1.5,3)})), sk=Array.from({length:10},()=>({a:rn(0,6.28),r:rn(.3,1.1),d:rn(0,500)}));
    return t=>{ if(t<1250){ const q=ph(t,1100,1250); fxPop(c,tx,ty,10+q*16,1-q); fxPop(c,tx+5,ty-4,6+q*10,1-q); }   /* ① 大泡泡撞上破掉 */
      gr.forEach(o=>{ const q=ph(t,1200+o.d,1650+o.d); if(q<=0||q>=1) return; const e=q*q*(3-2*q), x=tx+o.ox+(ux-tx-o.ox)*e, y=ty+o.oy+(uy-ty-o.oy)*e-Math.sin(q*3.14)*o.arc; c.disc(x,y,o.s+1,GRNP[0]); c.disc(x,y,o.s,GRNP[1]); c.px(x,y,1.5,GRNP[3]); });   /* ② 绿色光点飞回来 */
      if(t>=1650&&t<2300){ const a=ph(t,1650,1800)*(1-ph(t,2100,2300)); c.g.globalAlpha=.25*a; c.disc(ux,uy,R*1.05,'#5aff9a'); c.g.globalAlpha=1; fxBigBub(c,ux,uy,R*(.85+ph(t,1650,1800)*.15),t,a);   /* ③ 自己被绿光和大泡泡罩住 */
        sk.forEach(s=>{ const q=ph(t,1650+s.d,1950+s.d); if(q>0&&q<1&&Math.floor(t/80)%2) X.star(ux+Math.cos(s.a)*R*s.r,uy+Math.sin(s.a)*R*s.r-q*8,2,q<.5?GRNP[3]:GRNP[2]); }); }   /* 绿色星光闪闪 */
      f(t); }; } });

/* 2 蟹钳锤（接触）：水流绕着钳子转 → 举起大钳子冲过去 → 一只巨大的红色蟹钳从对手头上狠狠砸下 → 水花炸开、画面震动 → 水花落下 */
const CRBP=['#3a0806','#a8281a','#e8583a','#ffb08a','#ffffff'];
const fxPincer=(c,x,y,s,open,al)=>{ if(al<=0) return; c.g.globalAlpha=al;   /* 钳口朝下的大蟹钳：上面是钳掌，下面两根弯弯的钳指，open 越大张得越开 */
  const fing=sd=>{ const pts=[]; for(let i=0;i<=12;i++){ const q=i/12; pts.push([x+sd*s*((.22+open*.32)*(1-q*q)+.06*q+.16*Math.sin(q*3.14)*(.4+open)), y-s*.1+q*s*1.15, s*.24*(1-q*.85)+.6]); } return pts; };
  const F=[fing(-1),fing(1)], palm=[x,y-s*.5,s*.48];
  [[CRBP[0],1.5],[CRBP[1],0],[CRBP[2],-1.2]].forEach(([col,o],k)=>{ c.disc(palm[0],palm[1],palm[2]+o,col); F.forEach(P=>P.forEach(p=>c.disc(p[0],p[1],Math.max(1,p[2]+o),col))); });
  c.disc(palm[0]-s*.2,palm[1]-s*.2,s*.16,CRBP[3]); F.forEach(P=>P.forEach((p,i)=>{ if(i%2===0&&i>1&&i<8) c.px(p[0]-p[2]*.3,p[1],1.5,CRBP[3]); })); c.g.globalAlpha=1; };
const fxXieQianChui=fxPunch8({pal:WTP2,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxWaterArc(X.c,X.fx,X.fy-6,20-p*4,.7,t/50+k*3.1,2.2,3,p); },
  proj:(X,x,y,p,ph,t)=>{ const c=X.c; if(ph==='charge'){ fxPincer(c,x,y-10-p*6,5+p*4,.3+Math.abs(Math.sin(t/110))*.5,Math.min(1,p*2)); return; }   /* ① 钳子一开一合 */
    fxPincer(c,x+X.ux*6,y-12,9,ph==='rush'?.9:.5,1); },
  after:X=>{ const f=fxWaterAfter(X,true,1360), {tx,ty,th,tw,ph,c,rn}=X, S=Math.max(tw,th)*.3, sp=Array.from({length:22},()=>{ const a=rn(-3.1,0), v=rn(2,4); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v}; });
    setTimeout(()=>{ RtFxQuake(c,10,480); },1340);
    return t=>{ if(t<1700){ const dn=ph(t,1230,1340), al=t<1500?1:1-ph(t,1500,1700), y=ty-th*1.2+dn*dn*th*.75; fxPincer(c,tx,y,S,dn<1?.85:.2,al); if(dn<1) for(let i=-2;i<=2;i++) c.line(tx+i*S*.3,y-S*1.2,tx+i*S*.3,y-S*1.2-14,2,'#e0f8ff'); }   /* ② 巨钳从头上砸下（上面拖着速度线）*/
      const k=(t-1340)/80; if(k>0&&k<10) sp.forEach(o=>fxDrop(X,tx+o.vx*k*4.5,ty+th*.3+o.vy*k*4.5+k*k*.5,3*(1-k/14),Math.atan2(o.vy+k*.5,o.vx)));   /* ③ 水花炸开 */
      f(t); }; } });

/* 3 水蒸气（特殊）：嘴边的水咕嘟咕嘟冒泡、滚烫冒白气 → 喷出一道粗粗的滚烫热水，一路冒着白色蒸汽 → 打中对手冲起热水柱、白汽翻滚，对手身体发红 → 热水珠落下 */
const fxShuiZhengQi=fxBeam8({pal:SCALD,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, x=fx+ux*7, y=fy+uy*7; for(let i=0;i<6;i++){ const q=((t/350)+i/6)%1; fxBub(c,x+Math.sin(i*2.3)*6,y+4-q*14,1.5+q*1.5,p*(1-q)); } for(let i=0;i<4;i++){ const q=((t/500)+i/4)%1; c.g.globalAlpha=p*(1-q)*.8; c.disc(x+(i-1.5)*5+Math.sin(t/90+i)*2,y-8-q*18,2+q*3,'#ffffff'); c.g.globalAlpha=1; } c.disc(x,y,2+p*4,SCALD[2]); },   /* ① 咕嘟冒泡 + 白气 */
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,6,16,SCALD); const {c,fx,fy,ux,uy}=X; for(let i=0;i<6;i++){ const d=X.rn(tail,len); c.g.globalAlpha=.7; c.disc(fx+ux*d+X.rn(-3,3),fy+uy*d-X.rn(5,12),X.rn(2.5,5),'#ffffff'); c.g.globalAlpha=1; } for(let i=0;i<3;i++){ const d=X.rn(tail,len); fxBub(c,fx+ux*d,fy+uy*d+X.rn(-4,4),X.rn(1.5,2.5),1); } },   /* ② 粗粗的滚烫热水，一路冒白汽和气泡 */
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, base=ty+th*.42, st=Array.from({length:14},()=>({x:rn(-.5,.5),d:rn(0,350),r:rn(3,6)})), f=fxWaterAfter(X,true,1350);
    X.anim(950,[{filter:'none'},{filter:'sepia(1) saturate(5) hue-rotate(-35deg) brightness(.95)',offset:.15},{filter:'sepia(1) saturate(5) hue-rotate(-35deg) brightness(.95)',offset:.8},{filter:'none'}],800);
    return t=>{ if(t<1500){ const g=ph(t,1100,1220)*(1-ph(t,1350,1500)); for(let i=0;i<5;i++){ const ox=(i-2)*tw*.18, h=th*(.7+((i*3)%4)*.12)*g; if(h<2) continue; c.rect(tx+ox-3,base-h,6,h,SCALD[1]); c.rect(tx+ox-1.5,base-h,3,h,SCALD[3]); c.disc(tx+ox,base-h,3,'#ffffff'); } }   /* ③ 冲起一排热水柱 */
      st.forEach(o=>{ const q=ph(t,1100+o.d,1600+o.d); if(q<=0||q>=1) return; c.g.globalAlpha=(1-q)*.8; c.disc(tx+o.x*tw+Math.sin(t/110+o.d)*3,ty-th*.1-q*th*.7,o.r*(1+q*.5),'#ffffff'); c.g.globalAlpha=1; });   /* 白汽往上翻、很快散掉 */
      f(t); }; } });

/* 4 泼冷水（特殊，降低攻击）：冰冷的水在身前卷成一团、冒着寒气 → 往前一甩，一大团冷水抛到对手头上 → 冷水哗地从头浇下来，对手冷得发抖、身体发青 → 冰晶闪光、攻击下降的箭头 → 水花 */
const CLDP=['#0a2a6a','#3a8ae0','#8fd8ff','#e0f8ff','#ffffff'];
const fxPoLengShui=fxBeam8({pal:CLDP,noOrb:true,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, x=fx+ux*10, y=fy+uy*10; for(let k=0;k<3;k++) fxWaterArc(c,x,y,8+p*6+k*3,.85,t/60+k*2.1,2.2,3,p); if(Math.random()<.5) X.star(x+X.rn(-14,14),y+X.rn(-12,10),2,'#e0f8ff'); },   /* ① 冷水卷成一团、冰光闪闪 */
  charge:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; c.g.globalAlpha=.5; c.disc(fx+ux*12,fy+uy*12-p*6,10+p*3,'#4aa8ff'); c.g.globalAlpha=1; fxWaterArc(c,fx+ux*12,fy+uy*12-p*6,12+p*3,.85,t/40,3.4,3,1); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,tx,ty,th,BL}=X; if(t>=900) return; const q=len/BL, x=fx+(tx-fx)*q, y=fy+(ty-th*.9-fy)*q-Math.sin(q*3.14)*40;   /* ② 抛物线：一大团冷水抛到对手头上 */
    c.g.globalAlpha=.55; c.disc(x,y,11,'#4aa8ff'); c.g.globalAlpha=1; fxWaterArc(c,x,y,12,.8,t/35,3.6,3,1); for(let j=1;j<=6;j++){ const qq=Math.max(0,q-j*.04), xx=fx+(tx-fx)*qq, yy=fy+(ty-th*.9-fy)*qq-Math.sin(qq*3.14)*40; fxDrop(X,xx,yy,3-j*.35,-1.57+q*3.14); } },
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, top=ty-th*.85, base=ty+th*.42, col=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.12+rn(-2,2),d:rn(0,120),w:rn(3,5)})), fr=Array.from({length:9},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.5,th*.3),d:rn(0,500)})), f=fxWaterAfter(X,false,1600);
    X.anim(950,[{transform:'none',filter:'none'},{transform:'translateX(-3%)',filter:'saturate(.25) brightness(1.25) contrast(.9)',offset:.1},{transform:'translateX(3%)',offset:.2},{transform:'translateX(-3%)',offset:.3},{transform:'translateX(3%)',offset:.4},{transform:'translateX(-2%)',offset:.5},{transform:'translateX(2%)',offset:.6},{transform:'none',filter:'saturate(.25) brightness(1.25) contrast(.9)',offset:.8},{transform:'none',filter:'none'}],900);   /* ③ 冷得发抖、身体发青 */
    return t=>{ if(t<1600){ const al=t<1400?1:1-ph(t,1400,1600); col.forEach(o=>{ const q=ph(t,1050+o.d,1300+o.d); if(q<=0) return; const y1=top+(base-top)*q; c.g.globalAlpha=.85*al; c.rect(tx+o.ox-o.w/2,top,o.w,y1-top,'#3a8ae0'); c.rect(tx+o.ox-o.w/4,top,o.w/2,y1-top,'#bfe6ff'); c.g.globalAlpha=al; fxDrop(X,tx+o.ox,y1,3,1.57); c.g.globalAlpha=1; }); }   /* 冷水从头上哗地浇下来 */
      fr.forEach(s=>{ const q=ph(t,1250+s.d,1600+s.d); if(q>0&&q<1&&Math.floor(t/80)%2) X.star(tx+s.ox,ty+s.oy,q<.5?3:2,'#e0f8ff'); });   /* 冰晶闪光 */
      fxArrowsOn(X,t,1450,tx,ty-th*.2,true,2); f(t); }; } });   /* ④ 攻击下降 */

/* 5 水波刀（物理，容易击中要害）：水在身前高速旋转、压成一片刀刃 → 两道弯月形的水刃一前一后旋转着射出去 → 在对手身上交叉斩出一个大“X” → 水珠四溅 → 水花 */
const WBLD=['#0a2a6a','#4aa8ff','#ffffff'];
const fxShuiBoDao=fxBeam8({pal:WTP2,noOrb:true,bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, x=fx+ux*10, y=fy+uy*10; for(let k=0;k<3;k++) fxBlade2(c,x,y,6+p*8,t/40+k*2.1,1.6,2+p*2,p,WBLD); },   /* ① 水高速旋转 */
  charge:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, a=Math.atan2(uy,ux); fxBlade2(c,fx+ux*6,fy+uy*6,14,a-1.2,2.4,4+p*3,1,WBLD); },   /* ② 压成一片刀刃 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,BL}=X; if(t>=900) return; [0,26].forEach((lag,k)=>{ const d=len-lag; if(d<8) return; const x=fx+ux*d, y=fy+uy*d+(k?6:-6); fxBlade2(c,x,y,12,t/45*(k?-1:1)+k,2.6,5,1,WBLD); for(let j=1;j<=3;j++) c.px(x-ux*j*7,y-uy*j*7,2,'#a8e4ff'); }); },   /* ③ 两道水刃旋转着飞 */
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, R=Math.max(tw,th)*.62, sp=Array.from({length:16},()=>{ const a=rn(0,6.28), v=rn(1.8,3.6); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6}; }), f=fxWaterAfter(X,true,1250);
    return t=>{ if(t<1600){ const q1=ph(t,1080,1180), q2=ph(t,1180,1280), al=t<1430?1:1-ph(t,1430,1600);   /* ④ 交叉斩出一个大 X */
        if(q1>0) fxBlade2(c,tx+R*.55,ty-R*.55,R,Math.PI*.55,Math.PI*.55*q1,7,al,WBLD); if(q2>0) fxBlade2(c,tx-R*.55,ty-R*.55,R,Math.PI*.45,-Math.PI*.55*q2,7,al,WBLD); }
      const k=(t-1180)/80; if(k>0&&k<9) sp.forEach(o=>fxDrop(X,tx+o.vx*k*4,ty+o.vy*k*4+k*k*.45,2.6*(1-k/13),Math.atan2(o.vy+k*.5,o.vx))); f(t); }; } });

/* 6 泡影的咏叹调（特殊，西狮海壬专属）：唱起歌，身边飘出一个个音符和水气球 → 一大群水气球随着歌声摇摇晃晃地飘向对手 → 把对手团团围住 → 一个接一个“啪啪”破掉、闪闪发光（对手的灼伤被治好）→ 水花 */
const fxNote2=(c,x,y,s,col,al)=>{ if(al<=0) return; c.g.globalAlpha=al; c.disc(x,y,s*1.2+1,'#0a2a6a'); c.disc(x,y,s*1.2,col); c.line(x+s,y,x+s,y-s*4.2,2.5,'#0a2a6a'); c.line(x+s,y,x+s,y-s*4.2,1,col); c.line(x+s,y-s*4.2,x+s*2.6,y-s*3,2.5,'#0a2a6a'); c.line(x+s,y-s*4.2,x+s*2.6,y-s*3,1,col); c.g.globalAlpha=1; };   /* 像素音符 */
const fxBalloon=(c,x,y,r,t,al)=>{ fxBigBub(c,x,y,r,t,al); c.g.globalAlpha=al; c.px(x,y+r+1.5,2,'#4aa8ff'); c.g.globalAlpha=1; };   /* 水气球：大泡泡 + 底下打个小结 */
const fxPaoYingYongTanDiao=fxBeam8({pal:WTP2,noOrb:true,bit:(X,x,y,s,ang)=>fxBub(X.c,x,y,Math.max(1.5,s*.7),1),
  gather:(X,t,p)=>{ const {c,fx,fy}=X; for(let i=0;i<4;i++){ const q=((t/700)+i/4)%1, a=i*1.6; fxNote2(c,fx+Math.cos(a)*18+Math.sin(t/150+i)*3,fy-6-q*22,1.6,i%2?'#ffb0e8':'#a8e4ff',p*(1-q)); } for(let i=0;i<3;i++){ const q=((t/600)+i/3)%1; fxBalloon(c,fx+(i-1)*14,fy+6-q*18,3+q*2,t,p*Math.min(1,(1-q)*3)); } },   /* ① 唱歌：音符和水气球往上飘 */
  charge:(X,t,p)=>{ const {c,fx,fy}=X; for(let i=0;i<5;i++){ const a=i*1.26+t/300; fxBalloon(c,fx+Math.cos(a)*20,fy-8+Math.sin(a)*12,4,t,1); } },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(t>=900) return; const q=len/BL;
    for(let i=0;i<10;i++){ const qi=Math.max(0,Math.min(1,q*1.15-i*.035)), d=BL*qi, w=Math.sin(qi*9+i*1.7)*(10+i%3*5)*(1-qi*.4)+(i-4.5)*3*(1-qi), x=fx+ux*d+nx*w, y=fy+uy*d+ny*w-Math.sin(t/120+i)*3; fxBalloon(c,x,y,4+i%3,t,1); if(i%3===0) fxNote2(c,x+8,y-6,1.4,i%2?'#ffb0e8':'#a8e4ff',1); } },   /* ② 一大群水气球摇摇晃晃地飘过去 */
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, R=Math.max(tw,th)*.55, bl=Array.from({length:10},(_,i)=>({a:i/10*6.28,r:rn(.75,1),s:rn(4,6),pop:1250+i*55})), f=fxWaterAfter(X,true,1850), nt=Array.from({length:4},(_,i)=>({ox:rn(-tw*.5,tw*.5),d:i*120}));
    return t=>{ bl.forEach(b=>{ const a=b.a+t/500, x=tx+Math.cos(a)*R*b.r, y=ty+Math.sin(a)*R*b.r*.75; if(t<b.pop) fxBalloon(c,x,y,b.s,t,1); else { const q=ph(t,b.pop,b.pop+220); if(q<1){ fxPop(c,x,y,b.s+2+q*6,1-q); if(Math.floor(t/60)%2) X.star(x,y,3,'#ffffff'); } } });   /* ③ 团团围住，再一个接一个破掉 */
      nt.forEach(n=>{ const q=ph(t,1150+n.d,1850+n.d); if(q>0&&q<1) fxNote2(c,tx+n.ox,ty-th*.3-q*th*.6,1.6,n.d%240?'#ffb0e8':'#a8e4ff',1-q); });
      f(t); }; } });

Object.assign(FXF,{733:(h,f,t)=>fxRun(h,f,t,2450,fxHuoHuoQiPao),152:(h,f,t)=>fxRun(h,f,t,2650,fxXieQianChui),876:(h,f,t)=>fxRun(h,f,t,2600,fxShuiZhengQi),886:(h,f,t)=>fxRun(h,f,t,2850,fxPoLengShui),
  895:(h,f,t)=>fxRun(h,f,t,2500,fxShuiBoDao),664:(h,f,t)=>fxRun(h,f,t,3000,fxPaoYingYongTanDiao)});
FXDUR[733]={hit:1060,total:2550}; FXDUR[152]={hit:1360,total:2750}; FXDUR[876]={hit:1060,total:2700}; FXDUR[886]={hit:1100,total:2950}; FXDUR[895]={hit:1100,total:2600}; FXDUR[664]={hit:1060,total:3100};
SEC[733]={dr:50}; SEC[664]={x:'cureBrn'};
/* ---------- 快速折返（Kris 2026-10-30）：全身裹进一团发亮的水 → 带着水一头冲向对手 → 浅蓝色的水花大爆开 → 一个后空翻沿着弧线跳回自己这边（拖着一道水痕）→ 落地溅起一圈水花 → 换下场 ---------- */
const fxKuaiSuZheFan=fxPunch8({pal:['#0a3a7a','#2a8ae8','#6ad0ff','#c8f4ff','#ffffff'],bit:(X,x,y,s,ang)=>fxDrop(X,x,y,s,ang),
  gather:(X,t,p)=>{ const R=X.c.fh*.5; for(let i=0;i<6;i++){ const a=-t/90+i*1.05, r=R*(1.5-p*.5); fxDrop(X,X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.8,2.4,a-1.57); } },   /* ① 水往身上卷 */
  proj:(X,x,y,p,ph,t)=>{ const R=X.c.fh*.5, c=X.c; if(ph==='charge'){ c.g.globalAlpha=.25*p; c.disc(x,y,R*1.2,'#c8f4ff'); c.g.globalAlpha=1; fxWaterCoat(X,x,y,R*(.7+p*.3),t,Math.min(1,p*1.6)); return; }   /* ② 全身裹进一团发亮的水 */
    if(ph==='rush') for(let i=-3;i<=3;i++){ const o=i*R*.22, l=R*(1.2+Math.random()*.8); c.g.globalAlpha=.8; c.line(x-X.ux*R*.6+X.nx*o,y-X.uy*R*.6+X.ny*o,x-X.ux*(R*.6+l)+X.nx*o,y-X.uy*(R*.6+l)+X.ny*o,2,i%2?'#6ad0ff':'#ffffff'); c.g.globalAlpha=1; }   /* ③ 一头冲过去，身后拉出水的速度线 */
    c.g.globalAlpha=.25; c.disc(x,y,R*1.15,'#c8f4ff'); c.g.globalAlpha=1; fxWaterCoat(X,x,y,R,t,1); },
  after:X=>{ const f=fxWaterAfter(X,true,1230), {tx,ty,th,tw,ph,c,rn,fx,fy}=X, R=Math.max(tw,th)*.7, fh=c.fh||th, sh=Array.from({length:18},(_,i)=>({a:i/18*6.28+rn(-.15,.15),l:rn(.7,1.3)})), sp=Array.from({length:12},()=>({a:rn(3.3,6.1),v:rn(1.2,2.4)}));
    return t=>{ const q=ph(t,1230,1550); if(q<1){ const al=1-q, r=R*(.4+q*.7); c.g.globalAlpha=al*.35; c.disc(tx,ty,r,'#c8f4ff'); c.g.globalAlpha=al; sh.forEach(s=>{ const ca=Math.cos(s.a), sa=Math.sin(s.a); c.line(tx+ca*r*.35,ty+sa*r*.3,tx+ca*r*s.l,ty+sa*r*s.l*.85,3,'#2a8ae8'); c.line(tx+ca*r*.4,ty+sa*r*.35,tx+ca*r*s.l,ty+sa*r*s.l*.85,1,'#ffffff'); }); c.g.globalAlpha=1; }   /* ④ 浅蓝色的水花大爆开 */
      const k=ph(t,1350,1800); if(k>0&&k<1){ for(let j=0;j<10;j++){ const kk=Math.max(0,k-j*.035), x=tx+(fx-tx)*kk, y=ty+(fy-ty)*kk-Math.sin(kk*3.14)*th*1.1; c.g.globalAlpha=1-j/10; c.disc(x,y,Math.max(1,fh*.12-j*.5),j%2?'#6ad0ff':'#c8f4ff'); c.g.globalAlpha=1; }   /* ⑤ 后空翻沿着弧线跳回来，拖一道水痕 */
        const x=tx+(fx-tx)*k, y=ty+(fy-ty)*k-Math.sin(k*3.14)*th*1.1; fxWaterArc(c,x,y,fh*.3,.95,-k*12,4.2,3,1); }
      const g=ph(t,1800,2250); if(g>0&&g<1){ const base=fy+fh*.42; c.g.globalAlpha=1-g; c.ring(fx,base,fh*(.3+g*.7),2,'#c8f4ff',.22); c.ring(fx,base,fh*(.2+g*.55),1,'#6ad0ff',.22); c.g.globalAlpha=1; sp.forEach(s=>{ const kk=g*8; fxDrop(X,fx+Math.cos(s.a)*s.v*kk*3,base+Math.sin(s.a)*s.v*kk*3+kk*kk*.35,2.4*(1-g),Math.atan2(Math.sin(s.a)+g,Math.cos(s.a))); }); }   /* ⑥ 落地溅起一圈水花 */
      f(t); }; } });
FXF[812]=(h,f,t)=>fxRun(h,f,t,2500,fxKuaiSuZheFan); FXDUR[812]={hit:1210,total:2600}; FXBODY.add(812);
/* ---------- 根源波动（盖欧卡专属，Kris 2026-10-30）：整个画面卷进深蓝色的漩涡，泡泡往上冒，盖欧卡嘴边亮起青白色的光 → 光一下子炸开、放射出白光 → 无数道青白色的闪耀光线从盖欧卡身后扇形射出、全部汇聚到对手身上 → 对手被一颗发光的水球整个包住 → 水球化成一圈圈蓝色水流绕着对手转开 → 水花 ---------- */
const fxGenYuanBoDong=c=>{ fxGapless(c); const X=fxGrabX(c,WTP2), {fx,fy,tx,ty,th,tw,ux,uy,nx,ny,cw,ch,K}=c, W=cw/K, H=ch/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), R=Math.hypot(W,H)*.7, f=fxWaterAfter(X,true,1350),
    bub=Array.from({length:26},()=>({x:rn(0,W),y:rn(H*.3,H),r:rn(1.5,3.5),v:rn(.05,.1),d:rn(0,500)})), ox=fx+ux*10, oy=fy+uy*10,
    rays=Array.from({length:14},(_,i)=>{ const o=(i-6.5)*rn(7,10), back=rn(20,70); return {x:fx-ux*back+nx*o*2.2,y:fy-uy*back+ny*o*2.2-rn(0,20),d:950+i*22+rn(0,40),jx:rn(-tw*.15,tw*.15),jy:rn(-th*.15,th*.15)}; }),
    sw=Array.from({length:4},(_,i)=>({a:i*1.57,r:rn(.9,1.2)}));
  return t=>{ const g=c.g, ov=Math.min(ph(t,0,350),1-ph(t,1150,1550));
    if(ov>0){ g.globalAlpha=.55*ov; g.fillStyle='#04124a'; g.fillRect(0,0,cw,ch); g.globalAlpha=1;   /* ① 画面卷进深蓝色的漩涡 */
      for(let k=0;k<9;k++){ const a0=k*.698+t/420; for(let i=0;i<80;i++){ const s=i/80, r=8+s*R, a=a0+s*3.2, x=fx+Math.cos(a)*r, y=fy+Math.sin(a)*r*.75; if(x<-4||x>W+4||y<-4||y>H+4) continue; g.globalAlpha=ov*(.35+.5*(1-s)); c.px(x,y,3+s*3,k%3===0?'#4aa8ff':k%3===1?'#1f6ad8':'#8fd8ff'); } } g.globalAlpha=1;
      bub.forEach(b=>{ if(t<b.d) return; const y=b.y-(t-b.d)*b.v*H/100; if(y<-4) return; fxBub(c,b.x+Math.sin(t/200+b.d)*3,y,b.r,ov); }); }   /* 泡泡往上冒 */
    if(t<1000){ const p=ph(t,150,800), r=2+p*9+(Math.random()<.5?0:1); g.globalAlpha=.4; c.disc(ox,oy,r*2,'#4aa8ff'); g.globalAlpha=1; c.disc(ox,oy,r+1,'#4aa8ff'); c.disc(ox,oy,r,'#c8f4ff'); c.disc(ox,oy,r*.55,'#ffffff');
      for(let i=0;i<4;i++){ const a=t/90+i*1.57, d=r+5+((t/30+i*7)%10); c.px(ox+Math.cos(a)*d,oy+Math.sin(a)*d,2,'#ffffff'); } }   /* ② 嘴边亮起青白色的光 */
    if(t>=800&&t<1100){ const q=ph(t,800,1100); g.globalAlpha=1-q; for(let i=0;i<16;i++){ const a=i/16*6.283+.2, L=(i%2?60:36)*(.4+q); c.line(ox+Math.cos(a)*8,oy+Math.sin(a)*8,ox+Math.cos(a)*L,oy+Math.sin(a)*L*.85,i%2?3:2,i%3?'#c8f4ff':'#ffffff'); } c.disc(ox,oy,12*(1-q)+2,'#ffffff'); g.globalAlpha=1; c.once(820,t,()=>c.shake()); }   /* ③ 光炸开、放射出白光 */
    rays.forEach(r=>{ const gq=ph(t,r.d,r.d+130), al=1-ph(t,1350,1550); if(gq<=0||al<=0) return; const ex=tx+r.jx, ey=ty+r.jy, x1=r.x+(ex-r.x)*gq, y1=r.y+(ey-r.y)*gq, x0=r.x+(ex-r.x)*ph(t,r.d+150,1450), y0=r.y+(ey-r.y)*ph(t,r.d+150,1450);
      g.globalAlpha=al; c.line(x0,y0,x1,y1,5,'#2a8ae8'); c.line(x0,y0,x1,y1,3,'#8fe8ff'); c.line(x0,y0,x1,y1,1,'#ffffff'); c.disc(x1,y1,2.5,'#ffffff'); g.globalAlpha=1; });   /* ④ 无数道青白色的光线汇聚到对手身上 */
    if(t>=1250&&t<1500){ const q=ph(t,1250,1500); c.once(1260,t,()=>{ c.shake(); RtFxQuake(c,9,460); }); g.globalAlpha=1-q; for(let i=0;i<12;i++){ const a=i/12*6.283, L=(i%2?40:26)*(.5+q); c.line(tx+Math.cos(a)*6,ty+Math.sin(a)*6,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.85,i%2?3:2,'#ffffff'); } g.globalAlpha=1; }   /* 命中闪光 */
    if(t>=1300&&t<1750){ const q=ph(t,1300,1400), al=1-ph(t,1600,1750), r=Math.max(tw,th)*.62*(.6+q*.4); g.globalAlpha=.45*al; c.disc(tx,ty,r,'#6ad0ff'); g.globalAlpha=al; c.ring(tx,ty,r+1,2,'#1f6ad8',1); c.ring(tx,ty,r-1,1,'#c8f4ff',1); for(let i=0;i<5;i++){ const a=3.6+i*.18; c.px(tx+Math.cos(a)*r*.75,ty+Math.sin(a)*r*.75,2.5,'#ffffff'); } g.globalAlpha=1; }   /* ⑤ 发光的水球把对手包住 */
    if(t>=1650&&t<2250){ const q=ph(t,1650,2250); sw.forEach(s=>fxWaterArc(c,tx,ty+th*.1,Math.max(tw,th)*.6*s.r*(1+q*.5),.4,s.a+t/120,2.4,4,1-q)); }   /* ⑥ 水球化成蓝色水流绕着对手转开 */
    f(t); }; };
FXF[618]=(h,f,t)=>fxRun(h,f,t,2600,fxGenYuanBoDong); FXDUR[618]={hit:1300,total:2700}; FXSTILL.add(618);
/* ---------- 断崖之剑（固拉多专属，Kris 2026-10-30 改）：固拉多跳起来重重砸在地上、地面裂开透出金光 → 岩石色的岩刃从自己脚下一把接一把往对手那边冒出来，由小到大 → 最后一把巨大的岩刃从对手脚下刺出、碎石飞起 → 岩刃碎掉、碎块落回地面 ---------- */
const BLDR0=['#2a0006','#7a0a1a','#c81c30','#ff5a6a','#ffd0d6'], GDY=['#5a2a00','#c87a10','#ffc030','#fff0a0','#ffffff'];
const fxCliffBlade=(c,x,base,h,w,lean,al,P)=>{ if(al<=0||h<2) return; const BLDR=P||BLDR0; c.g.globalAlpha=al;   /* 深红色的巨大岩刃：底下宽、往上收成尖，左暗右亮，中间一道亮棱 */
  for(let y=0;y<=h;y+=1){ const q=y/h, hw=w*Math.pow(1-q,.85)+.5, cx=x+lean*q*h; c.rect(cx-hw-1,base-y,hw*2+2,1.2,BLDR[0]); c.rect(cx-hw,base-y,hw,1.2,BLDR[1]); c.rect(cx,base-y,hw,1.2,BLDR[2]); if(hw>2) c.rect(cx-.5,base-y,1.2,1.2,(y>>2)%3?BLDR[3]:BLDR[4]); if(y%9===0&&hw>3) c.rect(cx+hw*.3,base-y,hw*.5,1,BLDR[3]); }
  c.g.globalAlpha=1; };
const RKB=['#24160a','#5a3a1e','#8a6440','#c8a27a','#f0dcb8'];   /* 岩石色的岩刃 */
const fxDuanYaZhiJian=c=>{ fxGapless(c); const X=fxGrabX(c,GDY), {fx,fy,tx,ty,th,tw,cw,ch,K}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), fh=c.fh||th, fw=c.fw||tw, ub=fy+fh*.42, tb=ty+th*.42, SL=430,
    me=fxSelfSprite(c), st=(()=>{ try{ const a=me&&me.animate?me.animate([{transform:'none'},{transform:'translateY(-22%) scale(.97,1.06)',offset:.42},{transform:'translateY(-24%) scale(.97,1.06)',offset:.6},{transform:'translateY(3%) scale(1.08,.9)',offset:.72},{transform:'translateY(0) scale(.98,1.03)',offset:.84},{transform:'none'}],{duration:600}):null; if(a) a.pause(); return a; }catch(e){ return null; } })(),
    cr=Array.from({length:10},(_,i)=>{ const a=(i/10)*6.283+rn(-.2,.2), pts=[[0,0]]; let x=0,y=0; for(let k=0;k<5;k++){ x+=Math.cos(a)*fw*.17+rn(-3,3); y+=Math.sin(a)*fw*.06+rn(-1.5,1.5); pts.push([x,y]); } return pts; }),
    N=6, bl=Array.from({length:N},(_,i)=>{ const q=(i+.6)/(N+.4); return {x:fx+(tx-fx)*q+rn(-4,4),y:ub+(tb-ub)*q,h:fh*(.22+i*.13),w:4+i*1.3,d:520+i*110,lean:rn(-.15,.15)}; }),
    up=Array.from({length:14},()=>({ox:rn(-tw*.55,tw*.4),vx:rn(-1.6,1.6),vy:rn(-4.4,-2),s:rn(3,6),ang:rn(0,6.28),sp:rn(-.3,.3)})), bx=tx-tw*.12, bh=Math.min(th*1.45,tb-4), bw=Math.max(8,tw*.19), HIT=1250;
  X.knock(HIT+40,640,'translateY(-22%) rotate(-10deg)','translateY(-10%) rotate(6deg)');
  return t=>{ const g=c.g;
    if(st){ if(t<600){ try{ st.currentTime=t; }catch(e){} } else if(!st._d){ st._d=1; try{ st.cancel(); }catch(e){} } }   /* ① 固拉多跳起来、重重砸在地上 */
    c.once(SL,t,()=>{ c.shake(); RtFxQuake(c,9,420); });
    const gl=Math.min(ph(t,SL,SL+250),1-ph(t,1100,1400)); if(gl>0){ g.globalAlpha=.25*gl; g.fillStyle='#c86a00'; g.fillRect(0,0,cw,ch); g.globalAlpha=1; }   /* 地面泛起橙光 */
    if(t>=SL&&t<1400){ const q=ph(t,SL,SL+220), al=1-ph(t,1150,1400); cr.forEach(P=>{ const n=Math.ceil(q*(P.length-1)); for(let i=0;i<n;i++){ g.globalAlpha=al; c.line(fx+P[i][0],ub+P[i][1],fx+P[i+1][0],ub+P[i+1][1],3,'#3a1e08'); c.line(fx+P[i][0],ub+P[i][1],fx+P[i+1][0],ub+P[i+1][1],1.5,'#ffc030'); } }); g.globalAlpha=1;   /* 砸出的裂缝透出金光 */
      const q2=ph(t,SL,SL+350); if(q2<1){ g.globalAlpha=1-q2; for(let k=0;k<2;k++) c.ring(fx,ub,fw*(.3+q2*1.2)*(1-k*.2),2,k?'#c8a27a':'#ffc030',.25); g.globalAlpha=1; } }   /* 冲击圈 */
    bl.forEach((b,i)=>{ const gq=ph(t,b.d,b.d+110), al=1-ph(t,b.d+380,b.d+520); if(gq<=0) return; if(al>0) fxCliffBlade(c,b.x,b.y+2,b.h*(1-(1-gq)**3),b.w,b.lean,al,RKB);   /* ② 一把把岩刃从脚下往对手那边冒出来，一把比一把大 */
      if(gq>0&&gq<1) for(let j=0;j<3;j++) X.gem(b.x+rn(-b.w*1.5,b.w*1.5),b.y-rn(0,b.h*.5),2.5,2,rn(0,6),ROCK);
      if(t>=b.d+380&&t<b.d+700){ const k=(t-b.d-380)/80; for(let j=0;j<4;j++){ const x=b.x+(j-1.5)*b.w*.6+(j%2?1:-1)*k*1.5, y=b.y-b.h*(.2+j*.18)+k*k*.7; if(y<b.y+2) X.gem(x,y,2.5,2,j+k*.4,ROCK); } } });   /* 碎掉、碎块落下 */
    if(t>=HIT&&t<HIT+350){ const q=ph(t,HIT,HIT+350); c.once(HIT+5,t,()=>{ c.shake(); RtFxQuake(c,11,540); }); g.globalAlpha=1-q; for(let i=0;i<14;i++){ const a=-Math.PI*(i/13), r=Math.max(tw,th)*(.3+q*.6), L=r*(i%2?1.8:1.3); c.line(tx+Math.cos(a)*r*.4,tb+Math.sin(a)*r*.4,tx+Math.cos(a)*L,tb+Math.sin(a)*L,i%2?3:2,i%3?'#c8a27a':'#ffe070'); } g.globalAlpha=1; }   /* 命中：地面炸开 */
    if(t>=HIT&&t<2250){ const gq=ph(t,HIT,HIT+120), al=1-ph(t,2000,2250), h=bh*(gq<1?1-(1-gq)**3:1); fxCliffBlade(c,bx,tb+2,h,bw,-.12,al,RKB);   /* ③ 最后一把巨大的岩刃从对手脚下刺出 */
      if(t>HIT+250&&t<HIT+450){ const q=ph(t,HIT+250,HIT+450), y=tb-h*(.2+q*.7), x=bx-.12*(tb-y); X.star(x,y,4,'#ffffff'); X.star(x,y,2,'#f0dcb8'); } }   /* 岩刃上闪过一道光 */
    if(t>=2000&&t<2450) for(let i=0;i<10;i++){ const k=(t-2000)/80, q=i/10, x=bx-.12*q*bh+(i%2?1:-1)*k*2.5, y=tb-bh*q+k*k*.6; if(y<tb+2) X.gem(x,y,4.5,3.5,i+k*.3,ROCK); }   /* ④ 巨大岩刃碎掉、碎块落回地面 */
    up.forEach(r=>{ const k=(t-HIT)/80; if(k<0||k>14) return; const x=tx+r.ox+r.vx*k*3, y=tb+r.vy*k*3+k*k*.45; if(y<=tb+4) X.gem(x,y,r.s,r.s*.8,r.ang+r.sp*k,ROCK); });   /* 碎石飞起再落下 */
    fxGroundRing(X,t,HIT+30,700,['#3a1e08','#8a6440','#c8a27a','#f0dcb8','#fff']); }; };
FXF[619]=(h,f,t)=>fxRun(h,f,t,2550,fxDuanYaZhiJian); FXDUR[619]={hit:1250,total:2650}; FXSTILL.add(619);
/* ---------- 气旋攻击（洛奇亚专属，Kris 2026-10-30）：风一圈圈卷进嘴边、凝成一颗白色的空气球，外面套着转动的风环 → 射出一道螺旋状的空气漩涡：白色的芯、两股风绕着它拧成麻花、一个个风环往前推 → 在对手身上卷成一股小龙卷风、风刃乱斩（容易击中要害）→ 几根银白色的羽毛随风飘落 ---------- */
const AERP=['#1a3a6a','#6aa8e8','#bfe0ff','#eef6ff','#ffffff'];
const fxFeather2=(c,x,y,s,ang,al)=>{ if(al<=0) return; c.g.globalAlpha=al; const ca=Math.cos(ang), sa=Math.sin(ang); for(let i=-4;i<=4;i++){ const w=s*(1-Math.abs(i)/5)*.55, px=x+ca*i*s*.35, py=y+sa*i*s*.35; c.line(px-sa*w,py+ca*w,px+sa*w,py-ca*w,1.5,i%2?'#dfe8f4':'#ffffff'); } c.line(x-ca*s*1.7,y-sa*s*1.7,x+ca*s*1.5,y+sa*s*1.5,1,'#8aa8c8'); c.g.globalAlpha=1; };   /* 银白色羽毛 */
const fxQiXuanGongJi=fxBeam8({pal:AERP,noOrb:true,bit:(X,x,y,s,ang)=>{ X.c.line(x-Math.cos(ang)*s*1.4,y-Math.sin(ang)*s*1.4,x+Math.cos(ang)*s*1.4,y+Math.sin(ang)*s*1.4,2,'#bfe0ff'); },
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, x=fx+ux*10, y=fy+uy*10; for(let k=0;k<4;k++){ const R=34*(1-p)+8+k*4; fxArcP(c,x,y,R,.8,t/70+k*1.57,1.4,3,.9,AERP); } c.disc(x,y,2+p*6,AERP[2]); c.disc(x,y,1+p*4,AERP[4]); },   /* ① 风一圈圈卷进嘴边 */
  charge:(X,t,p)=>{ const {c,fx,fy,ux,uy,nx,ny}=X, x=fx+ux*12, y=fy+uy*12; for(let k=0;k<3;k++){ const a=t/40+k*2.1; c.g.globalAlpha=.9; for(let i=0;i<14;i++){ const b=i/14*6.283, r=12+k*3; c.px(x+nx*Math.cos(b)*r+ux*Math.sin(b)*r*.3*Math.cos(a),y+ny*Math.cos(b)*r+uy*Math.sin(b)*r*.3,2,(i+Math.floor(t/60))%4?AERP[2]:AERP[4]); } c.g.globalAlpha=1; } c.disc(x,y,8+p*2,AERP[1]); c.disc(x,y,7+p*2,AERP[3]); c.disc(x,y,4,AERP[4]); },   /* ② 白色空气球 + 转动的风环 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; if(len-tail<2) return; for(let d=tail;d<=len;d+=2){ const q=(d-tail)/(len-tail+1), w=4+d*.04; for(let s=0;s<2;s++){ const a=d/9-t/35+s*Math.PI, o=Math.sin(a)*w*1.8, z=Math.cos(a); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o,z>0?5:4,'#2a5a98'); c.px(fx+ux*d+nx*o,fy+uy*d+ny*o,z>0?3:2,z>0?(s?AERP[4]:AERP[3]):AERP[1]); } }   /* ③ 两股风拧成麻花 */
    c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,8,'#3a6aa8'); c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,5,AERP[2]); c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,2,AERP[4]);   /* 白色的芯 */
    for(let k=0;k<6;k++){ const d=tail+((t/2.2+k*40)%Math.max(1,len-tail)), r=8+d*.05; c.g.globalAlpha=.85; for(let i=0;i<16;i++){ const b=i/16*6.283; c.px(fx+ux*d+nx*Math.cos(b)*r+ux*Math.sin(b)*r*.25,fy+uy*d+ny*Math.cos(b)*r+uy*Math.sin(b)*r*.25,2,i%2?AERP[3]:AERP[2]); } c.g.globalAlpha=1; } },   /* 一个个风环往前推 */
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, base=ty+th*.42, R=Math.max(tw,th)*.55, sl=Array.from({length:6},(_,i)=>({a:rn(0,3.14),d:i*90,o:rn(-.3,.3)})), fe=Array.from({length:5},()=>({ox:rn(-tw*.7,tw*.7),d:rn(0,350),s:rn(4,6),sw:rn(0,6)}));
    X.knock(1000,700,'translateY(-24%) rotate(-14deg)','translateY(-12%) rotate(8deg)');
    return t=>{ if(t<1800){ const al=t<1550?1:1-ph(t,1550,1800); for(let k=0;k<6;k++){ const yy=base-k*th*.2, r=R*(.45+k*.14), a=t/60+k*.8; c.g.globalAlpha=al*.9; for(let pass=0;pass<2;pass++) for(let i=0;i<30;i++){ const b=a+i/30*5; c.px(tx+Math.cos(b)*r,yy+Math.sin(b)*r*.25,pass?2.5:4.5,pass?(i<9?AERP[4]:i<20?AERP[3]:AERP[2]):'#3a6aa8'); } } c.g.globalAlpha=1; }   /* ④ 卷成一股小龙卷风 */
      sl.forEach(s=>{ const q=ph(t,1050+s.d,1200+s.d); if(q<=0||q>=1) return; const L=R*1.3, ca=Math.cos(s.a), sa=Math.sin(s.a), x0=tx-ca*L+sa*R*s.o, y0=ty-sa*L*.8, x1=x0+ca*L*2*q, y1=y0+sa*L*1.6*q; c.g.globalAlpha=1-q*.5; c.line(x0,y0,x1,y1,5,'#2a5a98'); c.line(x0,y0,x1,y1,3,AERP[2]); c.line(x0,y0,x1,y1,1.5,AERP[4]); c.g.globalAlpha=1; });   /* 风刃乱斩 */
      fe.forEach(f=>{ const q=ph(t,1500+f.d,2350+f.d); if(q<=0||q>=1) return; fxFeather2(c,tx+f.ox+Math.sin(q*6+f.sw)*8,ty-th*.6+q*th*1.1,f.s,.6+Math.sin(q*6+f.sw)*.5,q<.8?1:(1-q)*5); }); }; } });   /* ⑤ 银白色的羽毛随风飘落 */
HICRIT.add(177);
FXF[177]=(h,f,t)=>fxRun(h,f,t,2550,fxQiXuanGongJi); FXDUR[177]={hit:1060,total:2650};
/* ---------- 加长蓄力（Kris 2026-10-30）：在原来的特效前面加一段 PRE 毫秒的蓄力；原特效里的 setTimeout 一起往后挪 ---------- */
const fxPreWrap=(PRE,pre,main)=>c=>{ const st=window.setTimeout, P=pre(c); window.setTimeout=(f,d,...r)=>st(f,(d||0)+PRE,...r); let draw; try{ draw=main(c); } finally{ window.setTimeout=st; } return t=>{ if(t<PRE+200) P(t); if(t>=PRE) draw(t-PRE); }; };
const fxBodyBox=c=>{ const me=fxSelfSprite(c), host=c.g.canvas.parentNode; if(!me) return {x:c.fx,y:c.fy,w:c.fw||20,h:c.fh||20}; const r=me.getBoundingClientRect(), h=host.getBoundingClientRect(); return {x:(r.left-h.left+r.width/2)/5,y:(r.top-h.top+r.height*.55)/5,w:r.width/5*.8,h:r.height/5*.8}; };
/* 断崖之剑的蓄力：画面暗下来泛红 → 固拉多脚下的地面烧成熔岩、一圈圈发亮 → 全身冒出橙红色的火光、火星往上飘 → 地上的岩块一块块浮起来绕着身体转 → 金色的大地之力从四面八方汇进身体 → 金光一闪，接着跳起来砸地 */
const fxPreGroudon=c=>{ const B=fxBodyBox(c), rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), g=c.g, {cw,ch,K}=c, W=cw/K, H=ch/K, feet=B.y+B.h*.5,
    rk=Array.from({length:10},(_,i)=>({a:i/10*6.283,r:rn(.75,1),s:rn(3,5.5),d:120+i*35,ang:rn(0,6)})), em=Array.from({length:22},()=>({ox:rn(-.55,.55),d:rn(0,600),v:rn(.6,1)})), sk=Array.from({length:14},(_,i)=>{ const a=i/14*6.283+rn(-.2,.2); return {a,d:rn(250,520),R:Math.hypot(W,H)*.45}; }), X={c};
  return t=>{ const p=ph(t,0,350), out=1-ph(t,700,900); if(out<=0) return;
    g.globalAlpha=.35*p*out; g.fillStyle='#3a0a00'; g.fillRect(0,0,cw,ch); g.globalAlpha=1;   /* ① 画面暗下来泛红 */
    for(let k=0;k<3;k++){ const q=((t/420)+k/3)%1, r=B.w*(.4+q*.9); g.globalAlpha=p*out*(1-q); c.ring(B.x,feet,r,2,k%2?'#ffb020':'#ff5a10',.25); g.globalAlpha=1; }   /* ② 脚下熔岩一圈圈发亮 */
    g.globalAlpha=.6*p*out; for(let yy=-B.h*.1;yy<=B.h*.1;yy+=1.2){ const w=B.w*.9*Math.sqrt(Math.max(0,1-(yy/(B.h*.1))**2)); c.rect(B.x-w,feet+yy,w*2,1.2,(Math.floor(yy+t/50)%3)?'#ff6a10':'#ffd040'); } g.globalAlpha=1;
    for(let i=0;i<26;i++){ const a=i/26*6.283, fl=Math.sin(t/45+i*2.3)*.5+.5, x=B.x+Math.cos(a)*B.w*.62, y=B.y+Math.sin(a)*B.h*.58, s=2+fl*3*p; g.globalAlpha=p*out*.85; c.disc(x,y-fl*3,s+1,'#c81c10'); c.disc(x,y-fl*3,s,'#ff7a20'); c.disc(x,y-fl*3,Math.max(1,s*.5),'#ffe070'); g.globalAlpha=1; }   /* ③ 全身冒出橙红色的火光 */
    em.forEach(e=>{ const q=((t-e.d)/700*e.v); if(q<=0||q>=1) return; g.globalAlpha=out*(1-q); c.px(B.x+e.ox*B.w*1.3+Math.sin(t/90+e.d)*2,feet-q*B.h*1.4,2,q<.4?'#ffe070':'#ff7a20'); g.globalAlpha=1; });   /* 火星往上飘 */
    rk.forEach(r=>{ const q=ph(t,r.d,r.d+300); if(q<=0) return; const a=r.a+t/700, x=B.x+Math.cos(a)*B.w*.85*r.r, y=feet-q*B.h*(.35+r.r*.3)+Math.sin(a)*B.h*.12+Math.sin(t/120+r.a)*2; g.globalAlpha=out; fxGrabRock(c,x,y,r.s,r.ang+t/300); g.globalAlpha=1; });   /* ④ 岩块浮起来绕着身体转 */
    sk.forEach(s=>{ const q=ph(t,s.d,s.d+260); if(q<=0||q>=1) return; const r0=s.R*(1-q), r1=s.R*Math.max(0,1-q-.25), ca=Math.cos(s.a), sa=Math.sin(s.a); c.line(B.x+ca*r0,B.y+sa*r0*.8,B.x+ca*r1,B.y+sa*r1*.8,2,'#ffc030'); c.line(B.x+ca*r0,B.y+sa*r0*.8,B.x+ca*r1,B.y+sa*r1*.8,1,'#ffffff'); });   /* ⑤ 金色的大地之力汇进身体 */
    if(t>=620&&t<900){ const q=ph(t,620,900); g.globalAlpha=.75*(1-q); c.disc(B.x,B.y,B.w*(.4+q*.8),'#ffe070'); c.disc(B.x,B.y,B.w*(.25+q*.6),'#ffffff'); g.globalAlpha=1; c.once(630,t,()=>c.shake()); } }; };   /* ⑥ 金光一闪 */
const fxGrabRock=(c,x,y,s,ang)=>{ const ca=Math.cos(ang), sa=Math.sin(ang), m=Math.ceil(s); for(let yy=-m;yy<=m;yy++) for(let xx=-m;xx<=m;xx++){ const u=xx*ca+yy*sa, v=-xx*sa+yy*ca, d=Math.abs(u)/s+Math.abs(v)/(s*.8); if(d>1) continue; c.rect(Math.round(x)+xx,Math.round(y)+yy,1,1,d>.72?ROCK[0]:v<0?(u>0?ROCK[3]:ROCK[2]):ROCK[1]); } };   /* 小岩块 */
/* 气旋攻击的蓄力：画面暗下来泛蓝 → 洛奇亚身边刮起三圈斜斜的大风环、越转越快 → 四面八方的风线卷着往嘴边吸 → 几根银白羽毛绕着身体转 → 嘴边一闪，接着凝成空气球 */
const fxPreLugia=c=>{ const B=fxBodyBox(c), rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), g=c.g, {cw,ch,K,fx,fy,ux,uy}=c, W=cw/K, H=ch/K, mx=fx+ux*10, my=fy+uy*10,
    wl=Array.from({length:18},(_,i)=>({a:i/18*6.283+rn(-.15,.15),d:rn(150,520),R:Math.hypot(W,H)*.5})), fe=Array.from({length:6},(_,i)=>({a:i/6*6.283,s:rn(4,6)}));
  return t=>{ const p=ph(t,0,300), out=1-ph(t,650,850); if(out<=0) return;
    g.globalAlpha=.3*p*out; g.fillStyle='#061a3a'; g.fillRect(0,0,cw,ch); g.globalAlpha=1;   /* ① 画面暗下来泛蓝 */
    for(let k=0;k<3;k++){ const tilt=[-.35,.1,.45][k], sp=t/(260-k*50)*(1+t/600), rx=B.w*(.75+k*.12), ry=B.h*(.22+k*.05); for(let pass=0;pass<2;pass++) for(let i=0;i<34;i++){ const b=sp+i/34*4.4, x0=Math.cos(b)*rx, y0=Math.sin(b)*ry, x=B.x+x0*Math.cos(tilt)-y0*Math.sin(tilt), y=B.y+x0*Math.sin(tilt)+y0*Math.cos(tilt); g.globalAlpha=p*out*(i/34); c.px(x,y,pass?2.5:4.5,pass?(i>24?'#ffffff':i>12?'#bfe0ff':'#6aa8e8'):'#2a5a98'); } } g.globalAlpha=1;   /* ② 三圈斜斜的大风环、越转越快 */
    wl.forEach(w=>{ const q=ph(t,w.d,w.d+300); if(q<=0||q>=1) return; const a=w.a+q*1.4, r0=w.R*(1-q), r1=w.R*Math.max(0,1-q-.18), a1=a+.25; c.line(mx+Math.cos(a)*r0,my+Math.sin(a)*r0*.8,mx+Math.cos(a1)*r1,my+Math.sin(a1)*r1*.8,4,'#2a5a98'); c.line(mx+Math.cos(a)*r0,my+Math.sin(a)*r0*.8,mx+Math.cos(a1)*r1,my+Math.sin(a1)*r1*.8,2,'#eef6ff'); });   /* ③ 风线卷着往嘴边吸 */
    fe.forEach(f=>{ const a=f.a+t/220, r=B.w*(.9-ph(t,0,800)*.3); fxFeather2(c,B.x+Math.cos(a)*r,B.y+Math.sin(a)*r*.4,f.s,a+1.57,p*out); });   /* ④ 羽毛绕着身体转 */
    if(t>=560&&t<850){ const q=ph(t,560,850); g.globalAlpha=1-q; c.disc(mx,my,4+q*14,'#bfe0ff'); c.disc(mx,my,3+q*8,'#ffffff'); for(let i=0;i<8;i++){ const a=i*.785, L=10+q*26; c.line(mx+Math.cos(a)*6,my+Math.sin(a)*6,mx+Math.cos(a)*L,my+Math.sin(a)*L,2,'#ffffff'); } g.globalAlpha=1; c.once(570,t,()=>c.shake()); } }; };   /* ⑤ 嘴边一闪 */
FXF[619]=(h,f,t)=>fxRun(h,f,t,2550+750,fxPreWrap(750,fxPreGroudon,fxDuanYaZhiJian)); FXDUR[619]={hit:1250+750,total:2650+750};
/* ---------- 气旋攻击 第三版（Kris 2026-10-30，按分镜）：① 振翅蓄力：洛奇亚用力扇了两下翅膀，翅膀两边甩出弯弯的风线，画面暗下来泛蓝 → ② 生成气旋：以洛奇亚为中心卷起一个巨大的白蓝色漩涡、越转越快，嘴边凝出空气球 → ③ 气流冲击：一圈圈空气涡环从嘴边连续射出、越飞越大，中间一道白色气流 → ④ 命中对手：对手被卷进一个巨大的气旋里，碎石跟着漩涡乱飞，对手被卷起来 → 漩涡散成风线，银白羽毛飘落 ---------- */
const fxSpiralW=(c,cx,cy,R,ry,rot,arms,al,n)=>{ if(al<=0||R<2) return; n=Math.max(n||56,Math.round(R*1.8)); for(let pass=0;pass<2;pass++) for(let k=0;k<arms;k++) for(let i=0;i<n;i++){ const s=i/n, r=R*(.06+s*.94), a=rot+k*6.283/arms+s*3.8, x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r*ry; c.g.globalAlpha=al*(1-s*.55); c.px(x,y,pass?1.5+s*2.5:3.5+s*3,pass?(s<.3?'#ffffff':s<.65?'#dcefff':'#8fc4f4'):'#2a5a98'); } c.g.globalAlpha=1; };
const fxAeroRing=(c,x,y,ux,uy,nx,ny,r,al)=>{ if(al<=0) return; c.g.globalAlpha=al; for(let pass=0;pass<2;pass++) for(let i=0;i<30;i++){ const b=i/30*6.283, px=x+nx*Math.cos(b)*r+ux*Math.sin(b)*r*.32, py=y+ny*Math.cos(b)*r+uy*Math.sin(b)*r*.32; c.px(px,py,pass?2.5:4.5,pass?(Math.sin(b)>0?'#ffffff':'#bfe0ff'):'#2a5a98'); } c.g.globalAlpha=1; };   /* 一圈空气涡环（和飞行方向垂直） */
const fxQiXuan3=c=>{ fxGapless(c); const X=fxGrabX(c,AERP), B=fxBodyBox(c), {fx,fy,tx,ty,th,tw,ux,uy,nx,ny,cw,ch,K}=c, W=cw/K, H=ch/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), g=c.g, mx=fx+ux*10, my=fy+uy*10, HIT=1600,
    me=fxSelfSprite(c), fl=(()=>{ try{ const a=me&&me.animate?me.animate([{transform:'none'},{transform:'translateY(3%) scale(1.06,.93)',offset:.18},{transform:'translateY(-5%) scale(.95,1.06)',offset:.38},{transform:'translateY(3%) scale(1.06,.93)',offset:.6},{transform:'translateY(-5%) scale(.95,1.06)',offset:.8},{transform:'none'}],{duration:700}):null; if(a) a.pause(); return a; }catch(e){ return null; } })(),
    ws=Array.from({length:10},(_,i)=>({sd:i%2?1:-1,d:(i>>1)*110,o:rn(-.2,.2)})), rocks=Array.from({length:12},()=>({a:rn(0,6.28),r:rn(.5,1.1),s:rn(3,5.5),v:rn(.8,1.3),y:rn(-.3,.4)})), fe=Array.from({length:6},()=>({ox:rn(-tw*.8,tw*.8),d:rn(0,400),s:rn(4,6),sw:rn(0,6)})), dl=Array.from({length:14},()=>({a:rn(0,6.28),d:rn(0,200)}));
  X.knock(HIT+20,900,'translateY(-30%) rotate(-25deg)','translateY(-18%) rotate(15deg)');
  return t=>{
    if(fl){ if(t<700){ try{ fl.currentTime=t; }catch(e){} } else if(!fl._d){ fl._d=1; try{ fl.cancel(); }catch(e){} } }
    const dk=Math.min(ph(t,0,400),1-ph(t,2100,2500)); if(dk>0){ g.globalAlpha=.35*dk; g.fillStyle='#061a3a'; g.fillRect(0,0,cw,ch); g.globalAlpha=1; }
    /* ① 振翅蓄力：每扇一下，翅膀两边甩出弯弯的风线 */
    ws.forEach(w=>{ const q=ph(t,40+w.d,40+w.d+360); if(q<=0||q>=1) return; const cx=B.x+w.sd*B.w*.3, cy=B.y-B.h*.15, a0=w.sd>0?-1.9+w.o:-1.2+w.o; for(let k=0;k<3;k++){ const R=B.w*(.45+k*.13)*(.6+q*.6); fxArcP(c,cx,cy,R,.7,a0+(w.sd>0?1:-1)*q*2.2+k*.25,1.4,4-k,1-q,AERP); } });
    if(t<800&&Math.random()<.6) X.star(B.x+rn(-B.w,B.w),B.y+rn(-B.h*.7,B.h*.5),2,'#ffffff');
    /* ② 生成气旋：以洛奇亚为中心卷起巨大的漩涡、越转越快；嘴边凝出空气球 */
    { const q=ph(t,550,1050), al=Math.min(q,1-ph(t,1350,1650)); if(al>0) fxSpiralW(c,B.x,B.y-B.h*.1,Math.max(B.w,B.h)*(.6+q*1.1),.62,-t/(140-q*70),4,al*.9); }
    if(t>=800&&t<1400){ const p=ph(t,800,1200), r=3+p*8; g.globalAlpha=.45; c.disc(mx,my,r*1.8,'#bfe0ff'); g.globalAlpha=1; c.disc(mx,my,r+1,'#2a5a98'); c.disc(mx,my,r,'#dcefff'); c.disc(mx,my,r*.55,'#ffffff'); for(let k=0;k<2;k++) fxAeroRing(c,mx,my,ux,uy,nx,ny,r+5+k*4+((t/40)%4),.9); }
    /* ③ 气流冲击：一圈圈空气涡环连续射出、越飞越大，中间一道白色气流 */
    if(t>=1250&&t<1800){ const hd=ph(t,1250,1450), tl=ph(t,1550,1800), d1=hd, d0=tl; c.line(mx+(tx-mx)*d0,my+(ty-my)*d0,mx+(tx-mx)*d1,my+(ty-my)*d1,7,'#2a5a98'); c.line(mx+(tx-mx)*d0,my+(ty-my)*d0,mx+(tx-mx)*d1,my+(ty-my)*d1,4,'#dcefff'); c.line(mx+(tx-mx)*d0,my+(ty-my)*d0,mx+(tx-mx)*d1,my+(ty-my)*d1,2,'#ffffff');
      for(let i=0;i<9;i++){ const q=ph(t,1250+i*40,1250+i*40+300); if(q<=0||q>=1) continue; const x=mx+(tx-mx)*q, y=my+(ty-my)*q; fxAeroRing(c,x,y,ux,uy,nx,ny,5+q*th*.42,q<.85?1:(1-q)/.15); } }
    /* ④ 命中：对手被卷进巨大的气旋，碎石跟着漩涡乱飞 */
    if(t>=HIT&&t<HIT+300){ const q=ph(t,HIT,HIT+300); c.once(HIT+5,t,()=>{ c.shake(); RtFxQuake(c,9,520); }); g.globalAlpha=1-q; for(let i=0;i<14;i++){ const a=i/14*6.283, L=(i%2?46:30)*(.5+q); c.line(tx+Math.cos(a)*6,ty+Math.sin(a)*6,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.85,i%2?3:2,'#ffffff'); } g.globalAlpha=1; }
    if(t>=HIT&&t<2350){ const q=ph(t,HIT,HIT+200), al=1-ph(t,2050,2350), R=Math.max(tw,th)*(.5+q*.75); fxSpiralW(c,tx,ty,R,.75,t/55,5,al,48);
      rocks.forEach(r=>{ const a=r.a+(t-HIT)/180*r.v, rr=R*r.r*(1-ph(t,2050,2350)*.3), up=ph(t,HIT,2300)*th*.5; g.globalAlpha=al; fxGrabRock(c,tx+Math.cos(a)*rr,ty+r.y*th+Math.sin(a)*rr*.35-up,r.s,a*2); g.globalAlpha=1; }); }   /* 碎石跟着漩涡转、越卷越高 */
    dl.forEach(d=>{ const q=ph(t,2050+d.d,2400+d.d); if(q<=0||q>=1) return; const R=Math.max(tw,th)*(1.1+q*.8), a=d.a+q*1.5; g.globalAlpha=1-q; c.line(tx+Math.cos(a)*R,ty+Math.sin(a)*R*.5,tx+Math.cos(a+.35)*R,ty+Math.sin(a+.35)*R*.5,2,'#dcefff'); g.globalAlpha=1; });   /* 漩涡散成风线 */
    fe.forEach(f=>{ const q=ph(t,2050+f.d,2750+f.d); if(q<=0||q>=1) return; fxFeather2(c,tx+f.ox+Math.sin(q*6+f.sw)*8,ty-th*.7+q*th*1.1,f.s,.6+Math.sin(q*6+f.sw)*.5,q<.8?1:(1-q)*5); }); }; };   /* 银白羽毛飘落 */
FXF[177]=(h,f,t)=>fxRun(h,f,t,2900,fxQiXuan3); FXDUR[177]={hit:1600,total:3000};
/* ---------- 剩下的踢 / 拳 / 牙 / 咬类招式 + 一般系接触招式（拍击、撞击这类）的命中特效（Kris 2026-10-30） ---------- */
const FGP=['#3a1a08','#a85a24','#f2b27a','#ffd34a','#ffffff'], FOOTF=['#3a1a08','#a85a24','#f2b27a','#ffe6b0','#ffffff'];
const NRP=['#2a2a34','#8a8a98','#d0d0dc','#f2f2f8','#ffffff'], PSNP=['#2a0a3a','#7a2aa8','#b45ee0','#e8b0ff','#ffffff'], BUGP=['#2a3a06','#6a8a10','#a6b91a','#e0f08a','#ffffff'];
const STLP=['#2a3040','#7a8498','#b7b7ce','#eef2fa','#ffffff'], ELP=['#4a3a00','#c8a000','#ffd800','#fff6a0','#ffffff'], DRKP=['#12060c','#4a1424','#8a2a3a','#e85a6a','#ffd8de'];
/* 命中星形爆光：P=[描边, 深, 主, 亮, 白]，q 0→1 慢慢散开 */
const fxImpact=(c,x,y,R,P,q)=>{ if(q>=1) return; c.g.globalAlpha=1-q; for(let pass=0;pass<2;pass++) for(let i=0;i<10;i++){ const a=i/10*6.283+.3, L=R*(i%2?1:.6)*(.5+q*.6); for(let d=0;d<=L;d+=2){ const k=d/L, w=Math.max(1,Math.round(4*(1-k))); c.px(x+Math.cos(a)*d,y+Math.sin(a)*d*.9,pass?w:w+2,pass?(k<.5?P[4]:P[2]):P[0]); } } c.ring(x,y,R*(.3+q*.8),2,P[3],.85); c.g.globalAlpha=1; };
const fxTintT=(X,delay,filter,dur)=>{ setTimeout(()=>{ try{ X.tgt&&X.tgt.animate&&X.tgt.animate([{filter:'none'},{filter,offset:.02},{filter,offset:.85},{filter:'none',offset:.87},{filter:'none'}],{duration:dur});   /* 直接跳色，不让色相在中间转一圈（会变绿） */ }catch(e){} },delay); };
/* 各属性的收尾 */
const finDark=X=>{ const {tx,ty,th,tw,rn,ph,c}=X, sh=Array.from({length:10},()=>({ox:rn(-tw*.4,tw*.4),vx:rn(-1.2,1.2),vy:rn(-3.4,-1.8),s:rn(3.5,6),ang:rn(0,6.28),sp:rn(-.25,.25)}));
  return t=>sh.forEach(r=>{ const k=(t-1230)/80; if(k<0||k>12) return; const base=ty+th*.1, x=tx+r.ox+r.vx*k*3, y=base+r.vy*k*3+k*k*.45; if(y<=ty+th*.45) X.gem(x,y,r.s,r.s*.75,r.ang+r.sp*k,DKC); }); };   /* 黑晶碎片飞起再落下 */
const finPsn=X=>{ const {tx,ty,th,tw,rn,ph,c}=X, b=Array.from({length:12},()=>({ox:rn(-tw*.45,tw*.45),d:rn(0,500),r:rn(2,4)})); fxTintT(X,1250,'sepia(1) saturate(4) hue-rotate(230deg) brightness(.9)',800);
  return t=>b.forEach(o=>{ const q=ph(t,1250+o.d,1850+o.d); if(q<=0||q>=1) return; const x=tx+o.ox+Math.sin(t/90+o.d)*2, y=ty+th*.3-q*th*.8; if(q<.85){ c.ring(x,y,o.r,1,PSNP[2],1); c.px(x-o.r*.4,y-o.r*.4,1.5,PSNP[3]); } else fxPop(c,x,y,o.r+1,1-(q-.85)/.15); }); };   /* 紫色毒泡往上冒、破掉 */
const finElec=X=>{ const {tx,ty,th,tw,rn,c}=X; return t=>{ if(t>=1230&&t<1850&&Math.floor(t/80)%2===0) for(let k=0;k<3;k++){ const a=rn(0,6.28); fxBoltP(c,tx+Math.cos(a)*tw*.65,ty+Math.sin(a)*th*.55,tx+rn(-4,4),ty+rn(-4,4),4,5,2,ZAPC); } if(t>=1300&&t<2000&&Math.random()<.5) X.star(tx+rn(-tw*.6,tw*.6),ty+rn(-th*.5,th*.4),2,'#fff6a0'); }; };   /* 电光在对手身上乱窜 */
const finBug=X=>{ const {tx,ty,th,tw,rn,ph,c}=X, b=Array.from({length:14},()=>{ const a=rn(0,6.28), v=rn(1.2,2.8); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,s:rn(2,3.5)}; });
  return t=>{ const k=(t-1230)/80; if(k>0&&k<10) b.forEach(o=>{ const x=tx+o.vx*k*4, y=ty+o.vy*k*4+k*k*.4; c.disc(x,y,o.s+1,BUGP[0]); c.disc(x,y,o.s,BUGP[2]); c.px(x,y,1.5,BUGP[3]); }); }; };   /* 绿色碎屑四散 */
const finPsy=X=>{ const {tx,ty,th,tw,ph,c}=X; return t=>{ for(let k=0;k<3;k++){ const q=ph(t,1230+k*120,1700+k*120); if(q<=0||q>=1) continue; c.g.globalAlpha=1-q; c.ring(tx,ty,Math.max(tw,th)*(.2+q*.7),2,k%2?PSC[3]:PSC[2],.8); c.g.globalAlpha=1; } if(t>=1300&&t<2000&&Math.random()<.5) X.star(tx+X.rn(-tw*.5,tw*.5),ty+X.rn(-th*.5,th*.4),2,'#ff9ae8'); }; };   /* 粉色念力圈一圈圈扩开 */
const finSteel=X=>{ const {tx,ty,th,tw,rn,ph}=X, up=Array.from({length:8},()=>({ox:rn(-tw*.45,tw*.45),s:rn(4,6),d:rn(0,250)}));
  return t=>up.forEach(u=>{ const q=ph(t,1250+u.d,1950); if(q<=0||q>=1) return; X.gem(tx+u.ox,ty+th*.35-q*th*.95,u.s*1.8,u.s*.8,-Math.PI/2,METC); }); };   /* 金属碎片往上飞 */
const finGrass=X=>{ const {tx,ty,th,tw,rn}=X, lf=Array.from({length:12},()=>{ const a=rn(0,6.28), v=rn(1.2,2.6); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v-.8,ang:rn(0,6.28),sp:rn(-.3,.3)}; });
  return t=>{ const k=(t-1230)/80; if(k>0&&k<14) lf.forEach(o=>fxLeaf(X,tx+o.vx*k*4+Math.sin(k+o.ang)*3,ty+o.vy*k*4+k*k*.35,3,o.ang+o.sp*k)); }; };   /* 叶子四散飘落 */
const finFight=X=>{ const {tx,ty,th,tw,ph,c}=X; return t=>{ for(let k=0;k<2;k++){ const q=ph(t,1230+k*140,1650+k*140); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(tx,ty,Math.max(tw,th)*(.2+q*.6),3,k?FGP[3]:FGP[2],.85); c.g.globalAlpha=1; } } if(t>=1300&&t<1900&&Math.random()<.5) X.star(tx+X.rn(-tw*.5,tw*.5),ty+X.rn(-th*.5,th*.3),2,'#ffd34a'); }; };   /* 橙黄冲击圈 */
const finNorm=X=>{ const {tx,ty,th,tw,ph,c}=X; return t=>{ const q=ph(t,1230,1600); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(tx,ty,Math.max(tw,th)*(.2+q*.6),3,NRP[3],.85); c.g.globalAlpha=1; } if(t>=1300&&t<1900&&Math.floor(t/80)%2) X.star(tx+X.rn(-tw*.5,tw*.5),ty+X.rn(-th*.5,th*.3),2,'#ffffff'); }; };
const finAll=(...F)=>X=>{ const L=F.map(f=>f(X)); return t=>L.forEach(f=>f(t)); };
const finDown=(stat)=>X=>{ const {tx,ty,th}=X; return t=>fxArrowsOn(X,t,1500,tx,ty-th*.2,true,2); };   /* 能力下降的箭头 */

/* 踢：脚上聚起这个属性的气 → 带着气的像素脚踢过去 → 命中脚印一闪、对手身上留下脚印 → 这个属性的收尾 */
const fxKickT=O=>fxPunch8({pal:O.pal,bit:O.bit||fxBit(O.pal),
  gather:(X,t,p)=>{ fxAura(X,t,p*.7,O.pal,X.fx,X.fy+20,4); if(O.gather) O.gather(X,t,p); },
  proj:(X,x,y,p,ph,t)=>{ const c=X.c, fl=X.ux<0, F=O.foot||FOOTF; if(ph==='charge'){ c.disc(x,y+8,3+p*3,O.pal[2]); fxFoot(c,x,y+4,1.1,fl,F); return; }
    const dy=O.down&&ph==='rush'?-(1-p)*30:0;   /* 下压踢：脚从上面劈下来 */
    if(ph==='rush') for(let j=1;j<=6;j++){ c.g.globalAlpha=1-j/7; c.disc(x-X.ux*j*6,y+4+dy-X.uy*j*6-(O.down?j*5:0),Math.max(1,5-j*.6),O.pal[j%2?2:3]); c.g.globalAlpha=1; }
    fxFoot(c,x,y+2+dy,(ph==='rush'?1.5:1.3)*(O.big||1),fl,F); },
  after:X=>{ const {tx,ty,th,ph,c,ux}=X, fl=ux<0, F=O.foot||FOOTF, ex=O.fin?O.fin(X):null; X.knock(1250,620,O.knock||'translateY(-14%) rotate(-8deg)','translateY(-6%) rotate(4deg)'); if(O.quake) RtFxQuake(c,O.quake,460);
    return t=>{ if(t<1500){ const q=ph(t,1230,1500); c.g.globalAlpha=1-q*.3; fxFoot(c,tx-ux*4,ty-th*.05,1.5*(O.big||1),fl,F); c.g.globalAlpha=1; } else if(t<1900){ c.g.globalAlpha=(1-ph(t,1500,1900))*.7; fxFoot(c,tx,ty-th*.05,1.3*(O.big||1),fl,F); c.g.globalAlpha=1; } if(ex) ex(t); }; } });
/* 牙 / 咬：这个属性的气绕身 → 冲过去，一张巨口在对手面前张开、越合越快 → 咬住不放一下 → 这个属性的收尾 */
const fxFangT=O=>fxPunch8({pal:O.pal,bit:O.bit||fxBit(O.pal),
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx-X.ux*8,X.fy,28-p*6,.75,t/100+k*2.1,1.7,4,.95,O.pal); if(O.gather) O.gather(X,t,p); },
  proj:(X,x,y,p,ph)=>{ if(ph==='rush') fxJaw(X,X.hx,X.hy,1-p*p,O.jaw); },
  after:X=>{ const {ph,c}=X, H=O.hold||1500, ex=O.fin?O.fin(X):null; X.knock(1380,640,'translateY(-20%) rotate(-10deg)','translateY(-12%) rotate(6deg)');
    return t=>{ if(t<H){ c.g.globalAlpha=1-ph(t,H-200,H); fxJaw(X,X.hx+(O.hold&&t<H-200?Math.sin(t/40)*2:0),X.hy,O.hold?Math.abs(Math.sin(t/110))*.08:0,O.jaw); c.g.globalAlpha=1; } if(ex) ex(t); }; } });

/* 踢 */
const fxErLianTi=fxKickT({pal:FGP,fin:finFight});                                                           /* 二连踢（2 下，每下一个命中特效） */
const fxSanLianTi=fxKickT({pal:FGP,fin:finFight});                                                          /* 三连踢（3 下） */
const fxBaiWanDunZhongTi=fxKickT({pal:NRP,foot:['#2a2a34','#8a8a98','#e8e8f0','#ffffff','#ffffff'],big:1.35,quake:9,knock:'translateY(-24%) rotate(-12deg)',fin:finNorm});   /* 百万吨重踢：大脚印、画面震 */
const fxFeiXiTi=fxKickT({pal:FGP,big:1.2,quake:7,knock:'translateY(-22%) rotate(-12deg)',fin:finFight});    /* 飞膝踢 */
const fxXiaPanTi=fxKickT({pal:FGP,knock:'translateX(8%) rotate(14deg)',fin:finAll(finFight,finDown('spe'))});   /* 下盘踢：扫脚，速度下降 */
const fxReDaiTi=fxKickT({pal:GRP,foot:['#0c3a10','#2a9a2a','#8ae07a','#e0ffc8','#ffffff'],bit:(X,x,y,s,ang)=>fxLeaf(X,x,y,s*.8,ang),gather:(X,t,p)=>{ for(let i=0;i<4;i++){ const a=t/160+i*1.57; fxLeaf(X,X.fx+Math.cos(a)*22,X.fy+Math.sin(a)*16,3,a); } },fin:finAll(finGrass,finDown('atk'))});   /* 热带踢：叶子绕脚，攻击下降 */
const fxXiaYaTi=fxKickT({pal:FGP,down:1,big:1.25,quake:8,knock:'translateY(10%) scale(1.05,.9)',fin:finFight});   /* 下压踢：从上往下劈 */
/* 牙 / 咬 */
const fxYaoZhu=fxFangT({pal:DRKP,jaw:['#12060c','#3a0c18','#f2e6e8','#ff8a9a'],bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.3,s*.95,ang,DKC),fin:finDark});                    /* 咬住 */
const fxJinYaoBuFang=fxFangT({pal:DRKP,jaw:['#12060c','#3a0c18','#f2e6e8','#ff8a9a'],hold:1900,bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.3,s*.95,ang,DKC),fin:finDark});   /* 紧咬不放：咬住不放更久 */
const fxYiYaHuanYa=fxFangT({pal:DRKP,jaw:['#12060c','#5a0a14','#f2e6e8','#ff4a5a'],bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.3,s*.95,ang,DKC),gather:(X,t,p)=>{ X.c.g.globalAlpha=.5*p; X.c.ring(X.fx,X.fy,24-p*6,3,'#c81c30',1); X.c.g.globalAlpha=1; },fin:finDark});   /* 以牙还牙：暗红色的怒气 */
const fxJuDuYa=fxFangT({pal:PSNP,jaw:['#2a0a3a','#5a1a7a','#e8d8f0','#b45ee0'],fin:finPsn});                                                                  /* 剧毒牙 */
const fxLeiDianYa=fxFangT({pal:ELP,jaw:['#4a3a00','#a88000','#fffbe0','#ffd800'],gather:(X,t,p)=>{ if(p>.3&&Math.floor(t/90)%2) fxBoltP(X.c,X.fx-14,X.fy-10,X.fx+12,X.fy+8,4,4,1,ZAPC); },fin:finElec});   /* 雷电牙 */
const fxChongYao=fxFangT({pal:BUGP,jaw:['#2a3a06','#4a6a08','#f0f6d8','#a6b91a'],fin:finBug});                                                                /* 虫咬 */
const fxJingShenZhiYa=fxFangT({pal:PSC,jaw:['#5a1a4a','#a83a8a','#ffeefa','#ff9ae8'],fin:finPsy});                                                             /* 精神之牙 */
const fxBiShaMenYa=fxFangT({pal:NRP,jaw:['#2a2a34','#8a8a98','#ffffff','#e8e8f0'],fin:finNorm});                                                              /* 必杀门牙 */
/* 拳 */
const fxDengLiZiQuan=fxPunch8({pal:ELP,fist:['#4a3a00','#c8a000','#ffd800','#fff6a0','#ffffff'],bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.7+1,ELP[0]); X.c.disc(x,y,s*.7,ELP[2]); },
  gather:(X,t,p)=>{ if(Math.floor(t/80)%2) for(let k=0;k<2;k++) fxBoltP(X.c,X.fx+X.rn(-26,26),X.fy-26,X.fx+X.rn(-6,6),X.fy,5,5,1,ZAPC); },
  after:X=>{ const f=finElec(X), c=X.c, cw=c.cw, ch=c.ch, ph=X.ph; X.knock(1250,640,'translateY(-20%) rotate(-10deg)','translateY(-10%) rotate(6deg)');
    return t=>{ const q=ph(t,1230,1700); if(q>0&&q<1&&Math.floor(t/70)%2){ c.g.globalAlpha=.25*(1-q); c.g.fillStyle='#fff6a0'; c.g.fillRect(0,0,cw,ch); c.g.globalAlpha=1; } f(t); }; } });   /* 等离子闪电拳：整个场地闪着电光 */
const fxGangQuanShuangJi=fxPunch8({pal:STLP,fist:['#2a3040','#7a8498','#b7b7ce','#eef2fa','#ffffff'],bit:(X,x,y,s,ang)=>X.gem(x,y,s*1.6,s*.7,ang,METC),
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx-X.ux*6,X.fy,26-p*6,.8,t/100+k*3.1,1.8,4,.95,STLP); if(Math.random()<.5) X.star(X.fx+X.rn(-24,24),X.fy+X.rn(-22,18),2,'#ffffff'); },
  after:X=>{ X.knock(1250,620,'translateY(-18%) rotate(-10deg)','translateY(-8%) rotate(5deg)'); return finSteel(X); } });   /* 钢拳双击（2 下） */

/* 一般系接触招式（拍击、撞击这类）：冲过去撞上的那一刻，对手身上一个灰白色的星形爆光 + 冲击圈 + 小星星；威力大的画面会震；抓、劈、斩这类是三道白色爪痕 */
const NSLASH=new Set([10,15,154,163]);
const fxNormHitT=mv=>c=>{ fxGapless(c); const X=fxGrabX(c,NRP), {tx,ty,th,tw}=c, pw=MV[mv][2]||40, R=14+Math.min(130,pw)*.16, T=240, slash=NSLASH.has(+mv), rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), st=Array.from({length:5},()=>({ox:rn(-tw*.5,tw*.5),oy:rn(-th*.5,th*.25),d:rn(0,200)}));
  X.knock(T+180,420,pw>=100?'translateY(-16%) rotate(-8deg)':'translateX(5%) rotate(5deg)','translateX(-2%)'); if(pw>=100) setTimeout(()=>RtFxQuake(c,7,380),T);
  return t=>{ if(t<T) return; c.once(T,t,()=>c.shake());
    if(slash&&t>=T+20){ const q=Math.max(.15,ph(t,T,T+120)); fxClawSlash({c,tw,th},tx,ty,q,1-ph(t,T+300,T+480),['#2a2a34','#d0d0dc','#a8a8b8','#f2f2f8','#ffffff']); }
    fxImpact(c,tx,ty,R,NRP,ph(t,T,T+380));
    st.forEach(s=>{ const q=ph(t,T+120+s.d,T+520+s.d); if(q>0&&q<1&&Math.floor(t/80)%2) X.star(tx+s.ox,ty+s.oy-q*6,2,'#ffffff'); }); }; };   /* 收尾：几颗白色小星星一闪一闪，不留烟尘 */

Object.assign(FXF,{24:(h,f,t)=>fxRun(h,f,t,2250,fxErLianTi),167:(h,f,t)=>fxRun(h,f,t,2250,fxSanLianTi),25:(h,f,t)=>fxRun(h,f,t,2350,fxBaiWanDunZhongTi),136:(h,f,t)=>fxRun(h,f,t,2300,fxFeiXiTi),490:(h,f,t)=>fxRun(h,f,t,2350,fxXiaPanTi),688:(h,f,t)=>fxRun(h,f,t,2400,fxReDaiTi),853:(h,f,t)=>fxRun(h,f,t,2300,fxXiaYaTi),
  44:(h,f,t)=>fxRun(h,f,t,2250,fxYaoZhu),746:(h,f,t)=>fxRun(h,f,t,2350,fxJinYaoBuFang),371:(h,f,t)=>fxRun(h,f,t,2250,fxYiYaHuanYa),305:(h,f,t)=>fxRun(h,f,t,2350,fxJuDuYa),422:(h,f,t)=>fxRun(h,f,t,2250,fxLeiDianYa),450:(h,f,t)=>fxRun(h,f,t,2250,fxChongYao),706:(h,f,t)=>fxRun(h,f,t,2300,fxJingShenZhiYa),158:(h,f,t)=>fxRun(h,f,t,2250,fxBiShaMenYa),
  721:(h,f,t)=>fxRun(h,f,t,2250,fxDengLiZiQuan),742:(h,f,t)=>fxRun(h,f,t,2250,fxGangQuanShuangJi)});
[24,167,25,136,490,688,853,44,371,305,422,450,706,158,721,742].forEach(k=>{ FXDUR[k]={hit:1210,total:2450}; }); FXDUR[746]={hit:1210,total:2500};
[24,167,742].forEach(k=>{ FXDUR[k].gap=240; FXDUR[k].total=2400; });
Object.keys(MV).map(Number).filter(k=>MV[k][1]==='一般'&&MV[k][2]>0&&!SPECIAL.has(k)&&!NOCONTACT.has(MV[k][0])&&!FXF[k]).forEach(k=>{ FXF[k]=(h,f,t)=>fxRun(h,f,t,820,fxNormHitT(k)); FXDUR[k]={hit:420,total:1000}; });
/* ---------- 钢系招式（Kris 2026-10-30） ---------- */
const STP=['#1e2430','#5a6478','#9aa4b8','#dfe4ef','#ffffff'];   /* 钢：深灰描边 → 银白 */
const GOLDS=['#4a3000','#a87a10','#f0c030','#fff0a0','#ffffff'];
const fxStBit=(X,x,y,s,ang)=>X.gem(x,y,s*1.5,s*.7,ang,METC);
/* 齿轮：R 半径、n 齿、rot 转角；P=[描边, 暗, 主, 亮] */
const fxGear2=(c,x,y,R,n,rot,P,al)=>{ if(al<=0||R<2) return; P=P||STP; c.g.globalAlpha=al;
  for(let pass=0;pass<2;pass++){ for(let i=0;i<n;i++){ const a=rot+i/n*6.283; c.line(x+Math.cos(a)*R*.7,y+Math.sin(a)*R*.7,x+Math.cos(a)*R*1.08,y+Math.sin(a)*R*1.08,pass?Math.max(2,R*.22):Math.max(3,R*.22)+2,pass?P[2]:P[0]); } c.disc(x,y,R*.82+(pass?0:1),pass?P[1]:P[0]); }
  c.disc(x,y,R*.66,P[2]); c.disc(x-R*.18,y-R*.18,R*.3,P[3]); c.disc(x,y,R*.26,P[0]); c.disc(x,y,R*.16,P[1]); c.g.globalAlpha=1; };
const fxCoin=(c,x,y,r,spin,al)=>{ if(al<=0) return; const w=Math.max(1,Math.abs(Math.cos(spin))*r); c.g.globalAlpha=al; for(let yy=-r;yy<=r;yy++){ const ww=w*Math.sqrt(Math.max(0,1-yy*yy/(r*r))); c.rect(x-ww-1,y+yy,ww*2+2,1,GOLDS[0]); c.rect(x-ww,y+yy,ww*2,1,yy<-r*.3?GOLDS[3]:GOLDS[2]); } if(w>2) c.px(x-w*.3,y-r*.3,1.5,GOLDS[4]); c.g.globalAlpha=1; };   /* 转动的金币 */
const finSteelX=X=>{ const f=finSteel(X), {tx,ty,th,tw,ph,c}=X; return t=>{ const q=ph(t,1230,1600); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(tx,ty,Math.max(tw,th)*(.2+q*.6),3,STP[3],.85); c.g.globalAlpha=1; } if(t>=1300&&t<1900&&Math.floor(t/80)%2) X.star(tx+X.rn(-tw*.5,tw*.5),ty+X.rn(-th*.5,th*.3),2,'#ffffff'); f(t); }; };   /* 钢的收尾：银白冲击圈 + 金属碎片往上飞 + 白色星光 */
const fxSelfArrows=(c,t,t0,x,y,n,down)=>fxArrowsOn({c,ph:(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)))},t,t0,x,y,!!down,n);
/* 自己身上的银光一闪（变化招式的收尾） */
const fxGlint=(X,x,y,R,t,t0)=>{ const q=Math.max(0,Math.min(1,(t-t0)/300)); if(q<=0||q>=1) return; X.c.g.globalAlpha=1-q; X.star(x,y,R*(.5+q),'#ffffff'); X.star(x,y,R*(.3+q*.6),'#dfe4ef'); X.c.g.globalAlpha=1; };

/* 破灭之愿（基拉祈专属，Kris 2026-10-30）：出招那回合只是许愿，两回合后才打下来 —— 这里是打下来那一下：
   天空暗下来、高处亮起一颗星 → 星光炸开 → 无数道金白色的光束从天上落到对手身上 → 银白色大爆光、金属碎片飞起 → 星光点点 */
const fxPoMieZhiYuan=c=>{ fxGapless(c); const X=fxGrabX(c,STP), {tx,ty,th,tw,cw,ch,K}=c, W=cw/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), sx=tx-tw*.2, sy=Math.max(8,ty-th*2.2), HIT=1250,
    beams=Array.from({length:16},(_,i)=>({x0:sx+rn(-W*.25,W*.25),d:700+i*32+rn(0,30),jx:rn(-tw*.35,tw*.35),jy:rn(-th*.3,th*.2)})), sh=Array.from({length:14},()=>({a:rn(0,6.28),v:rn(1.5,3.2)})), f=finSteelX(X);
  X.knock(HIT+20,700,'translateY(-20%) rotate(-10deg)','translateY(-10%) rotate(6deg)');
  return t=>{ const g=c.g, dk=Math.min(ph(t,0,350),1-ph(t,1500,1900)); if(dk>0){ g.globalAlpha=.4*dk; g.fillStyle='#080a1e'; g.fillRect(0,0,cw,ch); g.globalAlpha=1; }   /* ① 天空暗下来 */
    if(t<800){ const p=ph(t,100,650); X.star(sx,sy,3+p*9,'#fff6c0'); X.star(sx,sy,2+p*5,'#ffffff'); c.disc(sx,sy,1+p*3,'#ffffff'); }   /* 高处亮起一颗星 */
    if(t>=650&&t<950){ const q=ph(t,650,950); g.globalAlpha=1-q; for(let i=0;i<12;i++){ const a=i/12*6.283, L=10+q*40; c.line(sx+Math.cos(a)*4,sy+Math.sin(a)*4,sx+Math.cos(a)*L,sy+Math.sin(a)*L,2,i%2?'#fff0a0':'#ffffff'); } g.globalAlpha=1; }   /* ② 星光炸开 */
    beams.forEach(b=>{ const q=ph(t,b.d,b.d+140), al=1-ph(t,b.d+160,b.d+420); if(q<=0||al<=0) return; const ex=tx+b.jx, ey=ty+b.jy, x1=b.x0+(ex-b.x0)*q, y1=sy+(ey-sy)*q; g.globalAlpha=al; c.line(b.x0,sy,x1,y1,5,'#a87a10'); c.line(b.x0,sy,x1,y1,3,'#fff0a0'); c.line(b.x0,sy,x1,y1,1,'#ffffff'); c.disc(x1,y1,2.5,'#ffffff'); g.globalAlpha=1; });   /* ③ 无数道光束从天上落下 */
    if(t>=HIT&&t<1750){ const q=ph(t,HIT,1750); c.once(HIT+5,t,()=>{ c.shake(); RtFxQuake(c,10,520); }); g.globalAlpha=1-q; const r=Math.max(tw,th)*(.4+q*.7); c.disc(tx,ty,r,'#dfe4ef'); c.disc(tx,ty,r*.7,'#fff6d0'); c.disc(tx,ty,r*.4,'#ffffff'); g.globalAlpha=1; }   /* ④ 银白色大爆光 */
    const k=(t-HIT)/80; if(k>0&&k<9) sh.forEach(s=>X.gem(tx+Math.cos(s.a)*s.v*k*4,ty+Math.sin(s.a)*s.v*k*4+k*k*.4,3.5,2,s.a+k*.3,METC));
    f(t); }; };

/* 加农光炮（特殊，有时降低特防）：参考加农水炮 —— 银色的光往身前聚成一颗发亮的光球 → 光球一缩、射出一道粗粗的银白光束 → 命中大爆光、金属碎片飞起 */
const fxJiaNongGuangPao=fxBeam8({pal:STP,noOrb:true,bit:fxStBit,
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, x=fx+ux*12, y=fy+uy*12; for(let i=0;i<10;i++){ const a=i*.63+t/160, r=34*(1-((t/400+i*.1)%1)); c.px(x+Math.cos(a)*r,y+Math.sin(a)*r*.8,2,i%3?STP[3]:STP[4]); } c.disc(x,y,3+p*7,STP[1]); c.disc(x,y,2+p*5.5,STP[3]); c.disc(x,y,1+p*3,STP[4]); },   /* ① 光往身前聚 */
  charge:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, x=fx+ux*12, y=fy+uy*12, r=10-p*3+(Math.random()<.5?0:1); c.ring(x,y,r+6+p*6,2,STP[3],1); c.disc(x,y,r+1,STP[1]); c.disc(x,y,r,STP[3]); c.disc(x,y,r*.55,STP[4]); },   /* ② 光球一缩 */
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,8,16,STP); const {c,fx,fy,ux,uy,nx,ny}=X; for(let i=0;i<3;i++){ const d=X.rn(tail,len), o=X.rn(-14,14); c.line(fx+ux*d+nx*o,fy+uy*d+ny*o,fx+ux*(d-18)+nx*o,fy+uy*(d-18)+ny*o,1,'#ffffff'); } },   /* ③ 粗粗的银白光束 */
  after:X=>{ const f=finSteelX(X), {tx,ty,th,tw,ph,c}=X; X.knock(1000,640,'translateY(-20%) rotate(-10deg)','translateY(-10%) rotate(6deg)'); RtFxQuake(c,8,460);
    return t=>{ const q=ph(t,1100,1500); if(q<1){ c.g.globalAlpha=1-q; const r=Math.max(tw,th)*(.35+q*.6); c.disc(tx,ty,r,'#dfe4ef'); c.disc(tx,ty,r*.6,'#ffffff'); c.g.globalAlpha=1; } f(t); }; } });

/* 磁铁炸弹（物理，必中）：一颗带红蓝磁极的钢铁炸弹飞出去、拐着弯追上对手 → 吸在对手身上、磁力线一闪一闪 → 炸开、金属碎片飞起 */
const fxMagBomb=(c,x,y,r,spin)=>{ c.disc(x,y,r+1,STP[0]); c.disc(x,y,r,STP[2]); c.disc(x-r*.3,y-r*.3,r*.4,STP[4]); const a=spin; c.disc(x+Math.cos(a)*r*.75,y+Math.sin(a)*r*.75,r*.32,'#d83a3a'); c.disc(x-Math.cos(a)*r*.75,y-Math.sin(a)*r*.75,r*.32,'#3a6ad8'); };
const fxCiTieZhaDan=fxBeam8({pal:STP,noOrb:true,bit:fxStBit,
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; fxMagBomb(c,fx+ux*10,fy+uy*10,2+p*4,t/80); for(let k=0;k<2;k++) fxArcP(c,fx+ux*10,fy+uy*10,14-p*4,.8,t/70+k*3.1,1.4,2,p,k?['#1a2a6a','#3a6ad8','#8ab0ff','#dce8ff','#fff']:['#6a1a1a','#d83a3a','#ff8a8a','#ffdcdc','#fff']); },
  charge:(X,t,p)=>{ fxMagBomb(X.c,X.fx+X.ux*12,X.fy+X.uy*12,6,t/50); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; if(t>=880) return; const q=len/BL, w=Math.sin(q*3.14)*26, x=fx+ux*len+nx*w, y=fy+uy*len+ny*w; for(let j=1;j<=5;j++){ const qq=Math.max(0,q-j*.05), ww=Math.sin(qq*3.14)*26; c.g.globalAlpha=1-j/6; c.disc(fx+ux*BL*qq+nx*ww,fy+uy*BL*qq+ny*ww,Math.max(1,4-j*.6),STP[3]); c.g.globalAlpha=1; } fxMagBomb(c,x,y,7,t/40); },   /* 拐着弯追过去 */
  after:X=>{ const f=finSteelX(X), {tx,ty,th,tw,ph,c,rn}=X; X.knock(1250,600,'translateY(-16%) rotate(-8deg)','translateY(-8%) rotate(5deg)');
    return t=>{ if(t<1300){ fxMagBomb(c,tx,ty,7,t/40); if(Math.floor(t/70)%2) for(let k=0;k<3;k++){ const a=k*2.1+t/200; fxArcP(c,tx,ty,14+k*4,.8,a,1.2,1,1,k%2?['#1a2a6a','#3a6ad8','#8ab0ff','#dce8ff','#fff']:['#6a1a1a','#d83a3a','#ff8a8a','#ffdcdc','#fff']); } }   /* ④ 吸在对手身上 */
      const q=ph(t,1250,1650); if(q>0&&q<1) fxImpact(c,tx,ty,Math.max(tw,th)*.6,STP,q); f(t); }; } });   /* ⑤ 炸开 */

/* 身体轻量化（自己）：身上一块块灰色的碎片剥落掉下 → 身体闪着银光、一道道白色速度线往后飞 → 速度大幅提高的箭头 */
const fxShenTiQingLiangHua=c=>{ fxGapless(c); const X=fxGrabX(c,STP), {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), pc=Array.from({length:14},()=>({ox:rn(-tw*.45,tw*.45),oy:rn(-th*.4,th*.2),d:rn(0,500),vx:rn(-1.2,1.2),s:rn(2.5,4.5),a:rn(0,6)})), me=fxSelfSprite(c);
  setTimeout(()=>{ try{ me&&me.animate&&me.animate([{opacity:1},{opacity:.55,offset:.3},{opacity:1,offset:.5},{opacity:.6,offset:.7},{opacity:1}],{duration:700}); }catch(e){} },650);   /* 身体闪烁、变轻 */
  return t=>{ pc.forEach(p=>{ const k=(t-100-p.d)/80; if(k<0||k>10) return; X.gem(tx+p.ox+p.vx*k*2,ty+p.oy+k*k*.8,p.s,p.s*.8,p.a+k*.4,METC); });   /* ① 碎片剥落 */
    if(t>=650&&t<1500) for(let i=0;i<6;i++){ const y=ty-th*.4+i*th*.16, L=((t/3+i*37)%60); c.g.globalAlpha=.85; c.line(tx-tw*.5-L,y,tx-tw*.5-L-18,y,2,'#ffffff'); c.g.globalAlpha=1; }   /* ② 速度线 */
    fxGlint(X,tx+tw*.2,ty-th*.3,6,t,700); fxSelfArrows(c,t,1300,tx,ty,3); }; };

/* 换档（自己）：身边浮出两个咬合的大齿轮、越转越快，火花四溅 → 攻击、速度提高的箭头 */
const fxHuanDang=c=>{ fxGapless(c); const X=fxGrabX(c,STP), {tw,th}=c, B=fxBodyBox(c), tx=B.x, ty=B.y-B.h*.15, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), R=Math.max(B.w,B.h)*.2;
  return t=>{ const al=Math.min(ph(t,0,250),1-ph(t,1300,1550)), sp=t*t/90000; fxGear2(c,tx-R*.75,ty-R*.15,R,10,sp,STP,al); fxGear2(c,tx+R*.82,ty+R*.35,R*.7,8,-sp*1.43+.3,STP,al);   /* ① 两个咬合的齿轮越转越快 */
    if(t>500&&t<1300&&Math.random()<.7) for(let i=0;i<3;i++){ const a=X.rn(-2.5,-.6); c.line(tx+R*.05,ty+R*.12,tx+R*.05+Math.cos(a)*X.rn(6,14),ty+R*.12+Math.sin(a)*X.rn(6,14),1.5,i%2?'#ffd34a':'#ffffff'); }   /* 火花 */
    fxGlint(X,tx,ty-th*.3,6,t,1300); fxSelfArrows(c,t,1350,tx,ty,3); }; };

/* 辅助齿轮（自己）：浮出两个大齿轮，左边亮起蓝色的「+」、右边亮起红色的「-」，电光在齿轮之间窜 → 攻击、特攻提高的箭头（只有正电 / 负电特性有效） */
const fxPM=(c,x,y,r,plus,al)=>{ c.g.globalAlpha=al*.45; c.disc(x,y,r*1.5,plus?'#5aa8ff':'#ff6a3a'); c.g.globalAlpha=al; c.disc(x,y,r+1,plus?'#0a2a6a':'#6a1a08'); c.disc(x,y,r,plus?'#2a7ae8':'#e8501c'); c.disc(x-r*.3,y-r*.3,r*.35,plus?'#bfe0ff':'#ffd0b0'); c.rect(x-r*.55,y-r*.12,r*1.1,r*.24,'#ffffff'); if(plus) c.rect(x-r*.12,y-r*.55,r*.24,r*1.1,'#ffffff'); c.g.globalAlpha=1; };
const fxFuZhuChiLun=c=>{ fxGapless(c); const X=fxGrabX(c,STP), {tw,th}=c, B=fxBodyBox(c), tx=B.x, ty=B.y-B.h*.1, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), R=Math.max(B.w,B.h)*.22;
  return t=>{ const al=Math.min(ph(t,0,250),1-ph(t,1350,1600)); fxGear2(c,tx-R*1.1,ty-R*.2,R,12,t/300,STP,al*.9); fxGear2(c,tx+R*1.1,ty-R*.2,R,12,-t/300,STP,al*.9);
    const p=ph(t,300,700); fxPM(c,tx-R*1.1,ty-R*.2,R*.42*p,true,al); fxPM(c,tx+R*1.1,ty-R*.2,R*.42*p,false,al);   /* 「+」「-」亮起 */
    if(t>600&&t<1350&&Math.floor(t/80)%2) fxBoltP(c,tx-R*.6,ty-R*.2,tx+R*.6,ty-R*.2,5,6,1,ZAPC);
    fxGlint(X,tx,ty-th*.3,6,t,1350); fxSelfArrows(c,t,1400,tx,ty,2); }; };

/* 王者盾牌（自己）：剑光一闪，一面镶金边的大盾立在身前、泛着暗紫色的光 → 盾面上金光扫过一下 → 盾慢慢淡掉 */
const fxShieldK=(c,x,y,w,h,al)=>{ if(al<=0) return; c.g.globalAlpha=al; for(let yy=-h;yy<=h;yy++){ const q=(yy+h)/(2*h), ww=w*(q<.55?1:Math.max(0,1-(q-.55)/.45)*1)*(q<.08?.85+q*2:1); if(ww<1) continue; c.rect(x-ww-1.5,y+yy,ww*2+3,1,'#3a2a08'); c.rect(x-ww,y+yy,ww*2,1,'#c9a020'); if(ww>3) c.rect(x-ww+2.5,y+yy,ww*2-5,1,yy<-h*.3?'#5a3a8a':'#3a2460'); }
  c.rect(x-1,y-h+3,2,h*1.6,'#c9a020'); c.rect(x-w*.6,y-h*.35,w*1.2,2,'#c9a020'); c.disc(x,y-h*.35,3,'#f0d060'); c.g.globalAlpha=1; };
const fxWangZheDunPai=c=>{ fxGapless(c); const X=fxGrabX(c,GOLDS), {tx,ty,th,tw,ux}=c, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), W=Math.max(10,tw*.42), H=Math.max(14,th*.55), sx=tx+tw*.35*(ux>=0?1:-1);
  return t=>{ if(t<350){ const q=ph(t,0,350); fxBlade2(c,tx,ty,Math.max(tw,th)*.55,-2.4,2.6*q,4,1-ph(t,250,350),['#3a2a08','#f0d060','#ffffff']); }   /* ① 剑光一闪 */
    const al=Math.min(ph(t,250,450),1-ph(t,1500,1800)); c.g.globalAlpha=.3*al; c.disc(sx,ty,Math.max(W,H)*1.15,'#8a5ad8'); c.g.globalAlpha=1; fxShieldK(c,sx,ty,W,H,al);   /* ② 立起大盾 */
    if(t>=700&&t<1050){ const q=ph(t,700,1050), y=ty-H+q*H*2; c.g.globalAlpha=al*(1-Math.abs(q-.5)*1.2); c.line(sx-W*.9,y,sx+W*.9,y-4,2,'#fff6c0'); c.g.globalAlpha=1; }   /* ③ 金光扫过 */
    fxGlint(X,sx,ty-H*.6,6,t,1050); }; };

/* 齿轮飞盘（物理，连续 2 下）：两个钢铁齿轮在手边转起来 → 一起飞向对手 → 嵌进对手身上磨出火花（每一下一个命中特效）→ 钢的收尾 */
const fxChiLunFeiPan=fxPunch8({pal:STP,bit:fxStBit,
  gather:(X,t,p)=>{ fxGear2(X.c,X.fx-8,X.fy-6,4+p*5,8,t/40,STP,Math.min(1,p*2)); fxGear2(X.c,X.fx+8,X.fy+6,4+p*5,8,-t/40,STP,Math.min(1,p*2)); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const r=ph==='rush'?11:9; fxGear2(X.c,x-X.nx*10,y-X.ny*10,r,8,t/25,STP,1); fxGear2(X.c,x+X.nx*10,y+X.ny*10,r,8,-t/25,STP,1); },
  after:X=>{ const f=finSteelX(X), {tx,ty,th,tw,c}=X, r=Math.max(tw,th)*.22; X.knock(1250,600,'translateY(-14%) rotate(-8deg)','translateY(-6%) rotate(4deg)');
    return t=>{ if(t<1600){ const al=1-Math.max(0,(t-1450)/150); fxGear2(c,tx-r*.9,ty,r,8,t/20,STP,al); fxGear2(c,tx+r*.9,ty,r,8,-t/20,STP,al); if(Math.random()<.8) for(let i=0;i<4;i++){ const a=X.rn(-3,0); c.line(tx,ty+r*.5,tx+Math.cos(a)*X.rn(8,18),ty+r*.5+Math.sin(a)*X.rn(8,18),1.5,i%2?'#ffd34a':'#ffffff'); } } f(t); }; } });   /* 齿轮磨出火花 */

/* 流星闪冲（索尔迦雷欧专属，接触）：全身亮起太阳般的金白光、光芒四射 → 化成一颗拖着金色火尾的流星冲过去 → 金白色大爆光、画面震动 → 金属碎片和金色星光 */
const SUNP=['#5a2a00','#d8801c','#ffc840','#fff4b0','#ffffff'];
const fxLiuXingShanChong=fxPunch8({pal:SUNP,bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.8+1,SUNP[1]); X.c.disc(x,y,s*.8,SUNP[3]); },
  gather:(X,t,p)=>{ const c=X.c, R=c.fh*.6; c.g.globalAlpha=.35*p; c.disc(X.fx,X.fy,R*(.8+p*.3),'#ffd860'); c.g.globalAlpha=1; for(let i=0;i<12;i++){ const a=i/12*6.283+t/400, L=R*(1+p*.5+(i%2)*.3); c.line(X.fx+Math.cos(a)*R*.7,X.fy+Math.sin(a)*R*.7,X.fx+Math.cos(a)*L,X.fy+Math.sin(a)*L,i%2?2:3,i%2?'#fff4b0':'#ffc840'); } },   /* ① 太阳般的光芒四射 */
  proj:(X,x,y,p,ph,t)=>{ const c=X.c, R=c.fh*.42; if(ph==='charge'){ c.g.globalAlpha=.5; c.disc(x,y,R,'#ffe080'); c.g.globalAlpha=1; return; }
    for(let j=1;j<=10;j++){ const d=j*R*.32; c.g.globalAlpha=1-j/11; c.disc(x-X.ux*d+X.rn(-2,2),y-X.uy*d+X.rn(-2,2),Math.max(1,R*.8-j*R*.07),j%2?'#ff9a2a':'#ffd34a'); c.g.globalAlpha=1; }   /* ② 金色火尾 */
    c.disc(x,y,R*.9,'#ffb030'); c.disc(x,y,R*.7,'#ffe080'); c.disc(x,y,R*.45,'#ffffff'); },
  after:X=>{ const f=finSteelX(X), {tx,ty,th,tw,ph,c}=X; X.knock(1250,760,'translateY(-26%) rotate(-14deg)','translateY(-12%) rotate(8deg)'); RtFxQuake(c,11,560);
    return t=>{ const q=ph(t,1230,1700); if(q<1){ const r=Math.max(tw,th)*(.45+q*.8); c.g.globalAlpha=(1-q)*.6; c.disc(tx,ty,r*1.2,'#ffb030'); c.g.globalAlpha=1-q; c.disc(tx,ty,r,'#ffe080'); c.disc(tx,ty,r*.6,'#ffffff'); c.g.globalAlpha=1; } f(t); }; } });

/* 铁蹄光线（特殊，自己也受伤）：全身的钢铁之力往嘴边聚，身上冒出银光 → 射出一道巨大的灰银色光束 → 命中大爆炸 → 自己也被反作用力震了一下 */
const fxTieTiGuangXian=fxBeam8({pal:STP,noOrb:true,bit:fxStBit,
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, R=c.fh*.6; for(let i=0;i<14;i++){ const a=i*.45+t/150, r=R*(1.3-((t/350+i*.07)%1)); c.px(fx+Math.cos(a)*r,fy+Math.sin(a)*r*.8,2,i%2?STP[3]:STP[2]); } c.disc(fx+ux*10,fy+uy*10,3+p*8,STP[2]); c.disc(fx+ux*10,fy+uy*10,2+p*5,STP[4]); },
  charge:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; c.disc(fx+ux*12,fy+uy*12,12+(Math.random()<.5?0:1),STP[1]); c.disc(fx+ux*12,fy+uy*12,10,STP[3]); c.disc(fx+ux*12,fy+uy*12,6,STP[4]); },
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,12,22,['#1e2430','#5a6478','#9aa4b8','#dfe4ef','#ffffff']); const {c,fx,fy,ux,uy,nx,ny}=X; for(let i=0;i<4;i++){ const d=X.rn(tail,len), o=X.rn(-20,20); c.line(fx+ux*d+nx*o,fy+uy*d+ny*o,fx+ux*(d-22)+nx*o,fy+uy*(d-22)+ny*o,1,'#ffffff'); } },   /* 巨大的灰银色光束 */
  after:X=>{ const f=finSteelX(X), {tx,ty,th,tw,ph,c}=X, me=fxSelfSprite(c); X.knock(1000,700,'translateY(-24%) rotate(-12deg)','translateY(-12%) rotate(7deg)'); RtFxQuake(c,10,560);
    setTimeout(()=>{ try{ me&&me.animate&&me.animate([{transform:'none',filter:'none'},{transform:'translateX(-4%)',filter:'brightness(1.8)',offset:.2},{transform:'translateX(3%)',offset:.45},{transform:'translateX(-2%)',filter:'brightness(1.4)',offset:.7},{transform:'none',filter:'none'}],{duration:500}); }catch(e){} },1350);   /* 自己被反作用力震一下 */
    return t=>{ const q=ph(t,1100,1600); if(q<1){ const r=Math.max(tw,th)*(.4+q*.8); c.g.globalAlpha=1-q; c.disc(tx,ty,r,'#9aa4b8'); c.disc(tx,ty,r*.7,'#dfe4ef'); c.disc(tx,ty,r*.4,'#ffffff'); c.g.globalAlpha=1; } f(t); }; } });

/* 疾速转轮（接触，自己速度大幅降低）：脚下的轮子飞快地空转、冒出火花和白色胎痕 → 打着转冲过去 → 命中火花四溅 → 自己速度大幅下降的箭头 */
const fxJiSuZhuanLun=fxPunch8({pal:STP,bit:fxStBit,
  gather:(X,t,p)=>{ const c=X.c, b=X.fy+c.fh*.42; fxGear2(c,X.fx,b-4,6+p*4,10,t/15,['#1a1a20','#3a3a44','#6a6a78','#b8b8c4'],1); if(Math.random()<.8) for(let i=0;i<3;i++){ const a=X.rn(-2.8,-1.8); c.line(X.fx-X.ux*6,b,X.fx-X.ux*6+Math.cos(a)*X.rn(6,16),b+Math.sin(a)*X.rn(4,10),1.5,i%2?'#ffd34a':'#ffffff'); } c.g.globalAlpha=.6; c.line(X.fx-20,b+2,X.fx+6,b+2,2,'#3a3a44'); c.g.globalAlpha=1; },   /* ① 轮子空转、火花 */
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const R=X.c.fh*.38; fxGear2(X.c,x,y,R,12,t/12,['#1a1a20','#3a3a44','#7a7a88','#c8c8d4'],1); for(let k=0;k<2;k++) fxArcP(X.c,x,y,R*1.25,.95,t/25+k*3.1,2,3,.9,STP); },   /* ② 打着转冲过去 */
  after:X=>{ const f=finSteelX(X), {tx,ty,ph,c,fx,fy}=X; X.knock(1250,620,'translateY(-16%) rotate(-12deg)','translateY(-6%) rotate(6deg)');
    return t=>{ if(t<1600&&Math.random()<.8) for(let i=0;i<5;i++){ const a=X.rn(0,6.28); c.line(tx,ty,tx+Math.cos(a)*X.rn(8,22),ty+Math.sin(a)*X.rn(8,22),1.5,i%2?'#ffd34a':'#ffffff'); } f(t); fxSelfArrows(c,t,1550,fx,fy,2,1); }; } });   /* ④ 自己速度下降 */

/* 淘金潮（基拉祈… 赛富豪专属，特殊）：身边堆出一大堆金币 → 金币像雨一样哗啦啦地砸向对手 → 金币弹开散落、金光一闪一闪 → 自己特攻下降的箭头 */
const fxTaoJinChao=fxBeam8({pal:GOLDS,noOrb:true,bit:(X,x,y,s)=>fxCoin(X.c,x,y,Math.max(2,s*.9),x*.3,1),
  gather:(X,t,p)=>{ const {c,fx,fy}=X; for(let i=0;i<8;i++){ const a=i*.785+t/220, r=20+Math.sin(t/150+i)*4; fxCoin(c,fx+Math.cos(a)*r,fy-6+Math.sin(a)*r*.6,3,t/60+i,p); } },   /* ① 身边堆出金币 */
  charge:(X,t,p)=>{ const {c,fx,fy}=X; for(let i=0;i<10;i++) fxCoin(c,fx+((i*13)%26)-13,fy-14-((i*7)%12)-p*8,3,t/50+i,1); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let i=0;i<22;i++){ const d=tail+((i*37+t*.35)%Math.max(1,len-tail)), o=Math.sin(i*2.1)*16; fxCoin(c,fx+ux*d+nx*o,fy+uy*d+ny*o-Math.sin(d/BL*3.14)*14,3,t/40+i,1); } },   /* ② 金币雨 */
  after:X=>{ const {tx,ty,th,tw,ph,c,rn,fx,fy}=X, cn=Array.from({length:18},()=>{ const a=rn(-3,0), v=rn(1.5,3.5); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:rn(0,6)}; }); X.knock(1000,600,'translateY(-16%) rotate(-8deg)','translateY(-8%) rotate(4deg)');
    return t=>{ const k=(t-1100)/80, base=ty+th*.45; if(k>0) cn.forEach(o=>{ let y=ty+o.vy*k*4+k*k*.5; const x=tx+o.vx*k*4; if(y>base) y=base; const al=1-ph(t,1900,2200); if(al>0) fxCoin(c,x,y,3,y>=base?.5:t/40+o.s,al); });   /* ③ 金币弹开、散落在地上 */
      if(t>=1150&&t<1900&&Math.floor(t/80)%2) X.star(tx+rn(-tw*.6,tw*.6),ty+rn(-th*.4,th*.4),2,'#fff0a0'); fxSelfArrows(c,t,1500,fx,fy,1,1); }; } });   /* ④ 自己特攻下降 */

/* 巨力锤（物理）：一把巨大的锤子连同身体转起来 → 高高举起 → 从对手头上狠狠砸下、画面大震 → 地面裂开、碎片飞起 */
const fxHammer=(c,x,y,s,ang,al)=>{ c.g.globalAlpha=al; const ca=Math.cos(ang), sa=Math.sin(ang), L=s*2.2; for(let pass=0;pass<2;pass++){ c.line(x,y,x+ca*L,y+sa*L,pass?2.5:4.5,pass?'#c8a070':'#3a2414'); }   /* 锤柄 */
  const hx=x+ca*L, hy=y+sa*L, nx=-sa, ny=ca; for(let pass=0;pass<3;pass++) for(let d=-s*.9;d<=s*.9;d+=1.2){ const w=[s*.62,s*.55,s*.3][pass]; c.disc(hx+nx*d,hy+ny*d,w,[STP[0],'#c84a8a',STP[3]][pass]); } c.disc(hx+nx*s*.9,hy+ny*s*.9,s*.5,STP[2]); c.disc(hx-nx*s*.9,hy-ny*s*.9,s*.5,STP[2]); c.g.globalAlpha=1; };
const fxJuLiChui=c=>{ fxGapless(c); const X=fxGrabX(c,STP), {fx,fy,tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), S=Math.max(tw,th)*.45, HIT=1050, base=ty+th*.42, sh=Array.from({length:14},()=>({ox:rn(-tw*.6,tw*.6),vx:rn(-1.5,1.5),vy:rn(-4,-2),s:rn(3,5),a:rn(0,6)}));
  X.knock(HIT+20,600,'translateY(12%) scale(1.1,.82)','translateY(4%) scale(1.04,.94)');
  return t=>{ if(t<700){ const q=ph(t,0,650); fxHammer(c,fx,fy,S*.55,t/90-1,1); for(let k=0;k<2;k++) fxArcP(c,fx,fy,S*1.3,.6,t/90+k*3.1,1.6,3,q,STP); }   /* ① 连同身体转起锤子 */
    else if(t<HIT){ const q=ph(t,700,HIT), px=tx+S*1.6, py=ty+th*.1, ang=-Math.PI+(1-q*q)*1.25; fxHammer(c,px,py,S,ang,1); if(q>.6) for(let i=0;i<4;i++) c.line(tx+(i-1.5)*7,ty-th*.9,tx+(i-1.5)*7,ty-th*.55,2,'#ffffff'); }   /* ② 从对手头上狠狠砸下 */
    else if(t<1500) fxHammer(c,tx+S*1.6,ty+th*.1,S,-Math.PI+.15,1-ph(t,1300,1500));
    if(t>=HIT){ c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,12,600); }); const q=ph(t,HIT,HIT+400); fxImpact(c,tx,ty-th*.1,Math.max(tw,th)*.8,STP,q); if(q<1){ c.g.globalAlpha=1-q; for(let i=-3;i<=3;i++) c.line(tx,base,tx+i*tw*.22,base+Math.abs(i)*2+3,2,'#3a2a1a'); c.g.globalAlpha=1; }   /* ③ 地面裂开 */
      const k=(t-HIT)/80; if(k<12) sh.forEach(r=>{ const y=base+r.vy*k*3+k*k*.5; if(y<=base+3) X.gem(tx+r.ox+r.vx*k*3,y,r.s,r.s*.8,r.a+k*.3,METC); }); if(t>HIT+200&&t<HIT+900&&Math.floor(t/80)%2) X.star(tx+rn(-tw*.6,tw*.6),ty+rn(-th*.5,th*.3),2,'#ffffff'); } }; };

/* 迅子利刃（特殊，必中，连续 2 下）：身前凝出两片浅青色的粒子刀刃 → 一前一后旋转着射出去 → 在对手身上斩出两道交叉的光痕（两下各一个命中特效）→ 粒子光点散开 */
const TCYP=['#0a3a4a','#2ab8d8','#a8f4ff','#ffffff'];
const fxXunZiLiRen=fxBeam8({pal:['#0a3a4a','#1a7a98','#2ab8d8','#a8f4ff','#ffffff'],noOrb:true,bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.6+1,TCYP[1]); X.c.px(x,y,2,TCYP[3]); },
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; for(let k=0;k<2;k++) fxBlade2(c,fx+ux*10,fy+uy*10+(k?8:-8),8+p*6,t/50*(k?-1:1)+k*3,1.6+p,2+p*2,p,['#0a3a4a','#2ab8d8','#ffffff']); for(let i=0;i<6;i++) c.px(fx+ux*10+X.rn(-18,18),fy+uy*10+X.rn(-14,14),2,TCYP[2]); },
  charge:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, a=Math.atan2(uy,ux); for(let k=0;k<2;k++) fxBlade2(c,fx+ux*8,fy+uy*8+(k?8:-8),14,a-1.2+k*.3,2.4,5,1,['#0a3a4a','#2ab8d8','#ffffff']); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy}=X; if(t>=900) return; [0,30].forEach((lag,k)=>{ const d=len-lag; if(d<8) return; const x=fx+ux*d, y=fy+uy*d+(k?7:-7); fxBlade2(c,x,y,13,t/40*(k?-1:1)+k,2.6,5,1,['#0a3a4a','#2ab8d8','#ffffff']); for(let j=1;j<=4;j++) c.px(x-ux*j*7,y-uy*j*7,2,TCYP[2]); }); },
  after:X=>{ const {tx,ty,th,tw,ph,c,rn}=X, R=Math.max(tw,th)*.62, pt=Array.from({length:20},()=>{ const a=rn(0,6.28), v=rn(1.5,3.5); return {vx:Math.cos(a)*v,vy:Math.sin(a)*v}; }), me=X.tgt;
    X.knock(1080,380,'translateX(5%)','translateX(-2%)'); X.knock(1300,520,'translateY(-14%) rotate(-8deg)','translateY(-6%) rotate(4deg)');
    setTimeout(()=>{ try{ me&&me.animate&&me.animate([{visibility:'visible'},{visibility:'hidden',offset:.5},{visibility:'visible'}],{duration:140}); }catch(e){} },1300);   /* 第二下也闪一下 */
    return t=>{ if(t<1600){ const q1=ph(t,1080,1180), q2=ph(t,1280,1380), al=t<1450?1:1-ph(t,1450,1600); if(q1>0) fxBlade2(c,tx+R*.55,ty-R*.55,R,Math.PI*.55,Math.PI*.55*q1,6,al,['#0a3a4a','#2ab8d8','#ffffff']); if(q2>0) fxBlade2(c,tx-R*.55,ty-R*.55,R,Math.PI*.45,-Math.PI*.55*q2,6,al,['#0a3a4a','#2ab8d8','#ffffff']); }   /* ④ 两道交叉的光痕 */
      [1100,1300].forEach(h=>{ const q=ph(t,h,h+300); if(q>0&&q<1) fxImpact(c,tx+(h>1200?-6:6),ty,Math.max(tw,th)*.45,['#0a3a4a','#1a7a98','#2ab8d8','#a8f4ff','#ffffff'],q); });
      const k=(t-1300)/80; if(k>0&&k<9) pt.forEach(o=>c.px(tx+o.vx*k*4,ty+o.vy*k*4,2,k<4?TCYP[3]:TCYP[2])); }; } });

/* 没有图的钢系招式 */
const fxGangYi=fxPunch8({pal:STP,bit:fxStBit,   /* 钢翼：翅膀泛起银光 → 张开银色的钢铁翅膀冲过去 → 翅膀一挥、银色斩痕 → 钢的收尾 */
  gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx,X.fy-8,24-p*4,.6,t/90+k*3.1,1.6,3,p,STP); if(Math.random()<.5) X.star(X.fx+X.rn(-22,22),X.fy+X.rn(-20,10),2,'#ffffff'); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, s=ph==='rush'?1:.8; for(let sd=-1;sd<=1;sd+=2) for(let i=0;i<5;i++){ const a=-Math.PI/2+sd*(.5+i*.22), L=(16-i*1.5)*s; X.gem(x+Math.cos(a)*L*.55-X.ux*4,y+Math.sin(a)*L*.55,L*.5,2.4,a,METC); } },   /* 银色的钢铁翅膀 */
  after:X=>{ const f=finSteelX(X); X.knock(1250,600,'translateY(-14%) rotate(-8deg)','translateY(-6%) rotate(4deg)'); return t=>{ if(t<1500) fxClawSlash(X,X.hx,X.hy,1,1-X.ph(t,1300,1500),SILP); f(t); }; } });
const fxTieWei=fxPunch8({pal:STP,bit:fxStBit,   /* 铁尾：尾巴泛起银光 → 转身甩出一道银白色的弧光 → 重重拍下 → 钢的收尾 */
  gather:(X,t,p)=>{ const bx=X.fx-X.ux*14, by=X.fy+10; for(let k=0;k<2;k++) fxArcP(X.c,bx,by,10+p*8,.7,t/45+k*3.1,2.6,3,p,STP); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const base=Math.atan2(X.uy,X.ux), a0=ph==='rush'?base+1.6-p*2.4:base+2.4; for(let k=0;k<3;k++) fxBlade2(X.c,x-X.ux*8,y-X.uy*8,22-k*4,a0-k*.15,2.2,6-k,1,['#1e2430','#b7b7ce','#ffffff']); },
  after:X=>{ const f=finSteelX(X); X.knock(1250,600,'translateY(-16%) rotate(-10deg)','translateY(-6%) rotate(5deg)'); RtFxQuake(X.c,6,380); return f; } });
const fxTieTou=fxPunch8({pal:STP,bit:fxStBit,   /* 铁头：头上泛起钢铁的银光 → 低着头冲过去 → 一头撞上、星形银光 → 钢的收尾 */
  gather:(X,t,p)=>{ const c=X.c, hx=X.fx+X.ux*4, hy=X.fy-c.fh*.2; c.g.globalAlpha=.5*p; c.disc(hx,hy,8+p*6,STP[3]); c.g.globalAlpha=1; X.star(hx,hy,3+p*6,'#ffffff'); },
  proj:(X,x,y,p,ph)=>{ if(ph==='charge') return; const c=X.c; c.disc(x,y,ph==='rush'?11:8,STP[1]); c.disc(x,y,ph==='rush'?9:6,STP[3]); c.disc(x-3,y-3,3,STP[4]); },
  after:X=>{ const f=finSteelX(X); X.knock(1250,620,'translateY(-18%) rotate(-10deg)','translateY(-8%) rotate(5deg)'); return f; } });
const fxXiuChangZhiJiao=fxPunch8({pal:STP,bit:fxStBit,   /* 修长之角：额前长出一根尖尖的银角 → 冲过去狠狠刺进对手 → 银色刺痕 → 钢的收尾 */
  gather:(X,t,p)=>{ const c=X.c, hx=X.fx+X.ux*6, hy=X.fy-c.fh*.15; X.gem(hx+X.ux*p*8,hy+X.uy*p*8,4+p*8,2.5,Math.atan2(X.uy,X.ux),METC); },
  proj:(X,x,y,p,ph)=>{ if(ph==='charge') return; const a=Math.atan2(X.uy,X.ux), L=ph==='rush'?18:14; X.gem(x+X.ux*L*.4,y+X.uy*L*.4,L,3.5,a,METC); X.c.line(x+X.ux*L*1.2,y+X.uy*L*1.2,x+X.ux*L*1.5,y+X.uy*L*1.5,1,'#ffffff'); },   /* 尖尖的银角 */
  after:X=>{ const f=finSteelX(X), {tx,ty,ux,uy,ph,c}=X; X.knock(1250,560,'translateX(6%) rotate(6deg)','translateX(2%)'); return t=>{ if(t<1500){ c.g.globalAlpha=1-ph(t,1300,1500); c.line(tx-ux*20,ty-uy*20,tx+ux*20,ty+uy*20,4,STP[0]); c.line(tx-ux*20,ty-uy*20,tx+ux*20,ty+uy*20,2,'#ffffff'); c.g.globalAlpha=1; } f(t); }; } });
const fxTieGunLun=fxPunch8({pal:STP,bit:fxStBit,   /* 铁滚轮：参考火焰轮 —— 全身裹进一个转动的钢铁轮子 → 滚着冲过去、地上擦出火花 → 撞上、银光四射、地面的痕迹被碾碎 → 钢的收尾 */
  gather:(X,t,p)=>{ const fh=X.c.fh; fxGear2(X.c,X.fx,X.fy,fh*.45+p*4,14,t/40,STP,Math.min(1,p*1.5)); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, R=c.fh*.42; fxGear2(c,x,y,R,14,t/18,STP,1); if(ph==='rush'){ const b=y+R; for(let i=0;i<3;i++){ const a=X.rn(-2.9,-2.2); c.line(x-X.ux*R*.5,b,x-X.ux*R*.5+Math.cos(a)*X.rn(6,14),b+Math.sin(a)*X.rn(4,10),1.5,i%2?'#ffd34a':'#ffffff'); } } },   /* 钢铁轮子 + 火花 */
  after:X=>{ const f=finSteelX(X), {tx,ty,th,tw,c,ph}=X, base=ty+th*.42; X.knock(1250,620,'translateY(-18%) rotate(-14deg)','translateY(-6%) rotate(6deg)'); RtFxQuake(c,8,420);
    return t=>{ const q=ph(t,1230,1700); if(q>0&&q<1){ c.g.globalAlpha=1-q; for(let i=-3;i<=3;i++) c.line(tx+i*tw*.12,base,tx+i*tw*.12+i*q*8,base+3,2,'#5a4a3a'); c.g.globalAlpha=1; } f(t); }; } });
const fxAnchor=(c,x,y,s,ang)=>{ const ca=Math.cos(ang), sa=Math.sin(ang), nx=-sa, ny=ca; for(let pass=0;pass<2;pass++){ const w=pass?2:4, col=pass?STP[2]:STP[0]; c.line(x-ca*s,y-sa*s,x+ca*s,y+sa*s,w,col); c.line(x-ca*s*.6+nx*s*.4,y-sa*s*.6+ny*s*.4,x-ca*s*.6-nx*s*.4,y-sa*s*.6-ny*s*.4,w,col); for(let sd=-1;sd<=1;sd+=2) for(let i=0;i<=8;i++){ const a=i/8*1.6, px=x+ca*s-ca*Math.sin(a)*s*.45+nx*sd*(1-Math.cos(a))*s*.75, py=y+sa*s-sa*Math.sin(a)*s*.45+ny*sd*(1-Math.cos(a))*s*.75; c.px(px,py,w,col); } } c.ring(x-ca*s*1.1,y-sa*s*1.1,s*.2,1.5,STP[2],1); };   /* 锚：锚杆 + 横杆 + 两边弯钩 + 顶上的环 */
const fxZhiMao=fxPunch8({pal:STP,bit:fxStBit,   /* 掷锚：手边甩出一个拖着锁链的大锚 → 锚砸到对手身上 → 锁链一圈圈缠住对手（让对手逃不掉）→ 钢的收尾 */
  gather:(X,t,p)=>{ fxAnchor(X.c,X.fx,X.fy-6,6+p*5,t/120+1.57); },
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c; for(let d=0;d<1;d+=.08){ const cx=X.fx+(x-X.fx)*d, cy=X.fy+(y-X.fy)*d+Math.sin(d*3.14)*6; c.ring(cx,cy,2,1.5,(d*12|0)%2?STP[3]:STP[1],.6); } fxAnchor(c,x,y,ph==='rush'?13:10,Math.atan2(X.uy,X.ux)); },   /* 拖着锁链的大锚 */
  after:X=>{ const f=finSteelX(X), {tx,ty,th,tw,ph,c}=X, R=Math.max(tw,th)*.55; X.knock(1250,600,'translateY(-12%) rotate(-6deg)','translateY(-4%)');
    return t=>{ const al=t<1800?1:1-ph(t,1800,2050); if(al>0) for(let k=0;k<3;k++){ const yy=ty+th*(.25-k*.22); for(let i=0;i<14;i++){ const a=t/150+i/14*6.283+k; c.ring(tx+Math.cos(a)*R*(1-k*.08),yy+Math.sin(a)*R*.22,2,1.5,i%2?STP[3]:STP[1],al); } }   /* 锁链缠住对手 */
      if(t<1600) fxAnchor(c,tx+R*.6,ty-th*.1,12,2.4); f(t); }; } });
const fxTieBi=c=>{ fxGapless(c); const X=fxGrabX(c,STP), {th,tw}=c, B=fxBodyBox(c), tx=B.x, ty=B.y, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), R=Math.max(B.w,B.h)*.5;   /* 铁壁：一块块六角形的银色钢板从身边飞来、拼成一层铁甲把身体包住 → 银光扫过 → 铁甲淡掉，防御大幅提高 */
  const hexes=Array.from({length:14},(_,i)=>({a:i/14*6.283,d:i*35}));
  return t=>{ const al=1-ph(t,1350,1650); hexes.forEach(h=>{ const q=ph(t,h.d,h.d+350); if(q<=0) return; const r=R*(1+(1-q)*.5), x=tx+Math.cos(h.a)*r*.7, y=ty+Math.sin(h.a)*r*.8; c.g.globalAlpha=al*.9; for(let i=0;i<6;i++){ const a=i*1.047; c.line(x+Math.cos(a)*7,y+Math.sin(a)*7,x+Math.cos(a+1.047)*7,y+Math.sin(a+1.047)*7,2,STP[1]); } c.disc(x,y,5,STP[3]); c.px(x-2,y-2,2,STP[4]); c.g.globalAlpha=1; });   /* ① 钢板拼成铁甲 */
    if(t>=750&&t<1150){ const q=ph(t,750,1150), y=ty-R+q*R*2; c.g.globalAlpha=al*(1-Math.abs(q-.5)*1.4); c.line(tx-R,y,tx+R,y-4,3,'#ffffff'); c.g.globalAlpha=1; }   /* ② 银光扫过 */
    fxGlint(X,tx+tw*.2,ty-th*.3,7,t,1150); fxSelfArrows(c,t,1300,tx,ty,3); }; };
const fxJinShuYin=fxBeam8({pal:STP,noOrb:true,bit:fxStBit,   /* 金属音：嘴边一圈圈尖锐的锯齿声波 → 刺耳的声波一层层推向对手 → 对手难受得发抖 → 特防大幅下降的箭头 */
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; for(let k=0;k<2;k++){ const q=((t/300)+k/2)%1; fxSaw(c,fx+ux*8,fy+uy*8,6+q*12,Math.atan2(uy,ux),1-q); } },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,BL}=X; for(let k=0;k<5;k++){ const d=tail+((t*.25+k*BL/5)%Math.max(1,len-tail)); fxSaw(c,fx+ux*d,fy+uy*d,10+d/BL*12,Math.atan2(uy,ux),1); } },
  after:X=>{ const {tx,ty,th,ph,c}=X; X.anim(950,[{transform:'none'},{transform:'translateX(-3%)',offset:.1},{transform:'translateX(3%)',offset:.2},{transform:'translateX(-3%)',offset:.3},{transform:'translateX(3%)',offset:.4},{transform:'translateX(-2%)',offset:.5},{transform:'translateX(2%)',offset:.6},{transform:'none'}],800);
    return t=>{ for(let k=0;k<3;k++){ const q=ph(t,1050+k*120,1450+k*120); if(q>0&&q<1) fxSaw(c,tx,ty,10+q*24,Math.atan2(X.uy,X.ux),1-q); } fxArrowsOn(X,t,1450,tx,ty-th*.2,true,2); }; } });
const fxSaw=(c,x,y,R,ang,al)=>{ if(al<=0) return; c.g.globalAlpha=al; const n=14; let px=null; for(let i=0;i<=n;i++){ const a=ang-1.1+i/n*2.2, r=R+(i%2?3:-1), qx=x+Math.cos(a)*r, qy=y+Math.sin(a)*r; if(px){ c.line(px[0],px[1],qx,qy,3,STP[0]); c.line(px[0],px[1],qx,qy,1.5,i%2?'#ffffff':STP[3]); } px=[qx,qy]; } c.g.globalAlpha=1; };   /* 锯齿状的声波 */

FXSELF.add(475); FXSELF.add(508); FXSELF.add(674); FXSELF.add(588); FXSELF.add(334); [713,798,859].forEach(i=>FXBODY.add(i)); FXSTILL.add(353);
Object.assign(FXF,{353:(h,f,t)=>fxRun(h,f,t,2350,fxPoMieZhiYuan),430:(h,f,t)=>fxRun(h,f,t,2350,fxJiaNongGuangPao),443:(h,f,t)=>fxRun(h,f,t,2350,fxCiTieZhaDan),475:(h,f,t)=>fxRun(h,f,t,2150,fxShenTiQingLiangHua),508:(h,f,t)=>fxRun(h,f,t,2150,fxHuanDang),
  544:(h,f,t)=>fxRun(h,f,t,2350,fxChiLunFeiPan),588:(h,f,t)=>fxRun(h,f,t,1850,fxWangZheDunPai),674:(h,f,t)=>fxRun(h,f,t,2150,fxFuZhuChiLun),713:(h,f,t)=>fxRun(h,f,t,2450,fxLiuXingShanChong),796:(h,f,t)=>fxRun(h,f,t,2450,fxTieTiGuangXian),
  859:(h,f,t)=>fxRun(h,f,t,2350,fxJiSuZhuanLun),874:(h,f,t)=>fxRun(h,f,t,2350,fxTaoJinChao),893:(h,f,t)=>fxRun(h,f,t,2250,fxJuLiChui),911:(h,f,t)=>fxRun(h,f,t,2250,fxXunZiLiRen),
  211:(h,f,t)=>fxRun(h,f,t,2300,fxGangYi),231:(h,f,t)=>fxRun(h,f,t,2300,fxTieWei),334:(h,f,t)=>fxRun(h,f,t,2150,fxTieBi),442:(h,f,t)=>fxRun(h,f,t,2300,fxTieTou),319:(h,f,t)=>fxRun(h,f,t,2250,fxJinShuYin),684:(h,f,t)=>fxRun(h,f,t,2300,fxXiuChangZhiJiao),798:(h,f,t)=>fxRun(h,f,t,2350,fxTieGunLun),677:(h,f,t)=>fxRun(h,f,t,2350,fxZhiMao)});
Object.assign(FXDUR,{353:{hit:1430,total:2450},430:{hit:1060,total:2450},443:{hit:1060,total:2450},475:{hit:900,total:2250},508:{hit:900,total:2250},544:{hit:1210,total:2450,gap:240},588:{hit:600,total:1950},674:{hit:900,total:2250},713:{hit:1210,total:2550},796:{hit:1060,total:2550},
  859:{hit:1210,total:2450},874:{hit:1060,total:2450},893:{hit:1230,total:2350},911:{hit:1260,total:2350},211:{hit:1210,total:2400},231:{hit:1210,total:2400},334:{hit:900,total:2250},442:{hit:1210,total:2400},319:{hit:1100,total:2350},684:{hit:1210,total:2400},798:{hit:1210,total:2450},677:{hit:1210,total:2450}});

/* ---------- 钢系招式的效果（Kris 2026-10-30） ---------- */
MV[911][3]=101; MHIT[911]=[2,2];   /* 迅子利刃：必中、连续 2 下 */
{ const _hb=hitBy; hitBy=function(att,def,sh,mine){ const b=B, nm=(mine?'':'对方的 ')+SP[att.id][0];
    if(sh.id===353&&!sh._dd){ b.curMv=sh.id; const k=mine?'doomMe':'doomFoe'; if(b[k]){ b.log.push(`${nm} 使用了 ${sh.name}，但是失败了`); beat(mine,0); return 0; } b[k]={n:3,sh,att,mine}; b.log.push(`${nm} 使用了 ${sh.name}，许下了破灭之愿！`); beat(mine,0); return 0; }   /* 破灭之愿：2 回合后才打下来 */
    if(sh.id===893&&att._ghT!=null&&att._ghT===(b.turns||0)-1){ b.curMv=sh.id; b.log.push(`${nm} 使用了 ${sh.name}，但是这个招式无法连续使出 2 次`); beat(mine,0); return 0; }   /* 巨力锤：不能连续两回合用 */
    if(sh.id===893) att._ghT=b.turns||0;
    const ks=def.prot&&def.ks&&MV[sh.id]&&MV[sh.id][2]>0&&abContact(sh,SPECIAL.has(sh.id));
    const d=_hb.apply(this,arguments);
    if(ks){ const t=stgText(SC1,att,{atk:-2}); if(t) b.log.push(t); }   /* 王者盾牌：接触到的对手攻击大幅降低 */
    if(sh.id===874&&mine&&d>0){ b.payday=(b.payday||0)+att.lv*5; b.log.push(`金币散落了一地！`); }   /* 淘金潮：战斗后可以拿到钱 */
    return d; }; }
{ const _us=useStatus; useStatus=function(C,A,T,sh,mine){ if(sh&&sh.id===674&&![57,58].includes(abOf(A))){ const b=C===SC1?B:D; if(b&&b.log){ b.log.push(`${(mine?'':'对方的 ')+SP[A.id][0]} 使用了 ${sh.name}，但是没有效果（要有正电或负电特性）`); return; } }   /* 辅助齿轮：只对正电 / 负电特性有效 */
    const r=_us.apply(this,arguments); if(sh&&MVS[sh.id]&&MVS[sh.id].k==='prot') A.ks=sh.id===588?1:0; return r; }; }
{ const _se=statEnd1; statEnd1=function(){ const b=B; if(b&&!b.over) ['doomMe','doomFoe'].forEach(k=>{ const q=b[k]; if(!q) return; q.n--; if(q.n>0) return; b[k]=null; const mine=q.mine, def=mine?b.foe:b.me, hp=mine?b.fh:b.mh; if(hp<=0) return; const r=dmg(q.att,def,{...q.sh,_dd:1}); const x=Math.min(hp,r.d||0); if(mine) b.fh=Math.max(0,b.fh-x); else b.mh=Math.max(0,b.mh-x);
      b.log.push(`${(mine?'对方的 ':'')+SP[def.id][0]} 受到了破灭之愿的攻击（-${x}）`); b.curMv=353; b.actWho=mine?'me':'foe'; beat(mine,x,353,r.m); });   /* 破灭之愿打下来 */
    return _se.apply(this,arguments); }; }
{ const _bw=bWin; bWin=function(){ const b=B; if(b&&b.payday){ S.coins+=b.payday; b.log.push(`捡到了散落的金币 ${b.payday}（淘金潮）`); b.payday=0; } return _bw.apply(this,arguments); }; }
/* 子弹拳（Kris 2026-10-30 改，先制 +1）：拳头上泛起钢铁的银光、几道银线往拳头收 → 像子弹一样“咻”地射出去，身后拖着一串银色残影和尖尖的弹道线 → 命中银白色星形爆光、对手被打得往后一仰 → 金属碎片往上飞、银色冲击圈 */
const fxZiDanQuan2=fxPunch8({pal:STP,fist:['#1e2430','#7a8498','#b7b7ce','#eef2fa','#ffffff'],bit:fxStBit,
  gather:(X,t,p)=>{ const c=X.c; for(let i=0;i<6;i++){ const a=i*1.05+t/120, r=28*(1-((t/300+i*.17)%1)); c.line(X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.8,X.fx+Math.cos(a)*(r+7),X.fy+Math.sin(a)*(r+7)*.8,2,i%2?STP[3]:STP[2]); } if(Math.random()<.5) X.star(X.fx+X.rn(-16,16),X.fy+X.rn(-14,10),2,'#ffffff'); },   /* ① 银线往拳头收 */
  proj:(X,x,y,p,ph,t)=>{ const c=X.c; if(ph==='charge'){ c.g.globalAlpha=.5*p; c.disc(x,y,8+p*4,STP[3]); c.g.globalAlpha=1; X.fist(x,y,1+p*.15); return; }
    if(ph==='rush'){ for(let j=3;j>=1;j--){ c.g.globalAlpha=.25*(4-j); X.fist(x-X.ux*j*11,y-X.uy*j*11,1.25); c.g.globalAlpha=1; }   /* ② 银色残影 */
      for(let i=-2;i<=2;i++){ const o=i*5; c.line(x-X.ux*12+X.nx*o,y-X.uy*12+X.ny*o,x-X.ux*(40+Math.abs(i)*-6)+X.nx*o*1.4,y-X.uy*(40+Math.abs(i)*-6)+X.ny*o*1.4,i?1:2,i?'#dfe4ef':'#ffffff'); } }   /* 尖尖的弹道线 */
    X.fist(x,y,ph==='rush'?1.35:1.2); X.star(x+X.ux*10,y+X.uy*10-6,ph==='rush'?4:2,'#ffffff'); },
  after:X=>{ const f=finSteelX(X); X.knock(1240,480,'translateX(7%) rotate(8deg)','translateX(2%) rotate(2deg)'); return f; } });
FXF[418]=(h,f,t)=>fxRun(h,f,t,2250,fxZiDanQuan2); FXDUR[418]={hit:1210,total:2400};
/* ---------- 冰系招式（Kris 2026-10-30） ---------- */
const ICP=['#14306e','#2f6fd0','#6fb4f0','#c4f0ff','#ffffff'];
const fxIceBit=(X,x,y,s,ang)=>X.gem(x,y,s*1.6,s*.75,ang,ICEC);
/* 雪花：六条臂 + 小分叉 */
const fxFlake=(c,x,y,r,rot,al)=>{ if(al<=0||r<1) return; c.g.globalAlpha=al; for(let i=0;i<6;i++){ const a=rot+i*1.047, ex=x+Math.cos(a)*r, ey=y+Math.sin(a)*r; c.line(x,y,ex,ey,r>4?2:1,'#ffffff'); if(r>3){ const mx=x+Math.cos(a)*r*.6, my=y+Math.sin(a)*r*.6; c.line(mx,my,mx+Math.cos(a+.7)*r*.3,my+Math.sin(a+.7)*r*.3,1,'#c4f0ff'); c.line(mx,my,mx+Math.cos(a-.7)*r*.3,my+Math.sin(a-.7)*r*.3,1,'#c4f0ff'); } } c.px(x,y,2,'#ffffff'); c.g.globalAlpha=1; };
/* 冰的收尾：对手周围一圈冰霜、小冰晶往上飘、白色星光 */
const finIce=X=>{ const {tx,ty,th,tw,rn,ph,c}=X, up=Array.from({length:9},()=>({ox:rn(-tw*.5,tw*.5),d:rn(0,300),s:rn(2.5,4),a:rn(0,6)}));
  return t=>{ const q=ph(t,1150,1600); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(tx,ty,Math.max(tw,th)*(.25+q*.55),3,ICP[3],.85); c.ring(tx,ty,Math.max(tw,th)*(.15+q*.45),1,'#ffffff',.85); c.g.globalAlpha=1; }
    up.forEach(u=>{ const k=ph(t,1200+u.d,1950+u.d); if(k<=0||k>=1) return; c.g.globalAlpha=k<.7?1:(1-k)/.3; X.gem(tx+u.ox+Math.sin(k*6+u.a)*3,ty+th*.3-k*th*.9,u.s*1.4,u.s*.7,u.a+k*3,ICEC); c.g.globalAlpha=1; });
    if(t>=1250&&t<2000&&Math.floor(t/80)%2) X.star(tx+rn(-tw*.5,tw*.5),ty+rn(-th*.5,th*.3),2,'#ffffff'); }; };
const fxIceTint=(X,delay,dur)=>X.anim(delay,[{filter:'none'},{filter:'saturate(.4) brightness(1.3) hue-rotate(170deg)',offset:.02},{filter:'saturate(.4) brightness(1.3) hue-rotate(170deg)',offset:.85},{filter:'none',offset:.87},{filter:'none'}],dur);   /* 对手被冻得发青 */
const fxScreen=(c,col,al)=>{ if(al<=0) return; c.g.globalAlpha=al; c.g.fillStyle=col; c.g.fillRect(0,0,c.cw,c.ch); c.g.globalAlpha=1; };

/* 1 暴风雪：雪花在身边打转 → 画面一片灰白、狂风卷着大片雪花斜着扫向对手 → 对手被冻住（冰柱从脚下长起）→ 小冰晶往上飘 */
const fxBaoFengXue=fxBeam8({pal:ICP,noOrb:true,bit:fxIceBit,
  gather:(X,t,p)=>{ for(let i=0;i<8;i++){ const a=t/150+i*.785, r=30-p*12; fxFlake(X.c,X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.7,2+p*2,t/200+i,p); } },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; fxScreen(c,'#e8f4ff',.3*Math.min(1,(t-700)/150));
    for(let i=0;i<46;i++){ const d=tail+((i*53+t*.55)%Math.max(1,len-tail)), sp=(d/BL)*38+8, o=Math.sin(i*1.7)*sp, x=fx+ux*d+nx*o, y=fy+uy*d+ny*o; if(i%3===0) fxFlake(c,x,y,3,t/90+i,1); else { c.g.globalAlpha=.85; c.line(x,y,x-ux*12-nx*3,y-uy*12-ny*3,i%2?2:1,'#ffffff'); c.g.globalAlpha=1; } } },   /* 狂风卷着雪花 */
  after:X=>{ const f=fxBiteAfterIce(X), g=finIce(X), {c,ph}=X; fxIceTint(X,900,900); return t=>{ fxScreen(c,'#e8f4ff',.3*(1-ph(t,1100,1500))); f(t); g(t); }; } });
/* 2 极光束：嘴边聚起七彩的光 → 一道彩虹色的光束（一条条颜色顺着流动）→ 命中彩色光环一圈圈扩开 */
const RAINB=['#ff5a6a','#ffb03a','#ffe85a','#6ae07a','#5ad8ff','#6a8aff','#c87aff'];
const fxJiGuangShu=fxBeam8({pal:['#2a1a5a','#6a8aff','#5ad8ff','#e0f8ff','#ffffff'],noOrb:true,bit:(X,x,y,s)=>{ X.c.disc(x,y,s*.7,RAINB[Math.floor(x+y)%7]); },
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; for(let i=0;i<7;i++){ const a=t/160+i*.9, r=28*(1-p)+6; c.disc(fx+ux*8+Math.cos(a)*r,fy+uy*8+Math.sin(a)*r*.8,2,RAINB[i]); } c.disc(fx+ux*10,fy+uy*10,2+p*5,'#ffffff'); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; for(let k=0;k<7;k++){ const o=(k-3)*2.2; for(let d=tail;d<len;d+=2){ const ci=(k+Math.floor((d-t*.4)/14))%7; c.px(fx+ux*d+nx*o,fy+uy*d+ny*o,2.6,RAINB[(ci+7)%7]); } } c.line(fx+ux*tail,fy+uy*tail,fx+ux*len,fy+uy*len,1.5,'#ffffff'); },
  after:X=>{ const g=finIce(X), {tx,ty,th,tw,ph,c}=X; X.knock(1000,560,'translateY(-14%) rotate(-8deg)','translateY(-6%) rotate(4deg)'); return t=>{ for(let k=0;k<4;k++){ const q=ph(t,1100+k*100,1550+k*100); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(tx,ty,Math.max(tw,th)*(.2+q*.7),2,RAINB[(k*2)%7],.85); c.g.globalAlpha=1; } } g(t); }; } });
/* 3 黑雾：一团团黑雾从脚下升起、盖满整个场地 → 雾里闪着暗光 → 雾散开，双方身上一闪白光（能力变回原点） */
const fxHeiWu=c=>{ fxGapless(c); const X=fxGrabX(c,ICP), {fx,fy,tx,ty,th,tw,cw,ch,K}=c, W=cw/K, H=ch/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), pf=Array.from({length:22},()=>({x:rn(0,W),y:rn(H*.25,H),r:rn(10,22),d:rn(0,500),s:rn(-.02,.02)})), fh=c.fh||th;
  return t=>{ const al=Math.min(ph(t,0,600),1-ph(t,1400,1900)); if(al>0){ fxScreen(c,'#0a0a14',.35*al); pf.forEach(p=>{ const q=ph(t,p.d,p.d+600); if(q<=0) return; const y=p.y-q*H*.25, x=p.x+t*p.s; c.g.globalAlpha=al*.55*q; X.gd(x,y,p.r*(.6+q*.5),'#2a2a3a'); X.gd(x-p.r*.3,y-p.r*.3,p.r*.5,'#4a4a5a'); c.g.globalAlpha=1; }); }   /* 黑雾盖满场地 */
    if(t>=700&&t<1400&&Math.random()<.4) X.star(rn(0,W),rn(H*.2,H*.9),2,'#8a8aa8');
    [[fx,fy,fh],[tx,ty,th]].forEach(([x,y,h])=>{ const q=ph(t,1500,1850); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(x,y,h*(.3+q*.5),2,'#ffffff',.8); X.star(x,y-h*.3,3+q*5,'#ffffff'); c.g.globalAlpha=1; } }); }; };   /* 双方的能力变回原点 */
/* 4 细雪：嘴边吹出一小股细细的雪花，轻轻飘向对手 → 对手身上落满小雪花、一闪冰光 */
const fxXiXue=fxBeam8({pal:ICP,noOrb:true,bit:fxIceBit,
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; c.disc(fx+ux*8,fy+uy*8,1+p*3,'#e0f8ff'); for(let i=0;i<3;i++) fxFlake(c,fx+ux*8+X.rn(-10,10),fy+uy*8+X.rn(-10,10),2,t/100+i,p); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; for(let i=0;i<18;i++){ const d=tail+((i*41+t*.3)%Math.max(1,len-tail)), o=Math.sin(d/10+i)*8; fxFlake(c,fx+ux*d+nx*o,fy+uy*d+ny*o,i%3?2:3,t/120+i,1); } },
  after:X=>{ const g=finIce(X), {tx,ty,th,tw,rn,ph}=X, fl=Array.from({length:10},()=>({ox:rn(-tw*.5,tw*.5),d:rn(0,300)})); X.knock(1000,480,'translateX(5%)','translateX(-2%)'); return t=>{ fl.forEach(f=>{ const q=ph(t,1100+f.d,1700+f.d); if(q>0&&q<1) fxFlake(X.c,tx+f.ox+Math.sin(q*6)*4,ty-th*.6+q*th,2.5,q*4,1-q*.5); }); g(t); }; } });
/* 5 冰冻之风：一道道弯弯的寒风带着冰晶吹向对手 → 对手被吹得发抖、身体发青 → 速度下降的箭头 */
const fxBingDongZhiFeng=fxBeam8({pal:ICP,noOrb:true,bit:fxIceBit,
  gather:(X,t,p)=>{ for(let k=0;k<3;k++) fxArcP(X.c,X.fx,X.fy,26-p*8,.7,t/70+k*2.1,1.6,3,p,ICP); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let k=0;k<4;k++){ const o=(k-1.5)*10; let px=null; for(let d=tail;d<len;d+=3){ const w=Math.sin(d/14-t/60+k)*6, x=fx+ux*d+nx*(o+w), y=fy+uy*d+ny*(o+w); if(px){ c.line(px[0],px[1],x,y,3,ICP[1]); c.line(px[0],px[1],x,y,1.5,'#e0f8ff'); } px=[x,y]; } }
    for(let i=0;i<8;i++){ const d=tail+((i*37+t*.4)%Math.max(1,len-tail)); X.gem(fx+ux*d+nx*X.rn(-18,18),fy+uy*d+ny*X.rn(-18,18),3.5,1.6,Math.atan2(uy,ux),ICEC); } },
  after:X=>{ const g=finIce(X), {tx,ty,th}=X; fxIceTint(X,900,800); X.anim(900,[{transform:'none'},{transform:'translateX(-3%)',offset:.15},{transform:'translateX(3%)',offset:.3},{transform:'translateX(-3%)',offset:.45},{transform:'translateX(2%)',offset:.6},{transform:'none'}],700); return t=>{ g(t); fxArrowsOn(X,t,1450,tx,ty-th*.2,true,2); }; } });
/* 6 冰锥：身前凝出几根尖尖的冰锥 → 一根接一根射出去，每根打中一下、冰晶四溅 */
const fxBingZhui=c=>{ fxGapless(c); const X=fxGrabX(c,ICP), {fx,fy,tx,ty,ux,uy,nx,ny,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), a=Math.atan2(uy,ux), sh=[0,1,2].map(i=>({o:(i-1)*9,t0:600+i*220})), f=finIce(X);
  return t=>{ sh.forEach(s=>{ const gx=fx+ux*10+nx*s.o, gy=fy+uy*10+ny*s.o; if(t<s.t0){ const p=ph(t,150,550); X.gem(gx,gy,3+p*7,2.2,a,ICEC); return; }   /* ① 凝出冰锥 */
      const q=ph(t,s.t0,s.t0+150); if(q<1){ const x=gx+(tx-gx)*q, y=gy+(ty-gy)*q; X.gem(x,y,10,2.6,a,ICEC); for(let j=1;j<=3;j++) c.px(x-ux*j*7,y-uy*j*7,2,'#c4f0ff'); }   /* ② 一根根射出去 */
      else { const k=ph(t,s.t0+150,s.t0+450); if(k<1){ c.once(s.t0+150,t,()=>c.shake()); fxImpact(c,tx+s.o*.4,ty,Math.max(tw,th)*.35,ICP,k); for(let j=0;j<6;j++){ const b=j*1.05+s.o; X.gem(tx+Math.cos(b)*k*20,ty+Math.sin(b)*k*16,3,1.4,b,ICEC); } } } });   /* ③ 每根一次命中 */
    f(t); }; };
/* 7 冰雹：天空暗下来 → 大大小小的冰雹斜着砸下来，落地弹一下碎掉 → 天空放晴 */
const fxBingBao=c=>{ fxGapless(c); const {cw,ch,K}=c, W=cw/K, H=ch/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), hs=Array.from({length:60},()=>({x:rn(0,W*1.2),y0:rn(-H,0),v:rn(.22,.34),r:rn(1.5,3.2),d:rn(0,900),gy:rn(H*.55,H*.98)}));
  return t=>{ const al=Math.min(ph(t,0,400),1-ph(t,1900,2300)); if(al<=0) return; fxScreen(c,'#1a2440',.4*al);
    hs.forEach(h=>{ if(t<h.d) return; const k=(t-h.d)*h.v, y=h.y0+k, x=h.x-k*.35; const yy=((y%(H+40))+H+40)%(H+40)-20; c.g.globalAlpha=al; if(yy<h.gy){ c.line(x,yy,x+h.r*1.4,yy-h.r*4,1,'#c4f0ff'); c.disc(x,yy,h.r+.5,'#6fb4f0'); c.disc(x,yy,h.r,'#e8f8ff'); c.px(x-h.r*.4,yy-h.r*.4,1,'#ffffff'); } else if(yy<h.gy+8){ const q=(yy-h.gy)/8; for(let i=0;i<4;i++) c.px(x+Math.cos(i*1.57+.7)*q*6,h.gy+Math.sin(i*1.57+.7)*q*3-q*4,1.5,'#e8f8ff'); } c.g.globalAlpha=1; }); }; };   /* 冰雹砸下来、落地碎掉 */
/* 8 雪崩：挨打后积蓄的力量 → 对手头上落下一大堆雪块、轰然砸下 → 画面震、雪块碎开 */
const fxXueBeng=c=>{ fxGapless(c); const X=fxGrabX(c,ICP), {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), HIT=1050, top=Math.max(8,ty-th*1.6), bl=Array.from({length:12},(_,i)=>({ox:rn(-tw*.7,tw*.7),r:rn(5,10),d:i*35+rn(0,40),oy:rn(-th*.2,th*.35)})), sp=Array.from({length:18},()=>({a:rn(-3.1,0),v:rn(1.5,3.5)})), f=finIce(X);
  X.knock(HIT+20,640,'translateY(14%) scale(1.08,.86)','translateY(4%) scale(1.03,.95)');
  return t=>{ if(t<HIT+250){ const sh=Math.min(1,t/400); fxScreen(c,'#e8f4ff',.15*sh); if(t<600&&Math.random()<.6) for(let i=0;i<3;i++) c.px(tx+rn(-tw,tw),top+rn(-10,10),2,'#ffffff'); }   /* 头上雪块松动 */
    bl.forEach(b=>{ const q=ph(t,550+b.d,HIT+b.d*.3); if(q<=0) return; if(q<1){ const y=top+(ty+b.oy-top)*q*q; X.gd(tx+b.ox,y,b.r+1,'#6fb4f0'); X.gd(tx+b.ox,y,b.r,'#f2f8ff'); X.gd(tx+b.ox-b.r*.3,y-b.r*.3,b.r*.4,'#ffffff'); } });   /* 雪块砸下 */
    if(t>=HIT){ c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,10,560); }); const k=(t-HIT)/80; if(k<10) sp.forEach(s=>{ X.gd(tx+Math.cos(s.a)*s.v*k*4,ty+th*.3+Math.sin(s.a)*s.v*k*4+k*k*.5,Math.max(1,3-k*.25),'#f2f8ff'); }); fxImpact(c,tx,ty,Math.max(tw,th)*.7,ICP,ph(t,HIT,HIT+400)); }
    f(t); }; };
/* 9 冰砾：手边“咔”地冻出一块冰块 → 冰块转着飞快地射过去 → 撞碎、冰屑四溅 */
const fxIceCube=(c,x,y,s,rot)=>{ const pts=[0,1,2,3].map(i=>{ const a=rot+i*1.571+.785; return [x+Math.cos(a)*s,y+Math.sin(a)*s]; }); for(let yy=-s;yy<=s;yy++) for(let xx=-s;xx<=s;xx++){ const u=xx*Math.cos(-rot)-yy*Math.sin(-rot), v=xx*Math.sin(-rot)+yy*Math.cos(-rot), m=s*.72; if(Math.abs(u)>m||Math.abs(v)>m) continue; const e=Math.max(Math.abs(u),Math.abs(v))>m-1.2; c.rect(x+xx,y+yy,1,1,e?ICP[0]:(u<0&&v<0)?'#ffffff':(u+v<0?ICP[3]:ICP[2])); } };
const fxBingLi=fxBeam8({pal:ICP,noOrb:true,bit:fxIceBit,
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; for(let i=0;i<6;i++){ const a=i*1.05+t/100, r=20*(1-p); X.gem(fx+ux*10+Math.cos(a)*r,fy+uy*10+Math.sin(a)*r,2,1,a,ICEC); } if(p>.4) fxIceCube(c,fx+ux*10,fy+uy*10,3+p*5,0); },
  charge:(X,t,p)=>{ fxIceCube(X.c,X.fx+X.ux*10,X.fy+X.uy*10,8,t/80); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny}=X; if(t>=880) return; const x=fx+ux*len, y=fy+uy*len; for(let i=-2;i<=2;i++) c.line(x-ux*10+nx*i*4,y-uy*10+ny*i*4,x-ux*(30+Math.abs(i)*-4)+nx*i*4,y-uy*(30+Math.abs(i)*-4)+ny*i*4,1,'#e0f8ff'); fxIceCube(c,x,y,9,t/30); },
  after:X=>{ const g=finIce(X); X.knock(1000,520,'translateX(6%) rotate(6deg)','translateX(2%)'); return g; } });
/* 10 冰息：深吸一口气 → 吐出一股白蓝色的冰冷气息、一路结出冰霜 → 一定击中要害：对手身上闪一道金白色的「要害」十字光 */
const fxBingXi=fxBeam8({pal:ICP,noOrb:true,bit:fxIceBit,
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; for(let i=0;i<10;i++){ const a=i*.63+t/200, r=34*(1-((t/400+i*.1)%1)); c.px(fx+ux*8+Math.cos(a)*r,fy+uy*8+Math.sin(a)*r*.8,2,i%2?'#e0f8ff':ICP[2]); } },   /* 深吸一口气 */
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let d=tail;d<len;d+=3){ const q=d/BL, w=4+q*14; for(let i=0;i<2;i++){ const o=X.rn(-w,w); c.g.globalAlpha=.55; X.gd(fx+ux*d+nx*o,fy+uy*d+ny*o,2+q*3,i?'#e8f8ff':'#a8dcff'); c.g.globalAlpha=1; } } for(let i=0;i<5;i++){ const d=X.rn(tail,len); fxFlake(c,fx+ux*d+nx*X.rn(-10,10),fy+uy*d+ny*X.rn(-10,10),2.5,t/80+i,1); } },   /* 冰冷的气息 */
  after:X=>{ const g=finIce(X), {tx,ty,th,tw,ph,c}=X; X.knock(1000,560,'translateY(-14%) rotate(-8deg)','translateY(-6%) rotate(4deg)'); fxIceTint(X,900,800);
    return t=>{ const q=ph(t,1050,1450); if(q>0&&q<1){ c.g.globalAlpha=1-q; const r=Math.max(tw,th)*(.4+q*.6); c.line(tx-r,ty,tx+r,ty,3,'#ffd34a'); c.line(tx,ty-r,tx,ty+r,3,'#ffd34a'); c.line(tx-r*.7,ty,tx+r*.7,ty,1.5,'#ffffff'); c.line(tx,ty-r*.7,tx,ty+r*.7,1.5,'#ffffff'); c.g.globalAlpha=1; } g(t); }; } });   /* 要害十字光 */
/* 11 冰封世界（酋雷姆专属）：天空暗下来、开始下雪 → 冰冷的寒气贴着地面扩散，一路从地上长出冰柱 → 对手脚下冒出一座巨大的冰山把它封住 → 冰山碎掉，速度下降 */
const fxBingFengShiJie=c=>{ fxGapless(c); const X=fxGrabX(c,ICP), {fx,fy,tx,ty,th,tw,cw,ch,K}=c, W=cw/K, H=ch/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), fh=c.fh||th, ub=fy+fh*.42, tb=ty+th*.42, HIT=1350,
    sn=Array.from({length:50},()=>({x:rn(0,W),y:rn(-H,H),v:rn(.03,.06),r:rn(1,2.5)})), sp=Array.from({length:12},(_,i)=>({q:(i+.5)/12,h:rn(8,18),o:rn(-10,10)})), berg=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.14,h:th*(i===4?1.3:rn(.6,1)),w:rn(7,11),lean:(i-4)*.08})), f=finIce(X);
  X.knock(HIT+20,700,'translateY(-16%)','translateY(-6%)'); fxIceTint(X,HIT,1000);
  return t=>{ const g=c.g, dk=Math.min(ph(t,0,400),1-ph(t,2100,2500)); if(dk>0){ fxScreen(c,'#0a1838',.38*dk); sn.forEach(s=>{ const y=((s.y+t*s.v*10)%(H+10)+H+10)%(H+10), x=s.x+Math.sin(t/400+s.y)*6; g.globalAlpha=dk; c.disc(x,y,s.r,'#ffffff'); g.globalAlpha=1; }); }   /* ① 暗下来、下雪 */
    const fr=ph(t,350,1150); if(fr>0){ const al=1-ph(t,2000,2400); g.globalAlpha=.55*al; for(let k=0;k<=fr*40;k++){ const q=k/40, x=fx+(tx-fx)*q, y=ub+(tb-ub)*q; c.disc(x,y,6+Math.sin(k)*2,'#c4f0ff'); } g.globalAlpha=al; sp.forEach(s=>{ if(s.q>fr) return; const x=fx+(tx-fx)*s.q+s.o, y=ub+(tb-ub)*s.q, gr=Math.min(1,(fr-s.q)*6); X.gem(x,y-s.h*gr*.5,s.h*gr*.5+1,2.5,-Math.PI/2,ICEC); }); g.globalAlpha=1; }   /* ② 寒气贴地扩散、长出冰柱 */
    if(t>=HIT-150&&t<2300){ const gr=ph(t,HIT-150,HIT+50), al=1-ph(t,1950,2300); c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,9,520); }); g.globalAlpha=al; if(t<1950){ g.globalAlpha=.35*al; X.gd(tx,ty+th*.05,Math.max(tw,th)*.6,'#bfe8ff'); g.globalAlpha=al; } berg.forEach(b=>{ const h=b.h*gr; if(h<2) return; const x=tx+b.ox; for(let y=0;y<h;y+=1){ const q=y/h, w=b.w*(1-q*.9), cx=x+b.lean*y; c.rect(cx-w-1,tb-y,w*2+2,1.1,ICP[0]); c.rect(cx-w,tb-y,w,1.1,ICP[2]); c.rect(cx,tb-y,w,1.1,ICP[3]); } }); g.globalAlpha=1; }   /* ③ 巨大的冰山把对手封住 */
    if(t>=1950&&t<2450){ const k=(t-1950)/80; berg.forEach((b,i)=>{ for(let j=0;j<2;j++) X.gem(tx+b.ox+(j?1:-1)*k*2,tb-b.h*.5+k*k*.6-j*8,4,2,i+k*.3,ICEC); }); }   /* 冰山碎掉 */
    f(t); fxArrowsOn(X,t,2100,tx,ty-th*.2,true,2); }; };
/* 12 冰冻伏特（酋雷姆专属，第 2 回合）：全身蓝白色的电光、冰晶聚在身前凝成一块冰岩，冰岩上缠满黄色电光 → 冰岩撞向对手 → 冰块炸开、电光乱窜（有时麻痹） */
const fxBingDongFuTe=fxBeam8({pal:ICP,noOrb:true,bit:fxIceBit,
  gather:(X,t,p)=>{ const {c,fx,fy}=X, fh=c.fh||40; for(let k=0;k<3;k++) fxArcP(c,fx,fy,fh*.55+k*4,.85,t/60+k*2.1,2.2,3,p,['#0a2a6a','#3a8ae0','#8fd8ff','#e0f8ff','#ffffff']); if(Math.floor(t/70)%2) for(let k=0;k<2;k++){ const a=X.rn(0,6.28); fxBoltP(c,fx+Math.cos(a)*fh*.6,fy+Math.sin(a)*fh*.5,fx+X.rn(-6,6),fy+X.rn(-6,6),4,5,1,['#1a4a9a','#8fd8ff','#ffffff','#ffffff']); } },   /* ① 全身蓝白电光 */
  charge:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, x=fx+ux*14, y=fy+uy*14, r=6+p*6; fxIceCube(c,x,y,r,t/200); if(Math.floor(t/60)%2) fxBoltP(c,x-r,y-r,x+r,y+r,4,4,1,ZAPC); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy}=X; if(t>=880) return; const x=fx+ux*Math.max(14,len), y=fy+uy*Math.max(14,len); for(let j=1;j<=5;j++){ c.g.globalAlpha=1-j/6; X.gd(x-ux*j*9,y-uy*j*9,Math.max(1,8-j),'#c4f0ff'); c.g.globalAlpha=1; } fxIceCube(c,x,y,13,t/60); for(let k=0;k<2;k++) fxBoltP(c,x-14,y+X.rn(-12,12),x+14,y+X.rn(-12,12),4,5,1,ZAPC); },   /* ② 缠着电光的冰岩撞过去 */
  after:X=>{ const g=finIce(X), e=finElec(X), {tx,ty,th,tw,ph,c,rn}=X, sh=Array.from({length:14},()=>({a:rn(0,6.28),v:rn(1.5,3.5)})); X.knock(1000,700,'translateY(-22%) rotate(-12deg)','translateY(-10%) rotate(6deg)'); RtFxQuake(c,10,520);
    return t=>{ const k=(t-1000)/80; if(k>0&&k<10) sh.forEach(s=>X.gem(tx+Math.cos(s.a)*s.v*k*4,ty+Math.sin(s.a)*s.v*k*4+k*k*.4,4,2,s.a+k*.3,ICEC)); fxImpact(c,tx,ty,Math.max(tw,th)*.7,ICP,ph(t,1000,1400)); g(t); e(t); }; } });
/* 13 极寒冷焰（酋雷姆专属，第 2 回合）：全身燃起橙红色的火焰，火里夹着冰晶 → 喷出一道蓝白色的冷焰 → 对手被白蓝色的冷焰整个包住，身体发红（有时灼伤） */
const ICEFL=['#1a3a7a','#6fb4f0','#c4f0ff','#ffffff','#ffffff'];
const fxJiHanLengYan=fxBeam8({pal:ICP,noOrb:true,bit:fxIceBit,
  gather:(X,t,p)=>{ const fh=X.c.fh||40; fxBodyFire(X,t,p,FP); for(let i=0;i<5;i++){ const a=t/150+i*1.25, r=fh*.55; X.gem(X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.7,3.5,1.6,a,ICEC); } },   /* ① 全身燃起橙红色的火焰、夹着冰晶 */
  beam:(X,t,len,tail)=>{ fxFlameStream(X,t,len,tail,6,18,ICEFL); const {c,fx,fy,ux,uy,nx,ny}=X; for(let i=0;i<4;i++){ const d=X.rn(tail,len); fxFlake(c,fx+ux*d+nx*X.rn(-12,12),fy+uy*d+ny*X.rn(-12,12),3,t/80+i,1); } },   /* ② 蓝白色的冷焰 */
  after:X=>{ const g=finIce(X), {tx,ty,th,tw,ph,c,rn}=X, base=ty+th*.42, fl=Array.from({length:9},(_,i)=>({ox:(i-4)*tw*.13,h:rn(th*.5,th*1.1),d:rn(0,200)}));
    X.anim(950,[{filter:'none'},{filter:'sepia(1) saturate(5) hue-rotate(-35deg) brightness(1.1)',offset:.02},{filter:'sepia(1) saturate(5) hue-rotate(-35deg) brightness(1.1)',offset:.85},{filter:'none',offset:.87},{filter:'none'}],1000); X.knock(1000,640,'translateY(-16%) rotate(-8deg)','translateY(-6%) rotate(4deg)');
    return t=>{ const al=t<1700?1:1-ph(t,1700,2000); if(al>0) fl.forEach(f=>{ const gr=ph(t,1050+f.d,1250+f.d), h=f.h*gr*(1+Math.sin(t/60+f.ox)*.08); if(h<2) return; c.g.globalAlpha=al; for(let y=0;y<h;y+=1.5){ const q=y/h, w=6*(1-q)+1, x=tx+f.ox+Math.sin(y/6-t/50)*2*q; c.rect(x-w,base-y,w*2,1.5,q<.3?ICEFL[1]:q<.7?ICEFL[2]:ICEFL[3]); } c.g.globalAlpha=1; }); g(t); }; } });   /* ③ 冷焰把对手包住 */
/* 14 冰柱坠击：对手头上凝出一根巨大的冰柱 → 冰柱笔直地砸下来 → 冰屑炸开、画面震（有时畏缩） */
const fxBingZhuZhuiJi=c=>{ fxGapless(c); const X=fxGrabX(c,ICP), {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), HIT=1050, L=th*.9, top=Math.max(L*.5+4,ty-th*1.5), sp=Array.from({length:16},()=>({a:rn(-3.1,0),v:rn(1.5,3.5),s:rn(2.5,4.5)})), f=finIce(X);
  X.knock(HIT+20,600,'translateY(12%) scale(1.06,.88)','translateY(4%)');
  return t=>{ if(t<HIT){ const gr=ph(t,100,600), y=t<650?top:top+(ty-L*.5-top)*Math.pow(ph(t,650,HIT),2); for(let i=0;i<6;i++){ const a=t/120+i*1.05, r=26*(1-gr); X.gem(tx+Math.cos(a)*r,top+Math.sin(a)*r*.5,2.5,1.2,a,ICEC); } X.gem(tx,y,L*.5*gr+2,Math.max(2,tw*.12*gr),Math.PI/2,ICEC); if(t>650) for(let i=-2;i<=2;i++) c.line(tx+i*5,y-L*.6,tx+i*5,y-L*.6-18,1.5,'#e0f8ff'); }   /* ① 凝出冰柱 ② 砸下来 */
    else { c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,9,480); }); fxImpact(c,tx,ty,Math.max(tw,th)*.75,ICP,ph(t,HIT,HIT+400)); const k=(t-HIT)/80; if(k<10) sp.forEach(s=>X.gem(tx+Math.cos(s.a)*s.v*k*4,ty+Math.sin(s.a)*s.v*k*4+k*k*.5,s.s,s.s*.5,s.a+k*.4,ICEC)); }
    f(t); }; };
/* 15 冷冻干燥：白色的急冻冷气从嘴边涌出、像雾一样包住对手 → 对手身上结出一层白霜、冰晶一颗颗长出来（对水属性也效果拔群）→ 冰晶碎开 */
const fxLengDongGanZao=fxBeam8({pal:ICP,noOrb:true,bit:fxIceBit,
  gather:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X; for(let i=0;i<5;i++){ const q=((t/500)+i/5)%1; c.g.globalAlpha=p*(1-q)*.7; X.gd(fx+ux*(8+q*10)+X.rn(-3,3),fy+uy*(8+q*10)-q*6,2+q*4,'#f2f8ff'); c.g.globalAlpha=1; } },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X; for(let d=tail;d<len;d+=4){ const q=d/BL, w=6+q*16; c.g.globalAlpha=.5; X.gd(fx+ux*d+nx*Math.sin(d/9-t/80)*w*.4,fy+uy*d+ny*Math.sin(d/9-t/80)*w*.4,4+q*6,'#f2f8ff'); c.g.globalAlpha=1; } },   /* 雾一样的急冻冷气 */
  after:X=>{ const g=finIce(X), {tx,ty,th,tw,ph,c,rn}=X, cr=Array.from({length:12},()=>({ox:rn(-tw*.45,tw*.45),oy:rn(-th*.4,th*.35),d:rn(0,350),a:rn(0,6.28)}));
    fxIceTint(X,900,1000); X.knock(1000,520,'translateX(5%)','translateX(-2%)');
    return t=>{ const al=t<1700?1:1-ph(t,1700,1950); if(t<1950){ c.g.globalAlpha=.4*al*ph(t,900,1100); X.gd(tx,ty,Math.max(tw,th)*.6,'#f2f8ff'); c.g.globalAlpha=1; }   /* 一层白霜 */
      cr.forEach(r=>{ const gr=ph(t,1050+r.d,1250+r.d); if(gr<=0) return; c.g.globalAlpha=al; X.gem(tx+r.ox,ty+r.oy,5*gr,2.2*gr,r.a,ICEC); c.g.globalAlpha=1; }); g(t); }; } });   /* 冰晶一颗颗长出来 */
/* 16 冰锤：拳头上结出一个巨大的冰块拳 → 高高举起、冲过去狠狠砸下 → 冰块拳碎开、画面大震 → 自己速度下降 */
const fxBingChui=fxPunch8({pal:ICP,fist:['#14306e','#4f8fe0','#a9dcff','#e2f6ff','#ffffff'],bit:fxIceBit,
  gather:(X,t,p)=>{ for(let i=0;i<6;i++){ const a=t/120+i*1.05, r=26*(1-p)+4; X.gem(X.fx+Math.cos(a)*r,X.fy+Math.sin(a)*r*.8,3,1.4,a,ICEC); } },
  proj:(X,x,y,p,ph,t)=>{ const c=X.c, s=ph==='charge'?.9+p*.5:ph==='rush'?1.8:1.5; fxIceCube(c,x,y,8*s,.2); X.fist(x,y,s*.85); if(ph==='rush') for(let j=1;j<=4;j++){ c.g.globalAlpha=.3; fxIceCube(c,x-X.ux*j*10,y-X.uy*j*10,8*s,.2); c.g.globalAlpha=1; } },   /* 巨大的冰块拳 */
  after:X=>{ const g=finIce(X), {tx,ty,rn,c,fx,fy}=X, sh=Array.from({length:14},()=>({a:rn(-3.1,.2),v:rn(1.5,3.6)})); X.knock(1250,640,'translateY(12%) scale(1.06,.88)','translateY(4%)'); RtFxQuake(c,10,520);
    return t=>{ const k=(t-1230)/80; if(k>0&&k<10) sh.forEach(s=>X.gem(tx+Math.cos(s.a)*s.v*k*4,ty+Math.sin(s.a)*s.v*k*4+k*k*.5,4.5,2.2,s.a+k*.3,ICEC)); g(t); fxArrowsOn(X,t,1550,fx,fy,true,1); }; } });   /* 冰块拳碎开；自己速度下降 */
/* 17 极光幕：自己这边的上空挂起一道七彩的极光帘子、慢慢飘动 → 极光落下、在身前形成一层薄薄的光幕 → 淡掉 */
const fxJiGuangMu=c=>{ fxGapless(c); const X=fxGrabX(c,ICP), B=fxBodyBox(c), rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), W=B.w*2.4, x0=B.x-W/2, top=B.y-B.h*1.1;
  return t=>{ const al=Math.min(ph(t,0,400),1-ph(t,1500,1900)); if(al<=0) return; for(let i=0;i<W;i+=2){ const q=i/W, ci=Math.floor(q*7+t/300)%7, h=B.h*(.9+Math.sin(q*9+t/250)*.25), yy=top+Math.sin(q*6+t/300)*5; c.g.globalAlpha=al*.45; c.rect(x0+i,yy,2,h,RAINB[ci]); c.g.globalAlpha=al*.8; c.rect(x0+i,yy,2,2,'#ffffff'); c.g.globalAlpha=1; }   /* 七彩的极光帘子 */
    const d=ph(t,700,1100); if(d>0){ c.g.globalAlpha=al*.5; c.ring(B.x,B.y,B.w*.95,2,'#e0f8ff',1.2); c.ring(B.x,B.y,B.w*.85,1,RAINB[Math.floor(t/120)%7],1.2); c.g.globalAlpha=1; }   /* 光幕 */
    if(t>800&&t<1600&&Math.random()<.5) X.star(B.x+rn(-B.w,B.w),B.y+rn(-B.h*.8,B.h*.4),2,'#ffffff'); }; };
/* 18 冰冰霜冻（伊布专属）：对手头上的空气冻成一团暗紫色的黑雾结晶 → 结晶一下子碎开、闪闪发亮的冰晶落到对手身上 → 场上所有宝可梦的能力变回原点（双方身上一闪白光） */
const FRZP=['#1a0a3a','#5a3aa8','#a88aff','#e8dcff','#ffffff'];
const fxBingBingShuangDong=c=>{ fxGapless(c); const X=fxGrabX(c,ICP), {fx,fy,tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), cx=tx, cy=Math.max(28,ty-th*.9), HIT=1100, fh=c.fh||th, sh=Array.from({length:18},()=>({a:rn(0,6.28),v:rn(1,2.6),c:Math.random()<.5})), f=finIce(X);
  X.knock(HIT+20,560,'translateY(-12%) rotate(-6deg)','translateY(-4%)');
  return t=>{ if(t<HIT){ const p=ph(t,100,900); c.g.globalAlpha=.6*p; X.gd(cx,cy,10+p*14,'#2a1a4a'); c.g.globalAlpha=1; for(let i=0;i<8;i++){ const a=i*.785+t/300, r=(10+p*12)*.8; X.gem(cx+Math.cos(a)*r,cy+Math.sin(a)*r*.7,3+p*4,2,a,FRZP); } X.gem(cx,cy,4+p*9,3+p*5,Math.PI/2,FRZP); }   /* ① 暗紫色的黑雾结晶 */
    else { c.once(HIT,t,()=>c.shake()); const k=(t-HIT)/80; if(k<12) sh.forEach(s=>{ const x=cx+Math.cos(s.a)*s.v*k*4, y=cy+Math.sin(s.a)*s.v*k*3+k*k*.6; s.c?X.gem(x,y,3,1.5,s.a+k*.3,FRZP):X.star(x,y,2,'#ffe0f8'); }); fxImpact(c,tx,ty,Math.max(tw,th)*.55,FRZP,ph(t,HIT+80,HIT+460)); }   /* ② 碎开、闪亮的冰晶落下 */
    [[fx,fy,fh],[tx,ty,th]].forEach(([x,y,h])=>{ const q=ph(t,1650,2000); if(q>0&&q<1){ c.g.globalAlpha=1-q; c.ring(x,y,h*(.3+q*.5),2,'#ffffff',.8); c.g.globalAlpha=1; } });   /* ③ 能力变回原点 */
    f(t); }; };
/* 19 三旋击（接触，连续 3 下、一下比一下强）：脚上结出冰霜 → 像花滑一样转着圈冲过去 → 连续三脚，每脚都有冰蓝色的命中特效（越来越大） */
const fxSanXuanJi=fxKickT({pal:ICP,foot:['#14306e','#4f8fe0','#c4f0ff','#ffffff','#ffffff'],bit:fxIceBit,gather:(X,t,p)=>{ for(let k=0;k<2;k++) fxArcP(X.c,X.fx,X.fy+X.c.fh*.3,X.c.fh*.45,.3,t/40+k*3.1,2.4,3,p,ICP); },fin:finIce});
/* 20 雪矛（骑白马的蕾冠王专属）：头上凝出一根巨大的冰矛、四周刮起暴风雪 → 冰矛掷出，拖着雪花 → 刺中对手：冰屑炸开、地上长出一圈冰柱 → 雪花飘落 */
const fxXueMao=fxBeam8({pal:ICP,noOrb:true,bit:fxIceBit,
  gather:(X,t,p)=>{ const {c,fx,fy}=X, fh=c.fh||40, lx=fx, ly=fy-fh*.75; fxScreen(c,'#e8f4ff',.18*p); for(let i=0;i<10;i++){ const a=t/120+i*.63, r=fh*.8; fxFlake(c,fx+Math.cos(a)*r,fy-fh*.3+Math.sin(a)*r*.5,2.5,t/80+i,p); } X.gem(lx,ly,6+p*16,3+p*2,Math.atan2(X.uy,X.ux),ICEC); },   /* ① 头上凝出冰矛、刮起暴风雪 */
  charge:(X,t,p)=>{ const {c,fx,fy,ux,uy}=X, fh=c.fh||40; X.gem(fx-ux*p*6,fy-fh*.75,22,5,Math.atan2(uy,ux),ICEC); X.star(fx+ux*20,fy-fh*.75,3+p*4,'#ffffff'); },
  beam:(X,t,len,tail)=>{ const {c,fx,fy,ux,uy,nx,ny,BL}=X, fh=c.fh||40; if(t>=880) return; const q=len/BL, x=fx+ux*len, y=fy-fh*.75+(X.ty-(fy-fh*.75))*q; for(let j=1;j<=8;j++) fxFlake(c,x-ux*j*9+nx*Math.sin(j)*6,y-uy*j*9+ny*Math.sin(j)*6,2.5,t/60+j,1-j/9); X.gem(x,y,22,5,Math.atan2(uy,ux),ICEC); },   /* ② 冰矛掷出、拖着雪花 */
  after:X=>{ const f=fxBiteAfterIce(X), g=finIce(X), {tx,ty,th,tw,ph,c,rn}=X, sp=Array.from({length:16},()=>({a:rn(0,6.28),v:rn(1.5,3.5)})); RtFxQuake(c,10,520);
    return t=>{ const k=(t-950)/80; if(k>0&&k<10) sp.forEach(s=>X.gem(tx+Math.cos(s.a)*s.v*k*4,ty+Math.sin(s.a)*s.v*k*4+k*k*.4,4,2,s.a+k*.3,ICEC)); fxImpact(c,tx,ty,Math.max(tw,th)*.8,ICP,ph(t,950,1400)); f(t); g(t); }; } });

FXSTILL.add(114); FXSTILL.add(258); FXSELF.add(694); FXBODY.add(554); FXBODY.add(553);
Object.assign(FXF,{59:(h,f,t)=>fxRun(h,f,t,2350,fxBaoFengXue),62:(h,f,t)=>fxRun(h,f,t,2250,fxJiGuangShu),114:(h,f,t)=>fxRun(h,f,t,2050,fxHeiWu),181:(h,f,t)=>fxRun(h,f,t,2150,fxXiXue),196:(h,f,t)=>fxRun(h,f,t,2250,fxBingDongZhiFeng),
  333:(h,f,t)=>fxRun(h,f,t,2150,fxBingZhui),258:(h,f,t)=>fxRun(h,f,t,2400,fxBingBao),419:(h,f,t)=>fxRun(h,f,t,2250,fxXueBeng),420:(h,f,t)=>fxRun(h,f,t,2150,fxBingLi),524:(h,f,t)=>fxRun(h,f,t,2250,fxBingXi),
  549:(h,f,t)=>fxRun(h,f,t,2550,fxBingFengShiJie),553:(h,f,t)=>fxRun(h,f,t,2350,fxBingDongFuTe),554:(h,f,t)=>fxRun(h,f,t,2350,fxJiHanLengYan),556:(h,f,t)=>fxRun(h,f,t,2200,fxBingZhuZhuiJi),573:(h,f,t)=>fxRun(h,f,t,2250,fxLengDongGanZao),
  665:(h,f,t)=>fxRun(h,f,t,2350,fxBingChui),694:(h,f,t)=>fxRun(h,f,t,2000,fxJiGuangMu),739:(h,f,t)=>fxRun(h,f,t,2250,fxBingBingShuangDong),813:(h,f,t)=>fxRun(h,f,t,2250,fxSanXuanJi),824:(h,f,t)=>fxRun(h,f,t,2350,fxXueMao)});
Object.assign(FXDUR,{59:{hit:1060,total:2450},62:{hit:1060,total:2350},114:{hit:700,total:2150},181:{hit:1060,total:2250},196:{hit:1060,total:2350},333:{hit:1190,total:2250,pre:[750,970]},258:{hit:700,total:2500},419:{hit:1050,total:2350},420:{hit:1060,total:2250},524:{hit:1060,total:2350},
  549:{hit:1350,total:2650},553:{hit:1060,total:2450},554:{hit:1060,total:2450},556:{hit:1050,total:2300},573:{hit:1060,total:2350},665:{hit:1210,total:2450},694:{hit:700,total:2100},739:{hit:1100,total:2350},813:{hit:1210,total:2400,gap:260},824:{hit:1060,total:2450}});

/* ---------- 冰系招式的效果（Kris 2026-10-30） ---------- */
SEC[553]={a:'par',ac:30}; SEC[554]={a:'brn',ac:30}; SEC[739]={x:'haze'};
const TWOTURN={553:'被冻结的空气包围了！',554:'被冻结的空气包围了！',76:'吸收了光！',669:'吸收了光！'};   /* 日光束、日光刃：第 1 回合蓄力，晴天（日照 / 大日照）直接攻击（Kris 2026-11-18） */
const SOLARMV=new Set([76,669]), sunNow=b=>!!b&&(b.wx==='sun'||b.wx==='hsun');
{ const _hb=hitBy; hitBy=function(att,def,sh,mine){ const b=B, nm=(mine?'':'对方的 ')+SP[att.id][0];
    if(TWOTURN[sh.id]&&att._chg!==sh.id&&!/Z招式|极巨/.test(sh.tag||'')&&!(SOLARMV.has(sh.id)&&sunNow(b))){ b.curMv=null; att._chg=sh.id; b.log.push(`${nm} 使用了 ${sh.name}，${nm} ${TWOTURN[sh.id]}`); if(FXF['chg:'+sh.id]) b.curSemi='chg:'+sh.id; beat(mine,0); return 0; }   /* 冰冻伏特 / 极寒冷焰：第 1 回合蓄力 */
    if(att._chg&&att._chg!==sh.id&&MV[att._chg]){ const id=att._chg; sh={...plain(id)}; }   /* 蓄力中：下一回合一定使出蓄好的招式 */
    if(att._chg===sh.id) att._chg=0;
    const d=_hb.call(this,att,def,sh,mine);
    if(d>0) def._hitT=b.turns||0;   /* 雪崩：记下这回合被打过 */
    if(sh.id===739&&d>0){ att.stg={}; def.stg={}; b.log.push('所有宝可梦的能力变化都消失了'); }
    return d; }; }
{ const _us=useStatus; useStatus=function(C,A,T,sh,mine){ const b=C===SC1?B:D;
    if(A._chg&&b===B&&MV[A._chg]){ const sh2=plain(A._chg), d=hitBy(A,T,sh2,mine); if(mine) B.fh=Math.max(0,B.fh-d); else B.mh=Math.max(0,B.mh-d); return; }   /* 蓄力中用了变化招式：照样放出蓄好的招式 */
    if(sh&&sh.id===694&&b&&b.wx!=='hail'&&b.wx!=='snow'){ if(b.log) b.log.push(`${(mine?'':'对方的 ')+SP[A.id][0]} 使用了 ${sh.name}，但是失败了（只有下冰雹或下雪时才能用）`); return; }   /* 极光幕：只有冰雹时才能用 */
    return _us.apply(this,arguments); }; }
/* ---------- 冰山风、冰旋、雪景（Kris 2026-10-30） ---------- */
/* 冰山风：身边的寒气凝成一大块冰山 → 冰山被高高举起、划出弧线砸向对手 → 轰然砸碎，大块碎冰四散、画面大震 */
const fxBerg=(c,x,y,s,rot,X)=>{ X.gem(x,y,s,s*.8,rot,ICEC); X.gem(x-s*.35,y+s*.2,s*.6,s*.45,rot+.5,ICEC); X.gem(x+s*.4,y+s*.25,s*.55,s*.4,rot-.4,ICEC); c.px(x-s*.3,y-s*.35,2,'#ffffff'); };
const fxBingShanFeng=c=>{ fxGapless(c); const X=fxGrabX(c,ICP), {fx,fy,tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), fh=c.fh||th, HIT=1150, hx=fx, S=Math.max(tw,th)*.42, hy=Math.max(S+6,fy-fh*1.1),
    ch=Array.from({length:12},()=>({a:rn(-3.1,0),v:rn(1.5,3.6),s:rn(4,8),r:rn(0,6)})), f=finIce(X);
  X.knock(HIT+20,700,'translateY(12%) scale(1.08,.86)','translateY(4%)');
  return t=>{ if(t<650){ const p=ph(t,0,600); for(let i=0;i<10;i++){ const a=t/120+i*.63, r=fh*(.9-p*.5); X.gem(fx+Math.cos(a)*r,fy-fh*.3+Math.sin(a)*r*.5,3,1.4,a,ICEC); } fxBerg(c,hx,hy+(1-p)*fh*.5,S*p+2,0,X); }   /* ① 寒气凝成冰山、举起来 */
    else if(t<HIT){ const q=ph(t,650,HIT), x=hx+(tx-hx)*q, y=Math.max(S+4,hy+(ty-hy)*q-Math.sin(q*Math.PI)*th*.9); fxBerg(c,x,y,S,q*4,X); for(let j=1;j<=4;j++){ const qq=Math.max(0,q-j*.05); c.g.globalAlpha=1-j/5; X.gd(hx+(tx-hx)*qq,Math.max(S+4,hy+(ty-hy)*qq-Math.sin(qq*Math.PI)*th*.9),S*.5,'#e0f8ff'); c.g.globalAlpha=1; } }   /* ② 划出弧线砸过去 */
    else { c.once(HIT,t,()=>{ c.shake(); RtFxQuake(c,12,600); }); fxImpact(c,tx,ty,Math.max(tw,th)*.85,ICP,ph(t,HIT,HIT+420)); const k=(t-HIT)/80; if(k<11) ch.forEach(o=>X.gem(tx+Math.cos(o.a)*o.v*k*4,ty+Math.sin(o.a)*o.v*k*4+k*k*.5,o.s,o.s*.7,o.r+k*.3,ICEC)); }   /* ③ 砸碎、大块碎冰四散 */
    f(t); }; };
/* 冰旋：脚下结出一圈薄冰、身体转起来 → 带着冰圈高速旋转着撞过去，身后拖着冰屑 → 命中冰晶四溅 → 冰的收尾 */
const fxBingXuan=fxPunch8({pal:ICP,bit:fxIceBit,
  gather:(X,t,p)=>{ const c=X.c, b=X.fy+c.fh*.42; c.g.globalAlpha=.6*p; c.ring(X.fx,b,c.fh*.55,3,'#c4f0ff',.25); c.g.globalAlpha=1; for(let k=0;k<3;k++) fxArcP(c,X.fx,X.fy+c.fh*(.3-k*.25),c.fh*.5,.3,t/30+k*2.1,2.6,3,p,ICP); },   /* ① 脚下结冰、转起来 */
  proj:(X,x,y,p,ph,t)=>{ if(ph==='charge') return; const c=X.c, R=c.fh*.4; for(let k=0;k<3;k++) fxArcP(c,x,y+R*(.4-k*.4),R,.32,t/18+k*2.1,2.8,3,1,ICP); if(ph==='rush') for(let j=1;j<=6;j++) X.gem(x-X.ux*j*8+X.rn(-4,4),y-X.uy*j*8+R*.4,3,1.4,t/50+j,ICEC); },   /* ② 带着冰圈旋转着撞过去 */
  after:X=>{ const g=finIce(X), {tx,ty,rn}=X, sp=Array.from({length:14},()=>({a:rn(0,6.28),v:rn(1.5,3.2)})); X.knock(1250,620,'translateY(-14%) rotate(-14deg)','translateY(-6%) rotate(8deg)');
    return t=>{ const k=(t-1230)/80; if(k>0&&k<9) sp.forEach(s=>X.gem(tx+Math.cos(s.a)*s.v*k*4,ty+Math.sin(s.a)*s.v*k*4+k*k*.4,3.5,1.6,s.a+k*.4,ICEC)); g(t); }; } });
/* 雪景（天气）：天色微暗、飘起柔和的大雪花 → 冰属性的宝可梦身上一闪蓝光（防御提高） */
const fxXueJing=c=>{ fxGapless(c); const X=fxGrabX(c,ICP), {fx,fy,tx,ty,th,cw,ch,K}=c, W=cw/K, H=ch/K, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), fh=c.fh||th, fl=Array.from({length:55},()=>({x:rn(0,W),y0:rn(-H,0),v:rn(.035,.06),r:rn(1.5,4),d:rn(0,700),sw:rn(0,6)}));
  return t=>{ const al=Math.min(ph(t,0,400),1-ph(t,1900,2300)); if(al<=0) return; fxScreen(c,'#c8d8f0',.28*al);
    fl.forEach(f=>{ if(t<f.d) return; const y=((f.y0+(t-f.d)*f.v*10)%(H+20)+H+20)%(H+20)-10, x=f.x+Math.sin(t/500+f.sw)*8; f.r>2.8?fxFlake(c,x,y,f.r,t/700+f.sw,al):(c.g.globalAlpha=al,c.disc(x,y,f.r*.7,'#ffffff'),c.g.globalAlpha=1); });   /* 柔和的大雪花 */
    
    [[fx,fy,fh],[tx,ty,th]].forEach(([x,y,h],i)=>{ const q=ph(t,1300+i*80,1700+i*80); if(q>0&&q<1){ c.g.globalAlpha=(1-q)*al; c.ring(x,y,h*(.3+q*.4),2,'#8fd8ff',.8); c.g.globalAlpha=1; } }); }; };
FXSTILL.add(883);
Object.assign(FXF,{836:(h,f,t)=>fxRun(h,f,t,2350,fxBingShanFeng),861:(h,f,t)=>fxRun(h,f,t,2300,fxBingXuan),883:(h,f,t)=>fxRun(h,f,t,2400,fxXueJing)});
Object.assign(FXDUR,{836:{hit:1150,total:2450},861:{hit:1210,total:2400},883:{hit:700,total:2500}});
/* 雪景：5 回合下雪，冰属性的宝可梦防御 ×1.5（物理招式打它时）；极光幕在下雪时也能用 */
WXN.snow=['下雪','雪景','开始下雪了！冰属性的宝可梦防御提高']; WXOFF.snow='雪停了';
MVS[883]={k:'wx',w:'snow'};
const wxNow=()=>(B||D||{}).wx;
const WILD_WX_P=.4;   /* 野外对战出现天气的几率：不是每场都有（Kris 2026-11-02） */
const WILD_WX={snow:['snow','hail'],desert:['sand'],volcano:['sun'],water:['rain'],ruins:['rain'],moon:[],cave:[],forest:['sun','rain']};   /* 战斗背景 → 野外天气（雪山：下雪 / 冰雹，沙漠：沙暴，火山：晴天，水边 / 废墟：下雨，草丛：晴天 / 下雨） */
/* ---------- 变身特效（Kris 2026-10-31）：Mega 进化、原始回归、极巨化、太晶化、Z 力量。我方按按钮、对方王牌发动时都会播放 ---------- */
const GFXQ=[]; let GFXN=0; const GFXDONE={}; GFXQ.push=function(...a){ a.forEach(x=>{ if(!x||x.k!=='z'){ GFXN++; if(x) x.__gn=GFXN; } }); return Array.prototype.push.apply(this,a); };   /* GFXDONE[第几个变身动画]：那个动画几时放完（2026-12-17：弹窗只等自己那个，不等后面别人的） */   /* GFXN：放过几次变身动画（Z 招式不算），变身数值弹窗用来等「变身动画真的播过了」 */ let GFXEND=0;   /* 变身特效播到什么时候；回放出招时要等它播完（Kris 2026-11-03：对方变身期间不能受到攻击动画） */
const gfxRect=(host,el)=>{ const h=host.getBoundingClientRect(), r=el.getBoundingClientRect(); return {x:r.left-h.left+r.width/2,y:r.top-h.top+r.height*.55,w:r.width,h:r.height}; };
/* 先放特效、再变身（Kris 2026-10-31）：特效开始时先换回原来的样子，到最亮那一下才换成新的样子，变身后再放一段结尾特效 */
function gfxPrep(q){ q.prep=1; const host=document.querySelector('#battle .garena'), el=host&&host.querySelector(q.sel), img=el&&(el.tagName==='IMG'?el:el.querySelector('img')); if(!img||!GFX_SWAP[q.k]) return; const sp=img.closest('.gsp');
  q.newSrc=img.src; if(q.old&&q.old!==img.src){ img.dataset.tr=''; img.src=q.old; sizeSprites(); } if(sp) sp.classList.remove(q.k==='dyn'?'dyn':q.k==='tera'?'tera':'_'); }   /* 特效开始前先换回原来的样子 */
const GFX_SWAP={mega:950,primal:950,dyn:1000,tera:1000,dgevo:1250};   /* dgevo：数码宝贝进化，最亮那一下换成新的样子 */
const GFX_COL={mega:['#c8a8ff','#ffffff','#7a4ad8'],dyn:['#ff4a7a','#ffb0c8','#c8103a'],z:['#ffd34a','#fff6c0','#c89a10']};
function gfxEnd(host,el,col){ const R=gfxRect(host,el);
  fxRun(host,R,R,1000,c=>{ fxGapless(c); const X=fxGrabX(c,['#222','#888',col[0],col[1],'#fff']), {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), st=Array.from({length:14},(_,i)=>({a:i/14*6.283+rn(-.2,.2),v:rn(.8,1.3)}));
    return t=>{ const q=ph(t,0,600); if(q<1){ c.g.globalAlpha=1-q; c.ring(tx,ty,Math.max(tw,th)*(.3+q*.8),3,col[0],.85); c.ring(tx,ty,Math.max(tw,th)*(.2+q*.6),1.5,'#ffffff',.85); for(let i=0;i<12;i++){ const a=i/12*6.283+.26, L=Math.max(tw,th)*(.5+q*.6); c.line(tx+Math.cos(a)*L*.55,ty+Math.sin(a)*L*.5,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.85,2,col[1]); } c.g.globalAlpha=1; }   /* 光环和光芒往外扩 */
      st.forEach(s=>{ const k=ph(t,80,900); if(k<=0||k>=1) return; const r=Math.max(tw,th)*(.35+k*s.v); c.g.globalAlpha=1-k; X.star(tx+Math.cos(s.a)*r,ty+Math.sin(s.a)*r*.8-k*6,k<.5?3:2,k<.4?'#ffffff':col[0]); c.g.globalAlpha=1; }); }; }); }   /* 星光四散 */
function gfxPlay(q){ const host=document.querySelector('#battle .garena'), el=host&&host.querySelector(q.sel); if(!host||!el) return; const img=el.tagName==='IMG'?el:el.querySelector('img'), sp=img&&img.closest('.gsp');
  const an=(k,o)=>{ try{ img&&img.animate&&img.animate(k,o); }catch(e){} };
  const sw=GFX_SWAP[q.k], newSrc=q.newSrc||(img&&img.src), cls=q.k==='dyn'?'dyn':q.k==='tera'?'tera':'';
  if(sw&&img){ if(!q.prep) gfxPrep(q);
    setTimeout(()=>{ if(!img.isConnected) return; if(q.old&&q.old!==newSrc){ img.dataset.tr=''; img.src=newSrc; sizeSprites(); } if(cls&&sp) sp.classList.add(cls);
      if(q.k==='mega') gfxMegaMark(img); if(q.k!=='dgevo') gfxEnd(host,img,q.k==='primal'?(q.id===10078?['#ff6a1a','#ffd060']:['#3aa8ff','#b8ecff']):q.k==='tera'?[TYC[q.t]||'#8fd8ff','#ffffff']:GFX_COL[q.k]); },sw); }   /* 最亮那一下换成新的样子，接着放结尾特效 */
  if(!sw&&q.k==='z'&&img) setTimeout(()=>{ if(img.isConnected) gfxEnd(host,img,GFX_COL.z); },700);
  const R=gfxRect(host,el);
  if(q.k==='mega'){ an([{filter:'none'},{filter:'brightness(1)',offset:.3},{filter:'brightness(4) saturate(0)',offset:.55},{filter:'brightness(4) saturate(0)',offset:.7},{filter:'none'}],1500);
    fxRun(host,R,R,1800,c=>{ fxGapless(c); const X=fxGrabX(c,['#3a1a5a','#7a4ad8','#c8a8ff','#ffffff','#ffffff']), {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), RB=['#ff5a6a','#ffb03a','#ffe85a','#6ae07a','#5ad8ff','#6a8aff','#c87aff'], orb=Array.from({length:21},(_,i)=>({a:i/21*6.283,r:rn(1.3,2),d:rn(0,250)}));
      return t=>{ orb.forEach((o,i)=>{ const q=ph(t,o.d,o.d+650); if(q<=0||q>=1) return; const a=o.a+q*4, r=Math.max(tw,th)*o.r*(1-q); c.disc(tx+Math.cos(a)*r,ty+Math.sin(a)*r*.8,2.5,RB[i%7]); c.disc(tx+Math.cos(a)*r,ty+Math.sin(a)*r*.8,1,'#ffffff'); });   /* 七彩的光点转着往身上聚 */
        const s=ph(t,850,1250); if(s>0&&s<1){ c.g.globalAlpha=1-s; for(let i=0;i<16;i++){ const a=i/16*6.283, L=Math.max(tw,th)*(.4+s*1.1); c.line(tx+Math.cos(a)*L*.3,ty+Math.sin(a)*L*.3,tx+Math.cos(a)*L,ty+Math.sin(a)*L*.85,i%2?2:3,RB[i%7]); } c.disc(tx,ty,Math.max(tw,th)*.5*(1-s),'#ffffff'); c.g.globalAlpha=1; c.once(860,t,()=>c.shake()); }   /* 七彩光芒炸开 */
      }; });   /* 头上的圈去掉了，结尾改用 Mega 标志图（Kris 2026-11-04） */
  }
  if(q.k==='primal'){ const red=q.id===10078, C=red?['#3a0800','#c81c10','#ff6a1a','#ffd060','#ffffff']:['#00103a','#1a4ac8','#3aa8ff','#b8ecff','#ffffff'];
    an([{filter:'none'},{filter:`drop-shadow(0 0 12px ${C[2]}) brightness(1.4)`,offset:.4},{filter:'brightness(3)',offset:.6},{filter:'none'}],1600);
    fxRun(host,R,R,1900,c=>{ fxGapless(c); const X=fxGrabX(c,C), {tx,ty,th,tw,cw,ch}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), pil=Array.from({length:10},(_,i)=>({ox:(i-4.5)*tw*.16,d:i*45,h:rn(.8,1.4)}));
      return t=>{ const dk=Math.min(ph(t,0,300),1-ph(t,1500,1900)); c.g.globalAlpha=.28*dk; c.g.fillStyle=red?'#3a0a00':'#000a3a'; c.g.fillRect(0,0,cw,ch); c.g.globalAlpha=1;   /* 画面暗下来、染上红 / 蓝色 */
        pil.forEach(p=>{ const q=ph(t,100+p.d,600+p.d)*(1-ph(t,1100,1400)); if(q<=0) return; const h=th*1.6*p.h*q, x=tx+p.ox, b=ty+th*.45; c.g.globalAlpha=.8; c.rect(x-3,b-h,6,h,C[1]); c.rect(x-1.5,b-h,3,h,C[3]); c.g.globalAlpha=1; });   /* 光柱从地上升起 */
        const s=ph(t,900,1300); if(s>0&&s<1){ c.once(900,t,()=>{ c.shake(); RtFxQuake(c,9,480); }); c.g.globalAlpha=1-s; c.disc(tx,ty,Math.max(tw,th)*(.4+s*.8),C[3]); c.disc(tx,ty,Math.max(tw,th)*(.25+s*.5),'#ffffff'); c.g.globalAlpha=1; }   /* 爆光 */
        const m=ph(t,1000,1250)*(1-ph(t,1550,1900)); if(m>0){ const x=tx, y=ty-th*.8; c.g.globalAlpha=m; c.g.font=`bold ${Math.round(th*.45*c.K)}px serif`; c.g.textAlign='center'; c.g.textBaseline='middle'; c.g.fillStyle=C[0]; c.g.fillText(red?'Ω':'α',x*c.K+2,y*c.K+2); c.g.fillStyle=C[3]; c.g.fillText(red?'Ω':'α',x*c.K,y*c.K); c.g.globalAlpha=1; } }; });   /* 头上亮起 Ω / α 标志 */
  }
  if(q.k==='dyn'){ an([{transform:'scale(1)',filter:'none'},{transform:'scale(.85)',filter:'brightness(.6) sepia(1) hue-rotate(-40deg) saturate(4)',offset:.35},{transform:'scale(1.25)',filter:'brightness(1.3) sepia(1) hue-rotate(-40deg) saturate(3)',offset:.7},{transform:'scale(1)',filter:'none'}],1600);
    fxRun(host,R,R,1800,c=>{ fxGapless(c); const X=fxGrabX(c,['#3a0010','#c8103a','#ff4a7a','#ffb0c8','#ffffff']), {tx,ty,th,tw,cw,ch}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), cl=Array.from({length:14},()=>({a:rn(0,6.28),r:rn(.6,1.1),s:rn(8,14),sp:rn(.6,1.2)}));
      return t=>{ const al=Math.min(ph(t,0,300),1-ph(t,1400,1800)); c.g.globalAlpha=.22*al; c.g.fillStyle='#5a0018'; c.g.fillRect(0,0,cw,ch); c.g.globalAlpha=1;
        cl.forEach(o=>{ const a=o.a+t/600*o.sp, r=Math.max(tw,th)*o.r*(1+ph(t,800,1400)*.4), x=tx+Math.cos(a)*r, y=ty+Math.sin(a)*r*.55; c.g.globalAlpha=al*.75; X.gd(x,y,o.s,'#c8103a'); X.gd(x-o.s*.3,y-o.s*.3,o.s*.55,'#ff4a7a'); c.g.globalAlpha=1; });   /* 红色的极巨能量云绕着身体转 */
        for(let i=0;i<6;i++){ const q=((t/500)+i/6)%1; if(t>1300) break; c.g.globalAlpha=al*(1-q); c.line(tx+(i-2.5)*tw*.18,ty+th*.5,tx+(i-2.5)*tw*.18,ty+th*.5-q*th*1.5,3,'#ff4a7a'); c.g.globalAlpha=1; }   /* 红光往上冒 */
        const s=ph(t,1050,1400); if(s>0&&s<1){ c.once(1050,t,()=>{ c.shake(); RtFxQuake(c,10,500); }); c.g.globalAlpha=1-s; c.ring(tx,ty,Math.max(tw,th)*(.4+s),4,'#ff4a7a',.8); c.g.globalAlpha=1; } }; });
  }
  if(q.k==='tera'){ const T=q.t||'一般', col=TYC[T]||'#8fd8ff', TP=['#1a1a3a',col,'#e8f8ff','#ffffff','#ffffff'];
    an([{filter:'none'},{filter:'brightness(1.6) saturate(.6)',offset:.5},{filter:'brightness(2.5)',offset:.65},{filter:'none'}],1600);
    fxRun(host,R,R,1900,c=>{ fxGapless(c); const X=fxGrabX(c,TP), {tx,ty,th,tw}=c, rn=c.rnd, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), cr=Array.from({length:16},(_,i)=>({a:i/16*6.283,d:i*30,s:rn(5,9)})), sh=Array.from({length:18},()=>({a:rn(0,6.28),v:rn(1.5,3.5)})), CC=['#1a2a4a',col,'#e8f8ff','#ffffff'];
      return t=>{ cr.forEach(o=>{ const q=ph(t,o.d,o.d+300); if(q<=0||t>1000) return; const R0=Math.max(tw,th)*.62, x=tx+Math.cos(o.a)*R0*.8, y=ty+Math.sin(o.a)*R0; X.gem(x,y,o.s*q,o.s*.5*q,o.a+1.57,CC); });   /* 晶体一块块长出来，把身体包住 */
        if(t>=1000&&t<1500){ c.once(1000,t,()=>c.shake()); const k=(t-1000)/80; sh.forEach(s=>X.gem(tx+Math.cos(s.a)*s.v*k*5,ty+Math.sin(s.a)*s.v*k*5,4,2,s.a+k*.4,CC)); c.g.globalAlpha=1-ph(t,1000,1300); c.disc(tx,ty,Math.max(tw,th)*.55,'#ffffff'); c.g.globalAlpha=1; }   /* 晶体碎开 */
        const m=ph(t,1150,1400)*(1-ph(t,1600,1900)); if(m>0){ const x=tx, y=ty-th*.78; c.g.globalAlpha=m; X.gem(x,y,th*.18,th*.11,Math.PI/2,CC); X.gem(x-th*.16,y+th*.04,th*.11,th*.07,Math.PI/2-.4,CC); X.gem(x+th*.16,y+th*.04,th*.11,th*.07,Math.PI/2+.4,CC); c.g.globalAlpha=1; }   /* 头上的太晶宝冠 */
        if(t>1100&&t<1800&&Math.random()<.5) X.star(tx+rn(-tw*.6,tw*.6),ty+rn(-th*.6,th*.4),2,'#ffffff'); }; });
  }
  if(q.k==='z'){ fxRun(host,R,R,1500,c=>{ fxGapless(c); const X=fxGrabX(c,['#3a2a00','#c89a10','#ffd34a','#fff6c0','#ffffff']), {tx,ty,th,tw}=c, ph=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
      return t=>{ const al=Math.min(ph(t,0,250),1-ph(t,1100,1500)); fxAura(X,t,al,['#3a2a00','#c89a10','#ffd34a','#fff6c0','#ffffff'],tx,ty+th*.45,9);   /* 全身冒出金色的 Z 力量 */
        const m=ph(t,300,600)*(1-ph(t,1100,1500)); if(m>0){ const x=tx, y=ty-th*.8, s=th*.18; c.g.globalAlpha=m; [[-1,-1,1,-1],[1,-1,-1,1],[-1,1,1,1]].forEach(([a,b,cc,d])=>{ c.line(x+a*s,y+b*s,x+cc*s,y+d*s,5,'#7a5a00'); c.line(x+a*s,y+b*s,x+cc*s,y+d*s,3,'#ffd34a'); }); c.g.globalAlpha=1; } }; }); }   /* 头上的 Z 字 */
}
{ const _ss=sizeSprites; sizeSprites=function(){ const r=_ss.apply(this,arguments); if(GFXQ.length){ const L=GFXQ.splice(0); if(fxOn()){ L.forEach(gfxPrep); } if(fxOn()){ { const t=performance.now(); L.forEach((q,i)=>{ if(q.__gn) GFXDONE[q.__gn]=t+80+i*400+1950+150; }); } GFXEND=Math.max(GFXEND,performance.now()+80+(L.length-1)*400+(L.some(q=>q.k!=='z')?1950:1500)+150); setTimeout(()=>L.forEach((q,i)=>setTimeout(()=>gfxPlay(q),i*400)),80);
      { const bb=B; if(bb&&bb.shift&&!bb.over){ const pp=document.querySelector('#battle .shiftpop'); if(pp) pp.remove(); setTimeout(()=>{ if(B===bb&&bb.shift&&!bb.over&&!document.querySelector('#battle .shiftpop')) bRender(); },Math.max(0,GFXEND-performance.now())+60); } }   /* 对手倒下后自己变身：特效播完再弹「更换宝可梦」（Kris 2026-11-07） */
    } } return r; }; }
/* 对方在回合中途变身（Kris 2026-11-19）：我方先出招时，对方的 Mega 进化 / 太晶化 / 极巨化 要等战斗记录真的显示到那一句才放动画和音效；
   在那之前对方保持原来的样子。以前一进回合就先变了身 */
let gfxGo=null;
const gfxShown=bt=>{ if(!bt) return 1e9; if(bt===B) return B.stg?B.stg.n:(B.beats&&B.beats.length&&!B.busy?0:B.log.length); if(bt===D) return D.__shownN!=null?D.__shownN:(D.beats&&D.beats.length&&!D.busy?0:D.log.length); return -1; };
const gfxReady=q=>q.n==null||gfxShown(q.bt)>q.n;
{ const HOLD=[]; const _ss=sizeSprites; sizeSprites=function(){ try{
    for(let i=GFXQ.length-1;i>=0;i--){ const q=GFXQ[i]; if(q&&!gfxReady(q)) HOLD.unshift(GFXQ.splice(i,1)[0]); }
    for(let i=0;i<HOLD.length;){ const q=HOLD[i], sh=gfxShown(q.bt); if(sh<0){ HOLD.splice(i,1); continue; } if(sh>q.n){ GFXQ.push(HOLD.splice(i,1)[0]);
        /* 同一拍里变身那一句后面的招式那一句，等变身动画放完再显示 */
        if(fxOn()&&sh>q.n+1){ const lg=document.querySelector(q.bt===D?'#dlog .gsc':'#blog .gsc'), rows=lg?[...lg.children].filter(r=>!r.classList.contains('dask')):[], k=rows.findIndex(r=>/超级石在发光|宝珠在发光|太晶化了|巨大化了/.test(r.textContent)&&r.textContent.includes(q.onm||'\u0000')); if(k>=0&&k<rows.length-1){ rows.slice(k+1).forEach(r=>r.classList.add('gfxwait')); try{ fitLog(lg.parentElement); }catch(e){} } }
        continue; }
      const el=document.querySelector('#battle .garena '+q.sel), img=el&&(el.tagName==='IMG'?el:el.querySelector('img')); if(img&&q.old&&img.getAttribute('src')!==q.old){ img.dataset.tr=''; img.src=q.old; }
      const inf=q.info&&document.querySelector('#battle '+q.info), nb=inf&&inf.querySelector('.gn b'), tn=nb&&nb.firstChild; if(tn&&tn.nodeType===3&&q.onm&&tn.nodeValue!==q.onm) tn.nodeValue=q.onm;   /* 名字、Mega / 太晶 / 极巨 标签也先保持原来的样子 */
      if(inf) inf.querySelectorAll('.tag').forEach(t=>{ if(/^(Mega|原始回归|太晶|极巨|超极巨)/.test(t.textContent.trim())) t.style.display='none'; }); i++; }
    if(HOLD.length&&!window.__gfxT) window.__gfxT=setInterval(()=>{ if(!HOLD.length){ clearInterval(window.__gfxT); window.__gfxT=0; return; } sizeSprites(); },100);
    if(GFXQ.length&&gfxGo) gfxGo(GFXQ.slice());
  }catch(e){} return _ss.apply(this,arguments); }; }
/* 厄诡椪戴面具太晶：只放「面影辉映」的变身特效，不另外放一般太晶化的特效（Kris 2026-12-28：以前会放两次） */
const ogNoTera=(id,k)=>k==='tera'&&typeof OGT!=='undefined'&&!!(OGT[id]||OGTF.has(id));
const gfxKind=(id,g)=>g==='mega'?((id===10077||id===10078)?'primal':'mega'):g;
{ const _bg=bGimmick; bGimmick=function(m){ const b=B, u=b&&b.mon&&b.mon.uid, g0=b&&b.gu[u], z0=b&&b.zOn, o=document.querySelector('#bme'), old=o&&o.src; _bg.apply(this,arguments); const b2=B; if(!b2) return; const g1=b2.gu[u];
    if(g1&&g1!==g0){ if(!ogNoTera(b2.me.id,g1)) GFXQ.push({k:gfxKind(b2.me.id,g1),id:b2.me.id,t:b2.me.tera,sel:'#bme',old}); bRender(); } else if(b2.zOn&&!z0){ GFXQ.push({k:'z',sel:'#bme'}); sizeSprites(); } }; }
{ const _fg=foeGim; foeGim=function(){ const b=B, f=b&&b.foe, g=f&&f.gm, u0=g&&g.used, nm0=f&&SP[f.id]&&SP[f.id][0], o=document.querySelector('#bfoe'), old=o&&o.src; const r=_fg.apply(this,arguments); if(g&&!u0&&g.used&&!ogNoTera(f.id,g.k)) GFXQ.push({k:g.k==='mega'?gfxKind(f.id,'mega'):g.k==='z'?'z':g.k,id:f.id,t:f.tera,sel:'#bfoe',old,n:b.log.length-1,bt:b,info:'.ginfo.f',onm:nm0}); return r; }; }
{ const _dg=dGimmick; dGimmick=function(m){ const d=D, c=dCur(), p=c&&d.party[c[0]], u=p&&p.real.uid, g0=d&&d.gu[u], z0=p&&p.zOn, o=c&&document.querySelector(`#battle .gsp.dm${c[1]} img`), old=o&&o.src; _dg.apply(this,arguments); if(!p||!D) return; const g1=D.gu[u];
    if(g1&&g1!==g0){ if(!ogNoTera(p.me.id,g1)) GFXQ.push({k:gfxKind(p.me.id,g1),id:p.me.id,t:p.me.tera,sel:`.gsp.dm${c[1]} img`,old}); } else if(p.zOn&&!z0) GFXQ.push({k:'z',sel:`.gsp.dm${c[1]} img`}); if(GFXQ.length) sizeSprites(); }; }
/* 双打里对方 Mega 进化 / 太晶化 / 极巨化，原来没有变身动画（也就没有变身音效）：跟单打一样排进动画队列（Kris 2026-11-19） */
{ const _dfg=dFoeGim; dFoeGim=function(f){ const d=D, g=f&&f.gm, u0=g&&g.used, nm0=f&&SP[f.id]&&SP[f.id][0], sl=d?d.fo.findIndex(i=>d.foes[i]===f):-1, o=sl>=0&&document.querySelector(`#battle .gsp.df${sl} img`), old=o&&o.src; const r=_dfg.apply(this,arguments);
  try{ if(g&&!u0&&g.used&&sl>=0&&g.k!=='z'&&(g.k!=='mega'||MEGA[f.id]===undefined)&&!ogNoTera(f.id,g.k)) GFXQ.push({k:g.k==='mega'?gfxKind(f.id,'mega'):g.k,id:f.id,t:f.tera,sel:`.gsp.df${sl} img`,old,n:d.log.length-1,bt:d,info:`.ginfo.df${sl}`,onm:nm0}); }catch(e){} return r; }; }

/* ---------- 宝可梦从精灵球出场（Kris 2026-10-31）：精灵球划一道弧线飞到位置 → 落地一弹 → 上半边打开 → 白光炸开、星星四散 → 宝可梦从白色的小剪影变大现身。
   对战开始、换宝可梦、对方派出下一只都会播；野生宝可梦是自己跳出来的，不用精灵球。画面中途重画时会接着播，不会断 ---------- */
const ENT={seen:new WeakMap(),act:{}};
/* 等宝可梦从精灵球出场时（Kris 2026-11-19）：这一拍里「去吧，xx！」之后的那几句（对方出招……）先藏起来，等它完全出来、真的出招时才显示 */
function logHoldTail(sel,p,n){ try{ const lg=document.querySelector(sel+' .gsc'); if(!lg) return; const rows=[...lg.children].filter(r=>!r.classList.contains('dask')); if(rows.length<n) return;
  let cut=p; for(let j=n-1;j>=p;j--){ if(/去吧|派出了|就决定是你了|回来吧/.test(rows[j].textContent)){ cut=j+1; break; } }
  if(cut>=n) return; rows.slice(cut,n).forEach(r=>r.classList.add('gfxwait')); fitLog(lg.parentElement); }catch(e){} }

});
