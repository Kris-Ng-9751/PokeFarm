/* 我的宝可梦牧场 · 特别任务、研究所、紧急任务
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('19-quests#1',function(){
function sqPickWeek(){ const pick=(arr,n)=>{ const a=arr.slice(), o=[]; while(o.length<n&&a.length) o.push(a.splice(Math.floor(Math.random()*a.length),1)[0].id); return o; };
  const L=S.tl||1, de=SQ.filter(q=>q.type==='defeat'), br=SQ.filter(q=>q.type==='bring'), ok=(a,n)=>{ const f=a.filter(q=>q.tl<=L+12); return f.length>=n?f:a; };
  S.sqPick={d:pick(ok(de,4),4),b:pick(ok(br,4),4)}; }   /* 每周 8 个：4 个击败 + 4 个提交（Kris 2026-11-17） */
const sqVisible=()=>{ const P=S.sqPick||{d:[],b:[]}; return {week:SQ.filter(q=>!sqMile(q)&&(P.d.includes(q.id)||P.b.includes(q.id))),mile:SQ.filter(sqMile)}; };
function sqState(q){ if(S.sq[q.id]||(q.g==='mgc'&&S.mgcAll)) return 'done'; if(S.tl<q.tl) return 'lock'; if(q.type==='bring') return (S.items[q.k]||0)>=q.n?'ready':'open'; if(q.type==='lv') return S.tl>=q.n?'ready':'open'; if(q.type==='badge') return Object.keys(S.badges||{}).length>=q.n?'ready':'open'; if(q.type==='dex') return Object.keys(S.dex||{}).filter(i=>+i<=1025).length>=q.n?'ready':'open'; if(q.type==='f') return SQ_G[q.g]()>=q.n?'ready':'open'; return 'open'; }
function sqReward(q,extra){ const r={...q.r}; r.items={...(r.items||{})}; if(r.rare){ for(let i=0;i<r.rare;i++) Object.entries(rareDrop()).forEach(([k,v])=>r.items[k]=(r.items[k]||0)+v); delete r.rare; } give(r); S.sq[q.id]=1; return rtext(r)+(extra||''); }
const weekInfo=()=>{ const d=new Date(today()+'T00:00:00Z'), dow=(d.getUTCDay()+6)%7, mon=new Date(d.getTime()-dow*86400000).toISOString().slice(0,10); return {key:mon,left:7-dow}; };
function sqWeekly(){ const w=weekInfo(); if(S.sqWeek!==w.key||!S.sqPick){ S.sqWeek=w.key; SQ.forEach(q=>{ if(!sqMile(q)) delete S.sq[q.id]; }); sqPickWeek(); save(); }
  else if(S.sqPick.d.length+S.sqPick.b.length<8){ const P=S.sqPick, have=new Set([...P.d,...P.b]); const add=(arr,k,n)=>{ const a=arr.filter(q=>!have.has(q.id)); while(P[k].length<n&&a.length){ const q=a.splice(Math.floor(Math.random()*a.length),1)[0]; P[k].push(q.id); have.add(q.id); } }; add(SQ.filter(q=>q.type==='defeat'),'d',4); add(SQ.filter(q=>q.type==='bring'),'b',4); save(); }   /* 这周已经抽好 7 个的，补到 8 个，原来的不变 */
  return w; }
