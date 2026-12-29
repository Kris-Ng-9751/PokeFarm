/* 我的宝可梦牧场 · 出场动画、特性特效、天气、携带道具
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('27-battle-extra#1',function(){
function entWait(){ if(!fxOn()) return 0; const t=performance.now(); let w=0; Object.values(ENT.act).forEach(a=>{ w=Math.max(w,a.t0+1000-t); }); w=Math.max(w,GFXEND-t); return Math.ceil(w); }   /* 精灵球出场、变身特效都要等播完 */
/* 数码宝贝出场（Kris 2026-11-30）：不用精灵球，数据从上往下组成身体：绿色数据码落下、扫描光一行一行扫过，身体从白色剪影变回原色 */
function entDg(host,gsp,key,t0){ const hr=host.getBoundingClientRect(), r=gsp.getBoundingClientRect(); if(!hr.width) return;
  const cx=r.left+r.width/2-hr.left, top=r.top-hr.top, h=Math.max(r.height,hr.height*.18), w=Math.max(r.width,h*.6), A=[], els=[];
  const el=(cls,css)=>{ const d=document.createElement('div'); d.className=cls; if(css) d.style.cssText=css; host.appendChild(d); els.push(d); return d; };
  for(let i=0;i<12;i++){ const x=cx+(i/11-.5)*w*.95, d=el('dgec',`left:${x}px;top:${top-h*.25}px;height:${h*.35}px`);
    A.push(d.animate([{transform:'translateY(0)',opacity:0},{opacity:1,offset:.2},{transform:`translateY(${h*1.05}px)`,opacity:0}],{duration:520+((i*137)%180),delay:(i*53)%160,easing:'ease-in',fill:'both'})); }   /* ① 数据码落下 */
  const sc=el('dgsc',`left:${cx-w*.65}px;top:${top}px;width:${w*1.3}px`);
  A.push(sc.animate([{transform:'translateY(0)',opacity:0},{opacity:1,offset:.1},{transform:`translateY(${h}px)`,opacity:1,offset:.92},{transform:`translateY(${h}px)`,opacity:0}],{duration:560,delay:280,easing:'linear',fill:'both'}));   /* ② 扫描光由上往下 */
  gsp.style.transformOrigin='50% 88%';
  A.push(gsp.animate([{clipPath:'inset(0 0 100% 0)',filter:'brightness(0) invert(1) drop-shadow(0 0 6px #3affb0)',opacity:1},{clipPath:'inset(0 0 100% 0)',offset:.3},{clipPath:'inset(0 0 0% 0)',filter:'brightness(0) invert(1) drop-shadow(0 0 8px #3affb0)',offset:.78},{clipPath:'inset(0 0 0 0)',filter:'brightness(1.5) drop-shadow(0 0 6px #7affc8)',offset:.88},{clipPath:'inset(0 0 0 0)',filter:'none',opacity:1}],{duration:900,easing:'linear',fill:'backwards'}));   /* ③ 身体一行一行组出来，最后变回原色 */
  const ring=el('dgrg',`left:${cx}px;top:${top+h*.88}px;width:${w*1.2}px;height:${w*.3}px`);
  A.push(ring.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.4},{transform:'translate(-50%,-50%) scale(1.3)',opacity:0}],{duration:700,delay:600,easing:'ease-out',fill:'both'}));   /* ④ 脚下数据光圈 */
  const el0=performance.now()-t0; A.forEach(a=>{ a.currentTime=el0; }); const left=Math.max(0,1350-el0);
  setTimeout(()=>{ els.forEach(x=>x.remove()); if(gsp.isConnected) gsp.style.transformOrigin=''; if(ENT.act[key]&&ENT.act[key].t0===t0) delete ENT.act[key]; },left); }
{ const st=document.createElement('style'); st.textContent=`.dgec{position:absolute;width:3px;pointer-events:none;z-index:6;background:repeating-linear-gradient(180deg,#e8fff4 0 4px,transparent 4px 7px,#1ab88a 7px 11px,transparent 11px 14px);opacity:0;filter:drop-shadow(0 0 3px #3affb0)}
.dgsc{position:absolute;height:3px;pointer-events:none;z-index:7;background:linear-gradient(90deg,transparent,#7affc8 20%,#ffffff 50%,#7affc8 80%,transparent);box-shadow:0 0 10px 3px rgba(58,255,176,.6);opacity:0}
.dgrg{position:absolute;pointer-events:none;z-index:5;border-radius:50%;border:2px solid #7affc8;box-shadow:0 0 12px #3affb0,inset 0 0 8px #3affb0;opacity:0}`; document.head.appendChild(st); }
/* 地上扬起的尘土 / 能量粒子（野生落地、精灵球放出宝可梦落地用） */
function groundPuff(host,x,y,w,kind){ const n=kind==='dust'?16:16, col=kind==='dust'?['#d9c7a0','#c2ab7e','#efe3c4']:['#ffffff','#fff6b0','#bfe8ff'];
  const ring=document.createElement('div'); ring.className='gpring '+kind; ring.style.cssText=`left:${x}px;top:${y}px;width:${w*1.1}px;height:${w*.28}px`; host.appendChild(ring);
  ring.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:.9},{transform:'translate(-50%,-50%) scale(1.25)',opacity:0}],{duration:480,easing:'ease-out',fill:'forwards'}); setTimeout(()=>ring.remove(),500);
  for(let i=0;i<n;i++){ const d=document.createElement('i'); d.className='gppf '+kind; const sz=kind==='dust'?Math.max(9,w*.09)+Math.random()*Math.max(8,w*.1):4+Math.random()*5, sd=i%2?1:-1, dx=sd*(w*.25+Math.random()*w*.45), dy=-(kind==='dust'?6+Math.random()*18:14+Math.random()*34);
    d.style.cssText=`left:${x+sd*w*.18*Math.random()}px;top:${y}px;width:${sz}px;height:${sz}px;background:${col[i%col.length]}`; host.appendChild(d);
    d.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:.95},{transform:`translate(calc(-50% + ${dx*.6}px),calc(-50% + ${dy}px)) scale(1)`,opacity:.8,offset:.5},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy*1.3}px)) scale(${kind==='dust'?1.5:.4})`,opacity:0}],{duration:520+Math.random()*200,easing:'ease-out',fill:'forwards'}); setTimeout(()=>d.remove(),760); } }
/* 我方派出时扔的球：那只宝可梦捕获 / 抽到时的球（monBall）；对方还是普通精灵球 */
function entBallKey(gsp,side){ try{ if(side!=='m') return 'ball'; let m=null;
    if(typeof D!=='undefined'&&D&&D.party&&gsp.closest('.garena.dbl')){ const sl=/\bdm(\d)\b/.exec(gsp.className); const pi=sl&&D.my[+sl[1]]; m=pi!=null&&pi>=0&&D.party[pi]?D.party[pi].real:null; }
    else if(typeof B!=='undefined'&&B) m=B.mon||(B.party&&B.party[B.cur]&&B.party[B.cur].real);
    const k=m&&monBall(m); return k&&ITEMS[k]?k:'ball'; }catch(e){ return 'ball'; } }
function entPlay(host,gsp,side,key,t0,dg){ if(dg) return entDg(host,gsp,key,t0); const hr=host.getBoundingClientRect(), r=gsp.getBoundingClientRect(); if(!hr.width) return;
  const W=hr.width, H=hr.height, s=Math.max(14,Math.min(34,W*.028)), cx=r.left+r.width/2-hr.left, h=Math.max(r.height,H*.18), cy=r.bottom-h*.5-hr.top;
  const sx=side==='m'?cx-W*.28:cx+W*.22, sy=side==='m'?H+s:-s, px=(sx+cx)/2, py=Math.min(sy,cy)-H*.16, A=[];
  const el=(cls,css)=>{ const d=document.createElement('div'); d.className=cls; if(css) d.style.cssText=css; host.appendChild(d); return d; };
  const ball=el('pbe',`width:${s}px;height:${s}px`); ball.innerHTML=iImg(entBallKey(gsp,side),s);   /* 用精灵球的道具图（Kris 2026-11-18）；我方用那只宝可梦自己的球（2026-12-25） */
  const T=(x,y,rot,sc)=>`translate(${x-s/2}px,${y-s/2}px) rotate(${rot}deg) scale(${sc||1})`;
  A.push(ball.animate([{transform:T(sx,sy,0),opacity:1},{transform:T(px,py,-360),offset:.5},{transform:T(cx,cy,-700),offset:.82},{transform:T(cx,cy-s*.55,-720),offset:.9},{transform:T(cx,cy,-720),offset:1}],{duration:430,easing:'linear',fill:'both'}));   /* ① 弧线飞过来，落下轻轻一弹 */
  A.push(ball.animate([{opacity:1},{opacity:1,offset:.6},{opacity:0}],{duration:260,delay:430,fill:'forwards'}));
  A.push(ball.firstElementChild.animate([{transform:'scale(1)',filter:'brightness(1)'},{transform:'scale(1.3)',filter:'brightness(2.2)'}],{duration:150,delay:430,easing:'ease-out',fill:'both'}));   /* ② 球亮一下、胀一下（打开） */
  const fl=el('pbf',`left:${cx}px;top:${cy}px;width:${h*1.5}px;height:${h*1.5}px`);
  A.push(fl.animate([{transform:'translate(-50%,-50%) scale(.05)',opacity:0},{transform:'translate(-50%,-50%) scale(.6)',opacity:1,offset:.3},{transform:'translate(-50%,-50%) scale(1.15)',opacity:0}],{duration:520,delay:440,easing:'ease-out',fill:'both'}));   /* ③ 白光炸开 */
  const ry=el('pbr',`left:${cx}px;top:${cy}px;width:${h*2.1}px;height:${h*2.1}px`);
  A.push(ry.animate([{transform:'translate(-50%,-50%) scale(.1) rotate(0)',opacity:0},{transform:'translate(-50%,-50%) scale(.75) rotate(20deg)',opacity:.95,offset:.35},{transform:'translate(-50%,-50%) scale(1.05) rotate(40deg)',opacity:0}],{duration:560,delay:440,easing:'ease-out',fill:'both'}));
  for(let i=0;i<10;i++){ const a=i/10*6.283+.3, d=h*(.55+(i%3)*.17), st=el('pbs',`left:${cx}px;top:${cy}px;--c:${i%2?'#fff6b0':'#ffffff'}`);
    A.push(st.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:`translate(calc(-50% + ${Math.cos(a)*d*.5}px),calc(-50% + ${Math.sin(a)*d*.5}px)) scale(1.1) rotate(45deg)`,opacity:1,offset:.35},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(.3) rotate(90deg)`,opacity:0}],{duration:600,delay:460,easing:'ease-out',fill:'both'})); }   /* 星星四散 */
  gsp.style.transformOrigin='50% 88%';
  A.push(gsp.animate([{transform:'scale(.08)',filter:'brightness(0) invert(1)',opacity:0},{transform:'scale(.1)',filter:'brightness(0) invert(1)',opacity:1,offset:.06},{transform:'scale(1.1)',filter:'brightness(0) invert(1) drop-shadow(0 0 6px #fff)',offset:.55},{transform:'scale(.97)',filter:'brightness(1.6)',offset:.78},{transform:'scale(1)',filter:'brightness(1)',opacity:1}],{duration:440,delay:450,easing:'ease-out',fill:'backwards'}));   /* ④ 白色剪影变大现身 */
  { const gl=el('pbg',`left:${cx}px;top:${cy}px;width:${h*2.6}px;height:${h*2.6}px`); A.push(gl.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{transform:'translate(-50%,-50%) scale(.9)',opacity:.85,offset:.25},{transform:'translate(-50%,-50%) scale(1.2)',opacity:0}],{duration:700,delay:430,easing:'ease-out',fill:'both'})); setTimeout(()=>gl.remove(),1300); }   /* 球打开时一大圈柔光（2026-12-26） */
  { const fy=r.bottom-hr.top-r.height*.05, d0=Math.max(0,880-(performance.now()-t0)); setTimeout(()=>{ if(gsp.isConnected) groundPuff(host,cx,fy,r.width*.85,'nrg'); },d0); }   /* 落地：能量粒子 + 光圈 */
  const el0=performance.now()-t0; A.forEach(a=>{ a.currentTime=el0; }); const left=Math.max(0,1150-el0);
  setTimeout(()=>{ [ball,fl,ry,...host.querySelectorAll('.pbs')].forEach(x=>x.remove()); if(gsp.isConnected) gsp.style.transformOrigin=''; if(ENT.act[key]&&ENT.act[key].t0===t0) delete ENT.act[key]; },left); }
