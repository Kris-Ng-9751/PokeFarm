/* 我的宝可梦牧场 · 队伍属性分析、进化、学技能、培育中心
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('05-training#1',function(){
function tvAnalysis(tms){ if(!tms.length) return `<div class="muted">队伍里还没有宝可梦</div>`;
  const R=TYPES.map(a=>{ const ms=tms.map(m=>tvMul(a,[SP[m.id][2],SP[m.id][8]].filter(Boolean))); return {a,w:ms.filter(x=>x>1).length,w4:ms.filter(x=>x>=4).length,r:ms.filter(x=>x>0&&x<1).length,z:ms.filter(x=>x===0).length}; });
  const mt=[...new Set(tms.flatMap(m=>getMoves(m).filter(id=>MV[id]&&MV[id][2]>0).map(id=>MV[id][1])))], best=d=>Math.max(0,...mt.map(a=>tvMul(a,[d])));
  const se=TYPES.filter(d=>best(d)>1), bad=TYPES.filter(d=>mt.length&&best(d)<1), warn=R.filter(x=>x.w>=2&&x.w>x.r+x.z).sort((a,b)=>b.w-a.w);
  const dots=(n,c)=>Array.from({length:n},()=>`<i class="${c}"></i>`).join('');
  const chip=t=>`<i class="tvty" style="background:${TYC[t]||'#aaa'}">${t}</i>`;
  return `<div class="tvana">
    ${warn.length?`<div class="tvwarn">⚠ 要小心：${warn.map(x=>`${chip(x.a)} <span>${x.w} 只怕</span>`).join(' ')}</div>`:`<div class="tvok">✓ 没有明显的共同弱点</div>`}
    <div class="tvana-g"><div class="tvana-t"><div class="tvana-r tvana-hd"><span>招式属性</span><span>弱点（被克）</span><span>抵抗</span><span>免疫</span></div>
      ${R.map(x=>`<div class="tvana-r ${x.w>=2&&x.w>x.r+x.z?'bad':''}"><span>${chip(x.a)}</span><span class="w">${dots(x.w,'w')}${x.w4?`<small>×4 有 ${x.w4} 只</small>`:''}</span><span class="r">${dots(x.r,'r')}</span><span class="z">${dots(x.z,'z')}</span></div>`).join('')}</div>
      <div class="tvana-c"><div class="tv-h">招式属性覆盖</div><div class="muted">队里会的攻击招式：${mt.length?mt.map(chip).join(''):'没有攻击招式'}</div>
        <div class="tvcov"><b>能打出效果拔群（${se.length} / 18）</b><div>${se.map(chip).join('')||'<span class="muted">—</span>'}</div></div>
        <div class="tvcov"><b>打不好（效果不好或没效果）</b><div>${bad.map(chip).join('')||'<span class="muted">没有，每种属性都至少能正常打</span>'}</div></div></div></div></div>`; }
/* 展示舞台的属性粒子（canvas，轻量；离开页面就停；减少动态效果时不跑） */
const TVFX={火:{c:['#ff7a2a','#ffc04a','#fff0a0'],k:'rise',s:'dot'},水:{c:['#5aa8ff','#a8dcff','#ffffff'],k:'rise',s:'bub'},草:{c:['#5ab84a','#9ade6a','#e8ffb0'],k:'fall',s:'leaf'},电:{c:['#ffe040','#fff6a0','#ffffff'],k:'zap',s:'bolt'},冰:{c:['#bfefff','#ffffff','#8fd8ff'],k:'fall',s:'flake'},
  超能力:{c:['#ff7ac8','#ffc0e8','#c890ff'],k:'orbit',s:'dot'},龙:{c:['#8a6aff','#c0a8ff','#5a8aff'],k:'orbit',s:'streak'},恶:{c:['#5a4a6a','#8a7a9a','#2a2030'],k:'rise',s:'wisp'},幽灵:{c:['#8a6ac8','#c0a8ff','#5a4a8a'],k:'rise',s:'wisp'},飞行:{c:['#c8e0ff','#ffffff','#9ac0f0'],k:'wind',s:'streak'},
  地面:{c:['#c8a060','#e0c890','#a07840'],k:'drift',s:'dot'},岩石:{c:['#a89070','#c8b090','#806850'],k:'drift',s:'sq'},格斗:{c:['#e0704a','#ffb080','#ffffff'],k:'ring',s:'ring'},毒:{c:['#a050d0','#d090ff','#7a30a0'],k:'rise',s:'bub'},虫:{c:['#a8c830','#d8f070','#ffffff'],k:'drift',s:'dot'},
  钢:{c:['#c0c8d8','#ffffff','#8a9ab0'],k:'glint',s:'star'},妖精:{c:['#ffa8d8','#ffffff','#ffd0f0'],k:'glint',s:'star'},一般:{c:['#e8e0c8','#ffffff','#d0c8b0'],k:'drift',s:'dot'}};
let TVFXR=0;
function tvFxStart(){ const cv=document.querySelector('.tv-fx'); if(!cv) return; const st=cv.closest('.tv-stage'), cfg=TVFX[st&&st.dataset.ty]||TVFX.一般, rare=!!cv.closest('.tv-circ.rare,.tv-circ.shy');
  const id=++TVFXR, red=matchMedia('(prefers-reduced-motion: reduce)').matches, g=cv.getContext('2d'), DPR=Math.min(2,devicePixelRatio||1);
  const fit=()=>{ const r=cv.getBoundingClientRect(); cv.width=Math.max(1,Math.round(r.width*DPR)); cv.height=Math.max(1,Math.round(r.height*DPR)); }; fit();
  const W=()=>cv.width, H=()=>cv.height, rnd=(a,b)=>a+Math.random()*(b-a), N=rare?34:22;
  const mk=init=>{ const p={x:rnd(0,W()),y:init?rnd(0,H()):(cfg.k==='fall'?-10:cfg.k==='rise'?H()+10:rnd(0,H())),a:rnd(0,6.28),v:rnd(.3,1)*DPR,r:rnd(1.5,3.5)*DPR,c:cfg.c[Math.floor(Math.random()*cfg.c.length)],t:rnd(0,1),life:rnd(.6,1)}; return p; };
  const P=Array.from({length:N},()=>mk(true));
  const draw=(p,tm)=>{ g.fillStyle=p.c; g.strokeStyle=p.c; const s=cfg.s, r=p.r;
    if(s==='dot'){ g.globalAlpha=.75; g.fillRect(Math.round(p.x),Math.round(p.y),r,r); }
    else if(s==='sq'){ g.globalAlpha=.7; g.fillRect(p.x,p.y,r*1.6,r*1.6); }
    else if(s==='bub'){ g.globalAlpha=.6; g.lineWidth=DPR; g.beginPath(); g.arc(p.x,p.y,r*1.4,0,6.28); g.stroke(); }
    else if(s==='leaf'){ g.globalAlpha=.8; g.save(); g.translate(p.x,p.y); g.rotate(p.a+tm/600); g.fillRect(-r,-r/2,r*2.4,r); g.restore(); }
    else if(s==='flake'){ g.globalAlpha=.85; g.fillRect(p.x-r,p.y,r*2,DPR); g.fillRect(p.x,p.y-r,DPR,r*2); }
    else if(s==='bolt'){ if(Math.sin(tm/90+p.a*9)>.6){ g.globalAlpha=.9; g.lineWidth=1.5*DPR; g.beginPath(); g.moveTo(p.x,p.y); g.lineTo(p.x+r*2,p.y+r*3); g.lineTo(p.x,p.y+r*4); g.lineTo(p.x+r*2,p.y+r*7); g.stroke(); } }
    else if(s==='streak'){ g.globalAlpha=.55; g.fillRect(p.x,p.y,r*6,DPR*1.2); }
    else if(s==='wisp'){ g.globalAlpha=.35+.25*Math.sin(tm/300+p.a); g.beginPath(); g.arc(p.x,p.y,r*2,0,6.28); g.fill(); }
    else if(s==='ring'){ const k=((tm/1400+p.t)%1); g.globalAlpha=.5*(1-k); g.lineWidth=2*DPR; g.beginPath(); g.arc(W()/2,H()*.55,k*W()*.45,0,6.28); g.stroke(); }
    else if(s==='star'){ const a=.5+.5*Math.sin(tm/250+p.a*5); g.globalAlpha=a; g.fillRect(p.x-r,p.y,r*2+DPR,DPR); g.fillRect(p.x,p.y-r,DPR,r*2+DPR); } };
  const step=(p,dt,tm)=>{ const k=cfg.k, v=p.v*dt/16;
    if(k==='rise'){ p.y-=v*1.2; p.x+=Math.sin(tm/700+p.a)*.4*DPR; if(p.y<-12) Object.assign(p,mk(false)); }
    else if(k==='fall'){ p.y+=v; p.x+=Math.sin(tm/900+p.a)*.6*DPR; if(p.y>H()+12) Object.assign(p,mk(false)); }
    else if(k==='orbit'){ p.a+=.006*dt/16*(1+p.t); const R=W()*(.25+.2*p.t); p.x=W()/2+Math.cos(p.a)*R; p.y=H()*.52+Math.sin(p.a)*R*.55; }
    else if(k==='wind'){ p.x+=v*2.4; if(p.x>W()+20){ p.x=-30; p.y=rnd(0,H()); } }
    else if(k==='drift'){ p.x+=Math.cos(p.a)*v*.4; p.y+=Math.sin(p.a)*v*.4-.05; if(p.x<-8||p.x>W()+8||p.y<-8||p.y>H()+8) Object.assign(p,mk(true)); }
    else if(k==='zap'||k==='glint'||k==='ring'){ if(Math.random()<.004*dt/16) Object.assign(p,mk(true)); } };
  let t0=performance.now();
  const loop=tm=>{ if(id!==TVFXR||!cv.isConnected) return; const dt=Math.min(50,tm-t0); t0=tm; g.clearRect(0,0,W(),H()); P.forEach(p=>{ step(p,dt,tm); draw(p,tm); }); g.globalAlpha=1; requestAnimationFrame(loop); };
  if(red){ g.clearRect(0,0,W(),H()); P.forEach(p=>draw(p,0)); g.globalAlpha=1; return; } requestAnimationFrame(loop); }