const sqRow=q=>{ const st=sqState(q), done=st==='done'; let title,desc,btn;
  if(q.type==='defeat'){ const root=rootOf(q.sp); title=`击败 ${SP[q.sp][0]} Lv${q.lv}`; desc=`赢了可以得到它的第一形态 ${SP[root][0]}（Lv5），还有 ${rtextH(q.r.rare?{...q.r,rare:0}:q.r)}${q.r.rare?` <span class="rw">稀有道具 ${q.r.rare} 份</span>`:''}`; btn=`<button class="btn red" data-sqf="${q.id}" ${st==='open'?'':'disabled'}>${done?'已完成':st==='lock'?'Lv'+q.tl+' 开放':'挑战'}</button>`; }
  else { title=q.t; desc=`奖励：${rtextH(q.r.rare?{...q.r,rare:0}:q.r)}${q.r.rare?` <span class="rw">稀有道具 ${q.r.rare} 份</span>`:''}`+(q.type==='bring'?` · 持有 ${S.items[q.k]||0}/${q.n}`:sqMile(q)?` · 进度 ${Math.min(sqCur(q),q.n)}/${q.n}`:''); btn=`<button class="btn" data-sqc="${q.id}" ${st==='ready'?'':'disabled'}>${done?'已完成':st==='lock'?'Lv'+q.tl+' 开放':st==='ready'?'领取':'未达成'}</button>`; }
  return `<div class="item" style="${st==='lock'?'opacity:.6':''}"><div class="l">${q.type==='defeat'?`<img src="${spf(q.sp)}" alt="" style="width:56px;height:56px;image-rendering:pixelated">`:q.type==='bring'?iImg(q.k,36):''}<div style="min-width:0"><b>${title}</b> ${done?'<span class="tag r4">完成</span>':''}<div class="muted">${desc}</div></div></div>${btn}</div>`; };

});
__PART('19-quests#2',function(){
MSI.crown="data:image/webp;base64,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";
let MSF='all';   /* 成就分类：all / grow / dex / col / bat / exp / ranch */
function rMS(){
  const msCat=q=>q.type==='f'?q.g:q.type, msIcon=q=>{ const c=msCat(q), M={lv:MSI.star,dex:MSI.ball,badge:MSI.medal,champ:MSI.crown,legend:MSI.crystal,shiny:DYI.sp,caught:MSI.pouch,won:DYI.sw,fed:null,mine:MSI.mountain,fish:MSI.fish,fossil:MSI.hourglass,owned:MSI.hand}; if(c==='mgc') return iImg(FORM_STONE[10034],44); if(c==='ttma') return `<img src="${spf(735,false)}" alt="">`; if(/^lgc/.test(c)) return `<img src="${spf(c==='lgca'?493:lgcShow(LGC_BOSS[+c.slice(3)]),false)}" alt="">`; return M[c]?`<img src="${M[c]}" alt="">`:iImg('br_sitrus',44); };
  /* 里程碑改成分类成就（Kris 2026-12-23）：上面总览（完成率、已完成 / 待领取 / 未完成、一键领取）；分类：训练家成长、图鉴收集、宝可梦收藏、战斗挑战、探索冒险、牧场任务；
     成就卡片有进度条和 %，可领取金色、已领取变淡打勾，未完成的写还差多少、有「前往」到对应玩法 */
  const MSC=[['grow','训练家成长','等级',['lv']],['dex','图鉴收集','图鉴、拥有数量',['dex','owned']],['col','宝可梦收藏','异色、捕捉',['shiny','caught']],['bat','战斗挑战','胜利、徽章、冠军、传奇',['won','badge','champ','legend','mgc','ttma','lgca','lgc0','lgc1','lgc2','lgc3','lgc4','lgc5','lgc6','lgc7','lgc8']],['exp','探索冒险','矿洞、钓鱼、化石',['mine','fish','fossil']],['ranch','牧场任务','喂食、紧急任务',['fed','urgn']]];
  const MSGO={lv:'wild',dex:'wild',owned:'gacha',shiny:'wild',caught:'wild',won:'arena',badge:'gym',champ:'e4',legend:'legend',mine:'mine',fish:'fish',fossil:'fossil',fed:'ranch',urgn:'urg'};
  const catOf=q=>(MSC.find(c=>c[3].includes(msCat(q)))||MSC[0]);
  const L=SQ.filter(sqMile), stc={ready:0,open:1,lock:1,done:2}, nDone=L.filter(q=>sqState(q)==='done').length, rdy=L.filter(q=>sqState(q)==='ready').length, pct=L.length?Math.round(1000*nDone/L.length)/10:0;
  const tierN=q=>{ const sib=L.filter(x=>msCat(x)===msCat(q)).sort((a,b)=>a.n-b.n), k=sib.indexOf(q); if(CHMS[msCat(q)]) return q.id==='mgcall'||q.id==='lgcrall'?'传说':'大师'; return ['初级','中级','高级','大师','传说','传说','传说'][Math.min(6,Math.round(k*(sib.length>3?4:2)/Math.max(1,sib.length-1)))]||''; };
  const msRow=q=>{ const st=sqState(q), c=catOf(q), cur=Math.min(sqCur(q),q.n), pc=Math.min(100,Math.round(100*cur/q.n)), r0=q.r.rare?{...q.r,rare:0}:q.r, stl={ready:'可领取',open:'进行中',lock:'进行中',done:'已领取'}[st];
    const btn=st==='ready'?`<button class="btn msget" data-sqc="${q.id}">领取</button>`:st==='done'?'<span class="msok">✓ 已领取</span>':`<button class="btn alt msgo" data-msgo="${CHMS[msCat(q)]?'x:'+msCat(q):MSGO[msCat(q)]||'ranch'}">前往 ›</button>`;
    return `<div class="msc ${st}"><span class="msi">${msIcon(q)}</span><div class="msm"><div class="msh"><b>${q.t}</b><span class="msst ${st}">${stl}</span></div><small class="mscat">${c[1]} · ${tierN(q)}成就</small>
      <div class="msp"><div class="bar"><i style="width:${pc}%"></i></div><b>${pc}%</b></div><div class="msd">进度 ${cur.toLocaleString()} / ${q.n.toLocaleString()}${st==='open'||st==='lock'?` · 还差 ${(q.n-cur).toLocaleString()}`:''}</div>
      <div class="msrw">奖励：${rtext(r0)?rtextH(r0):''}${q.r.rare?` <span class="rw">稀有道具 ${q.r.rare} 份</span>`:''}${q.id==='mgcall'?' · 称号「超级进化大师」':''} · 训练家经验 +30</div></div><div class="msa">${btn}</div></div>`; };
  const cat=MSC.find(c=>c[0]===MSF)?MSF:'all', inCat=q=>cat==='all'||catOf(q)[0]===cat, V=L.filter(inCat).sort((a,b)=>stc[sqState(a)]-stc[sqState(b)]||sqCur(b)/b.n-sqCur(a)/a.n), todo=V.filter(q=>sqState(q)!=='done'), done=V.filter(q=>sqState(q)==='done');
  const tabB=(k,l,sub,list)=>{ const d=list.filter(q=>sqState(q)==='done').length, r=list.filter(q=>sqState(q)==='ready').length; return `<button class="mstab ${cat===k?'on':''}" data-msf="${k}">${k==='all'?'':`<span class="msti">${msIcon(list[0])}</span>`}<span><b>${l}${r?` <i class="msdot">${r}</i>`:''}</b><small>${sub?sub+' · ':''}${d}/${list.length}</small></span></button>`; };
  $('#main').innerHTML=`<section class="panel"><div class="card xhero ckh"><div class="xart" style="background-image:url(${XART.daily})"></div><div class="xin"><h2 class="xt"><span class="xi">${iImg('ball',30)}</span>训练家成就</h2><div class="muted">达成目标领奖励，每个只能领一次。</div></div></div>
  <div class="card msov"><div class="msring" style="--p:${pct}"><b>${pct}%</b><small>完成率</small></div><div class="msovs"><div><b>${nDone}</b><span>已完成</span></div><div class="r"><b>${rdy}</b><span>待领取</span></div><div><b>${L.length-nDone-rdy}</b><span>未完成</span></div></div><div class="msovr"><div class="muted">已完成 ${nDone} / ${L.length}</div><button class="btn msget" id="msall" ${rdy?'':'disabled'}>一键领取（${rdy} 个）</button></div></div>
  <div class="mstabs">${tabB('all','全部','',L)}${MSC.map(c=>tabB(c[0],c[1],'',L.filter(q=>catOf(q)[0]===c[0]))).join('')}</div>
  <div class="card"><div class="msg2">${todo.map(msRow).join('')||'<div class="muted">这一类的成就都领完了！</div>'}</div>${done.length?`<details class="pz-fold cmfold"><summary>已领取 ${done.length} 个</summary><div class="msg2">${done.map(msRow).join('')}</div></details>`:''}</div></section>`;
  document.querySelectorAll('[data-msf]').forEach(b=>b.onclick=()=>{ MSF=b.dataset.msf; rMS(); });
  document.querySelectorAll('[data-msgo]').forEach(b=>b.onclick=()=>{ const g=b.dataset.msgo; if(g.startsWith('x:')) CHMS[g.slice(2)].go(); else go(g); });
  document.querySelectorAll('[data-sqc]').forEach(b=>b.onclick=()=>{ const q=SQ.find(x=>x.id===b.dataset.sqc); if(sqState(q)!=='ready') return; rwRun('领取里程碑奖励',()=>q.t+'：'+sqReward(q)+'；'+tgain(30)); render(); });
  $('#msall').onclick=()=>{ const L2=SQ.filter(q=>sqMile(q)&&sqState(q)==='ready'); if(!L2.length) return; rwRun(`一键领取 ${L2.length} 个里程碑`,()=>{ const rs=[]; L2.forEach(q=>{ rs.push(q.t+'：'+sqReward(q)); }); rs.push(tgain(30*L2.length)); return rs; }); render(); };
}
const fmtD=ms=>ms>=864e5?`${Math.floor(ms/864e5)} 天 ${Math.floor(ms%864e5/36e5)} 小时`:fmtT(ms);   /* 超过一天写「几天几小时」 */
/* 特别任务一键完成（Kris 2026-12-26）：只把「提交任务」里道具够的全部交了；挑战任务（要打的）不动 */
const sqBringReady=()=>{ const need={}; return sqVisible().week.filter(q=>{ if(q.type!=='bring'||sqState(q)!=='ready') return false; const k=q.k; if((S.items[k]||0)-(need[k]||0)<q.n) return false; need[k]=(need[k]||0)+q.n; return true; }); };
function sqBringAll(){ const L=sqBringReady(); if(!L.length) return; rwRun(`一键完成提交任务 ${L.length} 个`,()=>{ const out=[]; L.forEach(q=>{ if(sqState(q)!=='ready'||(S.items[q.k]||0)<q.n) return; S.items[q.k]-=q.n; out.push((q.t||'特别任务')+`（交出 ${ITEMS[q.k][0]} ×${q.n}）：`+sqReward(q)); }); out.push(tgain(30*L.length)); return out; }); render(); }
function rSQ(){
  const wk=sqWeekly();
  const row=sqRow;
  const sqCard=q=>{ const st=sqState(q), done=st==='done', df=q.type==='defeat', rw=`<span class="sqrl">奖励</span>${(()=>{ const r0=q.r.rare?{...q.r,rare:0}:q.r; return rtext(r0)?rtextH(r0):''; })()}${q.r.rare?` <span class="rw">稀有道具 ${q.r.rare} 份</span>`:''}`;
    const left=df?`<img class="sqsp" src="${spf(q.sp)}" alt="">`:`<span class="sqit">${iImg(q.k,64)}</span>`;
    const title=df?`击败 ${SP[q.sp][0]} Lv${q.lv}`:q.t, desc=df?`赢了可以得到它的第一形态 ${SP[rootOf(q.sp)][0]}（Lv5）！`:`收集并提交 ${q.n} 个${(ITEMS[q.k]&&ITEMS[q.k][0])||''}。`;
    const have=S.items[q.k]||0, btn=df?`<button class="btn red sqbtn" data-sqf="${q.id}" ${st==='open'?'':'disabled'}>${st==='lock'?'Lv'+q.tl+' 开放':'⚔ 前往挑战'}</button>`:`<button class="btn sqbtn ${st==='ready'?'sqsub':''}" data-sqc="${q.id}" ${st==='ready'?'':'disabled'}>${st==='lock'?'Lv'+q.tl+' 开放':st==='ready'?'提交材料':`还差 ${Math.max(0,q.n-have)} 个`}</button>`;
    return `<div class="sqc ${df?'df':'br'} ${done?'dn':''} ${st==='lock'?'lk':''}"><div class="sql">${left}</div><div class="sqm"><div class="sqtt"><b>${title}</b><span class="sqtg ${df?'':'br'}">${df?'击败任务':'提交任务'}</span>${!df&&st==='ready'?'<span class="sqtg ok">材料充足</span>':''}</div><div class="sqd">${desc}</div><div class="sqrw">${rw}${df?'':`<span class="sqhold">持有 <b>${S.items[q.k]||0}</b> / ${q.n}</span>`}</div></div><div class="sqr">${done?'<span class="sqok"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg> 已完成</span>':btn}</div></div>`; };
  const SQI={"crown":"data:image/webp;base64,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"};
  /* 一键完成（2026-12-26）在下面：只提交道具，挑战任务不动 */
  /* 特别任务改版（Kris 2026-12-23）：上面统计（本周任务 / 已完成 / 可提交 / 下次刷新倒计时）；挑战任务、提交任务分两区，能做的排前面、完成的折叠；提交前先确认 */
  const v=sqVisible(), wkEnd=(Math.floor((Date.now()+288e5)/864e5)+wk.left)*864e5-288e5, ord={ready:0,open:1,lock:2,done:3};
  const zone=(L,title,ic,cls)=>{ const so=L.slice().sort((a,b)=>ord[sqState(a)]-ord[sqState(b)]), live=so.filter(q=>sqState(q)!=='done'), dn=so.filter(q=>sqState(q)==='done');
    return `<div class="card sqzone ${cls}"><h2 class="sqh2"><span>${ic}</span>${title} <span class="muted" style="font-weight:400">${L.length-dn.length} 个待完成 · ${dn.length}/${L.length} 已完成</span></h2><div class="sqg">${live.map(sqCard).join('')||'<div class="muted">这一类本周都完成了！</div>'}</div>${dn.length?`<details class="pz-fold cmfold"><summary>已完成 ${dn.length} 个</summary><div class="sqg">${dn.map(sqCard).join('')}</div></details>`:''}</div>`; };
  const W=v.week, nDone=W.filter(q=>sqState(q)==='done').length, nRdy=W.filter(q=>q.type==='bring'&&sqState(q)==='ready').length;
  $('#main').innerHTML=`<section class="panel"><div class="card xhero ckh"><div class="xart" style="background-image:url(${XART.daily})"></div><div class="xin"><h2 class="xt"><span class="xi">${iImg('b_ultra',30)}</span>训练家悬赏令</h2><div class="muted">每周悬赏，完成领稀有奖励。</div></div></div>
  <div class="cmstats"><div class="cmstat"><b>${W.length}</b><span>本周任务</span></div><div class="cmstat run"><b>${nDone}</b><span>已完成</span></div><div class="cmstat ${nRdy?'ready':''}"><b>${nRdy}</b><span>可以提交</span></div><div class="cmstat"><b data-sqend="${wkEnd}">${fmtD(wkEnd-Date.now())}</b><span>下次刷新（星期一 0 点）</span></div></div>
  ${zone(W.filter(q=>q.type==='defeat'),'挑战任务',`<img src="${SQI.crown}" width="26" height="26" alt="">`,'df')}
  ${zone(W.filter(q=>q.type!=='defeat'),'提交任务',iImg('br_sitrus',28),'br')}</section>`;
  { const z=document.querySelector('.sqzone.br .sqh2'), n=sqBringReady().length; if(z) z.insertAdjacentHTML('beforeend',`<button class="btn sqsub sqall" id="sqall" ${n?'':'disabled'} title="只完成提交任务（交出道具），挑战任务不受影响">一键完成${n?`（${n}）`:''}</button>`); const a=$('#sqall'); if(a) a.onclick=sqBringAll; }
  { clearInterval(rSQ.__t); const e=document.querySelector('[data-sqend]'); if(e){ const t=+e.dataset.sqend; rSQ.__t=setInterval(()=>{ if(!e.isConnected) return clearInterval(rSQ.__t); e.textContent=fmtD(Math.max(0,t-Date.now())); },60000); } }
  /* 提交任务：先弹确认（消耗多少、提交后剩多少、得到什么） */
  document.querySelectorAll('[data-sqc]').forEach(b=>b.onclick=()=>{ const q=SQ.find(x=>x.id===b.dataset.sqc); if(sqState(q)!=='ready') return;
    const doIt=()=>{ if(sqState(q)!=='ready') return; if(q.type==='bring') S.items[q.k]-=q.n; rwRun('领取特别任务奖励',()=>(q.t||'特别任务')+'：'+sqReward(q)+'；'+tgain(30)); render(); };
    if(q.type!=='bring') return doIt(); const have=S.items[q.k]||0, r0=q.r.rare?{...q.r,rare:0}:q.r;
    showRes({title:'提交材料',body:`<div class="sqcf"><div class="sqcfi">${iImg(q.k,56)}<div><b>${ITEMS[q.k][0]} ×${q.n}</b><small>持有 ${have} → 提交后剩 ${have-q.n}</small></div></div><div class="sqcfr"><small>得到</small><div>${rtext(r0)?rtextH(r0):''}${q.r.rare?` <span class="rw">稀有道具 ${q.r.rare} 份</span>`:''}${q.id==='mgcall'?' · 称号「超级进化大师」':''} · 训练家经验 +30</div></div></div>`,
      actions:[['确认提交',()=>{ $('#gpop').hidden=true; doIt(); },'sqsub'],['取消',()=>{ $('#gpop').hidden=true; },'alt']]}); });
  document.querySelectorAll('[data-sqf]').forEach(b=>b.onclick=()=>{ const q=SQ.find(x=>x.id===b.dataset.sqf); if(sqState(q)!=='open') return; if(monCnt()>=monCap()) return toast(capMsg());
    startBattle({kind:'npc',tag:'特别任务',foe:{id:q.sp,lv:q.lv},foes:[{id:q.sp,lv:q.lv}],title:`特别任务 · ${SP[q.sp][0]}`,onWin:()=>{ const root=rootOf(q.sp); S.mons.push({uid:S.nuid++,id:root,lv:5,exp:0,shiny:rollShiny(),g:gRoll(root)}); return `得到了第一形态 ${SP[root][0]}！`+sqReward(q)+'；'+tgain(40); }}); });
}
/* ---------- 图鉴研究所（Kris 2026-10-27）：地区 / 属性 / 进化 / 异色 / 样子 五种研究，各有进度和奖励，每一档只能领一次 ---------- */
const LAB_SECS=[['reg','地区'],['ty','属性'],['evo','进化'],['sh','异色'],['fm','样子']];
let labSec='reg', labRw=false, labTok=0; const LAB_CH=12;   /* 进化 / 样子页一次有上千张内嵌图，一口气塞进页面会卡：先画前 36 张，其余分批补上 */

});
__PART('19-quests#3',function(){
const tyIcon=(t,sz=28)=>`<svg viewBox="0 0 512 512" width="${sz}" height="${sz}" fill="none" style="display:block">${TYSVG[t]||TYSVG['一般']}</svg>`;
const LB=()=>(S.lab=S.lab||{c:{}});
let LAB_M=null, LAB_OS=null;   /* 一次渲染里 labEntries 会被调很多次（每个分页标签、累计进度……）：同一次调用里的结果和「拥有」集合只算一遍 */
const labMemo=fn=>{ if(LAB_M) return fn(); LAB_M={}; LAB_OS=new Set(S.mons.map(m=>m.id)); LAB_SS=null; try{ return fn(); } finally{ LAB_M=null; LAB_OS=null; LAB_SS=null; } };
const labOwn=id=>!!((S.dex&&S.dex[id])||(LAB_OS?LAB_OS.has(id):S.mons.some(m=>m.id===id)));
let LAB_SS=null;
const labShiny=id=>{ if(S.dexS&&S.dexS[id]) return true; if(LAB_M){ if(!LAB_SS) LAB_SS=new Set(S.mons.filter(m=>m.shiny).map(m=>m.id)); return LAB_SS.has(id); } return S.mons.some(m=>m.id===id&&m.shiny); };
const lab1025=()=>Object.keys(SP).map(Number).filter(i=>i<=1025);
let LAB_FAMS=null;
const labFams=()=>{ if(LAB_FAMS) return LAB_FAMS; const to=new Set(); Object.values(EVO).forEach(a=>a.forEach(e=>to.add(e.to))); LAB_FAMS=Object.keys(EVO).map(Number).filter(k=>!to.has(k)).map(r=>{ const out=[r], q=[r]; while(q.length){ const x=q.pop(); (EVO[x]||[]).forEach(e=>{ if(!out.includes(e.to)){ out.push(e.to); q.push(e.to); } }); } return out.sort((a,b)=>a-b); }); return LAB_FAMS; };
const labTiers=(total,fr,cpp,spp,rareFull)=>fr.map(f=>({need:Math.ceil(total*f),lab:f>=1?'全部':Math.round(f*100)+'%',r:{coins:Math.round(total*f*cpp),stars:Math.round(total*f*spp),rare:f>=1?rareFull:0}}));
function labEntries(sec){ if(LAB_M){ return LAB_M[sec]||(LAB_M[sec]=labEntries0(sec)); } return labMemo(()=>labEntries(sec)); }
function labEntries0(sec){
  if(sec==='reg') return Array.from({length:9},(_,i)=>{ const g=i+1, ids=lab1025().filter(id=>SP[id][9]==g); return {key:'reg'+g,t:`${TR.regions[i].region_zh}地区（第 ${g} 代）`,nm:`${TR.regions[i].region_zh}地区`,gen:g,pct:1,ids,have:ids.filter(labOwn).length,total:ids.length,tiers:labTiers(ids.length,[.5,1],60,.5,2),own:labOwn}; });
  if(sec==='ty') return TYPES.map(t=>{ const ids=lab1025().filter(id=>SP[id][2]===t||SP[id][8]===t); return {key:'ty'+t,t:`${t}系`,nm:`${t}系`,tyk:t,pct:1,ids,have:ids.filter(labOwn).length,total:ids.length,tiers:labTiers(ids.length,[.5,1],45,.4,1),own:labOwn}; });
  if(sec==='evo') return labFams().map(f=>{ const n=f.length; return {key:'evo'+f[0],t:`${SP[f[0]][0]} 一套进化`,nm:`${SP[f[0]][0]} 一套进化`,evo:1,etk:SP[f[0]][2],ids:f,have:f.filter(labOwn).length,total:n,sprites:1,tiers:[{need:n,lab:'集齐',r:{coins:250*n,stars:3*n,items:{candy:n-1},rare:n>=5?1:0}}],own:labOwn}; });
  if(sec==='sh') return Array.from({length:9},(_,i)=>{ const g=i+1, ids=lab1025().filter(id=>SP[id][9]==g), T=[[1,15,2000,1],[5,50,6000,1],[10,120,15000,2],[20,300,40000,4]].filter(x=>x[0]<=ids.length); return {key:'sh'+g,t:`${TR.regions[i].region_zh}地区的异色`,nm:`${TR.regions[i].region_zh}地区的异色`,gen:g,ball:1,ids,have:ids.filter(labShiny).length,total:ids.length,tiers:T.map(([n,st,c,r])=>({need:n,lab:n+' 只',r:{coins:c,stars:st,rare:r}})),own:labShiny,absolute:1}; });
  const out=[]; Object.keys(FORMS).forEach(b=>{ const l=FORMS[b].filter(f=>!PRIMALF.has(f)); if(!l.length) return; out.push({key:'fa'+b,t:`${SP[b][0]} 的地区样子`,nm:`${SP[b][0]} 的地区样子`,base:+b,ids:l,have:l.filter(labOwn).length,total:l.length,sprites:1,tiers:[{need:l.length,lab:'集齐',r:{coins:800*l.length,stars:10*l.length,items:{candy:2},rare:0}}],own:labOwn}); });
  Object.keys(MEGA).forEach(b=>{ const l=MEGA[b], pr=l.every(f=>PRIMALF.has(f)), lb=pr?'的原始样子':'的 Mega 样子'; out.push({key:'fm'+b,t:`${SP[b][0]} ${lb}`,nm:`${SP[b][0]} ${lb}`,base:+b,ids:l,have:l.filter(f=>S.megaSeen&&S.megaSeen[f]).length,total:l.length,sprites:1,tiers:[{need:l.length,lab:pr?'回归过':'都变过',r:{coins:600*l.length,stars:8*l.length,items:{m_xp3:1},rare:0}}],own:f=>!!(S.megaSeen&&S.megaSeen[f]),hint:pr?'携带宝珠，在战斗里原始回归一次，就记录下来':'在战斗里 Mega 进化一次，就记录下来'}); });
  return out; }
const labDone=(e,i)=>!!LB().c[e.key+':'+i];
const labState=(e,i)=>labDone(e,i)?'done':e.have>=e.tiers[i].need?'ready':'open';
function labClaim(e,i){ if(labState(e,i)!=='ready') return ''; const r={...e.tiers[i].r}; r.items={...(r.items||{})}; if(r.rare){ for(let k=0;k<r.rare;k++) Object.entries(rareDrop()).forEach(([a,v])=>r.items[a]=(r.items[a]||0)+v); delete r.rare; } give(r); LB().c[e.key+':'+i]=1; return `${e.t}（${e.tiers[i].lab}）：`+rtext(r); }
/* 研究奖励（Kris 2026-11-07）：五种研究里达成的档位累计起来（不用先领，达成就算），到了就能领一次的累计奖励 */
const LAB_RW=[[5,{coins:1000,stars:10}],[10,{coins:2000,stars:20,items:{candy:2}}],[25,{coins:4000,stars:40,rare:1}],[50,{coins:8000,stars:70,items:{m_xp3:2}}],[75,{coins:12000,stars:100,rare:1}],[100,{coins:20000,stars:150,rare:2}],[150,{coins:30000,stars:200,items:{m_xp4:2}}],[200,{coins:45000,stars:300,rare:3}],[300,{coins:70000,stars:450,rare:4}],[400,{coins:100000,stars:600,rare:5}],[500,{coins:150000,stars:800,rare:6,items:{b_beast:5}}],[0,{coins:300000,stars:1500,rare:10,items:{b_beast:10}}]];
function labProg(){ let cur=0,total=0; LAB_SECS.forEach(([k])=>labEntries(k).forEach(e=>e.tiers.forEach((t,i)=>{ total++; if(labState(e,i)!=='open') cur++; }))); return {cur,total}; }
const labPRow=(n,i,pg)=>{ const need=n||pg.total; return {i,need,r:LAB_RW[i][1],done:!!LB().p&&!!LB().p[i],ready:pg.cur>=need}; };
function labPClaim(i){ const pg=labProg(), x=labPRow(LAB_RW[i][0],i,pg); if(x.done||!x.ready) return ''; const r={...x.r}; r.items={...(r.items||{})}; if(r.rare){ for(let k=0;k<r.rare;k++) Object.entries(rareDrop()).forEach(([a,v])=>r.items[a]=(r.items[a]||0)+v); delete r.rare; } give(r); (LB().p=LB().p||{})[i]=1; return `累计研究 ${x.need} 档：`+rtext(r); }
function labReadyCount(){ return labMemo(labReadyCount0); }
function labReadyCount0(){ let n=0; try{ LAB_SECS.forEach(([k])=>labEntries(k).forEach(e=>e.tiers.forEach((t,i)=>{ if(labState(e,i)==='ready') n++; }))); const pg=labProg(); LAB_RW.forEach(([m],i)=>{ const x=labPRow(m,i,pg); if(x.ready&&!x.done) n++; }); }catch(x){} return n; }
/* 精灵图的画布大小不统一（地区样子、Mega 常常画布小很多）：加载后裁掉透明边，再按固定的框放大，大小比例才接近 */
/* 精灵图自动裁边（Kris 2026-12-25）：不同来源的精灵图画布留白不一样（第 8 代以后几乎没留白，旧的 96×96 留很多），放在卡片里大小差很多。
   主画面、抽卡结果里的方形精灵图载入后自动裁掉透明边，再按原来的框放大，大小就一致。战斗画面不动（体型大小要保留）；加 data-notrim 可以跳过 */
const SPTRM=new Map(), SPRO=new ResizeObserver(es=>es.forEach(e=>{ if(e.target.offsetWidth){ SPRO.unobserve(e.target); spTrim(e.target); } }));   /* 还没显示（弹窗还藏着）的图，等它有大小再裁 */
function spTrim(im){ if(im.__tr||im.style.objectViewBox||im.closest('[data-notrim],.garena')) return; if(getComputedStyle(im).imageRendering!=='pixelated') return;
  const go=()=>{ if(im.__tr) return; const w=im.naturalWidth,h=im.naturalHeight; if(w<32||h<32) return; const R={width:im.offsetWidth,height:im.offsetHeight}; if(!R.width){ SPRO.observe(im); return; } if(R.width<24||Math.abs(R.width-R.height)>4) return;   /* 用排版大小，不受翻牌动画的 transform 影响 */
    let v=SPTRM.get(im.src); if(v===undefined){ try{ const c=document.createElement('canvas'); c.width=w; c.height=h; const x=c.getContext('2d'); x.drawImage(im,0,0); const d=x.getImageData(0,0,w,h).data; let t=h,b=-1,l=w,r=-1; for(let j=0;j<h;j++) for(let i=0;i<w;i++) if(d[(j*w+i)*4+3]>20){ if(j<t)t=j; if(j>b)b=j; if(i<l)l=i; if(i>r)r=i; }
      if(b<0){ v=null; } else { const cw=r-l+1, ch=b-t+1, s=Math.max(cw,ch), px=Math.max(0,Math.floor((s-cw)/2)), py=Math.max(0,s-ch);   /* 裁成正方形，脚底贴齐，宽的居中 */
        v=s/Math.max(w,h)>.9?null:`inset(${Math.max(0,t-py)}px ${Math.max(0,w-1-r-px)}px ${Math.max(0,h-1-b)}px ${Math.max(0,l-px)}px)`; } }catch(e){ v=null; } SPTRM.set(im.src,v); }
    im.__tr=1; if(!v) return; im.style.width=R.width+'px'; im.style.height=R.height+'px'; im.style.objectFit='contain'; im.style.objectViewBox=v; };
  if(im.complete&&im.naturalWidth) go(); else im.addEventListener('load',go,{once:true}); }
function spTrimIn(root){ if(!root||!root.querySelectorAll) return; if(root.tagName==='IMG') spTrim(root); root.querySelectorAll('img').forEach(spTrim); }
{ const IN=n=>n.closest&&n.closest('#main,#gpop,#gcine,#xpop,.nhall');   /* 孵化结果（.nhall）、重复宝可梦回收中心（#xpop）也裁边，大小才一致（Kris 2026-12-27） */
  const MO=new MutationObserver(ms=>{ for(const m of ms) m.addedNodes.forEach(n=>{ if(n.nodeType===1&&(IN(n)||n.id==='gpop'||n.id==='gcine'||n.querySelector&&n.querySelector('#gpop,#gcine,.nhall'))) spTrimIn(n); }); });
  const arm=()=>{ MO.observe(document.body,{childList:true,subtree:true}); document.querySelectorAll('#main,#gpop,#gcine').forEach(spTrimIn); };
  if(document.body) arm(); else document.addEventListener('DOMContentLoaded',arm); }
function trimImgs(sel){ document.querySelectorAll(sel).forEach(im=>{ const fit=()=>{ try{ const w=im.naturalWidth,h=im.naturalHeight; if(!w||!h) return; const c=document.createElement('canvas'); c.width=w; c.height=h; const x=c.getContext('2d'); x.drawImage(im,0,0); const d=x.getImageData(0,0,w,h).data; let t=h,b=-1,l=w,r=-1; for(let j=0;j<h;j++) for(let i=0;i<w;i++) if(d[(j*w+i)*4+3]>20){ if(j<t)t=j; if(j>b)b=j; if(i<l)l=i; if(i>r)r=i; } if(b<0) return; im.style.objectViewBox=`inset(${t}px ${w-1-r}px ${h-1-b}px ${l}px)`; }catch(e){} }; if(im.complete) fit(); else im.onload=fit; }); }
const labTierNm=(e,t)=>e.pct?(t.lab==='全部'?'100% 完整奖励':t.lab+' 研究奖励'):e.absolute?`收集 ${t.lab}`:t.lab+'奖励';
const labRwH=r=>`${rtextH({...r,rare:0})}${r.rare?` <span class="rw">稀有道具 ×${r.rare}</span>`:''}`;
function labNodes(e){ return `<div class="lrnodes">${e.tiers.map((t,i)=>{ const st=labState(e,i), left=Math.max(0,t.need-e.have);
  return `<div class="lrnd ${st}"><div class="lrndh"><b>${labTierNm(e,t)}</b><span class="lrnds">${st==='done'?'✓ 已领取':st==='ready'?'可领取':'未达成'}</span></div><div class="lrndr">${labRwH(t.r)}</div>${st==='ready'?`<button class="btn" data-lab="${e.key}:${i}">领取</button>`:st==='open'?`<small>需要 ${t.need} ${e.absolute?'只':'种'} · 还差 ${left}</small>`:''}</div>`; }).join('')}</div>`; }
let labDet=null, labDetF='all';
function rLab(){ labMemo(rLab0); }
/* ---------- 图鉴研究所的大木博士（Kris 2026-12-26）：站在统计区左边，对话气泡跟着研究进度说话；点博士换一句小知识；领到奖励时跳一下庆祝；字一个一个打出来 ---------- */
const LBOAK={last:'',claimed:null,tip:-1,tipKey:'',cel:0,typing:0,st:null,shown:{}};
const LBOAK_TIPS=['研究分成地区、属性、进化、异色、样子五种，每达成一档，累计研究进度就 +1。','达成就算进度，不用先领奖励；奖励会一直留着等你来领。','地区研究收集到一半、全部集齐各领一次，先挑快完成的地区吧！','进化研究要把整条进化线都登记进图鉴才算完成。','异色宝可梦也算研究！遇到闪闪发光的宝可梦可别错过。','样子研究要见过各种不同的样子，Mega 进化要在战斗里变过才算。','奖励里的稀有道具，是我特别从研究所仓库拿出来的哦。'];
function lbOakLine(){ const pg=labProg(), prs=LAB_RW.map(([m],i)=>labPRow(m,i,pg)), pnext=prs.find(x=>!x.ready), rdy=labReadyCount0();
  let claimed=prs.filter(x=>x.done).length; try{ LAB_SECS.forEach(([k])=>labEntries(k).forEach(e=>e.tiers.forEach((t,i)=>{ if(labDone(e,i)) claimed++; }))); }catch(e){}
  const key=[pg.cur,rdy,claimed].join(':'), cel=LBOAK.claimed!=null&&claimed>LBOAK.claimed; LBOAK.claimed=claimed; if(cel) LBOAK.cel=Date.now();
  if(LBOAK.tip>=0&&LBOAK.tipKey===key) return LBOAK_TIPS[LBOAK.tip%LBOAK_TIPS.length]; LBOAK.tip=-1;
  if(LBOAK.st&&LBOAK.st.key===key) return LBOAK.st.line;   /* 同一个状态下说过的话（欢迎、又完成了……）先留着，不会一刷新就换掉 */
  const S0=S.labOak||(S.labOak={}), seen=S0.seen, prevCur=S0.cur==null?pg.cur:S0.cur; S0.seen=1; S0.cur=pg.cur;
  const line=cel?(rdy?`太好了！研究奖励领到了！研究所里还有 ${rdy} 个奖励可以领，一起领了吧！`:'太好了！研究奖励领到了！你的研究对宝可梦学的贡献很大啊！')
    :!seen?`欢迎来到图鉴研究所！我是大木。把宝可梦登记进图鉴，就能一项一项完成研究、领取奖励。${rdy?`现在已经有 ${rdy} 个奖励可以领了！`:''}`
    :pg.cur>prevCur?`太好了！又完成了 ${pg.cur-prevCur} 项研究！累计已经 ${pg.cur} 档了。${rdy?`有 ${rdy} 个奖励可以领！`:''}`
    :rdy?`恭喜！你的研究奖励已经可以领取了，一共 ${rdy} 个！点右边的研究奖励，或下面的「一键领取」吧！`
    :!pnext?'干得不错！全部研究奖励都达成了。继续探索宝可梦的世界吧！'
    :pnext.need-pg.cur<=2?`再努力一点！还差 ${pnext.need-pg.cur} 档，累计研究 ${pnext.need} 档就能领下一份奖励了！`
    :pg.cur?`干得不错！你的研究已经累计完成 ${pg.cur} 档了。继续努力，达到 ${pnext.need} 档就能领取下一份研究奖励！`:`先去收集宝可梦、登记图鉴吧！累计研究 ${pnext.need} 档就能领第一份研究奖励。`;
  LBOAK.st={key,line}; return line; }
const LBRANK=[[0,'见习研究员','#9aa39a'],[5,'初级研究员','#6aa548'],[25,'研究员','#3b82c4'],[75,'资深研究员','#8a5cc8'],[150,'研究主任','#d8473a'],[300,'副博士','#e0a020'],[500,'宝可梦博士','#d4a012']];
function labRank(cur){ let k=0; LBRANK.forEach((r,i)=>{ if(cur>=r[0]) k=i; }); const nx=LBRANK[k+1]||null, a=LBRANK[k][0]; return {lv:k+1,nm:LBRANK[k][1],c:LBRANK[k][2],next:nx,pct:nx?Math.round(100*(cur-a)/(nx[0]-a)):100}; }
/* 研究奖励弹窗里博士只讲「眼前的目标」，跟研究所主页面说的不一样 */
function lbOakPopLine(pg,prdy,pnext){ if(Date.now()-LBOAK.cel<4000) return prdy?`领到了！还有 ${prdy} 档里程碑奖励，继续领吧！`:'领到了！这份奖励是对你研究的肯定，继续加油！';
  if(prdy) return `有 ${prdy} 档里程碑奖励已经达成了！按下面的「一键领取」一次领完吧。`;
  if(!pnext) return '所有研究里程碑都达成了！你已经是独当一面的宝可梦研究者了。';
  const left=pnext.need-pg.cur; return left<=3?`就差 ${left} 档了！下一份奖励「累计研究 ${pnext.need} 档」马上就到手。`:`下一个里程碑是累计研究 ${pnext.need} 档，还差 ${left} 档。地区和属性研究比较容易推进，可以先从那里着手。`; }
/* 弹窗里的数字滚动 + 进度条发光；新达成的奖励卡从灰变金（只播一次） */
function lbPopFx(){ const el=document.getElementById('labpop'); if(!el||el.hidden) return; const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.querySelectorAll('[data-cnt]').forEach(n=>{ const k=n.dataset.cnt, to=+n.dataset.to, from=LBOAK.shown[k]==null?0:LBOAK.shown[k]; LBOAK.shown[k]=to; if(red||from===to){ n.textContent=to; return; }
    const t0=performance.now(), d=Math.min(1200,300+Math.abs(to-from)*30), bar=el.querySelector('.lbgbar'); bar&&bar.classList.add('glow'); const st=()=>{ const p=Math.min(1,(performance.now()-t0)/d), e=1-Math.pow(1-p,3); n.textContent=Math.round(from+(to-from)*e); if(p<1&&n.isConnected) requestAnimationFrame(st); else bar&&setTimeout(()=>bar.classList.remove('glow'),600); }; st(); });
  const S0=S.labOak||(S.labOak={}), seen=new Set(S0.rdy||[]); let ch=0; el.querySelectorAll('.lbpi.ready[data-lbrow]').forEach(r=>{ const i=+r.dataset.lbrow; if(!seen.has(i)){ seen.add(i); ch=1; } }); if(ch){ S0.rdy=[...seen]; save(); } }
document.addEventListener('click',e=>{ const g=e.target.closest('[data-lbgo]'); if(!g) return; const row=document.querySelector(`#labpop [data-lbrow="${g.dataset.lbgo}"]`); if(!row) return; row.scrollIntoView({block:'center',behavior:'smooth'}); row.classList.remove('flash'); void row.offsetWidth; row.classList.add('flash'); });
const lbOakHtml=(line,sm)=>`<div class="lboak${sm?' sm':''}${Date.now()-LBOAK.cel<1500?' cel':''}"><button class="lboakb" data-lboak aria-label="和大木博士说话（换一句）"><img src="${OAK_IMG}" alt="大木博士"></button><div class="lboakq"><small>大木博士</small><p class="lboakt" data-t="${line.replace(/"/g,'&quot;')}">${sm?line:''}</p></div></div>`;
const lbRest=x=>{ const e=document.createElement('span'); e.style.visibility='hidden'; e.textContent=x; return e; };   /* 还没打出来的字先占好位置，换行时下面不会被推下去（Kris 2026-12-31） */
function lbOakType(){ const el=document.querySelector('#main .lboakt'); if(!el) return; const t=el.dataset.t||''; clearInterval(LBOAK.typing);
  if(t===LBOAK.last||(typeof fxOn==='function'&&!fxOn())||matchMedia('(prefers-reduced-motion: reduce)').matches){ el.textContent=t; LBOAK.last=t; return; }
  LBOAK.last=t; let n=0; el.replaceChildren(lbRest(t)); el.classList.add('typing'); LBOAK.typing=setInterval(()=>{ n+=1; if(!el.isConnected||el.dataset.t!==t){ clearInterval(LBOAK.typing); return; } el.replaceChildren(t.slice(0,n),lbRest(t.slice(n))); if(n>=t.length){ clearInterval(LBOAK.typing); el.classList.remove('typing'); } },28);
  el.closest('.lboakq').onclick=()=>{ if(el.classList.contains('typing')){ clearInterval(LBOAK.typing); el.textContent=t; el.classList.remove('typing'); } }; }   /* 点气泡直接显示全文 */
document.addEventListener('click',e=>{ const b=e.target.closest('[data-lboak]'); if(!b) return; const pg=labProg(); LBOAK.tip=(LBOAK.tip+1)%LBOAK_TIPS.length; LBOAK.tipKey=[pg.cur,labReadyCount0(),LBOAK.claimed].join(':'); const im=b.querySelector('img'); im&&im.animate([{transform:'translateY(0)'},{transform:'translateY(-8px)'},{transform:'translateY(0)'}],{duration:320,easing:'ease-out'}); render(); });
function rLab0(){
  const E=labEntries(labSec), ready=[]; E.forEach(e=>e.tiers.forEach((t,i)=>{ if(labState(e,i)==='ready') ready.push([e,i]); }));
  const cl=e=>e.tiers.every((t,i)=>labDone(e,i)), started=e=>e.have>0||e.tiers.some((t,i)=>labState(e,i)!=='open');
  let list=E; if(labSec==='evo') list=E.filter(started); if(labSec==='fm') list=E.filter(e=>e.key.startsWith('fa')||started(e));   /* 地区样子一直显示；进化和 Mega 只显示开始了的 */
  const open=list.filter(e=>!cl(e)).sort((a,b)=>(b.tiers.some((t,i)=>labState(b,i)==='ready'))-(a.tiers.some((t,i)=>labState(a,i)==='ready'))), done=list.filter(cl);
  const evoStages=f=>{ const dep={}; f.forEach(i=>{ if(dep[i]===undefined) dep[i]=0; (EVO[i]||[]).forEach(x=>{ dep[x.to]=Math.max(dep[x.to]||0,dep[i]+1); }); }); const st=[]; f.forEach(i=>{ (st[dep[i]||0]=st[dep[i]||0]||[]).push(i); }); return st.filter(Boolean); };
  const formTag=e=>{ const n=SP[e.ids[0]][0], m=n.match(/（(.+?)的样子）/); if(typeof REGFORM!=='undefined'&&REGFORM[e.ids[0]]) return REGFORM[e.ids[0]]+(REGSUB[e.ids[0]]?'·'+REGSUB[e.ids[0]]:''); if(m) return m[1]; if(/^原始/.test(n)) return '原始'; if(/^超级/.test(n)) return 'Mega'+((n.match(/ ([XY])$/)||[])[1]?' '+n.match(/ ([XY])$/)[1]:''); return e.key.startsWith('fm')?'Mega':'样子'; };
  const gridSec=true, lbTitle=labSec==='evo'?'进化研究':labSec==='fm'?'样子研究':labSec==='reg'?'按地区研究':labSec==='sh'?'异色研究':labSec==='ty'?'按属性研究':'';
  /* 每一档奖励一个节点：没达成写「未达成」和还差几只，达成了才出「领取」，领过打勾（Kris 2026-12-19） */
  const nodes=e=>labNodes(e);
  const grow=e=>{ const pct=Math.round(1000*e.have/e.total)/10; if(e.evo){ const sz=e.ids.length>5?40:e.ids.length>3?48:60, tc=TYC[e.etk]||'#888'; return `<div class="item lrr lrv" data-labd="${e.key}" tabindex="0"><div class="lrimg lrev" style="background:linear-gradient(180deg,${tc}33,${tc}0d)"><span class="lrbadge" style="background:${tc}">${tyIcon(e.etk,26)}</span></div><div class="lrmid"><div><b>${e.nm}</b></div><div class="lrn">${e.have} / ${e.total}</div><div class="lrch">${evoStages(e.ids).map((g,gi)=>`${gi?'<span class="lrar"></span>':''}<span class="lrgp">${g.map(id=>`<img src="${spf(id)}" alt="" title="${SP[id][0]}" style="width:${Math.round(sz*1.3)}px;height:${sz}px;${e.own(id)?'':'filter:brightness(0) opacity(.4)'}">`).join('')}</span>`).join('')}</div><div class="bar" style="margin-top:4px"><i style="width:${Math.min(100,pct)}%"></i></div>${nodes(e)}</div></div>`; } if(e.ball) return `<div class="item lrr lrs" data-labd="${e.key}" tabindex="0"><div class="lrimg"><img src="${XART['rg'+e.gen]}" alt=""></div><div class="lrmid"><div class="lrtop"><div class="lrtl"><div class="lrtt">${iImg('ball',22)}<b>${e.nm}</b></div><div class="lrn" style="font-size:15px;color:var(--ink)">${e.have} / ${e.total} 只</div><div class="bar" style="margin-top:6px"><i style="width:${Math.min(100,pct)}%"></i></div></div></div>${nodes(e)}</div></div>`; return `<div class="item lrr" data-labd="${e.key}" tabindex="0"><div class="lrimg${e.tyk?' lrty':''}${e.base?' lrsp':''}" ${e.tyk?`style="background:${TYC[e.tyk]}"`:''}>${e.tyk?tyIcon(e.tyk,68):e.base?`<img src="${spf(e.ids[0])}" alt="${SP[e.ids[0]][0]}"><span class="lrpill">${formTag(e)}</span>`:`<img src="${XART['rg'+e.gen]}" alt="">`}</div><div class="lrmid"><div>${e.base?`<span style="display:inline-flex;vertical-align:middle;margin-right:6px">${iImg('ball',22)}</span>`:''}<b>${e.nm}</b>${e.gen?` <span class="lrg">第${e.gen}代</span>`:''}</div><div class="lrn">${e.have} / ${e.total}${e.ball?' 只':''}${e.pct?`（${pct}%）`:''}</div><div class="bar" style="margin-top:4px"><i style="width:${Math.min(100,pct)}%"></i></div>${e.base&&e.ids.length>1?`<div class="lrfm">${e.ids.slice(0,12).map(id=>`<img src="${spf(id)}" alt="" title="${SP[id][0]}" style="${e.own(id)?'':'filter:brightness(0) opacity(.45)'}">`).join('')}</div>`:''}${e.hint&&!e.have?`<div class="lrn">${e.hint}</div>`:''}${nodes(e)}</div></div>`; };
  const row=grow;
  /* 说明缩短成一句（Kris 2026-12-24：太长把「一键领取」挤到下一行） */
  const note={reg:'地区收集到一半、全部集齐，各领一次。',ty:'一个属性收集到一半、全部集齐，各领一次。',evo:'一整套进化都收集到，领一次。',sh:'每个地区的异色收集到 1 / 5 / 10 / 20 只各领一次。',fm:'一只宝可梦的全部样子都见到，领一次（地区样子要拥有，Mega / 原始要在战斗里变过）。'}[labSec];
  const hid=(labSec==='evo'||labSec==='fm')?E.length-list.length:0;
  const dnl=dexNums(), pg=labProg(), prs=LAB_RW.map(([m],i)=>labPRow(m,i,pg)), prdy=prs.filter(x=>x.ready&&!x.done).length, pnext=prs.find(x=>!x.ready), allRdy=labReadyCount0(), pdn=prs.filter(x=>x.done).length;
  const oakLine=lbOakLine();
  const popLine=lbOakPopLine(pg,prdy,pnext), pprev=pnext?Math.max(0,...LAB_RW.map(([n])=>n||pg.total).filter(n=>n<pnext.need)):0, gpct=pnext?Math.round(100*(pg.cur-pprev)/Math.max(1,pnext.need-pprev)):100, unl=S.labOak&&S.labOak.rdy||[];
  const pcard=`<div class="mpc lbpop" role="dialog" aria-label="研究奖励"><div class="lbph"><div class="row" style="justify-content:space-between;gap:8px"><h2 style="margin:0;font:400 18px var(--pix)">研究奖励 <small class="muted" style="font:13px var(--sans)">完成研究里程碑，领取专属奖励</small></h2><button class="btn alt" id="labpx">关闭</button></div>
    ${lbOakHtml(popLine,1)}
    <div class="lbgoal"><div class="lbgp"><small>累计研究进度</small><b><span data-cnt="pcur" data-to="${pg.cur}">${pg.cur}</span><small> / ${pg.total} 档</small></b><div class="lbgbar"><i style="width:${Math.min(100,100*pg.cur/pg.total)}%"></i></div><span class="lbgs">已领取 <b>${pdn}</b> 档 · 待领取 <b class="${prdy?'hot':''}">${prdy}</b> 档</span></div>
      ${pnext?`<button class="lbgn" data-lbgo="${pnext.i}" title="滚动到这一档"><span class="lbgt"><small>下一个目标</small><b>累计研究 ${pnext.need} 档</b><em>${labRwH(pnext.r)}</em><span class="lbgmb"><i style="width:${gpct}%"></i></span></span><span class="lbgl"><small>还差</small><b>${pnext.need-pg.cur}</b><small>档</small></span></button>`:'<div class="lbgn done">全部研究奖励都已经达成了 🎉</div>'}</div>
    <div class="muted" style="font-size:12px;margin-top:6px">五种研究里每达成一档（达成就算，不用先领），累计进度 +1。</div></div>
    <div class="lbpl">${prs.map(x=>{ const big=x.r.rare>=4||x.i===LAB_RW.length-1, st=x.done?'done':x.ready?'ready':'open', nw=st==='ready'&&!unl.includes(x.i); return `<div class="lbpi ${st}${big?' big':''}${nw?' unlk':''}${pnext&&x.i===pnext.i?' next':''}" data-lbrow="${x.i}"><span class="lbpn">${x.need}</span><div class="lbpm"><b>${big?'🏆 ':''}累计研究 ${x.need} 档${x.need===pg.total?'（全部）':''}</b><small>${labRwH(x.r)}${st==='open'?` <span class="lbpg">· 还差 ${x.need-pg.cur} 档</span>`:''}</small></div>${st==='ready'?`<button class="btn" data-labp="${x.i}">领取</button>`:`<span class="lbps">${st==='done'?'✓ 已领取':'未达成'}</span>`}</div>`; }).join('')}</div>
    <div class="lbpf"><button class="btn" id="labpall" ${prdy?'':'disabled'}>${prdy?`一键领取（${prdy} 个）`:'目前没有可以领的'}</button></div></div>`;
  const rk=labRank(pg.cur);
  $('#main').innerHTML=`<section class="panel"><div class="card xhero lbh"><div class="xart" style="background-image:url(${XART.lab})"></div><div class="xin"><h2 class="xt"><span class="xi">${iImg('ball',28)}</span>图鉴研究所</h2><div class="muted">把图鉴当成研究来做，每一档都有奖励。</div></div></div>
  <div class="card lbov2">${lbOakHtml(oakLine)}<div class="lbrow"><div class="lbst"><div><b>${dnl.own}<small> / 1025</small></b><span>已登记图鉴</span></div><div><b>${pg.cur}<small> / ${pg.total}</small></b><span>研究档位</span></div><div class="${allRdy?'hot':''}"><b>${allRdy}</b><span>待领取奖励</span></div><div class="lbrank"><i class="lbbadge" style="--c:${rk.c}" aria-hidden="true"><b>${rk.lv}</b></i><span><b>研究等级 Lv${rk.lv} · ${rk.nm}</b><small>${rk.next?`再研究 ${rk.next[0]-pg.cur} 档，升为「${rk.next[1]}」`:'已经是最高等级了！'}</small><span class="lbrkb"><i style="width:${rk.pct}%"></i></span></span></div>
      <div class="lbpct"><span>总体研究进度 · 图鉴完成率</span><span class="chbar"><i style="width:${dnl.pc}%"></i></span><b>${dnl.pc}%</b></div></div>
    <button class="lbnext" id="lbrwb" aria-haspopup="dialog"><i class="gchest" style="width:36px;height:36px" aria-hidden="true"></i><span><small>${prdy?`研究奖励 · ${prdy} 个可以领`:'下一个研究目标'}</small><b>${pnext?`累计研究 ${pnext.need} 档`:'全部研究奖励已达成'}</b>${pnext?`<em>${labRwH(pnext.r)}</em><span class="lbgmb"><i style="width:${gpct}%"></i></span><small>还差 ${pnext.need-pg.cur} 档 · 查看奖励 →</small>`:''}</span>${prdy?`<span class="nbadge">${prdy}</span>`:''}</button></div></div>
  <div class="lbcats" role="tablist" aria-label="研究分类">${LAB_SECS.map(([k,n])=>{ const L=labEntries(k), c=L.reduce((a,e)=>a+e.tiers.filter((t,i)=>labState(e,i)==='ready').length,0), dn=L.filter(e=>e.tiers.every((t,i)=>labState(e,i)!=='open')).length; return `<button role="tab" class="lbcat${k===labSec?' on':''}" data-labsec="${k}" aria-selected="${k===labSec}"><b>${n}</b><small>${dn} / ${L.length} 完成</small>${c?`<span class="nbadge">${c}</span>`:''}</button>`; }).join('')}</div>
  <div class="card"><div class="lbhd"><span class="lbht">${lbTitle?`<b style="font-size:17px">${lbTitle}</b>`:''}<span class="muted">${note}</span></span><button class="btn" id="laball" ${ready.length?'':'disabled'}>一键领取（${ready.length} 个可领）</button></div>
  <div class="list${gridSec?' lgrid':''}" id="lablist">${open.slice(0,LAB_CH).map(row).join('')||'<div class="muted">这里还没有可以做的研究。</div>'}</div>${hid?`<div class="muted" style="margin-top:8px">还有 ${hid} 项没有开始，开始收集后会出现在这里。</div>`:''}${done.length?`<details class="pz-fold"><summary>已完成 ${done.length} 项</summary><div class="list${gridSec?' lgrid':''}" id="labdonel"></div></details>`:''}</div></section>`;
  setTimeout(lbOakType,0);
  /* 研究奖励改成弹窗（Kris 2026-11-17）：点「研究奖励」打开，领完还停在弹窗里，关掉回到研究所 */
  { let el=$('#labpop'); if(!el){ el=document.createElement('div'); el.id='labpop'; el.className='modal'; el.style.zIndex=45; document.body.appendChild(el); el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('#labpx')){ labRw=false; el.hidden=true; } }); document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!el.hidden){ labRw=false; el.hidden=true; } }); }
    const sc=el.hidden?0:(el.querySelector('.lbpop')||{}).scrollTop||0; if(labRw&&tab==='lab'){ const was=!el.hidden; el.innerHTML=pcard; el.hidden=false; if(!was) LBOAK.shown.pcur=LBOAK.shown.pcur0??0; setTimeout(()=>{ lbPopFx(); LBOAK.shown.pcur0=LBOAK.shown.pcur; },0); const p2=el.querySelector('.lbpop'); if(p2&&sc) p2.scrollTop=sc; } else el.hidden=true; }
  /* 研究详情（Kris 2026-12-19）：点卡片看这一项要收集的每一只，哪些有了、哪些还没有；奖励节点也能在这里领 */
  { let el=$('#labdet'); if(!el){ el=document.createElement('div'); el.id='labdet'; el.className='modal'; el.style.zIndex=46; document.body.appendChild(el);
      el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('#labdx')){ labDet=null; el.hidden=true; return; } const f=e.target.closest('[data-labdf]'); if(f){ labDetF=f.dataset.labdf; rLab(); } });
      document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!el.hidden){ labDet=null; el.hidden=true; } }); }
    const e=labDet&&tab==='lab'?LAB_SECS.map(([k])=>labEntries(k)).flat().find(x=>x.key===labDet):null;
    if(!e){ el.hidden=true; } else { const sc=el.hidden?0:(el.querySelector('.lbdet')||{}).scrollTop||0, have=e.ids.filter(id=>e.own(id)), miss=e.ids.filter(id=>!e.own(id)), ids=labDetF==='have'?have:labDetF==='miss'?miss:e.ids, pct=Math.round(1000*e.have/e.total)/10;
      el.innerHTML=`<div class="mpc lbpop lbdet" role="dialog" aria-label="${e.nm}"><div class="lbph"><div class="row" style="justify-content:space-between;gap:8px"><div><small class="lbeng">研究 · ${e.gen?`第 ${e.gen} 代`:e.tyk?e.tyk+'系':e.evo?'进化':e.base?'样子':''}</small><h2 style="margin:0;font:400 18px var(--pix)">${e.nm}</h2></div><button class="btn alt" id="labdx">关闭</button></div>
        <div class="lbpst"><span>${e.absolute?'异色收集':'图鉴收集'} <b>${e.have}</b> / ${e.total}${e.absolute?' 只':''}</span><span>${pct}%</span></div><div class="bar" style="margin:6px 0"><i style="width:${Math.min(100,pct)}%"></i></div>${labNodes(e)}${e.hint?`<div class="muted" style="font-size:12px;margin-top:6px">${e.hint}</div>`:''}
        <div class="lbdf" role="group">${[['all','全部',e.ids.length],['have',e.absolute?'有异色':'已收集',have.length],['miss',e.absolute?'还没有':'未收集',miss.length]].map(([k,n,c])=>`<button type="button" data-labdf="${k}" aria-pressed="${labDetF===k}">${n} ${c}</button>`).join('')}</div></div>
        <div class="lbdg">${ids.map(id=>`<div class="lbdm${e.own(id)?' on':''}"><img src="${spf(id,!!e.absolute)}" alt="" loading="lazy"><b>${SP[id][0]}</b><small>${id<=1025?'#'+String(id).padStart(4,'0'):'样子'}${e.own(id)?' · ✓':''}</small></div>`).join('')||'<div class="muted" style="padding:16px">没有。</div>'}</div></div>`;
      el.hidden=false; const d2=el.querySelector('.lbdet'); if(d2&&sc) d2.scrollTop=sc; } }
  /* 点卡片看研究详情：分批补上的卡片（进化 / 样子页、已完成折叠里的）也要绑（Kris 2026-12-23：样子页有些点了没反应） */
  const bindDet=root=>[root,...root.querySelectorAll('[data-labd]')].filter(c=>c&&c.dataset&&c.dataset.labd!=null).forEach(c=>{ const op=ev=>{ if(ev.target.closest('button')) return; labDet=c.dataset.labd; labDetF='all'; rLab(); }; c.onclick=op; c.onkeydown=ev=>{ if(ev.key==='Enter') op(ev); }; });
  bindDet(document);
  trimImgs('.lrsp>img,.lrch img,.lrfm img');
  document.querySelectorAll('[data-labsec]').forEach(b=>b.onclick=()=>{ labSec=b.dataset.labsec; labDet=null; S.labLast=''; rLab(); });
  $('#lbrwb').onclick=()=>{ labRw=true; rLab(); };
  document.querySelectorAll('[data-labp]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.labp; rwRun('领取研究奖励',()=>{ const m=labPClaim(i); return m&&m+'；'+tgain(20); }); save(); render(); });
  if($('#labpall')) $('#labpall').onclick=()=>{ if(!prdy) return; rwRun(`一键领取 ${prdy} 个累计研究奖励`,()=>{ const msgs=[]; LAB_RW.forEach((a,i)=>{ const m=labPClaim(i); if(m) msgs.push(m); }); msgs.push(tgain(20*msgs.length)); return msgs; }); save(); render(); };
  const bindLab=root=>root.querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>{ const [k,i]=b.dataset.lab.split(':'), e=LAB_SECS.map(([q])=>labEntries(q)).flat().find(x=>x.key===k); if(!e) return; if(labState(e,+i)!=='ready') return; rwRun('领取研究奖励',()=>{ const m=labClaim(e,+i); return m&&m+'；'+tgain(15); }); save(); render(); });
  bindLab(document);
  { const tok=++labTok;   /* 列表分批补上：已完成的折叠着，打开时才画 */
    const fill=(L,arr,at,solo)=>{ const more=()=>{ if((!solo&&tok!==labTok)||!L||!L.isConnected||at>=arr.length) return; const h=labMemo(()=>arr.slice(at,at+LAB_CH).map(row).join('')); at+=LAB_CH; const n0=L.childElementCount; L.insertAdjacentHTML('beforeend',h); [...L.children].slice(n0).forEach(c=>{ bindLab(c); bindDet(c); }); trimImgs('#'+L.id+'>*:nth-child(n+'+(n0+1)+') img'); setTimeout(more,16); }; if(arr.length>at) setTimeout(more,16); };
    fill($('#lablist'),open,LAB_CH);
    const dd=$('#labdonel'); if(dd){ const dt=dd.parentNode; const go=()=>{ if(dd.dataset.f) return; dd.dataset.f=1; fill(dd,done,0,1); }; dt.addEventListener('toggle',()=>{ if(dt.open) go(); }); if(dt.open) go(); } }
  $('#laball').onclick=()=>{ const n=labEntries(labSec).reduce((a,e)=>a+e.tiers.filter((t,i)=>labState(e,i)==='ready').length,0); if(!n) return; rwRun(`一键领取 ${n} 个研究奖励`,()=>{ const msgs=[]; labEntries(labSec).forEach(e=>e.tiers.forEach((t,i)=>{ const m=labClaim(e,i); if(m) msgs.push(m); })); msgs.push(tgain(15*msgs.length)); return msgs; }); save(); render(); };
}
/* ---------- 紧急任务（Kris 2026-11-17 重做）：宝可梦相关的紧急任务，每天 5 个，隔天 0 点刷新。
   四种：平息暴走（打一场对战，赢了可以抓）、派宝可梦去处理（要对的属性，过一段时间领奖励）、交道具、寻找帮手（借一只指定属性、等级够的宝可梦，马上完成、宝可梦会回来；2026-12-05 起不再交出宝可梦）。
   5 个都完成再给一份全勤奖励。原来的公司事件答题整个拿掉了。 ---------- */