function entCheck(){ const host=document.querySelector('#battle .garena'); if(!host) return; const dbl=host.classList.contains('dbl'), st=dbl?(typeof D!=='undefined'&&D):B; if(!st) return;
  let keys=[];
  if(dbl){ st.fo.forEach((v,i)=>keys.push(['f'+i,v,`.gsp.df${i}`,!!st.wildEnt]));   /* 传说宝可梦挑战的双打：对方跟野外一样直接出现（Kris 2026-11-28） */ st.my.forEach((v,i)=>keys.push(['m'+i,v,`.gsp.dm${i}`,0])); }   /* 位置数照实际的（组队世界 Boss 我方最多 4 个） */
  else { const wild=!st.cfg||st.cfg.kind==='wild'||st.cfg.wildEnt||/^(世界 Boss|传说宝可梦挑战)/.test(st.cfg.tag||'')||host.classList.contains('bw'); keys.push(['f',st.fcur,'#bfoe',wild||!!(st.cfg&&st.cfg.evo&&st.fcur>0)]);   /* 驯兽师的伙伴是进化出来的，不再放出场动画（Kris 2026-11-30） */   /* 世界 Boss 跟野外一样直接出现，不用精灵球放出来（Kris 2026-11-20） */ keys.push(['m',st.mon&&st.mon.uid,'#bme',0]); }
  const prev=ENT.seen.get(st), now={}, first=!prev, nowT=performance.now(); let n=0;
  keys.forEach(([k,v,sel,skip])=>{ now[k]=v; const id=(dbl?'d':'s')+k; const e=host.querySelector(sel), gsp=e&&(e.classList.contains('gsp')?e:e.closest('.gsp'));
    if(!gsp||v==null||v<0) return;
    if((first||prev[k]!==v)&&!skip&&fxOn()&&!gsp.classList.contains('dn')&&!(first&&window.__openHold)){ ENT.act[id]={t0:nowT+n*320,v}; n++; }   /* 开战第一次出场交给开场流程（第十六阶段 openSeq）：转场后对方先出、叫完我方才丢球 */
    const a=ENT.act[id]; if(a&&a.v===v&&gsp.dataset.ent!==String(a.t0)){ gsp.dataset.ent=a.t0;
      const mo=dbl?(k[0]==='f'?D.foes[v]:(D.party[v]&&D.party[v].me)):(k==='f'?st.foe:st.me);   /* 出场的是数码宝贝就不用精灵球 */
      entPlay(host,gsp,k[0],id,a.t0,!!(mo&&isDgId(mo.id))); } });
  ENT.seen.set(st,now); }
{ const _ss2=sizeSprites; sizeSprites=function(){ const r=_ss2.apply(this,arguments); try{ entCheck(); }catch(e){} return r; }; }

/* ---------- 异色宝可梦出场闪光（Kris 2026-12-26）：跟原作一样，出场动画放完后身边转一圈小星星闪一闪，配上闪光音；单打、双打、野外、换人都有 ---------- */
const SHY={done:new WeakMap(),wait:{}};
function shinySpark(host,gsp){ const hr=host.getBoundingClientRect(), im=gsp.querySelector('img')||gsp, r=im.getBoundingClientRect(); if(!hr.width||!r.width) return;
  const cx=r.left+r.width/2-hr.left, cy=r.top+r.height*.5-hr.top, R=Math.max(26,Math.min(r.width,r.height)*.42), sz=Math.max(18,Math.min(36,R*.5));
  const mk=(x,y,s,c,dl,du)=>{ const d=document.createElement('i'); d.className='shyst'; d.style.cssText=`left:${x}px;top:${y}px;width:${s}px;height:${s}px;--c:${c}`; host.appendChild(d);
    d.animate([{transform:'translate(-50%,-50%) scale(0) rotate(0deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1.15) rotate(45deg)',opacity:1,offset:.35},{transform:'translate(-50%,-50%) scale(.7) rotate(70deg)',opacity:1,offset:.6},{transform:'translate(-50%,-50%) scale(0) rotate(90deg)',opacity:0}],{duration:du,delay:dl,easing:'ease-out',fill:'both'}); setTimeout(()=>d.remove(),dl+du+40); };
  for(let i=0;i<10;i++){ const a=-Math.PI/2+i/10*Math.PI*2*1.1, rr=R*(1-.25*(i/10)); mk(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,sz*(i%2?.75:1),i%3===2?'#fff3a0':'#ffffff',i*60,560); }   /* 绕一圈一颗一颗亮 */
  [[-.5,-.45],[.45,-.3],[-.3,.35],[.4,.4],[0,-.05]].forEach(([dx,dy],k)=>mk(cx+dx*R*1.3,cy+dy*R*1.3,sz*(k===4?1.35:.85),k%2?'#fff3a0':'#ffffff',650+k*80,520));   /* 最后身上几下闪 */
  im.animate([{filter:'brightness(1)'},{filter:'brightness(1.5)',offset:.5},{filter:'brightness(1)'}],{duration:500,delay:560});
  try{ window.sfx&&window.sfx('shiny',null,400); }catch(e){} }
{ const st=document.createElement('style'); st.textContent='#battle .shyst{position:absolute;pointer-events:none;z-index:7;background:var(--c);clip-path:polygon(50% 0,61% 39%,100% 50%,61% 61%,50% 100%,39% 61%,0 50%,39% 39%);filter:drop-shadow(0 0 3px #fff) drop-shadow(0 0 2px #ffe680)}'; document.head.appendChild(st); }
let SHYSET=null, SHYN=-1;
const isShySrc=src=>{ const n=Object.keys(SPRS).length+Object.keys(SPBS).length; if(n!==SHYN){ SHYN=n; SHYSET=new Set([...Object.values(SPRS),...Object.values(SPBS)]); } return SHYSET.has(src); };
/* 看「画面上现在显示的那张图」判断：回合是先算好再一句一句播的，状态里的宝可梦会比画面早换掉 */
function shinyCheck(){ const host=document.querySelector('#battle .garena'); if(!host||!fxOn()) return; const dbl=host.classList.contains('dbl'), st=dbl?(typeof D!=='undefined'&&D):(typeof B!=='undefined'&&B); if(!st) return;
  const c=document.body.classList; if(c.contains('btwait')||document.querySelector('.btin')) return;
  const L=dbl?[...host.querySelectorAll('.gsp[class*="df"],.gsp[class*="dm"]')].map(g=>{ const m=/\bd([fm])(\d)\b/.exec(g.className); return m&&[m[1]+m[2],g,m[1]]; }).filter(Boolean):[['f',host.querySelector('#bfoe'),'f'],['m',host.querySelector('#bme'),'m']];
  let seen=SHY.done.get(st); if(!seen){ seen={}; SHY.done.set(st,seen); }
  L.forEach(([k,e,side])=>{ const gsp=e&&(e.classList.contains('gsp')?e:e.closest('.gsp')); if(!gsp) return; const im=e.tagName==='IMG'?e:gsp.querySelector('img'); if(!im) return;
    const src=im.getAttribute('src')||'', hid=gsp.classList.contains('dn')||im.classList.contains('dn'); const id=(dbl?'d':'s')+k;
    if(hid){ if(seen[k]&&seen[k]!=='') seen[k]=''; return; }   /* 倒下 / 收回：下次再出来要再闪 */
    if(seen[k]===src) return; if(!isShySrc(src)){ seen[k]=src; return; }
    if(side==='f'?(c.contains('opn-hf')||c.contains('opn-if')):(c.contains('opn-hm')||c.contains('opn-im'))) return;   /* 开场还没轮到它出来 */
    if(ENT.act[id]) return;   /* 精灵球放出来的动画还在放 */
    if(!(im.complete&&im.naturalWidth)) return; const cs=getComputedStyle(gsp); if(cs.visibility==='hidden'||+cs.opacity<.9||getComputedStyle(im).visibility==='hidden') return;
    const busy=[gsp,...gsp.querySelectorAll('*')].some(x=>x.getAnimations().some(a=>a.playState==='running'&&a.effect&&a.effect.getComputedTiming().iterations!==Infinity)); if(busy) return;   /* 出场动画（滑进来、跳一下）放完才闪 */
    const now=performance.now(), w=SHY.wait[id]; if(!w||w.src!==src){ SHY.wait[id]={src,t:now}; return; } if(now-w.t<300) return;   /* 换上场后先等一下，让出场动画先开始 */
    seen[k]=src; delete SHY.wait[id]; if(window.__shyDbg) window.__shyDbg.push(k+' '+Math.round(now)); shinySpark(host,gsp); }); }