/* 进化询问（Kris 2026-10-28）：等级 / 亲密度 / 特殊条件达成后弹窗问「进化」还是「不进化」；要进化道具（石头、交换）的保持原来的进化按钮。选「不进化」后，到下一级再问；想早点进化可以在宝可梦详情里点按钮 */
const evoAuto=e=>e.k==='lv'||e.k==='friend'||e.k==='cond';
const evoReady=m=>(EVO[m.id]||[]).filter(e=>evoAuto(e)&&evoOK(m,e));
let evoAsking=null;
function evoPrompt(){
  if(evoAsking&&$('#modal').hidden) evoAsking=null;
  if(evoAsking||B||monOpen||dexOpen||!$('#modal').hidden||!S.chosen) return;
  const m=S.mons.find(x=>evoReady(x).length&&(x.evoSkip==null||x.lv>x.evoSkip)); if(!m) return;
  const os=evoReady(m); evoAsking=m.uid; $('#modal').hidden=false;
  $('#battle').innerHTML=`<div style="text-align:center;display:flex;flex-direction:column;gap:12px;align-items:center" role="dialog" aria-label="进化询问"><div style="font:18px var(--pix)">咦？${nameOf(m)} 可以进化了！</div><img src="${spm(m)}" alt="" style="width:120px;height:120px;image-rendering:pixelated"><div class="muted">Lv${m.lv} · ${os.map(e=>`${evNm(e.to)}（${evoText(e).replace(/<[^>]+>/g,'')}）`).join(' / ')}</div><div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap">${os.map(e=>`<button class="btn red" data-m="evoyes:${m.uid}:${e.to}"><img src="${spf(e.to,m.shiny)}" alt="" style="width:24px;height:24px;vertical-align:middle;image-rendering:pixelated"> 进化成 ${evNm(e.to)}${evoStars(e)?`（-${evoStars(e)} 星尘）`:''}</button>`).join('')}<button class="btn alt" data-m="evono:${m.uid}">不进化</button></div><div class="muted" style="font-size:12px">选「不进化」，升到下一级会再问；想早点进化，可以在宝可梦详情里点进化按钮。</div></div>`;
}
/* 进化条件弹窗：点详情里的「进化」按钮，列出每个方向的条件（达成 ✓ / 没达成 ✗）和现在的数值，条件都达成的才能点「进化成 XX」 */
function evoCond(m,e){ const L=[], yes=(t,ok)=>L.push([t,ok]), td=e.tod?(e.tod==='night'?'夜晚':'白天'):'';
  if(e.k==='lv') yes(`等级 Lv${e.lv}（现在 Lv${m.lv}）`,m.lv>=e.lv);
  else if(e.k==='cond') yes(`特殊条件，简化为 Lv${e.lv}（现在 Lv${m.lv}）`,m.lv>=e.lv);
  else if(e.k==='friend') yes(`亲密度 100（现在 ${m.fr||0}）`,(m.fr||0)>=100);
  else if(e.k==='item'){ yes(`${ITEMS['i'+e.item][0]} ×1（现有 ${S.items['i'+e.item]||0}）`,(S.items['i'+e.item]||0)>0); if(e.lv) yes(`等级 Lv${e.lv}（现在 Lv${m.lv}）`,m.lv>=e.lv); }   /* 熊徒弟：挂轴 + Lv35（Kris 2026-12-18） */
  else if(e.k==='trade') yes(`交换连接线 ×1（现有 ${S.items.link||0}）`,(S.items.link||0)>0);
  if(td) yes(`时间：${td}（现在是${todNow()==='night'?'夜晚':'白天'}）`,todOK(e));
  if(evoFr(e)) yes(`亲密度 ${evoFr(e)}（现在 ${m.fr||0}）`,(m.fr||0)>=evoFr(e));
  if(evoStars(e)) yes(`星尘 ${evoStars(e)}（现有 ${S.stars}）`,S.stars>=evoStars(e));
  return L; }
function evoAsk(uid){ const m=mon(uid); if(!m||!EVO[m.id]) return; monOpen=true; sel=uid;
  $('#battle').innerHTML=`<div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">${nameOf(m)} 的进化条件</b><button class="btn alt" data-m="evoback:${uid}">返回</button></div><div class="list" style="gap:10px">${EVO[m.id].map(e=>{ const c=evoCond(m,e), ok=evoOK(m,e); return `<div class="item" style="display:block"><div class="row" style="justify-content:space-between;gap:8px"><span class="row" style="gap:8px"><img src="${spf(e.to,m.shiny)}" alt="" style="width:44px;height:44px;image-rendering:pixelated"><b>${evNm(e.to)}</b></span><button class="btn ${ok?'red':'alt'}" data-m="evoyes:${uid}:${e.to}" ${ok?'':'disabled'}>${ok?'进化':'条件没达成'}</button></div><div style="margin-top:6px;display:flex;flex-direction:column;gap:2px">${c.map(([t,k])=>`<div style="color:${k?'var(--leaf)':'var(--red)'}">${k?'✓':'×'} ${t}</div>`).join('')}</div></div>`; }).join('')}</div>`; $('#modal').hidden=false; }