const URG_DAY=5;
const URG_SEND=[
  {t:'森林起火了',d:'森林深处冒出浓烟，火势正在蔓延，需要会用水的宝可梦去灭火。',ty:['水'],a:'forest'},
  {t:'农田大旱',d:'连续几周没下雨，农田里的树果快枯死了，需要能浇水或照顾植物的宝可梦。',ty:['水','草'],a:'forest'},
  {t:'城镇停电',d:'发电站出了故障，整个城镇一片漆黑，需要电系宝可梦临时供电。',ty:['电'],a:'water'},
  {t:'山路被巨石堵住',d:'山崩把通往山洞的路堵死了，需要力气大的宝可梦搬开石头。',ty:['格斗','岩石','地面'],a:'cave'},
  {t:'果园闹虫害',d:'一大群虫子在啃果园的树，需要火系或飞行系宝可梦把它们赶走。',ty:['火','飞行'],a:'forest'},
  {t:'雪崩封路',d:'雪山的路被大雪埋住了，旅人被困在半山腰，需要能融雪或开路的宝可梦。',ty:['火','格斗'],a:'snow'},
  {t:'废墟夜里闹鬼',d:'废墟每晚传出怪声，附近居民不敢出门，需要恶系或幽灵系宝可梦去看看。',ty:['恶','幽灵'],a:'ruins'},
  {t:'走失的小宝可梦',d:'一只小宝可梦在野外走丢了，需要会飞或能感应的宝可梦去找。',ty:['飞行','超能力'],a:'forest'},
  {t:'湖面有毒污染',d:'湖里出现不明毒素，水里的宝可梦都生病了，需要毒系或钢系宝可梦去处理。',ty:['毒','钢'],a:'water'},
  {t:'火山口异常升温',d:'火山口温度一直往上升，可能要喷发，需要冰系或水系宝可梦降温。',ty:['冰','水'],a:'volcano'},
  {t:'沙暴困住商队',d:'沙漠里刮起大沙暴，商队困在里面出不来，需要地面系或岩石系宝可梦带路。',ty:['地面','岩石'],a:'desert'},
  {t:'冰面裂开',d:'结冰的湖面开始裂开，上面还有人在钓鱼，需要冰系宝可梦把冰重新冻牢。',ty:['冰'],a:'snow'}];
