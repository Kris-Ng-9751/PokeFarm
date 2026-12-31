/* 我的宝可梦牧场 · 获得奖励、抽道具、开宝箱等弹窗
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('24-popups#1',function(){
function npcAv(o){ if(o.hero&&TCIMG[o.hero]) return avImg(TCIMG[o.hero]); const t=(o.n.match(/（(.+)）/)||[])[1];
  if(PLAYER_AV[o.n]) return avImg(TCIMG[PLAYER_AV[o.n]]);
  if(o.n.includes('&')){ const ks=Object.keys(NPCIMG); let h=0; for(const c of o.n) h=(h*31+c.charCodeAt(0))%9973; return `<span class="row" style="gap:0;flex:none">${avImg(NPCIMG[ks[h%ks.length]],56)}${avImg(NPCIMG[ks[(h*7+3)%ks.length]],56)}</span>`; }
  return avImg(NPCIMG[NPC_AV[t]]||NPCIMG.acetrainer); }

function monPop(items,title,cb,note,opt){ const pop=$('#mpick'); let q='',ty='',rr='',comp=false; const cs=new Set(); const MX=opt&&opt.multi, sel=(opt&&opt.pre||[]).slice(0,MX||0);   /* opt.multi = 最多选几只：批量选择（Kris 2026-11-06） */
  /* 选宝可梦弹窗（Kris 2026-11-02 改）：搜索框只建一次，输入法（拼音 / 注音）打字时不重画，不然候选字会被打断、搜不了；分类除了属性，还能按 雄性 / 雌性 / 无性别 / 最爱 / 异色 筛；note(m) 可以给每只加一行小字 */
  /* 筛选可以多选（Kris 2026-11-25）：性别三个里选几个算「其中之一」，其他标签一起选就要同时符合；另外加了 可进化 / 重复 / 神兽 / 幻兽 和稀有度 */
  const CATS=[['','全部'],['M','♂ 雄性'],['F','♀ 雌性'],['N','无性别'],['fav','最爱'],['sh','异色'],['evo','可进化'],['dup','重复'],['leg','传说']], GEN=['M','F','N'];
  const CTEST={fav:m=>!!m.fav,sh:m=>!!m.shiny,evo:m=>canEvo(m),dup:m=>isDup(m),leg:m=>SP[m.id][10]>=2};
  const ok=m=>{ const s=SP[m.id]; if(q){ const k=q.toLowerCase(); if(!(s[0].toLowerCase().includes(k)||String(m.id)===q)) return false; }
    if(ty&&s[2]!==ty&&s[8]!==ty) return false; if(rr&&String(s[3])!==rr) return false;
    const gs=GEN.filter(g=>cs.has(g)); if(gs.length&&!gs.includes(gOf(m))) return false;
    for(const k of cs) if(CTEST[k]&&!CTEST[k](m)) return false; return true; };
  /* 只更新「已选 x / N」和每张卡片的选中样子，不重画整个格子（Kris 2026-12-26：点一只就整个列表重画、图片闪） */
  const mark=()=>{ if(!MX) return; const n=$('#mpsel'); if(n) n.textContent=`已选 ${sel.length} / ${MX}`; const ok=$('#mpok'); if(ok) ok.disabled=!sel.length; document.querySelectorAll('#mpg [data-mpf]').forEach(b=>b.classList.toggle('on',sel.includes(+b.dataset.mpf))); };
  const grid=()=>{ const L=items.filter(ok); $('#mpn').textContent=L.length+' 只';
    mark();
    $('#mpg').innerHTML=L.map(m=>`<button class="mpm${MX&&sel.includes(m.uid)?' on':''}" data-mpf="${m.uid}" title="${SP[m.id][0]} Lv${m.lv}"><img src="${spfM(m,m.shiny)}" alt=""><b>${SP[m.id][0]} ${gSym(gOf(m))}</b><small>Lv${m.lv}${m.shiny?' · 异色':''}${m.fav?' · 最爱':''}</small><small class="muted">${typeStr(m.id)}${isBusy(m)?' · 派遣中':''}</small>${note&&note(m)?`<small class="muted mpnote">${note(m)}</small>`:''}</button>`).join('')||'<div class="muted">没有可选的宝可梦</div>'; };
  pop.innerHTML=`<div class="mpc"><div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">${title}</b><div class="row" style="gap:6px">${MX?'<button class="btn" id="mpok" disabled>确定</button>':''}<button class="btn alt" data-mpx="1">关闭</button></div></div>${MX?`<div class="row" style="margin-top:8px;gap:6px;flex-wrap:wrap;align-items:center"><b id="mpsel">已选 0 / ${MX}</b><span class="muted">点宝可梦选上 / 取消</span><button class="btn alt" id="mpall">选满（按现在的筛选，从上往下）</button><button class="btn alt" id="mpclr">清空</button></div>`:''}<div class="row" style="margin:8px 0;gap:6px;flex-wrap:wrap"><input id="mpq" placeholder="搜索名字或编号" autocomplete="off" style="padding:6px 10px;border:1px solid var(--line);border-radius:6px;font:inherit;width:180px"><select id="mpt" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit"><option value="">全部属性</option>${TYPES.map(t=>`<option>${t}</option>`).join('')}</select><select id="mpr" aria-label="稀有度" style="padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit"><option value="">全部稀有度</option>${RARN.slice(1).map((n,i)=>`<option value="${i+1}">${n}</option>`).join('')}</select><span class="muted" id="mpn"></span></div><div class="row" id="mpc" style="margin-bottom:8px;gap:6px;flex-wrap:wrap">${CATS.map(([k,n])=>`<button class="btn ${k===''?'':'alt'}" data-mpcat="${k}" aria-pressed="${k===''}">${n}</button>`).join('')}</div><div class="mpg" id="mpg"></div></div>`;
  const qi=$('#mpq'); qi.addEventListener('compositionstart',()=>{ comp=true; }); qi.addEventListener('compositionend',e=>{ comp=false; q=e.target.value.trim(); grid(); });
  qi.addEventListener('input',e=>{ if(comp||e.isComposing) return; q=e.target.value.trim(); grid(); });
  $('#mpt').onchange=e=>{ ty=e.target.value; grid(); };
  $('#mpr').onchange=e=>{ rr=e.target.value; grid(); };
  $('#mpc').onclick=e=>{ const b=e.target.closest('[data-mpcat]'); if(!b) return; const k=b.dataset.mpcat; if(!k) cs.clear(); else if(cs.has(k)) cs.delete(k); else cs.add(k);
    document.querySelectorAll('#mpc [data-mpcat]').forEach(x=>{ const on=x.dataset.mpcat?cs.has(x.dataset.mpcat):!cs.size; x.classList.toggle('alt',!on); x.setAttribute('aria-pressed',on); }); grid(); };
  pop._fn=u=>{ if(MX){ const i=sel.indexOf(u); if(i>=0) sel.splice(i,1); else if(sel.length<MX) sel.push(u); else return toast(`最多选 ${MX} 只`); return mark(); } pop.hidden=true; pop._fn=null; cb(u); }; pop.hidden=false; grid(); qi.focus();
  if(MX){ $('#mpok').onclick=()=>{ if(!sel.length) return; pop.hidden=true; pop._fn=null; cb(sel.slice()); }; $('#mpall').onclick=()=>{ items.filter(ok).forEach(m=>{ if(sel.length<MX&&!sel.includes(m.uid)) sel.push(m.uid); }); mark(); }; $('#mpclr').onclick=()=>{ sel.length=0; mark(); }; } }
document.addEventListener('click',e=>{ const pop=$('#mpick'); if(!pop||pop.hidden||!pop._fn) return; const b=e.target.closest('[data-mpf]'); if(b&&pop.contains(b)) pop._fn(+b.dataset.mpf); });