setInterval(()=>{ try{ shinyCheck(); }catch(e){} },150);
/* 双打的状态栏叠在一起：排法在 dStack（2026-12-19 改成按实际高度、留 8px 空隙），这里画完精灵图也重排一次 */
{ const _ss3=sizeSprites; sizeSprites=function(){ const r=_ss3.apply(this,arguments); try{ dStack(); dFit(); document.querySelectorAll('#battle .garena.dbl:not(.raid) img.gs').forEach(im=>{ if(!im.__dfit){ im.__dfit=1; im.addEventListener('load',()=>setTimeout(()=>{ try{ dFit(); }catch(e){} },30)); } }); clearTimeout(window.__dfitT); window.__dfitT=setTimeout(()=>{ try{ dFit(); }catch(e){} },350); }catch(e){} return r; }; }   /* 精灵图裁边后会重新载入、重设大小：每次载入完都再排一次 */

/* ---------- 特性补全（Kris 2026-10-31）：给自己的增益、给对手的负面效果
   自己变强：加速（每回合速度+1）、心情不定、不服输 / 好胜（被对手降能力时攻击 / 特攻大幅提升）、正义之心、胆怯、碎裂铠甲、持久力、遇水凝固、蒸汽机、愤怒穴位、怒火冲天、不挠之剑、不屈之盾
   对手变弱：黏滑 / 卷发（接触后对手速度下降）、孢子（接触后对手麻痹 / 中毒 / 睡着）、毒手、引爆；威吓在双打里也会降低对方两只的攻击
   画面：特性发动时，宝可梦头上弹出特性名；能力提升时身上发蓝光、蓝色箭头往上飘，下降时发红光、红色箭头往下掉 ---------- */
let AB_SRC=null;   /* 正在出招的宝可梦：用来判断“被对手降低了能力” */
const abCtx=()=>B?SC1:SC2;
{ const _st=stgText; stgText=function(C,o,sm){ const before={...(o.stg||{})}; const r=_st.apply(this,arguments);
    if(AB_SRC&&o!==AB_SRC&&!o._abIn){ const dropped=Object.keys(sm).some(k=>sm[k]<0&&(o.stg[k]||0)<(before[k]||0)), a=abOf(o);
      if(dropped&&(a===128||a===172)){ o._abIn=1; const t=_st(C,o,{[a===128?'atk':'spa']:2}); o._abIn=0; return r+`。${abNm(C,o)} 的特性：${abName(a)}！${t}`; } }
    return r; }; }
{ const _as=applySec; applySec=function(C,att){ const k=AB_SRC; AB_SRC=att; try{ return _as.apply(this,arguments); } finally{ AB_SRC=k; } }; }
{ const _us=useStatus; useStatus=function(C,A){ const k=AB_SRC; AB_SRC=A; try{ return _us.apply(this,arguments); } finally{ AB_SRC=k; } }; }
const abSay=(C,o,txt)=>C.log(`${abNm(C,o)} 的特性：${abName(abOf(o))}！${txt}`);
const abUp=(C,o,sm)=>abSay(C,o,stgText(C,o,sm));
{ const _ah=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah.apply(this,arguments); if(!sh||!r) return;
    const da=abOf(def), aa=abOf(att), ty=sh.type||(MV[sh.id]&&MV[sh.id][1]), phys=!SPECIAL.has(sh.id), cont=abContact(sh,!phys);
    if(r.d>0&&alive){
      if(da===154&&ty==='恶') abUp(C,def,{atk:1});
      if(da===155&&['虫','幽灵','恶'].includes(ty)) abUp(C,def,{spe:1});
      if(da===133&&phys) abUp(C,def,{def:-1,spe:2});
      if(da===192) abUp(C,def,{def:1});
      if(da===195&&ty==='水') abUp(C,def,{def:2});
      if(da===243&&(ty==='火'||ty==='水')) abUp(C,def,{spe:6});
      if(da===83&&r.crit){ def.stg=def.stg||{}; def.stg.atk=6; abSay(C,def,`${abNm(C,def)} 的攻击提升到了最大`); }
      if(da===201){ const mx=C.mx(def), now=C.hp(def)-r.d; if(now<=mx/2&&now+r.d>mx/2) abUp(C,def,{spa:1}); } }   /* 这里 HP 还没扣（Kris 2026-12-05 修正） */
    if(r.d>0&&cont&&C.hp(att)>0){
      if((da===183||da===221)){ const k=AB_SRC; AB_SRC=def; abSay(C,def,abNoDrop(C,att,{spe:-1})||stgText(C,att,{spe:-1})); AB_SRC=k; }
      if(da===27&&Math.random()<.3&&!hasTy(att,'草')){ const t=ailApply(C,att,['par','psn','slp'][Math.floor(Math.random()*3)]); if(!/已经|没有效果/.test(t)) abSay(C,def,t); }
      if(da===106&&!alive){ const x=Math.max(1,Math.floor(C.mx(att)/4)); C.set(att,Math.max(0,C.hp(att)-x)); C.beat(att,x); abSay(C,def,`${abNm(C,att)} 受到了伤害（-${x}）`); }
      if(aa===143&&alive&&Math.random()<.3){ const t=ailApply(C,def,'psn'); if(!/已经|没有效果/.test(t)) abSay(C,att,t); } } }; }
{ const _ae=abEnter; abEnter=function(o,mine){ const b=B||D; if(!o||!b) return _ae.apply(this,arguments); const ab0=abOf(o), C=abCtx();
    const foesOf=()=>B?[mine?B.foe:B.me]:(mine?dAlive('f').map(([fi])=>D.foes[fi]):dAlive('m').map(([pi])=>D.party[pi].me));
    if(ab0===22&&D&&!B){ const T=foesOf().filter(t=>!isDgId(t.id)); if(!T.length) return; const L=T.map(t=>{ if(NO_DROP.includes(abOf(t))) return `${abNm(C,t)} 的${abName(abOf(t))}让攻击没有降低`; const k=AB_SRC; AB_SRC=o; const x=stgText(C,t,{atk:-1}); AB_SRC=k; return x; }); b.log.push(`${abNm(C,o)} 的特性：威吓！${L.join('，')}`); T.forEach(t=>{ if(abOf(t)===155) abUp(C,t,{spe:1}); }); return; }
    const n0=b.log.length; _ae.apply(this,arguments);
    if(ab0===22&&B){ const t=mine?B.foe:B.me, last=b.log[b.log.length-1]||''; if(b.log.length>n0&&/攻击降低了$/.test(last)){ const a=abOf(t); if(a===128||a===172){ t.stg=t.stg||{}; const kk=a===128?'atk':'spa'; b.log[b.log.length-1]=last+`。${abNm(C,t)} 的特性：${abName(a)}！`+stgText(C,t,{[kk]:2}); } if(a===155) abUp(C,t,{spe:1}); } }
    if(ab0===234) abUp(C,o,{atk:1});
    if(ab0===235) abUp(C,o,{def:1}); }; }