const URG_GIVE=[
  {t:'宝可梦中心缺药',d:'刚送来一批受伤的宝可梦，宝可梦中心的伤药不够用了。',k:'potion',n:[3,6]},
  {t:'育幼院缺树果',d:'育幼院的小宝可梦饿了，急需一些橙橙果。',k:'br_oran',n:[5,10]},
  {t:'中毒的宝可梦',d:'野外有一群宝可梦中了毒，需要桃桃果解毒。',k:'br_pecha',n:[3,6]},
  {t:'研究所缺精灵球',d:'研究所要去野外调查，精灵球不够用了。',k:'ball',n:[5,10]},
  {t:'救援队补给',d:'救援队要出发去雪山，需要文柚果当补给。',k:'br_sitrus',n:[2,4]},
  {t:'训练营缺超级球',d:'新手训练营要带学员捕捉宝可梦，需要一些超级球。',k:'b_great',n:[3,5]}];
const URG_MON=[   /* 寻找帮手（Kris 2026-12-05 改）：不再交出宝可梦，改成「借一只够强的宝可梦帮一下忙」，马上完成、宝可梦会回来，还会得到经验 */
  {t:'宝可梦中心招帮手',d:'宝可梦中心今天特别忙，想借一只 Lv{lv} 以上的{ty}系宝可梦帮忙照顾病患。',ty:['妖精','一般','超能力']},
  {t:'牧场需要守卫',d:'附近牧场常有野生宝可梦来捣乱，想借一只 Lv{lv} 以上的{ty}系宝可梦守一晚。',ty:['格斗','恶','钢']},
  {t:'灯塔需要照明',d:'海边灯塔的灯坏了，修好之前想借一只 Lv{lv} 以上的{ty}系宝可梦帮忙照明。',ty:['电','火']},
  {t:'花园需要园丁',d:'城里的花园没人照顾，想借一只 Lv{lv} 以上的{ty}系宝可梦整理一下。',ty:['草','虫']},
  {t:'港口搬货',d:'港口的货船到了，想借一只 Lv{lv} 以上的{ty}系宝可梦帮忙搬货。',ty:['格斗','水','地面']},
  {t:'夜间巡逻',d:'最近夜里不太平，警察想借一只 Lv{lv} 以上的{ty}系宝可梦一起巡逻。',ty:['恶','幽灵','超能力']}];
