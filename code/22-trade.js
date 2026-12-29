/* 我的宝可梦牧场 · 拍卖、交换、段位、全地图、派遣
   自动拆出来的，不要直接改这里；每一段（__PART）会照 game.html 里的次序拼回同一个程序 */
__PART('22-trade#1',function(){
function newAuc(){ const keys=Object.keys(ITEMS).filter(k=>itemVal(k)>0&&!unlockText(k)); const k=pickA(keys), v=itemVal(k), n=(k.startsWith('ms_')||k.startsWith('zc_')||/^i\d/.test(k))?1:pickA([2,3,5,10]); const min=Math.max(1,Math.round(v*n*(.45+Math.random()*.25)));
  return {aid:Date.now()+Math.floor(Math.random()*9999),seller:pickA(NPCN),k,n,cur:min,start:min,buyout:aucCap(k,n),bidder:null,my:false,end:Date.now()+(5+Math.floor(Math.random()*40))*60000,mine:false,val:v*n}; }
function settleAuc(a){ S.auc.list=S.auc.list.filter(x=>x!==a);
  if(a.mine){ if(a.bidder){ const got=Math.floor(a.cur*.95); S.coins+=got; S.auc.hist.push(`你拍卖的 ${ITEMS[a.k][0]} ×${a.n} 被 ${a.bidder} 以 ${a.cur} 金币买走，扣 5% 手续费后得到 ${got} 金币`); toast(`拍卖成交：${ITEMS[a.k][0]} ×${a.n}，得到 ${got} 金币`); } else { S.items[a.k]=(S.items[a.k]||0)+a.n; S.auc.hist.push(`你拍卖的 ${ITEMS[a.k][0]} ×${a.n} 没人出价，已退回背包`); toast('拍卖流拍，道具已退回'); } }
  else if(a.my){ S.items[a.k]=(S.items[a.k]||0)+a.n; S.auc.hist.push(`你以 ${a.cur} 金币拍到了 ${ITEMS[a.k][0]} ×${a.n}`); toast(`拍到了 ${ITEMS[a.k][0]} ×${a.n}！`); }
  S.auc.hist=S.auc.hist.slice(-10); }
function aucTick(){ if(!S.chosen) return false; let ch=false; const now=Date.now();
  while(S.auc.list.filter(a=>!a.mine).length<6){ S.auc.list.push(newAuc()); ch=true; }
  for(const a of S.auc.list.slice()){
    if(a.end<=now){ settleAuc(a); ch=true; continue; }
    const cap=a.val*1.3; if(Math.random()<(a.mine?.04:.02)&&a.cur<cap){ const nb=Math.ceil(a.cur*(a.bidder||a.mine?1.07:1.0))+(a.bidder?1:0); if(nb<=cap||!a.bidder){ if(a.my){ S.coins+=a.cur; toast(`你对 ${ITEMS[a.k][0]} 的出价被超过了，已退款 ${a.cur} 金币`); a.my=false; } a.cur=a.bidder||a.mine?nb:a.cur; if(!a.bidder&&a.mine) a.cur=Math.max(a.cur,a.start); a.bidder=pickA(NPCN.filter(x=>x!==a.seller)); if(a.mine&&a.buyout&&a.cur>=a.buyout){ a.cur=a.buyout; a.end=now; } ch=true; } } }
  if(ch) save(); return ch; }
setInterval(()=>{ const ch=aucTick(); if(tab==='auction'){ if(ch) rAuction(); else document.querySelectorAll('[data-ae]').forEach(e=>e.textContent=fmtT(+e.dataset.ae-Date.now())); } },1000);
/* ---- 拍卖 / 交换接真实账号（Console 里）：挂单、出价、成交都记在服务器上，东西由页面各自托管（上架时从自己的背包拿走）。
   成交后该给谁的东西放在服务器的「待领」里，页面隔几秒去领；Bot 同事做保底（没人买的拍卖会被 Bot 买走，交换挂太久也会被 Bot 接）。 */
let MK={auc:null,trade:null,user:'',at:0,loading:false,sig:'',n:0};
const mkUrl=op=>window.__POKEFARM_SYNC.url.replace(/save$/,'market'+(op?'/'+op:''));
function mkPost(op,body){ return fetch(mkUrl(op),{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify(body||{})}).then(async r=>({ok:r.ok,status:r.status,j:await r.json().catch(()=>({}))})).catch(()=>({ok:false,status:0,j:{}})); }
function mkLoad(force){ if(!LIVE()||MK.loading) return; if(!force&&MK.auc&&Date.now()-MK.at<4000) return; MK.loading=true;
  fetch(mkUrl(''),{credentials:'same-origin'}).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{ MK.auc=j.auctions||[]; MK.trade=j.trades||[]; MK.user=j.user||''; MK.at=Date.now(); const sig=JSON.stringify([MK.auc,MK.trade]); const ch=sig!==MK.sig; MK.sig=sig; if(j.owed) mkClaim(); else if(ch) mkRedraw(); }).catch(()=>{ if(MK.auc===null){ MK.auc=[]; MK.trade=[]; mkRedraw(); } }).finally(()=>{ MK.loading=false; }); }
const mkRedraw=()=>{ if(tab==='auction'&&!B) rAuction(); else if(tab==='trade'&&!B) rTrade(); };
function mkClaim(){ mkPost('claim').then(r=>{ if(!r.ok) return; const its=r.j.items||[]; if(!its.length) return mkRedraw(); const nm=x=>x.k&&ITEMS[x.k]?ITEMS[x.k][0]:(x.k||'');
  its.forEach(x=>{ let t=''; const A=S.auc.hist, T=S.trade.hist;
    if(x.kind==='coins'){ S.coins+=x.n; if(x.why==='sold'){ t=`你拍卖的 ${nm(x)} ×${x.cnt} 以 ${x.cur} 金币成交，扣 5% 手续费后得到 ${x.n} 金币`; A.push(t); } else { t=`你对 ${nm(x)} ×${x.cnt} 的出价被超过了，已退款 ${x.n} 金币`; A.push(t); } }
    else if(x.kind==='item'){ giveGoods({type:'item',k:x.k,n:x.n}); if(x.why==='won') { t=`你以 ${x.cur} 金币拍到了 ${nm(x)} ×${x.n}`; A.push(t); } else if(x.why==='unsold'){ t=`你拍卖的 ${nm(x)} ×${x.n} 没卖出去，已退回背包`; A.push(t); } else { t=`你发布的交换被接受了：换到 ${nm(x)} ×${x.n}`; T.push(t); } }
    else if(x.kind==='mon'){ giveGoods({type:'mon',id:x.id,lv:x.lv,shiny:!!x.shiny}); t=`你发布的交换被接受了：换到 ${SP[x.id]?SP[x.id][0]:x.id} Lv${x.lv}`; T.push(t); }
    if(t) toast(t); });
  S.auc.hist=S.auc.hist.slice(-10); S.trade.hist=S.trade.hist.slice(-10); save(); renderShell(); mkLoad(true); }); }
setInterval(()=>{ if(!LIVE()||document.hidden||!S.chosen) return; MK.n++; if(tab==='auction'||tab==='trade'||MK.n%12===0) mkLoad(); },5000);
const botOk=o=>{ const r=tgVal(o.want)/Math.max(1,tgVal(o.give)); return r>=.7&&r<=1.6; };
setInterval(()=>{ if(!LIVE()||!MK.trade||document.hidden) return; MK.trade.filter(t=>t.mine&&Date.now()-t.at>900000&&botOk(t)).slice(0,1).forEach(t=>{ mkPost('trade/bot',{id:t.id}).then(r=>{ if(!r.ok) return; giveGoods(r.j.want); const w=pickA(NPCN); const tx=`${w} 接受了你的交换：你给 ${tgText(r.j.give).replace(/<[^>]*>/g,'')}，换到 ${r.j.want.type==='item'?ITEMS[r.j.want.k][0]+' ×'+r.j.want.n:SP[r.j.want.id][0]+' Lv'+r.j.want.lv}`; lifeAdd('trade'); S.trade.hist.push(tx); S.trade.hist=S.trade.hist.slice(-10); toast(tx); save(); mkLoad(true); renderShell(); }); }); },20000);
let aucForm={k:'',n:1,p:100,d:30,b:-1}, aucCat='all';
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-aucf]'); if(!b) return; aucCat=b.dataset.aucf; rAuction(); });
function itemPop(keys,cb){ const pop=$('#mpick'); let r=-1;
  const draw=()=>{ const L=keys.filter(k=>r<0||itemRar(k)===r);
    pop.innerHTML=`<div class="mpc"><div class="row" style="justify-content:space-between"><b style="font:16px var(--pix)">选择要拍卖的道具</b><button class="btn alt" data-mpx="1">关闭</button></div><div class="row" style="margin:8px 0"><button class="btn ${r<0?'':'alt'}" data-ipr="-1">全部</button>${RAR4.map((n,i)=>`<button class="btn ${r===i?'':'alt'}" data-ipr="${i}">${n}</button>`).join('')}<span class="muted">${L.length} 种</span></div><div class="mpg">${L.map(k=>`<button class="mpm" data-ipf="${k}" title="${ITEMS[k][0]}">${iImg(k,40)}<b>${ITEMS[k][0]}</b><small>有 ${S.items[k]}</small><small style="color:${RARC[itemRar(k)]}">${RAR4[itemRar(k)]} · ${itemVal(k)} 金币</small></button>`).join('')||'<div class="muted">没有这一档的道具</div>'}</div></div>`; };
  pop._fn=null; pop.onclick=e=>{ if(e.target.closest('[data-mpx]')||e.target===pop){ pop.hidden=true; return; } const g=e.target.closest('[data-ipr]'); if(g){ r=+g.dataset.ipr; return draw(); } const b=e.target.closest('[data-ipf]'); if(b){ pop.hidden=true; cb(b.dataset.ipf); } };
  pop.hidden=false; draw(); }