function abTurnEnd2(C,list){ list.forEach(o=>{ if(!o||C.hp(o)<=0) return; const a=abOf(o);   /* 加速原来就有（abTurnEnd），这里补心情不定 */
  if(a===141){ o.stg=o.stg||{}; const K=['atk','def','spa','spd','spe'], up=K.filter(k=>(o.stg[k]||0)<6), u=up[Math.floor(Math.random()*up.length)], dn=K.filter(k=>k!==u&&(o.stg[k]||0)>-6), d0=dn[Math.floor(Math.random()*dn.length)]; const sm={}; if(u) sm[u]=2; if(d0) sm[d0]=-1; if(u||d0) abUp(C,o,sm); } }); }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over) abTurnEnd2(SC1,[B.me,B.foe]); }catch(e){} return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) abTurnEnd2(SC2,[...dAlive('m').map(([pi])=>D.party[pi].me),...dAlive('f').map(([fi])=>D.foes[fi])]); }catch(e){} return r; }; }

/* 特性发动的画面：看信息栏新出现的行，找出是谁的特性、谁的能力升降 */
const ABFX={seen:new WeakMap(),shown:new WeakMap(),wxr:new WeakMap(),q:new WeakMap(),pend:new WeakMap()}, ABNSET=new Set(Object.values(ABN).map(x=>x[0]));
function abfxSprite(foe,name){ const h=document.querySelector('#battle .garena'); if(!h) return null;
  if(!h.classList.contains('dbl')) return document.querySelector(foe?'#bfoe':'#bme');
  for(let i=0;i<2;i++){ const id=foe?(D.fo[i]>=0?D.foes[D.fo[i]].id:0):(D.my[i]>=0?D.party[D.my[i]].me.id:0); if(id&&SP[id][0]===name) return h.querySelector(`.gsp.d${foe?'f':'m'}${i} img`); }
  return h.querySelector(`.gsp.d${foe?'f':'m'}0 img`); }
function abfxBanner(img,txt,foe){ const r=img.getBoundingClientRect(); if(!r.width) return; const d=document.createElement('div'); d.className='abban '+(foe?'f':'m'); d.innerHTML=`<small>特性</small>${txt}`; document.body.appendChild(d);
  const w=d.offsetWidth; d.style.left=Math.max(6,Math.min(innerWidth-w-6,r.left+r.width/2-w/2))+'px'; d.style.top=Math.max(6,r.top-d.offsetHeight+r.height*.12)+'px';
  d.animate([{opacity:0,transform:'translateY(8px) scale(.9)'},{opacity:1,transform:'none',offset:.15},{opacity:1,transform:'none',offset:.8},{opacity:0,transform:'translateY(-6px)'}],{duration:1500,easing:'ease-out'}).onfinish=()=>d.remove(); }
function abfxStat(img,up,n){ const r=img.getBoundingClientRect(); if(!r.width) return; const box=document.createElement('div'); box.className='abarr '+(up?'up':'dn'); box.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; document.body.appendChild(box);
  const cols=Math.min(5,2+n);
  for(let i=0;i<cols*3;i++){ const a=document.createElement('i'), c=i%cols, w=Math.floor(i/cols); a.style.left=(12+c*(76/(cols-1||1)))+'%'; box.appendChild(a);
    const y0=up?r.height*.75:r.height*.05, y1=up?r.height*.05:r.height*.75; a.animate([{transform:`translateY(${y0}px)`,opacity:0},{opacity:1,offset:.25},{opacity:1,offset:.7},{transform:`translateY(${y1}px)`,opacity:0}],{duration:620,delay:w*180+c*40,easing:up?'ease-out':'ease-in',fill:'both'}); }
  try{ img.animate([{filter:'none'},{filter:`drop-shadow(0 0 7px ${up?'#5ab0ff':'#ff4a4a'}) brightness(${up?1.25:.85})`,offset:.3},{filter:`drop-shadow(0 0 7px ${up?'#5ab0ff':'#ff4a4a'}) brightness(${up?1.25:.85})`,offset:.7},{filter:'none'}],{duration:1100}); }catch(e){}
  setTimeout(()=>box.remove(),1300); }
/* 名字里可以有全角括号，像「帝牙卢卡（起源形态）」（Kris 2026-11-20：以前这类名字对不上，威吓没有箭头和下降音效） */
const ABST=/(对方的 )?([^\s，。！：、]+(?: [XY](?= ))?) 的(攻击|防御|特攻|特防|速度|命中率?|闪避率?)(极大幅|大幅)?(提升|下降|降低)(?:到了最大)?了/g;   /* 「闪避下降了」「命中下降了」也算（Kris 2026-12-19：甘露之蜜的箭头没等宝可梦出场就跑出来） */
function abfxLine(t){ const acts=[]; let m=t.match(/(对方的 )?([^\s，。！：、]+(?: [XY](?= ))?) 的特性：([^！!，。]+)[！!]/), owner=null;
  if(m) owner={foe:!!m[1],name:m[2],ab:m[3]};
  else { const m2=t.match(/^([^：\s]+)：/); if(m2&&ABNSET.has(m2[1])){ const s0=[...t.matchAll(ABST)][0]; if(s0) owner={foe:!!s0[1],name:s0[2],ab:m2[1]}; }
    const m3=!owner&&t.match(/(对方的 )?([^\s，。！：、]+(?: [XY](?= ))?) 的([^\s，。！：、（）]+?)[：，]/); if(m3&&ABNSET.has(m3[3])) owner={foe:!!m3[1],name:m3[2],ab:m3[3]}; }
  if(!owner) return acts; acts.push(['ban',owner]);
  for(const s of t.matchAll(ABST)) acts.push(['st',{foe:!!s[1],name:s[2],up:s[5]==='提升',n:s[4]==='极大幅'?3:s[4]==='大幅'?2:1}]);
  if(/提升到了最大/.test(t)) acts.push(['st',{foe:owner.foe,name:owner.name,up:true,n:3}]);
  return acts; }
/* 被困住每回合的伤害（Kris 2026-12-25）：战斗记录显示「受到 X 的伤害」时，在被困住的那只身上放对应招式的持续特效（约 1 秒）：
   绑紧 / 紧束 绳圈勒紧、火焰旋涡 火圈、熔岩风暴 熔岩漩涡、潮旋 水涡、流沙地狱 沙暴龙卷、贝壳夹击 贝壳夹住、死缠烂打 小虫爬满、雷电囚笼 电笼、捕兽夹 铁夹 */