const urgBase=()=>{ const L=S.tl||1; return {coins:200+L*15,stars:(6+Math.floor(L/4))*2}; };   /* 星尘 ×2（Kris 2026-12-31） */
const urgRw=(k)=>{ const b=urgBase(), f={battle:1.3,send:1,give:1,mon:1.2}[k]||1, r={coins:Math.round(b.coins*f),stars:Math.round(b.stars*f)}; if(k==='battle') r.items={m_xp1:1}; return r; };
const urgPick=a=>a[Math.floor(Math.random()*a.length)];
function urgMake(kind,used){ const L=S.tl||1;
  if(kind==='battle'){ const A=urgPick(WILD_AREAS), pool=Object.keys(SP).map(Number).filter(id=>id<=1025&&SP[id][3]>=2&&SP[id][3]<=3&&(SP[id][10]||0)<2&&(A.ty.includes(SP[id][2])||A.ty.includes(SP[id][8]))&&!used.has('b'+id)); const id=pool.length?urgPick(pool):6; used.add('b'+id);
    return {k:'battle',t:`平息暴走的${SP[id][0]}`,d:`暴走的${SP[id][0]}在${A.n}横冲直撞，附近的训练家都被吓跑了！打赢它就能让它冷静下来，还可以试着捕捉。`,a:A.k,sp:id,lv:Math.min(100,L+3),r:urgRw('battle')}; }
  if(kind==='send'){ const c=URG_SEND.filter(x=>!used.has(x.t)), x=urgPick(c.length?c:URG_SEND); used.add(x.t); return {k:'send',t:x.t,d:x.d,ty:x.ty,a:x.a,min:urgPick([30,45,60]),r:urgRw('send')}; }
  if(kind==='give'){ const c=URG_GIVE.filter(x=>!used.has(x.t)&&ITEMS[x.k]), x=urgPick(c.length?c:URG_GIVE); used.add(x.t); const n=x.n[0]+Math.floor(Math.random()*(x.n[1]-x.n[0]+1)), r=urgRw('give'); r.coins+=Math.round((PRICE2&&PRICE2[x.k]||100)*n*.6); return {k:'give',t:x.t,d:x.d,it:x.k,n,r}; }
  const c=URG_MON.filter(x=>!used.has(x.t)), x=urgPick(c.length?c:URG_MON), ty=urgPick(x.ty), lv=Math.max(5,Math.min(80,L)); used.add(x.t); return {k:'mon',t:x.t,d:x.d.replace('{ty}',ty).replace('{lv}',lv),ty,lv,r:urgRw('mon')}; }