function rAuction(){
  if(LIVE()) mkLoad();
  const adapt=a=>({buyout:a.buyout,aid:a.id,seller:a.seller,k:a.k,n:a.n,cur:a.cur,start:a.start,bidder:a.bidder||null,my:a.lead,end:a.end,real:1,min:a.min,bot:a.bot,mine:a.mine});
  const real=LIVE()?(MK.auc||[]).map(adapt):[], local=S.auc.list.filter(a=>!a.mine||!LIVE());
  const mine=LIVE()?real.filter(a=>a.mine):S.auc.list.filter(a=>a.mine), mkt=(LIVE()?[...real.filter(a=>!a.mine),...local.filter(a=>!a.mine)]:S.auc.list.filter(a=>!a.mine)).sort((a,b)=>a.end-b.end), sk=sellable(); if(!sk.includes(aucForm.k)) aucForm.k=sk[0]||'';
  const minBid=a=>a.real?a.min:a.bidder?Math.ceil(a.cur*1.05)+1:a.cur;
  const tl=a=>{ const ms=a.end-Date.now(); return `<b data-ae="${a.end}" class="${ms<5*60000?'aucsoon':''}">${fmtT(ms)}</b>`; };
  const row=a=>{ const r=itemRar(a.k), mb=minBid(a); return `<div class="aucc${a.my?' lead':''}" style="--rc:${RARC[r]}">${a.my?'<span class="aucld">你是最高出价</span>':''}<div class="auci">${iImg(a.k,60)}</div><div class="aucm"><b class="aucn">${ITEMS[a.k][0]} <span>×${a.n}</span></b><div class="aucs"><span class="tag" style="color:${RARC[r]};border-color:${RARC[r]}">${RAR4[r]}</span><span class="muted">卖家 ${a.seller}</span></div>
    <div class="aucp"><div><small>${a.bidder?'当前价格':'起拍价'}</small><b>${coinIcon(14)}${a.cur.toLocaleString()}</b><small class="muted">${a.bidder?(a.my?'你':a.bidder)+' 出价':'还没人出价'}</small></div>${a.buyout?`<div><small>一口价</small><b>${coinIcon(14)}${a.buyout.toLocaleString()}</b></div>`:''}<div><small>剩余时间</small>${tl(a)}</div></div></div>
    <div class="aucb"><button class="btn" data-bid="${a.aid}" ${a.my||S.coins<mb||(a.buyout&&mb>=a.buyout)?'disabled':''}>${a.my?'领先中':'出价 '+mb.toLocaleString()}</button>${a.buyout?`<button class="btn alt" data-buy="${a.aid}" ${S.coins<a.buyout?'disabled':''}>一口价购买</button>`:''}</div></div>`; };
  const myRow=a=>`<div class="aucc mine" style="--rc:${RARC[itemRar(a.k)]}"><div class="auci">${iImg(a.k,48)}</div><div class="aucm"><b class="aucn">${ITEMS[a.k][0]} <span>×${a.n}</span></b><div class="aucp"><div><small>${a.bidder?'当前价格':'起拍价'}</small><b>${coinIcon(14)}${(a.bidder?a.cur:a.start).toLocaleString()}</b><small class="muted">${a.bidder?a.bidder+' 出价':'还没人出价'}</small></div>${a.buyout?`<div><small>一口价</small><b>${coinIcon(14)}${a.buyout.toLocaleString()}</b></div>`:''}<div><small>剩余时间</small>${tl(a)}</div></div></div><div class="aucb">${a.bidder&&!a.bot?'<span class="tag">已有人出价，不能撤</span>':`<button class="btn alt" data-acx="${a.aid}">撤回</button>`}</div></div>`;
  const ACAT=[['all','全部'],['berry','树果'],['evo','进化道具'],['battle','对战道具'],['ball','精灵球'],['other','其他']], acOf=k=>BERRY[k]?'berry':(EVOITEMS.includes(k)||k==='link'||/^i\d/.test(k))?'evo':/^b_|^ball$/.test(k)?'ball':(HOLDI[k]||ZC[k]||STONES[k]||MED[k]||BI.some(b=>b[0]===k))?'battle':'other';
  const maxN=S.items[aucForm.k]||1, cap=aucCap(aucForm.k,Math.min(aucForm.n,maxN)), bo=aucForm.b<0?cap:Math.min(aucForm.b,cap);
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh"><div class="xart" style="background-image:url(${XART.shop})"></div><h2 class="xt">拍卖</h2><div class="muted">出价高者得，被超过自动退款。你有 <b>${S.coins}</b> 金币。${LIVE()?'拍卖场里是 Console 里真实账号的拍卖；<b>Bot 同事</b>做保底：没人出价的拍卖到时间会被 Bot 按起拍价买走，所以不会卖不出去。':''}</div></div>
  <div class="card"><div class="row" style="justify-content:space-between;margin-bottom:8px"><h2 style="margin:0">拍卖场 <small class="muted" style="font-size:13px">正在进行 ${mkt.length} 场</small></h2><span class="aucf">${ACAT.map(([k,n])=>{ const c=k==='all'?mkt.length:mkt.filter(a=>acOf(a.k)===k).length; return c||k==='all'?`<button type="button" class="${aucCat===k?'on':''}" data-aucf="${k}">${n} <small>${c}</small></button>`:''; }).join('')}</span></div><div class="aucg">${mkt.filter(a=>aucCat==='all'||acOf(a.k)===aucCat).map(row).join('')||`<div class="muted">${LIVE()&&MK.auc===null?'正在读取…':'现在没有拍卖。'}</div>`}</div></div>
  <div class="card"><h2>我要拍卖</h2>${sk.length?`<div class="row"><button class="btn alt" id="afk" style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px">${iImg(aucForm.k,28)}<b>${ITEMS[aucForm.k][0]}</b><span class="muted">有 ${S.items[aucForm.k]}</span><span style="color:${RARC[itemRar(aucForm.k)]}">${RAR4[itemRar(aucForm.k)]}</span> ▾</button><label class="muted">数量</label><input id="afn" type="number" min="1" max="${maxN}" value="${Math.min(aucForm.n,maxN)}" style="width:70px;padding:5px;border:1px solid var(--line);border-radius:6px;font:inherit"><label class="muted">起拍价</label><input id="afp" type="number" min="1" max="${cap}" value="${Math.min(aucForm.p,cap)}" style="width:90px;padding:5px;border:1px solid var(--line);border-radius:6px;font:inherit"><label class="muted">一口价</label><input id="afb" type="number" min="0" max="${cap}" value="${bo}" title="0 = 不设一口价" style="width:90px;padding:5px;border:1px solid var(--line);border-radius:6px;font:inherit"><select id="afd" data-mp="1" style="padding:5px;border-radius:6px;border:1px solid var(--line);font:inherit">${[10,30,60].map(m=>`<option value="${m}" ${aucForm.d===m?'selected':''}>${m} 分钟</option>`).join('')}</select><button class="btn" id="afgo">上架</button></div><div class="muted" style="margin-top:6px">参考价值：${itemVal(aucForm.k)} 金币/个 · 稀有度 <b style="color:${RARC[itemRar(aucForm.k)]}">${RAR4[itemRar(aucForm.k)]}</b> · 价格上限 <b id="afcap">${cap}</b> 金币（起拍价和一口价都不能超过）。一口价：有人愿意付这个价就立刻成交；默认就是上限，填 0 不设。</div>`:'<div class="muted">背包里没有可以拍卖的道具。</div>'}
  ${mine.length?`<div class="aucg" style="margin-top:10px">${mine.map(myRow).join('')}</div>`:''}</div>
  ${S.auc.hist.length?`<div class="card"><h2>最近的记录</h2><div class="list">${S.auc.hist.slice().reverse().map(t=>`<div class="item"><div class="muted" style="min-width:0">${t}</div></div>`).join('')}</div></div>`:''}</section>`;
  const f=()=>{ aucForm.n=Math.max(1,Math.min(S.items[aucForm.k]||1,+$('#afn').value||1)); const c=aucCap(aucForm.k,aucForm.n); aucForm.p=Math.max(1,Math.min(c,+$('#afp').value||1)); aucForm.b=$('#afb').value===''?-1:Math.max(0,Math.min(c,+$('#afb').value||0)); if(aucForm.b>0&&aucForm.b<aucForm.p) aucForm.b=aucForm.p; aucForm.d=+$('#afd').value; };
  if($('#afk')){ $('#afk').onclick=()=>{ f(); itemPop(sk,k=>{ aucForm.k=k; aucForm.n=1; aucForm.p=Math.min(itemVal(k),aucCap(k,1)); aucForm.b=-1; rAuction(); }); }; const sy=()=>{ const c=aucCap(aucForm.k,aucForm.n); $('#afp').max=$('#afb').max=c; $('#afp').value=aucForm.p; $('#afb').value=aucForm.b<0?c:aucForm.b; $('#afcap').textContent=c; };
    $('#afn').onchange=()=>{ f(); aucForm.p=Math.min(aucForm.p,aucCap(aucForm.k,aucForm.n)); aucForm.b=-1; sy(); }; $('#afp').onchange=()=>{ f(); sy(); }; $('#afb').onchange=()=>{ f(); sy(); }; $('#afd').onchange=f;
    $('#afgo').onclick=()=>{ f(); const k=aucForm.k, n=aucForm.n; if(!k||(S.items[k]||0)<n) return toast('道具数量不够');
      if(LIVE()){ const go=$('#afgo'); go.disabled=true; return mkPost('auc/list',{k,n,start:aucForm.p,mins:aucForm.d,buyout:aucForm.b<0?aucCap(k,n):aucForm.b}).then(r=>{ if(!r.ok){ go.disabled=false; return toast(r.status===429?'上架的拍卖太多了':'上架失败（'+r.status+'）'); } S.items[k]-=n; toast(`${ITEMS[k][0]} ×${n} 上架了`); save(); renderShell(); mkLoad(true); }); }
      S.items[k]-=n; S.auc.list.push({aid:Date.now(),seller:CONSOLE_USER.name,k,n,buyout:aucForm.b<0?aucCap(k,n):aucForm.b,cur:aucForm.p,start:aucForm.p,bidder:null,my:false,end:Date.now()+aucForm.d*60000,mine:true,val:itemVal(k)*n}); toast(`${ITEMS[k][0]} ×${n} 上架了`); save(); rAuction(); renderShell(); }; }
  document.querySelectorAll('[data-bid]').forEach(b=>b.onclick=()=>{ const a=[...mkt,...mine].find(x=>String(x.aid)===b.dataset.bid); if(!a||a.my) return; const mb=minBid(a); if(S.coins<mb) return toast('金币不够');
    if(a.real){ b.disabled=true; return mkPost('auc/bid',{id:a.aid,amount:mb}).then(r=>{ if(!r.ok){ b.disabled=false; toast(r.status===409?'出价低了，或者有人先出了价':r.status===404?'这场拍卖已经结束了':'出价失败（'+r.status+'）'); return mkLoad(true); } S.coins-=mb; toast(`出价 ${mb} 金币，目前领先`); save(); renderShell(); mkLoad(true); }); } S.coins-=mb; a.cur=mb; a.bidder=CONSOLE_USER.name; a.my=true; toast(`出价 ${mb} 金币，目前领先`); save(); rAuction(); renderShell(); });
  document.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{ const a=mkt.find(x=>String(x.aid)===b.dataset.buy); if(!a||!a.buyout) return; if(S.coins<a.buyout) return toast('金币不够');
    if(a.real){ b.disabled=true; return mkPost('auc/buy',{id:a.aid,amount:a.buyout}).then(r=>{ if(!r.ok){ b.disabled=false; toast(r.status===404?'这场拍卖已经结束了':'一口价买不了（'+r.status+'）'); return mkLoad(true); } S.coins-=a.buyout; toast(`一口价 ${a.buyout} 金币买下了 ${ITEMS[a.k][0]} ×${a.n}`); save(); renderShell(); mkLoad(true); }); }
    if(a.my) S.coins+=a.cur; S.coins-=a.buyout; a.cur=a.buyout; a.bidder=CONSOLE_USER.name; a.my=true; settleAuc(a); save(); rAuction(); renderShell(); });
  document.querySelectorAll('[data-acx]').forEach(b=>b.onclick=()=>{ if(LIVE()){ const ra=mine.find(x=>String(x.aid)===b.dataset.acx); if(ra) return mkPost('auc/cancel',{id:ra.aid}).then(r=>{ if(!r.ok) return toast(r.status===409?'已经有人出价了，不能撤':'这场拍卖已经结束了'); S.items[r.j.k]=(S.items[r.j.k]||0)+r.j.n; toast('已撤回'); save(); renderShell(); mkLoad(true); }); }
    const a=S.auc.list.find(x=>x.aid==b.dataset.acx); if(!a||a.bidder) return; S.auc.list=S.auc.list.filter(x=>x!==a); S.items[a.k]=(S.items[a.k]||0)+a.n; toast('已撤回'); save(); rAuction(); });
}
/* --- 交换 --- */
const tradeable=m=>!inAnyTeam(m.uid)&&!isBusy(m)&&m.uid!==S.lead;
const tgText=g=>g.type==='item'?`${iImg(g.k,24)} ${ITEMS[g.k][0]} ×${g.n}`:`<img src="${spf(g.id,g.shiny)}" alt="" style="width:30px;height:30px;image-rendering:pixelated;vertical-align:middle"> ${SP[g.id][0]} Lv${g.lv}${g.shiny?'（异色）':''}`;
const tgVal=g=>g.type==='item'?itemVal(g.k)*g.n:monVal(g.id,g.lv);
/* 交换卡片里的一边（Kris 2026-12-18）：道具大图 + 名字 × 数量 + 稀有度；宝可梦大图 + 名字、等级、性别、异色 */
const tgBig=g=>g.type==='item'?`<div class="trgd">${iImg(g.k,52)}<div><b>${ITEMS[g.k][0]}</b><span>×${g.n}</span><span class="tag" style="color:${RARC[itemRar(g.k)]};border-color:${RARC[itemRar(g.k)]}">${RAR4[itemRar(g.k)]}</span></div></div>`
  :`<div class="trgd mon${g.shiny?' sh':''}"><img src="${spf(g.id,g.shiny)}" alt=""><div><b>${SP[g.id][0]}${g.g?gSym(g.g):''}</b><span>${g.min?'Lv'+g.lv+' 以上':g.lv==null?'等级随机':'Lv'+g.lv}</span>${g.shiny?'<span class="tag r4">✦ 异色</span>':''}<small class="muted">${typeStr(g.id)}系</small></div></div>`;
function genTrade(){ S.trade.day=today(); S.trade.offers=[]; for(let i=0;i<5;i++){ const who=pickA(NPCN), keys=Object.keys(ITEMS).filter(k=>itemVal(k)>0&&!unlockText(k)); let give,want; const k=pickA(keys), n=(k.startsWith('ms_')||k.startsWith('zc_')||/^i\d/.test(k))?1:pickA([2,3,5]);
    if(Math.random()<.35){ const pool=Object.keys(SP).map(Number).filter(id=>id<=1025&&okSp(id,S.tl||1)&&SP[id][10]<2); const id=pickA(pool); give={type:'mon',id,lv:rollLv(id,'pull'),shiny:Math.random()<.05}; }
    else give={type:'item',k,n};
    const gv=tgVal(give), wk=pickA(keys.filter(x=>x!==(give.k||''))); const wn=Math.max(1,Math.round(gv*(.8+Math.random()*.4)/itemVal(wk))); want={type:'item',k:wk,n:Math.min(wn,30)};
    S.trade.offers.push({tid:Date.now()+i,who,give,want}); } }
function giveGoods(g){ if(g.type==='item'){ S.items[g.k]=(S.items[g.k]||0)+g.n; } else { S.mons.push({uid:S.nuid++,id:g.id,lv:g.lv,exp:0,shiny:!!g.shiny,g:gRoll(g.id)}); } }
const haveGoods=g=>g.type==='item'?(S.items[g.k]||0)>=g.n:true;
function takeGoods(g){ if(g.type==='item') S.items[g.k]-=g.n; }
let trForm={gt:'item',gk:'',gn:1,gm:'',wt:'item',wk:'',wn:1,wmon:''};
function rTrade(){
  if(S.trade.day!==today()||!S.trade.offers.length) genTrade();
  if(LIVE()) mkLoad();
  const realOffers=LIVE()?(MK.trade||[]).filter(t=>!t.mine).map(t=>({tid:t.id,who:t.who,give:t.give,want:t.want,real:1})):[], offs=[...realOffers,...S.trade.offers];
  const realMine=LIVE()?(MK.trade||[]).filter(t=>t.mine):[];
  const payMon=w=>w.type==='mon'?S.mons.filter(m=>tradeable(m)&&m.id===w.id&&m.lv>=w.lv).sort((a,b)=>a.lv-b.lv)[0]:null;
  const canPay=w=>w.type==='mon'?!!payMon(w):haveGoods(w);
  const ik=Object.keys(ITEMS).filter(k=>itemVal(k)>0), sk=sellable(), tm=S.mons.filter(tradeable).sort((a,b)=>b.lv-a.lv);
  if(!sk.includes(trForm.gk)) trForm.gk=sk[0]||''; if(!ik.includes(trForm.wk)) trForm.wk=ik[0]||'';
  const tf=trForm, fair=(g,w)=>{ const r=tgVal(w)/Math.max(1,tgVal(g)); return r>=.7&&r<=1.6; };
  const opts=(arr,sel)=>arr.map(k=>`<option value="${k}" ${sel===k?'selected':''}>${ITEMS[k][0]}</option>`).join('');
  const sel='padding:5px;border-radius:6px;border:1px solid var(--line);font:inherit;max-width:100%';
  const wmid=tf.wt==='mon'?(Object.keys(SP).map(Number).find(id=>SP[id][0]===tf.wmon&&id<=1025)||0):0;
  const gm0=tf.gt==='mon'?mon(+tf.gm):null, trG=tf.gt==='item'?(tf.gk?{type:'item',k:tf.gk,n:Math.min(tf.gn,S.items[tf.gk]||1)}:null):gm0?{type:'mon',id:gm0.id,lv:gm0.lv,shiny:!!gm0.shiny,g:gm0.g}:null, trW=tf.wt==='item'?(tf.wk?{type:'item',k:tf.wk,n:tf.wn}:null):wmid?{type:'mon',id:wmid,lv:null}:null;
  $('#main').innerHTML=`<section class="panel"><div class="card xhero bgh"><div class="xart" style="background-image:url(${XART.shop})"></div><h2 class="xt">交换</h2><div class="muted">和别的训练家交换道具和宝可梦。</div></div>
  <div class="card"><h2>别人发布的交换</h2>${LIVE()?'<div class="muted" style="margin-bottom:8px">带 <b>Bot 同事</b> 名字的是保底的；其他是真实账号发布的，交换对方马上就收到。你发布的交换挂 15 分钟没人接，如果价值差不多，Bot 同事会来接。</div>':''}<div class="trg">${offs.map((o,i)=>{ const ok=canPay(o.want), gv=tgVal(o.give), wv=tgVal(o.want), r=wv/Math.max(1,gv); return `<div class="trc"><div class="trch"><b>${o.who}</b><span class="tag ${ok?'r4':''}">${ok?'可以交换':'你的不够'}</span></div><div class="trcb"><div class="trs"><small>对方提供（你得到）</small>${tgBig(o.give)}</div><span class="trarr" aria-hidden="true">⇄</span><div class="trs"><small>对方想要（你给出）</small>${tgBig(o.want.type==='mon'?{type:'mon',id:o.want.id,lv:o.want.lv,min:1}:o.want)}<span class="trhave ${ok?'ok':'no'}">${o.want.type==='mon'?(ok?'你有符合的宝可梦':'你没有符合的宝可梦'):`你有 ${(S.items[o.want.k]||0).toLocaleString()} 个`}</span></div></div>
      <div class="trcf"><span class="trv">价值 ${gv.toLocaleString()} ⇄ ${wv.toLocaleString()} · <b class="${r<=1?'ok':''}">${r<.95?'对你划算':r<=1.05?'差不多':'对方划算'}</b></span><button class="btn" data-tacc="${i}" ${ok?'':'disabled'}>接受交换</button></div></div>`; }).join('')||`<div class="muted">${LIVE()&&MK.trade===null?'正在读取…':'今天没有了，明天再来。'}</div>`}</div></div>
  <div class="card"><h2>发布我的交换</h2><div class="muted" style="margin-bottom:8px">左边选你要给的，右边选你想换到的。两边价值差在 0.7–1.6 倍之间，对方才会接受。</div><div class="trform"><div class="trside"><div class="trsh">我提供</div><div class="row"><select id="tgt" style="${sel}"><option value="item" ${tf.gt==='item'?'selected':''}>道具 / 树果</option><option value="mon" ${tf.gt==='mon'?'selected':''}>宝可梦</option></select>${tf.gt==='item'?`<select id="tgk" style="${sel}">${opts(sk,tf.gk)}</select>${iImg(tf.gk,24)}<input id="tgn" type="number" min="1" max="${S.items[tf.gk]||1}" value="${Math.min(tf.gn,S.items[tf.gk]||1)}" style="width:70px;padding:5px;border:1px solid var(--line);border-radius:6px;font:inherit">`:`<select id="tgm" style="${sel}"><option value="">选一只</option>${tm.slice(0,120).map(m=>`<option value="${m.uid}" ${String(tf.gm)===String(m.uid)?'selected':''}>${SP[m.id][0]} Lv${m.lv}${m.shiny?'（异色）':''}</option>`).join('')}</select>`}</div>
  ${trG?`<div class="trpv">${tgBig(trG)}<small class="muted">价值约 ${tgVal(trG).toLocaleString()}</small></div>`:'<div class="trpv muted">还没选</div>'}</div><span class="trarr" aria-hidden="true">⇄</span><div class="trside"><div class="trsh">我想要</div>
  <div class="row"><select id="twt" style="${sel}"><option value="item" ${tf.wt==='item'?'selected':''}>道具 / 树果</option><option value="mon" ${tf.wt==='mon'?'selected':''}>宝可梦</option></select>${tf.wt==='item'?`<select id="twk" style="${sel}">${opts(ik,tf.wk)}</select>${iImg(tf.wk,24)}<input id="twn" type="number" min="1" value="${tf.wn}" style="width:70px;padding:5px;border:1px solid var(--line);border-radius:6px;font:inherit">`:`<input id="twm" list="spnames" placeholder="输入宝可梦名字，比如 皮卡丘" value="${tf.wmon}" style="padding:5px 8px;border:1px solid var(--line);border-radius:6px;font:inherit"><datalist id="spnames">${Object.keys(SP).map(Number).filter(id=>id<=1025&&okSp(id,S.tl||1)&&SP[id][10]<2).map(id=>`<option value="${SP[id][0]}">`).join('')}</datalist>${wmid?`<img src="${SPR[wmid]}" alt="" style="width:30px;height:30px;image-rendering:pixelated">`:''}`}</div>
  ${trW?`<div class="trpv">${tgBig(trW)}<small class="muted">价值约 ${tgVal(trW).toLocaleString()}${trW.type==='mon'?'（不算等级）':''}</small></div>`:'<div class="trpv muted">还没选</div>'}</div></div>
  ${trG&&trW?(()=>{ const r=tgVal(trW)/Math.max(1,tgVal(trG)), ok=r>=.7&&r<=1.6; return `<div class="trfair ${ok?'ok':'no'}"><span class="trmeter"><i style="left:${Math.max(0,Math.min(100,(r-.4)/1.6*100))}%"></i><b style="left:${(.3/1.6)*100}%;width:${(.9/1.6)*100}%"></b></span><span>${ok?'✓ 价值差不多，对方会接受':r<.7?'✗ 你要的太少了（低于 0.7 倍）——对方会接受，但你亏了，确定吗？':'✗ 你要的太多了（超过 1.6 倍），对方不会接受'}</span><small class="muted">想要 ÷ 提供 = ${r.toFixed(2)} 倍</small></div>`; })():''}
  <div class="row" style="margin-top:8px"><button class="btn" id="tpostv">发布交换</button><button id="tpost" hidden></button><span class="muted">想要的宝可梦只能是你这个等级能有的形态，等级随机。</span></div>
  <div class="list" style="margin-top:8px">${realMine.map(t=>`<div class="item"><div style="min-width:0">我给 <span class="chip">${tgText(t.give)}</span> 换 <span class="chip">${tgText(t.want)}</span> · <span class="muted">${fair(t.give,t.want)?'等人来接受（15 分钟没人接，Bot 同事可能来接）':'对方觉得不划算，可能没人接受'}</span></div><button class="btn alt" data-tcr="${t.id}">撤回</button></div>`).join('')}${S.trade.mine.map((o,i)=>`<div class="item"><div style="min-width:0">我给 <span class="chip">${tgText(o.give)}</span> 换 <span class="chip">${tgText(o.want.type==='mon'?{type:'mon',id:o.want.id,lv:o.want.lv}:o.want)}</span> · <span class="muted">${fair(o.give,o.want)?'等人来接受':'对方觉得不划算，可能没人接受'}</span></div><button class="btn alt" data-tcx="${i}">撤回</button></div>`).join('')}</div></div>
  ${S.trade.hist.length?`<div class="card"><h2>最近的交换</h2><div class="list">${S.trade.hist.slice().reverse().map(t=>`<div class="item"><div class="muted" style="min-width:0">${t}</div></div>`).join('')}</div></div>`:''}</section>`;
  const rd=()=>{ if($('#tgt')){ tf.gt=$('#tgt').value; } if($('#tgk')){ tf.gk=$('#tgk').value; tf.gn=Math.max(1,Math.min(S.items[tf.gk]||1,+$('#tgn').value||1)); } if($('#tgm')) tf.gm=$('#tgm').value; tf.wt=$('#twt').value; if($('#twk')){ tf.wk=$('#twk').value; tf.wn=Math.max(1,+$('#twn').value||1); } if($('#twm')) tf.wmon=$('#twm').value; };
  ['#tgt','#tgk','#tgm','#twt','#twk'].forEach(q=>{ const e=$(q); if(e) e.onchange=()=>{ rd(); rTrade(); }; }); ['#tgn','#twn','#twm'].forEach(q=>{ const e=$(q); if(e) e.onchange=()=>{ rd(); rTrade(); }; });
  { const v=$('#tpostv'); if(v) v.onclick=()=>{ rd(); if(!trG||!trW) return toast('两边都要选好'); showRes({title:'确认发布交换',body:`<div class="trcb"><div class="trs"><small>你给出</small>${tgBig(trG)}</div><span class="trarr">⇄</span><div class="trs"><small>你想要</small>${tgBig(trW.type==='mon'?{type:'mon',id:trW.id}:trW)}</div></div><div class="muted" style="margin-top:8px">发布后你给出的东西会先从背包 / 宝可梦里拿走，撤回时退回。</div>`,actions:[['确认发布',()=>{ $('#gpop').hidden=true; $('#tpost').click(); }],['取消',()=>{ $('#gpop').hidden=true; },'alt']]}); }; }
  document.querySelectorAll('[data-tcr]').forEach(b=>b.onclick=()=>mkPost('trade/cancel',{id:b.dataset.tcr}).then(r=>{ if(!r.ok) return toast('这条交换已经没有了'); giveGoods(r.j.give); toast('已撤回，东西退回了'); save(); renderShell(); mkLoad(true); }));
  document.querySelectorAll('[data-tacc]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.tacc, o=offs[i]; if(!o||!canPay(o.want)) return; if(o.give&&o.give.type==='mon'&&!(o.want&&o.want.type==='mon')&&monCnt()>=monCap()) return toast(capMsg());
    if(o.real){ const pm=payMon(o.want), pay=pm?{type:'mon',id:pm.id,lv:pm.lv,shiny:!!pm.shiny}:undefined; b.disabled=true;
      return mkPost('trade/accept',{id:o.tid,pay}).then(r=>{ if(!r.ok){ b.disabled=false; toast(r.status===404?'这条交换已经被别人接了':r.status===409?'你的东西不符合对方的要求':'交换失败（'+r.status+'）'); return mkLoad(true); }
        if(pm){ if(pm.held) equip(pm,null); if(pm.ms&&typeof equipMS==='function') equipMS(pm,null); S.mons=S.mons.filter(x=>x.uid!==pm.uid); fixTeam(); } else takeGoods(o.want); giveGoods(r.j.give);
        const tx=`和 ${o.who} 交换：给出 ${pm?SP[pm.id][0]+' Lv'+pm.lv:ITEMS[o.want.k][0]+' ×'+o.want.n}，换到 ${o.give.type==='item'?ITEMS[o.give.k][0]+' ×'+o.give.n:SP[o.give.id][0]+' Lv'+o.give.lv}`; lifeAdd('trade'); S.trade.hist.push(tx); S.trade.hist=S.trade.hist.slice(-10); toast('交换成功'); save(); renderShell(); mkLoad(true); rTrade(); }); } takeGoods(o.want); giveGoods(o.give); lifeAdd('trade'); S.trade.hist.push(`和 ${o.who} 交换：给出 ${o.want.n>1||1?ITEMS[o.want.k][0]+' ×'+o.want.n:''}，换到 ${o.give.type==='item'?ITEMS[o.give.k][0]+' ×'+o.give.n:SP[o.give.id][0]+' Lv'+o.give.lv}`); S.trade.hist=S.trade.hist.slice(-10); S.trade.offers.splice(S.trade.offers.indexOf(o),1); toast('交换成功'); save(); rTrade(); renderShell(); });
  $('#tpost').onclick=()=>{ rd(); let give,want;
    if(tf.gt==='item'){ if(!tf.gk||(S.items[tf.gk]||0)<tf.gn) return toast('道具数量不够'); give={type:'item',k:tf.gk,n:tf.gn}; }
    else { const m=mon(+tf.gm); if(!m||!tradeable(m)) return toast('选一只能交换的宝可梦（不在队伍、不在探索中）'); give={type:'mon',id:m.id,lv:m.lv,shiny:m.shiny,uid:m.uid}; }
    if(tf.wt==='item'){ want={type:'item',k:tf.wk,n:tf.wn}; } else { if(give.type!=='mon'&&monCnt()>=monCap()) return toast(capMsg()); const id=Object.keys(SP).map(Number).find(i=>SP[i][0]===tf.wmon&&i<=1025&&okSp(i,S.tl||1)); if(!id) return toast('找不到这只宝可梦，或者现在这个等级还没有'); want={type:'mon',id,lv:rollLv(id,'pull')}; }
    const doneGive=()=>{ if(give.type==='item') takeGoods(give); else { const m=mon(give.uid); if(m.held) equip(m,null); if(m.ms&&typeof equipMS==='function') equipMS(m,null); S.mons=S.mons.filter(x=>x.uid!==give.uid); fixTeam(); delete give.uid; } };
    if(LIVE()){ const gv={...give}; delete gv.uid; const pb=$('#tpost'); pb.disabled=true; return mkPost('trade/post',{give:gv,want}).then(r=>{ pb.disabled=false; if(!r.ok) return toast(r.status===429?'发布的交换太多了':'发布失败（'+r.status+'）'); doneGive(); toast('已发布，等别的训练家来换'); save(); renderShell(); mkLoad(true); rTrade(); }); }
    doneGive();
    S.trade.mine.push({mid:Date.now(),give,want}); toast('已发布，等别的训练家来换'); save(); rTrade(); renderShell(); };
  document.querySelectorAll('[data-tcx]').forEach(b=>b.onclick=()=>{ const o=S.trade.mine[+b.dataset.tcx]; if(!o) return; giveGoods(o.give); S.trade.mine.splice(+b.dataset.tcx,1); toast('已撤回，东西退回了'); save(); rTrade(); });
}
setInterval(()=>{ if(!S.chosen||!S.trade.mine.length) return; let ch=false; for(const o of S.trade.mine.slice()){ const r=tgVal(o.want)/Math.max(1,tgVal(o.give)); if(r>=.7&&r<=1.6&&Math.random()<.05){ giveGoods(o.want); S.trade.mine=S.trade.mine.filter(x=>x!==o); const w=pickA(NPCN); lifeAdd('trade'); S.trade.hist.push(`${w} 接受了你的交换：你给 ${o.give.type==='item'?ITEMS[o.give.k][0]+' ×'+o.give.n:SP[o.give.id][0]+' Lv'+o.give.lv}，换到 ${o.want.type==='item'?ITEMS[o.want.k][0]+' ×'+o.want.n:SP[o.want.id][0]+' Lv'+o.want.lv}`); S.trade.hist=S.trade.hist.slice(-10); toast(`${w} 接受了你的交换！`); ch=true; } } if(ch){ save(); if(tab==='trade') rTrade(); else renderShell(); } },1000);

/* ---------- 段位 ---------- */
const RANKS=[['青铜',0],['白银',100],['黄金',300],['铂金',600],['钻石',1000],['大师',1500],['传说',2200]];
function rankInfo(p){ p=Math.max(0,p||0); let i=RANKS.length-1; while(i>0&&p<RANKS[i][1]) i--; const lo=RANKS[i][1], hi=RANKS[i+1]?RANKS[i+1][1]:lo+300, third=Math.min(2,Math.floor((p-lo)/((hi-lo)/3))); return {n:RANKS[i][0],d:i>=5?'':['III','II','I'][third],i}; }
const rankText=p=>{ const r=rankInfo(p); return `${r.n}${r.d?' '+r.d:''} · ${Math.max(0,p||0)} 分`; };
const lvRating=l=>Math.round(Math.pow(Math.max(1,l)/100,1.3)*2400);
const rankName=p=>{ const r=rankInfo(p); return `${r.n}${r.d?' '+r.d:''}`; };
const teamRating=t=>Math.round(lvRating(t.reduce((a,x)=>a+(x.lv||x[1]),0)/t.length)*(.92+Math.random()*.16));
function npcRate(rating){ const P=S.pvp; const dl=rating>=(P.rating||0)?8:3; const before=rankInfo(P.rating).n; P.rating=(P.rating||0)+dl; return `段位分 +${dl}（${rankText(P.rating)}）${before!==rankInfo(P.rating).n?'，升段了！':''}`; }
/* ---------- 全地图 ---------- */
/* 全地图：一张图 + 盖在图上的地点牌子（x,y = 图上牌子名字的中心，图 1536×1024；two = 两行：名字 + 下面一行状态） */
const MAPN=[
 {id:'ranch',x:768,y:475,t:'牧场',go:'ranch',kind:'home'},{id:'farm',x:639,y:573,t:'农场',sub:'种树果',go:'farm',kind:'home',feat:'farm'},{id:'mine',x:578,y:380,t:'矿洞',sub:'挖矿',go:'mine',kind:'home',feat:'mine',two:1},
 {id:'fish',x:945,y:397,t:'鱼池',sub:'钓鱼',go:'fish',kind:'home',feat:'fish'},{id:'fossil',x:904,y:573,t:'化石复原中心',sub:'复原化石宝可梦',go:'fossil',kind:'home',feat:'fossil'},{id:'nursery',x:768,y:710,t:'培育中心',sub:'同家族一公一母，孵出幼年宝可梦',go:'nursery',kind:'home',feat:'nursery',two:1},
  {id:'wa_ruins',x:351,y:715,t:'废墟',go:'wild',kind:'wa',wa:'ruins',two:1},{id:'wa_cave',x:348,y:462,t:'月见山',go:'wild',kind:'wa',wa:'cave'},{id:'wa_desert',x:785,y:285,t:'沙漠',go:'wild',kind:'wa',wa:'desert',two:1},{id:'wa_water',x:968,y:737,t:'水边',go:'wild',kind:'wa',wa:'water',two:1},{id:'wa_snow',x:1081,y:331,t:'雪山',go:'wild',kind:'wa',wa:'snow',two:1},{id:'wa_volcano',x:1232,y:707,t:'火山',go:'wild',kind:'wa',wa:'volcano',two:1,hide:1},
 {id:'boss',x:770,y:89,t:'世界 Boss',sub:'每小时刷新',go:'boss',kind:'boss'},
 {id:'shop',x:1121,y:571,t:'商场',sub:'每日特惠',go:'shop',kind:'town'},{id:'auction',x:581,y:742,t:'拍卖',sub:'拍卖行',go:'auction',kind:'town',feat:'auction',two:1},{id:'trade',x:471,y:536,t:'交换所',sub:'',go:'trade',kind:'town',feat:'trade'},{id:'arena',x:1101,y:505,t:'对战场',sub:'NPC / 玩家 / 双打',go:'arena',kind:'adv',feat:'arena'},
 {id:'g0',x:140,y:135,t:'关都',reg:0,go:'gym',kind:'reg',two:1},{id:'g1',x:390,y:88,t:'城都',reg:1,go:'gym',kind:'reg',two:1},{id:'g2',x:199,y:318,t:'丰缘',reg:2,go:'gym',kind:'reg',two:1},{id:'g3',x:1288,y:246,t:'神奥',reg:3,go:'gym',kind:'reg',two:1},{id:'g4',x:1398,y:113,t:'合众',reg:4,go:'gym',kind:'reg',two:1},{id:'g5',x:1337,y:417,t:'卡洛斯',reg:5,go:'gym',kind:'reg',two:1},{id:'g6',x:172,y:848,t:'阿罗拉',reg:6,go:'gym',kind:'reg',two:1},{id:'g7',x:1390,y:861,t:'伽勒尔',reg:7,go:'gym',kind:'reg',two:1},{id:'g8',x:479,y:901,t:'帕底亚',reg:8,go:'gym',kind:'reg',two:1},
 {id:'e0',x:147,y:532,t:'常磐森林',ex:'forest',go:'explore',kind:'ex'},{id:'e1',x:394,y:293,t:'月见山',ex:'cave',go:'explore',kind:'ex'},{id:'e2',x:789,y:929,t:'双子岛',ex:'sea',go:'explore',kind:'ex'},{id:'e3',x:1232,y:707,t:'火山',ex:'volcano',go:'explore',kind:'ex',two:1},{id:'e4',x:610,y:178,t:'古代遗迹',ex:'ruins',go:'explore',kind:'ex',two:1},{id:'e5',x:1432,y:641,t:'电塔',ex:'tower',go:'explore',kind:'ex',two:1},{id:'e6',x:1090,y:904,t:'冠军之路',ex:'road',go:'explore',kind:'ex',two:1},{id:'e7',x:960,y:207,t:'究极空间',ex:'void',go:'explore',kind:'ex',two:1},
 {id:'peak',x:1120,y:132,t:'究极巅',sub:'暂未开放',go:'map',kind:'ex',two:1,soon:1}];
let mapSel='ranch';
function mapLock(n){ const L=S.tl||1; if(n.feat&&(FEAT[n.feat]||0)>L) return FEAT[n.feat]; if(n.ex){ const A=EXA.find(x=>x.k===n.ex); if(L<FEAT.explore) return FEAT.explore; if(L<A.lv) return A.lv; } if(n.reg!==undefined){ if(L<FEAT.gym) return FEAT.gym; } return 0; }
function mapPopClose(){ const e=document.getElementById('mapop'); if(e) e.hidden=true; }
/* 一个地点的介绍文字和按钮（有 also 的地点会把两个拼在一个窗口里） */
function mapInfo(sel){ const lk=mapLock(sel); let info=sel.sub||'', btn=`<button class="btn" data-mgo="${sel.go}" ${lk?'disabled':''}>${lk?'训练家 Lv'+lk+' 开放':'前往'}</button>`;
  if(sel.soon){ info='这里还没开放，敬请期待。'; btn=''; }
  if(sel.reg!==undefined){ const R=TR.regions[sel.reg], got=R.gyms.filter((g,i)=>S.badges[sel.reg+'-'+i]).length, need=R.gyms.map(g=>reqLv(g.team)); info=`${R.region_zh}（${R.games}）· 道馆 ${got}/${R.gyms.length} · 建议训练家 Lv${Math.min(...need)}–${Math.max(...need)}${S.champ[sel.reg]?' · 已是冠军':''}`; btn=`<button class="btn" data-mgo="gym" data-reg="${sel.reg}" ${lk?'disabled':''}>道馆</button><button class="btn" data-mgo="e4" data-reg="${sel.reg}" ${S.tl<FEAT.e4?'disabled':''}>四天王${S.tl<FEAT.e4?'（Lv'+FEAT.e4+'）':''}</button>`; }
  if(sel.ex){ const A=EXA.find(x=>x.k===sel.ex); info=`地图探索 · ${A.n}：${A.d} 建议平均 Lv${A.lv} · ${A.min} 分钟 · 擅长：${A.ty.join(' / ')||'全部属性'}`; btn=`<button class="btn" data-mgo="explore" ${lk?'disabled':''}>${lk?'训练家 Lv'+lk+' 开放':'前往探索'}</button>`; }
  if(sel.id==='ranch') info=`你的宝可梦们：${S.mons.length} 只。`;
  if(sel.id==='boss') info=S.bosses.length?`现在有 ${S.bosses.length} 只世界 Boss：`+`<div class="row" style="gap:10px;margin-top:8px">${S.bosses.map(b=>`<span class="chip"><img src="${spf(bossSp(b),false)}" alt="" width="40" height="40" style="image-rendering:pixelated"> ${SP[bossSp(b)][0]} Lv${b.lv}</span>`).join('')}</div>`:'现在没有 Boss。'+(LIVE()?'监控有告警会出现。':'每小时整点会刷新。');
  if(sel.wa){ const A=wildArea(sel.wa), ws=wildField().filter(w=>(w.ar||areaOf(w.id))===sel.wa); info=`野外 · ${A.n}：出现 ${A.ty.join(' / ')} 属性的宝可梦。`+(ws.length?`<div class="row" style="gap:8px;margin-top:8px">${ws.map(w=>`<span class="chip"><img src="${spf(w.id,w.shiny)}" alt="" width="40" height="40" style="image-rendering:pixelated"> ${SP[w.id][0]} Lv${w.lv}</span>`).join('')}</div><div class="muted" style="margin-top:6px">下一批：${fmtT(Math.max(0,S.nextSpawn-Date.now()))} 后</div>`:`<div class="muted" style="margin-top:6px">这一小时这里没有宝可梦，下一批：${fmtT(Math.max(0,S.nextSpawn-Date.now()))} 后</div>`); btn=`<button class="btn" data-mgo="wild" data-war="${sel.wa}">前往</button>`; }
  return {info,btn}; }
function mapPop(id){ const sel=MAPN.find(n=>n.id===id); if(!sel) return;
  const parts=[mapInfo(sel)]; if(sel.also){ const o=MAPN.find(n=>n.id===sel.also); if(o) parts.push(mapInfo(o)); }
  let el=document.getElementById('mapop');
  if(!el){ el=document.createElement('div'); el.id='mapop'; el.className='modal'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); document.body.appendChild(el);
    el.addEventListener('click',e=>{ if(e.target===el||e.target.closest('[data-mpx2]')) return mapPopClose(); const b=e.target.closest('[data-mgo]'); if(b){ mapPopClose(); if(b.dataset.reg!==undefined) trTab[b.dataset.mgo==='e4'?'e4':'gym']=+b.dataset.reg; go(b.dataset.mgo); if(b.dataset.war){ const t=document.querySelector(`.warea[data-ar="${b.dataset.war}"]`); if(t) t.scrollIntoView({block:'start',behavior:'smooth'}); } } });
    document.addEventListener('keydown',e=>{ if(e.key==='Escape') mapPopClose(); }); }
  el.hidden=false; el.innerHTML=`<div class="mpc" style="width:min(460px,100%)"><div class="row" style="justify-content:space-between"><b style="font:18px var(--pix)">${sel.t}</b><button class="btn alt" data-mpx2="1">关闭</button></div>`+parts.map(p=>`<div class="muted" style="margin:10px 0 12px;font-size:13.5px">${p.info||'没有更多介绍。'}</div>${p.btn?`<div class="row" style="justify-content:flex-end;margin-bottom:6px">${p.btn}</div>`:''}`).join('')+`</div>`; }
const WCOL={home:'#7fb857',town:'#e0a84a',adv:'#5ba0d8',boss:'#d8473a',reg:'#8a63d2',ex:'#3f8a6b',wa:'#7a6a55'};   /* 地点颜色分类：和以前的 SVG 地图一样 */
function mapStatus(n){ const lock=mapLock(n); if(n.soon) return {s:'暂未开放',lock:1};
  if(lock) return {s:`Lv${lock} 开放`,lock:1};
  if(n.reg!==undefined){ const R=TR.regions[n.reg], got=R.gyms.filter((g,i)=>S.badges[n.reg+'-'+i]).length; return {s:`${got}/${R.gyms.length}${S.champ[n.reg]?' ★':''}`}; }
  if(n.wa){ const k=wildField().filter(w=>(w.ar||areaOf(w.id))===n.wa).length; return {s:k?k+' 只':'暂无',hot:k>0}; }
  if(n.id==='boss'&&S.bosses.length) return {s:S.bosses.length+' 只出现',hot:1};
  if(n.ex){ const sl=S.ex.slots.find(x=>x&&x.area===n.ex); return {s:sl?'探索中':'可探索',hot:!!sl}; }
  if(n.id==='nursery'){ const k=((S.nur&&S.nur.slots)||[]).filter(Boolean).length; return {s:k?k+'/'+nurN()+' 培育中':'空闲',hot:k>0}; }
  return {s:n.two?(n.sub&&n.sub.length<=6?n.sub:'前往'):''}; }
function rMap(){
  mapPopClose();
  const L=S.tl||1, nodes=MAPN.filter(n=>!n.hide).map(n=>{ const st=mapStatus(n), two=n.two||(st.s&&n.kind!=='home'&&n.kind!=='town'&&n.kind!=='adv'&&n.kind!=='boss'), w=Math.max(104,[...n.t].length*24+34), h=two?68:40;
    return `<button class="wnode ${st.lock?'lock':''} ${st.hot?'hot':''} ${n.id==='boss'&&S.bosses.length?'alert':''} ${mapSel===n.id?'sel':''}" data-mn="${n.id}" style="--c:${WCOL[n.kind]};left:${(n.x-w/2)/15.36}%;top:${(n.y-21)/10.24}%;width:${w/15.36}%;height:${h/10.24}%" aria-label="${n.t}"><b>${n.t}</b>${two?`<i>${st.s||'前往'}</i>`:''}</button>`; }).join('');
  $('#main').innerHTML=`<section class="panel"><div class="card"><h2>全地图</h2><div class="muted" style="margin-bottom:8px">点一个地点，弹出介绍，再点“前往”。紫色是各个地区（道馆和四天王），深绿色是地图探索，绿色是牧场 / 农场 / 矿洞 / 鱼池等，橙色是商场等城镇，蓝色是对战场，红色是世界 Boss，野外区域是褐色（牌子下面写这一批有几只）。灰色是训练家等级还不够。你是训练家 Lv${L}。</div>
  <div class="wm"><img src="${WORLD_MAP_SRC}" alt="全地图">${nodes}</div>
</div></section>`;
  document.querySelectorAll('[data-mn]').forEach(g=>{ g.onclick=()=>{ mapSel=g.dataset.mn; document.querySelectorAll('[data-mn]').forEach(x=>x.classList.toggle('sel',x===g)); mapPop(mapSel); }; });
}

/* ---------- 我的宝可梦：派遣（Kris 2026-10-25） ---------- */
function whereBusy(m){ for(let i=0;i<S.ex.slots.length;i++){ const sl=S.ex.slots[i]; if(sl&&sl.mons.includes(m.uid)){ const A=EXA.find(x=>x.k===sl.area); return {k:'ex',i,label:`地图探索：${A.n}（探索队 ${i+1}，${sl.ready>Date.now()?'还要 '+fmtT(sl.ready-Date.now()):'已经回来了，到「地图探索」领奖励'}）`}; } }
  for(let i=0;i<S.mine.miners.length;i++){ const sl=S.mine.miners[i]; if(sl&&sl.mons.includes(m.uid)) return {k:'mine',i,label:`矿洞：矿工队 ${i+1}（${sl.ready>Date.now()?'还要 '+fmtT(sl.ready-Date.now()):'已经挖完，到「矿洞」领取'}）`}; }
  return null; }
function dispatchBlock(m){
  const w=whereBusy(m), exIdle=Array.from({length:exSlots()},(_,i)=>i).filter(i=>!S.ex.slots[i]).length, mnIdle=Array.from({length:mineSlots()},(_,i)=>i).filter(i=>!S.mine.miners[i]).length;
  if(w) return `<div class="row" style="gap:8px"><b>派遣中：</b><span>${w.label}</span><button class="btn alt" data-dsp="recall">召回${w.k==='farm'?'':'（这只没有奖励）'}</button></div>`;
  const opts=[]; if(S.tl>=FEAT.explore) EXA.filter(A=>S.tl>=A.lv).forEach(A=>opts.push(`<option value="ex:${A.k}">地图探索 · ${A.n}（${A.min} 分钟 · 预计 ${exStarStr(exStars(exScore(A,[m])))}）</option>`)); if(S.tl>=FEAT.mine) opts.push(`<option value="mine">矿洞 · 挖掘 30 分钟${mineMatch(m)?'（属性对路，奖励 ×2）':''}</option>`);
  return `<div class="row" style="gap:8px"><b>派遣：</b>${opts.length?`<select id="dsd${m.uid}" style="padding:5px;border-radius:6px;border:1px solid var(--line);font:inherit;max-width:100%">${opts.join('')}</select><button class="btn" data-dsp="go">派去</button><span class="muted">空闲：探索队 ${exIdle} · 矿工队 ${mnIdle}</span>`:`<span class="muted">训练家 Lv${FEAT.mine} 开放矿洞，Lv${FEAT.explore} 开放地图探索。</span>`}</div>`; }
function monDispatch(m,act){
  if(act==='recall'){ const w=whereBusy(m); if(!w) return; if(w.k==='ex'){ const sl=S.ex.slots[w.i]; sl.mons=sl.mons.filter(u=>u!==m.uid); if(!sl.mons.length) S.ex.slots[w.i]=null; } else if(w.k==='mine'){ const sl=S.mine.miners[w.i]; sl.mons=sl.mons.filter(u=>u!==m.uid); if(!sl.mons.length) S.mine.miners[w.i]=null; } toast(`${SP[m.id][0]} 召回了`); save(); return; }
  if(isBusy(m)) return; const v=($('#dsd'+m.uid)||{}).value||''; 
  if(v.startsWith('ex:')){ const A=EXA.find(x=>x.k===v.slice(3)), i=Array.from({length:exSlots()},(_,i)=>i).find(i=>!S.ex.slots[i]); if(i===undefined) return toast('探索队都在外面，先等回来或召回'); if(!exCan()) return toast('今天的探索次数用完了，明天刷新'); exStart(i,A,[m]); toast(`${SP[m.id][0]} 去 ${A.n} 探索了（探索队 ${i+1}）`); }
  else if(v==='mine'){ const i=Array.from({length:mineSlots()},(_,i)=>i).find(i=>!S.mine.miners[i]); if(i===undefined) return toast('矿工队都在挖，先等挖完'); if(!mgCan()) return toast('今天派矿工的次数用完了，明天刷新'); cnt().mg++; S.mine.miners[i]={mons:[m.uid],ready:Date.now()+30*60000}; toast(`${SP[m.id][0]} 去矿洞挖掘了（矿工队 ${i+1}）`); }
  save(); }

{ const _rx=rExplore; rExplore=function(){ _rx(); polish(); }; }
/* ---------- 地区形态与原始回归（Kris 2026-10-25）：阿罗拉的样子、伽勒尔的三神鸟、原始盖欧卡 / 固拉多，放在同一个图鉴条目里 ---------- */
const FORMS={};

});
__PART('22-trade#2',function(){
const ENN_X={"10161":"Galarian Meowth","10162":"Galarian Ponyta","10163":"Galarian Rapidash","10164":"Galarian Slowpoke","10165":"Galarian Slowbro","10166":"Galarian Farfetch'd","10167":"Galarian Weezing","10168":"Galarian Mr. Mime","10172":"Galarian Slowking","10173":"Galarian Corsola","10174":"Galarian Zigzagoon","10175":"Galarian Linoone","10176":"Galarian Darumaka","10177":"Galarian Darmanitan","10178":"Galarian Darmanitan (Zen)","10179":"Galarian Yamask","10180":"Galarian Stunfisk","10229":"Hisuian Growlithe","10230":"Hisuian Arcanine","10231":"Hisuian Voltorb","10232":"Hisuian Electrode","10233":"Hisuian Typhlosion","10234":"Hisuian Qwilfish","10235":"Hisuian Sneasel","10236":"Hisuian Samurott","10237":"Hisuian Lilligant","10238":"Hisuian Zorua","10239":"Hisuian Zoroark","10240":"Hisuian Braviary","10241":"Hisuian Sliggoo","10242":"Hisuian Goodra","10243":"Hisuian Avalugg","10244":"Hisuian Decidueye","10247":"White-Striped Basculin","10250":"Paldean Tauros (Combat Breed)","10251":"Paldean Tauros (Blaze Breed)","10252":"Paldean Tauros (Aqua Breed)","10253":"Paldean Wooper"};   /* 地区样子的英文名（ENN 在后面才有） */

});
__PART('22-trade#3',function(){
const FORM_WILD={}; for(const b in FORMS){ const l=FORMS[b].filter(f=>f<10077||f>10078); if(l.length) FORM_WILD[b]=l; }

});