const BINDFX={绑紧:'wrap',紧束:'wrap',火焰旋涡:'fire',熔岩风暴:'magma',潮旋:'water',流沙地狱:'sand',贝壳夹击:'clamp',死缠烂打:'bug',雷电囚笼:'cage',捕兽夹:'trap'};
function bindFx(img,kind){ const r=img.getBoundingClientRect(); if(!r.width) return; const W=Math.round(r.width*1.5), H=Math.round(r.height*1.4), cv=document.createElement('canvas'), dpr=1;
  cv.width=W; cv.height=H; cv.className='bindfx fxov'; cv.style.cssText=`position:fixed;left:${r.left+r.width/2-W/2}px;top:${r.top+r.height*.55-H/2}px;width:${W}px;height:${H}px;pointer-events:none;z-index:60;image-rendering:pixelated`; document.body.appendChild(cv);
  const g=cv.getContext('2d'), cx=W/2, cy=H/2, bw=r.width*.42, bh=r.height*.42, T=1050, P=Math.max(2,Math.round(r.width/40)), t0=performance.now(), rnd=(a,b)=>a+Math.random()*(b-a);
  const px=(x,y,c,s)=>{ g.fillStyle=c; const z=(s||1)*P; g.fillRect(Math.round(x/P)*P-z/2,Math.round(y/P)*P-z/2,z,z); };
  const fade=t=>t<.15?t/.15:t>.8?(1-t)/.2:1;
  const parts=Array.from({length:40},(_,i)=>({a:rnd(0,6.28),k:Math.random(),s:rnd(.7,1.3),o:i}));
  const swirl=(t,cols,o)=>{ parts.forEach((p,i)=>{ const a=p.a+t*o.spin*p.s, lv=(p.k+t*o.rise)%1, y=cy+bh*(1-2*lv)*o.hgt, rr=bw*(o.cone?(.35+.75*lv):1)*(.9+.2*Math.sin(i)), x=cx+Math.cos(a)*rr, front=Math.sin(a)>0;
      g.globalAlpha=fade(t)*(front?1:.45); px(x,y+Math.sin(a)*rr*.25,cols[i%cols.length],front?2.2:1.4); if(o.trail) px(x-Math.cos(a)*P*2,y+Math.sin(a)*rr*.25+P,cols[0],1); }); g.globalAlpha=1; };
  const D={
    wrap:t=>{ const sq=.5+.5*Math.sin(t*Math.PI*4); [-.45,0,.45].forEach((k,j)=>{ const y=cy+bh*k, rx=bw*(1.05-.18*sq*fade(t)), ry=bh*.16; g.globalAlpha=fade(t);
      for(let a=0;a<=Math.PI;a+=.09){ const x=cx+Math.cos(a)*rx, yy=y+Math.sin(a)*ry; px(x,yy,'#6a4a1c',2.2); px(x,yy-P*.6,j%2?'#d8b070':'#c89a50',1.4); } }); g.globalAlpha=1; },
    fire:t=>swirl(t,['#ff4a1a','#ff8a2a','#ffd040','#fff0a0'],{spin:9,rise:.9,hgt:1,trail:1}),
    magma:t=>{ g.globalAlpha=.35*fade(t); g.fillStyle='#3a0800'; g.fillRect(0,0,W,H); g.globalAlpha=1; swirl(t,['#8a1000','#d83010','#ff6a1a','#ffb040'],{spin:7,rise:.7,hgt:1.1,trail:1}); for(let i=0;i<6;i++){ const q=(t*1.4+i/6)%1; g.globalAlpha=fade(t)*(1-q); px(cx+Math.sin(i*2.1)*bw*.7,cy+bh-q*bh*2.2,'#2a2a2a',2.5); } g.globalAlpha=1; },
    water:t=>{ swirl(t,['#1a5ac8','#3a8ae8','#7ac0ff','#e8f6ff'],{spin:10,rise:.5,hgt:.9,cone:1}); g.globalAlpha=fade(t)*.6; for(let a=0;a<6.28;a+=.15) px(cx+Math.cos(a+t*12)*bw*1.1,cy+bh*.95+Math.sin(a+t*12)*bh*.15,'#bfe4ff',1.2); g.globalAlpha=1; },
    sand:t=>{ swirl(t,['#a07830','#c8a050','#e0c080','#8a6020'],{spin:11,rise:1.3,hgt:1.1,cone:1}); },
    clamp:t=>{ const k=t<.5?Math.abs(Math.sin(t*Math.PI*4)):Math.abs(Math.sin(t*Math.PI*4))*.6, gap=bw*(.15+.95*k); g.globalAlpha=fade(t);
      [-1,1].forEach(sd=>{ const ox=cx+sd*gap; for(let a=-1.3;a<=1.3;a+=.07){ const x=ox+sd*Math.cos(a)*bw*.55, y=cy+Math.sin(a)*bh*.85; px(x,y,'#5a4a8a',2.6); px(x-sd*P,y,'#a898d8',1.5); }
        for(let j=0;j<5;j++) px(ox-sd*P,cy-bh*.6+j*bh*.3,'#f0e8ff',1.3); }); g.globalAlpha=1; },
    bug:t=>{ g.globalAlpha=fade(t); parts.slice(0,16).forEach((p,i)=>{ const a=p.a+t*6*(i%2?1:-1)*p.s+Math.sin(t*30+i)*.3, rr=bw*(.4+.6*p.k), x=cx+Math.cos(a)*rr, y=cy+Math.sin(a)*bh*(.4+.6*p.k); px(x,y,i%3?'#5a7a1a':'#8aa02a',1.8); px(x+P,y-P,'#2a3a0a',.9); px(x-P,y+P,'#2a3a0a',.9); px(x-P,y-P,'#2a3a0a',.9); px(x+P,y+P,'#2a3a0a',.9); }); g.globalAlpha=1; },
    cage:t=>{ const on=Math.floor(t*14)%2; g.globalAlpha=fade(t)*(on?1:.6); for(let i=0;i<7;i++){ const x=cx-bw*1.05+i*bw*2.1/6; for(let y=cy-bh*1.05;y<=cy+bh*1.05;y+=P) px(x+(on&&i%2?P:0)*Math.sin(y),y,on?'#fff6a0':'#f0c020',1.3); }
      for(let k=0;k<2;k++){ const y=cy+(k?1:-1)*bh*1.05; for(let x=cx-bw*1.05;x<=cx+bw*1.05;x+=P) px(x,y,'#f0c020',1.4); }
      for(let i=0;i<4;i++){ let x=cx+rnd(-bw,bw), y=cy-bh; for(let j=0;j<6;j++){ const nx=x+rnd(-P*3,P*3), ny=y+bh/3; for(let q=0;q<1;q+=.25) px(x+(nx-x)*q,y+(ny-y)*q,'#ffffff',1); x=nx; y=ny; } } g.globalAlpha=1; },
    trap:t=>{ const k=Math.abs(Math.sin(t*Math.PI*3)), gap=bh*(.1+.8*k); g.globalAlpha=fade(t);
      [-1,1].forEach(sd=>{ const y0=cy+sd*gap; for(let x=cx-bw*1.1;x<=cx+bw*1.1;x+=P){ px(x,y0+sd*P*2,'#4a4a52',2); px(x,y0+sd*P*3.5,'#8a8a96',1.2); }
        for(let i=0;i<9;i++){ const x=cx-bw+i*bw*2/8; for(let j=0;j<4;j++) px(x,y0-sd*j*P,j===3?'#ffffff':'#c8c8d4',1.3-j*.15); } }); g.globalAlpha=1; } };
  const f=D[kind]||D.wrap;
  try{ img.animate([{transform:'translateX(0)'},{transform:'translateX(-3px) scaleX(.94)'},{transform:'translateX(3px) scaleX(.94)'},{transform:'translateX(-2px)'},{transform:'translateX(0)'}],{duration:500,iterations:2,composite:'add'}); }catch(e){}
  const step=now=>{ const t=(now-t0)/T; g.clearRect(0,0,W,H); if(t>=1||!cv.isConnected){ cv.remove(); return; } f(t); requestAnimationFrame(step); }; requestAnimationFrame(step); }
/* 找出「受到 X 的伤害」那一句说的是哪一只（单打看「对方的」；双打按名字找场上那一只） */
function bindFxImg(t){ const c=t.trim().replace(/^Boss/,'').replace(/^你/,'').replace(/^AI \S+ /,''), foe=/对方的/.test(c.split('受到')[0]), nm=((c.split('受到')[0]).replace(/^.*对方的/,'').trim());
  const host=document.querySelector('#battle .garena'); if(!host) return null;
  if(host.classList.contains('dbl')&&typeof D!=='undefined'&&D&&D.my){ const L=foe?D.fo.map((i,sl)=>[i>=0&&D.foes[i],'df'+sl]):D.my.map((i,sl)=>[i>=0&&D.party[i]&&D.party[i].me,'dm'+sl]); const h=L.find(([o])=>o&&nm&&SP[o.id]&&nm.endsWith(SP[o.id][0]))||L.find(([o])=>o&&nm&&SP[o.id]&&nm.includes(SP[o.id][0])); return h?host.querySelector(`.gsp.${h[1]} img`):null; }
  return document.querySelector(foe?'#bfoe':'#bme'); }
const BINDSEEN=new WeakMap();
setInterval(()=>{ try{ const host=document.querySelector('#battle .garena'), m=document.getElementById('modal'); if(!host||!m||m.hidden||typeof fxOn!=='function'||!fxOn()) return; const st=host.classList.contains('dbl')?D:B; if(!st) return;
  const lg=document.querySelector('#blog .gsc')||document.querySelector('#dlog .gsc'); if(!lg) return; const rows=[...lg.children].filter(d=>!d.classList.contains('dask'));
  let o=BINDSEEN.get(st); if(!o){ o={k:st.turns?rows.length:0}; BINDSEEN.set(st,o); }
  let k=o.k; for(;k<rows.length;k++){ const d=rows[k]; if(d.classList.contains('gfxwait')||d.classList.contains('wxpend')) break; const mt=d.textContent.match(/受到(.+?)的伤害（-\d+）/); const kind=mt&&BINDFX[mt[1].trim()];
    if(kind){ const im=bindFxImg(d.textContent); if(im) bindFx(im,kind); } }
  o.k=Math.max(o.k,k); }catch(e){} },100);
/* 传说宝可梦开场 / 上场时「展开了…场地」「召来了…」那一句显示出来时，放对应招式的特效（Kris 2026-11-30） */
const FLD_FX={电气场地:604,青草场地:580,薄雾场地:581,精神场地:678,大晴天:241,大雨:240,沙暴:201,冰雹:258,雪景:883,下雪:883};
const FLDFX=new WeakMap();
function fldFxCheck(){ const host=document.querySelector('#battle .garena'); if(!fxOn()||!host) return; const dbl=host.classList.contains('dbl'), st=dbl?D:B; if(!st) return;
  const box=document.querySelector(dbl?'#dlog .gsc':'#blog .gsc'); if(!box) return;
  const lines=[...box.querySelectorAll(':scope>div:not(.dask):not(.gfxwait)')].map(x=>x.textContent), seen=FLDFX.has(st)?FLDFX.get(st):0; if(lines.length<=seen) return; FLDFX.set(st,lines.length);
  if(window.__opening) return;   /* 开场的那几句由开场流程（openSeq）自己放：对方出场叫完之后、我方出场之前 */
  lines.slice(seen).forEach(t=>fldFxLine(t,host,dbl)); }
function fldFxLine(t,host,dbl){ const m=/^对方的 (.+?) (?:展开了|召来了)([^！!]+)[！!]/.exec(t); if(!m) return 0; const mv=FLD_FX[m[2]]; if(!mv||!FXF[mv]) return 0;
    const nm=m[1], sp=dbl?[0,1].map(i=>{ const fi=D.fo[i]; return fi>=0&&D.foes[fi]&&SP[D.foes[fi].id][0]===nm?host.querySelector('.gsp.df'+i):null; }).find(Boolean)||host.querySelector('.gsp.df0'):host.querySelector('.gsp.foe');
    const tg=host.querySelector(dbl?'.gsp.dm0':'.gsp.me')||sp; if(!sp) return; const h=host.getBoundingClientRect(), R=e=>{ const r=e.getBoundingClientRect(); return {x:r.left-h.left+r.width/2,y:r.top-h.top+r.height*.52,w:r.width,h:r.height}; };
    try{ window.__fxFrom=false; FXF[mv](host,R(sp),R(tg)); }catch(e){ console.warn(e); } finally{ window.__fxFrom=undefined; } return (FXDUR[mv]||{}).total||1500; }