const UG=()=>{ const u=(S.urg=S.urg||{});
  if(u.v!==2){ for(const k in u) delete u[k]; u.v=2; u.total=0; u.day=''; }   /* 旧版（公司事件答题）的存档整份清掉 */
  (u.list||[]).forEach((q,i)=>{ if(q.k==='mon'&&q.st==='open'&&!q.lv){ u.list[i]={...urgMake('mon',new Set(u.list.map(x=>x.t))),st:'open'}; } });   /* 旧的「交出宝可梦」任务换成新的 */
  if(u.sv!==2){ if(u.day===today()) (u.list||[]).forEach(q=>{ if(q.st!=='done'&&q.r&&q.r.stars) q.r.stars*=2; }); u.sv=2; }   /* 今天已经出现、还没完成的任务也换成新的星尘数量（只换一次，Kris 2026-12-31） */
  if(u.day!==today()){ u.day=today(); u.bonus=0; const used=new Set(), kinds=['battle','send','give',Math.random()<.5?'mon':'battle',urgPick(['send','give','battle'])]; u.list=urgShuffle(kinds).map(k=>({...urgMake(k,used),st:'open'})); }
  return u; };
const urgShuffle=a=>{ const o=a.slice(); for(let i=o.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [o[i],o[j]]=[o[j],o[i]]; } return o; };
function urgSpawn(){ return UG(); }
const urgOpen=()=>{ const now=Date.now(); return UG().list.filter(q=>q.st==='open'||(q.st==='going'&&q.ready<=now)).length; };
const urgBusy=m=>!!(S.urg&&S.urg.v===2&&(S.urg.list||[]).some(q=>q.st==='going'&&(q.mons||[]).includes(m.uid)));
const urgTyOk=(m,ty)=>ty.includes(SP[m.id][2])||ty.includes(SP[m.id][8]);
function urgDone(q,extra){ const u=UG(); q.st='done'; u.total=(u.total||0)+1; prog('urg'); dlog('reward',`紧急任务「${q.t}」完成`);
  const lines=[]; const r={...q.r}; if(r.rare){ r.items={...(r.items||{}),...rareDrop()}; delete r.rare; } give(r); lines.push('获得 '+rtext(r)); if(extra) lines.push(extra);
  if(!u.bonus&&u.list.every(x=>x.st==='done')){ u.bonus=1; const L=S.tl||1, b={coins:1000+L*20,stars:60,items:{m_xp2:2,...rareDrop()}}; give(b); lines.push(`今天 ${URG_DAY} 个紧急任务全部完成！额外获得 `+rtext(b)); }
  lines.push(tgain(15)); save(); return lines; }