/* 领取奖励弹窗（Kris 2026-10-27）：领奖励时弹窗显示合计（带图画），明细折叠起来，有「确认」和「关闭」两个按钮，不再刷屏：give() 发出去的奖励在 rwRun 里累加 */
let RWACC=null, RWPICS=null;
{ const g0=give; give=function(r){ const o=g0.apply(this,arguments); if(RWACC) RWACC.push(r); return o; }; }
const rwMon=(id,shiny)=>{ if(RWPICS) RWPICS.push([id,!!shiny]); };   /* 复原 / 得到的宝可梦也画出来 */
const rwArt=`<svg viewBox="0 0 96 76" width="108" height="86" aria-hidden="true"><g class="rwsp"><path d="M12 14l2.5 5.5L20 22l-5.5 2.5L12 30l-2.5-5.5L4 22l5.5-2.5z" fill="#f2b632"/><path d="M84 10l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#f2b632"/><path d="M78 40l1.6 3.6 3.6 1.6-3.6 1.6L78 50.4l-1.6-3.6-3.6-1.6 3.6-1.6z" fill="#8fd0ee"/></g><rect x="22" y="34" width="52" height="34" rx="4" fill="#d8473a" stroke="#1f2a1c" stroke-width="3"/><rect x="17" y="24" width="62" height="14" rx="4" fill="#e8604f" stroke="#1f2a1c" stroke-width="3"/><rect x="43" y="24" width="10" height="44" fill="#f2b632" stroke="#1f2a1c" stroke-width="2"/><path d="M48 24c-10-14-24-10-16-3 4 3 12 3 16 3zM48 24c10-14 24-10 16-3-4 3-12 3-16 3z" fill="#f2b632" stroke="#1f2a1c" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
function rwRun(title,fn){ RWACC=[]; RWPICS=[]; let L, acc, pics; try{ L=fn(); }finally{ acc=RWACC; pics=RWPICS; RWACC=null; RWPICS=null; } L=[].concat(L==null?[]:L).filter(Boolean); if(!L.length) return false;
  /* 2026-12-24：奖励弹窗统一用宝箱那套道具卡（chCell）：传说金光、超稀有紫光、稀有蓝框；金币星尘单独一行；有稀有的另外突出；点道具看详情 */
  const R=acc.length?mergeR(acc):{}, nItems=L.filter(l=>!/^训练家 \+/.test(l)).length, fx=fxOn();
  const cells=[]; (R.tms||[]).concat(R.tm?[R.tm]:[]).forEach(x=>cells.push([1,'tm:'+x,'×1'])); Object.keys(R.items||{}).forEach(k=>cells.push([chestTier(k),k,'×'+R.items[k]])); Object.keys(R.chests||{}).forEach(t=>cells.push([+t>=4?3:+t>=3?2:+t>=2?1:0,'chest:'+t,'×'+R.chests[t]]));
  cells.sort((a,b)=>b[0]-a[0]); const hot=cells.filter(c=>c[0]>=2), step=fx?Math.min(70,Math.round(900/Math.max(1,cells.length))):0, D0=fx?250:0;
  const cur=(R.coins?`<span>${coinIcon(24)}<b>+${R.coins.toLocaleString()}</b></span>`:'')+(R.stars?`<span>${starIcon(24)}<b>+${R.stars.toLocaleString()}</b></span>`:'');
  let el=$('#rwpop'); if(!el){ el=document.createElement('div'); el.id='rwpop'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); document.body.appendChild(el); el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('[data-rwx]')) el.hidden=true; }); document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!el.hidden) el.hidden=true; }); }
  el.hidden=false; el.innerHTML=`<div class="rwc"><div class="rwart">${rwArt}</div><h3 class="rwt">${title}</h3>${nItems>1?`<div class="muted" style="text-align:center">共 ${nItems} 项</div>`:''}
    ${pics.length?`<div class="rwmons">${pics.map(([id,sh])=>`<div><img src="${spf(id,sh)}" alt=""><b>${SP[id][0]}${sh?' ✦':''}</b></div>`).join('')}</div>`:''}
    <div class="chx rwx${fx?' anim':''}">${hot.length?`<div class="chxhot"><div class="chxh">✨ 稀有奖励 ×${hot.length}</div><div class="cxg">${hot.map((c,i)=>chCell(c[0],c[1],c[2],'',D0+i*step)).join('')}</div></div>`:''}${cur?`<div class="chxcur">${cur}</div>`:''}${cells.filter(c=>c[0]<2).length?`<div class="cxg">${cells.filter(c=>c[0]<2).map((c,i)=>chCell(c[0],c[1],c[2],'',D0+(hot.length+i)*step)).join('')}</div>`:''}</div>
    <details class="rwd"><summary>看明细</summary><ul class="gul">${L.map(l=>`<li>${l}</li>`).join('')}</ul></details>
    <div class="row" style="justify-content:center;gap:10px;margin-top:12px"><button class="btn big" data-rwx="ok" id="rwok">确认</button><button class="btn alt big" data-rwx="x">关闭</button></div></div>`;
  chBindCells(el); const ok=$('#rwok'); if(ok) ok.focus(); return true; }
/* 所有弹窗都能用 ESC 关闭（Kris 2026-10-27）：宝可梦 / 图鉴 / 起始宝可梦详情、组队大厅、战斗方式选择；领取奖励、抽卡结果、选宝可梦、训练家卡片、地图介绍、队伍选择各自已有 ESC。对战进行中不响应，免得手滑放弃 */
document.addEventListener('keydown',e=>{ if(e.key!=='Escape') return;
  if(['rwpop','gpop','mpick','tpop','cardpop','mapop','xpop'].some(id=>{ const x=document.getElementById(id); return x&&!x.hidden; })) return;   /* 上面还有别的弹窗，先让它们关 */
  const lobby=document.getElementById('wlobby'); if(lobby){ if(typeof PL_OPEN!=='undefined'&&PL_OPEN) plClose(); else wlClose(); return; }
  const m=document.getElementById('modal'); if(!m||m.hidden) return;
  if((typeof B!=='undefined'&&B&&!B.over)||(typeof D!=='undefined'&&D&&!D.over)) return;
  const btn=m.querySelector('[data-m="evoclose"],[data-m="monclose"],[data-m^="evono:"],[data-m^="lok:"],[data-m^="lskip:"],[data-m^="tmback:"],[data-m^="sigback:"]'); if(btn) btn.click(); });
function showRes(o){ let el=$('#gpop'); if(!el){ el=document.createElement('div'); el.id='gpop'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); document.body.appendChild(el); el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('[data-gx]')){ if(el._dismiss){ const f=el._dismiss; f(); return; } el.hidden=true; return; } const b=e.target.closest('[data-ga]'); if(b&&el._acts&&!b.disabled){ const a=el._acts[+b.dataset.ga]; if(a) a[1](); } }); document.addEventListener('keydown',e=>{ if(e.key!=='Escape') return; if(!el.hidden&&el._dismiss){ const f=el._dismiss; f(); return; } el.hidden=true; }); }   /* _dismiss：点外面 / Esc 改做指定的事（捕获成功 = 继续，Kris 2026-12-27） */
  const was=!el.hidden&&el.firstElementChild, sc0=was?[el.scrollTop,...[...el.querySelectorAll('.mpc,.pulls,.gbmid')].map(x=>x.scrollTop)]:null;   /* 弹窗开着时再抽：停在原来的位置，不跳回顶部（Kris 2026-11-16，手机上） */
  el._acts=o.actions; el._dismiss=o.onDismiss||null; el.hidden=false; el.innerHTML=`<div class="mpc${o.big?' gbig':''}" style="${o.big?'':'width:min(860px,100%)'}"><div class="row gbtop" style="justify-content:space-between"><b style="font:16px var(--pix)">${o.title}</b>${o.noX?'':'<button class="btn alt" data-gx="1">关闭</button>'}</div>${o.sub?`<div class="muted" style="margin:6px 0">${o.sub}</div>`:''}<div class="gbmid" style="margin:10px 0">${o.body}</div><div class="row gbfoot">${o.actions.map((a,i)=>`<button class="btn ${a[2]||''}" data-ga="${i}" ${a[3]?'disabled':''}>${a[0]}</button>`).join('')}${gNoteNext?`<div class="pknote gfoot">${gNoteNext}</div>`:''}</div></div>`; gNoteNext=''; if(sc0){ const ap=()=>{ el.scrollTop=sc0[0]; [...el.querySelectorAll('.mpc,.pulls,.gbmid')].forEach((x,i)=>{ if(sc0[i+1]) x.scrollTop=sc0[i+1]; }); }; ap(); requestAnimationFrame(ap); } }
const rewardHtml=r=>{ const parts=[]; if(r.coins) parts.push(`<span class="chip">${coinIcon(20)} 金币 <b>+${r.coins}</b></span>`); if(r.stars) parts.push(`<span class="chip">${starIcon(20)} 星尘 <b>+${r.stars}</b></span>`); ((r.tms||[]).concat(r.tm?[r.tm]:[])).forEach(t=>parts.push(`<span class="chip">${iImg('tm_'+MV[TMS[t]][1],22)} TM${String(t).padStart(2,'0')} ${MV[TMS[t]][0]}</span>`)); Object.keys(r.items||{}).forEach(k=>parts.push(`<span class="chip">${iImg(k,24)} ${ITEMS[k][0]} ×${r.items[k]}</span>`)); return `<div class="row" style="gap:6px">${parts.join('')||'<span class="muted">什么也没有</span>'}</div>`; };
function gachaMonPop(){ const ev=lastEv, P=ev?EVP[ev]:null, E=ev?eventNow(ev):null;
  const rows=ev?[['活动保底',S.aweek===E.key?(S[P.cnt]||0):0,EVENT_PITY,'#d8473a',`还差 ${EVENT_PITY-(S.aweek===E.key?(S[P.cnt]||0):0)} 抽必出${evTgt(ev,E)}`],['超稀有保底',S[P.pity]||0,30,'']]:[['超稀有保底',S.pity||0,30,''],['传说保底',Math.min(S.pulls||0,LEGEND_PULLS),LEGEND_PULLS,'var(--sun)']];
  const note=`${(window.__pkGot||[]).length&&!ev?`<span class="pkn" title="到「自选 · 宝可梦」里用">累计 300 抽！获得 ${window.__pkGot.join('、')}</span>`:''}${lastPull.some(p=>p.cv)?`<span class="pkn sd">重复转星尘 +${lastPull.reduce((a,p)=>a+(p.cv||0),0)}（${lastPull.filter(p=>p.cv).length} 只）</span>`:''}`;
  showRes({big:1,title:ev?P.name+' · '+E.nm:'抽宝可梦',body:`${gResHead(rows,'stars',note)}<div class="burst r${Math.max(...lastPull.map(p=>SP[p.id][10]>=2?4:Math.min(3,p.bb?3:SP[p.id][3])))}"></div><div class="pulls fixed">${lastPull.map(gMonCard).join('')}</div>`,actions:[['单抽（10 星尘）',()=>pull(1,ev),'',S.stars<10],['十连抽（100 星尘）',()=>pull(10,ev),'alt',S.stars<100],['召唤记录',()=>{ GHF.p=ev?(ev===2?'ev2':'ev1'):'std'; GHF.hi=0; gHist(); },'alt']]});
  gCine(lastPull.filter(p=>SP[p.id][10]>=2||(p.sh&&p.snw))); }
function itemDraw(n){ const cost=n===10?18000:2000; window.__ipkGot=[];   /* 抽道具涨价：单抽 2000、十连 18000 金币（Kris 2026-11-04） */ if(S.coins<cost) return toast('金币不够'); progP('pull',n===10?10:1); S.coins-=cost;
  const ds=Array.from({length:n===10?10:1},drawItemOnce), r=mergeR(ds.map(d=>d.r)); give(r); render();
  gLog('item','',n,ds.map(d=>gLogItem(d)));
  showRes({big:1,title:n===10?'十连抽道具':'抽道具',body:gResHead([['超稀有保底',S.ipity||0,ITEM_PITY,''],['传说保底',S.ipulls||0,ITEM_LEG,'var(--sun)']],'coins',(window.__ipkGot||[]).length?`<span class="pkn" title="到「自选 · 道具」里用">累计 300 抽！获得自选道具 ${window.__ipkGot.join('、')}</span>`:'')+gItemCards(ds),actions:[['单抽（2000 金币）',()=>itemDraw(1),'',S.coins<2000],['十连抽（18000 金币）',()=>itemDraw(10),'alt',S.coins<18000],['召唤记录',()=>{ GHF.p='item'; GHF.hi=0; gHist(); },'alt']]}); }

/* ---------- 石板（Kris 2026-10-29）：阿尔宙斯专属的携带道具。
   带了属性石板：阿尔宙斯变成那个属性（防守和本系加成都跟着变），那个属性的招式 ×1.2，制裁光砾变成石板的属性；
   净空石板：保持一般属性，一般招式 ×1.2；传说石板：制裁光砾变成对对手效果最好的属性（×1.2，也算本系）。
   入手：阿尔宙斯当活动幻兽的那一周，珍宝阁多一个「活动 · 道具（石板）」卡池；重复的阿尔宙斯可以兑换 1 块还没有的石板 ---------- */
const PL_ORDER=Object.keys(PLATES);
const plTy=x=>x&&x.id===493&&x.plate&&PLATES[x.plate]||null;   /* 阿尔宙斯用全部已收集的石板，不用携带：m.plate 是开场用的那块，战斗里可以换（用掉 1 回合） */
function plBest(d){ let bt='一般', bx=-1; Object.keys(TYC).filter(t=>CHART[t]!==undefined).forEach(t=>{ const x=typeMultM(t,d); if(x>bx){ bx=x; bt=t; } }); return bt; }
const plOwned=k=>(S.items[k]||0)>0;
let plConfirm='';
function plPanel(m,T1,T2,canX){ const cur=m.plate&&PLATES[m.plate]&&plOwned(m.plate)?m.plate:'';
  return `<section class="pd-p" style="--c1:${T1};--c2:${T2}"><header>专属道具 · 石板</header><div class="pd-pb">
    <div class="muted">阿尔宙斯可以用<b>全部已收集的石板</b>，不用携带。点一块当开场的石板（阿尔宙斯会变成那个属性，<b>那个属性的招式威力 ×1.2</b>）；战斗里按「石板」可以换，换一次用掉 1 回合。已收集 ${PL_ORDER.filter(plOwned).length} / ${PL_ORDER.length}，灰色的是还没有的。${canX?'<br><b>这只是重复的阿尔宙斯</b>：点灰色的石板可以用它兑换。':''}</div>
    <div class="plgrid">${PL_ORDER.map(k=>{ const own=plOwned(k), on=cur===k, t=PLATES[k], xc=!own&&canX, cf=plConfirm===k;
      return `<button class="plc ${own?'':'no'} ${on?'on':''} ${xc?'xc':''}" ${own?`data-plh="${on?'':k}"`:xc?`data-plx="${k}"`:'disabled'} title="${ITEMS[k][1]}">${iImg(k,28)}<span style="min-width:0"><b>${ITEMS[k][0]}</b><small>${cf?'再点一次确认兑换':on?'开场使用':xc?'用这只兑换':own?(t==='legend'?'全属性':t+'系'):'未获得'}</small></span></button>`; }).join('')}</div>
    <div class="muted">开场：${cur?`${ITEMS[cur][0]}，${PLATES[cur]==='legend'?'制裁光砾会变成对对手效果最好的属性':`属性变成 ${PLATES[cur]}，${PLATES[cur]}属性招式威力 ×1.2`}`:'不用石板（一般属性）'}</div>
  </div></section>`; }
document.addEventListener('click',e=>{ const h=e.target.closest('[data-plh]'), x=e.target.closest('[data-plx]'); if(!h&&!x) return; const m=mon(sel); if(!m||m.id!==493) return;
  if(h){ const k=h.dataset.plh; plConfirm=''; if(k) m.plate=k; else if(plOwned('pl_blank')) m.plate='pl_blank'; else delete m.plate; save(); toast(k?`阿尔宙斯开场会用 ${ITEMS[k][0]}，变成${PLATES[k]==='legend'?'传说石板的力量':PLATES[k]+'属性'}`:'开场不用石板（一般属性）'); return refresh(); }
  const k=x.dataset.plx; if(dupCount(493)<2) return toast('只有 1 只阿尔宙斯，不能兑换'); if(plConfirm!==k){ plConfirm=k; return refresh(); }
  plConfirm=''; removeMons([m.uid]); S.items[k]=(S.items[k]||0)+1; save(); toast(`用重复的阿尔宙斯兑换了 ${ITEMS[k][0]}`); monOpen=false; $('#modal').hidden=true; sel=null; render(); });
/* 活动 · 道具（石板）卡池：阿尔宙斯活动期间才开。每抽 2000 金币（十连 18000，和抽道具一样）：属性石板 10%、净空石板 2%、传说石板 0.5%，其余是普通 / 稀有道具；
   20 抽没出石板必出一块，本周累计 150 抽必出传说石板。优先给还没有的石板，全部都有了就换成 3000 金币 */
const PL_PITY=50, PL_LEG=150;
const plWeek=()=>!!(S.devPool&&S.devPool.on)||eventNow(2).id===493;
function plGive(k){ if(k!=='pl_legend'&&k!=='pl_blank'){ const ty=PL_ORDER.filter(x=>x!=='pl_legend'&&x!=='pl_blank'); k=ty[Math.floor(Math.random()*ty.length)]; } if(plOwned(k)) return Math.random()<.5?{coins:2000+Math.floor(Math.random()*11)*200,dup:k}:{stars:20+Math.floor(Math.random()*21),dup:k}; return {items:{[k]:1}}; }   /* 重复的石板随机换成金币或星尘 */
function plDrawOnce(){ if(S.plweek!==weekInfo().key){ S.plweek=weekInfo().key; S.plcnt=0; } S.plcnt=(S.plcnt||0)+1; S.plpity=(S.plpity||0)+1;
  const x=Math.random()*100; let k=null, pv0=0;
  if(S.plcnt>=PL_LEG||x<.5){ if(S.plcnt>=PL_LEG) pv0=1; k='pl_legend'; S.plcnt=0; }   /* 提前出传说石板也清 0 */ else if(x<2.5) k='pl_blank'; else if(x<12.5||S.plpity>=PL_PITY){ if(x>=12.5) pv0=1; k='pl_fist'; }
  if(k){ S.plpity=0; return {tier:k==='pl_legend'?3:2,r:plGive(k),pv:pv0}; } const t=Math.random()<.75?0:1; return {tier:t,r:dropTier(t)}; }
function plDraw(n){ if(!plWeek()) return toast('石板卡池只在阿尔宙斯活动期间开放'); const cost=n===10?18000:2000; if(S.coins<cost) return toast('金币不够'); S.coins-=cost;
  const ds=Array.from({length:n},plDrawOnce); give(mergeR(ds.map(d=>d.r))); render();
  gLog('pl','',n,ds.map(d=>{ const ik=Object.keys(d.r.items||{})[0]; return gLogItem(d,ik&&PLATES[ik]?'石板':''); }));
  showRes({big:1,title:'活动 · 道具（石板）',body:gResHead([['石板保底',S.plpity||0,PL_PITY,''],['传说石板保底',S.plcnt||0,PL_LEG,'var(--sun)']],'coins',`<span class="pkn">已收集石板 ${PL_ORDER.filter(plOwned).length}/${PL_ORDER.length}</span>`)+gItemCards(ds,(d,ik)=>ik&&PLATES[ik]?'<span class="tag r4">石板</span>':d.r.dup?`<span class="tag">重复的${ITEMS[d.r.dup][0]}</span>`:''),
    actions:[['单抽（2000 金币）',()=>plDraw(1),'',S.coins<2000],['十连抽（18000 金币）',()=>plDraw(10),'alt',S.coins<18000]]}); }
function plCard(){ if(!plWeek()) return ''; const ev=eventNow(2);
  return `<div class="card evc tf" style="--c1:#c9a020;--c2:#8a6fd0"><h2>活动 · 道具（石板）</h2><div class="evrow"><div class="row" style="gap:2px;flex-wrap:wrap;max-width:220px">${PL_ORDER.map(k=>`<span style="${plOwned(k)?'':'filter:grayscale(1);opacity:.4'}">${iImg(k,24)}</span>`).join('')}</div><div style="min-width:0;flex:1"><div class="muted">和阿尔宙斯活动卡池一起开放 · 还剩 ${ev.left} 天</div><b class="en">阿尔宙斯的石板</b> <span class="muted">已收集 ${PL_ORDER.filter(plOwned).length}/${PL_ORDER.length}</span><div class="muted" style="margin-top:6px">属性石板 10% · 净空石板 2% · 传说石板 0.5%，重复的随机换成金币或星尘。${PL_PITY} 抽没出石板必出一块；本周累计 ${PL_LEG} 抽必出传说石板（周一重置）。</div></div></div>
    ${gPit([['石板保底',S.plpity||0,PL_PITY,''],['传说石板保底',S.plweek===weekInfo().key?(S.plcnt||0):0,PL_LEG,'var(--sun)']])}${gBtns('coins','data-pld="1"','data-pld="10"',2000,18000,'十连比单抽 10 次省 2,000')}</div>`; }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-pld]'); if(b) plDraw(+b.dataset.pld); });

/* 活动 · 道具（宝石）卡池（Kris 2026-10-29）：每周一换一种属性的宝石，18 种轮着来。每抽 100 金币：本周宝石 6%，其余是普通 / 稀有道具；100 抽没出宝石必出 */
(S.mons||[]).forEach(m=>{ if(m.held&&GEMS[m.held]){ m.gem=m.held; delete m.held; } if(m.held&&PLATES[m.held]){ S.items[m.held]=Math.max(1,S.items[m.held]||0); if(m.id===493) m.plate=m.held; delete m.held; } });   /* 旧存档：宝石搬到宝石栏，石板不用再携带 */
const GEM_ORDER=Object.keys(GEMS), GEM_P=6, GEM_PITY=100;
const gemPick=()=>GEM_ORDER[Math.floor(Math.random()*GEM_ORDER.length)];   /* 常驻卡池：宝石不再每周换，18 种都能抽到，中了随机给一种 */
function gemDrawOnce(){ const g=gemPick(); S.gempity=(S.gempity||0)+1; const pv0=S.gempity>=GEM_PITY; if(Math.random()*100<GEM_P||S.gempity>=GEM_PITY){ S.gempity=0; return {tier:3,r:{items:{[g]:1}},pv:pv0}; } const t=Math.random()<.75?0:1; return {tier:t,r:dropTier(t)}; }
function gemDraw(n){ const cost=n===10?18000:2000; if(S.coins<cost) return toast('金币不够'); S.coins-=cost;
  const ds=Array.from({length:n},gemDrawOnce); give(mergeR(ds.map(d=>d.r))); render();
  gLog('gem','',n,ds.map(d=>{ const ik=Object.keys(d.r.items||{})[0]; return gLogItem(d,ik&&GEMS[ik]?'宝石':''); }));
  showRes({big:1,title:'常驻 · 道具（宝石）',body:gResHead([['宝石保底',S.gempity||0,GEM_PITY,'#8a6fd0']],'coins',`<span class="pkn">已收集宝石 ${GEM_ORDER.filter(k=>S.items[k]>0).length}/${GEM_ORDER.length}</span>`)+gItemCards(ds,(d,ik)=>ik&&GEMS[ik]?'<span class="tag r4">宝石</span>':''),
    actions:[['单抽（2000 金币）',()=>gemDraw(1),'',S.coins<2000],['十连抽（18000 金币）',()=>gemDraw(10),'alt',S.coins<18000]]}); }
function gemCard(){
  return `<div class="card evc tf" style="--c1:#8a6fd0;--c2:#5a8fd8"><h2>常驻 · 道具（宝石）</h2><div class="evrow"><div class="row" style="gap:2px;flex-wrap:wrap;max-width:260px">${GEM_ORDER.map(k=>`<span style="${S.items[k]>0?'':'opacity:.35'}" title="${ITEMS[k][0]}">${iImg(k,30)}</span>`).join('')}</div><div style="min-width:0;flex:1"><div class="muted">18 种宝石都能抽到 · 已收集 ${GEM_ORDER.filter(k=>S.items[k]>0).length}/${GEM_ORDER.length}</div><div class="muted" style="margin-top:6px">传说道具。携带后，每场战斗第一次使出同属性的攻击招式威力 ×1.3，战斗结束宝石还在。每抽 ${GEM_P}% 出宝石（随机一种），<b>${GEM_PITY} 抽没出必出一种</b>。</div></div></div>
    ${gPit([['宝石保底',S.gempity||0,GEM_PITY,'#8a6fd0']])}${gBtns('coins','data-gmd="1"','data-gmd="10"',2000,18000,'十连比单抽 10 次省 2,000')}</div>`; }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-gmd]'); if(b) gemDraw(+b.dataset.gmd); });

});
__PART('24-popups#2',function(){
const MINT_ORDER=Object.keys(MINTS), MINT_P=6, MINT_PITY=100;
const mintPick=()=>MINT_ORDER[Math.floor(Math.random()*MINT_ORDER.length)];   /* 常驻卡池：薄荷不再每周换，25 种都能抽到，中了随机给一种 */
function mintDrawOnce(){ const g=mintPick(); S.mintpity=(S.mintpity||0)+1; const pv0=S.mintpity>=MINT_PITY; if(Math.random()*100<MINT_P||S.mintpity>=MINT_PITY){ S.mintpity=0; return {tier:3,r:{items:{[g]:1}},pv:pv0}; } const t=Math.random()<.75?0:1; return {tier:t,r:dropTier(t)}; }
function mintDraw(n){ const cost=n===10?18000:2000; if(S.coins<cost) return toast('金币不够'); S.coins-=cost;
  const ds=Array.from({length:n},mintDrawOnce); give(mergeR(ds.map(d=>d.r))); render();
  gLog('mint','',n,ds.map(d=>{ const ik=Object.keys(d.r.items||{})[0]; return gLogItem(d,ik&&MINTS[ik]?'薄荷':''); }));
  showRes({big:1,title:'常驻 · 道具（薄荷）',body:gResHead([['薄荷保底',S.mintpity||0,MINT_PITY,'#3a9a5a']],'coins',`<span class="pkn">已收集薄荷 ${MINT_ORDER.filter(k=>S.items[k]>0).length}/${MINT_ORDER.length}</span>`)+gItemCards(ds,(d,ik)=>ik&&MINTS[ik]?'<span class="tag r4">薄荷</span>':''),
    actions:[['单抽（2000 金币）',()=>mintDraw(1),'',S.coins<2000],['十连抽（18000 金币）',()=>mintDraw(10),'alt',S.coins<18000]]}); }
function mintCard(){
  return `<div class="card evc tf" style="--c1:#6fcf8a;--c2:#3a9a5a"><h2>常驻 · 道具（薄荷）</h2><div class="evrow"><div class="row" style="gap:2px;flex-wrap:wrap;max-width:260px">${MINT_ORDER.map(k=>`<span style="${S.items[k]>0?'':'opacity:.35'}" title="${ITEMS[k][0]}">${iImg(k,26)}</span>`).join('')}</div><div style="min-width:0;flex:1"><div class="muted">25 种性格薄荷都能抽到 · 已收集 ${MINT_ORDER.filter(k=>S.items[k]>0).length}/${MINT_ORDER.length}</div><div class="muted" style="margin-top:6px">传说道具。放进培育中心「性格培育」的性格栏，培育完成后宝可梦的性格变成薄荷的性格，放进去时用掉 1 个。每抽 ${MINT_P}% 出薄荷（随机一种），<b>${MINT_PITY} 抽没出必出一种</b>。</div></div></div>
    ${gPit([['薄荷保底',S.mintpity||0,MINT_PITY,'#3a9a5a']])}${gBtns('coins','data-mtd="1"','data-mtd="10"',2000,18000,'十连比单抽 10 次省 2,000')}</div>`; }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-mtd]'); if(b) mintDraw(+b.dataset.mtd); });
/* 开发者：模拟全部卡池（Kris 2026-10-29）：打开后可以随意指定活动神兽、活动幻兽、本周宝石，石板卡池也一直开着 */
{ const _evN=eventNow; eventNow=function(k){ const r=_evN(k), d=S.devPool; if(d&&d.on){ const id=k===2?d.myth:d.leg; if(id&&SP[id]) return {...r,id,ids:evGrp(id),nm:evGNm(id)}; } return r; }; }
/* 开发者：查看珍宝阁活动神兽 / 幻兽的轮换表（Kris 2026-12-25）：从这一期开始列一整轮，每期的日期、是哪只（一组的全部列出）；按真实轮换算，不受「模拟全部卡池」影响 */
let devRotK=1;
function devRotCard(){ const k=devRotK, P=EVP[k], L=P.list, n=L.length, w=evPeriod(), d0=Date.parse(EVENT_START+'T00:00:00Z'), D=(x,e)=>new Date(d0+(x*EV_DAYS+(e?EV_DAYS-1:0))*864e5).toISOString().slice(5,10).replace('-','/');
  const rows=[]; for(let j=0;j<n;j++){ const p=w.p+j, i=(((p-(EV_OFF[k]||0))%n)+n)%n, g=[].concat(L[i]);
    rows.push(`<div class="drr${j===0?' now':''}"><span class="drn">${j===0?'本期':'+'+j}</span><span class="drd">${D(p)} – ${D(p,1)}</span><span class="dri">${g.map(x=>`<img src="${spf(x,false)}" alt="" title="${SP[x][0]}">`).join('')}</span><span class="drt"><b>${evGNm(g[0])}</b>${g.length>1?`<small>${g.map(x=>SP[x][0]).join('、')}</small>`:''}</span></div>`); }
  return `<div class="card" id="devrot"><h2>珍宝阁轮换表</h2><div class="muted" style="margin-bottom:8px">每 ${EV_DAYS} 天换一期，从本期开始列一整轮（${P.kind} ${n} 期，约 ${Math.round(n*EV_DAYS/30)} 个月）。按真实轮换算，不受上面「模拟全部卡池」影响。</div>
    <div class="row" style="gap:6px;margin-bottom:8px">${[1,2].map(x=>`<button class="btn ${x===k?'':'alt'}" data-drk="${x}">活动 · ${EVP[x].kind}（${EVP[x].list.length} 期）</button>`).join('')}</div><div class="drl">${rows.join('')}</div></div>`; }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-drk]'); if(!b) return; devRotK=+b.dataset.drk; const o=document.getElementById('devrot'); if(o) o.outerHTML=devRotCard(); });
function devPoolCard(){ const d=S.devPool||{}, on=!!d.on, sel='padding:6px;border-radius:6px;border:1px solid var(--line);font:inherit';
  const opt=(L,v)=>L.map(x=>{ const id=[].concat(x)[0]; return `<option value="${id}" ${+v===id?'selected':''}>${evGNm(id)}</option>`; }).join('');
  return `<div class="card" id="devpool"><h2>模拟全部卡池</h2><div class="muted" style="margin-bottom:10px">打开后，珍宝阁的活动神兽、活动幻兽可以随意指定，阿尔宙斯的石板卡池也会一直开着；关掉就回到真实的轮换（每 3 天）。抽卡会照常花星尘 / 金币、算保底。</div>
    <div class="row" style="gap:10px;flex-wrap:wrap;align-items:center"><button class="btn ${on?'':'alt'}" data-dvp="tog">${on?'模拟中 · 点一下关闭':'开启模拟'}</button>
    <label>活动神兽 <select data-dvs="leg" style="${sel}" ${on?'':'disabled'}><option value="">（本周）</option>${opt(EVENT_LIST,d.leg)}</select></label>
    <label>活动幻兽 <select data-dvs="myth" style="${sel}" ${on?'':'disabled'}><option value="">（本周）</option>${opt(EVENT_MYTH,d.myth)}</select></label>
    <button class="btn alt" data-dvp="go">去珍宝阁</button></div></div>`; }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-dvp]'); if(!b) return; if(b.dataset.dvp==='go') return go('gacha'); S.devPool=S.devPool||{}; S.devPool.on=!S.devPool.on; save(); toast(S.devPool.on?'已开启模拟全部卡池':'已关闭，回到真实轮换'); render(); });
document.addEventListener('change',e=>{ const x=e.target.closest('[data-dvs]'); if(!x) return; S.devPool=S.devPool||{}; S.devPool[x.dataset.dvs]=x.dataset.dvs==='gem'?x.value:(+x.value||0); save(); toast('已更新模拟卡池'); render(); });

/* 挑战弹窗里「你的挑战队伍」（Kris 2026-12-18：所有战斗前的出战队伍都用这个）：可以切换队伍、拖动换位（手机点 ⇄ 再点目标）、移出、加入；倒下的、派遣中的变灰 */
let chTeSel=null;
const chTeOK=dbl=>{ const ms=S.team.map(mon).filter(Boolean), ok=ms.filter(m=>!isBusy(m)&&!isFnt(m)).length; return {ok,usable:dbl?ok>=2:ok>0,fn:ms.filter(isFnt).length}; };
function chTeamEd(dbl){ fixTeam(); const ms=S.team.map(mon).filter(Boolean), avg=ms.length?Math.round(ms.reduce((a,m)=>a+m.lv,0)/ms.length):0, Q=chTeOK(dbl), lead=ms.findIndex(m=>!isBusy(m)&&!isFnt(m));
  return `<div class="chmy" data-chte="${dbl?1:0}"><div class="chmyh"><b>你的挑战队伍</b><label class="chtsel"><span class="muted">使用队伍</span><select data-chtt aria-label="切换队伍">${S.teams.map((t,k)=>`<option value="${k}" ${k===S.ti?'selected':''}>${t.n}（${k===S.ti?S.team.length:t.u.length}/6）</option>`).join('')}</select></label><span>${ms.length} / 6 只 · 平均 Lv ${avg}</span></div>
    <div class="chmyg">${ms.map((m,i)=>{ const mx=maxhp(m), h=curHp(m), r=h/mx, bad=isFnt(m)||isBusy(m); return `<div class="chmyc${isFnt(m)?' ko':''}${isBusy(m)?' busy':''}${chTeSel===i?' sel':''}" data-tslot="${i}" draggable="true" title="${SP[m.id][0]} Lv${m.lv} · HP ${h}/${mx}${isBusy(m)?' · 派遣中，不能出战':isFnt(m)?' · 倒下了':''}">
        ${i===lead?`<i class="chld">${dbl&&i<2?'先出场':'首发'}</i>`:dbl&&i===1&&lead===0?'<i class="chld">先出场</i>':''}<img src="${spfM(m,m.shiny)}" alt="" draggable="false"><b>${m.shiny?'✦':''}${SP[m.id][0]}</b><small>Lv ${m.lv}${isBusy(m)?' · 派遣中':''}</small><span class="chhp"><i style="width:${Math.round(r*100)}%;background:${r>.5?'var(--leaf)':r>.2?'var(--sun)':'var(--red)'}"></i></span>
        <span class="chte-b"><button type="button" data-tesel="${i}" title="换位置" aria-label="换位置" ${ms.length>1?'':'disabled'}>⇄</button><button type="button" data-term="${m.uid}" title="移出队伍" aria-label="移出队伍" ${ms.length>teamMin()?'':'disabled'}>✕</button></span></div>`; }).join('')}
      ${ms.length<6?`<button type="button" class="chmyc add" data-tslot="end" data-teadd ${S.mons.length>ms.length?'':'disabled'}><span>＋</span><small>加入队伍</small><small class="muted">还有 ${6-ms.length} 个空位</small></button>`:''}</div>
    ${Q.fn&&!Q.usable?`<div class="chwarn">能出战的不够——倒下的要先到宝可梦中心治疗。 <button type="button" class="btn alt" data-go="pcenter" data-tpx>去宝可梦中心</button></div>`:Q.fn?`<div class="chwarn">有 ${Q.fn} 只已经倒下了，不能上场。</div>`:''}
    <div class="muted chmyn">${chTeSel!=null?'现在点要换过去的位置。':'拖动卡片换位置（手机上点 ⇄ 再点目标位置）；'+(dbl?'2v2 双打：前 2 只先出场，队伍全部可以上场。':'第一只首发，倒下后换下一只。')}</div></div>`; }
function chTeRedraw(box){ const dbl=box.dataset.chte==='1', host=box.closest('.chpv')||document; box.outerHTML=chTeamEd(dbl);
  const Q=chTeOK(dbl); host.querySelectorAll('[data-chgo]').forEach(b=>{ b.disabled=!Q.usable; b.textContent=Q.usable?b.dataset.chgo:dbl&&Q.ok===1?'能出战的不到 2 只':'没有能出战的宝可梦'; }); }
document.addEventListener('click',e=>{ const box=e.target.closest&&e.target.closest('[data-chte]'); if(!box) return; const b=e.target.closest('button,[data-tslot]'); if(!b||b.disabled) return;
  if(b.dataset.tesel!=null){ const k=+b.dataset.tesel; chTeSel=chTeSel===k?null:k; return chTeRedraw(box); }
  if(b.dataset.term){ if(S.team.length<=teamMin()) return toast('队伍里至少要留一只'); S.team.splice(S.team.indexOf(+b.dataset.term),1); chTeSel=null; fixTeam(); save(); return chTeRedraw(box); }
  if(chTeSel!=null&&b.dataset.tslot!=null){ const s=chTeSel; chTeSel=null; swapMove(s,b.dataset.tslot==='end'?99:+b.dataset.tslot); return chTeRedraw(box); }
  if(b.dataset.teadd!=null){ if(S.team.length>=6) return toast('队伍已满 6 只'); monPop(S.mons.filter(m=>!S.team.includes(m.uid)).sort((a,c)=>(c.fav?1:0)-(a.fav?1:0)||c.lv-a.lv),`选择要加入队伍的宝可梦（还能加 ${6-S.team.length} 只，可以一次选多只）`,us=>{ [].concat(us).forEach(x=>{ if(S.team.length<6&&!S.team.includes(x)) S.team.push(x); }); fixTeam(); save(); const bx=document.querySelector('[data-chte]'); if(bx) chTeRedraw(bx); },null,{multi:6-S.team.length}); } });
document.addEventListener('change',e=>{ const s=e.target.closest&&e.target.closest('[data-chtt]'); if(!s) return; fixTeam(); S.ti=+s.value; S.team=S.teams[S.ti].u; chTeSel=null; fixTeam(); save(); chTeRedraw(s.closest('[data-chte]')); });
document.addEventListener('dragstart',e=>{ const r=e.target.closest&&e.target.closest('[data-chte] [data-tslot]'); if(!r||r.dataset.tslot==='end') return; e.dataTransfer.setData('text/plain',r.dataset.tslot); e.dataTransfer.effectAllowed='move'; r.classList.add('dragging'); });
document.addEventListener('dragend',()=>document.querySelectorAll('[data-chte] .dragging,[data-chte] .dragover').forEach(x=>x.classList.remove('dragging','dragover')));
document.addEventListener('dragover',e=>{ const r=e.target.closest&&e.target.closest('[data-chte] [data-tslot]'); if(!r) return; e.preventDefault(); document.querySelectorAll('[data-chte] .dragover').forEach(x=>{ if(x!==r) x.classList.remove('dragover'); }); r.classList.add('dragover'); });
document.addEventListener('drop',e=>{ const r=e.target.closest&&e.target.closest('[data-chte] [data-tslot]'); if(!r) return; e.preventDefault(); const a=+e.dataTransfer.getData('text/plain'); if(isNaN(a)) return; chTeSel=null; swapMove(a,r.dataset.tslot==='end'?99:+r.dataset.tslot); chTeRedraw(r.closest('[data-chte]')); });

/* ---------- 每次战斗前的出战队伍（Kris 2026-12-18 改成挑战画面的样子）：上面是这一场的对手，下面「你的挑战队伍」直接调整，再点「开始战斗」
   道馆、讨伐战已经在自己的挑战弹窗里调好了队伍，点开始时设 __tpOnce，这里就直接开打，不再弹一次 ---------- */
function teamPop(title,go,dbl,info){ if(window.__tpOnce){ window.__tpOnce=0; return go(); }
  let el=$('#tpop');
  if(!el){ el=document.createElement('div'); el.id='tpop'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','出战队伍'); document.body.appendChild(el);
    el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('[data-tpx]')){ el.hidden=true; el._go=null; chTeSel=null; return; }
      const g=e.target.closest('[data-tpgo]'); if(g&&!g.disabled){ const go=el._go; el.hidden=true; el._go=null; chTeSel=null; if(go) go(); } });
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!el.hidden&&$('#mpick').hidden){ el.hidden=true; el._go=null; chTeSel=null; } }); }
  el._go=go; el.hidden=false; chTeSel=null; const I=info||{}, F=(I.foes||[]).filter(f=>f&&SP[f.id]), wild=I.kind==='wild', Q=chTeOK(dbl);
  const fav=I.av||(F.length?`<img src="${SPR[F[F.length-1].id]}" alt="" style="width:76px;height:76px;image-rendering:pixelated">`:'');
  el.innerHTML=`<div class="mpc chpv chpv-tp" style="width:min(860px,100%)"><div class="chpvh"><div><small class="chk">${I.tag||(wild?'野外':dbl?'2v2 双打':'对战')} · 出战队伍</small><h2>${title}</h2><div class="muted">${dbl?'2v2 双打：场上两边各 2 只。':'一对一：第一只首发，倒下后换下一只。'}开战前确认阵容。</div></div><button class="btn alt" data-tpx>取消</button></div>
    ${F.length?`<div class="chfoe"><span class="chsk">对手</span><div class="chsav">${fav}</div><div class="chfoem"><b>${wild&&F.length===1?`野生的${SP[F[0].id][0]}`:I.name||title.replace(/（\d+\/\d+）$/,'')}</b><small>${F.length} 只 · ${F.length>1?'平均 ':''}Lv${Math.round(F.reduce((a,f)=>a+(f.lv||1),0)/F.length)}</small>${F.length>1||I.av?`<div class="chsm">${F.map(f=>`<span title="${SP[f.id][0]} Lv${f.lv}"><img src="${SPR[f.id]}" alt=""><small>Lv${f.lv}</small></span>`).join('')}</div>`:''}</div></div>`:''}
    ${chTeamEd(dbl)}
    <div class="chgo"><button class="btn alt" data-tpx>取消</button><button class="btn big red" data-tpgo data-chgo="开始战斗" ${Q.usable?'':'disabled'}>${Q.usable?'开始战斗':dbl&&Q.ok===1?'能出战的不到 2 只':'没有能出战的宝可梦'}</button></div></div>`; }
{ const _sb=startBattle; startBattle=function(cfg){ if(window.__noTeamPop||(cfg&&cfg.noPop)) return _sb(cfg); teamPop(cfg&&cfg.title||'战斗',()=>_sb(cfg),false,{kind:cfg&&cfg.kind,tag:cfg&&cfg.tag,av:cfg&&cfg.av,foes:cfg&&(cfg.foes||[cfg.foe])}); };
  const _sd=startDouble; startDouble=function(...a){ if(window.__noTeamPop||(a[7]&&a[7].noPop)) return _sd(...a);   /* noPop：真人对战，队伍在准备阶段已经定好 */ teamPop(a[0]||'2v2 双打',()=>_sd(...a),true,{tag:'2v2 双打',av:a[7]&&a[7].av,foes:a[1]}); }; }

/* ---------- 每日次数（Kris 2026-10-25）：地图探索、矿洞每天有次数，隔天（SGT 0 点）刷新 ---------- */
S.cnt=S.cnt||{day:null,ex:0,dig:0,mg:0,npc:0,duo:0,rn:0,rd:0};
function cnt(){ if(S.cnt.day!==today()) S.cnt={day:today(),ex:0,dig:0,mg:0,npc:0,duo:0,rn:0,rd:0,fc:0,fg:0,fb:0}; return S.cnt; }
const EX_DAY=()=>18, DIG_DAY=40, MG_DAY=()=>EX_DAY();   /* 派遣（矿工、钓鱼队）和地图探索每天各 18 次（Kris 2026-10-30） */   /* 派矿工和地图探索次数一样：6 + 训练家等级÷10，最多 16（Kris 2026-10-26） */
const ARN_DAY=6, REF_COST=100;   /* 对战 NPC / 2v2 每天各 6 次；刷新对手每天第一次免费，之后每次 100 金币 */
const arLeft=k=>Math.max(0,ARN_DAY-(cnt()[k]||0));
const arChip=k=>`<span class="chip">今日 <b>${arLeft(k)}</b> / ${ARN_DAY}</span>`;
const refTxt=k=>(cnt()[k]||0)===0?'本次免费':REF_COST+' 金币';
const refPay=k=>{ if((cnt()[k]||0)>0&&!pay(REF_COST)) return false; cnt()[k]=(cnt()[k]||0)+1; return true; };
const exCan=()=>cnt().ex<EX_DAY(), digLeft=()=>Math.max(0,DIG_DAY-cnt().dig), mgCan=()=>cnt().mg<MG_DAY();

/* ---------- 宝箱分稀有度（Kris 2026-10-25）---------- */
S.chests=S.chests||{1:0,2:0,3:0,4:0}; if(S.chest){ S.chests[1]=(S.chests[1]||0)+S.chest; S.chest=0; }
const CHESTN=['','普通宝箱','稀有宝箱','超稀有宝箱','传说宝箱'], CHESTC=['',['#8a5a33','#a9733f'],['#2f6aa3','#5b9ad8'],['#7a3fa8','#a45fd8'],['#b8860b','#f2c94c']];
const chestN=()=>[1,2,3,4].reduce((a,t)=>a+(S.chests[t]||0),0);

});
__PART('24-popups#3',function(){
const chestIcon=(sz=56,t=1)=>`<img class="ii" width="${sz}" height="${sz}" src="${CHESTIMG[t]||CHESTIMG[1]}" alt="${CHESTN[t]||''}" style="width:${sz}px;height:${sz}px;object-fit:contain">`;
const chMul=()=>1+(Math.min(100,S.tl||1)-1)*.1;   /* 宝箱一定有的金币、星尘跟着训练家等级加：每升 1 级 +10%，和签到一样（Lv50 ×5.9、Lv100 ×10.9，Kris 2026-12-31；以前每级只有 +1%） */
const chestR=t=>{ const m=chMul(), r0=[{coins:Math.round((80+Math.floor(Math.random()*120))*t*m),stars:Math.round((5+Math.floor(Math.random()*10))*t*m)}]; for(let i=0;i<t+1;i++) r0.push(dropItem()); if(t>=3) r0.push({items:rareDrop()}); if(t>=4){ r0.push({items:rareDrop()}); r0.push({tm:rndTM()}); } return mergeR(r0); };
/* 开宝箱的弹窗（Kris 2026-11-19）：宝箱先摇几下、打开发光，奖励一格一格跳出来；
   每样奖励一格（大图示＋名字＋数量），稀有的排前面、加颜色边框：传说（金）＞ 超稀有（紫，Z 纯晶）＞ 稀有（蓝，招式学习器） */
const CHT=[['',''],['稀有','#3b82c4'],['超稀有','#8a5ac0'],['传说','#c9900f']];
const chestTier=k=>(LEG25(k)||LEGIT(k))?3:ZC[k]?2:0;
function chestBody(t,r,had){ const cells=[]; had=had||{items:{},tm:{}};
  ((r.tms||[]).concat(r.tm?[r.tm]:[])).forEach(x=>cells.push([1,'tm:'+x,'',had.tm[x]?'重复':'NEW']));
  Object.keys(r.items||{}).forEach(k=>cells.push([chestTier(k),k,'×'+r.items[k],had.items[k]?'重复':'NEW']));
  cells.sort((a,b)=>b[0]-a[0]);
  const fx=fxOn(), D=fx?900:0, step=fx?Math.min(70,Math.round(1100/Math.max(1,cells.length))):0, hot=cells.filter(c=>c[0]>=2);
  return `<div class="chx${fx?' anim':''}" style="--cc1:${(CHESTC[t]||CHESTC[1])[0]};--cc2:${(CHESTC[t]||CHESTC[1])[1]}"><div class="chxbox"><i class="chxglow"></i>${chestIcon(96,t)}</div>
    ${hot.length?`<div class="chxhot"><div class="chxh">✨ 稀有奖励 ×${hot.length}</div><div class="cxg">${hot.map((c,i)=>chCell(c[0],c[1],c[2],c[3],D+i*step)).join('')}</div></div>`:''}
    <div class="chxcur">${r.coins?`<span>${coinIcon(24)}<b>+${r.coins.toLocaleString()}</b></span>`:''}${r.stars?`<span>${starIcon(24)}<b>+${r.stars.toLocaleString()}</b></span>`:''}</div>
    <div class="chxh2">全部道具（${cells.length}）</div><div class="cxg">${cells.map((c,i)=>chCell(c[0],c[1],c[2],c[3],D+(hot.length+i)*step)).join('')||'<span class="muted">没有道具</span>'}</div></div>`; }
{ const st=document.createElement('style'); st.textContent=`.chx{display:flex;flex-direction:column;align-items:center;gap:12px}
.chxbox{position:relative;width:120px;height:110px;display:flex;align-items:center;justify-content:center}.chxbox img{position:relative;z-index:1;filter:drop-shadow(0 4px 4px #0003)}
.chxglow{position:absolute;inset:-10px;border-radius:50%;background:radial-gradient(circle,#fff8c8 0,color-mix(in srgb,var(--cc2) 55%,#fff0) 45%,#fff0 70%);opacity:0;transform:scale(.4)}
.chx.anim .chxbox img{animation:chxshake .75s ease-in-out both}.chx.anim .chxglow{animation:chxglow .9s .6s ease-out both}
@keyframes chxshake{0%{transform:none}12%{transform:rotate(-9deg)}24%{transform:rotate(8deg)}36%{transform:rotate(-7deg)}48%{transform:rotate(6deg)}60%{transform:rotate(-3deg)}72%{transform:scale(1.18) translateY(-6px)}100%{transform:none}}
@keyframes chxglow{0%{opacity:0;transform:scale(.4)}35%{opacity:1;transform:scale(1.25)}100%{opacity:.35;transform:scale(1.05)}}
/* 道具卡（仓库页 / 开箱结果共用，2026-12-24） */
.cxg{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}
.cxc{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;padding:12px 6px 9px;border:1.5px solid var(--line);border-radius:12px;background:#fff;text-align:center;min-width:0;cursor:pointer;font:inherit;color:var(--ink)}
.cxc:hover{transform:translateY(-1px)}.cxc b{font-size:12.5px;line-height:1.25;word-break:break-word}
.cxc small{position:absolute;right:6px;bottom:4px;font:800 12px var(--sans);color:var(--ink2);background:#ffffffd9;border-radius:6px;padding:0 4px}.cxc b{margin-bottom:8px}
.cxi{width:48px;height:48px;display:flex;align-items:center;justify-content:center}.cxi img,.cxi svg{image-rendering:pixelated;max-width:48px;max-height:48px}
.cxc em{position:absolute;top:-9px;left:50%;transform:translateX(-50%);font:700 10.5px/1 var(--sans);font-style:normal;color:#fff;border-radius:999px;padding:3px 8px;white-space:nowrap}
.cxc.t1{border-color:#8fb8e3;background:#f3f8fe}.cxc.t1 em{background:#3b82c4}
.cxc.t2{border:2px solid #a77bd6;background:linear-gradient(160deg,#f4ecfd,#fff 65%);box-shadow:0 0 12px #a77bd655}.cxc.t2 em{background:#8a5ac0}.cxc.t2 .cxi{filter:drop-shadow(0 0 5px #b48be0)}
.cxc.t3{border:2px solid #e0b43a;background:linear-gradient(160deg,#fff4cc,#fff 65%);box-shadow:0 0 0 1px #f2c94c66,0 0 18px #f2c94c88}.cxc.t3 em{background:linear-gradient(90deg,#c9900f,#e8b923)}.cxc.t3 .cxi{filter:drop-shadow(0 0 7px #f2c94c)}
.cxc.t3::after{content:"";position:absolute;inset:0;border-radius:10px;background:linear-gradient(115deg,#fff0 35%,#fff9 50%,#fff0 65%) -150% 0/250% 100% no-repeat;animation:cxshine 2.6s ease-in-out infinite;pointer-events:none}
@keyframes cxshine{0%,40%{background-position:-150% 0}100%{background-position:150% 0}}
.cxtag{position:absolute;top:4px;right:4px;font:800 9.5px/1 var(--sans);font-style:normal;border-radius:5px;padding:2px 4px}.cxtag.nw{background:#e3463a;color:#fff}.cxtag.dp{background:#ecebe3;color:#8a8677}
.chx.anim .cxc{animation:chxpop .38s var(--d) cubic-bezier(.3,1.5,.5,1) both}
@keyframes chxpop{from{opacity:0;transform:translateY(14px) scale(.6)}to{opacity:1;transform:none}}
.chxhot{width:100%;border-radius:14px;padding:10px;background:linear-gradient(135deg,#fff8e1,#f5ecff);border:1px solid #ecd9a6}.chxh{font:800 13.5px var(--sans);color:#9a6200;margin:0 0 10px}
.chxcur{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.chxcur span{display:inline-flex;align-items:center;gap:6px;background:#fffaf0;border:1px solid #ecdcb4;border-radius:999px;padding:4px 14px 4px 6px}.chxcur b{font:800 15px var(--sans);color:#8a5a00}
.chxh2{align-self:flex-start;font:700 13px var(--sans);color:var(--ink2)}
.btn.cxgo{background:linear-gradient(180deg,#43b05a,#2e8a43);border-color:#2e8a43;color:#fff;box-shadow:0 3px 0 #1f6b31,0 6px 14px #2e8a4355;font-weight:800}.btn.cxgo:hover:not(:disabled){filter:brightness(1.06)}.btn.cxgo:disabled{background:#cfd8cf;border-color:#cfd8cf;box-shadow:none}
/* 宝箱页 */
.cxst{display:grid;grid-template-columns:260px minmax(0,1fr);gap:16px;align-items:start}.cxside{position:sticky;top:70px;display:flex;flex-direction:column;gap:8px}
.cxsb{display:flex;align-items:center;gap:10px;width:100%;border:1.5px solid var(--line);background:#fff;border-radius:14px;padding:8px 12px 8px 8px;cursor:pointer;text-align:left;font:inherit;color:var(--ink)}
.cxsb:hover{border-color:var(--cc2)}.cxsb.on{border:2px solid var(--cc1);background:linear-gradient(90deg,color-mix(in srgb,var(--cc2) 16%,#fff),#fff);box-shadow:0 4px 12px color-mix(in srgb,var(--cc1) 25%,#fff0)}
.cxsi{width:50px;height:50px;display:flex;align-items:center;justify-content:center;flex:0 0 auto}.cxsn{flex:1;min-width:0;display:flex;flex-direction:column}.cxsn b{font-size:14px}.cxsn small{font-size:10.5px;color:var(--muted);letter-spacing:.03em}
.cxsb em{font:800 18px var(--sans);font-style:normal;color:var(--cc1)}.cxsnote{font-size:12px;color:var(--muted);margin-top:4px}
.cxmain{display:flex;flex-direction:column;gap:16px;min-width:0}.cxmain>.card{margin:0}
.cxhero{position:relative;display:flex;align-items:center;gap:24px;overflow:hidden;background:radial-gradient(circle at 18% 50%,color-mix(in srgb,var(--cc2) 22%,#fff),#fffdf6 60%)}
.cxstage{position:relative;width:190px;height:170px;flex:0 0 auto;display:flex;align-items:center;justify-content:center}.cxstage img{position:relative;z-index:2;filter:drop-shadow(0 8px 6px #0003)}
.cxrays{position:absolute;inset:-20px;border-radius:50%;background:repeating-conic-gradient(color-mix(in srgb,var(--cc2) 35%,#fff0) 0 12deg,#fff0 12deg 30deg);mask:radial-gradient(circle,#000 25%,#0000 68%);-webkit-mask:radial-gradient(circle,#000 25%,#0000 68%)}
.cxglow{position:absolute;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,#fff8c8,color-mix(in srgb,var(--cc2) 45%,#fff0) 50%,#fff0 72%)}
.cxsp{position:absolute;z-index:3;font-style:normal;color:var(--cc2);font-size:18px;opacity:0}.cxsp.s1{left:22px;top:30px}.cxsp.s2{right:24px;top:52px;font-size:13px}.cxsp.s3{right:44px;bottom:26px;font-size:15px}
.cxstage.anim img{animation:cxbob 2.6s ease-in-out infinite}.cxstage.anim .cxrays{animation:cxspin 14s linear infinite}.cxstage.anim .cxglow{animation:cxpulse 2.6s ease-in-out infinite}.cxstage.anim .cxsp{animation:cxtw 2.2s ease-in-out infinite}.cxstage.anim .cxsp.s2{animation-delay:.7s}.cxstage.anim .cxsp.s3{animation-delay:1.4s}
@keyframes cxbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px) rotate(-2deg)}}@keyframes cxspin{to{transform:rotate(360deg)}}@keyframes cxpulse{50%{transform:scale(1.12);opacity:.8}}@keyframes cxtw{0%,100%{opacity:0;transform:scale(.5)}50%{opacity:1;transform:scale(1.1)}}
.cxhi{flex:1;min-width:0}.cxhi small{font:700 11.5px var(--sans);letter-spacing:.08em;color:var(--cc1)}.cxhi h2{margin:2px 0 8px}.cxhi p{margin:8px 0 0;font-size:13px}
.cxnums{display:flex;gap:12px}.cxnums span{display:flex;flex-direction:column;align-items:center;min-width:84px;padding:6px 12px;border-radius:12px;background:#fff;border:1px solid var(--line);font-size:12px;color:var(--ink2)}.cxnums b{font:800 24px var(--sans);color:var(--cc1);line-height:1.1}
.cxodds{position:absolute;top:14px;right:14px}
.cxcur{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:14px}.cxcurc{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:12px;background:#fffaf0;border:1px solid #ecdcb4}.cxcurc b{font-size:13.5px}.cxcurc small{margin-left:auto;font:700 12.5px var(--sans);color:#8a5a00;text-align:right}.cxcurc.rolls{background:#f4f2ea;border-color:var(--line)}.cxcurc.rolls small{color:var(--ink2)}
.cxtier{display:grid;grid-template-columns:150px minmax(0,1fr);gap:12px;align-items:center;padding:10px 0;border-top:1px dashed var(--line)}.cxtl{display:flex;flex-direction:column;gap:2px}.cxtl b{font:800 14px var(--sans)}.cxtl small{font-size:11.5px;color:var(--muted)}
.cxtier.t3 .cxtl b{color:#b7791f}.cxtier.t2 .cxtl b{color:#8a5ac0}.cxtier.t1 .cxtl b{color:#3b82c4}.cxtier .cxg{grid-template-columns:repeat(auto-fill,minmax(96px,1fr))}
.cxact{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.cxqty{display:flex;align-items:center;gap:6px}.cxqty>span{font:700 13px var(--sans);color:var(--ink2);margin-right:4px}.cxqty .btn{min-width:40px;padding:6px 10px}
.cxqty input{width:64px;text-align:center;padding:7px 4px;border:1px solid var(--line);border-radius:10px;font:700 15px var(--sans)}.cxbtns{display:flex;gap:10px}.cxbtns .btn{padding:10px 22px;font-size:15px}.cxbtns .cxgo{padding:10px 30px}.cxnone{width:100%}
.cxdet{position:fixed;z-index:10000;background:#fffdf6;border:1px solid var(--line);border-radius:12px;padding:10px 12px;box-shadow:0 10px 28px #0003;font-size:13px}.cxdet b{font-size:14px}.cxdet em{margin-left:8px;font:700 10.5px var(--sans);font-style:normal;color:#fff;border-radius:999px;padding:2px 7px;background:#3b82c4}.cxdet.t2 em{background:#8a5ac0}.cxdet.t3 em{background:#c9900f}.cxdet em.c0{background:#9a9686}.cxdet p{margin:6px 0;color:var(--ink2);line-height:1.45}.cxdet small{color:var(--muted)}
.cxodd p{margin:0 0 10px}.cxodd h4{margin:12px 0 6px}.cxodd table{width:100%;border-collapse:collapse;font-size:13px}.cxodd td{padding:5px 8px;border-bottom:1px solid var(--line)}.cxodd td:last-child{text-align:right;font-weight:800}.cxodd tr.t3 td:first-child{color:#b7791f;font-weight:700}.cxodd tr.t2 td:first-child{color:#8a5ac0;font-weight:700}.cxodd tr.t1 td:first-child{color:#3b82c4;font-weight:700}
html.dark .cxc,html.dark .cxsb,html.dark .cxnums span{background:#262b22}
@media(max-width:900px){.cxst{grid-template-columns:1fr}.cxside{position:static;flex-direction:row;overflow-x:auto;padding-bottom:10px}.cxside .hmh,.cxsnote{display:none}.cxsb{min-width:190px}.cxcur{grid-template-columns:1fr}}
@media(max-width:560px){.cxhero{flex-direction:column;gap:6px;text-align:center}.cxnums{justify-content:center}.cxodds{position:static}.cxtier{grid-template-columns:1fr}.cxact{flex-direction:column;align-items:stretch}.cxqty{justify-content:center}.cxbtns .btn{flex:1}}
@media(prefers-reduced-motion:reduce){.cxstage *,.cxc.t3::after{animation:none!important}}`; document.head.appendChild(st); }
function openChests(t,n){ n=Math.min(n,S.chests[t]||0); if(n<=0) return toast('没有这种宝箱'); S.chests[t]-=n; const r=mergeR(Array.from({length:n},()=>chestR(t)));
  const had={items:{},tm:{}}; Object.keys(r.items||{}).forEach(k=>had.items[k]=(S.items[k]||0)>0); (r.tms||[]).concat(r.tm?[r.tm]:[]).forEach(x=>had.tm[x]=!!(S.tm&&S.tm[x]));   /* 开之前就有的算「重复」 */
  give(r); S.chOpen=S.chOpen||{}; S.chOpen[t]=(S.chOpen[t]||0)+n; chSel=t; chQty=1; render(); const left=S.chests[t]||0;
  showRes({title:`${CHESTN[t]}${n>1?' ×'+n:''}`,sub:`还剩 ${left} 个${CHESTN[t]}`,body:chestBody(t,r,had),actions:[['再开 1 个',()=>openChests(t,1),'',left<1],[`十连开${left>=2&&left<10?`（${left} 个）`:''}`,()=>openChests(t,10),'cxgo',left<2]]});
  const g=$('#gpop'); if(g) chBindCells(g); }
function rollChest(st){ const w=[[80,20,0,0],[60,35,5,0],[35,45,18,2],[15,40,35,10]][st]; let x=Math.random()*100, t=1; for(let i=0;i<4;i++){ if(x<w[i]){ t=i+1; break; } x-=w[i]; } return t; }

{ const _g=genNpcs; genNpcs=function(){ _g(); S.npcsVer=2; }; const _d=genDuos; genDuos=function(){ _d(); S.duosVer=2; }; }
const TRIMG2={'Tate & Liza':["iVBORw0KGgoAAAANSUhEUgAAACUAAABBCAMAAABhJZ19AAAAkFBMVEUBAACg0PBomLgAAABAYIAgOFj40Lj4iIhwSEC4YGDYoHiwgFiAODhgYGCwsLD4+PgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvf4F8AAAAMHRSTlMA////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsqWH7AAACSElEQVR42o2Wi7LCIAxEC0sgPNr+/9/eBLBqAXvRcaZ4WELYQLft1gig7aERkXNuie37rpBTyAFYUOe57w2C/NACO07hoDquNqzEzvMQHWvbtLTCjkPFhCP5Ouz7GN9+HEddoJAamYN0YIQ0fEfeV0w+I7QB+4YKeV8ZiNg8p9kp5LPOlyWwKZW9UJyTByGlRTI29tYnnKIGYReQUN4nEioJy8vNBte4hCKPtSeQXhj/sg7aIlPCT4eJmkSe8eBDZFnnA+R0ox8sTc4YhCI79UvIGmMsEEXvB2WssSFEZWkNmQ5Zax6oWFFaiSnUqBBM/EW5hplAiwVUKaqUaAk1ywaZNyWYJMOONkSwdcI+o1ExW+5YDEGXby5Mp4zxG+MkmGzNm3IKlQ+XZZZaSCVEGPMxpUCXGZnFKUkfS4nhTVkwWPszs5ozqY3rmBK0FQ3RBnSDS+EpJkNyq4USO6UNvaoSVwXOmXvFQPZZEqBcO5nge12KUvb8mVpNqOsbxJ4rxv6SarskdlVF6jXFdZ1SDYxPqU7ZHkSvJ7ygF9WgTvFQmTNq46l5DKRK3oEtzCMUfYkNlH2mRMqqxS6KllTNZqPcTAw976hF/h9qHRj1LXxTk6uoBKe10UImq/fV3fbdgdeNV2JrY6mpA+WPUqmKlTEuRhMor2sJyDy5EeQ0LaVchZVmp3l1+NelNKOyVMutkFOeXUG3oTyKZSYMFN3PdH2JwL1rv/eNPRuG9wpRGg4/xDtW4sQDqIkun+Pi62j45r5fjO7P3+0P4W4VYcLaxhwAAAAASUVORK5CYII=", "iVBORw0KGgoAAAANSUhEUgAAACYAAABCCAMAAAAMhlTQAAAAkFBMVEUBAACg0PAAAABAYIAgOFhomLj4iIi4YGD40LjYoHhwSECAODiwgFj4+PhgYGCwsLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABUy+F4AAAAMHRSTlMA////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAsqWH7AAACY0lEQVR42o3W25rqIAwF4JKEU6D6/m+7V1LQ3RGc6Y2f9u/iFKjHsboI1/HbRcQsvHUPXIZEeDr74YOd5+mER97jeZ4L+DwdQQAK22NwiziKriI+aKfQL5YYxZDpnTJ2NXn18Hw+nyvHdKlSurEH1J5JKdMt2zyk02TVUjcTLL2SWJPdmOzWQRgzV0uh81vYIXQS1MW+hFGt3v9S+RuTerlSeNuoTS3iWoZS4l3eVRa1NLR6fGEWh3orXcmfEVozv8Gq1q3xbenIhoFCymRsMwYwCZQy5RDEH9q4GEImUyHC7eYtxpCSoRDDfnZRuUOBBdoqMKiUkslEO+UMKGWG44Vq2Rh7mwgT++CFyth2EmaarJtVd85Czhnz4QP54dQKIzcOcY4ULMZ0z4OqmFW7NRmGhBG3F1Ptrmyt3iyQmKqTaakd282+is3XdFh7KDyufaShrPW4GAKMYWosvVkztajabUKcXiufjaWMj9F3RUO9Fnum6lDoNaPUkoeOkim9qp/DCkaT2RJhlkWiDKa9ewj113B41MZVbqPVjjx3VT/ZLDeLG32a6ojh7eayE/LuS8YjZ8zvy/1YWB4xcmOfZ+WNbR3H0Xf5O9tvLfZByrVdOcZNXHwz7IoY13HynlffZZu4wWbcLyy+2dJl36nZa8hbZc5tsaFTepWaHamMjbhiV0H6LexGv1atttaIWjterJGuDsFrH45H8B+j1iWzg/6+x1dMS7n93Gvtf2CbOBW5MxLti2M8Rv35cqIFY378YA/5fLHZ+tA9/fP11nyx201hidvi+P1/dchXjn79c0f/ff8HzfcWonWnnn8AAAAASUVORK5CYII="]};
/* ---------- 金币、星尘的图，以及带图的奖励文字（Kris 2026-10-25）---------- */
IMG.stardust='iVBORw0KGgoAAAANSUhEUgAAABYAAAASCAMAAABo+94fAAAAeFBMVEX///8xMTEpY5xjnNZ7te8ZOnPec3P3paX/3t6cSkr///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACfiJbTAAAAKHRSTlMA/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7e7+LAAAAIdJREFUeNpl0FkShDAIBNAQ0ize/8DTxHJEbb98pEhgjBapjFdEZuVVEF2MVuGjdO0uk6yX488AdG5txwX8gxbe3UXOy3h+68l8GDuoLkydXWcm6j7cWpxmBixFH0fSzaugaMOLHxFBTm3zlR7hYckp5KkRvnlcTcRjf2Yc9LFPZ6jfRX/W/wNozQNynhGX2gAAAABJRU5ErkJggg==';
const coinIcon=(sz=18)=>`<svg class="ii" width="${sz}" height="${sz}" viewBox="0 0 32 32" role="img" aria-label="金币"><title>金币</title><circle cx="16" cy="16" r="14" fill="#f2c230" stroke="#a8780f" stroke-width="2"/><circle cx="16" cy="16" r="10" fill="#f8dc66" stroke="#d9a41c" stroke-width="1"/><text x="16" y="21.5" text-anchor="middle" font-size="14" font-weight="700" fill="#a8780f" font-family="sans-serif">P</text></svg>`;
const starIcon=(sz=18)=>`<span title="星尘" style="display:inline-flex">${iImg('stardust',sz)}</span>`;
function rtextH(r){ const o=[]; if(r.coins) o.push(`<span class="rw">${coinIcon(16)} <b>${r.coins}</b></span>`); if(r.stars) o.push(`<span class="rw">${starIcon(16)} <b>${r.stars}</b></span>`);
  ((r.tms||[]).concat(r.tm?[r.tm]:[])).forEach(t=>o.push(`<span class="rw">${iImg('tm_'+MV[TMS[t]][1],18)} TM${String(t).padStart(2,'0')} ${MV[TMS[t]][0]}</span>`));
  Object.keys(r.items||{}).forEach(k=>o.push(`<span class="rw">${iImg(k,18)} ${ITEMS[k][0]} ×${r.items[k]}</span>`)); if(r.chest) o.push(`<span class="rw">${chestIcon(18,2)} 稀有宝箱 ×1</span>`);
  return o.join(' ')||'<span class="muted">无</span>'; }
const questIcon=k=>({pull:()=>starIcon(30),qdone:()=>iImg('m_xp1',30),checkin:()=>coinIcon(30),wdone:()=>iImg('candy',30),fed:()=>iImg('berry',30),won:()=>iImg('m_xatk',30),caught:()=>iImg('ball',30),harvest:()=>iImg('br_sitrus',30),mine:()=>`<svg class="ii" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12q11-9 22 0" fill="none" stroke="#8b94a1" stroke-width="3"/><path d="M16 9L16 29" stroke="#8a5a33" stroke-width="3"/></svg>`,explore:()=>`<svg class="ii" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#fff" stroke="#3d8a5c" stroke-width="2"/><path d="M16 5l4 11-4 11-4-11z" fill="#d8473a"/><path d="M16 27l-4-11h8z" fill="#3d8a5c"/></svg>`,boss:()=>`<img src="${SPR[150]}" alt="" style="width:34px;height:34px;image-rendering:pixelated">`}[k]||(()=>iImg('candy',30)))();

$('#dbgboss').onclick=()=>{ if(!S.chosen) return toast('先选好起始宝可梦'); const id=bossRollH(), b=spawnBoss(bossIsLeg(id)?'p0':'alert','dbg'+Date.now(),'每小时刷新',Math.random,id); toast(`世界 Boss 刷新了：${SP[bossSp(b)][0]} Lv${b.lv}`); save(); render(); };
$('#dbgcm').onclick=()=>{ if(!S.chosen) return toast('先选好起始宝可梦'); cmFor(); if(S.cm.team.length+S.cm.list.length>=CM_MAX+3) return toast('今天的委托已经够多了'); const e={key:'sim-'+Date.now(),kind:Math.random()<.5?'email':'task'}, q=genCm(e), o=OTHERS[Math.floor(Math.random()*OTHERS.length)]; S.cm.team.push({key:e.key,kind:e.kind,k:q.k,t:q.t,r:q.r,cl:q.cl,by:o.n,c:0}); save(); toast(`${o.n} 完成了一条委托：${q.t}`); render(); };
$('#dbgbs').onclick=()=>{ if(!S.chosen) return toast('先选好起始宝可梦'); const b=spawnBoss('alert','sim-'+Date.now(),'告警：模拟（别的成员击败）'); S.bosses=S.bosses.filter(y=>y!==b); const o=OTHERS[Math.floor(Math.random()*OTHERS.length)]; S.bossShare.push({key:b.key,by:o.n,id:b.id,lv:b.lv,kind:b.kind,src:b.src,shiny:b.shiny,g:b.g,form:b.form,armor:b.armor,at:Date.now(),expire:shExp(Date.now()),c:0}); shCap(); save(); toast(`${o.n} 的队伍击败了 ${SP[bossSp(b)][0]} Lv${b.lv}`); render(); };
$('#dbgstar').onclick=()=>{ S.dbgStar=((S.dbgStar||0)+1)%6; toast('训练家卡片星星测试加成：+'+S.dbgStar); save(); render(); };

/* ---------- 日记（Kris 2026-10-25）：奖励、对战、抽宝可梦、获得宝可梦、进化、花费都记在这里，只保留最近 500 条 ---------- */
S.diary=S.diary||[]; let dctx=null, knownUids=null, seenH=null;
const DK={battle:['战斗','#c0463a'],reward:['奖励','#b8860b'],gacha:['抽卡','#7a4fb5'],mon:['宝可梦','#2f6b34'],evolve:['进化','#3b82c4'],explore:['探索','#2a8a8a'],auction:['拍卖','#a8641c'],trade:['交易','#8a5a9a'],rank:['段位','#c9a020'],spend:['花费','#6b6b6b']};
function dlog(k,x){ S.diary.push({t:Date.now(),k,x}); if(S.diary.length>500) S.diary.splice(0,S.diary.length-500); }
const dnm=m=>(m.shiny?'✨':'')+SP[m.id][0]+' Lv'+m.lv;
function diaryScan(){ const now=new Set(S.mons.map(m=>m.uid)); if(knownUids){ if(!dctx) S.mons.forEach(m=>{ if(!knownUids.has(m.uid)) dlog('mon',`获得宝可梦 ${dnm(m)}（${TABNAME[tab]||'其他'}）`); }); } knownUids=now;
  const hs=[['auction',S.auc&&S.auc.hist||[]],['trade',S.trade&&S.trade.hist||[]]]; if(seenH){ hs.forEach(([k,a])=>{ const seen=seenH[k]; a.forEach(t=>{ if(!seen.has(t)){ dlog(k,t); seen.add(t); } }); }); } else seenH={auction:new Set(hs[0][1]),trade:new Set(hs[1][1])}; }
{ const _give=give; give=function(r){ const out=_give.apply(this,arguments); if(dctx!=='battle'&&dctx!=='explore'&&r){ const t=rtext(r); if(t) dlog('reward',`${dctx||TABNAME[tab]||'奖励'}：获得 ${t}`); } return out; };
  const _pay=pay; pay=function(c){ const ok=_pay.apply(this,arguments); if(ok&&c>0) dlog('spend',`${TABNAME[tab]||'商场'}：花费 金币 ${c}`); return ok; };
  const _pull=pull; pull=function(n,ev){ const prev=lastPull; dctx='gacha'; try{ _pull.call(this,n,ev); } finally{ dctx=null; } if(lastPull!==prev&&lastPull.length) dlog('gacha',`${ev?EVP[ev].name+' ':''}抽宝可梦 ×${n}（星尘 -${n*10}）：`+lastPull.map(p=>(SP[p.id][3]>=3?'★':'')+(p.sh?'✨':'')+SP[p.id][0]+' Lv'+p.lv).join('、')); };
  const _id=itemDraw; itemDraw=function(n){ const n0=S.diary.length; dctx='抽道具'; try{ _id.call(this,n); } finally{ dctx=null; } if(S.diary.length>n0) dlog('spend',`抽道具 ×${n}：花费 金币 ${n===10?900:100}`); };
  const _oc=openChests; openChests=function(t,n){ dctx='开'+CHESTN[t]; try{ _oc.call(this,t,n); } finally{ dctx=null; } };
  const _ev=evolve; evolve=function(m,to){ const a=SP[m.id][0]; const out=_ev.apply(this,arguments); if(SP[m.id][0]!==a) dlog('evolve',`${a} 进化成了 ${dnm(m)}`); return out; };
  const _ec=exCollect; exCollect=function(i){ dctx='explore'; try{ const msg=_ec.apply(this,arguments); if(msg) dlog('explore',msg); return msg; } finally{ dctx=null; } };
  const _nr=npcRate; npcRate=function(){ const t=_nr.apply(this,arguments); dlog('rank',t); return t; };
  const _mp=mkPost; mkPost=function(op,body){ return _mp.apply(this,arguments).then(r=>{ if(r&&r.ok){ const nm=k=>k&&ITEMS[k]?ITEMS[k][0]:(k||''); if(op==='auc/list'&&body) dlog('auction',`上架拍卖：${nm(body.k)} ×${body.n}，起拍 ${body.start} 金币，${body.mins} 分钟`); else if(op==='auc/bid'&&body) dlog('auction',`出价 ${body.amount} 金币`); else if(op==='trade/post') dlog('trade','发布了一条交换，等别的训练家来换'); } return r; }); };
  const _bw=bWin; bWin=function(){ if(B){ B._won=1; } dctx='battle'; try{ _bw.apply(this,arguments); } finally{ dctx=null; } };
  const _dw=dWin; dWin=function(){ if(D){ D._won=1; } dctx='battle'; try{ _dw.apply(this,arguments); } finally{ dctx=null; } };
  const dres=(o,title,won,wild)=>{ if(!o||o._dl||!o.over) return; o._dl=1; const rw=(o.log||[]).filter(l=>typeof l==='string'&&l.startsWith('奖励：')).map(l=>l.slice(3)).join('；'); dlog('battle',`${won?'胜利':(wild?'逃跑 / 结束':'战败')} · ${title||'战斗'}`+(rw?` · 奖励：${rw}`:'')); };
  const _br=bRender; bRender=function(){ if(B&&B.over) dres(B,B.cfg&&(B.cfg.title||B.cfg.tag),B._won,B.cfg&&B.cfg.kind==='wild'); return _br.apply(this,arguments); };
  const _dr=dRender; dRender=function(){ if(D&&D.over) dres(D,D.title,D._won,false); return _dr.apply(this,arguments); }; }
let dfilter='all';

});