setInterval(fldFxCheck,120);
function abfxCheck(){ const host=document.querySelector('#battle .garena'); if(!fxOn()||!host){ document.body.classList.remove('wxhold'); return; } const dbl=host.classList.contains('dbl'), st=dbl?D:B; if(!st) return;
  wxHoldSync(st); abPendSync(st);
  if(!document.querySelector(dbl?'#dlog .gsc':'#blog .gsc')) return;   /* 选招式时战斗记录不显示：不算（以前会把「看过几句」记成 0，回来把威吓的箭头和音效再放一次，Kris 2026-11-19） */
  const lines=[...document.querySelectorAll(dbl?'#dlog .gsc>div:not(.dask)':'#blog .gsc>div')].map(x=>x.textContent), seen=ABFX.seen.get(st)||0; if(lines.length<=seen) return; ABFX.seen.set(st,lines.length);
  const Q=ABFX.q.get(st)||[], P=ABFX.pend.get(st)||new Set(); ABFX.q.set(st,Q); ABFX.pend.set(st,P);
  lines.slice(seen).forEach((t,j)=>{ if(st.__abSkip){ const k=st.__abSkip.indexOf(t); if(k>=0){ st.__abSkip.splice(k,1); return; } }   /* 已经直接放过的（面影辉映） */ const li=seen+j, acts=abfxLine(t); if(acts.length) P.add(li); acts.forEach(([ty,a],ai)=>{ let show=true, wx=false;
    if(ty==='ban'){ wx=WXABN.has(a.ab); const key=`${a.foe?'f':'m'}|${a.name}|${a.ab}`, set=ABFX.shown.get(st)||new Set(); ABFX.shown.set(st,set); if(set.has(key)) show=false; else set.add(key); }   /* 特性名的标签：同一局里同一只宝可梦只弹一次（Kris 2026-11-18：换了对手也不再弹） */
    Q.push({ty,a,show,wx,li,first:ai===0}); }); });
  abPendSync(st); abfxPump(st); }
/* 特性按记录的先后一个一个发动（Kris 2026-11-20）：双方宝可梦都完全出场了才开始（以前对方一出来就发动，我方还在丢球）；
   以前每个都各自等，一起放行时箭头会跑在「威吓」标签前面。还没发动的那一行战斗记录也先藏起来，发动时才出现 */
function abfxPump(st){ if(st.__abT) return; const Q=ABFX.q.get(st); if(!Q||!Q.length) return; const it=Q[0];
  if(!abfxReady(true)||!abfxReady(false)||GFXQ.length||(typeof FCQ!=='undefined'&&FCQ.length)||performance.now()<GFXEND||(it.__t0=it.__t0||performance.now(),performance.now()-it.__t0<300)){ st.__abT=setTimeout(()=>{ st.__abT=0; abfxPump(st); },150); return; }   /* 先等 0.3 秒（同一句的变身特效稍后才排进来）；变身特效（面影辉映、Mega 等）放完才放特性标签 / 箭头（Kris 2026-12-28：对方的厄诡椪先跳特性才变身） */
  Q.shift(); const {ty,a,show,wx}=it;
  if(it.first){ const P=ABFX.pend.get(st); if(P) P.delete(it.li); abPendSync(st); }
  if(wx){ ABFX.wxr.set(st,(ABFX.wxr.get(st)||0)+1); wxHoldSync(st); }
  let did=false; if(show){ const img=abfxSprite(a.foe,a.name); if(img){ did=true; if(ty==='ban') abfxBanner(img,a.ab,a.foe); else abfxStat(img,a.up,a.n); } }
  st.__abT=setTimeout(()=>{ st.__abT=0; abfxPump(st); },did?260:0); }
function abPendSync(st){ const host=document.querySelector('#battle .garena'); if(!host||(host.classList.contains('dbl')?D:B)!==st) return; const P=ABFX.pend.get(st), dbl=host.classList.contains('dbl');
  document.querySelectorAll(dbl?'#dlog .gsc>div:not(.dask)':'#blog .gsc>div').forEach((d,i)=>d.classList.toggle('abpend',!!(P&&P.has(i)))); }
/* 带天气特性的宝可梦（Kris 2026-11-18）：天气特效和「天气」标签等它完全出来、特性发动那一刻才换。
   战斗记录里每有一行「xx 的特性：日照！」这类天气特性，还没轮到它（宝可梦还没完全出来）就先把天气画面藏起来（body.wxhold） */