/* 一键完成（Kris 2026-12-26）：只做「紧急补给」——道具够的全部交出去；战斗、派遣、借宝可梦不动 */
const urgGiveReady=()=>{ const u=UG(), need={}; return u.list.filter(q=>{ if(q.k!=='give'||q.st!=='open') return false; const k=q.it; if((S.items[k]||0)-(need[k]||0)<q.n) return false; need[k]=(need[k]||0)+q.n; return true; }); };
function urgGiveAll(){ const L=urgGiveReady(); if(!L.length) return; rwRun(`一键完成紧急补给 ${L.length} 个`,()=>{ const out=[]; L.forEach(q=>{ if(q.st!=='open'||(S.items[q.it]||0)<q.n) return; S.items[q.it]-=q.n; out.push(q.t+'：'+urgDone(q,`交出 ${ITEMS[q.it][0]} ×${q.n}`).join('；')); }); return out; }); rUrg(); renderShell(); }
function urgAct(i){ const u=UG(), q=u.list[i]; if(!q) return; const now=Date.now();
  if(q.k==='battle'&&q.st==='open'){ startBattle({kind:'wild',bg:q.a,foe:{id:q.sp,lv:q.lv},title:`紧急任务 · ${q.t}`,tag:'紧急任务',onWin:()=>{ if(q.st!=='open') return ''; const L=urgDone(q); return '紧急任务完成：'+L.join('；'); }}); return; }
  if(q.k==='send'&&q.st==='open'){ const free=S.mons.filter(canSend).sort((a,b)=>urgTyOk(b,q.ty)-urgTyOk(a,q.ty)||b.lv-a.lv);
    if(!free.some(m=>urgTyOk(m,q.ty))) return toast(`没有空闲的 ${q.ty.join(' / ')} 系宝可梦（队伍里、派遣中、培育中的和传说宝可梦不能派）`);
    monPop(free,`派去处理「${q.t}」（1–3 只，至少 1 只是 ${q.ty.join(' / ')} 系）`,us=>{ const L=[].concat(us).map(mon).filter(Boolean).slice(0,3); if(!L.length) return; if(!L.some(m=>urgTyOk(m,q.ty))) return toast(`至少要有 1 只 ${q.ty.join(' / ')} 系`); q.mons=L.map(m=>m.uid); q.st='going'; q.ready=Date.now()+q.min*60000; toast(`派出 ${L.map(nameOf).join('、')}，${q.min} 分钟后回来`); save(); rUrg(); renderShell(); },m=>urgTyOk(m,q.ty)?`${q.ty.filter(t=>t===SP[m.id][2]||t===SP[m.id][8]).join('/')}系 ✓`:'',{multi:3}); return; }
  if(q.k==='send'&&q.st==='going'){ if(q.ready>now) return; rwRun(`紧急任务完成：${q.t}`,()=>{ const ms=(q.mons||[]).map(mon).filter(Boolean); ms.forEach(m=>{ addExp(m,100+(S.tl||1)*5); bond(m,5); }); q.mons=[]; return urgDone(q,`${ms.map(nameOf).join('、')} 回来了，各 +${100+(S.tl||1)*5} 经验`); }); rUrg(); renderShell(); return; }
  if(q.k==='give'&&q.st==='open'){ if((S.items[q.it]||0)<q.n) return toast(`${ITEMS[q.it][0]} 不够（要 ${q.n} 个，你有 ${S.items[q.it]||0} 个）`); rwRun(`紧急任务完成：${q.t}`,()=>{ S.items[q.it]-=q.n; return urgDone(q,`交出 ${ITEMS[q.it][0]} ×${q.n}`); }); rUrg(); renderShell(); return; }
  if(q.k==='mon'&&q.st==='open'){ const c=S.mons.filter(m=>urgTyOk(m,[q.ty])&&m.lv>=(q.lv||1)&&!isBusy(m)).sort((a,b)=>b.lv-a.lv);
    if(!c.length) return toast(`没有 Lv${q.lv||1} 以上、可以出门的 ${q.ty} 系宝可梦（派遣中的不行）`);
    monPop(c,`借一只 Lv${q.lv||1} 以上的 ${q.ty} 系宝可梦给「${q.t}」（帮完马上回来，还会得到经验）`,uid=>{ const m=mon([].concat(uid)[0]); if(!m) return; rwRun(`紧急任务完成：${q.t}`,()=>{ addExp(m,100+(S.tl||1)*5); m.fr=Math.min(255,(m.fr||0)+5); return urgDone(q,`${nameOf(m)} 帮完忙回来了，得到了经验`); }); rUrg(); renderShell(); }); return; } }