/* 学习技能弹窗（Kris 2026-10-28）：升级学会了新技能 → 弹窗显示；技能已满 4 个 → 弹窗问要忘记哪一个（或不学）；「可学习的 TM」改成按钮，点开是弹窗 */
let tmPopFor=null;
const mvCard=id=>`<div class="md-mv" style="min-height:0"><div class="t"><b>${MV[id][0]}</b><span class="ty" style="background:${TYC[MV[id][1]]||'#aaa'}">${MV[id][1]}</span>${SIG[id]?'<span class="tag r4">专属</span>':''}</div><span class="muted">${mvLine(id).replace(/^[^·]+·\s*/,'').replace(' · 专属','')}${mvDescTg(id)}</span>${mvDescBox(id)}</div>`;
function learnPop(uid){ const m=mon(uid); if(!m) return; ['lnew','pend','pf'].forEach(k=>{ if(m[k]) m[k]=m[k].filter(x=>MV[x]); });   /* 存档里不存在的招式先拿掉，免得弹窗画到一半出错、只剩一个空框（Kris 2026-11-18） */
  const nw=m.lnew||[], pd=(m.pend||[]).find(x=>(m.pf||[]).includes(x)); getMoves(m);   /* 弹窗只问刚刚想学的（pf）；以前攒下来的「想学会」只留在宝可梦详情里，不会一只一只自动弹出来 */
  if(nw.length){ toast(`${nameOf(m)} 学会了 ${nw.map(x=>MV[x][0]).join('、')}！`); m.lnew=[]; save(); }   /* 「学会了新技能」不再弹窗，只在下面提示一下（Kris 2026-12-26） */
  if(pd==null){ return learnDone(uid); }
  $('#modal').hidden=false;
  $('#battle').innerHTML=`<div style="display:flex;flex-direction:column;gap:12px;align-items:center" role="dialog" aria-label="想学新技能"><div style="font:18px var(--pix);text-align:center">${nameOf(m)} 想学会 ${MV[pd][0]}</div><img src="${spm(m)}" alt="" style="width:96px;height:96px;image-rendering:pixelated"><div style="width:100%;max-width:420px;text-align:left">${mvCard(pd)}</div><div class="muted" style="text-align:center">已经会 4 个技能了，要忘记哪一个？</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;width:100%;max-width:420px">${m.mv.map((x,i)=>`<button class="btn alt" data-m="lrep:${uid}:${i}:${pd}" style="text-align:left"><b>${MV[x][0]}</b><div class="muted" style="font-size:12px">${MV[x][1]} · ${MV[x][2]?'威力'+MV[x][2]:'变化'}</div></button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn alt" data-m="lskip:${uid}:${pd}">不学习 ${MV[pd][0]}</button><button class="btn alt" data-m="lall" title="关闭所有宝可梦的学习提示，想学会的招式还在宝可梦详情里">一键关闭</button></div></div>`; }
function learnDone(uid){ if(tmPopFor===uid&&mon(uid)){ tmPop(uid); return; } if(sigPopFor===uid&&mon(uid)){ sigPop(uid); return; } if(monOpen&&mon(sel)&&!B){ showMon(sel); return; } $('#modal').hidden=true; render(); }
function tmPop(uid){ const m=mon(uid); if(!m) return; tmPopFor=uid; sigPopFor=null; monOpen=true; sel=uid; $('#modal').hidden=false;
  $('#battle').innerHTML=`<div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">${nameOf(m)} 可学习的 TM</b><button class="btn alt" data-m="tmback:${uid}">返回</button></div><div class="md-sec" style="margin-top:8px">${tmLearnList(m)}</div>`;
  tmBindBar(tmLF,'tml',()=>{ const x=mon(uid), el=$('#tmlist'); if(x&&el) el.innerHTML=tmLearnRows(x); }); }
let sigPopFor=null;
function sigPop(uid){ const m=mon(uid); if(!m) return; sigPopFor=uid; tmPopFor=null; monOpen=true; sel=uid; $('#modal').hidden=false;
  $('#battle').innerHTML=`<div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">${nameOf(m)} 的专属招式</b><button class="btn alt" data-m="sigback:${uid}">返回</button></div><div style="margin-top:8px">${sigBlock(m)}</div>`; }
function learnPrompt(){
  if(B||monOpen||dexOpen||!$('#modal').hidden||!S.chosen) return;
  S.mons.forEach(x=>{ if(x.pf&&x.pf.length&&!tmPopFor&&!sigPopFor) x.pf=[]; });   /* 以前升级攒下的「要问」清掉（不再弹「想学会」） */ const m=S.mons.find(x=>x.lnew&&x.lnew.length); if(m) learnPop(m.uid); }
/* ---------- 培育中心（Kris 2026-10-28）：同一系的一公一母放进培育栏，一段时间后孵出第一形态的宝可梦（有进化 Lv5，没有进化 Lv10）；神兽 / 幻兽不能培育 ---------- */
const NUR_MIN=[0,60,120,180],   /* 普通 1 小时、稀有 2 小时、超稀有 3 小时（Kris 2026-11-17） */ nurT=m=>m%60?`${m} 分钟`:`${m/60} 小时`, NUR_COST=[0,300,600,1200];
/* 培育栏（Kris 2026-10-30）：最多 4 个，开始有 2 个，第 3、4 个用金币买；每个培育栏可以升级到 Lv5，越高孵出异色的几率越大 */
const NUR_MAX=4, NUR_BASE=2, NUR_BUY=[20000,50000], NUR_SHINY=[0,.05,.10,.15,.20,.25], NUR_UP=[0,10000,20000,30000,40000,50000];
const nurSt=()=>{ S.nur=S.nur||{slots:[null,null]}; if(!S.nur.slots) S.nur.slots=[null,null]; S.nur.lv=S.nur.lv||[]; while(S.nur.slots.length<NUR_MAX) S.nur.slots.push(null); return S.nur; };
const nurN=()=>NUR_BASE+Math.min(NUR_BUY.length,nurSt().bought||0), nurLv=i=>nurSt().lv[i]||0;
const ROOT_C={}, nurRoot=m=>ROOT_C[m.id]!==undefined?ROOT_C[m.id]:(ROOT_C[m.id]=rootOf(m.id)), nurRar=m=>Math.min(3,SP[nurRoot(m)][3]||1);
function nurOK(a,b){ if(!a||!b) return '先选两只'; if(a.uid===b.uid) return '要两只不同的宝可梦'; if(SP[a.id][10]>=2||SP[b.id][10]>=2) return '传说宝可梦不能培育';
  if(nurRoot(a)!==nurRoot(b)) return '要是同一系的（同一条进化线）';
  const ga=gOf(a), gb=gOf(b); if(ga==='N'||gb==='N'){ if(!(ga==='N'&&gb==='N'&&a.id===b.id)) return '无性别的宝可梦要两只同种类的'; }
  else if(ga===gb) return '要一公一母';
  return ''; }
const shOwn=root=>{ const L=S.mons.filter(m=>m.shiny&&rootOf(m.id)===root); return L.length?`<span class="tag r4" title="我的宝可梦里已经有这一系的异色：${[...new Set(L.map(nameOf))].join('、')}">已有异色：${[...new Set(L.map(nameOf))].join('、')}</span>`:''; };   /* 孵出的是这一系的第一形态；我的宝可梦里这一系已经有异色，就在培育栏注明（Kris 2026-11-02） */
const nurFree=m=>!isBusy(m)&&!inAnyTeam(m.uid)&&SP[m.id][10]<2;
function nurStart(i,ua,ub){ const N=nurSt(), a=mon(ua), b=mon(ub); const bad=nurOK(a,b); if(bad) return toast(bad); if(N.slots[i]) return;
  if(!nurFree(a)||!nurFree(b)) return toast('这两只在队伍里或派遣中，先换别的');
  const rar=nurRar(a), cost=NUR_COST[rar]; if(!pay(cost)) return;
  N.slots[i]={a:a.uid,b:b.uid,root:nurRoot(a),ready:Date.now()+NUR_MIN[rar]*60000,start:Date.now(),cost}; toast(`开始培育：${nurT(NUR_MIN[rar])}后孵化`); N['pa'+i]=0; N['pb'+i]=0; save(); rNursery(); }
/* 孵一颗蛋（不弹窗）：一键领取也用这个（Kris 2026-12-23） */
function nurHatch(i){ const N=nurSt(), sl=N.slots[i]; if(!sl||sl.ready>Date.now()) return null; const a=mon(sl.a), b=mon(sl.b), root=sl.root;
  const par=[a,b].filter(Boolean), sh=rollShiny()||Math.random()<NUR_SHINY[nurLv(i)]||(par.some(x=>x.shiny)&&Math.random()<.1), lv=(EVO[root]&&EVO[root].length)?5:10;
  const nm={uid:S.nuid++,id:root,lv,exp:0,shiny:sh,g:gRoll(root)}; if(par.length&&Math.random()<.7) nm.nat=natOf(par[Math.floor(Math.random()*par.length)]);
  S.mons.push(nm); S.dex=S.dex||{}; S.dex[root]=1; if(sh){ S.dexS=S.dexS||{}; S.dexS[root]=1; } N.slots[i]=null; return nm; }
function nurCollectAll(){ const N=nurSt(), now=Date.now(), L=N.slots.map((s,i)=>s&&s.ready<=now?i:-1).filter(i=>i>=0); if(!L.length) return; { const g=monGuard(); if(g) return toast(g); }
  const room=monCap()-monCnt(); if(room<=0) return toast(capMsg()); const got=L.slice(0,room).map(nurHatch).filter(Boolean); save(); rNursery();
  $('#battle').innerHTML=`<div style="text-align:center;display:flex;flex-direction:column;gap:12px;align-items:center" role="dialog" aria-label="孵化"><div style="font:18px var(--pix)">孵化了 ${got.length} 颗蛋！</div><div class="nhall">${got.map(nm=>`<div class="nhone"><img src="${spm(nm)}" alt=""><b>${nameOf(nm)}</b><span>${gTag(nm)} ${shTag(nm.shiny)}</span><small class="muted">Lv${nm.lv} · ${NATS[natOf(nm)][0]}</small></div>`).join('')}</div>${L.length>got.length?`<div class="muted">宝可梦满了，还有 ${L.length-got.length} 颗蛋留在培育栏</div>`:''}<button class="btn" data-m="nurok">好的</button></div>`; $('#modal').hidden=false; }
function nurCollect(i){ const N=nurSt(), sl=N.slots[i]; if(!sl||sl.ready>Date.now()) return; { const g=monGuard(); if(g) return toast(g); } if(monCnt()>=monCap()) return toast(capMsg()); const nm=nurHatch(i); if(!nm) return; const lv=nm.lv; save();
  $('#battle').innerHTML=`<div style="text-align:center;display:flex;flex-direction:column;gap:12px;align-items:center" role="dialog" aria-label="孵化"><div style="font:18px var(--pix)">蛋孵化了！</div><img src="${spm(nm)}" alt="" style="width:120px;height:120px;image-rendering:pixelated"><div><b>${nameOf(nm)}</b> ${gTag(nm)} ${shTag(nm.shiny)} <span class="muted">Lv${lv} · 性格 ${NATS[natOf(nm)][0]}</span></div><button class="btn" data-m="nurok">好的</button></div>`; $('#modal').hidden=false; }
const hms=ms=>{ const t=Math.max(0,Math.ceil(ms/1000)); return [Math.floor(t/3600),Math.floor(t%3600/60),t%60].map(x=>String(x).padStart(2,'0')).join(':'); };
const EGGIMG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAFeklEQVR4Xo2VXYxdVRXHf/vjnHPPvXPvtLQDNTExGpPygNI0NjOlpQxIbCUg4YFnfYBgSBMMiY0mYGIEPyhpo2hGtAEfeDDxwbapM+10hkKIMxXagik1xdgqTau1ZT46957vs/c258w4YWxBVnLOPtln7/9/rbXX+m/BJ7SXX97rStsjLbqEYYdHvv6U+CRb9f9b9MLPfuL8AAaHbscPHdYldPrXsO83vju4f4KD+8c/lugjf478/HkXNBw77r8b7TvA4nkSzxdcvHiRwA/Jc8vOnd/GmZCJ8bduiHXDyRdHnnPD9wyhVE5nVYMg8HBWEDQ80jjCOUOvN4PUCqcqooDHH/sOR0anr8O7buKll75fg2sh6V/Vv5hBJ+tBYpESfGn44N8X8ENN5mnmuil94QCPfOMJjh45vQJzceeS/WrfM27z1i/QbJYk2Rxpcg3pLNJRPxVRmRfMzF6lKFNkw7FgZsiaPWbdJfbu+wEPPnxHtXLZltlGRp51924fwvNjhMsQTnLT6gEwaimCqh4sQlsWulcwskuXBY6emSJThiJ37NjyIPJqH0898UMOHZiqsZcjMHQpiy6SHFyOlIaZq/8CUYKwQFkTzM18QJRGzMazvP72G/R0xJybJ/EiDkz8DqcT8nJhOYK6TKvUbN12G+2OxJQxQlpwBUpr5mevgPOWfQk0FM7Q12niPIfVBi0lfTpAlZLAL9i163Ga/itu/++nRB3B2NiBusbzcn7RYyqPbf0tZXWwpn6UMORxl1ALyjwljWLKXoZKHc1U8ZXBu1Aup2rIvOjVUYjdu592Dz08jFOX8bwcYR2iPlRZ597ZKkiJsBLtQJkCKzJMx3BNxUy+c5yGHzJ86yCB8ShsyaVLXbJePz/d8wpyYvIo1hb4vsaJEqMynCwWvadELOW+OgcrSqJsDhUYijKh7CVsWb+RLZ/fiNcDkVje+8tZorhLUWbEcRfZaof89dzfyPOSbtTj1eOvUwYFZR7jicr3JRJRYmWO7SuJ/B6uoZBSs1aErDYByoLBMDBwS92Uzjm0p5BxnBAGTS68/0+mT5wixnDsrWlsU9Erk/osqgarxlKXxE3L5Ok3Gf3ja1Rdp53CpTl+I+Dc+xfIC4enQ26+eV1NIq2FLDMcnz7F+fOXcWE/PT/g0J+mMZ0mBoc01bsgUYaxM+9wrkhZUKD6WiTGkhjHmb+fRzfbLPSqMve5Nh/RDFvo8bHjQqrcbdq0HtcIOXn6PUQIg7dtYOrEKe5ev2Gpk6sowAnF2jXraCxk+Nbj8pUrSOnTvGktM3NdlAxRssWzz+xmYvxdsSjXrsGd27Yz8eYYzVASmx5/fvss+lrM5/wBfGsppCXxS25tryOJIj7duYV/nDyLlR6yqRl/4yig2T70VcquQrmwhq4JDv9hSni+c1+6awNROUdLCBqmpN1q1iVqROW5xTOSvtjQVwb4kalTIftX89vRQwRrVlOmiih27P3RHiZffXelVCRRycbbBwlyDz1vGHAthr84BE5TSIkVEmkcQQFt0cAkBUJ5HJycwDYbZLkjzyxaNwganZVSUVl1YcjGi27nk48S+NDvHLaIKEhr8EoWlVS1mraaIVEvxVOaIGiRFCXKBjxw39f48Xf3MDF6YllEr7sP7nlg0D35rW9S5DGr+n0cMZPHDuNrw+ahjfhC4GufwG/jZMhsVJCmjiDsZ+9zv+DwwZMrMK8jqOzL9w05IzKe/t4uXjs2RmG6+F4lISlb79hcS4MgIEsEeSp4fvcLtDtrqcTtw3dBrUX/O/FhG96xyfW1NZ/57KdotzyGt91ZN1wrbBH1cn458muSGI6MnfpInI8l+K/de/+gqzRJa0GRZmjtIaxgbHRlOm5k/wGXb5p0Szw0cAAAAABJRU5ErkJggg==';   /* 蛋的图（Kris 2026-11-06 给的图） */
const EGGSVG=n=>`<img class="eggi" src="${EGGIMG}" alt="" width="${n}" height="${n}" style="image-rendering:pixelated">`;
/* 三页共用的进度条（Kris 2026-12-23）：标题 + 百分比、进度条、倒数；进行中绿、完成金 */
const nprog=(pct,txt,i,done,sl,lab)=>`<div class="nprog ${done?'done':''}"><div class="nprt"><b>${lab||'孵化进度'}</b><span data-npct="${i}">${pct}%</span></div><div class="nprb"><i data-nbar="${i}" style="width:${pct}%"></i></div><div class="nprc">${CLOCK}<span ${sl&&!done?`data-nl="${sl.ready}" data-ns="${sl.start}" data-ni="${i}"`:''}>${txt}</span></div></div>`;
const CLOCK='<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><circle cx="8" cy="8" r="6.3" fill="none" stroke="#2f6b34" stroke-width="1.8"/><path d="M8 4.5V8l2.4 1.6" fill="none" stroke="#2f6b34" stroke-width="1.8" stroke-linecap="round"/></svg>';
{ const st=document.createElement('style'); st.textContent=`.ncg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}@media(max-width:860px){.ncg{grid-template-columns:minmax(0,1fr)}}
.nc{container-type:inline-size;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;box-shadow:0 2px 10px #0000000d;display:flex;flex-direction:column;gap:12px;min-width:0}
.nch{display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);padding-bottom:10px;flex-wrap:wrap}.nch h3{margin:0;font:400 18px var(--pix);border-left:4px solid var(--sun);padding-left:9px;flex:1;letter-spacing:.04em}
.ncpill{border:1px solid #a8cfa0;background:#eef6e6;color:var(--leaf);border-radius:999px;padding:2px 14px;font-size:12.5px}.ncpill.done{background:#fff4d6;border-color:#e8b84a;color:#7a5200}.ncpill.idle,.ncpill.lock{background:#f3f1e6;border-color:var(--line);color:var(--ink2)}
.nct{font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap}
.ncb{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center}@media(max-width:520px){.ncb{grid-template-columns:minmax(0,1fr)}}
.ncp{display:flex;align-items:center;gap:7px}.ncx{color:var(--ink2);font-size:15px}
.ncbox{position:relative;width:78px;height:86px;border:1px solid #cfe0c0;background:#f1f7e8;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;font:inherit;color:var(--ink);flex:none}
button.ncbox{cursor:pointer}button.ncbox:hover:not(:disabled){border-color:var(--leaf)}button.ncbox:disabled{cursor:not-allowed;opacity:.55}.ncbox.empty{border-style:dashed;background:#f7f6ee}
.ncbox img{width:56px;height:56px;image-rendering:pixelated}.ncbox small{font-size:12px;color:var(--ink2)}.ncadd{font-size:24px;line-height:1;color:var(--ink2)}
.ncsx{position:absolute;top:-7px;left:-7px;width:20px;height:20px;border-radius:50%;color:#fff;font:700 12px/20px var(--sans);text-align:center;font-style:normal;box-shadow:0 0 0 2px #fff}.ncsx.m{background:#3b8fe0}.ncsx.f{background:#f07aa8}
.ncshy{position:absolute;top:2px;right:3px;font-style:normal;font-size:10px;color:#a37d10}
.ncegg{width:90px;height:90px;border-radius:12px;background:radial-gradient(circle,#dcedcb 0 45%,#eef6e4 75%);border:1px solid #cfe0c0;display:flex;align-items:center;justify-content:center;flex:none}.ncegg.off{filter:grayscale(1);opacity:.45}.ncegg.rdy svg{animation:eggwob 1.2s ease-in-out infinite}
@keyframes eggwob{0%,60%,100%{transform:rotate(0)}70%{transform:rotate(-9deg)}80%{transform:rotate(8deg)}90%{transform:rotate(-4deg)}}
.nci{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px 14px;align-items:center;margin:0;font-size:13.5px}.nci dt{color:var(--ink2);white-space:nowrap}.nci dd{margin:0;display:flex;align-items:center;gap:6px;min-width:0}
.ncbar>i{flex:1;height:9px;border-radius:5px;background:#e4e7da;overflow:hidden}.ncbar b{display:block;height:100%;background:#4fae4a;border-radius:5px;transition:width .5s}.ncbar span{font-variant-numeric:tabular-nums;color:var(--ink2);min-width:38px;text-align:right}
.ncd{font-size:13px;color:var(--ink2);display:grid;grid-template-columns:auto 1fr;gap:4px 10px;border-bottom:1px solid var(--line);padding-bottom:12px;line-height:1.8}.ncd b{color:var(--ink)}
.ncf{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.ncf .btn{padding:8px 16px;border-radius:9px;font-size:13.5px}
@container (max-width:600px){.ncb{grid-template-columns:minmax(0,1fr)!important}.ncchip{flex-basis:100%;margin-right:0!important}.ncchip button{flex:1;text-align:left}.ncd br{display:none}}
.ncchip{display:inline-flex;align-items:center;border:1px solid #c9dcb8;border-radius:999px;overflow:hidden;font-size:13px;margin-right:auto;background:#fff}.ncchip span{background:#e6f1da;color:var(--leaf);padding:5px 12px;font-weight:600}.ncchip button{border:0;background:none;padding:5px 12px;font:inherit;cursor:pointer;color:var(--ink)}.ncchip button:hover:not(:disabled){background:#f3f8ec}.ncchip button:disabled{color:var(--ink2);cursor:default}`; document.head.appendChild(st); }
/* 取消培育：两只放回去，退还一半金币（Kris 2026-11-06） */
function nurCancel(i){ const N=nurSt(), sl=N.slots[i]; if(!sl||sl.ready<=Date.now()) return; const a=mon(sl.a), cost=sl.cost!=null?sl.cost:NUR_COST[a?nurRar(a):Math.min(3,SP[sl.root][3]||1)], back=Math.floor(cost/2);
  if(!confirm(`取消培育栏 ${i+1} 的培育？两只宝可梦会放回去，退还一半金币（${back.toLocaleString()}）。`)) return; S.coins+=back; N.slots[i]=null; toast(`取消了培育栏 ${i+1}，退还 ${back.toLocaleString()} 金币`); save(); rNursery(); }
/* 查看详情 */
function nurInfo(i,pv){ const N=nurSt(), sl=pv?null:N.slots[i]; const a=mon(sl?sl.a:+N['pa'+i]||0), b=mon(sl?sl.b:+N['pb'+i]||0); if(!sl&&!(a&&b&&!nurOK(a,b))) return; const root=sl?sl.root:nurRoot(a), lv=EVO[root]&&EVO[root].length?5:10, d=t=>new Date(t).toLocaleString('zh-CN',{hour12:false,month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}), cost=sl?(sl.cost!=null?sl.cost:NUR_COST[a?nurRar(a):1]):NUR_COST[nurRar(a)];
  /* 点蛋看预计结果（Kris 2026-12-23）：会孵出谁、性别几率、异色几率（基本 5% + 培育栏加成 + 父母有异色 10%，合起来算）、性格 */
  const bon=NUR_SHINY[nurLv(i)], ps=[a,b].some(m=>m&&m.shiny), shP=1-(1-SHINY_RATE)*(1-bon)*(1-(ps?.1:0)), gr=GR[root], gtx=gr<0?'无性别':gr===0?'一定是 ♂ 雄性':gr===8?'一定是 ♀ 雌性':`♂ ${+((8-gr)/8*100).toFixed(1)}% · ♀ ${+(gr/8*100).toFixed(1)}%`;
  const par=m=>m?`<div class="ncbox" style="width:110px;height:120px">${gOf(m)!=='N'?`<i class="ncsx ${gOf(m)==='M'?'m':'f'}">${gOf(m)==='M'?'♂':'♀'}</i>`:''}<img src="${spm(m)}" alt="" style="width:80px;height:80px"><small>${nameOf(m)} Lv.${m.lv}</small></div>`:'';
  $('#battle').innerHTML=`<div style="display:flex;flex-direction:column;gap:12px" role="dialog" aria-label="培育详情"><div class="row" style="justify-content:space-between"><b style="font:18px var(--pix)">培育栏 ${i+1} · ${sl?'详情':'预计结果'}</b><button class="btn alt" data-m="nurok">关闭</button></div>
    <div class="ncp" style="justify-content:center">${par(a)}<span class="ncx">×</span>${par(b)}<span class="ncx">→</span><div class="ncegg" style="width:120px;height:120px">${EGGSVG(70)}</div></div>
    <div class="nhprev"><img src="${spf(root)}" alt=""><div><b>${SP[root][0]}</b> <span class="muted">Lv${lv} · ${typeStr(root)}系</span>${shOwn(root)}<div class="nhsh"><span>异色几率 <b>${(shP*100).toFixed(1).replace(/\.0$/,'')}%</b></span><img src="${spf(root,true)}" alt="异色的样子" title="异色的样子"></div></div></div>
    <dl class="nci"><dt>性别</dt><dd>${gtx}</dd>
    <dt>异色几率</dt><dd>基本 ${SHINY_RATE*100}%${bon?` + 培育栏 Lv${nurLv(i)} 加成 ${Math.round(bon*100)}%`:''}${ps?' + 父母有异色 10%':''}</dd>
    <dt>性格</dt><dd>70% 随父母其中一只（${[a,b].filter(Boolean).map(m=>NATS[natOf(m)][0]).join(' / ')}），其余随机</dd>
    ${sl?`<dt>开始</dt><dd>${d(sl.start)}</dd><dt>孵化</dt><dd>${d(sl.ready)}（${sl.ready<=Date.now()?'已完成':'剩余 '+hms(sl.ready-Date.now())}）</dd>`:`<dt>时间</dt><dd>${nurT(NUR_MIN[nurRar(a)])}</dd>`}<dt>费用</dt><dd>${coinIcon(14)} ${cost.toLocaleString()} 金币（取消退还一半）</dd></dl></div>`; $('#modal').hidden=false; }
let nurPlan=()=>[];
function rNursery(){
  if(NURPG==='nat') return rNature(); 
  const N=nurSt(), now=Date.now(), shR=new Set(S.mons.filter(m=>m.shiny).map(nurRoot)), ms0=S.mons.filter(nurFree), ms=ms0.filter(m=>!shR.has(nurRoot(m))), nShHid=ms0.length-ms.length;   /* 这一系已经有异色的，不再出现在配对里（Kris 2026-11-04） */
  const opt=(m,sel)=>`<option value="${m.uid}" ${sel===m.uid?'selected':''}>${m.shiny?'✨异色 ':''}${nameOf(m)} ${gOf(m)==='M'?'♂ 雄':gOf(m)==='F'?'♀ 雌':'无性别'} Lv${m.lv}</option>`;
  const who=m=>m?`<span class="chip"><img src="${spm(m)}" alt="" style="width:40px;height:40px;image-rendering:pixelated"> ${nameOf(m)} ${gSym(gOf(m))} Lv${m.lv} ${shTag(m.shiny)}</span>`:'';
  const takenC={}, taken=i=>takenC[i]||(takenC[i]=(()=>{ const t=new Set(); for(let j=0;j<NUR_MAX;j++) if(j!==i){ t.add(+N['pa'+j]||0); t.add(+N['pb'+j]||0); } return t; })());   /* 每个栏只算一次 */
  const grp=new Map(); ms.forEach(m=>{ const r=nurRoot(m); if(!grp.has(r)) grp.set(r,[]); grp.get(r).push(m); });   /* 按进化线分组：配对只在同一组里找，不再两两比全部宝可梦 */   /* 另一个培育栏里已经选了的，不再自动选 */
  const matches=(a,i)=>{ const t=taken(i); return (grp.get(nurRoot(a))||[]).filter(x=>x.uid!==a.uid&&!t.has(x.uid)&&!nurOK(a,x)).sort((x,y)=>y.lv-x.lv); };
  /* 一键培育（Kris 2026-12-23）：每个空着的培育栏配一对（已经选好的那对优先），先便宜的、同稀有度选等级高的；一对只用一次 */
  nurPlan=()=>{ const used=new Set(), plan=[]; for(let i=0;i<nurN();i++){ if(N.slots[i]) continue; const A0=mon(+N['pa'+i]||0), B0=mon(+N['pb'+i]||0); if(A0&&B0&&!nurOK(A0,B0)&&nurFree(A0)&&nurFree(B0)&&!used.has(A0.uid)&&!used.has(B0.uid)){ used.add(A0.uid); used.add(B0.uid); plan.push([i,A0,B0]); continue; }
    let best=null; ms.forEach(a=>{ if(used.has(a.uid)) return; const b=(grp.get(nurRoot(a))||[]).filter(x=>x.uid!==a.uid&&!used.has(x.uid)&&!nurOK(a,x)).sort((x,y)=>y.lv-x.lv)[0]; if(!b) return; const k=[nurRar(a),-(a.lv+b.lv)]; if(!best||k[0]<best.k[0]||(k[0]===best.k[0]&&k[1]<best.k[1])) best={a,b,k}; }); if(!best) continue; used.add(best.a.uid); used.add(best.b.uid); plan.push([i,best.a,best.b]); } return plan; };
  const autoPair=i=>{ let best=null; const t=taken(i); ms.filter(a=>!t.has(a.uid)).forEach(a=>{ const b=matches(a,i)[0]; if(!b) return; const k=[nurRar(a),-(a.lv+b.lv)]; if(!best||k[0]<best.k[0]||(k[0]===best.k[0]&&k[1]<best.k[1])) best={a,b,k}; }); return best; };
  /* 孵蛋培育的新卡片（Kris 2026-11-06 给的图）：两栏排列；左边 ♂ × ♀ → 蛋，右边状态 / 预计获得 / 进度；下面培育描述；最底下异色加成（升级）和按钮 */
  const box=(m,da,emp)=>{ const g=m?gOf(m):''; const inner=m?`${g!=='N'?`<i class="ncsx ${g==='M'?'m':'f'}">${g==='M'?'♂':'♀'}</i>`:''}<img src="${spm(m)}" alt="${nameOf(m)}"><small>Lv.${m.lv}</small>${m.shiny?'<em class="ncshy">异色</em>':''}`:`<span class="ncadd">＋</span><small>${emp}</small>`;
    return da?`<button class="ncbox${m?'':' empty'}" ${da} title="${m?nameOf(m)+'（点一下更换）':emp}">${inner}</button>`:`<div class="ncbox">${inner}</div>`; };
  const chip=i=>{ const lv=nurLv(i); return `<span class="ncchip"><span>异色加成</span><button data-nurup="${i}" ${lv<5&&S.coins>=NUR_UP[lv+1]?'':'disabled'} title="${lv<5?`升到 Lv${lv+1}：孵出异色的几率 +${Math.round(NUR_SHINY[lv+1]*100)}%`:'已满级'}">Lv${lv} +${Math.round(NUR_SHINY[lv]*100)}%${lv<5?`（升级 ${NUR_UP[lv+1].toLocaleString()} 金币）`:'（已满级）'}</button></span>`; };
  const desc=(a,b)=>{ const N2=a&&b&&gOf(a)==='N'; return `<div class="ncd"><b>培育描述：</b><span>${N2?'将 2 只同种类的无性别宝可梦放入培育栏':'将 1 只雄性宝可梦和 1 只雌性宝可梦放入培育栏'}，<br>它们将在一段时间后产下蛋。</span></div>`; };
  const head=(i,pill,cls,tm)=>`<div class="nch"><h3>培育栏 ${i+1}</h3><span class="ncpill nst ${cls}">${pill}</span>${tm||''}</div>`;
  const slot=i=>{ const sl=N.slots[i];
    if(i>=nurN()){ const k=i-NUR_BASE, next=i===nurN(); return `<div class="nc" style="opacity:${next?1:.6}">${head(i,'未开放','lock')}<div class="ncb"><div class="ncp">${box(null,'','')}<span class="ncx">×</span>${box(null,'','')}<span class="ncx">→</span><div class="ncegg off">${EGGSVG(54)}</div></div><div class="muted">${next?'用金币扩充一个培育栏。':'先买前一个培育栏。'}</div></div><div class="ncf"><button class="btn" data-nurbuy="${i}" ${next&&S.coins>=NUR_BUY[k]?'':'disabled'}>${coinIcon(14)} ${NUR_BUY[k].toLocaleString()} 购买</button></div></div>`; }
    if(sl){ const a=mon(sl.a), b=mon(sl.b), done=sl.ready<=now, pct=Math.min(100,Math.round(100*(now-sl.start)/Math.max(1,sl.ready-sl.start))), lv=EVO[sl.root]&&EVO[sl.root].length?5:10;
      const L=[a,b].sort((x,y)=>(x&&gOf(x)==='F')-(y&&gOf(y)==='F'));
      return `<div class="nc ${done?'isdone':'isrun'}">${head(i,done?'已完成':'孵化中',done?'done':'run')}
        <div class="ncb"><div class="ncp">${box(L[0])}<span class="ncx">×</span>${box(L[1])}<span class="ncx">→</span><button class="ncegg${done?' rdy':''}" data-nurinfo="${i}" title="点一下看预计结果">${EGGSVG(54)}</button></div>
        <dl class="nci"><dt>预计获得</dt><dd><img src="${spf(sl.root)}" alt="" style="width:30px;height:30px;image-rendering:pixelated;margin:-6px 0"> ${SP[sl.root][0]}（Lv${lv}）</dd><dt>异色几率</dt><dd>约 ${+((1-(1-SHINY_RATE)*(1-NUR_SHINY[nurLv(i)])*(1-([a,b].some(m=>m&&m.shiny)?.1:0)))*100).toFixed(1)}% <span class="muted">（点蛋看详情）</span></dd></dl></div>
        ${nprog(pct,done?'孵化完成，可以领取了':'剩余 '+hms(sl.ready-now),i,done,sl)}<div class="ncf">${chip(i)}<button class="btn alt" data-nurinfo="${i}">查看详情</button>${done?`<button class="btn" data-nurget="${i}">领取</button>`:`<button class="btn alt" data-nurcancel="${i}">取消</button>`}${done||!TEST||window.__POKEFARM_SYNC?'':`<button class="btn alt" data-nurfast="${i}" title="开发者模式：立刻完成这次培育">快速培育</button>`}</div></div>`; }
    const pa=+((N['pa'+i])||0), pb=+((N['pb'+i])||0), A=mon(pa), Bm=mon(pb), okB=A?ms.filter(x=>x.uid!==A.uid&&!nurOK(A,x)):[];
    const bad=A&&Bm?nurOK(A,Bm):'先选两只', cost=A?NUR_COST[nurRar(A)]:0, mins=A?NUR_MIN[nurRar(A)]:0, root=A?nurRoot(A):0;
    return `<div class="nc isidle">${head(i,A&&Bm&&!bad?'可以开始':'空闲','idle')}
      <div class="ncb"><div class="ncp">${box(A,`data-nura="${i}"`,'选第一只')}<span class="ncx">×</span>${box(Bm,A&&okB.length?`data-nurb="${i}"`:'data-nurb="'+i+'" disabled',A?(okB.length?'选第二只':'没有能配的'):'先选第一只')}<span class="ncx">→</span>${A&&Bm&&!bad?`<button class="ncegg" data-nureggp="${i}" title="点一下看预计结果">${EGGSVG(54)}</button>`:`<div class="ncegg off">${EGGSVG(54)}</div>`}</div>
      <dl class="nci"><dt>当前状态</dt><dd>${EGGSVG(14)} ${A&&Bm?(bad||'已配好，可以开始'):'空闲'}</dd><dt>预计获得</dt><dd>${EGGSVG(14)} ${A?`${SP[root][0]} 的蛋（Lv${EVO[root]&&EVO[root].length?5:10}）`:'—'}${A?shOwn(root).replace(/>已有异色：[^<]*</,'>已有异色<'):''}</dd><dt>所需</dt><dd>${A?`${coinIcon(14)} ${cost.toLocaleString()} 金币 · ${nurT(mins)}`:'—'}</dd></dl></div>
      ${desc(A,Bm)}<div class="ncf">${chip(i)}<button class="btn alt" data-nurauto="${i}" title="自动找一对能配的：先找便宜的（普通 → 稀有），同稀有度选等级高的">自动配对</button><button class="btn alt" data-nurclr="${i}" ${A||Bm?'':'disabled'}>清除</button><button class="btn" data-nurgo="${i}" ${bad?'disabled':''} title="${bad}">开始培育</button></div></div>`; };
  $('#main').innerHTML=`<section class="panel">${monBar()}<div class="card xhero xhs nuh"><div class="xart" style="background-image:url(${XART.nue})"></div><div class="xin"><h2 class="xt"><span class="xi">🥚</span>孵蛋培育</h2><div class="muted">同一系的一公一母，孵出第一形态的宝可梦。</div>${nurTabs()}</div></div>${(()=>{ const nd=N.slots.filter(x=>x&&x.ready<=now).length, nr=N.slots.filter(x=>x&&x.ready>now).length; const pl=nurPlan(), cost=pl.reduce((a,[,x])=>a+NUR_COST[nurRar(x)],0); return `<div class="nurbar"><span>培育栏 <b>${nurN()}</b>/${NUR_MAX} 已开放 · <b>${nr}</b> 个孵化中${nd?` · <b class="gold">${nd}</b> 个可以领取`:''}</span><span class="row" style="gap:8px"><button class="btn alt" data-nurone="1" ${pl.length?'':'disabled'} title="${pl.length?`把空着的培育栏都配好一对并开始（共 ${cost.toLocaleString()} 金币）`:'没有空着的培育栏，或找不到能配的一对'}">一键培育${pl.length?`（${pl.length} 栏 · ${coinIcon(13)} ${cost.toLocaleString()}）`:''}</button><button class="btn" data-nurall="1" ${nd?'':'disabled'}>一键领取${nd?`（${nd}）`:''}</button></span></div>`; })()}<div class="ncg">${Array.from({length:NUR_MAX},(_,i)=>i).sort((x,y)=>{ const d=k=>N.slots[k]&&N.slots[k].ready<=now&&k<nurN()?0:1; return d(x)-d(y)||x-y; }).map(slot).join('')}</div></section>`;   /* 孵好的排最前面（Kris 2026-12-23） */
  document.querySelectorAll('[data-nurinfo]').forEach(e=>e.onclick=()=>nurInfo(+e.dataset.nurinfo));
  document.querySelectorAll('[data-nureggp]').forEach(e=>e.onclick=()=>nurInfo(+e.dataset.nureggp,true));
  document.querySelectorAll('[data-nurall]').forEach(e=>e.onclick=()=>nurCollectAll());
  document.querySelectorAll('[data-nurone]').forEach(e=>e.onclick=()=>{ const pl=nurPlan(); if(!pl.length) return toast('没有能配的一对（要同一系的一公一母，且不在队伍 / 派遣中）'); let n=0, poor=0; pl.forEach(([i,a,b])=>{ if(S.coins<NUR_COST[nurRar(a)]){ poor++; return; } const t=window.toast; window.toast=()=>{}; try{ nurStart(i,a.uid,b.uid); }finally{ window.toast=t; } if(nurSt().slots[i]) n++; }); rNursery(); toast(n?`一键培育：${n} 个培育栏开始孵蛋${poor?`（金币不够，还有 ${poor} 栏没开始）`:''}`:'金币不够'); });
  document.querySelectorAll('[data-nurcancel]').forEach(e=>e.onclick=()=>nurCancel(+e.dataset.nurcancel));
  document.querySelectorAll('[data-nura]').forEach(e=>e.onclick=()=>{ const i=+e.dataset.nura; const can=ms.filter(x=>matches(x,i).length); monPop(can.concat(ms.filter(x=>!can.includes(x))),'选第一只（能配对的排在前面）',u=>{ const a=mon(u); N['pa'+i]=u||0; const b=a&&matches(a,i)[0]; N['pb'+i]=b?b.uid:0; rNursery(); },m=>matches(m,i).length?'':'暂时没有配对'); });   /* 选好第一只，第二只自动选一只能配的（可以再改） */
  document.querySelectorAll('[data-nurauto]').forEach(e=>e.onclick=()=>{ const i=e.dataset.nurauto, p=autoPair(+i); if(!p) return toast('没有能配的一对（要同一系的一公一母，且不在队伍 / 派遣中）'); N['pa'+i]=p.a.uid; N['pb'+i]=p.b.uid; rNursery(); });
  document.querySelectorAll('[data-nurclr]').forEach(e=>e.onclick=()=>{ const i=e.dataset.nurclr; N['pa'+i]=0; N['pb'+i]=0; rNursery(); });
  document.querySelectorAll('[data-nurb]').forEach(e=>e.onclick=()=>{ const i=+e.dataset.nurb, A=mon(+N['pa'+i]||0); if(!A) return; monPop(matches(A,i),'选第二只（能和 '+nameOf(A)+' 配的）',u=>{ N['pb'+i]=u||0; rNursery(); }); });
  document.querySelectorAll('[data-nurgo]').forEach(e=>e.onclick=()=>{ const i=+e.dataset.nurgo; nurStart(i,+N['pa'+i]||0,+N['pb'+i]||0); });
  document.querySelectorAll('[data-nurget]').forEach(e=>e.onclick=()=>nurCollect(+e.dataset.nurget));
  document.querySelectorAll('[data-nurfast]').forEach(e=>e.onclick=()=>{ const sl=nurSt().slots[+e.dataset.nurfast]; if(sl){ sl.ready=Date.now(); save(); rNursery(); } });
  document.querySelectorAll('[data-nurbuy]').forEach(e=>e.onclick=()=>{ const i=+e.dataset.nurbuy; if(i!==nurN()||i>=NUR_MAX) return; const pr=NUR_BUY[i-NUR_BASE]; if(!pay(pr)) return; N.bought=(N.bought||0)+1; toast(`扩充了培育栏 ${i+1}（金币 -${pr.toLocaleString()}）`); save(); rNursery(); });
  document.querySelectorAll('[data-nurup]').forEach(e=>e.onclick=()=>{ const i=+e.dataset.nurup, lv=nurLv(i); if(lv>=5) return; const pr=NUR_UP[lv+1]; if(!pay(pr)) return; N.lv[i]=lv+1; toast(`培育栏 ${i+1} 升到 Lv${lv+1}，孵出异色的几率 +${Math.round(NUR_SHINY[lv+1]*100)}%`); save(); rNursery(); });
}
/* ---------- 性格培育（Kris 2026-11-02）：培育中心的第二页。性格栏放「一只宝可梦 + 一个薄荷」，时间到了这只宝可梦的性格变成薄荷的性格。
   时间看宝可梦的稀有度：普通 12 小时、稀有 24、超稀有 36、神兽 / 幻兽 48；性格栏开始 1 个，最多 4 个，金币扩充；每个性格栏可以升到 Lv5，时间依次缩短 5% / 10% / 15% / 20% / 25% ---------- */
let NURPG='egg';
const NAT_H=[0,12,24,36,48], NAT_MAX=4, NAT_BASE=1, NAT_BUY=[20000,50000,100000], NAT_RED=[0,.05,.10,.15,.20,.25], NAT_UP=[0,10000,20000,30000,40000,50000], NAT_TN=['','普通','稀有','超稀有','传说'];
const natSt=()=>{ const N=nurSt(); N.nslots=N.nslots||[]; while(N.nslots.length<NAT_MAX) N.nslots.push(null); N.nlv=N.nlv||[]; return N; };
const natN=()=>NAT_BASE+Math.min(NAT_BUY.length,natSt().nbought||0), natLv=i=>natSt().nlv[i]||0;
const natTier=m=>SP[m.id][10]>=2?4:Math.min(3,SP[nurRoot(m)][3]||1), natMs=(m,i)=>Math.round(NAT_H[natTier(m)]*3600e3*(1-NAT_RED[natLv(i)]));
const natFree=m=>!isBusy(m)&&!inAnyTeam(m.uid), natHr=ms=>{ const h=ms/3600e3; return (Math.round(h*10)/10)+' 小时'; };
function natStart(i,ua,mk){ const N=natSt(), m=mon(ua); if(!m) return toast('先选一只宝可梦'); if(!MINTS[mk]||(S.items[mk]||0)<1) return toast('先选一个薄荷'); if(N.nslots[i]) return;
  if(!natFree(m)) return toast('这只在队伍里、派遣中或培育中，先换别的'); if(natOf(m)===MINTS[mk][0]) return toast('已经是这个性格了');
  const ms=natMs(m,i); S.items[mk]--; N.nslots[i]={m:m.uid,mint:mk,nat:MINTS[mk][0],start:Date.now(),ready:Date.now()+ms}; N['qa'+i]=0; N['qm'+i]='';
  toast(`开始性格培育：${natHr(ms)}后，${nameOf(m)} 的性格变成「${NATS[MINTS[mk][0]][0]}」`); save(); rNursery(); }
function natStop(i){ const N=natSt(), sl=N.nslots[i]; if(!sl||sl.ready<=Date.now()) return; if(!confirm('取消这次性格培育？薄荷会退还给你。')) return;
  S.items[sl.mint]=(S.items[sl.mint]||0)+1; N.nslots[i]=null; toast(`取消了性格栏 ${i+1} 的培育，${ITEMS[sl.mint][0]} 已退还`); save(); rNursery(); }
/* 选薄荷用弹窗：每个薄荷有图、数量和效果，点一个就选上（Kris 2026-11-02） */
function natPick(i){ const N=natSt(), all=Object.keys(MINTS).sort((a,b)=>((S.items[b]||0)>0)-((S.items[a]||0)>0)), own=all.filter(k=>(S.items[k]||0)>0), A=mon(+N['qa'+i]||0), cur=N['qm'+i]||'';   /* 全部 25 种都列出来：有库存的亮、没有的灰（Kris 2026-12-23） */
  const old=document.getElementById('natpop'); if(old) old.remove(); const e=document.createElement('div'); e.id='natpop'; e.className='plpop';
  const eff=k=>{ const n=NATS[MINTS[k][0]]; return n[1]?`${STN[n[1]]} +10%，${STN[n[2]]} −10%`:'没有加成，也没有减益'; };
  e.innerHTML=`<div class="plbox" role="dialog" aria-label="选薄荷"><div class="row" style="justify-content:space-between;margin-bottom:8px"><b>选一个性格薄荷</b><button class="btn alt" data-npx="1">关闭</button></div>${A?`<div class="muted" style="margin-bottom:8px">${nameOf(A)} 现在的性格：${NATS[natOf(A)][0]}（${eff('mt_'+natOf(A))}）</div>`:''}<div class="muted" style="margin-bottom:8px">有库存 <b>${own.length}</b> / ${all.length} 种${own.length?'':'（珍宝阁「常驻 · 道具」可以抽薄荷）'}</div><div class="list" style="max-height:60vh;overflow:auto">${all.map(k=>{ const n=S.items[k]||0, same=A&&natOf(A)===MINTS[k][0]; return `<div class="item" style="${same||!n?'opacity:.5':''}${cur===k?';outline:2px solid var(--leaf)':''}"><div class="l">${iImg(k,40)}<div style="min-width:0"><b>${ITEMS[k][0]} <span class="${n?'':'muted'}">×${n}</span></b><div class="muted">性格「${NATS[MINTS[k][0]][0]}」：${eff(k)}</div></div></div><button class="btn" data-npk="${k}" ${same||!n?'disabled':''}>${!n?'没有':same?'已经是这个性格':cur===k?'已选':'选这个'}</button></div>`; }).join('')}</div></div>`;
  document.body.appendChild(e); const close=()=>{ e.remove(); document.removeEventListener('keydown',esc); }, esc=ev=>{ if(ev.key==='Escape') close(); }; document.addEventListener('keydown',esc);
  e.onclick=ev=>{ if(ev.target===e||ev.target.closest('[data-npx]')) return close(); const b=ev.target.closest('[data-npk]'); if(b){ N['qm'+i]=b.dataset.npk; close(); rNursery(); } }; }
function natCollect(i){ const N=natSt(), sl=N.nslots[i]; if(!sl||sl.ready>Date.now()) return; const m=mon(sl.m); N.nslots[i]=null; if(m){ const on=natOf(m), sv=[4,5,6,8,9,7].map(k=>k===4?maxhp(m):stat(m,k)); m.nat=sl.nat; save(); const sn=[4,5,6,8,9,7].map(k=>k===4?maxhp(m):stat(m,k)), nn=natOf(m);   /* 领取后弹出宝可梦信息和性格的变化（Kris 2026-11-03） */
    const row=([4,5,6,8,9,7]).map((k,j)=>`<div class="row" style="justify-content:space-between;gap:16px"><span class="muted">${STN[k]}</span><span>${sv[j]}${sn[j]!==sv[j]?` → <b style="color:${sn[j]>sv[j]?'#2f9e44':'#d8473a'}">${sn[j]}</b>`:''}</span></div>`).join('');
    $('#battle').innerHTML=`<div style="text-align:center;display:flex;flex-direction:column;gap:10px;align-items:center" role="dialog" aria-label="性格培育完成"><div style="font:18px var(--pix)">性格培育完成！</div><img src="${spm(m)}" alt="" style="width:120px;height:120px;image-rendering:pixelated"><div><b>${nameOf(m)}</b> ${gTag(m)} ${shTag(m.shiny)} <span class="muted">Lv${m.lv} · ${typeStr(m.id)}系</span></div><div>性格：<span class="muted">${NATS[on][0]}</span> → <b>${NATS[nn][0]}</b></div><div class="muted">${natLabel(m)}</div><div style="min-width:200px;text-align:left">${row}</div><button class="btn" data-m="nurok">好的</button></div>`; $('#modal').hidden=false; } else save(); rNursery(); }
/* 孵蛋 / 性格 / 经验三页的切换按钮：放在标题框里，说明下面（Kris 2026-11-19） */
/* 分页按钮带状态（Kris 2026-12-23）：几个进行中、几个可以领取（金色 + 小圆点） */
function nurStat(){ const now=Date.now(), N=natSt(), e=N.slots.slice(0,nurN()), n=N.nslots.slice(0,natN()), F=N.xp, xd=F&&F.start+F.hrs*3600e3<=now;
  return {egg:{run:e.filter(x=>x&&x.ready>now).length,done:e.filter(x=>x&&x.ready<=now).length,tot:nurN()},nat:{run:n.filter(x=>x&&x.ready>now).length,done:n.filter(x=>x&&x.ready<=now).length,tot:natN()},xp:{run:F&&!xd?F.mons.length:0,done:xd?1:0,lock:typeof tcStars==='function'&&tcStars().n<1}}; }
const nurTabs=()=>{ const st=nurStat(), sub=(o,unit)=>o.lock?'<small>训练家 1 星开放</small>':o.done?`<small class="done">${unit==='xp'?'训练完成，可以领取':`${o.done} 个可以领取`}</small>`:o.run?`<small>${unit==='xp'?`${o.run}/${XPN_MAX} 训练中`:`${o.run}/${o.tot} 进行中`}</small>`:'<small>空闲</small>', b=(k,nm,unit)=>`<button class="btn nurtab ${NURPG===k?'':'alt'}" data-nurpg="${k}"><b>${nm}${st[k].lock?' 🔒':''}</b>${sub(st[k],unit)}${st[k].done?'<i class="ndot" aria-label="有完成的"></i>':''}</button>`;
  return `<div class="nurtabs">${b('egg','孵蛋培育')}${b('nat','性格培育')}${b('xp','经验培育','xp')}</div>`; };
document.addEventListener('click',e=>{ const b=e.target.closest('[data-nurpg]'); if(b){ NURPG=b.dataset.nurpg; rNursery(); } const g=e.target.closest('[data-gonat]'); if(g){ NURPG='nat'; go('nursery'); } });
function rNature(){
  const N=natSt(), now=Date.now(), ms=S.mons.filter(natFree).sort((a,b)=>natTier(a)-natTier(b)||b.lv-a.lv), own=Object.keys(MINTS).filter(k=>(S.items[k]||0)>0);
  /* 性格栏改成两栏的卡片（Kris 2026-12-23）：大图宝可梦 → 薄荷 → 现在的性格 → 目标性格（哪项能力 ↑↓）→ 进度和倒数 */
  const eff=n=>{ const x=NATS[n]; return x[1]?`<span class="ntup2">${STN[x[1]]}↑</span><span class="ntdn2">${STN[x[2]]}↓</span>`:'<span class="muted">没有升降</span>'; };
  const natBox=(lab,n,cls)=>`<div class="ntnb ${cls||''}"><small>${lab}</small><b>${n==null?'—':NATS[n][0]}</b><span>${n==null?'':eff(n)}</span></div>`;
  const lvRow=(i,m)=>{ const lv=natLv(i); const save=m&&lv<5?natHr(Math.round(NAT_H[natTier(m)]*3600e3*(NAT_RED[lv+1]-NAT_RED[lv]))):''; return `<div class="ntlv"><span class="ntb y">Lv${lv}/5${lv?` · 时间 −${Math.round(NAT_RED[lv]*100)}%`:''}</span>${lv<5?`<button class="ntup" data-natup="${i}" ${S.coins>=NAT_UP[lv+1]?'':'disabled'} title="升到 Lv${lv+1}：时间缩短 ${Math.round(NAT_RED[lv+1]*100)}%">升级 ${coinIcon(13)} ${NAT_UP[lv+1].toLocaleString()}<em>→ −${Math.round(NAT_RED[lv+1]*100)}%${save?`（这只省 ${save}）`:''}</em></button>`:'<span class="ntb g">已满级</span>'}</div>`; };
  const head=(i,pill,cls)=>`<div class="nth"><span class="ntk">${iImg('ball',20)}</span><b>性格栏 ${i+1}</b><span class="ncpill nst ${cls}">${pill}</span></div>`;
  const big=(m,da,lk)=>{ const inner=lk?'<i>🔒</i>':m?`<img src="${spm(m)}" alt=""><span class="ntbn"><b>${nameOf(m)}</b> ${gSym(gOf(m))}</span><small>Lv${m.lv} · ${typeStr(m.id)}</small>`:'<i>＋</i><small>选宝可梦</small>'; return da?`<button class="ntbig${m?'':' empty'}" ${da}>${inner}</button>`:`<div class="ntbig">${inner}</div>`; };
  const mintBtn=(k,da,dis,lab)=>{ const inner=k?`${iImg(k,34)}<span><b>${ITEMS[k][0]}</b><small>${da?`库存 ×${S.items[k]||0} · 点一下更换`:'已放入'}</small></span>`:`<span class="ntmq">${iImg('mt_0',30)}</span><span><b>${lab||'选薄荷'}</b><small>${own.length} 种有库存</small></span>`; return da?`<button class="ntmb${k?'':' empty'}" ${da} ${dis?'disabled':''}>${inner}</button>`:`<div class="ntmb">${inner}</div>`; };
  const slot=i=>{ const sl=N.nslots[i];
    if(i>=natN()){ const k=i-NAT_BASE, next=i===natN(); return `<div class="ntc lock${next?'':' dim'}">${head(i,'未开放','lock')}<div class="ntlk">${big(null,'',1)}<div class="muted">${next?'用金币扩充一个性格栏':'先买前一个性格栏'}</div><button class="btn" data-natbuy="${i}" ${next&&S.coins>=NAT_BUY[k]?'':'disabled'}>${coinIcon(14)} ${NAT_BUY[k].toLocaleString()} 购买</button></div></div>`; }
    if(sl){ const m=mon(sl.m), done=sl.ready<=now, pct=Math.min(100,Math.round(100*(now-sl.start)/Math.max(1,sl.ready-sl.start)));
      return `<div class="ntc ${done?'isdone':'isrun'}">${head(i,done?'已完成':'培育中',done?'done':'run')}<div class="ntbody">${big(m)}<div class="ntside">${mintBtn(sl.mint)}<div class="ntnat2">${natBox('现在的性格',m?natOf(m):null)}<span class="ntarr">→</span>${natBox('目标性格',sl.nat,'tg')}</div></div></div>
        ${nprog(pct,done?'培育完成，可以领取了':'剩余 '+hms(sl.ready-now),i,done,sl,'培育进度')}${lvRow(i,null)}
        <div class="ntbtn">${done?`<button class="btn" data-natget="${i}">领取</button>`:''}${done||!TEST||window.__POKEFARM_SYNC?'':`<button class="btn alt" data-natfast="${i}" title="开发者模式：立刻完成这次性格培育">快速培育</button>`}${done?'':`<button class="btn alt" data-natstop="${i}" title="取消培育，薄荷退还">取消培育</button>`}</div></div>`; }
    const pa=+(N['qa'+i]||0), pm=N['qm'+i]||'', A=mon(pa)&&natFree(mon(pa))?mon(pa):null, mk=A&&MINTS[pm]&&(S.items[pm]||0)>0&&natOf(A)!==MINTS[pm][0]?pm:'';
    const bad=!A?'先选一只宝可梦':!mk?(pm&&A&&MINTS[pm]&&natOf(A)===MINTS[pm][0]?'已经是这个性格了':'先选一个薄荷'):'';
    return `<div class="ntc isidle">${head(i,A&&mk?'可以开始':'空闲','idle')}<div class="ntbody">${big(A,`data-natmon="${i}"`)}<div class="ntside">${mintBtn(MINTS[pm]&&pm?pm:'',`data-natpick="${i}"`,false,own.length?'选薄荷':'没有薄荷')}<div class="ntnat2">${natBox('现在的性格',A?natOf(A):null)}<span class="ntarr">→</span>${natBox('目标性格',MINTS[pm]&&pm?MINTS[pm][0]:null,'tg')}</div></div></div>
      <div class="nprog idle"><div class="nprt"><b>培育时间</b><span>${A?natHr(natMs(A,i)):'—'}</span></div><div class="nprb"><i style="width:0%"></i></div><div class="nprc">${A?`${NAT_TN[natTier(A)]} ${NAT_H[natTier(A)]} 小时${natLv(i)?`，性格栏 Lv${natLv(i)} 缩短 ${Math.round(NAT_RED[natLv(i)]*100)}%`:''}`:'选好宝可梦就会显示要多久'}</div></div>${lvRow(i,A)}
      <div class="ntbtn"><button class="btn alt" data-natclr="${i}" ${A||pm?'':'disabled'} title="清除已选的宝可梦和薄荷">清除</button><button class="btn" data-natgo="${i}" ${bad?'disabled':''} title="${bad}">开始培育</button></div></div>`; };
  $('#main').innerHTML=`<section class="panel">${monBar()}<div class="card xhero xhs nuh"><div class="xart" style="background-image:url(${XART.nun})"></div><div class="xin"><h2 class="xt"><span class="xi">🍃</span>性格培育</h2><div class="muted">用性格薄荷改变宝可梦的性格。</div>${nurTabs()}</div></div>${(()=>{ const nd=N.nslots.filter(x=>x&&x.ready<=now).length, nr=N.nslots.filter(x=>x&&x.ready>now).length; return `<div class="nurbar"><span>性格栏 <b>${natN()}</b>/${NAT_MAX} 已开放 · <b>${nr}</b> 个培育中${nd?` · <b class="gold">${nd}</b> 个可以领取`:''} · 薄荷 <b>${own.length}</b>/${Object.keys(MINTS).length} 种</span></div>`; })()}<div class="ntg">${Array.from({length:NAT_MAX},(_,i)=>i).sort((x,y)=>{ const d=k=>N.nslots[k]&&N.nslots[k].ready<=now&&k<natN()?0:1; return d(x)-d(y)||x-y; }).map(slot).join('')}</div></section>`;
  document.querySelectorAll('[data-natmon]').forEach(e=>e.onclick=()=>{ const i=+e.dataset.natmon; monPop(ms,`放进性格栏 ${i+1} 的宝可梦`,u=>{ N['qa'+i]=+u||0; const pm=N['qm'+i], m=mon(+u); if(m&&pm&&MINTS[pm]&&natOf(m)===MINTS[pm][0]) N['qm'+i]=''; rNursery(); },m=>`性格 ${NATS[natOf(m)][0]} · ${NAT_TN[natTier(m)]} ${natHr(natMs(m,i))}`); });

  document.querySelectorAll('[data-natclr]').forEach(e=>e.onclick=()=>{ const i=e.dataset.natclr; N['qa'+i]=0; N['qm'+i]=''; rNursery(); });
  document.querySelectorAll('[data-natgo]').forEach(e=>e.onclick=()=>{ const i=+e.dataset.natgo; natStart(i,+N['qa'+i]||0,N['qm'+i]||''); });
  document.querySelectorAll('[data-natpick]').forEach(e=>e.onclick=()=>natPick(+e.dataset.natpick));
  document.querySelectorAll('[data-natstop]').forEach(e=>e.onclick=()=>natStop(+e.dataset.natstop));
  document.querySelectorAll('[data-natget]').forEach(e=>e.onclick=()=>natCollect(+e.dataset.natget));
  document.querySelectorAll('[data-natfast]').forEach(e=>e.onclick=()=>{ const sl=natSt().nslots[+e.dataset.natfast]; if(sl){ sl.ready=Date.now(); save(); rNursery(); } });   /* 开发者模式：快速培育（Kris 2026-11-03） */
  document.querySelectorAll('[data-natbuy]').forEach(e=>e.onclick=()=>{ const i=+e.dataset.natbuy; if(i!==natN()||i>=NAT_MAX) return; const pr=NAT_BUY[i-NAT_BASE]; if(!pay(pr)) return; N.nbought=(N.nbought||0)+1; toast(`扩充了性格栏 ${i+1}（金币 -${pr.toLocaleString()}）`); save(); rNursery(); });
  document.querySelectorAll('[data-natup]').forEach(e=>e.onclick=()=>{ const i=+e.dataset.natup, lv=natLv(i); if(lv>=5) return; const pr=NAT_UP[lv+1]; if(!pay(pr)) return; N.nlv[i]=lv+1; toast(`性格栏 ${i+1} 升到 Lv${lv+1}，培育时间缩短 ${Math.round(NAT_RED[lv+1]*100)}%`); save(); rNursery(); });
}
/* 培育完成提醒（Kris 2026-12-23）：在哪一页都会提示；打开游戏时已经完成的合成一句 */
const NUR_SEEN=new Set(); let NUR_SEEN0=false;
function nurNotify(){ try{ if(!S||!S.nur) { NUR_SEEN0=true; return; } const now=Date.now(), N=natSt(), L=[];
  N.slots.forEach((x,i)=>{ if(x&&x.ready<=now) L.push(['e'+i+':'+x.ready,`培育栏 ${i+1} 的 ${SP[x.root][0]} 的蛋孵好了`]); });
  N.nslots.forEach((x,i)=>{ if(x&&x.ready<=now){ const m=mon(x.m); L.push(['n'+i+':'+x.ready,`性格栏 ${i+1}${m?` 的 ${nameOf(m)}`:''} 性格培育完成了`]); } });
  const F=N.xp; if(F&&F.start+F.hrs*3600e3<=now) L.push(['x:'+F.start,'经验培育完成了']);
  const fresh=L.filter(([k])=>!NUR_SEEN.has(k)); fresh.forEach(([k])=>NUR_SEEN.add(k)); if(!fresh.length){ NUR_SEEN0=true; return; }
  const msg=!NUR_SEEN0?`培育中心有 ${fresh.length} 项完成了，可以去领取`:fresh.length>1?`培育中心：${fresh.length} 项完成了`:`培育中心：${fresh[0][1]}！`; NUR_SEEN0=true; toast(msg); }catch(e){} }
setTimeout(nurNotify,4000); setInterval(nurNotify,10000);
setInterval(()=>{ if(tab!=='nursery') return; const now=Date.now(); let re=false; document.querySelectorAll('[data-nl]').forEach(e=>{ const r=+e.dataset.nl, st=+e.dataset.ns, l=r-now; if(l<=0){ re=true; return; } const pc=Math.min(100,Math.round(100*(now-st)/Math.max(1,r-st))); e.textContent='剩余 '+hms(l); const b=document.querySelector(`[data-nbar="${e.dataset.ni}"]`); if(b) b.style.width=pc+'%'; const p2=document.querySelector(`[data-npct="${e.dataset.ni}"]`); if(p2) p2.textContent=pc+'%'; }); if(re) rNursery(); },1000);
/* 进化后可以学新形态的招式（Kris 2026-10-29）：进化时学会的（Lv0），和等级不高于现在等级、还不会的招式，都照升级时的规则来：有空格直接学会（关掉进化画面后弹「学会了」），满了只记进「想学会」，不弹窗问（2026-12-25） */
let evoLearnUid=null;
function evolve(m,to){
  const e=(EVO[m.id]||[]).find(x=>x.to===to); if(!e||!evoOK(m,e)) return;
  if(evoStars(e)) S.stars-=evoStars(e);
  if(e.k==='item') S.items['i'+e.item]--; else if(e.k==='trade') S.items.link--;
  const from=m.id; m.id=to; if(to===10191&&m.mv) m.mv=m.mv.map(x=>x===817?818:x);   /* 连击流：暗冥强击换成水流连打 */ checkLearn(m,-1); evoLearnUid=(m.lnew&&m.lnew.length)||(m.pf&&m.pf.length)?m.uid:null; { const r=GR[to]; if(r===0) m.g='M'; else if(r===8) m.g='F'; else if(r<0) m.g='N'; } B=null; $('#battle').innerHTML=`<div style="text-align:center;display:flex;flex-direction:column;gap:12px;align-items:center"><div style="font:18px var(--pix)">咦？${SP[from][0]} 的样子……</div><div class="row" style="justify-content:center;gap:18px"><img src="${spf(from,m.shiny)}" alt="" style="width:112px;height:112px;image-rendering:pixelated;filter:brightness(.6)"><span style="font:28px var(--pix)">→</span><img src="${spf(to,m.shiny)}" alt="" style="width:144px;height:144px;image-rendering:pixelated"></div><div><b>${SP[from][0]}</b> 进化成了 <b>${SP[to][0]}</b>！</div><div class="muted">HP ${maxhp(m)} · 攻 ${stat(m,5)} · 防 ${stat(m,6)} · 特攻 ${stat(m,8)} · 特防 ${stat(m,9)} · 速 ${stat(m,7)}</div><button class="btn" data-m="evoclose">太棒了</button></div>`;
  $('#modal').hidden=false; save();
}
/* ---------- starter pick ---------- */
/* 宝可梦中心的乔伊小姐：火红叶绿原版的人物图（pret/pokefirered），治疗完会鞠躬（Kris 2026-12-26） */
const JOY_IMG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAUCAYAAACEYr13AAABzElEQVR4XpVUIXDCQBC871QQV0kdSFLXqqYqSKaKOOqKRBJUIoMila0LCnCgOkhQBEcdka1E4opLZ4/+z3+gojuT+c/f7v7d/SeiuxrROZTDWa6v76KmOMe7LC5KYaNWM0LzX8OikWEAMYT7pxbZjm0Y7NMtXY0nbKSbXJzN/x9QGcjdbeeetuMJpdQybLA7YoCehVGCJEgTHXpsnmUq9GcJIEGERxcUwQalMOHmScTJkDyvyqM+lwAXGrwbJWzTNe/WCetklSvku64SdWpViqPhyfFyBoeoLW7e+izGzoC4eVRiOUcMHHChAYENcAL56J16yxmLdtknBa5L37svfjDHGgAOuPLCiYHbzP32MwdRLwgQtL1bo1/JdEP95ZIGbpN0PvcAtaPbaM7SalHQdagfTQ2DIPTow7qmRuVYIjTcRFxLec/5uKwSByB43Rw9Oloy8kgxQss9YJMso9nhQEEQqN0h3M+PmSAjxMCRYtVEaYLRcWyKFgtlgl5AjDXEdC6XYBRKRGm6VSZhvc5hiGWsCFH8oaT+JI/jgdpNAsa+3yMnbhk/lpNvYb2eU7I4UDvakBCCH8yxhlgRJyV0VyPx8nDH9xxzjMV3HT+tJPPtlgwiWAAAAABJRU5ErkJggg==', JOY_BOW='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAUCAYAAACEYr13AAABnElEQVR4XqVUIVQCQRCd8xmgYaNiAxrNuwTRyJl4NhvaznZESEBDGyYgCclHE9MtzcbRtBJNSjvf32PWvbv1GfzvLczOzP87M2/3LC+Y0H9w/Bu52FlEemzXbVqm3IwAE8/LZarYZ5ITijUtD4JpIUtvAWSdmIYU2m4TIsYWRKlEtl1J8IUIqSDWGdEj9vDpfwEV6vPJVIC+w+mMBLUSWoXpLI6lqjC2wCI6eKBpyBZQkuuWZGwwfpD/GBZIWLD1GHK5DWMFEEESi+l2Bv16M9q0fVyaCPbn80jaWNHmSS7eI4Yc7MGBbeEHkwWq9z16G3nqkGI5bmu3fVe+05shbdq+avMIN4t77NebMmE8f1VEJsOHGHJ4RuCqm8hDecnn6NGzqdedJ9r1Oy5dDAXVv/ax+OFtqCHCIW5n0Uk+JxNAuIsLoevaj9Zivyd70FIPS91Ehu/76nQQP5ZxJagIsTQyAkB3tVIiV25N2vCZYH5MIpSETqOhBOEzIfGcgaFzGQXBxpjsOFXygkniw5KpAAmOU5VfI06GqL7X8Q2RQdfJnkIPdAAAAABJRU5ErkJggg==';
const OAK_IMG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAA/CAYAAACSLYpOAAAF00lEQVR4Xr2aP1DcRhTG33lcpLRTkS7nTrgCV3eukvKS6txBKu4qoDuoMBWmAnWGClMBXa5K1GVScVSByqjzpTOVoUynzLfSE0+rlbRaafjN3ByshPbb92/f7UHUEicnKxFeLT0updPGAyHM63rqUeE8TB85n/+Xe/z+/rTWnLVu1oEwFtHtfkcsUsck2lZoI4GXf+0ZXQpBulgpEmBhNiKfN3FxlRBdlAuNBMbuja0FMaOfJ9TvDpSO2TxQ78OFPr1c7NH97VUco+EthS8fVEgMh71oOr0q9eIzl1UBxB8m4cSAEAkEszgAkcDzFmtN6SxwPL7oBMG8cDJYk0WZKEoonUYuTtwTDQZdGp+eE9E5TXpL1H83yswz+/0T+Vc3agzXveW4JNngbEEGIq+nD3Sytkqe94MS8m5rM72OnzGGa/E9i+QfBUTXX230NbOgBO788MsGdTod+vbHx/QSRH3/6yZFUUT3fx6l4xDqPdxVimxsQbD604/pRGc7Z5nYg3CMSRASYPBi4WkEpsyvaXWUjy81Nr9+tN79C/Xz2+3jpxH4dvu4w3XOhvO//1VuJ6reyVpxMUABluiCkcnafVbbrNVNtlwerEcoMSwGluIY5QJtazmmVYFgfTBQDcSH9XjLYxJhNJlM1JDv+1ZzNyrUkoOTs2jQ69PNxYw8z6P3x7up9WBJzuSllT6dnqpyg4VUimwsEMIw29ZolW5v50ocw+Wnv7SihmY3F0rg2toGLXhLdBfeRL7v41KhUGeBUhjD1gvDMBU3f8g2ERIITdxdaE2nLIY4WIytBmA9WIgtBeBaHgPdYWzJ4GpGCAcAkQcnqpAbm18ngXdhvPGDxcUuHX46V+8A1oNLIQ7veLFIiJLiWCwWiq3QJNJJIOIHFgMQhwnAxkG8B3Mc4h2v0cpeTiQvTsIZLnESyEAku0qHE4Nh9wK2pM7h4WHOirUFTiYTVU7YPexaRlpPB/fq90vYK61ZUAdZbAPikMNCJ0mYlLTMYJvCKDb+skkQfyZMq5foghC7JuCdbVHElUDeQ9XPRJFogzJidfcCCCtzmw7ul2J5YUULVDGIkrCxuas6EGzq6IgvD9ZxCVZVloU4LqwMJoK76qDfj8VJcfhdulkJPA4Co1ujL/+oF0TCtXh4HWvZws/lZydJqAyTcTHaJG6LZNsEOHMRO7K0yN3EBAo3WKblnHtteC57OLgaJTfu4wI6+rhHnVdvMs8x1TC5O7AgEzYeYHfDzdvj3+gZshbxB1EQxO/oRCDOVN3bRCaJjEV2sx57mQ2bxenJwRaT8Xj+3lw2mK/duCVjpBh9f2Zev36Va7ekYO7VFCwSf8RZ5lJi6lLWD6Zi0VT6vurZAMZTS7MluGORe7Bste7C+8J920RSjjqVLXcB0efPXzKXYFlQND4c9mhvzxwGJhcnz3MTaCraFxdbSmAYZs9ccCbD40UCAYvEO7KXPwaUubiUosAGEAWhLE5StPNA1PbjjalnnQRywlSJLMLUQybiciFXux/kD0tV6K52pbZA+XmkTfQ+kKktsAqOv7ZoVSAfqoPpND7VtyXJ3BytCgQQyQeUElNG29CKwKLSwYkC0dK6OmVNb22BOJVClddLjEkA3Gwax9/yCxR9dAVOdbDqoRJ8lyJdbhLD26QJV4GwYoT9lTHFnd5Y7O4+tlucROIZuSLdyIIAgQ8Xmr4XZiCExfP9ygPJST8oy/jaMchg5UWBPx6rU66cRXB/2ddnJpwF1iDznV7dcvMUAjMurGvFVgRaNAapFU3xKpNNpxWBNshE0N2cJEx7J6xJ5nWQDLCIbVxJ69kmSxMLRjs7w9R4mBACijLYFddCrciWmbjNtwVWx4LK9mjQxILKarauQl3c35/a6k9xtWB8JNeLDzP9IP5G3SYW2crc2OJsqezvjPtfBdH6IPs9HDgO4n9DMe0gArWw5OwxpejAtOphZaiJINRSGGNcnFhgzmAuFmxK0X/IGbX8D2D33WFmtOjRAAAAAElFTkSuQmCC';   /* 大木博士（FireRed 立绘） */
const REGIONS=['关都','城都','丰缘','神奥','合众','卡洛斯','阿罗拉','伽勒尔','帕底亚'];
const STARTER_ALL=[...STARTERS,25,133];
let stId=null;
let stGen=0, stSel=null, stFade=0;   /* 选初始宝可梦页：现在看的世代（0–8，9 = 特别的搭档）、选中的那只、切换世代时要不要淡入 */
const stGenIds=g=>g===9?[25,133]:STARTERS.slice(g*3,g*3+3);
const stTys=(id,big)=>[SP[id][2],SP[id][8]].filter(Boolean).map(t=>`<span class="stty${big?' big':''}" style="--c:${TYC[t]||'#888'}">${tyIcon(t,big?16:14)}${t}</span>`).join('');

});