const WXABN=new Set(Object.values(WXN).map(x=>x[1]));
const isWxLine=t=>{ const m=/的特性：([^！!]+)[！!]/.exec(t); return !!(m&&WXABN.has(m[1])); };
/* 招式 / 场上特性改的天气（冰雹、求雨、冷笑话、沙暴…）：那一句还没显示（对方先出手时）就先不换天气画面（Kris 2026-12-26） */
const WXSTART=Object.values(WXN).map(x=>x[2].split('！')[0]).concat(['天空下起了雪','让阳光变得强烈']), isWxMove=t=>WXSTART.some(k=>t.includes(k));
const WXNM0=new Set(Object.values(WXN).map(x=>x[0])), isWxCall=t=>{ const m=/召来了([^！!]+)[！!]/.exec(t); return !!(m&&WXNM0.has(m[1])); };   /* 传说宝可梦「召来了大晴天！」：那一句显示出来才换天气画面（Kris 2026-11-29） */
/* 开场流程结束、开场的天气等待解除时，马上重新判断要不要藏天气画面（Kris 2026-12-05：野外天气开场后一直被藏着，大晴天特效没出来） */
function wxResync(){ try{ const st=(typeof D!=='undefined'&&D&&D.my)?D:(typeof B!=='undefined'?B:null); if(st&&document.querySelector('#battle .garena')) wxHoldSync(st); else document.body.classList.remove('wxhold'); }catch(e){} }
function wxHoldSync(st){ const L=(st&&st.log)||[], r=ABFX.wxr.get(st)||0, idx=[]; L.forEach((t,i)=>{ if(isWxLine(t)) idx.push(i); });
  /* 原始回归、Mega 进化（场上变身）带来的天气不用等出场，马上换，不中断原本的天气画面（Kris 2026-11-19） */
  const sh=(typeof gfxShown==='function'?gfxShown(st):-1), inPlace=i=>/回归成了|Mega 进化成了/.test(L[i+1]||'')&&(sh<0||sh>i+1),   /* 对方回合中途 Mega 进化：等那一句显示了才换天气 */ hold=idx.some((li,k)=>k>=r&&!inPlace(li))||(sh>=0&&L.some((t,i)=>i>=sh&&(isWxCall(t)||isWxMove(t))))||!!window.__wxOpenHold;   /* __wxOpenHold：开场「召来了…」的特效放完才换天气画面（Kris 2026-11-30） */
  document.body.classList.toggle('wxhold',hold);
  /* 战斗记录里的天气特性那一行也等发动了才显示（Kris 2026-11-19） */
  const host=document.querySelector('#battle .garena'), dbl=host&&host.classList.contains('dbl'); let k=0;
  document.querySelectorAll(dbl?'#dlog .gsc>div:not(.dask)':'#blog .gsc>div').forEach(d=>{ if(isWxLine(d.textContent)){ d.classList.toggle('wxpend',k>=r&&!(idx[k]!=null&&inPlace(idx[k]))); k++; } else if(d.textContent.startsWith('就决定是你了！')) d.classList.add('goyou'); }); }
{ const st=document.createElement('style'); st.textContent='#battle .gsc>div.wxpend,#battle .gsc>div.abpend{display:none}body.opn-hm #battle .gsc>div.goyou{display:none}'; document.head.appendChild(st); }
/* 开场流程中（转场、进场、丢球）先不弹特性标签 / 能力箭头，等那一边的宝可梦出来、血条框出现了才弹（Kris 2026-11-18：日照的标签在转场时就跑出来了） */
function abfxReady(foe){ if(!window.__opening) return entWait()<=0;   /* 平时也等精灵球出场动画放完 */ const c=document.body.classList; if(c.contains('btwait')||document.querySelector('.btin')) return false;
  if(foe?(c.contains('opn-hf')||c.contains('opn-if')):(c.contains('opn-hm')||c.contains('opn-im'))) return false; return entWait()<=0; }
{ const _ss4=sizeSprites; sizeSprites=function(){ const r=_ss4.apply(this,arguments); try{ abfxCheck(); }catch(e){} return r; }; }

});
__PART('27-battle-extra#2',function(){
function gfxMegaMark(img){ const r=img.getBoundingClientRect(); if(!r.width) return; const h=Math.max(46,Math.min(150,r.height*.62)), m=document.createElement('img'); m.src=MEGA_MARK; m.className='megamark'; m.alt='';
  m.style.cssText=`height:${h}px;left:${r.left+r.width/2}px;top:${r.top+r.height*.45}px`; document.body.appendChild(m);
  m.animate([{transform:'translate(-50%,-50%) scale(.1) rotate(-30deg)',opacity:0,filter:'brightness(3) drop-shadow(0 0 0 #fff)'},{transform:'translate(-50%,-50%) scale(1.25) rotate(6deg)',opacity:1,filter:'brightness(2) drop-shadow(0 0 18px #fff)',offset:.22},{transform:'translate(-50%,-50%) scale(1) rotate(0)',opacity:1,filter:'brightness(1) drop-shadow(0 0 10px #fff)',offset:.4},{transform:'translate(-50%,-50%) scale(1) rotate(0)',opacity:1,filter:'brightness(1.1) drop-shadow(0 0 14px #fff)',offset:.75},{transform:'translate(-50%,-62%) scale(1.15)',opacity:0,filter:'brightness(1.6) drop-shadow(0 0 20px #fff)'}],{duration:1500,easing:'ease-out'}).onfinish=()=>m.remove(); }

/* 超极巨化的样子：每次重画对战画面时，极巨化中的宝可梦如果有超极巨形态，换成超极巨的图（在变身特效读取“新样子”之前换好） */
function gmxSwap(){ const host=document.querySelector('#battle .garena'); if(!host) return; const L=[];
  if(host.classList.contains('dbl')){ if(!D) return; [0,1].forEach(i=>{ const pi=D.my[i], fi=D.fo[i]; if(pi>=0){ const p=D.party[pi]; L.push([host.querySelector(`.gsp.dm${i} img`),p.dyn>0,p.me.id,p.real.shiny,true]); } if(fi>=0){ const f=D.foes[fi]; L.push([host.querySelector(`.gsp.df${i} img`),f.dyn>0,f.id,f.shiny,false]); } }); }
  else if(B){ L.push([document.querySelector('#bme'),dynV(B),B.me.id,B.mon&&B.mon.shiny,true]); L.push([document.querySelector('#bfoe'),fdynV(B),B.foe&&B.foe.id,B.foe&&B.foe.shiny,false]); }
  L.forEach(([img,on,id,sh,back])=>{ if(!img) return; if(img.dataset.gm&&(!on||!SPRG[id]||!SPRG[id].includes(img.dataset.gm))){ const o=img.dataset.gsrc; delete img.dataset.gm; delete img.dataset.gsrc; img.dataset.tr=''; if(o&&img.getAttribute('src')!==o) img.src=o; if(!on){ img.classList.remove('gmxend'); void img.offsetWidth; img.classList.add('gmxend'); } }   /* 极巨化结束：换回原来的样子（Kris 2026-11-04） */
    if(!on||!SPRG[id]) return; const g=SPRG[id], src=back?(sh?g[3]:g[1]):(sh?g[2]:g[0]); if(img.dataset.gm===src){ img.classList.remove('flip'); return; } if(!img.dataset.gm) img.dataset.gsrc=img.getAttribute('src'); img.dataset.gm=src; img.dataset.tr=''; img.classList.remove('flip'); img.src=src; }); }
{ const _ss5=sizeSprites; sizeSprites=function(){ try{ gmxSwap(); }catch(e){} return _ss5.apply(this,arguments); }; }

/* ---------- 蓝色 / 红色宝珠改成专属道具（Kris 2026-11-04）：盖欧卡 / 固拉多在「专属道具」面板里带（m.sig），不再占携带道具（超级石）的位置；
   带上以后照样能原始回归（要超级手环），另外和其他专属道具一样，自己属性的攻击招式威力 ×1.2。旧存档里拿着宝珠当携带道具的，自动改成带在专属道具位 ---------- */
IMG['ms_blue-orb']='iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAHqADAAQAAAABAAAAHgAAAADKQTcFAAAEAUlEQVRIDe2V2U8dZRiHn5k56xzOAQqYphYRBC1CSqlAS5fE0JomJFzUxgubmBgTb/XGPwAS7/Uv0IuqCRdNWivWJYZSoLW0DVQkQDlsZTlAy3qYs8z2+aFp0guH5VLDm5zM5Hxf3vf3PvMusG/7BP5vBJS9JnS8pkWYGT/C8qNqGvgMbHeT4dHf9uTLt9vA9Q1nhWvl8OknbSwtWqyuOrgyVChqsbg0jRYpFra9xsgf13YlYFeXqutOip7OboTto/27IWYTCo7/AE4wQNrZwHVtIoEYiekhfu/9hrFHX+3oV7La3irr6kVX9z1URcUVYNsFWGqUhaRLxq9jB4NSQJRNI0QyCaWl5RiZQOvq4sO27Tyr2x0eqzshOnt6cKW8UAj6BxIYzgIFh+Fgscxw+QmTS+OUVudQeybM0MQMWbuEE6cvU3L8HSnT27YNnM1EcOwApg1dvXOsp1KcaXqZpvM6F9/3k2WNlku1qH744WaCsopjDA0voGhFCDXPO6o88UR9tKpZfPjRZ4yM24xPpohGg5w7V0xW5nGza5Xy18KI3MOkTej4fg5rM4KuxSjMjbA4H6e25ghGNtu6sjDyr8g9q1ohQjh0CC1UjOWa1DfmsWrA3fs2GTPM19fj5B8speNGP3Yqn7CSi5ky0JUMidkp3ExatpzumbUnakWEiYQLcISKX5fIZZ3mROBO7yi//jzIw75Zyl7VuHypjjzdRLOfka/bDD7oRKRWCClZKcLZe+CtKhaqQsp0MUwFQyJ+sgIzC0kcdPndg0xNwiuy0IKaSkz30XenC9URBHw+bCuLK296mWfGDgaj40OydXyk8TG7BgNxUKMFbEqn/qCGpMmXX4xRcKCCx3GJV8ZxzBAK+SihHOytyeZhnoGz1ipLS/MMDIxy69YYn7cOyUEBF5orCEn0LRcakEny7sUK5hLzKIpCbmERji9IxnFkZbsIRSrzME9Jz5Yn2tLWS63JTAmpZAxnzWIloXKoJMLrbxQSli3WcW2C8jfzOVIV4+7tOIGATjQ3xmZqFmPtPo8ftXtOMM+Mt4QGAikqKwoJSuzm+gZTw5Pc/nGSX67G+enqU/y2zvX2QYkX3m5qQghTttc8jafKUFn3yPWfvz3baet48MEVJW0HRePZDxiLb4KrM9H3J5YlyMrtlHJcLIkzLIqYmJ5BU1PUVOrc65bzeodl4YniRblVJz8Wp86+R3z4KRvzSdmfIdIigC3LSKhCbqksb52uxqct09f9LeMDV3b0u+OF5wKONjQLI6kQ9BdLjHnyF/m7oEzXQPHJFrNmUNQNuRY7d+VzV5eeB996llefF35VTiotB03zya20LBeIRX//jT37etHv/vs+gf8+gb8A3/6qukN4cZoAAAAASUVORK5CYII='; IMG['ms_red-orb']='iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAHqADAAQAAAABAAAAHgAAAADKQTcFAAAEZ0lEQVRIDe2UW2wUVRjHfzN7m9nupV1cCgZQ0yqIaVouhaAgl5aIoEF5AIMx6APEB0gQ9AHxQWOiiQmJCd6CURPFgGKUIETupYAVgRaQQmmhFyC0tbDb7Xa7t5nd4+lDEx+Y7pbEF8N5mdlzvv3/zvf/vvng/rrvgIUDSypmieqJU4TF8X+zPWtSmRCdaVG7eat4oaTinuDqSK82pbxC1J2+wMD2X3k0BJsXrmDVQ1NHDB8ReOYTZaLhTD3cCRFubeFW/Z88bAo2LHqeVyZMHhE8b3DllApxqrYW+pJc+HQrhUGF6UumE2k+S2k8xoeLl7ImMC5vuJKP1XOmzRTH9+6VmYZp2v4jjxcFMKO92DMZSAu6T58jpSrc0Ox8fqWBHTfbcurmzLiqcqE4vENCk4LW/Qdw90WINLWg9MRJd/aTuR1mzEPjMXtuMzaVZsW0SpY/UpIzc3uujO3xBE7k/SRQ7ezGS4qaI3uwOVUcLiemolI9cx6K04GaMBmTMAjEErlkGdaS6rIKcWjXz5BRufLJNoJqmtqju1i2sgrmloLfQ9+Rv9j3bQ3PTnyG5rNN6KN0rjrTfBdqZ09Tq6X+sBlnI320HzxAUX+MprqjdChJln3wNhTbyJ7eTVoR+KuWs3LGYr5+6S3GukYTuRVGBArwZbLDZm2zOp07uVx8tGEjjouN+CNh7vTeoPrF+ShlMtOTf9C2p57opQgBww2lj1Fa7KbmzDEceiHxrELx+HG4bbx7ORx+724My+ZSkwZKJIben8SeTNAbkzWePwfsWU4cOcGD5mgKIzr1dafkXgbvjHLikpTQ5U+PjtsAT8pSfrBr7r58GRsiHMepu2lsv4FaVEzv2fOyu2U3G0mIG2h2CbJFkYHcPN9MRvHRE4+SJC73VJSMZYmxrLHb4SJrZjh8rJaXt25heqEMdUpBZ4iqDWsx3pdNJwxmb3wdNJXx86rY9ORS+LubLW+8ScAVkP83756V3LXMOGImSDtsLHpuGbvXr4ffD4FxB2JyQDc2ELMZ2LyyvidOQkJ+PskoH7+6ii/Wv4PT0FDll2x3WeZlDf6t45Ly1U8/EDVMnn5qAfu//4V9azdJQAGtdc1kM3bCoRgXaxsl2MNnr63DlsqimjYKvH5Sbo2Y3dpq6xNpx+rK+WJSKM1UbyEBm+D2rQ7cBTrBAg+ip1fWXyOqK1yPx+lOSec1N17NgRn0s6/rOjuvNVrqW1o9WJwvz9QoV6WFA14Pus/PKG0UzgEN3fCia36SclKpRgHOtAdn1oEmwdkH/Bxvax4WOqhteaPBw6G1ZmyJWF4yjgmySxM9coQaNlxyZA7I2WzoOtd7Qyh+H4lgIQe72vim40pO3ZwBQ/B1QZ+oLplE0B6g51onRX4/LrdOV7QffDoJafGxjha2dbXnpZlX0BB8dXm5MLqiLJm9gM6WNjJmFi3g41xHKxENdrVdzlsv78Ah+OBzxcRpwuwfQHdpmKrKztaGe9L5t+b99/+fA/8A1W64c3lbh14AAAAASUVORK5CYII=';   /* 宝珠图（Kris 2026-11-04 提供） */
[['ms_blue-orb','蓝色宝珠',382,'原始盖欧卡','强烈的大雨'],['ms_red-orb','红色宝珠',383,'原始固拉多','强烈的大日照']].forEach(([k,n,sp,f,wx])=>{
  delete STONES[k]; SIGN[k]={n,sp:[sp],img:IMG[k]};
  ITEMS[k]=[n,`${SP[sp][0]}的专属道具（传说道具，不能卖、不能拍卖、不能交换）。带上以后，战斗中可以原始回归成${f}，天气变成${wx}；自己属性的攻击招式威力 ×1.2`]; });
function orbFix(){ try{ (S.mons||[]).forEach(m=>{ if(m.held==='ms_blue-orb'||m.held==='ms_red-orb'){ const k=m.held; delete m.held; if(!m.sig&&SIGN[k].sp.includes(m.id)) m.sig=k; else S.items[k]=(S.items[k]||0)+1; } }); }catch(e){} }
orbFix(); { const _rs=renderShell; renderShell=function(){ orbFix(); return _rs.apply(this,arguments); }; }
/* 专属道具、阿尔宙斯的石板：每种最多 1 个（带上不消耗，同种的几只可以共用），多出来的收回（Kris 2026-12-27） */
const ONEK=k=>!!((typeof SIGN!=='undefined'&&SIGN[k])||(typeof PLATES!=='undefined'&&PLATES[k]));
function oneCap(){ try{ for(const k in S.items) if(ONEK(k)&&S.items[k]>1) S.items[k]=1; }catch(e){} }
oneCap(); { const _rs=renderShell; renderShell=function(){ oneCap(); return _rs.apply(this,arguments); }; }   /* 云端存档读进来以后也要改 */

/* ---------- 变身 / Z 招式按钮移到对战画面里（Kris 2026-11-04）：点「战斗」后，在我方状态栏左边出现按钮，只显示这只宝可梦「战斗设定」里选的那一种
   （Mega / 原始回归、极巨化、太晶化、Z 招式；没设定就显示「战斗设定：不使用」）。原来招式下面那一排按钮不再显示 ---------- */
function gimFloat(){ const bt=document.getElementById('battle'); if(!bt) return; const host=bt.querySelector('.garena'), row=bt.querySelector('.gleft>.gim'); if(!host||!row) return;
  const dbl=host.classList.contains('dbl'); let mon=null, slot=0;
  if(dbl){ if(!D) return; const c=dCur(); if(!c) return; const p=D.party[c[0]]; mon=p.real; slot=c[1]; }
  else { if(!B) return; mon=B.mon; }
  const used=mon&&(dbl?D.gu:B.gu)[mon.uid]; if(used){ row.remove(); return; }   /* 这只已经变身 / 用过 Z 招式了：战斗设定的小框就不再出现（Kris 2026-11-04） */
  const set=(typeof sigLock==='function'&&sigLock(mon))?sigLock(mon).k:(mon?gimSel(mon):''), btns=[...row.querySelectorAll('button')], key=b=>(b.dataset.m||b.dataset.d||'');
  const megaOk=k=>{ const st=FORM_STONE[+k.slice(5)]; return !st||mon.held===st||mon.ms===st||mon.sig===st; }, megaAny=btns.some(b=>key(b).startsWith('mega:')&&megaOk(key(b)));   /* 只显示带着的超级石对应的那一种（喷火龙带 X 就只出 Mega X，Kris 2026-11-04） */
  let keep=btns.filter(b=>{ const k=key(b); if(k.startsWith('mega:')) return set==='mega'&&(megaAny?megaOk(k):btns.find(x=>key(x).startsWith('mega:'))===b); if(k==='dyn'||k==='tera') return set===k; if(k==='z') return set==='z'||(NECZ.includes(mon.id)&&!b.disabled); return false; });
  const box=document.createElement('div'); box.className='gimfl'; box.innerHTML='<small>战斗设定</small>';
  if(keep.length) keep.forEach(b=>box.appendChild(b)); else box.insertAdjacentHTML('beforeend','<button class="btn g" disabled title="在宝可梦详情的「战斗设定」里选 Mega 进化 / 极巨化 / 太晶化 / Z 招式">不使用</button>');
  row.remove(); host.appendChild(box);
  const hud=host.querySelector(dbl?`.ginfo.dm${slot}`:'.ginfo.m'); if(!hud) return;
  const place=()=>{ const hr=host.getBoundingClientRect(), r=hud.getBoundingClientRect(); if(!r.width) return;
    box.style.right=Math.max(4,hr.right-r.left+8)+'px'; box.style.bottom=Math.max(4,hr.bottom-r.bottom+(r.height-box.offsetHeight)/2)+'px'; };
  place(); requestAnimationFrame(place); }
{ const _ss6=sizeSprites; sizeSprites=function(){ const r=_ss6.apply(this,arguments); try{ gimFloat(); }catch(e){} return r; }; }

/* ---------- 超稀有携带道具（Kris 2026-11-04）：火焰宝珠、剧毒宝珠、红线。用携带道具的位置（m.held），任何宝可梦都能带；抽道具的超稀有档出
   火焰宝珠 / 剧毒宝珠：每回合结束时，带着的宝可梦没有异常状态就变成灼伤 / 剧毒（火系 / 毒系 / 钢系这些本来就不会中的照样不会中）
   红线：带着的宝可梦着迷时，让对手也着迷。顺便补上「着迷」：迷人之躯（被接触时 30%）会让异性的对手着迷；着迷的宝可梦每回合有一半几率动不了，对手离场就解除 ---------- */
const HOLDI={hd_flame:['火焰宝珠','触碰后会放出热量的神奇宝珠。携带后，在战斗时会变成灼伤状态。','brn'],hd_toxic:['剧毒宝珠','触碰后会放出毒的神奇宝珠。携带后，在战斗时会变成剧毒状态。','tox'],hd_rstring:['红线','长长的鲜红色细线。携带后，在自己着迷时能让对手也着迷。',''],hd_life:['生命宝珠','携带后，虽然每次攻击时ＨＰ少量减少，但招式的威力会提高。','']};

});
__PART('27-battle-extra#3',function(){
HOLDIMG.hd_life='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';
for(const k in HOLDI){ ITEMS[k]=[HOLDI[k][0],HOLDI[k][1]]; IMG[k]=HOLDIMG[k]; ITEMPRICE[k]=8000; }
/* 生命宝珠（Kris 2026-11-04）：攻击招式伤害 ×1.3；每次用攻击招式打中，自己扣最大 HP 的 1/10（魔法防守不扣） */
{ const _dm=dmg; dmg=function(a,d,sh){ if(a&&a.held==='hd_life'&&sh&&sh.pow>0&&!sh._lo){ const r=_dm.call(this,a,d,{...sh,_lo:1}); return r&&r.d?{...r,d:Math.floor(r.d*1.3)}:r; } return _dm.apply(this,arguments); }; }
{ const _ah3=abAfterHit; abAfterHit=function(C,att,def,sh,r,alive){ _ah3.apply(this,arguments); try{ if(!sh||!r||!(r.d>0)||!att||att.held!=='hd_life'||abOf(att)===98) return; const h=C.hp(att); if(h<=0) return;
    const x=Math.max(1,Math.floor(C.mx(att)/10)); C.set(att,Math.max(0,h-x)); C.log(`${(C.mine(att)?'':'对方的 ')+SP[att.id][0]} 因为生命宝珠失去了一些 HP（-${x}）`); C.beat(att,x); }catch(e){} }; }
function heldTurnEnd(C,list){ list.forEach(o=>{ if(!o||C.hp(o)<=0||!HOLDI[o.held]||!HOLDI[o.held][2]||o.sta) return; const a=HOLDI[o.held][2]; if(ailImmune(o,a)) return;
  const n=(C.mine(o)?'':'对方的 ')+SP[o.id][0]; o.sta=a; if(a==='tox') o.toxN=0; C.log(`${n} 因为${HOLDI[o.held][0]}${a==='brn'?'灼伤了':'中了剧毒'}！`); }); }
{ const _e1=statEnd1; statEnd1=function(){ const r=_e1.apply(this,arguments); try{ if(B&&!B.over) heldTurnEnd(SC1,[B.me,B.foe]); }catch(e){} return r; }; }
{ const _e2=statEnd2; statEnd2=function(){ const r=_e2.apply(this,arguments); try{ if(D&&!D.over) heldTurnEnd(SC2,[...dAlive('m').map(([pi])=>D.party[pi].me),...dAlive('f').map(([fi])=>D.foes[fi])]); }catch(e){} return r; }; }
const infG=o=>o&&(o.g||(o.id&&SP[o.id]?gRoll(o.id):'N'));
const infActive=o=>B?(o===B.me||o===B.foe):D?(dAlive('m').some(([pi])=>D.party[pi].me===o)||dAlive('f').some(([fi])=>D.foes[fi]===o)):false;

});