const URG_KIND={battle:['平息暴走','#d8473a'],send:['派遣处理','#3b82c4'],give:['紧急补给','#c9962f'],mon:['寻找帮手','#7b5ba8']};
function rUrg(){ const u=UG(), now=Date.now(), done=u.list.filter(q=>q.st==='done').length;
  /* 紧急事件改版（Kris 2026-12-23）：按类型分色（紧急战斗红、派遣处理蓝绿、紧急补给金、寻找帮手紫），卡片写清楚「要什么 / 奖励 / 剩多久」；
     派遣有「一键派遣」（不派队伍里的、最爱、派遣中的）；派遣中显示进度条和剩余时间，也可以「召回」（不拿奖励）；每张卡写到 0 点刷新还剩多久 */
  const endT=(Math.floor((now+288e5)/864e5)+1)*864e5-288e5;
  const UGT={battle:['紧急战斗','#d8473a','直接出战，打赢就完成'],send:['派遣处理','#1f9a8a','派指定属性的宝可梦去处理'],give:['紧急补给','#c9962f','交出需要的道具'],mon:['寻找帮手','#7b5ba8','借一只够强的宝可梦（会回来）']};
  const icon=q=>q.k==='battle'?`<img src="${spf(q.sp,false)}" alt="">`:q.k==='give'?iImg(q.it,44):`<span class="ugty" style="background:${TYC[[].concat(q.ty)[0]]||'#888'}">${tyIcon([].concat(q.ty)[0],34)}</span>`;
  const tyP=t=>`<span class="ugtp" style="background:${TYC[t]||'#888'}"><i>${tyIcon(t,14)}</i>${t}</span>`;   /* 紧急战斗标题后面写对手的属性；四种任务的属性标签都带标志（Kris 2026-12-29） */
  const need=q=>q.k==='battle'?`<div><span>对手</span><b>${SP[q.sp][0]} Lv${q.lv}</b></div><div><span>建议</span><b>派 Lv${q.lv} 以上的宝可梦</b></div>`
    :q.k==='send'?`<div><span>需要</span><b>${q.ty.map(tyP).join('')} 系</b></div><div><span>派遣</span><b>1–3 只 · ${q.min} 分钟</b></div>`
    :q.k==='give'?`<div><span>交出</span><b>${ITEMS[q.it][0]} ×${q.n}</b></div><div><span>持有</span><b class="${(S.items[q.it]||0)>=q.n?'ok':'no'}">${S.items[q.it]||0} / ${q.n}${(S.items[q.it]||0)>=q.n?' · 材料充足':''}</b></div>`
    :`<div><span>需要</span><b>Lv${q.lv||1} 以上的 ${tyP(q.ty)} 系</b></div><div><span>说明</span><b>马上完成，宝可梦会回来</b></div>`;
  const act=(q,i)=>{ if(q.st==='done') return '<span class="ugok">✓ 已完成</span>';
    if(q.st==='going'){ const T=q.min*60000, left=Math.max(0,q.ready-now), pc=Math.round(100*(1-left/T));
      return q.ready<=now?`<button class="btn ugget" data-ug="${i}">领取奖励</button>`:`<div class="uggo"><div class="ugpb"><i style="width:${pc}%"></i></div><small>派遣中 · <span data-ugt="${q.ready}">还要 ${fmtT(left)}</span></small><button class="btn alt ugback" data-ugback="${i}">召回</button></div>`; }
    if(q.k==='battle') return `<button class="btn red" data-ug="${i}">⚔ 立即出战</button>`;
    if(q.k==='send') return `<div class="ugbtns"><button class="btn ugsend" data-ugauto="${i}">一键派遣</button><button class="btn alt" data-ug="${i}">自己选</button></div>`;
    if(q.k==='give') return `<button class="btn ugamb" data-ug="${i}" ${(S.items[q.it]||0)>=q.n?'':'disabled'}>交出道具</button>`;
    return `<button class="btn ugpur" data-ug="${i}">借宝可梦</button>`; };
  const card=(q,i)=>{ const K=UGT[q.k]; return `<div class="ugc2 ${q.st} k-${q.k}" style="--c:${K[1]}"><div class="ugi">${icon(q)}</div><div class="ugb"><div class="ugh"><span class="ugk">${K[0]}</span><b>${q.t}</b>${q.k==='battle'?`<span class="ugtys">${[SP[q.sp][2],SP[q.sp][8]].filter(Boolean).map(tyP).join('')}</span>`:''}${q.st==='open'?`<span class="ugleft">⏳ <span data-ugend="${endT}">${fmtT(endT-now)}</span> 后刷新</span>`:''}</div><div class="muted ugd">${q.d}</div>
    <div class="ugn2">${need(q)}<div><span>奖励</span><b class="ugrw2">${rtext(q.r).replace(/^道具：/,'')}${q.r.rare?' · 稀有道具 ×1':''}</b></div>${q.st==='going'?`<div><span>派出</span><b>${(q.mons||[]).map(mon).filter(Boolean).map(nameOf).join('、')}</b></div>`:''}</div></div><div class="ugr2">${act(q,i)}</div></div>`; };
  const ord={open:0,going:1,done:2}, list=u.list.map((q,i)=>[q,i]).sort((a,b)=>(a[0].st==='going'&&a[0].ready<=now?-1:ord[a[0].st])-(b[0].st==='going'&&b[0].ready<=now?-1:ord[b[0].st]));
  $('#main').innerHTML=`<section class="panel"><div class="card xhero ckh"><div class="xart" style="background-image:url(${XART.daily})"></div><div class="xin"><h2 class="xt"><span class="xi"><svg viewBox="0 0 64 56" width="32" height="28" aria-hidden="true"><path d="M32 4L60 52H4z" fill="#d6332b" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M32 20v16" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="32" cy="44" r="3.6" fill="#fff"/></svg></span>联盟紧急事件</h2><div class="muted">每天 ${URG_DAY} 个，0 点刷新。</div></div></div>
  <div class="card"><div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><span class="chip">今天完成 <b>${done} / ${u.list.length}</b></span><span class="chip">累计完成 <b>${u.total||0}</b></span><span class="muted">${u.bonus?'今天的全勤奖励已经领了。':`${URG_DAY} 个全部完成，额外送金币、星尘、经验糖果 M ×2 和一份稀有道具。`}</span>${(()=>{ const n=urgGiveReady().length; return `<button class="btn ugamb ugall" id="ugall" ${n?'':'disabled'} title="只完成「紧急补给」（交出道具）；紧急战斗、派遣、借宝可梦不受影响">一键完成补给${n?`（${n}）`:''}</button>`; })()}</div><div class="bar" style="margin-top:8px"><i style="width:${u.list.length?done/u.list.length*100:0}%"></i></div></div>
  <div class="ugl">${list.filter(([q])=>q.st!=='done').map(([q,i])=>card(q,i)).join('')||'<div class="card"><div class="muted">今天的紧急事件都处理完了！明天 0 点会有新的。</div></div>'}</div>
  ${done?`<details class="pz-fold cmfold"><summary>已完成 ${done} 个</summary><div class="ugl">${list.filter(([q])=>q.st==='done').map(([q,i])=>card(q,i)).join('')}</div></details>`:''}</section>`;
  document.querySelectorAll('#main [data-ug]').forEach(b=>b.onclick=()=>urgAct(+b.dataset.ug)); { const a=$('#ugall'); if(a) a.onclick=urgGiveAll; }
  document.querySelectorAll('#main [data-ugauto]').forEach(b=>b.onclick=()=>urgAuto(+b.dataset.ugauto));
  document.querySelectorAll('#main [data-ugback]').forEach(b=>b.onclick=()=>{ const q=UG().list[+b.dataset.ugback]; if(!q||q.st!=='going') return; const ms=(q.mons||[]).map(mon).filter(Boolean); q.st='open'; q.mons=[]; delete q.ready; save(); toast(`召回了 ${ms.map(nameOf).join('、')}（这次没有奖励）`); rUrg(); renderShell(); }); }
/* 一键派遣：从空闲的宝可梦里挑（不派队伍里的、最爱、派遣中的），先挑符合属性的、等级高的，最多 3 只，至少 1 只符合 */
function urgAuto(i){ const q=UG().list[i]; if(!q||q.k!=='send'||q.st!=='open') return;
  const free=S.mons.filter(m=>canSend(m)&&!m.fav), ok=free.filter(m=>urgTyOk(m,q.ty)).sort((a,b)=>b.lv-a.lv);
  if(!ok.length) return toast(`没有可以派的 ${q.ty.join(' / ')} 系宝可梦（队伍里、最爱、派遣中的和传说宝可梦不会被派）`);
  const L=ok.slice(0,3); q.mons=L.map(m=>m.uid); q.st='going'; q.ready=Date.now()+q.min*60000; toast(`一键派遣：${L.map(nameOf).join('、')}，${q.min} 分钟后回来`); save(); rUrg(); renderShell(); }
setInterval(()=>{ const n=Date.now(); document.querySelectorAll('[data-ugt]').forEach(e=>{ const t=+e.dataset.ugt; if(t<=n){ if(tab==='urg') rUrg(); } else e.textContent='还要 '+fmtT(t-n); }); document.querySelectorAll('[data-ugend]').forEach(e=>{ const t=+e.dataset.ugend; if(t<=n){ if(tab==='urg') rUrg(); } else e.textContent=fmtT(t-n); }); },1000);
/* 紧急任务的里程碑：累计完成 */
SQ_G.urgn=()=>((S.urg&&S.urg.v===2&&S.urg.total)||0);
[[20,'完成 20 个紧急任务',{coins:2000,stars:25,items:{m_xp2:2}}],[100,'完成 100 个紧急任务',{coins:6000,stars:70,rare:2}],[300,'完成 300 个紧急任务',{coins:15000,stars:160,rare:4}]
].forEach((a,i)=>{ const q={id:'mug'+i,type:'f',g:'urgn',n:a[0],t:a[1],tl:1,r:a[2]}; if(!SQ.some(x=>x.id===q.id)) SQ.push(q); });
/* ---------- 矿洞 ---------- */
S.mine=S.mine||{en:30,at:Date.now(),dug:0,miners:[],log:[]};
const MINE_TY=['岩石','地面','钢','格斗'], MINE_MAX=30, MINE_COST=2, TIMED_MIN=5;   /* 挖 / 钓一次 = 等 5 分钟 + 2 点体力（Kris 2026-10-28） */
const REGEN_MS=5*60000;   /* 体力 5 分钟回 1 点（Kris 2026-10-28） */
const enOf=(o,max)=>Math.min(max,o.en+Math.floor((Date.now()-o.at)/REGEN_MS));
const enSpend=(o,max,n)=>{ const g=Math.floor((Date.now()-o.at)/REGEN_MS), full=o.en+g>=max; o.en=Math.min(max,o.en+g)-n; o.at=full?Date.now():o.at+g*REGEN_MS; };
const mineEn=()=>enOf(S.mine,MINE_MAX);
const mineSpend=n=>enSpend(S.mine,MINE_MAX,n);
/* 矿工队最多 6 支：第 1 支免费，第 2 支 Lv30 开放，第 3 支起用金币购买（Kris 2026-10-25） */
const MINE_BUY=[2000,5000,12000,25000];
const mineLvSlots=()=>(S.tl||1)>=30?2:1;
const mineSlots=()=>mineLvSlots()+Math.min(MINE_BUY.length,(S.mine&&S.mine.bought)||0);

});
